import { Emoji, TextoEmoji } from "../icones/Emoji";
import { useMemo, useState, type ReactNode } from "react";
import Quiz from "../components/Quiz";
import Result from "../components/Result";
import { TOTAIS_TEMAS_POL } from "../banco/totaisTemas";
import { embaralharAlternativas, shuffle } from "../lib/quizEngine";
import type { Question, QuizMode, QuizSessionResult } from "../lib/types";
import CanetaPrf from "../prf/caneta/CanetaPrf";
import PainelConfianca, { ConfiancaDaRodada } from "./PainelConfianca";
import HistoricoQuestoes from "./HistoricoQuestoes";
import DesempenhoConteudos from "./DesempenhoConteudos";
import { progressoDoCurso } from "../prf/cursos/completo/armazenamento";
import { favoritasDoCurso } from "../prf/cursos/completo/favoritas";
import { DADOS } from "../prf/cursos/completo/prf-policial/index";
import { TEMAS_REFORCADOS } from "../prf/cursos/completo/prf-policial/temas";
import { comTemasGarantidos, ultimaResposta } from "../prf/cursos/completo/sessoes";
import type { QuestaoCurso, TentativaCurso } from "../prf/cursos/completo/tipos";
import { GRUPOS } from "../prf/cursos/completo/prf-policial/grupos";
import { LINGUA as LINGUA_CURSO, NOME_LINGUA, type Lingua } from "../prf/cursos/completo/prf-policial/lingua";
import ProvaCentral, {
  descartarProvaSalva,
  lerProvaSalva,
  novaProva,
  questoesDaProva,
  relogio,
  type BlocoProva,
  type ProvaSalva,
} from "./ProvaCentral";

/**
 * Treino da Central (12/11/26): sem escolher curso. O banco é o da PRF Policial, que já junta as questões da PRF ADM e
 * da PCPR do mesmo assunto (sem as de exemplo regional ou da Polícia Civil). As respostas gravam no progresso da PRF
 * Policial, então contam na semana e no acerto do curso. Quatro jeitos de treinar: por matéria (com conteúdo e
 * quantidade), simulado no formato da prova de 2021, aleatório de todas as matérias e montado matéria por matéria.
 */
const CURSO = "prf-policial";
const progresso = progressoDoCurso(CURSO);
const favoritas = favoritasDoCurso(CURSO);

interface Conteudo {
  aula: string;
  nome: string;
  questoes: QuestaoCurso[];
}

interface MateriaTreino {
  id: string;
  nome: string;
  questoes: QuestaoCurso[];
  conteudos: Conteudo[];
}

/** Os dois cursos de Administrativo (A e B) viram uma matéria só. */
const JUNTAR: Record<string, { id: string; nome: string; prefixo: string }> = {
  "adm-a": { id: "adm", nome: "Direito Administrativo", prefixo: "Curso A · " },
  "adm-b": { id: "adm", nome: "Direito Administrativo", prefixo: "Curso B · " },
};

const NOME_TEMA = new Map(TOTAIS_TEMAS_POL.flatMap((m) => m.temas.map((t) => [t.aula, t.nome] as const)));

/** Nome do tema (matérias do banco por tema); senão, o da aula sem as reticências; senão, os assuntos mais comuns. */
function nomeDoConteudo(aula: string, nomeAula: string, questoes: QuestaoCurso[]): string {
  const tema = NOME_TEMA.get(aula);
  if (tema) return tema;
  const limpo = nomeAula.replace(/\s*…\s*$/, "").trim();
  if (limpo && !/^só em pdf$/i.test(limpo)) return limpo;
  const conta = new Map<string, number>();
  for (const q of questoes) conta.set(q.topico, (conta.get(q.topico) ?? 0) + 1);
  return [...conta.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([t]) => t)
    .join(" · ");
}

function montarMaterias(): MateriaTreino[] {
  const porAula = new Map<string, QuestaoCurso[]>();
  for (const q of DADOS.banco.questoes) {
    const a = q.aula ?? "";
    porAula.set(a, [...(porAula.get(a) ?? []), q]);
  }
  const materias: MateriaTreino[] = [];
  for (const g of GRUPOS) {
    const juntar = JUNTAR[g.id];
    const id = juntar?.id ?? g.id;
    let m = materias.find((x) => x.id === id);
    for (const a of g.aulas) {
      const questoes = porAula.get(a.id);
      if (!questoes?.length) continue;
      if (!m) {
        m = { id, nome: juntar?.nome ?? g.nome, questoes: [], conteudos: [] };
        materias.push(m);
      }
      m.questoes.push(...questoes);
      m.conteudos.push({
        aula: a.id,
        nome: `${juntar?.prefixo ?? ""}Aula ${a.n} · ${nomeDoConteudo(a.id, a.nome, questoes)}`,
        questoes,
      });
    }
  }
  return materias;
}

const POR_ID = new Map(DADOS.banco.questoes.map((q) => [q.id, q]));

/** Chance de acertar a questão ao acaso (1 em 5, na maioria); null se ela saiu do banco. */
function acasoDe(id: string): number | null {
  const q = POR_ID.get(id);
  return q && q.alternativas.length > 0 ? 1 / q.alternativas.length : null;
}

/** Primeiro as nunca respondidas, depois as erradas na última vez, por fim as acertadas (cada grupo embaralhado). */
function porPrioridade(questoes: QuestaoCurso[], ultima: Map<string, boolean>): QuestaoCurso[] {
  const nunca: QuestaoCurso[] = [];
  const erradas: QuestaoCurso[] = [];
  const certas: QuestaoCurso[] = [];
  for (const q of questoes) {
    const u = ultima.get(q.id);
    (u === undefined ? nunca : u ? certas : erradas).push(q);
  }
  return [...shuffle(nunca), ...shuffle(erradas), ...shuffle(certas)];
}

/** As `quantidade` de maior prioridade, misturadas entre si. */
function escolher(questoes: QuestaoCurso[], quantidade: number | "todas", ultima: Map<string, boolean>): QuestaoCurso[] {
  const lista = porPrioridade(questoes, ultima);
  return quantidade === "todas" ? lista : shuffle(lista.slice(0, quantidade));
}

const paraSessao = (questoes: QuestaoCurso[]): Question<string>[] => questoes.map(embaralharAlternativas);

// ---------- Prova de 2021 ----------

const LINGUA = "lingua";

/**
 * Itens por matéria na prova de 2021 (Cebraspe, 120 itens): a língua estrangeira é a do curso (lingua.ts).
 * Desde 17/12/2026, 13 itens saíram das matérias para os temas reforçados (prf-policial/temas.ts): pt, língua, ética,
 * constitucional, penal, processo e legislação especial cederam 1 ou 2 cada, dh 2 e trânsito 3.
 */
const PROVA_2021: { bloco: string; itens: [string, number][] }[] = [
  {
    bloco: "Bloco I · Conhecimentos básicos",
    itens: [
      ["pt", 16],
      [LINGUA, 7],
      ["info", 7],
      ["rlm", 6],
      ["etica", 5],
      ["fisica", 5],
      ["geopolitica", 5],
    ],
  },
  { bloco: "Bloco II · Legislação de trânsito", itens: [["transito", 27]] },
  {
    bloco: "Bloco III · Direito",
    itens: [
      ["adm", 7],
      ["con", 6],
      ["especial", 5],
      ["penal", 4],
      ["proc", 4],
      ["dh", 3],
      ["racismo", 10],
      ["mulher", 3],
    ],
  },
];

const TOTAL_2021 = PROVA_2021.reduce((s, b) => s + b.itens.reduce((t, [, q]) => t + q, 0), 0);

const TEMAS = new Map(TEMAS_REFORCADOS.map((t) => [t.id, t]));
const AULAS_TEMAS = new Set(TEMAS_REFORCADOS.map((t) => t.aula));

const idDaProva = (id: string, lingua: Lingua) => (id === LINGUA ? lingua : id);

const BLOCOS: BlocoProva[] = PROVA_2021.map((b) => ({ nome: b.bloco, total: b.itens.reduce((s, [, q]) => s + q, 0) }));

// ---------- Tela ----------

type Modo = "materia" | "simulado" | "aleatorio" | "montar" | "desempenho" | "historico" | "favoritas";

const MODOS: { id: Modo; rotulo: string; dica: string }[] = [
  { id: "materia", rotulo: "📘 Por matéria", dica: "Escolha a matéria, o conteúdo e quantas questões quer fazer." },
  {
    id: "simulado",
    rotulo: "🎯 Simulado PRF",
    dica: `${TOTAL_2021} questões, na divisão da última prova (2021, Cebraspe), com lugar garantido para o combate ao racismo (mínimo de 8%) e para a violência contra a mulher. Todos os itens de Certo/Errado, como na banca, e nota líquida: cada errada anula uma certa. Modo prova: o gabarito só aparece quando você entregar.`,
  },
  { id: "aleatorio", rotulo: "🎲 Aleatório", dica: "Questões sorteadas de todas as matérias, misturadas." },
  { id: "montar", rotulo: "🧩 Monte o seu", dica: "Você escolhe quantas questões quer de cada matéria." },
  {
    id: "desempenho",
    rotulo: "📊 Desempenho",
    dica: "Seu acerto em cada conteúdo de cada matéria, do pior para o melhor. Abra a matéria para ver os conteúdos e toque em Treinar no ponto fraco.",
  },
  {
    id: "historico",
    rotulo: "🕘 Histórico",
    dica: "Todas as questões que você já respondeu, da mais recente para a mais antiga: certas, erradas e em branco. Toque numa para ver o gabarito e o comentário.",
  },
  {
    id: "favoritas",
    rotulo: "⭐ Favoritas",
    dica: "As questões que você marcou com ☆ Favoritar. Reveja o comentário ou treine só elas de novo.",
  },
];

const CHAVE_MODO = "cx:questoes:modo:v1";

function lerModo(): Modo {
  try {
    const v = localStorage.getItem(CHAVE_MODO);
    if (MODOS.some((m) => m.id === v)) return v as Modo;
  } catch {
    /* sem armazenamento: começa no primeiro */
  }
  return "materia";
}

function gravarModo(m: Modo) {
  try {
    localStorage.setItem(CHAVE_MODO, m);
  } catch {
    /* sem armazenamento: só não lembra */
  }
}

function comCaneta(questaoId: string, conteudo: ReactNode) {
  return <CanetaPrf questaoId={questaoId}>{conteudo}</CanetaPrf>;
}

const NOMES: Record<string, string> = Object.fromEntries(GRUPOS.map((g) => [g.id, JUNTAR[g.id]?.nome ?? g.nome]));

const n = (v: number) => v.toLocaleString("pt-BR");
const questoesTxt = (v: number) => (v === 1 ? "questão" : "questões");

function paraOTopo() {
  window.scrollTo(0, 0);
  document.querySelector(".cx-conteudo")?.scrollTo?.(0, 0);
}

function Quantidades({
  valor,
  opcoes,
  total,
  comTodas,
  onEscolher,
}: {
  valor: number | "todas";
  opcoes: number[];
  total: number;
  comTodas?: boolean;
  onEscolher: (v: number | "todas") => void;
}) {
  const validas = opcoes.filter((o) => o < total);
  return (
    <div className="cx-campo">
      <span className="cx-campo-rotulo" id="cx-qtd-rotulo">
        Quantidade
      </span>
      <ul className="cx-chips cx-qtd" aria-labelledby="cx-qtd-rotulo">
        {validas.map((o) => (
          <li key={o}>
            <button type="button" aria-pressed={valor === o} onClick={() => onEscolher(o)}>
              {o}
            </button>
          </li>
        ))}
        {comTodas !== false && (
          <li>
            <button type="button" aria-pressed={valor === "todas" || (typeof valor === "number" && valor >= total)} onClick={() => onEscolher("todas")}>
              Todas ({n(total)})
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}

export default function TreinoUnido() {
  const materias = useMemo(montarMaterias, []);
  const [modo, setModo] = useState<Modo>(lerModo);
  const [materiaId, setMateriaId] = useState(materias[0]?.id ?? "");
  const [aula, setAula] = useState("");
  const [qtdMateria, setQtdMateria] = useState<number | "todas">(20);
  const [qtdAleatorio, setQtdAleatorio] = useState<number>(20);
  const lingua: Lingua = LINGUA_CURSO;
  const [cotas, setCotas] = useState<Record<string, number>>({});
  const [sessao, setSessao] = useState<{
    questions: Question<string>[];
    iniciadoEm: string;
    modo: QuizMode;
    /** Já respondidas antes da sessão: a resposta nova não entra na contagem nem no percentual. */
    jaRespondidas: Set<string>;
  } | null>(null);
  const [resultado, setResultado] = useState<QuizSessionResult<string> | null>(null);
  const [repetidas, setRepetidas] = useState(0);
  const [prova, setProva] = useState<{ salva: ProvaSalva; questoes: Question<string>[] } | null>(null);
  const [provaPendente, setProvaPendente] = useState<ProvaSalva | null>(lerProvaSalva);
  const [avisoProva, setAvisoProva] = useState("");
  // Muda a cada treino que termina, para o placar ler o progresso de novo.
  const [rodada, setRodada] = useState(0);

  const tentativas = useMemo(() => progresso.tentativas(), [rodada]);
  const ultima = useMemo(() => ultimaResposta(tentativas), [tentativas]);
  // Para sortear: a última resposta de verdade (com as repetidas), para a errada da última vez vir antes da acertada.
  const ultimaSorteio = useMemo(() => ultimaResposta(progresso.todasAsRespostas()), [rodada]);
  const porMateria = useMemo(() => new Map(materias.map((m) => [m.id, m])), [materias]);
  const todas = DADOS.banco.questoes;

  const materia = porMateria.get(materiaId) ?? materias[0];
  const conteudo = materia?.conteudos.find((c) => c.aula === aula);
  const escolhidas = conteudo?.questoes ?? materia?.questoes ?? [];

  const placar = useMemo(() => {
    let feitas = 0;
    let certas = 0;
    for (const q of escolhidas) {
      const u = ultima.get(q.id);
      if (u === undefined) continue;
      feitas++;
      if (u) certas++;
    }
    return { feitas, certas };
  }, [escolhidas, ultima]);

  const totalCotas = materias.reduce((s, m) => s + Math.min(cotas[m.id] ?? 0, m.questoes.length), 0);

  function trocarModo(m: Modo) {
    setModo(m);
    gravarModo(m);
  }

  function iniciar(questoes: Question<string>[], modoQuiz: QuizMode = "personalizado") {
    if (questoes.length === 0) return;
    setResultado(null);
    const jaRespondidas = new Set(progresso.tentativas().map((t) => t.questionId));
    setSessao({ questions: questoes, iniciadoEm: new Date().toISOString(), modo: modoQuiz, jaRespondidas });
    paraOTopo();
  }

  function iniciarMateria() {
    iniciar(paraSessao(escolher(escolhidas, qtdMateria, ultimaSorteio)));
  }

  function abrirProva(salva: ProvaSalva) {
    const questoes = questoesDaProva(salva, POR_ID);
    if (!questoes) {
      descartarProvaSalva();
      setProvaPendente(null);
      setAvisoProva("O banco mudou desde que você começou, então aquela prova não pôde continuar. Comece outra.");
      return;
    }
    setAvisoProva("");
    setResultado(null);
    setProva({ salva, questoes });
    paraOTopo();
  }

  /** Simulado no formato da banca (11/12/26): primeiro itens de Certo/Errado; múltipla escolha só completa a cota que faltar. */
  function escolherCE(questoes: QuestaoCurso[], q: number): QuestaoCurso[] {
    const ce = escolher(questoes.filter((x) => x.alternativas.length === 2), q, ultimaSorteio);
    if (ce.length >= q) return ce;
    return shuffle([...ce, ...escolher(questoes.filter((x) => x.alternativas.length !== 2), q - ce.length, ultimaSorteio)]);
  }

  /** Questões de um item da divisão: as da matéria (sem as aulas dos temas reforçados) ou as do próprio tema. */
  function questoesDoItem(id: string): QuestaoCurso[] {
    const tema = TEMAS.get(id);
    if (tema) return todas.filter((q) => q.aula === tema.aula);
    return (porMateria.get(idDaProva(id, lingua))?.questoes ?? []).filter((q) => !AULAS_TEMAS.has(q.aula));
  }

  function iniciarSimulado() {
    const lista = PROVA_2021.flatMap((b, bloco) =>
      b.itens.flatMap(([id, q]) => escolherCE(questoesDoItem(id), q).map((questao) => ({ q: questao, bloco }))),
    );
    if (lista.length > 0) abrirProva(novaProva(lista));
  }

  function descartarProva() {
    descartarProvaSalva();
    setProvaPendente(null);
  }

  function sairDaProva() {
    setProva(null);
    setProvaPendente(lerProvaSalva());
    setRodada((r) => r + 1);
    paraOTopo();
  }

  function refazerDaProva(ids: string[]) {
    setProva(null);
    setProvaPendente(lerProvaSalva());
    setRodada((r) => r + 1);
    const qs = ids.map((id) => POR_ID.get(id)).filter((q): q is QuestaoCurso => Boolean(q));
    iniciar(paraSessao(shuffle(qs)));
  }

  function iniciarAleatorio() {
    const lista = escolher(todas, qtdAleatorio, ultimaSorteio);
    iniciar(paraSessao(comTemasGarantidos(lista, DADOS.banco, TEMAS_REFORCADOS, ultimaSorteio)));
  }

  function iniciarMontado() {
    const lista = materias.flatMap((m) => {
      const q = Math.min(cotas[m.id] ?? 0, m.questoes.length);
      return q > 0 ? escolher(m.questoes, q, ultimaSorteio) : [];
    });
    iniciar(paraSessao(lista));
  }

  function mudarCota(id: string, valor: number, maximo: number) {
    const v = Math.max(0, Math.min(maximo, Math.round(Number.isFinite(valor) ? valor : 0)));
    setCotas((c) => ({ ...c, [id]: v }));
  }

  function cotasDaProva() {
    const c: Record<string, number> = {};
    for (const b of PROVA_2021)
      for (const [id, q] of b.itens) {
        const m = TEMAS.has(id) ? "dh" : idDaProva(id, lingua); // os temas reforçados moram em Direitos Humanos
        c[m] = (c[m] ?? 0) + q;
      }
    setCotas(c);
  }

  function finalizar(respostas: TentativaCurso[], extra?: { emBranco: string[] }) {
    if (!sessao) return;
    setRepetidas(respostas.filter((r) => sessao.jaRespondidas.has(r.questionId)).length);
    setResultado({
      mode: sessao.modo,
      total: respostas.length,
      acertos: respostas.filter((r) => r.acertou).length,
      respostas,
      iniciadoEm: sessao.iniciadoEm,
      finalizadoEm: new Date().toISOString(),
      emBranco: extra?.emBranco,
    });
    setSessao(null);
    setRodada((r) => r + 1);
    paraOTopo();
  }

  function voltar() {
    setSessao(null);
    setResultado(null);
    setRodada((r) => r + 1);
    paraOTopo();
  }

  /** Do painel Desempenho: até 20 do conteúdo, primeiro as nunca feitas, depois as erradas. */
  function treinarConteudo(questoes: QuestaoCurso[]) {
    iniciar(paraSessao(escolher(questoes, 20, ultimaSorteio)));
  }

  /** Do quadro de confiança: treina uma lista de questões (erros com certeza, acertos no chute). */
  function treinarLista(ids: string[]) {
    const qs = ids.map((id) => POR_ID.get(id)).filter((q): q is QuestaoCurso => Boolean(q));
    iniciar(paraSessao(shuffle(qs)));
  }

  function revisarErros() {
    if (!resultado) return;
    // Formato Cebraspe: as deixadas em branco voltam junto com as erradas.
    const erradas = [...resultado.respostas.filter((r) => !r.acertou).map((r) => r.questionId), ...(resultado.emBranco ?? [])]
      .map((id) => POR_ID.get(id))
      .filter((q): q is QuestaoCurso => Boolean(q));
    iniciar(paraSessao(shuffle(erradas)));
  }

  if (prova) {
    return (
      <div className="cx-treino-quiz">
        <ProvaCentral
          salva={prova.salva}
          questoes={prova.questoes}
          blocos={BLOCOS}
          nomes={NOMES}
          registrar={progresso.gravacao.registrar}
          emBranco={progresso.gravacao.emBranco}
          envolver={comCaneta}
          favorita={favoritas}
          onPausar={sairDaProva}
          onVoltar={sairDaProva}
          onRefazer={refazerDaProva}
        />
        <div className="prf-caneta-espaco" aria-hidden="true" />
      </div>
    );
  }

  if (sessao) {
    return (
      <div className="cx-treino-quiz">
        <Quiz
          questions={sessao.questions}
          modo={sessao.modo}
          onFinalizar={finalizar}
          onSair={voltar}
          gravacao={progresso.gravacao}
          curso={CURSO}
          envolverQuestao={comCaneta}
          jaRespondidas={sessao.jaRespondidas}
          cebraspe
          favorita={favoritas}
        />
        {/* Espaço no fim para a barra da caneta não cobrir os últimos botões. */}
        <div className="prf-caneta-espaco" aria-hidden="true" />
      </div>
    );
  }

  if (resultado) {
    return (
      <div className="cx-treino-quiz">
        <Result
          resultado={resultado}
          onVoltarHome={voltar}
          onRevisarErros={revisarErros}
          nomes={NOMES}
          repetidas={repetidas}
          cebraspe
        />
        <ConfiancaDaRodada tentativas={resultado.respostas} acasoDe={acasoDe} />
      </div>
    );
  }

  if (!materia) return <p className="cx-vazio">Ainda não há questões.</p>;

  const pctAcerto = placar.feitas > 0 ? Math.round((placar.certas / placar.feitas) * 100) : null;
  const dica = MODOS.find((m) => m.id === modo)?.dica;
  const nomeLingua = NOME_LINGUA[lingua];
  const nuncaNoBanco = todas.reduce((s, q) => s + (ultima.has(q.id) ? 0 : 1), 0);

  return (
    <div className="cx-hubs">
      <p className="cx-intro">Todas as questões, de todos os cursos, juntas. Escolha como quer treinar.</p>

      <ul className="cx-chips cx-modos" aria-label="Como treinar">
        {MODOS.map((m) => (
          <li key={m.id}>
            <button type="button" aria-pressed={modo === m.id} onClick={() => trocarModo(m.id)}>
              <TextoEmoji texto={m.rotulo} />
            </button>
          </li>
        ))}
      </ul>

      <section className="cx-card cx-treino" aria-label={MODOS.find((m) => m.id === modo)?.rotulo}>
        <p className="cx-treino-dica">{dica}</p>

        {modo === "materia" && (
          <>
            <label className="cx-campo">
              <span className="cx-campo-rotulo">Matéria</span>
              <select
                value={materia.id}
                onChange={(e) => {
                  setMateriaId(e.target.value);
                  setAula("");
                }}
              >
                {materias.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nome} ({n(m.questoes.length)})
                  </option>
                ))}
              </select>
            </label>

            <label className="cx-campo">
              <span className="cx-campo-rotulo">Conteúdo</span>
              <select value={conteudo?.aula ?? ""} onChange={(e) => setAula(e.target.value)}>
                <option value="">Todo o conteúdo ({n(materia.questoes.length)})</option>
                {materia.conteudos.map((c) => (
                  <option key={c.aula} value={c.aula}>
                    {c.nome} ({n(c.questoes.length)})
                  </option>
                ))}
              </select>
            </label>

            <Quantidades valor={qtdMateria} opcoes={[10, 20, 30, 50]} total={escolhidas.length} onEscolher={setQtdMateria} />

            <p className="cx-treino-resumo">
              <strong>{n(qtdMateria === "todas" ? escolhidas.length : Math.min(qtdMateria, escolhidas.length))}</strong>{" "}
              de {n(escolhidas.length)} {questoesTxt(escolhidas.length)}
              {placar.feitas > 0 && (
                <>
                  {" "}
                  · {n(placar.feitas)} já respondidas · {pctAcerto}% de acerto
                </>
              )}
            </p>

            <button type="button" className="botao botao-ouro cx-treino-iniciar" onClick={iniciarMateria}>
              Iniciar treino →
            </button>
          </>
        )}

        {modo === "simulado" && (
          <>
            <div className="cx-dist">
              {PROVA_2021.map((b) => (
                <div key={b.bloco} className="cx-dist-bloco">
                  <h3 className="cx-dist-titulo">
                    <span>{b.bloco}</span>
                    <span>{b.itens.reduce((s, [, q]) => s + q, 0)}</span>
                  </h3>
                  <ul>
                    {b.itens.map(([id, q]) => (
                      <li key={id}>
                        <span>{id === LINGUA
                            ? `Língua estrangeira (${nomeLingua})`
                            : (TEMAS.get(id)?.nome ?? porMateria.get(id)?.nome ?? id)}</span>
                        <span className="cx-chip-n">{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="cx-treino-resumo">
              <strong>{TOTAL_2021}</strong> questões · na ordem da prova, bloco por bloco · gabarito só no fim
            </p>

            {avisoProva && <p className="cx-prova-aviso">{avisoProva}</p>}

            {provaPendente ? (
              <div className="cx-prova-pendente">
                <p>
                  Você tem uma prova em andamento:{" "}
                  <strong>
                    {provaPendente.respostas.filter((r) => r !== null).length} de {provaPendente.itens.length}
                  </strong>{" "}
                  marcadas · <Emoji e="⏱" /> {relogio(provaPendente.decorridoMs)}
                </p>
                <div className="cx-card-acoes">
                  <button type="button" className="botao botao-ouro" onClick={() => abrirProva(provaPendente)}>
                    Continuar prova →
                  </button>
                  <button type="button" className="botao" onClick={descartarProva}>
                    Descartar
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className="botao botao-ouro cx-treino-iniciar" onClick={iniciarSimulado}>
                Iniciar simulado →
              </button>
            )}
          </>
        )}

        {modo === "aleatorio" && (
          <>
            <Quantidades
              valor={qtdAleatorio}
              opcoes={[10, 20, 30, 50, 100]}
              total={todas.length}
              comTodas={false}
              onEscolher={(v) => setQtdAleatorio(v === "todas" ? todas.length : v)}
            />
            <p className="cx-treino-resumo">
              <strong>{n(qtdAleatorio)}</strong> questões de {materias.length} matérias · {n(nuncaNoBanco)} de{" "}
              {n(todas.length)} você ainda não respondeu
            </p>
            <button type="button" className="botao botao-ouro cx-treino-iniciar" onClick={iniciarAleatorio}>
              Iniciar treino →
            </button>
          </>
        )}

        {modo === "montar" && (
          <>
            <div className="cx-cotas-acoes">
              <button type="button" className="botao" onClick={cotasDaProva}>
                Preencher como a prova
              </button>
              <button type="button" className="botao" onClick={() => setCotas({})} disabled={totalCotas === 0}>
                Zerar
              </button>
            </div>

            <ul className="cx-cotas">
              {materias.map((m) => {
                const v = Math.min(cotas[m.id] ?? 0, m.questoes.length);
                const max = m.questoes.length;
                return (
                  <li key={m.id} className={v > 0 ? "cx-cota-ativa" : undefined}>
                    <span className="cx-cota-nome">
                      {m.nome} <span className="cx-cota-max">de {n(max)}</span>
                    </span>
                    <span className="cx-passo">
                      <button
                        type="button"
                        aria-label={`Menos 5 de ${m.nome}`}
                        onClick={() => mudarCota(m.id, v - 5, max)}
                        disabled={v === 0}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={max}
                        value={v}
                        aria-label={`Questões de ${m.nome}`}
                        onChange={(e) => mudarCota(m.id, e.target.valueAsNumber, max)}
                        onFocus={(e) => e.target.select()}
                      />
                      <button
                        type="button"
                        aria-label={`Mais 5 de ${m.nome}`}
                        onClick={() => mudarCota(m.id, v + 5, max)}
                        disabled={v >= max}
                      >
                        +
                      </button>
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="cx-treino-resumo" aria-live="polite">
              Total: <strong>{n(totalCotas)}</strong> {questoesTxt(totalCotas)}
            </p>

            <button
              type="button"
              className="botao botao-ouro cx-treino-iniciar"
              onClick={iniciarMontado}
              disabled={totalCotas === 0}
            >
              Iniciar treino →
            </button>
          </>
        )}

        {(modo === "historico" || modo === "favoritas") && (
          <HistoricoQuestoes
            progresso={progresso}
            favoritas={favoritas}
            nomes={NOMES}
            rodada={rodada}
            soFavoritas={modo === "favoritas"}
            onTreinar={treinarLista}
          />
        )}

        {modo === "desempenho" && <DesempenhoConteudos materias={materias} ultima={ultima} onTreinar={treinarConteudo} />}

        {modo !== "historico" && modo !== "favoritas" && modo !== "desempenho" && (
          <p className="cx-card-nota">
            {modo === "simulado"
              ? "Itens de Certo/Errado, na mesma quantidade por matéria da prova. Primeiro as que você nunca respondeu. Dá para sair e continuar depois."
              : "Primeiro vêm as que você nunca respondeu, depois as que errou. Pode sair quando quiser."}
          </p>
        )}
      </section>

      <PainelConfianca tentativas={tentativas} nomes={NOMES} acasoDe={acasoDe} onTreinar={treinarLista} />
    </div>
  );
}

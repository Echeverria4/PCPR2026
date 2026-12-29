import { useEffect, useRef, useState, type ReactNode } from "react";
import Alternativa from "../components/Alternativa";
import { shuffle } from "../lib/quizEngine";
import { ROTULO_CONFIANCA } from "../data/retaFinal";
import type { AttemptRecord, Confianca, Question } from "../lib/types";
import { Emoji } from "../icones/Emoji";
import LeiNoTexto from "../prf/cursos/completo/prf-policial/livro/LeiNoTexto";
import AvisoLei from "../prf/cursos/completo/prf-policial/livro/AvisoLei";

/**
 * Simulado PRF em modo prova (13/11/26): como no dia da prova, o gabarito só aparece depois de entregar. Dá para
 * marcar, trocar ou deixar em branco, andar entre as questões e ver o cartão-resposta. O andamento fica salvo no
 * aparelho (sai e continua depois). Ao entregar, as respondidas gravam no progresso; nota no estilo da banca (cada errada anula uma certa;
 * em branco não ganha nem perde ponto), pedido de 11/12/26 para todo simulado.
 * Também serve às Provas anteriores (modo cebraspe): itens reais de Certo/Errado com nota líquida, sem gravar no
 * progresso (sem registrar).
 */

export interface BlocoProva {
  nome: string;
  total: number;
}

/** O que fica salvo: só ids, ordem das alternativas e respostas; o texto vem do banco ao continuar. */
export interface ProvaSalva {
  v: 1;
  iniciadaEm: string;
  itens: { id: string; bloco: number; ordem: number[] }[];
  respostas: (number | null)[];
  respondidaEm: (string | null)[];
  tempoMs: number[];
  riscadas: number[][];
  /** Certeza, Dúvida ou Chute marcado em cada questão (provas salvas antes de 18/11/26 não têm). */
  confiancas?: (Confianca | null)[];
  atual: number;
  decorridoMs: number;
}

const NIVEIS = Object.keys(ROTULO_CONFIANCA) as Confianca[];

const CHAVE = "cx:prova:andamento:v1";
const LETRAS = ["A", "B", "C", "D", "E"];
const LETRAS_CE = ["C", "E"];

export function lerProvaSalva(chave = CHAVE): ProvaSalva | null {
  try {
    const bruto = localStorage.getItem(chave);
    if (!bruto) return null;
    const p = JSON.parse(bruto) as ProvaSalva;
    const n = p?.itens?.length ?? 0;
    if (p?.v !== 1 || n === 0 || p.respostas?.length !== n || p.tempoMs?.length !== n) return null;
    return p;
  } catch {
    return null;
  }
}

function gravarProva(p: ProvaSalva | null, chave = CHAVE) {
  try {
    if (p) localStorage.setItem(chave, JSON.stringify(p));
    else localStorage.removeItem(chave);
  } catch {
    /* sem armazenamento: a prova vale só enquanto a tela estiver aberta */
  }
}

export function descartarProvaSalva(chave = CHAVE) {
  gravarProva(null, chave);
}

/** Resultado de uma prova entregue (no modo Cebraspe, a nota líquida é certas − erradas). */
export interface ResultadoEntrega {
  certas: number;
  erradas: number;
  branco: number;
  liquida: number;
  total: number;
  decorridoMs: number;
}

function contar(prova: ProvaSalva, questoes: Question<string>[]) {
  const situacao = questoes.map((q, k) => {
    const r = prova.respostas[k];
    return r === null ? "branco" : r === q.correta ? "certa" : "errada";
  });
  const certas = situacao.filter((s) => s === "certa").length;
  const branco = situacao.filter((s) => s === "branco").length;
  const erradas = questoes.length - certas - branco;
  return { situacao, certas, erradas, branco };
}

/** Prova nova: cada questão com o bloco e a ordem sorteada das alternativas (as de caderno ficam como estão). */
export function novaProva(lista: { q: Question<string>; bloco: number }[]): ProvaSalva {
  const n = lista.length;
  return {
    v: 1,
    iniciadaEm: new Date().toISOString(),
    itens: lista.map(({ q, bloco }) => {
      const base = q.alternativas.map((_, i) => i);
      return { id: q.id, bloco, ordem: q.ordemFixa ? base : shuffle(base) };
    }),
    respostas: Array(n).fill(null),
    respondidaEm: Array(n).fill(null),
    tempoMs: Array(n).fill(0),
    riscadas: Array.from({ length: n }, () => []),
    atual: 0,
    decorridoMs: 0,
  };
}

/** Monta as questões na ordem salva; se alguma saiu do banco, a prova salva não serve mais. */
export function questoesDaProva(p: ProvaSalva, porId: Map<string, Question<string>>): Question<string>[] | null {
  const qs: Question<string>[] = [];
  for (const it of p.itens) {
    const q = porId.get(it.id);
    if (!q || it.ordem.length !== q.alternativas.length) return null;
    const alternativas = it.ordem.map((i) => q.alternativas[i]) as Question<string>["alternativas"];
    const correta = it.ordem.indexOf(q.correta) as Question<string>["correta"];
    qs.push({ ...q, alternativas, correta });
  }
  return qs;
}

export function relogio(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(seg).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

const letrasDe = (q: Question<string>) => (q.alternativas.length === 2 ? LETRAS_CE : LETRAS);

/** Numeração pelo caderno: "item" (Certo/Errado) ou "questao" (múltipla escolha de prova real). */
type Numeracao = "item" | "questao";

/** Rótulo da questão: em prova real, o número do item ou da questão no caderno. */
const rotuloDe = (q: Question<string>, k: number, numeracao?: Numeracao) =>
  numeracao && q.prova ? `${numeracao === "item" ? "Item" : "Questão"} ${q.prova.numero}` : `Questão ${k + 1}`;
const numeroDe = (q: Question<string>, k: number, numeracao?: Numeracao) =>
  numeracao && q.prova ? q.prova.numero : k + 1;

function paraOTopo() {
  window.scrollTo(0, 0);
  document.querySelector(".cx-conteudo")?.scrollTo?.(0, 0);
}

interface Props {
  salva: ProvaSalva;
  questoes: Question<string>[];
  blocos: BlocoProva[];
  nomes: Record<string, string>;
  /** Sem ele, as respostas não entram no progresso do curso. */
  registrar?: (r: AttemptRecord<string>) => void | Promise<void>;
  /** Item deixado em branco na entrega: vai para a fila de revisão e entra no "Treinar" do resultado. */
  emBranco?: (questionId: string) => void;
  envolver?: (questaoId: string, conteudo: ReactNode) => ReactNode;
  /** Sai sem entregar: a prova continua salva. */
  onPausar: () => void;
  /** Depois de entregar. */
  onVoltar: () => void;
  onRefazer?: (ids: string[]) => void;
  /** Onde o andamento fica salvo (padrão: o do Simulado PRF). */
  chave?: string;
  titulo?: string;
  tituloResultado?: string;
  notaResultado?: ReactNode;
  /** Prova real de Certo/Errado: item pelo número do caderno e nota líquida (certas − erradas). */
  cebraspe?: boolean;
  /** Prova real de múltipla escolha: questão pelo número do caderno (a nota segue a comum). */
  numeroOriginal?: boolean;
  onEntregue?: (r: ResultadoEntrega) => void;
  /** Estrela de favoritar o item (29/12/26). Sem isso, a tela fica como sempre. */
  favorita?: { tem: (id: string) => boolean; alternar: (id: string) => void };
}

export default function ProvaCentral(props: Props) {
  const [prova, setProva] = useState<ProvaSalva>(props.salva);
  /** Só para redesenhar a estrela depois de trocar. */
  const [, setTrocasFavorita] = useState(0);
  const [entregue, setEntregue] = useState<{ fimMs: number } | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const [cartaoAberto, setCartaoAberto] = useState(false);
  const [agora, setAgora] = useState(() => Date.now());
  const desde = useRef(Date.now());
  const provaRef = useRef(prova);
  provaRef.current = prova;

  const { questoes, blocos, nomes, cebraspe } = props;
  const numeracao: Numeracao | undefined = cebraspe ? "item" : props.numeroOriginal ? "questao" : undefined;
  const chave = props.chave ?? CHAVE;
  const gravar = (p: ProvaSalva | null) => gravarProva(p, chave);
  const total = questoes.length;
  const i = prova.atual;
  const q = questoes[i];
  const letras = letrasDe(q);
  const respondidas = prova.respostas.filter((r) => r !== null).length;
  const emBranco = total - respondidas;
  const decorrido = prova.decorridoMs + (entregue ? 0 : Math.max(0, agora - desde.current));

  /** Soma o tempo desde a última marcação na questão aberta e no total. */
  function fecharTempo(p: ProvaSalva): ProvaSalva {
    const t = Date.now();
    const passou = Math.max(0, t - desde.current);
    desde.current = t;
    const tempoMs = [...p.tempoMs];
    tempoMs[p.atual] += passou;
    return { ...p, tempoMs, decorridoMs: p.decorridoMs + passou };
  }

  function atualizar(f: (p: ProvaSalva) => ProvaSalva) {
    const nova = f(fecharTempo(provaRef.current));
    provaRef.current = nova;
    setProva(nova);
    gravar(nova);
  }

  // Grava já ao abrir, para "continuar depois" valer mesmo sem marcar nada.
  useEffect(() => {
    gravar(provaRef.current);
  }, []);

  // Relógio da prova; com a aba escondida o tempo para e o andamento fica gravado.
  useEffect(() => {
    if (entregue) return;
    const id = window.setInterval(() => setAgora(Date.now()), 1000);
    const mudou = () => {
      if (document.visibilityState === "hidden") {
        const p = fecharTempo(provaRef.current);
        provaRef.current = p;
        setProva(p);
        gravar(p);
      } else {
        desde.current = Date.now();
      }
    };
    document.addEventListener("visibilitychange", mudou);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", mudou);
    };
  }, [entregue]);

  function marcar(idx: number) {
    atualizar((p) => {
      const respostas = [...p.respostas];
      const respondidaEm = [...p.respondidaEm];
      respostas[p.atual] = respostas[p.atual] === idx ? null : idx;
      respondidaEm[p.atual] = respostas[p.atual] === null ? null : new Date().toISOString();
      return { ...p, respostas, respondidaEm };
    });
  }

  function confiar(c: Confianca) {
    atualizar((p) => {
      const confiancas = p.confiancas ? [...p.confiancas] : Array<Confianca | null>(p.itens.length).fill(null);
      confiancas[p.atual] = confiancas[p.atual] === c ? null : c;
      return { ...p, confiancas };
    });
  }

  function riscar(idx: number) {
    atualizar((p) => {
      const riscadas = p.riscadas.map((r) => [...r]);
      const atual = riscadas[p.atual] ?? [];
      riscadas[p.atual] = atual.includes(idx) ? atual.filter((x) => x !== idx) : [...atual, idx];
      return { ...p, riscadas };
    });
  }

  function irPara(n: number) {
    if (n < 0 || n >= total) return;
    atualizar((p) => ({ ...p, atual: n }));
    setConfirmando(false);
    paraOTopo();
  }

  function pausar() {
    gravar(fecharTempo(provaRef.current));
    props.onPausar();
  }

  function entregar() {
    const p = fecharTempo(provaRef.current);
    const registrar = props.registrar;
    p.itens.forEach((it, k) => {
      const r = p.respostas[k];
      if (r === null) {
        props.emBranco?.(it.id);
        return;
      }
      if (!registrar) return;
      void registrar({
        questionId: it.id,
        materia: questoes[k].materia,
        acertou: r === questoes[k].correta,
        respondidaEm: p.respondidaEm[k] ?? new Date().toISOString(),
        tempoMs: p.tempoMs[k],
        modo: "simulado",
        confianca: p.confiancas?.[k] ?? undefined,
      });
    });
    gravar(null);
    const c = contar(p, questoes);
    props.onEntregue?.({
      certas: c.certas,
      erradas: c.erradas,
      branco: c.branco,
      liquida: c.certas - c.erradas,
      total,
      decorridoMs: p.decorridoMs,
    });
    provaRef.current = p;
    setProva(p);
    setEntregue({ fimMs: p.decorridoMs });
    setConfirmando(false);
    paraOTopo();
  }

  if (entregue) {
    return (
      <ResultadoProva
        prova={prova}
        questoes={questoes}
        blocos={blocos}
        nomes={nomes}
        onVoltar={props.onVoltar}
        onRefazer={props.onRefazer}
        refazerBranco={Boolean(props.emBranco)}
        titulo={props.tituloResultado ?? "Simulado PRF entregue"}
        nota={
          props.notaResultado ??
          `As respondidas entraram no seu progresso da PRF Policial (as erradas${props.emBranco ? " e as em branco" : ""} vão para a revisão). Nota no estilo da banca: cada errada anula uma certa; em branco não ganha nem perde ponto.`
        }
        cebraspe
        numeracao={numeracao}
      />
    );
  }

  const bloco = blocos[prova.itens[i].bloco];
  const marcada = prova.respostas[i];
  const riscadas = prova.riscadas[i] ?? [];
  const envolver = props.envolver ?? ((_: string, c: ReactNode) => c);

  return (
    <div className="cx-prova">
      <div className="quiz-header">
        <span>{props.titulo ?? "Simulado PRF · modo prova"}</span>
        <span className="quiz-cronometro" aria-label="Tempo de prova">
          <Emoji e="⏱" /> {relogio(decorrido)}
        </span>
        <span>
          {numeracao ? `${rotuloDe(q, i, numeracao)} · ${i + 1} de ${total}` : `Questão ${i + 1} de ${total}`}
        </span>
      </div>
      <div className="progresso-barra" aria-hidden="true">
        <div className="progresso-fill" style={{ width: `${(respondidas / total) * 100}%` }} />
      </div>
      <p className="cx-prova-status">
        {respondidas} de {total} marcadas · {emBranco} em branco · o gabarito sai só quando você entregar
      </p>

      <div className="questao-card">
        <div className="questao-tags">
          <span className="questao-tag">{bloco?.nome}</span>
          <span className="questao-tag">{nomes[q.materia] ?? q.materia}</span>
          {props.favorita && (
            <button
              type="button"
              className={`questao-favorita ${props.favorita.tem(q.id) ? "questao-favorita-ativa" : ""}`}
              aria-pressed={props.favorita.tem(q.id)}
              title="As favoritas ficam em Questões › Favoritas, para rever e treinar de novo"
              onClick={() => {
                props.favorita?.alternar(q.id);
                setTrocasFavorita((n) => n + 1);
              }}
            >
              {props.favorita.tem(q.id) ? "★ Favorita" : "☆ Favoritar"}
            </button>
          )}
        </div>
        {envolver(
          q.id,
          <>
            <p className="questao-enunciado">{q.enunciado}</p>
            <div className="alternativas">
              {q.alternativas.map((alt, idx) => (
                <Alternativa
                  key={idx}
                  letra={letras[idx]}
                  texto={alt}
                  classe={marcada === idx ? "cx-marcada" : ""}
                  eliminada={riscadas.includes(idx)}
                  onEscolher={() => marcar(idx)}
                  onRiscar={() => riscar(idx)}
                />
              ))}
            </div>
          </>,
        )}
        <p className="cx-prova-dica">
          {marcada === null
            ? cebraspe
              ? "Toque em Certo ou Errado. Em branco não ganha nem perde ponto."
              : "Toque numa alternativa para marcar. Cada errada anula uma certa; em branco não ganha nem perde ponto."
            : `Marcada: ${cebraspe ? q.alternativas[marcada] : letras[marcada]}. Toque nela de novo para apagar.`}
        </p>
        <div className="confianca-linha">
          <span className="confianca-rotulo">Confiança:</span>
          {NIVEIS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={prova.confiancas?.[i] === c}
              className={`confianca-chip confianca-${c} ${prova.confiancas?.[i] === c ? "confianca-ativa" : ""}`}
              onClick={() => confiar(c)}
            >
              {ROTULO_CONFIANCA[c]}
            </button>
          ))}
        </div>

        <div className="cx-prova-nav">
          <button type="button" className="botao" onClick={() => irPara(i - 1)} disabled={i === 0}>
            ← Anterior
          </button>
          <button
            type="button"
            className="botao"
            aria-expanded={cartaoAberto}
            onClick={() => setCartaoAberto((v) => !v)}
          >
            Cartão-resposta
          </button>
          <button type="button" className="botao" onClick={() => irPara(i + 1)} disabled={i === total - 1}>
            Próxima →
          </button>
        </div>
      </div>

      {cartaoAberto && (
        <section className="cx-card cx-prova-cartao" aria-label="Cartão-resposta">
          {blocos.map((b, bi) => (
            <div key={b.nome} className="cx-prova-cartao-bloco">
              <h3 className="cx-dist-titulo">
                <span>{b.nome}</span>
                <span>
                  {prova.itens.filter((it, k) => it.bloco === bi && prova.respostas[k] !== null).length}/{b.total}
                </span>
              </h3>
              <ol className="cx-prova-grade">
                {prova.itens.map((it, k) =>
                  it.bloco !== bi ? null : (
                    <li key={k}>
                      <button
                        type="button"
                        className={`${prova.respostas[k] !== null ? "cx-feita" : ""} ${k === i ? "cx-atual" : ""}`}
                        aria-current={k === i ? "true" : undefined}
                        aria-label={`${rotuloDe(questoes[k], k, numeracao)}${prova.respostas[k] !== null ? ", marcada" : ", em branco"}`}
                        onClick={() => irPara(k)}
                      >
                        <span>{numeroDe(questoes[k], k, numeracao)}</span>
                        <small>{prova.respostas[k] !== null ? letrasDe(questoes[k])[prova.respostas[k]!] : " "}</small>
                      </button>
                    </li>
                  ),
                )}
              </ol>
            </div>
          ))}
        </section>
      )}

      {confirmando ? (
        <section className="cx-card cx-prova-confirma" role="alertdialog" aria-label="Entregar a prova">
          <p>
            {emBranco > 0
              ? cebraspe
                ? `Você deixou ${emBranco} ${emBranco === 1 ? "item" : "itens"} em branco. Em branco não ganha nem perde ponto. Entregar?`
                : `Você deixou ${emBranco} ${emBranco === 1 ? "questão" : "questões"} em branco. Em branco não ganha nem perde ponto. Entregar?`
              : "Entregar a prova? Depois de entregar não dá para mudar as respostas."}
          </p>
          <div className="cx-card-acoes">
            <button type="button" className="botao botao-ouro" onClick={entregar}>
              Entregar
            </button>
            <button type="button" className="botao" onClick={() => setConfirmando(false)}>
              Voltar à prova
            </button>
          </div>
        </section>
      ) : (
        <div className="cx-prova-fim">
          <button type="button" className="botao botao-ouro" onClick={() => setConfirmando(true)}>
            Entregar prova
          </button>
          <button type="button" className="botao" onClick={pausar}>
            Sair e continuar depois
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Depois de entregar ----------

type Filtro = "erradas" | "branco" | "todas";

function ResultadoProva({
  prova,
  questoes,
  blocos,
  nomes,
  onVoltar,
  onRefazer,
  refazerBranco,
  titulo,
  nota,
  cebraspe,
  numeracao,
}: {
  prova: ProvaSalva;
  questoes: Question<string>[];
  blocos: BlocoProva[];
  nomes: Record<string, string>;
  onVoltar: () => void;
  onRefazer?: (ids: string[]) => void;
  /** As em branco também entram no "Treinar". */
  refazerBranco?: boolean;
  titulo: string;
  nota: ReactNode;
  cebraspe?: boolean;
  numeracao?: Numeracao;
}) {
  const total = questoes.length;
  const { situacao, certas: acertos, erradas, branco } = contar(prova, questoes);
  const pct = total > 0 ? Math.round((acertos / total) * 100) : 0;
  const liquida = acertos - erradas;

  const porBloco = blocos.map((b, bi) => {
    let certas = 0;
    let erros = 0;
    let n = 0;
    prova.itens.forEach((it, k) => {
      if (it.bloco !== bi) return;
      n++;
      if (situacao[k] === "certa") certas++;
      if (situacao[k] === "errada") erros++;
    });
    return { nome: b.nome, certas, erros, n };
  });

  const contagem = new Map<string, { certas: number; erros: number; n: number }>();
  questoes.forEach((q, k) => {
    const nome = nomes[q.materia] ?? q.materia;
    const v = contagem.get(nome) ?? { certas: 0, erros: 0, n: 0 };
    v.n++;
    if (situacao[k] === "certa") v.certas++;
    if (situacao[k] === "errada") v.erros++;
    contagem.set(nome, v);
  });
  const porMateria = [...contagem.entries()];

  // Só as respondidas: em branco não tem acerto nem erro para comparar com a confiança marcada.
  const porConfianca = NIVEIS.map((c) => {
    let certas = 0;
    let erros = 0;
    prova.itens.forEach((_, k) => {
      if (prova.confiancas?.[k] !== c) return;
      if (situacao[k] === "certa") certas++;
      if (situacao[k] === "errada") erros++;
    });
    return { c, certas, erros };
  }).filter((v) => v.certas + v.erros > 0);

  const [filtro, setFiltro] = useState<Filtro>(erradas > 0 ? "erradas" : branco > 0 ? "branco" : "todas");
  const [verCorrecao, setVerCorrecao] = useState(false);
  const paraRefazer = onRefazer
    ? prova.itens.filter((_, k) => situacao[k] === "errada" || (refazerBranco && situacao[k] === "branco")).map((it) => it.id)
    : [];
  const brancoNoTreino = refazerBranco ? branco : 0;
  const lista = questoes
    .map((q, k) => ({ q, k }))
    .filter(({ k }) =>
      filtro === "todas" ? true : filtro === "erradas" ? situacao[k] === "errada" : situacao[k] === "branco",
    );

  return (
    <div className="cx-prova">
      <section className="cx-card cx-prova-nota" aria-label="Resultado do simulado">
        <h2 className="cx-card-titulo">{titulo}</h2>
        {cebraspe ? (
          <p className="cx-prova-placar">
            <strong>{liquida}</strong> {Math.abs(liquida) === 1 ? "ponto" : "pontos"} de {total}
            <small className="cx-prova-conta">
              nota líquida: {acertos} certas − {erradas} erradas
            </small>
          </p>
        ) : (
          <p className="cx-prova-placar">
            <strong>{acertos}</strong> de {total} · {pct}%
          </p>
        )}
        <ul className="cx-prova-resumo">
          <li>✓ {acertos} certas</li>
          <li>✗ {erradas} erradas</li>
          <li>○ {branco} em branco</li>
          <li><Emoji e="⏱" /> {relogio(prova.decorridoMs)}</li>
        </ul>

        <div className="cx-dist">
          {porBloco.map((b) => (
            <div key={b.nome} className="cx-dist-bloco">
              <h3 className="cx-dist-titulo">
                <span>{b.nome}</span>
                <span>
                  {cebraspe ? `${b.certas - b.erros} pts (${b.certas}✓ ${b.erros}✗ de ${b.n})` : `${b.certas}/${b.n}`}
                </span>
              </h3>
            </div>
          ))}
        </div>

        <h3 className="cx-prova-sub">Por matéria</h3>
        <ul className="cx-prova-materias">
          {porMateria.map(([nome, v]) => (
            <li key={nome}>
              <span>{nome}</span>
              <span className="cx-chip-n">{cebraspe ? `${v.certas}✓ ${v.erros}✗ /${v.n}` : `${v.certas}/${v.n}`}</span>
            </li>
          ))}
        </ul>

        {porConfianca.length > 0 && (
          <>
            <h3 className="cx-prova-sub">Por confiança</h3>
            <ul className="cx-prova-materias">
              {porConfianca.map((v) => (
                <li key={v.c}>
                  <span>
                    {ROTULO_CONFIANCA[v.c]} · {Math.round((v.certas / (v.certas + v.erros)) * 100)}% de acerto
                  </span>
                  <span className="cx-chip-n">
                    {cebraspe
                      ? `${v.certas}✓ ${v.erros}✗ = ${v.certas - v.erros > 0 ? "+" : ""}${v.certas - v.erros} pts`
                      : `${v.certas}/${v.certas + v.erros}`}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="cx-card-acoes">
          <button type="button" className="botao botao-ouro" onClick={() => setVerCorrecao((v) => !v)} aria-expanded={verCorrecao}>
            {verCorrecao ? "Esconder a correção" : "Ver correção"}
          </button>
          {onRefazer && paraRefazer.length > 0 && (
            <button type="button" className="botao" onClick={() => onRefazer(paraRefazer)}>
              {brancoNoTreino > 0
                ? erradas > 0
                  ? `Treinar as ${erradas} ${erradas === 1 ? "errada" : "erradas"} e ${brancoNoTreino} em branco`
                  : `Treinar ${brancoNoTreino === 1 ? "a 1 em branco" : `as ${brancoNoTreino} em branco`}`
                : `Treinar as ${paraRefazer.length === 1 ? "1 errada" : `${paraRefazer.length} erradas`}`}
            </button>
          )}
          <button type="button" className="botao" onClick={onVoltar}>
            Voltar
          </button>
        </div>
        <p className="cx-card-nota">{nota}</p>
      </section>

      {verCorrecao && (
        <section className="cx-card cx-prova-correcao" aria-label="Correção">
          <ul className="cx-chips cx-qtd" aria-label="Mostrar">
            {(
              [
                ["erradas", `Erradas (${erradas})`],
                ["branco", `Em branco (${branco})`],
                ["todas", `Todas (${total})`],
              ] as const
            ).map(([f, rot]) => (
              <li key={f}>
                <button type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
                  {rot}
                </button>
              </li>
            ))}
          </ul>

          {lista.length === 0 && <p className="cx-vazio">Nenhuma questão aqui.</p>}

          <ol className="cx-prova-lista">
            {lista.map(({ q, k }) => (
              <ItemCorrecao
                key={q.id}
                q={q}
                k={k}
                resposta={prova.respostas[k]}
                situacao={situacao[k]}
                nomes={nomes}
                numeracao={numeracao}
              />
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

function ItemCorrecao({
  q,
  k,
  resposta,
  situacao,
  nomes,
  numeracao,
}: {
  q: Question<string>;
  k: number;
  resposta: number | null;
  situacao: string;
  nomes: Record<string, string>;
  numeracao?: Numeracao;
}) {
  const letras = letrasDe(q);
  const icone = situacao === "certa" ? "✓" : situacao === "errada" ? "✗" : "○";
  return (
    <li>
      <details className={`cx-prova-item cx-prova-${situacao}`}>
        <summary>
          <span className="cx-prova-icone" aria-hidden="true">
            {icone}
          </span>
          <span>
            {rotuloDe(q, k, numeracao)} · {nomes[q.materia] ?? q.materia}
          </span>
          <span className="cx-prova-gab">
            {resposta === null ? "em branco" : `você: ${letras[resposta]}`} · gabarito: {letras[q.correta]}
          </span>
        </summary>
        <div className="questao-tags">
          <span className="questao-tag">{q.topico}</span>
          {q.fonte && <span className="questao-tag questao-tag-fonte">{q.fonte}</span>}
          {q.compartilhada && <span className="questao-tag questao-tag-fonte"><Emoji e="📚" /> {q.compartilhada}</span>}
        </div>
        <p className="questao-enunciado">{q.enunciado}</p>
        <div className="alternativas">
          {q.alternativas.map((alt, idx) => (
            <Alternativa
              key={idx}
              letra={letras[idx]}
              texto={alt}
              classe={idx === q.correta ? "correta" : idx === resposta ? "errada" : ""}
              disabled
              eliminada={false}
              onEscolher={() => {}}
            />
          ))}
        </div>
        <div className="explicacao">
          <AvisoLei id={q.id} />
          <strong>Gabarito: {q.alternativas.length === 2 ? (q.alternativas as string[])[q.correta] : letras[q.correta]}. </strong>
          <LeiNoTexto texto={q.explicacao} materia={q.materia} contexto={q.enunciado} />
          {q.explicacaoErradas && (
            <p className="explicacao-erradas">
              <strong>Por que as outras estão erradas:</strong>{" "}
              <LeiNoTexto texto={q.explicacaoErradas} materia={q.materia} contexto={q.enunciado} />
            </p>
          )}
          {q.pegadinha && (
            <div className="explicacao-extra">
              <p>
                <strong>Armadilha:</strong> {q.pegadinha}
              </p>
            </div>
          )}
          {(q.prova?.observacao || q.prova?.pendencia) && (
            <div className="explicacao-extra">
              <p>
                <strong>Aviso:</strong> {[q.prova.observacao, q.prova.pendencia].filter(Boolean).join(" ")}
              </p>
            </div>
          )}
        </div>
      </details>
    </li>
  );
}

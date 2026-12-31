import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Quiz from "../../../components/Quiz";
import Result from "../../../components/Result";
import type { CursoId } from "../../../data/cursos";
import { computeStats, focoRecomendado } from "../../../lib/storage";
import type { Question, QuizMode, QuizSessionResult } from "../../../lib/types";
import type { ExtrasAula, ModuloAulas, TelaAulas } from "../../aulas/AulasCurso";
import { gruposAtuais } from "../../aulas/catalogo";
import { useEstudo } from "../../aulas/estudo";
import { abrirCaderno } from "../../caderno/painel";
import CanetaPrf from "../../caneta/CanetaPrf";
import { avisoSemDestino, type Destino } from "../cronograma/plano";
import { CURSO_TRILHA, LIMITE_ERRADAS, gravarTrilha, lerTrilha } from "../cronograma/trilha";
import LayoutCurso, { type AbaCurso } from "../LayoutCurso";
import SubAbasCurso from "../SubAbasCurso";
import { progressoDoCurso } from "./armazenamento";
import { favoritasDoCurso } from "./favoritas";
import InicioCurso from "./InicioCurso";
import {
  FILTROS_PADRAO,
  QUESTOES_POR_AULA,
  chaveAssunto,
  questoesDaAula,
  questoesDaLista,
  questoesDaMateria,
  sessaoDaLista,
  sessaoFixacao,
  sessaoMateria,
  sessaoPersonalizada,
  sessaoRevisao,
  sessaoSimulado,
  ultimaResposta,
  type FiltrosCurso,
} from "./sessoes";
import type { DadosCursoCompleto, PropsLivro, PropsMapas, PropsRedacao, QuestaoCurso, TentativaCurso } from "./tipos";
import { abaDaEntrada, type EntradaCurso } from "../../../central/entrada";
import { RotuloAula } from "./rotuloAula";

const AulasCurso = lazy(() => import("../../aulas/AulasCurso"));
const MaisTardeCurso = lazy(() => import("../../aulas/MaisTardeCurso"));
/** Só a PRF 2 (o curso principal) tem a aba "Mais tarde" e o botão nas aulas. */
const COM_MAIS_TARDE: CursoId[] = ["prf-policial-2"];
const SemanaCurso = lazy(() => import("../SemanaCurso"));
const ResumosCurso = lazy(() => import("./ResumosCurso"));
const CronogramaCurso = lazy(() => import("../cronograma/CronogramaCurso"));
const TrilhaCurso = lazy(() => import("../cronograma/TrilhaCurso"));
/** Cartões de lei seca (feitos dos resumos da PRF Policial): só no curso principal. */
const CartoesLei = lazy(() => import("../../../central/CartoesLei"));
const COM_CARTOES: CursoId[] = ["prf-policial-2"];

type View = AbaCurso | "quiz" | "result";

/**
 * Abas da barra. Desde 28/12/26 ("vamos economizar espaço") o Cronograma fica dentro da Semana, e os Mapas mentais e
 * os Cartões de lei dentro dos Resumos: cada um continua sendo uma tela própria, trocada pelo seletor do topo.
 */
const ABAS: { id: AbaCurso; rotulo: string }[] = [
  { id: "treino", rotulo: "🎯 Treino" },
  { id: "aulas", rotulo: "🎬 Aulas" },
  { id: "semana", rotulo: "📈 Semana" },
  { id: "resumos", rotulo: "📚 Resumos" },
];

/** Aba da barra acesa para cada tela que mora dentro de outra. */
const ABA_DA_TELA: Partial<Record<AbaCurso, AbaCurso>> = {
  cronograma: "semana",
  mapas: "resumos",
  cartoes: "resumos",
};

const NOTA_SEM_QUESTOES =
  "Esta parte é só de leitura: aqui não tem questões. Elas ficam no fim de cada aula das matérias, só sobre o assunto daquela aula.";

/** Fixação das aulas próprias (PRF 2): mais itens por vez, porque Certo/Errado é rápido de julgar. */
const QUESTOES_FIXACAO_CONTEUDO = 10;
/** Partes sem questões de fixação no curso de aulas próprias: leis em PDF, apoio (edital, TAF) e redação. */
const SEM_FIXACAO_CONTEUDO = /^(leis|apoio|discursiva)-/;

interface SessaoAtiva {
  mode: QuizMode;
  questions: Question<string>[];
  iniciadoEm: string;
  /** Questões que já tinham resposta quando a sessão começou: a nova resposta delas não conta no percentual. */
  jaRespondidas: Set<string>;
}

interface CursoCompletoProps {
  curso: CursoId;
  nome: string;
  brasao: string;
  brasaoAlt: string;
  dados: DadosCursoCompleto;
  onTrocarCurso?: () => void;
  /** Aba (e aula ou mapa) em que o curso abre quando vem da Central. */
  entrada?: EntradaCurso;
}

/** Mapa aberto direto, ou a matéria dos mapas, quando o curso vem da Central. */
function mapasDaEntrada(entrada: EntradaCurso | undefined): PropsMapas["tela"] {
  if (entrada?.mapa) return { tipo: "mapa", aula: entrada.mapa };
  if (entrada?.aba === "mapas" && entrada.grupo) return { tipo: "materia", grupo: entrada.grupo };
  return { tipo: "inicio" };
}

/** Caneta por cima do enunciado e das alternativas, como na PRF ADM. */
function comCaneta(questaoId: string, conteudo: ReactNode) {
  return <CanetaPrf questaoId={questaoId}>{conteudo}</CanetaPrf>;
}

/** Curso com aulas, banco de questões e resumos: a estrutura da PRF ADM para os dados de qualquer curso. */
export default function CursoCompleto({
  curso,
  nome,
  brasao,
  brasaoAlt,
  dados,
  onTrocarCurso,
  entrada,
}: CursoCompletoProps) {
  const { banco, conteudo } = dados;
  // Curso com aulas próprias e conteúdo de outro (PRF Policial 2): as respostas ficam no curso de origem.
  const cursoConteudo = conteudo?.curso ?? curso;
  const progresso = useMemo(() => progressoDoCurso(cursoConteudo), [cursoConteudo]);
  const favoritas = useMemo(() => favoritasDoCurso(cursoConteudo), [cursoConteudo]);
  // PRF Policial (e a PRF 2, que usa o conteúdo dela): questões no formato da prova Cebraspe, com nota líquida.
  const cebraspe = cursoConteudo === "prf-policial";
  const [view, setView] = useState<View>(() =>
    abaDaEntrada<AbaCurso>(
      entrada,
      [
        "treino",
        "aulas",
        ...(COM_MAIS_TARDE.includes(curso) ? (["maisTarde"] as const) : []),
        "semana",
        "cronograma",
        "resumos",
        ...(dados.mapas ? (["mapas"] as const) : []),
        ...(COM_CARTOES.includes(curso) ? (["cartoes"] as const) : []),
        ...(dados.novas ? (["atribuicoes"] as const) : []),
        ...(dados.livro ? (["livro"] as const) : []),
        ...(dados.redacao ? (["redacao"] as const) : []),
      ],
      "treino",
    ),
  );
  const [tentativas, setTentativas] = useState<TentativaCurso[]>(() => progresso.tentativas());
  const [erradas, setErradas] = useState<string[]>(() => progresso.erradas());
  // PRF 2: o cronograma abre na trilha das videoaulas; o plano semanal livre fica a um botão.
  const [trilhaLigada, setTrilhaLigada] = useState(() => curso === CURSO_TRILHA && lerTrilha().ligada);
  const [sessao, setSessao] = useState<SessaoAtiva | null>(null);
  const [resultado, setResultado] = useState<QuizSessionResult<string> | null>(null);
  const [repetidasNoResultado, setRepetidasNoResultado] = useState(0);
  // Aba para onde o quiz volta; a tela aberta nas aulas não se perde durante o quiz.
  const [origem, setOrigem] = useState<AbaCurso>("treino");
  const [telaAulas, setTelaAulas] = useState<TelaAulas>(() =>
    entrada?.aba === "aulas" ? { grupo: entrada.grupo, aula: entrada.aula } : {},
  );
  // Semana aberta no acompanhamento (segunda-feira 0h); null = a semana atual.
  const [semanaAberta, setSemanaAberta] = useState<number | null>(null);
  const [telaRedacao, setTelaRedacao] = useState<PropsRedacao["tela"]>({ tipo: "inicio" });
  // A aba de redação só existe no curso que traz uma; o código dela carrega quando a aba abre.
  const Redacao = useMemo(() => (dados.redacao ? lazy(dados.redacao) : null), [dados.redacao]);
  const [telaMapas, setTelaMapas] = useState<PropsMapas["tela"]>(() => mapasDaEntrada(entrada));
  // Os mapas mentais seguem a mesma regra: só no curso que traz, e só carregam ao abrir a aba.
  const Mapas = useMemo(() => (dados.mapas ? lazy(dados.mapas) : null), [dados.mapas]);
  const [telaLivro, setTelaLivro] = useState<PropsLivro["tela"]>({ tipo: "estante" });
  // Os Livros da lei também: só no curso que traz, e o texto de cada lei só baixa quando o livro abre.
  const Livro = useMemo(() => (dados.livro ? lazy(dados.livro) : null), [dados.livro]);
  // Novas atribuições da PRF (Emenda 142/2026): a parte aberta fica aqui para o treino voltar a ela.
  const Novas = useMemo(() => (dados.novas ? lazy(dados.novas) : null), [dados.novas]);
  const [parteNovas, setParteNovas] = useState<string | null>(null);
  // Quem abre o Livro de dentro de um módulo das aulas ganha um botão para voltar a ele (o texto é o nome curto).
  const [retornoLivro, setRetornoLivro] = useState<string | null>(null);
  // Resumo aberto ao entrar na aba Resumos; a contagem remonta a aba a cada pedido novo.
  const [focoResumo, setFocoResumo] = useState<TelaAulas | undefined>(() =>
    entrada?.aba === "resumos" && (entrada.aula || entrada.grupo)
      ? { grupo: entrada.grupo, aula: entrada.aula }
      : undefined,
  );
  const [vezResumos, setVezResumos] = useState(0);
  // Módulos extras das matérias, como o das infrações de trânsito: o código de cada um só baixa ao abrir.
  const modulosCarregados = useMemo(
    () => (dados.modulos ?? []).map((m) => ({ m, Comp: lazy(m.carregar) })),
    [dados.modulos],
  );
  // A aba "Mais tarde" só aparece quando há vídeo guardado (13/12/26); sem nenhum, ela some.
  const estudo = useEstudo();
  const temMaisTarde =
    COM_MAIS_TARDE.includes(curso) &&
    gruposAtuais().some((g) => g.aulas.some((a) => a.blocos.some((b) => estudo.maisTarde[b.id])));
  useEffect(() => {
    if (view === "maisTarde" && !temMaisTarde) setView("aulas");
  }, [view, temMaisTarde]);
  const comCartoes = COM_CARTOES.includes(curso);
  /** O que mora dentro da aba Semana e da aba Resumos (seletor do topo). */
  const subSemana: { id: AbaCurso; rotulo: string }[] = [
    { id: "semana", rotulo: "📈 Semana" },
    { id: "cronograma", rotulo: "📅 Cronograma" },
  ];
  const subResumos: { id: AbaCurso; rotulo: string }[] = [
    { id: "resumos", rotulo: "📚 Resumos" },
    ...(Mapas ? [{ id: "mapas" as const, rotulo: "🧠 Mapas mentais" }] : []),
    ...(comCartoes ? [{ id: "cartoes" as const, rotulo: "⚡ Cartões de lei" }] : []),
  ];
  const abas = useMemo(
    () => [
      ...ABAS.flatMap((a) => {
        if (a.id === "aulas" && temMaisTarde) return [a, { id: "maisTarde" as const, rotulo: "⏰ Mais tarde" }];
        if (a.id === "resumos" && Mapas) return [{ ...a, rotulo: "📚 Resumos e mapas" }];
        return [a];
      }),
      ...(Novas ? [{ id: "atribuicoes" as const, rotulo: "🚆 Novas atribuições" }] : []),
      ...(Livro ? [{ id: "livro" as const, rotulo: "📖 Livros da lei" }] : []),
      ...(Redacao ? [{ id: "redacao" as const, rotulo: "✍️ Redação" }] : []),
    ],
    [Mapas, Novas, Livro, Redacao, temMaisTarde],
  );

  const grupos = gruposAtuais();
  // Treino, resumos e mapas seguem as matérias do conteúdo; aulas e cronograma, as do próprio curso.
  const gruposConteudo = conteudo?.grupos ?? grupos;
  /** Matérias do conteúdo que correspondem a uma matéria das aulas (no curso comum, ela mesma). */
  const materiasDe = (grupo: string) => conteudo?.materiasDoGrupo[grupo] ?? [grupo];
  const rotuloAula = useMemo(
    () => (conteudo ? { emoji: "📚", texto: "Ver o resumo" } : { emoji: "🎬", texto: "Abrir a aula" }),
    [conteudo],
  );
  const grupoDoConteudo = (aula: string) => gruposConteudo.find((g) => g.aulas.some((a) => a.id === aula))?.id;
  const destinosCronograma: Destino[] = [
    "aula",
    "questoes",
    "erros",
    "simulado",
    "resumos",
    ...(Mapas ? (["mapas"] as const) : []),
    ...(Redacao ? (["redacao"] as const) : []),
    "caderno",
  ];
  const materias = useMemo(
    () => gruposConteudo.filter((g) => !dados.semQuestoes.includes(g.id)),
    [gruposConteudo, dados.semQuestoes],
  );
  const nomes = useMemo(() => Object.fromEntries(gruposConteudo.map((g) => [g.id, g.nome])), [gruposConteudo]);
  const aulasSemQuestoes = useMemo(
    () =>
      new Set([
        ...gruposConteudo.filter((g) => dados.semQuestoes.includes(g.id)).flatMap((g) => g.aulas.map((a) => a.id)),
        ...dados.semQuestoes,
      ]),
    [gruposConteudo, dados.semQuestoes],
  );
  /**
   * No Treino, some a matéria que ficou sem nenhuma questão porque as aulas dela foram escondidas (ex.: Discursivas).
   * Os Resumos e os Mapas continuam com ela. Matéria sem questão e sem aula escondida segue como "em preparação".
   */
  const materiasTreino = useMemo(
    () =>
      materias.filter(
        (g) => banco.questoes.some((q) => q.materia === g.id) || !g.aulas.some((a) => aulasSemQuestoes.has(a.id)),
      ),
    [materias, aulasSemQuestoes, banco],
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  const stats = useMemo(() => computeStats(tentativas), [tentativas]);
  // Sem peso por matéria: ainda não há edital, então vale só o desempenho.
  const materiaFoco = useMemo(() => focoRecomendado(stats, {})[0]?.materia ?? null, [stats]);

  function abrirSessao(mode: QuizMode, questions: Question<string>[]) {
    if (questions.length === 0) return false;
    const jaRespondidas = new Set(progresso.tentativas().map((t) => t.questionId));
    setSessao({ mode, questions, iniciadoEm: new Date().toISOString(), jaRespondidas });
    setView("quiz");
    return true;
  }

  function iniciarQuiz(mode: QuizMode, materia?: string) {
    let questions: Question<string>[] = [];
    const ultima = ultimaResposta(progresso.todasAsRespostas());
    if (mode === "materia" && materia) questions = sessaoMateria(banco, materia, 10, ultima);
    else if (mode === "prova") questions = sessaoSimulado(banco, undefined, ultima, dados.temas);
    else if (mode === "revisao") questions = sessaoRevisao(banco, progresso.erradas());
    else if (mode === "treino-alvo" && materia) questions = sessaoMateria(banco, materia, 12, ultima);
    abrirSessao(mode, questions);
  }

  function iniciarPersonalizado(filtros: FiltrosCurso) {
    abrirSessao("personalizado", sessaoPersonalizada(banco, filtros, progresso.todasAsRespostas(), erradas));
  }

  /** Fixação da aula: ao terminar, o quiz volta para a mesma aula (ou para a aba de onde veio, como o Livro do CTB). */
  function fixarAula(aula: string, quantidade: number, volta: AbaCurso = "aulas"): boolean {
    const ok = abrirSessao("personalizado", sessaoFixacao(banco, aula, quantidade, progresso.todasAsRespostas()));
    if (ok) setOrigem(volta);
    return ok;
  }

  /** Treino da aba Novas atribuições: a aula toda ou só os assuntos da parte aberta; no fim, volta para ela. */
  function treinarDasNovas(aula: string, topicos?: string[]) {
    const lista = questoesDaAula(banco, aula).filter((q) => !topicos || topicos.includes(q.topico));
    if (abrirSessao("personalizado", sessaoDaLista(lista, FILTROS_PADRAO.quantidade as number, progresso.todasAsRespostas())))
      setOrigem("atribuicoes");
  }

  /** Treino de um assunto difícil da semana: ao terminar, o quiz volta para o acompanhamento. */
  function treinarDaSemana(materias: string[], topico?: string) {
    const filtros: FiltrosCurso = {
      ...FILTROS_PADRAO,
      materias,
      topicos: topico ? materias.map((m) => chaveAssunto(m, topico)) : [],
    };
    if (abrirSessao("personalizado", sessaoPersonalizada(banco, filtros, progresso.todasAsRespostas(), erradas)))
      setOrigem("semana");
  }

  /** Questões da trilha (diárias, foco, matéria terminada): ao terminar, o quiz volta para o cronograma. */
  function treinarDaTrilha(lista: QuestaoCurso[], quantidade: number): boolean {
    const ok = abrirSessao("personalizado", sessaoDaLista(lista, quantidade, progresso.todasAsRespostas()));
    if (ok) setOrigem("cronograma");
    return ok;
  }

  /** Domingo da trilha: as erradas mais recentes (a fila guarda a mais nova primeiro), até o limite. */
  function erradasDaTrilha(limite: number): boolean {
    const ok = abrirSessao("revisao", sessaoRevisao(banco, progresso.erradas().slice(0, limite)));
    if (ok) setOrigem("cronograma");
    return ok;
  }

  function ligarTrilha(ligada: boolean) {
    gravarTrilha({ ...lerTrilha(), ligada });
    setTrilhaLigada(ligada);
  }

  /** Botões das atividades do cronograma; false = não havia o que abrir. Ao terminar o quiz, volta para o cronograma. */
  function irDoCronograma(destino: Destino, grupo: string | null, aula?: { id: string }): boolean {
    const doCronograma = (ok: boolean) => {
      if (ok) setOrigem("cronograma");
      return ok;
    };
    switch (destino) {
      case "aula":
        abrirAula(grupo ? { grupo, aula: aula?.id } : {});
        return true;
      case "questoes":
        if (!grupo) {
          setView("treino");
          return true;
        }
        return doCronograma(
          abrirSessao(
            "personalizado",
            sessaoPersonalizada(
              banco,
              { ...FILTROS_PADRAO, materias: materiasDe(grupo) },
              progresso.todasAsRespostas(),
              erradas,
            ),
          ),
        );
      case "erros":
        return doCronograma(
          grupo
            ? abrirSessao(
                "personalizado",
                sessaoPersonalizada(
                  banco,
                  { ...FILTROS_PADRAO, materias: materiasDe(grupo), situacao: "revisao", quantidade: "todas" },
                  progresso.todasAsRespostas(),
                  erradas,
                ),
              )
            : abrirSessao("revisao", sessaoRevisao(banco, progresso.erradas())),
        );
      case "simulado":
        setView("treino");
        return true;
      case "mapas": {
        if (!Mapas) return false;
        const m = grupo ? materiasDe(grupo)[0] : null;
        setTelaMapas(m && gruposConteudo.some((g) => g.id === m) ? { tipo: "materia", grupo: m } : { tipo: "inicio" });
        setView("mapas");
        return true;
      }
      case "resumos":
        setView("resumos");
        return true;
      case "redacao":
        if (!Redacao) return false;
        setTelaRedacao({ tipo: "inicio" });
        setView("redacao");
        return true;
      case "caderno":
        abrirCaderno();
        return true;
      default:
        return false;
    }
  }

  // Botão do cronograma tocado na Central: o curso abre direto no destino, uma vez só (o ref segura o modo estrito).
  const entradaFeita = useRef(false);
  const [avisoEntrada, setAvisoEntrada] = useState<string | null>(null);
  useEffect(() => {
    if (entradaFeita.current || !(entrada?.ir || entrada?.fixar)) return;
    entradaFeita.current = true;
    // "Questões da aula" tocado no Livro do CTB da Central: abre a fixação e, no fim, volta para a aba da entrada.
    if (entrada.fixar) {
      fixarAula(entrada.fixar, QUESTOES_POR_AULA, view === "quiz" || view === "result" ? "treino" : view);
      return;
    }
    if (!entrada.ir) return;
    const grupo = entrada.grupo ?? null;
    // Ao terminar o quiz, volta para a aba em que o curso abriu (o treino, no "Refazer" da Central).
    // Com a trilha ligada, o "Refazer" do domingo na Central segue o limite da trilha.
    const ok =
      entrada.ir === "erros" && !grupo && trilhaLigada && entrada.aba === "cronograma"
        ? erradasDaTrilha(LIMITE_ERRADAS)
        : irDoCronograma(entrada.ir, grupo);
    if (ok) {
      if (view !== "quiz" && view !== "result") setOrigem(view);
    } else
      setAvisoEntrada(avisoSemDestino(entrada.ir, grupo ? (grupos.find((g) => g.id === grupo)?.nome ?? grupo) : null));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na abertura do curso
  }, []);
  useEffect(() => {
    if (view !== "cronograma") setAvisoEntrada(null);
  }, [view]);

  function finalizarQuiz(respostas: TentativaCurso[], extra?: { emBranco: string[] }) {
    if (!sessao) return;
    setResultado({
      emBranco: extra?.emBranco,
      mode: sessao.mode,
      total: respostas.length,
      acertos: respostas.filter((r) => r.acertou).length,
      respostas,
      iniciadoEm: sessao.iniciadoEm,
      finalizadoEm: new Date().toISOString(),
    });
    setRepetidasNoResultado(respostas.filter((r) => sessao.jaRespondidas.has(r.questionId)).length);
    setTentativas(progresso.tentativas());
    setErradas(progresso.erradas());
    setSessao(null);
    setView("result");
  }

  function abrirAula(tela: TelaAulas) {
    setTelaAulas(tela);
    setView("aulas");
  }

  /** Aula do conteúdo (de um mapa, do livro ou de um módulo): no curso com conteúdo de outro, abre o resumo dela. */
  function abrirConteudo(tela: TelaAulas) {
    if (!conteudo) return abrirAula(tela);
    setFocoResumo({ grupo: (tela.aula && grupoDoConteudo(tela.aula)) || tela.grupo, aula: tela.aula });
    setVezResumos((v) => v + 1);
    setView("resumos");
  }

  /** Fixação pedida na aba Resumos: no fim, volta para o mesmo resumo. */
  function fixarDoResumo(aula: string) {
    setFocoResumo({ grupo: grupoDoConteudo(aula), aula });
    fixarAula(aula, QUESTOES_POR_AULA, "resumos");
  }

  function trocarAba(aba: AbaCurso) {
    setRetornoLivro(null);
    // Tocar de novo na aba das aulas volta para a lista das matérias; na da semana, para a semana atual.
    if (aba === "aulas" && view === "aulas") setTelaAulas({});
    if (aba === "semana" && view === "semana") setSemanaAberta(null);
    if (aba === "redacao" && view === "redacao") setTelaRedacao({ tipo: "inicio" });
    if (aba === "mapas" && view === "mapas") setTelaMapas({ tipo: "inicio" });
    if (aba === "livro" && view === "livro") setTelaLivro({ tipo: "estante" });
    if (aba === "atribuicoes" && view === "atribuicoes") setParteNovas(null);
    setFocoResumo(undefined);
    if (aba === "resumos" && view === "resumos") setVezResumos((v) => v + 1);
    setView(aba);
  }

  function resetarMateria(materia: string) {
    const ids = new Set(questoesDaMateria(banco, materia).map((q) => q.id));
    setTentativas(progresso.zerarMateria(materia, ids));
    setErradas(progresso.erradas());
  }

  function voltar() {
    // Quem sai no meio do quiz já deixou respostas gravadas: o placar da tela inicial precisa delas.
    setTentativas(progresso.tentativas());
    setErradas(progresso.erradas());
    setSessao(null);
    setResultado(null);
    setView(origem);
    setOrigem("treino");
  }

  const extras: ExtrasAula = {
    questoesTexto: `${QUESTOES_POR_AULA} questões`,
    fixacao: (a) => {
      const disponiveis = questoesDaAula(banco, a.id).length;
      return { disponiveis, quantidade: Math.min(QUESTOES_POR_AULA, disponiveis) };
    },
    doNivelamento: (a) => aulasSemQuestoes.has(a.id),
    resumo: (a) => banco.resumos[a.id],
    banco: (a) => {
      const ultima = ultimaResposta(tentativas);
      const c = { certas: 0, erradas: 0, nunca: 0 };
      for (const q of questoesDaAula(banco, a.id)) {
        const acertou = ultima.get(q.id);
        if (acertou === undefined) c.nunca++;
        else if (acertou) c.certas++;
        else c.erradas++;
      }
      return c;
    },
    onFixar: (a, quantidade) => fixarAula(a.id, quantidade),
    assuntos: (a) => [...new Set(questoesDaAula(banco, a.id).map((q) => q.topico))],
    notaSemQuestoes: NOTA_SEM_QUESTOES,
    fimSemQuestoes: "Parte concluída.",
  };

  // Curso com aulas próprias (PRF 2): a fixação vem da lista escolhida pelo PDF de cada aula, preferindo Certo/Errado.
  const fixacaoConteudo = conteudo?.fixacao;
  const daLista = (a: { id: string }) => questoesDaLista(banco, fixacaoConteudo?.[a.id] ?? []);
  // Enquanto a lista está vazia, as aulas ficam como antes, sem o passo das questões.
  const extrasConteudo: ExtrasAula | undefined = fixacaoConteudo && Object.keys(fixacaoConteudo).length > 0 ? {
    questoesTexto: `${QUESTOES_FIXACAO_CONTEUDO} questões de Certo ou Errado`,
    semResumo: true,
    fixacao: (a) => {
      const disponiveis = daLista(a).length;
      return { disponiveis, quantidade: Math.min(QUESTOES_FIXACAO_CONTEUDO, disponiveis) };
    },
    doNivelamento: (a) => SEM_FIXACAO_CONTEUDO.test(a.id),
    resumo: () => undefined,
    banco: (a) => {
      const ultima = ultimaResposta(tentativas);
      const c = { certas: 0, erradas: 0, nunca: 0 };
      for (const q of daLista(a)) {
        const acertou = ultima.get(q.id);
        if (acertou === undefined) c.nunca++;
        else if (acertou) c.certas++;
        else c.erradas++;
      }
      return c;
    },
    onFixar: (a, quantidade) => {
      if (abrirSessao("personalizado", sessaoDaLista(daLista(a), quantidade, progresso.todasAsRespostas())))
        setOrigem("aulas");
    },
    assuntos: (a) => [...new Set(daLista(a).map((q) => q.topico))].slice(0, 12),
    notaSemQuestoes: NOTA_SEM_QUESTOES,
    fimSemQuestoes: "Parte concluída.",
  } : undefined;

  const modulosAulas: ModuloAulas[] = modulosCarregados.map(({ m, Comp }) => ({
    id: m.id,
    grupo: m.grupo,
    emoji: m.emoji,
    titulo: m.titulo,
    descricao: m.descricao,
    render: (voltarDoModulo) => (
      <Suspense fallback={<div className="vazio">Carregando o módulo…</div>}>
        <Comp
          onVoltar={voltarDoModulo}
          onLivro={(t) => {
            if (!Livro) return;
            setTelaLivro(t);
            setRetornoLivro(m.curto);
            setView("livro");
          }}
          onAula={(aula) => abrirConteudo({ grupo: m.grupo, aula })}
        />
      </Suspense>
    ),
  }));

  const noQuiz = view === "quiz" || view === "result";
  return (
    <LayoutCurso
      nome={nome}
      brasao={brasao}
      brasaoAlt={brasaoAlt}
      abaAtiva={view === "quiz" || view === "result" ? "treino" : (ABA_DA_TELA[view] ?? view)}
      onTrocarAba={trocarAba}
      onTrocarCurso={onTrocarCurso}
      abas={abas}
      sub="Pré-edital · aulas, questões e resumos"
      mostrarVoltar={noQuiz}
      onVoltar={voltar}
    >
      {view === "treino" && (
        <InicioCurso
          dados={dados}
          materias={materiasTreino}
          stats={stats}
          tentativas={tentativas}
          erradas={erradas}
          materiaFoco={materiaFoco}
          onIniciar={iniciarQuiz}
          onPersonalizado={iniciarPersonalizado}
          onResetarMateria={resetarMateria}
        />
      )}
      {view === "aulas" && (
        <Suspense fallback={<div className="vazio">Carregando as aulas…</div>}>
          {/* No curso com conteúdo de outro, as aulas têm ids próprios: resumo e fixação ficam na aba Resumos. */}
          <AulasCurso
            tela={telaAulas}
            onTela={setTelaAulas}
            extras={conteudo ? extrasConteudo : extras}
            modulos={modulosAulas}
            onMaisTarde={COM_MAIS_TARDE.includes(curso) ? () => setView("maisTarde") : undefined}
          />
        </Suspense>
      )}
      {view === "maisTarde" && (
        <Suspense fallback={<div className="vazio">Carregando os vídeos guardados…</div>}>
          <MaisTardeCurso onAbrir={abrirAula} />
        </Suspense>
      )}
      {(view === "semana" || view === "cronograma") && (
        <SubAbasCurso itens={subSemana} ativa={view} onTrocar={trocarAba} />
      )}
      {(view === "resumos" || view === "mapas" || view === "cartoes") && (
        <SubAbasCurso itens={subResumos} ativa={view} onTrocar={trocarAba} />
      )}
      {view === "semana" && (
        <Suspense fallback={<div className="vazio">Carregando o acompanhamento…</div>}>
          <SemanaCurso
            inicio={semanaAberta}
            onInicio={setSemanaAberta}
            onAbrirAula={abrirAula}
            questoes={{
              tentativas,
              banco,
              total: progresso.total(),
              onTreinar: treinarDaSemana,
              materiasDoGrupo: conteudo?.materiasDoGrupo,
              nomes: conteudo ? nomes : undefined,
            }}
          />
        </Suspense>
      )}
      {view === "cronograma" && trilhaLigada && (
        <Suspense fallback={<div className="vazio">Carregando o cronograma…</div>}>
          <TrilhaCurso
            grupos={grupos}
            gruposConteudo={gruposConteudo}
            questoes={banco.questoes}
            fixacao={conteudo?.fixacao}
            daLista={(ids) => questoesDaLista(banco, ids)}
            tentativas={tentativas}
            erradas={erradas.length}
            onIr={irDoCronograma}
            onTreinar={treinarDaTrilha}
            onErradas={erradasDaTrilha}
            onNovas={() => setView("atribuicoes")}
            onPlanoLivre={() => ligarTrilha(false)}
          />
        </Suspense>
      )}
      {view === "cronograma" && !trilhaLigada && (
        <Suspense fallback={<div className="vazio">Carregando o cronograma…</div>}>
          <CronogramaCurso
            curso={curso}
            grupos={grupos}
            destinos={destinosCronograma}
            onIr={irDoCronograma}
            onMaisTarde={COM_MAIS_TARDE.includes(curso) ? () => setView("maisTarde") : undefined}
            avisoInicial={avisoEntrada}
            onTrilha={curso === CURSO_TRILHA ? () => ligarTrilha(true) : undefined}
          />
        </Suspense>
      )}
      {view === "resumos" && (
        <Suspense fallback={<div className="vazio">Carregando os resumos…</div>}>
          <ResumosCurso
            key={vezResumos}
            materias={materias}
            resumos={banco.resumos}
            onAbrirAula={conteudo ? undefined : abrirAula}
            foco={focoResumo}
            questoes={
              conteudo ? { quantas: (aula) => questoesDaAula(banco, aula).length, onFixar: fixarDoResumo } : undefined
            }
          />
        </Suspense>
      )}
      {view === "mapas" && Mapas && (
        <Suspense fallback={<div className="vazio">Carregando os mapas…</div>}>
          <RotuloAula.Provider value={rotuloAula}>
            <Mapas tela={telaMapas} onTela={setTelaMapas} grupos={gruposConteudo} onAbrirAula={abrirConteudo} />
          </RotuloAula.Provider>
        </Suspense>
      )}
      {view === "cartoes" && comCartoes && (
        <Suspense fallback={<div className="vazio">Carregando os cartões…</div>}>
          <div className="prf-cartoes-curso">
            <h2 className="secao-titulo">Cartões de lei seca</h2>
            <CartoesLei />
          </div>
        </Suspense>
      )}
      {view === "atribuicoes" && Novas && (
        <Suspense fallback={<div className="vazio">Carregando as novas atribuições…</div>}>
          <Novas
            parte={parteNovas}
            onParte={setParteNovas}
            quantas={(aula, topicos) =>
              questoesDaAula(banco, aula).filter((q) => !topicos || topicos.includes(q.topico)).length
            }
            onTreinar={treinarDasNovas}
            onAbrirAula={(aula) => abrirConteudo({ aula })}
          />
        </Suspense>
      )}
      {view === "livro" && Livro && retornoLivro && (
        <button
          className="prf-livro-retorno"
          onClick={() => {
            setRetornoLivro(null);
            setView("aulas");
          }}
        >
          ← Voltar para {retornoLivro}
        </button>
      )}
      {view === "livro" && Livro && (
        <Suspense fallback={<div className="vazio">Carregando os livros…</div>}>
          <RotuloAula.Provider value={rotuloAula}>
          <Livro
            tela={telaLivro}
            onTela={setTelaLivro}
            onAbrirMapa={(aula) => {
              setTelaMapas({ tipo: "mapa", aula });
              setView("mapas");
            }}
            onAbrirAula={(aula, grupo) => abrirConteudo({ grupo, aula })}
            onQuestoes={(aula) => fixarAula(aula, QUESTOES_POR_AULA, "livro")}
            questoesDaAula={(aula) => questoesDaAula(banco, aula).length}
          />
          </RotuloAula.Provider>
        </Suspense>
      )}
      {view === "redacao" && Redacao && (
        <Suspense fallback={<div className="vazio">Carregando a redação…</div>}>
          <Redacao tela={telaRedacao} onTela={setTelaRedacao} />
        </Suspense>
      )}
      {view === "quiz" && sessao && (
        <>
          <Quiz
            questions={sessao.questions}
            modo={sessao.mode}
            onFinalizar={finalizarQuiz}
            onSair={voltar}
            gravacao={progresso.gravacao}
            curso={cursoConteudo}
            envolverQuestao={comCaneta}
            jaRespondidas={sessao.jaRespondidas}
            cebraspe={cebraspe}
            favorita={favoritas}
          />
          {/* Espaço no fim para a barra da caneta não cobrir os últimos botões. */}
          <div className="prf-caneta-espaco" aria-hidden="true" />
        </>
      )}
      {view === "result" && resultado && (
        <Result
          resultado={resultado}
          onVoltarHome={voltar}
          onRevisarErros={() => iniciarQuiz("revisao")}
          nomes={nomes}
          repetidas={repetidasNoResultado}
          cebraspe={cebraspe}
        />
      )}
    </LayoutCurso>
  );
}

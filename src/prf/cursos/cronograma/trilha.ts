import type { AulaCurso, GrupoCurso } from "../../aulas/tipos";
import { chaveDia, meiaNoite } from "./plano";

/*
 * Trilha das videoaulas da PRF 2 (pedido de 31/12/26): as matérias uma depois da outra, na ordem escolhida pelo
 * estudante, com o progresso dos vídeos igual ao da aba Aulas. Só funções puras: a Central usa este arquivo sem
 * carregar o curso.
 * - O bloco da vez é o primeiro da ordem que ainda tem vídeo por ver.
 * - Seg a sex: vídeos do bloco da vez + 20 questões das matérias já terminadas (uma por dia, em rodízio).
 * - Sábado: a redação da semana. Domingo: refazer as erradas e o foco (o conteúdo de menor acerto).
 */

export const CURSO_TRILHA = "prf-policial-2";

export interface DefBloco {
  id: string;
  nome: string;
  /** Sem ícone, vale o da primeira matéria das aulas. */
  icone?: string;
  /** Matérias das aulas (catálogo da PRF 2), na ordem. */
  grupos: string[];
  /** Só as aulas que passam aqui (quando a matéria das aulas tem dois blocos, como Trânsito e Legislação Especial). */
  aula?: (id: string) => boolean;
  /** Matérias do banco (conteúdo da PRF Policial) para as questões do bloco. */
  materias: string[];
  /** Aulas do conteúdo que ficam fora deste bloco (estão em outro). */
  foraConteudo?: string[];
  /** Só estas aulas do conteúdo (o bloco é uma parte de uma matéria do banco). */
  soConteudo?: string[];
  /** Sem videoaula: o estudo é a aba Novas atribuições, marcada à mão como lida. */
  novas?: boolean;
}

// Trânsito mora dentro de "Legislação Especial e Trânsito (CTB)" no catálogo: as aulas do CTB e as resoluções do Contran.
const AULAS_TRANSITO = new Set([
  "especial-07",
  "especial-08",
  "especial-09",
  "especial-x08",
  "especial-x09",
  "especial-x10",
  "especial-x11",
  "especial-x12",
  "especial-x13",
  "especial-x14",
  "especial-x15",
]);
const AULA_NOVAS = "especial-15";

/** A ordem do estudante (31/12/26; Legislação Especial logo depois de Processual Penal, a pedido). */
export const TRILHA_PRF2: DefBloco[] = [
  { id: "pt", nome: "Português", grupos: ["pt"], materias: ["pt"] },
  {
    id: "transito",
    nome: "Legislação de Trânsito",
    icone: "🚦",
    grupos: ["especial"],
    aula: (id) => AULAS_TRANSITO.has(id),
    materias: ["transito"],
  },
  { id: "info", nome: "Informática", grupos: ["info"], materias: ["info"] },
  { id: "con", nome: "Direito Constitucional", grupos: ["con"], materias: ["con"] },
  { id: "adm", nome: "Direito Administrativo", grupos: ["adm"], materias: ["adm-a", "adm-b", "carreira"] },
  { id: "penal", nome: "Direito Penal", grupos: ["penal-geral", "penal-especial"], materias: ["penal"] },
  { id: "proc", nome: "Direito Processual Penal", grupos: ["proc"], materias: ["proc"] },
  {
    id: "especial",
    nome: "Legislação Especial",
    grupos: ["especial"],
    aula: (id) => !AULAS_TRANSITO.has(id),
    materias: ["especial", "eca"],
    foraConteudo: [AULA_NOVAS],
  },
  { id: "dh", nome: "Direitos Humanos", grupos: ["dh"], materias: ["dh"] },
  { id: "rlm", nome: "Raciocínio Lógico-Matemático", grupos: ["rlm"], materias: ["rlm"] },
  { id: "fisica", nome: "Física", grupos: ["fisica"], materias: ["fisica"] },
  { id: "espanhol", nome: "Espanhol", grupos: ["espanhol"], materias: ["espanhol"] },
  { id: "etica", nome: "Ética e Cidadania", grupos: ["etica"], materias: ["etica"] },
  { id: "geopolitica", nome: "Geopolítica", grupos: ["geopolitica"], materias: ["geopolitica"] },
  {
    id: "novas",
    nome: "Hidrovias e Ferrovias",
    icone: "🚆",
    grupos: [],
    materias: ["especial"],
    soConteudo: [AULA_NOVAS],
    novas: true,
  },
];

export interface Bloco {
  def: DefBloco;
  icone: string;
  /** Aulas com vídeo ou PDF, na ordem da trilha, cada uma com a matéria dela no catálogo. */
  aulas: { grupo: string; aula: AulaCurso }[];
}

export function montarBlocos(grupos: GrupoCurso[], defs: DefBloco[] = TRILHA_PRF2): Bloco[] {
  const porId = new Map(grupos.map((g) => [g.id, g]));
  return defs.map((def) => {
    const gs = def.grupos.map((id) => porId.get(id)).filter((g): g is GrupoCurso => !!g);
    const aulas = gs.flatMap((g) =>
      g.aulas.filter((a) => a.blocos.length > 0 && (!def.aula || def.aula(a.id))).map((aula) => ({ grupo: g.id, aula })),
    );
    return { def, icone: def.icone ?? gs[0]?.icone ?? "📘", aulas };
  });
}

export interface ProgressoBloco {
  /** Partes vistas (vídeos e PDFs), contadas como na aba Aulas. */
  feitos: number;
  total: number;
  /** Como na aba Aulas: "vídeos vistos", "PDFs lidos" ou "itens concluídos". */
  palavra: string;
  completo: boolean;
  /** Próxima aula com parte por ver. */
  proxima: { grupo: string; aula: AulaCurso } | null;
  /** Aulas com todas as partes vistas. */
  aulasFeitas: AulaCurso[];
}

export function progressoBloco(b: Bloco, vistos: Set<string>, lidas: Set<string>): ProgressoBloco {
  if (b.def.novas) {
    const lida = lidas.has(b.def.id);
    return { feitos: lida ? 1 : 0, total: 1, palavra: "leitura feita", completo: lida, proxima: null, aulasFeitas: [] };
  }
  let feitos = 0;
  let total = 0;
  let pdfs = 0;
  let proxima: ProgressoBloco["proxima"] = null;
  const aulasFeitas: AulaCurso[] = [];
  for (const x of b.aulas) {
    const vistas = x.aula.blocos.filter((p) => vistos.has(p.id)).length;
    feitos += vistas;
    total += x.aula.blocos.length;
    pdfs += x.aula.blocos.filter((p) => p.pdf).length;
    if (vistas === x.aula.blocos.length) aulasFeitas.push(x.aula);
    else if (!proxima) proxima = x;
  }
  const palavra = pdfs === 0 ? "vídeos vistos" : pdfs === total ? "PDFs lidos" : "itens concluídos";
  return { feitos, total, palavra, completo: total > 0 && feitos === total, proxima, aulasFeitas };
}

export interface EstadoTrilha {
  progresso: ProgressoBloco[];
  /** Índice do bloco da vez; -1 = trilha toda feita. */
  atual: number;
  /** Índices dos blocos terminados, na ordem da trilha. */
  feitos: number[];
}

export function estadoTrilha(blocos: Bloco[], vistos: Set<string>, lidas: Set<string>): EstadoTrilha {
  const progresso = blocos.map((b) => progressoBloco(b, vistos, lidas));
  const feitos = progresso.flatMap((p, i) => (p.completo ? [i] : []));
  return { progresso, atual: progresso.findIndex((p) => !p.completo), feitos };
}

const DIA_MS = 24 * 3600 * 1000;
export const DIAS_RITMO = 14;

/** Partes da trilha marcadas nos últimos 14 dias, por dia; null com menos de 3 (pouco para medir). */
export function ritmo(blocos: Bloco[], vistosEm: Record<string, number>, agora: number): number | null {
  const desde = meiaNoite(agora) - (DIAS_RITMO - 1) * DIA_MS;
  let n = 0;
  for (const b of blocos) for (const x of b.aulas) for (const p of x.aula.blocos) if ((vistosEm[p.id] ?? 0) >= desde) n++;
  return n >= 3 ? n / DIAS_RITMO : null;
}

/** Dia (meia-noite) em que cada bloco por terminar acaba, se o ritmo continuar; os blocos sem vídeo ficam de fora. */
export function previsaoPorRitmo(blocos: Bloco[], est: EstadoTrilha, porDia: number | null, agora: number) {
  const fim = new Map<string, number>();
  if (!porDia) return fim;
  let soma = 0;
  blocos.forEach((b, i) => {
    const p = est.progresso[i];
    if (p.completo || b.def.novas) return;
    soma += p.total - p.feitos;
    fim.set(b.def.id, meiaNoite(agora) + Math.max(0, Math.ceil(soma / porDia) - 1) * DIA_MS);
  });
  return fim;
}

/** Matéria terminada que é a das questões de hoje: gira uma por dia entre as terminadas. */
export function materiaDaVez(est: EstadoTrilha, agora: number): number | null {
  if (est.feitos.length === 0) return null;
  const dia = Math.round(meiaNoite(agora) / DIA_MS);
  return est.feitos[dia % est.feitos.length];
}

// ---------- Guardar ----------

export interface Guardado {
  /** false = o estudante preferiu o plano semanal livre (o cronograma antigo). */
  ligada: boolean;
  /** Blocos sem vídeo marcados como lidos (Hidrovias e Ferrovias). */
  lidas: string[];
  /** Tarefas marcadas como feitas, por dia ("2026-12-31"). */
  feitos: Record<string, string[]>;
}

const chave = (curso: string) => `curso:${curso}:trilha:v1`;
const ehTexto = (x: unknown): x is string => typeof x === "string";

export function lerTrilha(curso = CURSO_TRILHA): Guardado {
  try {
    const bruto = localStorage.getItem(chave(curso));
    if (bruto) {
      const t = JSON.parse(bruto) as Partial<Guardado>;
      const feitos: Record<string, string[]> = {};
      if (t.feitos && typeof t.feitos === "object")
        for (const [dia, ids] of Object.entries(t.feitos)) if (Array.isArray(ids)) feitos[dia] = ids.filter(ehTexto);
      return { ligada: t.ligada !== false, lidas: Array.isArray(t.lidas) ? t.lidas.filter(ehTexto) : [], feitos };
    }
  } catch {
    // Sem acesso ao armazenamento: a trilha abre do zero.
  }
  return { ligada: true, lidas: [], feitos: {} };
}

/** Guarda; as marcações de mais de 30 dias saem para a chave não crescer sem fim. */
export function gravarTrilha(t: Guardado, curso = CURSO_TRILHA) {
  const limite = chaveDia(meiaNoite(Date.now()) - 30 * DIA_MS);
  const feitos = Object.fromEntries(Object.entries(t.feitos).filter(([dia, ids]) => dia >= limite && ids.length > 0));
  try {
    localStorage.setItem(chave(curso), JSON.stringify({ ...t, feitos }));
  } catch {
    // Sem espaço ou sem acesso: vale até fechar a página.
  }
}

// ---------- O que fazer hoje ----------

/** Questões de segunda a sexta: metade do bloco atual (aulas já vistas), metade da matéria terminada da vez. */
export const QUESTOES_DIA = 20;
export const METADE_DIA = QUESTOES_DIA / 2;
/** Domingo: no máximo tantas erradas por vez, das mais recentes; as outras ficam para o domingo seguinte. */
export const LIMITE_ERRADAS = 25;

export type TipoTarefa = "videos" | "questoes" | "redacao" | "erros" | "foco";

export interface Tarefa {
  id: TipoTarefa;
  titulo: string;
  texto: string;
}

/** As tarefas do dia, pela ordem: segunda (0) a sexta, vídeos e questões; sábado, redação; domingo, erradas e foco. */
export function tarefasDoDia(d: number, blocos: Bloco[], est: EstadoTrilha, agora: number): Tarefa[] {
  const atual = est.atual >= 0 ? blocos[est.atual] : null;
  const pAtual = est.atual >= 0 ? est.progresso[est.atual] : null;
  const vez = materiaDaVez(est, agora);
  const videos: Tarefa | null = atual
    ? atual.def.novas
      ? { id: "videos", titulo: `Leitura: ${atual.def.nome}`, texto: "Ler a aba Novas atribuições e marcar como lida." }
      : {
          id: "videos",
          titulo: `Videoaula: ${atual.def.nome}`,
          texto: pAtual?.proxima ? pAtual.proxima.aula.nome : "Seguir nos vídeos do bloco.",
        }
    : null;
  const nomeVez = vez !== null ? blocos[vez].def.nome : null;
  const temAulas = !!atual && !atual.def.novas && !!pAtual && pAtual.aulasFeitas.length > 0;
  const questoes: Tarefa =
    temAulas && nomeVez
      ? {
          id: "questoes",
          titulo: `${QUESTOES_DIA} questões: ${METADE_DIA} + ${METADE_DIA}`,
          texto: `${METADE_DIA} de ${atual!.def.nome} (aulas já vistas) e ${METADE_DIA} de ${nomeVez} (terminada da vez).`,
        }
      : nomeVez
        ? { id: "questoes", titulo: `${QUESTOES_DIA} questões de ${nomeVez}`, texto: "A matéria terminada da vez (muda a cada dia)." }
        : {
            id: "questoes",
            titulo: `${QUESTOES_DIA} questões das aulas já vistas`,
            texto: atual ? `Das aulas que você terminou em ${atual.def.nome}.` : "Das matérias terminadas.",
          };
  if (d === 5)
    return [
      { id: "redacao", titulo: "Redação da semana", texto: "Um tema, à mão, com base no guia e nas redações-modelo da aba Redação." },
      ...(videos ? [{ ...videos, texto: `Se sobrar tempo: ${videos.texto}` }] : []),
    ];
  if (d === 6)
    return [
      { id: "erros", titulo: "Refazer as erradas", texto: `Até ${LIMITE_ERRADAS}, das mais recentes. As outras ficam para o próximo domingo.` },
      { id: "foco", titulo: "Foco da semana", texto: `O conteúdo de menor nota líquida, com ${QUESTOES_DIA} questões.` },
    ];
  return [...(videos ? [videos] : []), questoes];
}

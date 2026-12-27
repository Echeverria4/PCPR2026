import type { AttemptRecord, Question } from "../../../lib/types";
import type { CursoId } from "../../../data/cursos";
import type { ComponentType } from "react";
import type { TelaAulas } from "../../aulas/AulasCurso";
import type { ExemploResolvido, Formula, ResumoAula } from "../../aulas/resumos/tipos";
import type { GrupoCurso } from "../../aulas/tipos";
import type { TelaLivro } from "./prf-policial/livro/tipos";
import type { TelaMapas } from "./prf-policial/mapas/tipos";
import type { TelaRedacaoPrf } from "./prf-policial/redacao/tipos";

/**
 * Curso completo: as aulas de `src/prf/cursos/dados/` mais banco de questões e resumos. A matéria da questão é o id
 * do grupo de aulas, e a aula vem do arquivo em que ela foi escrita, então a fixação nunca depende do nome do assunto.
 */
export type QuestaoCurso = Question<string> & { aula: string };

/** Como a questão é escrita no arquivo da aula: id, matéria, origem e aula entram ao montar o banco. */
export type QuestaoEscrita = Omit<QuestaoCurso, "id" | "materia" | "origem" | "aula">;

export interface AulaEscrita {
  /** Id da aula na lista do curso (pt-01, rlm-12…). */
  aula: string;
  resumo: ResumoAula;
  questoes: QuestaoEscrita[];
}

export interface BancoCurso {
  questoes: QuestaoCurso[];
  resumos: Record<string, ResumoAula>;
}

export interface DadosCursoCompleto {
  banco: BancoCurso;
  /** Grupos só de leitura, sem resumo nem questões, como o Nivelamento da PRF ADM. */
  semQuestoes: string[];
  /** Faixa do alto da aba Treino. */
  faixa: { forte: string; texto: string }[];
  /** Aba de redação do curso, carregada só quando aberta; sem ela, o curso não mostra a aba. */
  redacao?: () => Promise<{ default: ComponentType<PropsRedacao> }>;
  /** Aba de mapas mentais, carregada só quando aberta; sem ela, o curso não mostra a aba. */
  mapas?: () => Promise<{ default: ComponentType<PropsMapas> }>;
  /** Aba Livros da lei (CTB, CF, CP e CPP inteiros; no CTB, mapa por capítulo), carregada só quando aberta. */
  livro?: () => Promise<{ default: ComponentType<PropsLivro> }>;
  /** Aba das novas atribuições (Emenda 142/2026), carregada só quando aberta. */
  novas?: () => Promise<{ default: ComponentType<PropsNovas> }>;
  /** Temas com número mínimo de itens em todo simulado (ver prf-policial/temas.ts). */
  temas?: TemaReforcado[];
  /** Módulos extras dentro de uma matéria da aba Aulas, carregados só quando abertos. */
  modulos?: ModuloCurso[];
  /**
   * Curso que usa o conteúdo de outro (questões, resumos, mapas, livro, redação) com aulas próprias em vídeo.
   * As respostas ficam no curso de origem, então o progresso é o mesmo nos dois. As aulas e o cronograma
   * continuam as do curso; o resto segue as matérias de origem.
   */
  conteudo?: {
    curso: CursoId;
    grupos: GrupoCurso[];
    /** Matérias de origem de cada matéria das aulas; sem entrada, vale o mesmo id. */
    materiasDoGrupo: Record<string, string[]>;
    /**
     * Fixação do fim de cada aula do curso: ids do banco de origem escolhidos só pelo conteúdo do PDF da aula
     * (as aulas dos dois cursos não coincidem, então a aula da questão não serve). Aula sem entrada fica sem questões.
     */
    fixacao?: Record<string, string[]>;
  };
}

export interface PropsModulo {
  /** Volta para a lista de aulas da matéria. */
  onVoltar: () => void;
  /** Abre os Livros da lei (no CTB); a aba mostra um botão para voltar ao módulo. */
  onLivro: (t: TelaLivro) => void;
  onAula: (aula: string) => void;
}

export interface ModuloCurso {
  id: string;
  /** Id do grupo de aulas (matéria) em que o módulo aparece. */
  grupo: string;
  emoji: string;
  titulo: string;
  descricao: string;
  /** Como o botão de volta do Livro chama o módulo ("Voltar para as infrações"). */
  curto: string;
  carregar: () => Promise<{ default: ComponentType<PropsModulo> }>;
}

export interface PropsRedacao {
  tela: TelaRedacaoPrf;
  onTela: (t: TelaRedacaoPrf) => void;
}

export interface PropsMapas {
  tela: TelaMapas;
  onTela: (t: TelaMapas) => void;
  /** Os grupos de aulas do curso, na ordem do catálogo: a aba mostra só os que têm mapa. */
  grupos: GrupoCurso[];
  onAbrirAula: (tela: TelaAulas) => void;
}

export interface PropsLivro {
  tela: TelaLivro;
  onTela: (t: TelaLivro) => void;
  /** Abre o mapa mental da aula que trata do capítulo. */
  onAbrirMapa: (aula: string) => void;
  /** Abre a aula (ou o resumo dela) na matéria indicada. */
  onAbrirAula: (aula: string, grupo: string) => void;
  /** Abre as questões de fixação da aula. */
  onQuestoes: (aula: string) => void;
  /** Quantas questões a aula tem; com 0 o botão some. Sem a função, o botão aparece sempre. */
  questoesDaAula?: (aula: string) => number;
}

export interface PropsNovas {
  /** Parte aberta; null = tela inicial. Fica no curso, para o treino voltar à mesma parte. */
  parte: string | null;
  onParte: (id: string | null) => void;
  /** Quantas questões a aula tem; com tópicos, só as deles. */
  quantas: (aula: string, topicos?: string[]) => number;
  onTreinar: (aula: string, topicos?: string[]) => void;
  onAbrirAula: (aula: string) => void;
}

/** Tema que a prova cobra com peso próprio: entra em todo simulado pelo menos na proporção `minimo`. */
export interface TemaReforcado {
  id: string;
  emoji: string;
  nome: string;
  /** Aula com o resumo e as questões do tema. */
  aula: string;
  /** Parte mínima da prova objetiva (0,08 = 8%). */
  minimo: number;
  /** true = percentual assumido pela União; false = escolha nossa. */
  oficial: boolean;
  regra: string;
  explicacao: string;
  fontes: { nome: string; link: string }[];
}

export type TentativaCurso = AttemptRecord<string>;

/** O id vem da posição da questão no arquivo: questão nova entra sempre no fim, para o progresso não trocar de questão. */
export function montarBanco(prefixo: string, materias: Record<string, AulaEscrita[]>): BancoCurso {
  const questoes: QuestaoCurso[] = [];
  const resumos: Record<string, ResumoAula> = {};
  for (const [materia, aulas] of Object.entries(materias)) {
    for (const a of aulas) {
      resumos[a.aula] = a.resumo;
      a.questoes.forEach((q, i) => {
        const id = `${prefixo}-${a.aula}-${String(i + 1).padStart(2, "0")}`;
        questoes.push({ ...q, id, materia, origem: "banco", aula: a.aula });
      });
    }
  }
  return { questoes, resumos };
}

/** Junta às aulas os exemplos resolvidos das fórmulas, escritos à parte por aula. */
export function comExemplos(aulas: AulaEscrita[], exemplos: Record<string, ExemploResolvido[]>): AulaEscrita[] {
  return aulas.map((a) => (exemplos[a.aula] ? { ...a, resumo: { ...a.resumo, exemplos: exemplos[a.aula] } } : a));
}

/**
 * Exatas: junta a linha de intuição dos termos (aula -> termo -> texto) e o "por que funciona" dos exemplos
 * (aula -> título -> texto), escritos à parte e gerados pela fila (didaticaExatas.ts). O resto do resumo fica igual.
 */
export function comDidatica(
  aulas: AulaEscrita[],
  entenda: Record<string, Record<string, string>>,
  porque: Record<string, Record<string, string>>,
): AulaEscrita[] {
  return aulas.map((a) => {
    const e = entenda[a.aula];
    const p = porque[a.aula];
    if (!e && !p) return a;
    const itens = e ? a.resumo.itens.map((it) => (e[it.termo] ? { ...it, entenda: e[it.termo] } : it)) : a.resumo.itens;
    const exemplos = p && a.resumo.exemplos ? a.resumo.exemplos.map((x) => (p[x.titulo] ? { ...x, porque: p[x.titulo] } : x)) : a.resumo.exemplos;
    return { ...a, resumo: { ...a.resumo, itens, exemplos } };
  });
}

/** Junta às aulas a lista de fórmulas de cada uma, escrita à parte (a mesma lista vai para o mapa mental). */
export function comFormulas(aulas: AulaEscrita[], formulas: Record<string, Formula[]>): AulaEscrita[] {
  return aulas.map((a) => (formulas[a.aula] ? { ...a, resumo: { ...a.resumo, formulas: formulas[a.aula] } } : a));
}

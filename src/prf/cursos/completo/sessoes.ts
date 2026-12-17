import { embaralharAlternativas, shuffle } from "../../../lib/quizEngine";
import type { Question } from "../../../lib/types";
import type { BancoCurso, QuestaoCurso, TemaReforcado, TentativaCurso } from "./tipos";

/** Fixação no fim da aula: 5 questões sorteadas só entre as da própria aula. */
export const QUESTOES_POR_AULA = 5;
export const TAMANHO_SIMULADO = 40;

type Sessao = Question<string>[];

const porAulaCache = new WeakMap<BancoCurso, Map<string, QuestaoCurso[]>>();

export function questoesDaAula(b: BancoCurso, aula: string): QuestaoCurso[] {
  let mapa = porAulaCache.get(b);
  if (!mapa) {
    mapa = new Map();
    for (const q of b.questoes) mapa.set(q.aula, [...(mapa.get(q.aula) ?? []), q]);
    porAulaCache.set(b, mapa);
  }
  return mapa.get(aula) ?? [];
}

export const questoesDaMateria = (b: BancoCurso, materia: string) => b.questoes.filter((q) => q.materia === materia);

/**
 * Primeiro as nunca respondidas, depois as erradas na última vez, por fim as acertadas (cada grupo embaralhado).
 * Com quantidade, as escolhidas vêm misturadas entre si; com "todas", as nunca respondidas vêm na frente.
 */
export function porPrioridade(
  lista: QuestaoCurso[],
  ultima: Map<string, boolean>,
  quantidade: number | "todas",
): QuestaoCurso[] {
  const ordem = (q: QuestaoCurso) => {
    const u = ultima.get(q.id);
    return u === undefined ? 0 : u ? 2 : 1;
  };
  const ordenada = shuffle(lista).sort((x, y) => ordem(x) - ordem(y));
  return quantidade === "todas" ? ordenada : shuffle(ordenada.slice(0, quantidade));
}

const SEM_RESPOSTAS = new Map<string, boolean>();

export function sessaoMateria(b: BancoCurso, materia: string, quantidade = 10, ultima = SEM_RESPOSTAS): Sessao {
  return porPrioridade(questoesDaMateria(b, materia), ultima, quantidade).map(embaralharAlternativas);
}

/** Itens do tema numa prova de `total` questões: o percentual oficial é um mínimo, então arredonda para cima. */
export const cotaDoTema = (t: TemaReforcado, total: number) =>
  t.oficial ? Math.ceil(t.minimo * total) : Math.round(t.minimo * total);

/**
 * Garante o mínimo dos temas reforçados numa lista já sorteada: troca questões comuns por questões do tema,
 * sem mudar o tamanho da lista. Curso sem temas fica como está.
 */
export function comTemasGarantidos(
  lista: QuestaoCurso[],
  b: BancoCurso,
  temas: TemaReforcado[] = [],
  ultima = SEM_RESPOSTAS,
): QuestaoCurso[] {
  const aulas = new Set(temas.map((t) => t.aula));
  const saida = [...lista];
  for (const t of temas) {
    const usadas = new Set(saida.map((q) => q.id));
    const falta = cotaDoTema(t, lista.length) - saida.filter((q) => q.aula === t.aula).length;
    const novas = falta > 0 ? porPrioridade(questoesDaAula(b, t.aula).filter((q) => !usadas.has(q.id)), ultima, falta) : [];
    const vagas = shuffle(saida.map((_, i) => i).filter((i) => !aulas.has(saida[i].aula)));
    novas.slice(0, vagas.length).forEach((q, i) => (saida[vagas[i]] = q));
  }
  return saida;
}

/** Simulado misto: a mesma parte de cada matéria que já tem questões, com o mínimo dos temas reforçados. */
export function sessaoSimulado(
  b: BancoCurso,
  quantidade = TAMANHO_SIMULADO,
  ultima = SEM_RESPOSTAS,
  temas?: TemaReforcado[],
): Sessao {
  const materias = [...new Set(b.questoes.map((q) => q.materia))];
  if (materias.length === 0) return [];
  const cota = Math.ceil(quantidade / materias.length);
  const questoes = materias.flatMap((m) => porPrioridade(questoesDaMateria(b, m), ultima, cota));
  return comTemasGarantidos(shuffle(questoes).slice(0, quantidade), b, temas, ultima).map(embaralharAlternativas);
}

export function sessaoRevisao(b: BancoCurso, erradas: string[]): Sessao {
  const mapa = new Map(b.questoes.map((q) => [q.id, q]));
  return erradas
    .map((id) => mapa.get(id))
    .filter((q): q is QuestaoCurso => Boolean(q))
    .map(embaralharAlternativas);
}

/** Situação pela última resposta dada à questão; "revisao" = está na fila dos errados. */
export type SituacaoFiltro = "nunca" | "errada" | "acertada" | "revisao";

/** "todas" = sem filtro; materias vazio = todas as matérias. */
export interface FiltrosCurso {
  materias: string[];
  /** Assuntos marcados, com a matéria (`chaveAssunto`); a matéria sem nenhum assunto marcado entra inteira. */
  topicos: string[];
  situacao: SituacaoFiltro | "todas";
  quantidade: number | "todas";
  /** Só o atalho dos erros recorrentes usa; o painel não tem esse filtro. */
  subassunto?: string;
}

export const FILTROS_PADRAO: FiltrosCurso = { materias: [], topicos: [], situacao: "todas", quantidade: 10 };

/** Dois cursos da mesma matéria podem repetir o nome do assunto: a chave leva a matéria junto. */
export const chaveAssunto = (materia: string, topico: string) => `${materia}|${topico}`;
export const materiaDoAssunto = (chave: string) => chave.slice(0, chave.indexOf("|"));

/** Última resposta dada a cada questão (true = acertou). */
export function ultimaResposta(tentativas: TentativaCurso[]): Map<string, boolean> {
  const ultima = new Map<string, boolean>();
  for (const t of tentativas) ultima.set(t.questionId, t.acertou);
  return ultima;
}

export function filtrarBanco(
  b: BancoCurso,
  f: FiltrosCurso,
  tentativas: TentativaCurso[],
  revisao: string[],
): QuestaoCurso[] {
  const ultima = ultimaResposta(tentativas);
  const naRevisao = new Set(revisao);
  const marcados = new Set(f.topicos);
  const materiasComAssunto = new Set(f.topicos.map(materiaDoAssunto));
  return b.questoes.filter((q) => {
    if (f.materias.length > 0 && !f.materias.includes(q.materia)) return false;
    if (materiasComAssunto.has(q.materia) && !marcados.has(chaveAssunto(q.materia, q.topico))) return false;
    if (f.subassunto && q.subassunto !== f.subassunto) return false;
    const u = ultima.get(q.id);
    if (f.situacao === "nunca" && u !== undefined) return false;
    if (f.situacao === "errada" && u !== false) return false;
    if (f.situacao === "acertada" && u !== true) return false;
    if (f.situacao === "revisao" && !naRevisao.has(q.id)) return false;
    return true;
  });
}

export function sessaoPersonalizada(
  b: BancoCurso,
  f: FiltrosCurso,
  tentativas: TentativaCurso[],
  revisao: string[],
): Sessao {
  const lista = filtrarBanco(b, f, tentativas, revisao);
  return porPrioridade(lista, ultimaResposta(tentativas), f.quantidade).map(embaralharAlternativas);
}

/** Sorteio dentro da aula: primeiro as nunca respondidas, depois as erradas na última vez, por fim as acertadas. */
export function sessaoFixacao(b: BancoCurso, aula: string, quantidade: number, tentativas: TentativaCurso[]): Sessao {
  return porPrioridade(questoesDaAula(b, aula), ultimaResposta(tentativas), quantidade).map(embaralharAlternativas);
}

interface IndiceBanco {
  porId: Map<string, QuestaoCurso>;
  /** Itens Certo/Errado feitos de cada questão de múltipla escolha (id "ce-<original>-<n>"). */
  cePorOriginal: Map<string, QuestaoCurso[]>;
}
const indiceCache = new WeakMap<BancoCurso, IndiceBanco>();

function indiceDo(b: BancoCurso): IndiceBanco {
  let ix = indiceCache.get(b);
  if (!ix) {
    ix = { porId: new Map(), cePorOriginal: new Map() };
    for (const q of b.questoes) {
      ix.porId.set(q.id, q);
      const orig = /^ce-(.+)-\d+$/.exec(q.id)?.[1];
      if (orig) ix.cePorOriginal.set(orig, [...(ix.cePorOriginal.get(orig) ?? []), q]);
    }
    indiceCache.set(b, ix);
  }
  return ix;
}

/**
 * Questões de uma lista de ids (fixação escolhida pelo conteúdo da aula). A questão de múltipla escolha que já
 * virou Certo/Errado entra pelos itens C/E, no estilo da banca; sem eles, entra ela mesma. Sem repetir.
 * Id com "-" na frente tira o item: ele cobra conteúdo de outra aula.
 */
export function questoesDaLista(b: BancoCurso, ids: readonly string[]): QuestaoCurso[] {
  const { porId, cePorOriginal } = indiceDo(b);
  const vistos = new Set(ids.filter((id) => id.startsWith("-")).map((id) => id.slice(1)));
  const out: QuestaoCurso[] = [];
  for (const id of ids) {
    const ce = cePorOriginal.get(id);
    const q = porId.get(id);
    // item de prova real fica junto com os C/E feitos dele; questão nossa é trocada pelos C/E
    const lista = ce ? (q?.origem === "prova" ? [q, ...ce] : ce) : q ? [q] : [];
    for (const x of lista) {
      if (vistos.has(x.id)) continue;
      vistos.add(x.id);
      out.push(x);
    }
  }
  return out;
}

export function sessaoDaLista(lista: QuestaoCurso[], quantidade: number, tentativas: TentativaCurso[]): Sessao {
  return porPrioridade(lista, ultimaResposta(tentativas), quantidade).map(embaralharAlternativas);
}

export interface ErroRecorrente {
  materia: string;
  topico: string;
  subassunto?: string;
  erros: number;
}

/** Assuntos (tópico › subassunto) errados duas vezes ou mais, do mais errado para o menos. */
export function errosRecorrentes(b: BancoCurso, tentativas: TentativaCurso[], minimo = 2): ErroRecorrente[] {
  const mapa = new Map(b.questoes.map((q) => [q.id, q]));
  const contagem = new Map<string, ErroRecorrente>();
  for (const t of tentativas) {
    const q = mapa.get(t.questionId);
    if (t.acertou || !q) continue;
    const chave = `${q.materia}|${q.topico}|${q.subassunto ?? ""}`;
    const atual = contagem.get(chave) ?? { materia: q.materia, topico: q.topico, subassunto: q.subassunto, erros: 0 };
    atual.erros++;
    contagem.set(chave, atual);
  }
  return [...contagem.values()].filter((e) => e.erros >= minimo).sort((x, y) => y.erros - x.erros);
}

import type { Question } from "../../../../../lib/types";
import { comLeiNova } from "../leiNova";

/**
 * Provas anteriores (13/11/26): provas reais de Certo/Errado, com o gabarito definitivo da banca, numa área à parte
 * da Central. Desde 17/12/26 (pedido do usuário) os itens que têm aula no curso também estão no treino: treino.ts e aulas.ts.
 */

export type Idioma = "ingles" | "espanhol";

/** Linha gerada do caderno: número, idioma ("" = comum), bloco (1 a 3), matéria, tópico, textos de apoio, item, gabarito, explicação, aviso. */
export type Bruto = [number, "" | Idioma, number, string, string, number[], string, "C" | "E", string, string];

export interface ItemProva extends Question<string> {
  /** 0 = Bloco I. */
  bloco: number;
  idioma?: Idioma;
}

export interface ProvaAnterior {
  id: string;
  titulo: string;
  subtitulo: string;
  banca: string;
  blocos: { nome: string; total: number }[];
  nomes: Record<string, string>;
  /** Tem itens de língua estrangeira à escolha (Inglês ou Espanhol). */
  linguas: boolean;
  /** "multipla" = questões de A a E (ex.: PRF 2008); sem o campo, itens de Certo ou Errado. */
  formato?: "ce" | "multipla";
  anulados: string;
  pagina: string;
  carregar: () => Promise<ItemProva[]>;
}

export interface Caderno {
  /** Prefixo dos ids, ex.: "pol-prova-prf21". */
  prefixo: string;
  prova: string;
  banca: string;
  /** Ex.: "09/05/2021". */
  aplicadaEm: string;
  /** Início da fonte, ex.: "Cebraspe — 2021 — PRF — Policial Rodoviário Federal — prova de 9/5/2021". */
  fonte: string;
  /** `porBloco`: quando cada bloco vem de um caderno diferente (ex.: PF 2025). */
  cadernos: { comum: string; ingles?: string; espanhol?: string; porBloco?: Record<number, string> };
}

const NOME_IDIOMA: Record<Idioma, string> = { ingles: "Inglês", espanhol: "Espanhol" };

export function montarItens(c: Caderno, textos: string[], bruto: Bruto[]): ItemProva[] {
  return bruto.map(([numero, idioma, bloco, materia, topico, partes, item, gab, explicacao, aviso]) => {
    const sufixo = idioma ? `${idioma.slice(0, 3)}${numero}` : `i${String(numero).padStart(3, "0")}`;
    return comLeiNova<ItemProva>({
      id: `${c.prefixo}-${sufixo}`,
      materia,
      topico,
      enunciado: [...partes.map((p) => textos[p]), item].join("\n\n"),
      alternativas: ["Certo", "Errado"],
      correta: gab === "C" ? 0 : 1,
      explicacao,
      origem: "prova",
      ordemFixa: true,
      fonte: `${c.fonte}, item ${numero}${idioma ? ` (caderno de ${NOME_IDIOMA[idioma]})` : ""}`,
      prova: {
        prova: c.prova,
        banca: c.banca,
        aplicadaEm: c.aplicadaEm,
        caderno: idioma ? (c.cadernos[idioma] ?? c.cadernos.comum) : (c.cadernos.porBloco?.[bloco] ?? c.cadernos.comum),
        numero,
        equivalentes: [],
        gabaritoOficial: gab,
        gabaritoStatus: "definitivo",
        compatibilidade: "A",
        motivoCompat: "",
        adaptada: false,
        ...(aviso ? { observacao: aviso } : {}),
      },
      bloco: bloco - 1,
      ...(idioma ? { idioma } : {}),
    });
  });
}

/** Linha gerada de prova de múltipla escolha: número, bloco, matéria, tópico, textos de apoio, enunciado, alternativas A a E, gabarito, explicação, aviso. */
export type BrutoM = [number, number, string, string, number[], string, [string, string, string, string, string], "A" | "B" | "C" | "D" | "E", string, string];

export function montarMultipla(c: Caderno, textos: string[], bruto: BrutoM[]): ItemProva[] {
  return bruto.map(([numero, bloco, materia, topico, partes, enunciado, alternativas, gab, explicacao, aviso]) => ({
    id: `${c.prefixo}-q${String(numero).padStart(3, "0")}`,
    materia,
    topico,
    enunciado: [...partes.map((p) => textos[p]), enunciado].join("\n\n"),
    alternativas,
    correta: "ABCDE".indexOf(gab) as 0 | 1 | 2 | 3 | 4,
    explicacao,
    origem: "prova",
    ordemFixa: true,
    fonte: `${c.fonte}, questão ${numero}`,
    prova: {
      prova: c.prova,
      banca: c.banca,
      aplicadaEm: c.aplicadaEm,
      caderno: c.cadernos.porBloco?.[bloco] ?? c.cadernos.comum,
      numero,
      equivalentes: [],
      gabaritoOficial: gab,
      gabaritoStatus: "definitivo",
      compatibilidade: "A",
      motivoCompat: "",
      adaptada: false,
      ...(aviso ? { observacao: aviso } : {}),
    },
    bloco: bloco - 1,
  }));
}

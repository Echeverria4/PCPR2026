import dados from "../../../../../central/radarLeis.json";

/**
 * Radar de leis (28/12/26): mudanças de lei achadas pela revisão diária (C:\PYTHON\_ponte_gemini\fila\radar_leis\radar_leis.py)
 * e as questões do banco que citam o artigo que mudou. A questão sai da lista quando a fila confere ou corrige (gerar_lei.py).
 * `livro_pendente`: o texto do Livro da lei ainda é o anterior (o CTB é acertado à mão).
 */
export interface MudancaLei {
  id: string;
  lei: "ctb" | "cf" | "cp" | "cpp" | "especial" | "contran" | string;
  nome_lei: string;
  norma: string;
  data: string;
  vigencia?: string;
  artigos: string[];
  resumo: string;
  url: string;
  questoes?: number;
  livro_pendente?: boolean;
  /** art-id -> capítulo do Livro da lei. */
  caps?: Record<string, string>;
}

const D = dados as { atualizado: string; mudancas: MudancaLei[]; questoes: Record<string, string[]> };
const POR_ID = new Map(D.mudancas.map((m) => [m.id, m]));

export const MUDANCAS_LEI: MudancaLei[] = D.mudancas;
export const RADAR_LEIS_ATUALIZADO = D.atualizado;

/** Mudanças de lei que atingem a questão e ainda não foram conferidas pela fila. */
export function mudancasDaQuestao(id: string): MudancaLei[] {
  const ids = D.questoes[id];
  return ids ? ids.map((m) => POR_ID.get(m)).filter((m): m is MudancaLei => !!m) : [];
}

/** art-id -> mudanças que alteraram o artigo, num livro. */
export function mudancasDoLivro(livro: string): Map<string, MudancaLei[]> {
  const mapa = new Map<string, MudancaLei[]>();
  for (const m of D.mudancas) if (m.lei === livro) for (const a of m.artigos) mapa.set(a, [...(mapa.get(a) ?? []), m]);
  return mapa;
}

/** "Art. 165" a partir de "art-165"; "Art. 302-A" de "art-302-a"; ADCT com prefixo. */
export function rotuloArtigo(art: string): string {
  const adct = art.startsWith("adct-");
  const n = art.replace(/^(adct-)?art-/, "").toUpperCase();
  return `${adct ? "ADCT, " : ""}Art. ${n}`;
}

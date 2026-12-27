/**
 * Livros da lei. Começou como Livro do CTB (19/11/26): a Lei nº 9.503/1997 inteira, capítulo por capítulo, com um mapa
 * mental no começo de cada um. Em 26/12/26 ganhou a Constituição, o Código Penal e o Código de Processo Penal
 * (`cf.json`, `cp.json`, `cpp.json`, no mesmo formato). O texto vem das páginas compiladas do Planalto, sem resumo nem
 * corte: o trecho revogado ou vetado fica marcado como tal, e as notas de alteração ("Redação dada pela Lei nº…") vão em `n`.
 */

/** Os livros da estante. */
export type IdLivro = "ctb" | "cf" | "cp" | "cpp";

/**
 * Pedaço de um artigo: o caput, um parágrafo, inciso, alínea, item, a linha de pena ou a rubrica ("epi") que o
 * Código Penal põe antes de um parágrafo ("Homicídio qualificado").
 */
export interface ParteArtigo {
  k: "caput" | "par" | "inc" | "ali" | "item" | "pena" | "epi";
  /** Rótulo como está na lei: "§ 1º", "II-A", "a)", "1 -", "Infração", "Penalidade"… O caput não tem. */
  r?: string;
  t: string;
  n?: string[];
  rev?: boolean;
  vet?: boolean;
}

export type ItemCapitulo =
  | { k: "secao"; t: string }
  /** `epi`: a rubrica que vem antes do artigo nos códigos ("Homicídio simples"). */
  | { k: "art"; id: string; r: string; p: ParteArtigo[]; epi?: string }
  /** Definição do Anexo I: o termo em maiúsculas e o que ele quer dizer. */
  | { k: "termo"; r: string; t: string; n?: string[]; rev?: boolean }
  | { k: "txt"; t: string };

export interface CapituloCtb {
  id: string;
  /** "I", "III-A", "Anexo I"… no CTB; "Título II · Capítulo I", "ADCT"… nos outros livros. */
  numero: string;
  titulo: string;
  /** Parte, livro ou título que junta capítulos na lista ("Parte Especial — Título I · Dos crimes contra a pessoa"). */
  grupo?: string;
  /** Aula do curso que trata do capítulo; null (ou ausente) quando nenhuma trata. */
  aula?: string | null;
  itens: ItemCapitulo[];
}

/**
 * Tela aberta. `estante` é a escolha do livro. Sem `livro`, vale o CTB (os links antigos e o módulo Infrações).
 * `art` é a âncora para rolar: o id do artigo (art-165) ou do termo (termo-acostamento).
 * `secao: "resolucoes"` abre o início do CTB já na lista das resoluções do CONTRAN (o voltar de uma resolução).
 */
export type TelaLivro =
  | { tipo: "estante" }
  | { tipo: "inicio"; livro?: IdLivro; secao?: "resolucoes" }
  | { tipo: "capitulo"; livro?: IdLivro; id: string; art?: string }
  | { tipo: "resolucao"; id: string };

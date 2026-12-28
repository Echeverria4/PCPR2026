import type { IdLivro } from "./tipos";

/**
 * Acha os artigos citados numa explicação ("art. 61 do CTB", "art. 5º, LXI, da CF", "CPP, art. 6º") para virarem link
 * para o Livro da lei (28/12/26). Sem o nome da lei ("o art. 162 diz…"), vale a lei da matéria da questão (Trânsito →
 * CTB, Constitucional → CF, Penal → CP, Processo Penal → CPP), mas só se o texto não falar de outra norma (resolução,
 * outra lei, decreto…): na dúvida, fica sem link. Sem lookbehind, para não quebrar em navegador antigo.
 */

export interface Citacao {
  /** O trecho como está no texto ("art. 5º, LXI, da CF"). */
  texto: string;
  livro: IdLivro;
  /** Id do artigo no livro: "art-165", "art-121-a", "adct-art-8". */
  art: string;
  /** Rótulo curto para a janela: "art. 5º", "art. 121-A", "ADCT, art. 8º". */
  rotulo: string;
}

export type PedacoTexto = string | Citacao;

const NOME_LEI =
  String.raw`(CTB|C[óo]digo de Tr[âa]nsito(?: Brasileiro)?|ADCT|CF(?:\/88|\/1988)?|Constitui[çc][ãa]o(?: Federal| da Rep[úu]blica(?: Federativa do Brasil)?)?(?!\s+(?:[Ee]stadual|do Estado|dos Estados|de \d))|Carta Magna|CPP|C[óo]digo de Processo Penal(?!\s+Militar)|CP|C[óo]digo Penal(?!\s+Militar))(?![\p{L}\d])`;
const ARTIGO = String.raw`\b(?:[Aa]rts?\.|[Aa]rtigos?)\s*(\d+)(?:[º°]|o(?![\p{L}\d]))?(?:\s?[-–]\s?([A-Z])(?![\p{L}]))?`;
const BASE_PEDACO =
  String.raw`§{1,2}\s*\d+\s*[º°]?(?:\s?[-–]\s?[A-Z])?|par[áa]grafo [úu]nico|caput|inc(?:iso|\.)?\s*[IVXLC]+(?:-[A-Z])?|[IVXLC]+(?:-[A-Z])?(?![\p{L}\d])|al[íi]nea\s*["“]?[a-z]["”]?|["“]?[a-z]\)["”]?`;
/** Parágrafo, inciso, alínea… depois do número; "e"/"ou" só ligando dois deles; "a 11"/"e 7º" para "arts. 6º a 11". */
const PEDACO = String.raw`(?:(?:e|ou|a)\s+)?(?:${BASE_PEDACO})|[ea]\s+\d+\s*[º°]?(?![\p{L}\d])`;
const RESTO = String.raw`(?:\s*,?\s*(?:${PEDACO}))*`;

const ADIANTE = new RegExp(`${ARTIGO}${RESTO}\\s*,?\\s*(?:d[oa]s?\\s+|n[oa]\\s+)?${NOME_LEI}`, "gu");
const ANTES = new RegExp(`(^|[^\\p{L}\\d])${NOME_LEI}\\s*,\\s*${ARTIGO}${RESTO}`, "gu");
const SO_ARTIGO = new RegExp(`${ARTIGO}${RESTO}`, "gu");
/** Outra norma no texto: com ela, o "art. N" sem nome de lei pode ser dela, então fica sem link. "Lei" com L maiúsculo. */
const OUTRA_NORMA =
  /\b(Resolu[çc][ãa]o|resolu[çc][ãa]o|Res\.|Contran|CONTRAN|Lei\b|Decreto|decreto|Portaria|portaria|Estatuto|ECA\b|LEP\b|LINDB|S[úu]mula|Conven[çc][ãa]o|Pacto|Regimento|Regulamento|Instru[çc][ãa]o|Delibera[çc][ãa]o|C[óo]digo Civil|C[óo]digo (?:Penal |de Processo Penal )?Militar|CLT\b|CPC\b|CTN\b|CC\b|CDC\b|CPM\b|CPPM\b)/;

/** Último artigo de cada lei (conferido nos JSON em 28/12/26): número acima disso é de outra norma e fica sem link. */
const ULTIMO: Record<IdLivro, number> = { ctb: 341, cf: 250, cp: 361, cpp: 811 };
const ULTIMO_ADCT = 140;

/** Em Penal e Processo Penal, temas de lei especial: o "art. N" solto pode ser da lei especial, então fica sem link. */
const LEI_ESPECIAL =
  /Juizado|JECRIM|termo circunstanciado|transa[çc][ãa]o penal|suspens[ãa]o condicional do processo|9\.099|intercepta[çc][ãa]o|hediond|[Dd]rogas|entorpecente|tortura|Maria da Penha|viol[êe]ncia dom[ée]stica|desarmamento|arma de fogo|organiza[çc][ãa]o criminosa|colabora[çc][ãa]o premiada|abuso de autoridade|lavagem|ambienta|racismo|injúria racial|improbidade|tr[áa]fico de pessoas|prisão tempor[áa]ria/;

const PADRAO_DA_MATERIA: Record<string, IdLivro> = { transito: "ctb", con: "cf", penal: "cp", proc: "cpp" };

function qualLivro(nome: string): { livro: IdLivro; adct: boolean } {
  const n = nome.toLowerCase();
  if (n === "adct") return { livro: "cf", adct: true };
  if (n === "ctb" || n.includes("trânsito") || n.includes("transito")) return { livro: "ctb", adct: false };
  if (n === "cpp" || n.includes("processo")) return { livro: "cpp", adct: false };
  if (n === "cp" || n.includes("penal")) return { livro: "cp", adct: false };
  return { livro: "cf", adct: false };
}

const existe = (numero: string, livro: IdLivro, adct: boolean) => {
  const n = Number(numero);
  return n >= 1 && n <= (adct ? ULTIMO_ADCT : ULTIMO[livro]);
};

function montar(texto: string, numero: string, letra: string | undefined, livro: IdLivro, adct: boolean): Citacao {
  const n = Number(numero);
  const sufixo = letra ? `-${letra.toUpperCase()}` : "";
  const rotulo = `art. ${n}${n <= 9 ? "º" : ""}${sufixo}`;
  return {
    texto,
    livro,
    art: `${adct ? "adct-" : ""}art-${n}${letra ? `-${letra.toLowerCase()}` : ""}`,
    rotulo: adct ? `ADCT, ${rotulo}` : rotulo,
  };
}

/**
 * O texto em pedaços: trechos simples e artigos citados. Sem citação, volta o texto inteiro num pedaço só.
 * `contexto` é o enunciado da questão: se ele fala de outra norma, o "art. N" solto da explicação fica sem link.
 */
export function acharCitacoes(texto: string, materia?: string, contexto = ""): PedacoTexto[] {
  if (!texto || !/art/i.test(texto)) return [texto];
  const achados: { ini: number; fim: number; c: Citacao }[] = [];
  const livre = (ini: number, fim: number) => achados.every((a) => fim <= a.ini || ini >= a.fim);

  for (const m of texto.matchAll(ADIANTE)) {
    const ini = m.index ?? 0;
    const { livro, adct } = qualLivro(m[3]);
    if (!existe(m[1], livro, adct)) continue;
    achados.push({ ini, fim: ini + m[0].length, c: montar(m[0], m[1], m[2], livro, adct) });
  }
  for (const m of texto.matchAll(ANTES)) {
    const ini = (m.index ?? 0) + m[1].length;
    const fim = (m.index ?? 0) + m[0].length;
    if (!livre(ini, fim)) continue;
    const { livro, adct } = qualLivro(m[2]);
    if (!existe(m[3], livro, adct)) continue;
    achados.push({ ini, fim, c: montar(m[0].slice(m[1].length), m[3], m[4], livro, adct) });
  }
  const padrao = materia ? PADRAO_DA_MATERIA[materia] : undefined;
  const tudo = `${contexto} ${texto}`;
  const especial = (materia === "penal" || materia === "proc") && LEI_ESPECIAL.test(tudo);
  if (padrao && !especial && !OUTRA_NORMA.test(tudo)) {
    for (const m of texto.matchAll(SO_ARTIGO)) {
      const ini = m.index ?? 0;
      const fim = ini + m[0].length;
      if (!livre(ini, fim) || !existe(m[1], padrao, false)) continue;
      achados.push({ ini, fim, c: montar(m[0], m[1], m[2], padrao, false) });
    }
  }
  if (!achados.length) return [texto];

  achados.sort((a, b) => a.ini - b.ini);
  const pedacos: PedacoTexto[] = [];
  let pos = 0;
  for (const a of achados) {
    if (a.ini < pos) continue;
    if (a.ini > pos) pedacos.push(texto.slice(pos, a.ini));
    pedacos.push(a.c);
    pos = a.fim;
  }
  if (pos < texto.length) pedacos.push(texto.slice(pos));
  return pedacos;
}

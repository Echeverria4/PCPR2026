import { CADERNOS } from "./cadernos";
import { NOMES } from "./nomes";
import { PROVAS_POLICIAS } from "./policias";
import { montarItens, type ProvaAnterior } from "./tipos";

export type { ItemProva, ProvaAnterior, Idioma } from "./tipos";

/** Cada prova carrega só quando aberta (arquivo próprio, fora do pacote inicial). */
const PROVAS_PRF_PF: ProvaAnterior[] = [
  {
    id: "prf2021",
    titulo: "PRF 2021",
    subtitulo: "Policial Rodoviário Federal · prova de 9/5/2021",
    banca: "Cebraspe",
    blocos: [
      { nome: "Bloco I", total: 52 },
      { nome: "Bloco II", total: 26 },
      { nome: "Bloco III", total: 32 },
    ],
    nomes: NOMES,
    linguas: true,
    anulados: "A banca anulou 10 itens, que ficaram fora: 1, 39, 45, 67, 69, 76, 83, 89, 98 e 99. O item 94 mudou de Errado para Certo depois dos recursos.",
    pagina: "https://www.cebraspe.org.br/concursos/prf_21",
    carregar: () => import("./prf2021").then((m) => montarItens(CADERNOS.prf21, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "prf2019",
    titulo: "PRF 2019",
    subtitulo: "Policial Rodoviário Federal · prova de 3/2/2019",
    banca: "Cebraspe",
    blocos: [
      { nome: "Bloco I", total: 44 },
      { nome: "Bloco II", total: 33 },
      { nome: "Bloco III", total: 27 },
    ],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 12 itens, que ficaram fora: 3, 31, 33, 61, 62, 72, 73, 75, 83, 91, 109 e 113. Os itens 24 a 26 e 85 dependem de figuras e também ficaram fora.",
    pagina: "https://www.cebraspe.org.br/concursos/prf_18",
    carregar: () => import("./prf2019").then((m) => montarItens(CADERNOS.prf19, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "pf2025",
    titulo: "PF 2025",
    subtitulo: "Agente de Polícia Federal · prova de 27/7/2025",
    banca: "Cebraspe",
    blocos: [
      { nome: "Bloco I", total: 58 },
      { nome: "Bloco II", total: 31 },
      { nome: "Bloco III", total: 21 },
    ],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 10 itens, que ficaram fora: 37, 52, 62, 69, 85, 91, 94, 111, 112 e 117. O item 12 mudou de Certo para Errado depois dos recursos.",
    pagina: "https://www.cebraspe.org.br/concursos/pf_25",
    carregar: () => import("./pf2025").then((m) => montarItens(CADERNOS.pf25, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "pf2021",
    titulo: "PF 2021",
    subtitulo: "Agente de Polícia Federal · prova de 23/5/2021",
    banca: "Cebraspe",
    blocos: [
      { nome: "Bloco I", total: 59 },
      { nome: "Bloco II", total: 35 },
      { nome: "Bloco III", total: 21 },
    ],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 5 itens, que ficaram fora: 28, 92, 106, 108 e 119. Os itens 11, 42, 84 e 85 mudaram de Certo para Errado depois dos recursos.",
    pagina: "https://www.cebraspe.org.br/concursos/pf_21",
    carregar: () => import("./pf2021").then((m) => montarItens(CADERNOS.pf21, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "pf2018",
    titulo: "PF 2018",
    subtitulo: "Agente de Polícia Federal · prova de 16/9/2018",
    banca: "Cebraspe",
    blocos: [
      { nome: "Bloco I", total: 57 },
      { nome: "Bloco II", total: 34 },
      { nome: "Bloco III", total: 23 },
    ],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 6 itens, que ficaram fora: 29, 30, 51, 78, 91 e 117. Os itens 39 e 60 mudaram de Certo para Errado depois dos recursos.",
    pagina: "https://www.cebraspe.org.br/concursos/pf_18",
    carregar: () => import("./pf2018").then((m) => montarItens(CADERNOS.pf18, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "prf2013",
    titulo: "PRF 2013",
    subtitulo: "Policial Rodoviário Federal · prova de 11/8/2013",
    banca: "Cebraspe",
    blocos: [
      { nome: "Conhecimentos básicos", total: 46 },
      { nome: "Conhecimentos específicos", total: 70 },
    ],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 2 itens, que ficaram fora: 47 e 50. Os itens 46 e 48 dependem de ícones da figura e também ficaram fora. Os itens 58 e 85 mudaram de Certo para Errado, e o 66 de Errado para Certo, depois dos recursos.",
    pagina: "https://cdn.cebraspe.org.br/concursos/DPRF_13/",
    carregar: () => import("./prf2013").then((m) => montarItens(CADERNOS.prf13, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "pf2014",
    titulo: "PF 2014",
    subtitulo: "Agente de Polícia Federal · prova de 21/12/2014",
    banca: "Cebraspe",
    blocos: [{ nome: "Prova objetiva", total: 113 }],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 7 itens, que ficaram fora: 21, 46, 57, 61, 77, 84 e 111. O item 15 mudou de Certo para Errado depois dos recursos.",
    pagina: "https://cdn.cebraspe.org.br/concursos/DPF_14_AGENTE/",
    carregar: () => import("./pf2014").then((m) => montarItens(CADERNOS.pf14, m.TEXTOS, m.BRUTO)),
  },
  {
    id: "pf2012",
    titulo: "PF 2012",
    subtitulo: "Agente de Polícia Federal · prova de 6/5/2012",
    banca: "Cebraspe",
    blocos: [{ nome: "Prova objetiva", total: 112 }],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 8 itens, que ficaram fora: 35, 60, 83, 86, 89, 100, 107 e 118.",
    pagina: "https://cdn.cebraspe.org.br/concursos/DPF_12_AGENTE/",
    carregar: () => import("./pf2012").then((m) => montarItens(CADERNOS.pf12, m.TEXTOS, m.BRUTO)),
  },
];

/** Como as provas aparecem na tela: um grupo por vez. */
export const GRUPOS_DE_PROVAS: { nome: string; provas: ProvaAnterior[] }[] = [
  { nome: "PRF e Polícia Federal", provas: PROVAS_PRF_PF },
  { nome: "Polícias Civis, Militares e Penais", provas: PROVAS_POLICIAS },
].filter((g) => g.provas.length > 0);

export const PROVAS_ANTERIORES: ProvaAnterior[] = GRUPOS_DE_PROVAS.flatMap((g) => g.provas);

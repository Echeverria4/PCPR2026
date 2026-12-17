// Gerado por fila/pc/gerar_pa.py. Não editar à mão.
import { montarItens, montarMultipla, type ProvaAnterior } from "../tipos";
import { NOMES } from "../nomes";

/** Provas inteiras das Polícias Civis, Militares e Penais (Cebraspe, 2021 em diante). */
export const PROVAS_POLICIAS: ProvaAnterior[] = [
  {
    id: "pcdf26",
    titulo: "PC-DF 2026",
    subtitulo: "Delegado de Polícia · prova de 5/7/2026",
    banca: "Cebraspe",
    blocos: [{"nome": "Prova objetiva", "total": 111}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 9 itens, que ficaram fora: 2, 23, 29, 31, 67, 69, 72, 91 e 109. Depois dos recursos, a banca mudou o gabarito: 8 (de Certo para Errado); 85 (de Certo para Errado).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_DF_26_DELEGADO",
    carregar: () =>
      import("./pcdf26").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcdf26",
            prova: "PC-DF 2026 — Delegado de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "05/07/2026",
            fonte: "Cebraspe — 2026 — PC-DF — Delegado de Polícia — prova de 5/7/2026",
            cadernos: { comum: "PC_DF_26_DELEGADO" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pmma26",
    titulo: "PM-MA 2026",
    subtitulo: "Soldado · prova de 11/10/2026",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 47}, {"nome": "Conhecimentos específicos", "total": 67}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 6 itens, que ficaram fora: 25, 29, 35, 66, 108 e 116. Depois dos recursos, a banca mudou o gabarito: 24 (de Certo para Errado); 42 (de Certo para Errado).",
    pagina: "https://www.cebraspe.org.br/concursos/PM_MA_26",
    carregar: () =>
      import("./pmma26").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pmma26",
            prova: "PM-MA 2026 — Soldado",
            banca: "Cebraspe",
            aplicadaEm: "11/10/2026",
            fonte: "Cebraspe — 2026 — PM-MA — Soldado — prova de 11/10/2026",
            cadernos: { comum: "PM_MA_26" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcma26",
    titulo: "PC-MA 2026",
    subtitulo: "Delegado de Polícia · prova de 1/11/2026",
    banca: "Cebraspe",
    blocos: [{"nome": "Grupo I", "total": 17}, {"nome": "Grupo II", "total": 26}, {"nome": "Grupo III", "total": 46}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 11 questões, que ficaram fora: 1, 7, 19, 22, 23, 31, 46, 51, 52, 58 e 76. Depois dos recursos, a banca mudou o gabarito: 16 (de C para A).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_MA_26_DELEGADO",
    carregar: () =>
      import("./pcma26").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcma26",
            prova: "PC-MA 2026 — Delegado de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "01/11/2026",
            fonte: "Cebraspe — 2026 — PC-MA — Delegado de Polícia — prova de 1/11/2026",
            cadernos: { comum: "PC_MA_26_DELEGADO" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
];

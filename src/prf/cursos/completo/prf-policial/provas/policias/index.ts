// Gerado por fila/pc/gerar_pa.py. Não editar à mão.
import { montarItens, type ProvaAnterior } from "../tipos";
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
];

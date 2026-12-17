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
  {
    id: "pcpe24ag",
    titulo: "PC-PE 2024",
    subtitulo: "Agente de Polícia · prova de 25/2/2024",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 18}, {"nome": "Conhecimentos específicos", "total": 35}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 7 questões, que ficaram fora: 4, 14, 25, 35, 40, 47 e 54. Depois dos recursos, a banca mudou o gabarito: 48 (de A para C); 49 (de B para C).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_PE_23",
    carregar: () =>
      import("./pcpe24ag").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcpe24ag",
            prova: "PC-PE 2024 — Agente de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "25/02/2024",
            fonte: "Cebraspe — 2024 — PC-PE — Agente de Polícia — prova de 25/2/2024",
            cadernos: { comum: "PC_PE_23" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcpe24esc",
    titulo: "PC-PE 2024",
    subtitulo: "Escrivão de Polícia · prova de 25/2/2024",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 19}, {"nome": "Conhecimentos específicos", "total": 36}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 5 questões, que ficaram fora: 15, 24, 36, 57 e 60.",
    pagina: "https://www.cebraspe.org.br/concursos/PC_PE_23",
    carregar: () =>
      import("./pcpe24esc").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcpe24esc",
            prova: "PC-PE 2024 — Escrivão de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "25/02/2024",
            fonte: "Cebraspe — 2024 — PC-PE — Escrivão de Polícia — prova de 25/2/2024",
            cadernos: { comum: "PC_PE_23" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pmsc23",
    titulo: "PM-SC 2023",
    subtitulo: "Soldado · prova de 27/8/2023",
    banca: "Cebraspe",
    blocos: [{"nome": "Prova objetiva", "total": 52}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 5 questões, que ficaram fora: 3, 19, 30, 46 e 57. A questão 45 depende de figura e também ficou fora.",
    pagina: "https://www.cebraspe.org.br/concursos/PM_SC_23_SOLDADO",
    carregar: () =>
      import("./pmsc23").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pmsc23",
            prova: "PM-SC 2023 — Soldado",
            banca: "Cebraspe",
            aplicadaEm: "27/08/2023",
            fonte: "Cebraspe — 2023 — PM-SC — Soldado — prova de 27/8/2023",
            cadernos: { comum: "PM_SC_23_SOLDADO" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
];

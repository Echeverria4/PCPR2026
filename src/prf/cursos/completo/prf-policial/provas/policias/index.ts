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
  {
    id: "pmpa23",
    titulo: "PM-PA 2023",
    subtitulo: "Praça · prova de 17/12/2023",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 0}, {"nome": "Conhecimentos específicos", "total": 34}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 10 questões, que ficaram fora: 1, 3, 13, 20, 35, 37, 54, 55, 57 e 58. Parte do caderno não está mais no site da banca, por isso faltam questões: 2, 4 a 12 e 14 a 19.",
    pagina: "https://www.cebraspe.org.br/concursos/PM_PA_23_CFP",
    carregar: () =>
      import("./pmpa23").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pmpa23",
            prova: "PM-PA 2023 — Praça",
            banca: "Cebraspe",
            aplicadaEm: "17/12/2023",
            fonte: "Cebraspe — 2023 — PM-PA — Praça — prova de 17/12/2023",
            cadernos: { comum: "PM_PA_23_CFP" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcro22ag",
    titulo: "PC-RO 2022",
    subtitulo: "Agente de Polícia · prova de 9/10/2022",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 0}, {"nome": "Conhecimentos específicos", "total": 62}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 6 questões, que ficaram fora: 2, 19, 39, 44, 80 e 93. As questões 31, 33, 42 e 43 dependem de figura e também ficaram fora. Parte do caderno não está mais no site da banca, por isso faltam questões: 1, 3 a 18 e 20 a 30.",
    pagina: "https://www.cebraspe.org.br/concursos/PC_RO_22",
    carregar: () =>
      import("./pcro22ag").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcro22ag",
            prova: "PC-RO 2022 — Agente de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "09/10/2022",
            fonte: "Cebraspe — 2022 — PC-RO — Agente de Polícia — prova de 9/10/2022",
            cadernos: { comum: "PC_RO_22" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcro22esc",
    titulo: "PC-RO 2022",
    subtitulo: "Escrivão de Polícia · prova de 9/10/2022",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 0}, {"nome": "Conhecimentos específicos", "total": 67}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 3 questões, que ficaram fora: 32, 78 e 91. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 a 30.",
    pagina: "https://www.cebraspe.org.br/concursos/PC_RO_22",
    carregar: () =>
      import("./pcro22esc").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcro22esc",
            prova: "PC-RO 2022 — Escrivão de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "09/10/2022",
            fonte: "Cebraspe — 2022 — PC-RO — Escrivão de Polícia — prova de 9/10/2022",
            cadernos: { comum: "PC_RO_22" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pmro22",
    titulo: "PM-RO 2022",
    subtitulo: "Oficial Combatente · prova de 9/10/2022",
    banca: "Cebraspe",
    blocos: [{"nome": "Direito constitucional", "total": 10}, {"nome": "Direito penal", "total": 10}, {"nome": "Direito processual penal", "total": 10}, {"nome": "Legislação penal e processual penal extravagante", "total": 14}, {"nome": "Direito administrativo", "total": 15}, {"nome": "Direito penal militar", "total": 15}, {"nome": "Direito processual penal militar", "total": 10}, {"nome": "História e geografia de Rondônia", "total": 10}, {"nome": "Legislação institucional", "total": 5}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 1 questão, que ficou fora: 40.",
    pagina: "https://www.cebraspe.org.br/concursos/PM_RO_22",
    carregar: () =>
      import("./pmro22").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pmro22",
            prova: "PM-RO 2022 — Oficial Combatente",
            banca: "Cebraspe",
            aplicadaEm: "09/10/2022",
            fonte: "Cebraspe — 2022 — PM-RO — Oficial Combatente — prova de 9/10/2022",
            cadernos: { comum: "PM_RO_22" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcpb22ag",
    titulo: "PC-PB 2022",
    subtitulo: "Agente de Investigação · prova de 20/2/2022",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 0}, {"nome": "Conhecimentos específicos", "total": 51}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 11 questões, que ficaram fora: 19, 20, 29, 31, 37, 45, 55, 68, 71, 72 e 75. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 a 18.",
    pagina: "https://www.cebraspe.org.br/concursos/PC_PB_21",
    carregar: () =>
      import("./pcpb22ag").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcpb22ag",
            prova: "PC-PB 2022 — Agente de Investigação",
            banca: "Cebraspe",
            aplicadaEm: "20/02/2022",
            fonte: "Cebraspe — 2022 — PC-PB — Agente de Investigação — prova de 20/2/2022",
            cadernos: { comum: "PC_PB_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcpb22esc",
    titulo: "PC-PB 2022",
    subtitulo: "Escrivão de Polícia · prova de 20/2/2022",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 0}, {"nome": "Conhecimentos específicos", "total": 59}],
    nomes: NOMES,
    linguas: false,
    formato: "multipla",
    anulados: "A banca anulou 1 questão, que ficou fora: 39. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 a 20. Depois dos recursos, a banca mudou o gabarito: 52 (de B para A).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_PB_21",
    carregar: () =>
      import("./pcpb22esc").then((m) =>
        montarMultipla(
          {
            prefixo: "pol-prova-pcpb22esc",
            prova: "PC-PB 2022 — Escrivão de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "20/02/2022",
            fonte: "Cebraspe — 2022 — PC-PB — Escrivão de Polícia — prova de 20/2/2022",
            cadernos: { comum: "PC_PB_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "depen21",
    titulo: "Polícia Penal Federal 2021",
    subtitulo: "Agente Federal de Execução Penal · prova de 27/6/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 27}, {"nome": "Conhecimentos específicos", "total": 47}, {"nome": "Conhecimentos complementares", "total": 39}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 5 itens, que ficaram fora: 6, 34, 52, 54 e 100. Os itens 25 e 26 dependem de figura e também ficaram fora. Depois dos recursos, a banca mudou o gabarito: 109 (de Errado para Certo).",
    pagina: "https://www.cebraspe.org.br/concursos/DEPEN_20",
    carregar: () =>
      import("./depen21").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-depen21",
            prova: "Polícia Penal Federal 2021 — Agente Federal de Execução Penal",
            banca: "Cebraspe",
            aplicadaEm: "27/06/2021",
            fonte: "Cebraspe — 2021 — Polícia Penal Federal — Agente Federal de Execução Penal — prova de 27/6/2021",
            cadernos: { comum: "DEPEN_20" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcdf21",
    titulo: "PC-DF 2021",
    subtitulo: "Agente de Polícia · prova de 22/8/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 47}, {"nome": "Conhecimentos específicos", "total": 60}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 13 itens, que ficaram fora: 23, 27, 30, 59, 71, 80, 88, 98, 100, 101, 104, 105 e 113. Depois dos recursos, a banca mudou o gabarito: 44 (de Errado para Certo).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_DF_20_AGENTE",
    carregar: () =>
      import("./pcdf21").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcdf21",
            prova: "PC-DF 2021 — Agente de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "22/08/2021",
            fonte: "Cebraspe — 2021 — PC-DF — Agente de Polícia — prova de 22/8/2021",
            cadernos: { comum: "PC_DF_20_AGENTE" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcal21ag",
    titulo: "PC-AL 2021",
    subtitulo: "Agente de Polícia · prova de 29/8/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 46}, {"nome": "Conhecimentos específicos", "total": 70}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 4 itens, que ficaram fora: 12, 20, 39 e 48. Depois dos recursos, a banca mudou o gabarito: 70 (de Certo para Errado).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_AL_21",
    carregar: () =>
      import("./pcal21ag").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcal21ag",
            prova: "PC-AL 2021 — Agente de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "29/08/2021",
            fonte: "Cebraspe — 2021 — PC-AL — Agente de Polícia — prova de 29/8/2021",
            cadernos: { comum: "PC_AL_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcal21esc",
    titulo: "PC-AL 2021",
    subtitulo: "Escrivão de Polícia · prova de 29/8/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 46}, {"nome": "Conhecimentos específicos", "total": 69}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 5 itens, que ficaram fora: 12, 20, 39, 48 e 75.",
    pagina: "https://www.cebraspe.org.br/concursos/PC_AL_21",
    carregar: () =>
      import("./pcal21esc").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcal21esc",
            prova: "PC-AL 2021 — Escrivão de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "29/08/2021",
            fonte: "Cebraspe — 2021 — PC-AL — Escrivão de Polícia — prova de 29/8/2021",
            cadernos: { comum: "PC_AL_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcse21ag",
    titulo: "PC-SE 2021",
    subtitulo: "Agente de Polícia Judiciária · prova de 19/9/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 0}, {"nome": "Conhecimentos específicos", "total": 65}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 5 itens, que ficaram fora: 31, 35, 58, 94 e 99. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 a 30. Depois dos recursos, a banca mudou o gabarito: 39 (de Certo para Errado); 82 (de Certo para Errado).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_SE_21",
    carregar: () =>
      import("./pcse21ag").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcse21ag",
            prova: "PC-SE 2021 — Agente de Polícia Judiciária",
            banca: "Cebraspe",
            aplicadaEm: "19/09/2021",
            fonte: "Cebraspe — 2021 — PC-SE — Agente de Polícia Judiciária — prova de 19/9/2021",
            cadernos: { comum: "PC_SE_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pcse21esc",
    titulo: "PC-SE 2021",
    subtitulo: "Escrivão de Polícia · prova de 19/9/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 0}, {"nome": "Conhecimentos específicos", "total": 67}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 3 itens, que ficaram fora: 33, 84 e 88. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 a 30. Depois dos recursos, a banca mudou o gabarito: 74 (de Certo para Errado).",
    pagina: "https://www.cebraspe.org.br/concursos/PC_SE_21",
    carregar: () =>
      import("./pcse21esc").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pcse21esc",
            prova: "PC-SE 2021 — Escrivão de Polícia",
            banca: "Cebraspe",
            aplicadaEm: "19/09/2021",
            fonte: "Cebraspe — 2021 — PC-SE — Escrivão de Polícia — prova de 19/9/2021",
            cadernos: { comum: "PC_SE_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pmal21of",
    titulo: "PM-AL 2021",
    subtitulo: "Oficial Combatente · prova de 15/8/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 48}, {"nome": "Conhecimentos específicos", "total": 63}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 6 itens, que ficaram fora: 5, 40, 53, 59, 65 e 85. Os itens 81, 82 e 84 dependem de figura e também ficaram fora.",
    pagina: "https://www.cebraspe.org.br/concursos/PM_AL_21",
    carregar: () =>
      import("./pmal21of").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pmal21of",
            prova: "PM-AL 2021 — Oficial Combatente",
            banca: "Cebraspe",
            aplicadaEm: "15/08/2021",
            fonte: "Cebraspe — 2021 — PM-AL — Oficial Combatente — prova de 15/8/2021",
            cadernos: { comum: "PM_AL_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "pmal21sd",
    titulo: "PM-AL 2021",
    subtitulo: "Soldado · prova de 15/8/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos básicos", "total": 48}, {"nome": "Conhecimentos específicos", "total": 63}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 4 itens, que ficaram fora: 2, 28, 62 e 65. Os itens 76 a 80 dependem de figura e também ficaram fora.",
    pagina: "https://www.cebraspe.org.br/concursos/PM_AL_21",
    carregar: () =>
      import("./pmal21sd").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-pmal21sd",
            prova: "PM-AL 2021 — Soldado",
            banca: "Cebraspe",
            aplicadaEm: "15/08/2021",
            fonte: "Cebraspe — 2021 — PM-AL — Soldado — prova de 15/8/2021",
            cadernos: { comum: "PM_AL_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
  {
    id: "seris21",
    titulo: "Polícia Penal de Alagoas 2021",
    subtitulo: "Agente Penitenciário · prova de 5/12/2021",
    banca: "Cebraspe",
    blocos: [{"nome": "Conhecimentos gerais", "total": 0}, {"nome": "Conhecimentos complementares", "total": 0}, {"nome": "Conhecimentos específicos", "total": 59}],
    nomes: NOMES,
    linguas: false,
    anulados: "A banca anulou 2 itens, que ficaram fora: 2 e 118. Parte do caderno não está mais no site da banca, por isso faltam questões: 1 e 3 a 60.",
    pagina: "https://www.cebraspe.org.br/concursos/SERIS_AL_21",
    carregar: () =>
      import("./seris21").then((m) =>
        montarItens(
          {
            prefixo: "pol-prova-seris21",
            prova: "Polícia Penal de Alagoas 2021 — Agente Penitenciário",
            banca: "Cebraspe",
            aplicadaEm: "05/12/2021",
            fonte: "Cebraspe — 2021 — Polícia Penal de Alagoas — Agente Penitenciário — prova de 5/12/2021",
            cadernos: { comum: "SERIS_AL_21" },
          },
          m.TEXTOS,
          m.BRUTO,
        ),
      ),
  },
];

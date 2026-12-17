import type { Caderno } from "./tipos";

/** Dados de cada caderno da PRF e da PF: os mesmos na prova inteira (index.ts) e no treino (treino.ts). */
export const CADERNOS = {
  prf21: {
    prefixo: "pol-prova-prf21",
    prova: "PRF 2021 — Policial Rodoviário Federal",
    banca: "Cebraspe",
    aplicadaEm: "09/05/2021",
    fonte: "Cebraspe — 2021 — PRF — Policial Rodoviário Federal — prova de 9/5/2021",
    cadernos: { comum: "578_PRF_001_01", ingles: "578_PRF_ING_01", espanhol: "578_PRF_ESP_02" },
  },
  prf19: {
    prefixo: "pol-prova-prf19",
    prova: "PRF 2019 — Policial Rodoviário Federal",
    banca: "Cebraspe",
    aplicadaEm: "03/02/2019",
    fonte: "Cebraspe — 2019 — PRF — Policial Rodoviário Federal — prova de 3/2/2019",
    cadernos: { comum: "440_PRF_001_00" },
  },
  pf25: {
    prefixo: "pol-prova-pf25",
    prova: "PF 2025 — Agente de Polícia Federal",
    banca: "Cebraspe",
    aplicadaEm: "27/07/2025",
    fonte: "Cebraspe — 2025 — PF — Agente de Polícia Federal — prova de 27/7/2025",
    cadernos: { comum: "106_PF_CB2_01", porBloco: { 2: "106_PF_CG1_01", 3: "106_PF_016_01" } },
  },
  pf21: {
    prefixo: "pol-prova-pf21",
    prova: "PF 2021 — Agente de Polícia Federal",
    banca: "Cebraspe",
    aplicadaEm: "23/05/2021",
    fonte: "Cebraspe — 2021 — PF — Agente de Polícia Federal — prova de 23/5/2021",
    cadernos: { comum: "577_PF_002" },
  },
  pf18: {
    prefixo: "pol-prova-pf18",
    prova: "PF 2018 — Agente de Polícia Federal",
    banca: "Cebraspe",
    aplicadaEm: "16/09/2018",
    fonte: "Cebraspe — 2018 — PF — Agente de Polícia Federal — prova de 16/9/2018",
    cadernos: { comum: "408_DGPPF012" },
  },
  prf13: {
    prefixo: "pol-prova-prf13",
    prova: "PRF 2013 — Policial Rodoviário Federal",
    banca: "Cebraspe",
    aplicadaEm: "11/08/2013",
    fonte: "Cebraspe — 2013 — PRF — Policial Rodoviário Federal — prova de 11/8/2013",
    cadernos: { comum: "DPRF13_001_01" },
  },
  pf14: {
    prefixo: "pol-prova-pf14",
    prova: "PF 2014 — Agente de Polícia Federal",
    banca: "Cebraspe",
    aplicadaEm: "21/12/2014",
    fonte: "Cebraspe — 2014 — PF — Agente de Polícia Federal — prova de 21/12/2014",
    cadernos: { comum: "120DPFAGENTE14_001_01" },
  },
  pf12: {
    prefixo: "pol-prova-pf12",
    prova: "PF 2012 — Agente de Polícia Federal",
    banca: "Cebraspe",
    aplicadaEm: "06/05/2012",
    fonte: "Cebraspe — 2012 — PF — Agente de Polícia Federal — prova de 6/5/2012",
    cadernos: { comum: "DPF12_AG_001_01" },
  },
} satisfies Record<string, Caderno>;

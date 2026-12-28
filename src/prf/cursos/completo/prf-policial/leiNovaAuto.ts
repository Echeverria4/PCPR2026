// Arquivo gerado: não editar à mão (gerar_lei.py, radar de leis + fila do Gemini e do ChatGPT).
// Questões acertadas depois que uma lei mudou. As trocas escritas à mão em leiNova.ts passam na frente destas.
export type TrocaAuto = {
  enunciado?: string;
  alternativas?: string[];
  correta?: number;
  explicacao?: string;
  explicacaoErradas?: string;
  pegadinha?: string;
  conhecimento?: string;
  /** Item de prova real: aviso ao lado da fonte; enunciado, alternativas e gabarito da banca não mudam. */
  aviso?: string;
};

export const TROCAS_AUTO: Record<string, TrocaAuto> = {
};

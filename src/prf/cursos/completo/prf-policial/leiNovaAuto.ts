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
  "pol-cachoeiro24-esp-i67": {"explicacao": "O art. 144, § 8º, da CF mantém a criação da guarda municipal como escolha do município. Na data da prova, o texto já usava “poderão”, por isso a afirmação de que havia um dever de criar a guarda estava errada. A EC 142/2026 acrescentou o § 8º-A, que permite criar uma polícia municipal se o município cumprir os requisitos legais e constitucionais. Esse novo parágrafo prevê policiamento ostensivo, com agentes visíveis, e comunitário, em contato com os moradores.\nRegra rápida: o município pode criar a guarda, mas não é obrigado a fazê-lo.", "aviso": "A prova é anterior à EC 142/2026, de 03/12/2026, e o gabarito continua Errado porque criar a guarda municipal segue sendo uma escolha."},
};

/** Textos curtos em espanhol para treinar leitura (30/12/26), do mais fácil (nível 1) ao da prova (nível 3). */
export interface ParagrafoLeitura {
  es: string;
  /** Tradução simples, mostrada só quando a pessoa pede. */
  pt: string;
}

export interface PalavraLeitura {
  es: string;
  pt: string;
  /** Falso amigo: parece uma palavra do português, mas quer dizer outra coisa. */
  falso?: boolean;
  nota?: string;
}

export interface ItemLeitura {
  texto: string;
  certo: boolean;
  explicacao: string;
}

export interface TextoLeitura {
  id: string;
  nivel: 1 | 2 | 3;
  tema: string;
  titulo: string;
  tituloPt: string;
  paragrafos: ParagrafoLeitura[];
  palavras: PalavraLeitura[];
  itens: ItemLeitura[];
}

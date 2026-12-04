import { createContext } from "react";

/**
 * Texto do botão "abrir a aula" dos mapas e do Livro do CTB. No curso que usa o conteúdo de outro
 * (PRF Policial 2), o botão abre o resumo da aula, porque as aulas em vídeo são outras.
 */
export const RotuloAula = createContext({ emoji: "🎬", texto: "Abrir a aula" });

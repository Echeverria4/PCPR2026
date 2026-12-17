import type { AulaEscrita } from "../../tipos";
import { AULA_NOVAS, IDEIA_NOVAS, PARTES } from "../novas/conteudo";

/** O resumo é o mesmo texto da aba "Novas atribuições" (novas/conteudo.ts). */
export const AULA: AulaEscrita = {
  aula: AULA_NOVAS,
  resumo: {
    ideia: IDEIA_NOVAS,
    itens: PARTES.flatMap((p, n) =>
      p.itens.map((it, i) => (i === 0 ? { ...it, parte: `${n + 1}. ${p.titulo}` } : it)),
    ),
    cuidado: PARTES.map((p) => p.cuidado)
      .filter(Boolean)
      .join(" "),
  },
  questoes: [],
};

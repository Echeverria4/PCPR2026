import type { CursoId } from "../../../data/cursos";

/**
 * Números do banco para o cartão da central, que não baixa as questões. Atualizar a cada lote.
 * questoes = só as do próprio curso; compartilhadas = as que vêm de outros cursos pelo banco por tema.
 */
export const TOTAIS_BANCO: Partial<
  Record<CursoId, { questoes: number; resumos: number; materias: number; compartilhadas?: number }>
> = {
  "prf-policial": { questoes: 2198, resumos: 215, materias: 18, compartilhadas: 1072 },
  // A PRF Policial 2 usa o mesmo banco da PRF Policial: atualizar as duas linhas juntas.
  "prf-policial-2": { questoes: 2198, resumos: 215, materias: 18, compartilhadas: 1072 },
  pmpr: { questoes: 780, resumos: 78, materias: 9, compartilhadas: 0 },
};

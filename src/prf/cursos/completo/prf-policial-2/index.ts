// PRF Policial 2 (curso principal desde 03/12/26): aulas em vídeo próprias e todo o conteúdo da PRF Policial
// (questões, resumos, mapas mentais, Livro do CTB, infrações e redação). As respostas ficam na PRF Policial,
// então o progresso do treino é o mesmo nos dois cursos.
import type { DadosCursoCompleto } from "../tipos";
import { DADOS as DADOS_PRF } from "../prf-policial/index";
import { GRUPOS as GRUPOS_PRF } from "../prf-policial/grupos";

export const DADOS: DadosCursoCompleto = {
  ...DADOS_PRF,
  conteudo: {
    curso: "prf-policial",
    grupos: GRUPOS_PRF,
    // Matérias das aulas deste curso → matérias do conteúdo. Sem entrada, o id é o mesmo nos dois.
    materiasDoGrupo: {
      adm: ["adm-a", "adm-b", "carreira"],
      "penal-geral": ["penal"],
      "penal-especial": ["penal"],
      especial: ["especial", "transito", "eca"],
      discursiva: ["discursivas"],
    },
  },
  // As infrações ficam em "Legislação Especial e Trânsito (CTB)", onde estão as aulas do CTB deste curso.
  modulos: DADOS_PRF.modulos?.map((m) => (m.id === "infracoes" ? { ...m, grupo: "especial" } : m)),
};

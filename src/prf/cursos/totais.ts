// Gerado com os dados dos cursos: só os números da central, para o cartão não baixar a lista das aulas.
export interface MateriaTotal {
  nome: string;
  cor: string;
  videos: number;
  pdfs: number;
}

export interface TotaisCurso {
  materias: MateriaTotal[];
  aulas: number;
  videos: number;
  pdfs: number;
  /** Vídeos e PDFs que contam no progresso. */
  blocos: number;
}

export const TOTAIS_CURSOS: Record<string, TotaisCurso> = {
  "pmpr": {
    "materias": [
      {
        "nome": "Língua Portuguesa",
        "cor": "#E8A825",
        "videos": 62,
        "pdfs": 133
      },
      {
        "nome": "Raciocínio Matemático",
        "cor": "#4FE37C",
        "videos": 106,
        "pdfs": 221
      },
      {
        "nome": "Noções de Informática",
        "cor": "#4FA3E3",
        "videos": 82,
        "pdfs": 150
      },
      {
        "nome": "Constituição Federal",
        "cor": "#8a6a1f",
        "videos": 23,
        "pdfs": 53
      },
      {
        "nome": "Direitos Humanos",
        "cor": "#7CC8E8",
        "videos": 12,
        "pdfs": 26
      },
      {
        "nome": "Geografia",
        "cor": "#4FC3A1",
        "videos": 66,
        "pdfs": 150
      },
      {
        "nome": "História",
        "cor": "#C98F5A",
        "videos": 107,
        "pdfs": 218
      },
      {
        "nome": "Legislação",
        "cor": "#4F7CE3",
        "videos": 73,
        "pdfs": 154
      },
      {
        "nome": "Legislação Institucional",
        "cor": "#E36B4F",
        "videos": 8,
        "pdfs": 21
      },
      {
        "nome": "Prova Discursiva",
        "cor": "#C9A0F0",
        "videos": 6,
        "pdfs": 11
      },
      {
        "nome": "Treinamento Intensivo",
        "cor": "#A8B3C2",
        "videos": 59,
        "pdfs": 113
      }
    ],
    "aulas": 68,
    "videos": 604,
    "pdfs": 1250,
    "blocos": 682
  },
  "prf-policial": {
    "materias": [
      {
        "nome": "Português",
        "cor": "#E8A825",
        "videos": 263,
        "pdfs": 143
      },
      {
        "nome": "Raciocínio Lógico e Matemático",
        "cor": "#4FE37C",
        "videos": 27,
        "pdfs": 136
      },
      {
        "nome": "Informática",
        "cor": "#4FA3E3",
        "videos": 177,
        "pdfs": 94
      },
      {
        "nome": "Física",
        "cor": "#9BE34F",
        "videos": 33,
        "pdfs": 40
      },
      {
        "nome": "Ética e Cidadania",
        "cor": "#B14FE3",
        "videos": 10,
        "pdfs": 22
      },
      {
        "nome": "Geopolítica",
        "cor": "#4FC3A1",
        "videos": 14,
        "pdfs": 21
      },
      {
        "nome": "Espanhol",
        "cor": "#F2C14E",
        "videos": 58,
        "pdfs": 48
      },
      {
        "nome": "Legislação de Trânsito e CONTRAN",
        "cor": "#E36B4F",
        "videos": 15,
        "pdfs": 79
      },
      {
        "nome": "Código de Trânsito (CTB)",
        "cor": "#E36B4F",
        "videos": 20,
        "pdfs": 42
      },
      {
        "nome": "Direito Administrativo · Curso A",
        "cor": "#4F7CE3",
        "videos": 185,
        "pdfs": 96
      },
      {
        "nome": "Direito Administrativo · Curso B",
        "cor": "#4F7CE3",
        "videos": 163,
        "pdfs": 85
      },
      {
        "nome": "Carreira de PRF",
        "cor": "#4F7CE3",
        "videos": 0,
        "pdfs": 13
      },
      {
        "nome": "Direito Constitucional",
        "cor": "#8a6a1f",
        "videos": 138,
        "pdfs": 90
      },
      {
        "nome": "Direito Penal",
        "cor": "#E35B5B",
        "videos": 357,
        "pdfs": 131
      },
      {
        "nome": "Direito Processual Penal",
        "cor": "#E3924F",
        "videos": 57,
        "pdfs": 25
      },
      {
        "nome": "Legislação Penal Especial",
        "cor": "#D9708F",
        "videos": 89,
        "pdfs": 119
      },
      {
        "nome": "Direitos Humanos",
        "cor": "#7CC8E8",
        "videos": 38,
        "pdfs": 36
      },
      {
        "nome": "Estatuto da Criança e do Adolescente",
        "cor": "#E34F9E",
        "videos": 17,
        "pdfs": 38
      },
      {
        "nome": "Discursivas",
        "cor": "#C9A0F0",
        "videos": 23,
        "pdfs": 9
      },
      {
        "nome": "Bizus",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 103
      },
      {
        "nome": "Passo a passo de revisão",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 170
      },
      {
        "nome": "Simulados",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 18
      },
      {
        "nome": "Trilha de revisão",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 20
      },
      {
        "nome": "Monitorias",
        "cor": "#A8B3C2",
        "videos": 4,
        "pdfs": 4
      }
    ],
    "aulas": 275,
    "videos": 1510,
    "pdfs": 1468,
    "blocos": 2071
  },
  "pf-agente": {
    "materias": [
      {
        "nome": "Língua Portuguesa",
        "cor": "#E8A825",
        "videos": 332,
        "pdfs": 46
      },
      {
        "nome": "Raciocínio Lógico",
        "cor": "#4FE37C",
        "videos": 221,
        "pdfs": 58
      },
      {
        "nome": "Estatística",
        "cor": "#5AD1B0",
        "videos": 301,
        "pdfs": 108
      },
      {
        "nome": "Noções de Informática",
        "cor": "#4FA3E3",
        "videos": 177,
        "pdfs": 110
      },
      {
        "nome": "Contabilidade Geral · Curso A",
        "cor": "#D8B45A",
        "videos": 92,
        "pdfs": 77
      },
      {
        "nome": "Contabilidade Geral · Curso B",
        "cor": "#D8B45A",
        "videos": 66,
        "pdfs": 49
      },
      {
        "nome": "Direito Administrativo · Curso A",
        "cor": "#4F7CE3",
        "videos": 164,
        "pdfs": 72
      },
      {
        "nome": "Direito Administrativo · Curso B",
        "cor": "#4F7CE3",
        "videos": 162,
        "pdfs": 59
      },
      {
        "nome": "Direito Constitucional",
        "cor": "#8a6a1f",
        "videos": 122,
        "pdfs": 54
      },
      {
        "nome": "Direito Penal",
        "cor": "#E35B5B",
        "videos": 256,
        "pdfs": 53
      },
      {
        "nome": "Direito Processual Penal",
        "cor": "#E3924F",
        "videos": 49,
        "pdfs": 21
      },
      {
        "nome": "Legislação",
        "cor": "#E36B4F",
        "videos": 94,
        "pdfs": 24
      },
      {
        "nome": "Direitos Humanos",
        "cor": "#7CC8E8",
        "videos": 49,
        "pdfs": 29
      },
      {
        "nome": "Discursiva",
        "cor": "#C9A0F0",
        "videos": 26,
        "pdfs": 14
      },
      {
        "nome": "Bizus",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 10
      },
      {
        "nome": "Bizus (diversos cargos)",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 2
      }
    ],
    "aulas": 185,
    "videos": 2111,
    "pdfs": 786,
    "blocos": 2133
  },
  "banco-brasil": {
    "materias": [
      {
        "nome": "Língua Portuguesa",
        "cor": "#E8A825",
        "videos": 405,
        "pdfs": 60
      },
      {
        "nome": "Língua Inglesa",
        "cor": "#7C8CF8",
        "videos": 69,
        "pdfs": 29
      },
      {
        "nome": "Matemática",
        "cor": "#4FE37C",
        "videos": 359,
        "pdfs": 102
      },
      {
        "nome": "Matemática Financeira",
        "cor": "#5AD1B0",
        "videos": 65,
        "pdfs": 32
      },
      {
        "nome": "Conhecimentos Bancários",
        "cor": "#E8C14F",
        "videos": 54,
        "pdfs": 59
      },
      {
        "nome": "Atualidades do Mercado Financeiro",
        "cor": "#7CC8E8",
        "videos": 13,
        "pdfs": 6
      },
      {
        "nome": "Informática",
        "cor": "#4FA3E3",
        "videos": 174,
        "pdfs": 109
      },
      {
        "nome": "Vendas e Negociação",
        "cor": "#E34F9E",
        "videos": 68,
        "pdfs": 62
      },
      {
        "nome": "Código de Defesa do Consumidor",
        "cor": "#E3924F",
        "videos": 56,
        "pdfs": 20
      },
      {
        "nome": "Estatuto da Pessoa com Deficiência",
        "cor": "#B14FE3",
        "videos": 42,
        "pdfs": 19
      },
      {
        "nome": "Redação",
        "cor": "#C9A0F0",
        "videos": 26,
        "pdfs": 15
      },
      {
        "nome": "Simulados",
        "cor": "#A8B3C2",
        "videos": 45,
        "pdfs": 13
      },
      {
        "nome": "Trilha de revisão",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 22
      }
    ],
    "aulas": 139,
    "videos": 1376,
    "pdfs": 548,
    "blocos": 1422
  },
  "prf-policial-2": {
    "materias": [
      {
        "nome": "Nivelamento (comece por aqui)",
        "cor": "#A8B3C2",
        "videos": 12,
        "pdfs": 8
      },
      {
        "nome": "Português",
        "cor": "#E8A825",
        "videos": 52,
        "pdfs": 16
      },
      {
        "nome": "Raciocínio Lógico-Matemático",
        "cor": "#4FE37C",
        "videos": 65,
        "pdfs": 22
      },
      {
        "nome": "Informática",
        "cor": "#4FA3E3",
        "videos": 54,
        "pdfs": 16
      },
      {
        "nome": "Física",
        "cor": "#9BE34F",
        "videos": 17,
        "pdfs": 1
      },
      {
        "nome": "Ética e Cidadania",
        "cor": "#B14FE3",
        "videos": 14,
        "pdfs": 21
      },
      {
        "nome": "Geopolítica",
        "cor": "#4FC3A1",
        "videos": 17,
        "pdfs": 22
      },
      {
        "nome": "Espanhol",
        "cor": "#F2C14E",
        "videos": 60,
        "pdfs": 49
      },
      {
        "nome": "Direito Administrativo e Carreira de PRF",
        "cor": "#4F7CE3",
        "videos": 70,
        "pdfs": 20
      },
      {
        "nome": "Direito Constitucional",
        "cor": "#8a6a1f",
        "videos": 32,
        "pdfs": 12
      },
      {
        "nome": "Direito Penal · Parte Geral",
        "cor": "#E35B5B",
        "videos": 42,
        "pdfs": 7
      },
      {
        "nome": "Direito Penal · Parte Especial",
        "cor": "#E35B5B",
        "videos": 57,
        "pdfs": 14
      },
      {
        "nome": "Direito Processual Penal",
        "cor": "#E3924F",
        "videos": 36,
        "pdfs": 12
      },
      {
        "nome": "Legislação Especial e Trânsito (CTB)",
        "cor": "#D9708F",
        "videos": 65,
        "pdfs": 82
      },
      {
        "nome": "Direitos Humanos",
        "cor": "#7CC8E8",
        "videos": 8,
        "pdfs": 4
      },
      {
        "nome": "Prova Discursiva",
        "cor": "#C9A0F0",
        "videos": 11,
        "pdfs": 2
      },
      {
        "nome": "Cadernos de lei",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 39
      },
      {
        "nome": "Edital e material de apoio",
        "cor": "#A8B3C2",
        "videos": 0,
        "pdfs": 6
      }
    ],
    "aulas": 198,
    "videos": 612,
    "pdfs": 349,
    "blocos": 710
  }
};

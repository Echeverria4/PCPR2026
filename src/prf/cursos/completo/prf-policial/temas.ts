import type { TemaReforcado } from "../tipos";

/**
 * Temas com lugar garantido nos simulados da PRF (17/12/2026).
 * Racismo: 8% é o mínimo do acordo judicial assinado pela União para os concursos de policial rodoviário federal.
 * Violência contra a mulher: não achamos percentual em lei federal; o mínimo é escolha nossa, e a tela diz isso.
 */
export const TEMAS_REFORCADOS: TemaReforcado[] = [
  {
    id: "racismo",
    emoji: "✊",
    nome: "Combate ao racismo",
    aula: "dh-10",
    minimo: 0.08,
    oficial: true,
    regra: "No mínimo 8% da prova objetiva: 10 itens em 120",
    explicacao:
      "A União assinou um acordo judicial em que se compromete a pôr, nos concursos de policial rodoviário federal, pelo menos 8% de questões da prova objetiva sobre o combate ao racismo estrutural e institucional. É acordo, não é lei, mas vale para a nossa carreira.",
    fontes: [
      {
        nome: "Acordo na página da PRF",
        link: "https://www.gov.br/prf/pt-br/acesso-a-informacao/acoes-e-programas/acordo-extrajudicial-educafro-brasil",
      },
    ],
  },
  {
    id: "mulher",
    emoji: "🛡️",
    nome: "Violência contra a mulher",
    aula: "dh-11",
    minimo: 0.025,
    oficial: false,
    regra: "Sem percentual em lei: garantimos 3 itens em 120",
    explicacao:
      "Até 17/12/2026 não encontramos lei federal que fixe um percentual para este tema. Há projeto no Senado que torna o assunto obrigatório em concursos de segurança pública, ainda sem votação final. Como o tema ganhou força na Emenda 142, escolhemos um mínimo para ele sempre aparecer.",
    fontes: [
      {
        nome: "PL 4.410/2024 no Senado",
        link: "https://www25.senado.leg.br/web/atividade/materias/-/materia/166156",
      },
      { nome: "Lei Maria da Penha", link: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm" },
    ],
  },
];

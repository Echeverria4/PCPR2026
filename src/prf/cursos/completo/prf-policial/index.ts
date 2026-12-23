import { LINGUA, LINGUA_FORA } from "./lingua";
import { montarBanco, type BancoCurso, type DadosCursoCompleto } from "../tipos";
import { compartilhadasPol } from "../../../../banco/compartilhado";
import { AULAS_DISCURSIVAS } from "./discursivas";
import { AULAS_CARREIRA } from "./carreira";
import { AULAS_ECA } from "./eca";
import { AULAS_DH } from "./dh";
import { AULAS_ESPECIAL } from "./especial";
import { AULAS_PROC } from "./proc";
import { AULAS_PENAL } from "./penal";
import { AULAS_CON } from "./constitucional";
import { AULAS_ADM_B } from "./adm-b";
import { AULAS_ADM_A } from "./adm-a";
import { AULAS_TRANSITO } from "./transito";
import { QUESTOES_DETRAN_AL_2026 } from "./transito/detranAl2026";
import { QUESTOES_DETRAN_AL_2026_BASICOS } from "./treino/detranAl2026Basicos";
import { QUESTOES_CACHOEIRO_2024 } from "./treino/cachoeiro2024";
import { QUESTOES_PCMA26 } from "./treino/pcma26";
import { QUESTOES_PMMA26 } from "./treino/pmma26";
import { QUESTOES_PROVAS_PRF_PF } from "./provas/treino";
import { QUESTOES_PROVAS_POLICIAIS } from "./treino/provasPoliciais";
import { QUESTOES_PCDF26 } from "./treino/pcdf26";
import { QUESTOES_PCPE23 } from "./treino/pcpe23";
import { QUESTOES_PCRO22 } from "./treino/pcro22";
import { QUESTOES_PCPB21 } from "./treino/pcpb21";
import { QUESTOES_PMRO22 } from "./treino/pmro22";
import { QUESTOES_GCMBV23 } from "./treino/gcmbv23";
import { QUESTOES_PMPA23 } from "./treino/pmpa23";
import { QUESTOES_PMTO20 } from "./treino/pmto20";
import { QUESTOES_PMSC23 } from "./treino/pmsc23";
import { QUESTOES_PMAL21 } from "./treino/pmal21";
import { QUESTOES_SERIS21 } from "./treino/seris21";
import { QUESTOES_CE } from "./ce";
import { QUESTOES_FX } from "./fx";
import { QUESTOES_ENVIADAS } from "./enviadas";
import { comTopicoUnico } from "./topicos";
import { comLeiNova } from "./leiNova";
import { EXPLICACOES_EXATAS } from "./explicacoesExatas";
import { QUESTOES_DEPEN20 } from "./treino/depen20";
import { QUESTOES_PCSE21 } from "./treino/pcse21";
import { QUESTOES_PCAL21 } from "./treino/pcal21";
import { QUESTOES_PCDF21 } from "./treino/pcdf21";
import { QUESTOES_CANAA_2025 } from "./treino/canaa2025";
import { QUESTOES_MARICA_2023 } from "./treino/marica2023";
import { AULAS_ESPANHOL } from "./espanhol";
import { AULAS_INGLES } from "./ingles";
import { AULAS_GEOPOLITICA } from "./geopolitica";
import { AULAS_ETICA } from "./etica";
import { AULAS_FISICA } from "./fisica";
import { AULAS_INFO } from "./info";
import { AULAS_RLM } from "./rlm";
import { AULAS_PT } from "./pt";

/**
 * Aulas com questões escondidas a pedido (12/11/26): as 9 de Redação Oficial (pt-15) e as 41 de Discursivas
 * (técnica da prova escrita) saem do treino e da aula. Os resumos, os mapas e a aba Redação continuam.
 * Para voltar, basta tirar a aula daqui (ela some do treino pelo id da aula, sem tirar o grupo dos Resumos).
 */
// pt-15 (Redação Oficial) voltou ao treino em 13/12/26, a pedido: cai na prova.
const AULAS_ESCONDIDAS = new Set(AULAS_DISCURSIVAS.map((a) => a.aula));

function semEscondidas(banco: BancoCurso): BancoCurso {
  return { ...banco, questoes: banco.questoes.filter((q) => !AULAS_ESCONDIDAS.has(q.aula ?? "") && q.materia !== LINGUA_FORA) };
}

/**
 * Banco por tema (12/11/26; PMPR desde 25/11/26): as questões da PRF ADM, da PCPR e da PMPR do mesmo assunto (Português, RLM, Informática, Ética, Constitucional, Administrativo (no Curso A), Penal, Processo Penal, Legislação Penal Especial, crimes de trânsito e Direitos Humanos) entram na aula certa,
 * com selo de origem. Questão nova numa fonte entra aqui sozinha (src/banco/compartilhado.ts).
 */
function comCompartilhadas(banco: BancoCurso): BancoCurso {
  return { ...banco, questoes: [...banco.questoes, ...compartilhadasPol(banco.questoes)] };
}

/**
 * Provas públicas de outros concursos (DETRAN, municípios) no treino (21/11/26): itens originais com gabarito da banca,
 * na aula do assunto, com selo e fonte. Entram depois das outras para não mudar os ids montados por posição.
 */
function comProvasTreino(banco: BancoCurso): BancoCurso {
  return { ...banco, questoes: [...banco.questoes, ...QUESTOES_DETRAN_AL_2026, ...QUESTOES_DETRAN_AL_2026_BASICOS, ...QUESTOES_CACHOEIRO_2024, ...QUESTOES_CANAA_2025, ...QUESTOES_MARICA_2023, ...QUESTOES_PCDF21, ...QUESTOES_PCAL21, ...QUESTOES_PCSE21, ...QUESTOES_DEPEN20, ...QUESTOES_CE, ...QUESTOES_SERIS21, ...QUESTOES_PMAL21, ...QUESTOES_FX, ...QUESTOES_PMSC23, ...QUESTOES_PMTO20, ...QUESTOES_PMPA23, ...QUESTOES_GCMBV23, ...QUESTOES_PMRO22, ...QUESTOES_PCPB21, ...QUESTOES_PCRO22, ...QUESTOES_PCPE23, ...QUESTOES_ENVIADAS, ...QUESTOES_PCDF26, ...QUESTOES_PMMA26, ...QUESTOES_PROVAS_PRF_PF, ...QUESTOES_PROVAS_POLICIAIS, ...QUESTOES_PCMA26] };
}

/**
 * O treino mostra um item de Certo/Errado por vez, mas o comando das provas fala em "itens" no plural e dá ideia de várias opções
 * (pedido de 16/12/26). Aqui o comando vai para o singular; o resto do enunciado fica como na prova.
 */
const NO_SINGULAR: [RegExp, string][] = [
  [/julgue os itens a seguir/gi, "julgue o item a seguir"],
  [/julgue os itens que se seguem/gi, "julgue o item que se segue"],
  [/julgue os itens que seguem/gi, "julgue o item que segue"],
  [/julgue os itens de \d+ a \d+/gi, "julgue o item a seguir"],
  [/julgue os seguintes itens/gi, "julgue o seguinte item"],
  [/julgue os próximos itens/gi, "julgue o próximo item"],
  [/julgue os itens seguintes/gi, "julgue o item seguinte"],
  [/julgue os itens subsequentes/gi, "julgue o item subsequente"],
  [/julgue os itens subsecutivos/gi, "julgue o item subsecutivo"],
  [/julgue os itens consecutivos/gi, "julgue o item consecutivo"],
  [/(julgue o [^.,:]{0,30}, (?:acerca dos quais )?)(relativo|referente|relacionado|pertinente|concernente)s\b/gi, "$1$2"],
];
function umItemSo(q: BancoCurso["questoes"][number]): BancoCurso["questoes"][number] {
  if (q.alternativas.length !== 2 || !/julgue os/i.test(q.enunciado)) return q;
  let enunciado = q.enunciado;
  for (const [de, para] of NO_SINGULAR) enunciado = enunciado.replace(de, para);
  return { ...q, enunciado: enunciado.replace(/(^|[.!?:”"\n]\s*)julgue o /g, "$1Julgue o ") };
}

/**
 * Banco todo em Certo/Errado nível 5 (pedido de 11/12/26): a questão que já ganhou itens C/E nível 5 (ids ce-<id da original>-N,
 * fila do Gemini) sai do treino e dos simulados, e entram só os itens. Vale para as nossas questões (múltipla escolha e C/E abaixo do nível 5).
 * Item de prova real (origem "prova") fica sempre, em qualquer nível, junto com os itens C/E feitos a partir dele (decisão do usuário, 11/12/26).
 * Sem itens ainda, a original continua.
 */
function soCertoErrado(banco: BancoCurso): BancoCurso {
  const trocadas = new Set<string>();
  for (const q of banco.questoes) {
    const m = /^ce-(.+)-\d+$/.exec(q.id);
    if (m) trocadas.add(m[1]);
  }
  return { ...banco, questoes: banco.questoes.filter((q) => q.origem === "prova" || !trocadas.has(q.id)).map(umItemSo).map(comTopicoUnico).map(comLeiNova).map(comExplicacaoExata) };
}

/** Exatas (Física e RLM): explicação didática passo a passo (gerar_ex.py); o resto do item fica igual. */
function comExplicacaoExata(q: BancoCurso["questoes"][number]): BancoCurso["questoes"][number] {
  const explicacao = EXPLICACOES_EXATAS[q.id];
  return explicacao ? { ...q, explicacao } : q;
}

/** Cada matéria entra aqui quando o lote dela fica pronto. */
export const DADOS: DadosCursoCompleto = {
  banco: soCertoErrado(semEscondidas(comProvasTreino(comCompartilhadas(montarBanco("pol", { pt: AULAS_PT, rlm: AULAS_RLM, info: AULAS_INFO, fisica: AULAS_FISICA, etica: AULAS_ETICA, geopolitica: AULAS_GEOPOLITICA, [LINGUA]: { ingles: AULAS_INGLES, espanhol: AULAS_ESPANHOL }[LINGUA], transito: AULAS_TRANSITO, "adm-a": AULAS_ADM_A, "adm-b": AULAS_ADM_B, con: AULAS_CON, penal: AULAS_PENAL, proc: AULAS_PROC, especial: AULAS_ESPECIAL, dh: AULAS_DH, eca: AULAS_ECA, carreira: AULAS_CARREIRA, discursivas: AULAS_DISCURSIVAS }))))),
  semQuestoes: ["carreira", "bizus", "trilha", "ebooks", "mentoria", "ctb", "passo", "simulados", ...AULAS_ESCONDIDAS],
  faixa: [
    { forte: "Sem edital", texto: "Novo concurso ainda sem edital nem banca definida" },
    { forte: "Nível 4 e 5", texto: "Questões difíceis, no nível da prova de nível superior" },
  ],
  redacao: () => import("./redacao/RedacaoPrf"),
  mapas: () => import("./mapas/MapasPrf"),
  livro: () => import("./livro/LivroCtb"),
  modulos: [
    {
      id: "infracoes",
      grupo: "transito",
      emoji: "🚨",
      titulo: "Infrações: de gravíssima a leve",
      descricao: "Todas as infrações do CTB (arts. 161 a 255) por natureza, com o artigo, a multa, os pontos e as normas que completam.",
      curto: "as infrações",
      carregar: () => import("./infracoes/ModuloInfracoes"),
    },
  ],
};

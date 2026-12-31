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
import { QUESTOES_PCMAINV26 } from "./treino/pcmainv26";
import { QUESTOES_PCAL26 } from "./treino/pcal26";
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
import { comLeiNova, temLeiNova } from "./leiNova";
import { EXPLICACOES_EXATAS } from "./explicacoesExatas";
import { REVISOES } from "./revisoes";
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
  return { ...banco, questoes: [...banco.questoes, ...QUESTOES_DETRAN_AL_2026, ...QUESTOES_DETRAN_AL_2026_BASICOS, ...QUESTOES_CACHOEIRO_2024, ...QUESTOES_CANAA_2025, ...QUESTOES_MARICA_2023, ...QUESTOES_PCDF21, ...QUESTOES_PCAL21, ...QUESTOES_PCSE21, ...QUESTOES_DEPEN20, ...QUESTOES_CE, ...QUESTOES_SERIS21, ...QUESTOES_PMAL21, ...QUESTOES_FX, ...QUESTOES_PMSC23, ...QUESTOES_PMTO20, ...QUESTOES_PMPA23, ...QUESTOES_GCMBV23, ...QUESTOES_PMRO22, ...QUESTOES_PCPB21, ...QUESTOES_PCRO22, ...QUESTOES_PCPE23, ...QUESTOES_ENVIADAS, ...QUESTOES_PCDF26, ...QUESTOES_PMMA26, ...QUESTOES_PROVAS_PRF_PF, ...QUESTOES_PROVAS_POLICIAIS, ...QUESTOES_PCMA26, ...QUESTOES_PCAL26, ...QUESTOES_PCMAINV26] };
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
/**
 * Mesma questão cadastrada em dois cadernos da mesma prova (agente e escrivão; auditoria de 23/12/26, pedido do usuário):
 * a cópia do segundo caderno sai do treino, da fixação e dos simulados. A prova inteira, na Central, continua completa.
 */
const REPETIDAS = new Set([
  "pol-pcse21-esc-esp-i31", "pol-pcse21-esc-esp-i32", "pol-pcse21-esc-esp-i34", "pol-pcse21-esc-esp-i35",
  "pol-pcse21-esc-esp-i36", "pol-pcse21-esc-esp-i37", "pol-pcse21-esc-esp-i38", "pol-pcse21-esc-esp-i39",
  "pol-pcse21-esc-esp-i40", "pol-pcse21-esc-esp-i41", "pol-pcse21-esc-esp-i42", "pol-pcse21-esc-esp-i43",
  "pol-pcse21-esc-esp-i44", "pol-pcse21-esc-esp-i45", "pol-pcse21-esc-esp-i46", "pol-pcse21-esc-esp-i51",
  "pol-pcse21-esc-esp-i52", "pol-pcse21-esc-esp-i53", "pol-pcse21-esc-esp-i54", "pol-pcse21-esc-esp-i55",
  "pol-pcse21-esc-esp-i56", "pol-pcse21-esc-esp-i57", "pol-pcse21-esc-esp-i58", "pol-pcse21-esc-esp-i62",
  "pol-pcse21-esc-esp-i63", "pol-pcse21-esc-esp-i64", "pol-prova-pcal21esc-i021", "pol-prova-pcal21esc-i022",
  "pol-prova-pcal21esc-i023", "pol-prova-pcal21esc-i024", "pol-prova-pcal21esc-i025", "pol-prova-pcal21esc-i031",
  "pol-prova-pcal21esc-i032", "pol-prova-pcal21esc-i033", "pol-prova-pcal21esc-i034", "pol-prova-pcal21esc-i035",
  "pol-prova-pcal21esc-i036", "pol-prova-pcal21esc-i037", "pol-prova-pcal21esc-i038", "pol-prova-pcal21esc-i040",
  "pol-prova-pcal21esc-i042", "pol-prova-pcse21esc-i047", "pol-prova-pcse21esc-i048", "pol-prova-pcse21esc-i049",
  "pol-prova-pcse21esc-i050", "pol-prova-pcse21esc-i089",
]);

/** Prova PCPR 2026 (23/12/26, pedido do usuário): tira do texto a linha da fonte com endereço de site do governo estadual. */
function semSiteEstadual(q: BancoCurso["questoes"][number]): BancoCurso["questoes"][number] {
  if (!q.enunciado.includes("pr.gov.br")) return q;
  return { ...q, enunciado: q.enunciado.replace(/\n*[^\n]*https?:\/\/\S*\.pr\.gov\.br[^\n]*/g, "") };
}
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
 * Sem itens ainda, a original continua (só se já for Certo/Errado: desde 28/12/26, múltipla escolha nunca entra).
 */
function soCertoErrado(banco: BancoCurso): BancoCurso {
  const trocadas = new Set<string>();
  for (const q of banco.questoes) {
    const m = /^ce-(.+)-\d+$/.exec(q.id);
    if (m) trocadas.add(m[1]);
  }
  // 28/12/26: tudo no formato Cebraspe (treino, fim da aula e simulado). Item de múltipla escolha sai do banco;
  // os de prova continuam inteiros em Provas anteriores e entram no treino pelos itens C/E feitos a partir deles.
  return { ...banco, questoes: banco.questoes.filter((q) => q.alternativas.length === 2 && (q.origem === "prova" || !trocadas.has(q.id)) && !REPETIDAS.has(q.id)).map(umItemSo).map(semSiteEstadual).map(comTopicoUnico).map(comLeiNova).map(comExplicacaoExata).map(comRevisao) };
}

/** Exatas (Física e RLM): explicação didática passo a passo (gerar_ex.py); o resto do item fica igual. */
function comExplicacaoExata(q: BancoCurso["questoes"][number]): BancoCurso["questoes"][number] {
  const explicacao = EXPLICACOES_EXATAS[q.id];
  return explicacao ? { ...q, explicacao } : q;
}

/** Explicações que estavam curtas demais, reescritas pela fila (gerar_rv.py, 27/12/26): só explicacao e explicacaoErradas mudam. */
function comRevisao(q: BancoCurso["questoes"][number]): BancoCurso["questoes"][number] {
  const r = REVISOES[q.id];
  return r && !temLeiNova(q.id) ? { ...q, ...r } : q;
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
    ...(LINGUA === "espanhol"
      ? [
          {
            id: "leituras-espanhol",
            grupo: "espanhol",
            emoji: "📖",
            titulo: "Textos para ler em espanhol",
            descricao: "12 textos curtos sobre trânsito e segurança, do fácil ao nível da prova, com tradução, palavras-chave e 5 itens de Certo ou Errado em cada.",
            curto: "os textos",
            carregar: () => import("./espanhol/leituras/ModuloLeituras"),
          },
        ]
      : []),
  ],
};

import type { Question } from "../../../../lib/types";
import { TROCAS_AUTO } from "./leiNovaAuto";

/**
 * Questões acertadas para a lei em vigor (17/12/26). Este arquivo é escrito à mão e passa por cima do banco gerado,
 * das questões vindas dos outros cursos e das provas anteriores.
 *
 * Emenda Constitucional 142/2026 (3/12/2026, em vigor na publicação): a PRF passou a fazer o policiamento ostensivo das
 * rodovias, ferrovias e hidrovias federais (art. 144, § 2º), a polícia ferroviária federal saiu do art. 144 e as polícias
 * municipais entraram (VII e § 8º-A).
 *
 * Item de prova real: o enunciado e o gabarito da banca não mudam; muda só o comentário, com o aviso do que a lei nova trouxe.
 */
type Troca = Partial<Pick<Question<string>, "enunciado" | "correta" | "explicacao" | "explicacaoErradas" | "pegadinha" | "conhecimento">> & {
  alternativas?: string[];
  /** Aviso ao lado da fonte, nos itens de prova real. */
  aviso?: string;
};

const RFH = "rodovias, ferrovias e hidrovias federais";
const PRF_HOJE = `Pelo art. 144, § 2º, na redação da EC 142/2026, a PRF faz o policiamento ostensivo das ${RFH}, ressalvadas as competências das Forças Armadas.`;
const AVISO_PRF = `A prova é anterior à Emenda Constitucional 142, de 3/12/2026. Hoje a PRF faz o policiamento ostensivo das ${RFH}.`;
const AVISO_PFF = "A prova é anterior à Emenda Constitucional 142, de 3/12/2026, que tirou a polícia ferroviária federal do art. 144.";

const TROCAS: Record<string, Troca> = {
  // ---- Nossos itens: a lei mudou a resposta ou a explicação ----
  "ce-cmp-adm-prf-leg-003-1": {
    enunciado: "O policiamento ostensivo das ferrovias federais, segundo o texto constitucional em vigor, cabe a órgão policial próprio, distinto da polícia rodoviária federal.",
    correta: 1,
    explicacao: "A EC 142/2026 revogou o inciso III e o § 3º do art. 144, que previam a polícia ferroviária federal. O § 2º agora dá à PRF o policiamento ostensivo das rodovias, ferrovias e hidrovias federais.",
    pegadinha: "Responder pela regra antiga, que separava rodovia e ferrovia em dois órgãos.",
    conhecimento: "Rodovia, ferrovia e hidrovia federais: PRF (art. 144, § 2º).",
  },
  "ce-cmp-adm-prf-leg-001-1": {
    enunciado: "A polícia rodoviária federal, organizada e mantida pela União e estruturada em carreira, é órgão permanente destinado ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais, na forma da lei, ressalvadas as competências das Forças Armadas.",
    explicacao: "É o texto do art. 144, § 2º, na redação da EC 142/2026. Vale guardar: órgão permanente, da União, com carreira, e três vias federais (rodovia, ferrovia e hidrovia), com a ressalva das Forças Armadas.",
    pegadinha: "Marcar como errado por lembrar do texto antigo, que só falava em rodovias.",
    conhecimento: "PRF: permanente, da União, em carreira; rodovias, ferrovias e hidrovias federais.",
  },
  "ce-pol-carreira-01-02-2": {
    enunciado: "A destinação da PRF ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais está na própria Constituição, que remete à lei a forma como essa atividade se desenvolve.",
    explicacao: "O art. 144, § 2º, diz que a PRF “destina-se, na forma da lei, a exercer o policiamento ostensivo das rodovias, ferrovias e hidrovias federais”. A destinação é constitucional, e o detalhe fica para a lei.",
    pegadinha: "Pensar que essa destinação só aparece em lei ordinária.",
  },
  "ce-pol-carreira-01-03-1": {
    explicacao: "O art. 22, XXII, dá à União competência privativa para legislar sobre a competência da polícia federal e da polícia rodoviária federal. A lei estadual seria inconstitucional, por vício de competência.",
  },
  "ce-pol-carreira-01-04-1": {
    enunciado: "A garantia da lei e da ordem pelas Forças Armadas depende da iniciativa de um dos poderes constitucionais, ao passo que a PRF atua no policiamento ostensivo das vias federais como função permanente, sem essa provocação.",
    explicacao: "Pelo art. 142, as Forças Armadas atuam na lei e na ordem por iniciativa de qualquer dos poderes constitucionais. A PRF é órgão permanente de segurança pública e policia as rodovias, ferrovias e hidrovias federais no dia a dia (art. 144, § 2º).",
  },
  "ce-pol-carreira-01-07-1": {
    enunciado: "Uma equipe da PRF uniformizada, com viatura caracterizada e parada em ponto visível da rodovia, realiza policiamento ostensivo, ainda que nenhum veículo seja abordado.",
    pegadinha: "Exigir abordagem para reconhecer o policiamento ostensivo.",
  },
  "ce-pol-carreira-01-07-2": {
    enunciado: "Compete à PRF, além do policiamento ostensivo das rodovias, ferrovias e hidrovias federais, exercer com exclusividade as funções de polícia judiciária da União quanto aos crimes nelas praticados.",
    explicacao: "As funções de polícia judiciária da União são exclusivas da Polícia Federal (art. 144, § 1º, IV). A PRF policia as vias federais e prende em flagrante, mas não preside inquérito policial.",
    pegadinha: "Achar que o lugar do crime, a via federal, muda o órgão que investiga.",
  },
  "ce-pol-con-11-11-1": {
    enunciado: "À polícia rodoviária federal incumbem o policiamento ostensivo das rodovias, ferrovias e hidrovias federais e, quanto aos delitos nelas praticados, as funções de polícia judiciária da União.",
    explicacao: "O policiamento ostensivo dessas vias é mesmo da PRF (art. 144, § 2º, na redação da EC 142/2026). Mas a função de polícia judiciária da União é exclusiva da Polícia Federal (§ 1º, IV), mesmo quando o crime acontece na via federal.",
    conhecimento: "PRF: policiamento ostensivo. PF: polícia judiciária da União.",
  },
  "ce-pol-especial-10-12-1": {
    enunciado: "A CF define a PRF como órgão permanente, organizado e mantido pela União e estruturado em carreira, voltado ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais.",
    explicacao: "É o texto do art. 144, § 2º, da CF, na redação da EC 142/2026. Ele fala em policiamento ostensivo, e não em investigação de crimes, e ressalva as competências das Forças Armadas.",
    pegadinha: "Trocar policiamento ostensivo por polícia judiciária.",
  },
  "ce-cmp-pcpr-con-002-1": {
    explicacao: "Os incisos trazem as polícias federal, rodoviária federal, civis, militares com os bombeiros militares, penais e, desde a EC 142/2026, as polícias municipais. As guardas continuam só no § 8º, para proteger bens, serviços e instalações do município.",
    pegadinha: "Confundir guarda municipal (§ 8º) com polícia municipal (inciso VII).",
    conhecimento: "Guarda municipal: art. 144, § 8º. Polícia municipal: inciso VII e § 8º-A.",
  },
  "ce-cmp-adm-prf-leg-008-1": {
    explicacao: "As polícias penais estão na lista desde a EC 104/2019 (art. 144, VI), e as polícias municipais, desde a EC 142/2026 (VII). A Força Nacional não está ali: é um programa de cooperação entre os entes, formado por agentes cedidos.",
  },
  "ce-cmp-pcpr-pp-067-1": {
    explicacao: "A custódia, a ordem e disciplina e a segurança dos estabelecimentos penais são mesmo da polícia penal (art. 144, § 5º-A). A apuração dos crimes, mesmo os ocorridos no presídio, é da polícia judiciária: a civil nos estados ou a Federal, conforme o caso.",
    conhecimento: "Polícia penal: custódia, ordem, disciplina e segurança. Investigar: polícia judiciária.",
  },

  // ---- Provas reais no treino: gabarito da banca mantido, comentário atualizado ----
  "cmp-adm-prf-leg-prf14-q55": {
    explicacao: "Na data da prova, o art. 144 trazia a polícia federal, a rodoviária federal, a ferroviária federal, as polícias civis, as militares e os corpos de bombeiros militares. (E) só traz órgãos dessa lista. Hoje a lista é outra: entraram as polícias penais (EC 104/2019) e as polícias municipais (EC 142/2026), e a polícia ferroviária federal saiu (EC 142/2026).",
    pegadinha: "Os intrusos são o Conselho e a administração penitenciária, que nunca estiveram no art. 144.",
    aviso: `${AVISO_PFF} Pela lista de hoje, nenhuma alternativa estaria certa.`,
  },
  "cmp-adm-prf-leg-prf14-q60": {
    explicacao: "Na data da prova, o art. 144, § 2º, só falava no patrulhamento ostensivo das rodovias federais, e por isso a banca deu (D). Com a EC 142/2026, o § 2º passou a dizer policiamento ostensivo das rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas.",
    pegadinha: "“Eventualmente” e “excepcionalmente” dão ar razoável a (C) e (E), mas o texto não prevê polícia de fronteira nem mar territorial para a PRF.",
    aviso: `${AVISO_PRF} O “apenas” da alternativa (D) ficou desatualizado.`,
  },
  "cmp-adm-prf-leg-prf12-i036": {
    explicacao: "As rodovias estaduais não estão na atribuição da PRF, que sempre ficou nas vias federais (art. 144, § 2º). Desde a EC 142/2026, o texto fala em policiamento ostensivo das rodovias, ferrovias e hidrovias federais.",
    conhecimento: "As três vias da PRF são federais. Via estadual continua fora.",
  },
  "cmp-adm-prf-leg-prf12-i037": {
    explicacao: "A Constituição dá à PRF o policiamento ostensivo das rodovias, ferrovias e hidrovias federais (art. 144, § 2º, na redação da EC 142/2026). As funções de polícia judiciária cabem, na União, à Polícia Federal, com exclusividade (art. 144, § 1º, IV), e, nos estados, às polícias civis (art. 144, § 4º).",
  },
  "cmp-adm-prf-con-prf12-i060": {
    explicacao: "Legislar sobre a competência da polícia federal e da polícia rodoviária federal é competência privativa da União (CF, art. 22, XXII, na redação da EC 142/2026). O parágrafo único do mesmo artigo permite que lei complementar autorize os estados a legislar sobre questões específicas das matérias do art. 22.",
  },
  "pol-cachoeiro24-cb-i21": {
    explicacao: "O art. 40, § 4º-B, da CF permite que lei complementar crie regras diferentes de aposentadoria para agentes penitenciários, agentes socioeducativos e os policiais da Câmara, do Senado e dos órgãos do art. 144, I a IV (hoje, polícia federal, PRF e polícias civis, porque o inciso III foi revogado). As guardas municipais estão no § 8º do art. 144 e não aparecem nessa lista. Não há previsão expressa na CF de aposentadoria especial para guardas.",
    conhecimento: "Incisos do art. 144 hoje: I PF, II PRF, III revogado, IV polícias civis, V PM e corpos de bombeiros, VI polícias penais, VII polícias municipais.",
  },
  "pol-cachoeiro24-cb-i23": {
    explicacao: "O art. 144, § 5º-A, da CF dá às polícias penais, vinculadas ao órgão que administra o sistema penal da unidade federativa a que pertencem, a segurança dos estabelecimentos penais. Desde a EC 142/2026, o texto cita também a custódia e a ordem e disciplina.",
    conhecimento: "Polícias penais: entraram pela EC 104/2019 (art. 144, VI) e ganharam mais tarefas na EC 142/2026 (§ 5º-A).",
  },
  "pol-cachoeiro24-cb-i24": {
    conhecimento: "Desde a EC 142/2026, o município também pode criar polícia municipal, de natureza civil, para o policiamento ostensivo e comunitário (art. 144, § 8º-A), mas não pode manter dois órgãos com atribuições sobrepostas.",
  },
  "pol-cachoeiro24-esp-i66": {
    conhecimento: "Guarda municipal: § 8º, bens, serviços e instalações. Polícia municipal, criada pela EC 142/2026: § 8º-A, policiamento ostensivo e comunitário.",
  },
  "pol-cachoeiro24-esp-i67": {
    conhecimento: "Guarda municipal (§ 8º) e polícia municipal (§ 8º-A, EC 142/2026) são faculdades: a CF usa “poderão” nos dois casos. O policiamento ostensivo e comunitário está no texto da polícia municipal; para as guardas, ele vem do STF (Tema 656).",
  },
  "pol-pcal21-ag-esp-i73": {
    conhecimento: "Desde a EC 142/2026, o caput diz que a segurança pública é exercida “em regime de cooperação federativa”. Os órgãos são: PF, PRF, polícias civis, polícias militares e corpos de bombeiros militares, polícias penais e polícias municipais.",
  },
  "pol-pcal21-esc-esp-i74": { conhecimento: PRF_HOJE },
  "pol-pcse21-ag-esp-i49": { conhecimento: PRF_HOJE },
  "pol-pcse21-esc-esp-i45": { conhecimento: `Polícia judiciária da União: só a Polícia Federal. ${PRF_HOJE}` },
  "pol-pmal21-2-esp-i110": { conhecimento: PRF_HOJE },
  "pol-pcse21-ag-esp-i50": {
    conhecimento: "A EC 104/2019 incluiu as polícias penais no art. 144, e a EC 142/2026 incluiu as polícias municipais (VII) e retirou a polícia ferroviária federal (III).",
  },
  "pol-depen20-p-esp-i33": {
    explicacao: "Pelo art. 144, § 5º-A, da CF, às polícias penais cabem a custódia, a ordem e disciplina e a segurança dos estabelecimentos penais (redação da EC 142/2026). A apuração de infrações penais é da polícia judiciária: a Polícia Federal e as polícias civis (art. 144, §§ 1º e 4º).",
    conhecimento: "Órgãos do art. 144 hoje: PF, PRF, polícias civis, polícias militares e corpos de bombeiros militares, polícias penais e polícias municipais.",
  },
  "pol-pcpb21-ag-esp-i33s2": {
    conhecimento: "Investigar é tarefa da polícia judiciária (polícias civis e Polícia Federal). A PRF faz o policiamento ostensivo das rodovias, ferrovias e hidrovias federais (art. 144, § 2º).",
  },

  // ---- Provas anteriores (Central) ----
  "pol-prova-pf25-i022": {
    explicacao: "Na data da prova, a PRF patrulhava só as rodovias federais (CF, art. 144, § 2º), e as ferrovias federais ficavam com a polícia ferroviária federal (§ 3º, hoje revogado).",
    aviso: `${AVISO_PRF} Se a prova fosse hoje, o item estaria certo.`,
  },
  "pol-prova-prf19-i097": {
    explicacao: "Na data da prova, o art. 144, § 2º, da CF só dava à PRF as rodovias federais. As ferrovias federais ficavam com a polícia ferroviária federal (§ 3º, hoje revogado).",
    aviso: `${AVISO_PRF} Se a prova fosse hoje, o item estaria certo.`,
  },
  "pol-prova-prf13-i110": {
    explicacao: "O policiamento ostensivo das rodovias federais é da PRF (CF, art. 144, § 2º). A concessão transfere ao particular a administração e a conservação da via, mas não o poder de polícia.",
    aviso: `${AVISO_PRF} O gabarito deste item continua o mesmo.`,
  },
};

/** A questão foi acertada para uma lei nova (à mão ou pelo radar de leis): nenhuma outra troca de texto passa por cima. */
export function temLeiNova(id: string): boolean {
  return id in TROCAS || id in TROCAS_AUTO;
}

export function comLeiNova<T extends Question<string>>(q: T): T {
  const mao = TROCAS[q.id];
  const troca = mao ?? (TROCAS_AUTO[q.id] as Troca | undefined);
  if (!troca) return q;
  const { aviso, ...campos } = troca;
  // troca automática em item de prova real nunca muda enunciado, alternativas nem gabarito da banca (garantia também no gerar_lei.py)
  if (!mao && q.prova) {
    delete campos.enunciado;
    delete campos.alternativas;
    delete campos.correta;
  }
  if (!aviso || !q.prova) return { ...q, ...campos } as T;
  // A Central mostra os dois campos; o treino, só `pendencia`. Guardar num só evita aviso repetido.
  return { ...q, ...campos, prova: { ...q.prova, observacao: undefined, pendencia: aviso } } as T;
}


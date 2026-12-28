export type SubjectId =
  | "pt"
  | "ti"
  | "for"
  | "leg"
  | "pp"
  | "pen"
  | "con"
  | "adm"
  | "dh"
  | "pr"
  | "cont"
  | "est"
  | "rlm";

export interface Subject {
  id: SubjectId;
  nome: string;
  peso: number;
  cor: string;
  topicos: string[];
}

/** Nível da questão: 1 muito fácil, 2 fácil, 3 média, 4 difícil, 5 muito difícil. */
export type Dificuldade = 1 | 2 | 3 | 4 | 5;

/** Questão tirada de uma prova real, com o gabarito da banca. */
export interface OrigemProva {
  prova: string;
  banca: string;
  aplicadaEm: string;
  caderno: string;
  numero: number;
  /** A mesma questão nos outros tipos de caderno (ex.: "Tipo 2, Q19"). */
  equivalentes: string[];
  gabaritoOficial: string;
  gabaritoStatus: "preliminar" | "definitivo";
  /**
   * A: cobra conteúdo do programa; B: cobra, com a ressalva de motivoCompat;
   * C: fora do programa, fica só na prova completa e não entra no banco.
   */
  compatibilidade: "A" | "B" | "C";
  motivoCompat: string;
  adaptada: boolean;
  adaptacao?: string;
  /** O que ainda falta confirmar (ex.: gabarito definitivo). */
  pendencia?: string;
  observacao?: string;
  /** Título do selo de prova de outro concurso (ex.: "Concurso DETRAN-AL 2026 (Cebraspe)"); com ele, o selo aparece em qualquer curso. */
  selo?: string;
}

/** M = ids de matéria do curso (padrão: PCPR). */
export interface Question<M extends string = SubjectId> {
  id: string;
  materia: M;
  topico: string;
  /** Recorte dentro do tópico; só aparece depois da resposta, para não dar pista. */
  subassunto?: string;
  dificuldade?: Dificuldade;
  /** Tipo de raciocínio que a questão exige. */
  raciocinio?: string;
  enunciado: string;
  /** Cinco alternativas, ou duas ("Certo" e "Errado") nos itens de julgamento do Cespe/Cebraspe. */
  alternativas: [string, string, string, string, string] | [string, string];
  correta: 0 | 1 | 2 | 3 | 4;
  explicacao: string;
  /** Por que as outras alternativas estão erradas; exibida abaixo da explicação da certa, separada por uma linha. */
  explicacaoErradas?: string;
  /** A armadilha da questão (mostrada depois da resposta). */
  pegadinha?: string;
  /** O que precisava estar consolidado para acertar (mostrado depois da resposta). */
  conhecimento?: string;
  /** banco: própria do app; prova: original de prova real; inedita: autoral, inspirada no padrão da banca (não é da banca). */
  origem?: "banco" | "ia" | "prova" | "inedita";
  /** Prova real em que a questão se baseou (ex.: "FGV · PC-AM 2022 · Investigador (adaptada)"). Só preencher quando a questão veio de fato de uma prova consultada. */
  fonte?: string;
  /** Alternativas na ordem do caderno, sem embaralhar: a explicação cita as letras originais. */
  ordemFixa?: boolean;
  prova?: OrigemProva;
  /** Veio do banco de outro curso (banco por tema): o selo de origem, ex.: "Do curso PRF ADM". */
  compartilhada?: string;
}

export interface ConteudoTopico<M extends string = SubjectId> {
  materia: M;
  topico: string;
  texto: string;
  exemplos?: [string, string];
  curiosidade?: string;
  origem?: "oficial" | "aposta";
}

export interface ModeloMental {
  topico: string;
  origem: "oficial" | "aposta";
  gancho: string;
  modelo: string;
}

export interface VideoRecurso {
  titulo: string;
  canal: string;
  url: string;
  dica?: string;
  /** Duração como o YouTube mostra (ex.: "45:34"). */
  duracao?: string;
}

export interface ProvaLink {
  label: string;
  url: string;
}

export interface ProvaReal {
  id: string;
  nome: string;
  totalQuestoes: number;
  semana: string;
  detalhe: string;
  links: ProvaLink[];
}

/** Como a FGV cobra a matéria: exibido no topo da aba Conteúdo. */
export interface RaioX {
  resumo: string;
  temasQuentes: string[];
  pegadinhas: string[];
  dicasRetaFinal: string[];
  fontes: ProvaLink[];
}

export interface ProvaRealResultado {
  acertos: number;
  total: number;
  quando: string;
}

/** Uma matéria de prova feita fora do app (prova real no papel, outro site), lançada à mão depois de corrigir. */
export interface ProvaExternaMateria {
  materia: SubjectId;
  questoes: number;
  acertos: number;
  /** Erros que o candidato soube atribuir a um bloco (id do bloco → quantidade); o resto fica sem tópico. */
  errosPorBloco: Record<string, number>;
  /** O que errou, em poucas palavras: vai para o caderno de erros. */
  nota?: string;
}

export interface ProvaExterna {
  id: string;
  nome: string;
  lancadaEm: string;
  materias: ProvaExternaMateria[];
}

/** Formulário de prova de fora ainda não salvo (campos como digitados). */
export interface RascunhoProvaExterna {
  nome: string;
  linhas: Partial<Record<SubjectId, { questoes: string; acertos: string; erros: Record<string, number>; nota: string }>>;
}

export interface TafFaixas {
  ate29: string;
  de30a39: string;
  de40a49: string;
  mais50: string;
}

export interface TafExercicio {
  ordem: string;
  nome: string;
  tentativas: string;
  faixas: TafFaixas;
}

export type QuizMode = "materia" | "prova" | "revisao" | "treino-alvo" | "simulado" | "reforco" | "personalizado";

/** Quanto o candidato confiava na resposta, marcado na hora de responder. */
export type Confianca = "certeza" | "duvida" | "chute";

export interface AttemptRecord<M extends string = SubjectId> {
  questionId: string;
  materia: M;
  acertou: boolean;
  respondidaEm: string;
  tempoMs?: number;
  modo?: QuizMode;
  confianca?: Confianca;
}

/** Questão sorteada para o simulado modo prova. ordem[i] = índice original da alternativa mostrada na posição i. */
export interface SimuladoQuestao {
  id: string;
  ordem: number[];
}

export interface SimuladoResposta {
  /** Posição marcada, na ordem mostrada; null = em branco. */
  escolha: number | null;
  confianca?: Confianca;
  tempoMs: number;
  /** "Marcar para revisar" antes de entregar. */
  marcada?: boolean;
  /** Posições riscadas pelo usuário (só visual; não entram na correção). */
  eliminadas?: number[];
}

/** Simulado em andamento: o relógio corre pelo horário de início, mesmo com o app fechado. */
export interface SimuladoAtivo {
  id: string;
  iniciadoEm: string;
  duracaoMin: number;
  questoes: SimuladoQuestao[];
  respostas: SimuladoResposta[];
  atual: number;
}

export interface SimuladoQuestaoResultado {
  id: string;
  materia: SubjectId;
  ordem: number[];
  escolha: number | null;
  acertou: boolean;
  confianca?: Confianca;
  tempoMs: number;
}

export interface SimuladoResultado {
  id: string;
  iniciadoEm: string;
  finalizadoEm: string;
  duracaoMin: number;
  usadoMs: number;
  encerradoPorTempo: boolean;
  questoes: SimuladoQuestaoResultado[];
}

export interface SubjectStats<M extends string = SubjectId> {
  materia: M;
  respondidas: number;
  acertos: number;
  acuracia: number;
}

/** Treino com correção que ficou pela metade (Encerrar ou página recarregada): continua de onde parou. */
export interface TreinoEmAndamento {
  /** Uma vaga por modo e matéria (ver chaveTreino): começar outro treino igual substitui este. */
  chave: string;
  mode: QuizMode;
  materia?: SubjectId;
  iniciadoEm: string;
  atualizadoEm: string;
  /** Questões da sessão, na ordem sorteada. */
  ids: string[];
  /** Respostas já dadas nesta sessão, na ordem (também ficam no histórico de tentativas). */
  respostas: AttemptRecord[];
}

export interface QuizSessionResult<M extends string = SubjectId> {
  mode: QuizMode;
  total: number;
  acertos: number;
  respostas: AttemptRecord<M>[];
  iniciadoEm: string;
  finalizadoEm: string;
  /** Formato Cebraspe: ids das que ficaram em branco (valem zero; não entram em respostas, mas vão para a revisão). */
  emBranco?: string[];
}

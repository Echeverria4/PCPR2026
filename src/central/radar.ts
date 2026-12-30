import dados from "./radar.json";

/**
 * Radar de concursos (pedido de 26/12/26): os concursos que o usuário acompanha e as notícias de cada um.
 * Prioridade agora: PPPR e PRF, estudando pela PRF Policial 2 (o mesmo material serve para os outros).
 * Alvo principal no futuro: TRT-PR, cargo de TI.
 *
 * Os dados ficam em radar.json, que a revisão diária (C:\PYTHON\_ponte_gemini\fila\radar\radar_diario.py) também
 * edita: fase, situação, previsão, detalhes e notícias novas, com texto próprio e link da fonte. Incluir, tirar ou
 * mudar um concurso de bloco é decisão do usuário, pedida no chat. As manchetes "Na imprensa agora" vêm ao vivo de
 * /api/noticias (api/noticias.js), filtradas por marcas/exige.
 */

export type BlocoRadar = "agora" | "alta" | "futuro" | "passivo" | "depois";

export const BLOCOS: { id: BlocoRadar; titulo: string; icone: string; texto: string }[] = [
  {
    id: "agora",
    titulo: "Prioridade agora",
    icone: "🎯",
    texto: "Os dois concursos do seu foco. Você estuda pela PRF Policial 2, que já cobre a maior parte da PPPR.",
  },
  {
    id: "alta",
    titulo: "Também no foco",
    icone: "⭐",
    texto: "Concursos policiais com matérias parecidas: o mesmo estudo serve.",
  },
  {
    id: "futuro",
    titulo: "Alvo principal no futuro",
    icone: "🚀",
    texto: "Vai virar o principal mais adiante. Por enquanto, só acompanhar as notícias.",
  },
  {
    id: "passivo",
    titulo: "Radar passivo",
    icone: "📡",
    texto: "Só acompanhar: entram no plano se o edital sair num bom momento.",
  },
  {
    id: "depois",
    titulo: "Para depois da posse",
    icone: "⏳",
    texto: "Ficam para quando você já estiver aprovado e cursando Direito.",
  },
];

/** Em que pé está o concurso. */
export type Fase = "edital" | "pedido" | "planejamento" | "excedentes";

export const FASES: Record<Fase, { icone: string; rotulo: string }> = {
  edital: { icone: "📝", rotulo: "Edital publicado" },
  pedido: { icone: "📌", rotulo: "Vagas pedidas" },
  planejamento: { icone: "⏳", rotulo: "Em planejamento" },
  excedentes: { icone: "📅", rotulo: "Sem edital novo por ora" },
};

export interface Noticia {
  /** Data da notícia (dd/mm/aaaa ou mês/ano); vazio quando a fonte não traz. */
  quando?: string;
  texto: string;
  fonte: string;
  url: string;
}

/** Cargo do concurso com o salário inicial (do último edital ou da tabela em vigor) e, se houver, as vagas. */
export interface CargoRadar {
  cargo: string;
  salario: string;
  vagas?: string;
  /** Requisito e outros detalhes curtos (escolaridade, jornada, auxílios). */
  obs?: string;
}

/** Grupo de matérias da prova (bloco, módulo ou cargo) do último edital. */
export interface MateriaRadar {
  grupo: string;
  itens: string[];
  /** Etapa fora da prova objetiva (discursiva, títulos): não entra na contagem. */
  extra?: boolean;
}

export interface ConcursoRadar {
  id: string;
  curto: string;
  nome: string;
  bloco: BlocoRadar;
  fase: Fase;
  situacao: string;
  previsao: string;
  detalhes?: string[];
  /** Cargos e salários, abertos pelo botão "Cargos e salários" do cartão (pedido de 29/12/26). */
  cargos?: CargoRadar[];
  /** De onde vêm os valores (ex.: "Valores do edital de 2024."). */
  cargosNota?: string;
  /** Matérias da prova, abertas pelo botão "Matérias da prova" do cartão (pedido de 29/12/26). */
  materias?: MateriaRadar[];
  /** De onde vem a lista (ex.: "Do edital de 2024 (Cebraspe)."). */
  materiasNota?: string;
  /** O quanto o estudo pela PRF Policial 2 serve. */
  prf: string;
  /** Termo da busca de notícias novas (Google Notícias). */
  busca: string;
  /** A manchete precisa ter uma destas expressões (sem acento e sem pontuação, palavra inteira). */
  marcas: string[];
  /** Se houver, a manchete precisa ter também um destes pedaços de palavra. */
  exige?: string[];
  /** Data (aaaa-mm-dd) da última mudança feita pela revisão diária: o cartão mostra "Novo" por 7 dias. */
  mudou?: string;
  /**
   * Motivo de o cartão estar escondido (pedido de 29/12/26): concurso recente que só chama excedentes e sem concurso
   * novo previsto para 2027–2028. A revisão diária continua pesquisando e apaga este campo quando a fase vira
   * planejamento, pedido ou edital, e o cartão volta sozinho.
   */
  oculto?: string;
  noticias: Noticia[];
}

export const RADAR_ATUALIZADO: string = dados.atualizado;

/** Quando a revisão diária conferiu as notícias pela última vez ("aaaa-mm-ddTHH:MM"), com ou sem mudança. */
export const RADAR_CONFERIDO: string | undefined = (dados as { conferido?: string }).conferido;

/** "hoje às 7h45", "ontem às 10h03" ou "em 26/12 às 21h49". */
export function textoConferido(iso: string | undefined, agora = new Date()): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso ?? "");
  if (!m) return null;
  const hora = `${Number(m[4])}h${m[5]}`;
  const dia = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const dias = Math.round((hoje.getTime() - dia.getTime()) / 86_400_000);
  if (dias <= 0) return `hoje às ${hora}`;
  if (dias === 1) return `ontem às ${hora}`;
  return `em ${m[3]}/${m[2]} às ${hora}`;
}

const TODOS = dados.concursos as ConcursoRadar[];

/** Concursos que aparecem na tela. */
export const RADAR = TODOS.filter((c) => !c.oculto);

/** Escondidos até surgir concurso novo (a revisão diária segue conferindo). */
export const RADAR_OCULTOS = TODOS.filter((c) => c.oculto);

/** Link da busca de notícias novas do concurso (abre fora do app). */
export function linkNoticias(c: ConcursoRadar): string {
  return `https://news.google.com/search?q=${encodeURIComponent(c.busca)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
}

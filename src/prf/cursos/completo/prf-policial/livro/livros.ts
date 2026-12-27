import type { CapituloCtb, IdLivro } from "./tipos";

/**
 * A estante dos Livros da lei (26/12/26): o CTB e, desde então, a Constituição, o Código Penal e o Código de Processo
 * Penal. O texto de cada lei só baixa quando o livro abre (o CTB tem uns 400 KB; a CF, uns 800 KB).
 */
export interface InfoLivro {
  id: IdLivro;
  sigla: string;
  nome: string;
  emoji: string;
  /** Uma frase para o cartão da estante. */
  resumo: string;
  intro: string;
  fonte: string;
  url: string;
  /** Exemplo da caixa de busca. */
  exemplo: string;
  /** Quantas partes a lista tem (para a estante mostrar o progresso sem baixar a lei). Conferido no build. */
  total: number;
  carregar: () => Promise<{ default: string }>;
}

export const LIVROS: InfoLivro[] = [
  {
    id: "ctb",
    sigla: "CTB",
    nome: "Código de Trânsito Brasileiro",
    emoji: "🚦",
    resumo: "Lei nº 9.503/1997, com mapa em cada capítulo e as resoluções do CONTRAN.",
    intro:
      "O Código de Trânsito Brasileiro inteiro, capítulo por capítulo. Cada capítulo abre com um mapa mental; logo depois vem o texto da lei, artigo por artigo.",
    fonte: "Lei nº 9.503/1997, texto compilado do Planalto conferido em 19/11/2026, com as mudanças até a Lei nº 15.503/2026.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
    exemplo: "art. 165, capacete, farol baixo…",
    total: 23,
    carregar: () => import("./ctb.json?raw"),
  },
  {
    id: "cf",
    sigla: "CF",
    nome: "Constituição Federal",
    emoji: "🏛️",
    resumo: "A Constituição de 1988 inteira, do Preâmbulo ao ADCT.",
    intro:
      "A Constituição de 1988 inteira, título por título e capítulo por capítulo, com o ADCT no fim. Os capítulos que caem na prova levam para a aula, o mapa e as questões do curso.",
    fonte: "Constituição de 1988, texto compilado do Planalto conferido em 26/12/2026, com as emendas até essa data.",
    url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
    exemplo: "art. 5, habeas corpus, segurança pública…",
    total: 37,
    carregar: () => import("./cf.json?raw"),
  },
  {
    id: "cp",
    sigla: "CP",
    nome: "Código Penal",
    emoji: "⚖️",
    resumo: "Decreto-Lei nº 2.848/1940: Parte Geral e Parte Especial, com o nome de cada crime.",
    intro:
      "O Código Penal inteiro: a Parte Geral (lei penal, crime, penas) e a Parte Especial (os crimes, cada um com o nome em destaque). Os capítulos que caem na prova levam para a aula, o mapa e as questões do curso.",
    fonte: "Decreto-Lei nº 2.848/1940, texto compilado do Planalto conferido em 26/12/2026, com as mudanças até essa data.",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
    exemplo: "art. 121, peculato, legítima defesa…",
    total: 68,
    carregar: () => import("./cp.json?raw"),
  },
  {
    id: "cpp",
    sigla: "CPP",
    nome: "Código de Processo Penal",
    emoji: "🔍",
    resumo: "Decreto-Lei nº 3.689/1941: inquérito, ação penal, provas, prisões e recursos.",
    intro:
      "O Código de Processo Penal inteiro, livro por livro: do inquérito policial aos recursos e à execução. Os capítulos que caem na prova levam para a aula, o mapa e as questões do curso.",
    fonte: "Decreto-Lei nº 3.689/1941, texto compilado do Planalto conferido em 26/12/2026, com as mudanças até essa data.",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
    exemplo: "art. 6, flagrante, cadeia de custódia…",
    total: 85,
    carregar: () => import("./cpp.json?raw"),
  },
];

export const livroPorId = (id: IdLivro | undefined): InfoLivro => LIVROS.find((l) => l.id === id) ?? LIVROS[0];

const cache = new Map<IdLivro, CapituloCtb[]>();
const pedidos = new Map<IdLivro, Promise<CapituloCtb[]>>();

/** Capítulos já baixados (ou undefined). */
export const capitulosProntos = (id: IdLivro) => cache.get(id);

/** Baixa e guarda o texto do livro; o segundo pedido reaproveita o primeiro. */
export function carregarCapitulos(info: InfoLivro): Promise<CapituloCtb[]> {
  const pronto = cache.get(info.id);
  if (pronto) return Promise.resolve(pronto);
  let pedido = pedidos.get(info.id);
  if (!pedido) {
    pedido = info
      .carregar()
      .then((m) => {
        const caps = (JSON.parse(m.default) as { capitulos: CapituloCtb[] }).capitulos;
        cache.set(info.id, caps);
        return caps;
      })
      .finally(() => pedidos.delete(info.id));
    pedidos.set(info.id, pedido);
  }
  return pedido;
}

/** Chave do "lido": o CTB guarda o id puro (como antes de 26/12/26); os outros livros, com a sigla na frente. */
export const chaveLido = (livro: IdLivro, id: string) => (livro === "ctb" ? id : `${livro}:${id}`);

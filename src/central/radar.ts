/**
 * Radar de concursos (pedido de 26/12/26): os concursos que o usuário acompanha e as notícias mais recentes de cada um.
 * Prioridade agora: PPPR e PRF, estudando pela PRF Policial 2 (o mesmo material serve para os outros).
 * Alvo principal no futuro: TRT-PR, cargo de TI.
 *
 * Para incluir, tirar ou mudar um concurso de bloco, ou trazer notícias novas, o usuário pede no chat: edita-se esta
 * lista e RADAR_ATUALIZADO. Notícias em ordem da mais nova para a mais antiga, com texto próprio (nunca copiado) e o
 * link da fonte.
 */
import type { ConcursoId } from "./concursos2027";

export const RADAR_ATUALIZADO = "26/12/2026";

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

export interface ConcursoRadar {
  id: string;
  curto: string;
  nome: string;
  bloco: BlocoRadar;
  fase: Fase;
  situacao: string;
  previsao: string;
  detalhes?: string[];
  /** O quanto o estudo pela PRF Policial 2 serve. */
  prf: string;
  /** Termo da busca de notícias novas (Google Notícias). */
  busca: string;
  /** Coluna no quadro de matérias, quando houver. */
  quadro?: ConcursoId;
  noticias: Noticia[];
}

export const RADAR: ConcursoRadar[] = [
  {
    id: "pppr",
    curto: "PPPR",
    nome: "Polícia Penal do Paraná",
    bloco: "agora",
    fase: "planejamento",
    situacao:
      "O orçamento do Estado para 2027, aprovado em dezembro, prevê 997 vagas. Ainda faltam a autorização do governo e a escolha da banca.",
    previsao: "Edital esperado para 2027, sem data oficial",
    detalhes: [
      "Último concurso: 2024, Instituto AOCP, nível médio",
      "O próximo deve pedir nível superior (ainda não confirmado)",
      "Prova do último: 75 questões de A a E",
    ],
    prf: "Português, RLM, Informática, Constitucional, Administrativo, Penal, Processo Penal, Direitos Humanos, leis penais e ECA vêm da PRF 2. Fora dela: Lei de Execução Penal, Direito Penitenciário e Criminologia.",
    busca: "concurso Polícia Penal Paraná",
    quadro: "pppr",
    noticias: [
      {
        quando: "14/12/2026",
        texto:
          "A Assembleia aprovou o orçamento de 2027 com previsão de 997 vagas para a Polícia Penal. O edital ainda depende de decisão do governo.",
        fonte: "Focus Concursos",
        url: "https://noticias.focusconcursos.com.br/noticias/concurso-policia-penal-parana-pppr-orcamento-de-2027-preve-997-vagas",
      },
      {
        quando: "jun/2026",
        texto: "Novo edital ganha força nos bastidores; a expectativa é de exigir nível superior.",
        fonte: "Focus Concursos",
        url: "https://noticias.focusconcursos.com.br/noticias/concurso-policia-penal-pr-novo-edital-ganha-forca-nos-bastidores",
      },
      {
        quando: "jun/2026",
        texto: "Começou uma nova turma do curso de formação com 335 aprovados do concurso de 2024.",
        fonte: "Agência Estadual de Notícias",
        url: "https://www.parana.pr.gov.br/aen/Noticia/Policia-Penal-do-Parana-inicia-nova-turma-do-curso-de-formacao-com-335-candidatos",
      },
    ],
  },
  {
    id: "prf",
    curto: "PRF",
    nome: "PRF Policial",
    bloco: "agora",
    fase: "pedido",
    situacao:
      "A PRF pediu 269 vagas de policial e dinheiro no orçamento de 2027 para contratar a banca. A ministra da Gestão prevê a autorização em 2027.",
    previsao: "Autorização esperada para o início de 2027; edital sem data",
    detalhes: ["Último edital: 2021, 1.500 vagas, nível superior", "Prova: 120 itens de certo ou errado + discursiva"],
    prf: "É o curso que você estuda: serve por inteiro.",
    busca: "concurso PRF policial rodoviário federal",
    quadro: "prf",
    noticias: [
      {
        quando: "23/12/2026",
        texto: "A PRF publicou um vídeo da nova Academia Nacional, ligando a estrutura ao ano de 2027.",
        fonte: "Direção Concursos",
        url: "https://www.direcaoconcursos.com.br/noticias/concurso-prf-video-nova-academia-anprf-2027",
      },
      {
        quando: "25/11/2026",
        texto:
          "Ofício da PRF pede cerca de R$ 101 milhões em 2027 para a seleção e a banca. Ainda não é autorização para o concurso.",
        fonte: "Nova Concursos",
        url: "https://www.novaconcursos.com.br/portal/noticias/concurso-prf-novo-edital-orcamento-2027/",
      },
      {
        quando: "nov/2026",
        texto: "A ministra da Gestão prevê autorização e novo edital da PRF em 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-prf-2027-esther-dweck-preve-autorizacao",
      },
      {
        texto: "Os pedidos da PRF somam 533 vagas: 269 de policial e 264 de agente administrativo.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-prf-2026-pedidos-de-autorizacao",
      },
    ],
  },
  {
    id: "ppms",
    curto: "PPMS",
    nome: "Polícia Penal de Mato Grosso do Sul",
    bloco: "alta",
    fase: "pedido",
    situacao: "O governo pediu 1.000 vagas em julho de 2026. O pedido ainda não foi autorizado e não há banca.",
    previsao: "Sem data; 2027 ainda não confirmado",
    detalhes: ["Último concurso: 2016, 438 vagas", "Último edital pedia nível superior e CNH B"],
    prf: "Mesmo tronco da PPPR: Português, Constitucional, Administrativo, Penal, Processo Penal e leis penais vêm da PRF 2. Fora dela: Lei de Execução Penal e leis do Estado.",
    busca: "concurso Polícia Penal MS",
    noticias: [
      {
        quando: "06/07/2026",
        texto: "O governo formalizou o pedido de concurso com 1.000 vagas de policial penal. Pedido não é autorização.",
        fonte: "Direção Concursos",
        url: "https://www.direcaoconcursos.com.br/noticias/concurso-policia-penal-ms-pedido-1000-vagas",
      },
      {
        quando: "28/05/2026",
        texto: "O governo começou os estudos para um novo edital.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-policia-penal-ms-estudos-edital-2026",
      },
    ],
  },
  {
    id: "ppf",
    curto: "PPF",
    nome: "Polícia Penal Federal",
    bloco: "alta",
    fase: "pedido",
    situacao: "O pedido do concurso já está no Ministério da Gestão. A ministra projeta autorização e edital em 2027.",
    previsao: "Plano do órgão: autorização em jan/2027, edital até mai/2027, prova em ago/2027",
    detalhes: [
      "Último concurso: 2020 (a validade acabou em mai/2026)",
      "Salário inicial em 2026: R$ 9.100",
      "Prova: 120 itens de certo ou errado",
    ],
    prf: "Mesma banca e mesmo tipo de prova da PRF: o treino da PRF 2 serve direto. Fora dela: Execução Penal.",
    busca: "concurso Polícia Penal Federal Senappen",
    quadro: "ppf",
    noticias: [
      {
        quando: "12/11/2026",
        texto: "A ministra da Gestão projeta autorização e edital da Polícia Penal Federal em 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-penal-federal-2027-ministra-projeta-autorizacao",
      },
      {
        texto: "O pedido de novo edital foi enviado ao Ministério da Gestão; o plano prevê edital até maio de 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-penal-federal-2026-pedido-novo-edital",
      },
    ],
  },
  {
    id: "pf",
    curto: "PF",
    nome: "Polícia Federal · Agente",
    bloco: "alta",
    fase: "excedentes",
    situacao:
      "A PF está chamando mais aprovados do concurso de 2025. O diretor-geral espera um concurso novo em 2027, mas ainda não há pedido aprovado.",
    previsao: "Edital novo: do fim de 2027 a meados de 2028 (estimativa)",
    detalhes: ["Último edital: 2025, 630 vagas de agente + 1.000 excedentes autorizados", "508 excedentes previstos para 2027"],
    prf: "Português, Informática, Constitucional, Administrativo, Penal e Processo Penal vêm da PRF 2. Fora dela: Contabilidade e Estatística.",
    busca: "concurso Polícia Federal agente",
    noticias: [
      {
        quando: "ago/2026",
        texto: "508 excedentes do concurso de 2025 devem ser chamados em 2027. São convocações, não um edital novo.",
        fonte: "Estado de Minas",
        url: "https://www.em.com.br/emprego/2026/08/7475167-concurso-da-policia-federal-508-excedentes-serao-convocados-em-2027.html",
      },
      {
        texto: "O diretor-geral diz esperar um novo concurso em 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-pf-2027-diretor-espera-novo-edital",
      },
    ],
  },
  {
    id: "trtpr",
    curto: "TRT-PR",
    nome: "TRT do Paraná · Analista de TI",
    bloco: "futuro",
    fase: "planejamento",
    situacao:
      "Em 30/11/2026 o tribunal criou um grupo de trabalho, com 8 meses de prazo, para preparar o concurso de servidores.",
    previsao: "2027, sem data; cargos e banca ainda não definidos",
    detalhes: [
      "Último concurso: 2022, FCC",
      "Técnico e Analista pedem nível superior",
      "Cargo de TI casa com Engenharia de Software",
    ],
    prf: "Português, RLM, Constitucional e Administrativo vêm da PRF 2. A parte de TI, que pesa mais, fica para depois.",
    busca: "concurso TRT 9 Paraná",
    noticias: [
      {
        quando: "dez/2026",
        texto: "O tribunal oficializou o grupo de trabalho do concurso de servidores de 2027, com prazo de 8 meses.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-trt-pr-2027-grupo-de-trabalho-formado",
      },
    ],
  },
  {
    id: "inss",
    curto: "INSS",
    nome: "INSS",
    bloco: "passivo",
    fase: "pedido",
    situacao:
      "O INSS reforçou o pedido de 10 mil vagas (8.501 de técnico e 1.499 de analista) e pede ao menos 2 mil se o total não passar.",
    previsao: "Sinalizado para 2027; sem autorização",
    prf: "Português, RLM, Informática, Constitucional e Administrativo vêm da PRF 2. Fora dela: Direito Previdenciário.",
    busca: "concurso INSS",
    noticias: [
      {
        quando: "16/12/2026",
        texto: "O INSS reforçou o pedido de 10 mil vagas no orçamento de 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-inss-reforco-pedido-10-mil-vagas",
      },
      {
        texto: "O pedido emergencial de 2 mil vagas para 2027 aguarda o Ministério da Gestão.",
        fonte: "Diário do Pará",
        url: "https://diariodopara.com.br/concursos-e-empregos/concurso-inss-pedido-de-2-mil-vagas-para-2027-entra-na-pauta-do-governo-federal-veja-detalhes/",
      },
    ],
  },
  {
    id: "bb",
    curto: "BB",
    nome: "Banco do Brasil",
    bloco: "passivo",
    fase: "planejamento",
    situacao: "O banco não abriu edital em 2026 por causa das eleições e estuda uma nova seleção. A banca ainda não foi escolhida.",
    previsao: "Expectativa: 1º semestre de 2027 (sem confirmação)",
    detalhes: ["Cargo esperado: Escriturário (nível médio)"],
    prf: "Português, Matemática e Informática ajudam. O resto é da área de banco: Conhecimentos Bancários, Vendas e Matemática Financeira.",
    busca: "concurso Banco do Brasil",
    noticias: [
      {
        quando: "ago/2026",
        texto: "O banco descartou edital em 2026; o novo concurso deve ficar para 2027.",
        fonte: "Nova Concursos",
        url: "https://www.novaconcursos.com.br/portal/noticias/concurso-banco-do-brasil-novo-edital-fica-para-2027/",
      },
      {
        texto: "Os funcionários pressionam por um edital em 2027.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-banco-do-brasil-categoria-pressiona-por-edital-em-2027",
      },
    ],
  },
  {
    id: "prfadm",
    curto: "PRF ADM",
    nome: "PRF · Agente Administrativo",
    bloco: "passivo",
    fase: "pedido",
    situacao: "Dentro do pedido de 533 vagas da PRF, 264 são de agente administrativo (nível médio).",
    previsao: "2027, sem autorização",
    prf: "Português, RLM, Informática, Constitucional e Administrativo vêm da PRF 2.",
    busca: "concurso PRF agente administrativo",
    noticias: [
      {
        texto: "Os pedidos da PRF somam 533 vagas: 269 de policial e 264 de agente administrativo.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-prf-2026-pedidos-de-autorizacao",
      },
    ],
  },
  {
    id: "pfadm",
    curto: "PF ADM",
    nome: "Polícia Federal · Administrativo",
    bloco: "passivo",
    fase: "excedentes",
    situacao:
      "O concurso de 2025 vale até out/2027. A PF pediu para chamar mais 341 excedentes e pretende pedir um concurso novo em 2027.",
    previsao: "Edital novo só depois da validade atual (intenção, sem pedido aprovado)",
    prf: "Português, Informática, Constitucional e Administrativo vêm da PRF 2.",
    busca: "concurso PF administrativo",
    noticias: [
      {
        texto: "A PF enviou o pedido para nomear mais 341 excedentes do concurso administrativo.",
        fonte: "Folha Qconcursos",
        url: "https://folha.qconcursos.com/n/concurso-pf-administrativo-2026-pedido-excedentes",
      },
      {
        texto: "Um novo edital administrativo entrou nos planos da PF para 2027.",
        fonte: "Nova Concursos",
        url: "https://www.novaconcursos.com.br/portal/noticias/concurso-pf-administrativo-novo-edital-entra-no-radar/",
      },
    ],
  },
  {
    id: "pcam",
    curto: "PC-AM",
    nome: "Polícia Civil do Amazonas",
    bloco: "passivo",
    fase: "planejamento",
    situacao: "O novo governo do Estado planeja concursos da segurança em 2027, ainda sem vagas, banca ou datas.",
    previsao: "2º semestre de 2027 ou 2028 (estimativa)",
    detalhes: ["Último edital: 2021, 362 vagas, FGV", "Longe de casa: viagens caras em cada etapa"],
    prf: "Constitucional, Administrativo, Penal, Processo Penal e leis penais vêm da PRF 2. Fora dela: leis do Estado.",
    busca: "concurso Polícia Civil Amazonas",
    noticias: [
      {
        quando: "out/2026",
        texto: "Os concursos da Polícia Civil e da PM entraram nos planos do novo governo do Estado.",
        fonte: "Focus Concursos",
        url: "https://noticias.focusconcursos.com.br/noticias/concursos-pc-e-pm-am-entram-nos-planos-do-novo-governo-do-amazonas",
      },
      {
        texto: "Edital da Polícia Civil previsto para 2027.",
        fonte: "Nova Concursos",
        url: "https://www.novaconcursos.com.br/portal/noticias/edital-concurso-pc-am-previsto/",
      },
    ],
  },
  {
    id: "receita",
    curto: "RFB",
    nome: "Receita Federal",
    bloco: "depois",
    fase: "edital",
    situacao:
      "O edital saiu em 18/12/2026 (FGV): 146 vagas, 30 de auditor-fiscal e 116 de analista-tributário. Fica para depois da posse.",
    previsao: "Inscrições de 21/12/2026 a 04/02/2027; prova em 21/03/2027",
    prf: "Pouco aproveitamento: a prova é da área fiscal (Tributário, Contabilidade e Auditoria).",
    busca: "concurso Receita Federal",
    noticias: [
      {
        quando: "21/12/2026",
        texto: "Inscrições abertas até 4 de fevereiro de 2027.",
        fonte: "O Povo",
        url: "https://www.opovo.com.br/noticias/economia/2026/12/21/amp/concurso-da-receita-federal-abre-inscricoes-nesta-segunda.html",
      },
      {
        quando: "18/12/2026",
        texto: "Publicado o edital com 146 vagas e salário de até R$ 22,9 mil.",
        fonte: "Focus Concursos",
        url: "https://noticias.focusconcursos.com.br/noticias/receita-federal-publicado-edital-com-146-vagas-e-salarios-de-ate-rs-229-mil",
      },
    ],
  },
];

/** Link da busca de notícias novas do concurso (abre fora do app). */
export function linkNoticias(c: ConcursoRadar): string {
  return `https://news.google.com/search?q=${encodeURIComponent(c.busca)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
}

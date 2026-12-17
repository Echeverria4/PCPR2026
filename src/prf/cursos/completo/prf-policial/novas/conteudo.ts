import type { ItemResumo } from "../../../../aulas/resumos/tipos";

/**
 * Novas atribuições da PRF (Emenda Constitucional 142, de 3/12/2026): rodovias, ferrovias e hidrovias.
 * O mesmo texto aparece na aba "Novas atribuições" e no resumo da aula especial-15.
 */
export interface ParteNova {
  id: string;
  emoji: string;
  titulo: string;
  /** A ideia da parte numa frase. */
  ideia: string;
  itens: ItemResumo[];
  cuidado?: string;
  /** Tópicos das questões da aula que treinam esta parte. */
  topicos: string[];
  /** Leis mostradas no fim da parte (chaves de leis.ts). */
  leis: string[];
}

export const AULA_NOVAS = "especial-15";

export const TOPICOS = {
  emenda: "PRF depois da EC 142/2026",
  quem: "Quem faz o quê na segurança pública",
  rodovias: "Competências da PRF nas rodovias",
  ferrovias: "Ferrovias federais",
  hidrovias: "Hidrovias federais",
};

export const IDEIA_NOVAS =
  "A Emenda Constitucional 142, de 3 de dezembro de 2026, aumentou o campo de trabalho da PRF. Antes, o policiamento ostensivo (o policial fardado, visível, que previne o crime) era só nas rodovias federais. Agora é nas rodovias, ferrovias e hidrovias federais. A União também pode mandar a PRF proteger bens federais, ajudar os estados e atuar em calamidades. Muita coisa ainda depende de lei, e é aí que a prova costuma pegar.";

export const PARTES: ParteNova[] = [
  {
    id: "emenda",
    emoji: "📜",
    titulo: "O que a Emenda 142 mudou",
    ideia: "Três vias em vez de uma, e três empregos extras quando a União autoriza ou determina.",
    topicos: [TOPICOS.emenda],
    leis: ["ec142"],
    itens: [
      {
        termo: "Antes × agora",
        faz: "Antes: patrulhamento ostensivo das rodovias federais. Agora: policiamento ostensivo das rodovias, ferrovias e hidrovias federais (art. 144, § 2º).",
        pista: "Repare na palavra: era patrulhamento, virou policiamento.",
      },
      {
        termo: "O que continuou igual",
        faz: "A PRF segue como órgão permanente, organizado e mantido pela União e estruturado em carreira. Ela atua “na forma da lei”.",
      },
      {
        termo: "Só vias federais",
        faz: "A regra vale para rodovias, ferrovias e hidrovias FEDERAIS. Via estadual ou municipal não entra no § 2º.",
        pista: "Item que diz “todas as ferrovias do País” está errado.",
      },
      {
        termo: "Ressalva das Forças Armadas",
        faz: "O texto termina com “ressalvadas as competências das Forças Armadas”. Nas águas, quem manda na segurança da navegação continua sendo a Marinha.",
      },
      {
        termo: "Emprego extra (§ 2º-A)",
        faz: "Fora das vias federais, a PRF só age nos três casos do § 2º-A, e a União precisa AUTORIZAR ou DETERMINAR, nos termos da lei.",
        pista: "A PRF não decide sozinha.",
      },
      {
        termo: "Caso I: proteger o que é federal",
        faz: "Policiamento ostensivo para proteger bens, serviços e instalações federais e os de interesse da União. Ficam de fora os que estão sob administração militar.",
        pista: "Prédio de órgão federal: pode. Quartel: não.",
      },
      {
        termo: "Caso II: ajudar os estados",
        faz: "Auxílio aos órgãos de segurança estaduais ou distritais, quando o GOVERNADOR pede.",
        pista: "Sem pedido do Governador, não há este auxílio. Pedido de prefeito ou de secretário não serve.",
      },
      {
        termo: "Caso III: calamidade e desastre",
        faz: "Cooperação com os outros órgãos do Sistema Único de Segurança Pública (SUSP) em estado de calamidade pública ou em desastre.",
        pista: "Aqui o texto não fala em pedido do Governador.",
      },
      {
        termo: "Fim da polícia ferroviária federal",
        faz: "A Emenda revogou o inciso III do caput e o § 3º do art. 144. A polícia ferroviária federal saiu da Constituição, e o policiamento das ferrovias federais passou para a PRF.",
      },
      {
        termo: "A lista de órgãos hoje (art. 144, caput)",
        faz: "Polícia federal; polícia rodoviária federal; polícias civis; polícias militares e corpos de bombeiros militares; polícias penais; polícias municipais (novidade, inciso VII).",
      },
      {
        termo: "Quem faz lei sobre a PRF",
        faz: "Só a União legisla sobre a competência da Polícia Federal e da PRF (art. 22, XXII). Já segurança pública e defesa social viraram assunto de legislação concorrente: União e estados legislam (art. 24, XVII).",
        pista: "Privativa: a competência da PRF. Concorrente: segurança pública em geral.",
      },
      {
        termo: "Vigência",
        faz: "A Emenda vale desde a publicação, em dezembro de 2026. Mas várias partes dizem “na forma da lei”: o detalhe do trabalho nas ferrovias e hidrovias ainda vai ser regulado.",
      },
    ],
    cuidado:
      "As palavras que mais trocam na prova: policiamento (não investigação), federais (não todas as vias), Governador (não prefeito), autorizado OU determinado pela União (não decisão da própria PRF).",
  },
  {
    id: "rodovias",
    emoji: "🛣️",
    titulo: "Rodovias federais",
    ideia: "O trabalho de sempre da PRF: continua valendo e continua caindo.",
    topicos: [TOPICOS.rodovias],
    leis: ["d1655", "l9654", "ctb"],
    itens: [
      {
        termo: "Onde estão as regras",
        faz: "Constituição (art. 144, § 2º), CTB (art. 20), Decreto 1.655/1995 (lista das competências) e Lei 9.654/1998 (carreira).",
      },
      {
        termo: "Patrulhar (Decreto 1.655, art. 1º, I)",
        faz: "Patrulhamento ostensivo para preservar a ordem, as pessoas, o patrimônio da União e o de terceiros.",
      },
      {
        termo: "Autoridade de trânsito (II)",
        faz: "Cumprir e fazer cumprir a lei de trânsito, fiscalizar e fazer convênios com órgãos parecidos.",
      },
      {
        termo: "Multas e serviços (III)",
        faz: "Aplicar E arrecadar as multas de trânsito. Também os valores de estadia e remoção de veículos, objetos e animais, e da escolta de cargas excepcionais.",
      },
      {
        termo: "Acidentes (IV e V)",
        faz: "Prevenir, atender e salvar vítimas. Fazer perícia, levantamento do local, boletim de ocorrência, investigação e teste de álcool para esclarecer o ACIDENTE DE TRÂNSITO.",
        pista: "Essa “investigação” é do acidente. Apurar crime em inquérito é da polícia judiciária.",
      },
      {
        termo: "Escolta e carga especial (VI)",
        faz: "Credenciar os serviços de escolta e fiscalizar remoção de veículos, escolta e transporte de carga indivisível (a que não dá para dividir).",
      },
      {
        termo: "Livre circulação (VII)",
        faz: "Garantir que a rodovia flua. A PRF pode SOLICITAR medidas de emergência ao órgão rodoviário e promover a interdição de obras e construções não autorizadas.",
        pista: "A obra na pista é do órgão rodoviário; a PRF pede a medida.",
      },
      {
        termo: "Escolta de autoridades (VIII)",
        faz: "Presidente da República, Ministros, Chefes de Estado, diplomatas e outros, quando necessário e SOB A COORDENAÇÃO do órgão competente.",
      },
      {
        termo: "Crianças e adolescentes (IX)",
        faz: "Fiscalizar o tráfico de menores nas rodovias federais e tomar as providências do ECA.",
      },
      {
        termo: "Colaborar contra o crime (X)",
        faz: "Prevenir e reprimir crimes contra a vida, o patrimônio e o meio ambiente, roubo de veículos e de bens, drogas, contrabando e descaminho.",
      },
      {
        termo: "Identidade funcional (art. 2º)",
        faz: "Dá livre porte de arma e franco acesso aos locais sob fiscalização do órgão. Em serviço, prioridade em todo transporte e comunicação.",
      },
      {
        termo: "Rodovia federal com pedágio (Lei 12.379/2011)",
        faz: "A União pode administrar a rodovia direto ou por concessão a uma empresa. Nos dois casos ela continua FEDERAL, e o policiamento continua com a PRF.",
        pista: "A empresa cuida da pista. Polícia é com a PRF.",
      },
      {
        termo: "Carreira (Lei 9.654/1998)",
        faz: "Concurso em duas fases, as duas eliminatórias e classificatórias: 1ª, exame psicotécnico e provas e títulos; 2ª, curso de formação. Jornada de 40 horas semanais.",
      },
    ],
    cuidado:
      "O Decreto 1.655/1995 foi escrito só para rodovias federais. Ele continua valendo para elas, mas não cria, sozinho, regras para ferrovias e hidrovias.",
  },
  {
    id: "ferrovias",
    emoji: "🚆",
    titulo: "Ferrovias federais",
    ideia: "A PRF faz o policiamento ostensivo. A operadora cuida da vigilância dela. A ANTT regula.",
    topicos: [TOPICOS.ferrovias],
    leis: ["l14273", "d1832", "l6149", "ctb"],
    itens: [
      {
        termo: "Quem é quem nos trilhos",
        faz: "PRF: policiamento ostensivo. Operadora ferroviária: segurança da circulação e vigilância das próprias dependências. ANTT: regula e fiscaliza a segurança do transporte (regulador ferroviário federal).",
      },
      {
        termo: "Lei das Ferrovias (Lei 14.273/2021)",
        faz: "Organiza o transporte ferroviário. A União cria as normas de segurança do trânsito ferroviário para todo o País. Nas ferrovias federais, ela regula, outorga, fiscaliza e pode interditar o tráfego.",
      },
      {
        termo: "Concessão × autorização",
        faz: "Concessão: regime público. Autorização: regime privado, com liberdade de preços. Nas duas, quem opera é uma empresa, mas a fiscalização continua pública.",
        pista: "Trocar os dois regimes é pegadinha pronta.",
      },
      {
        termo: "Segurança na faixa de domínio (art. 50)",
        faz: "A OPERADORA instala os dispositivos de proteção e segurança ao longo da faixa de domínio (o terreno da ferrovia).",
      },
      {
        termo: "Passagem de nível (art. 51)",
        faz: "É o cruzamento da rua ou rodovia com o trilho, no mesmo nível. O TREM tem prioridade sobre todos, inclusive os não motorizados.",
        pista: "No CTB: deixar de parar antes de cruzar a linha férrea é infração gravíssima (art. 212).",
      },
      {
        termo: "Quem paga o cruzamento",
        faz: "O responsável pela via MAIS RECENTE paga as obras. A operadora não pode impedir a travessia por via que já existia antes.",
      },
      {
        termo: "Prioridade entre trens",
        faz: "Trem de serviço ou de socorro passa na frente dos demais. Pelo regulamento de 1996, trem de passageiros tem prioridade sobre os outros, menos sobre o de socorro.",
      },
      {
        termo: "Abrir um trecho ao tráfego",
        faz: "Depende de aprovação do regulador ferroviário, com critérios objetivos de segurança.",
      },
      {
        termo: "Acidente com vítima (art. 55)",
        faz: "O responsável pela segurança da ferrovia providencia o socorro NA HORA e avisa a autoridade policial.",
      },
      {
        termo: "Crime no trem ou na estação (art. 58)",
        faz: "A operadora vigia as dependências em ação harmônica com a polícia. Se houver crime, isola o local para a perícia, sem parar o tráfego quando der para manter a segurança.",
      },
      {
        termo: "Quem comete crime na ferrovia",
        faz: "É levado pela segurança da ferrovia à autoridade policial competente (Decreto 1.832/1996, art. 57).",
        pista: "A segurança da ferrovia não abre inquérito policial.",
      },
      {
        termo: "Bagagem e passageiros (art. 59)",
        faz: "A operadora pode exigir registro, vistoria e procedimentos de segurança de passageiros e bagagens.",
      },
      {
        termo: "Prazos do Decreto 1.832/1996",
        faz: "Tráfego parado por acidente grave: comunicar em até 24 horas. Acidente grave: enviar o laudo em até 30 dias.",
      },
      {
        termo: "Produtos perigosos",
        faz: "Seguem a legislação ambiental e as regras do autorregulador ferroviário. Se ele não tiver regra, valem as normas técnicas.",
      },
      {
        termo: "Metrô é outra coisa (Lei 6.149/1974)",
        faz: "A segurança do metrô cabe à empresa que faz o transporte, com corpo próprio. Ela pode prender em flagrante, remover feridos e isolar o local, sempre colaborando com a polícia.",
        pista: "Metrô não é ferrovia federal só por andar em trilhos.",
      },
    ],
    cuidado:
      "Policiamento ostensivo não é o mesmo que regular ou fiscalizar o serviço. Autorizar, multar a operadora e aprovar a abertura de um trecho são tarefas do regulador, não da PRF.",
  },
  {
    id: "hidrovias",
    emoji: "🚢",
    titulo: "Hidrovias federais",
    ideia: "A PRF faz o policiamento ostensivo. A Marinha cuida da segurança da navegação. A ANTAQ regula.",
    topicos: [TOPICOS.hidrovias],
    leis: ["l9537", "d2596", "lc97", "l9432", "l9966"],
    itens: [
      {
        termo: "O que é hidrovia interior",
        faz: "Rios, lagos, canais, lagoas, baías, angras, enseadas e áreas marítimas abrigadas (Lei 9.537/1997, art. 2º). Navegar ali é navegação interior.",
        pista: "Mar aberto são as águas desabrigadas. Não é hidrovia interior.",
      },
      {
        termo: "Autoridade marítima",
        faz: "É o Comandante da Marinha (LC 97/1999). Cuida de três coisas: vida humana no mar, segurança da navegação e prevenção da poluição por embarcações.",
      },
      {
        termo: "Inspeção naval",
        faz: "Fiscalização ADMINISTRATIVA da Marinha para ver se a embarcação cumpre a lei e as normas. Não é investigação de crime.",
      },
      {
        termo: "LESTA (Lei 9.537/1997)",
        faz: "É a lei da segurança do tráfego aquaviário. Regula habilitação, tripulação, praticagem, vistoria, infrações e penalidades.",
      },
      {
        termo: "Medidas da autoridade marítima (art. 16)",
        faz: "Apreender o certificado de habilitação; apreender, tirar do tráfego ou impedir a saída da embarcação; embargar obra ou construção.",
        pista: "São medidas da MARINHA. A Emenda 142 não passou esse poder para a PRF.",
      },
      {
        termo: "Embarcação apreendida",
        faz: "O dono tem 90 dias para corrigir a irregularidade. Se não corrigir, ela pode ir a leilão ou ser incorporada aos bens da União.",
      },
      {
        termo: "Penalidades (art. 25)",
        faz: "Multa, suspensão do certificado (até 12 meses), cancelamento do certificado e demolição de obras. Defesa em 15 dias úteis; recurso em 5 dias úteis, sem efeito suspensivo.",
      },
      {
        termo: "Álcool e drogas na condução",
        faz: "Conduzir embarcação embriagado ou sob efeito de entorpecente: suspensão do certificado por até 120 dias. Se repetir, cancelamento (Decreto 2.596/1998, art. 23).",
      },
      {
        termo: "Proteção do motor",
        faz: "É obrigatório cobrir motor, eixo e partes móveis para não ferir ninguém (art. 4º-A). Quem repete a infração paga multa três vezes maior e perde a embarcação e a habilitação.",
      },
      {
        termo: "Praticagem",
        faz: "O prático orienta o comandante em trechos difíceis. É atividade essencial, de natureza privada, feita só por prático habilitado pela autoridade marítima.",
      },
      {
        termo: "Comandante da embarcação",
        faz: "Cuida da disciplina a bordo. Pode desembarcar alguém e até deter a pessoa, com algemas se for indispensável, para manter a segurança.",
      },
      {
        termo: "Tipos de navegação (Lei 9.432/1997)",
        faz: "Cabotagem: entre portos ou pontos do País. Longo curso: entre portos nacionais e estrangeiros. Interior: em hidrovias interiores. Travessia: de uma margem à outra, ou entre dois pontos da mesma rodovia ou ferrovia cortada por água.",
      },
      {
        termo: "Balsa que liga a rodovia federal",
        faz: "A travessia que coincide com rodovia ou ferrovia federal é sempre da competência da União (Lei 12.379/2011, art. 33).",
      },
      {
        termo: "Poluição (Lei 9.966/2000)",
        faz: "É proibido jogar lixo, óleo e substância nociva na água. Incidente que possa poluir deve ser avisado IMEDIATAMENTE.",
      },
      {
        termo: "Forças Armadas nas águas (LC 97, art. 16-A)",
        faz: "Podem patrulhar, revistar embarcações e prender em flagrante no mar, nas águas interiores e na fronteira, contra crimes transfronteiriços e ambientais.",
        pista: "É a ressalva do § 2º na prática: a PRF entrou, e as Forças Armadas não saíram.",
      },
    ],
    cuidado:
      "Hidrovia FEDERAL não é todo rio nem o mar inteiro. E policiar a hidrovia não faz da PRF a autoridade marítima: habilitação de condutor, vistoria e regras de navegação seguem com a Marinha.",
  },
  {
    id: "quem",
    emoji: "🧭",
    titulo: "Quem faz o quê",
    ideia: "Vários órgãos atuam no mesmo lugar. A prova troca um pelo outro.",
    topicos: [TOPICOS.quem],
    leis: ["l10233", "l12815", "d9861"],
    itens: [
      {
        termo: "PRF",
        faz: "Policiamento OSTENSIVO das rodovias, ferrovias e hidrovias federais. Ela prende em flagrante e leva à polícia judiciária.",
      },
      {
        termo: "Polícia Federal",
        faz: "Investiga crimes federais e exerce, com exclusividade, a polícia judiciária da União. Continua com as funções de polícia MARÍTIMA, aeroportuária e de fronteiras.",
        pista: "Polícia marítima é da PF. Policiamento ostensivo da hidrovia federal é da PRF.",
      },
      {
        termo: "Polícia Civil",
        faz: "Polícia judiciária dos estados: apura os crimes comuns, menos os da União e os militares.",
      },
      {
        termo: "Polícia Militar",
        faz: "Polícia ostensiva e preservação da ordem pública nos estados. Junto com os bombeiros militares, é força auxiliar e reserva do Exército.",
        pista: "A PRF não é reserva do Exército: é polícia civil da União, mesmo trabalhando fardada.",
      },
      {
        termo: "Polícia municipal (novidade)",
        faz: "O Município PODE criar, com natureza civil e carreira, para policiamento ostensivo e comunitário. Não pode haver dois órgãos municipais com a mesma atribuição.",
      },
      {
        termo: "Marinha",
        faz: "Autoridade marítima: segurança da navegação e inspeção naval.",
      },
      {
        termo: "ANTT × ANTAQ",
        faz: "ANTT: ferrovias, rodovias federais concedidas, ônibus interestadual e carga por terra. ANTAQ: navegação, portos e infraestrutura aquaviária federal.",
        pista: "T de terrestre; AQ de aquaviário.",
      },
      {
        termo: "Porto organizado (Lei 12.815/2013)",
        faz: "A administração do porto fiscaliza a operação e organiza a GUARDA PORTUÁRIA. A aduana controla o que entra e sai do País e reprime contrabando e descaminho.",
      },
      {
        termo: "Conportos (Decreto 9.861/2019)",
        faz: "Comissão nacional que cuida da segurança contra atos ilícitos em portos, terminais e vias navegáveis. A Polícia Federal preside. No decreto, a PRF não aparece entre os membros.",
      },
      {
        termo: "Forças Armadas",
        faz: "Defendem a Pátria e, na faixa de fronteira, no mar e nas águas interiores, também agem contra crimes transfronteiriços e ambientais.",
      },
    ],
    cuidado:
      "Achou droga numa balsa em hidrovia federal? A PRF aborda, prende em flagrante e apreende. O inquérito é da polícia judiciária.",
  },
  {
    id: "susp",
    emoji: "🤝",
    titulo: "Trabalho em conjunto (SUSP)",
    ideia: "O Sistema Único de Segurança Pública entrou na Constituição, no art. 144-A.",
    topicos: [TOPICOS.emenda, TOPICOS.quem],
    leis: ["ec142susp", "l13675"],
    itens: [
      {
        termo: "SUSP na Constituição (art. 144-A)",
        faz: "Os órgãos de segurança se articulam em regime de cooperação federativa: União, estados e municípios atuam juntos, sem um mandar no outro.",
      },
      {
        termo: "Diretrizes",
        faz: "Força-tarefa, sistemas que conversam entre si (interoperabilidade), troca de informações e atuação articulada.",
      },
      {
        termo: "Força-tarefa",
        faz: "Pode ter a participação do Ministério Público. O ato de quem integra a força-tarefa vale em TODO o território em que ela atua.",
      },
      {
        termo: "Contra quem (§ 5º)",
        faz: "Os órgãos dos incisos I a VI, entre eles a PRF, devem prevenir e reprimir organizações criminosas, milícias privadas e infrações ambientais.",
      },
      {
        termo: "Três tarefas comuns a todos (art. 144, § 15)",
        faz: "1) Mandar o registro da infração de menor potencial ofensivo direto ao Judiciário, por sistema eletrônico integrado. 2) Levar o preso à polícia judiciária. 3) Levar à autoridade quem descumpre medida cautelar, protetiva, disciplinar ou socioeducativa.",
        pista: "Vale “na forma da lei” e para todos os órgãos, não só para a PRF.",
      },
      {
        termo: "Quem compõe o SUSP (Lei 13.675/2018)",
        faz: "A PRF é integrante OPERACIONAL, junto com PF, polícias civis e militares, bombeiros, guardas municipais, guarda portuária, agentes de trânsito e outros.",
        pista: "Integrantes ESTRATÉGICOS são a União, os estados, o ente distrital, os municípios e os Conselhos.",
      },
      {
        termo: "Operações do SUSP (art. 10)",
        faz: "Podem ser ostensivas, investigativas, de inteligência ou mistas, com planejamento e execução integrados.",
      },
      {
        termo: "Controle e transparência",
        faz: "A Emenda reforçou corregedorias e ouvidorias com autonomia e o controle externo do Ministério Público sobre guardas e polícias municipais.",
      },
    ],
  },
  {
    id: "crimes",
    emoji: "🚨",
    titulo: "Crimes nos trilhos e na água",
    ideia: "Os arts. 260 a 264 do Código Penal, que agora encostam no trabalho da PRF.",
    topicos: [TOPICOS.ferrovias, TOPICOS.hidrovias],
    leis: ["cp"],
    itens: [
      {
        termo: "Perigo de desastre ferroviário (art. 260)",
        faz: "Impedir ou perturbar serviço de estrada de ferro: danificar a linha ou o trem, pôr obstáculo, dar aviso falso ou fazer outro ato que possa causar desastre. Pena: reclusão de 2 a 5 anos e multa.",
        pista: "Não precisa haver desastre: basta o perigo.",
      },
      {
        termo: "Desastre ferroviário (§ 1º)",
        faz: "Se o desastre acontece: reclusão de 4 a 12 anos e multa.",
      },
      {
        termo: "Culpa no desastre ferroviário (§ 2º)",
        faz: "Sem intenção, só há crime se o desastre OCORRE: detenção de 6 meses a 2 anos.",
      },
      {
        termo: "O que é estrada de ferro (§ 3º)",
        faz: "Qualquer via com veículo de tração mecânica em trilhos ou por cabo aéreo. Para este crime, metrô, bonde e teleférico entram.",
      },
      {
        termo: "Atentado contra embarcação ou aeronave (art. 261)",
        faz: "Expor a perigo embarcação ou aeronave, PRÓPRIA ou alheia, ou dificultar a navegação: reclusão de 2 a 5 anos.",
        pista: "O dono do barco também pode cometer.",
      },
      {
        termo: "Sinistro (art. 261, § 1º)",
        faz: "Se houver naufrágio, submersão, encalhe ou queda de aeronave: reclusão de 4 a 12 anos. Com intenção de lucro, soma multa (§ 2º).",
      },
      {
        termo: "Outro transporte público (art. 262)",
        faz: "Expor a perigo outro meio de transporte público, como ônibus: detenção de 1 a 2 anos. Se houver desastre: reclusão de 2 a 5 anos.",
      },
      {
        termo: "Lesão ou morte (art. 263)",
        faz: "Se do desastre ou sinistro resulta lesão ou morte, aplicam-se os aumentos do art. 258.",
      },
      {
        termo: "Arremesso de projétil (art. 264)",
        faz: "Atirar pedra ou outro objeto em veículo EM MOVIMENTO de transporte público, por terra, água ou ar: detenção de 1 a 6 meses. Com lesão: 6 meses a 2 anos.",
        pista: "Veículo parado não configura este crime.",
      },
    ],
    cuidado:
      "No art. 260 a pena já traz multa. No art. 261, a multa só aparece quando há intenção de vantagem econômica.",
  },
  {
    id: "viacao",
    emoji: "🗺️",
    titulo: "Sistema Federal de Viação",
    ideia: "A Lei 12.379/2011 diz quais vias são federais e como elas recebem o nome.",
    topicos: [TOPICOS.rodovias, TOPICOS.ferrovias, TOPICOS.hidrovias],
    leis: ["l12379"],
    itens: [
      {
        termo: "Quatro subsistemas",
        faz: "Rodoviário, ferroviário, aquaviário e aeroviário.",
        pista: "A PRF ganhou ferrovias e hidrovias. Aeroporto segue com a Polícia Federal.",
      },
      {
        termo: "Sigla BR + 3 algarismos",
        faz: "O primeiro mostra a categoria: 0 radial, 1 longitudinal, 2 transversal, 3 diagonal, 4 de ligação. Os outros dois mostram a posição.",
      },
      {
        termo: "Sigla EF + 3 caracteres",
        faz: "Nas ferrovias: 0 radial, 1 longitudinal, 2 transversal, 3 diagonal, 4 de ligação e a letra A para as de acesso.",
        pista: "A antiga sigla AF acabou com a Lei das Ferrovias.",
      },
      {
        termo: "Subsistema aquaviário (art. 25)",
        faz: "Vias navegáveis, portos marítimos e fluviais, eclusas, interligações de bacias e instalações de apoio à navegação.",
        pista: "Eclusa é o “elevador” que faz o barco passar de um nível de água para outro.",
      },
    ],
  },
  {
    id: "lei",
    emoji: "⏳",
    titulo: "O que ainda depende de lei",
    ideia: "A Constituição abriu a porta. A lei vai dizer como a PRF entra.",
    topicos: [TOPICOS.emenda],
    leis: ["ec142trans", "mp1405"],
    itens: [
      {
        termo: "Como será o trabalho nas novas vias",
        faz: "O § 2º fala em “na forma da lei”. Até 17/12/2026 não encontramos lei nem decreto que detalhe o policiamento de ferrovias e hidrovias pela PRF.",
      },
      {
        termo: "Quando a União pode empregar a PRF",
        faz: "O § 2º-A fala em “nos termos da lei”. É a lei que vai dizer quem autoriza e como.",
      },
      {
        termo: "Profissionais da segurança ferroviária",
        faz: "Os que estão na Portaria 76/2012 do Ministério da Justiça, e os que provarem vínculo do mesmo tipo, serão transferidos para quadros da PRF, na forma da lei, com DIREITO DE OPÇÃO entre o cargo e a função atual (Emenda, art. 3º).",
        pista: "A transferência não é obrigatória nem automática.",
      },
      {
        termo: "Novo Ministério da Segurança Pública",
        faz: "A Medida Provisória 1.405/2026 criou a pasta e pôs nela a atividade da PRF prevista no § 2º e no § 2º-A.",
        pista: "Medida provisória vale já, mas precisa virar lei no Congresso para continuar.",
      },
      {
        termo: "Mais vagas",
        faz: "A mesma medida provisória cria 1.000 cargos de Policial Rodoviário Federal.",
      },
    ],
    cuidado:
      "Se o item disser que a PRF já tem regulamento próprio para hidrovias, desconfie. Antes da prova, confira se saiu lei nova: avisamos aqui na aba.",
  },
];

/** Frases que a prova costuma torcer: a errada e como ela deveria ser. */
export const TROCAS_NOVAS: { errada: string; certa: string }[] = [
  {
    errada: "A PRF faz o policiamento ostensivo de todas as ferrovias e hidrovias do País.",
    certa: "Só das FEDERAIS, ressalvadas as competências das Forças Armadas.",
  },
  {
    errada: "A polícia marítima passou a ser função da PRF.",
    certa: "Continua com a Polícia Federal. A PRF faz o policiamento ostensivo das hidrovias federais.",
  },
  {
    errada: "A PRF pode auxiliar a polícia do estado por iniciativa própria.",
    certa: "Precisa de pedido do Governador, e a União autoriza ou determina.",
  },
  {
    errada: "Em desastre, a PRF só coopera se o Governador pedir.",
    certa: "O pedido do Governador está no caso do auxílio às polícias, não no de calamidade ou desastre.",
  },
  {
    errada: "A PRF pode proteger instalações militares quando a União mandar.",
    certa: "Os bens sob administração militar ficaram de fora do § 2º-A.",
  },
  {
    errada: "A polícia ferroviária federal segue no art. 144, agora ligada à PRF.",
    certa: "O inciso III e o § 3º foram REVOGADOS. O órgão saiu da Constituição.",
  },
  {
    errada: "Com a Emenda, a PRF passou a investigar os crimes cometidos nas ferrovias.",
    certa: "Policiamento ostensivo não é polícia judiciária. Quem investiga é a PF ou a Polícia Civil, conforme o crime.",
  },
  {
    errada: "Cabe à PRF a inspeção naval nas hidrovias federais.",
    certa: "Inspeção naval é da autoridade marítima, a Marinha.",
  },
];

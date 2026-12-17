import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-11",
  resumo: {
    ideia:
      "Em crises graves, a CF permite regimes de exceção com prazo, limite e controle. Fora disso, a defesa do país cabe às Forças Armadas e a segurança pública cabe aos órgãos do art. 144. São 14 blocos: sistema de crises e seus princípios, estado de defesa, prisão no estado de defesa, estado de sítio, medidas do sítio, controle dos estados de exceção, Forças Armadas, militares, segurança pública e cooperação federativa, rol e regras comuns do art. 144, polícias da União, polícias dos Estados, polícias do DF e polícias penais, e guardas, polícias municipais e segurança viária. O art. 144 está no texto da EC 142, de 3/12/2026.",
    itens: [
      {
        parte: "1. Sistema constitucional de crises",
        termo: "Sistema de crises",
        faz: "Conjunto de normas da CF para enfrentar crises graves (calamidade, guerra, ameaça de golpe) e restabelecer a normalidade constitucional, sem ruptura da ordem. A CF prevê 2 regimes: o estado de defesa e o estado de sítio. São “estados de exceção”: a legalidade normal dá lugar a uma legalidade extraordinária, com restrição ou suspensão de direitos e garantias.",
        pista: "A ideia é que a própria Constituição dê a resposta à crise e sobreviva a ela, porque na história as crises serviram de pretexto para golpes e ditaduras.",
      },
      {
        termo: "Princípios dos estados de exceção",
        faz: "a) Necessidade: só em último caso, sem saída menos gravosa. b) Temporariedade: devem durar o mínimo possível. c) Proporcionalidade: as medidas têm de ser proporcionais à gravidade da crise. d) Controle político e judicial: sujeitos ao controle do Congresso e do Judiciário.",
      },
      {
        parte: "2. Estado de defesa",
        termo: "Estado de defesa",
        faz: "Decretado pelo Presidente, em locais restritos, por grave instabilidade ou calamidade. Até 30 dias, com uma prorrogação igual. Objetivo (art. 136): preservar ou prontamente restabelecer, em locais restritos e determinados, a ordem pública ou a paz social ameaçadas por grave e iminente instabilidade institucional ou atingidas por calamidades de grandes proporções na natureza.",
        pista: "O Congresso aprova depois, por maioria absoluta, com o ato enviado em 24 horas. Antes de decretar, o Presidente ouve o Conselho da República e o Conselho de Defesa Nacional: a consulta é obrigatória, mas o parecer não vincula. A decretação é ato discricionário, por decreto. Pode ser preventivo (evitar a crise) ou repressivo (acabar com crise já instalada).",
      },
      {
        termo: "Decreto do estado de defesa",
        faz: "O decreto deve: a) fixar a duração: até 30 dias, prorrogável uma única vez por igual período, se persistirem as razões; b) especificar as áreas abrangidas (locais restritos e determinados); c) indicar as medidas coercitivas, dentre estas: restrições ao direito de reunião (mesmo dentro de associações), ao sigilo de correspondência e ao sigilo de comunicação telegráfica e telefônica; ocupação e uso temporário de bens e serviços públicos, na calamidade pública, com a União respondendo pelos danos e custos.",
        pista: "Não existe segunda prorrogação: se a crise passar dos 30 + 30 dias, a saída é o estado de sítio. Pegadinha: o prazo é de 30 dias, e não de 10.",
      },
      {
        termo: "Aprovação do Congresso",
        faz: "Decretado o estado de defesa ou a prorrogação, o Presidente envia o ato e a justificação ao Congresso em 24 horas. O Congresso decide por maioria absoluta, em até 10 dias do recebimento, e continua funcionando enquanto durar a medida. Em recesso, é convocado extraordinariamente em 5 dias. Rejeitado o decreto, o estado de defesa cessa imediatamente.",
        pista: "Estado de defesa: o Congresso aprova depois (controle posterior). Estado de sítio: o Congresso autoriza antes (controle prévio). A medida mais grave exige mais formalidade. Pegadinha: o estado de defesa não precisa de autorização prévia.",
      },
      {
        parte: "3. Prisão no estado de defesa",
        termo: "Prisão na defesa",
        faz: "O executor prende por crime contra o Estado e comunica logo ao juiz. Limite de 10 dias, salvo ordem judicial. Nunca incomunicável. A prisão por crime contra o Estado não precisa de ordem judicial: o executor da medida a determina e comunica imediatamente ao juiz competente, que a relaxa se for ilegal.",
        pista: "O preso pode pedir exame de corpo de delito à autoridade policial. A comunicação ao juiz vai com declaração do estado físico e mental do detido no momento da autuação. Prisão ou detenção acima de 10 dias só com autorização do Judiciário. É vedada a incomunicabilidade do preso (art. 136, § 3º, IV).",
      },
      {
        parte: "4. Estado de sítio",
        termo: "Estado de sítio",
        faz: "Mais grave: o Congresso autoriza antes, por maioria absoluta. Hipóteses (art. 137): I) comoção grave de repercussão nacional ou fatos que comprovem a ineficácia de medida tomada no estado de defesa (“sítio simples”); II) declaração de estado de guerra ou resposta a agressão armada estrangeira (“sítio qualificado”).",
        pista: "Comoção nacional ou defesa ineficaz: até 30 dias por vez. Guerra: enquanto ela durar. O Presidente ouve antes os dois Conselhos (obrigatório, sem vincular) e pede autorização ao Congresso Nacional, e não só ao Senado. Sem autorização, não decreta. A prorrogação também precisa de autorização. A decretação é discricionária.",
      },
      {
        termo: "Prazos e trâmite do sítio",
        faz: "Sítio por comoção ou ineficácia do estado de defesa: até 30 dias, e cada prorrogação também de no máximo 30 dias; cabem prorrogações sucessivas. Sítio por guerra ou agressão armada: pelo tempo que durar a guerra ou a agressão. Ao pedir autorização, o Presidente relata os motivos determinantes, e o Congresso decide por maioria absoluta.",
        pista: "Pedido no recesso: o Presidente do Senado convoca o Congresso extraordinariamente, para se reunir em 5 dias. O Congresso fica funcionando até o fim das medidas coercitivas. Pegadinhas: “prorrogado uma vez” é do estado de defesa; maioria simples está errado; o contrário também está errado (a ineficácia do estado de defesa leva ao sítio, e não o inverso).",
      },
      {
        termo: "Decreto do estado de sítio",
        faz: "O decreto indica: a duração, as normas necessárias à execução e as garantias constitucionais que ficarão suspensas. Depois de publicado, o Presidente designa o executor das medidas específicas e as áreas abrangidas.",
        pista: "Diferente do estado de defesa, o sítio não fica limitado a locais restritos e determinados. Pegadinha: “locais restritos e determinados” e “grave e iminente instabilidade institucional” descrevem o estado de defesa.",
      },
      {
        parte: "5. Medidas no estado de sítio",
        termo: "Medidas do sítio",
        faz: "No sítio por comoção, só as do art. 139, como busca em domicílio e requisição de bens. Lista completa (art. 139): I) obrigação de permanência em localidade determinada; II) detenção em edifício não destinado a acusados ou condenados por crimes comuns; III) restrições à inviolabilidade da correspondência, ao sigilo das comunicações, à prestação de informações e à liberdade de imprensa, radiodifusão e televisão, na forma da lei; IV) suspensão da liberdade de reunião; V) busca e apreensão em domicílio; VI) intervenção nas empresas de serviços públicos; VII) requisição de bens.",
        pista: "Não entra na restrição do inciso III a difusão de pronunciamentos de parlamentares feitos nas suas Casas, desde que liberada pela respectiva Mesa.",
      },
      {
        termo: "Sítio por guerra",
        faz: "A CF não lista as medidas do sítio por guerra ou agressão armada. Para a doutrina, em tese qualquer garantia constitucional pode ser suspensa, desde que: i) respeite a necessidade e a temporariedade; ii) haja autorização do Congresso; iii) o decreto indique as garantias suspensas.",
        pista: "Pegadinha: no sítio por comoção grave, não se admite suspender todas as garantias; só as medidas do art. 139.",
      },
      {
        termo: "Parlamentares",
        faz: "No sítio, as imunidades continuam. Só caem por 2/3 da Casa, por atos fora do Congresso incompatíveis com a medida. Art. 53, § 8º: as imunidades de Deputados e Senadores subsistem durante o estado de sítio, só podendo ser suspensas pelo voto de 2/3 dos membros da Casa respectiva, nos casos de atos praticados fora do recinto do Congresso que sejam incompatíveis com a execução da medida.",
      },
      {
        parte: "6. Controle dos estados de exceção",
        termo: "Controle",
        faz: "Comissão de cinco membros acompanha a execução. Depois, o Presidente relata as medidas. O juiz olha a legalidade. Controle político: no estado de defesa, imediato (envio em 24 horas e decisão por maioria absoluta); no sítio, prévio (autorização). Nos dois, concomitante: a Mesa do Congresso, ouvidos os líderes partidários, designa Comissão de 5 membros para acompanhar e fiscalizar as medidas (art. 140).",
        pista: "Controle sucessivo (a posteriori): cessada a medida, o Presidente relata ao Congresso, em mensagem, as medidas aplicadas, com especificação e justificação das providências, relação nominal dos atingidos e indicação das restrições (art. 141, parágrafo único).",
      },
      {
        termo: "Controle judicial",
        faz: "O Judiciário não examina a conveniência e a oportunidade da decretação (mérito), mas faz amplo controle de legalidade: confere se os requisitos foram cumpridos. Ex.: estado de sítio decretado sem autorização prévia do Congresso pode ser invalidado pelo Judiciário.",
        pista: "Art. 141: cessado o estado de defesa ou de sítio, cessam também os seus efeitos, sem prejuízo da responsabilidade pelos ilícitos cometidos pelos executores ou agentes.",
      },
      {
        termo: "Defesa × sítio: regras comuns",
        faz: "Nos dois: o Presidente decreta; ouve antes os dois Conselhos; o Congresso decide por maioria absoluta; há Comissão de 5 membros; há relatório final; a CF não pode ser emendada na vigência de nenhum deles (limite circunstancial).",
        pista: "Diferenças: defesa = locais restritos, aprovação posterior, 30 dias + 1 prorrogação, prisão pelo executor; sítio = pode ser amplo, autorização prévia, prorrogações sucessivas de até 30 dias (ou enquanto durar a guerra).",
      },
      {
        parte: "7. Forças Armadas",
        termo: "Forças Armadas",
        faz: "Marinha, Exército e Aeronáutica, sob autoridade do Presidente. Defendem a Pátria, os poderes e, por iniciativa de qualquer deles, a lei e a ordem. Art. 142: são instituições nacionais permanentes e regulares, organizadas com base na hierarquia e na disciplina. Missão central: defesa da Pátria e garantia dos poderes constitucionais. Função subsidiária: garantia da lei e da ordem, que depende da iniciativa de um dos poderes.",
        pista: "O STF nega que sejam poder moderador. A CF também chama de permanentes: Defensoria Pública, Ministério Público, Polícia Federal e Polícia Rodoviária Federal (a Polícia Ferroviária Federal saiu do texto com a EC 142/2026).",
      },
      {
        termo: "Sem poder moderador",
        faz: "Para o STF (ADI 6.457, 2020), não há espaço na CF de 1988 para um poder moderador, nem para as Forças Armadas como “garante” acima dos Poderes. A defesa de um Poder contra os outros se faz pela separação dos Poderes e pelos freios e contrapesos.",
        pista: "O poder moderador só existiu na Constituição de 1824; nenhuma Constituição republicana o adotou. O Presidente é o comandante supremo (arts. 84, XIII, e 142) e decide sobre o emprego das Forças Armadas, por iniciativa própria ou a pedido de qualquer dos Poderes.",
      },
      {
        termo: "Lei complementar das Forças Armadas",
        faz: "Art. 142, § 1º: lei complementar estabelece as normas gerais de organização, preparo e emprego das Forças Armadas. Hoje é a LC 97/1999.",
        pista: "Pegadinha: lei aprovada por maioria relativa não serve, porque lei complementar exige maioria absoluta.",
      },
      {
        parte: "8. Militares",
        termo: "Militares",
        faz: "Sem greve, sem sindicato, e sem filiação partidária na ativa. Habeas corpus cabe só sobre a legalidade da punição. Art. 142, § 2º: não cabe habeas corpus contra punições disciplinares militares; para o STF, o HC pode discutir os pressupostos de legalidade da punição, mas não o mérito.",
        pista: "As patentes, com prerrogativas, direitos e deveres, são conferidas pelo Presidente e asseguradas aos oficiais da ativa, da reserva ou reformados. A proibição de greve e de sindicalização é das regras mais cobradas.",
      },
      {
        termo: "Militar em cargo civil",
        faz: "Militar da ativa que toma posse em cargo ou emprego público civil permanente é transferido para a reserva. Se o cargo, emprego ou função civil for temporário e não eletivo (mesmo na administração indireta), fica agregado ao seu quadro: só é promovido por antiguidade e, depois de 2 anos de afastamento, contínuos ou não, vai para a reserva.",
        pista: "Exceção (EC 77/2014): militar da área de saúde pode acumular com outro cargo ou emprego privativo de profissional de saúde (art. 37, XVI, c), com compatibilidade de horários e prevalência da atividade militar.",
      },
      {
        termo: "Militar candidato",
        faz: "Na ativa, o militar não pode ser filiado a partido, mas pode ser candidato (art. 14, § 8º). Com menos de 10 anos de serviço, deve afastar-se da atividade. Com mais de 10 anos, é agregado pela autoridade superior e, se eleito, passa automaticamente para a inatividade no ato da diplomação.",
        pista: "Pegadinha: errado dizer que o militar da ativa pode se filiar depois de 10 anos de serviço.",
      },
      {
        termo: "Perda do posto e da patente",
        faz: "O oficial só perde o posto e a patente se for julgado indigno do oficialato ou com ele incompatível, por decisão de tribunal militar de caráter permanente, em tempo de paz, ou de tribunal especial, em tempo de guerra.",
        pista: "O oficial condenado, na justiça comum ou militar, a pena privativa de liberdade superior a 2 anos, por sentença transitada em julgado, é submetido a esse julgamento.",
      },
      {
        termo: "Direitos dos militares",
        faz: "Do art. 7º, os militares têm: 13º salário, salário-família, férias anuais remuneradas com 1/3 a mais, licença à gestante, licença-paternidade e assistência gratuita aos filhos e dependentes até 5 anos em creches e pré-escolas. Do art. 37: teto remuneratório; proibição de vincular ou equiparar a remuneração; proibição de somar acréscimos para calcular acréscimos futuros; irredutibilidade; acumulação de cargos de saúde.",
        pista: "Súmula Vinculante 6: não viola a CF remuneração inferior ao salário mínimo para as praças que prestam serviço militar inicial. A lei dispõe sobre ingresso, limites de idade, estabilidade, inatividade, direitos, deveres e remuneração dos militares (art. 142, § 3º, X).",
      },
      {
        termo: "Serviço militar",
        faz: "É obrigatório, nos termos da lei (art. 143). Em tempo de paz, quem, depois de alistado, alegar imperativo de consciência (crença religiosa ou convicção filosófica ou política) recebe das Forças Armadas um serviço alternativo, para não exercer atividades essencialmente militares.",
        pista: "Mulheres e eclesiásticos ficam isentos do serviço militar obrigatório em tempo de paz, mas se sujeitam a outros encargos que a lei atribuir.",
      },
      {
        parte: "9. Segurança pública e cooperação federativa",
        termo: "Segurança pública",
        faz: "Art. 144, com a redação da EC 142/2026: é dever do Estado, direito e responsabilidade de todos, exercida em regime de cooperação federativa, para preservar a ordem pública e a incolumidade das pessoas e do patrimônio, por meio da atuação integrada e descentralizada dos órgãos do artigo. A doutrina divide a polícia em: administrativa (preventiva ou ostensiva), que evita o crime; e judiciária (de investigação), que atua depois do crime.",
        pista: "O que a emenda somou ao caput: cooperação federativa e atuação integrada e descentralizada. Para o STF (HC 68.928), o policiamento naval é atividade secundária e meramente administrativa da Marinha, sem natureza militar.",
      },
      {
        termo: "Cooperação federativa",
        faz: "Lei 11.473/2007: a União pode firmar convênio com Estados e DF para atividades imprescindíveis à ordem pública (ex.: em greves da polícia estadual), com operações conjuntas, repasse de recursos e capacitação; e, pelo Ministério da Justiça, ceder servidores federais de cargos semelhantes, em caráter emergencial e provisório, sem ônus. Lei 13.675/2018: criou a Política Nacional de Segurança Pública e Defesa Social (PNSPDS) e o Sistema Único de Segurança Pública (SUSP), para atuação conjunta e integrada de União, Estados, DF e Municípios.",
        pista: "Força Nacional de Segurança Pública (Decreto 5.289/2004): programa de cooperação ao qual os Estados aderem voluntariamente. Atua em qualquer parte do território, a pedido expresso de Governador ou de Ministro de Estado; o emprego é episódico e planejado, e o Ministro da Justiça decide a oportunidade. É formada por policiais federais e de órgãos estaduais treinados pelo Ministério da Justiça.",
      },
      {
        termo: "SUSP na Constituição (art. 144-A)",
        faz: "A EC 142/2026 levou o SUSP, que já existia na Lei 13.675/2018, para dentro da CF. Diretrizes: I) força-tarefa entre governos ou instituições, com participação possível do Ministério Público; II) sistemas que conversam entre si (interoperabilidade); III) compartilhamento de informações; IV) atuação articulada entre órgãos federais, distritais, estaduais e municipais na troca de provas e informações.",
        pista: "Os atos dos integrantes de força-tarefa valem em todo o território de sua atuação. Cargos de segurança pública e de inteligência pedem requisitos especiais, como pesquisa social e exame psicológico. O registro e o funcionamento do sistema ficam para a lei.",
      },
      {
        termo: "Quem legisla e quem provê",
        faz: "Depois da EC 142/2026: segurança pública e defesa social é matéria de competência concorrente (art. 24, XVII). Também é concorrente legislar sobre forças-tarefa e sobre organização, garantias, direitos e deveres das polícias e das guardas municipais (XVIII e XIX). É competência comum prover os meios para a segurança pública, criar os conselhos e fazer as políticas e os planos (art. 23, XIII a XV). Segue privativo da União legislar sobre a competência da PF e da PRF (art. 22, XXII).",
        pista: "Não confunda: competência da PF e da PRF = privativa da União; segurança pública em geral = concorrente; meios, conselhos e planos = comum.",
      },
      {
        termo: "Fundos, corregedorias e ouvidorias",
        faz: "Art. 144, §§ 11 a 14: a União institui o Fundo Nacional de Segurança Pública e o Fundo Penitenciário Nacional e repassa 50% de cada um aos Estados e ao DF, como transferência obrigatória, sem precisar de convênio. A responsabilidade funcional dos policiais é apurada pelas corregedorias, com autonomia. As ouvidorias, também autônomas, cuidam da transparência e do controle social.",
        pista: "A transferência obrigatória vai para Estados e DF: os Municípios não estão no § 12. No fundo penitenciário, os 50% excluem as despesas do órgão executivo da política penitenciária nacional.",
      },
      {
        termo: "STF: políticas públicas e taxa",
        faz: "O Judiciário pode determinar que o Estado omisso implemente políticas públicas de segurança previstas na CF, sem violar a separação dos Poderes.",
        pista: "É inconstitucional cobrar taxa de segurança para eventos: segurança pública é serviço geral e indivisível, devido a todos e custeado por impostos.",
      },
      {
        parte: "10. Rol e regras comuns do art. 144",
        termo: "Órgãos do art. 144",
        faz: "I) Polícia Federal; II) Polícia Rodoviária Federal; III) revogado (era a Polícia Ferroviária Federal); IV) polícias civis; V) polícias militares e corpos de bombeiros militares; VI) polícias penais federal, estaduais e distrital (EC 104/2019); VII) polícias municipais (EC 142/2026).",
        pista: "Guardas municipais e agentes de trânsito aparecem em parágrafos (§§ 8º e 10), e não nos incisos. Tema controverso: em 2020 (ADI 2.575), o STF disse que o rol é taxativo e vincula Estados e DF; em 2021 (ADI 6.621), admitiu polícia científica estadual autônoma. Prova feita antes de dezembro de 2026 ainda traz a Polícia Ferroviária Federal.",
      },
      {
        termo: "Regras comuns das carreiras policiais",
        faz: "Art. 144, § 9º: a remuneração dos policiais é fixada por subsídio (parcela única, art. 39, § 4º). Para o STF (Tema 541), a greve é vedada, sob qualquer forma, aos policiais civis e a todos os servidores que atuam diretamente na segurança pública.",
        pista: "Para o STF, é legítimo exigir idoneidade moral para ingresso nas carreiras de segurança pública: quem responde ou respondeu a processo criminal pode ter a conduta avaliada, por cautela com a moralidade, sem que se discuta culpa ou inocência.",
      },
      {
        termo: "Competências comuns das polícias",
        faz: "Art. 144, § 15 (EC 142/2026). São de todos os órgãos de segurança pública, na forma da lei: I) mandar o registro das infrações de menor potencial ofensivo direto ao Judiciário, por sistema eletrônico integrado; II) levar o preso em flagrante ou por mandado à autoridade de polícia judiciária; III) levar à autoridade quem descumpre medida cautelar penal, protetiva, disciplinar ou socioeducativa, ou comete falta grave.",
        pista: "O registro direto ao Judiciário não impede a prisão em flagrante nem a apuração pela polícia judiciária. Ele vale só para infração de menor potencial ofensivo.",
      },
      {
        parte: "11. Polícias da União",
        termo: "Órgãos federais",
        faz: "PF: polícia judiciária da União. PRF: policiamento ostensivo das rodovias, ferrovias e hidrovias federais. A PF, órgão permanente, organizado e mantido pela União e estruturado em carreira, destina-se a: a) apurar infrações penais contra a ordem política e social ou contra bens, serviços e interesses da União, inclusive o meio ambiente, suas autarquias e empresas públicas, e infrações de repercussão interestadual ou internacional que exijam repressão uniforme, como as de organizações criminosas e milícias privadas; b) prevenir e reprimir o tráfico de drogas, o contrabando e o descaminho; c) exercer as funções de polícia marítima, aeroportuária e de fronteiras; d) exercer, com exclusividade, as funções de polícia judiciária da União.",
        pista: "Pegadinhas: a PF não apura infração contra sociedade de economia mista; e não basta a repercussão interestadual ou internacional, é preciso exigir repressão uniforme. A exclusividade não impede a investigação do Ministério Público: só dá à PF a primazia entre as polícias da União.",
      },
      {
        termo: "PRF: o novo § 2º",
        faz: "Art. 144, § 2º, com a redação da EC 142/2026: a Polícia Rodoviária Federal, órgão permanente, organizado e mantido pela União e estruturado em carreira, destina-se, na forma da lei, a exercer o policiamento ostensivo das rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas.",
        pista: "Mudou a palavra e o alcance: saiu “patrulhamento ostensivo das rodovias federais”, entrou “policiamento ostensivo” de três vias: rodovias, ferrovias e hidrovias. Policiamento ostensivo é polícia administrativa (preventiva). A PRF não é polícia judiciária.",
      },
      {
        termo: "PRF: emprego especial (§ 2º-A)",
        faz: "A União pode autorizar ou determinar o emprego da PRF, nos termos da lei, para: I) policiamento ostensivo na proteção de bens, serviços e instalações federais e dos de interesse da União; II) auxílio aos órgãos de segurança estaduais ou distritais; III) cooperação com os órgãos do SUSP em calamidade pública ou desastre.",
        pista: "O detalhe que a banca troca: o auxílio aos Estados e ao DF depende de requerimento do Governador. Bens sob administração militar ficam fora do inciso I.",
      },
      {
        termo: "Fim da Polícia Ferroviária Federal",
        faz: "A EC 142/2026 revogou o inciso III e o § 3º do art. 144. O policiamento das ferrovias federais passou para a PRF. Os profissionais de segurança ferroviária serão transferidos para quadros da PRF, na forma da lei.",
        pista: "A transferência não é forçada: a emenda garante o direito de optar pelo cargo ou pela função atual (art. 3º).",
      },
      {
        parte: "12. Polícias dos Estados",
        termo: "Órgãos estaduais",
        faz: "Polícia civil investiga, polícia militar faz o ostensivo, bombeiros cuidam da defesa civil, polícia penal guarda os presídios. São organizadas e mantidas pelos Estados, mas seguem normas gerais da União sobre organização, efetivos, material bélico, garantias, convocação e mobilização das polícias militares e dos bombeiros militares (art. 22, XXI).",
        pista: "No DF, a União organiza e mantém. Polícias militares e bombeiros militares são forças auxiliares e reserva do Exército e, com as polícias civis, as polícias penais e os órgãos do sistema socioeducativo, subordinam-se aos Governadores dos Estados, do DF e dos Territórios.",
      },
      {
        termo: "Polícia civil",
        faz: "Dirigida por delegado de polícia de carreira. Cabem a ela, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares. Crimes comuns praticados por militares, estranhos à atividade militar, são apurados pela polícia civil.",
        pista: "O Estado pode dar autonomia ao instituto de criminalística (perícia) ou integrá-lo a outro órgão: não é obrigado a subordiná-lo à polícia civil. É inconstitucional norma estadual que dê independência funcional a delegados ou chame a polícia civil de função essencial à justiça: ela é subordinada ao Governador. Dar autonomia funcional, administrativa ou financeira a órgão não previsto na CF viola a separação dos Poderes.",
      },
      {
        termo: "Polícia militar e bombeiros",
        faz: "Polícia militar: polícia ostensiva e preservação da ordem pública (polícia administrativa). Corpo de bombeiros militar: além das atribuições da lei, execução das atividades de defesa civil.",
        pista: "Militares são os integrantes das Forças Armadas (nacionais, organizadas no nível federal) e os das forças auxiliares e reserva do Exército (PM e bombeiros, organizados no nível estadual, distrital ou dos Territórios). Mesmo sem ser polícia judiciária, a PM pode prender em flagrante e participar de busca e apreensão determinada por ordem judicial.",
      },
      {
        parte: "13. Polícias do DF e polícias penais",
        termo: "Polícias do DF",
        faz: "As polícias civil, penal e militar e o corpo de bombeiros militar do DF são organizados e mantidos pela União (art. 21, XIV). Lei federal dispõe sobre sua utilização pelo Governo do DF (art. 32, § 4º). Por isso, os integrantes têm regime jurídico híbrido.",
        pista: "Súmula Vinculante 39: compete privativamente à União legislar sobre vencimentos dos membros das polícias civil e militar e do corpo de bombeiros militar do DF.",
      },
      {
        termo: "Polícias penais",
        faz: "A EC 104/2019 incluiu no art. 144 as polícias penais federal, estaduais e distrital, e transformou a carreira de agente penitenciário em carreira policial. Art. 144, § 5º-A, com a redação da EC 142/2026: são órgãos de natureza civil, estruturados em carreiras, vinculados ao órgão administrador do sistema penal do seu ente, e cuidam da custódia, da ordem e disciplina e da segurança dos estabelecimentos penais.",
        pista: "Nos Estados e no DF, subordinam-se ao Governador; a polícia penal do DF é organizada e mantida pela União. Os cargos só se preenchem por concurso público ou pela transformação dos cargos de agentes penitenciários e equivalentes: acaba o uso de agentes temporários.",
      },
      {
        termo: "Sistema de Políticas Penais e socioeducativo",
        faz: "Art. 144-B (EC 142/2026): conjunto de órgãos, instituições e políticas voltados à custódia, à ordem e à disciplina, à correição, à reeducação e à integração social dos apenados. Pela polícia penal, o Executivo de cada ente: aloca e transfere presos; exerce a polícia administrativa na execução penal; executa o regime disciplinar e aplica sanções administrativas; organiza visitas e atendimento jurídico e escolar; opera tecnologias de segurança.",
        pista: "Art. 144, § 5º-B: aos órgãos do sistema socioeducativo dos Estados e do DF cabem a segurança e a gestão das unidades socioeducativas. Eles se subordinam ao Governador, mas não são polícia e não estão nos incisos do art. 144.",
      },
      {
        parte: "14. Guardas, polícias municipais e segurança viária",
        termo: "Guardas municipais",
        faz: "Protegem bens, serviços e instalações do Município. O STF admite ações de segurança urbana, mas nunca investigação. Art. 144, § 8º: os Municípios poderão constituir guardas municipais, conforme dispuser a lei (basta lei ordinária, não precisa de lei complementar). Para o STF (Tema 656), é constitucional que façam ações de segurança urbana, inclusive policiamento ostensivo e comunitário, respeitando os demais órgãos do art. 144, sem nenhuma atividade de polícia judiciária e sob controle externo do Ministério Público.",
        pista: "Natureza polêmica: as guardas não estão nos incisos do art. 144 (quem entrou no inciso VII foi a polícia municipal). O STF já disse que exercem segurança pública e por isso não têm direito de greve; depois, negou a elas aposentadoria especial por risco, dizendo que não integram os órgãos de segurança; e, em 2023 (ADPF 995), afirmou que são órgão de segurança pública e integram o SUSP. Podem exercer poder de polícia de trânsito e aplicar multas, e o Município pode exigir regras de asseio (ex.: barba feita). As leis municipais seguem normas gerais do Congresso.",
      },
      {
        termo: "Polícias municipais",
        faz: "Art. 144, VII e § 8º-A (EC 142/2026): os Municípios poderão constituir polícia municipal, de natureza civil e organizada em carreira, para policiamento ostensivo e comunitário. O conselho estadual de segurança pública faz a acreditação periódica. O Município precisa: ter receita própria compatível; cumprir a lei das guardas, se já tiver guarda; formar o pessoal nos parâmetros nacionais; e ter feito a pactuação que integra o policiamento.",
        pista: "Três limites: não pode haver, no mesmo Município, dois órgãos com atribuições sobrepostas; guardas e polícias municipais sofrem controle externo do Ministério Público (§ 8º-B); e o quadro só se preenche por concurso público ou pela transformação dos cargos das guardas que já cumprirem o § 8º-A. É faculdade (“poderão”), e não dever.",
      },
      {
        termo: "Segurança viária",
        faz: "Art. 144, § 10 (EC 82/2014): a segurança viária, exercida para preservar a ordem pública e a incolumidade das pessoas e do seu patrimônio nas vias públicas: I) compreende educação, engenharia e fiscalização de trânsito, além de outras atividades previstas em lei, que assegurem ao cidadão o direito à mobilidade urbana eficiente; II) compete, nos Estados, no DF e nos Municípios, aos órgãos ou entidades executivos e seus agentes de trânsito, estruturados em carreira, na forma da lei.",
        pista: "A emenda deu status constitucional à carreira de agente de trânsito. O objetivo é reduzir acidentes e mortes: por isso, além da fiscalização, entram a educação e a engenharia (prevenção, não só punição).",
      },
    ],
    cuidado:
      "A CF não pode ser emendada na vigência do estado de defesa ou de sítio. Outras pegadinhas: estado de defesa em locais restritos, 30 dias + uma prorrogação, aprovado depois pelo Congresso em 24 horas; estado de sítio com autorização prévia do Congresso Nacional (não só do Senado), por maioria absoluta, prorrogável várias vezes por até 30 dias, ou enquanto durar a guerra; os Conselhos são ouvidos antes, mas não vinculam; no estado de defesa, prisão pelo executor, até 10 dias sem juiz, nunca incomunicável; no sítio por comoção, só as medidas do art. 139; imunidades parlamentares só caem por 2/3 da Casa; Judiciário controla a legalidade, não o mérito; Forças Armadas não são poder moderador; garantia da lei e da ordem depende de iniciativa de um dos Poderes; militar: sem greve, sindicato ou filiação na ativa, mas pode ser candidato; HC contra punição disciplinar só quanto à legalidade; PF não apura crime contra sociedade de economia mista e exige repressão uniforme; PRF faz policiamento ostensivo das rodovias, ferrovias e hidrovias federais (EC 142/2026), e só auxilia Estado ou DF quando o Governador requer; a Polícia Ferroviária Federal saiu do art. 144 e a polícia municipal entrou; polícia civil não apura crime militar; polícias do DF são organizadas e mantidas pela União; greve vedada a quem atua na segurança pública; guarda municipal por lei ordinária, sem polícia judiciária.",
  },
  questoes: [
    {
      topico: "Estados de exceção",
      subassunto: "Estado de defesa",
      dificuldade: 4,
      raciocinio:
        "Local determinado e calamidade apontam para um regime.",
      enunciado:
        "Uma calamidade de grandes proporções atingiu uma região e ameaça a ordem pública ali. Para adotar a medida adequada, o Presidente da República deve",
      alternativas: [
        "pedir antes ao Congresso autorização para decretar o estado de sítio",
        "decretar o estado de sítio e informar o Congresso em dez dias",
        "ouvir o Senado Federal e decretar a intervenção federal",
        "ouvir os Conselhos, decretar estado de defesa e remeter o ato ao Congresso",
        "decretar o estado de defesa só depois da aprovação do Congresso por dois terços",
      ],
      correta: 3,
      explicacao:
        "O art. 136 prevê estado de defesa em locais restritos, inclusive por calamidade na natureza, depois de ouvidos os Conselhos. Decretado, o ato vai em 24 horas ao Congresso, que decide por maioria absoluta (§ 4º).",
      explicacaoErradas:
        "“Estado de sítio” não é a resposta para uma crise local por calamidade. “Intervenção federal” recai sobre ente federado e não nasce de consulta ao Senado. “Só depois da aprovação” e “dois terços” trocam o momento e o quórum.",
      pegadinha:
        "Na defesa, o controle do Congresso vem depois do decreto. No sítio, vem antes.",
      conhecimento:
        "Se o Congresso rejeitar o decreto, o estado de defesa cessa de imediato (art. 136, § 7º).",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Prazo do estado de defesa",
      dificuldade: 4,
      raciocinio:
        "Só existe uma prorrogação.",
      enunciado:
        "O estado de defesa durou 30 dias e foi prorrogado por mais 30. A crise continuou e as medidas se mostraram ineficazes. A saída prevista na CF é",
      alternativas: [
        "uma segunda prorrogação, por mais trinta dias, com aval do Congresso",
        "o pedido de autorização para decretar o estado de sítio",
        "um novo estado de defesa, com a inclusão de outra área",
        "o uso das Forças Armadas sem nenhuma autorização",
        "a prorrogação do estado de defesa até o fim da crise",
      ],
      correta: 1,
      explicacao:
        "O estado de defesa vai até trinta dias, com uma prorrogação (art. 136, § 2º). Se as medidas forem ineficazes, a CF prevê o estado de sítio (art. 137, I), que depende de autorização do Congresso.",
      explicacaoErradas:
        "“Segunda prorrogação” e “até o fim da crise” contrariam o § 2º. “Novo estado de defesa” contorna o limite. “Sem nenhuma autorização” não é saída prevista para esse caso.",
      pegadinha:
        "O sítio por comoção pode ser prorrogado várias vezes, sempre por até 30 dias. A defesa, só uma vez.",
      conhecimento:
        "O pedido de autorização vem com os motivos determinantes, e o Congresso decide por maioria absoluta.",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Prisão no estado de defesa",
      dificuldade: 5,
      raciocinio:
        "Veja quem prende, a quem comunica e por quanto tempo.",
      enunciado:
        "No estado de defesa, o executor da medida prendeu uma pessoa por crime contra o Estado, sem ordem judicial, e comunicou o fato ao juiz. Sobre essa prisão,",
      alternativas: [
        "é nula, pois nenhuma prisão sem ordem judicial é admitida no estado de defesa",
        "pode durar todo o período do estado de defesa, se o juiz não a relaxar",
        "pode manter o preso incomunicável por dez dias, por razões de segurança",
        "cabe ao Ministério Público relaxá-la, e não ao juiz, enquanto durar a medida",
        "é válida, e só passa de dez dias com autorização do Poder Judiciário",
      ],
      correta: 4,
      explicacao:
        "O art. 136, § 3º, permite a prisão determinada pelo executor, com comunicação imediata ao juiz, que a relaxará se não for legal. A prisão não passa de dez dias, salvo autorização do Judiciário, e o preso não fica incomunicável.",
      explicacaoErradas:
        "“Nenhuma prisão sem ordem judicial” ignora o inciso I. “Todo o período” contraria o inciso III. “Incomunicável” é vedado pelo inciso IV. “Ministério Público” não é quem relaxa a prisão.",
      pegadinha:
        "A incomunicabilidade é vedada mesmo no estado de defesa.",
      conhecimento:
        "A comunicação ao juiz vem com declaração do estado físico e mental do detido.",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Autorização do sítio",
      dificuldade: 5,
      raciocinio:
        "Compare o momento do controle nos dois regimes.",
      enunciado:
        "Uma comoção grave de repercussão nacional ocorreu durante o recesso parlamentar, e o Presidente, depois de ouvir os Conselhos, quer adotar o estado de sítio. Nesse caso,",
      alternativas: [
        "pede autorização, e o Congresso é convocado para reunir-se em cinco dias",
        "decreta o sítio de imediato, e o Congresso o aprecia ao voltar do recesso, em dez dias",
        "decreta o sítio de imediato, pois o recesso dispensa a autorização do Congresso",
        "pede autorização à Comissão Representativa, que decide por dois terços",
        "pede autorização ao Senado, que decide por maioria simples dos presentes",
      ],
      correta: 0,
      explicacao:
        "O sítio depende de autorização prévia do Congresso, por maioria absoluta (art. 137). Se pedida no recesso, o Presidente do Senado convoca o Congresso, de imediato, para se reunir em cinco dias (art. 138, § 2º).",
      explicacaoErradas:
        "“Decreta o sítio de imediato” descreve o caminho da defesa ou dispensa o controle prévio. “Comissão Representativa” e “Senado” trocam o órgão. “Dois terços” e “maioria simples” trocam o quórum.",
      pegadinha:
        "Mesmo com a autorização do Congresso, o Presidente não é obrigado a decretar.",
      conhecimento:
        "O Congresso permanece em funcionamento até o término das medidas coercitivas (art. 138, § 3º).",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Medidas no estado de sítio",
      dificuldade: 5,
      raciocinio:
        "No sítio por comoção, o rol do art. 139 é o limite.",
      enunciado:
        "Durante estado de sítio decretado por comoção grave de repercussão nacional, o executor adotou medidas contra pessoas. Está de acordo com o art. 139 da CF",
      alternativas: [
        "a detenção de suspeitos no presídio comum de sua cidade",
        "a censura do discurso de parlamentar liberado pela Mesa da Casa",
        "a busca e apreensão em domicílio e a requisição de bens",
        "a aplicação da pena de morte aos autores de saques",
        "a proibição de qualquer pessoa sair do território nacional",
      ],
      correta: 2,
      explicacao:
        "O art. 139 lista as medidas contra as pessoas. Entre elas estão a busca e apreensão em domicílio (V) e a requisição de bens (VII).",
      explicacaoErradas:
        "“Presídio comum” contraria o inciso II: o edifício não pode ser destinado a acusados ou condenados por crimes comuns. “Discurso de parlamentar” liberado pela Mesa está fora das restrições. “Pena de morte” só cabe em guerra declarada. “Sair do território” não está no rol.",
      pegadinha:
        "No sítio por guerra, a CF não traz esse rol fechado.",
      conhecimento:
        "No sítio por comoção cabem restrições à liberdade de imprensa, na forma da lei (art. 139, III).",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Imunidades no sítio",
      dificuldade: 5,
      raciocinio:
        "Regra e exceção do art. 53, § 8º.",
      enunciado:
        "No estado de sítio, um Senador praticou, em comício fora do Congresso, atos incompatíveis com a execução da medida. Sobre as imunidades dele,",
      alternativas: [
        "ficam suspensas de forma automática desde o decreto do estado de sítio",
        "só o STF pode suspendê-las, a pedido do Procurador-Geral",
        "não podem ser suspensas em nenhuma hipótese na vigência da medida",
        "podem ser suspensas por dois terços do Senado, por causa desses atos",
        "podem ser suspensas por maioria absoluta do Congresso Nacional",
      ],
      correta: 3,
      explicacao:
        "O art. 53, § 8º, mantém as imunidades no sítio. Elas só podem ser suspensas pelo voto de dois terços dos membros da Casa, por atos fora do recinto do Congresso que sejam incompatíveis com a medida.",
      explicacaoErradas:
        "“De forma automática” contraria a regra de que as imunidades subsistem. “Só o STF” troca o órgão. “Em nenhuma hipótese” esquece a exceção. “Maioria absoluta do Congresso” erra o quórum e o órgão.",
      pegadinha:
        "A exceção é só para atos fora do recinto do Congresso.",
      conhecimento:
        "O art. 53, § 8º, trata só do estado de sítio, e não do estado de defesa.",
    },
    {
      topico: "Estados de exceção",
      subassunto: "Controle das medidas",
      dificuldade: 5,
      raciocinio:
        "Terminar a medida não apaga o que foi feito de errado.",
      enunciado:
        "Terminado o estado de defesa, uma pessoa alegou que sofreu abuso de um agente durante a medida. Sobre o controle desses regimes,",
      alternativas: [
        "o agente responde pelo ilícito, mesmo depois do fim da medida",
        "a responsabilidade do agente termina com o fim da medida",
        "o Judiciário pode rever a conveniência política do decreto",
        "o relatório final do Presidente dispensa o nome dos atingidos",
        "o Judiciário não pode examinar atos praticados durante a medida",
      ],
      correta: 0,
      explicacao:
        "Cessada a medida, cessam seus efeitos, sem prejuízo da responsabilidade por ilícitos dos executores ou agentes (art. 141). O juiz pode examinar a legalidade dos atos, mas não a conveniência do decreto.",
      explicacaoErradas:
        "“Termina com o fim da medida” contraria o art. 141. “Conveniência política” é juízo do Presidente e do Congresso. “Dispensa o nome” contraria a relação nominal do parágrafo único. “Não pode examinar” afasta o controle de legalidade.",
      pegadinha:
        "O controle político tem três momentos: antes ou logo depois do decreto, durante e depois da medida.",
      conhecimento:
        "A Comissão do art. 140 tem cinco membros, designados pela Mesa do Congresso depois de ouvidos os líderes partidários.",
    },
    {
      topico: "Forças Armadas",
      subassunto: "Missão constitucional",
      dificuldade: 5,
      raciocinio:
        "Autoridade suprema não é o mesmo que poder acima dos Poderes.",
      enunciado:
        "Em uma crise entre o Executivo e o STF, um grupo sustentou que as Forças Armadas poderiam arbitrar o conflito com base no art. 142. Sobre o tema,",
      alternativas: [
        "o art. 142 dá às Forças Armadas o poder moderador entre os Poderes",
        "as Forças Armadas só agem na lei e na ordem por ordem do Congresso",
        "só o Presidente pode pedir o emprego na garantia da lei e da ordem",
        "as Forças Armadas podem decidir o conflito se dois Poderes concordarem",
        "o STF rejeita esse poder, e o emprego pode partir de qualquer Poder",
      ],
      correta: 4,
      explicacao:
        "Na ADI 6.457, o STF afastou a ideia de poder moderador das Forças Armadas. O art. 142 prevê a garantia dos poderes e, por iniciativa de qualquer destes, da lei e da ordem.",
      explicacaoErradas:
        "“Poder moderador” foi rejeitado pelo STF. “Por ordem do Congresso” e “só o Presidente” limitam a iniciativa, que é de qualquer Poder. “Se dois Poderes concordarem” cria regra sem base.",
      pegadinha:
        "O Presidente é a autoridade suprema das Forças Armadas, o que não as coloca acima dos Poderes.",
      conhecimento:
        "As normas gerais de organização, preparo e emprego das Forças Armadas vêm de lei complementar (art. 142, § 1º).",
    },
    {
      topico: "Forças Armadas",
      subassunto: "Punição disciplinar",
      dificuldade: 5,
      raciocinio:
        "Separe o mérito da punição da legalidade dela.",
      enunciado:
        "Um militar recebeu punição disciplinar de prisão e alega que a autoridade não tinha competência para aplicá-la. Ele quer impetrar habeas corpus. Segundo o STF,",
      alternativas: [
        "não cabe em nenhum caso, pois o art. 142, § 2º, é absoluto",
        "cabe para discutir a legalidade, mas não o mérito da punição",
        "cabe também para rediscutir o mérito da punição aplicada",
        "cabe só depois do esgotamento da via administrativa militar",
        "não cabe, e a via adequada é só o mandado de injunção",
      ],
      correta: 1,
      explicacao:
        "O art. 142, § 2º, veda habeas corpus quanto às punições disciplinares militares. O STF lê a regra como vedação ao exame do mérito. Pressupostos de legalidade, como a competência e a pena cabível, podem ser examinados.",
      explicacaoErradas:
        "“É absoluto” ignora a leitura do STF. “Rediscutir o mérito” é o que a CF proíbe. “Esgotamento da via administrativa” não é exigido. “Mandado de injunção” não protege a liberdade de locomoção.",
      pegadinha:
        "A vedação alcança o mérito, e não os pressupostos de legalidade.",
      conhecimento:
        "O art. 5º, LXI, admite prisão sem flagrante e sem ordem judicial nos casos de transgressão militar.",
    },
    {
      topico: "Forças Armadas",
      subassunto: "Regime dos militares",
      dificuldade: 5,
      raciocinio:
        "Pena maior que dois anos leva a um julgamento próprio.",
      enunciado:
        "Um oficial do Exército foi condenado na justiça comum, com trânsito em julgado, a três anos de prisão. Sobre o posto e a patente dele, a CF prevê que",
      alternativas: [
        "a perda é automática, como efeito da condenação na justiça comum",
        "a perda depende de ato do Presidente, que confere as patentes",
        "a perda exige decisão de tribunal militar de caráter permanente",
        "a perda só ocorre se o crime tiver relação com a atividade militar",
        "a perda não ocorre, pois a pena deveria passar de quatro anos",
      ],
      correta: 2,
      explicacao:
        "O oficial condenado a pena privativa de liberdade superior a dois anos, com trânsito em julgado, passa pelo julgamento do inciso VI: em tempo de paz, tribunal militar de caráter permanente (art. 142, § 3º, VI e VII).",
      explicacaoErradas:
        "“Automática” contraria o inciso VII. “Ato do Presidente” confunde conferir patente com perdê-la. “Relação com a atividade militar” não é exigida: vale a condenação na justiça comum ou militar. “Quatro anos” erra o limite.",
      pegadinha:
        "Em tempo de guerra, o julgamento é de tribunal especial.",
      conhecimento:
        "Ao militar são proibidas a sindicalização e a greve (art. 142, § 3º, IV).",
    },
    {
      topico: "Segurança pública",
      subassunto: "PRF e PF",
      dificuldade: 4,
      raciocinio:
        "Patrulhar é uma função. Investigar para a Justiça é outra.",
      enunciado:
        "Em patrulha numa rodovia federal, a PRF encontrou uma carga de contrabando. Sobre as funções ligadas a esse fato, segundo o art. 144 da CF,",
      alternativas: [
        "a PRF conduz o inquérito, pois o fato ocorreu em rodovia federal",
        "a PRF exerce a função de polícia judiciária da União nas rodovias",
        "a polícia civil investiga com exclusividade todo crime em rodovia",
        "a PRF faz o policiamento ostensivo, e a PF é a polícia judiciária da União",
        "a PF faz o policiamento ostensivo das rodovias e das ferrovias federais",
      ],
      correta: 3,
      explicacao:
        "A PRF se destina, na forma da lei, ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais (art. 144, § 2º). A PF exerce com exclusividade as funções de polícia judiciária da União e reprime o contrabando (§ 1º, II e IV).",
      explicacaoErradas:
        "“Conduz o inquérito” e “polícia judiciária da União nas rodovias” dão à PRF função que é da PF. “Polícia civil” não tem exclusividade e ressalva a competência da União. “A PF faz o policiamento ostensivo” troca o órgão: rodovias, ferrovias e hidrovias federais são da PRF desde a EC 142/2026.",
      pegadinha:
        "A prevenção e a repressão do contrabando pela PF não excluem a ação de outros órgãos em suas áreas.",
      conhecimento:
        "A PRF é órgão permanente, organizado e mantido pela União e estruturado em carreira.",
    },
    {
      topico: "Segurança pública",
      subassunto: "Polícias estaduais e do DF",
      dificuldade: 5,
      raciocinio:
        "Quem subordina é uma pergunta. Quem organiza e mantém é outra.",
      enunciado:
        "A EC 104/2019 incluiu as polícias penais no art. 144. Sobre a polícia penal do Distrito Federal e as demais polícias locais, segundo a CF,",
      alternativas: [
        "a União a organiza e mantém, e ela se subordina ao Governador do DF",
        "o DF a organiza e mantém, e ela se subordina ao Presidente da República",
        "ela cuida da segurança dos presídios e da apuração de crimes comuns",
        "a União a organiza e mantém, e ela se subordina ao Ministro da Justiça",
        "ela integra as forças auxiliares e a reserva do Exército brasileiro",
      ],
      correta: 0,
      explicacao:
        "Cabe à União organizar e manter a polícia penal do DF (art. 21, XIV). O art. 144, § 6º, subordina as polícias penais estaduais e distrital aos Governadores.",
      explicacaoErradas:
        "“O DF a organiza” contraria o art. 21, XIV. “Presidente da República” e “Ministro da Justiça” erram a subordinação. “Apuração de crimes comuns” é da polícia civil. “Forças auxiliares” são as polícias militares e os bombeiros.",
      pegadinha:
        "A manutenção pela União não tira a subordinação ao Governador do DF.",
      conhecimento:
        "A polícia penal cuida da custódia, da ordem e disciplina e da segurança dos estabelecimentos penais (art. 144, § 5º-A).",
    },
    {
      topico: "Segurança pública",
      subassunto: "Guardas e segurança viária",
      dificuldade: 5,
      raciocinio:
        "O STF ampliou a atuação das guardas, com um limite claro.",
      enunciado:
        "Uma lei municipal autorizou a guarda a fazer policiamento comunitário e a conduzir investigações criminais. Segundo o STF, essa lei é",
      alternativas: [
        "válida em tudo, pois as guardas integram a segurança pública",
        "válida no policiamento comunitário e inválida nas investigações",
        "inválida em tudo, pois as guardas só protegem bens municipais",
        "válida em tudo, se a guarda for dirigida por um delegado de polícia",
        "inválida no policiamento e válida nas investigações sobre o Município",
      ],
      correta: 1,
      explicacao:
        "O STF admite ações de segurança urbana pelas guardas, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos órgãos do art. 144. Fica fora qualquer atividade de polícia judiciária.",
      explicacaoErradas:
        "“Válida em tudo” dá à guarda função de investigar. “Só protegem bens municipais” ignora a ADPF 995 e a tese de repercussão geral. “Delegado de polícia” não muda a conclusão. “Inválida no policiamento” inverte o resultado.",
      pegadinha:
        "A ampliação da atuação das guardas não vai até a investigação criminal.",
      conhecimento:
        "A segurança viária do art. 144, § 10, reúne educação, engenharia e fiscalização de trânsito.",
    },
  ],
};

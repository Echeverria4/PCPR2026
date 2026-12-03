import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-07",
  resumo: {
    ideia:
      "Rede social é uma estrutura de pessoas ou organizações ligadas por relações e interesses. A internet deu escala a isso, mas não criou a ideia. No fim, a aula traz sistemas de informação e BI. São 24 blocos: conceito e tipos de rede; recursos típicos e algoritmo; o que não é rede social; redes no governo e nas empresas; rede corporativa; Facebook: conceitos; Facebook: componentes; Instagram; X: conceitos; X: componentes; YouTube e vídeo; LinkedIn; TikTok; Snapchat, Flickr e Pinterest; redes que acabaram; WhatsApp e Telegram; notícia falsa, sentimento e reputação; web scraping; sistema: entrada, processamento e saída; dados, informação e papéis dos sistemas; tipos de sistemas de informação; modelagem analítica; BI e data warehouse; dashboard e tipos de dados.",
    itens: [
      {
        parte: "1. Conceito e tipos de rede",
        termo: "Conceito",
        faz: "Estrutura em que pessoas ou organizações se ligam por relações, valores e objetivos em comum. Já existia antes da internet: ela só deu escala.",
        pista: "Errado dizer que rede social nasceu com a internet.",
      },
      {
        termo: "Rede social on-line",
        faz: "Serviço, plataforma, aplicativo ou portal em que pessoas ou empresas criam perfis para se relacionar e compartilhar conteúdo.",
      },
      {
        termo: "Tipos de rede",
        faz: "De relacionamento (Facebook, Instagram, X), profissional (LinkedIn), comunitária (moradores de um bairro), política e militar.",
      },
      {
        termo: "Redes de entretenimento",
        faz: "O foco é consumir conteúdo, mais que conversar. YouTube para vídeos e Pinterest para imagens.",
      },
      {
        parte: "2. Recursos típicos e algoritmo",
        termo: "Avatar",
        faz: "Figura digital que representa o usuário na rede: foto, desenho ou boneco.",
      },
      {
        termo: "Perfil",
        faz: "Página com os dados que a pessoa escolhe mostrar. As redes vivem do compartilhamento de dados pessoais.",
      },
      {
        termo: "Síncrona e assíncrona",
        faz: "A rede tem os dois tipos de conversa. Síncrona: ao mesmo tempo, como chat e live. Assíncrona: cada um responde quando puder, como comentário e post.",
      },
      {
        termo: "Hashtag",
        faz: "Marca com # que agrupa publicações sobre um assunto. Clicar nela mostra tudo o que saiu sobre o tema.",
        pista: "A hashtag indexa assuntos. No X, ela alimenta os assuntos do momento.",
      },
      {
        termo: "Algoritmo do feed",
        faz: "Quem decide o que aparece no feed é o algoritmo da rede, e não o usuário. Ele escolhe com base no que a pessoa curte, vê e segue.",
      },
      {
        termo: "Meme",
        faz: "Conteúdo de humor que se espalha rápido. É típico da cultura da internet.",
      },
      {
        termo: "Tamanho de imagem",
        faz: "Não existe um tamanho padrão de imagem entre as redes. Cada uma tem suas medidas.",
      },
      {
        parte: "3. O que não é rede social",
        termo: "Não é rede social",
        faz: "Webmail (Gmail, Hotmail), videoconferência (Skype, NetMeeting, Hangouts), buscadores, BitTorrent, feed (formato que avisa conteúdo novo), assistentes de IA de conversa, Word, Excel, sistemas operacionais e antivírus.",
        pista: "O YouTube pode ser visto como rede social, porque os usuários interagem nele.",
      },
      {
        termo: "Privacidade",
        faz: "Ponto negativo das redes: a invasão de privacidade. Empresas acompanham o que as pessoas fazem para medir tendências de consumo.",
      },
      {
        termo: "Perfil fechado",
        faz: "Não é cofre. Quem vê a publicação pode copiar e repassar.",
      },
      {
        parte: "4. Redes no governo e nas empresas",
        termo: "Órgãos públicos",
        faz: "As redes servem muito bem a órgãos públicos: dão publicidade e transparência, em linha com a Lei de Acesso à Informação. Governos e polícias têm perfis com muitos seguidores.",
      },
      {
        termo: "Perfil institucional",
        faz: "É um produto de comunicação. O que se publica nele afeta a reputação da instituição.",
      },
      {
        termo: "Monitorar a rede",
        faz: "Acompanhar o que se diz sobre a instituição é tarefa normal da área de comunicação.",
      },
      {
        termo: "Manual de conduta",
        faz: "Empresas e órgãos criam manuais com regras de uso das redes para quem trabalha neles.",
      },
      {
        parte: "5. Rede corporativa",
        termo: "Rede corporativa",
        faz: "Rede privada que reúne colaboradores, fornecedores, clientes e parceiros de uma empresa. Melhora a comunicação e ajuda a gerir o conhecimento.",
        pista: "É privada, e não pública. Tem recursos de segurança e de backup.",
      },
      {
        termo: "Recursos da rede corporativa",
        faz: "Perfil, avatar, grupos, conversa síncrona e assíncrona, troca de documentos e integração com a nuvem. Abre no computador e no celular.",
      },
      {
        parte: "6. Facebook: conceitos",
        termo: "Facebook",
        faz: "A maior rede social, criada em 2004. É pública e gratuita. Cada post pode ser curtido, comentado e compartilhado.",
        pista: "É de uma empresa privada: não pertence a governo nenhum.",
      },
      {
        termo: "Rede de redes",
        faz: "Cada pessoa é um nó, e a rede liga amigos de amigos. A pessoa adiciona amigos e pode editar o que publicou.",
      },
      {
        termo: "Quem vê o post",
        faz: "Nas configurações de privacidade, a pessoa escolhe quem vê cada post: público, só amigos, ou pessoas e grupos escolhidos.",
      },
      {
        termo: "Linha do Tempo",
        faz: "Mostra, por data, os posts da pessoa e os posts em que ela foi marcada.",
      },
      {
        termo: "Análise da Linha do Tempo",
        faz: "Deixa a pessoa aprovar, antes, os posts em que foi marcada. Marcação feita por quem não é amigo vai direto para essa análise.",
      },
      {
        termo: "Feed de Notícias",
        faz: "Centro da página inicial: novidades de amigos e de páginas, em ordem de relevância.",
      },
      {
        termo: "Plataforma convergente",
        faz: "Junta sites, celular, feeds, blogs e outras redes. Os aplicativos de terceiros ficam nos servidores de quem os criou, e há uma central de aplicativos.",
        pista: "O Facebook não é serviço de e-mail: a conversa privada vai pelo Messenger.",
      },
      {
        termo: "Meta e metaverso",
        faz: "Em 2021, a empresa dona do Facebook passou a se chamar Meta, por apostar no metaverso: um espaço digital em 3D onde as pessoas interagem. Ela comprou o Instagram (2012) e o WhatsApp (2014).",
      },
      {
        parte: "7. Facebook: componentes",
        termo: "Stories",
        faz: "Fotos e vídeos que somem em 24 horas.",
      },
      {
        termo: "Grupos e Páginas",
        faz: "Grupo reúne pessoas por um interesse. Página é o perfil de empresa, marca ou figura pública.",
      },
      {
        termo: "Marketplace e Eventos",
        faz: "Marketplace: compra e venda entre pessoas da região. Eventos: cria e divulga encontros, com a lista de quem vai.",
      },
      {
        termo: "Messenger",
        faz: "Mensagens privadas e chamadas de voz e de vídeo.",
      },
      {
        termo: "Curtidas e reações",
        faz: "Além de curtir, dá para reagir com emoções. Comentários e compartilhamentos espalham o post.",
      },
      {
        termo: "Outros componentes",
        faz: "Notificações, anúncios, Watch (vídeos), Gaming (jogos), Insights (estatísticas da página) e atalhos de privacidade.",
      },
      {
        parte: "8. Instagram",
        termo: "Instagram",
        faz: "Fotos e vídeos com filtros digitais. Também publica em outras redes. Bom para mostrar produtos e vender.",
      },
      {
        termo: "Reels e Stories",
        faz: "Reels: vídeos curtos. Stories: fotos e vídeos que somem em 24 horas.",
      },
      {
        termo: "Explorar e Direct",
        faz: "Explorar sugere conteúdo novo. Direct é a mensagem privada.",
      },
      {
        termo: "Seguidores e marcações",
        faz: "A pessoa tem seguidores e segue outras. Pode marcar pessoas nas fotos e usar hashtags para achar temas.",
      },
      {
        termo: "Recursos para negócios",
        faz: "Insights (estatísticas), anúncios e Shopping (vender direto pela foto). Há ainda notificações, filtros e efeitos.",
      },
      {
        parte: "9. X: conceitos",
        termo: "X, antigo Twitter",
        faz: "Microblog em tempo real. O post tem até 280 caracteres (já foram 140); assinantes pagos escrevem muito mais. A conta pode ser pública ou restrita.",
        pista: "Gasta pouca banda, porque os posts são curtos.",
      },
      {
        termo: "Seguir",
        faz: "Não há pedido de amizade: você segue e é seguido.",
        pista: "Facebook e X deixam seguir pessoas. Só o X tem assuntos do momento e limite curto de caracteres.",
      },
      {
        termo: "Retweet (RT)",
        faz: "Repassar o post de outra pessoa, com ou sem comentário.",
      },
      {
        termo: "Menção e mensagem direta",
        faz: "@nome chama uma pessoa no post. A mensagem direta é a conversa privada.",
      },
      {
        termo: "Assuntos do momento",
        faz: "Os trending topics: temas mais comentados agora, montados a partir das hashtags.",
      },
      {
        termo: "De Twitter a X",
        faz: "Mudou de dono em 2022 e depois passou a se chamar X, com a ideia de virar um superaplicativo. Ganhou edição de post, assinatura paga e verificação em duas etapas.",
      },
      {
        parte: "10. X: componentes",
        termo: "Thread",
        faz: "Sequência de posts ligados, para contar algo maior.",
      },
      {
        termo: "Listas e Momentos",
        faz: "Listas organizam contas por tema; dá para seguir listas de outros. Momentos juntavam posts sobre um mesmo assunto.",
      },
      {
        termo: "Spaces",
        faz: "Salas de conversa por áudio, ao vivo.",
      },
      {
        termo: "Notas da Comunidade",
        faz: "Os próprios usuários marcam e explicam posts com informação falsa ou enganosa.",
      },
      {
        termo: "Outros recursos do X",
        faz: "Selo de verificação, agendar post, estatísticas, modo escuro e newsletters. Um serviço próprio de transmissão ao vivo foi encerrado.",
      },
      {
        parte: "11. YouTube e vídeo",
        termo: "YouTube",
        faz: "Site de vídeos criado em 2005. Também conta como rede social, porque os usuários interagem.",
        pista: "Aceita MOV, MP4, AVI, WMV, FLV, 3GPP, WebM e outros formatos.",
      },
      {
        termo: "Canal e inscrições",
        faz: "Cada usuário tem um canal. Quem se inscreve vê os vídeos novos no feed de inscrições e recebe notificações.",
      },
      {
        termo: "Shorts e lives",
        faz: "Shorts: vídeos curtos e verticais. Live: vídeo ao vivo; no superchat, quem paga destaca a mensagem.",
      },
      {
        termo: "Interação no YouTube",
        faz: "Gostei e não gostei, comentários, compartilhamento, playlists, Explorar e Em alta. A aba Comunidade tem enquetes e posts.",
      },
      {
        termo: "Premium e monetização",
        faz: "Premium: sem anúncios e tocando com a tela desligada. O criador ganha dinheiro com anúncios.",
      },
      {
        termo: "Studio e Analytics",
        faz: "Studio gerencia o canal. Analytics mostra as estatísticas. Há modo escuro.",
      },
      {
        termo: "Vimeo",
        faz: "Plataforma de vídeo parecida, voltada a vídeo de alta qualidade e trabalho criativo.",
      },
      {
        parte: "12. LinkedIn",
        termo: "LinkedIn",
        faz: "Rede profissional e de negócios, e não de lazer. É a maior rede profissional. Lançada em 2003; algumas questões dão 2002, ano da fundação.",
        pista: "Continua sendo rede social.",
      },
      {
        termo: "Currículo on-line",
        faz: "O perfil funciona como currículo: experiência, formação e “Sobre”. Dá para enviar currículo em .doc ou PDF de até 5 MB. Abre no navegador.",
      },
      {
        termo: "Conexões e recomendações",
        faz: "“Minha rede” reúne as conexões. Recomendações e validações de competências dão credibilidade ao perfil.",
      },
      {
        termo: "Vagas e Learning",
        faz: "Vagas e ferramentas de recrutamento. Learning: cursos on-line.",
      },
      {
        termo: "InMail",
        faz: "Mensagem para quem não é sua conexão. Só no plano pago (Premium).",
      },
      {
        termo: "Outros recursos do LinkedIn",
        faz: "Publicações, artigos, grupos, páginas de empresas, eventos, hashtags, notificações, estatísticas, quem viu seu perfil e modo criador.",
      },
      {
        parte: "13. TikTok",
        termo: "TikTok",
        faz: "Vídeos curtos com música de fundo, filtros e efeitos de acelerar ou desacelerar. Ficou popular em 2020. Os vídeos vão de 15 segundos a 10 minutos.",
      },
      {
        termo: "Para você e Seguindo",
        faz: "Para você: feed escolhido pelo algoritmo. Seguindo: só quem você segue.",
      },
      {
        termo: "Dueto e Reagir",
        faz: "Dueto: seu vídeo lado a lado com o vídeo de outra pessoa. Reagir: grava sua reação a um vídeo.",
      },
      {
        termo: "Desafios e sons",
        faz: "Desafios e tendências se espalham por hashtags. Há uma biblioteca de sons e efeitos.",
      },
      {
        termo: "Lives e presentes",
        faz: "Na live, quem assiste manda presentes virtuais, comprados com moedas.",
      },
      {
        termo: "Outros recursos do TikTok",
        faz: "Perfil, explorar, mensagens, favoritos, anúncios, estatísticas, modo escuro e controle do tempo de uso.",
      },
      {
        parte: "14. Snapchat, Flickr e Pinterest",
        termo: "Snapchat e Flickr",
        faz: "Snapchat: o autor escolhe por quanto tempo a imagem fica visível. Flickr: hospeda e organiza imagens.",
      },
      {
        termo: "Snapchat",
        faz: "Mensagem com foto ou vídeo que fica visível de 1 a 10 segundos, conforme o autor. Depois some do aparelho e dos servidores. Tem filtros e chat de texto sem câmera. Foi criado por estudantes universitários.",
      },
      {
        termo: "Flickr",
        faz: "Hospeda e compartilha fotos, desenhos e ilustrações, em álbuns. Também organiza vídeos.",
        pista: "Não é do mesmo dono do YouTube.",
      },
      {
        termo: "Pinterest",
        faz: "Mural de inspiração: a pessoa salva imagens em quadros (pastas) e repassa as de outros. Liga-se a outras redes. Bom para referência visual e vendas.",
      },
      {
        parte: "15. Redes que acabaram",
        termo: "Orkut",
        faz: "Criado em 2004 e encerrado em 2014. No começo, só entrava quem era convidado. Os recados se chamavam scraps.",
        pista: "Scrap era recado, e não troca de arquivo.",
      },
      {
        termo: "Outras redes",
        faz: "Google+, MySpace e Badoo também foram redes sociais de relacionamento.",
      },
      {
        parte: "16. WhatsApp e Telegram",
        termo: "Mensageiros",
        faz: "WhatsApp e Telegram também são redes de relacionamento. WhatsApp: criptografia de ponta a ponta já vem ligada. Telegram: guarda as conversas na nuvem.",
        pista: "Os dois têm aula própria, a seguinte.",
      },
      {
        parte: "17. Notícia falsa, sentimento e reputação",
        termo: "Notícia falsa",
        faz: "Repassar sem conferir não é, por si só, notícia falsa: o conteúdo pode ser verdadeiro. Mas é assim que a notícia falsa se espalha.",
      },
      {
        termo: "Análise de sentimento",
        faz: "Algoritmo que lê, em tempo real, como as pessoas reagem a um tema, marca ou pessoa, mesmo sem hashtag.",
      },
      {
        termo: "Capital social",
        faz: "Nas redes, não é dinheiro: é a confiança e a reputação que a pessoa ganha com as conexões. Também chamado de Whuffie, uma “moeda de reputação”.",
      },
      {
        parte: "18. Web scraping",
        termo: "Web scraping",
        faz: "Robôs extraem dados de sites de forma automática. Serve para monitorar a reputação de uma marca, menções, opiniões e tendências.",
      },
      {
        termo: "Crawling × scraping",
        faz: "Crawling (rastreamento) acha e indexa páginas, como faz o buscador. Scraping tira dados de dentro delas.",
      },
      {
        parte: "19. Sistema: entrada, processamento e saída",
        termo: "Sistema",
        faz: "Partes ligadas entre si que trabalham por um objetivo comum. Recebe entradas e gera saídas, em um processo organizado.",
      },
      {
        termo: "Entrada, processamento e saída",
        faz: "Entrada: o que chega (dados). Processamento: transforma. Saída: entrega o resultado.",
      },
      {
        termo: "Feedback e controle",
        faz: "Feedback: dados sobre o desempenho do sistema. Controle: acompanha o feedback e corrige o rumo.",
      },
      {
        termo: "Recursos e produtos",
        faz: "Os recursos de TI são hardware, software e rede; recursos podem ser tangíveis (máquinas) ou intangíveis (dados, conhecimento). Os produtos são relatórios, documentos, formulários e respostas em áudio.",
      },
      {
        parte: "20. Dados, informação e papéis dos sistemas",
        termo: "Dado vira informação",
        faz: "Dados brutos viram informação por cálculo, comparação, separação, classificação e resumo.",
        pista: "Pirâmide: dados na base, informação no meio e conhecimento no topo.",
      },
      {
        termo: "Três papéis",
        faz: "Apoiar operações e processos (nível operacional), apoiar a tomada de decisão (tático) e apoiar a estratégia, para ganhar vantagem competitiva (estratégico).",
      },
      {
        termo: "Sistema integrado de gestão",
        faz: "Benefícios: informação mais confiável e padronizada, custo operacional menor e uso de dashboards.",
        pista: "Não reduz as faltas de funcionários (absenteísmo).",
      },
      {
        parte: "21. Tipos de sistemas de informação",
        termo: "Dois grandes grupos",
        faz: "Apoio às operações: processamento de transações (SPT), controle de processos e sistemas colaborativos. Apoio gerencial: SIG, SAD e SIE.",
      },
      {
        termo: "SPT",
        faz: "Processamento de transações: registra e guarda os dados do dia a dia e segue procedimentos fixos. Atende o gerente operacional.",
      },
      {
        termo: "SIG",
        faz: "Informações gerenciais: relatórios prontos, em formato fixo, sobre o desempenho da empresa. Atende os gerentes médios. Exemplos: análise de vendas e tendência de custos.",
      },
      {
        termo: "SAD",
        faz: "Apoio à decisão: interativo e feito sob medida (ad hoc) para um problema ou uma oportunidade. Exemplos: definir preço, prever lucro e analisar riscos.",
        pista: "O SAD apoia a decisão humana; não a substitui.",
      },
      {
        termo: "SIE ou SAE",
        faz: "Informação executiva, ou apoio ao executivo: dados críticos, fáceis de acessar, para a alta direção. Exemplos: desempenho da empresa e ações dos concorrentes.",
      },
      {
        termo: "SIG × SAD",
        faz: "SIG: formato fixo; relatórios periódicos, de exceção ou sob demanda; extrai e manipula os dados. SAD: formato flexível; consultas interativas; usa modelagem analítica.",
      },
      {
        termo: "LMS e SGC",
        faz: "LMS: gestão do aprendizado (cursos on-line). SGC: gestão do conhecimento.",
      },
      {
        parte: "22. Modelagem analítica",
        termo: "Modelagem analítica",
        faz: "Modelos matemáticos ou estatísticos que preveem resultados, acham tendências e comparam cenários. É a base do SAD.",
      },
      {
        termo: "What-if (e se?)",
        faz: "Muda variáveis e observa o efeito nas outras.",
      },
      {
        termo: "Análise de sensibilidade",
        faz: "Muda várias vezes uma única variável e observa o efeito nas outras.",
      },
      {
        termo: "Busca de metas",
        faz: "Muda variáveis escolhidas até que uma delas chegue a um valor alvo.",
      },
      {
        termo: "Otimização",
        faz: "Acha o melhor valor para as variáveis, dentro de certas restrições.",
      },
      {
        parte: "23. BI e data warehouse",
        termo: "BI",
        faz: "Inteligência de negócio: processos, técnicas e ferramentas que coletam, organizam, cruzam e analisam dados de várias fontes para apoiar a decisão.",
        pista: "Os gestores usam para explorar dados resumidos. A interface é amigável para quem não é da TI. Não toma decisões sozinho.",
      },
      {
        termo: "De onde vêm os dados",
        faz: "Na maior parte, dos sistemas transacionais da própria empresa.",
      },
      {
        termo: "Componentes do BI",
        faz: "Quatro: data warehouse, ferramentas de análise (com o data mining), gestão do desempenho (BPM) e uma interface, como o dashboard.",
      },
      {
        termo: "Data warehouse",
        faz: "Armazém central com dados de toda a empresa, tirados de vários bancos, já tratados e catalogados. Guarda dados resumidos, para análise e para ferramentas OLAP. Atende os níveis gerencial e estratégico.",
        pista: "Dado detalhado de cada transação fica no banco operacional.",
      },
      {
        termo: "Data mart",
        faz: "Pedaço do data warehouse focado em um setor ou em um processo.",
      },
      {
        termo: "Dados sumarizados",
        faz: "Dados resumidos: médias, totais, contagens, mínimos e máximos. Deixam a análise mais simples.",
      },
      {
        termo: "OLAP",
        faz: "Análise de dados em várias dimensões, de forma interativa e com resposta rápida.",
      },
      {
        termo: "Data mining",
        faz: "Mineração de dados: acha padrões, correlações e tendências em grande volume de dados.",
      },
      {
        parte: "24. Dashboard e tipos de dados",
        termo: "Dashboard",
        faz: "Painel com gráficos, tabelas e indicadores. Serve para acompanhar indicadores e organizar a informação para decidir.",
      },
      {
        termo: "Dados estruturados",
        faz: "Formato previsível: registros, tabelas e planilhas. Ficam em um sistema gerenciador de banco de dados (SGBD).",
      },
      {
        termo: "Dados não estruturados",
        faz: "A maior parte do que a internet produz: vídeos, imagens, emojis, posts e comentários em redes, curtidas, stories e logs.",
        pista: "Post e comentário de rede social são não estruturados e podem ser preparados para o BI.",
      },
    ],
    cuidado:
      "Perfil fechado não é cofre: quem vê a publicação pode copiar e repassar. Outras pegadinhas: rede social não nasceu com a internet; quem escolhe o feed é o algoritmo; webmail, buscador e videoconferência não são redes sociais; no X não há pedido de amizade; o LinkedIn é profissional, mas é rede social; scrap era recado do Orkut; o SAD apoia a decisão, não a substitui; o data warehouse guarda dados resumidos de toda a empresa.",
  },
  questoes: [
    {
      topico: "Conceito",
      subassunto: "Rede social e internet",
      dificuldade: 5,
      raciocinio: "O conceito é sobre relações, e não sobre tecnologia.",
      enunciado: "Sobre o conceito de rede social, é correto afirmar que",
      alternativas: [
        "surgiu só com a internet, pois antes não havia essas ligações",
        "exige um site público, pois sem ele não há relação entre pessoas",
        "só existe entre pessoas físicas, nunca entre as organizações",
        "é sinônimo de rede de computadores ligada por cabos e roteadores",
        "é uma estrutura de relações que existe também fora da internet",
      ],
      correta: 4,
      explicacao: "Rede social é uma estrutura de pessoas ou organizações ligadas por relações. Ela não depende da internet.",
      explicacaoErradas:
        "“surgiu só com a internet” e “exige um site público” confundem o conceito com as plataformas. “só existe entre pessoas físicas” erra: organizações também participam. “rede de computadores” confunde o tema com infraestrutura.",
      pegadinha: "Achar que rede social é sinônimo de aplicativo.",
      conhecimento: "A internet ampliou as redes sociais, mas elas já existiam.",
    },
    {
      topico: "Redes corporativas",
      subassunto: "Ambiente privado",
      dificuldade: 4,
      raciocinio: "Ambiente privado que reúne o público da empresa.",
      enunciado:
        "Uma empresa cria um ambiente digital privado que reúne colaboradores, fornecedores, clientes e parceiros para melhorar a comunicação. Trata-se de",
      alternativas: [
        "um microblog público, aberto a qualquer usuário da rede",
        "uma rede social corporativa",
        "um hospedeiro de imagens, voltado a ilustrações e fotos",
        "uma lista de distribuição, em que só a empresa pode escrever",
        "um mecanismo de busca, usado por colaboradores da empresa",
      ],
      correta: 1,
      explicacao: "A rede corporativa é privada e aproxima os públicos ligados à empresa.",
      explicacaoErradas:
        "“microblog público” é aberto a todos. “hospedeiro de imagens” não trata de comunicação interna. “lista de distribuição” não tem interação. “mecanismo de busca” não reúne pessoas.",
      pegadinha: "Achar que rede social é sempre pública.",
      conhecimento: "Há redes abertas e redes privadas.",
    },
    {
      topico: "Principais redes",
      subassunto: "Microblog",
      dificuldade: 4,
      raciocinio: "Mensagens curtas, em tempo real.",
      enunciado:
        "A rede que funciona como microblog, com mensagens curtas e interação em tempo real, é o",
      alternativas: ["X, ex-Twitter", "LinkedIn", "Flickr", "Snapchat", "YouTube"],
      correta: 0,
      explicacao: "O X, antigo Twitter, é o exemplo clássico de microblog.",
      explicacaoErradas:
        "“LinkedIn” é voltado a contatos profissionais. “Flickr” hospeda imagens. “Snapchat” trabalha com imagens de exibição temporária. “YouTube” é dedicado a vídeos.",
      pegadinha: "Marcar outra rede que também tenha textos. O formato curto é o que define o microblog.",
      conhecimento: "Microblog: blog de mensagens curtas.",
    },
    {
      topico: "Principais redes",
      subassunto: "Função de cada plataforma",
      dificuldade: 5,
      raciocinio: "Conferir cada par, e não só o primeiro nome.",
      enunciado: "A relação correta entre a rede e a sua função principal é",
      alternativas: [
        "Flickr: rede de contatos profissionais e currículos",
        "LinkedIn: hospedagem de fotografias e de ilustrações",
        "YouTube: microblog de mensagens curtas e em tempo real",
        "Snapchat: imagens com tempo de exibição definido",
        "Instagram: rede privada de uma única empresa",
      ],
      correta: 3,
      explicacao: "No Snapchat, o usuário escolhe por quanto tempo a imagem fica visível.",
      explicacaoErradas:
        "“Flickr” e “LinkedIn” estão trocados entre si. “YouTube” é dedicado a vídeos. “Instagram” é público, e não uma rede privada.",
      pegadinha: "Trocar Flickr e LinkedIn. Um é de imagens, e o outro é profissional.",
      conhecimento: "Cada plataforma nasceu com um foco próprio.",
    },
    {
      topico: "Recursos",
      subassunto: "Avatar e hashtag",
      dificuldade: 4,
      raciocinio: "Um representa a pessoa, o outro agrupa o assunto.",
      enunciado:
        "A figura digital que representa o usuário e a marca com # que agrupa publicações de um assunto são, nessa ordem,",
      alternativas: [
        "perfil e cookie",
        "avatar e cookie",
        "hashtag e avatar",
        "filtro e hashtag",
        "avatar e hashtag",
      ],
      correta: 4,
      explicacao: "Avatar é a figura que representa o usuário. Hashtag agrupa publicações do mesmo tema.",
      explicacaoErradas:
        "“perfil e cookie” e “avatar e cookie” usam cookie, que é um arquivo do navegador. “hashtag e avatar” inverte a ordem. “filtro e hashtag” usa filtro, que altera imagens.",
      pegadinha: "Inverter a ordem pedida.",
      conhecimento: "Clicar em uma hashtag mostra as publicações marcadas com ela.",
    },
    {
      topico: "Cuidados",
      subassunto: "Publicação em perfil fechado",
      dificuldade: 5,
      raciocinio: "Quem vê pode copiar.",
      enunciado:
        "Um servidor publica, em um perfil fechado, a foto de um documento de ocorrência. Sobre o risco dessa publicação, é correto afirmar que",
      alternativas: [
        "os seguidores podem copiar e repassar a imagem",
        "não há risco, pois perfil fechado impede a cópia da imagem",
        "o conteúdo some da rede ao fim do dia, de forma automática",
        "só há risco se a mesma foto for publicada também no Facebook",
        "a rede apaga dados sigilosos de qualquer imagem publicada",
      ],
      correta: 0,
      explicacao: "Perfil fechado limita quem vê, mas quem vê pode copiar e repassar o conteúdo.",
      explicacaoErradas:
        "“perfil fechado impede a cópia” erra: basta uma captura de tela. “some da rede” não ocorre de forma automática. “só há risco” erra: a plataforma não muda o problema. “a rede apaga dados” erra: isso não é feito.",
      pegadinha: "Confiar na configuração de privacidade como se fosse sigilo.",
      conhecimento: "Controle de quem vê não é controle do que será feito depois.",
    },
  ],
};

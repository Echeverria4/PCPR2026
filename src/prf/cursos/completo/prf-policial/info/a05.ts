import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-05",
  resumo: {
    ideia:
      "O buscador não varre a web na hora da pesquisa. Ele consulta um índice montado antes, e os operadores deixam a busca mais precisa. São 16 blocos: buscador: o que é e tipos; tela de pesquisa: botões, guias e atalhos; busca segura e pesquisa avançada; rastreamento e índice; algoritmos e respostas úteis; cache e resultados omitidos; SEO e PageRank; operadores: regras gerais; aspas; hífen; arroba, hashtag e cifrão; asterisco e OR; site e related; onde a palavra aparece: título, endereço, link e texto; define, filetype e dois pontos seguidos; operadores que deixaram de funcionar.",
    itens: [
      {
        parte: "1. Buscador: o que é e tipos",
        termo: "Ferramenta de busca",
        faz: "Site que procura páginas, arquivos, imagens e vídeos na internet a partir das palavras digitadas. Saber buscar bem vale mais que decorar. Quase todos os buscadores funcionam do mesmo jeito para quem usa: o mais usado hoje nasceu em 1996, como projeto de pesquisa de uma universidade, e o principal concorrente usa os mesmos recursos e os mesmos operadores.",
      },
      {
        termo: "Buscador horizontal",
        faz: "Pesquisa todo tipo de assunto na web, em diretórios e em bancos de dados. É a busca geral do dia a dia.",
      },
      {
        termo: "Buscador vertical",
        faz: "Pesquisa um tema só, em base própria: só imóveis, só carros, só lugares, só currículos ou só preços.",
        pista: "Horizontal = largo, vários temas. Vertical = fundo, um tema.",
      },
      {
        termo: "Diretório × motor de busca",
        faz: "Diretório é uma lista de sites organizada por categorias, para o usuário navegar por assunto. Motor de busca faz a busca automática: a pessoa digita uma palavra e ele procura sozinho os endereços que tratam do assunto.",
      },
      {
        parte: "2. Tela de pesquisa: botões, guias e atalhos",
        termo: "Botão de pesquisa",
        faz: "Faz a busca padrão e mostra a lista de resultados.",
      },
      {
        termo: "Estou com sorte",
        faz: "Leva direto à página mais relevante, em geral a primeira da lista (muitas vezes a página oficial). Não mostra a lista de resultados. Serve para ganhar tempo.",
      },
      {
        termo: "Guias de resultado",
        faz: "Abas que filtram o tipo de resultado: Todas, Notícias, Vídeos, Imagens, Mapas, Shopping, Livros e Voos.",
        pista: "O serviço de mapas mostra mapas, imagens de satélite e rotas. A busca de livros mostra o livro inteiro ou só trechos, conforme o acordo com a editora; livro em domínio público aparece inteiro.",
      },
      {
        termo: "Pesquisa por voz",
        faz: "O ícone do microfone na caixa de busca permite pesquisar falando. É um recurso de acessibilidade.",
      },
      {
        termo: "Respostas na própria página",
        faz: "Algumas buscas trazem a resposta sem abrir site: previsão do tempo de uma cidade, rotas e contas. Digitar 256*12 mostra 3072 e uma calculadora, além dos outros resultados.",
      },
      {
        parte: "3. Busca segura e pesquisa avançada",
        termo: "Busca segura",
        faz: "Filtro que tenta bloquear conteúdo explícito (violento ou adulto) em imagens, vídeos e sites. Pode ser ligado nas configurações ou pelo endereço da busca, com &safe=active. Desligado, o buscador mostra os resultados mais relevantes, inclusive explícitos quando a pessoa procura por eles.",
        pista: "Não é 100% preciso e só vale nos resultados daquele buscador. Não impede abrir o site direto nem usar outro buscador.",
      },
      {
        termo: "Pesquisa avançada",
        faz: "Formulário com campos para refinar a busca: todas estas palavras, expressão exata, qualquer uma destas, nenhuma destas, intervalo de números, idioma, região, data da última atualização, site ou domínio, parte da página onde a palavra aparece, tipo de arquivo e direitos de uso.",
        pista: "Antes dava para escolher quantos resultados aparecem por página. Hoje não dá mais. Cor da página de resultados nunca se escolheu.",
      },
      {
        termo: "Filtro de tempo",
        faz: "Mostra só páginas atualizadas em um período: últimas 24 horas, última semana, último ano ou um intervalo de datas.",
      },
      {
        termo: "Filtros e busca de imagens",
        faz: "Na guia Imagens dá para filtrar por tamanho, cor, tipo e direitos de uso. Também dá para enviar uma foto (ícone da câmera) e achar imagens parecidas.",
        pista: "Dá para buscar só um formato de imagem (filetype:jpg) e só imagens de um site ou domínio (site:).",
      },
      {
        termo: "Regra padrão: E",
        faz: "Entre as palavras digitadas o buscador usa o E (AND): procura páginas com todas elas. O limite é de 10 palavras; para mais, só pela pesquisa avançada.",
        pista: "Operadores lógicos: E (AND, + ou &), OU (OR ou |) e NÃO (o hífen). Eles deixam a busca mais precisa.",
      },
      {
        parte: "4. Rastreamento e índice",
        termo: "Três etapas da busca",
        faz: "Rastreamento (achar as páginas), indexação (entender e guardar o conteúdo) e exibição dos resultados para quem pesquisou.",
      },
      {
        termo: "Rastreador",
        faz: "Robô que navega sozinho, de link em link, atrás de páginas públicas novas. Coleta dados delas, como palavras-chave e a idade do conteúdo, e envia para os servidores do buscador. Também é chamado de crawler, spider ou bot.",
        pista: "A web é como uma biblioteca que não para de crescer e não tem catálogo central. O rastreador faz o papel de quem visita as estantes.",
      },
      {
        termo: "Indexador",
        faz: "Organiza o que foi coletado em um índice, para a resposta sair rápido. É o mecanismo que põe os sites na base de dados do buscador. Assim, a cada pesquisa ninguém precisa varrer a web de novo.",
        pista: "Pegadinha clássica: quem navega sozinho pela internet é o rastreador, não o indexador.",
      },
      {
        termo: "Índice de pesquisa",
        faz: "Base de dados enorme e muito organizada, como o índice no fim de um livro: uma entrada para cada palavra, com as páginas onde ela aparece. É atualizado todo dia, porque surgem de 300 a 500 páginas novas por minuto (cerca de 700 mil por dia).",
        pista: "O buscador não procura nas páginas no momento da busca: procura no índice. Por isso é rápido.",
      },
      {
        termo: "Buscas para públicos específicos",
        faz: "Além da busca geral, um mesmo buscador pode ter versões para um público só, como crianças.",
      },
      {
        termo: "WAIS",
        faz: "Servidor de informação de longa distância: serviço antigo de bases de dados espalhadas pela internet, capaz de indexar muita informação e torná-la pesquisável pela rede.",
      },
      {
        parte: "5. Algoritmos e respostas úteis",
        termo: "Sistemas de classificação",
        faz: "Conjuntos de algoritmos que ordenam bilhões de páginas do índice em uma fração de segundo, para mostrar primeiro o que é mais útil.",
      },
      {
        termo: "Cinco passos da classificação",
        faz: "1) analisar as palavras digitadas, com seu sentido e contexto; 2) achar páginas que combinam; 3) classificar as páginas mais úteis; 4) levar em conta o contexto de quem busca; 5) mostrar os melhores resultados.",
      },
      {
        termo: "Tolerância a erros",
        faz: "O buscador corrige erros de digitação e sugere palavras. Ele entende a intenção da busca mesmo com erro de ortografia.",
      },
      {
        termo: "Resultados que mudam",
        faz: "A web é rastreada o tempo todo. Alguns resultados mudam a cada segundo (placar de um jogo); outros ficam iguais por anos (uma figura histórica). Todo dia, cerca de 15% das pesquisas são inéditas.",
      },
      {
        parte: "6. Cache e resultados omitidos",
        termo: "Cache",
        faz: "Cópia da página guardada pelo buscador na última visita do rastreador. Mostrava a página mesmo com o site fora do ar e destacava as palavras pesquisadas. Não é a versão mais nova da página e não fica guardada no computador de quem pesquisa.",
        pista: "O recurso acabou em 2024. Ainda aparece em questões antigas, mas não deve cair em provas novas.",
      },
      {
        termo: "Resultados omitidos",
        faz: "O buscador esconde resultados muito parecidos com os que já mostrou, para não repetir informação. No fim da lista há um link para exibir também os omitidos.",
      },
      {
        parte: "7. SEO e PageRank",
        termo: "PageRank",
        faz: "Avalia a importância de uma página pela quantidade e pela qualidade dos links que apontam para ela. Quanto mais links bons, mais alto a página aparece.",
        pista: "Foi o primeiro algoritmo de classificação. Hoje não é o único, mas continua sendo referência para o SEO.",
      },
      {
        termo: "SEO",
        faz: "Técnicas para melhorar a posição de um site nos resultados orgânicos.",
      },
      {
        termo: "Orgânico × patrocinado",
        faz: "Resultado orgânico é o que aparece sem pagamento, pela classificação do buscador. Patrocinado é anúncio pago. Os operadores de busca podem ignorar os links patrocinados.",
      },
      {
        termo: "Pesquisa de palavras-chave",
        faz: "Parte do SEO: escolher as palavras que as pessoas digitam. É preciso equilibrar relevância e volume de busca, porque palavra muito buscada tem muita concorrência. Existem ferramentas próprias para essa pesquisa.",
      },
      {
        parte: "8. Operadores: regras gerais",
        termo: "Operador de busca",
        faz: "Símbolo ou palavra que deixa o resultado mais preciso. Nem todo operador funciona perfeitamente: depende dos dados das páginas (metadados), e o buscador trabalha no melhor esforço.",
      },
      {
        termo: "Sem espaço",
        faz: "Entre o operador e a palavra não vai espaço: site:gov.br funciona; site: gov.br não dá o mesmo resultado. A exceção é o define.",
      },
      {
        termo: "Maiúsculas e acentos",
        faz: "Nas palavras pesquisadas, maiúscula e minúscula dão o mesmo resultado, e acento também não faz diferença. A pontuação que não faz parte de um operador é ignorada.",
        pista: "A regra vale para as palavras, não para os operadores: o OR só funciona em maiúsculas.",
      },
      {
        termo: "Combinar operadores",
        faz: "Dá para usar vários operadores na mesma pesquisa. Exemplo: “operação verão” -drogas site:gov.br.",
        pista: "Os que mais caem: aspas, filetype e cache. Depois vêm hífen, asterisco, site e related.",
      },
      {
        parte: "9. Aspas",
        termo: "Aspas",
        faz: "Buscam a expressão exata, com as palavras juntas e na mesma ordem. Exemplo: “prédio mais alto do mundo”. Ignoram maiúsculas e símbolos.",
        pista: "A mesma busca com aspas traz sempre menos páginas do que sem aspas. Sem aspas, aparecem páginas com as palavras separadas.",
      },
      {
        termo: "Aspas com hífen",
        faz: "“concurso público” -“nível médio” traz páginas com a expressão exata concurso público e tira as que têm a expressão exata nível médio.",
        pista: "“conselho -regional” e “conselho” -regional são buscas diferentes: no primeiro caso o hífen está dentro das aspas.",
      },
      {
        parte: "10. Hífen",
        termo: "Hífen",
        faz: "Exclui uma palavra dos resultados. Fica colado à palavra excluída. Exemplo: manga -camisa traz a fruta e tira a peça de roupa.",
        pista: "Dá para excluir várias: prisma -carro -montadora. Às vezes o hífen é chamado de traço ou sinal de menos.",
      },
      {
        termo: "Sinal de mais",
        faz: "O + não exclui palavra nenhuma. Quem exclui é o hífen.",
      },
      {
        parte: "11. Arroba, hashtag e cifrão",
        termo: "Arroba (@)",
        faz: "Procura em redes sociais: perfis e páginas. Exemplo: @nomedoperfil.",
      },
      {
        termo: "Hashtag (#)",
        faz: "Procura uma hashtag. Exemplo: #desafiodobalde.",
      },
      {
        termo: "Cifrão ($)",
        faz: "Antes de um número, procura um preço. Exemplo: câmera $400.",
      },
      {
        parte: "12. Asterisco e OR",
        termo: "Asterisco (*)",
        faz: "Curinga: ocupa o lugar de uma palavra que você não sabe. “maior * do brasil” traz maior cidade, maior rio, maior estádio do brasil. Serve para achar o trecho esquecido de uma letra de música.",
        pista: "Sozinho, o asterisco não busca a frase exata: quem faz isso são as aspas. Entre números (256*12), vira conta de multiplicar.",
      },
      {
        termo: "OR",
        faz: "Junta duas buscas em uma: traz páginas com uma palavra, com a outra ou com as duas. Exemplo: maratona OR corrida. Tem de ser escrito em maiúsculas. A barra vertical (|) faz o mesmo.",
      },
      {
        parte: "13. site e related",
        termo: "site:",
        faz: "Procura só dentro de um site ou de um domínio. Exemplo: site:gov.br multas. A palavra pode vir antes ou depois do operador.",
        pista: "site:.br traz só endereços terminados em .br (registrados no Brasil), e não os terminados em .com.",
      },
      {
        termo: "related:",
        faz: "Mostra sites parecidos com um endereço que você já conhece. Exemplo: related:exemplo.com.br. Nem sempre acerta.",
      },
      {
        parte: "14. Onde a palavra aparece: título, endereço, link e texto",
        termo: "intitle e inurl",
        faz: "intitle procura no título da página. inurl procura no endereço. Exemplos: intitle:gripe e inurl:multas.",
      },
      {
        termo: "inanchor e allinanchor",
        faz: "inanchor procura uma palavra no texto dos links (âncoras). allinanchor procura mais de uma palavra nesse texto: allinanchor: melhor museu.",
        pista: "O nome do link pode ser diferente do endereço para onde ele leva. inanchor olha o nome do link; inurl olha o endereço.",
      },
      {
        termo: "intext",
        faz: "Procura a palavra no conteúdo da página. Tem pouca utilidade, porque a busca comum já faz isso.",
        pista: "“intopic:” não é operador de busca.",
      },
      {
        parte: "15. define, filetype e dois pontos seguidos",
        termo: "define",
        faz: "Busca a definição de um termo. Exemplo: define prova. Os dois-pontos e o espaço são opcionais: define:prova também funciona.",
      },
      {
        termo: "filetype",
        faz: "Procura só um tipo de arquivo. Exemplo: filetype:pdf. O ideal é escrever sem espaço.",
        pista: "Combina com os outros: edital -resultado filetype:pdf traz PDFs com edital e sem a palavra resultado. Também serve para imagens: filetype:jpg.",
      },
      {
        termo: "Dois pontos seguidos",
        faz: "Buscam um intervalo de números: 2020..2024 ou câmera $50..$100. Na prática, não funcionam muito bem.",
      },
      {
        parte: "16. Operadores que deixaram de funcionar",
        termo: "Til (~)",
        faz: "Procurava sinônimos: ~corrida podia trazer maratona. Foi descontinuado.",
        pista: "Em questão antiga, carro ~azul traz azul ou sinônimos; não tira a palavra azul.",
      },
      {
        termo: "info:",
        faz: "Mostrava informações sobre um site. Foi descontinuado em 2017.",
      },
      {
        termo: "cache:",
        faz: "Mostrava a última cópia guardada de uma página. Saiu de uso junto com o recurso de cache, em 2024.",
      },
    ],
    cuidado:
      "Entre o operador e a palavra não vai espaço. Um hífen solto não exclui nada. Outras pegadinhas: quem navega pela internet é o rastreador, não o indexador; aspas sempre trazem menos resultados; maiúscula não muda o resultado, mas o OR só funciona em maiúsculas; o cache não era a versão mais nova e acabou em 2024; a busca segura não é 100% e só vale naquele buscador; Estou com sorte não mostra a lista.",
  },
  questoes: [
    {
      topico: "Operadores de busca",
      subassunto: "Aspas e hífen",
      dificuldade: 4,
      raciocinio: "Expressão exata entre aspas. Palavra excluída com hífen colado.",
      enunciado:
        "Um agente quer páginas com a expressão exata lei seca, mas sem a palavra cerveja. A pesquisa adequada é",
      alternativas: [
        '"lei seca" -cerveja',
        "lei seca -cerveja",
        '"lei seca" cerveja',
        '"lei seca" - cerveja',
        'intitle:cerveja "lei seca"',
      ],
      correta: 0,
      explicacao: "As aspas pedem a expressão exata. O hífen colado a cerveja retira essa palavra dos resultados.",
      explicacaoErradas:
        "“lei seca -cerveja” não exige as duas palavras juntas. A pesquisa sem hífen inclui cerveja. A que tem hífen solto não exclui a palavra. A que usa intitle exige cerveja no título.",
      pegadinha: "Colocar espaço depois do hífen. Assim, ele não funciona como operador.",
      conhecimento: "Operadores ficam colados ao termo.",
    },
    {
      topico: "Operadores de busca",
      subassunto: "Intervalo de números",
      dificuldade: 4,
      raciocinio: "Dois pontos seguidos entre números marcam um intervalo.",
      enunciado: "Na pesquisa radar 2020..2024, o buscador procura páginas",
      alternativas: [
        "com radar e apenas os números 2020 e 2024, sem os demais",
        "com radar e algum número entre 2020 e 2024",
        "sem os números de 2020 a 2024 no conteúdo da página",
        "publicadas entre 2020 e 2024 por sites que usam radar",
        "com a frase exata radar 2020 até 2024 no título da página",
      ],
      correta: 1,
      explicacao: "Os dois pontos seguidos indicam um intervalo de números, de 2020 a 2024.",
      explicacaoErradas:
        "“apenas os números 2020 e 2024” ignora os valores do meio. “sem os números” confunde com a exclusão. “publicadas entre” trata o número como data de publicação. “frase exata” confunde com aspas e intitle.",
      pegadinha: "Ler como data de publicação. O operador trabalha com números no conteúdo.",
      conhecimento: "Serve para anos, preços e medidas.",
    },
    {
      topico: "Como o buscador funciona",
      subassunto: "Rastreador e indexador",
      dificuldade: 5,
      raciocinio: "A resposta rápida vem de um índice já pronto.",
      enunciado: "Ao receber uma pesquisa, um buscador responde em frações de segundo porque",
      alternativas: [
        "percorre todos os sites da web no instante em que recebe a busca",
        "mostra apenas as páginas que pagaram para aparecer nos resultados",
        "abre cada site na hora para conferir o conteúdo de cada página",
        "recebe de cada site uma lista pronta, sem usar nenhum rastreador",
        "consulta um índice já montado com o que o rastreador coletou",
      ],
      correta: 4,
      explicacao: "O rastreador coleta as páginas antes, e o indexador as organiza. A busca consulta esse índice.",
      explicacaoErradas:
        "“percorre todos os sites” e “abre cada site” descrevem uma busca em tempo real, que seria inviável. “apenas as páginas que pagaram” confunde anúncio com resultado orgânico. “sem usar nenhum rastreador” nega a etapa de coleta.",
      pegadinha: "Achar que a pesquisa é na web ao vivo. Ela é feita no índice.",
      conhecimento: "Ordem: rastrear, indexar e, depois, responder.",
    },
    {
      topico: "Como o buscador funciona",
      subassunto: "PageRank",
      dificuldade: 5,
      raciocinio: "Importa quantos links chegam e de onde eles vêm.",
      enunciado:
        "A página A recebe poucos links, todos de sites muito relevantes. A página B recebe muitos links de sites irrelevantes. Pela lógica do PageRank,",
      alternativas: [
        "B sempre fica à frente, pois só a quantidade de links conta",
        "as duas empatam, pois o PageRank só avalia o texto da página",
        "A cai nos resultados, pois poucos links indicam página falsa",
        "A pode ficar à frente, pois a qualidade dos links também conta",
        "nenhuma aparece, pois o PageRank só avalia sites de governo",
      ],
      correta: 3,
      explicacao: "O PageRank considera a quantidade e a qualidade dos links. Um link de site relevante pesa mais.",
      explicacaoErradas:
        "“só a quantidade” ignora a qualidade. “só avalia o texto” ignora os links. “página falsa” inventa um critério. “sites de governo” inventa uma restrição.",
      pegadinha: "Olhar só a quantidade de links.",
      conhecimento: "O PageRank trata um link como um voto, e o voto tem peso.",
    },
    {
      topico: "Como o buscador funciona",
      subassunto: "SEO",
      dificuldade: 4,
      raciocinio: "Resultado orgânico é o que não vem de anúncio.",
      enunciado:
        "A equipe de um portal ajusta títulos, conteúdo e estrutura do site para subir nos resultados sem pagar anúncios. Esse conjunto de técnicas é chamado de",
      alternativas: [
        "PageRank, que o dono do site ajusta no painel do buscador",
        "SEO, que busca melhorar a posição nos resultados orgânicos",
        "rastreamento, que paga ao buscador por uma posição melhor",
        "cache, que deixa o site guardado no topo da lista de busca",
        "indexação paga, que troca o conteúdo das páginas do portal",
      ],
      correta: 1,
      explicacao: "SEO reúne técnicas para melhorar a visibilidade e a posição nos resultados orgânicos.",
      explicacaoErradas:
        "“PageRank” é calculado pelo buscador, e não ajustado pelo dono. “rastreamento” é a coleta das páginas. “cache” é cópia temporária. “indexação paga” não descreve a técnica.",
      pegadinha: "Confundir SEO com anúncio pago.",
      conhecimento: "SEO: otimização para mecanismos de busca.",
    },
    {
      topico: "Operadores de busca",
      subassunto: "inurl e intitle",
      dificuldade: 4,
      raciocinio: "O alvo é o endereço da página.",
      enunciado:
        "Para encontrar páginas que tenham a palavra multas no próprio endereço, e não apenas no texto, o operador adequado é",
      alternativas: ["inurl:multas", "intitle:multas", "define:multas", '"multas"', "-multas"],
      correta: 0,
      explicacao: "inurl restringe a busca ao endereço (URL) da página.",
      explicacaoErradas:
        "“intitle:multas” procura no título. “define:multas” procura a definição. A palavra entre aspas procura o termo exato no conteúdo. “-multas” exclui a palavra.",
      pegadinha: "Trocar inurl por intitle. URL é o endereço, e title é o título.",
      conhecimento: "O nome do operador indica o lugar da busca.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-17",
  resumo: {
    ideia:
      "Big Data é o nome dado a uma quantidade enorme e variada de dados, que chega muito rápido e que os bancos de dados comuns não dão conta de guardar e analisar. A aula mostra o que é Big Data, os tipos de dados, os 'Vs', o caminho dos dados (pipeline), as arquiteturas, os lugares onde os dados são guardados, os tipos de análise e quem trabalha com isso. Estude um bloco por vez. São 23 blocos: O que é Big Data; Dataficação; Tipos de dados; Os 3 Vs e os 5 Vs; Outros Vs; Como o Big Data cresce; Pipeline de dados; Etapas do pipeline; ETL × ELT; Lote × fluxo; Arquitetura de Big Data; Arquitetura Lambda; Arquitetura Kappa; Arquitetura de IoT; Arquivos e banco relacional; Data Warehouse e Data Mart; ODS e Data Lake; Lakehouse e Data Mesh; Big Data Analytics; Tipos de análise; BI, Analytics e Data Mining; Quem trabalha com Big Data; Pegadinhas de prova.",
    itens: [
      {
        parte: "1. O que é Big Data",
        termo: "Big Data",
        faz: "Conjunto muito grande de dados estruturados, semiestruturados e não estruturados, gerados sem parar e em alta velocidade por muitas fontes (redes sociais, celulares, sensores, sistemas de vendas, sites). É tanto dado que as ferramentas tradicionais, como o banco de dados relacional comum, não conseguem tratar bem.",
        pista: "Big Data = muito dado + muito rápido + muitos formatos.",
      },
      {
        termo: "Objetivo do Big Data",
        faz: "Transformar essa massa de dados em informação útil para tomar decisões, descobrir padrões e prever o que pode acontecer. O dado só interessa se gerar algum ganho para quem o usa.",
      },
      {
        termo: "Fenômeno, não uma ferramenta só",
        faz: "Big Data não é um programa nem uma única tecnologia. É um fenômeno que reúne vários conceitos e tecnologias (armazenamento distribuído, processamento paralelo, nuvem, aprendizado de máquina, estatística). Ele deu força à chamada Ciência de Dados.",
        pista: "Questão que diz 'Big Data é um software' está errada.",
      },
      {
        termo: "Não existe tamanho mínimo fixo",
        faz: "Não há uma régua oficial do tipo 'a partir de X terabytes é Big Data'. O que define é a dificuldade: o dado passa da capacidade dos sistemas comuns de guardar, processar e analisar.",
      },
      {
        termo: "Desafios do Big Data",
        faz: "Capturar, guardar, pesquisar, compartilhar, transferir, analisar, mostrar em gráficos e proteger a privacidade de um volume enorme de dados.",
      },
      {
        termo: "De onde vêm os dados",
        faz: "Navegação na internet (cliques, cookies, rastreamento), compras, redes sociais, GPS do celular, câmeras, sensores e aparelhos conectados (Internet das Coisas), registros (logs) de sistemas e servidores.",
        pista: "A Internet das Coisas aumenta o volume, a velocidade e a variedade dos dados.",
      },
      {
        termo: "Dados internos e externos",
        faz: "A organização pode usar só os próprios dados (vendas, atendimentos, cadastros) ou somar dados de fora (redes sociais, dados públicos). Usar dado externo não é obrigatório para ser Big Data.",
      },
      {
        parte: "2. Dataficação",
        termo: "Dataficação",
        faz: "Transformar ações, comportamentos e acontecimentos do dia a dia em dados que podem ser medidos e analisados. Exemplos: cada clique num site, cada passo contado no relógio, cada trajeto registrado pelo GPS, cada leitura de um sensor.",
        pista: "Dataficar = virar número o que antes não era registrado.",
      },
      {
        termo: "Digitalizar × dataficar",
        faz: "Digitalizar é só passar algo do papel (analógico) para o formato digital, como escanear um documento. Dataficar é tirar dados das ações e comportamentos para analisar depois. Um PDF escaneado está digitalizado, mas não foi dataficado.",
        pista: "Escanear = digitalizar. Registrar o comportamento = dataficar.",
      },
      {
        termo: "Por que a dataficação importa",
        faz: "Quanto mais coisas viram dados, maior fica a massa disponível para o Big Data, e mais padrões podem ser descobertos (hábitos de compra, horários de trânsito, falhas de máquinas).",
      },
      {
        parte: "3. Tipos de dados",
        termo: "Dados estruturados",
        faz: "Dados organizados em formato fixo de tabela, com linhas e colunas bem definidas, cada campo com seu tipo (nome, idade, data, valor). Exemplos: tabelas de banco de dados relacional, planilhas, arquivos CSV.",
        pista: "Cabe em tabela com colunas fixas = estruturado.",
      },
      {
        termo: "Dados semiestruturados",
        faz: "Têm alguma organização, com marcadores (tags ou chaves) que separam as partes, mas não seguem o formato rígido de tabela. Exemplos: arquivos XML e JSON, muitos bancos NoSQL. O e-mail às vezes aparece aqui, porque tem campos fixos (remetente, data, assunto) e corpo livre.",
        pista: "XML e JSON = semiestruturados, nunca estruturados.",
      },
      {
        termo: "Dados não estruturados",
        faz: "Não têm modelo fixo e não se encaixam bem em tabelas. Exemplos: vídeos, áudios, fotos, documentos de texto, PDFs, postagens em redes sociais, mensagens. São a maior parte dos dados produzidos hoje e o seu volume não para de crescer.",
        pista: "Documento e postagem em rede social = não estruturado.",
      },
      {
        termo: "Big Data usa os três tipos",
        faz: "Big Data trabalha com dados estruturados, semiestruturados e não estruturados ao mesmo tempo. Não é 'só estruturado' nem 'só não estruturado'.",
        pista: "Questão que exclui qualquer um dos três tipos está errada.",
      },
      {
        termo: "Mistura não muda a classificação",
        faz: "Se uma organização tem muitos dados em tabela e também muitos arquivos PDF e DOCX, ela tem dados estruturados E não estruturados. A mistura não transforma tudo em 'semiestruturado'.",
      },
      {
        termo: "Não estruturado em banco relacional",
        faz: "Um banco relacional até consegue guardar um arquivo de vídeo ou imagem como um campo binário, mas não organiza nem pesquisa o conteúdo dele. Por isso não estruturado não 'vira' estruturado só por estar dentro de um banco.",
      },
      {
        termo: "Número ou texto grande sem tabela",
        faz: "Mesmo dados numéricos ou textuais podem ser tratados como não estruturados quando não compensa modelá-los como tabela.",
      },
      {
        parte: "4. Os 3 Vs e os 5 Vs",
        termo: "Os 3 Vs originais",
        faz: "A definição clássica de Big Data, do começo dos anos 2000, tinha 3 Vs: Volume, Velocidade e Variedade.",
        pista: "3 Vs = Volume, Velocidade, Variedade. Visualização e Valor não estão nos 3 originais.",
      },
      {
        termo: "Os 5 Vs",
        faz: "Depois somaram mais dois: Veracidade e Valor. Os 5 Vs mais cobrados são: Volume, Velocidade, Variedade, Veracidade e Valor.",
      },
      {
        termo: "Volume",
        faz: "A quantidade enorme de dados gerados o tempo todo por pessoas e aparelhos conectados, na casa dos petabytes, exabytes e zettabytes. Exige soluções como armazenamento distribuído, bancos NoSQL e Data Lakes.",
        pista: "Volume = quantidade. Não é 'diversidade de fontes' nem 'tipos de dados'.",
      },
      {
        termo: "Velocidade",
        faz: "A rapidez com que os dados são criados, chegam e precisam ser processados. Permite analisar o dado quase no instante em que nasce (tempo real). A velocidade de entrada influencia a forma de processar e de guardar os dados.",
        pista: "Velocidade = rapidez de geração e de processamento.",
      },
      {
        termo: "Variedade",
        faz: "A diversidade de tipos, formatos e fontes: tabelas, textos, fotos, vídeos, áudios, localização, sensores, cliques. Também cobre juntar informações de fontes diferentes para enriquecer a análise.",
        pista: "Variedade = diversidade. Juntar várias fontes = variedade, não valor.",
      },
      {
        termo: "Veracidade",
        faz: "A qualidade e a confiança nos dados: se a fonte é confiável, se o dado é verdadeiro e está correto naquele momento. Trata de dados incompletos, duplicados, com ruído, inconsistentes ou falsos ('dados sujos'), que precisam de limpeza e testes de qualidade.",
        pista: "Veracidade = confiabilidade. Ruído que não vira informação = veracidade.",
      },
      {
        termo: "Valor",
        faz: "A utilidade dos dados: só vale a pena juntar e processar tudo isso se der para tirar informação útil para decidir. Sem valor, os outros Vs não fazem sentido.",
        pista: "Valor = utilidade para a decisão.",
      },
      {
        parte: "5. Outros Vs",
        termo: "Variabilidade",
        faz: "Mudanças imprevisíveis nos dados com o tempo: a estrutura muda e o fluxo oscila, com picos e momentos de calma na chegada dos dados.",
        pista: "Variabilidade (mudança com o tempo) é diferente de variedade (tipos diferentes).",
      },
      {
        termo: "Visualização",
        faz: "Mostrar os dados em gráficos, painéis (dashboards) e mapas interativos, para que os padrões sejam vistos rápido.",
      },
      {
        termo: "Viabilidade",
        faz: "Se o projeto de Big Data se paga: custo de armazenamento, de processamento e de infraestrutura comparado ao retorno esperado.",
      },
      {
        termo: "Validade",
        faz: "Se os dados estão precisos e atualizados para o uso pretendido. Dado velho ou impreciso leva a decisão errada.",
      },
      {
        termo: "Vulnerabilidade",
        faz: "Os riscos de segurança e de privacidade: vazamentos, ataques e uso indevido. Pede criptografia, controle de acesso e respeito à LGPD.",
      },
      {
        termo: "Volatilidade",
        faz: "Por quanto tempo o dado continua relevante antes de ficar velho e perder a utilidade.",
      },
      {
        termo: "Viscosidade",
        faz: "A dificuldade de mover, integrar ou transformar os dados entre sistemas. Dado 'viscoso' atrasa as análises.",
      },
      {
        termo: "Palavras que NÃO são Vs",
        faz: "Vantagem, visibilidade, vocabulário, variância, vetor e verificação não fazem parte dos Vs do Big Data.",
        pista: "Na prova, confira se o V citado existe e se a definição bate com ele.",
      },
      {
        parte: "6. Como o Big Data cresce",
        termo: "Processamento distribuído e paralelo",
        faz: "Em vez de um computador gigante, o Big Data usa vários computadores trabalhando juntos (um cluster). O trabalho é dividido em pedaços que rodam ao mesmo tempo, em paralelo, e os dados ficam espalhados em vários servidores.",
        pista: "Big Data = vários servidores (nós) trabalhando juntos.",
      },
      {
        termo: "Escalabilidade horizontal",
        faz: "Crescer acrescentando novos computadores (nós) ao grupo. É o jeito típico de o Big Data crescer, porque sai mais barato e tolera falhas: se um nó cai, os outros continuam.",
        pista: "Horizontal = mais máquinas.",
      },
      {
        termo: "Escalabilidade vertical",
        faz: "Crescer aumentando a potência de uma única máquina (mais memória, processador, disco). Tem limite físico e custo alto. Em Big Data é usada só quando necessário; o comum é crescer na horizontal.",
        pista: "Vertical = máquina mais forte.",
      },
      {
        termo: "Hadoop e HDFS",
        faz: "Hadoop é um conjunto de programas livres para guardar e processar dados enormes em vários computadores. O HDFS é o seu sistema de arquivos distribuído: divide arquivos grandes em blocos e guarda cópias em várias máquinas.",
      },
      {
        termo: "MapReduce",
        faz: "Forma de processar em lote usada no Hadoop: divide o trabalho em partes (Map), roda tudo em paralelo e depois junta os resultados (Reduce). Trabalha sobre o conjunto inteiro de dados, por isso não serve para tempo real.",
        pista: "MapReduce = lote, não tempo real.",
      },
      {
        termo: "Spark",
        faz: "Ferramenta de processamento distribuído que trabalha muito em memória, mais rápida que o MapReduce em várias tarefas. Faz lote, fluxo e aprendizado de máquina.",
      },
      {
        termo: "Bancos NoSQL",
        faz: "Bancos 'não só SQL', feitos para crescer na horizontal e aceitar dados sem tabela fixa (semiestruturados e não estruturados). Abrem mão de parte das regras rígidas do banco relacional para ganhar escala.",
      },
      {
        termo: "Por que o banco relacional não basta",
        faz: "O banco relacional comum foi feito para dados estruturados, transações do dia a dia e um servidor central. Com volume, velocidade e variedade enormes, ele fica caro e lento. As tecnologias de Big Data (Hadoop, Spark, NoSQL, nuvem) costumam sair mais baratas e flexíveis.",
      },
      {
        termo: "Nuvem",
        faz: "Muitas soluções de Big Data rodam na nuvem, que permite alugar mais servidores quando a demanda aumenta e devolver quando cai.",
      },
      {
        parte: "7. Pipeline de dados",
        termo: "Pipeline de dados",
        faz: "Fluxo automatizado e organizado que leva os dados desde a origem até o destino final, passando por etapas de captura, limpeza, transformação e armazenamento. Pega dados brutos, espalhados e diferentes entre si e entrega dados consistentes, prontos para análise.",
        pista: "Pipeline = caminho automático do dado bruto até o dado pronto.",
      },
      {
        termo: "Várias fontes e várias estruturas",
        faz: "O pipeline recebe dados de muitas fontes, confiáveis ou não, em vários formatos (estruturados, semiestruturados, não estruturados) e de dois jeitos: em lote ou em fluxo contínuo. Por isso não existe 'uma estrutura única' de recebimento.",
        pista: "Questão que diz 'estrutura única para fonte não confiável' está errada.",
      },
      {
        termo: "Características do pipeline",
        faz: "Precisa ser escalável (aguentar mais dados), distribuído (rodar em várias máquinas), confiável, com baixo atraso (baixa latência) e automatizado.",
      },
      {
        termo: "Etapas em resumo",
        faz: "Na versão curta, são 4 etapas: coleta/ingestão, processamento, armazenamento e consumo. Na versão detalhada: ingestão, armazenamento temporário (staging), limpeza e preparação, transformação (ETL ou ELT), armazenamento final, orquestração e consumo.",
      },
      {
        parte: "8. Etapas do pipeline",
        termo: "Ingestão (coleta)",
        faz: "Primeira etapa: captura ou recebe dados de várias fontes (bancos de dados, APIs, arquivos, sensores, sistemas, fluxos em tempo real) e leva tudo para um armazenamento central. Define formato, frequência e protocolo de entrada.",
        pista: "Ingestão = entrada dos dados no sistema.",
      },
      {
        termo: "Armazenamento temporário (staging)",
        faz: "Área intermediária onde os dados brutos ficam logo depois da ingestão. Separa a entrada das etapas seguintes, permite rastrear a origem e reprocessar se algo der errado.",
      },
      {
        termo: "Limpeza e preparação",
        faz: "Corrige problemas de qualidade: tira registros duplicados, trata valores faltando ou inválidos, corrige inconsistências, padroniza formatos e normaliza números (por exemplo, pôr todos na mesma escala).",
        pista: "Limpeza = deixar o dado confiável (ligada à veracidade).",
      },
      {
        termo: "Transformação",
        faz: "Prepara os dados para a análise: junta tabelas, cria colunas calculadas, soma e agrupa (agregações), calcula indicadores e aplica as regras de negócio (por exemplo, classificar clientes por faixa).",
      },
      {
        termo: "Armazenamento final",
        faz: "Guarda os dados já tratados em repositórios permanentes, como Data Warehouse, Data Mart ou Data Lake, de forma escalável e fácil de consultar.",
      },
      {
        termo: "Orquestração e automação",
        faz: "Coordena todas as etapas: ordem de execução, horários, dependências, monitoramento e tratamento de falhas. Ferramentas comuns: Airflow, Prefect e Dagster.",
        pista: "Orquestração = o 'maestro' que manda cada etapa rodar na hora certa.",
      },
      {
        termo: "Consumo (disponibilização)",
        faz: "Etapa final: os dados prontos são usados em painéis (dashboards), relatórios, APIs, ferramentas de BI, modelos de previsão ou decisões automáticas. É aqui que o valor dos dados aparece.",
      },
      {
        parte: "9. ETL × ELT",
        termo: "ETL",
        faz: "Extract, Transform, Load: extrai os dados das fontes, transforma (limpa e padroniza) e só depois carrega no destino. É o processo clássico para alimentar o Data Warehouse.",
        pista: "ETL = transforma ANTES de carregar.",
      },
      {
        termo: "ELT",
        faz: "Extract, Load, Transform: extrai, carrega os dados brutos no destino e transforma depois, lá dentro, quando precisar. Combina com Data Lake e com a nuvem, que têm muita capacidade de processamento.",
        pista: "ELT = carrega primeiro, transforma DEPOIS.",
      },
      {
        termo: "Objetivo do ETL",
        faz: "Tirar dados de várias fontes, colocar tudo num formato padronizado e consistente e carregar no Data Warehouse. O ETL não cria painéis, não treina modelos e não cuida do controle de acesso.",
      },
      {
        parte: "10. Lote × fluxo",
        termo: "Processamento em lote (batch)",
        faz: "Junta uma grande quantidade de dados já guardados (dados 'em repouso') e processa tudo de uma vez, em intervalos (por exemplo, toda noite). É preciso e completo, mas demora.",
        pista: "Lote = muito dado de uma vez, resultado depois.",
      },
      {
        termo: "Processamento em fluxo (streaming)",
        faz: "Processa cada dado assim que ele chega, de forma contínua, em tempo real ou quase. Tem baixa latência (resposta rápida), mas o resultado inicial pode ser menos preciso. Costuma usar janelas de tempo (por exemplo, os últimos 5 minutos).",
        pista: "Fluxo = dado a dado, na hora.",
      },
      {
        termo: "Streaming não é só vídeo e música",
        faz: "Processamento em fluxo serve para qualquer dado contínuo: sensores, cliques, transações bancárias, registros de rede, localização. Não é exclusivo de serviços de áudio e vídeo nem de redes sociais.",
        pista: "Questão que limita o streaming a áudio e vídeo está errada.",
      },
      {
        termo: "Ferramentas de fluxo",
        faz: "Kafka (recebe e distribui mensagens em tempo real), Flink e Storm (processam fluxos contínuos). O Spark também faz fluxo.",
      },
      {
        parte: "11. Arquitetura de Big Data",
        termo: "Arquitetura de Big Data",
        faz: "Conjunto organizado de componentes, tecnologias e práticas para receber, guardar, processar e analisar grandes volumes de dados variados e rápidos. Junta processamento em lote e em fluxo, vários tipos de armazenamento e camadas de análise. Busca escalabilidade, confiabilidade, flexibilidade e desempenho.",
      },
      {
        termo: "Tipos de carga de trabalho",
        faz: "Uma arquitetura de Big Data atende a 4 tipos de uso: processar em lote dados em repouso; processar em tempo real dados em movimento; explorar dados de forma interativa; e fazer análise preditiva e aprendizado de máquina.",
      },
      {
        termo: "Fontes de dados",
        faz: "Onde tudo começa: bancos de dados de sistemas, arquivos gerados por sistemas (como logs de servidores web) e fontes em tempo real (sensores, aparelhos de IoT, aplicativos que geram eventos sem parar).",
      },
      {
        termo: "Armazenamento de dados brutos",
        faz: "Guarda grandes volumes de arquivos de vários formatos, do jeito que chegaram. Normalmente é um Data Lake ou um sistema de arquivos distribuído.",
      },
      {
        termo: "Processamento em lote",
        faz: "Lê os arquivos guardados, filtra, agrega e prepara os dados para análise em tarefas longas e precisas.",
      },
      {
        termo: "Ingestão de mensagens em tempo real",
        faz: "Recebe os eventos que chegam sem parar e funciona como um 'reservatório' (buffer) entre quem produz e quem consome o dado. Assim um lado não trava o outro.",
      },
      {
        termo: "Processamento de fluxo",
        faz: "Trata os dados em tempo real logo depois de capturados: filtra, agrega por janelas de tempo e manda o resultado para o armazenamento ou para alertas.",
      },
      {
        termo: "Armazenamento analítico",
        faz: "Guarda os dados prontos num formato bom para consultas: Data Warehouse ou bancos NoSQL.",
      },
      {
        termo: "Análise e relatórios",
        faz: "Entrega o resultado para as pessoas: BI, OLAP, painéis, relatórios e exploração dos dados. O aprendizado de máquina pode entrar em várias partes da arquitetura.",
      },
      {
        termo: "Orquestração",
        faz: "Automatiza e coordena os fluxos de trabalho repetidos: mover dados, transformar, carregar e gerar relatórios na ordem certa.",
      },
      {
        parte: "12. Arquitetura Lambda",
        termo: "Arquitetura Lambda",
        faz: "Arquitetura que usa os dois caminhos ao mesmo tempo: um em lote (preciso, mas lento) e outro em tempo real (rápido, mas menos preciso). Tem 3 camadas: lote, velocidade e serviço.",
        pista: "Lambda = lote + fluxo, dois caminhos, 3 camadas.",
      },
      {
        termo: "Camada de lote (batch)",
        faz: "Guarda todos os dados brutos sem nunca apagar nem alterar (só acrescenta) e reprocessa o conjunto inteiro de tempos em tempos. Dá a visão histórica completa e precisa. É o 'caminho frio'.",
      },
      {
        termo: "Camada de velocidade (speed)",
        faz: "Processa os dados novos em tempo real, com baixa latência, para cobrir o intervalo até a próxima rodada do lote. Troca um pouco de precisão por rapidez. É o 'caminho quente', bom para eventos urgentes.",
      },
      {
        termo: "Camada de serviço (serving)",
        faz: "Junta os resultados do lote e da velocidade e responde às consultas. É só de leitura e usa índices, caches e bancos em memória para responder rápido.",
      },
      {
        termo: "Dados imutáveis",
        faz: "Na Lambda o dado bruto nunca é apagado nem alterado: qualquer mudança vira um novo registro com data e hora. Isso permite refazer todo o cálculo se for preciso corrigir um erro.",
      },
      {
        termo: "Ponto fraco da Lambda",
        faz: "É complexa: a mesma lógica precisa ser escrita e mantida duas vezes, uma no caminho de lote e outra no caminho de tempo real.",
      },
      {
        parte: "13. Arquitetura Kappa",
        termo: "Arquitetura Kappa",
        faz: "Arquitetura em que tudo é tratado como fluxo (streaming), com um caminho só. Não há uma camada de lote separada.",
        pista: "Kappa = só fluxo, um caminho.",
      },
      {
        termo: "Registro imutável na Kappa",
        faz: "Os eventos ficam num registro (log) que só recebe acréscimos. Para recalcular, basta 'tocar de novo' o fluxo desde o começo (replay). O lote vira apenas um caso particular do fluxo.",
      },
      {
        termo: "Camadas da Kappa",
        faz: "Basicamente duas: a camada de tempo real (processamento de fluxo) e a camada de serviço (responde às consultas). Kappa não tem 'quatro camadas' nem caminho de lote separado.",
      },
      {
        termo: "Vantagem da Kappa",
        faz: "É mais simples que a Lambda: o código é escrito uma vez só, sem duplicar a lógica. O Kafka costuma servir como o registro de eventos.",
      },
      {
        termo: "Lambda × Kappa",
        faz: "Lambda: lote + velocidade + serviço, dois caminhos, visão histórica forte, mais complexa. Kappa: só fluxo + serviço, um caminho, mais simples; o histórico é refeito pelo replay do fluxo.",
        pista: "Tem lote separado? Lambda. Tudo é fluxo? Kappa.",
      },
      {
        parte: "14. Arquitetura de IoT",
        termo: "Arquitetura de IoT",
        faz: "Arquitetura para dados de aparelhos e sensores conectados (Internet das Coisas). Caminho básico: dispositivos e sensores, gateway de campo, gateway de nuvem, processamento de fluxo e, por fim, armazenamento, alertas e análises.",
      },
      {
        termo: "Gateway de campo",
        faz: "Aparelho perto dos sensores que pré-processa os dados: filtra, junta e converte protocolos antes de mandar para a nuvem. Ajuda quando a conexão é ruim ou cara.",
      },
      {
        termo: "Gateway de nuvem",
        faz: "Porta de entrada central dos dados na nuvem. Recebe os eventos dos aparelhos com segurança e também permite mandar comandos de volta (comunicação nos dois sentidos).",
      },
      {
        termo: "Depois do gateway",
        faz: "O processamento de fluxo analisa os eventos em tempo real e manda para o caminho quente (alertas, notificações, painéis, aprendizado de máquina) ou para o armazenamento a frio (guardar para auditoria e análise em lote).",
      },
      {
        termo: "Gestão dos aparelhos",
        faz: "Inclui o registro de dispositivos (cadastro de cada aparelho), a API de provisionamento (para incluir aparelhos novos) e o comando e controle (enviar ordens aos aparelhos).",
      },
      {
        termo: "Onde se usa IoT com Big Data",
        faz: "Indústria 4.0 (máquinas que avisam antes de quebrar), cidades inteligentes (semáforos e câmeras conectados), agricultura com sensores e monitoramento de frotas.",
      },
      {
        parte: "15. Arquivos e banco relacional",
        termo: "Arquivos planos",
        faz: "Primeira forma de guardar dados: arquivos de texto simples, como TXT e CSV. São fáceis de criar, mas não garantem consistência, não controlam acesso de várias pessoas ao mesmo tempo e ficam ruins para pesquisar quando crescem.",
      },
      {
        termo: "Banco de dados relacional (SGBD)",
        faz: "Guarda os dados em tabelas ligadas entre si e é consultado com a linguagem SQL. É controlado por um SGBD (sistema gerenciador de banco de dados). Serve bem para o dia a dia das operações (vendas, cadastros, pagamentos).",
      },
      {
        termo: "OLTP",
        faz: "Processamento de transações em tempo real: muitas operações pequenas e rápidas de incluir, alterar e apagar registros. É o uso típico do banco relacional nos sistemas do dia a dia.",
        pista: "OLTP = transação do dia a dia.",
      },
      {
        termo: "ACID",
        faz: "As 4 garantias das transações no banco relacional: Atomicidade (a transação é tudo ou nada; não fica pela metade), Consistência (o banco sai de um estado válido para outro válido), Isolamento (uma transação não atrapalha a outra) e Durabilidade (o que foi confirmado não se perde).",
        pista: "Atomicidade = tudo ou nada.",
      },
      {
        parte: "16. Data Warehouse e Data Mart",
        termo: "Data Warehouse (DW)",
        faz: "Grande 'armazém' de dados analíticos, separado dos bancos que rodam as operações do dia a dia. Junta dados de várias fontes, já limpos e integrados (via ETL), e guarda o histórico. É feito para consultas e relatórios de apoio à decisão, não para transações de rotina.",
        pista: "DW = otimizado para consultar e analisar, não para gravar transações.",
      },
      {
        termo: "As 4 propriedades do DW",
        faz: "Orientado por assunto (organizado por temas, como vendas ou clientes), integrado (dados de fontes diferentes padronizados), não volátil (o dado carregado não é apagado nem alterado, só consultado) e variável no tempo (cada dado tem data e o DW guarda o histórico).",
        pista: "Não volátil = depois de carregado, não se apaga nem se atualiza.",
      },
      {
        termo: "DW e tipos de dados",
        faz: "O DW trabalha com dados estruturados, em esquemas definidos antes da carga, o que permite consultas SQL rápidas e relatórios. Não é o lugar ideal para vídeos, imagens e outros dados não estruturados.",
      },
      {
        termo: "OLAP",
        faz: "Processamento analítico: consultas complexas sobre grandes volumes de dados históricos, olhando o mesmo dado por vários ângulos (por período, região, produto). É o uso típico do DW.",
        pista: "OLAP = análise. OLTP = transação.",
      },
      {
        termo: "Data Mart",
        faz: "Pedaço menor do Data Warehouse voltado a uma área ou departamento (por exemplo, só o financeiro ou só o setor de pessoal). Tem foco mais estreito, consultas mais simples e facilita os relatórios daquela área.",
        pista: "Data Mart = subconjunto do DW para uma área.",
      },
      {
        termo: "Pegadinha do Data Mart",
        faz: "É o Data Mart que sai do DW, e não o contrário. Questão que diz 'um Data Mart junta vários Data Warehouses' está errada.",
      },
      {
        parte: "17. ODS e Data Lake",
        termo: "ODS (Operational Data Store)",
        faz: "Repositório que junta dados de vários sistemas quase em tempo real para apoiar a operação do dia a dia. Guarda pouco histórico, ao contrário do DW.",
      },
      {
        termo: "Data Lake",
        faz: "Repositório enorme que guarda todos os tipos de dados (estruturados, semiestruturados e não estruturados) do jeito que chegam, brutos, sem tratamento nem modelagem antes. O tratamento é feito só quando alguém for usar.",
        pista: "Data Lake = dado bruto, de qualquer tipo, no formato original.",
      },
      {
        termo: "Schema-on-read × schema-on-write",
        faz: "No Data Lake, a estrutura do dado é definida na hora de ler (schema-on-read). No DW, a estrutura é definida antes de gravar (schema-on-write).",
      },
      {
        termo: "Tecnologia do Data Lake",
        faz: "Costuma usar sistemas de arquivos distribuídos (como o HDFS do Hadoop) ou armazenamento em nuvem. Nem sempre roda num SGBD tradicional e nem sempre recebe dados via ETL.",
      },
      {
        termo: "Pântano de dados",
        faz: "Data Lake sem governança (sem catálogo, sem regras, sem dono dos dados) vira uma bagunça difícil de usar, chamada de 'pântano de dados' (data swamp). No início, a falta de governança é uma característica típica do Data Lake.",
      },
      {
        termo: "Data Lake × Data Warehouse",
        faz: "DW: dados estruturados, limpos, modelados antes, ótimo para relatórios. Data Lake: todos os tipos, brutos, modelados na leitura, ótimo para ciência de dados e aprendizado de máquina. O Data Lake é o mais parecido com a ideia de Big Data.",
        pista: "Guardar estruturado, semiestruturado e não estruturado no formato original = Data Lake.",
      },
      {
        parte: "18. Lakehouse e Data Mesh",
        termo: "Data Lakehouse",
        faz: "Junta o melhor dos dois: a flexibilidade e o custo baixo do Data Lake com a organização e a confiabilidade do Data Warehouse. Oferece tabelas com transações ACID, controle de versões, catálogo de dados e serve ao mesmo tempo para BI e para aprendizado de máquina.",
        pista: "Lakehouse = Lake + Warehouse.",
      },
      {
        termo: "Data Mesh",
        faz: "Arquitetura descentralizada: em vez de uma equipe central cuidar de todos os dados, cada área (domínio) é dona dos seus dados e os oferece às outras como um 'produto'. Serve para organizações grandes conseguirem crescer no uso de dados.",
        pista: "Data Mesh = descentralizado, cada área cuida dos seus dados.",
      },
      {
        termo: "Os 4 princípios do Data Mesh",
        faz: "1) Orientação a domínio: cada área cuida dos dados que conhece melhor. 2) Dados como produto: os dados são entregues prontos, documentados e fáceis de usar. 3) Plataforma de autoatendimento: ferramentas comuns para cada time publicar e consumir dados sem começar do zero. 4) Governança federada: regras e padrões comuns de segurança e qualidade, sem tirar a autonomia das áreas.",
      },
      {
        termo: "Pegadinha do Data Mesh",
        faz: "Data Mesh não é centralizado. A governança é federada (regras comuns, execução por cada área). Questão que diz 'modelo centralizado de governança' para o Data Mesh está errada.",
      },
      {
        termo: "As soluções convivem",
        faz: "Arquivos, banco relacional, DW, Data Mart, ODS, Data Lake, Lakehouse e Data Mesh não se excluem. Uma mesma organização pode usar vários ao mesmo tempo, cada um para uma necessidade.",
      },
      {
        parte: "19. Big Data Analytics",
        termo: "Big Data Analytics",
        faz: "Processo de examinar grandes volumes de dados de todos os tipos para achar padrões escondidos, relações entre variáveis, tendências e comportamentos fora do normal (anomalias). Vai além do BI tradicional porque também prevê o que pode acontecer e sugere o que fazer.",
        pista: "Analytics = olhar o que existe e o que está por vir, apontando novos caminhos.",
      },
      {
        termo: "Técnicas usadas",
        faz: "Mineração de dados, estatística, aprendizado de máquina (supervisionado e não supervisionado), mineração de texto e processamento distribuído. O aprendizado de máquina não é dispensável: é essencial para achar padrões complexos em tanto dado.",
      },
      {
        termo: "Ferramentas comuns",
        faz: "Hadoop, Spark, Kafka, bancos NoSQL, linguagens Python e R, SQL e serviços de nuvem.",
      },
      {
        termo: "Onde se usa",
        faz: "Detectar fraude em cartão e em benefícios, prever falhas de máquinas, personalizar ofertas, prever se um cliente vai trocar de empresa, apoiar o planejamento de serviços públicos.",
      },
      {
        termo: "Desafios do Analytics",
        faz: "Qualidade dos dados, governança, segurança e privacidade, custo da infraestrutura e falta de pessoas qualificadas.",
      },
      {
        termo: "Correlação × causa",
        faz: "O Big Data é muito bom para mostrar 'o quê' está acontecendo e o que anda junto (correlações), mesmo sem explicar o 'porquê'. Já a explicação das causas é o papel da análise diagnóstica.",
      },
      {
        parte: "20. Tipos de análise",
        termo: "Análise descritiva",
        faz: "Responde 'o que aconteceu' e 'o que está acontecendo'. Resume e relata os dados do passado e do presente em relatórios e painéis.",
        pista: "Descritiva = descrever o que houve.",
      },
      {
        termo: "Análise diagnóstica",
        faz: "Responde 'por que aconteceu'. Cruza informações para descobrir causas e fatores que levaram ao resultado.",
        pista: "Diagnóstica = causa, o porquê.",
      },
      {
        termo: "Análise preditiva",
        faz: "Responde 'o que provavelmente vai acontecer'. Usa estatística, mineração de dados e aprendizado de máquina sobre dados do passado para prever o futuro (por exemplo, se um cliente vai cancelar). Dá probabilidades, mas não recomenda ação.",
        pista: "Verbo prever, estimar, antecipar = preditiva.",
      },
      {
        termo: "Análise prescritiva",
        faz: "Responde 'o que devemos fazer'. Usa modelos matemáticos e de otimização para recomendar a melhor ação e mostrar as consequências de cada decisão.",
        pista: "Verbo recomendar, sugerir, indicar a melhor ação = prescritiva.",
      },
      {
        termo: "Análise cognitiva",
        faz: "Usa inteligência artificial para imitar o raciocínio humano: entende linguagem, aprende com a experiência e apoia decisões.",
      },
      {
        termo: "Confusão clássica",
        faz: "Preditiva prevê; prescritiva recomenda. Questão que diz que a preditiva 'recomenda ações' ou que a prescritiva 'só relata e prevê' está errada. Mostrar as consequências de uma decisão é papel da prescritiva.",
      },
      {
        parte: "21. BI, Analytics e Data Mining",
        termo: "Business Intelligence (BI)",
        faz: "Conjunto de ferramentas que olha o passado e o presente com dados estruturados e históricos, em volume moderado, e entrega relatórios, painéis interativos e consultas OLAP para gestores. É sobretudo descritivo e diagnóstico, com pouca automação.",
        pista: "BI = retrovisor: o que aconteceu e por quê.",
      },
      {
        termo: "Painéis interativos no BI",
        faz: "A grande vantagem dos painéis (dashboards) interativos é facilitar a visualização e a interpretação de grandes volumes de dados, com filtros por período, região e outros, e gráficos atualizados.",
      },
      {
        termo: "Big Data Analytics × BI",
        faz: "Analytics trabalha com todos os tipos de dados, volume muito alto, até em tempo real, com muita automação e foco preditivo e prescritivo; costuma ficar com cientistas de dados. O BI responde perguntas já conhecidas; o Analytics também descobre perguntas novas.",
      },
      {
        termo: "Data Mining (mineração de dados)",
        faz: "Processo de explorar grandes bases para achar padrões escondidos e úteis para a decisão, com algoritmos como árvore de decisão, redes neurais, agrupamento (clustering), classificação, regressão e regras de associação. Costuma partir de dados estruturados.",
        pista: "Data Mining = garimpar padrões escondidos.",
      },
      {
        termo: "Data Mining e Data Warehouse",
        faz: "A mineração pode usar os dados do Data Warehouse, mas não depende só dele: pode minerar outras bases também. E o DW não serve 'só para o passado' enquanto a mineração 'só para o futuro'; os dois se complementam.",
        pista: "Questão que diz 'dados para mineração vêm restritamente do DW' está errada.",
      },
      {
        termo: "Mineração de texto",
        faz: "Mineração aplicada a textos (documentos, e-mails, postagens) para achar temas, opiniões e padrões em dado não estruturado.",
      },
      {
        parte: "22. Quem trabalha com Big Data",
        termo: "Cientista de dados",
        faz: "Cria modelos de previsão e de aprendizado de máquina, usa estatística e programação (Python, R, SQL) e procura respostas novas nos dados.",
        pista: "Modelo preditivo = cientista de dados.",
      },
      {
        termo: "Engenheiro de dados",
        faz: "Constrói e mantém os pipelines, o ETL e a infraestrutura que leva os dados até onde serão usados (Hadoop, Spark, nuvem).",
        pista: "Pipeline e ETL = engenheiro de dados.",
      },
      {
        termo: "Arquiteto de soluções (de dados)",
        faz: "Desenha a estrutura geral: escolhe tecnologias, padrões, infraestrutura e uso da nuvem para o projeto de dados.",
      },
      {
        termo: "Analista de dados",
        faz: "Faz consultas (principalmente SQL), relatórios e painéis para responder perguntas do negócio. Não costuma criar modelos preditivos complexos.",
      },
      {
        termo: "Minerador de dados",
        faz: "Usa técnicas como agrupamento, classificação e regressão para achar padrões escondidos nas bases.",
      },
      {
        termo: "Administrador de banco de dados (DBA)",
        faz: "Cuida da segurança, integridade, disponibilidade, desempenho e cópias de segurança (backup) dos bancos de dados.",
      },
      {
        termo: "Analista de negócios",
        faz: "Faz a ponte entre a área técnica e os gestores: traduz as necessidades do negócio em pedidos de dados e os resultados em decisões.",
      },
      {
        parte: "23. Pegadinhas de prova",
        termo: "Big Data não é só volume",
        faz: "Big Data envolve volume, velocidade, variedade, veracidade e valor. Questão que resume Big Data a 'apenas grande quantidade' ou 'apenas dados em tabelas relacionais' está errada.",
      },
      {
        termo: "Os tipos de dados nos Vs",
        faz: "Volume é quantidade, não 'dados que não estão em tabela'. Variedade é diversidade de tipos e fontes, não um 'método para saber se é Big Data' nem 'quantidade de fontes'.",
      },
      {
        termo: "Os não estruturados não são minoria",
        faz: "Hoje a maior parte dos dados gerados é não estruturada. Questão que diz que os não estruturados 'ainda são minoria' está errada.",
      },
      {
        termo: "XML, JSON e CSV",
        faz: "CSV é estruturado (linhas e colunas). XML e JSON são semiestruturados. Questão que coloca os três como estruturados está errada.",
      },
      {
        termo: "Qualidade importa",
        faz: "Em Big Data a qualidade do dado importa muito (veracidade). Questão que diz que 'a qualidade não tem importância' está errada.",
      },
      {
        termo: "Lambda e Kappa trocadas",
        faz: "Lambda tem lote + velocidade + serviço. Kappa é só fluxo, sem lote separado. Na Lambda, a camada de velocidade é a que acompanha eventos urgentes em tempo real.",
      },
      {
        termo: "Data Mesh e Data Mart",
        faz: "Data Mesh é descentralizado com governança federada. Data Mart é parte do DW, não junta vários DWs.",
      },
      {
        termo: "Big Data e aprendizado de máquina",
        faz: "Big Data e aprendizado de máquina se completam: o aprendizado de máquina precisa de muitos dados, e o Big Data precisa dele para achar padrões. Questão que diz que um dispensa o outro está errada.",
      },
    ],
    cuidado:
      "Big Data é cobrado mais por conceito do que por ferramenta. Na prova, ligue cada palavra ao seu conceito: quantidade = volume; rapidez = velocidade; tipos e fontes = variedade; confiança = veracidade; utilidade = valor; prever = preditiva; recomendar = prescritiva; dado bruto de qualquer tipo = Data Lake; dado limpo e histórico para relatórios = Data Warehouse; parte do DW para uma área = Data Mart; cada área dona dos seus dados = Data Mesh; lote + fluxo = Lambda; só fluxo = Kappa.",
  },
  questoes: [],
};

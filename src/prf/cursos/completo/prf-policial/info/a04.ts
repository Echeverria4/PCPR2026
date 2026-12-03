import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-04",
  resumo: {
    ideia:
      "Computação em nuvem é usar recursos de TI pela rede, sob demanda, em vez de manter tudo em máquinas próprias. São 15 blocos: nuvem: nome e definição; vantagens da nuvem; características essenciais; elasticidade e escalabilidade; acesso à rede e pool de recursos; autosserviço sob demanda; IaaS; PaaS e SaaS; quem cuida de quê; outros modelos de serviço; nuvem pública e privada; nuvem híbrida e comunitária; armazenamento em nuvem; plataformas e ferramentas colaborativas; virtualização e limites.",
    itens: [
      {
        parte: "1. Nuvem: nome e definição",
        termo: "Por que “nuvem”",
        faz: "Nuvem é uma metáfora para a internet. Nos desenhos de redes, a internet (e antes a rede telefônica) sempre foi representada por uma nuvem, como resumo de toda a sua estrutura: servidores, redes e centros de dados. Os arquivos não ficam “no céu”: ficam em servidores de empresas, ligados à internet.",
      },
      {
        termo: "Computação em nuvem",
        faz: "Conjunto de recursos virtuais fáceis de usar e acessar (equipamentos, plataformas de desenvolvimento, serviços, centros de dados e servidores espalhados pelo mundo), oferecidos pela internet. Dá acesso a programas on-line pelo navegador.",
        pista: "Outras definições que a prova usa: acesso pela rede, onipresente, conveniente e sob demanda, a recursos configuráveis (redes, servidores, armazenamento, aplicações); entrega sob demanda de processamento, banco de dados e programas, com preço conforme o uso; usar recursos na internet de qualquer lugar, sistema ou aparelho, como se estivessem instalados na própria máquina.",
      },
      {
        parte: "2. Vantagens da nuvem",
        termo: "Redução de custos",
        faz: "É a principal vantagem, para empresas e pessoas. Antes, a empresa mantinha um centro de processamento de dados (CPD, também chamado data center) com servidores, refrigeração, segurança e equipe trabalhando 24 horas, e trocava equipamentos sempre. Com a nuvem, terceiriza isso a um provedor especializado.",
        pista: "Outras vantagens: libera espaço físico, reduz o consumo de energia, transfere a responsabilidade da manutenção, reduz gastos com pessoal e otimiza recursos.",
      },
      {
        termo: "Programa por assinatura",
        faz: "Em vez de comprar a licença de um programa para cada máquina e cada versão, assina-se o serviço: usa pelo navegador em qualquer computador e sistema, paga um valor mensal e sai quando quiser, tem sempre a versão mais nova e trabalha junto com outras pessoas no mesmo arquivo.",
        pista: "Baixar e instalar o programa em alguns computadores também pode ser permitido pela assinatura, mas o programa instalado na máquina não é nuvem.",
      },
      {
        parte: "3. Características essenciais",
        termo: "Cinco características",
        faz: "Segundo o NIST (instituto de padrões e tecnologia), toda nuvem de verdade tem cinco características essenciais: serviço medido, elasticidade rápida, amplo acesso à rede, agrupamento de recursos (pool) e autosserviço sob demanda.",
        pista: "O amplo acesso à rede às vezes aparece traduzido como “acesso por banda larga”, “ampla disponibilidade” ou “acesso à rede ubíqua”. É a mesma característica.",
      },
      {
        termo: "Serviço medido",
        faz: "O uso é medido, e paga-se pelo que foi consumido. Quase tudo na nuvem é controlado e medido: armazenamento, memória, processamento, largura de banda, contas de usuário. Assim o provedor otimiza os recursos, sem sobra ociosa nem falta, de forma transparente para ele e para o cliente.",
        pista: "Exemplo: o provedor sabe que a estrutura é mais usada de dia que de madrugada e ajusta o uso.",
      },
      {
        parte: "4. Elasticidade e escalabilidade",
        termo: "Elasticidade rápida",
        faz: "Aloca e libera recursos de forma automática, conforme a demanda muda. É a capacidade de se adaptar a uma variação de carga quase na hora, de forma automática e transparente: para o usuário, os recursos parecem ilimitados e podem ser obtidos em qualquer quantidade, a qualquer momento.",
      },
      {
        termo: "Exemplo da elasticidade",
        faz: "Uma loja virtual aguenta 100 visitas ao mesmo tempo, mas num dia de grande promoção recebe 100.000 e sai do ar. Sem nuvem, teria de comprar equipamento que ficaria parado o resto do ano. Na nuvem, mais recursos entram sozinhos no pico e saem depois, e só se paga o que se usou.",
      },
      {
        termo: "Escalabilidade",
        faz: "Vertical: fortalecer um servidor. Horizontal: acrescentar servidores.",
        pista: "Escalabilidade olha o crescimento planejado. Elasticidade olha a variação repentina. A elasticidade funciona como um elástico: pega e solta recursos, em geral sozinha, por pouco tempo e pagando pelo uso. A escalabilidade é aguentar o aumento da carga a longo prazo (semanas, meses, anos). Muita gente usa os dois termos como sinônimos.",
      },
      {
        parte: "5. Acesso à rede e pool de recursos",
        termo: "Amplo acesso à rede",
        faz: "Tudo fica disponível pela rede e pode ser usado de forma padronizada por aparelhos diferentes (celulares, notebooks, tablets), com sistemas, navegadores e arquiteturas variados, desde que haja conexão com a internet.",
      },
      {
        termo: "Pool de recursos",
        faz: "Recursos agrupados atendem vários clientes, de forma compartilhada. Os recursos físicos e virtuais são distribuídos e redistribuídos de forma dinâmica, conforme a demanda. Exemplos: armazenamento, processamento, memória, largura de banda e máquinas virtuais.",
        pista: "O cliente em geral não sabe nem controla onde ficam os recursos (independência de local). Os discos de um provedor guardam dados de milhões de pessoas: não há um disco reservado só para você.",
      },
      {
        termo: "Pool de impressão",
        faz: "Exemplo do agrupamento: em vez de uma impressora por pessoa (caro e ocioso) ou uma só (fila), várias impressoras viram um grupo. O usuário manda o trabalho ao grupo, e o sistema escolhe a impressora livre. Pool lembra trabalho em paralelo e uso eficiente.",
      },
      {
        parte: "6. Autosserviço sob demanda",
        termo: "Autosserviço sob demanda",
        faz: "O próprio cliente, sozinho e sem falar com ninguém do provedor, pede ou dispensa recursos (tempo de servidor, espaço de armazenamento) quando precisa, de forma automática. Exemplo: o usuário entra no site do serviço e aumenta o espaço contratado de 50 GB para 200 GB.",
      },
      {
        termo: "Autosserviço × elasticidade",
        faz: "Autosserviço sob demanda: obter recursos novos quando precisar. Elasticidade rápida: aumentar ou diminuir o serviço que já existe, conforme a demanda, dentro do que foi contratado.",
      },
      {
        parte: "7. IaaS",
        termo: "IaaS",
        faz: "Entrega infraestrutura: processamento, armazenamento e rede. O cliente cuida do sistema e dos programas. Infraestrutura como serviço: o provedor oferece processamento e armazenamento de forma transparente. O usuário não controla a parte física, mas, pela virtualização, controla máquinas virtuais, os programas instalados e, às vezes, parte da rede.",
        pista: "Exemplo: em vez de comprar um computador potente para rodar simulações pesadas, contrata-se um computador virtual e escolhe-se a configuração (poucos ou muitos núcleos, mais ou menos memória).",
      },
      {
        parte: "8. PaaS e SaaS",
        termo: "PaaS",
        faz: "Entrega uma plataforma pronta para desenvolver, testar e publicar aplicações. Plataforma como serviço: oferece linguagens de programação, ferramentas e ambientes de desenvolvimento já instalados. O usuário não controla rede, servidores, sistema operacional nem armazenamento; controla só as aplicações que publicou e as configurações delas.",
        pista: "Público típico: programadores, que colaboram num mesmo projeto sem instalar nada na máquina.",
      },
      {
        termo: "SaaS",
        faz: "Entrega o programa pronto, usado pela rede. Exemplo: e-mail pelo navegador. Software como serviço: programas de interesse de muitos clientes ficam hospedados no servidor do provedor, que cuida de rede, sistema operacional, servidores e armazenamento. O usuário só acessa e usa, em geral pelo navegador, sem instalar nada.",
        pista: "Outros exemplos: editor de texto on-line, planilha on-line e serviços de guardar arquivos na nuvem.",
      },
      {
        parte: "9. Quem cuida de quê",
        termo: "IaaS, PaaS e SaaS juntos",
        faz: "A IaaS dá suporte à PaaS, que dá suporte ao SaaS. A IaaS fornece recursos à PaaS; a PaaS fornece ferramentas para criar e rodar os programas que serão oferecidos como SaaS. Os desenvolvedores consomem recursos e fornecem serviços aos usuários finais. Um provedor não é obrigado a oferecer os três modelos.",
      },
      {
        termo: "Divisão das responsabilidades",
        faz: "Sem nuvem (local, “on-premises”), o cliente cuida de tudo: rede, armazenamento, servidores, virtualização, sistema operacional, middleware (programas entre o sistema e as aplicações), ambiente de execução, dados e aplicações. Na IaaS, o provedor cuida da parte física e da virtualização. Na PaaS, também do sistema operacional e das ferramentas. No SaaS, o provedor cuida de tudo.",
        pista: "Sistema operacional: na teoria, é responsabilidade da PaaS; na prática, costuma ficar na IaaS. Na prova, vale a teoria.",
      },
      {
        parte: "10. Outros modelos de serviço",
        termo: "CaaS, DevaaS e EaaS",
        faz: "CaaS (comunicação como serviço): comunicação corporativa terceirizada, alugada de um fornecedor, com voz sobre IP, mensagens instantâneas, colaboração e videoconferência; evoluiu como o SaaS. DevaaS (desenvolvimento como serviço): ferramentas de desenvolvimento compartilhadas, que juntam conteúdos de várias fontes para criar um serviço novo. EaaS (empresa como serviço): junta software, infraestrutura e plataforma com gestão de processos de negócio.",
      },
      {
        termo: "BDaaS, DaaS e TaaS",
        faz: "BDaaS (big data como serviço): ferramentas ou análises estatísticas de grandes volumes de dados, entregues por fornecedor externo. DaaS (dados como serviço): dados entregues sob demanda, onde o usuário estiver; facilita expandir o banco, dividir com outros sistemas e dar acesso remoto. TaaS (teste como serviço): os testes de sistemas são feitos por um provedor, não pelos funcionários.",
      },
      {
        termo: "FaaS e CaaS de contêiner",
        faz: "FaaS (função como serviço): o programador roda trechos de código em resposta a eventos, sem preparar nem gerenciar servidores. CaaS (contêiner como serviço): ambiente gerenciado para implantar e administrar contêineres, com automação e escalabilidade.",
        pista: "A sigla CaaS serve a dois modelos: comunicação e contêiner. Leia o contexto. Os mais cobrados continuam sendo IaaS, PaaS e SaaS.",
      },
      {
        parte: "11. Nuvem pública e privada",
        termo: "Modelos de implantação",
        faz: "Pública: aberta. Privada: de uma organização. Comunitária: de um grupo com interesses comuns. Híbrida: combina modelos.",
      },
      {
        termo: "Nuvem pública",
        faz: "Infraestrutura aberta ao público em geral, de graça ou paga, oferecida por terceiros pela internet. Pode ser gerida por empresas, órgãos de governo ou combinações deles e fica nas instalações do provedor. Vantagens: custo baixo (sem comprar equipamento), alta escalabilidade, manutenção e atualização pelo provedor. Desvantagens: menos controle e, conforme o caso, menos segurança que a privada.",
        pista: "Pública não quer dizer gratuita.",
      },
      {
        termo: "Nuvem privada",
        faz: "Acessada só por um grupo restrito de uma organização, pela internet ou por rede interna. Fica em ambiente próprio da dona, não necessariamente dentro do prédio, protegida por firewall e administrada pelos funcionários dela. Evita expor dados sigilosos. Vantagens: mais controle e personalização, mais segurança e conformidade com normas. Desvantagens: custo maior (comprar e manter a estrutura) e menos escalabilidade.",
        pista: "Exemplo: um órgão de inteligência que guarda dados sigilosos do governo não deve usar nuvem pública.",
      },
      {
        parte: "12. Nuvem híbrida e comunitária",
        termo: "Nuvem híbrida",
        faz: "Junta duas ou mais nuvens diferentes (privada, comunitária ou pública), que continuam separadas, mas ligadas por tecnologia padronizada ou proprietária, e têm de permitir levar dados e aplicações de uma para outra (portabilidade). Exemplo: dados sensíveis na privada e dados para o público na pública. Vantagens: flexibilidade, equilíbrio entre controle e escalabilidade, custo otimizado. Desvantagens: gestão mais complexa e exige boa integração.",
        pista: "Sem portabilidade de dados e aplicações, são só duas nuvens separadas, não uma híbrida.",
      },
      {
        termo: "Nuvem comunitária",
        faz: "Exclusiva de uma comunidade com interesses e preocupações comuns (missão, política, segurança), como cooperativas, instituições de segurança, seguradoras, blocos políticos e grupos empresariais. Pode ser controlada por uma ou mais organizações do grupo, por um terceiro ou por todos juntos, dentro ou fora das instalações. Vantagens: custo dividido, atende às regras do setor, pode ser mais segura que a pública. Desvantagens: menos escalável que a pública e pode sair mais cara que a privada se o grupo for pequeno.",
        pista: "Exemplo: seguradoras dividem uma nuvem com o histórico dos motoristas; quem aciona muito o seguro paga mais em qualquer uma delas.",
      },
      {
        parte: "13. Armazenamento em nuvem",
        termo: "Armazenamento em nuvem",
        faz: "Armazenamento virtualizado, também chamado de backup on-line: de qualquer lugar, sistema ou aparelho, o usuário guarda e acessa arquivos em servidores na internet. Aceita qualquer tipo de arquivo (música, texto, vídeo, planilha). Ao instalar o aplicativo, cria-se uma pasta no computador; o que se põe ou se altera nela é sincronizado sozinho com o disco virtual.",
        pista: "Funciona melhor com banda larga.",
      },
      {
        termo: "Armazenamento é SaaS",
        faz: "Muita gente acha que guardar arquivos na nuvem é IaaS. Não é: na IaaS, quem contrata é o desenvolvedor, que escolhe máquinas virtuais, capacidade e sistema para criar aplicações. Quem usa um serviço de guardar arquivos só consome um programa pronto na nuvem: é SaaS.",
      },
      {
        termo: "Serviços de armazenamento",
        faz: "Os serviços de armazenamento mais conhecidos guardam documentos, fotos e vídeos, abrem de qualquer aparelho com internet e permitem compartilhar arquivos com várias pessoas, sem mandar cópias por e-mail. Alguns também criam e editam documentos, planilhas e apresentações on-line. Há versões ligadas à conta da empresa ou da escola e serviços que já vêm instalados no sistema do aparelho.",
        pista: "A prova pode citar o serviço pelo nome comercial: descubra o modelo pelo que ele faz. Em geral há espaço grátis limitado; para ter mais, paga-se. “Grátis e sem limite de espaço” é errado.",
      },
      {
        parte: "14. Plataformas e ferramentas colaborativas",
        termo: "Plataforma que muda de modelo",
        faz: "Uma mesma plataforma de nuvem pode começar oferecendo só PaaS e, com o tempo, passar a oferecer também IaaS e SaaS, como criar máquinas virtuais com sistemas operacionais diferentes.",
      },
      {
        termo: "Ferramentas colaborativas",
        faz: "Aplicações na nuvem para dividir arquivos de trabalho entre usuários de uma organização, que fazem uma tarefa em comum. Várias pessoas acessam e editam o mesmo documento ao mesmo tempo, conversam por chat, organizam projetos, distribuem e acompanham tarefas e fazem reuniões, de qualquer lugar e hora, pelo computador ou pelo celular.",
        pista: "Diferem dos sistemas de gestão de um usuário só, que quase não ligam pessoas. Ganharam força com o trabalho remoto e fazem parte da transformação digital.",
      },
      {
        termo: "Benefícios e tipos",
        faz: "Benefícios: mais produtividade, menos custo, facilidade de uso, mobilidade, segurança e cultura de trabalho em equipe. Tipos: pacotes de escritório on-line por assinatura (texto, planilha, apresentação, agenda e armazenamento); quadros de tarefas no método Kanban (controle de processos por cartões, ligado aos métodos ágeis); videoconferência com tela compartilhada, gravação e quadro branco; e gestão de projetos com metas, formulários, cronogramas e automação de tarefas.",
      },
      {
        parte: "15. Virtualização e limites",
        termo: "Virtualização",
        faz: "Permite rodar vários sistemas operacionais, isolados entre si, no mesmo equipamento. É a base da IaaS: o provedor divide uma máquina física em várias máquinas virtuais para os clientes.",
      },
    ],
    cuidado:
      "Dispensar servidores próprios é vantagem da nuvem. Depender da rede é o limite dela. Outras pegadinhas: nuvem pública não quer dizer gratuita; guardar arquivos na nuvem é SaaS, não IaaS; nuvem híbrida exige portabilidade de dados e aplicações; autosserviço é obter recurso novo sem falar com o provedor, e elasticidade é aumentar ou diminuir o que já existe; na prova, o sistema operacional fica na PaaS.",
  },
  questoes: [
    {
      topico: "Modelos de serviço",
      subassunto: "IaaS, PaaS e SaaS",
      dificuldade: 4,
      raciocinio: "Quanto mais pronto o serviço, mais perto do SaaS.",
      enunciado:
        "Um órgão usa e-mail pelo navegador, sem instalar nada. Uma equipe usa um ambiente pronto para desenvolver e testar um sistema. Outra contrata servidores virtuais e escolhe o sistema operacional. Esses serviços são, nessa ordem,",
      alternativas: [
        "IaaS, PaaS e SaaS",
        "PaaS, IaaS e SaaS",
        "SaaS, IaaS e PaaS",
        "IaaS nos três casos, pois tudo roda em servidor remoto",
        "SaaS, PaaS e IaaS",
      ],
      correta: 4,
      explicacao:
        "E-mail pronto: SaaS. Ambiente para desenvolver: PaaS. Servidores configuráveis: IaaS.",
      explicacaoErradas:
        "“IaaS, PaaS e SaaS” inverte a ordem. “PaaS, IaaS e SaaS” e “SaaS, IaaS e PaaS” trocam dois modelos. “IaaS nos três casos” ignora o que é entregue ao cliente em cada serviço.",
      pegadinha: "Achar que desenvolvimento é SaaS. Quem atende quem desenvolve é o PaaS.",
      conhecimento: "IaaS: infraestrutura. PaaS: plataforma. SaaS: programa.",
    },
    {
      topico: "Características da nuvem",
      subassunto: "Elasticidade rápida",
      dificuldade: 5,
      raciocinio: "Pico imprevisível e ajuste automático apontam para a elasticidade.",
      enunciado:
        "O site de consulta de multas recebe um pico imprevisível de acessos. O sistema aumenta os recursos sozinho e os reduz quando o movimento volta ao normal. Essa característica é a",
      alternativas: [
        "elasticidade rápida, que aloca e libera recursos sozinha",
        "escalabilidade vertical, que dá mais memória ao servidor atual",
        "escalabilidade horizontal, planejada antes do período de pico",
        "pool de recursos, que dá a cada cliente um servidor exclusivo",
        "serviço medido, que bloqueia o site ao atingir o limite de uso",
      ],
      correta: 0,
      explicacao: "Elasticidade é ajustar os recursos de forma automática, para mais e para menos, conforme a demanda.",
      explicacaoErradas:
        "“escalabilidade vertical” e “escalabilidade horizontal” tratam do crescimento planejado. “pool de recursos” é compartilhado, e não exclusivo. “serviço medido” mede o uso e não bloqueia o site.",
      pegadinha: "Tratar elasticidade e escalabilidade como sinônimos.",
      conhecimento: "Elasticidade responde a variações repentinas, de forma automática.",
    },
    {
      topico: "Características da nuvem",
      subassunto: "Escalabilidade vertical e horizontal",
      dificuldade: 4,
      raciocinio: "Fortalecer a máquina é vertical. Somar máquinas é horizontal.",
      enunciado:
        "Uma equipe aumentou a memória de um servidor e, depois, acrescentou mais dois servidores ao sistema. Essas ações são, nessa ordem, escalabilidade",
      alternativas: [
        "horizontal e vertical",
        "vertical e horizontal",
        "vertical nos dois casos",
        "horizontal nos dois casos",
        "elástica nos dois casos",
      ],
      correta: 1,
      explicacao: "Aumentar a capacidade de um servidor é escalar na vertical. Acrescentar servidores é escalar na horizontal.",
      explicacaoErradas:
        "“horizontal e vertical” inverte os termos. “vertical nos dois casos” e “horizontal nos dois casos” ignoram que as ações são diferentes. “elástica nos dois casos” erra, pois não houve ajuste automático.",
      pegadinha: "Inverter os termos. Vertical sobe a potência da mesma máquina.",
      conhecimento: "Vertical: mais força. Horizontal: mais máquinas.",
    },
    {
      topico: "Modelos de implantação",
      subassunto: "Nuvem comunitária",
      dificuldade: 4,
      raciocinio: "Vários órgãos com requisitos comuns dividem a mesma estrutura.",
      enunciado:
        "Órgãos federais de segurança, com requisitos iguais de sigilo, dividem uma mesma infraestrutura de nuvem, fechada ao público. Esse modelo de implantação é o de nuvem",
      alternativas: ["pública", "privada", "híbrida", "comunitária", "distribuída"],
      correta: 3,
      explicacao: "A nuvem comunitária é dividida por organizações com interesses ou requisitos comuns.",
      explicacaoErradas:
        "“pública” é aberta ao público em geral. “privada” atende uma só organização. “híbrida” combina dois modelos. “distribuída” não é um modelo de implantação.",
      pegadinha: "Marcar privada porque o acesso é fechado. Aqui, são várias organizações.",
      conhecimento: "São quatro modelos: pública, privada, comunitária e híbrida.",
    },
    {
      topico: "Características da nuvem",
      subassunto: "Serviço medido",
      dificuldade: 4,
      raciocinio: "Pagar pelo consumo exige medir o consumo.",
      enunciado:
        "Um provedor registra o armazenamento e o processamento usados por cada cliente, e a fatura acompanha esse consumo. A característica da nuvem presente nesse caso é",
      alternativas: [
        "autosserviço sob demanda",
        "amplo acesso à rede",
        "agrupamento de recursos",
        "elasticidade rápida",
        "serviço medido",
      ],
      correta: 4,
      explicacao: "O serviço medido controla o uso dos recursos e permite pagar pelo que foi consumido.",
      explicacaoErradas:
        "“autosserviço sob demanda” é o cliente contratar recursos sozinho. “amplo acesso à rede” é usar vários tipos de aparelho. “agrupamento de recursos” é compartilhar a estrutura. “elasticidade rápida” é ajustar os recursos à demanda.",
      pegadinha: "Marcar elasticidade por lembrar de pagar conforme o uso. A medição é outra característica.",
      conhecimento: "Pay-per-use: paga-se apenas pelo que se usa.",
    },
    {
      topico: "Virtualização",
      subassunto: "Vários sistemas no mesmo equipamento",
      dificuldade: 4,
      raciocinio: "Sistemas isolados dividindo o mesmo hardware.",
      enunciado:
        "Um único servidor físico roda, ao mesmo tempo, Windows e Linux, isolados entre si, cada um com seu próprio sistema. A técnica usada é a",
      alternativas: ["virtualização", "escalabilidade", "criptografia", "compressão", "sincronização"],
      correta: 0,
      explicacao: "A virtualização permite que um hardware execute vários sistemas operacionais de forma simultânea e isolada.",
      explicacaoErradas:
        "“escalabilidade” trata de crescer em capacidade. “criptografia” protege dados. “compressão” reduz o tamanho de arquivos. “sincronização” mantém dados iguais em lugares diferentes.",
      pegadinha: "Achar que são precisos dois computadores para ter dois sistemas.",
      conhecimento: "A virtualização é uma das bases da computação em nuvem.",
    },
    {
      topico: "Vantagens e limites",
      subassunto: "Uso em um órgão público",
      dificuldade: 5,
      raciocinio: "A nuvem tira a máquina do prédio, mas passa a depender da rede.",
      enunciado: "Ao levar um sistema para a nuvem, um órgão público",
      alternativas: [
        "deixa de se preocupar com a segurança dos próprios dados",
        "dispensa servidores próprios, mas depende do acesso à rede",
        "precisa comprar com antecedência toda a capacidade de pico",
        "passa a usar os recursos para um único problema específico",
        "fica impedido de acessar o sistema por celulares e tablets",
      ],
      correta: 1,
      explicacao: "Não é preciso manter estrutura própria de servidores. Em troca, o acesso depende da rede.",
      explicacaoErradas:
        "“deixa de se preocupar” erra: a segurança segue sendo responsabilidade também do órgão. “comprar com antecedência” contraria o uso sob demanda. “único problema” erra: a nuvem serve a usos variados. “impedido de acessar” contraria o amplo acesso à rede.",
      pegadinha: "Ver a nuvem como solução sem limites. Sem rede, o acesso para.",
      conhecimento: "A estrutura muda de lugar, mas a responsabilidade pelos dados continua.",
    },
  ],
};

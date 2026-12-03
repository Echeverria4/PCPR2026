import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-03",
  resumo: {
    ideia:
      "Internet, intranet e extranet usam as mesmas tecnologias. O que muda é quem pode entrar. São 14 blocos: três tipos de rede; internet: definição; internet: características e acesso; serviços da internet; intranet: definição; intranet: mesmas tecnologias; intranet: usos e utilidades; intranet: vantagens; extranet; cenários de acesso; VPN: ideia e sigilo; VPN: funcionamento; tipos de VPN; comparativo final.",
    itens: [
      {
        parte: "1. Três tipos de rede",
        termo: "Visão geral",
        faz: "Internet, intranet e extranet atendem a necessidades diferentes: vão do uso restrito dentro de uma organização (intranet) ao acesso aberto no mundo todo (internet). A extranet fica no meio: abre parte da rede interna para gente de fora autorizada.",
        pista: "A prova costuma trocar as definições entre as três. Pergunte sempre: quem pode entrar e de onde?",
      },
      {
        parte: "2. Internet: definição",
        termo: "Internet",
        faz: "Rede pública mundial, aberta a qualquer pessoa conectada. É o conjunto de segmentos de redes públicas, espalhadas e ligadas pelo mundo todo, que trocam informações por protocolos comuns (TCP/IP). Também é descrita como um conglomerado de redes locais ligadas entre si, ou como a rede mundial de milhões de computadores de vários tipos, marcas e sistemas.",
        pista: "Inter = entre; net = rede. A internet é a comunicação entre redes, não dentro de uma rede.",
      },
      {
        termo: "Conglomerado de redes",
        faz: "A internet é formada por redes menores: a rede de casa, a do trabalho, a da escola. Os dados passam de rede em rede até chegar ao destino. Por isso ela é uma WAN (rede de longa distância), embora feita em grande parte de redes locais.",
      },
      {
        termo: "Backbone",
        faz: "É a espinha dorsal da internet: ligações de altíssima capacidade, em geral de fibra óptica, que cruzam continentes e oceanos e unem as redes. Os roteadores fazem os dados seguirem por esses caminhos.",
      },
      {
        parte: "3. Internet: características e acesso",
        termo: "Pública não é gratuita",
        faz: "A internet é pública porque está aberta a quem cumpre requisitos mínimos (ter aparelho e acesso). Isso não quer dizer que seja de graça: em geral se paga um provedor.",
        pista: "Pegadinha comum: trocar “pública” por “gratuita”.",
      },
      {
        termo: "Características da internet",
        faz: "Acesso público e sem controle central. Alcance global, ligando redes do mundo todo. Serve a muitos fins: informação, comunicação, entretenimento e comércio. Segurança variada, em geral menor por ser pública. Dados muito variados e descentralizados. Mantida por vários provedores e organizações: não pertence a uma entidade só.",
      },
      {
        termo: "Provedor de acesso",
        faz: "Para usar a internet, é preciso fazer parte de uma das redes que a formam. O provedor é a empresa que vende acesso à sua rede e, por ela, à internet.",
      },
      {
        parte: "4. Serviços da internet",
        termo: "Serviços da internet",
        faz: "Web ou WWW (páginas em HTML, abertas sob demanda); correio eletrônico (e-mail); grupos de discussão; mensagens instantâneas em tempo real; transferência de arquivos por FTP (envio e baixa); bate-papo por texto, voz ou vídeo (hoje pouco usado); e redes sociais.",
        pista: "Internet e web não são a mesma coisa: a web é só um dos serviços da internet.",
      },
      {
        parte: "5. Intranet: definição",
        termo: "Intranet",
        faz: "Rede privada da organização. Usa TCP/IP, navegador e servidores web, mas com acesso restrito. Em detalhe: rede corporativa, privada, restrita e exclusiva de um público, que usa as tecnologias, os padrões e os serviços da internet (como HTTP e FTP) para dividir informações e recursos e melhorar a comunicação entre os membros. Em geral é uma rede local (LAN).",
        pista: "Pode funcionar sem ligação com a internet.",
      },
      {
        termo: "Dono da intranet",
        faz: "Pertence a uma organização: empresa, órgão público, instituição de ensino, banco, biblioteca. Também é descrita como uma rede de servidores web particulares que copia o jeito de navegar da internet, só para usuários autorizados.",
      },
      {
        termo: "Características da intranet",
        faz: "Acesso limitado aos membros da organização, com alto controle. Fica confinada a uma única organização. Serve à comunicação interna, à colaboração e às operações do negócio. Alta segurança, para proteger dados internos sensíveis. Gestão voltada aos dados internos. Mantida pela própria organização, com infraestrutura e manutenção internas.",
      },
      {
        parte: "6. Intranet: mesmas tecnologias",
        termo: "Mesmas tecnologias",
        faz: "A intranet e a extranet usam AS MESMAS tecnologias da internet: arquiteturas, padrões, aplicações, protocolos, serviços e recursos. Isso vale para organizações de qualquer porte, pequenas ou grandes.",
        pista: "É o ponto mais cobrado. Se a questão disser que a intranet usa protocolos próprios ou diferentes dos da internet, está errada.",
      },
      {
        termo: "Entrar na intranet de casa",
        faz: "Quem tenta acessar a intranet de fora da organização precisa se identificar (autenticação), em geral com usuário e senha. Exemplo: um diretor em viagem ao exterior envia dados à intranet da empresa usando sua senha.",
      },
      {
        parte: "7. Intranet: usos e utilidades",
        termo: "O que a intranet oferece",
        faz: "Lista de ramais e telefones, comunicados, sistemas internos, documentos oficiais, fóruns, notícias internas e regimento. Exemplos por setor: a TI recebe chamados de suporte; o RH divulga vagas internas; o departamento de pessoal recebe formulários de mudança de endereço e de vale-transporte.",
      },
      {
        termo: "Utilidades da intranet",
        faz: "Juntar, organizar e acessar informações na hora. Ganhar tempo produtivo com documentos comuns em um só lugar (manuais, modelos, formulários, políticas). Diminuir distâncias com reuniões virtuais, acesso remoto, listas de discussão e trabalho em grupo. Passar conhecimento adiante pelo reuso de documentos. Gerar relatórios rápidos para quem decide.",
      },
      {
        termo: "Firewall na intranet",
        faz: "Equipamento ou programa (ou os dois) que reforça a segurança entre duas redes, em geral a rede interna (intranet) e as redes externas da internet. Confere tudo o que entra e sai e barra o acesso não autorizado.",
      },
      {
        parte: "8. Intranet: vantagens",
        termo: "Vantagens da intranet",
        faz: "Baixo custo e boa relação custo/benefício; praticidade; menos papel; liga plataformas e sistemas diferentes; arquitetura aberta, com protocolos públicos; padroniza e unifica as informações; informação dinâmica, sempre atualizada; protege dados confidenciais; facilita dividir conhecimento.",
      },
      {
        parte: "9. Extranet",
        termo: "Extranet",
        faz: "Extensão da intranet para usuários externos autorizados, como parceiros e fornecedores. Em detalhe: rede privada que estende a intranet e deixa usuários de fora da organização (parceiros, fornecedores e clientes) entrarem pela internet, com acesso autorizado, controlado e restrito.",
        pista: "Também é descrita como a parte da intranet que fica disponível na internet, ou como a rede que liga a empresa a fornecedores, parceiros e clientes num sistema entre organizações, para negócios ou ensino.",
      },
      {
        termo: "Características da extranet",
        faz: "Acesso restrito a usuários externos autorizados, com controle mais rigoroso. Limitada à organização e a seus parceiros. Foco na colaboração e na comunicação com entidades de fora. Segurança reforçada para os dados divididos com elas. Mantida pela própria organização, com partes acessíveis aos parceiros.",
      },
      {
        termo: "Extranet é modo de acesso",
        faz: "A extranet não é uma terceira rede separada: é uma forma de acessar a intranet. Quem entra pela extranet chega, portanto, à intranet, só que à parte liberada para ele.",
      },
      {
        parte: "10. Cenários de acesso",
        termo: "Acesso de fora",
        faz: "Com autorização, é possível entrar em sistemas internos a partir de outro local.",
        pista: "Em sentido amplo, todo acesso remoto à intranet pode ser chamado de extranet. Mas o termo é usado mais para o acesso de parceiros e clientes.",
      },
      {
        termo: "Três cenários",
        faz: "1) Funcionário no prédio da organização, com a máquina ligada à rede interna: acessa a intranet. 2) Funcionário em outro lugar, ligado à rede interna pela internet: acessa a intranet remotamente. 3) Parceiro comercial em outro lugar, ligado à rede interna pela internet: acessa a extranet.",
        pista: "O que separa o cenário 2 do 3 é quem acessa (funcionário ou parceiro), não o caminho, que nos dois é a internet.",
      },
      {
        parte: "11. VPN: ideia e sigilo",
        termo: "VPN",
        faz: "Usa a infraestrutura da internet e cria um túnel protegido para os dados. VPN quer dizer rede privada virtual: uma tecnologia de acesso que transmite informações pela internet de forma segura e criptografada.",
        pista: "O caminho é público, mas o conteúdo fica protegido.",
      },
      {
        termo: "Sem VPN × com VPN",
        faz: "Sem VPN, o site e o provedor sabem quem você é (seu IP), que página abriu e o que fez. Com VPN, os pedidos e as respostas vão criptografados e passam pelo servidor da VPN: o site e o provedor só sabem que o acesso veio da VPN, o IP do usuário fica escondido e ninguém vê o que foi pedido.",
      },
      {
        termo: "Quando usar VPN",
        faz: "É indicada para dados sigilosos; no uso comum do dia a dia, em geral não é necessária. Exemplo: os votos das urnas eletrônicas seguem por VPN até o tribunal eleitoral; quem interceptar não identifica o pacote, muito menos os votos.",
      },
      {
        parte: "12. VPN: funcionamento",
        termo: "Por que “virtual”",
        faz: "A VPN é montada sobre uma rede pública real (a internet), e não sobre cabos próprios. Ela cria um túnel lógico que protege a confidencialidade dos dados no caminho.",
      },
      {
        termo: "Passo a passo da VPN",
        faz: "1) O pacote (datagrama) é criptografado e fica ilegível se for interceptado. 2) É encapsulado: ganha um cabeçalho a mais. 3) Atravessa a rede do meio (a internet). 4) No destino, é desencapsulado, descriptografado e entregue.",
      },
      {
        termo: "VPN na extranet",
        faz: "A extranet costuma usar VPN para dar ao parceiro um acesso limitado, como se ele estivesse dentro da rede interna.",
      },
      {
        parte: "13. Tipos de VPN",
        termo: "VPN Site-to-Site",
        faz: "Liga duas redes diferentes, como dois escritórios que passam a dividir recursos privados com segurança pela internet. Usa um canal criptografado entre dois gateways; por isso é chamada de gateway a gateway ou roteador a roteador.",
      },
      {
        termo: "VPN Client-to-Site",
        faz: "Também chamada de VPN de acesso remoto: liga um único aparelho a uma rede remota. É o caso da maioria dos usuários domésticos: baixa-se o programa de VPN, entra-se com usuário e senha e escolhe-se um servidor VPN. Serve ao funcionário que precisa dos recursos da empresa quando trabalha fora dela.",
        pista: "Client-to-Site: aparelho com rede. Site-to-Site: rede com rede.",
      },
      {
        parte: "14. Comparativo final",
        termo: "Internet × intranet × extranet",
        faz: "Internet: pública, global, sem controle central, segurança menor, mantida por muitos. Intranet: privada, só membros, uma organização, alta segurança, mantida pela própria organização. Extranet: privada, externos autorizados pela internet, organização e parceiros, segurança reforçada, mantida pela organização com partes abertas aos parceiros.",
        pista: "As três usam as mesmas tecnologias e protocolos. Muda só quem entra.",
      },
      {
        termo: "Origem da internet",
        faz: "A Arpanet, rede militar e acadêmica criada nos anos 1960, foi a precursora da internet.",
      },
    ],
    cuidado:
      "Intranet não é uma rede com tecnologia própria. A diferença em relação à internet é o acesso restrito. Outras pegadinhas: pública não quer dizer gratuita; a intranet pode ser acessada de fora com usuário e senha (acesso remoto); quem entra pela extranet chega à intranet; a VPN passa pela internet, que é pública, mas cifra os dados; Site-to-Site liga rede com rede, Client-to-Site liga um aparelho a uma rede.",
  },
  questoes: [
    {
      topico: "Extranet",
      subassunto: "Usuário externo autorizado",
      dificuldade: 4,
      raciocinio: "Quem acessa é de fora, mas com permissão, e só em uma parte.",
      enunciado:
        "Uma empresa credenciada acessa, com login e pela internet, uma parte do sistema interno de um órgão para enviar laudos de vistoria. Esse ambiente é um exemplo de",
      alternativas: [
        "intranet, pois todo sistema interno é uma intranet",
        "internet, pois qualquer pessoa pode acessar esse sistema",
        "extranet, pois estende o acesso a parceiros autorizados",
        "rede local, pois o sistema fica no prédio do próprio órgão",
        "nuvem pública, pois o acesso ocorre por meio da internet",
      ],
      correta: 2,
      explicacao: "Extranet é a parte da rede privada aberta a usuários externos autorizados, como parceiros.",
      explicacaoErradas:
        "“intranet” atende o público interno. “internet” é aberta, e aqui há login e credenciamento. “rede local” trata do alcance, e não de quem acessa. “nuvem pública” trata de onde os serviços ficam hospedados.",
      pegadinha: "Ver que há login e concluir que é intranet. Aqui, quem entra é de fora da organização.",
      conhecimento: "Extranet = intranet + acesso controlado para externos.",
    },
    {
      topico: "Intranet",
      subassunto: "Tecnologias usadas",
      dificuldade: 4,
      raciocinio: "O que restringe é o acesso, e não a tecnologia.",
      enunciado: "Sobre a intranet de um órgão público, é correto afirmar que ela",
      alternativas: [
        "exige protocolos próprios, incompatíveis com os da internet",
        "não pode ser acessada por meio de um navegador comum da web",
        "é pública, pois pertence a uma instituição da administração",
        "usa as tecnologias da internet, mas com acesso restrito",
        "só funciona se estiver conectada de forma contínua à internet",
      ],
      correta: 3,
      explicacao: "A intranet usa TCP/IP, navegador e servidores web, como a internet. A diferença é o acesso restrito.",
      explicacaoErradas:
        "“protocolos próprios” e “não pode ser acessada por meio de um navegador” erram: ela usa os mesmos recursos da internet. “é pública” confunde o dono com o tipo de acesso. “só funciona se estiver conectada” erra: ela pode funcionar isolada.",
      pegadinha: "Achar que uma rede privada precisa de tecnologia própria.",
      conhecimento: "Mesma tecnologia, público diferente.",
    },
    {
      topico: "VPN",
      subassunto: "Como funciona",
      dificuldade: 5,
      raciocinio: "A VPN aproveita a rede pública e protege o que passa por ela.",
      enunciado:
        "Uma superintendência quer ligar suas unidades pela internet, sem contratar cabos próprios, mantendo os dados protegidos no caminho. A solução adequada é uma",
      alternativas: [
        "VPN, que cria um túnel protegido sobre a infraestrutura pública",
        "extranet, que dispensa criptografia por usar acesso restrito",
        "intranet, que funciona como cabo físico entre as suas unidades",
        "rede P2P, que oculta os dados de todos os demais computadores",
        "VLAN, que protege os dados que trafegam pela rede da internet",
      ],
      correta: 0,
      explicacao: "A VPN usa a internet como caminho, mas cria um túnel protegido, em geral com criptografia.",
      explicacaoErradas:
        "“extranet” define quem acessa, e não protege o caminho. “intranet” não é um cabo físico. “rede P2P” define papéis entre máquinas e não oculta nada. “VLAN” separa segmentos de uma rede local, e não protege o tráfego pela internet.",
      pegadinha: "Achar que VPN exige linha própria. Ela usa a infraestrutura pública.",
      conhecimento: "VPN: rede privada sobre infraestrutura pública.",
    },
    {
      topico: "Comparação",
      subassunto: "Quem acessa cada rede",
      dificuldade: 4,
      raciocinio: "Pensar em quem está autorizado em cada uma.",
      enunciado: "Quanto ao público de cada rede, a relação correta é",
      alternativas: [
        "internet: só usuários cadastrados; intranet: público em geral",
        "extranet: público em geral; intranet: só parceiros externos",
        "internet: público em geral; extranet: externos autorizados",
        "intranet: externos autorizados; extranet: só os servidores",
        "extranet: só os servidores; internet: só parceiros externos",
      ],
      correta: 2,
      explicacao: "A internet é aberta ao público. A extranet libera parte da rede privada a externos autorizados.",
      explicacaoErradas:
        "“internet: só usuários cadastrados” erra: ela é aberta. “extranet: público em geral” erra: o acesso é autorizado. “intranet: externos autorizados” troca as duas redes. “extranet: só os servidores” descreve a intranet.",
      pegadinha: "Trocar intranet por extranet. O prefixo “extra” indica quem vem de fora.",
      conhecimento: "Internet: todos. Intranet: internos. Extranet: internos e externos autorizados.",
    },
    {
      topico: "Intranet",
      subassunto: "Rede sem internet",
      dificuldade: 5,
      raciocinio: "A intranet depende da rede interna, e não da internet.",
      enunciado:
        "O link de internet de um posto caiu, mas a rede interna continua ligada. O sistema interno está em um servidor do próprio prédio. Nessa situação, os agentes",
      alternativas: [
        "perdem a intranet, pois ela depende sempre da internet",
        "acessam a intranet só por meio de uma VPN, pois o link caiu",
        "podem seguir usando a intranet pela rede interna do posto",
        "passam a usar a extranet, que assume no lugar da intranet",
        "só acessam por cabo coaxial, pois a rede sem fio foi desligada",
      ],
      correta: 2,
      explicacao: "A intranet roda na rede interna. Se o servidor está no prédio, ela continua a funcionar.",
      explicacaoErradas:
        "“perdem a intranet” supõe uma dependência que não existe. “só por meio de uma VPN” erra: a VPN usa a internet, que caiu. “passam a usar a extranet” erra: ela não substitui a intranet. “cabo coaxial” não tem relação com o caso.",
      pegadinha: "Associar navegador a internet. O navegador também abre sistemas internos.",
      conhecimento: "Intranet pode existir sem ligação com a internet.",
    },
    {
      topico: "Acesso remoto",
      subassunto: "Entrar de fora do prédio",
      dificuldade: 5,
      raciocinio: "O acesso de fora é possível, mas precisa ser autorizado e protegido.",
      enunciado:
        "Em viagem, um servidor precisa consultar um sistema disponível apenas na rede interna do órgão, usando a internet do hotel. Esse acesso",
      alternativas: [
        "é impossível, pois a rede interna nunca aceita conexão externa",
        "torna o sistema público para todos os usuários da internet",
        "é possível, se autorizado, e pode usar uma VPN para proteção",
        "exige que o hotel esteja na mesma rede local do próprio órgão",
        "dispensa identificação, pois o servidor já pertence ao órgão",
      ],
      correta: 2,
      explicacao: "Com autorização, é possível entrar em sistemas internos de fora. A VPN protege esse caminho.",
      explicacaoErradas:
        "“é impossível” ignora o acesso remoto autorizado. “torna o sistema público” erra: o acesso segue restrito. “mesma rede local” erra: a VPN liga redes distantes. “dispensa identificação” erra: o controle de acesso continua.",
      pegadinha: "Achar que privado significa acessível só de dentro do prédio.",
      conhecimento: "Restrito quer dizer controlado, e não preso a um local.",
    },
  ],
};

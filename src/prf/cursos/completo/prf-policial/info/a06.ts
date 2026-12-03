import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-06",
  resumo: {
    ideia:
      "Esta aula junta três temas: conversa em grupo por e-mail, arquivos de áudio e vídeo, e acesso a um computador à distância. São 14 blocos: lista de distribuição; lista de discussão; grupo de discussão, chat e fórum; formatos de vídeo; formatos de áudio; reprodutores de mídia; streaming; podcast; codec; contêiner; acesso remoto: conceito e meios; vantagens do acesso remoto; linha de comando: Telnet, SSH e PuTTY; acesso gráfico: VNC, RDP e programas comerciais.",
    itens: [
      {
        parte: "1. Lista de distribuição",
        termo: "Lista de distribuição",
        faz: "Uma coleção de contatos para enviar a mesma mensagem a muitas pessoas de uma vez. É a mala direta.",
        pista: "Mão única: quem recebe não responde para a lista.",
      },
      {
        termo: "Para que serve",
        faz: "Avisos e anúncios, como a propaganda de uma loja. Quem cadastra o e-mail em um site para receber novidades entra em uma lista assim.",
      },
      {
        termo: "Mailing list",
        faz: "Expressão em inglês que pode querer dizer lista de distribuição ou lista de discussão. Por ser ambígua, já houve questão anulada por causa dela.",
      },
      {
        parte: "2. Lista de discussão",
        termo: "Lista de discussão",
        faz: "Grupo que debate um assunto por e-mail. Escreve-se para o endereço da lista, e todos recebem. É uma comunidade virtual de colaboração entre pessoas cadastradas.",
      },
      {
        termo: "Como a mensagem chega",
        faz: "A mensagem vai para o endereço da lista, e não para cada pessoa. O servidor da lista repassa uma cópia a todos os inscritos.",
        pista: "A lista é criada em um servidor de e-mail (servidor de listas), e não no computador de quem envia.",
      },
      {
        termo: "Características",
        faz: "Mão dupla: todos podem escrever e responder. Assíncrona: cada um lê e responde quando puder. Pode ser pública ou privada.",
      },
      {
        termo: "O que precisa",
        faz: "Só um endereço de e-mail. Não precisa instalar programa nem abrir página web, porque usa a própria estrutura do e-mail.",
      },
      {
        termo: "Pontos fracos",
        faz: "Como usa só o e-mail, tem poucas ferramentas de gestão e é difícil achar uma mensagem antiga.",
      },
      {
        parte: "3. Grupo de discussão, chat e fórum",
        termo: "Grupo de discussão",
        faz: "Também funciona por e-mail, mas as mensagens são vistas, em geral, em uma página web, como um fórum. As mensagens ficam organizadas em tópicos.",
      },
      {
        termo: "Moderador e administrador",
        faz: "O moderador libera a entrada de membros e aprova as mensagens. O administrador define as regras. Por isso, nem tudo que se envia chega a todos.",
        pista: "Lista de discussão: tudo vai para todos. Grupo de discussão: há moderação.",
      },
      {
        termo: "Fórum",
        faz: "Precisa de um servidor, que guarda as mensagens e as páginas do grupo.",
      },
      {
        termo: "Chat",
        faz: "Conversa em tempo real (síncrona). Não é grupo de discussão: grupos e listas são assíncronos.",
        pista: "Blog e fotolog (diário de textos e fotos na web) também não são grupos de discussão.",
      },
      {
        parte: "4. Formatos de vídeo",
        termo: "Formatos de vídeo",
        faz: "MPEG, MP4, MKV, MOV, WMV e AVI são exemplos. Também caem RMVB, DivX e AVCHD. Um arquivo de vídeo junta imagem e som.",
        pista: "Não são vídeo: MP3 e WAV (áudio); JPG, PNG, GIF e BMP (imagem); PPT e DOC (documentos).",
      },
      {
        termo: ".avi",
        faz: "Intercala áudio e vídeo em um contêiner. Aceita codecs como DivX e XviD. Comprime menos que MPEG e MOV.",
      },
      {
        termo: ".mp4 e .mov",
        faz: "O MP4 é o contêiner do padrão MPEG-4 (parte 14) e guarda também legendas e imagens. O MOV é um contêiner que roda no macOS e no Windows.",
      },
      {
        termo: ".mkv",
        faz: "Contêiner que junta vários codecs e várias legendas no mesmo arquivo.",
        pista: "Legendas aceitas no MKV: SRT, SSA, USF e VobSub.",
      },
      {
        termo: "Outros formatos de vídeo",
        faz: ".mpeg: comprimido com MPEG-1 ou MPEG-2. .divx: compressão alta, até HD 1080. .rmvb: taxa de bits variável, versão do antigo .rm. .wmv: baseado no contêiner ASF. .avchd: gravação em alta definição nas filmadoras.",
      },
      {
        parte: "5. Formatos de áudio",
        termo: "Formatos de áudio",
        faz: "WAV, MP3, AAC, OGG, WMA, AC3 e MIDI são os mais cobrados.",
      },
      {
        termo: ".wav",
        faz: "Áudio sem compressão, o padrão de forma de onda. Gera arquivo enorme, porque grava até sons que o ouvido não percebe.",
      },
      {
        termo: ".mp3 e .aac",
        faz: "O MP3 é áudio comprimido (MPEG-1, camada 3). Nasceu para guardar só a parte útil do som e diminuir o arquivo. É usado em música e audiolivro. O AAC é uma versão melhorada do MP3.",
      },
      {
        termo: ".ogg",
        faz: "Formato livre e sem patente (Vorbis). No mesmo tamanho, soa melhor que o MP3. Guarda metadados, como nome da música e artista.",
      },
      {
        termo: ".wma e .ac3",
        faz: "O WMA é proprietário, baseado no ASF; guarda metadados e serve para streaming. O AC3 tem até 6 canais e comprime com perda; é usado em DVD, cinema e videogame.",
      },
      {
        termo: ".mid ou .midi",
        faz: "Música sintetizada pelo computador: guarda instruções de notas, e não som gravado. O arquivo é muito pequeno. Era o toque dos celulares antigos.",
      },
      {
        parte: "6. Reprodutores de mídia",
        termo: "Reprodutor de mídia",
        faz: "Programa que toca áudio e vídeo. Ele usa codecs para abrir os arquivos.",
      },
      {
        termo: "Windows Media Player",
        faz: "Reprodutor proprietário que vem com o Windows. Toca muitos formatos (WMA, WMV, AVI, MPEG, MP3, MIDI, WAV, MOV e outros). Também copia música de CD, grava CD, sincroniza com tocador de MP3 e dava acesso a lojas de música on-line.",
        pista: "Nas questões, é a resposta para “programa do Windows que toca vídeo”. Não é editor de texto.",
      },
      {
        termo: "VLC",
        faz: "Reprodutor gratuito e de código aberto. Toca quase todos os formatos e também faz streaming.",
      },
      {
        termo: "Outros reprodutores",
        faz: "RealPlayer: proprietário, toca vídeo, música e rádio pela internet. iTunes: toca e organiza mídias e vendia conteúdo com proteção contra cópia (DRM). QuickTime: estrutura multimídia proprietária.",
      },
      {
        parte: "7. Streaming",
        termo: "Streaming",
        faz: "Reproduz o conteúdo enquanto os dados chegam, sem esperar o arquivo inteiro. É a transmissão contínua. Stream quer dizer corrente, fluxo de água.",
      },
      {
        termo: "Ainda há download",
        faz: "O download e a reprodução acontecem ao mesmo tempo. O que não existe é o download completo antes de assistir.",
        pista: "Questão que diz “assistir sem nenhum download” está errada.",
      },
      {
        termo: "Onde se usa",
        faz: "Sites de vídeo e de música, rádio on-line, jogos on-line e transmissões ao vivo. Funciona pela internet e também em rede sem fio. Áudio e vídeo vão no mesmo fluxo.",
      },
      {
        termo: "Dados de streaming",
        faz: "Dados gerados sem parar, em grande volume e alta velocidade, vindos de várias fontes. Existem ferramentas próprias para processar esse tipo de dado.",
      },
      {
        parte: "8. Podcast",
        termo: "Podcast",
        faz: "Programa de áudio (às vezes de vídeo) sobre um tema, publicado na internet em episódios: entrevistas, debates, notícias. Pode ser ouvido on-line ou baixado automaticamente por quem assina.",
      },
      {
        termo: "Podcast não é formato",
        faz: "Podcast não é formato de compressão. O episódio fica guardado em um formato de áudio, como o MP3.",
        pista: "Não tem relação com biblioteca, imagem de alta qualidade, nuvem ou televisão.",
      },
      {
        parte: "9. Codec",
        termo: "Codec",
        faz: "Programa que codifica (comprime) e decodifica (descomprime) áudio e vídeo. O nome junta codificador e decodificador.",
      },
      {
        termo: "Sem codec, não toca",
        faz: "Para tocar um arquivo, o computador precisa do mesmo codec que o comprimiu. Exemplo: um AVI feito com XviD só abre com o XviD instalado.",
        pista: "Para baixar um arquivo não é preciso codec. Codec serve para criar e para reproduzir mídia.",
      },
      {
        termo: "Como comprime",
        faz: "Pense em uma mensagem de celular escrita sem as vogais: fica menor, e quem conhece a regra ainda entende.",
      },
      {
        termo: "Com perda × sem perda",
        faz: "Sem perda: ao descomprimir, volta o original exato. Com perda: descarta parte da informação para comprimir mais, e a qualidade cai um pouco. Exemplos com perda: XviD, DivX, RMVB e WMV.",
      },
      {
        termo: "O que não é codec",
        faz: "BMP e JPEG são formatos de imagem. Unicode é um padrão de texto. MP4 e MKV são contêineres.",
      },
      {
        parte: "10. Contêiner",
        termo: "Contêiner",
        faz: "Embalagem que junta vídeo, áudio, legendas e metadados em um só arquivo. Os metadados ajudam a sincronizar o som com a imagem.",
      },
      {
        termo: "Para que serve o contêiner",
        faz: "Facilita transmitir e guardar a mídia. Antes dele, cada parte (som e imagem) era tratada por um programa diferente.",
        pista: "Já caiu como certo: o contêiner junta áudio, vídeo e metadados para otimizar a transmissão e o armazenamento.",
      },
      {
        termo: "Codec e contêiner",
        faz: "Codec comprime e descomprime. Contêiner guarda vídeo, áudio e legendas no mesmo arquivo. Exemplos de contêiner: AVI, MP4, MKV e MOV.",
        pista: "Codec = quem comprime. Contêiner = a caixa.",
      },
      {
        parte: "11. Acesso remoto: conceito e meios",
        termo: "Acesso remoto",
        faz: "Usar um computador que está longe como se estivesse na frente dele. Também se chama acesso à distância ou login remoto. Serve para teletrabalho, suporte técnico e manutenção fora do horário.",
        pista: "Os computadores podem ser diferentes entre si. Dá para controlar até pelo celular.",
      },
      {
        termo: "Por onde passa",
        faz: "Pela rede local (LAN), por rede ampla (WAN) ou por VPN. A conexão pode ser discada ou de banda larga: ISDN, DSL, cabo, fibra ou sem fio.",
        pista: "Já caiu: o acesso à distância pode ser feito por conexão discada.",
      },
      {
        termo: "Sem internet também",
        faz: "Dá para acessar outra máquina na mesma rede local, na intranet ou por linha dedicada. A linha dedicada entre duas redes é mais rápida, porém mais cara.",
      },
      {
        termo: "VPN",
        faz: "Usa a internet, mas com criptografia e túnel. Ainda é o meio mais comum de acesso remoto.",
      },
      {
        termo: "O que o acesso exige",
        faz: "Um programa nas duas máquinas, ou um serviço pelo navegador. As duas precisam permitir o acesso. Pode pedir senha e o endereço IP. Alguns serviços dispensam conta: basta mandar um convite.",
      },
      {
        termo: "Segurança do acesso",
        faz: "O serviço pode usar autenticação e criptografia. Protocolos comuns: SSH, RDP e VNC.",
      },
      {
        parte: "12. Vantagens do acesso remoto",
        termo: "Expansão geográfica",
        faz: "Conversar à distância com fornecedores, clientes e parceiros. A equipe colabora de qualquer lugar, sem viagens desnecessárias.",
      },
      {
        termo: "Acesso fácil à informação",
        faz: "Os dados da empresa ficam à mão, até de casa, sem pen drive.",
      },
      {
        termo: "Economia de tempo e custo",
        faz: "Menos gastos com passagem, combustível, hotel, impressão e papel. As respostas saem mais rápido.",
      },
      {
        termo: "Aumento de produtividade",
        faz: "As tarefas ficam mais práticas e rápidas. Sobra tempo para trabalho estratégico, projetos e treinamento.",
      },
      {
        parte: "13. Linha de comando: Telnet, SSH e PuTTY",
        termo: "Telnet e SSH",
        faz: "Os dois dão acesso remoto por linha de comando, no modelo cliente-servidor. Telnet (porta 23) não criptografa. SSH (porta 22) criptografa: é a evolução segura do Telnet.",
        pista: "Errado dizer que Telnet e SSH garantem comunicação segura: só o SSH criptografa. Para bloquear o Telnet no firewall, bloqueia-se a porta 23.",
      },
      {
        termo: "SSH no Windows",
        faz: "O SSH é nativo do Linux. No Windows, antes não vinha de fábrica; hoje já vem.",
      },
      {
        termo: "PuTTY",
        faz: "Programa cliente para acesso remoto por linha de comando. É um emulador de terminal livre e de código aberto, para Windows e Linux. Funciona como cliente SSH e como cliente Telnet.",
        pista: "Caso clássico: do Windows, acessar um servidor Linux e rodar comandos nele.",
      },
      {
        parte: "14. Acesso gráfico: VNC, RDP e programas comerciais",
        termo: "Acesso gráfico",
        faz: "VNC, TeamViewer e LogMeIn mostram a tela da outra máquina. Dá para usar mouse e teclado nela, abrir programas e mexer em arquivos.",
        pista: "A Conexão de Área de Trabalho Remota é nativa do Windows.",
      },
      {
        termo: "VNC",
        faz: "Protocolo aberto de acesso gráfico, muito usado em suporte e manutenção. Vários programas usam o VNC.",
      },
      {
        termo: "Área de Trabalho Remota",
        faz: "A Conexão de Área de Trabalho Remota (RDC) vem no Windows. Usa o protocolo RDP, pela rede local ou pela internet. Dá acesso a todos os aplicativos, arquivos e recursos de rede da outra máquina.",
        pista: "Não vem no Linux, que só pode ter clientes RDP. Não usa HTTP. O serviço de terminal do Windows (WTS) também usa RDP. O macOS tem a própria área de trabalho remota.",
      },
      {
        termo: "TeamViewer e LogMeIn",
        faz: "Programas comerciais de acesso gráfico, com protocolo próprio. Rodam em vários sistemas, inclusive no celular, mas não são nativos de nenhum.",
      },
      {
        termo: "ID e senha temporária",
        faz: "No TeamViewer, cada máquina tem uma ID e uma senha temporária, que muda toda vez que o programa abre. Quem recebe as duas pode se conectar. É grátis para uso pessoal; empresa paga assinatura.",
        pista: "Não precisa estar na mesma rede nem usar VPN.",
      },
      {
        termo: "Outras funções",
        faz: "Suporte remoto (usado até em perícia digital), transferência e compartilhamento de arquivos, impressão, videoconferência, reuniões, chat, lista de contatos, gestão remota (segurança, backup e monitoramento) e realidade aumentada, que junta informação virtual à imagem real da câmera.",
        pista: "Não desfragmenta disco, não é navegador e não cria máquina virtual. Ping, Netstat e IPConfig são comandos de rede, não programas de acesso remoto.",
      },
    ],
    cuidado:
      "MP4 e MKV não são codecs. São contêineres, que guardam dados comprimidos por codecs. Outras pegadinhas: streaming também baixa, só não baixa tudo antes; para baixar arquivo não precisa de codec; podcast não é formato de compressão; chat é síncrono e não é grupo de discussão; o Telnet não criptografa; a Área de Trabalho Remota é nativa do Windows, não do Linux; o TeamViewer não é nativo de sistema nenhum; acesso remoto funciona sem internet, na rede local.",
  },
  questoes: [
    {
      topico: "Multimídia",
      subassunto: "Contêiner e codec",
      dificuldade: 5,
      raciocinio: "Um embala, o outro comprime.",
      enunciado:
        "Um vídeo de fiscalização foi salvo em um único arquivo .mkv, com imagem, duas faixas de áudio e legendas. Sobre esse arquivo, é correto afirmar que",
      alternativas: [
        "o MKV é um contêiner, que guarda dados tratados por codecs",
        "o MKV é um codec só de áudio, que não aceita faixas de vídeo",
        "o MKV é um codec e impede o uso de legendas em outro idioma",
        "o contêiner comprime a imagem, e o codec só guarda as legendas",
        "cada faixa de áudio exige um arquivo .mkv próprio e separado",
      ],
      correta: 0,
      explicacao: "O contêiner reúne vídeo, áudio e legendas. Os codecs comprimem e descomprimem esses dados.",
      explicacaoErradas:
        "“codec só de áudio” e “é um codec” erram a natureza do MKV. “o contêiner comprime” inverte os papéis. “exige um arquivo próprio” nega a função do contêiner.",
      pegadinha: "Chamar a extensão do arquivo de codec.",
      conhecimento: "Contêiner é a caixa. Codec é a forma de comprimir o conteúdo.",
    },
    {
      topico: "Multimídia",
      subassunto: "Streaming",
      dificuldade: 4,
      raciocinio: "No streaming, a reprodução não espera o fim da transferência.",
      enunciado:
        "A central assiste à gravação de uma câmera pela rede, e a imagem começa alguns segundos depois do clique, sem que o arquivo inteiro tenha sido baixado. Isso caracteriza",
      alternativas: [
        "cópia completa do arquivo para o disco antes da exibição",
        "streaming, que reproduz enquanto os dados vão chegando",
        "compressão sem perda, que dispensa o uso da rede de dados",
        "envio por FTP, que só abre o vídeo no fim da transferência",
        "acesso remoto por SSH, que mostra a tela da outra máquina",
      ],
      correta: 1,
      explicacao: "No streaming, o conteúdo é reproduzido à medida que os dados chegam.",
      explicacaoErradas:
        "“cópia completa” é o download. “compressão sem perda” reduz o arquivo, mas não define o envio. “envio por FTP” transfere arquivos. “acesso remoto por SSH” é linha de comando.",
      pegadinha: "Confundir streaming com download. O download termina antes de abrir.",
      conhecimento: "Streaming: reproduzir durante a transferência.",
    },
    {
      topico: "Acesso remoto",
      subassunto: "Telnet e SSH",
      dificuldade: 4,
      raciocinio: "Linha de comando com criptografia aponta para o SSH.",
      enunciado:
        "Um técnico vai administrar um roteador à distância, por linha de comando, com a comunicação criptografada. O protocolo e a porta padrão adequados são",
      alternativas: [
        "Telnet, na porta 23, por criptografar a sessão",
        "FTP, na porta 21, por ser feito para comandos remotos",
        "HTTP, na porta 80, por proteger a linha de comando",
        "SSH, na porta 22",
        "Telnet, na porta 22, que é a sua versão com criptografia",
      ],
      correta: 3,
      explicacao: "O SSH dá acesso remoto por linha de comando, com criptografia, na porta 22.",
      explicacaoErradas:
        "“Telnet, na porta 23” não criptografa. “FTP” transfere arquivos. “HTTP” serve páginas web, sem proteção. “Telnet, na porta 22” mistura o protocolo com a porta do SSH.",
      pegadinha: "Achar que Telnet e SSH são iguais. Só o SSH protege a sessão.",
      conhecimento: "Telnet envia tudo em texto claro, inclusive a senha.",
    },
    {
      topico: "Acesso remoto",
      subassunto: "Ferramentas gráficas",
      dificuldade: 5,
      raciocinio: "O pedido é de tela completa e de recurso que já vem no Windows.",
      enunciado:
        "Um técnico quer ver e operar a tela de um computador Windows à distância, usando um recurso que já vem no sistema. A ferramenta adequada é",
      alternativas: [
        "a Conexão de Área de Trabalho Remota",
        "o PuTTY, nativo do Windows e com acesso à tela da máquina",
        "o Telnet, que exibe a interface gráfica do outro computador",
        "o VNC, que acompanha toda instalação padrão do Windows",
        "o TeamViewer, que vem instalado em toda cópia do Windows",
      ],
      correta: 0,
      explicacao: "A Conexão de Área de Trabalho Remota é nativa do Windows e mostra a tela do outro computador.",
      explicacaoErradas:
        "“PuTTY” é de terceiros e trabalha com linha de comando. “Telnet” não exibe interface gráfica. “VNC” e “TeamViewer” são gráficos, mas não vêm no Windows.",
      pegadinha: "Marcar uma ferramenta conhecida sem ver a condição de já vir no sistema.",
      conhecimento: "Gráfico e nativo do Windows: Área de Trabalho Remota.",
    },
    {
      topico: "Listas e grupos",
      subassunto: "Distribuição ou discussão",
      dificuldade: 5,
      raciocinio: "Se há debate entre os participantes, não é mala direta.",
      enunciado:
        "Agentes cadastrados enviam mensagens a um único endereço, que as repassa a todos. Eles respondem e debatem o tema pelo próprio e-mail, sem abrir nenhuma página. Isso é",
      alternativas: [
        "uma lista de distribuição, em que só o autor pode enviar",
        "uma lista de discussão",
        "um grupo de discussão, que só é lido por uma página web",
        "um fórum, que exige que todos usem o mesmo navegador web",
        "uma mala direta, em que todos os inscritos respondem a todos",
      ],
      correta: 1,
      explicacao: "Na lista de discussão, escreve-se para o endereço da lista, e os participantes debatem por e-mail.",
      explicacaoErradas:
        "“lista de distribuição” e “mala direta” são a mesma coisa, sem debate. “grupo de discussão” costuma ser visto em página web. “fórum” também é lido em página, e não exige navegador específico.",
      pegadinha: "Trocar distribuição por discussão. Só a segunda tem conversa.",
      conhecimento: "Usa-se o endereço da lista, e não o de cada participante.",
    },
    {
      topico: "Multimídia",
      subassunto: "Extensões de vídeo",
      dificuldade: 4,
      raciocinio: "Separar o que é vídeo do que é imagem e documento.",
      enunciado: "Todas as extensões abaixo são usadas para vídeo em",
      alternativas: [
        ".mp4, .jpg e .mkv",
        ".mov, .mkv e .csv",
        ".wmv, .png e .mp4",
        ".txt, .avi e .mov",
        ".mp4, .wmv e .mov",
      ],
      correta: 4,
      explicacao: "MP4, WMV e MOV são formatos de vídeo.",
      explicacaoErradas:
        "“.mp4, .jpg e .mkv” e “.wmv, .png e .mp4” têm extensões de imagem. “.mov, .mkv e .csv” tem uma extensão de planilha. “.txt, .avi e .mov” tem uma extensão de texto.",
      pegadinha: "Ler só as duas primeiras extensões de cada conjunto.",
      conhecimento: "A extensão indica o tipo do arquivo, mas não prova o conteúdo.",
    },
  ],
};

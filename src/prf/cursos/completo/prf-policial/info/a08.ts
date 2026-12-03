import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-08",
  resumo: {
    ideia:
      "WhatsApp e Telegram são mensageiros. A diferença que mais cai é onde as mensagens ficam e como elas são protegidas: o WhatsApp guarda no aparelho e criptografa tudo de ponta a ponta; o Telegram guarda na nuvem e só o chat secreto tem ponta a ponta. São 30 blocos: WhatsApp: o que é; cadastro e confirmação do número; aparelhos conectados; contatos, online e visto por último; status; mensagens temporárias e visualização única; apagar, editar e encaminhar; conversa em um clique e QR code; grupos do WhatsApp; formatação do texto; tiques e dados da mensagem; lista de transmissão; outros recursos de conversa; localização; backup e transferência; notificações e arquivos de mídia; mensagens de voz e de vídeo; chamadas de voz e de vídeo; comunidades; criptografia de ponta a ponta; controle de privacidade e LGPD; bloquear e denunciar; segurança da conta; WhatsApp Pay; WhatsApp Business; Telegram: o que é; Telegram × WhatsApp; chat secreto e proteção da conta; grupos e canais do Telegram; nome de usuário, t.me e bots.",
    itens: [
      {
        parte: "1. WhatsApp: o que é",
        termo: "WhatsApp",
        faz: "Aplicativo gratuito de mensagens instantâneas pela internet: texto, voz, fotos, vídeos, documentos e chamadas de voz e de vídeo. Funciona em celular, tablet, computador (versão web e de mesa) e relógio.",
      },
      {
        termo: "Origem do WhatsApp",
        faz: "Criado em 2009 como alternativa ao SMS. Em 2014 foi comprado pelo Facebook; hoje a dona é a Meta. O nome vem de uma expressão em inglês que quer dizer “E aí?”.",
        pista: "Muitas questões chamam o WhatsApp de rede social.",
      },
      {
        parte: "2. Cadastro e confirmação do número",
        termo: "Cadastro no WhatsApp",
        faz: "Baixa-se o aplicativo na loja do celular. A conta nasce do número de telefone, que é confirmado por um código de seis dígitos.",
        pista: "Só dá para confirmar um número que é seu, com chip ativo e que recebe SMS e ligações. Número de VoIP não serve.",
      },
      {
        termo: "Três jeitos de confirmar",
        faz: "Código por SMS, chamada de voz (é preciso atender e ouvir o código) ou ligação não atendida (o aplicativo encerra sozinho a ligação e confere o registro).",
        pista: "A ligação não atendida pede duas permissões: gerenciar ligações e ler o registro de ligações. Sem elas, só por SMS ou por voz.",
      },
      {
        termo: "Problemas na confirmação",
        faz: "Sinal fraco ou roaming podem fazer falhar. Passou do tempo limite? É preciso esperar para pedir outro código; não dá para acelerar.",
      },
      {
        parte: "3. Aparelhos conectados",
        termo: "Aparelhos conectados",
        faz: "O celular principal conecta até quatro aparelhos ao mesmo tempo: WhatsApp Web, aplicativo de computador, tablets e celulares extras. Cada um funciona de forma independente, com criptografia de ponta a ponta.",
      },
      {
        termo: "Como conectar",
        faz: "Abre-se o WhatsApp no aparelho novo, e o celular principal lê o QR code da tela (em Aparelhos conectados). Antes, o celular pede a biometria ou o PIN de desbloqueio.",
        pista: "A ligação entre computador e celular é feita pelo QR code, e não por senha nem por cabo.",
      },
      {
        termo: "Celular desligado",
        faz: "O celular principal não precisa ficar com internet para os outros aparelhos funcionarem. Mas, se ele ficar mais de 14 dias sem uso, os outros aparelhos são desconectados.",
      },
      {
        termo: "Histórico no aparelho novo",
        faz: "O celular principal manda uma cópia criptografada das mensagens mais recentes, que fica guardada no aparelho novo. Nem tudo é sincronizado: o aplicativo de computador traz mais mensagens que o WhatsApp Web. O histórico completo fica no celular.",
      },
      {
        termo: "Desconectar",
        faz: "Pelo celular principal ou no próprio aparelho conectado. É uma boa medida de segurança.",
      },
      {
        parte: "4. Contatos, online e visto por último",
        termo: "Contatos",
        faz: "Adiciona-se contato ao criar conversa, pelos dados da conversa ou por um grupo. O WhatsApp reconhece quais contatos da agenda já usam o aplicativo.",
        pista: "Ao carregar os contatos, o WhatsApp lê todos os números da agenda, até de quem não usa o aplicativo. Isso costuma acontecer todo dia.",
      },
      {
        termo: "Online",
        faz: "O aplicativo da pessoa está aberto e conectado agora. Não quer dizer que ela leu a mensagem.",
      },
      {
        termo: "Visto por último",
        faz: "Mostra a última vez que a pessoa usou o WhatsApp. Nas configurações de privacidade, escolhe-se quem vê o visto por último e o online.",
      },
      {
        parte: "5. Status",
        termo: "Status",
        faz: "Texto, foto, vídeo ou GIF que some em 24 horas, com criptografia de ponta a ponta. Por padrão, vai para todos os contatos; dá para escolher só alguns.",
        pista: "Para ver o status um do outro, os dois precisam ter o número salvo na agenda.",
      },
      {
        termo: "Status e confirmação de leitura",
        faz: "Quem desliga a confirmação de leitura não vê quem viu seus status. Mudar a privacidade não altera status já publicados.",
      },
      {
        termo: "Outras ações do status",
        faz: "Compartilhar no Facebook Stories e em outros aplicativos, encaminhar e silenciar o status de um contato.",
      },
      {
        parte: "6. Mensagens temporárias e visualização única",
        termo: "Mensagens temporárias",
        faz: "Recurso opcional: as mensagens somem depois de 24 horas, 7 dias ou 90 dias. Vale só para as mensagens novas. Mensagem salva na conversa não some.",
        pista: "Na conversa individual, qualquer um dos dois liga ou desliga.",
      },
      {
        termo: "Visualização única",
        faz: "Foto ou vídeo que some depois de aberto uma vez. Não vai para a galeria e não pode ser encaminhado, salvo, favoritado nem compartilhado. Quem enviou também não vê de novo.",
        pista: "Precisa ser escolhida a cada envio. Se não for aberta em 14 dias, a mídia some.",
      },
      {
        termo: "Visualização única e backup",
        faz: "Só volta pelo backup se a cópia foi feita antes de a mídia ser aberta.",
      },
      {
        parte: "7. Apagar, editar e encaminhar",
        termo: "Apagar mensagem",
        faz: "Para todos (útil quando foi para a conversa errada) ou só para você. O admin do grupo pode apagar mensagens problemáticas para todos.",
      },
      {
        termo: "Editar mensagem",
        faz: "Dá para editar até 15 minutos depois de enviar.",
      },
      {
        termo: "Limite de encaminhamento",
        faz: "Encaminha-se para até cinco conversas de uma vez. A mensagem leva a etiqueta “Encaminhada”.",
        pista: "Mensagem que já passou por cinco ou mais conversas vira “Encaminhada com frequência” e só vai para uma conversa por vez. Isso freia boatos e notícias falsas.",
      },
      {
        parte: "8. Conversa em um clique e QR code",
        termo: "Conversa em um clique",
        faz: "Link que abre conversa com um número sem salvá-lo na agenda: wa.me/ seguido do número completo, com código do país. Sem +, zeros, parênteses ou traços.",
      },
      {
        termo: "QR code do contato",
        faz: "Outras pessoas leem o seu QR code e já salvam você como contato. Ele não expira, a não ser que seja redefinido ou que a conta seja apagada.",
        pista: "Mande só para quem você confia: o QR code pode ser repassado.",
      },
      {
        parte: "9. Grupos do WhatsApp",
        termo: "Tamanho do grupo",
        faz: "Até 1.024 participantes.",
        pista: "Questões antigas falam em 256: era o limite da época. Hoje, 256 é o limite da lista de transmissão.",
      },
      {
        termo: "Link de convite",
        faz: "O admin cria o link. Quem recebe entra sem pedir licença, e pode repassar. O admin pode redefinir o link quando quiser.",
      },
      {
        termo: "O que o participante pode",
        faz: "Por padrão, todos enviam mensagem e mudam nome, imagem e descrição do grupo. O admin pode limitar isso só aos admins.",
      },
      {
        termo: "Admins",
        faz: "Só admin adiciona e remove participantes. Qualquer admin promove outro, sem limite de admins. Quem criou o grupo só deixa de ser admin se sair. Se o único admin sai, um participante vira admin ao acaso.",
      },
      {
        termo: "Autorizar novos participantes",
        faz: "Quando ligado, o admin aprova cada pedido de entrada. Vem desligado.",
      },
      {
        termo: "Sair e voltar",
        faz: "Quem saiu duas vezes espera 24 horas para ser adicionado de novo; a espera cresce a cada saída, até 81 dias. Pelo link de convite não há espera.",
      },
      {
        termo: "Apagar o grupo",
        faz: "Só o admin: remove todos os participantes e depois sai. Os outros ainda veem o grupo, mas não enviam mensagens.",
      },
      {
        termo: "Menção com @",
        faz: "Digita-se @ e escolhe-se o participante. Ele é avisado mesmo com o grupo silenciado.",
      },
      {
        parte: "10. Formatação do texto",
        termo: "Formatação",
        faz: "Negrito: *texto*. Itálico: _texto_. Tachado: ~texto~. Monoespaçado: três acentos graves antes e depois, ```texto```.",
        pista: "Asterisco = negrito; sublinhado = itálico. Não dá para desligar a formatação.",
      },
      {
        parte: "11. Tiques e dados da mensagem",
        termo: "Tiques",
        faz: "Um tique cinza: enviada. Dois tiques cinza: entregue ao celular ou a um aparelho conectado da pessoa, mesmo com o celular desligado. Dois tiques azuis: lida.",
        pista: "No grupo, os dois tiques só aparecem quando todos recebem; ficam azuis quando todos leem.",
      },
      {
        termo: "Dados da mensagem",
        faz: "Entregue (chegou, mas não foi aberta), lida, vista (a mensagem de voz foi vista, mas não ouvida) e reproduzida (foi ouvida).",
      },
      {
        termo: "Sem tique azul",
        faz: "Pode ser confirmação de leitura desligada, bloqueio, conversa ainda não aberta ou problema de conexão.",
      },
      {
        parte: "12. Lista de transmissão",
        termo: "Lista de transmissão",
        faz: "Lista salva de contatos para mandar a mesma mensagem a vários de uma vez, sem escolher todos de novo a cada envio. Até 256 contatos por lista; número de listas sem limite.",
      },
      {
        termo: "Como chega",
        faz: "Cada um recebe como conversa individual. As respostas voltam só para você, também em conversa individual: os outros da lista não veem.",
        pista: "Só recebe quem tem o seu número salvo na agenda. Para todos conversarem entre si, é preciso criar um grupo.",
      },
      {
        parte: "13. Outros recursos de conversa",
        termo: "Pesquisa",
        faz: "Acha mensagens, fotos, vídeos, links, GIFs, áudios e documentos nas conversas.",
      },
      {
        termo: "Fixar e favoritar",
        faz: "Fixar põe até três conversas no topo da lista. Favoritar marca mensagens dentro de uma conversa, para achar depois.",
      },
      {
        termo: "Arquivar",
        faz: "Esconde a conversa da lista, sem apagar.",
      },
      {
        termo: "Reações",
        faz: "Emoji em resposta a uma mensagem. Uma reação por pessoa em cada mensagem. Não dá para esconder as reações nem a contagem; em mensagem temporária, a reação some junto.",
      },
      {
        termo: "Enquetes",
        faz: "Perguntas com opções, respondidas em tempo real. Para tirar o voto, toca-se de novo na opção. Quem cria escolhe se aceita mais de uma resposta.",
      },
      {
        termo: "Mensagem para você",
        faz: "Conversa consigo mesmo, para anotações e lembretes. Não tem chamada, não silencia, não bloqueia e não mostra visto por último.",
      },
      {
        parte: "14. Localização",
        termo: "Localização em tempo real",
        faz: "A pessoa escolhe por quanto tempo compartilha e pode parar quando quiser. Depois, os outros veem só uma imagem parada da última posição.",
      },
      {
        termo: "Localização atual",
        faz: "Manda uma imagem parada de onde o aparelho está no momento do envio. Não acompanha o movimento.",
      },
      {
        parte: "15. Backup e transferência",
        termo: "Onde fica o backup",
        faz: "No Google Drive (Android) ou no iCloud (iPhone). O backup automático pode ser diário, semanal ou mensal.",
        pista: "Google Drive pede conta Google ativa, Google Play Services, espaço livre e boa conexão. iCloud pede o ID Apple, iCloud Drive ligado e espaço de pelo menos 2,05 vezes o tamanho do backup; melhor pelo Wi-Fi.",
      },
      {
        termo: "Restaurar",
        faz: "Exige o mesmo número de telefone e a mesma conta usados no backup.",
      },
      {
        termo: "Cópia diária no celular",
        faz: "Todo dia o WhatsApp guarda as conversas no próprio celular, para recuperar caso o aplicativo se corrompa.",
      },
      {
        termo: "Backup criptografado",
        faz: "Opcional: protege o backup na nuvem com ponta a ponta, por uma senha ou por uma chave de 64 dígitos. Nem o WhatsApp lê.",
        pista: "Questão antiga dizia que o backup on-line não tinha criptografia. Hoje ele pode ter.",
      },
      {
        termo: "Transferir conversas",
        faz: "De um Android para outro, leva todo o histórico e as mídias. Não leva mensagens de pagamento nem o histórico de chamadas. Os dados não ficam na nuvem e continuam no aparelho antigo.",
        pista: "Do iPhone para o Android vão conta, foto, conversas, grupos, mídias e configurações. Não vão histórico de chamadas, nome de exibição nem status.",
      },
      {
        parte: "16. Notificações e arquivos de mídia",
        termo: "Notificações",
        faz: "Escolhe-se: avisar mensagens novas, mostrar prévia do texto, avisar reações, sons e toque de chamadas. Sons de conversa não tocam no modo silencioso ou vibrar.",
      },
      {
        termo: "Silenciar grupo",
        faz: "Por um tempo escolhido. As mensagens continuam chegando; só não há aviso.",
      },
      {
        termo: "Download automático",
        faz: "Por padrão, imagens baixam sozinhas pelos dados móveis. Dá para escolher o que baixa nos dados móveis e o que baixa no Wi-Fi.",
      },
      {
        termo: "Emojis, figurinhas e GIFs",
        faz: "Emojis têm tons de pele; o último escolhido vira o padrão. Figurinhas são imagens para conversar, e qualquer um pode criar um aplicativo de figurinhas com os modelos do WhatsApp. GIF é imagem animada.",
      },
      {
        termo: "Fotos e papel de parede",
        faz: "Dá para pôr emoji, texto e desenho nas fotos. Ao encaminhar, a legenda vai junto, mas pode ser trocada. O papel de parede muda em todas as conversas ou em uma só, no tema claro ou escuro.",
      },
      {
        parte: "17. Mensagens de voz e de vídeo",
        termo: "Mensagem de voz",
        faz: "Baixa sozinha. Dá para ouvir antes de enviar e descartar. O cadeado deixa gravar sem segurar o botão.",
      },
      {
        termo: "Mensagem de vídeo",
        faz: "Vídeo de até 60 segundos gravado na conversa. Quem recebe vê uma prévia sem som, que repete três vezes; tocando, abre em tela cheia.",
      },
      {
        parte: "18. Chamadas de voz e de vídeo",
        termo: "Chamadas",
        faz: "Grátis pela internet, mesmo para outro país. Gastam dados, e não minutos do plano. Chamada em grupo: até 32 pessoas.",
        pista: "Na chamada de voz, dá para pedir para virar vídeo. Dá para entrar numa chamada em grupo já em andamento e silenciar um participante.",
      },
      {
        termo: "Chamada no computador",
        faz: "Pede Windows 10 (64 bits) ou macOS recente, câmera, microfone e alto-falante, e o celular e o computador com internet. O material diz que a chamada em grupo ainda não funcionava no computador.",
      },
      {
        termo: "Compartilhar tela",
        faz: "Só na chamada de vídeo. Os outros veem tudo o que está na tela, até senhas. O som do conteúdo não vai junto.",
      },
      {
        parte: "19. Comunidades",
        termo: "Comunidade",
        faz: "Reúne vários grupos sobre um assunto. Qualquer pessoa cria. Até 100 grupos por comunidade.",
      },
      {
        termo: "Grupo de avisos",
        faz: "Criado sozinho em cada comunidade. Só os admins escrevem, e todos os membros recebem.",
      },
      {
        parte: "20. Criptografia de ponta a ponta",
        termo: "Criptografia no WhatsApp",
        faz: "Só quem envia e quem recebe leem: nem o WhatsApp. Vale para texto, foto, vídeo, áudio, documento, status e chamadas. Já vem ligada; não há o que configurar.",
        pista: "Usa o protocolo Signal, desde 2016. As chaves ficam nos aparelhos e mudam a cada mensagem.",
      },
      {
        termo: "Código de segurança",
        faz: "Conferindo esse código, a pessoa confirma que a conversa está protegida. Não dá para mudar a criptografia de uma conversa sem que o usuário veja.",
      },
      {
        termo: "Conversa com empresas",
        faz: "Também conta como ponta a ponta. Depois de chegar, a mensagem segue as regras de privacidade da empresa, que pode usá-la em propaganda.",
      },
      {
        termo: "Pedidos da polícia",
        faz: "O WhatsApp não lê o conteúdo, mas analisa e responde pedidos de autoridades policiais conforme a lei, com prioridade para emergências.",
      },
      {
        parte: "21. Controle de privacidade e LGPD",
        termo: "Controle de privacidade",
        faz: "Reúne num só lugar: quem pode falar com você, seus dados pessoais, a privacidade das conversas e a proteção da conta.",
      },
      {
        termo: "Bloqueio de tela no Web",
        faz: "No WhatsApp Web, pede senha para abrir. Com a tela bloqueada, o conteúdo fica protegido e não aparece notificação.",
      },
      {
        termo: "Direitos na LGPD",
        faz: "Acessar os dados que o WhatsApp tem sobre você, corrigir, apagar, levar para outro serviço (portabilidade), se opor a certos usos e revogar o consentimento.",
      },
      {
        termo: "Apagar a conta",
        faz: "“Apagar minha conta” apaga dados e foto, tira de todos os grupos e apaga o histórico. Antes, dá para exportar as conversas. Para mudar só a foto ou os dados, basta editar o perfil.",
      },
      {
        parte: "22. Bloquear e denunciar",
        termo: "Bloquear",
        faz: "O bloqueado não vê seu visto por último, online, status nem foto. As mensagens, chamadas e status dele não chegam a você.",
        pista: "Ele continua na sua agenda e você na dele. No grupo em comum, um continua vendo as mensagens do outro.",
      },
      {
        termo: "Denunciar",
        faz: "O WhatsApp recebe as cinco últimas mensagens que o usuário ou grupo mandou a você, além do ID e do tipo e horário das mensagens. O denunciado não é avisado. A conta pode ser banida.",
      },
      {
        parte: "23. Segurança da conta",
        termo: "Aviso de tentativa",
        faz: "Se alguém tenta registrar o seu número, o WhatsApp avisa. Sem o código que chega por SMS, a pessoa não consegue roubar a conta.",
        pista: "Nunca passe o código a ninguém. O WhatsApp não sabe dizer quem tentou.",
      },
      {
        termo: "Confirmação em duas etapas",
        faz: "Recurso opcional: um PIN criado pelo usuário, pedido depois de confirmar o número. Dá para cadastrar um e-mail para redefinir o PIN esquecido.",
        pista: "O PIN é diferente do código de seis dígitos do SMS. O aplicativo pede o PIN de vez em quando, e só para de pedir se a função for desligada.",
      },
      {
        parte: "24. WhatsApp Pay",
        termo: "WhatsApp Pay",
        faz: "Envia e recebe dinheiro na conversa, com cartão de débito ou crédito cadastrado. Toca-se no ícone do cifrão e digita-se o valor; para cobrar, usa-se “Solicitar”. Tem criptografia de ponta a ponta.",
      },
      {
        parte: "25. WhatsApp Business",
        termo: "WhatsApp Business",
        faz: "Versão gratuita para pequenas empresas atenderem clientes, no Android e no iPhone. Tem tudo o que o WhatsApp comum tem e mais ferramentas para automatizar, organizar e responder rápido.",
      },
      {
        termo: "Perfil comercial e catálogo",
        faz: "O perfil mostra nome, descrição, endereço, horário, e-mail, site, faixa de preço e o mês e ano em que a conta foi criada. Liga-se à página do Facebook e ao Instagram. O catálogo mostra produtos e serviços.",
      },
      {
        termo: "Ferramentas de mensagem",
        faz: "Respostas rápidas (atalhos para textos e mídias usados sempre), etiquetas com cores ou nomes para organizar conversas, mensagem de ausência automática e filtros de busca.",
      },
      {
        termo: "Anúncios",
        faz: "Anúncios no Facebook e no Instagram que abrem conversa com a empresa no WhatsApp.",
      },
      {
        parte: "26. Telegram: o que é",
        termo: "Telegram",
        faz: "Mensageiro gratuito, com foco em velocidade e segurança. Manda mensagens, fotos, vídeos e arquivos de qualquer tipo (doc, zip, mp3), de até 2 GB cada. É como SMS e e-mail juntos.",
        pista: "Conversas privadas sem anúncios e sem assinatura. Os aplicativos são de código aberto; os servidores, não.",
      },
      {
        termo: "Telegram na nuvem",
        faz: "As mensagens ficam na nuvem e são sincronizadas em todos os aparelhos ao mesmo tempo. Quase não ocupa espaço no celular, graças à nuvem e à limpeza do cache.",
      },
      {
        termo: "Onde funciona",
        faz: "Android, iPhone e tablets, versão web e aplicativos de computador para Windows, macOS e Linux.",
      },
      {
        termo: "Recursos visuais",
        faz: "Busca de GIFs, editor de fotos avançado e plataforma aberta de figurinhas. Tem chamadas de voz e de vídeo e chats de voz em grupo.",
      },
      {
        parte: "27. Telegram × WhatsApp",
        termo: "Nuvem × aparelho",
        faz: "O Telegram é baseado na nuvem: abre a conta em vários aparelhos ao mesmo tempo. O WhatsApp depende do celular principal e guarda o histórico no aparelho.",
      },
      {
        termo: "Tiques do Telegram",
        faz: "Um tique: a mensagem chegou à nuvem e o amigo foi avisado. Dois tiques: lida.",
        pista: "Não existe “entregue ao aparelho”, porque a conta abre em quantos aparelhos a pessoa quiser.",
      },
      {
        termo: "Tamanho de grupo",
        faz: "Telegram: grupos de até 200.000 membros e canais sem limite de inscritos. WhatsApp: grupos de até 1.024.",
        pista: "Questão de “aplicativo que aceita mais gente por grupo”: Telegram.",
      },
      {
        parte: "28. Chat secreto e proteção da conta",
        termo: "Chat secreto",
        faz: "Conversa do Telegram com criptografia de ponta a ponta. Fica presa ao aparelho em que foi aberta e pode ter mensagens, fotos e vídeos que se autodestroem.",
        pista: "Fora do chat secreto, as conversas comuns do Telegram não são ponta a ponta. As chamadas de voz e de vídeo são.",
      },
      {
        termo: "Proteger a conta do Telegram",
        faz: "Ativar a verificação em duas etapas (uma senha extra além do código) e pôr senha de bloqueio no aplicativo.",
      },
      {
        parte: "29. Grupos e canais do Telegram",
        termo: "Grupos e canais",
        faz: "No grupo, os membros conversam. No canal, os administradores transmitem a um público sem limite.",
      },
      {
        termo: "Recursos dos grupos",
        faz: "Editar e apagar mensagens para todos, histórico em todos os aparelhos, busca instantânea filtrada por autor, respostas, menções e hashtags, mensagens fixadas e arquivos de até 2 GB.",
        pista: "Com o grupo silenciado, ainda chega aviso quando alguém menciona você ou responde a você. Mensagem fixada avisa a todos.",
      },
      {
        termo: "Moderação",
        faz: "Admins com poderes ajustados um a um: apagar em massa, controlar entradas e fixar. As permissões podem impedir certos conteúdos ou até deixar só os admins escrevendo.",
      },
      {
        termo: "Grupo público",
        faz: "Ganha um link curto t.me. Qualquer um vê todo o histórico e entra para postar. O admin escolhe se quem entra vê as mensagens antigas.",
      },
      {
        termo: "Canal",
        faz: "O post sai com o nome e a foto do canal, e não com o seu. Cada mensagem tem contador de visualizações, que conta também as cópias encaminhadas.",
      },
      {
        parte: "30. Nome de usuário, t.me e bots",
        termo: "Nome de usuário",
        faz: "No Telegram, permite ser encontrado na busca global sem mostrar o número. É público e opcional.",
        pista: "Quem acha você pelo nome pode mandar mensagem mesmo sem saber o número. Se isso incomoda, não crie um.",
      },
      {
        termo: "Link t.me",
        faz: "t.me/nomedeusuario abre direto uma conversa com a pessoa, o grupo ou o canal. Pode ir em cartão de visita ou site.",
        pista: "O link t.me não serve para iniciar chat secreto.",
      },
      {
        termo: "Bots",
        faz: "Pequenos programas que rodam dentro do Telegram, feitos por terceiros com a API de bots. Criar um exige saber programar.",
      },
      {
        termo: "Contatos no Telegram",
        faz: "Fala-se com quem está na agenda e usa o Telegram, ou com quem se acha pelo nome de usuário. Quem tem Telegram aparece no topo da lista de contatos.",
      },
    ],
    cuidado:
      "No Telegram, a criptografia de ponta a ponta das mensagens fica no chat secreto, e não em toda conversa. Outras pegadinhas: no WhatsApp ela já vem ligada em tudo; online não quer dizer que leu; lista de transmissão só chega a quem tem seu número salvo e a resposta volta só para você; grupo do WhatsApp vai até 1.024 e lista de transmissão até 256; asterisco é negrito e sublinhado é itálico; o PIN de duas etapas não é o código do SMS; o celular principal pode ficar sem internet, mas não mais de 14 dias sem uso.",
  },
  questoes: [
    {
      topico: "WhatsApp",
      subassunto: "Confirmação do número",
      dificuldade: 4,
      raciocinio: "A conta é o número, e o número precisa ser provado.",
      enunciado:
        "Ao instalar o WhatsApp em um celular novo, o aplicativo confirma que o número pertence ao usuário por meio de",
      alternativas: [
        "uma senha criada no site do fabricante do aparelho usado",
        "um código enviado ao número, por mensagem ou por ligação",
        "uma foto do documento pessoal, conferida pelo aplicativo",
        "um endereço de e-mail cadastrado na loja de aplicativos",
        "um certificado digital instalado no próprio aparelho novo",
      ],
      correta: 1,
      explicacao: "O aplicativo envia um código ao número informado. O usuário digita o código para confirmar.",
      explicacaoErradas:
        "“uma senha” não é o que confirma o número. “uma foto do documento” não faz parte do cadastro. “um endereço de e-mail” não prova a posse da linha. “um certificado digital” não é exigido.",
      pegadinha: "Achar que a conta depende de login e senha, como um site comum.",
      conhecimento: "O código nunca deve ser passado a terceiros.",
    },
    {
      topico: "WhatsApp",
      subassunto: "Aparelhos conectados",
      dificuldade: 5,
      raciocinio: "Cada aparelho se conecta de forma independente.",
      enunciado:
        "Um agente conectou o WhatsApp ao computador do posto. Depois, o celular principal ficou sem internet por algumas horas. Nessa situação, o computador",
      alternativas: [
        "deixa de funcionar assim que o celular perde a internet",
        "perde a criptografia até que o celular volte a se conectar",
        "passa a ser o aparelho principal da conta, de forma definitiva",
        "só recebe mensagens de texto, sem fotos nem arquivos anexos",
        "segue funcionando, pois cada aparelho se conecta sozinho",
      ],
      correta: 4,
      explicacao: "Cada aparelho conectado funciona de forma independente, com a mesma proteção. O celular principal serve para confirmar o número e conectar aparelhos.",
      explicacaoErradas:
        "“deixa de funcionar” descreve o modelo antigo. “perde a criptografia” erra: a proteção segue igual. “passa a ser o aparelho principal” erra: o papel não muda. “só recebe mensagens de texto” inventa um limite.",
      pegadinha: "Lembrar do modelo antigo, em que o computador dependia do celular ligado.",
      conhecimento: "O celular principal ainda é preciso para conectar novos aparelhos.",
    },
    {
      topico: "WhatsApp",
      subassunto: "Versão para empresas",
      dificuldade: 4,
      raciocinio: "Atendimento ao cliente aponta para a versão comercial.",
      enunciado:
        "Uma pequena empresa de guincho quer perfil comercial e ferramentas para organizar o atendimento aos clientes. A versão adequada é o",
      alternativas: [
        "WhatsApp Business",
        "WhatsApp Web, que é a versão paga para todas as empresas",
        "chat secreto, que separa os clientes por tipo de serviço",
        "canal do Telegram, que é o mesmo produto do WhatsApp",
        "aplicativo comum, que não permite uso por empresas",
      ],
      correta: 0,
      explicacao: "O WhatsApp Business foi feito para empresas gerirem o atendimento aos clientes.",
      explicacaoErradas:
        "“WhatsApp Web” é o acesso pelo navegador. “chat secreto” é recurso do Telegram. “canal do Telegram” é de outro aplicativo. “aplicativo comum” não tem as ferramentas comerciais pedidas.",
      pegadinha: "Confundir o acesso pelo computador com a versão para empresas.",
      conhecimento: "Web é forma de acesso. Business é versão do produto.",
    },
    {
      topico: "Telegram",
      subassunto: "Mensageiro em nuvem",
      dificuldade: 5,
      raciocinio: "As conversas comuns ficam sincronizadas na nuvem.",
      enunciado:
        "Um usuário troca de celular e, ao entrar no Telegram, vê suas conversas comuns no aparelho novo, sem restaurar nenhum backup. Isso ocorre porque o Telegram",
      alternativas: [
        "copia as conversas por cabo para o outro aparelho do usuário",
        "guarda as conversas apenas no chip da linha telefônica usada",
        "mantém as conversas em chats secretos, abertos em todo aparelho",
        "é um mensageiro em nuvem, com sincronização contínua",
        "envia todas as conversas por e-mail ao trocar de aparelho",
      ],
      correta: 3,
      explicacao: "O Telegram guarda as conversas comuns na nuvem e sincroniza os aparelhos.",
      explicacaoErradas:
        "“copia por cabo” e “envia por e-mail” não são o funcionamento do serviço. “apenas no chip” erra: o chip não guarda as conversas. “chats secretos” ficam presos aos aparelhos usados.",
      pegadinha: "Aplicar ao Telegram a lógica de backup do WhatsApp.",
      conhecimento: "Conversa comum: nuvem. Chat secreto: nos aparelhos.",
    },
    {
      topico: "Telegram",
      subassunto: "Chat secreto",
      dificuldade: 5,
      raciocinio: "A proteção de ponta a ponta nas mensagens é do chat secreto.",
      enunciado:
        "Dois agentes querem usar o Telegram com criptografia de ponta a ponta nas mensagens, sem que elas fiquem disponíveis em outros aparelhos da conta. Devem usar",
      alternativas: [
        "um grupo fechado, pois todo grupo do Telegram tem essa proteção",
        "um chat secreto",
        "um canal privado, pois canal só permite mensagens criptografadas",
        "a conversa comum, pois ela é protegida da mesma forma que o chat",
        "a versão web, pois o navegador faz essa criptografia sozinho",
      ],
      correta: 1,
      explicacao: "O chat secreto tem criptografia de ponta a ponta e fica preso aos aparelhos da conversa.",
      explicacaoErradas:
        "“grupo fechado”, “canal privado” e “conversa comum” ficam na nuvem, sem essa proteção de ponta a ponta. “versão web” não cria chat secreto só por usar o navegador.",
      pegadinha: "Achar que toda conversa do Telegram é de ponta a ponta.",
      conhecimento: "No WhatsApp, a proteção é padrão. No Telegram, as mensagens exigem o chat secreto.",
    },
    {
      topico: "Telegram",
      subassunto: "Grupo ou canal",
      dificuldade: 4,
      raciocinio: "Aviso de poucos para muitos, sem conversa, é canal.",
      enunciado:
        "Um órgão quer enviar avisos a um público muito grande pelo Telegram, em que só os administradores publicam e os inscritos apenas leem. O recurso adequado é",
      alternativas: [
        "o chat secreto, que aceita qualquer número de inscritos",
        "o grupo comum, em que os membros nunca podem responder",
        "o nome de usuário, que distribui os avisos automaticamente",
        "o bloqueio de contatos, que limita quem pode ler os avisos",
        "o canal",
      ],
      correta: 4,
      explicacao: "O canal transmite mensagens a um público grande. Em geral, só os administradores publicam.",
      explicacaoErradas:
        "“chat secreto” é conversa entre duas pessoas. “grupo comum” permite que os membros conversem. “nome de usuário” serve para ser encontrado. “bloqueio de contatos” não transmite avisos.",
      pegadinha: "Trocar grupo por canal. Só no grupo os membros conversam.",
      conhecimento: "Grupo: muitos para muitos. Canal: poucos para muitos.",
    },
  ],
};

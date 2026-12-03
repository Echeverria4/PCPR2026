import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-10",
  resumo: {
    ideia:
      "O e-mail é assíncrono: quem recebe não precisa estar conectado no momento do envio. Um protocolo envia, e outros dois permitem ler. O que mais cai: Cc e Cco, responder × encaminhar, as pastas, os protocolos e os recursos do Outlook e do Thunderbird. São 36 blocos: o que é o e-mail; provedor, cliente e webmail; cliente × webmail; netiqueta; cuidados de segurança; endereço de e-mail; endereços válidos e inválidos; spam, remetente e anonimato; assinatura; SMTP; POP3 e IMAP; pastas; cabeçalho e corpo; De, Para e Assunto; Cc e Cco; confirmações; anexos; responder e encaminhar; casos com Cc e Cco; caminho da mensagem; Gmail; Outlook: o que é; Outlook: características; Outlook: guia Arquivo; Outlook: Página Inicial; Outlook: regras e exclusão; Outlook: janela de mensagem; Outlook: Enviar/Receber, Pasta e Exibir; Outlook: calendário e contatos; Outlook: atalhos; Thunderbird: o que é; Thunderbird: pastas, arquivar e compactar; Thunderbird: filtros, etiquetas e busca; Thunderbird: segurança; Thunderbird: contatos e complementos; Thunderbird: atalhos.",
    itens: [
      {
        parte: "1. O que é o e-mail",
        termo: "Correio eletrônico",
        faz: "Serviço para escrever, enviar e receber mensagens entre pessoas que têm endereço num domínio. Surgiu nos anos 70 e tomou o lugar de cartas, bilhetes, ofícios e telegramas.",
        pista: "Intranet também pode ter e-mail: ela usa as mesmas tecnologias da internet.",
      },
      {
        termo: "Assíncrono × síncrono",
        faz: "Assíncrono: as duas pessoas não precisam estar conectadas ao mesmo tempo, como numa carta. Síncrono: precisam estar ao mesmo tempo, como num telefonema. O e-mail é assíncrono.",
        pista: "Errado dizer que o destinatário só recebe se estiver conectado na hora do envio.",
      },
      {
        termo: "Armazenar e encaminhar",
        faz: "Os servidores de e-mail aceitam, encaminham, entregam e guardam as mensagens. Quem envia e quem recebe só se conectam ao servidor pelo tempo necessário.",
      },
      {
        parte: "2. Provedor, cliente e webmail",
        termo: "Dois requisitos",
        faz: "Para usar e-mail é preciso: uma conta num provedor de e-mail e uma ferramenta para acessá-la (cliente de e-mail ou webmail).",
      },
      {
        termo: "Provedor de e-mail",
        faz: "Empresa ou órgão que oferece o serviço e guarda a caixa postal (mailbox) da pessoa.",
      },
      {
        termo: "Cliente de e-mail",
        faz: "Programa instalado, como Outlook e Thunderbird.",
        pista: "Também é chamado de leitor de e-mail. É ele quem fala os protocolos com o servidor.",
      },
      {
        termo: "Webmail",
        faz: "Acesso pelo navegador, sem instalar programa.",
        pista: "É um programa que roda num servidor web: só a tela aparece no navegador. Precisa de internet. Exemplos: Gmail e Outlook.com.",
      },
      {
        parte: "3. Cliente × webmail",
        termo: "Diferenças",
        faz: "Cliente: espaço limitado pelo disco do computador, usa SMTP, POP3 e IMAP direto, abre as mensagens já baixadas mesmo sem internet, tem mais recursos e é menos portátil. Webmail: espaço limitado pelo provedor, usa HTTP ou HTTPS, nunca funciona sem internet, tem menos recursos e abre em qualquer lugar.",
        pista: "Cliente é indicado para quem usa contas de vários domínios; webmail, para uma conta só.",
      },
      {
        termo: "Outlook × Outlook.com",
        faz: "Outlook é o cliente instalado. Outlook.com é um webmail, aberto no navegador (tem www na barra de endereço).",
        pista: "O Outlook aceita contas de qualquer provedor, e não só do Outlook.com.",
      },
      {
        termo: "Por que órgãos usam cliente",
        faz: "No cliente, as mensagens ficam guardadas numa pasta do próprio computador ou do órgão. No webmail, nada precisa ficar no computador.",
        pista: "Cliente não é mais seguro que webmail por si só. Questões antigas citam o Outlook Express, cliente antigo que gravava as mensagens numa pasta do computador.",
      },
      {
        parte: "4. Netiqueta",
        termo: "Netiqueta",
        faz: "Boas maneiras no e-mail: assunto claro, saudação, assinatura no fim e conferir o destinatário antes de enviar.",
      },
      {
        termo: "Maiúsculas e tom",
        faz: "Evite escrever tudo em letras maiúsculas: soa como grito. No trabalho, seja formal, sem gírias nem abreviações, e cuidado ao falar de outras pessoas: a mensagem pode ser usada contra quem escreveu.",
      },
      {
        termo: "Cco para muitos",
        faz: "Mandando para muitas pessoas, ponha os endereços em Cco. Assim ninguém vê o e-mail dos outros, e ninguém aproveita a lista para mandar spam.",
        pista: "Não repasse correntes nem boatos.",
      },
      {
        parte: "5. Cuidados de segurança",
        termo: "Atualizar o leitor",
        faz: "Mantenha o programa de e-mail e os complementos atualizados, de preferência com checagem automática.",
      },
      {
        termo: "Links e anexos",
        faz: "Não clique em links da mensagem: digite o endereço no navegador. Desconfie de anexos, mesmo de conhecidos, porque o remetente pode ser falso. Passe o antimalware antes de abrir.",
      },
      {
        termo: "Configurações seguras",
        faz: "Mostrar a extensão dos arquivos, desligar a abertura automática de anexos, desligar JavaScript e Java, não usar o modo HTML como se fosse navegador, cuidar dos cookies, marcar mensagens suspeitas de golpe e usar criptografia entre o leitor e o servidor.",
      },
      {
        parte: "6. Endereço de e-mail",
        termo: "Três partes",
        faz: "nome@domínio: o nome da pessoa (recipiente), o @ e o nome do domínio. Exemplo: vendas@exemplo.com.br.",
        pista: "O @ se lê “at”, em inglês: quer dizer “em”. Ele separa o nome do usuário do domínio do provedor. Já caiu em prova de polícia: certo.",
      },
      {
        termo: "Domínio",
        faz: "Vem depois do @ e mostra quem oferece ou hospeda o serviço. É o endereço do servidor (host). Se a empresa é empresa.com.br, o e-mail é nome@empresa.com.br.",
        pista: "Em exemplo.com.br, br é o domínio do país e com é o setor (com, gov, edu). Pode haver subdomínios: vendas@consultas.exemplo.com.br é válido.",
      },
      {
        termo: "Endereço único",
        faz: "Cada endereço é exclusivo. Ele é só a conta no provedor: não guarda dados nem os endereços usados na última mensagem.",
      },
      {
        parte: "7. Endereços válidos e inválidos",
        termo: "Regras do endereço",
        faz: "Sem espaço e sem acento. Em geral, sem os caracteres ! # $ % & ' * + / = ? ^ ` { | } ~ (depende do servidor).",
      },
      {
        termo: "Inválidos",
        faz: "Sem domínio, sem nome, sem @, com mais de um @, com @ no começo (@usuario.provedor.br), com nome e domínio invertidos, com caractere proibido, acento ou espaço.",
        pista: "www.gmail.com não é e-mail: é endereço de site, sem @.",
      },
      {
        termo: "Pegadinha do www",
        faz: "Nome começando com www ou vvv, como www@exemplo.com.br, pode ser válido. O que vale são as regras do endereço.",
      },
      {
        parte: "8. Spam, remetente e anonimato",
        termo: "Spam",
        faz: "Mensagem não pedida, em geral propaganda, mandada para muita gente. Spam não é vírus.",
      },
      {
        termo: "Remetente não se esconde",
        faz: "Dá para esconder destinatários (com Cco), mas não o endereço de quem enviou.",
        pista: "Alguns sites e programas específicos mandam e-mail anônimo; os provedores comuns, não.",
      },
      {
        termo: "Bloquear não impede o envio",
        faz: "Ninguém consegue impedir outra pessoa de mandar e-mail. Bloquear o remetente só faz as mensagens novas dele irem direto para o Lixo Eletrônico.",
      },
      {
        parte: "9. Assinatura",
        termo: "Assinatura",
        faz: "Texto posto sozinho no fim da mensagem: saudação, nome, cargo, órgão, telefone e até logotipo. Aceita texto, imagem e HTML.",
      },
      {
        termo: "Assinatura × assinatura digital",
        faz: "Assinatura é só o fechamento da mensagem. Assinatura digital usa certificado digital e criptografia para provar quem enviou. Inserir a assinatura não assina digitalmente.",
      },
      {
        termo: "Assinatura em HTML",
        faz: "Em HTML, a assinatura aceita negrito, itálico, cores e imagem. Em texto simples, não aceita formatação.",
      },
      {
        parte: "10. SMTP",
        termo: "SMTP",
        faz: "Envia as mensagens, do cliente ao servidor e entre servidores. Portas 25 ou 587.",
        pista: "No Brasil, a porta 25 foi trocada pela 587 para combater spam. O servidor pelo qual o Outlook envia é o servidor SMTP.",
      },
      {
        parte: "11. POP3 e IMAP",
        termo: "POP3",
        faz: "Baixa as mensagens. Por padrão, apaga do servidor, mas pode manter cópia. Porta 110.",
        pista: "Todos os servidores aceitam. Não sincroniza: o que se faz no computador não muda no servidor.",
      },
      {
        termo: "IMAP",
        faz: "Mantém as mensagens no servidor, com acesso de vários aparelhos. Portas 143 ou 993, com SSL/TLS.",
        pista: "Lê sem precisar baixar. Sincroniza: o que se faz no programa vale no servidor, e o contrário também. As mensagens só saem do servidor quando a pessoa apaga.",
      },
      {
        termo: "Gmail em outro programa",
        faz: "Para ler o Gmail no Outlook ou em outro cliente, configura-se o IMAP (para ler) e o SMTP (para enviar).",
        pista: "Para sincronizar o Outlook com o webmail, o protocolo é o IMAP.",
      },
      {
        termo: "Não são de e-mail",
        faz: "DNS traduz nomes em endereços IP. SNMP gerencia redes. FTP transfere arquivos. NNTP serve a grupos de notícias.",
      },
      {
        parte: "12. Pastas",
        termo: "Pastas",
        faz: "Caixa de Saída: aguardando envio. Itens Enviados: já saiu. Lixo Eletrônico: suspeitas de spam.",
        pista: "Caixa de Saída guarda o que não saiu, por exemplo por falta de conexão. Depois que sai, vai para Itens Enviados, com anexo e tudo.",
      },
      {
        termo: "Caixa de Entrada",
        faz: "Guarda as mensagens recebidas, com prioridade alta ou não. Organiza por remetente, assunto e data. Por padrão, chegam como não lidas, em negrito.",
        pista: "O número entre parênteses ao lado da pasta mostra quantas não foram lidas.",
      },
      {
        termo: "Rascunhos",
        faz: "Mensagens escritas e ainda não enviadas. Quem só clica em salvar guarda a mensagem em Rascunhos: ela não sai para ninguém.",
      },
      {
        termo: "Itens Excluídos",
        faz: "A lixeira do e-mail: as mensagens apagadas ficam ali, ainda não apagadas de vez, e podem ser recuperadas.",
        pista: "Em regra, mandar para a lixeira mantém a mensagem no servidor; apagar da lixeira apaga do servidor também. O Outlook chama a lixeira de Itens Excluídos.",
      },
      {
        termo: "Resposta na Caixa de Saída",
        faz: "A resposta que ainda não saiu fica na Caixa de Saída. Depois de enviada, vai para Itens Enviados.",
      },
      {
        parte: "13. Cabeçalho e corpo",
        termo: "Duas partes",
        faz: "Toda mensagem tem cabeçalho e corpo. O anexo é opcional.",
      },
      {
        termo: "Cabeçalho",
        faz: "De, Para, Cc, Cco e Assunto. Guarda também dados técnicos: data, hora, tipo de conteúdo e um identificador.",
        pista: "O assunto fica no cabeçalho. O texto, os links, as imagens e os vídeos ficam no corpo.",
      },
      {
        termo: "Ver o cabeçalho completo",
        faz: "Gmail: três pontinhos > Mostrar original. Outlook: Arquivo > Propriedades. Thunderbird: Visualizar > Cabeçalhos > Todos.",
      },
      {
        parte: "14. De, Para e Assunto",
        termo: "De",
        faz: "O remetente. Quem tem várias contas escolhe por qual enviar.",
      },
      {
        termo: "Para",
        faz: "O destinatário principal. Aceita um ou vários endereços, separados por ponto e vírgula.",
        pista: "Pode ficar em branco se houver alguém em Cc ou Cco. O mesmo endereço posto em Para, Cc e Cco recebe uma mensagem só.",
      },
      {
        termo: "Entrega não garantida",
        faz: "Caixa cheia, endereço errado ou destinatários demais podem impedir a entrega. Quem enviou recebe um aviso automático.",
      },
      {
        termo: "Assunto e corpo opcionais",
        faz: "O assunto é a manchete da mensagem, mas é opcional. O corpo também. Dá para enviar sem assunto e sem texto.",
        pista: "Endereço posto no campo Assunto não recebe nada: o assunto é só o título.",
      },
      {
        parte: "15. Cc e Cco",
        termo: "Cc",
        faz: "Envia cópia. Todos veem quem está em Cc.",
        pista: "Cópia carbono: o destinatário secundário recebe só para ficar sabendo. Quem deve responder é quem está em Para.",
      },
      {
        termo: "Cco",
        faz: "Envia cópia oculta. Os outros destinatários não veem quem está em Cco.",
        pista: "“Responder a todos” não alcança quem está em Cco.",
      },
      {
        termo: "O que o Cco esconde",
        faz: "Esconde o endereço do destinatário, e não o conteúdo. Quem está em Cco recebe a mensagem inteira, vê quem está em Para e em Cc, mas não vê os outros em Cco.",
        pista: "Cco em inglês é Bcc. No Outlook, o campo Cco pode estar escondido: guia Opções > Cco mostra.",
      },
      {
        parte: "16. Confirmações",
        termo: "Confirmação de entrega",
        faz: "Avisa que a mensagem chegou à caixa do destinatário. Não quer dizer que foi lida.",
      },
      {
        termo: "Confirmação de leitura",
        faz: "Avisa que a mensagem foi aberta. O destinatário pode recusar o aviso, e o programa dele pode não aceitar o recurso.",
        pista: "Não dá para forçar a confirmação de leitura. Aberta não quer dizer lida.",
      },
      {
        parte: "17. Anexos",
        termo: "Anexo",
        faz: "Um ou mais arquivos de qualquer formato, juntos na mesma mensagem: PDF, texto, planilha, imagem, vídeo, música, criptografado ou não.",
        pista: "“Juntar um arquivo à mensagem” é o mesmo que anexar. O ícone é um clipe.",
      },
      {
        termo: "Limites do anexo",
        faz: "Cada provedor tem limite de tamanho: um arquivo de 3 GB não vai como anexo comum. Pasta não se anexa; só a pasta compactada (um arquivo). Para muitos arquivos, compacte num só.",
        pista: "O número ao lado do anexo é o tamanho dele.",
      },
      {
        termo: "Bloqueio de executáveis",
        faz: "O serviço de e-mail pode barrar tipos arriscados. O Gmail bloqueia, por exemplo, .exe, .bat, .cmd, .com, .scr, .vbs, .jar, .msc, .sys, .dmg, .pif, .chm, .cpl, .lib e .vb.",
        pista: "Por segurança, passe antivírus nos anexos.",
      },
      {
        termo: "Anexo fica na mensagem",
        faz: "O anexo fica guardado no servidor, junto da mensagem. Apagar a cópia baixada não muda o e-mail, e editar o arquivo original depois não muda o anexo já enviado.",
      },
      {
        parte: "18. Responder e encaminhar",
        termo: "Responder e encaminhar",
        faz: "Responder não leva os anexos recebidos. Encaminhar leva.",
        pista: "Responder volta só para quem enviou. Encaminhar manda para quem não estava na mensagem.",
      },
      {
        termo: "Responder a todos",
        faz: "Vai para quem enviou e para todos de Para e Cc. Quem está em Cco não recebe.",
        pista: "Não existe “responder com cópia oculta”.",
      },
      {
        termo: "Prefixos",
        faz: "Resposta: Re: ou Ans:. Encaminhamento: Enc: ou Fw:.",
      },
      {
        termo: "Encaminhar",
        faz: "Cria uma mensagem nova com o conteúdo e os anexos. Quem enviou e quem recebeu a original não são avisados.",
        pista: "Para repassar a vários clientes sem expor os e-mails: encaminhar com os endereços em Cco.",
      },
      {
        parte: "19. Casos com Cc e Cco",
        termo: "Caso com Cc",
        faz: "Ana manda para Bruno, com Carla em Cc. Bruno responde: vai só para Ana. Bruno responde a todos: Ana e Carla. Carla responde: só Ana. Carla responde a todos: Ana e Bruno.",
      },
      {
        termo: "Caso com Cco",
        faz: "Ana manda para Bruno, com Carla em Cco. Bruno não vê Carla, e qualquer resposta dele vai só para Ana. Carla vê Bruno. Se Carla responder a todos, Ana e Bruno recebem, e Bruno descobre a cópia oculta.",
      },
      {
        termo: "Como contar mensagens",
        faz: "Siga cada resposta passo a passo: em cada uma, veja quem está em De, Para e Cc. Quem só “respondeu” mandou para uma pessoa; quem “respondeu a todos” mandou para todos que aparecem.",
      },
      {
        parte: "20. Caminho da mensagem",
        termo: "Pelo cliente",
        faz: "Cliente → SMTP → servidor de quem envia → SMTP → servidor de quem recebe → POP3 ou IMAP → cliente de quem recebe.",
      },
      {
        termo: "Pelo webmail",
        faz: "Navegador → HTTP → servidor web → SMTP → servidor de quem envia → SMTP → servidor de quem recebe → POP ou IMAP (de preferência IMAP) → servidor web → HTTP → navegador.",
        pista: "O webmail usa HTTP ou, melhor, HTTPS. Por trás dele, os servidores continuam usando SMTP e IMAP ou POP. Algumas questões pulam o servidor web.",
      },
      {
        parte: "21. Gmail",
        termo: "Modo de conversa",
        faz: "O Gmail junta as respostas numa conversa só. O número ao lado mostra quantas mensagens ela tem.",
      },
      {
        termo: "Barra de escrita",
        faz: "Desfazer e refazer, fonte, tamanho, negrito, itálico, sublinhado, cor, alinhamento, listas, recuo, citação, tachado, remover formatação, link, emoji, arquivos do Drive, inserir foto, assinatura, modo confidencial e descartar rascunho.",
      },
      {
        termo: "Programar envio",
        faz: "Na setinha ao lado do botão Enviar, escolhe-se dia e hora para a mensagem sair.",
      },
      {
        parte: "22. Outlook: o que é",
        termo: "Outlook",
        faz: "Cliente de e-mail do pacote Office. Também cuida de contatos, compromissos, calendário, tarefas e anotações. É pago e voltado a empresas.",
        pista: "No Office, quem lê e escreve e-mail é o Outlook. Access é banco de dados, Excel é planilha, PowerPoint é apresentação, Word é texto, Teams é reunião e chat. O Edge é navegador, e não cliente de e-mail.",
      },
      {
        termo: "Arquivo .pst",
        faz: "Arquivo de dados do Outlook. Guarda e-mails, contatos, calendário, tarefas e anexos. Exportar para .pst faz um backup completo, que pode ser restaurado depois.",
      },
      {
        termo: "Partes da tela",
        faz: "Barra de acesso rápido, faixa de opções (guias > grupos > comandos), barra de título, painel de pastas, lista de mensagens e painel de leitura.",
        pista: "Basta selecionar a mensagem para ela aparecer no painel de leitura; os anexos ficam abaixo do assunto.",
      },
      {
        parte: "23. Outlook: características",
        termo: "O que o Outlook faz",
        faz: "Funciona com e sem internet, aceita várias contas de qualquer domínio, formata em HTML (marcadores, links), corrige ortografia e gramática, cria pastas e subpastas (até dentro das pastas padrão), usa categorias de cores e lembretes.",
        pista: "A partir do Outlook 2016, há assistente que ajuda a responder e-mails.",
      },
      {
        termo: "Ordenar e anexar",
        faz: "Ordena por remetente, data, assunto e tamanho. Anexa um e-mail dentro de outro. Arquivo da nuvem (OneDrive) pode ir como link, para trabalhar junto em tempo real.",
      },
      {
        termo: "Selecionar várias",
        faz: "Shift seleciona mensagens em sequência; Ctrl seleciona mensagens soltas. Com várias selecionadas, o botão direito mostra ações para todas de uma vez.",
      },
      {
        parte: "24. Outlook: guia Arquivo",
        termo: "Informações",
        faz: "Configurações de conta, Respostas Automáticas, ferramentas de limpeza (tamanho da caixa) e Gerenciar Regras e Alertas.",
      },
      {
        termo: "Respostas Automáticas",
        faz: "Para ausência: Arquivo > Informações > Respostas Automáticas. As mensagens continuam chegando normalmente, e quem escreve recebe a resposta automática.",
      },
      {
        termo: "Abrir e Exportar",
        faz: "Importa e exporta dados: arquivo .pst, calendários (.ics ou .vcs) e contatos.",
        pista: "Contatos de uma planilha: Assistente de Importação/Exportação > Valores Separados por Vírgulas (CSV). Copiar e colar a lista também funciona.",
      },
      {
        termo: "Assinaturas no Outlook",
        faz: "Arquivo > Opções > Email > Assinaturas, ou na mensagem: Assinatura > Assinaturas > Novo. Pode entrar sozinha em todas as mensagens novas ou só nas escolhidas, e aceita imagem, como um logotipo.",
      },
      {
        parte: "25. Outlook: Página Inicial",
        termo: "Grupo Excluir",
        faz: "Excluir; Ignorar (manda a conversa atual e as próximas para Itens Excluídos); Limpar (tira as mensagens repetidas da conversa, da pasta ou da pasta e subpastas); Lixo Eletrônico (bloquear ou nunca bloquear remetente).",
      },
      {
        termo: "Grupo Responder",
        faz: "Responder, Responder a Todos, Encaminhar, Reunião e mais opções, como encaminhar como anexo.",
      },
      {
        termo: "Outros grupos",
        faz: "Novo (Novo Email e outros itens); Etapas Rápidas (várias ações num clique); Mover (mover, copiar, criar regra); Marcas (não lido, categorizar, sinalizar para acompanhamento); Localizar (catálogo de endereços e filtrar e-mails).",
      },
      {
        parte: "26. Outlook: regras e exclusão",
        termo: "Regras",
        faz: "Tratam mensagens sozinhas, pelo remetente, pelo domínio ou por palavras do assunto: mover para pasta, tocar alerta, encaminhar para outra conta. Criar: botão direito na mensagem > Regras > Criar Regra.",
      },
      {
        termo: "Bloquear remetente",
        faz: "As mensagens novas dele vão direto para o Lixo Eletrônico. Ele continua podendo enviar.",
      },
      {
        termo: "Prazos e recuperação",
        faz: "Itens Excluídos apaga sozinho depois de 30 dias, e o que sai dali ainda pode ser recuperado por 30 dias. Lixo Eletrônico apaga depois de 10 dias. Dá para recuperar itens mesmo com Itens Excluídos esvaziada.",
        pista: "Shift+Del apaga de vez, sem passar por Itens Excluídos; vale também no Windows. O Outlook não tem pasta Lixeira: tem Itens Excluídos (apagadas) e Lixo Eletrônico (spam).",
      },
      {
        parte: "27. Outlook: janela de mensagem",
        termo: "Nomes",
        faz: "Catálogo de Endereços escolhe os destinatários da lista de contatos. Verificar Nomes completa o e-mail a partir do nome digitado.",
      },
      {
        termo: "Incluir",
        faz: "Anexar Arquivo (o clipe) junta arquivos do computador ou da nuvem. Anexar Item junta itens do Outlook: e-mail, compromisso, contato, tarefa ou cartão de visita. Assinatura insere a assinatura.",
      },
      {
        termo: "Acompanhamento e prioridade",
        faz: "Acompanhamento põe um sinalizador com lembrete: hoje, amanhã, esta semana, próxima semana, sem data ou data escolhida. Alta ou Baixa Prioridade marca a importância (alta = ponto de exclamação).",
        pista: "A prioridade não muda a ordem das mensagens nem impede abrir as outras. A mensagem chega à Caixa de Entrada como qualquer outra.",
      },
      {
        parte: "28. Outlook: Enviar/Receber, Pasta e Exibir",
        termo: "Enviar/Receber",
        faz: "Envia ao clicar em Enviar e verifica as novas ao abrir e de tempos em tempos. Enviar/Receber Todas as Pastas (F9) manda o que está na Caixa de Saída e baixa as novas, em todas as contas.",
        pista: "Também dá para baixar só os cabeçalhos, ver o andamento e cancelar, e trabalhar offline.",
      },
      {
        termo: "Guia Pasta",
        faz: "Nova pasta, pasta de pesquisa (ex.: não lidas, sinalizadas), renomear, copiar, mover, excluir, marcar todas como lidas, aplicar regras, limpar, recuperar itens excluídos, favoritos e propriedades (arquivamento).",
      },
      {
        termo: "Guia Exibir",
        faz: "Mostrar como conversas, ordenar e inverter a ordem, Visualização Automática, painel de pastas, painel de leitura e Barra de Tarefas Pendentes.",
        pista: "A Barra de Tarefas Pendentes mostra os próximos compromissos, as tarefas e os contatos favoritos. Não vem ligada. As tarefas aparecem em três lugares: nessa barra, em Tarefas e na lista diária do Calendário.",
      },
      {
        parte: "29. Outlook: calendário e contatos",
        termo: "Compromisso",
        faz: "Atividade só sua, sem convidados. Três jeitos de criar: Calendário > Novo Compromisso; botão direito num horário da grade > Novo Compromisso; ou Ctrl+Shift+A.",
      },
      {
        termo: "Reunião",
        faz: "Compromisso com convidados (Ctrl+Shift+Q). Pelo Calendário: Novo Compromisso > Convidar Participantes > Enviar, e todos recebem o convite por e-mail.",
        pista: "Arquivo de calendário: .ics.",
      },
      {
        termo: "Contatos",
        faz: "O cartão de visita reúne telefone, e-mail e endereço e permite mandar mensagem, ligar ou marcar reunião. O grupo de contatos junta vários endereços num nome só.",
        pista: "O vCard é o cartão de visita em arquivo, que pode ir anexado à mensagem.",
      },
      {
        parte: "30. Outlook: atalhos",
        termo: "Criar",
        faz: "Ctrl+Shift+M: nova mensagem, de qualquer lugar. Ctrl+N: novo item da pasta aberta (no e-mail, nova mensagem). Ctrl+Shift+A: compromisso. Ctrl+Shift+Q: reunião. Ctrl+K: inserir link.",
      },
      {
        termo: "Verificar e-mails",
        faz: "Ctrl+M ou F9: envia e recebe em todas as pastas. É o atalho que mais cai.",
      },
      {
        termo: "Pastas e busca",
        faz: "Ctrl+Shift+I: Caixa de Entrada. Ctrl+Shift+O: Caixa de Saída. Ctrl+Y: ir para uma pasta. Ctrl+Shift+V: mover para uma pasta. Ctrl+E ou F3: pesquisar.",
      },
      {
        termo: "Outros atalhos do Outlook",
        faz: "Ctrl+Q: marcar como lida. Ctrl+Del: ignorar a conversa. Alt+Del: limpar conversas repetidas. Shift+Del: apagar de vez. Ctrl+A: selecionar todas, lidas ou não. Alt+F: guia Arquivo. Alt+G: caixa “Diga-me”.",
      },
      {
        parte: "31. Thunderbird: o que é",
        termo: "Thunderbird",
        faz: "Cliente de e-mail gratuito, livre, de código aberto e multiplataforma, lançado em 2003 pela mesma organização do Firefox, com ajuda de voluntários. Faz e-mail, chat, grupos de notícias e feeds RSS.",
        pista: "Firefox é navegador; Thunderbird é cliente de e-mail. O Thunderbird é cliente, e não servidor de e-mail.",
      },
      {
        termo: "Abas e tela",
        faz: "Abre e-mails em abas, como um navegador, e ao fechar guarda as abas para reabrir na próxima vez. Tem tarefas, calendário e colunas (anexo, assunto, remetente, data).",
        pista: "Por padrão, verifica as mensagens novas toda vez que é aberto.",
      },
      {
        termo: "Contas",
        faz: "O assistente configura a conta só com nome, e-mail e senha: ele descobre servidores, portas e segurança numa base de dados dos provedores. Aceita várias contas e importa contas e configurações de outros clientes, como o Outlook.",
        pista: "Dá para mover uma mensagem da Entrada de uma conta para uma pasta de outra conta.",
      },
      {
        parte: "32. Thunderbird: pastas, arquivar e compactar",
        termo: "Pastas do Thunderbird",
        faz: "Entrada, Rascunhos (não enviadas por escolha), Saída (não enviadas por falha), Enviados e Lixeira.",
      },
      {
        termo: "Arquivar",
        faz: "Tira a mensagem da Entrada sem apagar e a guarda na pasta de arquivo, onde a busca ainda acha. É sempre manual, nunca automático. Cada conta tem seu próprio local de arquivo.",
        pista: "Copiar a mensagem para outra pasta arquiva sem tirar da Entrada. Arquivar não tem nada a ver com contatos.",
      },
      {
        termo: "Compactar pastas",
        faz: "Mensagem apagada ou movida só fica marcada e escondida; o arquivo não diminui. Compactar (à mão ou sozinho) apaga de vez, libera espaço e deixa o programa mais rápido.",
        pista: "Vale também com IMAP, porque o Thunderbird guarda uma cópia local.",
      },
      {
        parte: "33. Thunderbird: filtros, etiquetas e busca",
        termo: "Filtros",
        faz: "Regras personalizadas que movem, apagam, encaminham ou mandam para o Spam, conforme a origem da mensagem.",
        pista: "O Thunderbird não bloqueia remetente nem domínio, e não existe “Bloquear Usuário”: o filtro descarta a mensagem, mas não impede o envio.",
      },
      {
        termo: "Etiquetas (tags)",
        faz: "Marcadores que organizam as mensagens. Vêm cinco prontas; em Gerenciar Tags dá para criar ou apagar. Uma mensagem pode ter várias.",
        pista: "Etiquetas não têm relação com agrupar e ordenar: são recursos separados.",
      },
      {
        termo: "Busca e ordem",
        faz: "A caixa Filtrar mensagens procura no remetente, no destinatário, no assunto e no texto, e também pesquisa na web pelo navegador padrão. Ordena por data, prioridade, destinatário, tamanho, status e anexos.",
      },
      {
        termo: "Ícones da lista",
        faz: "Seta para a direita: encaminhada. Seta para a esquerda: respondida. Clipe: tem anexo. Negrito: não lida (por isso ainda não foi respondida nem encaminhada).",
      },
      {
        parte: "34. Thunderbird: segurança",
        termo: "Anti-spam e antigolpe",
        faz: "Filtro anti-spam embutido e adaptável, que aprende com as marcações da pessoa. Proteção contra golpes (antiphishing) avisa sobre mensagens que tentam roubar dados.",
      },
      {
        termo: "Antivírus e criptografia",
        faz: "Trabalha junto com o antivírus, que analisa a mensagem antes de guardar e pode pô-la em quarentena. Aceita assinatura digital, criptografia de mensagens e certificados.",
        pista: "Também envia pedido de confirmação de leitura.",
      },
      {
        parte: "35. Thunderbird: contatos e complementos",
        termo: "Catálogo de endereços",
        faz: "Guarda os contatos (Ctrl+Shift+B). Aceita dois contatos com o mesmo e-mail. Contato salvo aparece pelo nome, e não pelo endereço. Dá para enviar a quem não está no catálogo.",
        pista: "Lista de e-mails: um grupo de contatos dentro do catálogo, para mandar a todos de uma vez.",
      },
      {
        termo: "vCard",
        faz: "Cartão de visita digital: nome, endereço, telefone, site, imagens e fuso horário. Configura-se em Ferramentas > Configurar Contas > Editar Cartão. Anexado, deixa quem recebe salvar o contato e encurta a assinatura.",
      },
      {
        termo: "FileLink",
        faz: "Para anexo grande: o arquivo vai para um serviço de armazenamento na web, e a mensagem leva só o link.",
        pista: "Muitos servidores recusam anexos grandes. O Thunderbird aceita anexar vídeo e música: não precisa compactar por causa de vírus.",
      },
      {
        termo: "Complementos",
        faz: "Extensões, temas e plug-ins, em Ferramentas > Extensões. O Lightning põe o calendário dentro do Thunderbird.",
      },
      {
        parte: "36. Thunderbird: atalhos",
        termo: "Escrever e abas",
        faz: "Ctrl+N ou Ctrl+M: nova mensagem. Ctrl+O: abre a mensagem numa aba. Ctrl+W: fecha a aba. Ctrl+E: edita a mensagem como nova. Ctrl+P: imprime.",
      },
      {
        termo: "Buscar e atualizar",
        faz: "Ctrl+K: pesquisa em todas as mensagens. Ctrl+Shift+K: filtro rápido. Ctrl+Shift+F: pesquisa avançada. Ctrl+F: acha texto na mensagem; F3 acha de novo. N: próxima não lida. F5: atualiza a pasta; Shift+F5: todas.",
        pista: "Ctrl+A seleciona todas. Ctrl+Shift+B abre o catálogo de endereços.",
      },
    ],
    cuidado:
      "IMAP não é o protocolo de envio. Mesmo com IMAP na leitura, quem envia é o SMTP. Outras pegadinhas: no Outlook, Ctrl+M ou F9 verifica os e-mails; webmail usa HTTP ou HTTPS; quem está em Cco aparece se ele mesmo responder a todos; confirmação de leitura não pode ser forçada; Cco esconde o destinatário, e não o conteúdo; responder não leva anexo e encaminhar leva; assunto e corpo são opcionais; bloquear não impede ninguém de enviar; no Thunderbird, arquivar é só manual e não há bloqueio de remetente.",
  },
  questoes: [
    {
      topico: "Campos da mensagem",
      subassunto: "Para, Cc e Cco",
      dificuldade: 5,
      raciocinio: "Quem está em Cco fica de fora da lista que os outros recebem.",
      enunciado:
        "Ana envia um e-mail com Bruno em Para, Carla em Cc e Davi em Cco. Bruno clica em “Responder a todos”. A resposta chega a",
      alternativas: [
        "Ana, Carla e Davi, pois Davi também recebeu a mensagem",
        "somente Ana, pois quem está em Cc nunca recebe respostas",
        "Ana e Carla, pois Bruno não sabe que Davi foi incluído",
        "somente Carla e Davi, pois a autora já tem a mensagem",
        "somente Davi, pois a cópia oculta recebe todas as respostas",
      ],
      correta: 2,
      explicacao: "Bruno vê Ana e Carla. Davi fica oculto, e por isso não entra na resposta.",
      explicacaoErradas:
        "“Ana, Carla e Davi” ignora o efeito da cópia oculta. “somente Ana” descreve o Responder simples. “somente Carla e Davi” retira a autora. “somente Davi” inverte a função do Cco.",
      pegadinha: "Achar que “todos” inclui quem está oculto.",
      conhecimento: "Quem está em Cco vê os outros, mas os outros não o veem.",
    },
    {
      topico: "Protocolos",
      subassunto: "POP3 e IMAP",
      dificuldade: 5,
      raciocinio: "Mesmas mensagens em vários aparelhos pedem que elas fiquem no servidor.",
      enunciado:
        "Um agente lê o e-mail no celular e no computador do posto e quer ver as mesmas mensagens e pastas nos dois. O protocolo adequado para a leitura é o",
      alternativas: [
        "POP3, pois ele sempre mantém tudo igual nos aparelhos",
        "SMTP, pois é ele que sincroniza as pastas nos aparelhos",
        "FTP, pois é o que transfere mensagens de um aparelho a outro",
        "IMAP, pois as mensagens seguem guardadas no servidor",
        "HTTP, pois o Outlook só lê mensagens por uma página web",
      ],
      correta: 3,
      explicacao: "O IMAP mantém as mensagens no servidor. Assim, os aparelhos veem o mesmo conteúdo.",
      explicacaoErradas:
        "“POP3” baixa as mensagens e, por padrão, as apaga do servidor. “SMTP” envia. “FTP” transfere arquivos, e não trata de e-mail. “HTTP” é usado no webmail, e o Outlook é um cliente instalado.",
      pegadinha: "Marcar POP3 só porque ele também lê mensagens.",
      conhecimento: "POP3 baixa. IMAP sincroniza.",
    },
    {
      topico: "Protocolos",
      subassunto: "Envio",
      dificuldade: 4,
      raciocinio: "Quem envia é o SMTP, seja qual for o protocolo de leitura.",
      enunciado: "Um cliente de e-mail está configurado com IMAP. Ao clicar em Enviar, a mensagem sai pelo protocolo",
      alternativas: [
        "SMTP, nas portas 25 ou 587",
        "IMAP, que usa as portas 143 ou 993",
        "POP3, na porta padrão 110",
        "IMAP, na porta padrão 110",
        "HTTP, na porta padrão 80",
      ],
      correta: 0,
      explicacao: "O SMTP cuida do envio. O IMAP trata apenas do acesso às mensagens recebidas.",
      explicacaoErradas:
        "“IMAP, que usa as portas 143 ou 993” é leitura. “POP3, na porta padrão 110” é leitura. “IMAP, na porta padrão 110” mistura um protocolo com a porta do POP3. “HTTP” não envia e-mail em um cliente instalado.",
      pegadinha: "Achar que o protocolo configurado para a leitura também envia.",
      conhecimento: "Envio: SMTP. Leitura: POP3 ou IMAP.",
    },
    {
      topico: "Ações sobre a mensagem",
      subassunto: "Responder e encaminhar",
      dificuldade: 4,
      raciocinio: "O anexo só segue junto no encaminhamento.",
      enunciado:
        "Uma mensagem chegou com um PDF anexo, e o agente precisa repassar esse PDF ao colega, sem salvar nada antes. Ele deve usar a opção",
      alternativas: [
        "Responder, que devolve o anexo ao autor da mensagem",
        "Responder a todos, que leva o anexo a toda a lista",
        "Encaminhar, que leva os anexos recebidos na mensagem",
        "Cco, que envia o anexo sem que o colega perceba nada",
        "Marcar como lida, que libera o anexo para outros colegas",
      ],
      correta: 2,
      explicacao: "Encaminhar reenvia a mensagem com os anexos. Responder não leva os anexos recebidos.",
      explicacaoErradas:
        "“Responder” e “Responder a todos” não levam os anexos recebidos. “Cco” é um campo de destinatário, e não uma ação. “Marcar como lida” só muda o estado da mensagem.",
      pegadinha: "Achar que “Responder a todos” leva tudo junto.",
      conhecimento: "Responder: sem anexo. Encaminhar: com anexo.",
    },
    {
      topico: "Pastas",
      subassunto: "Caixa de Saída",
      dificuldade: 4,
      raciocinio: "Saída é o que ainda não saiu.",
      enunciado:
        "Sem internet, um servidor clicou em Enviar no Outlook. A mensagem ficou aguardando a conexão. Enquanto isso, ela está em",
      alternativas: [
        "Itens Enviados, pois o envio é registrado ao clicar",
        "Lixo Eletrônico, pois ficou sem um servidor de destino",
        "Rascunhos, pois toda mensagem sem conexão perde o envio",
        "Caixa de Entrada, pois volta ao autor até a nova tentativa",
        "Caixa de Saída, pois está pendente de envio pelo programa",
      ],
      correta: 4,
      explicacao: "A Caixa de Saída guarda as mensagens que aguardam envio.",
      explicacaoErradas:
        "“Itens Enviados” guarda o que já saiu. “Lixo Eletrônico” guarda suspeitas de spam. “Rascunhos” guarda o que ainda não foi enviado pelo autor. “Caixa de Entrada” guarda o que foi recebido.",
      pegadinha: "Confundir Caixa de Saída com Itens Enviados.",
      conhecimento: "Saída: pendente. Enviados: concluído.",
    },
    {
      topico: "Formas de acesso",
      subassunto: "Webmail e cliente",
      dificuldade: 4,
      raciocinio: "Webmail depende do navegador. Cliente é programa instalado.",
      enunciado: "Sobre o uso do e-mail, é correto afirmar que",
      alternativas: [
        "o webmail exige instalar o Outlook no computador usado",
        "o Thunderbird é um webmail, aberto apenas pelo navegador",
        "o Outlook é um cliente, e o webmail é aberto no navegador",
        "o destinatário precisa estar online no momento do envio",
        "o cliente de e-mail dispensa o servidor de correio do provedor",
      ],
      correta: 2,
      explicacao: "Outlook e Thunderbird são clientes instalados. O webmail é usado pelo navegador.",
      explicacaoErradas:
        "“exige instalar o Outlook” contraria o webmail. “Thunderbird é um webmail” erra: é programa instalado. “precisa estar online” erra: o e-mail é assíncrono. “dispensa o servidor” erra: as mensagens passam por servidores.",
      pegadinha: "Esquecer que o e-mail é assíncrono.",
      conhecimento: "A mensagem espera no servidor até ser lida.",
    },
  ],
};

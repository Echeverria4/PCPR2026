import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-16",
  resumo: {
    ideia:
      "Ferramentas colaborativas são programas na nuvem para conversar, fazer reuniões e trabalhar no mesmo arquivo ao mesmo tempo. A aula cobre cinco: Microsoft Teams (o mais cobrado), OneDrive (nuvem da Microsoft), Google Meet (reuniões do Google), Google Drive (nuvem do Google) e Gmail (e-mail do Google). Estude um programa por vez. São 36 blocos: Teams: o que é; Teams: o que ele não é; Teams: segurança; Teams: a tela; Teams: atividade e mensagens; Teams: equipes e papéis; Teams: pública, privada e convidados; Teams: canal padrão; Teams: canal privado; Teams: canal compartilhado; Teams: reuniões (criar e entrar); Teams: dentro da reunião; Teams: webinar e evento ao vivo; Teams: chamadas; Teams: arquivos e coedição; Teams: aplicativos e integrações; Teams: versões e limites; OneDrive: o que é e versões; OneDrive: sincronização e acesso; OneDrive: compartilhamento; OneDrive: lixeira, versões e recuperação; OneDrive: Cofre Pessoal; OneDrive: arquivos sob demanda e ícones; OneDrive: integrações; Google Meet: acesso e limites; Google Meet: criar reunião e links; Google Meet: dentro da reunião; Google Drive; Gmail: o que é; Gmail: escrever e anexar; Gmail: Para, Cc e Cco; Gmail: responder e encaminhar; Gmail: pastas e marcadores; Gmail: configurações gerais; Gmail: contas, filtros e protocolos; Pegadinhas de prova.",
    itens: [
      {
        parte: "1. Teams: o que é",
        termo: "Microsoft Teams",
        faz: "Plataforma da Microsoft que junta chat, reuniões por vídeo, chamadas, equipes, canais e arquivos num lugar só. Faz parte do Microsoft 365 e conversa com Word, Excel, PowerPoint, OneDrive, SharePoint e Outlook.",
        pista: "Teams = colaboração: conversar + reunir + trabalhar junto no mesmo arquivo.",
      },
      {
        termo: "Onde o Teams roda",
        faz: "Tem aplicativo para Windows, macOS, Linux, Android e iOS e também funciona no navegador. Por isso não é obrigatório instalar: dá para entrar numa reunião pelo navegador, até como convidado sem conta.",
        pista: "Questão que diz 'só funciona instalado' está errada.",
      },
      {
        termo: "Extensões e aplicativos de terceiros",
        faz: "O Teams aceita aplicativos de outras empresas e da própria Microsoft, que viram guias, bots e conectores dentro dos canais e chats.",
      },
      {
        termo: "Windows 11 e o Teams",
        faz: "No lançamento do Windows 11, o 'Chat do Microsoft Teams' vinha pré-instalado, com ícone na Barra de Tarefas, para conversas pessoais rápidas.",
      },
      {
        parte: "2. Teams: o que ele não é",
        termo: "Não é programa de e-mail",
        faz: "O Teams não substitui o Outlook: não é cliente de e-mail. Ele usa chat e postagens em canais. (Um canal pode até receber mensagens por um endereço de e-mail próprio, mas isso não faz dele um programa de e-mail.)",
      },
      {
        termo: "Não é editor de vídeo, fax nem antivírus",
        faz: "O Teams não edita vídeo, não envia fax e não é antivírus. A proteção contra links e anexos perigosos vem de um serviço à parte da Microsoft (o Defender para Office 365).",
        pista: "Banca gosta de pôr no Teams uma função que ele não tem.",
      },
      {
        parte: "3. Teams: segurança",
        termo: "Criptografia e autenticação",
        faz: "As conversas e arquivos são protegidos por criptografia. O acesso pode exigir autenticação multifator (MFA: senha + outro fator, como código no celular).",
      },
      {
        termo: "Controle de acesso por função (RBAC)",
        faz: "Cada pessoa tem um papel (administrador, proprietário, membro, convidado) e só faz o que o papel permite.",
      },
      {
        termo: "Links Seguros e Anexos Seguros",
        faz: "Recursos do Defender para Office 365. Links Seguros conferem o link na hora do clique. Anexos Seguros abrem o arquivo primeiro num ambiente isolado (sandbox) para ver se é malicioso.",
        pista: "Sandbox = caixa de areia: testa o arquivo isolado, longe do sistema.",
      },
      {
        parte: "4. Teams: a tela",
        termo: "Menu lateral",
        faz: "Na esquerda ficam os atalhos principais: Atividade, Chat, Equipes, Calendário, Chamadas, Arquivos, Aplicativos e Ajuda. No topo há a barra de pesquisa.",
      },
      {
        termo: "Temas e densidade",
        faz: "Temas: Claro, Escuro e Alto Contraste (para quem enxerga pouco), ou seguir o tema do sistema. Densidade: Confortável (mais espaço) ou Compacta (mais mensagens na tela).",
      },
      {
        termo: "Notificações",
        faz: "O usuário escolhe como ser avisado: por pop-up (banner) e no feed, só no feed de Atividade, ou desligado.",
      },
      {
        parte: "5. Teams: atividade e mensagens",
        termo: "Atividade",
        faz: "Feed que junta num lugar só tudo o que envolve você: menções, respostas, curtidas e reações. Tem filtros para mostrar só um tipo.",
      },
      {
        termo: "@menção",
        faz: "Escrever @ e o nome da pessoa (ou do canal ou da equipe) faz ela ser notificada. Clicando no aviso, ela vai direto ao ponto exato da conversa.",
      },
      {
        termo: "Opções de entrega da mensagem",
        faz: "Padrão, Importante (aparece com destaque) ou Urgente (o destinatário é avisado de novo a cada 2 minutos, por 20 minutos, até ler).",
        pista: "Urgente = aviso repetido.",
      },
      {
        termo: "Formatação, salvar e fixar",
        faz: "A mensagem pode ser formatada (negrito, listas, anexos, emojis). No menu 'Mais opções' (os três pontinhos …) dá para salvar a mensagem para ler depois e fixar no topo do chat.",
      },
      {
        parte: "6. Teams: equipes e papéis",
        termo: "Equipe",
        faz: "Grupo de pessoas reunido em torno de um projeto ou setor. Cada equipe tem canais, arquivos e aplicativos. Uma pessoa pode participar de várias equipes.",
      },
      {
        termo: "Proprietário × membro",
        faz: "Quem cria a equipe vira proprietário. O proprietário gerencia a equipe: adiciona e remove pessoas, muda configurações e cria canais especiais. Membro participa. A equipe aceita até 100 proprietários e até 25.000 membros.",
        pista: "Recomenda-se ter mais de um proprietário para a equipe não ficar órfã se ele sair.",
      },
      {
        termo: "Como adicionar pessoas",
        faz: "Pelo nome ou pelo e-mail institucional. Pessoas de fora da organização entram como convidadas.",
      },
      {
        termo: "Tipos de equipe no Teams para Educação",
        faz: "Ao criar, escolhe-se o tipo: Classe (turma de alunos), PLC (comunidade de aprendizagem de professores), Equipe/Funcionários (administração da escola) ou Outros (qualquer grupo).",
      },
      {
        termo: "Integração da equipe",
        faz: "Toda equipe ganha por trás um site do SharePoint (onde ficam os arquivos) e se integra a OneNote (anotações) e Planner (tarefas).",
      },
      {
        parte: "7. Teams: pública, privada e convidados",
        termo: "Equipe pública × privada",
        faz: "Pública: qualquer pessoa da organização pode entrar sozinha. Privada: só entra quem o proprietário adicionar ou aceitar o pedido.",
      },
      {
        termo: "Convidado (guest)",
        faz: "Pessoa de fora da organização adicionada à equipe. Participa de chats, canais e arquivos, mas com limites: por padrão não cria canal, não convida outras pessoas e não vê tudo o que o membro vê.",
      },
      {
        termo: "Acesso externo × convidado",
        faz: "Acesso externo: conversar e ligar para pessoas de outra organização (outro domínio), sem colocá-las na equipe. Convidado: a pessoa de fora é colocada dentro da equipe.",
        pista: "Externo = só conversa. Convidado = entra na equipe.",
      },
      {
        termo: "Exibir canais para todos",
        faz: "O proprietário pode marcar canais para aparecerem automaticamente na lista de todos os membros (até 10 canais).",
      },
      {
        parte: "8. Teams: canal padrão",
        termo: "Canal",
        faz: "Divisão da equipe por assunto (ex.: 'Escalas', 'Relatórios'). Cada canal tem suas conversas, arquivos e guias.",
      },
      {
        termo: "Canal Geral",
        faz: "Criado automaticamente com a equipe. Vem com as guias Postagens (conversas) e Arquivos (que ficam no SharePoint da equipe).",
      },
      {
        termo: "Canal padrão (standard)",
        faz: "Aberto a todos os membros da equipe e aparece nas pesquisas. Por padrão, qualquer membro pode criar canal padrão. As conversas ficam em threads (a resposta fica presa à mensagem original). Só o canal padrão tem moderação (escolher quem pode postar).",
      },
      {
        termo: "Canal padrão não vira privado",
        faz: "Um canal padrão não pode ser convertido em privado, nem o privado em padrão. O tipo é escolhido na criação.",
      },
      {
        parte: "9. Teams: canal privado",
        termo: "Canal privado",
        faz: "Só um grupo menor da equipe vê o canal (ícone de cadeado). Os membros dele precisam ser membros da equipe. Convidados podem ser incluídos, mas não criam canal privado.",
        pista: "Privado = pedaço fechado dentro da equipe.",
      },
      {
        termo: "Limites do canal privado",
        faz: "Fica preso à equipe pai: não pode ser movido para outra equipe, nem compartilhado, nem convertido em padrão. Pessoas de fora da organização não entram nele como em canal compartilhado.",
      },
      {
        termo: "O que o canal privado não tinha",
        faz: "Na versão que as bancas cobram, o canal privado não tinha bots, conectores, wikis nem reunião agendada dentro do canal. Uma pessoa externa só participava de uma reunião ligada a ele por link, com acesso temporário.",
      },
      {
        termo: "Site próprio do canal privado",
        faz: "Cada canal privado ganha um site do SharePoint separado, só com os membros dele. Até o administrador só vê o conteúdo se for membro do canal.",
      },
      {
        parte: "10. Teams: canal compartilhado",
        termo: "Canal compartilhado",
        faz: "Canal para trabalhar com pessoas de outras equipes ou de outras organizações, sem que elas troquem de conta ou de locatário (tenant). Elas entram só naquele canal, não na equipe inteira.",
      },
      {
        termo: "Quem cria e quem adiciona",
        faz: "Por padrão, só o proprietário da equipe cria canal compartilhado. Só os proprietários do canal adicionam pessoas a ele.",
      },
      {
        termo: "Limites do canal compartilhado",
        faz: "Não pode ser convertido em outro tipo, e a equipe que o hospeda (equipe host) não muda.",
      },
      {
        termo: "Os três tipos lado a lado",
        faz: "Padrão: todos da equipe. Privado: parte da equipe. Compartilhado: gente de dentro e de fora, sem entrar na equipe.",
        pista: "Nenhum dos três muda de tipo depois de criado.",
      },
      {
        termo: "Boas práticas com canais",
        faz: "Nomes claros, sem repetir canais com o mesmo assunto; guias para fixar o que é usado sempre; arquivar equipes que não são mais usadas (o conteúdo fica guardado só para leitura).",
      },
      {
        parte: "11. Teams: reuniões (criar e entrar)",
        termo: "Reunir agora × agendar",
        faz: "'Reunir agora' abre a reunião na hora. Agendar é feito no Calendário do Teams, que é ligado ao Outlook (Exchange): o convite vai para o calendário de todos. Toda reunião agendada no Teams é online.",
      },
      {
        termo: "Formas de entrar",
        faz: "Pelo link do convite, pelo Calendário, pelo canal, pelo chat ou por chamada. Quem não tem conta pode entrar pelo navegador, como convidado.",
      },
      {
        termo: "Reunião de canal",
        faz: "Reunião marcada dentro de um canal: todos os membros do canal veem o convite e a conversa da reunião fica no próprio canal.",
      },
      {
        termo: "Sala de espera (lobby)",
        faz: "Quem chega espera ali até ser admitido. Só quem tem permissão (organizador ou apresentador) admite. O organizador escolhe quem pula o lobby.",
      },
      {
        termo: "Papéis na reunião",
        faz: "Organizador (marcou; manda em tudo), coorganizador, apresentador (compartilha conteúdo, silencia e remove participantes, admite do lobby) e participante (fala e assiste; por padrão não silencia os outros).",
      },
      {
        termo: "Reuniões periódicas",
        faz: "A reunião pode se repetir (diária, semanal…), sempre com o mesmo link.",
      },
      {
        parte: "12. Teams: dentro da reunião",
        termo: "Gravação",
        faz: "A gravação fica no OneDrive do organizador (reunião comum) ou no SharePoint da equipe (reunião de canal). O link aparece no chat da reunião. Gravação, transcrição e legendas dependem da licença e da política da organização.",
        pista: "Reunião comum → OneDrive. Reunião de canal → SharePoint.",
      },
      {
        termo: "Transcrição e legendas ao vivo",
        faz: "Transcrição: texto da fala de cada um, guardado depois da reunião. Legendas ao vivo: texto na tela enquanto a pessoa fala.",
      },
      {
        termo: "Compartilhar a tela",
        faz: "Botão com seta para cima dentro de um retângulo. Pode mostrar a tela inteira, uma janela, um PowerPoint ou o Whiteboard. O som do computador não vai junto automaticamente: é preciso marcar 'incluir som'.",
      },
      {
        termo: "Dar e pedir controle",
        faz: "Quem compartilha pode dar o controle da tela a outra pessoa, e o participante pode pedir o controle.",
      },
      {
        termo: "Outros recursos da reunião",
        faz: "Levantar a mão, reações (emojis), chat da reunião, enquetes, salas simultâneas (dividir a reunião em grupos menores), Whiteboard (quadro branco), fundo desfocado ou virtual e o modo Juntos.",
      },
      {
        parte: "13. Teams: webinar e evento ao vivo",
        termo: "Webinar",
        faz: "Reunião tipo palestra para público maior. Pode ter formulário de inscrição antes, e quem assiste tem menos poderes que numa reunião comum.",
      },
      {
        termo: "Evento ao vivo",
        faz: "Transmissão para um público grande, que só assiste. O grupo do evento tem 3 papéis: Organizador (cria e configura), Produtor (controla o que vai ao ar) e Apresentador (fala e mostra conteúdo). Quem assiste não faz parte desse grupo.",
        pista: "Evento ao vivo: Organizador, Produtor, Apresentador.",
      },
      {
        parte: "14. Teams: chamadas",
        termo: "Chamadas",
        faz: "Ligações de áudio e vídeo entre pessoas, com discador, correio de voz, histórico de chamadas e contatos. Com o plano de telefonia, o Teams pode substituir o telefone fixo da empresa.",
      },
      {
        termo: "Chat × chamada × reunião",
        faz: "Chat: mensagens escritas (individual ou em grupo). Chamada: ligação direta para uma pessoa ou grupo. Reunião: encontro marcado ou na hora, com link e recursos de apresentação.",
      },
      {
        parte: "15. Teams: arquivos e coedição",
        termo: "Onde os arquivos ficam",
        faz: "Arquivo enviado num chat fica no OneDrive de quem enviou. Arquivo de canal fica no SharePoint da equipe. A organização pode liberar outras nuvens.",
        pista: "Chat → OneDrive. Canal → SharePoint.",
      },
      {
        termo: "Guia Arquivos",
        faz: "Existe em cada chat e em cada canal (e na reunião, onde aparece depois que ela termina). Mostra todos os arquivos daquela conversa.",
      },
      {
        termo: "Três jeitos de compartilhar arquivo",
        faz: "Anexar na mensagem do chat ou do canal; carregar na guia Arquivos; ou mandar o link do arquivo.",
      },
      {
        termo: "Coedição",
        faz: "Várias pessoas editam o mesmo documento ao mesmo tempo. Cada uma aparece com um cursor com o nome dela. Há comentários e histórico de versões. Por padrão, os membros do canal podem editar os arquivos do canal.",
      },
      {
        termo: "Abrir no Teams ou no aplicativo",
        faz: "O arquivo do Office pode ser aberto dentro do próprio Teams, no navegador ou no aplicativo instalado (Word, Excel, PowerPoint).",
      },
      {
        parte: "16. Teams: aplicativos e integrações",
        termo: "Guias",
        faz: "Abas no topo do canal ou do chat que fixam um arquivo, site ou aplicativo para acesso rápido (ex.: uma planilha, o Planner, o OneNote).",
      },
      {
        termo: "Bots",
        faz: "Robôs que respondem perguntas ou fazem tarefas dentro do chat. O T-Bot era o robô de ajuda do próprio Teams, que tirava dúvidas sobre o uso.",
      },
      {
        termo: "Aplicativos integrados",
        faz: "Word, Excel e PowerPoint (documentos), SharePoint (intranet e arquivos da equipe), OneNote (caderno de anotações, arquivo .one), Planner (tarefas), Forms (formulários e enquetes), Power BI (painéis de dados) e Power Automate (automatizar tarefas).",
      },
      {
        parte: "17. Teams: versões e limites",
        termo: "Teams gratuito",
        faz: "Reuniões de até 60 minutos com até 100 participantes e chat sem limite.",
      },
      {
        termo: "Teams nos planos do Microsoft 365",
        faz: "Nos planos pagos comuns, reuniões de até 300 participantes. Nos planos maiores e no Premium, até 1.000 interativos, e acima disso o modo só visualização para quem só assiste.",
        pista: "Gratuito: 100 pessoas e 60 minutos.",
      },
      {
        parte: "18. OneDrive: o que é e versões",
        termo: "OneDrive",
        faz: "Serviço de armazenamento em nuvem da Microsoft. Guarda arquivos na internet, sincroniza com o computador e o celular e permite compartilhar. Tudo o que está lá é privado até o dono compartilhar.",
      },
      {
        termo: "OneDrive pessoal",
        faz: "Ligado à conta Microsoft pessoal (a mesma do Outlook.com e do Xbox). O plano gratuito dá 5 GB. Assinando o Microsoft 365, o espaço sobe (1 TB ou mais).",
      },
      {
        termo: "OneDrive for Work and School",
        faz: "Versão de trabalho e escola (antigo OneDrive for Business), gerida pela organização, com 1 TB ou mais por usuário. A empresa controla regras de compartilhamento e segurança.",
      },
      {
        termo: "Pessoal × trabalho",
        faz: "São contas separadas: uma não vira a outra. Dá para usar as duas no mesmo computador e copiar ou mover arquivos de uma para a outra.",
      },
      {
        parte: "19. OneDrive: sincronização e acesso",
        termo: "Três formas de acessar",
        faz: "Pelo Explorador de Arquivos do Windows (pasta OneDrive), pelo navegador ou pelo aplicativo no celular. A pasta local pode ficar fora do disco C:.",
      },
      {
        termo: "Sincronização",
        faz: "Mantém igual o que está no computador e na nuvem, nos dois sentidos: editar ou apagar no computador também edita ou apaga na nuvem, e o contrário.",
        pista: "Sincronizar não é backup: apagou de um lado, apagou do outro.",
      },
      {
        termo: "Sincronização total ou seletiva",
        faz: "Total: todas as pastas descem para o computador. Seletiva: o usuário escolhe só algumas pastas.",
      },
      {
        termo: "Backup de pastas do computador",
        faz: "O OneDrive passa a guardar na nuvem as pastas Área de Trabalho, Documentos e Imagens (a chamada movimentação de pastas conhecidas). Se o backup é desligado, aparece nas pastas o atalho 'Onde estão meus arquivos'.",
      },
      {
        parte: "20. OneDrive: compartilhamento",
        termo: "Permissões",
        faz: "'Pode exibir' (só ver e baixar) ou 'Pode editar' (alterar, e por padrão também compartilhar com outros).",
      },
      {
        termo: "Para quem vale o link",
        faz: "Qualquer pessoa com o link, só pessoas da organização ('Pessoas em <organização>'), pessoas que já têm acesso ou pessoas específicas.",
      },
      {
        termo: "Proteções do link",
        faz: "O dono pode pôr senha e data de validade no link e bloquear o download. Pode mandar o link por e-mail ou copiar e colar.",
      },
      {
        parte: "21. OneDrive: lixeira, versões e recuperação",
        termo: "Lixeira do OneDrive",
        faz: "Arquivo apagado vai para a lixeira do OneDrive: fica 93 dias na conta de trabalho ou escola e 30 dias na conta pessoal.",
        pista: "Trabalho 93, pessoal 30.",
      },
      {
        termo: "Histórico de versões",
        faz: "O OneDrive guarda versões antigas do arquivo. Dá para ver e restaurar uma versão anterior.",
      },
      {
        termo: "Restaurar o OneDrive",
        faz: "Volta o OneDrive inteiro para como estava em um momento dos últimos 30 dias, escolhido num gráfico de atividades. Ajuda depois de ataque de ransomware ou de exclusão em massa.",
      },
      {
        termo: "Conta de usuário excluída",
        faz: "Quando a empresa apaga a conta de alguém, o OneDrive dela fica guardado por 30 dias (prazo padrão, que o administrador pode mudar) no centro de administração do SharePoint.",
      },
      {
        termo: "Centro de administração",
        faz: "No centro de administração do SharePoint/OneDrive a empresa controla compartilhamento externo, sincronização (ex.: só em computadores do domínio, bloquear tipos de arquivo), limite de espaço, acesso, conformidade e notificações.",
      },
      {
        parte: "22. OneDrive: Cofre Pessoal",
        termo: "Cofre Pessoal",
        faz: "Pasta protegida dentro do OneDrive para documentos importantes. Exige verificação extra para abrir (como código no celular), tem criptografia e se tranca sozinho depois de um tempo sem uso.",
      },
      {
        termo: "Regras do Cofre",
        faz: "O que está no Cofre não pode ser compartilhado. O celular pode digitalizar documentos direto para ele. No plano gratuito, cabem só 3 arquivos; no Microsoft 365, quantos couberem no espaço.",
        pista: "Cofre: não compartilha; gratuito = 3 arquivos.",
      },
      {
        parte: "23. OneDrive: arquivos sob demanda e ícones",
        termo: "Arquivos sob demanda",
        faz: "O arquivo aparece no computador, mas só é baixado quando é aberto. Economiza espaço no disco.",
      },
      {
        termo: "Nuvem azul",
        faz: "Arquivo só online: não ocupa espaço no computador e precisa de internet para abrir.",
      },
      {
        termo: "Marca verde (círculo branco com borda verde)",
        faz: "Arquivo disponível localmente: foi aberto e baixado, abre sem internet. O botão 'Liberar espaço' o devolve a só online.",
      },
      {
        termo: "Círculo verde cheio",
        faz: "Arquivo marcado como 'Manter sempre neste dispositivo': fica sempre no computador, mesmo sem uso.",
      },
      {
        termo: "Ícones de problema e de estado",
        faz: "X vermelho: falha na sincronização. Nuvem cinza riscada: desconectado. Pausa: sincronização pausada. Setas em círculo: sincronizando. Sinal vermelho de proibido: conta bloqueada. Triângulo amarelo: algo precisa de atenção. Cadeado: uma configuração impede a sincronização.",
      },
      {
        termo: "Outros ícones",
        faz: "Bonequinhos de pessoas: item compartilhado. Corrente (elo): atalho para pasta compartilhada. Círculo azul com 'i': mensagens e dicas do OneDrive.",
      },
      {
        parte: "24. OneDrive: integrações",
        termo: "Anexos modernos no Outlook",
        faz: "Em vez de mandar uma cópia do arquivo, o Outlook manda o link do arquivo no OneDrive. Todos trabalham na mesma versão.",
      },
      {
        termo: "Outras integrações",
        faz: "Abrir e editar com Word, Excel e PowerPoint, imprimir direto da nuvem, guardar respostas do Forms e alimentar planilhas e painéis do Excel e do Power BI.",
      },
      {
        parte: "25. Google Meet: acesso e limites",
        termo: "Google Meet",
        faz: "Serviço de videoconferência do Google, parte do Google Workspace. Integra com Google Agenda, Gmail e Google Drive. Tem criptografia e legendas automáticas, e a qualidade do vídeo se ajusta sozinha à internet.",
      },
      {
        termo: "Precisa instalar?",
        faz: "No computador, não: funciona no navegador. No celular, há aplicativo para Android e iOS. O Chrome é o navegador recomendado; Firefox, Edge e Safari também funcionam. O Internet Explorer não é recomendado.",
      },
      {
        termo: "Conta gratuita",
        faz: "Até 100 participantes. Reunião com 3 pessoas ou mais dura até 60 minutos; conversa só entre 2 pessoas pode durar bem mais (até 24 horas).",
        pista: "Igual ao Teams gratuito: 100 pessoas e 60 minutos.",
      },
      {
        termo: "Planos pagos (Workspace)",
        faz: "Mais participantes, reuniões de até 24 horas e recursos extras: gravação (salva no Google Drive do organizador), enquetes, perguntas e respostas, salas temáticas (grupos menores) e transmissão.",
      },
      {
        termo: "Quem não tem conta Google",
        faz: "Em reuniões de contas do Workspace, quem não tem conta Google pode entrar pelo link, depois de aprovado por alguém da reunião. Não é obrigatório receber convite por e-mail: basta o link ou o código.",
      },
      {
        termo: "Internet necessária",
        faz: "Para vídeo em alta definição (HD), o Google indica cerca de 3,2 Mbps; para a qualidade padrão, bem menos (por volta de 1 Mbps).",
      },
      {
        parte: "26. Google Meet: criar reunião e links",
        termo: "Três formas de criar",
        faz: "'Iniciar uma reunião instantânea' (começa na hora); 'Criar uma reunião para depois' (gera o link para usar mais tarde); ou agendar no Google Agenda com 'Adicionar videoconferência do Google Meet'.",
      },
      {
        termo: "Link permanente × único",
        faz: "Evento que se repete na Agenda (recorrente) usa sempre o mesmo link. Evento de uma vez só tem link próprio, que deixa de valer depois de um tempo.",
      },
      {
        parte: "27. Google Meet: dentro da reunião",
        termo: "Atalhos de teclado",
        faz: "Ctrl + D liga e desliga o microfone. Ctrl + E liga e desliga a câmera.",
        pista: "D de 'deixar mudo'; E de 'esconder a imagem'.",
      },
      {
        termo: "Layouts da tela",
        faz: "Mosaico (todos em quadradinhos), Destaque (uma pessoa grande) e Barra lateral (quem fala grande, os outros ao lado). Também há redução de ruído de fundo.",
      },
      {
        termo: "Apresentar a tela",
        faz: "Pode mostrar a tela inteira, uma janela ou uma guia do Chrome. Só a guia leva o som junto (bom para vídeo).",
      },
      {
        termo: "Quadro branco",
        faz: "O Meet usava o Jamboard como quadro branco, mas o Google encerrou o Jamboard em 2024. Hoje se usam quadros de outros fornecedores integrados.",
      },
      {
        termo: "Controles do organizador",
        faz: "Silenciar ou remover participantes, trancar a reunião, controlar quem entra (sala de espera, pedido de entrada) e restringir quem pode apresentar, falar, ligar a câmera e usar o chat.",
      },
      {
        parte: "28. Google Drive",
        termo: "Google Drive",
        faz: "Nuvem do Google para guardar, sincronizar e compartilhar arquivos. Aceita qualquer tipo de arquivo (.doc, .pdf, fotos…), mostra PDF e imagens no navegador e sincroniza com o computador pelo aplicativo do Drive. Abre de qualquer lugar com internet e navegador.",
      },
      {
        termo: "Criar documentos",
        faz: "Pelo Drive se criam arquivos do Google Documentos (texto), Planilhas e Apresentações, além de Formulários e pastas. Questões trocam os nomes de propósito: confira se o programa citado é mesmo do Google.",
      },
      {
        termo: "Espaço gratuito",
        faz: "15 GB por conta, divididos entre Drive, Gmail e Google Fotos. E-mails no Gmail (inclusive na Lixeira e no Spam) gastam esse espaço. Dá para comprar mais.",
        pista: "15 GB para os três juntos, não para cada um.",
      },
      {
        termo: "Níveis de acesso",
        faz: "Leitor (só vê), Comentador (vê e comenta) e Editor (altera e, por padrão, pode compartilhar com outros). Para editar junto, o convidado precisa estar logado numa conta.",
      },
      {
        termo: "Dono e propriedade",
        faz: "Quem cria o arquivo é o proprietário. A propriedade pode ser transferida. Transferir a propriedade de uma pasta não transfere a dos arquivos dentro dela.",
      },
      {
        termo: "Parar de compartilhar",
        faz: "Quando o dono tira o compartilhamento, as alterações que os outros fizeram continuam no arquivo, mas eles perdem o acesso.",
      },
      {
        termo: "Remover arquivo de pasta compartilhada",
        faz: "Se quem não é dono remove um arquivo de uma pasta compartilhada, o arquivo sai da pasta, mas o proprietário continua com ele.",
      },
      {
        termo: "Itens com estrela",
        faz: "Marcar arquivo ou pasta com estrela coloca o item na seção 'Com estrela', para achar rápido.",
      },
      {
        parte: "29. Gmail: o que é",
        termo: "Gmail",
        faz: "Serviço de e-mail gratuito do Google, usado pelo navegador (webmail) ou pelo aplicativo do celular. Os e-mails ficam na nuvem: abrem de qualquer lugar com internet. Pode ser acessado pela internet, intranet ou extranet: a rede não importa.",
      },
      {
        termo: "Visualização de conversas",
        faz: "Grande novidade do Gmail: a mensagem e todas as respostas a ela ficam agrupadas numa só linha da Caixa de Entrada, com um número mostrando quantas mensagens há na conversa. Pode ser desligada nas configurações.",
      },
      {
        termo: "Recursos principais",
        faz: "Pesquisa poderosa, separação automática em categorias, filtros e marcadores, agendamento de envio, modo confidencial, tradução de e-mails, integração com Drive, Agenda e Meet, e segurança contra phishing com verificação em duas etapas.",
      },
      {
        parte: "30. Gmail: escrever e anexar",
        termo: "Botão Escrever",
        faz: "Fica no alto, à esquerda. Abre a janela da nova mensagem com os campos De, Para, Cc, Cco, Assunto e o corpo do texto.",
      },
      {
        termo: "Campo De",
        faz: "Mostra o endereço que está enviando. Se a pessoa configurou outros endereços, pode escolher qual usar.",
      },
      {
        termo: "Campo Para",
        faz: "Destinatários principais. Cabem vários endereços, separados por vírgula ou ponto e vírgula.",
      },
      {
        termo: "Anexar × Inserir foto × Drive",
        faz: "Anexar arquivos: o arquivo vai junto, separado do texto. Inserir foto: a imagem aparece dentro do corpo da mensagem. Inserir do Google Drive: manda o arquivo que está no Drive, em geral como link.",
        pista: "Imagem visível no corpo = Inserir foto.",
      },
      {
        termo: "Tamanho do anexo",
        faz: "Anexos comuns vão até 25 MB por mensagem. Acima disso, o Gmail coloca o arquivo como link do Google Drive. Para mandar muitos arquivos, o mais prático é compactar tudo num arquivo só (.zip).",
      },
      {
        termo: "Arquivos bloqueados",
        faz: "Por segurança, o Gmail não deixa anexar executáveis e scripts, como .exe, .bat, .cmd, .com, .scr, .vbs, .jar, .msc, .cpl e .pif, nem quando estão dentro de arquivo compactado.",
        pista: "'Gmail anexa qualquer arquivo' = errado.",
      },
      {
        termo: "Anexo é uma cópia",
        faz: "Depois de anexado, o arquivo da mensagem não muda se o original for editado no computador. É uma cópia do momento do anexo.",
      },
      {
        termo: "Programar envio",
        faz: "Na seta ao lado do botão Enviar, escolhe-se 'Programar envio': o e-mail sai na data e hora marcadas e fica na pasta Programados até lá.",
      },
      {
        termo: "Modo confidencial",
        faz: "O remetente define validade para o e-mail e pode exigir uma senha enviada por SMS. O destinatário não consegue encaminhar, copiar, imprimir nem baixar. Ainda assim, não impede foto ou captura da tela.",
      },
      {
        parte: "31. Gmail: Para, Cc e Cco",
        termo: "Cc (com cópia)",
        faz: "Quem está em Cc recebe a mensagem e seu endereço aparece para todos. Serve para quem deve saber do assunto, mas não é o destinatário principal.",
      },
      {
        termo: "Cco (com cópia oculta)",
        faz: "Quem está em Cco recebe a mensagem (com anexos), mas ninguém vê seu endereço. E cada pessoa em Cco não vê as outras pessoas em Cco. Quem está em Cco vê quem está em Para e Cc.",
        pista: "Mandar para um grupo sem que um veja o outro = todos em Cco.",
      },
      {
        termo: "Exemplo com Cc",
        faz: "A envia para B com cópia (Cc) para C. Se B ou C clicar em Responder, só A recebe. Se B clicar em Responder a todos, A e C recebem. Se C clicar em Responder a todos, A e B recebem.",
      },
      {
        termo: "Exemplo com Cco",
        faz: "A envia para B com cópia oculta (Cco) para C. B não vê C: se B responder ou responder a todos, só A recebe. C vê B: se C responder, só A recebe; se C responder a todos, A e B recebem, e aí B descobre que C estava copiado em oculto.",
      },
      {
        parte: "32. Gmail: responder e encaminhar",
        termo: "Responder",
        faz: "Abre nova mensagem só para o remetente original, com o campo Para preenchido. Os anexos da mensagem original não vão junto.",
      },
      {
        termo: "Responder a todos",
        faz: "Abre nova mensagem para o remetente e para todos que estavam em Para e Cc (quem estava em Cco não entra). Os anexos também não vão.",
      },
      {
        termo: "Encaminhar",
        faz: "Abre nova mensagem com o campo Para vazio, para mandar a outra pessoa. Leva o texto original e, por padrão, os anexos.",
        pista: "Anexo vai junto = Encaminhar. Responder não leva anexo.",
      },
      {
        termo: "Cancelar envio",
        faz: "Depois de clicar em Enviar, aparece 'Desfazer' por alguns segundos. O prazo é escolhido nas configurações: 5, 10, 20 ou 30 segundos.",
      },
      {
        parte: "33. Gmail: pastas e marcadores",
        termo: "Pastas do menu lateral",
        faz: "Caixa de entrada, Com estrela, Adiados, Importante, Enviados, Programados, Rascunhos, Todos os e-mails, Spam e Lixeira. Não existe pasta de 'e-mails lidos'.",
      },
      {
        termo: "Adiados × Programados × Rascunhos",
        faz: "Adiados: e-mails recebidos que você mandou voltar mais tarde. Programados: e-mails seus marcados para sair depois. Rascunhos: mensagens começadas e não enviadas.",
      },
      {
        termo: "Categorias",
        faz: "Abas que o Gmail preenche sozinho: Principal, Social, Promoções, Atualizações e Fóruns. Podem ser mostradas ou escondidas.",
      },
      {
        termo: "Lixeira e Spam",
        faz: "E-mail excluído vai para a Lixeira do Gmail (não para a Lixeira do Windows) e fica lá 30 dias antes de sumir de vez. O Spam também é limpo depois de 30 dias.",
      },
      {
        termo: "Marcadores",
        faz: "Etiquetas criadas pelo usuário para organizar e-mails (ex.: 'Escalas', 'Cursos'). Diferente de pasta, um mesmo e-mail pode ter vários marcadores. Podem ter cor, ser renomeados, removidos e escondidos.",
        pista: "Pasta: um lugar só. Marcador: várias etiquetas no mesmo e-mail.",
      },
      {
        termo: "Marcadores do sistema",
        faz: "Os rótulos que já vêm no Gmail (Caixa de entrada, Com estrela, Enviados etc.) não podem ser apagados, só mostrados ou escondidos na lista e no IMAP.",
      },
      {
        termo: "Estrelas",
        faz: "Marcam e-mails importantes. Nas configurações dá para usar várias estrelas e símbolos, que se alternam a cada clique.",
      },
      {
        parte: "34. Gmail: configurações gerais",
        termo: "Onde ficam",
        faz: "No ícone de engrenagem (alto, à direita): 'Configurações rápidas' (tema, densidade, tipo de caixa de entrada, painel de leitura) e 'Ver todas as configurações'.",
      },
      {
        termo: "Tipos de Caixa de entrada",
        faz: "Padrão, Importantes primeiro, Não lidos primeiro, Com estrela primeiro, Prioritária e Várias caixas de entrada.",
      },
      {
        termo: "Densidade",
        faz: "Espaço entre as linhas da lista. A densidade padrão mostra os ícones dos anexos na lista; a intermediária esconde esses ícones; a compacta junta as linhas para caber mais e-mails na tela.",
      },
      {
        termo: "Painel de leitura e snippets",
        faz: "Painel de leitura: mostra o e-mail ao lado ou abaixo da lista, sem abrir outra tela. Snippets: um pedacinho do texto aparece na lista, antes de abrir.",
      },
      {
        termo: "Escrita e Resposta inteligente",
        faz: "Escrita inteligente: sugere o resto da frase enquanto você digita. Resposta inteligente: propõe respostas curtas prontas conforme o e-mail recebido. Há também sugestões de gramática e ortografia e correção automática.",
      },
      {
        termo: "Indicadores de nível pessoal",
        faz: "Uma seta (›) indica e-mail enviado só para você; seta dupla (») indica e-mail enviado para você e outras pessoas.",
      },
      {
        termo: "Resposta automática de férias",
        faz: "Responde sozinha a quem escreve enquanto você está fora. Se a mesma pessoa mandar vários e-mails, ela recebe a resposta automática no máximo uma vez a cada 4 dias.",
      },
      {
        termo: "Outras opções gerais",
        faz: "Idioma, quantidade de conversas por página, comportamento padrão de resposta (Responder ou Responder a todos), 'Enviar e arquivar', estilo de texto padrão, imagens externas (mostrar sempre ou perguntar antes), assinatura, foto do perfil, notificações na área de trabalho e atalhos de teclado.",
      },
      {
        termo: "Temas",
        faz: "Mudam o fundo da Caixa de entrada: imagens prontas ou fotos próprias, com ajuste de desfoque e escurecimento.",
      },
      {
        termo: "Modelos e modo off-line",
        faz: "Modelos: textos frequentes salvos para inserir com um clique (pelo menu 'Mais opções' da mensagem); junto com filtros, criam respostas automáticas. Off-line: ler, responder e pesquisar e-mails mesmo sem internet (sai quando a conexão volta).",
      },
      {
        parte: "35. Gmail: contas, filtros e protocolos",
        termo: "Enviar e-mail como",
        faz: "Em Contas e importação, adiciona outro endereço seu (depois de provar que é seu). Na hora de escrever, escolhe-se no campo De qual endereço vai aparecer como remetente.",
      },
      {
        termo: "Importar e verificar outras contas",
        faz: "Importar traz e-mails e contatos de outro provedor. 'Verificar o e-mail de outras contas' busca mensagens de outra conta (via POP3) e junta tudo na mesma caixa.",
      },
      {
        termo: "Conceder acesso à conta (delegação)",
        faz: "Outra pessoa (delegado) pode ler, enviar e organizar seus e-mails sem saber a sua senha. Útil para assistentes e equipes.",
      },
      {
        termo: "Filtros",
        faz: "Regras automáticas: escolhe-se o critério (remetente, assunto, palavras, anexo) e a ação (arquivar, marcar como lida, pôr marcador, marcar com estrela, encaminhar, excluir). Filtros podem ser exportados e importados.",
      },
      {
        termo: "Bloquear remetente",
        faz: "Os e-mails de endereço bloqueado vão direto para o Spam. O bloqueio pode ser desfeito.",
      },
      {
        termo: "Encaminhamento automático",
        faz: "Manda sozinho cada e-mail recebido para outro endereço. Escolhe-se o que fazer com a cópia original no Gmail (manter, marcar como lida, arquivar).",
      },
      {
        termo: "POP × IMAP",
        faz: "POP: baixa as mensagens para um programa de e-mail do computador (como o Outlook). IMAP: sincroniza pastas e marcadores entre o Gmail e outros programas e aparelhos: o que muda num lado muda no outro.",
        pista: "POP baixa. IMAP sincroniza.",
      },
      {
        termo: "Complementos, Chat e Meet",
        faz: "Complementos (add-ons) instalados do Marketplace do Workspace aumentam as funções. O Google Chat e o Meet podem aparecer na barra lateral do Gmail, para conversar e entrar em reuniões sem sair do e-mail.",
      },
      {
        parte: "36. Pegadinhas de prova",
        termo: "Teams não é e-mail",
        faz: "Teams é chat, reuniões, equipes e arquivos. E-mail é Outlook ou Gmail.",
      },
      {
        termo: "Tipos de canal não se convertem",
        faz: "Padrão, privado e compartilhado são escolhidos na criação e não mudam depois.",
      },
      {
        termo: "Gravação do Teams",
        faz: "Reunião comum vai para o OneDrive do organizador; reunião de canal vai para o SharePoint.",
      },
      {
        termo: "Sincronizar não é backup",
        faz: "No OneDrive e no Drive, apagar no computador apaga também na nuvem (o arquivo vai para a lixeira da nuvem).",
      },
      {
        termo: "Lixeiras",
        faz: "OneDrive: 93 dias (trabalho ou escola) ou 30 dias (pessoal). Gmail: 30 dias. A Lixeira do Gmail não tem relação com a Lixeira do Windows.",
      },
      {
        termo: "Limites dos gratuitos",
        faz: "Teams gratuito e Meet gratuito: 100 participantes e 60 minutos (no Meet, para 3 ou mais pessoas). OneDrive gratuito: 5 GB. Google: 15 GB divididos entre Drive, Gmail e Fotos.",
      },
      {
        termo: "Responder × encaminhar",
        faz: "Responder e Responder a todos não levam anexos; Encaminhar leva. Responder a todos não inclui quem estava em Cco.",
      },
    ],
    cuidado:
      "Os programas na nuvem mudam com frequência, mas as bancas cobram as regras dos manuais oficiais. Na dúvida, guarde as regras fixas: os 3 tipos de canal do Teams, onde ficam gravações e arquivos (OneDrive × SharePoint), os prazos de lixeira, os limites dos planos gratuitos e o funcionamento de Cc e Cco.",
  },
  questoes: [],
};

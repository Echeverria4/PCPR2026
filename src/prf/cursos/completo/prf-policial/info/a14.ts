import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-14",
  resumo: {
    ideia:
      "O Windows 10 é o sistema operacional que faz a ponte entre você e a máquina. Primeiro vem o que é um sistema operacional; depois, as novidades do 10, a tela (área de trabalho, Iniciar, janelas), o Painel de Controle, os arquivos e o Explorador, a segurança (Defender, firewall, BitLocker, Hello), os discos e o backup; no fim, os atalhos e as pegadinhas. São 62 blocos: sistema operacional; kernel, shell e driver; multitarefa e multiusuário; Windows: história e versões; novidades do Windows 10; Cortana e Edge; o que saiu e o que ficou; requisitos mínimos; edições; entrar, bloquear e sair; desligar, suspender e hibernar; Área de Trabalho e ícones; plano de fundo e personalização; Barra de Tarefas; menu Iniciar; pesquisa e Visão de Tarefas; janelas; Aero: Peek, Shake e Snap; faixa, endereço e painéis; Painel de Controle; categorias do Painel (1); categorias do Painel (2); Configurações; arquivos, pastas e caminhos; extensões; nomes: limites e caracteres; nomes reservados e unidades; pastas do sistema e tipos; Prompt de Comando; Explorador de Arquivos; modos de exibição; propriedades; pesquisa e curingas; seleção; copiar, mover e arrastar; Área de Transferência; capturas de tela; criar, renomear e excluir; Lixeira; compactação; Ferramentas Administrativas; Limpeza de Disco e Sensor; Defender; Firewall do Windows; perfis de rede e SmartScreen; acessórios; formatação e partição; sistemas de arquivos: FAT; NTFS e compatibilidade; EFS; backup; OneDrive; ponto de restauração; acesso remoto e Modo de Segurança; BitLocker; Windows Hello; contas de usuário; Gerenciador de Tarefas; atalhos com Ctrl e Alt; atalhos com a tecla Windows; teclas de função; pegadinhas.",
    itens: [
      {
        parte: "1. Sistema operacional",
        termo: "Sistema operacional (SO)",
        faz: "Software básico que gerencia o hardware, os outros programas (utilitários e aplicativos) e a rede. Oferece a interface e serve de intermediário entre o usuário e a máquina.",
        pista: "Windows 10 é sistema operacional. Office e Explorador de Arquivos não são: são programas que rodam sobre ele.",
      },
      {
        termo: "Processamento em lote",
        faz: "Os primeiros sistemas recebiam uma fila de programas e, ao terminar um, começavam o seguinte na hora, sem tempo parado.",
      },
      {
        termo: "Unix",
        faz: "Primeiro sistema operacional popular. Separou o núcleo (kernel) da camada de comandos (shell). Unix não é o mesmo que Linux.",
      },
      {
        parte: "2. Kernel, shell e driver",
        termo: "Kernel",
        faz: "O núcleo do sistema. Gerencia todos os recursos e é a camada mais próxima do hardware.",
        pista: "A famosa tela azul do Windows indica erro grave no kernel.",
      },
      {
        termo: "Shell",
        faz: "A camada de comandos, por onde o usuário conversa com o kernel.",
      },
      {
        termo: "Interface CLI × GUI",
        faz: "CLI (ou CUI) é a interface de linha de comando, só texto. GUI é a interface gráfica, com janelas, ícones e mouse. O Windows é GUI.",
      },
      {
        termo: "Driver",
        faz: "Programa que traduz as ordens do sistema para um periférico (impressora, placa de vídeo). Cada fabricante faz um driver para cada sistema.",
      },
      {
        termo: "Plug and play",
        faz: "Conectar e usar: o sistema detecta o aparelho novo e procura o driver sozinho, inclusive pelo Windows Update.",
      },
      {
        parte: "3. Multitarefa e multiusuário",
        termo: "Processo",
        faz: "Programa em execução.",
      },
      {
        termo: "Gerência de memória e de processos",
        faz: "A de memória deixa vários programas na memória ao mesmo tempo. A de processos reparte o tempo e os processadores entre eles e dá a impressão de que tudo roda junto.",
      },
      {
        termo: "Multitarefa × monotarefa",
        faz: "Multitarefa: vários programas abertos; um ativo, os outros prontos ou em espera. Monotarefa: um programa por vez.",
      },
      {
        termo: "Multiusuário × monousuário",
        faz: "Multiusuário: vários perfis no mesmo computador, cada um com seus arquivos protegidos. Monousuário: um só perfil.",
        pista: "O Windows é multitarefa e multiusuário.",
      },
      {
        parte: "4. Windows: história e versões",
        termo: "Windows gráfico e proprietário",
        faz: "Tem interface gráfica (GUI) e é proprietário: a licença é paga e o código é fechado.",
      },
      {
        termo: "Do MS-DOS ao Windows 95",
        faz: "No começo, o Windows era só um ambiente gráfico que rodava sobre o MS-DOS. Virou sistema operacional completo a partir do Windows 95.",
      },
      {
        termo: "Linha do tempo",
        faz: "1.0 (1985), 95, 98, ME, XP (2001), Vista (2007), 7 (2009), 8 (2012) e 8.1, 10 (29/07/2015) e 11.",
      },
      {
        parte: "5. Novidades do Windows 10",
        termo: "Volta do Iniciar",
        faz: "O menu Iniciar, que o 8 tinha tirado, voltou como ponto central. Reúne os apps e o acesso às configurações, e o tamanho dele é ajustável.",
      },
      {
        termo: "Central de Ações",
        faz: "Novidade do 10 (Win+A). Junta as notificações e botões rápidos: modo tablet, Bluetooth, Wi-Fi, brilho, modo avião e luz noturna.",
      },
      {
        termo: "Áreas de trabalho virtuais",
        faz: "Várias áreas de trabalho no mesmo computador, cada uma com suas janelas. Criadas pela Visão de Tarefas.",
      },
      {
        termo: "Snap com até 4 apps",
        faz: "A tela pode ser dividida entre até quatro aplicativos. Dois apps lado a lado cabem numa só tela, sem precisar de dois monitores.",
      },
      {
        termo: "Modo Tablet",
        faz: "Pensado para tela de toque: tudo em tela cheia e ícones maiores.",
      },
      {
        termo: "Outras novidades",
        faz: "Apps com novo visual (menu vertical à esquerda), app companheiro que liga o celular ao computador, app de jogos integrado e o Hello (entrada por biometria).",
      },
      {
        parte: "6. Cortana e Edge",
        termo: "Cortana",
        faz: "Assistente pessoal (agente digital) que ajuda a fazer tarefas por voz ou texto. Chegou no Windows 10, não no XP.",
        pista: "Não fala qualquer idioma. Depois foi descontinuada.",
      },
      {
        termo: "Edge",
        faz: "Navegador nativo do Windows 10, no lugar do Internet Explorer. Traz abas, bloqueio do Flash, coleções, leitor de e-book, extensões, escrita à tinta, modo de leitura e integração com a Cortana.",
        pista: "Outros navegadores precisam ser instalados.",
      },
      {
        parte: "7. O que saiu e o que ficou",
        termo: "Fim do Grupo Doméstico",
        faz: "O 10 não tem mais o Grupo Doméstico (computadores de casa compartilhando arquivos e impressoras). Ainda dá para compartilhar, só que sem esse assistente.",
      },
      {
        termo: "Lado a Lado virou Blocos",
        faz: "O modo de exibição Lado a Lado das versões antigas passou a se chamar Blocos no 10.",
      },
      {
        termo: "Funciona sem internet",
        faz: "O Windows 10 roda normalmente offline. A internet só é necessária para recursos online.",
      },
      {
        termo: "Painel e Configurações juntos",
        faz: "No 10 os dois convivem: as Configurações vão substituindo o Painel de Controle aos poucos.",
      },
      {
        parte: "8. Requisitos mínimos",
        termo: "Requisitos mínimos",
        faz: "32 bits: 1 GHz, 1 GB de RAM e 16 GB de espaço. 64 bits: 1 GHz, 2 GB de RAM e 20 GB de espaço.",
        pista: "Desde a atualização 1903 (maio de 2019), o espaço mínimo passou a ser 32 GB.",
      },
      {
        parte: "9. Edições",
        termo: "Edições",
        faz: "Home, Pro, Enterprise e Education. A Pro traz recursos como Active Directory e Área de Trabalho Remota.",
      },
      {
        termo: "Home",
        faz: "Para o consumidor comum, em PCs, tablets e 2 em 1. Não tem BitLocker nem criptografia de arquivos e pastas.",
      },
      {
        termo: "Pro",
        faz: "Tudo da Home e mais recursos de empresa: Active Directory, Área de Trabalho Remota, BitLocker, Hyper-V (máquinas virtuais) e Device Guard.",
      },
      {
        termo: "Education",
        faz: "Vendida por licença acadêmica por volume. Tem um pouco menos recursos que a Enterprise.",
      },
      {
        termo: "Enterprise",
        faz: "Tudo da Pro e mais recursos para empresas grandes. Tem três canais de atualização: semestral, semestral segmentado e Insider.",
      },
      {
        parte: "10. Entrar, bloquear e sair",
        termo: "Ctrl+Alt+Del",
        faz: "Abre a tela de segurança com: Bloquear, Trocar usuário, Sair, Alterar uma senha, Gerenciador de Tarefas e Cancelar.",
      },
      {
        termo: "Bloquear",
        faz: "Win+L ou Ctrl+Alt+Del > Bloquear. A sessão fica aberta, mas só volta com a senha.",
      },
      {
        termo: "Trocar usuário × Sair",
        faz: "Trocar usuário deixa os programas da sessão atual abertos e entra em outra conta. Sair (logoff) encerra a sessão e fecha os programas.",
      },
      {
        parte: "11. Desligar, suspender e hibernar",
        termo: "Desligar",
        faz: "Fecha todos os programas, encerra o Windows e corta a energia.",
      },
      {
        termo: "Suspender",
        faz: "Mantém a sessão aberta, com pouco consumo de energia.",
        pista: "Tudo fica na RAM e volta rápido, sem reiniciar. Se a bateria ficar fraca, o Windows salva o trabalho e desliga.",
      },
      {
        termo: "Hibernar",
        faz: "Grava a sessão no disco e desliga. Economiza mais energia que suspender; ao ligar, volta de onde parou.",
      },
      {
        termo: "Comando shutdown",
        faz: "Digitado no Prompt de Comando, desliga, reinicia ou hiberna o computador.",
      },
      {
        parte: "12. Área de Trabalho e ícones",
        termo: "Área de Trabalho",
        faz: "Primeira tela depois do login. Tem ícones e atalhos, a Barra de Tarefas e o plano de fundo. Win+D mostra a Área de Trabalho.",
      },
      {
        termo: "Ícone × atalho",
        faz: "Ícone é a figura que representa um item. Atalho só aponta para o item original e tem uma setinha no canto inferior esquerdo.",
      },
      {
        termo: "Botão direito na Área de Trabalho",
        faz: "Exibir: ícones pequenos, médios ou grandes e como organizá-los. Novo: pasta, atalho, documentos e pasta compactada.",
        pista: "Não existe a opção “Idioma” no Novo.",
      },
      {
        termo: "O que dá para fazer nela",
        faz: "Criar pastas e guardar arquivos e atalhos. Ela não tem ferramentas de configuração.",
      },
      {
        parte: "13. Plano de fundo e personalização",
        termo: "Plano de fundo",
        faz: "A imagem que cobre a Área de Trabalho (papel de parede). Muda pelo Painel de Controle (Aparência e Personalização), pelas Configurações (Personalização) ou com o botão direito numa imagem.",
        pista: "Trocar o plano de fundo não muda o tema.",
      },
      {
        termo: "Configurações > Personalização",
        faz: "Tela de fundo, cores, tela de bloqueio, temas, fontes, Iniciar e Barra de Tarefas.",
      },
      {
        parte: "14. Barra de Tarefas",
        termo: "Barra de Tarefas",
        faz: "Fica embaixo por padrão. Tem o botão Iniciar, a caixa de pesquisa, a Visão de Tarefas, os ícones de apps fixados ou abertos e, à direita, a Área de Notificação.",
      },
      {
        termo: "Mudar a Barra de Tarefas",
        faz: "Se não estiver bloqueada, pode ir para qualquer um dos quatro lados. Dá para fixar apps, mudar a posição e ocultar automaticamente.",
      },
      {
        termo: "Área de Notificação",
        faz: "Canto direito da barra: relógio, volume, rede, energia e ícones ocultos. Mostra avisos temporários, como um documento indo para a impressora.",
      },
      {
        parte: "15. Menu Iniciar",
        termo: "Abrir o Iniciar",
        faz: "Tecla Windows ou Ctrl+Esc.",
      },
      {
        termo: "O que há no Iniciar",
        faz: "À esquerda: conta, Explorador de Arquivos, Configurações e Ligar/Desligar. No meio: a lista de todos os apps em ordem alfabética (os do Windows e os instalados). À direita: blocos dinâmicos em grupos, que você monta.",
        pista: "Configurações > Personalização > Iniciar muda o que aparece no menu.",
      },
      {
        parte: "16. Pesquisa e Visão de Tarefas",
        termo: "Caixa de pesquisa",
        faz: "Win+S. Procura apps, arquivos e configurações e também busca na internet.",
      },
      {
        termo: "Visão de Tarefas",
        faz: "Win+Tab ou o botão na Barra de Tarefas. Mostra todas as janelas abertas e permite criar uma nova área de trabalho.",
        pista: "O botão fica na Barra de Tarefas, e não numa “barra de ferramentas”.",
      },
      {
        termo: "Nova área de trabalho",
        faz: "Ctrl+Win+D cria. Ctrl+Win+F4 fecha a área atual.",
      },
      {
        termo: "Alternar janelas",
        faz: "Alt+Tab mostra a caixa de janelas. Alt+Esc alterna sem mostrar a caixa.",
        pista: "Alt+Tab só troca de janela; não cria área de trabalho.",
      },
      {
        parte: "17. Janelas",
        termo: "Barra de título",
        faz: "Arrastá-la move a janela. Duplo clique nela maximiza ou restaura (não fecha). Alt+Espaço abre o menu de controle da janela.",
      },
      {
        termo: "Minimizar",
        faz: "Esconde a janela, que vira só um botão na Barra de Tarefas.",
      },
      {
        termo: "Maximizar × Restaurar",
        faz: "Maximizar faz a janela ocupar a tela toda e só aparece com ela restaurada. Restaurar volta ao tamanho anterior e só aparece com ela maximizada.",
      },
      {
        termo: "Fechar",
        faz: "Fecha a janela. Atalho: Alt+F4. O tamanho também muda arrastando a borda.",
      },
      {
        parte: "18. Aero: Peek, Shake e Snap",
        termo: "Aero",
        faz: "Conjunto de efeitos de janela que existe desde o Windows 7.",
      },
      {
        termo: "Peek",
        faz: "Espiar: deixa as janelas transparentes para ver a Área de Trabalho por um instante.",
      },
      {
        termo: "Shake",
        faz: "Sacudir uma janela pela barra de título minimiza todas as outras. Sacudir de novo traz as outras de volta.",
      },
      {
        termo: "Snap",
        faz: "Arrastar a janela até a borda encaixa ela na tela. Win+→ põe na metade direita; Win+← na metade esquerda; Win+↑ maximiza; Win+↓ restaura.",
        pista: "Trabalhar com duas janelas lado a lado arrastando para as bordas é o Snap.",
      },
      {
        parte: "19. Faixa, endereço e painéis",
        termo: "Faixa de opções",
        faz: "Fica no alto das pastas. Organizada em guias, que têm grupos, que têm comandos.",
      },
      {
        termo: "Barra de endereço",
        faz: "Mostra o caminho da pasta atual. Aceita também endereço de site ou de FTP, e abre o navegador. O contrário também funciona.",
        pista: "Botões: Voltar, Avançar, histórico e Acima (sobe um nível).",
      },
      {
        termo: "Painel de navegação",
        faz: "Lateral esquerda: Acesso Rápido (antes Favoritos), OneDrive, Este Computador e Rede. A árvore mostra só pastas e unidades.",
      },
      {
        termo: "Painel de Visualização × Painel de Detalhes",
        faz: "Visualização mostra uma prévia do conteúdo, de vários tipos de arquivo (não só do Office). Detalhes mostra os metadados (dados sobre o arquivo). Ocupam o mesmo lugar: nunca aparecem juntos.",
      },
      {
        termo: "Pesquisa da pasta e barra de status",
        faz: "A caixa de pesquisa, à direita da barra de endereço, filtra a pasta aberta enquanto você digita. A barra de status, embaixo, mostra quantos itens há e quantos estão selecionados.",
      },
      {
        parte: "20. Painel de Controle",
        termo: "Painel de Controle",
        faz: "Organizado por categorias, como Sistema e Segurança, Rede e Internet, Programas e Contas de Usuário.",
      },
      {
        termo: "O que o Painel é",
        faz: "Uma pasta de ferramentas de configuração. Não é barra e não mostra programas abertos.",
      },
      {
        termo: "Modos de exibição do Painel",
        faz: "Três: Categoria (padrão), ícones grandes e ícones pequenos. São 8 categorias.",
      },
      {
        parte: "21. Categorias do Painel (1)",
        termo: "Sistema e Segurança",
        faz: "Acelerar o Windows, liberar espaço, backup, ponto de restauração, desfragmentar, Firewall, Windows Update, Defender, controle dos pais e Ferramentas Administrativas.",
      },
      {
        termo: "Rede e Internet",
        faz: "Status da rede, conexão banda larga, discada ou VPN, roteador, solução de problemas, adaptador de rede e compartilhamento avançado.",
      },
      {
        termo: "Hardware e Sons",
        faz: "Dispositivos, impressoras, mouse, reprodução automática de mídia, som e volume, economia de energia e o que fazem os botões de energia.",
      },
      {
        termo: "Programas",
        faz: "Desinstalar programas, ativar ou desativar recursos do Windows, ver atualizações instaladas, rodar programas de versões antigas e padrões de mídia.",
        pista: "Pelo Painel se desinstala, e não se instala.",
      },
      {
        parte: "22. Categorias do Painel (2)",
        termo: "Contas de Usuário",
        faz: "Nome e tipo da conta, remover contas, ver e apagar senhas salvas de sites e redes, perfil avançado, variáveis de ambiente e e-mail.",
      },
      {
        termo: "Aparência e Personalização",
        faz: "Barra de Tarefas, Central de Facilidade de Acesso, opções do Explorador (clique simples ou duplo, mostrar arquivos ocultos) e fontes.",
      },
      {
        termo: "Relógio e Região",
        faz: "Data, hora, idioma, fuso horário, formatos e relógios extras com outros fusos. Também o método de entrada do teclado.",
        pista: "Nas versões antigas se chamava “Relógio, Idioma e Região”.",
      },
      {
        termo: "Facilidade de Acesso",
        faz: "Narrador (leitor de tela), Lupa, Alto Contraste, teclado virtual, reconhecimento de fala e trocar sons por avisos visuais.",
        pista: "Tradutor não faz parte da Facilidade de Acesso.",
      },
      {
        parte: "23. Configurações",
        termo: "Configurações",
        faz: "Win+I. É a tela nova que substitui o Painel de Controle aos poucos.",
        pista: "Configurações não gerencia arquivos. Não existe “Central de Configurações” para isso.",
      },
      {
        termo: "Sincronizar configurações",
        faz: "Com a mesma conta Microsoft, leva tema, senhas, idioma e acessibilidade para todos os seus dispositivos. Fica em Configurações > Contas.",
        pista: "Senhas também podem ser sincronizadas. Errado dizer que é proibido por segurança. Também guarda cópia de apps e credenciais de rede.",
      },
      {
        termo: "Idioma, data e hora",
        faz: "O idioma pode ser trocado depois da instalação. Data e hora se ajustam nas Configurações.",
      },
      {
        parte: "24. Arquivos, pastas e caminhos",
        termo: "Arquivo",
        faz: "Conjunto de dados gravado com um nome. Guarda a informação. Pode ter tamanho zero.",
      },
      {
        termo: "Pasta (diretório)",
        faz: "Organiza arquivos e outras pastas. Pastas dentro de pastas formam a árvore de diretórios.",
      },
      {
        termo: "Raiz e caminho",
        faz: "Raiz é o topo da unidade (C:\\). O caminho mostra as pastas até o arquivo, separadas por “\\”. O nome completo de um arquivo inclui o caminho.",
      },
      {
        termo: "Lendo um caminho",
        faz: "E:\\ARQUIVOS\\ALIMENTOS\\RAIZES.DOC: E:\\ é a raiz, ARQUIVOS a pasta, ALIMENTOS a subpasta, RAIZES o nome e DOC a extensão.",
        pista: "C:\\Users\\(conta)\\Desktop mostra de qual conta é a Área de Trabalho.",
      },
      {
        parte: "25. Extensões",
        termo: "Extensão",
        faz: "Letras depois do último ponto, que dizem o tipo do arquivo. Não é obrigatória e não tem tamanho fixo.",
      },
      {
        termo: "Arquivo sem extensão",
        faz: "Aparece com ícone em branco, e o Windows pergunta com que programa abrir (Abrir com).",
      },
      {
        termo: "Vale a última extensão",
        faz: "Em relatorio.txt.zip.exe, quem manda é o .exe: é um executável.",
      },
      {
        termo: "Programa padrão",
        faz: "Cada tipo de arquivo abre num programa padrão, e essa associação pode ser trocada.",
      },
      {
        parte: "26. Nomes: limites e caracteres",
        termo: "Maiúsculas e nomes iguais",
        faz: "O Windows não diferencia maiúsculas de minúsculas. Por isso PROVA.TXT e prova.txt não podem ficar na mesma pasta.",
      },
      {
        termo: "Limite de tamanho",
        faz: "Até o XP, o nome tinha até 255 caracteres. Do 7 em diante, o limite vale para o caminho completo: 260 caracteres. O 10 permite tirar esse limite.",
        pista: "Errado: “256 caracteres por nome” ou “pasta limitada a 64”.",
      },
      {
        termo: "Nomes de arquivo",
        faz: "Não aceitam estes caracteres: \\ / : * ? \" < > |",
        pista: "São 9 caracteres, e valem também para nomes de partição. Um nome com dois-pontos, como “Serviços:Abril”, é inválido.",
      },
      {
        termo: "Caracteres que podem",
        faz: "ç & % ! { } ^ @ # ( ) _ - são aceitos.",
      },
      {
        parte: "27. Nomes reservados e unidades",
        termo: "Nomes reservados",
        faz: "CON, PRN, AUX, NUL, COM1 e LPT1 não podem ser nome de arquivo ou pasta.",
        pista: "AUX1 e UM=DOIS são nomes válidos.",
      },
      {
        termo: "Letras de unidade",
        faz: "A: e B: eram disquetes. C: costuma ser o disco com o Windows. De D: em diante não há padrão.",
      },
      {
        parte: "28. Pastas do sistema e tipos",
        termo: "Pastas do sistema",
        faz: "Não se renomeiam as pastas Windows e Arquivos de Programas. A pasta Arquivos de Programas aceita qualquer tipo de arquivo. Arquivos da System32 podem ser apagados, mas não é recomendado.",
      },
      {
        termo: "Downloads e Documentos",
        faz: "Downloads é a pasta padrão dos arquivos baixados. No 10, a pasta se chama Documentos (antes, Meus documentos).",
      },
      {
        termo: "Tipos de arquivo",
        faz: "Imagem: .bmp, .tiff, .gif, .png e .jpg. Vídeo: .avi. Compactados: .zip, .rar e .7z.",
      },
      {
        parte: "29. Prompt de Comando",
        termo: "Comandos de pasta",
        faz: "CD entra e sai de pastas. MD cria pasta. RD apaga pasta, só se estiver vazia. DELTREE apaga pasta cheia ou vazia. TREE mostra a árvore.",
      },
      {
        termo: "Comandos de arquivo",
        faz: "DIR lista o conteúdo (não mostra ocultos). COPY copia. MOVE move. DEL ou ERASE apaga. REN ou RENAME renomeia.",
      },
      {
        parte: "30. Explorador de Arquivos",
        termo: "Explorador de Arquivos",
        faz: "Gerenciador de arquivos do Windows (Win+E): copiar, mover, renomear, abrir e excluir. Até o 8 se chamava Windows Explorer.",
        pista: "Não navega na internet. Gerenciador de Dispositivos e Gerenciador de Tarefas não gerenciam arquivos.",
      },
      {
        termo: "Menu de contexto",
        faz: "O botão direito sobre um item: Abrir, Abrir com, Copiar, Colar, compactar, Propriedades.",
      },
      {
        termo: "Compartilhar",
        faz: "Envia o arquivo por apps instalados, como e-mail, Bluetooth ou nuvem.",
      },
      {
        termo: "Outros jeitos de chegar ao arquivo",
        faz: "O Explorador mostra miniaturas das fotos e tem atalho para o OneDrive. O arquivo também se abre pelo Abrir dos editores.",
      },
      {
        parte: "31. Modos de exibição",
        termo: "Os 8 modos",
        faz: "Ícones Extra Grandes, Ícones Grandes, Ícones Médios, Ícones Pequenos, Lista, Detalhes, Blocos e Conteúdo.",
        pista: "Não existem ícones extra pequenos, gigantes, compactos nem modo Tabela.",
      },
      {
        termo: "Detalhes × Lista",
        faz: "Detalhes mostra colunas (nome, data, tipo, tamanho). Lista mostra só os nomes, sem data nem tipo.",
      },
      {
        termo: "Classificar por",
        faz: "Ordena por nome, data, tipo ou tamanho, em qualquer modo de exibição.",
      },
      {
        parte: "32. Propriedades",
        termo: "Propriedades de pasta",
        faz: "Tamanho, local, número de arquivos e permissões.",
      },
      {
        termo: "Propriedades de unidade",
        faz: "Espaço livre e usado, Limpeza de Disco, verificação de erros e desfragmentação.",
      },
      {
        termo: "Propriedades do computador",
        faz: "Botão direito em Este Computador > Propriedades (ou Win+Pause): processador e memória RAM.",
      },
      {
        termo: "Metadados",
        faz: "Dados sobre o arquivo, como datas de criação, de modificação e do último acesso.",
      },
      {
        parte: "33. Pesquisa e curingas",
        termo: "Pesquisar arquivos",
        faz: "Pelo Iniciar, é só digitar. No Explorador, F3, Ctrl+E ou Ctrl+F levam à caixa de pesquisa.",
        pista: "Há vários caminhos. Errado dizer que o usuário “deve” usar um só.",
      },
      {
        termo: "Clássico × Avançado",
        faz: "Modos da indexação. Clássico procura só nas bibliotecas e na Área de Trabalho. Avançado procura no computador inteiro.",
      },
      {
        termo: "Curingas",
        faz: "* vale qualquer grupo de caracteres. ? vale um caractere só. COR??.* acha CORAL.doc.",
      },
      {
        parte: "34. Seleção",
        termo: "Selecionar tudo",
        faz: "Ctrl+A seleciona todos os itens da pasta.",
      },
      {
        termo: "Selecionar arquivos",
        faz: "Shift seleciona em sequência. Ctrl seleciona alternados.",
      },
      {
        parte: "35. Copiar, mover e arrastar",
        termo: "Copiar, recortar e colar",
        faz: "Ctrl+C copia, Ctrl+X recorta e Ctrl+V cola. Recortar e colar é o mesmo que mover.",
      },
      {
        termo: "Arrastar arquivos",
        faz: "Na mesma unidade, move. Em outra unidade, copia.",
      },
      {
        termo: "Arrastar com tecla",
        faz: "Com Ctrl, sempre copia. Com Shift, sempre move. Com Alt (ou Ctrl+Shift), cria atalho. Arrastar com o botão direito abre um menu de opções.",
      },
      {
        termo: "Mover uma pasta",
        faz: "Leva junto as subpastas e os arquivos, com a mesma estrutura. O que não estava nela fica onde estava.",
      },
      {
        parte: "36. Área de Transferência",
        termo: "Área de Transferência",
        faz: "Espaço na memória RAM que guarda o que foi copiado ou recortado. Por padrão guarda 1 item: cada cópia substitui a anterior.",
        pista: "Não é a Área de Trabalho e não guarda arquivos excluídos.",
      },
      {
        termo: "Histórico (Win+V)",
        faz: "Novidade do 10: guarda até 25 itens copiados. Dá para fixar itens e limpar o resto, mantendo os fixados.",
        pista: "O Office tem a própria Área de Transferência, com 24 itens.",
      },
      {
        termo: "Sincronizar a Área de Transferência",
        faz: "Com a mesma conta, o que se copia num dispositivo pode ser colado em outro.",
      },
      {
        termo: "Segurança da Área de Transferência",
        faz: "É apagada ao reiniciar (menos os fixados) e não é criptografada.",
      },
      {
        parte: "37. Capturas de tela",
        termo: "Print Screen",
        faz: "Copia a tela inteira para a Área de Transferência. Alt+Print Screen copia só a janela ativa.",
      },
      {
        termo: "Win+Print Screen e Win+Shift+S",
        faz: "Win+Print Screen salva a tela como arquivo em Imagens > Capturas de Tela. Win+Shift+S abre o recorte de um pedaço da tela.",
      },
      {
        parte: "38. Criar, renomear e excluir",
        termo: "Nova pasta",
        faz: "Ctrl+Shift+N ou botão direito > Novo > Pasta.",
      },
      {
        termo: "Renomear",
        faz: "F2, guia Início > Organizar ou botão direito > Renomear. Não cria cópia e não muda o conteúdo.",
      },
      {
        termo: "Excluir",
        faz: "Delete manda para a Lixeira. Shift+Delete apaga sem passar por ela.",
        pista: "Arquivo apagado de pendrive não vai para a Lixeira.",
      },
      {
        termo: "Shift e confirmação",
        faz: "Shift+Delete pede confirmação antes de apagar de vez. Arrastar para a Lixeira segurando Shift apaga sem confirmação.",
        pista: "Atalhos de prova: copiar Ctrl+C, renomear F2, excluir Delete.",
      },
      {
        parte: "39. Lixeira",
        termo: "Lixeira",
        faz: "Guarda o que foi excluído e permite restaurar ao local de origem. Há uma por partição. Quando enche, os itens mais antigos saem primeiro.",
      },
      {
        termo: "Esvaziar a Lixeira",
        faz: "Pela guia Gerenciar ou pelo botão direito. Aí os itens somem de vez.",
      },
      {
        termo: "Onde não há Lixeira",
        faz: "Pendrive, pasta de outro computador na rede e unidade mapeada. HD e SSD, internos ou externos, têm Lixeira.",
      },
      {
        parte: "40. Compactação",
        termo: "Pasta compactada (ZIP)",
        faz: "O ZIP é o formato nativo do Windows. Botão direito > Enviar para > Pasta compactada cria; Extrair tudo descompacta. O próprio Explorador faz os dois.",
      },
      {
        termo: "Por que compactar",
        faz: "O arquivo fica menor e é transferido mais rápido. Compactar de novo um arquivo já compactado quase não reduz.",
      },
      {
        parte: "41. Ferramentas Administrativas",
        termo: "Ferramentas Administrativas",
        faz: "Pasta do Painel de Controle (em Sistema e Segurança) com ferramentas de manutenção do sistema.",
      },
      {
        termo: "Desfragmentador",
        faz: "Junta os pedaços espalhados de cada arquivo em setores vizinhos, e o disco fica mais rápido.",
        pista: "Memória flash, como pendrive, não precisa de desfragmentação.",
      },
      {
        termo: "Agendador de Tarefas",
        faz: "Roda programas ou scripts sozinho, em dias e horários marcados.",
      },
      {
        termo: "Gerenciador de Dispositivos",
        faz: "Mostra o hardware por categorias e cuida dos drivers.",
      },
      {
        termo: "Visualizador de Eventos",
        faz: "Mostra os registros (logs) de aplicativos, de segurança e do sistema.",
      },
      {
        parte: "42. Limpeza de Disco e Sensor",
        termo: "Limpeza de Disco",
        faz: "Libera espaço apagando temporários, Lixeira, miniaturas, temporários da internet, programas baixados e arquivos do sistema que sobraram.",
        pista: "Não reorganiza, não compacta e não move arquivos.",
      },
      {
        termo: "Sensor de Armazenamento",
        faz: "Libera espaço sozinho: temporários, Lixeira e Downloads, conforme você configurar.",
        pista: "No OneDrive, só tira a cópia local de arquivos já guardados na nuvem. Errado dizer que, por padrão, apaga Downloads e OneDrive.",
      },
      {
        parte: "43. Defender",
        termo: "Defender",
        faz: "Antivírus e antimalware que já vem no Windows 10. Mudou de nome em maio de 2020 para Microsoft Defender.",
        pista: "Se você instalar outro antivírus, ele se desativa.",
      },
      {
        termo: "Evolução do Defender",
        faz: "No 7 era só antispyware. No 8 e no 8.1 virou antimalware. No 10 é antimalware e também firewall (firewall pessoal).",
      },
      {
        parte: "44. Firewall do Windows",
        termo: "Firewall do Windows",
        faz: "Controla o que entra e o que sai pela rede, seguindo regras. Avisa quando bloqueia algo e ajuda contra negação de serviço. Atualizado pelo Windows Update.",
      },
      {
        termo: "Onde fica o firewall",
        faz: "No Painel de Controle (Sistema e Segurança) ou na Segurança do Windows (Firewall e proteção de rede).",
        pista: "A rede à qual o computador está ligado aparece em Rede e Internet.",
      },
      {
        termo: "O que o firewall não faz",
        faz: "Não remove vírus e não evita perda de dados por falta de backup.",
      },
      {
        parte: "45. Perfis de rede e SmartScreen",
        termo: "Perfis de rede",
        faz: "Domínio (redes de empresa, o mais permissivo), Particular ou Privado (casa) e Público (o mais restritivo: esconde o computador e bloqueia compartilhamento).",
        pista: "Perfis “Interno”, “intranet” e “doméstico” não existem.",
      },
      {
        termo: "SmartScreen",
        faz: "Protege contra sites e downloads perigosos e envia dados para análise.",
      },
      {
        parte: "46. Acessórios",
        termo: "Bloco de Notas",
        faz: "Editor de texto puro (.txt), presente desde 1985. Abre com Win+R e “notepad”.",
        pista: "A fonte muda o texto todo (tipo, tamanho, negrito ou itálico). Não formata só um trecho.",
      },
      {
        termo: "Paint",
        faz: "Desenho e edição simples de imagens. Antes se chamava Paintbrush.",
      },
      {
        termo: "WordPad",
        faz: "Editor de texto simples que substituiu o Write. Abre .txt, .rtf, .doc e .odt e serve para escrever sem o Office. Não edita imagens.",
        pista: "Word não é acessório do Windows.",
      },
      {
        termo: "App Fotos",
        faz: "Recorta, gira, ajusta, aplica filtros e permite desenhar sobre a foto.",
      },
      {
        parte: "47. Formatação e partição",
        termo: "Formatação",
        faz: "Prepara o disco em trilhas e setores. Apaga tudo, inclusive ocultos, somente leitura e vírus. Nada vai para a Lixeira.",
        pista: "Botão direito na unidade > Formatar.",
      },
      {
        termo: "Partição",
        faz: "Divisão lógica (não física) do disco. Um disco pode ter várias, por exemplo para separar sistema e dados. O Windows costuma ficar no C:.",
      },
      {
        parte: "48. Sistemas de arquivos: FAT",
        termo: "Sistema de arquivos",
        faz: "Define como os dados são guardados no disco. Na formatação, o Windows oferece FAT16, FAT32 e NTFS.",
        pista: "FAT quer dizer tabela de alocação de arquivos.",
      },
      {
        termo: "FAT16",
        faz: "Do MS-DOS, para discos pequenos. Tem 65.536 endereços, partição de até 4 GB e arquivo de até 2 GB. O mais simples e compatível.",
      },
      {
        termo: "FAT32",
        faz: "Do 98 em diante. Clusters a partir de 4 KB, partição de até 32 GB e arquivo de até 4 GB. Comum em pendrives e cartões; vem sendo trocado pelo NTFS.",
      },
      {
        parte: "49. NTFS e compatibilidade",
        termo: "NTFS",
        faz: "Padrão do XP ao 11. Tem registro de transações e recuperação de falhas, permissões, cotas de disco, criptografia (EFS) e compactação. Clusters de até 2048 KB e volumes de até 8 PB.",
        pista: "Dos três, só o NTFS tem permissões e criptografia.",
      },
      {
        termo: "Quem lê cada sistema",
        faz: "Windows e Linux leem os três. O macOS lê NTFS só para leitura.",
      },
      {
        parte: "50. EFS",
        termo: "EFS",
        faz: "Criptografia de arquivo ou pasta do NTFS. Caminho: Propriedades > Geral > Avançados > Criptografar o conteúdo.",
        pista: "Não existe “botão direito > Criptografar com senha”.",
      },
      {
        termo: "Como o EFS funciona",
        faz: "Fica preso à conta do usuário: só ela abre o arquivo, que já aparece pronto para usar e volta a ser cifrado ao fechar. O nome fica verde no Explorador.",
        pista: "Não dá para criptografar e compactar a mesma pasta.",
      },
      {
        parte: "51. Backup",
        termo: "Backup",
        faz: "Cópia de segurança em outra mídia ou local. Copiar para um pendrive pelo Explorador já é um backup simples.",
      },
      {
        termo: "Backup pelas Configurações",
        faz: "Configurações > Atualização e Segurança > Backup > Adicionar uma unidade (externa ou de rede). O Histórico de Arquivos copia a pasta do usuário (C:\\Users\\(nome)).",
      },
      {
        termo: "Backup e Restauração",
        faz: "Ferramenta do Painel de Controle: Restaurar meus arquivos e Criar uma imagem do sistema (cópia do disco inteiro).",
        pista: "“Backup On” não existe.",
      },
      {
        parte: "52. OneDrive",
        termo: "OneDrive",
        faz: "Armazenamento na nuvem (online) integrado ao Explorador. Vem com 15 GB grátis; acima disso, é pago.",
      },
      {
        termo: "OneDrive como backup",
        faz: "Guarda pastas inteiras, como Documentos com as subpastas. O arquivo pode ser aberto online ou editado sem internet; sincroniza quando a conexão voltar.",
      },
      {
        parte: "53. Ponto de restauração",
        termo: "Ponto de restauração",
        faz: "Foto do estado do sistema, criada à mão ou sozinha. Voltar a ele tira apps, drivers e atualizações instalados depois.",
        pista: "Não mexe nos arquivos pessoais e pode ser desfeito.",
      },
      {
        parte: "54. Acesso remoto e Modo de Segurança",
        termo: "Área de Trabalho Remota",
        faz: "Controlar o computador à distância. Ativada em Configurações > Sistema > Área de Trabalho Remota.",
        pista: "Existe na maioria das versões, não só nas de servidor. O firewall pode barrar a conexão.",
      },
      {
        termo: "Modo de Segurança",
        faz: "Liga o Windows só com arquivos e drivers básicos, com ou sem rede, para achar problemas. Antigamente, pela tecla F8 na inicialização.",
      },
      {
        parte: "55. BitLocker",
        termo: "BitLocker",
        faz: "Criptografa unidades inteiras (HD, SSD) e unidades removíveis. Cifra os arquivos do usuário e do sistema, inclusive os de troca e de hibernação, e confere se a inicialização foi alterada.",
        pista: "Reduz, mas não impede, o acesso aos dados de um computador perdido ou roubado.",
      },
      {
        termo: "BitLocker To Go",
        faz: "Desde o 7: criptografa pendrive e HD externo.",
      },
      {
        termo: "Versões com BitLocker",
        faz: "Vista Ultimate, Business e Enterprise; 7 Ultimate e Enterprise; 8 e 10 Pro e Enterprise.",
        pista: "O 7 Starter (uma das seis versões do 7) não tem.",
      },
      {
        termo: "Ativar o BitLocker",
        faz: "Painel > Sistema e Segurança > Criptografia de Unidade de Disco BitLocker, ou botão direito na unidade > Ativar BitLocker.",
      },
      {
        termo: "TPM",
        faz: "Chip que confere se o computador é o mesmo. Se notar mudança não autorizada, o BitLocker entra em modo restrito.",
      },
      {
        termo: "O que o BitLocker não é",
        faz: "Não é antivírus, não compacta e não bloqueia arquivo danificado. Criptografa enquanto grava.",
      },
      {
        parte: "56. Windows Hello",
        termo: "Windows Hello",
        faz: "Entrar sem senha, por biometria (rosto, digital ou íris) ou PIN. Precisa de câmera infravermelha ou leitor de digital. Serve também para entrar em apps.",
        pista: "Os dados biométricos ficam no aparelho, não vão para a nuvem. Configura-se em Contas > Opções de entrada.",
      },
      {
        parte: "57. Contas de usuário",
        termo: "Administrador",
        faz: "Pode tudo: instalar e remover programas (só ele), criar, alterar e remover contas e senhas e dar poder de administrador.",
        pista: "Não consegue ver a senha de outro usuário. É o alvo preferido dos malwares.",
      },
      {
        termo: "Padrão e Convidado",
        faz: "Padrão é a conta do uso diário. Convidado é para uso temporário.",
      },
      {
        termo: "Conta Microsoft × conta local",
        faz: "A conta Microsoft fica na nuvem: sincroniza, aceita verificação em duas etapas e o Hello. A local é só do computador, sem sincronização.",
      },
      {
        termo: "Criar conta",
        faz: "Painel > Contas de Usuário > Gerenciar Contas > Adicionar, ou Configurações > Contas > Família > Adicionar alguém.",
        pista: "Programa instalado para um usuário pode não aparecer para os outros.",
      },
      {
        parte: "58. Gerenciador de Tarefas",
        termo: "Gerenciador de Tarefas",
        faz: "Ctrl+Shift+Esc. Mostra o uso de CPU, RAM, disco e rede e encerra programas travados.",
        pista: "Abas: Processos, Inicializar, Desempenho, Histórico de aplicativos, Serviços e Detalhes.",
      },
      {
        parte: "59. Atalhos com Ctrl e Alt",
        termo: "Desfazer e refazer",
        faz: "Ctrl+Z desfaz. Ctrl+Y refaz.",
      },
      {
        termo: "Atalhos de sistema",
        faz: "Ctrl+Esc abre o Iniciar. Ctrl+Shift+Esc abre o Gerenciador de Tarefas. Ctrl+Alt+Del abre a tela de segurança. Alt+F4 fecha.",
      },
      {
        parte: "60. Atalhos com a tecla Windows",
        termo: "Win+D × Win+M",
        faz: "Win+D minimiza tudo, até o que não aceita minimizar, e repetir traz de volta. Win+M minimiza só o que aceita; Win+Shift+M restaura.",
      },
      {
        termo: "Win com letras",
        faz: "Win+E Explorador. Win+L bloqueia. Win+I Configurações. Win+R Executar. Win+S pesquisa. Win+A Central de Ações. Win+V histórico da Área de Transferência.",
      },
      {
        termo: "Win com outras teclas",
        faz: "Win+Tab Visão de Tarefas. Win+Pause abre as informações do sistema. Win + setas encaixa a janela (Snap).",
      },
      {
        parte: "61. Teclas de função",
        termo: "F1 a F5",
        faz: "F1 ajuda. F2 renomeia. F3 pesquisa. F4 abre o histórico da barra de endereço. F5 atualiza.",
      },
      {
        termo: "F6 a F11",
        faz: "F6 alterna entre as partes da janela. F10 ativa o menu da janela. F11 tela cheia.",
      },
      {
        parte: "62. Pegadinhas",
        termo: "Copiado vai para onde",
        faz: "Para a Área de Transferência, e não para a Área de Trabalho.",
      },
      {
        termo: "Nuvem",
        faz: "É armazenamento online, como o OneDrive.",
      },
      {
        termo: "Velocidade da rede",
        faz: "Nas propriedades da rede, o adaptador limita a velocidade (por exemplo, até 1.000 Mbps).",
      },
      {
        termo: "“Meus documentos” na prova",
        faz: "Um item que falava em “Meus documentos” no Windows 10 foi julgado certo, mesmo com o nome novo sendo Documentos.",
      },
    ],
    cuidado:
      "Copiar ou mover ao arrastar depende da unidade de destino, e não da pasta. Com Ctrl sempre copia; com Shift sempre move. Delete manda para a Lixeira; Shift+Delete apaga de vez; pendrive, rede e unidade mapeada não têm Lixeira. Os 9 caracteres proibidos valem para arquivos e pastas. Suspender guarda na RAM; hibernar grava no disco. Win+D minimiza tudo; Win+M só o que aceita. Só o NTFS tem permissões e EFS. BitLocker cifra a unidade inteira; EFS, arquivo por arquivo. Firewall não remove vírus. Configurações não gerencia arquivos.",
  },
  questoes: [
    {
      topico: "Requisitos",
      subassunto: "32 e 64 bits",
      dificuldade: 5,
      raciocinio: "Conferir cada requisito nas duas versões.",
      enunciado:
        "Pelos requisitos mínimos, um computador de 1 GHz, com 1 GB de RAM e 20 GB de espaço, pode receber o Windows 10 em",
      alternativas: [
        "só a versão de 64 bits, que exige menos memória",
        "só a versão de 32 bits, que exige apenas 1 GB de RAM",
        "as duas versões, pois o espaço cobre as duas exigências",
        "nenhuma versão, pois as duas exigem 4 GB de memória RAM",
        "a versão de 64 bits, pois 20 GB bastam para qualquer caso",
      ],
      correta: 1,
      explicacao: "A versão de 32 bits pede 1 GB de RAM. A de 64 bits pede 2 GB, que o computador não tem.",
      explicacaoErradas:
        "“só a versão de 64 bits” e “a versão de 64 bits” ignoram a falta de memória. “as duas versões” olha só o espaço. “nenhuma versão” traz um número que não é do Windows 10.",
      pegadinha: "Ver os 20 GB e concluir que o computador atende aos 64 bits.",
      conhecimento: "Requisito é conjunto: basta um item faltar.",
    },
    {
      topico: "Arquivos e pastas",
      subassunto: "Arrastar arquivos",
      dificuldade: 4,
      raciocinio: "Mesma unidade move. Outra unidade copia.",
      enunciado:
        "No Explorador de Arquivos, sem usar teclas, um agente arrasta o arquivo A para outra pasta do mesmo disco e o arquivo B para um pendrive. O resultado é:",
      alternativas: [
        "A é copiado, e B é movido para o pendrive",
        "A e B são copiados, e os originais ficam onde estavam",
        "A e B são movidos, e os originais deixam a pasta de origem",
        "A abre em nova janela, e B vai para a Lixeira do pendrive",
        "A é movido, e B é copiado, com o original de B no disco",
      ],
      correta: 4,
      explicacao: "Na mesma unidade, arrastar move. Para outra unidade, arrastar copia.",
      explicacaoErradas:
        "“A é copiado, e B é movido” inverte a regra. “A e B são copiados” e “A e B são movidos” ignoram a mudança de unidade. “A abre em nova janela” não descreve a ação de arrastar.",
      pegadinha: "Olhar a pasta, e não a unidade.",
      conhecimento: "Ctrl força a cópia, e Shift força a movimentação.",
    },
    {
      topico: "Arquivos e pastas",
      subassunto: "Lixeira",
      dificuldade: 5,
      raciocinio: "A Lixeira atende às unidades internas, e não ao pendrive.",
      enunciado:
        "Um agente excluiu, com a tecla Delete, um arquivo do disco local e outro de um pendrive. Depois, abriu a Lixeira. Nela, encontra",
      alternativas: [
        "só o arquivo do disco local, pois o pendrive não usa a Lixeira",
        "só o arquivo do pendrive, pois o disco local apaga de vez",
        "os dois arquivos, pois Delete sempre manda para a Lixeira",
        "nenhum arquivo, pois Delete apaga sem passar pela Lixeira",
        "os dois arquivos, mas o do pendrive só volta com Shift+Delete",
      ],
      correta: 0,
      explicacao: "O arquivo do disco local vai para a Lixeira. O que é apagado do pendrive não vai.",
      explicacaoErradas:
        "“só o arquivo do pendrive” inverte a regra. “os dois arquivos” ignora o pendrive. “nenhum arquivo” descreve o Shift+Delete. “só volta com Shift+Delete” erra: esse atalho apaga, e não recupera.",
      pegadinha: "Achar que Delete sempre manda para a Lixeira.",
      conhecimento: "Antes de apagar do pendrive, confira: não há Lixeira para desfazer.",
    },
    {
      topico: "Arquivos e pastas",
      subassunto: "Seleção com Shift e Ctrl",
      dificuldade: 5,
      raciocinio: "Primeiro a sequência com Shift, depois o item solto com Ctrl.",
      enunciado:
        "Em uma lista de arquivos, um agente quer selecionar do 1º ao 5º e, além deles, o 9º. Ele deve",
      alternativas: [
        "clicar no 1º, usar Ctrl no 5º e usar Shift no 9º",
        "clicar no 1º, usar Shift no 9º e usar Ctrl no 5º",
        "usar Ctrl no 1º, no 5º e no 9º, nessa mesma ordem",
        "clicar no 1º, usar Shift no 5º e usar Ctrl no 9º",
        "usar Alt no 1º e usar Shift no 5º e também no 9º",
      ],
      correta: 3,
      explicacao: "Shift marca do 1º ao 5º. Ctrl acrescenta o 9º sem perder a seleção.",
      explicacaoErradas:
        "“usar Ctrl no 5º e usar Shift no 9º” marca outra sequência. “usar Shift no 9º e usar Ctrl no 5º” marca do 1º ao 9º e retira o 5º. “usar Ctrl no 1º, no 5º e no 9º” marca só três. “usar Alt” não serve para selecionar.",
      pegadinha: "Inverter Shift e Ctrl.",
      conhecimento: "Ctrl em item já marcado retira esse item da seleção.",
    },
    {
      topico: "Atalhos",
      subassunto: "Alternar janelas",
      dificuldade: 4,
      raciocinio: "Sem caixa: Alt+Esc.",
      enunciado: "Para alternar entre as janelas abertas, sem exibir a caixa de seleção de janelas, o atalho adequado é",
      alternativas: ["Alt+Tab", "Win+D", "Alt+Esc", "Ctrl+Esc", "Alt+F4"],
      correta: 2,
      explicacao: "Alt+Esc alterna as janelas sem mostrar a caixa.",
      explicacaoErradas:
        "“Alt+Tab” mostra a caixa. “Win+D” mostra a área de trabalho. “Ctrl+Esc” abre o menu Iniciar. “Alt+F4” fecha a janela.",
      pegadinha: "Marcar Alt+Tab por ser o atalho mais conhecido.",
      conhecimento: "Alt+Tab: com caixa. Alt+Esc: sem caixa.",
    },
    {
      topico: "Arquivos e pastas",
      subassunto: "Nomes de arquivo",
      dificuldade: 4,
      raciocinio: "Procurar o nome sem caracteres proibidos.",
      enunciado: "Entre os nomes abaixo, o Windows aceita",
      alternativas: [
        "multa:2026.pdf",
        "auto?prf.pdf",
        "posto*12.pdf",
        "multa_2026-1.pdf",
        "lista|prf.pdf",
      ],
      correta: 3,
      explicacao: "Sublinhado e hífen são aceitos. Os outros nomes trazem caracteres proibidos.",
      explicacaoErradas:
        "“multa:2026.pdf” tem dois-pontos. “auto?prf.pdf” tem interrogação. “posto*12.pdf” tem asterisco. “lista|prf.pdf” tem barra vertical.",
      pegadinha: "Achar que hífen e sublinhado são proibidos.",
      conhecimento: "Proibidos: \\ / : * ? \" < > |",
    },
  ],
};

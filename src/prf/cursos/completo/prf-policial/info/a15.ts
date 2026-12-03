import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-15",
  resumo: {
    ideia:
      "O Windows 11 mantém a base do Windows 10, com visual novo e exigência de hardware mais novo. Primeiro vem o que é um sistema operacional; depois, as novidades do 11, a tela (Área de Trabalho, Barra de Tarefas, Iniciar, janelas), o Explorador, o Painel de Controle e as Configurações, os arquivos e pastas, as ferramentas do Windows, a segurança, os discos e o backup; no fim, os atalhos e as pegadinhas. São 61 blocos: sistema operacional; kernel, shell e driver; multitarefa e multiusuário; Windows: história e versões; o Windows 11; novidades: visual e apps; novidades: janelas, jogos e ajustes; segurança no Windows 11; requisitos e edições; entrar, bloquear e desligar; Área de Trabalho e ícones; tela de fundo e personalização; Barra de Tarefas; menu Iniciar; pesquisa e Visão de Tarefas; janelas; Snap e Aero; Explorador: barra de comandos; endereço e painéis; Painel de Controle; categorias do Painel (1); categorias do Painel (2); Configurações; arquivos, pastas e caminhos; extensões; nomes: limites e caracteres; pastas do sistema e tipos; Prompt de Comando; Explorador de Arquivos; modos de exibição; propriedades; pesquisa e curingas; seleção; copiar, mover e arrastar; Área de Transferência; criar e renomear; excluir; Lixeira; compactação; Ferramentas do Windows; Limpeza de Disco e Sensor; Defender; Firewall do Windows; perfis de rede e SmartScreen; acessórios; formatação e partição; sistemas de arquivos: FAT; NTFS e compatibilidade; EFS; backup; OneDrive; ponto de restauração; acesso remoto e Modo de Segurança; BitLocker; Windows Hello; contas de usuário; Gerenciador de Tarefas; atalhos com Ctrl e Alt; atalhos com a tecla Windows; teclas de função; pegadinhas.",
    itens: [
      {
        parte: "1. Sistema operacional",
        termo: "Sistema operacional (SO)",
        faz: "Software básico que gerencia o hardware e os outros programas. Serve de intermediário entre os programas e os periféricos, e entre o usuário e a máquina.",
        pista: "Windows 11 é sistema operacional, usado em computadores de casa e de empresa. Office, navegador e Explorador de Arquivos não são: rodam sobre ele.",
      },
      {
        termo: "Processamento em lote",
        faz: "Os primeiros sistemas recebiam uma fila de programas e, ao terminar um, começavam o seguinte na hora, sem tempo parado.",
      },
      {
        termo: "Unix",
        faz: "Sistema operacional antigo e famoso, que separou o núcleo (kernel) da camada de comandos (shell). Unix não é o mesmo que Linux.",
      },
      {
        parte: "2. Kernel, shell e driver",
        termo: "Kernel",
        faz: "O núcleo do sistema. Gerencia todos os recursos do computador e é a camada mais próxima do hardware.",
        pista: "A tela azul do Windows indica erro grave no kernel.",
      },
      {
        termo: "Shell",
        faz: "A camada de comandos, por onde o usuário conversa com o kernel.",
      },
      {
        termo: "Interface CLI × GUI",
        faz: "CLI é a interface de linha de comando, só texto. GUI é a interface gráfica, com janelas, ícones e mouse. O Windows é GUI.",
      },
      {
        termo: "Driver",
        faz: "Programa que traduz as ordens do sistema para um periférico (impressora, placa de vídeo). Hoje cada fabricante faz um driver para cada sistema.",
      },
      {
        termo: "Driver automático",
        faz: "Ao conectar um aparelho novo, o sistema detecta, busca e instala sozinho o driver certo. Antes, era preciso instalar pelo CD do fabricante.",
      },
      {
        parte: "3. Multitarefa e multiusuário",
        termo: "Processo",
        faz: "Programa em execução.",
      },
      {
        termo: "Gerência de memória e de processos",
        faz: "A de memória deixa vários programas na memória ao mesmo tempo. A de processos reparte o tempo e os processadores entre eles e faz tudo rodar junto.",
      },
      {
        termo: "Multitarefa e multiusuário",
        faz: "Multitarefa: vários programas abertos ao mesmo tempo. Multiusuário: várias contas no mesmo computador, cada uma com sua Área de Trabalho e seus arquivos.",
        pista: "O Windows é as duas coisas.",
      },
      {
        parte: "4. Windows: história e versões",
        termo: "Nome Windows",
        faz: "Vem de “janela” em inglês: cada programa roda na sua janela, e o Windows controla todas elas.",
      },
      {
        termo: "Windows gráfico e proprietário",
        faz: "Tem interface gráfica (GUI) e é proprietário: a licença é paga e o código é fechado.",
      },
      {
        termo: "Do MS-DOS ao Windows 95",
        faz: "No começo, o Windows era só um ambiente gráfico que rodava sobre o MS-DOS. Virou sistema operacional completo a partir do Windows 95.",
      },
      {
        termo: "Linha do tempo",
        faz: "1.0 (1985), 95 (1995), XP (2001), Vista (2007), 7 (2009), 8 (2012), 10 (julho de 2015) e 11 (junho de 2021).",
      },
      {
        parte: "5. O Windows 11",
        termo: "Windows 11",
        faz: "Lançado em junho de 2021. É construído na mesma base do Windows 10: quem usa o 10 passa para o 11 de forma natural.",
      },
      {
        termo: "Trabalho híbrido",
        faz: "Foi pensado para quem alterna entre celular e computador, com foco na produtividade de quem usa.",
      },
      {
        termo: "Atualização gratuita",
        faz: "Quem já tem o Windows 10 pode passar para o 11 sem pagar.",
      },
      {
        parte: "6. Novidades: visual e apps",
        termo: "Novo visual",
        faz: "Ícones, Barra de Tarefas e papel de parede com estética minimalista e transparente, bordas arredondadas e novos temas de cores.",
      },
      {
        termo: "Loja com apps Android",
        faz: "A nova loja permite rodar aplicativos de celular Android direto no Windows 11.",
      },
      {
        termo: "Widgets",
        faz: "Painel com informações rápidas, como clima e notícias.",
        pista: "Também ajudam na produtividade. O botão dos Widgets fica na Barra de Tarefas.",
      },
      {
        termo: "Teams integrado",
        faz: "O app de videochamadas vem integrado ao sistema e à Barra de Tarefas, com visual transparente e bordas arredondadas.",
        pista: "Alguns recursos dependem do hardware, como câmera e microfone.",
      },
      {
        parte: "7. Novidades: janelas, jogos e ajustes",
        termo: "Layouts de Ajuste",
        faz: "Organizam as janelas em partes da tela.",
        pista: "Fazem parte do sistema novo de organização de janelas (Snap Groups, ou Grupos de Ajuste), com vários modelos de divisão.",
      },
      {
        termo: "Recursos para jogos",
        faz: "Auto HDR melhora a imagem dos jogos, e um serviço de assinatura de jogos vem integrado ao sistema.",
      },
      {
        termo: "Várias telas e toque",
        faz: "Organização das janelas remodelada para vários monitores. Em tablets, toques e arrastes de dedo organizam os programas.",
      },
      {
        termo: "Recomendações de configuração",
        faz: "O 11 sugere ajustes: quais apps rodam em segundo plano, brilho da tela e hibernação, para poupar recursos e bateria.",
      },
      {
        termo: "Volume por app",
        faz: "O controle de volume fica dentro das Configurações e ajusta o som de cada app em separado.",
      },
      {
        parte: "8. Segurança no Windows 11",
        termo: "Segurança do Windows (app)",
        faz: "Vem integrado ao sistema e reúne os recursos de segurança mais usados numa tela simples, já configurados.",
        pista: "A segurança do 11 é parecida com a do 10: começa no hardware e vai até a identidade do usuário.",
      },
      {
        termo: "Microsoft Defender Antivírus",
        faz: "Antivírus que já vem integrado ao Windows 11 e protege o computador contra ataques.",
      },
      {
        termo: "Segurança de aplicativo",
        faz: "Impede código malicioso de rodar, isola sites e arquivos não confiáveis e protege contra sites de phishing (páginas falsas que roubam dados).",
      },
      {
        parte: "9. Requisitos e edições",
        termo: "Requisitos",
        faz: "Processador de 64 bits compatível, 4 GB de RAM, 64 GB de armazenamento, TPM 2.0 e Inicialização Segura.",
        pista: "O processador precisa ter pelo menos 1 GHz.",
      },
      {
        termo: "Só 64 bits",
        faz: "Não há versão de 32 bits do Windows 11.",
      },
      {
        termo: "Edição Home",
        faz: "Para o uso do dia a dia: mais básica e mais barata.",
      },
      {
        termo: "Edição Pro",
        faz: "Mais recursos, como a criptografia BitLocker e a proteção de informações: mais completa e mais cara.",
      },
      {
        termo: "Outras edições",
        faz: "Pro for Workstations, SE (para educação), Enterprise e IoT Enterprise.",
      },
      {
        parte: "10. Entrar, bloquear e desligar",
        termo: "Ctrl+Alt+Del",
        faz: "Abre a tela de segurança do Windows, com opções como bloquear, trocar de usuário, sair, mudar a senha e abrir o Gerenciador de Tarefas.",
      },
      {
        termo: "Bloquear (Win+L)",
        faz: "Tranca o computador. A sessão fica aberta, mas só volta com a senha.",
      },
      {
        termo: "Botão de energia",
        faz: "Fica no canto inferior direito do Iniciar, ao lado do nome do usuário: Suspender, Desligar e Reiniciar.",
      },
      {
        termo: "Suspender",
        faz: "Mantém a sessão com pouco consumo de energia. O computador volta rápido, do ponto onde parou.",
        pista: "Se a bateria ficar fraca, o Windows salva o trabalho e desliga.",
      },
      {
        termo: "Desligar × Reiniciar",
        faz: "Desligar encerra o Windows e apaga o computador. Reiniciar desliga e liga de novo.",
      },
      {
        termo: "Hibernar",
        faz: "Grava a sessão no disco e desliga. Ao ligar, volta de onde parou.",
      },
      {
        termo: "Comando shutdown",
        faz: "No Prompt de Comando, desliga ou reinicia o computador. Com o nome de outro computador (shutdown -m \\\\nome), age também em máquinas da rede.",
      },
      {
        parte: "11. Área de Trabalho e ícones",
        termo: "Área de Trabalho",
        faz: "O fundo da tela, como uma mesa: dá para criar pastas e arquivos em cima dela. Tem ícones e atalhos, o papel de parede e a Barra de Tarefas.",
        pista: "É a primeira tela que aparece depois do login.",
      },
      {
        termo: "Ícone × atalho",
        faz: "Ícone é a figura que representa um item; dois cliques nele abrem o item. Atalho só aponta para o item original e tem uma setinha no canto.",
      },
      {
        termo: "Fixar na Área de Trabalho",
        faz: "Pôr ali atalhos para arquivos, pastas ou programas de uso frequente dá acesso rápido, sem navegar pelas pastas.",
      },
      {
        termo: "Botão direito na Área de Trabalho",
        faz: "Exibir muda o tamanho e a arrumação dos ícones. Novo cria pasta, atalho, documentos e pasta compactada.",
        pista: "Não existe a opção “Idioma” no Novo. A Área de Trabalho não tem ferramentas de configuração.",
      },
      {
        parte: "12. Tela de fundo e personalização",
        termo: "Tela de fundo",
        faz: "A imagem que cobre a Área de Trabalho (papel de parede). Pode ser uma imagem, uma cor sólida ou uma apresentação de slides.",
        pista: "Trocar a tela de fundo não muda o tema.",
      },
      {
        termo: "Apresentação de slides",
        faz: "Troca as imagens de uma pasta de tempos em tempos, na ordem ou em ordem aleatória. O intervalo é você quem escolhe.",
      },
      {
        termo: "Ajuste da imagem",
        faz: "Preencher, Ajustar, Ampliar, Lado a lado, Centralizar e Estender (espalha por vários monitores).",
      },
      {
        termo: "Configurações > Personalização",
        faz: "Tela de fundo, cores, tela de bloqueio, temas, Iniciar e Barra de Tarefas.",
      },
      {
        termo: "Temas de contraste",
        faz: "Cores fortes que facilitam a leitura. São recurso de acessibilidade.",
      },
      {
        parte: "13. Barra de Tarefas",
        termo: "Barra de Tarefas",
        faz: "Fica embaixo por padrão. Mostra o Iniciar, a caixa de pesquisa, a Visão de Tarefas, os Widgets, os apps fixados ou abertos e, à direita, a hora e as notificações.",
      },
      {
        termo: "Botões centralizados",
        faz: "No 11, o Iniciar e os outros botões da barra ficam no centro, e não mais à esquerda. Dá para mudar isso.",
      },
      {
        termo: "Configurar a Barra de Tarefas",
        faz: "Botão direito na barra > Configurações da Barra de Tarefas.",
      },
      {
        termo: "Fixar na Barra de Tarefas",
        faz: "O ícone de um programa pode ser fixado na barra, e o programa passa a abrir direto dali.",
      },
      {
        termo: "Área de Notificação",
        faz: "Ponta direita da barra. Clicar na hora e data mostra as notificações recentes, como e-mails e atualizações.",
      },
      {
        termo: "Assistente de foco",
        faz: "Segura as notificações para evitar distrações enquanto você trabalha ou estuda.",
      },
      {
        parte: "14. Menu Iniciar",
        termo: "Menu Iniciar",
        faz: "Abre com a tecla Windows ou com Ctrl+Esc. É ajustado em Configurações, Personalização, Iniciar.",
        pista: "Ali se escolhem os apps e pastas que aparecem no menu.",
      },
      {
        termo: "O que há no Iniciar",
        faz: "Pesquisa no alto, apps fixados e itens recomendados (arquivos e apps recentes). A lista de todos os apps, os do Windows e os instalados, fica em ordem alfabética.",
      },
      {
        parte: "15. Pesquisa e Visão de Tarefas",
        termo: "Caixa de pesquisa",
        faz: "Win+S. Acha apps, arquivos e configurações pelo nome ou por parte do conteúdo.",
      },
      {
        termo: "Visão de Tarefas",
        faz: "Mostra as janelas abertas e cria áreas de trabalho virtuais.",
        pista: "Win+Tab ou o botão na Barra de Tarefas (e não numa “barra de ferramentas”). Também ajuda a lidar com vários monitores.",
      },
      {
        termo: "Áreas de trabalho virtuais",
        faz: "Várias áreas de trabalho no mesmo computador, cada uma com suas janelas, como mesas separadas para assuntos diferentes.",
        pista: "Uma prova de 2022 julgou certo que o 11 permite várias áreas de trabalho.",
      },
      {
        termo: "Alternar janelas",
        faz: "Alt+Tab mostra as miniaturas das janelas abertas para escolher uma. Alt+Esc alterna direto, sem mostrar nada.",
        pista: "Alt+Tab só troca de janela; não cria área de trabalho.",
      },
      {
        parte: "16. Janelas",
        termo: "Barra de título",
        faz: "Arrastá-la move a janela. Duplo clique nela maximiza ou restaura (não fecha). Alt+Espaço abre o menu de controle da janela.",
      },
      {
        termo: "Minimizar, maximizar e restaurar",
        faz: "Minimizar esconde a janela na Barra de Tarefas. Maximizar faz ocupar a tela toda. Restaurar volta ao tamanho anterior.",
      },
      {
        termo: "Fechar a janela",
        faz: "Botão X ou Alt+F4. O tamanho também muda arrastando a borda.",
      },
      {
        parte: "17. Snap e Aero",
        termo: "Snap",
        faz: "Arrastar a janela até a borda encaixa ela: metade da tela, tela cheia ou lado a lado com outra.",
        pista: "Win+→ e Win+← põem nas metades; Win+↑ maximiza; Win+↓ restaura ou minimiza.",
      },
      {
        termo: "Aero Peek e Aero Shake",
        faz: "Peek deixa as janelas transparentes para espiar a Área de Trabalho. Shake: sacudir uma janela minimiza as outras.",
        pista: "Trabalhar com duas janelas lado a lado, arrastando até as bordas, é o Snap, e não o Peek nem o Shake.",
      },
      {
        parte: "18. Explorador: barra de comandos",
        termo: "Faixa de opções",
        faz: "Nas versões antigas ficava no alto das pastas, em guias com grupos e comandos. No 11 foi trocada por uma barra mais simples.",
      },
      {
        termo: "Barra de comandos",
        faz: "Botões de Novo, recortar, copiar, colar, renomear, compartilhar e excluir, no alto do Explorador.",
      },
      {
        termo: "Botões contextuais",
        faz: "Mudam conforme o arquivo: numa imagem aparece, por exemplo, a opção de defini-la como plano de fundo.",
      },
      {
        termo: "Ver mais (três pontinhos)",
        faz: "Mostra as outras funções que não cabem na barra.",
      },
      {
        termo: "Menu Exibir",
        faz: "Muda o modo de exibição e liga o painel de detalhes, as caixas de seleção, os itens ocultos e as extensões dos arquivos.",
      },
      {
        parte: "19. Endereço e painéis",
        termo: "Barra de endereço",
        faz: "Mostra o caminho da pasta atual.",
        pista: "Botões: Voltar, Avançar, a setinha do histórico e Acima (seta para cima, sobe um nível).",
      },
      {
        termo: "Pesquisa da pasta",
        faz: "A caixa no alto, à direita da barra de endereço, procura dentro da pasta aberta.",
      },
      {
        termo: "Painel de navegação",
        faz: "Lado esquerdo: Acesso Rápido, OneDrive, Este Computador e Rede. Mostra só pastas e unidades.",
      },
      {
        termo: "Acesso Rápido",
        faz: "Lista as pastas fixadas como favoritas, as usadas com frequência e os arquivos recentes.",
      },
      {
        termo: "Painel de Visualização × Painel de Detalhes",
        faz: "Visualização mostra uma prévia do conteúdo do arquivo. Detalhes mostra os dados sobre o arquivo (tamanho, datas, autor). Nunca aparecem juntos.",
      },
      {
        parte: "20. Painel de Controle",
        termo: "Painel de Controle",
        faz: "Ferramenta de ajuste das configurações do computador, organizada em categorias. Não mostra programas abertos.",
        pista: "No 11 cai menos, porque as Configurações tomaram o lugar dele. Mas o Painel ainda existe, só ficou “escondido”.",
      },
      {
        termo: "Modos de exibição do Painel",
        faz: "Categoria (padrão), ícones grandes e ícones pequenos.",
      },
      {
        parte: "21. Categorias do Painel (1)",
        termo: "Sistema e Segurança",
        faz: "Liberar espaço, backup, ponto de restauração, desfragmentar, Firewall, controle dos pais e Ferramentas do Windows.",
      },
      {
        termo: "Rede e Internet",
        faz: "Status da rede, conexões, solução de problemas, adaptador de rede e compartilhamento.",
      },
      {
        termo: "Hardware e Sons",
        faz: "Dispositivos, impressoras, mouse, reprodução automática, som e volume, economia de energia e o que fazem os botões de energia.",
      },
      {
        termo: "Programas",
        faz: "Desinstalar programas, ativar ou desativar recursos do Windows, ver atualizações instaladas e escolher programas padrão.",
        pista: "Pelo Painel se desinstala, e não se instala.",
      },
      {
        parte: "22. Categorias do Painel (2)",
        termo: "Contas de Usuário",
        faz: "Nome e tipo da conta, remover contas, gerenciar senhas salvas e criar novas contas.",
      },
      {
        termo: "Aparência e Personalização",
        faz: "Barra de Tarefas, opções do Explorador (clique simples ou duplo, mostrar arquivos ocultos) e fontes.",
      },
      {
        termo: "Relógio e Região",
        faz: "Data, hora, fuso horário, formatos de número e data, e relógios extras com outros fusos.",
      },
      {
        termo: "Facilidade de Acesso",
        faz: "Narrador (leitor de tela), Lupa, alto contraste, teclado virtual, reconhecimento de fala e avisos visuais no lugar de sons.",
        pista: "Tradutor não faz parte da Facilidade de Acesso.",
      },
      {
        parte: "23. Configurações",
        termo: "Configurações",
        faz: "Win+I. Novidade do 10 que ficou no 11. Reúne todos os recursos do Painel de Controle numa tela mais limpa e simples.",
        pista: "Tem coisas que o Painel não tem, como o Sensor de Armazenamento. Configurações não gerencia arquivos; “Central de Configurações” não existe.",
      },
      {
        termo: "Lembrar Minhas Preferências",
        faz: "Configurações > Contas > Backup do Windows > Lembrar Minhas Preferências. Leva seus ajustes para outros aparelhos com a mesma conta Microsoft.",
        pista: "Senhas também podem ser sincronizadas. Errado dizer que é proibido por segurança.",
      },
      {
        termo: "O que se ajusta nas Configurações",
        faz: "Sistema, dispositivos, redes sem fio, contas, idioma, acessibilidade, privacidade e backup.",
      },
      {
        parte: "24. Arquivos, pastas e caminhos",
        termo: "Arquivo",
        faz: "Conjunto de dados gravado com um nome. Guarda a informação e pode até ter tamanho zero.",
      },
      {
        termo: "Pasta (diretório)",
        faz: "Organiza arquivos e outras pastas. Pastas dentro de pastas formam a árvore de diretórios.",
      },
      {
        termo: "Raiz e caminho",
        faz: "Raiz é o topo da unidade (C:\\). O caminho mostra as pastas até o arquivo, separadas por “\\”.",
      },
      {
        termo: "Lendo um caminho",
        faz: "Em C:\\Users\\(conta)\\Desktop\\Prova.docx, C: é a unidade, Users guarda os perfis, (conta) é a pasta do usuário, Desktop é a Área de Trabalho dele e Prova.docx é o arquivo.",
        pista: "A pasta logo depois de Users diz de qual conta é o arquivo.",
      },
      {
        parte: "25. Extensões",
        termo: "Extensão",
        faz: "Letras depois do último ponto, que dizem o tipo do arquivo. Não é obrigatória e não tem tamanho fixo.",
        pista: "Cargos.docx e Cargos.xlsx podem ficar na mesma pasta: a extensão é diferente.",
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
        faz: "Cada tipo de arquivo abre num programa padrão (o .txt, por exemplo, no Bloco de Notas), e essa associação pode ser trocada.",
      },
      {
        parte: "26. Nomes: limites e caracteres",
        termo: "Maiúsculas e nomes iguais",
        faz: "O Windows não diferencia maiúsculas de minúsculas. Por isso PROVA.TXT e prova.txt não podem ficar na mesma pasta.",
      },
      {
        termo: "Limite de 260 caracteres",
        faz: "O limite vale para o caminho completo, com o nome: 260 caracteres. O 10 e o 11 permitem tirar esse limite.",
        pista: "Errado: “256 caracteres por nome”.",
      },
      {
        termo: "Nomes de arquivo",
        faz: "Não aceitam estes caracteres: \\ / : * ? \" < > |",
        pista: "São 9, e valem para arquivos e pastas. Arquivo1*.docx, arquivo2<.pdf e arquivo:3.xlsx são nomes inválidos.",
      },
      {
        termo: "Caracteres que podem",
        faz: "ç & % ! { } ^ @ # ( ) _ - são aceitos.",
      },
      {
        parte: "27. Pastas do sistema e tipos",
        termo: "Pastas do sistema",
        faz: "As pastas Windows e Arquivos de Programas não devem ser renomeadas. Arquivos da System32 podem ser apagados, mas não é recomendado.",
      },
      {
        termo: "Downloads e Documentos",
        faz: "Downloads é a pasta padrão dos arquivos baixados da internet. A pasta de documentos se chama Documentos (antes, Meus documentos).",
      },
      {
        termo: "Tipos de arquivo",
        faz: "Imagem: .bmp, .gif, .png e .jpg. Texto: .txt, .docx. Planilha: .xlsx. Compactados: .zip e .rar.",
        pista: "O tipo pode ser trocado: renomeando a extensão ou convertendo o arquivo.",
      },
      {
        parte: "28. Prompt de Comando",
        termo: "Comandos de pasta",
        faz: "CD entra e sai de pastas. MD cria pasta. RD apaga pasta, só se estiver vazia. DELTREE apaga pasta cheia ou vazia. TREE mostra a árvore.",
      },
      {
        termo: "Comandos de arquivo",
        faz: "DIR lista o conteúdo. COPY copia. MOVE move. DEL ou ERASE apaga. REN ou RENAME renomeia.",
      },
      {
        parte: "29. Explorador de Arquivos",
        termo: "Explorador de Arquivos",
        faz: "Gerenciador de arquivos e pastas do Windows (Win+E): copiar, mover, renomear, abrir e excluir. Antes se chamava Windows Explorer.",
        pista: "Não navega na internet. Gerenciador de Dispositivos e Gerenciador de Tarefas não gerenciam arquivos.",
      },
      {
        termo: "Menu de contexto",
        faz: "O botão direito sobre um item. No 11 ele vem curto; “Mostrar mais opções” abre o menu completo, onde fica o Enviar para.",
      },
      {
        termo: "Compartilhar",
        faz: "Envia o arquivo por apps instalados, como e-mail, Bluetooth ou nuvem.",
      },
      {
        termo: "Atalho para a nuvem",
        faz: "O Explorador mostra o OneDrive e pode ter atalho para arquivos guardados na nuvem.",
      },
      {
        parte: "30. Modos de exibição",
        termo: "Os 8 modos",
        faz: "Ícones Extra Grandes, Ícones Grandes, Ícones Médios, Ícones Pequenos, Lista, Detalhes, Blocos e Conteúdo.",
        pista: "Não existem ícones extra pequenos, gigantes nem modo Tabela.",
      },
      {
        termo: "Detalhes × Lista",
        faz: "Detalhes mostra colunas (nome, data, tipo, tamanho). Lista mostra só os nomes.",
      },
      {
        termo: "Classificar por",
        faz: "Ordena por nome, data, tipo ou tamanho, em qualquer modo de exibição.",
      },
      {
        parte: "31. Propriedades",
        termo: "Propriedades de pasta",
        faz: "Tamanho, local, quantos arquivos e pastas há dentro e permissões.",
        pista: "Mostra quantos arquivos há, mas não quais são nem os formatos.",
      },
      {
        termo: "Propriedades de unidade",
        faz: "Na aba Geral: espaço livre e usado e a Limpeza de Disco. Em outras abas: verificação de erros e otimização.",
      },
      {
        termo: "Metadados",
        faz: "Dados sobre o arquivo, como autor e datas de criação, de modificação e do último acesso.",
      },
      {
        parte: "32. Pesquisa e curingas",
        termo: "Pesquisar arquivos",
        faz: "Pelo Iniciar, é só digitar. No Explorador, Ctrl+E ou Ctrl+F levam à caixa de pesquisa.",
        pista: "Há vários caminhos. Errado dizer que o usuário “deve” usar um só.",
      },
      {
        termo: "Indexação",
        faz: "O Windows monta uma base com os arquivos e parte do conteúdo deles, e a pesquisa fica rápida. Só vale para os locais incluídos na indexação.",
      },
      {
        termo: "Limites da pesquisa do Explorador",
        faz: "Procura só palavras exatas, sem entender o sentido do texto. Não busca na internet e não aceita expressões regulares (para isso, PowerShell ou outros programas).",
      },
      {
        termo: "Curingas",
        faz: "* vale qualquer grupo de caracteres. ? vale um caractere só. COR??.* acha CORAL.doc.",
      },
      {
        parte: "33. Seleção",
        termo: "Selecionar tudo",
        faz: "Ctrl+A seleciona todos os itens da pasta ou da Área de Trabalho.",
      },
      {
        termo: "Selecionar arquivos",
        faz: "Shift seleciona em sequência. Ctrl seleciona alternados. Também dá para usar as caixas de seleção.",
      },
      {
        parte: "34. Copiar, mover e arrastar",
        termo: "Copiar, recortar e colar",
        faz: "Ctrl+C copia, Ctrl+X recorta e Ctrl+V cola, ou pelos botões da barra do Explorador. Recortar e colar é o mesmo que mover.",
      },
      {
        termo: "Arrastar arquivos",
        faz: "Na mesma unidade, move. Em outra unidade (outro disco), copia e o original fica onde estava.",
      },
      {
        termo: "Arrastar com tecla",
        faz: "Com Ctrl, sempre copia. Com Shift, sempre move. Com Alt, cria atalho. Arrastar com o botão direito abre um menu de opções.",
      },
      {
        termo: "Mover uma pasta",
        faz: "Leva junto as subpastas e os arquivos, com a mesma estrutura. O que não estava nela fica onde estava.",
      },
      {
        termo: "Enviar para outro dispositivo",
        faz: "Botão direito > Mostrar mais opções > Enviar para: pendrive, pasta compactada e outros destinos.",
        pista: "Para diminuir um arquivo, compacta-se. Errado dizer que se “reduz” pelo navegador Edge.",
      },
      {
        parte: "35. Área de Transferência",
        termo: "Área de Transferência",
        faz: "Espaço na memória que guarda o que foi copiado ou recortado (texto, imagem, arquivo) até ser colado.",
        pista: "Não é a Área de Trabalho e não guarda arquivos excluídos.",
      },
      {
        termo: "Histórico (Win+V)",
        faz: "No 10 e no 11, mostra os últimos itens copiados (até 25) para colar de novo.",
      },
      {
        termo: "Sincronizar a Área de Transferência",
        faz: "Com a mesma conta, o que se copia num dispositivo pode ser colado em outro.",
      },
      {
        parte: "36. Criar e renomear",
        termo: "Nova pasta",
        faz: "Ctrl+Shift+N, o botão Novo da barra ou botão direito > Novo > Pasta.",
        pista: "Um nome com dois-pontos, como “Prova:Abril”, é inválido.",
      },
      {
        termo: "Renomear",
        faz: "Botão Renomear da barra, F2, botão direito > Renomear ou dois cliques pausados (não seguidos). Não cria cópia e não muda o conteúdo.",
      },
      {
        parte: "37. Excluir",
        termo: "Excluir",
        faz: "Botão Excluir da barra, botão direito > Excluir, tecla Delete ou arrastar para a Lixeira. O item vai para a Lixeira.",
        pista: "Arquivo apagado de pendrive não vai para a Lixeira.",
      },
      {
        termo: "Excluir de vez",
        faz: "Shift+Delete apaga sem passar pela Lixeira e pede confirmação. Arrastar para a Lixeira segurando Shift também apaga de vez.",
        pista: "Atalhos de prova: copiar Ctrl+C, renomear F2, excluir Delete.",
      },
      {
        parte: "38. Lixeira",
        termo: "Lixeira",
        faz: "Guarda o que foi excluído. Há uma por partição. Quando enche, os itens mais antigos saem primeiro.",
      },
      {
        termo: "Restaurar",
        faz: "Selecionar os itens e clicar em Restaurar, ou botão direito > Restaurar. Voltam ao local de origem.",
      },
      {
        termo: "Esvaziar a Lixeira",
        faz: "Pela barra da Lixeira ou pelo botão direito no ícone dela. Aí os itens somem de vez.",
        pista: "Errado dizer que só dá para esvaziar apagando um item por vez.",
      },
      {
        termo: "Onde não há Lixeira",
        faz: "Pendrive, pasta de outro computador na rede e unidade mapeada. HD e SSD, internos ou externos, têm Lixeira.",
      },
      {
        parte: "39. Compactação",
        termo: "Pasta compactada (ZIP)",
        faz: "O ZIP é o formato nativo do Windows. O próprio Explorador compacta (Enviar para > Pasta compactada) e descompacta (Extrair tudo).",
      },
      {
        termo: "Por que compactar",
        faz: "O arquivo fica menor e é transferido mais rápido. Errado dizer que o compactado demora mais para transferir.",
      },
      {
        parte: "40. Ferramentas do Windows",
        termo: "Ferramentas do Windows",
        faz: "Novo nome das Ferramentas Administrativas: pasta com ferramentas para administradores e usuários avançados.",
      },
      {
        termo: "Desfragmentar e Otimizar Unidades",
        faz: "Reorganiza os dados no disco para melhorar o acesso.",
        pista: "Junta os pedaços espalhados de cada arquivo, e o disco fica mais rápido. Memória flash, como pendrive, não precisa disso.",
      },
      {
        termo: "Agendador de Tarefas",
        faz: "Roda programas ou tarefas sozinho, em dias e horários marcados. Exemplo: desligar o computador todo dia às 2 h.",
      },
      {
        termo: "Gerenciador de Dispositivos",
        faz: "Mostra o hardware ligado ao computador, agrupado por categorias, e cuida dos drivers.",
      },
      {
        termo: "Visualizador de Eventos",
        faz: "Mostra os registros (logs) de aplicativos, de segurança e do sistema, para investigar problemas.",
      },
      {
        parte: "41. Limpeza de Disco e Sensor",
        termo: "Limpeza de Disco",
        faz: "Remove arquivos desnecessários para liberar espaço.",
        pista: "Apaga temporários, Lixeira, miniaturas e restos do sistema. Errado dizer que reorganiza ou move arquivos.",
      },
      {
        termo: "Sensor de Armazenamento",
        faz: "Nas Configurações: libera espaço sozinho (temporários, Lixeira, Downloads), conforme você configurar.",
        pista: "Pouco espaço para instalar atualizações se resolve liberando espaço: Limpeza de Disco ou Sensor.",
      },
      {
        parte: "42. Defender",
        termo: "Defender",
        faz: "Antivírus e antimalware que já vem no Windows e fica ligado desde a primeira inicialização. Faz varredura contínua em busca de ameaças.",
        pista: "Não faz backup. Se você instalar outro antivírus, ele se desativa.",
      },
      {
        termo: "Firewall junto do Defender",
        faz: "No 10 e no 11, o firewall foi unificado ao Defender: antimalware e firewall de pacotes no mesmo lugar.",
      },
      {
        termo: "Defender × Firewall",
        faz: "O Defender é o antivírus. O Firewall controla o tráfego da rede e quais programas podem usar a rede.",
      },
      {
        parte: "43. Firewall do Windows",
        termo: "Firewall do Windows",
        faz: "Filtra o que entra e o que sai pela rede, seguindo regras prontas ou criadas pelo usuário. Ajuda contra ataques de negação de serviço.",
      },
      {
        termo: "Avisos e integração",
        faz: "Avisa sobre atividades suspeitas e bloqueios. Fica integrado à Segurança do Windows, junto com o antivírus.",
      },
      {
        termo: "Onde fica o firewall",
        faz: "No Painel de Controle (Sistema e Segurança) ou na Segurança do Windows (Firewall e proteção de rede).",
      },
      {
        termo: "O que o firewall não faz",
        faz: "Não remove vírus e não evita perda de dados por falta de backup.",
      },
      {
        parte: "44. Perfis de rede e SmartScreen",
        termo: "Perfis de rede",
        faz: "O firewall aplica regras diferentes para rede de domínio, particular e pública.",
        pista: "Domínio: empresa com controlador de domínio, o mais permissivo. Particular: casa. Público: cafés e aeroportos, o mais restritivo, que esconde o computador e bloqueia compartilhamento. “Interno”, “intranet” e “doméstico” não existem.",
      },
      {
        termo: "Troca de perfil",
        faz: "O Windows detecta a rede e aplica o perfil sozinho. O usuário pode forçar outro.",
      },
      {
        termo: "SmartScreen",
        faz: "Protege contra sites e downloads perigosos.",
      },
      {
        parte: "45. Acessórios",
        termo: "Acessórios (utilitários)",
        faz: "Programas pequenos que completam o sistema, como a calculadora e o Bloco de Notas.",
        pista: "Word não é acessório do Windows. Ajustar configurações é com o Painel de Controle.",
      },
      {
        termo: "Bloco de Notas",
        faz: "Editor de texto puro (.txt). Serve também para escrever páginas da web e scripts.",
        pista: "A fonte muda o texto todo. Não formata só um trecho.",
      },
      {
        termo: "Paint",
        faz: "Desenho e edição simples de imagens.",
      },
      {
        termo: "WordPad",
        faz: "Editor de texto que veio do 95 até o 11, no lugar do antigo Write. Tem formatação e aceita imagens: mais que o Bloco de Notas, menos que o Word.",
      },
      {
        termo: "App Fotos",
        faz: "Mostra e edita fotos: recortar, girar, ajustar e filtros.",
        pista: "No 11, ganhou miniaturas embaixo e mosaico para ver várias imagens juntas. Errado dizer que não mudou.",
      },
      {
        parte: "46. Formatação e partição",
        termo: "Formatação",
        faz: "Prepara o disco em trilhas e setores. Apaga tudo, inclusive arquivos ocultos e vírus. Nada vai para a Lixeira.",
      },
      {
        termo: "Partição",
        faz: "Divisão lógica (não física) do disco. Um disco pode ter várias, por exemplo para separar sistema e dados. O C: costuma ser uma partição.",
        pista: "Errado dizer que um HD só pode ter uma partição.",
      },
      {
        parte: "47. Sistemas de arquivos: FAT",
        termo: "Sistema de arquivos",
        faz: "Define como os dados são guardados no disco. Na formatação, o Windows oferece FAT16, FAT32 e NTFS.",
      },
      {
        termo: "FAT16",
        faz: "Do MS-DOS, para discos pequenos. Partição de até 4 GB e arquivo de até 2 GB. O mais simples e compatível.",
      },
      {
        termo: "FAT32",
        faz: "Partição de até 32 GB e arquivo de até 4 GB. Comum em pendrives e cartões; vem sendo trocado pelo NTFS.",
      },
      {
        parte: "48. NTFS e compatibilidade",
        termo: "NTFS",
        faz: "Padrão do Windows atual. Tem recuperação de falhas, permissões, cotas de disco, criptografia (EFS) e compactação.",
        pista: "Dos três, só o NTFS tem permissões e criptografia.",
      },
      {
        termo: "Quem lê cada sistema",
        faz: "Windows e Linux leem os três. O Linux grava em NTFS com o NTFS-3G. O macOS lê NTFS só para leitura.",
      },
      {
        parte: "49. EFS",
        termo: "EFS",
        faz: "Criptografia de arquivo ou pasta do NTFS. Caminho: Propriedades > Geral > Avançados > Criptografar o conteúdo.",
      },
      {
        termo: "Como o EFS funciona",
        faz: "Fica preso à conta do usuário: só ela abre o arquivo. O nome do arquivo criptografado aparece em verde no Explorador.",
        pista: "A Home não tem criptografia de arquivos e pastas.",
      },
      {
        parte: "50. Backup",
        termo: "Backup",
        faz: "Cópia de segurança em outra mídia ou outro local, para recuperar os dados se algo der errado.",
      },
      {
        termo: "Backup e Restauração",
        faz: "Ferramenta do Painel de Controle que recupera arquivos perdidos ou guardados num backup anterior.",
      },
      {
        termo: "Criar Imagem do Sistema",
        faz: "Faz uma cópia exata do disco do Windows, para recuperar o sistema, as configurações e os arquivos.",
      },
      {
        parte: "51. OneDrive",
        termo: "OneDrive",
        faz: "Armazenamento na nuvem integrado ao Explorador. Tem uma parte grátis; acima dela, é pago.",
        pista: "Não é navegador de internet.",
      },
      {
        termo: "OneDrive como backup",
        faz: "Guarda pastas inteiras, como Documentos com as subpastas. O arquivo pode ser aberto online ou editado sem internet; sincroniza quando a conexão voltar.",
      },
      {
        parte: "52. Ponto de restauração",
        termo: "Ponto de restauração",
        faz: "Foto do estado do sistema. Voltar a ele desfaz mudanças em arquivos do sistema, programas e configurações.",
        pista: "Não mexe nos arquivos pessoais.",
      },
      {
        parte: "53. Acesso remoto e Modo de Segurança",
        termo: "Área de Trabalho Remota",
        faz: "Controlar o computador à distância, por outro computador.",
        pista: "O firewall pode barrar a conexão.",
      },
      {
        termo: "Modo de Segurança",
        faz: "Liga o Windows só com arquivos e drivers básicos, para achar problemas. Antigamente, pela tecla F8 na inicialização.",
        pista: "Há a opção com rede: dá para usar a internet para resolver o problema.",
      },
      {
        parte: "54. BitLocker",
        termo: "BitLocker",
        faz: "Criptografa unidades inteiras (HD, SSD) e protege os dados se o computador for perdido ou roubado.",
        pista: "Reduz, mas não impede, o acesso aos dados. Não é antivírus.",
      },
      {
        termo: "BitLocker To Go",
        faz: "Criptografa pendrive e HD externo.",
      },
      {
        termo: "Versões com BitLocker",
        faz: "Existe no Vista, 7, 8, 10 e 11, mas não em todas as edições. No 11, vem na Pro.",
      },
      {
        termo: "Ativar o BitLocker",
        faz: "Painel > Sistema e Segurança > Criptografia de Unidade de Disco BitLocker, ou botão direito na unidade > Ativar BitLocker.",
      },
      {
        parte: "55. Windows Hello",
        termo: "Windows Hello",
        faz: "Entrar sem senha, por rosto, digital ou PIN. Rosto e digital precisam de câmera especial ou leitor de digital.",
        pista: "Os dados biométricos ficam no aparelho.",
      },
      {
        parte: "56. Contas de usuário",
        termo: "Conta própria",
        faz: "Cada usuário pode ter uma conta protegida por senha, com suas configurações e seus arquivos.",
        pista: "Programa instalado para um usuário pode não aparecer para os outros.",
      },
      {
        termo: "Administrador",
        faz: "Acesso total: instala programas, muda configurações de software e hardware, vê todos os arquivos e cria ou remove contas e senhas.",
      },
      {
        termo: "Padrão e Convidado",
        faz: "Padrão é a conta do uso diário, que não mexe no que afeta os outros. Convidado é para uso temporário, com acesso limitado.",
      },
      {
        termo: "Conta Microsoft × conta local",
        faz: "A conta Microsoft usa e-mail e senha, guarda ajustes na nuvem e acompanha você em outros aparelhos. A local é só daquele computador.",
      },
      {
        termo: "Criar conta",
        faz: "Painel > Contas de Usuário > Gerenciar Contas > Adicionar, ou Configurações > Contas > Família > Adicionar alguém.",
      },
      {
        parte: "57. Gerenciador de Tarefas",
        termo: "Gerenciador de Tarefas",
        faz: "Abre direto com Ctrl+Shift+Esc e encerra programas travados.",
        pista: "Abas: Processos (programas e serviços rodando), Inicializar, Desempenho (CPU, memória, disco, rede), Histórico de aplicativos, Serviços e Detalhes.",
      },
      {
        parte: "58. Atalhos com Ctrl e Alt",
        termo: "Desfazer e refazer",
        faz: "Ctrl+Z desfaz. Ctrl+Y refaz o que o Ctrl+Z desfez.",
      },
      {
        termo: "Atalhos de sistema",
        faz: "Ctrl+Esc abre o Iniciar. Ctrl+Shift+Esc abre o Gerenciador de Tarefas. Ctrl+Alt+Del abre a tela de segurança. Alt+F4 fecha a janela.",
      },
      {
        parte: "59. Atalhos com a tecla Windows",
        termo: "Win+D × Win+M",
        faz: "Win+D minimiza tudo, até o que não aceita minimizar. Win+M minimiza só o que aceita; Win+Shift+M traz de volta.",
      },
      {
        termo: "Win com letras",
        faz: "Win+E Explorador. Win+L bloqueia. Win+I Configurações. Win+R Executar. Win+S pesquisa. Win+V histórico da Área de Transferência.",
      },
      {
        termo: "Win com outras teclas",
        faz: "Win+Tab Visão de Tarefas. Win+Pause abre as propriedades do sistema. Win + setas encaixa a janela (Snap).",
      },
      {
        parte: "60. Teclas de função",
        termo: "F1 a F5",
        faz: "F1 ajuda. F2 renomeia. F3 pesquisa. F4 abre a lista da barra de endereço. F5 atualiza.",
      },
      {
        termo: "F6 a F11",
        faz: "F6 alterna entre as partes da janela. F10 ativa o menu da janela. F11 tela cheia.",
      },
      {
        parte: "61. Pegadinhas",
        termo: "Copiado vai para onde",
        faz: "Para a Área de Transferência, e não para a Área de Trabalho.",
      },
      {
        termo: "Velocidade da rede",
        faz: "Nas propriedades da rede, o adaptador limita a velocidade (por exemplo, até 1.000 Mbps).",
      },
      {
        termo: "“Meus documentos” na prova",
        faz: "Um item que falava em “Meus documentos” no Windows 10 foi julgado certo, mesmo com o nome novo sendo Documentos.",
      },
      {
        termo: "Prova de 2022 sobre o 11",
        faz: "Certo: a videochamada integrada depende de câmera e microfone. Certo: há várias áreas de trabalho. Errado: dizer que o app Fotos não mudou.",
      },
    ],
    cuidado:
      "Limpeza de Disco libera espaço. Desfragmentar organiza. Nenhuma das duas é antivírus nem backup. O 11 só tem 64 bits e pede 4 GB de RAM, 64 GB e TPM 2.0. Os botões da barra ficam no centro. As Configurações (Win+I) tomaram o lugar do Painel, que ainda existe. Ferramentas Administrativas agora se chamam Ferramentas do Windows. Arrastar na mesma unidade move; em outra, copia. Delete manda para a Lixeira; Shift+Delete apaga de vez. Os 9 caracteres proibidos valem para arquivos e pastas. Defender é antivírus e não faz backup; firewall não remove vírus.",
  },
  questoes: [
    {
      topico: "Requisitos",
      subassunto: "Só 64 bits",
      dificuldade: 5,
      raciocinio: "Sobra de memória não resolve a arquitetura.",
      enunciado:
        "Um computador tem processador de 32 bits, 8 GB de RAM e 256 GB de disco. Sobre a instalação do Windows 11 nele, é correto afirmar que",
      alternativas: [
        "não é possível, pois o sistema só existe em 64 bits",
        "é possível, pois a memória supera o mínimo exigido",
        "é possível, pois o disco supera o espaço mínimo exigido",
        "só é possível na edição Home, que ainda aceita 32 bits",
        "só é possível depois de ativar o modo de compatibilidade",
      ],
      correta: 0,
      explicacao: "O Windows 11 só existe em 64 bits. Memória e disco de sobra não mudam isso.",
      explicacaoErradas:
        "“a memória supera” e “o disco supera” olham só um item. “edição Home” inventa uma exceção. “modo de compatibilidade” serve a programas, e não à instalação do sistema.",
      pegadinha: "Olhar a memória alta e ignorar a arquitetura.",
      conhecimento: "No Windows 10 havia 32 bits. No Windows 11, não há.",
    },
    {
      topico: "Requisitos",
      subassunto: "Exigências mínimas",
      dificuldade: 4,
      raciocinio: "Lembrar do conjunto 4, 64 e TPM 2.0.",
      enunciado: "São exigências mínimas para instalar o Windows 11:",
      alternativas: [
        "2 GB de RAM, 20 GB de armazenamento e BIOS antiga",
        "1 GB de RAM, 16 GB de armazenamento e 32 bits",
        "8 GB de RAM, 1 TB de armazenamento e placa dedicada",
        "4 GB de RAM, 64 GB de armazenamento e chip TPM 2.0",
        "4 GB de RAM, 20 GB de armazenamento e nenhum TPM",
      ],
      correta: 3,
      explicacao: "O Windows 11 pede 4 GB de RAM, 64 GB de armazenamento e TPM 2.0, entre outros itens.",
      explicacaoErradas:
        "“2 GB de RAM” e “1 GB de RAM” trazem números do Windows 10. “8 GB de RAM” exagera. “20 GB de armazenamento e nenhum TPM” erra o espaço e nega o TPM.",
      pegadinha: "Misturar os números do Windows 10 com os do Windows 11.",
      conhecimento: "TPM é um chip de segurança ligado à proteção de chaves.",
    },
    {
      topico: "Ferramentas",
      subassunto: "Limpeza de Disco",
      dificuldade: 4,
      raciocinio: "Liberar espaço é limpar, e não organizar.",
      enunciado:
        "O disco de um computador do posto está quase cheio, com muitos arquivos temporários. Para liberar espaço com um recurso do Windows, a ferramenta adequada é",
      alternativas: [
        "Desfragmentar e Otimizar Unidades, que apaga os temporários",
        "Visão de Tarefas, que libera o espaço usado pelos arquivos",
        "Gerenciador de Tarefas, que exclui os arquivos temporários",
        "Layouts de Ajuste, que compactam os arquivos do disco",
        "Limpeza de Disco, que remove os arquivos desnecessários",
      ],
      correta: 4,
      explicacao: "A Limpeza de Disco remove arquivos desnecessários, como os temporários.",
      explicacaoErradas:
        "“Desfragmentar e Otimizar Unidades” reorganiza os dados. “Visão de Tarefas” mostra janelas. “Gerenciador de Tarefas” controla programas em execução. “Layouts de Ajuste” organizam janelas na tela.",
      pegadinha: "Trocar limpar por desfragmentar.",
      conhecimento: "Limpar libera espaço. Desfragmentar organiza.",
    },
    {
      topico: "Atalhos",
      subassunto: "Gerenciador de Tarefas",
      dificuldade: 4,
      raciocinio: "Esc com Ctrl abre o Iniciar. Com Shift, abre o Gerenciador.",
      enunciado: "Um programa travou, e o agente quer abrir direto o Gerenciador de Tarefas. O atalho adequado é",
      alternativas: ["Ctrl+Esc", "Ctrl+Shift+Esc", "Alt+Esc", "Ctrl+Alt+Tab", "Win+Tab"],
      correta: 1,
      explicacao: "Ctrl+Shift+Esc abre o Gerenciador de Tarefas sem passar por outra tela.",
      explicacaoErradas:
        "“Ctrl+Esc” abre o Iniciar. “Alt+Esc” alterna janelas. “Ctrl+Alt+Tab” mantém a caixa de janelas aberta. “Win+Tab” abre a Visão de Tarefas.",
      pegadinha: "Confundir os atalhos com Esc.",
      conhecimento: "Ctrl+Esc: Iniciar. Alt+Esc: alterna. Ctrl+Shift+Esc: Gerenciador.",
    },
    {
      topico: "Segurança",
      subassunto: "Perfis de rede",
      dificuldade: 5,
      raciocinio: "A regra acompanha o tipo de rede.",
      enunciado:
        "Um notebook funcional usa a rede de domínio do órgão e, depois, um Wi-Fi público em um terminal rodoviário. Nessa mudança, o Firewall do Windows",
      alternativas: [
        "aplica regras diferentes, conforme o perfil de rede em uso",
        "desliga sozinho ao sair da rede de domínio do órgão público",
        "mantém as mesmas regras, pois perfil não muda o firewall",
        "só funciona na rede de domínio, e nunca em redes públicas",
        "bloqueia todo o acesso à internet no Wi-Fi público usado",
      ],
      correta: 0,
      explicacao: "O firewall tem regras para perfil de domínio, particular e público.",
      explicacaoErradas:
        "“desliga sozinho” e “só funciona na rede de domínio” erram: ele segue ativo. “mantém as mesmas regras” ignora os perfis. “bloqueia todo o acesso” inventa um efeito.",
      pegadinha: "Achar que o firewall tem um único conjunto de regras.",
      conhecimento: "Rede pública pede regras mais rígidas.",
    },
    {
      topico: "Área de trabalho",
      subassunto: "Áreas de trabalho virtuais",
      dificuldade: 4,
      raciocinio: "Separar janelas em ambientes diferentes é papel da Visão de Tarefas.",
      enunciado:
        "Um agente quer separar as janelas do trabalho e as dos estudos em duas áreas de trabalho, alternando entre elas. O recurso adequado é",
      alternativas: [
        "a Limpeza de Disco, que separa os arquivos em duas áreas",
        "o Painel de Controle, que cria uma nova conta por janela",
        "o painel de Widgets, que agrupa as janelas por assunto",
        "o Gerenciador de Tarefas, que muda as janelas de área",
        "a Visão de Tarefas, que cria áreas de trabalho virtuais",
      ],
      correta: 4,
      explicacao: "A Visão de Tarefas mostra as janelas e permite criar áreas de trabalho virtuais.",
      explicacaoErradas:
        "“Limpeza de Disco” libera espaço. “Painel de Controle” não cria áreas por janela. “painel de Widgets” traz informações rápidas. “Gerenciador de Tarefas” controla programas.",
      pegadinha: "Confundir área de trabalho virtual com conta de usuário.",
      conhecimento: "Win+Tab abre a Visão de Tarefas.",
    },
  ],
};

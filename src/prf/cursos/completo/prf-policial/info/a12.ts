import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-12",
  resumo: {
    ideia:
      "Malware é todo programa feito para causar dano ou roubar dados. Para separar um do outro, pergunte: precisa de hospedeiro, se espalha sozinho, espia ou abre passagem? Depois vêm os ataques e golpes, que nem sempre são programas. São 46 blocos: o que é malware; como o malware entra; como se proteger; quem é quem; vírus: o que é; partes do vírus; fases do vírus; tipos de vírus; vírus de script; vírus de macro; vírus de boot; vírus de arquivo; polimórfico e metamórfico; stealth e time bomb; multipartite, substituição e fileless; vírus de e-mail; worm; fases do worm; bot e botnet; cavalo de troia; tipos de trojan; spyware; keylogger e screenlogger; adware; backdoor; rootkit; tabela comparativa; ransomware; sniffer; bomba lógica; exploit; hijacker; engenharia social; força bruta; DoS e DDoS; spoofing; phishing; spear phishing e smishing; pharming; hoax; man in the middle; defacement; SQL Injection; furto de identidade; fraude de antecipação; outras ferramentas.",
    itens: [
      {
        parte: "1. O que é malware",
        termo: "Malware",
        faz: "Vem de malicious software: software malicioso. É todo programa feito de propósito para causar dano ou fazer algo malicioso num computador.",
        pista: "Também chamado de código malicioso ou praga virtual. Basta ser instalado sem consentimento para fazer algo indesejado. Firewall e aprendizado de máquina não são malware.",
      },
      {
        termo: "Depois que entra",
        faz: "O malware passa a ter acesso aos dados guardados e age em nome do usuário, com as mesmas permissões dele.",
      },
      {
        termo: "Por que se cria malware",
        faz: "Para ganhar dinheiro, coletar informações sigilosas, se autopromover ou por vandalismo. Também serve de intermediário para golpes, ataques e envio de spam.",
      },
      {
        termo: "Principais categorias",
        faz: "Vírus, worm, bot, trojan (cavalo de troia), spyware, backdoor e rootkit.",
      },
      {
        parte: "2. Como o malware entra",
        termo: "Formas de infecção",
        faz: "Exploração de falhas nos programas instalados; execução automática de pendrive infectado; página maliciosa aberta em navegador desatualizado; ação direta de um invasor; e execução de arquivo infectado vindo de anexo, pendrive, página web ou de outro computador, por pasta compartilhada.",
      },
      {
        termo: "Principal porta de entrada",
        faz: "Hoje é a internet: anexos, páginas comprometidas, redes sociais e arquivos baixados. Cuidado com o download de certos formatos de arquivo.",
        pista: "Não clicar em links recebidos, nem os de pessoas confiáveis, é forma de prevenção: o computador delas pode estar infectado. Já caiu: certo.",
      },
      {
        parte: "3. Como se proteger",
        termo: "Procedimentos de segurança",
        faz: "Manter os programas atualizados, usar só software original, ter antivírus e firewall, cuidar ao instalar aplicativos de terceiros, ao abrir arquivos e ao mandar o computador para conserto, fazer backup, manter data e hora certas, criar um disco de recuperação e cuidar no uso de computadores públicos.",
      },
      {
        termo: "“Meu computador não interessa”",
        faz: "Erro comum. O atacante quer muitas máquinas, não importa quais. Qualquer computador serve para ataques.",
      },
      {
        parte: "4. Quem é quem",
        termo: "Hacker",
        faz: "Usuário experiente, ótimo programador, que invade para provar habilidade, aprender e mostrar falhas, sem a intenção de causar dano.",
      },
      {
        termo: "Cracker",
        faz: "Invade para roubar, violar sistemas e fazer outras maldades. Também é quem quebra proteções de programas para pirataria.",
      },
      {
        termo: "Script kiddie",
        faz: "Também chamado de newbie: hacker iniciante, que usa ferramentas prontas da internet para atacar.",
      },
      {
        termo: "Insider",
        faz: "Ameaça de dentro da instituição: funcionário insatisfeito, corrupto, subornado ou enganado.",
      },
      {
        termo: "Phreaker",
        faz: "Especialista em telefonia. Faz ligações de graça, clona telefones e instala escutas. A atividade se chama phreaking.",
      },
      {
        termo: "Warez e spam",
        faz: "Warez: programa pirata distribuído ilegalmente na internet. Spam: e-mail não pedido, mandado para muita gente, em geral com fim comercial.",
      },
      {
        parte: "5. Vírus: o que é",
        termo: "Vírus",
        faz: "Liga-se a um arquivo e depende de ele ser executado.",
        pista: "Ele se copia (autorreplicação) para dentro de outros arquivos e programas. Não é autossuficiente: precisa que o hospedeiro seja executado. Basta abrir o arquivo infectado; não é preciso executar o vírus em si.",
      },
      {
        termo: "Duas tarefas do vírus",
        faz: "Primeiro, se replica. Depois, executa o código malicioso: mostrar mensagem, deixar o computador lento, reiniciar, apagar arquivos ou destruir todos os dados.",
        pista: "Nem todo vírus é destrutivo: pode só mostrar uma imagem na tela.",
      },
      {
        termo: "Anexo recebido e não aberto",
        faz: "Se a pessoa recebe o arquivo infectado e não o executa, o computador não é contaminado. Receber, abrir o e-mail ou só baixar o anexo não basta.",
      },
      {
        termo: "Todo sistema pega vírus",
        faz: "Linux e macOS não são imunes. O Windows é mais atacado porque é o mais usado.",
      },
      {
        parte: "6. Partes do vírus",
        termo: "Mecanismo de infecção",
        faz: "Como o vírus se espalha e se reproduz. Também chamado de vetor de infecção.",
      },
      {
        termo: "Mecanismo de ativação",
        faz: "O evento ou a condição que solta a carga útil. Às vezes é chamado de bomba lógica.",
      },
      {
        termo: "Carga útil",
        faz: "O que o vírus faz além de se espalhar. Pode ser um dano ou algo inofensivo, mas que chama a atenção.",
      },
      {
        parte: "7. Fases do vírus",
        termo: "Quatro fases do vírus",
        faz: "Dormência (ou latente): parado, à espera de um evento. Propagação: põe cópias em outros programas ou áreas do disco. Ativação (ou disparo): é acionado. Ação (ou execução): faz o que foi planejado.",
        pista: "Nem todo vírus tem a fase de dormência. A ativação pode vir por uma data, outro programa, um limite de disco ou o número de cópias já feitas. Na propagação, a cópia pode não ser idêntica: muitos vírus mudam de forma para fugir do antivírus.",
      },
      {
        parte: "8. Tipos de vírus",
        termo: "Tipos de vírus",
        faz: "Boot: age antes do sistema. Macro: age em documentos. Polimórfico: muda de forma. Time bomb: espera uma data.",
        pista: "Lista completa: script, macro, boot, arquivo, polimórfico, metamórfico, stealth, time bomb, de e-mail, multipartite, de substituição e fileless.",
      },
      {
        parte: "9. Vírus de script",
        termo: "Vírus de script",
        faz: "Escrito numa linguagem de script, como JavaScript ou VBScript. Script é uma lista de instruções a executar, como o roteiro de um ator.",
      },
      {
        termo: "Como o vírus de script chega",
        faz: "Ao abrir uma página web ou por e-mail: no anexo ou no próprio texto em HTML. Pode rodar sozinho, conforme a configuração do navegador ou do leitor de e-mail.",
        pista: "Não abra anexo sem verificar, mesmo de remetente conhecido.",
      },
      {
        parte: "10. Vírus de macro",
        termo: "Macro",
        faz: "Sequência de comandos que automatiza tarefas em editores de texto, planilhas e apresentações. Pode ser ligada a um atalho, botão ou evento.",
      },
      {
        termo: "Vírus de macro",
        faz: "Tipo de vírus de script, escrito em linguagem de macro. Infecta documentos do Office (Word, Excel, PowerPoint, Access), e não programas.",
        pista: "Cai muito. Suas instruções costumam ser as primeiras executadas ao abrir o arquivo. Pode infectar o modelo padrão: aí todo documento novo nasce infectado. Errado dizer que ele é o vírus de código cifrado.",
      },
      {
        termo: "Como o de macro se espalha",
        faz: "Pelos documentos compartilhados, em geral por e-mail. Precisa que o arquivo seja aberto.",
        pista: "O controle de acesso aos arquivos ajuda pouco, porque ele infecta os documentos do próprio usuário.",
      },
      {
        termo: "Como barrar",
        faz: "Bloquear a execução de macros no Office. Assinar o arquivo com certificado digital também ajuda a evitar.",
      },
      {
        parte: "11. Vírus de boot",
        termo: "Vírus de boot",
        faz: "Ativa quando o computador é ligado e vai para a memória antes do sistema operacional. Infecta o setor de inicialização do disco e pode impedir o sistema de funcionar.",
        pista: "É um dos tipos mais antigos. Atinge também pendrives.",
      },
      {
        termo: "Formatação rápida",
        faz: "Não garante limpar o pendrive: o vírus pode ficar na MBR, o setor de inicialização. Prefira a formatação completa.",
      },
      {
        parte: "12. Vírus de arquivo",
        termo: "Vírus de arquivo",
        faz: "Também chamado de vírus de programa ou parasitário. Infecta executáveis, sobrescrevendo o código original, com dano quase sempre sem conserto.",
        pista: "É o mais comum. Pode infectar também arquivos que outros programas precisam abrir.",
      },
      {
        termo: "Extensões de alto risco",
        faz: ".exe (a principal), .com, .bat, .cmd, .vbs, .pif, .sys, .scr, .hlp, .asp e .reg.",
      },
      {
        parte: "13. Polimórfico e metamórfico",
        termo: "Polimórfico",
        faz: "Também chamado de mutante. Muda de forma a cada infecção para enganar o antivírus: troca a assinatura (o padrão de bits) e mantém as funções.",
        pista: "Cria uma variante nova a cada execução, mudando a rotina de cifrar e a de decifrar. O antivírus o acha com um emulador ou analisando o padrão do corpo do vírus.",
      },
      {
        termo: "Assinatura",
        faz: "Marca que o antivírus usa para reconhecer o vírus: um nome, um comportamento ou o tamanho.",
      },
      {
        termo: "Metamórfico",
        faz: "Reescreve-se por inteiro a cada infecção: muda a assinatura e também as funções, o comportamento e até o tamanho. É ainda mais difícil de detectar.",
        pista: "Polimórfico muda só a forma. Metamórfico muda a forma e o que faz.",
      },
      {
        parte: "14. Stealth e time bomb",
        termo: "Stealth",
        faz: "Também chamado de furtivo. Feito para não ser detectado: sai da memória por um tempo para escapar do antivírus.",
        pista: "Errado dizer que ele não consegue fugir da varredura do antivírus: fugir é justamente o que ele faz.",
      },
      {
        termo: "Time bomb",
        faz: "Bomba-relógio. Depois de infectar, fica escondido, só se copiando, e age numa data ou num momento marcado pelo criador.",
        pista: "Costuma chegar como anexo e se instala quando a pessoa executa o arquivo. Errado dizer que a marca dele é apagar o disco em menos de uma hora.",
      },
      {
        parte: "15. Multipartite, substituição e fileless",
        termo: "Multipartite",
        faz: "Infecta de vários jeitos: começa pela memória e passa para arquivos e para o setor de inicialização.",
      },
      {
        termo: "Vírus de substituição",
        faz: "Altera os dados originais e não guarda cópia. Recuperar os arquivos pode ser impossível.",
      },
      {
        termo: "Fileless",
        faz: "Malware sem arquivo: roda na memória e usa ferramentas legítimas do sistema, sem gravar arquivo no disco. Por isso, é difícil de achar.",
        pista: "Errado ligá-lo ao setor de início do disco: isso é o vírus de boot.",
      },
      {
        parte: "16. Vírus de e-mail",
        termo: "Vírus de e-mail",
        faz: "Chega como anexo, com um texto que convence a pessoa a clicar. Ao rodar, infecta arquivos e manda cópias para os contatos guardados no computador.",
        pista: "Desligue a execução automática de anexos e confira a extensão do arquivo.",
      },
      {
        parte: "17. Worm",
        termo: "Worm",
        faz: "Replica-se sozinho, sem hospedeiro, explorando falhas.",
        pista: "Verme, em português. Manda cópias de si de computador em computador. Não se insere em outros arquivos: ele mesmo é o arquivo. Também pode ser executado direto, mas não é a regra.",
      },
      {
        termo: "Estrago do worm",
        faz: "Consome muitos recursos com tantas cópias: deixa a rede e o computador lentos e pode lotar o disco. Também instala outros malwares, ataca na internet e manda e-mails sem autorização.",
      },
      {
        termo: "Vírus × worm",
        faz: "Vírus precisa de hospedeiro e de alguém que o execute. Worm é completo e autônomo: não precisa de hospedeiro nem de execução explícita e entra sem nenhuma ação do usuário.",
        pista: "Os dois se autorreplicam. Worm não infecta arquivos, não é inofensivo e não é só propaganda.",
      },
      {
        parte: "18. Fases do worm",
        termo: "Quatro fases do worm",
        faz: "Identificação dos alvos (scanning), envio das cópias, ativação das cópias e reinício do processo.",
        pista: "O scanning é o primeiro passo da propagação: procurar outros computadores para infectar.",
      },
      {
        termo: "Envio das cópias",
        faz: "Por e-mail, bate-papo (IRC), mensagens instantâneas, pastas compartilhadas na rede, redes sociais e mídias removíveis.",
      },
      {
        termo: "Ativação das cópias",
        faz: "Logo ao chegar, explorando uma falha de programa em uso; quando a pessoa executa a cópia; ou numa ação da pessoa, como inserir um pendrive.",
      },
      {
        parte: "19. Bot e botnet",
        termo: "Bot e botnet",
        faz: "Bot é a máquina controlada à distância. Botnet é a rede dessas máquinas.",
        pista: "Bot vem de robot (robô); net é rede.",
      },
      {
        termo: "Bot",
        faz: "Programa que se espalha como o worm, explorando falhas, mas tem um canal de comunicação com o invasor para ser controlado à distância (por IRC, servidor web ou rede P2P).",
        pista: "Faz ações repetitivas, passando-se por um ser humano.",
      },
      {
        termo: "Zumbi",
        faz: "Computador infectado por bot, controlado sem o dono saber. Zumbi de spam: vira servidor de e-mail para mandar spam.",
        pista: "Detectou bot? Desconecte o computador da rede o quanto antes.",
      },
      {
        termo: "Botnet",
        faz: "Rede de centenas ou milhares de zumbis. Quanto mais zumbis, mais forte o ataque. O dono pode alugá-la para outros criminosos.",
        pista: "Usos: negação de serviço, espalhar malware (inclusive o próprio bot), coletar dados, mandar spam, esconder a identidade do atacante e minerar criptomoedas.",
      },
      {
        termo: "Como a botnet funciona",
        faz: "O atacante espalha o bot; os zumbis esperam ordens; ele manda os comandos (por P2P ou servidores centrais); os zumbis executam no prazo marcado; e voltam a esperar.",
      },
      {
        parte: "20. Cavalo de troia",
        termo: "Cavalo de troia",
        faz: "Parece um programa útil, mas traz uma função maliciosa escondida.",
        pista: "O nome vem da lenda do cavalo de madeira dado de presente, com soldados escondidos dentro. Em inglês, trojan horse.",
      },
      {
        termo: "Como o trojan entra",
        faz: "Vem como cartão virtual, álbum de fotos, jogo, protetor de tela ou prêmio em janela pop-up. Em geral é um arquivo só e precisa ser executado pela pessoa.",
        pista: "Não se replica sozinho. Abre portas para o computador ser invadido ou vigiado. O invasor também pode alterar programas já instalados para incluir funções maliciosas.",
      },
      {
        termo: "Trojan é vírus?",
        faz: "A banca já tratou o cavalo de troia como tipo de vírus. Em 2024, porém, trocou o gabarito para falso: cavalo de troia é malware que pode conter ou não um vírus.",
        pista: "Pode ser instalado por outros malwares, por links ou por phishing.",
      },
      {
        parte: "21. Tipos de trojan",
        termo: "Downloader e dropper",
        faz: "Downloader: baixa outros malwares da internet. Dropper: instala outros malwares que já vêm dentro do próprio código.",
      },
      {
        termo: "Backdoor, DoS e destrutivo",
        faz: "Backdoor: permite o acesso remoto do atacante. DoS: instala e usa ferramentas de negação de serviço. Destrutivo: apaga arquivos, formata o disco e pode parar o computador.",
      },
      {
        termo: "Clicker e proxy",
        faz: "Clicker: leva a navegação para certos sites, para aumentar acessos ou mostrar propaganda. Proxy: transforma o computador num proxy, para navegação anônima e envio de spam.",
      },
      {
        termo: "Spy e banker",
        faz: "Spy: instala spyware para pegar senhas e números de cartão. Banker: o mesmo, mas focado em dados bancários; liga quando a pessoa entra no banco pela internet.",
      },
      {
        parte: "22. Spyware",
        termo: "Spyware",
        faz: "Software espião: coleta dados da máquina ou da rede e manda a terceiros, sem a pessoa saber.",
        pista: "Pode dar uma falsa impressão de normalidade enquanto rouba senhas.",
      },
      {
        termo: "Uso legítimo e malicioso",
        faz: "Legítimo: instalado pelo dono, ou com o consentimento dele, para ver se alguém usa o computador de forma indevida. Malicioso: invade a privacidade e captura a navegação, contas e senhas.",
      },
      {
        termo: "Instalação e combate",
        faz: "Diferente do vírus, o spyware precisa ser executado de forma explícita. Combate-se com antispyware.",
        pista: "Tipos mais comuns: keylogger, screenlogger e adware.",
      },
      {
        parte: "23. Keylogger e screenlogger",
        termo: "Spyware e keylogger",
        faz: "Espiam o usuário. O keylogger registra o que é teclado.",
      },
      {
        termo: "Keylogger",
        faz: "Captura e guarda as teclas digitadas e manda ao invasor: senhas de e-mail, redes sociais e banco.",
        pista: "Nasceu para suporte técnico e fiscalização; vira malicioso dentro de um malware. Muitas vezes só liga quando a pessoa entra num site de compras ou de banco. Defesa: teclado virtual, clicado com o mouse.",
      },
      {
        termo: "Screenlogger",
        faz: "Guarda a posição do mouse e a imagem da tela, ou da área em volta do clique, a cada clique.",
        pista: "Foi criado para vencer o teclado virtual. Hoje é menos comum, porque o teclado virtual caiu em desuso.",
      },
      {
        parte: "24. Adware",
        termo: "Adware",
        faz: "Spyware feito para mostrar propaganda, em geral em janelas pop-up e avisos no navegador. Deixa o computador lento e a navegação incômoda.",
        pista: "Ad = anúncio. Costuma vir junto na instalação de outro programa: leia cada tela do instalador.",
      },
      {
        termo: "Adware legítimo × malicioso",
        faz: "Legítimo: patrocina um programa ou serviço gratuito. Malicioso: direciona a propaganda conforme a navegação, sem a pessoa saber que é vigiada.",
      },
      {
        parte: "25. Backdoor",
        termo: "Backdoor",
        faz: "Porta dos fundos: garante a volta do invasor ao computador já atacado, sem repetir a invasão, por serviços criados ou alterados para isso.",
        pista: "Abre portas TCP para acesso remoto, quase sempre sem ser notado. Entra por outro malware ou por invasor que explora uma falha. Há backdoor posto pelo próprio fabricante do programa, alegando necessidade administrativa.",
      },
      {
        termo: "Backdoor × bot",
        faz: "Backdoor: inserido por invasor ou outro malware, não se propaga e busca garantir a volta do invasor, escondido. Bot: chega de várias formas, é executado de forma explícita, se propaga e faz ataques coordenados.",
      },
      {
        parte: "26. Rootkit",
        termo: "Rootkit",
        faz: "Conjunto de programas e técnicas para esconder e manter a presença do invasor ou de outro malware.",
        pista: "Serve para manter o acesso privilegiado, e não para obtê-lo. Root é o administrador no Linux: rootkit = kit do administrador.",
      },
      {
        termo: "O que o rootkit faz",
        faz: "Apaga rastros nos logs, instala outros malwares (como backdoor), esconde arquivos, pastas, processos e chaves do registro, procura falhas em outros computadores e captura o tráfego da rede.",
        pista: "Pode substituir executáveis importantes do sistema. Em geral, é formado por um conjunto de executáveis.",
      },
      {
        termo: "Por que é difícil achar",
        faz: "Ele altera o próprio sistema operacional: filtra o que o sistema lê e mostra só os arquivos limpos. Nem o antimalware nem o sistema o enxergam.",
        pista: "Mesmo removido, o sistema não volta ao original: em geral, é preciso formatar. Dá ao criminoso poder total de administrador.",
      },
      {
        termo: "Modo usuário e modo kernel",
        faz: "Usuário: instala-se nos aplicativos. Kernel: instala-se no núcleo do sistema. Quanto mais perto do hardware, mais poder e mais difícil de detectar.",
      },
      {
        termo: "Backdoor e rootkit",
        faz: "Backdoor permite a volta do invasor. Rootkit esconde e mantém a presença dele.",
        pista: "Chegam e se instalam de forma parecida, mas o rootkit é mais avançado: esconde o invasor, apaga provas e atinge o núcleo do sistema.",
      },
      {
        parte: "27. Tabela comparativa",
        termo: "Quem se propaga",
        faz: "Vírus (em arquivos), worm e bot (sozinhos, pela rede e por e-mail). O ransomware também se espalha. Trojan, spyware, backdoor e rootkit não se propagam.",
      },
      {
        termo: "Como cada um chega",
        faz: "Sozinho pela rede: só worm e bot. Por e-mail, sites, compartilhamento, pendrive, redes sociais e mensagens: vírus, worm, bot, trojan e spyware. Inserido por invasor ou por outro malware: todos, menos o vírus.",
      },
      {
        termo: "Como se instala",
        faz: "Vírus: execução do arquivo infectado. Worm, bot, trojan e spyware: execução do próprio código. Backdoor e rootkit: execução de outro malware. Worm, bot, backdoor e rootkit também entram explorando falhas.",
      },
      {
        termo: "O que cada um faz",
        faz: "Consomem muitos recursos e atacam na internet: worm e bot. Furtam dados: bot, trojan e spyware. Garantem a volta do invasor: backdoor e rootkit. Manda spam e phishing: bot. Instalam outros malwares: worm, bot, trojan e rootkit.",
        pista: "Apagam ou alteram arquivos: vírus, trojan e rootkit. Tentam ficar escondidos: vírus, spyware, backdoor e rootkit.",
      },
      {
        parte: "28. Ransomware",
        termo: "Ransomware",
        faz: "Cifra ou bloqueia os dados e cobra resgate.",
        pista: "Ransom = resgate. É uma extorsão virtual. O pagamento costuma ser pedido em criptomoeda, para não ser rastreado, e não garante a volta dos dados.",
      },
      {
        termo: "Locker e crypto",
        faz: "Locker: impede o acesso ao aparelho. Crypto: deixa usar o aparelho, mas impede o acesso aos dados, cifrando-os; também procura e cifra outros discos ligados, no próprio computador ou na rede.",
        pista: "Doxware ou leakware ameaça publicar os dados. Scareware assusta com falsos alertas para a pessoa pagar ou instalar algo.",
      },
      {
        termo: "Como o ransomware se espalha",
        faz: "Por e-mail com anexo ou link, ou explorando falhas de sistemas sem atualização.",
        pista: "A banca já deu certo para .docx e .xlsx como vetor de ransomware, mesmo sendo formatos sem macro.",
      },
      {
        termo: "Como se proteger",
        faz: "Backup atualizado é a única garantia de recuperar os dados. Também: sistema e programas atualizados, antivírus e cuidado com links e anexos.",
        pista: "Quebrar a cifra por força bruta não é a solução mais eficaz: o backup é.",
      },
      {
        parte: "29. Sniffer",
        termo: "Sniffer",
        faz: "Farejador: captura os pacotes que passam pela rede e procura senhas, e-mails, sites visitados e números de cartão.",
        pista: "Em regra é legítimo: administradores o usam para achar problemas, medir o desempenho e vigiar ataques. Empresas podem usá-lo.",
      },
      {
        termo: "Modo promíscuo",
        faz: "É quando o atacante usa o sniffer para capturar tudo que passa. Só lê o que trafega sem criptografia; o que vai cifrado só serve se ele conseguir decifrar.",
        pista: "Atacantes o põem em redes Wi-Fi abertas, como em cafés, hotéis e aeroportos.",
      },
      {
        termo: "Sniffer × spyware",
        faz: "Sniffer pode ser legítimo e pode ficar em qualquer máquina da rede local. Spyware em geral é malicioso e precisa estar na máquina vigiada.",
      },
      {
        parte: "30. Bomba lógica",
        termo: "Bomba lógica",
        faz: "Código posto, em geral, por um usuário autorizado, como um administrador, e programado para causar dano quando acontecer um evento.",
        pista: "Exemplo: apagar arquivos da empresa se o nome do funcionário sumir da folha de pagamento, sinal de demissão. Outro: um programa que só funciona se o programador o alimentar com uma senha todo dia.",
      },
      {
        termo: "Disparo positivo e negativo",
        faz: "Positivo: a carga fica parada até o evento acontecer. Negativo: a carga é ativada, a não ser que o evento aconteça.",
      },
      {
        termo: "Bomba lógica × time bomb",
        faz: "Bomba lógica pode estar em qualquer tipo de malware. Time bomb é só de vírus.",
        pista: "Errado dizer que a bomba lógica manda muitos pedidos para derrubar o sistema: isso é DDoS.",
      },
      {
        parte: "31. Exploit",
        termo: "Exploit",
        faz: "Programa feito para explorar uma falha conhecida de um sistema, permitindo invadir sem conhecimento avançado.",
        pista: "Costuma deixar o sistema instável para baixar a segurança e então roubar dados, abrir acessos bloqueados ou espalhar vírus. Falha ainda sem correção do fabricante se chama dia zero (zero-day).",
      },
      {
        parte: "32. Hijacker",
        termo: "Hijacker",
        faz: "Sequestrador do navegador: muda a página inicial e a de busca, abre páginas sozinho, redireciona sites e insere botões ou janelas pop-up.",
        pista: "Costuma alterar o registro do sistema. Quem o criou ganha por clique nas páginas abertas. Vem escondido em programas gratuitos e é difícil de remover.",
      },
      {
        parte: "33. Engenharia social",
        termo: "Engenharia social",
        faz: "Convencer alguém a fazer algo ou a entregar informação, explorando confiança, ingenuidade, ganância, vaidade ou boa vontade.",
        pista: "Explora o fator humano, e não o técnico: a forma mais fácil de descobrir uma senha é pedir. Usa telefone, e-mail e bate-papo. Phishing é um exemplo comum.",
      },
      {
        termo: "Exemplo clássico",
        faz: "Alguém liga dizendo ser do suporte do provedor e pede a senha para “consertar” a conexão.",
        pista: "Não revele dado sigiloso por telefone sem confirmar quem é. Ligue você para o provedor e avise.",
      },
      {
        termo: "Termos vizinhos",
        faz: "Dumpster diving: vasculhar o lixo atrás de informação. Informações livres: dados públicos achados na internet sem invadir nada. Varredura de vulnerabilidades: técnica de rede, e não engenharia social.",
      },
      {
        parte: "34. Força bruta",
        termo: "Força bruta",
        faz: "Adivinhar usuário e senha por tentativa e erro, para agir em nome da pessoa, com os mesmos privilégios dela.",
        pista: "Qualquer serviço acessível pela internet com usuário e senha pode ser alvo. Pode ser manual, mas em geral usa ferramentas prontas.",
      },
      {
        termo: "Em que se baseia",
        faz: "Dicionários de vários idiomas, listas de palavras comuns, trocas óbvias (a por @, o por 0), sequências como 123456 e qwerty e dados pessoais, como nome e datas.",
      },
      {
        termo: "Efeitos colaterais",
        faz: "Mesmo sem acertar a senha, a conta pode ser bloqueada pelas tentativas erradas. Muitas tentativas em pouco tempo podem virar negação de serviço.",
      },
      {
        parte: "35. DoS e DDoS",
        termo: "DoS e DDoS",
        faz: "Tiram um serviço do ar com excesso de pedidos. No DDoS, várias máquinas atacam juntas.",
        pista: "Denial of Service = negação de serviço. O D a mais é de distribuído.",
      },
      {
        termo: "Objetivo",
        faz: "Esgotar recursos e deixar o serviço indisponível. Não invade, não rouba e não altera dados: ao fim, o serviço volta sem vazamento.",
        pista: "Fere a disponibilidade.",
      },
      {
        termo: "Como se faz",
        faz: "Mandando pedidos demais (gasta processamento, memória, conexões e disco), gerando tráfego que ocupa toda a banda ou explorando uma falha que derruba o serviço.",
        pista: "A maioria das máquinas atacantes participa sem saber: está com worm ou faz parte de botnet. Ping da morte e SYN flooding são formas de negação de serviço.",
      },
      {
        parte: "36. Spoofing",
        termo: "Spoofing",
        faz: "Falsificação ou mascaramento: fingir ser outra origem. Há IP, e-mail, ARP, MAC e DNS spoofing.",
      },
      {
        termo: "IP spoofing",
        faz: "Forja o endereço IP de origem dos pacotes para se passar por um usuário autorizado. Funciona quando a rede identifica o usuário pelo IP.",
        pista: "Permite causar dano na rede sem ser descoberto com facilidade.",
      },
      {
        termo: "E-mail spoofing",
        faz: "Altera campos do cabeçalho para parecer que o e-mail veio de outra origem. É possível por causa do SMTP.",
        pista: "Usado para espalhar malware, spam e phishing. Sinais de que seu endereço foi usado: respostas e devoluções de e-mails que você não mandou.",
      },
      {
        parte: "37. Phishing",
        termo: "Phishing",
        faz: "Fraude que junta técnica e engenharia social para roubar dados pessoais e financeiros. Exemplo: e-mail com link para página clonada ou para arquivo malicioso.",
        pista: "Também chamado de phishing scam. É um golpe, e não um tipo de malware.",
      },
      {
        termo: "Como a mensagem engana",
        faz: "Finge vir de banco, empresa ou site conhecido, ou atrai por curiosidade, caridade ou ganho. Ameaça com cancelamento ou nome sujo e pede dados por página falsa, formulário ou programa.",
        pista: "Aproveita campanhas, serviços, pessoas e assuntos do momento.",
      },
      {
        termo: "Situações típicas",
        faz: "Página falsa de loja, banco, rede social ou companhia aérea; mensagem com formulário; link para baixar malware; pedido de recadastramento do e-mail da escola ou do trabalho.",
      },
      {
        termo: "Como se prevenir",
        faz: "Desconfie de quem pede dados ou ameaça; passe o mouse sobre o link para ver o endereço real; use antimalware, firewall e filtro antiphishing; confira a conexão segura e o certificado; procure o aviso no site oficial.",
        pista: "Não confie só porque conhece o remetente: o endereço pode ser falso.",
      },
      {
        parte: "38. Spear phishing e smishing",
        termo: "Spear phishing",
        faz: "Phishing dirigido a uma pessoa, organização ou empresa escolhida, e não a alvos aleatórios. Além de roubar dados, pode tentar instalar malware.",
      },
      {
        termo: "Smishing",
        faz: "Phishing por SMS (SMS + phishing). Mensagem com link ou número para ligar, em tom de urgência, fingindo ser banco, cartão ou órgão público.",
        pista: "Não é vírus de celular. Pode induzir a baixar aplicativo com malware. Nunca responda com dados; confirme direto com a empresa.",
      },
      {
        parte: "39. Pharming",
        termo: "Phishing e pharming",
        faz: "Phishing engana com mensagem ou página falsa. Pharming corrompe o DNS.",
      },
      {
        termo: "Pharming",
        faz: "Tipo de phishing que envenena o cache de DNS e leva a pessoa, sem ela perceber, a um site falso, mesmo digitando o endereço certo.",
        pista: "O DNS traduz nomes em IPs. Exemplo: digita exemplo.com.br e cai em exemplo.net.br. DNS spoofing (ou poisoning) envenena o servidor DNS do provedor e atinge muita gente.",
      },
      {
        termo: "Formas de redirecionar",
        faz: "Atacando o servidor DNS do provedor, por malware que muda o DNS do computador ou por invasor que mexe no DNS do computador ou do modem.",
      },
      {
        termo: "Prevenção do pharming",
        faz: "Desconfie se for levado a outro site que tenta baixar algo; exija conexão segura em lojas e bancos; confira se o certificado é do site verdadeiro.",
      },
      {
        parte: "40. Hoax",
        termo: "Hoax",
        faz: "Boato: mensagem alarmante ou falsa que diz vir de empresa ou órgão importante. Corrente e pirâmide financeira são exemplos.",
        pista: "Espalha-se pela boa vontade de quem repassa sem conferir. Confira a origem, mesmo de remetente conhecido.",
      },
      {
        termo: "Estragos do hoax",
        faz: "Pode trazer malware, espalhar desinformação, lotar caixas de e-mail e servidores, gastar banda, manchar a reputação de quem é citado e de quem repassa e mandar fazer ações danosas.",
        pista: "Mensagem que pede dados bancários é phishing, e não hoax.",
      },
      {
        parte: "41. Man in the middle",
        termo: "Man in the middle",
        faz: "Homem do meio: o atacante fica entre duas partes e intercepta, registra e pode alterar ou bloquear o que elas trocam, sem que percebam.",
        pista: "Cada um pensa falar direto com o outro, mas fala com o atacante.",
      },
      {
        parte: "42. Defacement",
        termo: "Defacement",
        faz: "Desfiguração ou pichação: alterar o conteúdo de um site, em geral a página principal. O autor é o defacer.",
        pista: "Formas: explorar falha da linguagem ou dos pacotes da aplicação web, invadir o servidor, explorar erros da aplicação ou furtar a senha da administração.",
      },
      {
        parte: "43. SQL Injection",
        termo: "SQL Injection",
        faz: "Inserir comandos SQL num campo de formulário ou na URL para manipular o banco de dados. Exemplo: digitar OR 1=1, que é sempre verdadeiro, e ver todos os registros.",
        pista: "SQL é a linguagem dos bancos de dados relacionais. O invasor pode ver, mudar ou apagar dados.",
      },
      {
        termo: "Como evitar",
        faz: "Validar e limpar (sanitizar) as entradas do usuário: é a principal defesa. Também: consultas parametrizadas, software atualizado, testes e menor privilégio no acesso ao banco.",
      },
      {
        parte: "44. Furto de identidade",
        termo: "Furto de identidade",
        faz: "Alguém se passa por outra pessoa para obter vantagem: abre conta ou empresa no nome dela, cria perfil falso ou manda e-mail como se fosse ela.",
        pista: "Pode ser crime de falsa identidade. Quanto mais dados você expõe, mais fácil. Prevenção: proteger os dados e as senhas.",
      },
      {
        termo: "Sinais de alerta",
        faz: "Problemas com órgãos de crédito, e-mails devolvidos que você não mandou, acessos à conta em horários ou lugares estranhos, compras desconhecidas e cobranças de contas que não são suas.",
      },
      {
        parte: "45. Fraude de antecipação",
        termo: "Fraude de antecipação de recursos",
        faz: "O golpista pede dados ou um pagamento adiantado, prometendo um benefício futuro que não existe.",
      },
      {
        termo: "Variações",
        faz: "Intermediário numa transferência de dinheiro (na prova, leva o nome de um país africano), loteria internacional, crédito fácil, oferta de emprego, doação de animais e falso romance com alguém de outro país que pede dinheiro para a viagem.",
      },
      {
        termo: "Como reconhecer",
        faz: "Promessa de muito dinheiro, pedido de sigilo e de pressa, “urgente” ou “confidencial” no assunto e erros de português.",
        pista: "“Quando a esmola é demais, o santo desconfia.” Nunca responda: isso confirma que o e-mail existe.",
      },
      {
        parte: "46. Outras ferramentas",
        termo: "Log",
        faz: "Registro das atividades, gerado por programas e serviços. Fica em arquivos, na memória ou em bancos de dados.",
      },
      {
        termo: "Scan de vulnerabilidades",
        faz: "Varredura da rede para achar computadores ativos e descobrir que serviços e programas eles têm, ligando falhas a eles.",
        pista: "Errado chamar o log de scan.",
      },
      {
        termo: "Captcha",
        faz: "Imagem com letras ou números que o usuário digita para provar que é humano. Barra programas automáticos.",
      },
      {
        termo: "Honeypot",
        faz: "Isca: sistema preparado para atrair atacantes e estudar o que eles fazem.",
      },
    ],
    cuidado:
      "Vírus precisa de hospedeiro. Worm não precisa. Essa é a diferença que mais cai. Outras pegadinhas: worm, bot e ransomware se propagam; trojan, spyware, backdoor e rootkit não; o rootkit mantém o acesso, e não o obtém; o polimórfico muda só a forma, e o metamórfico muda também o que faz; a bomba lógica cabe em qualquer malware, e o time bomb é só de vírus; sniffer pode ser legítimo; smishing é golpe por SMS, e não vírus de celular; pharming corrompe o DNS; DoS não rouba dados; contra ransomware, a defesa certa é o backup.",
  },
  questoes: [
    {
      topico: "Vírus e worm",
      subassunto: "Propagação sem hospedeiro",
      dificuldade: 5,
      raciocinio: "Sem arquivo hospedeiro e sem ação do usuário: worm.",
      enunciado:
        "Um programa malicioso se espalhou pela rede de um órgão explorando uma falha do sistema, sem estar anexado a arquivo e sem que ninguém o executasse. Trata-se de",
      alternativas: [
        "worm, que se replica sozinho e explora falhas na rede do órgão",
        "vírus de macro, que depende de um documento aberto pelo usuário",
        "vírus de boot, que age no setor de carga antes do sistema",
        "cavalo de troia, que precisa ser instalado pelo próprio usuário",
        "keylogger, que se propaga pelo registro das teclas digitadas",
      ],
      correta: 0,
      explicacao: "O worm se replica sozinho, não precisa de hospedeiro e explora vulnerabilidades.",
      explicacaoErradas:
        "“vírus de macro” e “vírus de boot” dependem de hospedeiro. “cavalo de troia” depende de o usuário instalar. “keylogger” registra teclas e não se propaga dessa forma.",
      pegadinha: "Chamar tudo de vírus. O enunciado afasta o hospedeiro e a execução.",
      conhecimento: "Worm consome recursos da rede ao se espalhar.",
    },
    {
      topico: "Códigos maliciosos",
      subassunto: "Ransomware",
      dificuldade: 4,
      raciocinio: "Dados presos e pedido de pagamento.",
      enunciado:
        "Os arquivos de um posto foram cifrados, e uma mensagem na tela exige pagamento para devolver o acesso. Esse ataque é típico de",
      alternativas: [
        "spyware, que cifra os dados para ler o conteúdo depois",
        "phishing, que bloqueia arquivos sem nenhuma ação da vítima",
        "rootkit, que cobra para manter a máquina oculta na rede",
        "hoax, que cifra os arquivos por meio de um boato por e-mail",
        "ransomware, que sequestra os dados e cobra por um resgate",
      ],
      correta: 4,
      explicacao: "O ransomware cifra ou bloqueia os dados e exige pagamento.",
      explicacaoErradas:
        "“spyware” espia, sem sequestrar os dados. “phishing” engana a vítima para obter dados. “rootkit” esconde o invasor. “hoax” é boato.",
      pegadinha: "Achar que pagar garante a volta dos dados. Não há essa garantia.",
      conhecimento: "A melhor defesa é ter cópia de segurança fora da máquina.",
    },
    {
      topico: "Golpes",
      subassunto: "Phishing e pharming",
      dificuldade: 5,
      raciocinio: "Endereço digitado certo e página falsa: o problema está no DNS.",
      enunciado:
        "Um agente digitou corretamente o endereço do banco, mas foi levado a uma página falsa, porque a resolução de nomes tinha sido adulterada. Esse golpe é o",
      alternativas: [
        "phishing, que depende de um link falso enviado à vítima",
        "pharming, que corrompe a resolução de nomes no DNS",
        "hoax, que espalha um boato sem redirecionar o usuário",
        "defacement, que muda a aparência da página verdadeira",
        "força bruta, que testa senhas até acertar a do usuário",
      ],
      correta: 1,
      explicacao: "No pharming, o nome certo leva a um endereço falso, porque o DNS foi corrompido.",
      explicacaoErradas:
        "“phishing” depende de a vítima cair em mensagem ou link. “hoax” é boato. “defacement” altera o site verdadeiro. “força bruta” testa senhas.",
      pegadinha: "Marcar phishing por ver uma página falsa. Aqui, a vítima digitou o endereço certo.",
      conhecimento: "Phishing engana a pessoa. Pharming engana a resolução de nomes.",
    },
    {
      topico: "Códigos maliciosos",
      subassunto: "Rootkit",
      dificuldade: 5,
      raciocinio: "A função central é esconder e continuar presente.",
      enunciado:
        "Depois de invadir um servidor, um atacante instalou um conjunto de programas para esconder seus processos e seguir presente na máquina sem ser notado. Esse conjunto é um",
      alternativas: [
        "exploit, que serve para esconder os processos após a invasão",
        "hoax, que mantém o invasor presente por meio de boatos",
        "adware, que apaga os registros do invasor e mostra anúncios",
        "rootkit, que esconde a presença e assegura o acesso à máquina",
        "keylogger, que oculta os arquivos e registra o que foi teclado",
      ],
      correta: 3,
      explicacao: "O rootkit reúne técnicas para esconder a presença do invasor e assegurar que ela continue.",
      explicacaoErradas:
        "“exploit” aproveita uma falha para entrar. “hoax” é boato. “adware” mostra anúncios. “keylogger” registra teclas.",
      pegadinha: "Trocar rootkit por exploit. Um age depois da invasão, o outro permite entrar.",
      conhecimento: "Exploit abre caminho. Rootkit se esconde. Backdoor garante a volta.",
    },
    {
      topico: "Tipos de vírus",
      subassunto: "Vírus de boot",
      dificuldade: 5,
      raciocinio: "Formatação rápida não reescreve todo o dispositivo.",
      enunciado: "Um pendrive com vírus de boot passou por formatação rápida. Sobre essa situação, é correto afirmar que",
      alternativas: [
        "a formatação rápida não garante a remoção do vírus",
        "o vírus saiu, pois toda formatação limpa o setor de carga",
        "o vírus só age depois que o sistema termina de carregar",
        "esse vírus só infecta documentos com macros do Office",
        "o pendrive não carrega vírus, pois só guarda arquivos",
      ],
      correta: 0,
      explicacao: "O vírus de boot fica no setor de carga, e a formatação rápida não garante a limpeza dele.",
      explicacaoErradas:
        "“toda formatação limpa” erra: a rápida não garante isso. “depois que o sistema termina de carregar” inverte: ele age antes. “documentos com macros” descreve outro tipo. “só guarda arquivos” erra: o pendrive também pode levar vírus.",
      pegadinha: "Confiar na formatação rápida como limpeza completa.",
      conhecimento: "O vírus de boot age antes do sistema operacional.",
    },
    {
      topico: "Tipos de vírus",
      subassunto: "Vírus polimórfico",
      dificuldade: 4,
      raciocinio: "Forma muda, função fica.",
      enunciado:
        "Um vírus altera sua forma a cada infecção, mas mantém a mesma função, o que dificulta a detecção por assinatura. Esse vírus é",
      alternativas: [
        "de macro, que depende de um documento do Office aberto",
        "polimórfico, que muda de forma e mantém a sua função",
        "de boot, que se instala apenas no setor de carga do disco",
        "time bomb, que fica latente até uma data programada",
        "stealth, que se remove da memória por um período curto",
      ],
      correta: 1,
      explicacao: "O vírus polimórfico muda de forma a cada infecção e conserva a mesma função.",
      explicacaoErradas:
        "“de macro” e “de boot” são definidos pelo lugar em que agem. “time bomb” espera uma data. “stealth” tenta se esconder da detecção de outro modo.",
      pegadinha: "Marcar stealth porque o vírus é difícil de achar. A pista é a mudança de forma.",
      conhecimento: "Quem muda de forma exige mais do que comparar assinaturas.",
    },
    {
      topico: "Ataques",
      subassunto: "Botnet e DDoS",
      dificuldade: 5,
      raciocinio: "Muitas máquinas sob comando e um serviço derrubado.",
      enunciado:
        "Milhares de computadores infectados, sob o comando de um atacante, enviam pedidos ao mesmo tempo e derrubam um portal de multas. Esse cenário reúne",
      alternativas: [
        "spyware e hoax, pois a queda vem de um boato na rede",
        "phishing e adware, pois a queda vem de anúncios falsos",
        "keylogger e DoS, pois uma só máquina envia os pedidos",
        "rootkit e pharming, pois o site foi levado a outro DNS",
        "botnet e DDoS, pois várias máquinas atacam em grupo",
      ],
      correta: 4,
      explicacao: "A botnet é a rede de máquinas controladas. O DDoS é o ataque distribuído que tira o serviço do ar.",
      explicacaoErradas:
        "“spyware e hoax” e “phishing e adware” não derrubam serviços por excesso de pedidos. “keylogger e DoS” fala em uma só máquina, contra o enunciado. “rootkit e pharming” não tratam de sobrecarga.",
      pegadinha: "Marcar DoS sem notar que há muitas máquinas.",
      conhecimento: "Esse ataque atinge a disponibilidade.",
    },
  ],
};

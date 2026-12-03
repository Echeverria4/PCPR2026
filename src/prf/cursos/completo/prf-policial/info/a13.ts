import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-13",
  resumo: {
    ideia:
      "O antimalware procura e remove ameaças. O firewall controla o tráfego entre redes. Um não substitui o outro. Primeiro vêm as ferramentas que caçam malware (antivírus e suas gerações, antispam e antispyware); depois, o firewall e seus tipos. São 36 blocos: o que é antimalware; diferenças entre programas; cuidados na escolha; antivírus: o que faz; quarentena e falso positivo; antivírus do Windows; por que não usar dois; métodos de detecção; 1ª geração: assinatura; sandbox; 2ª geração: heurística; 3ª geração: interceptação; 4ª geração: proteção completa; NGAV; EDR, NIST e proxy web; antispam; antispyware; pegadinhas de antivírus; firewall: definição; onde fica; firewall × antivírus; modos e listas; ACL e técnicas de controle; funções auxiliares; firewall pessoal; firewall e worm; portas; filtro de pacotes; filtro de estado (stateful); proxy; cache, controle e anonimato; proxy × VPN, híbrido e WAF; NGFW; UTM; IDS e IPS; pegadinhas de firewall.",
    itens: [
      {
        parte: "1. O que é antimalware",
        termo: "Ferramenta antimalware",
        faz: "Procura detectar e depois anular ou remover códigos maliciosos do computador. Exemplos: antivírus, antispyware, antirootkit e antitrojan.",
        pista: "Nasceram para tratar só de vírus. Com o tempo, juntaram as funções uns dos outros, e alguns caíram em desuso. Na prática, a divisão não é clara: muitas ameaças misturam tipos, e cada fabricante define vírus, trojan e spyware do seu jeito.",
      },
      {
        termo: "Antivírus, o mais amplo",
        faz: "Começou só contra vírus e foi juntando as funções de antispyware e antitrojan. Hoje funciona quase como uma suíte completa de segurança.",
      },
      {
        termo: "Nenhum é infalível",
        faz: "A eficácia depende de atualização constante, de uma boa detecção e do comportamento do próprio usuário.",
      },
      {
        parte: "2. Diferenças entre programas",
        termo: "Quatro diferenças entre antimalwares",
        faz: "Método de detecção, forma de obtenção, forma de execução e funcionalidades.",
      },
      {
        termo: "Forma de obtenção",
        faz: "Gratuito, experimental ou pago. A versão gratuita costuma ter o básico; a paga traz funções extras e suporte.",
      },
      {
        termo: "Forma de execução",
        faz: "Instalado no computador; executado sob demanda pelo navegador; ou online, enviado para rodar em servidores remotos.",
      },
      {
        termo: "Funcionalidades extras",
        faz: "Além de detectar, anular e remover, pode trazer disco de emergência e firewall pessoal.",
      },
      {
        parte: "3. Cuidados na escolha",
        termo: "Escolher pelo uso",
        faz: "Pense em como você usa o computador. Preço não mede eficiência: há gratuitos melhores que alguns pagos. Pesquise e teste antes.",
      },
      {
        termo: "Tenha um instalado",
        faz: "Programas online ajudam, mas têm menos funções. Use-os quando suspeitar que o antimalware local foi desligado ou comprometido, ou para uma segunda opinião.",
      },
      {
        termo: "Configure a verificação",
        faz: "Toda extensão de arquivo, anexos de e-mail, arquivos da internet, discos e unidades removíveis (pendrive, CD, DVD e disco externo), tudo de forma automática.",
      },
      {
        termo: "Mantenha tudo atualizado",
        faz: "O arquivo de assinaturas, de forma automática e de preferência todo dia, e o próprio programa, na versão mais recente.",
        pista: "A atualização serve, principalmente, para reconhecer vírus e problemas mais recentes. Versão antiga continua funcionando, mas não reconhece o que é novo. Visitar o site do fabricante não substitui a atualização. Desligar a proteção em tempo real aumenta o risco.",
      },
      {
        termo: "Disco de emergência",
        faz: "Crie um e use quando desconfiar que o antimalware foi desligado ou comprometido, ou quando o computador agir de forma estranha.",
      },
      {
        parte: "4. Antivírus: o que faz",
        termo: "Antivírus",
        faz: "Detecta, previne e remove programas maliciosos. Protege contra vírus, worms, trojans e ransomware, verificando arquivos e e-mails e bloqueando atividades nocivas.",
        pista: "Apesar do nome, o antivírus moderno remove vários tipos de malware, inclusive spyware, e detecta até worms, se a assinatura for conhecida.",
      },
      {
        termo: "Antivírus também previne",
        faz: "Avisa quando um conteúdo não é confiável e vigia o sistema em tempo real. Errado dizer que a prevenção não faz parte das funções dele.",
      },
      {
        termo: "Três fases do antivírus",
        faz: "Detecção: percebe a infecção e localiza o vírus. Identificação: descobre qual vírus é. Remoção: tira todos os traços e devolve o programa ao estado original.",
      },
      {
        termo: "Função principal do antivírus",
        faz: "Verificar arquivos em busca de código malicioso.",
        pista: "Controlar o tráfego é do firewall; separar spam é do antispam; barrar janelas é do bloqueador de pop-up; backup não é função dele. Lixeira e Limpeza de Disco não protegem contra malware.",
      },
      {
        termo: "Anexos e downloads",
        faz: "Arquivo recebido por e-mail, mesmo em formato comum como PDF, pode trazer malware. O antivírus examina o que chega antes de abrir.",
      },
      {
        parte: "5. Quarentena e falso positivo",
        termo: "Quarentena",
        faz: "Área isolada, geralmente criptografada, onde o antivírus guarda arquivos suspeitos ou malware já reconhecido. Ali eles não rodam, nem por acidente.",
        pista: "Não é a Lixeira. Se era alarme falso, o arquivo pode ser restaurado depois.",
      },
      {
        termo: "Falso positivo",
        faz: "Quando o antivírus acusa como ameaça um arquivo legítimo, às vezes importante para o sistema. Por isso, ele pode isolar em vez de apagar.",
      },
      {
        termo: "Falso negativo",
        faz: "O contrário: uma ameaça real que passa sem alerta.",
      },
      {
        parte: "6. Antivírus do Windows",
        termo: "Antivírus nativo do Windows",
        faz: "É o Windows Defender. Antivírus de outros fabricantes não vêm de fábrica no sistema.",
      },
      {
        termo: "Defender em cada versão",
        faz: "No Windows 7, era só antispyware. No 8 e no 8.1, virou antimalware. No 10, foi unido ao Windows Defender Firewall e passou a fazer papel de antimalware e de firewall.",
      },
      {
        termo: "Antivírus do mercado",
        faz: "Há vários, gratuitos e pagos. Muitos somam firewall, VPN, controle parental, gerenciador de senhas e proteção contra ransomware. Não é preciso decorar marcas.",
      },
      {
        parte: "7. Por que não usar dois",
        termo: "Dois antimalwares ao mesmo tempo",
        faz: "Não se recomenda. Usar dois juntos diminui a segurança em vez de aumentá-la.",
        pista: "Cai muito.",
      },
      {
        termo: "Quatro motivos",
        faz: "Conflito: os dois mexem nos mesmos arquivos, e o sistema trava ou fica instável. Concorrência: os dois varrem em tempo real e deixam tudo lento. Desacordo: bases diferentes geram falsos positivos e falsos negativos. Recursos: gastam mais memória, processador e disco.",
      },
      {
        termo: "Segunda opinião",
        faz: "Use um antimalware sob demanda, sem proteção residente, de forma pontual e manual, sem atrapalhar o principal.",
      },
      {
        parte: "8. Métodos de detecção",
        termo: "Detecção por assinatura",
        faz: "Compara os arquivos com uma base de ameaças conhecidas. Precisa de atualização.",
        pista: "Usa uma lista de assinaturas à procura de padrões. Essa base é criada e mantida pelo próprio antivírus.",
      },
      {
        termo: "Detecção heurística",
        faz: "Analisa a estrutura e as características do código. Alcança ameaças ainda desconhecidas.",
        pista: "Baseia-se nas estruturas, instruções e características do código. Vale para antivírus, antirootkit e antispyware.",
      },
      {
        termo: "Detecção por comportamento",
        faz: "Observa o que o programa faz enquanto roda.",
      },
      {
        termo: "Escaneamento de vírus conhecidos",
        faz: "De modo geral, o antivírus localiza o vírus por essa técnica, entre outras. Certo.",
      },
      {
        termo: "Sem assinatura não está perdido",
        faz: "Há antivírus que analisam o comportamento e não precisam conhecer a assinatura. E sempre é possível isolar o vírus.",
      },
      {
        termo: "Quatro gerações",
        faz: "1ª: assinatura. 2ª: heurística. 3ª: interceptação de atividades. 4ª: proteção completa.",
        pista: "Surgem milhares de vírus novos por dia, e os antivírus evoluem junto com eles.",
      },
      {
        parte: "9. 1ª geração: assinatura",
        termo: "Antivírus de 1ª geração",
        faz: "Compara os arquivos com um banco de assinaturas: pequenos trechos de código típicos de cada vírus. Funciona como uma lista negra de códigos.",
        pista: "Surgiu nos anos 1980, quando os vírus andavam em disquetes e redes locais.",
      },
      {
        termo: "Fraqueza da assinatura",
        faz: "Basta o criador mudar um pouco o código (trocar a ordem das instruções ou pôr dados inúteis) para o antivírus não reconhecer. É bom para apagar incêndio e ruim para prevenir.",
        pista: "O vírus polimórfico muda a assinatura a cada infecção. Por isso, atualizar sempre é o que permite pegar as variantes.",
      },
      {
        termo: "Vantagens da 1ª geração",
        faz: "Alta precisão contra o que já é conhecido, quase nenhum falso positivo, varredura rápida e leve e fácil de implantar.",
      },
      {
        termo: "Desvantagens da 1ª geração",
        faz: "Não pega ameaça nova (ataque de dia zero), precisa baixar assinaturas sempre, fica quase inútil se desatualizado e não analisa o comportamento.",
      },
      {
        termo: "Assinatura hoje",
        faz: "Ainda faz parte dos antivírus, mas sozinha não basta. Junta-se a heurística, comportamento, inteligência artificial e sandbox.",
      },
      {
        parte: "10. Sandbox",
        termo: "Sandbox",
        faz: "Caixa de areia: ambiente isolado e controlado para rodar programa ou arquivo suspeito sem risco para o sistema real.",
        pista: "Lá dentro, o programa não altera arquivos sensíveis, não fala livremente com a internet nem instala nada. Serve para testar software: certo.",
      },
      {
        termo: "Onde a sandbox é usada",
        faz: "Em laboratórios de análise de malware, em antivírus avançados e na checagem de anexos e downloads: o arquivo roda isolado e só depois é liberado, ou não.",
        pista: "Útil contra ransomware e malware polimórfico, que escapam da assinatura.",
      },
      {
        parte: "11. 2ª geração: heurística",
        termo: "Antivírus de 2ª geração",
        faz: "Usa a heurística: analisa a estrutura, as instruções e as características do código para achar ameaças novas ou desconhecidas, sem precisar de assinatura exata.",
        pista: "Antivírus de segunda geração usam heurística: certo. Errado dizer que a heurística só detecta vírus já conhecidos.",
      },
      {
        termo: "Pontuação heurística",
        faz: "Cada ação suspeita ganha pontos. Passou do limite, o arquivo é tratado como perigoso. Ex.: um laço de criptografia típico de vírus polimórfico.",
      },
      {
        termo: "Heurística e comportamento",
        faz: "Questões também chamam de heurística a detecção pelo comportamento anômalo do programa. Aceite.",
        pista: "Heurística é achar malware sem ter vacina específica para ele. A palavra vem do grego e quer dizer descobrir.",
      },
      {
        termo: "Vantagens da 2ª geração",
        faz: "Pega malware novo e versões modificadas de vírus antigos, inclusive polimórficos. Protege antes da catalogação e responde mais rápido.",
      },
      {
        termo: "Desvantagens da 2ª geração",
        faz: "Pode dar falso positivo, a análise dinâmica pesa no sistema e, por ser uma estimativa, nem sempre acerta.",
      },
      {
        parte: "12. 3ª geração: interceptação",
        termo: "Antivírus de 3ª geração",
        faz: "Interceptação de atividades: vigia em tempo real os programas em execução e intercepta as chamadas sensíveis ao sistema.",
      },
      {
        termo: "O que a 3ª geração vigia",
        faz: "Criar, mudar ou apagar arquivos do sistema; mexer no registro do Windows; conectar a servidores externos; rodar processos ocultos; tentar se copiar ou acessar dados sem permissão.",
      },
      {
        termo: "Como a 3ª geração reage",
        faz: "Corta a execução na hora: bloqueia o processo, manda o arquivo para a quarentena ou pergunta ao usuário. Ex.: um programa que começa a criptografar dezenas de arquivos é parado, mesmo sem ser conhecido.",
      },
      {
        termo: "Prós e contras da 3ª geração",
        faz: "Pega ameaças novas e sofisticadas e não depende só de assinatura ou heurística. Mas pesa no desempenho, pode dar falso positivo e exige boa configuração.",
        pista: "Indicada para empresas e sistemas críticos. A heurística deduz; a interceptação age no ato.",
      },
      {
        parte: "13. 4ª geração: proteção completa",
        termo: "Antivírus de 4ª geração",
        faz: "Proteção completa: junta várias técnicas ao mesmo tempo, em camadas (defesa em profundidade).",
      },
      {
        termo: "O que a 4ª geração reúne",
        faz: "Assinatura, heurística estática e dinâmica, interceptação de comportamento, sandbox, firewall, verificação de e-mail, navegação segura, antispam, antiphishing, atualização em nuvem e aprendizado de máquina.",
      },
      {
        termo: "Prós e contras da 4ª geração",
        faz: "Maior taxa de detecção, inclusive de ataque de dia zero, e cobertura ampla. Mas pode pesar, é complexo para o leigo e, se muito restritivo, gera falso positivo.",
      },
      {
        parte: "14. NGAV",
        termo: "NGAV",
        faz: "Antivírus de próxima geração. Usa inteligência artificial, aprendizado de máquina e análise de comportamento para pegar ameaças conhecidas e desconhecidas em tempo real.",
        pista: "Feito contra malware polimórfico, ransomware, ataque sem arquivo (fileless) e técnicas de evasão. Se a questão junta IA, comportamento e aprendizado de máquina, a resposta é NGAV.",
      },
      {
        termo: "O que o NGAV observa",
        faz: "Mudança em arquivos importantes, programa pedindo privilégio de administrador sem motivo, execução fora do padrão, conexão com IP suspeito e login estranho, como de madrugada e vindo de fora do país.",
      },
      {
        termo: "Como o NGAV reage",
        faz: "Bloqueia sozinho, isola o processo, investiga e gera relatórios. Funciona melhor junto com EDR, firewall inteligente e boas políticas (controle de acesso, backup e treinamento).",
        pista: "Custa mais e exige equipe preparada.",
      },
      {
        parte: "15. EDR, NIST e proxy web",
        termo: "EDR",
        faz: "Detecção e resposta nas máquinas da rede (endpoints). Dá uma resposta mais profunda e detalhada aos incidentes.",
      },
      {
        termo: "NIST",
        faz: "Instituto que publica padrões e diretrizes de segurança. Não é ferramenta de proteção.",
      },
      {
        termo: "Proxy web",
        faz: "Controla e filtra o acesso à web. Não tem foco em comportamento nem em aprendizado de máquina.",
      },
      {
        parte: "16. Antispam",
        termo: "Antispam",
        faz: "Filtra mensagens indesejadas e costuma precisar de um período de treinamento.",
        pista: "No treino, o usuário marca à mão o que é spam, e o filtro aprende. Já vem integrado na maioria dos programas e serviços de e-mail. Ao achar spam, alerta o usuário.",
      },
      {
        termo: "Spam",
        faz: "Mensagem indesejada, enviada em massa, com fim de propaganda, golpe ou malware. Sobrecarrega servidores e atrapalha a produtividade.",
      },
      {
        termo: "Como o antispam decide",
        faz: "Remetente, palavras suspeitas no assunto ou no texto, muitos links ou anexos estranhos, reputação do IP, comportamento de quem envia, listas negras e aprendizado de máquina.",
        pista: "O antispam analisa, sim, o conteúdo das mensagens. E aprende quando você marca ou desmarca algo como spam.",
      },
      {
        termo: "Para onde vai o spam",
        faz: "Para a pasta Spam ou Lixo Eletrônico, ou é apagado, conforme a configuração. Também poupa banda e espaço.",
        pista: "A rigor, ele não impede o recebimento: a mensagem chega e é classificada como spam.",
      },
      {
        termo: "Antispam não criptografa",
        faz: "O filtro antispam não cifra mensagens nem protege e-mails guardados contra acesso indevido. A criptografia de e-mail fica com PGP ou S/MIME.",
      },
      {
        termo: "Onde fica o antispam",
        faz: "Nos serviços de e-mail, em servidores de empresas, em gateways de rede e em aplicativos de segurança.",
      },
      {
        parte: "17. Antispyware",
        termo: "Antispyware",
        faz: "Foca em programas que espiam o usuário.",
        pista: "Detecta, previne e remove spyware. Também costuma pegar adware: errado dizer que é ineficaz contra ele. É a resposta quando a questão fala em ferramenta específica contra espionagem e coleta de dados pessoais.",
      },
      {
        termo: "O que o spyware faz",
        faz: "Entra em silêncio para vigiar: sites visitados, senhas, hábitos e dados pessoais. Também pesa no sistema, instala outros programas e redireciona o navegador.",
        pista: "Spyware não é tipo de vírus e não se multiplica sozinho. Costuma chegar disfarçado de programa grátis, anexo ou site.",
      },
      {
        termo: "Como o antispyware age",
        faz: "Por escaneamento periódico e por monitoramento em tempo real. Oferece remover o arquivo ou mandá-lo para a quarentena.",
      },
      {
        termo: "Antivírus × antispyware",
        faz: "O antivírus é amplo, como um guarda de fronteira. O antispyware é específico contra quem rouba informação, como um detetive. Podem trabalhar juntos, se não houver conflito.",
      },
      {
        termo: "Pegadinhas do antispyware",
        faz: "Ele vigia a máquina do usuário, e não a do invasor, e procura o programa espião, e não os dados guardados. Nem ele nem o antivírus se espalham pela rede como antídoto: agem só onde estão instalados.",
      },
      {
        termo: "Quem remove código malicioso",
        faz: "O antispyware. Detecção de intrusão só monitora a rede; antispam trata e-mail; antiphishing trata golpe para roubar dados.",
      },
      {
        parte: "18. Pegadinhas de antivírus",
        termo: "Scareware",
        faz: "Não é antivírus: é programa malicioso que assusta o usuário e o leva a sites cheios de malware.",
      },
      {
        termo: "Antivírus e a tabela FAT",
        faz: "O antivírus compara o tamanho dos arquivos com uma base que ele mesmo cria, e não com a FAT. A FAT é a tabela que diz ao sistema onde cada arquivo está no disco.",
      },
      {
        termo: "Antivírus e phishing",
        faz: "Por padrão, quem ajuda a evitar o golpe da página falsa é o navegador, e não o antivírus.",
      },
      {
        termo: "Link recebido",
        faz: "Só receber um link com malware não infecta. A infecção vem ao clicar e rodar o código. E só instalar apps de segurança não basta: atualizar e ter cuidado também contam.",
      },
      {
        parte: "19. Firewall: definição",
        termo: "Firewall",
        faz: "Pode ser software, hardware ou os dois. Regula o tráfego conforme regras.",
        pista: "Regula o tráfego entre redes distintas e impede acessos nocivos ou não autorizados de uma rede para outra. Duas em cada três questões cobram só essa definição.",
      },
      {
        termo: "Verbos do firewall",
        faz: "Controla, analisa, registra, policia, monitora, regula e filtra a entrada e a saída de dados, bloqueando o que não segue a política de segurança.",
        pista: "Serve, basicamente, para filtrar os pacotes que entram e saem e ver se o tráfego é permitido. Impede acessos indevidos de hackers: certo.",
      },
      {
        termo: "Política de segurança",
        faz: "Conjunto de regras da organização que permite ou proíbe o acesso aos seus ativos de informação.",
      },
      {
        termo: "Parede de fogo",
        faz: "É a tradução de firewall. Pense numa casa de shows: um muro com portas e um segurança em cada uma, checando quem entra e quem sai.",
      },
      {
        termo: "Fluxo normal",
        faz: "O firewall não trava o fluxo normal: isola a rede interna da internet, deixando passar alguns pacotes e bloqueando outros.",
      },
      {
        termo: "Firewall de fábrica",
        faz: "Windows: Windows Firewall. Linux: IPTables/Netfilter. macOS: firewall próprio. Empresas compram firewalls de hardware, mais robustos e caros. Em casa, o roteador já tem firewall.",
      },
      {
        parte: "20. Onde fica",
        termo: "Firewall de borda",
        faz: "Fica entre a rede interna e a internet. É a posição típica.",
      },
      {
        termo: "Firewall interno",
        faz: "Fica dentro da rede e protege uma parte mais sensível, como o banco de dados da folha de pagamento. É como a catraca de um prédio e, depois, a porta do cofre.",
      },
      {
        termo: "Ataques internos",
        faz: "Conforme a posição, o firewall protege também contra ataques de dentro da rede. Mas não há consenso: já se deu como certo que ele não protege contra ataques internos e também que impede acessos indevidos de dentro e de fora.",
        pista: "Leia o contexto da questão.",
      },
      {
        termo: "Várias redes ligadas",
        faz: "Para proteger uma organização com várias redes internas ligadas entre si e à internet, o mecanismo é o firewall.",
      },
      {
        parte: "21. Firewall × antivírus",
        termo: "Firewall não é antivírus",
        faz: "O firewall analisa pacotes por uma política e age antes, liberando ou barrando o acesso. O antivírus usa assinatura e heurística para achar e destruir malware que já está no sistema.",
        pista: "Firewall não detecta nem remove vírus ou worm e não precisa de atualização tão frequente quanto o antivírus. Errado chamá-lo de sistema antivírus.",
      },
      {
        termo: "Firewall contra vírus",
        faz: "Pode ajudar: se a atividade do vírus passa pela rede, o firewall pode bloqueá-la. Por isso, já se deu como certo que ele é capaz de proteger tanto de invasores quanto de vírus.",
      },
      {
        termo: "Use os dois",
        faz: "Firewall e antivírus se completam e reduzem o risco. A proteção ideal usa os dois. Errado dizer que não ajudam.",
      },
      {
        termo: "Função principal do firewall",
        faz: "Controlar o tráfego de rede. Antispyware e antivírus não fazem esse controle.",
      },
      {
        parte: "22. Modos e listas",
        termo: "Modo restritivo",
        faz: "Bloqueia tudo o que não for expressamente permitido. É o modo comum.",
        pista: "Lembre do servidor público: só pode fazer o que a lei permite.",
      },
      {
        termo: "Modo permissivo",
        faz: "Libera tudo o que não for expressamente proibido.",
        pista: "Lembre do cidadão comum: pode tudo o que a lei não proíbe.",
      },
      {
        termo: "Lista branca",
        faz: "Lista do que pode passar. Indica o modo restritivo e é a mais segura.",
        pista: "Como a lista de convidados de uma festa: quem não está nela não entra, nem penetra nem desconhecido.",
      },
      {
        termo: "Lista negra",
        faz: "Lista do que não pode passar. Indica o modo permissivo: quem não está nela entra, inclusive penetra.",
        pista: "Errado dizer que, na lista branca, tudo passa menos o que está na lista: isso é a lista negra.",
      },
      {
        parte: "23. ACL e técnicas de controle",
        termo: "Lista de controle de acesso",
        faz: "ACL: o conjunto de regras do firewall da organização. Todo firewall aplica a política de segurança por meio dela.",
      },
      {
        termo: "Controle de serviço",
        faz: "Define quais serviços da internet podem ser acessados, na entrada ou na saída. Pode usar IP e porta, um proxy ou hospedar o próprio servidor, como web ou e-mail.",
        pista: "Errado chamar isso de controle de comportamento.",
      },
      {
        termo: "Controle de direção",
        faz: "Define em que sentido os pedidos de serviço podem começar e passar pelo firewall.",
      },
      {
        termo: "Controle de usuário",
        faz: "Libera o serviço conforme o usuário. Vale para quem está dentro; para quem vem de fora, exige autenticação segura.",
      },
      {
        termo: "Controle de comportamento",
        faz: "Define como o serviço é usado. Ex.: filtrar e-mail para tirar spam ou abrir só uma parte de um servidor web para acesso externo.",
      },
      {
        parte: "24. Funções auxiliares",
        termo: "Funções auxiliares do firewall",
        faz: "NAT, zona desmilitarizada, balanceamento de carga, antispoofing, autenticação de usuário, criptografia da comunicação (VPN), alta disponibilidade, filtros de URL, spam e e-mail, bloqueio de alguns ataques de negação de serviço e bloqueio por endereço MAC.",
        pista: "Criptografar a comunicação e autenticar usuário são funções auxiliares: certo.",
      },
      {
        termo: "Mais funções, mais risco",
        faz: "Quanto mais funções, maior a chance de erro e mais difícil administrar. Elas não são o foco do firewall.",
      },
      {
        termo: "Evolução do firewall",
        faz: "Os primeiros ficavam em roteadores, ponto natural entre duas redes. Hoje evoluem sem parar, e nomes novos, como firewall pessoal, são só firewalls com fim específico.",
      },
      {
        parte: "25. Firewall pessoal",
        termo: "Firewall pessoal",
        faz: "Protege uma máquina. Exemplos: Firewall do Windows e IPTables, no Linux.",
        pista: "Protege um único computador contra acessos não autorizados vindos da internet. No Windows atual, chama-se Windows Defender Firewall.",
      },
      {
        termo: "Por que o firewall pessoal",
        faz: "O antimalware não impede que alguém explore pela rede uma falha do computador nem barra o acesso por um backdoor já instalado.",
      },
      {
        termo: "O que o firewall pessoal faz",
        faz: "Registra tentativas de acesso; bloqueia o envio de dados coletados por invasores; bloqueia invasões e exploração de falhas e mostra a origem; analisa as conexões, cortando a conversa entre invasor e código malicioso já instalado; impede que um malware instalado se espalhe.",
        pista: "Separar spam, buscar falhas para atualizar programas e alertar sobre página falsa não são funções dele.",
      },
      {
        termo: "Cuidados com o firewall pessoal",
        faz: "Ver a procedência e se o fabricante é confiável, conferir se está ativo e configurar para registrar o máximo de informações. Às vezes é preciso liberar programas e portas que você usa.",
      },
      {
        parte: "26. Firewall e worm",
        termo: "Firewall e worm",
        faz: "O worm se espalha por conexões de rede, usando portas sem uso. O firewall pode barrar essa propagação: é ferramenta preventiva contra worms.",
        pista: "Mas não elimina o worm, porque não é antimalware. O firewall pessoal não detecta nem desativa o worm, mas pode proteger contra os efeitos dele.",
      },
      {
        parte: "27. Portas",
        termo: "Portas de comunicação",
        faz: "Cada serviço usa uma porta. Um computador ligado à internet tem 65.536 portas. O firewall libera ou bloqueia o tráfego nelas.",
      },
      {
        termo: "Portas que caem",
        faz: "SMTP 587 (envio de e-mail), DNS 53, HTTP 80, HTTPS 443, FTP 21 (controle) e 20 (dados), SSH 22 e Telnet 23.",
      },
      {
        termo: "Bloquear portas",
        faz: "Fechando as portas de um serviço, ninguém da rede usa aquele serviço. Ex.: fechar as portas de um app de mensagens impede enviar e receber mensagens.",
      },
      {
        termo: "Firewall não liga sozinho",
        faz: "Ele fica ligado ou desligado conforme a configuração; não se liga por causa de um pedido de conexão. E a porta 21, do FTP, é TCP, e não UDP.",
      },
      {
        parte: "28. Filtro de pacotes",
        termo: "Filtro de pacotes",
        faz: "Decide por dados como endereço, porta e protocolo.",
        pista: "Examina cada pacote IP pelo cabeçalho: endereço e porta de origem e de destino, protocolo, ACL e direção da conexão (de dentro para fora ou de fora para dentro).",
      },
      {
        termo: "Stateless",
        faz: "Sem estado, ou estático: o filtro de pacotes analisa cada pacote sozinho, sem lembrar dos anteriores nem saber se há sessão aberta.",
      },
      {
        termo: "Camadas do filtro de pacotes",
        faz: "Trabalha nas camadas de rede e de transporte do TCP/IP.",
      },
      {
        termo: "Prós e contras do filtro de pacotes",
        faz: "Simples, fácil, barato e flexível; muitos roteadores fazem isso. Mas é menos seguro: pacotes podem ser falsificados para passar nas regras.",
        pista: "Outros problemas: gestão difícil em rede complexa, nenhuma autenticação de usuário, logs limitados e falhas com pacotes fragmentados. Quase não é mais usado.",
      },
      {
        termo: "Site inacessível",
        faz: "Pode ser o filtro de pacotes do administrador bloqueando aquele endereço. Certo.",
      },
      {
        termo: "Limite do filtro de pacotes",
        faz: "Não distingue pacotes que chegam na mesma porta. Fechar a porta 80 bloqueia todas as páginas web, e não só algumas. Não filtra pelo endereço da página nem barra executáveis.",
      },
      {
        parte: "29. Filtro de estado (stateful)",
        termo: "Filtro de estado de sessão",
        faz: "Stateful, com estado: guarda uma tabela com o estado das conexões abertas e lembra dos pacotes anteriores. É mais moderno.",
        pista: "Errado dizer que o stateful não verifica o estado da conexão: quem não verifica é o stateless.",
      },
      {
        termo: "Sessão",
        faz: "É uma conexão aberta entre os dois lados, como uma ligação atendida antes da conversa.",
      },
      {
        termo: "Como o stateful decide",
        faz: "Usa a tabela de regras (lista, protocolo e porta) e a tabela de estado. Faz a análise inicial para abrir a conexão e depois só confere se o pacote é de uma sessão ativa.",
        pista: "Decide pelo cabeçalho dos pacotes mais a tabela de estado, e não pelo conteúdo. Filtra por endereço lógico, protocolo, porta e estado da conexão.",
      },
      {
        termo: "Exemplo do FTP",
        faz: "O FTP abre a sessão na porta 21 (controle) e manda os dados pela 20, em vários pacotes. O stateful só confere se cada pacote pertence à sessão aberta; o filtro de pacotes checa as regras pacote por pacote.",
      },
      {
        termo: "Camadas do stateful",
        faz: "Também trabalha nas camadas de rede e de transporte. Tem tudo do filtro de pacotes e mais a tabela de estado.",
      },
      {
        parte: "30. Proxy",
        termo: "Proxy",
        faz: "Servidor intermediário entre a rede interna e a internet: recebe os pedidos, filtra e repassa. Atua sobretudo na camada de aplicação.",
        pista: "Também chamado de gateway de aplicação, gateway firewall ou firewall de aplicação (protocolos como FTP, SMTP e HTTP). Pode atuar nas camadas de rede, transporte, sessão e aplicação do modelo OSI, mas o foco é a aplicação.",
      },
      {
        termo: "Proxy como procurador",
        faz: "Pense num serviço que recebe sua compra feita no exterior e a manda para sua casa: ele pede em seu nome.",
      },
      {
        termo: "Servidor",
        faz: "Computador especializado num serviço: web, impressão, arquivos, banco de dados, e-mail. O proxy é especializado em receber pedidos e repassá-los.",
      },
      {
        termo: "Filtragem por endereço",
        faz: "O proxy filtra pelos dados da aplicação, como o endereço (URL) da página. Bloqueia sites e palavras definidas, e até o acesso e o download de executáveis por HTTP.",
        pista: "O filtro de pacotes não faz isso. Proxy restringe sites não autorizados por listas de controle de acesso: certo.",
      },
      {
        termo: "Pedido pelo proxy",
        faz: "O computador da rede pede a página ao proxy, que busca a página ou responde “acesso negado”.",
      },
      {
        termo: "Proxy e endereço IP",
        faz: "Recebe pedidos de IP interno (privado) e os leva à internet com um IP válido (público).",
      },
      {
        parte: "31. Cache, controle e anonimato",
        termo: "Cache do proxy",
        faz: "Guarda cópias de objetos muito acessados (imagens, documentos, arquivos) para o próximo acesso ser mais rápido e gastar menos banda. Pode entregar a um segundo usuário o que o primeiro pediu.",
        pista: "O cache do navegador serve só ao seu computador; o do proxy serve a toda a rede interna.",
      },
      {
        termo: "Log do proxy",
        faz: "Registra todas as tentativas de acesso, inclusive às páginas bloqueadas.",
      },
      {
        termo: "Anonimato pelo proxy",
        faz: "Quem usa um proxy aparece com o IP dele, e não com o seu. Criminosos usam para esconder o endereço; cidadãos de países autoritários usam para fugir da censura.",
      },
      {
        termo: "Proxy é firewall?",
        faz: "Quando controla o acesso, limitando ou bloqueando conexões, faz papel de firewall. Quando só repassa pedidos, é só intermediário.",
      },
      {
        termo: "Proxy e intranet",
        faz: "Pelo proxy da rede local, o usuário acessa tanto os sites da intranet quanto os da internet. Certo.",
      },
      {
        parte: "32. Proxy × VPN, híbrido e WAF",
        termo: "Proxy × VPN",
        faz: "O proxy esconde o IP e permite ver conteúdo censurado, mas não criptografa: o tráfego pode ser interceptado. A VPN também esconde, e sua função principal é criptografar os dados entre o aparelho e a internet.",
      },
      {
        termo: "Firewall híbrido",
        faz: "Mistura filtro de pacotes, filtro de estado e proxy.",
      },
      {
        termo: "WAF",
        faz: "Firewall de aplicação web: atua só na web, filtrando, monitorando e bloqueando tráfego HTTP.",
        pista: "Por padrão, atua só na camada de aplicação. Errado dizer que usa também as de rede e de transporte.",
      },
      {
        parte: "33. NGFW",
        termo: "NGFW",
        faz: "Firewall de próxima geração. Vai além de porta e protocolo: faz inspeção profunda de pacotes, controle de aplicações, prevenção de intrusão e usa informações atualizadas sobre ameaças.",
        pista: "Também pode ter filtro de URL e autenticação de usuários.",
      },
      {
        termo: "Inspeção profunda de pacotes",
        faz: "DPI: analisa o conteúdo do tráfego. Barra ataque mesmo vindo por porta permitida e pode ver se um download em andamento traz ransomware ou outro malware.",
      },
      {
        termo: "Controle de aplicações",
        faz: "Reconhece qual aplicativo está em uso (vídeo, rede social, mensagens), mesmo em conexão segura, e pode limitar, bloquear ou priorizar.",
      },
      {
        termo: "Visibilidade contextual",
        faz: "O NGFW sabe quem usa, de qual aparelho, em que horário e em que contexto. Isso permite regras mais precisas.",
      },
      {
        termo: "IoC",
        faz: "Indicadores de comprometimento: sinais de ataque guardados em bases atualizadas, junto com as assinaturas de ameaças.",
      },
      {
        termo: "Custo do NGFW",
        faz: "A inspeção profunda gasta recursos e pode virar gargalo. Exige equipe preparada.",
      },
      {
        termo: "NGFW e antivírus",
        faz: "Pode trazer antimalware voltado para a rede, mas não substitui o antivírus de cada máquina: complementa. Na prova, até agora, antivírus não faz parte do NGFW.",
        pista: "Um item dizendo que o NGFW tem IDS, IPS e antivírus no mesmo equipamento foi anulado, porque dava a entender que o antivírus é próprio dele.",
      },
      {
        parte: "34. UTM",
        termo: "UTM",
        faz: "Gestão unificada de ameaças: junta várias soluções num só equipamento (firewall, antivírus, proxy web e proteção contra malware).",
        pista: "Errado dizer que isso define o NGFW: é o UTM. Indicado para pequenas e médias empresas, por ser simples e mais barato; as grandes usam soluções mais especializadas.",
      },
      {
        parte: "35. IDS e IPS",
        termo: "IDS",
        faz: "Sistema de detecção de intrusão. Monitora a rede e alerta sobre atividade suspeita, sem bloquear.",
      },
      {
        termo: "IPS",
        faz: "Sistema de prevenção de intrusão. Detecta e também bloqueia a atividade suspeita na rede.",
      },
      {
        termo: "IDS e IPS se parecem",
        faz: "Os dois analisam o tráfego em busca de assinaturas ou regras que revelem o ataque. Certo. Integrados ao NGFW, identificam ataques em tempo real e agem para impedi-los.",
      },
      {
        parte: "36. Pegadinhas de firewall",
        termo: "Sniffer externo",
        faz: "O firewall não detecta sniffer: age só na passagem entre as redes, e não no que ocorre dentro ou fora delas. Errado dizer que ele entra em ação ao achar um sniffer.",
      },
      {
        termo: "Acesso remoto",
        faz: "Regras do firewall podem impedir o acesso remoto à área de trabalho vindo da internet. Errado dizer que ele funciona “a despeito” (independentemente) da configuração.",
      },
      {
        termo: "Firewall e sites seguros",
        faz: "Ele não aceita só sites “seguros”: aplica regras. E nada faz para detectar ou desativar vírus ou worm.",
      },
      {
        termo: "Criptografia sozinha",
        faz: "Protege o sigilo, mas não basta. Também são precisos firewall, antivírus, autenticação forte e backup.",
      },
    ],
    cuidado:
      "O que respeita as regras do firewall passa normalmente, mesmo que traga um arquivo infectado. Firewall não detecta nem remove vírus. Lista branca é o modo restritivo, o mais seguro. Filtro de pacotes não lembra conexões (stateless); filtro de estado lembra (stateful). Proxy filtra por endereço e barra executáveis; filtro de pacotes não. Heurística pega o desconhecido, mas pode dar falso positivo. Antispam não criptografa. Nunca dois antivírus ao mesmo tempo.",
  },
  questoes: [
    {
      topico: "Antimalware",
      subassunto: "Detecção heurística",
      dificuldade: 5,
      raciocinio: "Ameaça fora da base exige analisar o próprio código.",
      enunciado:
        "Um antivírus bloqueou um arquivo novo, ainda ausente da base de ameaças, porque a estrutura do código parecia maliciosa. O método usado foi o de detecção",
      alternativas: [
        "por assinatura, que compara o arquivo com a base conhecida",
        "por quarentena, que apaga todo programa novo instalado",
        "por firewall, que analisa só os pacotes que entram na rede",
        "heurística, que analisa a estrutura e os traços do código",
        "por backup, que compara o arquivo com a sua última cópia",
      ],
      correta: 3,
      explicacao: "A heurística examina a estrutura e as características do código, e assim alcança ameaças desconhecidas.",
      explicacaoErradas:
        "“por assinatura” depende da base, e o arquivo não está nela. “por quarentena” não é método de detecção. “por firewall” trata de tráfego. “por backup” não é método de antivírus.",
      pegadinha: "Achar que antivírus só encontra o que já está na base.",
      conhecimento: "Assinatura: o conhecido. Heurística: o suspeito.",
    },
    {
      topico: "Firewall",
      subassunto: "Firewall e antivírus",
      dificuldade: 5,
      raciocinio: "O firewall olha o tráfego, e não o conteúdo do anexo aberto.",
      enunciado:
        "Com o firewall ligado, um servidor abre um anexo infectado, recebido por um e-mail que as regras permitem. Nessa situação,",
      alternativas: [
        "o firewall não impede a infecção, pois não faz o papel do antivírus",
        "o firewall remove o vírus, pois analisa todo arquivo aberto na máquina",
        "a infecção é impossível, pois o firewall bloqueia todo tipo de anexo",
        "o e-mail é apagado, pois o firewall lê o conteúdo de toda mensagem",
        "o antivírus deixa de ser preciso, pois o firewall faz o papel dos dois",
      ],
      correta: 0,
      explicacao: "O tráfego respeitou as regras e passou. Firewall não substitui antivírus.",
      explicacaoErradas:
        "“remove o vírus” é papel do antivírus. “bloqueia todo tipo de anexo” e “lê o conteúdo de toda mensagem” atribuem ao firewall o que ele não faz. “faz o papel dos dois” nega a diferença entre as ferramentas.",
      pegadinha: "Achar que firewall ligado protege contra tudo.",
      conhecimento: "As duas proteções se somam.",
    },
    {
      topico: "Firewall",
      subassunto: "Formas de firewall",
      dificuldade: 4,
      raciocinio: "Desconfiar de “só” e “todo”.",
      enunciado: "Sobre firewall, é correto afirmar que",
      alternativas: [
        "só existe como equipamento físico, instalado entre as redes",
        "só existe como programa, instalado no computador do usuário",
        "bloqueia todo o tráfego, inclusive o que está dentro das regras",
        "só funciona na internet, e nunca entre duas redes internas",
        "pode ser software, hardware ou uma combinação dos dois tipos",
      ],
      correta: 4,
      explicacao: "O firewall pode ser programa, equipamento ou a soma dos dois.",
      explicacaoErradas:
        "“só existe como equipamento” e “só existe como programa” limitam o conceito. “bloqueia todo o tráfego” ignora as regras. “só funciona na internet” erra: ele regula o tráfego entre redes em geral.",
      pegadinha: "Pensar no firewall apenas como programa do Windows.",
      conhecimento: "O que não viola as regras segue normalmente.",
    },
    {
      topico: "Antimalware",
      subassunto: "Antispam",
      dificuldade: 4,
      raciocinio: "O filtro aprende com as correções.",
      enunciado:
        "Um filtro antispam começa marcando mensagens legítimas como lixo e melhora conforme o usuário corrige as marcações. Isso ocorre porque",
      alternativas: [
        "o filtro está infectado e precisa ser reinstalado pelo usuário",
        "esses filtros costumam precisar de um período de treinamento",
        "o antispam bloqueia por padrão toda mensagem que tenha link",
        "o provedor apaga as mensagens que ficam um dia sem leitura",
        "o antispam só avalia o endereço IP de quem recebe a mensagem",
      ],
      correta: 1,
      explicacao: "Muitos filtros aprendem o que é ou não spam, e por isso precisam de um período de treinamento.",
      explicacaoErradas:
        "“está infectado” não explica o aprendizado. “bloqueia por padrão” inventa uma regra. “o provedor apaga” não trata de filtro. “só avalia o endereço IP” limita o funcionamento.",
      pegadinha: "Achar que erro no início indica defeito no filtro.",
      conhecimento: "Marcar o que é spam, e o que não é, ajuda o filtro.",
    },
    {
      topico: "Antimalware",
      subassunto: "Base de assinaturas",
      dificuldade: 4,
      raciocinio: "Sem atualização, a base não conhece as ameaças novas.",
      enunciado:
        "Um antivírus que usa apenas detecção por assinatura está com a base desatualizada há meses. O maior risco nesse caso é",
      alternativas: [
        "apagar arquivos legítimos, pois toda base antiga faz isso",
        "bloquear a internet, pois o firewall depende dessa base",
        "não reconhecer as ameaças surgidas depois da última base",
        "perder as ameaças antigas, pois a base antiga fica vazia",
        "reduzir a velocidade, sem nenhum efeito sobre a proteção",
      ],
      correta: 2,
      explicacao: "A assinatura só reconhece o que está na base. O que surgiu depois passa sem alerta.",
      explicacaoErradas:
        "“apagar arquivos legítimos” não decorre da base antiga. “bloquear a internet” liga coisas sem relação. “perder as ameaças antigas” erra: elas seguem na base. “sem nenhum efeito” nega o risco.",
      pegadinha: "Achar que antivírus instalado basta, mesmo sem atualização.",
      conhecimento: "Base atualizada é parte da proteção.",
    },
    {
      topico: "Firewall",
      subassunto: "Filtro de pacotes",
      dificuldade: 5,
      raciocinio: "Regra por porta: lembrar qual serviço usa a porta 23.",
      enunciado:
        "Em um firewall com filtro de pacotes, o administrador bloqueou a entrada pela porta 23. O efeito dessa regra é",
      alternativas: [
        "barrar as conexões Telnet vindas de fora para a rede interna",
        "barrar conexões SSH, pois a porta 23 é a padrão desse protocolo",
        "apagar os vírus recebidos pela porta de e-mail da rede interna",
        "impedir o envio de e-mails, pois a porta 23 é a padrão do SMTP",
        "bloquear as páginas web, pois a porta 23 é a padrão do HTTP",
      ],
      correta: 0,
      explicacao: "A porta 23 é a padrão do Telnet. O filtro decide com base em dados como a porta.",
      explicacaoErradas:
        "“conexões SSH” usam a porta 22. “apagar os vírus” não é função do filtro. “SMTP” usa as portas 25 ou 587. “HTTP” usa a porta 80.",
      pegadinha: "Trocar as portas 22 e 23.",
      conhecimento: "Filtro de pacotes olha endereço, porta e protocolo.",
    },
  ],
};

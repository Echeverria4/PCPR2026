// Arquivo gerado: não editar à mão (gerar_ce.py, fila do Gemini).
// Itens Certo/Errado no estilo Cebraspe, nível 5, feitos a partir das questões de múltipla escolha do banco.

import type { QuestaoCurso } from "../../tipos";

export const CE_INFO: QuestaoCurso[] = [
 {
  "id": "ce-pol-info-01-01-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Sentido da transmissão",
  "subassunto": "Half-duplex",
  "dificuldade": 5,
  "raciocinio": "Testar cada exemplo: dá para falar ao mesmo tempo?",
  "enunciado": "No modo half-duplex, os dois equipamentos transmitem e recebem, mas nunca ao mesmo tempo, forma de transmissão própria do rádio comunicador das viaturas e da chamada telefônica comum.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O conceito e o rádio estão certos: um fala, o outro espera. O telefone é diferente. Nele, os dois podem falar ao mesmo tempo, e isso se chama full-duplex.",
  "pegadinha": "Pôr o telefone junto com o rádio.",
  "conhecimento": "Half-duplex: um de cada vez. Full-duplex: os dois juntos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-01-02-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Meios de transmissão",
  "subassunto": "Fibra monomodo e multimodo",
  "dificuldade": 5,
  "raciocinio": "Olhar a distância: 30 km pedem monomodo.",
  "enunciado": "Entre dois prédios distantes 30 km, em área de forte interferência eletromagnética, a fibra óptica monomodo é preferível à multimodo, embora esta tenha núcleo mais largo e conduza vários feixes de luz simultaneamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As duas fibras usam luz, por isso não sofrem interferência eletromagnética. Na multimodo, os vários feixes se espalham pelo caminho, e o sinal perde qualidade em distâncias longas. A monomodo usa um só caminho de luz e vai muito mais longe.",
  "pegadinha": "Achar que núcleo mais largo e mais feixes significam maior alcance.",
  "conhecimento": "Monomodo: longa distância. Multimodo: curta distância.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-01-03-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Topologias",
  "subassunto": "Hub e switch",
  "dificuldade": 5,
  "raciocinio": "Separar o desenho dos cabos do caminho do sinal.",
  "enunciado": "Na rede em que os computadores se ligam por cabos próprios a um hub, a topologia física é em estrela e a lógica é em barramento, situação que se mantém se o hub for trocado por um switch.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com o hub, a primeira parte está certa: os cabos formam uma estrela, mas o sinal chega a todos, como em um cabo comum. O switch entrega os dados só a quem deve receber. Então o barramento lógico deixa de existir.",
  "pegadinha": "Pensar que trocar o equipamento central não muda nada, porque os cabos são os mesmos.",
  "conhecimento": "Hub: sinal para todos. Switch: sinal só para o destino.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-01-04-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Topologias",
  "subassunto": "Malha completa",
  "dificuldade": 5,
  "raciocinio": "Calcular com 6, depois com 7, e comparar.",
  "enunciado": "Uma rede em malha completa com seis postos, na qual cada um se liga a todos os outros por enlace dedicado, exige 15 enlaces, e a inclusão de um sétimo posto acrescenta mais seis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: cada enlace liga um par de postos.\nFórmula: enlaces = n × (n − 1) ÷ 2, em que n é o número de postos. Divide-se por 2 para não contar o mesmo enlace duas vezes.\nPasso 1: com 6 postos, 6 × 5 = 30, e 30 ÷ 2 = 15.\nPasso 2: com 7 postos, 7 × 6 = 42, e 42 ÷ 2 = 21.\nPasso 3: 21 − 15 = 6 enlaces novos.\nRegra rápida: o posto novo precisa de um enlace para cada posto que já existia.",
  "pegadinha": "Esquecer de dividir por 2 e chegar a 30.",
  "conhecimento": "Malha completa: n × (n − 1) ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-01-05-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Classificação por alcance",
  "subassunto": "PAN, MAN e WAN",
  "dificuldade": 5,
  "raciocinio": "Medir a área coberta pela rede.",
  "enunciado": "O fone sem fio ligado ao celular do agente forma uma PAN, e a rede que interliga as unidades de um órgão situadas na mesma região metropolitana é classificada, pelo alcance, como WAN.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A PAN é a rede pessoal, de poucos metros, e o exemplo do fone está certo. Já a rede de uma região metropolitana é a MAN. A WAN cobre distâncias maiores, como estados e países diferentes.",
  "pegadinha": "Usar WAN para toda ligação entre prédios distantes.",
  "conhecimento": "PAN: pessoal. LAN: local. MAN: metropolitana. WAN: longa distância.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-01-06-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Arquitetura de rede",
  "subassunto": "Ponto a ponto",
  "dificuldade": 5,
  "raciocinio": "Perguntar se há uma máquina que manda nas outras.",
  "enunciado": "Na arquitetura ponto a ponto, cada máquina pode atuar como cliente e como servidora, sem hierarquia fixa, característica que facilita a administração centralizada de usuários e permissões.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O conceito está certo: todas as máquinas têm o mesmo nível. Justamente por isso, falta um ponto central para controlar usuários e permissões. Essa vantagem é do modelo cliente-servidor.",
  "pegadinha": "Aceitar a conclusão porque o conceito está correto.",
  "conhecimento": "Ponto a ponto: sem centro. Cliente-servidor: controle central.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-031-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "Viés algorítmico",
  "dificuldade": 5,
  "raciocinio": "Comparar o erro de cada grupo, e não só a média.",
  "enunciado": "O reconhecimento facial que erra mais em determinado grupo de pessoas, por causa da composição dos dados de treinamento, apresenta viés algorítmico, problema que pode existir ainda que a taxa geral de acerto do sistema seja elevada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O sistema aprende com os exemplos que recebe. Se um grupo aparece pouco nesses exemplos, o sistema erra mais com ele. A média geral pode continuar alta e esconder esse erro.",
  "pegadinha": "Achar que uma boa média prova que não há viés.",
  "conhecimento": "Viés algorítmico: erro desigual entre grupos, vindo dos dados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-078-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "Camadas do modelo OSI",
  "dificuldade": 5,
  "raciocinio": "Ligar cada camada ao endereço que ela usa.",
  "enunciado": "No modelo OSI, a entrega de quadros dentro da mesma rede local, com base no endereço MAC, cabe à camada de enlace, enquanto o controle de fluxo entre processos identificados por portas compete à camada de rede.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A parte do enlace está certa. Quem trabalha com portas e controla o fluxo de ponta a ponta é a camada de transporte, a do TCP. A camada de rede cuida do endereço IP e do caminho dos pacotes.",
  "pegadinha": "Confundir rede com transporte, que são vizinhas.",
  "conhecimento": "Enlace: MAC. Rede: IP. Transporte: portas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-078-2",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "OSI e TCP/IP",
  "dificuldade": 5,
  "raciocinio": "Contar as camadas de cima para baixo nos dois modelos.",
  "enunciado": "As funções atribuídas no modelo OSI às camadas de sessão, de apresentação e de aplicação ficam reunidas, no modelo TCP/IP de quatro camadas, em uma só, a de aplicação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O modelo OSI tem sete camadas, e o TCP/IP, nessa versão, tem quatro: acesso à rede, internet, transporte e aplicação. A de aplicação junta as três de cima do OSI. A de acesso à rede junta as duas de baixo, física e enlace.",
  "pegadinha": "Achar que sessão e apresentação somem ou vão para o transporte.",
  "conhecimento": "Aplicação do TCP/IP = sessão + apresentação + aplicação do OSI.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-079-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "Sniffer e switch",
  "dificuldade": 5,
  "raciocinio": "Desconfiar tanto de “impede” quanto de “não ajuda em nada”.",
  "enunciado": "A substituição do hub por um switch dificulta a captura do tráfego das outras estações por um sniffer, mas não a impede, já que técnicas como o envenenamento de ARP permitem desviar os dados na rede local.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O hub repete tudo para todas as portas, e o programa espião lê à vontade. O switch entrega só ao destino, o que atrapalha o espião. No envenenamento de ARP, o invasor engana as máquinas e faz os dados passarem pelo computador dele.",
  "pegadinha": "Pensar que o switch torna a rede imune à captura.",
  "conhecimento": "Switch dificulta a captura, mas a proteção real vem da criptografia.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-101-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "Tempo de transferência",
  "dificuldade": 5,
  "raciocinio": "Conferir a unidade antes de dividir.",
  "enunciado": "Em um link de upload de 100 Mbps, integralmente disponível, desconsideradas as perdas dos protocolos e adotado 1 GB igual a 1.000 MB, a transferência de um arquivo de 3 GB é concluída em 30 segundos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a velocidade do link é medida em bits, e o arquivo, em bytes. É preciso pôr os dois na mesma unidade.\nFórmula: tempo = tamanho ÷ velocidade.\nPasso 1: 3 GB = 3.000 MB.\nPasso 2: cada byte tem 8 bits, então 3.000 × 8 = 24.000 megabits.\nPasso 3: 24.000 ÷ 100 = 240 segundos, ou 4 minutos.\nRegra rápida: Mbps dividido por 8 dá MB por segundo. Aqui, 100 ÷ 8 = 12,5 MB por segundo.",
  "pegadinha": "Dividir 3.000 por 100 sem passar bytes para bits.",
  "conhecimento": "1 byte = 8 bits. Link em Mb, arquivo em MB.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-106-1",
  "materia": "info",
  "aula": "info-01",
  "topico": "Redes e transformação digital",
  "subassunto": "Full-duplex na rede local",
  "dificuldade": 5,
  "raciocinio": "Ver se o caminho é dividido ou exclusivo.",
  "enunciado": "Em uma rede local, a estação ligada a um hub opera em half-duplex e está sujeita a colisões, ao passo que a estação ligada diretamente à porta de um switch pode operar em full-duplex.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No hub, todos dividem o mesmo caminho. Se dois transmitem juntos, os sinais batem, e ocorre a colisão. No switch, cada porta tem um caminho próprio, e a estação consegue enviar e receber ao mesmo tempo.",
  "pegadinha": "Achar que o modo de transmissão depende só da placa de rede.",
  "conhecimento": "Hub: half-duplex e colisão. Switch: full-duplex possível.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-01-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Modelo OSI",
  "subassunto": "Camada de apresentação",
  "dificuldade": 5,
  "raciocinio": "Conferir função e posição em separado.",
  "enunciado": "No modelo OSI, a conversão do formato dos dados, a compressão e a criptografia são funções típicas da camada de sessão, situada entre a de transporte e a de apresentação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A posição da camada de sessão está certa, mas essas funções são da camada de apresentação. A de sessão cuida do diálogo: abre, mantém e encerra a conversa entre os programas.",
  "pegadinha": "Confirmar a posição da camada e não conferir a função.",
  "conhecimento": "Apresentação: formato, compressão e criptografia. Sessão: diálogo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-02-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Camada de transporte",
  "subassunto": "UDP",
  "dificuldade": 5,
  "raciocinio": "Trocar “prescinde” por “dispensa” e reler.",
  "enunciado": "O UDP é adequado à transmissão de imagens ao vivo porque prescinde do estabelecimento de conexão e da confirmação de recebimento, o que reduz o atraso à custa da garantia de entrega.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Prescinde” quer dizer dispensa. O UDP manda os dados sem combinar antes e sem esperar resposta. Fica mais rápido, mas alguns pacotes podem se perder. Em vídeo ao vivo, isso é aceitável.",
  "pegadinha": "Ler “prescinde” como “precisa”.",
  "conhecimento": "UDP: sem conexão, sem confirmação, menor atraso.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-03-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Portas",
  "subassunto": "Portas de e-mail",
  "dificuldade": 5,
  "raciocinio": "Conferir o número de cada porta, e não só o protocolo.",
  "enunciado": "Em um cliente de correio, o envio autenticado da mensagem ao servidor usa, por padrão, a porta 587, e a leitura que mantém as mensagens no servidor usa o IMAP, que, sem criptografia, atende na porta 110.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O envio pela porta 587 está certo, e o IMAP realmente deixa as mensagens no servidor. O erro é a porta: o IMAP usa a 143. A 110 é do POP3, que costuma baixar as mensagens para o computador.",
  "pegadinha": "Trocar a porta do IMAP pela do POP3.",
  "conhecimento": "SMTP 587. POP3 110. IMAP 143.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-04-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Camada de rede",
  "subassunto": "ARP e descoberta de vizinhos",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o protocolo descobre um endereço ou distribui endereços.",
  "enunciado": "Conhecido o endereço IP de um computador da mesma rede local, o protocolo ARP permite descobrir o endereço MAC correspondente, função que, nas redes IPv6, é exercida pelo DHCP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: o ARP parte do IP e descobre o MAC. No IPv6, quem faz esse trabalho é o NDP, o protocolo de descoberta de vizinhos. O DHCP tem outra função: distribuir endereços IP.",
  "pegadinha": "Atribuir ao DHCP a descoberta do MAC.",
  "conhecimento": "IPv4: ARP. IPv6: NDP.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-05-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Camadas e endereços",
  "subassunto": "Datagrama e quadro",
  "dificuldade": 5,
  "raciocinio": "Pensar em uma carta: o destino é o mesmo, mas o veículo muda em cada trecho.",
  "enunciado": "O datagrama, unidade de dados da camada de rede, leva os endereços IP de origem e de destino, ao passo que o quadro, unidade da camada de enlace, leva endereços MAC, que mudam a cada rede percorrida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O IP indica o destino final. O MAC vale só dentro de cada rede local. Quando o pacote passa por um roteador, ele é posto em um quadro novo, com outros endereços MAC.",
  "pegadinha": "Achar que o MAC de origem segue até o destino final.",
  "conhecimento": "Rede: datagrama e IP. Enlace: quadro e MAC.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-06-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Serviços de rede",
  "subassunto": "DHCP",
  "dificuldade": 5,
  "raciocinio": "Lembrar do celular que entra no Wi-Fi e já navega.",
  "enunciado": "O DHCP fornece ao computador que ingressa na rede o endereço IP, a máscara e o gateway, mas não os endereços dos servidores DNS, que devem ser informados manualmente em cada estação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O DHCP também entrega os endereços dos servidores DNS. É por isso que o computador já consegue abrir sites pelo nome assim que entra na rede, sem nenhum ajuste manual.",
  "pegadinha": "Separar o DNS das informações que o DHCP entrega.",
  "conhecimento": "DHCP entrega IP, máscara, gateway e DNS.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-02-07-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Equipamentos de rede",
  "subassunto": "Tabela MAC do switch",
  "dificuldade": 5,
  "raciocinio": "Separar o destino já conhecido do ainda desconhecido.",
  "enunciado": "Ao receber um quadro cujo endereço MAC de destino ainda não conste de sua tabela, o switch o encaminha a todas as portas, exceto àquela pela qual o quadro chegou.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O switch aprende aos poucos em que porta está cada máquina. Enquanto não conhece o destino, ele envia o quadro a todas as outras portas. Quando o destino responde, o switch anota a porta e passa a enviar só para ela.",
  "pegadinha": "Marcar como falso por lembrar que o switch envia só ao destino.",
  "conhecimento": "Destino desconhecido: o switch envia a todas as outras portas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-015-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "DNS",
  "dificuldade": 5,
  "raciocinio": "Desconfiar de regra sem exceção em protocolos.",
  "enunciado": "As consultas comuns ao DNS usam, em regra, o UDP na porta 53, mas o serviço também recorre ao TCP, na mesma porta, como ocorre quando a resposta é grande demais para um pacote UDP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A consulta ao DNS é pequena e precisa ser rápida, por isso usa o UDP. Se a resposta não cabe, a consulta é refeita pelo TCP. As duas formas usam a porta 53.",
  "pegadinha": "Achar que o DNS só funciona com UDP.",
  "conhecimento": "DNS: porta 53, UDP em regra e TCP em casos específicos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-015-2",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "UDP na videoconferência",
  "dificuldade": 5,
  "raciocinio": "Conferir o motivo, e não só a conclusão.",
  "enunciado": "Em uma videoconferência, o UDP costuma ser preferido ao TCP porque reenvia com maior rapidez os pacotes perdidos, o que evita o travamento da imagem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A preferência pelo UDP está certa, mas o motivo está errado. O UDP não reenvia nada. Ele segue em frente, porque um pedaço de vídeo atrasado já não serve. Quem reenvia é o TCP.",
  "pegadinha": "Aceitar a justificativa porque a escolha do protocolo está correta.",
  "conhecimento": "UDP não reenvia. TCP reenvia.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-042-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "SSH e Telnet",
  "dificuldade": 5,
  "raciocinio": "Conferir cada número com o seu protocolo.",
  "enunciado": "O SSH e o Telnet dão acesso remoto a um terminal, mas o primeiro, que atende por padrão na porta 23, cifra toda a sessão, enquanto o segundo, na porta 22, transmite até a senha sem criptografia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A diferença de segurança está certa: o SSH protege tudo, e o Telnet não protege nem a senha. As portas é que foram trocadas. O SSH usa a 22, e o Telnet, a 23.",
  "pegadinha": "Conferir só a criptografia e deixar passar a troca das portas.",
  "conhecimento": "SSH: 22, cifrado. Telnet: 23, aberto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-043-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Endereços privados",
  "dificuldade": 5,
  "raciocinio": "No bloco 172, conferir se o segundo número está entre 16 e 31.",
  "enunciado": "Pertencem às faixas reservadas às redes privadas os endereços IPv4 10.20.30.40, 192.168.0.15 e 172.40.10.3, motivo pelo qual não são roteados diretamente na internet.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros são privados. No bloco 172, só é privada a faixa que vai de 172.16 a 172.31. Como 40 fica fora dela, 172.40.10.3 é público.",
  "pegadinha": "Achar que todo endereço que começa por 172 é privado.",
  "conhecimento": "Privados: 10.x.x.x, 172.16 a 172.31 e 192.168.x.x.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-043-2",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Limite da faixa privada",
  "dificuldade": 5,
  "raciocinio": "Comparar o segundo número com 16 e 31.",
  "enunciado": "O endereço IPv4 172.31.200.5 pertence a uma das faixas reservadas às redes privadas, o que não ocorre com o endereço 172.32.0.5, que é público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A faixa privada do bloco 172 começa em 172.16.0.0 e termina em 172.31.255.255. O primeiro endereço está dentro, quase no fim. O segundo já passou do limite.",
  "pegadinha": "Esquecer onde a faixa termina.",
  "conhecimento": "Última faixa privada do bloco 172: 172.31.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-019-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Conexão TCP",
  "dificuldade": 5,
  "raciocinio": "Separar as duas fases: abrir a conexão e enviar.",
  "enunciado": "Antes de enviar os dados, o TCP estabelece a conexão pela troca de três mensagens (SYN, SYN-ACK e ACK) e, durante a transmissão, usa números de sequência para reordenar os segmentos que cheguem fora de ordem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As três mensagens são um cumprimento: um lado pede a conexão, o outro aceita, e o primeiro confirma. Depois, cada pedaço dos dados leva um número. Assim, quem recebe monta tudo na ordem certa e percebe o que falta.",
  "pegadinha": "Confundir a abertura da conexão, com três mensagens, com a entrega dos dados.",
  "conhecimento": "TCP: três mensagens para abrir, números para ordenar.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-027-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Tamanho do IPv6",
  "dificuldade": 5,
  "raciocinio": "Distinguir o tamanho do endereço da quantidade de endereços.",
  "enunciado": "O endereço IPv6 tem 128 bits, o quádruplo dos 32 bits do IPv4; por essa razão, a quantidade de endereços disponíveis no IPv6 é quatro vezes maior que a do IPv4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: cada bit a mais dobra a quantidade de endereços.\nFórmula: quantidade = 2 elevado ao número de bits.\nPasso 1: o IPv4 tem 2 elevado a 32, cerca de 4,3 bilhões.\nPasso 2: o IPv6 tem 2 elevado a 128.\nPasso 3: a diferença é de 96 bits. Logo, o IPv6 tem 2 elevado a 96 vezes mais endereços, e não 4 vezes.\nRegra rápida: o tamanho do endereço quadruplica, mas a quantidade explode.",
  "pegadinha": "Passar a proporção dos bits para a quantidade de endereços.",
  "conhecimento": "IPv4: 32 bits. IPv6: 128 bits. Cada bit dobra o total.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-057-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "IPv6, NAT e firewall",
  "dificuldade": 5,
  "raciocinio": "Ver se a consequência realmente decorre da causa.",
  "enunciado": "O endereço 2001:db8:65a1:8b00::1f está em notação hexadecimal, própria do IPv6, protocolo cuja adoção reduz a necessidade de NAT e, com isso, dispensa o uso de firewall.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A notação e o NAT estão certos. Com tantos endereços, cada aparelho pode ter o seu, e o NAT perde importância. Por isso mesmo o firewall continua necessário: o aparelho com endereço público pode ser alcançado de fora.",
  "pegadinha": "Tratar o NAT como se fosse a proteção da rede.",
  "conhecimento": "IPv6 reduz o NAT, mas não substitui o firewall.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-082-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Sub-redes /25",
  "dificuldade": 5,
  "raciocinio": "Achar o bloco de cada endereço.",
  "enunciado": "Dois computadores ligados ao mesmo switch, com os endereços 172.16.5.100 e 172.16.5.130 e a máscara 255.255.255.128, dependem de um roteador para se comunicar, por pertencerem a sub-redes diferentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: a máscara divide os endereços em blocos, e cada bloco é uma rede.\nPasso 1: 256 − 128 = 128. Cada bloco tem 128 endereços.\nPasso 2: o primeiro bloco vai de 0 a 127, e o segundo, de 128 a 255.\nPasso 3: o final 100 está no primeiro bloco, e o final 130, no segundo.\nConclusão: são redes diferentes. Estar no mesmo switch não basta, e é preciso um roteador.\nRegra rápida: 256 menos o último número da máscara dá o tamanho do bloco.",
  "pegadinha": "Concluir que o mesmo switch garante a mesma rede.",
  "conhecimento": "Máscara .128: blocos de 0 a 127 e de 128 a 255.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-082-2",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Endereços utilizáveis",
  "dificuldade": 5,
  "raciocinio": "Descontar o endereço da rede e o de broadcast.",
  "enunciado": "A máscara 255.255.255.192 divide um bloco /24 em quatro sub-redes, cada uma delas com 64 endereços que podem ser atribuídos a computadores.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: em toda sub-rede comum, dois endereços ficam reservados.\nPasso 1: 256 − 192 = 64. Cada sub-rede tem 64 endereços.\nPasso 2: 256 ÷ 64 = 4 sub-redes. Essa parte está certa.\nPasso 3: o primeiro endereço identifica a rede, e o último é o de broadcast, que fala com todos. Sobram 64 − 2 = 62 para os computadores.\nRegra rápida: total do bloco menos 2.",
  "pegadinha": "Usar o total de endereços como se todos fossem utilizáveis.",
  "conhecimento": "Endereços para computadores = total − 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-086-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Registros de DNS",
  "dificuldade": 5,
  "raciocinio": "Conferir a função de cada sigla, até a última.",
  "enunciado": "Entre os registros de DNS de um domínio, o MX indica o servidor que recebe as mensagens de correio, o AAAA associa o nome a um endereço IPv6, e o PTR cria um apelido que aponta para o nome canônico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "MX e AAAA estão certos. O apelido é criado pelo CNAME. O PTR faz o caminho contrário do registro A: parte do endereço IP e chega ao nome.",
  "pegadinha": "Trocar o PTR pelo CNAME.",
  "conhecimento": "A: IPv4. AAAA: IPv6. MX: e-mail. CNAME: apelido. PTR: do IP para o nome.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-089-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Portas expostas",
  "dificuldade": 5,
  "raciocinio": "Ligar o número ao serviço e o serviço ao risco.",
  "enunciado": "O risco de deixar expostas à internet as portas 3389 e 445 decorre de elas atenderem, por padrão, à área de trabalho remota e ao compartilhamento de arquivos do Windows, portas de entrada frequentes de ransomware.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A 3389 é do RDP, que abre a tela do computador à distância. A 445 é do SMB, que compartilha arquivos e impressoras. Um invasor que entra por elas alcança a máquina e os arquivos. O mais seguro é liberar esse acesso só por VPN.",
  "pegadinha": "Inverter os dois serviços ou estranhar a porta 445.",
  "conhecimento": "3389: RDP. 445: SMB.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-091-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Proxy reverso",
  "dificuldade": 5,
  "raciocinio": "Perguntar de que lado está o intermediário.",
  "enunciado": "O site protegido por proxy reverso é alcançado pelo endereço IP do intermediário, e não pelo do servidor que hospeda o conteúdo, ao qual o proxy encaminha as requisições recebidas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O proxy reverso fica na frente do site, como um porteiro. Quem visita fala com ele, e ele busca o conteúdo no servidor de verdade. O proxy direto fica do outro lado, junto do usuário, e esconde quem está acessando.",
  "pegadinha": "Confundir com o proxy direto, que esconde o usuário.",
  "conhecimento": "Reverso: protege o servidor. Direto: representa o cliente.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-095-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Ping e tracert",
  "dificuldade": 5,
  "raciocinio": "Procurar outra explicação para o silêncio: o bloqueio.",
  "enunciado": "A falta de resposta ao comando ping, que usa mensagens ICMP, demonstra que o servidor está desligado, conclusão que se confirma quando o tracert também deixa de receber respostas a partir de certo ponto do caminho.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O ping usa mesmo o ICMP, mas muitos firewalls bloqueiam essas mensagens por segurança. O servidor pode estar ligado e com o site no ar. O tracert também depende dessas respostas e sofre o mesmo bloqueio.",
  "pegadinha": "Somar dois silêncios e tratar como prova.",
  "conhecimento": "Sem resposta ao ping não quer dizer desligado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-095-2",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "TTL no tracert",
  "dificuldade": 5,
  "raciocinio": "Imaginar o contador diminuindo a cada parada.",
  "enunciado": "O tracert descobre os roteadores do caminho enviando pacotes com valores crescentes de TTL: o equipamento em que esse contador se esgota descarta o pacote e devolve uma mensagem ICMP de tempo excedido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O TTL é um contador que perde 1 em cada roteador. Com TTL 1, o pacote para no primeiro roteador, que avisa. Com TTL 2, para no segundo, e assim por diante. Os avisos formam a lista do caminho.",
  "pegadinha": "Achar que o TTL mede segundos ou que o destino informa a rota.",
  "conhecimento": "TTL crescente revela um roteador por vez.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-096-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Comandos de rede do Windows",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o ARP trabalha com endereços, e não com nomes.",
  "enunciado": "No Windows, o comando netstat -ano relaciona as conexões ativas e as portas em escuta ao número do processo responsável, ao passo que o arp -a exibe os nomes de domínio consultados recentemente pela máquina.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O netstat está certo. O arp -a mostra outra coisa: os pares de endereço IP e endereço MAC da rede local. Os domínios consultados aparecem com o ipconfig /displaydns.",
  "pegadinha": "Trocar a tabela ARP pelo cache do DNS.",
  "conhecimento": "arp -a: IP e MAC. ipconfig /displaydns: domínios consultados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-102-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Abreviação do IPv6",
  "dificuldade": 5,
  "raciocinio": "Contar quantas vezes o :: aparece.",
  "enunciado": "O endereço IPv6 2001:0db8:0000:0000:00a1:0000:0000:0001 pode ser abreviado para 2001:db8::a1::1, com a supressão dos zeros à esquerda e das sequências de grupos nulos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Tirar os zeros à esquerda está certo. O sinal :: também existe, mas só pode aparecer uma vez no endereço. Com dois, ninguém saberia quantos grupos de zeros há em cada um. Uma forma válida é 2001:db8::a1:0:0:1.",
  "pegadinha": "Usar :: duas vezes, já que há duas sequências de zeros.",
  "conhecimento": "No IPv6, :: aparece no máximo uma vez.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-102-2",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Multicast e loopback",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas informações em separado.",
  "enunciado": "O IPv6 não emprega broadcast, recorrendo ao multicast para alcançar vários dispositivos de uma só vez, e seu endereço de loopback, equivalente ao 127.0.0.1 do IPv4, é representado por ::1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No broadcast, a mensagem vai para todos da rede. No multicast, vai só para o grupo interessado, o que poupa tráfego. O loopback é o endereço com que a máquina fala com ela mesma.",
  "pegadinha": "Achar que o IPv6 manteve o broadcast.",
  "conhecimento": "IPv6: multicast no lugar do broadcast e loopback ::1.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-04-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Confiabilidade sobre UDP",
  "dificuldade": 5,
  "raciocinio": "Ver em qual camada está o controle.",
  "enunciado": "Embora o UDP não garanta a entrega dos dados, a aplicação que o utiliza pode, por conta própria, controlar e reenviar o que se perdeu, sem que o protocolo de transporte passe a ser confiável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O UDP apenas envia. Se o programa precisa de garantia, ele mesmo confere o que chegou e pede de novo. O controle fica no programa, na camada de aplicação, e o UDP continua igual.",
  "pegadinha": "Concluir que quem usa UDP nunca recupera dados perdidos.",
  "conhecimento": "UDP não garante, mas a aplicação pode garantir.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-05-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "SMTP, IMAP e POP3",
  "dificuldade": 5,
  "raciocinio": "Lembrar do e-mail igual no celular e no computador: é IMAP.",
  "enunciado": "O SMTP é usado tanto no envio da mensagem pelo cliente de correio quanto na transferência entre servidores; já o IMAP, usado na leitura, baixa as mensagens e, em sua configuração típica, retira-as do servidor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O SMTP está certo nas duas tarefas. A descrição da leitura é a do POP3. O IMAP deixa as mensagens no servidor e mostra as mesmas pastas em todos os aparelhos.",
  "pegadinha": "Atribuir ao IMAP o funcionamento do POP3.",
  "conhecimento": "IMAP: fica no servidor. POP3: baixa para o aparelho.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-06-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Convivência entre IPv4 e IPv6",
  "dificuldade": 5,
  "raciocinio": "Distinguir conviver de ser compatível.",
  "enunciado": "O esgotamento dos endereços IPv4 levou à adoção do IPv6, mas os dois protocolos não se comunicam diretamente entre si, o que exige, na transição, soluções como pilha dupla, túneis ou tradução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Um aparelho que só tem IPv4 não entende um que só tem IPv6. Na pilha dupla, o aparelho usa os dois. No túnel, um protocolo viaja dentro do outro. Na tradução, um equipamento converte os endereços.",
  "pegadinha": "Achar que o IPv6 conversa sozinho com o IPv4, por ser mais novo.",
  "conhecimento": "IPv4 e IPv6 convivem, mas precisam de uma ponte.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-09-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "Camadas dos equipamentos",
  "dificuldade": 5,
  "raciocinio": "Ligar o IP à camada de rede.",
  "enunciado": "O switch convencional atua na camada de enlace e encaminha quadros pelo endereço MAC, enquanto o roteador, que atua na camada de transporte, interliga redes e escolhe o caminho dos pacotes pelo endereço IP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O switch está certo, e a função do roteador também. O erro é a camada: quem usa o endereço IP trabalha na camada de rede. A de transporte cuida de portas, com o TCP e o UDP.",
  "pegadinha": "Conferir a função e não conferir a camada.",
  "conhecimento": "Switch: enlace. Roteador: rede.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-10-1",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet e TCP/IP",
  "subassunto": "MAC e IMEI",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que muda fisicamente com a troca.",
  "enunciado": "O endereço MAC, de 48 bits, identifica a interface de rede, ao passo que o IMEI identifica o aparelho celular; a troca do chip da operadora não altera nenhum dos dois.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O MAC pertence à placa de rede, e o IMEI, ao telefone. O chip identifica a linha, isto é, o cliente da operadora. Trocar o chip muda a linha, mas o aparelho continua o mesmo.",
  "pegadinha": "Achar que o IMEI está ligado ao chip.",
  "conhecimento": "MAC: placa de rede. IMEI: aparelho. Chip: linha.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-01-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Extranet",
  "subassunto": "Acesso de parceiros",
  "dificuldade": 5,
  "raciocinio": "Separar por onde se passa de onde se chega.",
  "enunciado": "A empresa credenciada que, com login e pela internet, envia laudos a uma parte do sistema interno do órgão utiliza uma extranet, ambiente que, por ser alcançado pela internet, deixa de integrar a rede privada da instituição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O nome está certo: é uma extranet. Ela continua sendo parte da rede privada, aberta só a pessoas de fora que foram autorizadas. A internet é apenas o caminho usado para chegar até ela.",
  "pegadinha": "Confundir o caminho, que é público, com o ambiente, que é privado.",
  "conhecimento": "Extranet: rede privada com acesso externo autorizado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-02-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Intranet",
  "subassunto": "Tecnologia da intranet",
  "dificuldade": 5,
  "raciocinio": "Comparar o acesso, e não a ferramenta.",
  "enunciado": "A intranet emprega os mesmos protocolos e programas da internet, como TCP/IP, HTTP e navegadores, de modo que o que a distingue é a restrição de acesso, e não a tecnologia utilizada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quem usa a intranet abre páginas no navegador, do mesmo jeito que na internet. A diferença é quem pode entrar: só o pessoal autorizado pela organização.",
  "pegadinha": "Imaginar que a intranet precisa de protocolos próprios.",
  "conhecimento": "Intranet: tecnologia da internet com acesso restrito.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-03-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "VPN",
  "subassunto": "Túnel na internet",
  "dificuldade": 5,
  "raciocinio": "Identificar o caminho, que é público, e a proteção, que é o túnel.",
  "enunciado": "A VPN permite interligar unidades distantes pela infraestrutura pública da internet, sem a contratação de enlaces dedicados, pois protege os dados por meio de tunelamento, em geral combinado com criptografia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O túnel embrulha os dados e os leva pela internet comum. A criptografia embaralha o conteúdo, para que ninguém leia no caminho. Assim, o órgão tem uma ligação privada sem pagar por um cabo só dele.",
  "pegadinha": "Achar que rede privada exige cabo próprio.",
  "conhecimento": "VPN: ligação privada sobre rede pública.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-04-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Comparação",
  "subassunto": "Alcance da extranet",
  "dificuldade": 5,
  "raciocinio": "Comparar “parte desse ambiente” com “acesso integral”.",
  "enunciado": "A intranet atende ao público interno da organização, e a extranet estende parte desse ambiente a fornecedores e parceiros, os quais, uma vez autorizados, passam a ter acesso integral à rede interna.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A comparação começa bem. O exagero está no fim: o parceiro vê só a parte que foi liberada para ele. O restante da rede interna continua fechado.",
  "pegadinha": "Entender que autorização significa acesso a tudo.",
  "conhecimento": "Extranet: só uma parte, só para autorizados.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-05-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Intranet",
  "subassunto": "Queda do link",
  "dificuldade": 5,
  "raciocinio": "Desenhar o caminho dos dados até o servidor.",
  "enunciado": "A queda do link de internet de um posto não impede, por si só, o acesso dos agentes ao sistema da intranet hospedado em servidor do próprio prédio, desde que a rede local continue em funcionamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O computador e o servidor estão no mesmo prédio e se falam pela rede interna. Os dados nem passam pela internet. Se o servidor ficasse em outra cidade, a queda do link atrapalharia.",
  "pegadinha": "Achar que intranet depende sempre de internet.",
  "conhecimento": "Servidor local e rede local: a intranet funciona sem internet.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-03-06-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Acesso remoto",
  "subassunto": "Limites da VPN",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que fica fora do túnel.",
  "enunciado": "O servidor que, em viagem, acessa o sistema do órgão por VPN tem os dados protegidos no trajeto até a rede interna, o que torna desnecessária a proteção do próprio equipamento contra códigos maliciosos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A VPN protege só o caminho. Se o computador estiver com um vírus, o invasor pode ver a tela e o teclado e até entrar no órgão pelo mesmo túnel. Antivírus e atualizações continuam necessários.",
  "pegadinha": "Tratar a VPN como proteção completa.",
  "conhecimento": "VPN protege o trajeto, e não o computador.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-012-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Redes privadas e VPN",
  "subassunto": "HTTPS e login",
  "dificuldade": 5,
  "raciocinio": "Separar as duas perguntas: alguém lê no caminho? Quem está entrando?",
  "enunciado": "O uso de HTTPS em um portal interno cifra a comunicação entre o navegador e o servidor e dispensa o controle de acesso por login, uma vez que terceiros não conseguem ler os dados transmitidos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O HTTPS embaralha os dados no caminho, mas não pergunta quem está acessando. Sem login, qualquer pessoa que chegasse ao portal veria tudo, só que com a conexão cifrada.",
  "pegadinha": "Confundir proteger o caminho com saber quem entrou.",
  "conhecimento": "HTTPS: sigilo no trajeto. Login: identificação do usuário.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q43-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Redes privadas e VPN",
  "subassunto": "Onde termina o túnel",
  "dificuldade": 5,
  "raciocinio": "Marcar onde o túnel começa e onde acaba.",
  "enunciado": "Quando o agente navega por uma VPN, os sites visitados registram como origem o endereço IP do servidor VPN, e os dados permanecem cifrados pelo túnel até o site de destino, ainda que este não utilize HTTPS.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A troca do endereço IP está certa. Mas o túnel termina no servidor da VPN. Dali até o site, os dados seguem pela internet comum. Se o site não usa HTTPS, esse trecho fica aberto.",
  "pegadinha": "Achar que o túnel vai até o site visitado.",
  "conhecimento": "O túnel vai do aparelho ao servidor VPN, e não ao site.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-020-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Redes privadas e VPN",
  "subassunto": "Provedor de VPN",
  "dificuldade": 5,
  "raciocinio": "Ver quem está nas pontas do túnel.",
  "enunciado": "A VPN protege o tráfego em redes Wi-Fi públicas contra a leitura por outros usuários da mesma rede, mas não impede que o próprio provedor do serviço de VPN registre as conexões realizadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na rede do hotel ou do aeroporto, os outros veem só dados embaralhados. Já o provedor da VPN está na ponta do túnel, e é por ele que as conexões passam. Ele pode guardar registros, se quiser.",
  "pegadinha": "Achar que a VPN garante anonimato total.",
  "conhecimento": "VPN esconde dos vizinhos de rede, e não do provedor da VPN.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-08-1",
  "materia": "info",
  "aula": "info-03",
  "topico": "Redes privadas e VPN",
  "subassunto": "Intranet fora do prédio",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem acessa, e não de onde.",
  "enunciado": "Embora tenha acesso restrito, a intranet pode ser utilizada por pessoal autorizado que esteja fora do prédio da organização, por exemplo mediante VPN, sem que isso a transforme em extranet.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que define a intranet é o público interno, e não o lugar. O servidor em casa continua sendo público interno. Seria extranet se o acesso fosse aberto a gente de fora, como fornecedores.",
  "pegadinha": "Chamar de extranet todo acesso feito de fora do prédio.",
  "conhecimento": "Intranet: público interno, mesmo à distância.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-01-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Modelos de serviço",
  "subassunto": "PaaS",
  "dificuldade": 5,
  "raciocinio": "Listar o que sobra para o cliente.",
  "enunciado": "O desenvolvedor que publica sua aplicação em ambiente pronto, mantido pelo provedor, sem administrar servidores nem sistema operacional, mas responsável pelo código e pelos dados, utiliza o modelo de plataforma como serviço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na plataforma como serviço (PaaS), o provedor entrega tudo preparado para rodar o programa. O cliente leva só o código e os dados. Se ele tivesse de cuidar do sistema operacional, seria infraestrutura como serviço (IaaS).",
  "pegadinha": "Confundir com SaaS, em que o programa já vem pronto.",
  "conhecimento": "PaaS: o cliente cuida da aplicação e dos dados.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-02-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Características da nuvem",
  "subassunto": "Elasticidade rápida",
  "dificuldade": 5,
  "raciocinio": "Pensar em um elástico, que estica e volta.",
  "enunciado": "A elasticidade rápida permite ampliar e também reduzir os recursos conforme a demanda, inclusive de forma automática, e faz com que a capacidade disponível pareça ilimitada ao usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Se o acesso cresce, entram mais recursos. Se diminui, eles são devolvidos. Como isso é rápido, o usuário tem a impressão de que nunca vai faltar espaço.",
  "pegadinha": "Achar que elasticidade é só crescer.",
  "conhecimento": "Elasticidade: aumenta e diminui conforme o uso.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-03-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Características da nuvem",
  "subassunto": "Escalabilidade",
  "dificuldade": 5,
  "raciocinio": "Perguntar se cresceu a máquina ou a quantidade delas.",
  "enunciado": "Enquanto a escalabilidade vertical amplia a capacidade de uma mesma máquina e encontra limite no próprio hardware, a horizontal acrescenta máquinas que passam a dividir a carga.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na vertical, a mesma máquina ganha mais memória ou processador, e um dia não cabe mais nada. Na horizontal, entram outras máquinas para ajudar, e o trabalho é repartido.",
  "pegadinha": "Inverter vertical e horizontal.",
  "conhecimento": "Vertical: máquina mais forte. Horizontal: mais máquinas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-04-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Modelos de implantação",
  "subassunto": "Nuvem comunitária",
  "dificuldade": 5,
  "raciocinio": "Separar quem usa de quem administra.",
  "enunciado": "A nuvem compartilhada por órgãos com requisitos comuns de segurança classifica-se como comunitária, modelo em que a infraestrutura deve ser administrada pelos próprios participantes, vedada a gestão por terceiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O nome está certo: é a nuvem de um grupo com interesses em comum. Mas a gestão pode ficar com os participantes, com uma empresa contratada ou com os dois juntos.",
  "pegadinha": "Aceitar a proibição depois de um conceito correto.",
  "conhecimento": "Comunitária: uso do grupo, gestão própria ou de terceiro.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-05-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Características da nuvem",
  "subassunto": "Serviço medido",
  "dificuldade": 5,
  "raciocinio": "Distinguir medir de cobrar.",
  "enunciado": "O serviço medido permite monitorar, controlar e informar o uso dos recursos, com transparência para o provedor e para o cliente, característica que, por pressupor cobrança pelo consumo, não se aplica às nuvens privadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Medir o uso é uma característica de toda nuvem, inclusive da privada. O órgão pode medir quanto cada setor consome sem cobrar nada por isso. A cobrança é uma utilidade possível da medição, e não um requisito.",
  "pegadinha": "Ligar medição a pagamento e excluir a nuvem privada.",
  "conhecimento": "Serviço medido vale para qualquer tipo de nuvem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-06-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Virtualização",
  "subassunto": "Isolamento das máquinas virtuais",
  "dificuldade": 5,
  "raciocinio": "Ver onde está a falha: na máquina virtual ou na física.",
  "enunciado": "Por meio do hipervisor, um mesmo equipamento físico executa vários sistemas operacionais isolados, de modo que a falha do sistema de uma máquina virtual não interrompe, em regra, as demais, ao contrário da falha do próprio equipamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada máquina virtual funciona como um computador separado. Se uma trava, as outras seguem. Mas todas dependem do mesmo aparelho físico: se ele para, param todas.",
  "pegadinha": "Achar que o isolamento protege também contra a falha do aparelho.",
  "conhecimento": "Hipervisor: programa que cria e separa as máquinas virtuais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-04-07-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Vantagens e limites",
  "subassunto": "Responsabilidade pelos dados",
  "dificuldade": 5,
  "raciocinio": "Conferir as três afirmações, com atenção à última.",
  "enunciado": "A adoção da nuvem reduz o investimento inicial em equipamentos próprios, mas torna o serviço dependente da conexão e transfere ao provedor a responsabilidade do órgão pela proteção dos dados pessoais que ele trata.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A economia inicial e a dependência da rede estão certas. Mas o órgão decide o uso dos dados e continua responsável por eles perante a LGPD. O provedor também tem deveres, sem tirar os do órgão.",
  "pegadinha": "Pensar que contratar a nuvem passa o problema adiante.",
  "conhecimento": "Na nuvem, o órgão continua responsável pelos dados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-014-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Controle do cliente",
  "dificuldade": 5,
  "raciocinio": "Comparar os extremos: IaaS e SaaS.",
  "enunciado": "Nos modelos de serviço em nuvem, o controle do cliente sobre os recursos tecnológicos aumenta na ordem IaaS, PaaS e SaaS, e a parcela administrada pelo provedor diminui na mesma ordem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "É o contrário. Na IaaS, o cliente cuida de quase tudo acima do equipamento. Na PaaS, só da aplicação e dos dados. No SaaS, usa o programa pronto. Nessa ordem, o controle do cliente diminui, e o trabalho do provedor aumenta.",
  "pegadinha": "Decorar as siglas na ordem e não conferir o sentido.",
  "conhecimento": "Mais controle do cliente: IaaS. Menos: SaaS.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-041-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Nuvem híbrida",
  "dificuldade": 5,
  "raciocinio": "Procurar os dois elementos: são distintas e estão ligadas.",
  "enunciado": "Na nuvem híbrida, duas ou mais infraestruturas distintas, como uma privada e uma pública, conservam a própria individualidade, mas são ligadas por tecnologia que permite a portabilidade de dados e aplicações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Híbrida é a mistura de tipos de nuvem que conversam entre si. O órgão pode guardar o que é sigiloso na parte privada e usar a pública nos dias de muito acesso. As duas não viram uma só.",
  "pegadinha": "Achar que as nuvens se fundem em uma única.",
  "conhecimento": "Híbrida: nuvens diferentes, ligadas, com portabilidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-059-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Responsabilidade no SaaS",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem sabe quais servidores podem ver cada dado.",
  "enunciado": "No modelo SaaS, como o provedor mantém a infraestrutura e a própria aplicação, cabem também a ele a gestão das contas dos usuários e a definição das permissões de acesso aos dados do cliente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O provedor cuida do equipamento e do programa. Quem decide quais pessoas entram e o que cada uma vê é o cliente. Se ele libera um arquivo para todos, o erro é dele.",
  "pegadinha": "Achar que, no SaaS, o cliente não tem nenhuma responsabilidade.",
  "conhecimento": "No SaaS, dados, contas e permissões são do cliente.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-010-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Sincronização e backup",
  "dificuldade": 5,
  "raciocinio": "Imaginar o que acontece ao apagar o arquivo.",
  "enunciado": "A sincronização de pastas com a nuvem permite acessar os arquivos em vários dispositivos e substitui a cópia de segurança, já que a exclusão de um arquivo no computador não se reflete na pasta mantida pelo provedor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sincronizar é deixar tudo igual nos dois lados. Se o arquivo é apagado no computador, some também na nuvem, salvo se ainda estiver na lixeira. O backup é uma cópia separada, que não acompanha a exclusão.",
  "pegadinha": "Tratar sincronização e backup como a mesma coisa.",
  "conhecimento": "Sincronizar: espelhar. Backup: guardar cópia separada.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-033-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "IaaS",
  "dificuldade": 5,
  "raciocinio": "Achar a linha que separa o cliente do provedor.",
  "enunciado": "A contratação de máquinas virtuais, armazenamento e rede, com liberdade para escolher o sistema operacional, caracteriza a IaaS, ainda que o cliente não controle os servidores físicos nem a camada de virtualização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na infraestrutura como serviço, o cliente recebe uma espécie de computador vazio e instala o que quiser. O equipamento de verdade e o programa que cria as máquinas virtuais ficam com o provedor.",
  "pegadinha": "Achar que IaaS dá controle até sobre o equipamento físico.",
  "conhecimento": "IaaS: do sistema operacional para cima, é do cliente.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-241-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Responsabilidade na IaaS",
  "dificuldade": 5,
  "raciocinio": "Dividir as camadas e pôr um dono em cada uma.",
  "enunciado": "No modelo IaaS, compete ao cliente aplicar as atualizações de segurança do sistema operacional instalado na máquina virtual, e ao provedor, manter atualizado o hipervisor em que ela é executada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O sistema operacional foi escolhido e instalado pelo cliente, então ele cuida das correções. O hipervisor é o programa do provedor que faz as máquinas virtuais funcionarem, e fica por conta dele.",
  "pegadinha": "Achar que o provedor atualiza tudo porque a máquina está na nuvem dele.",
  "conhecimento": "IaaS: sistema é do cliente, hipervisor é do provedor.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-01-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Exemplos de cada modelo",
  "dificuldade": 5,
  "raciocinio": "Ver quem cuida do sistema operacional.",
  "enunciado": "O correio eletrônico acessado pelo navegador, sem instalação, é exemplo de SaaS, e o aluguel de servidor virtual no qual o próprio cliente instala o sistema operacional e o banco de dados é exemplo de PaaS.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O e-mail pronto é SaaS. No segundo caso, o cliente instala até o sistema operacional. Isso é IaaS. Na PaaS, esse sistema já viria pronto e mantido pelo provedor.",
  "pegadinha": "Chamar de PaaS porque há um banco de dados.",
  "conhecimento": "Cliente instala o sistema operacional: IaaS.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-02-1",
  "materia": "info",
  "aula": "info-04",
  "topico": "Computação em nuvem",
  "subassunto": "Nuvem pública e privada",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem usa, e não onde fica.",
  "enunciado": "A nuvem privada é de uso exclusivo de uma organização, ainda que hospedada nas instalações de terceiro, ao passo que, na pública, a mesma infraestrutura física atende a vários clientes, separados logicamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que define a privada é o uso exclusivo, e não o endereço do equipamento. Na pública, os clientes dividem o mesmo equipamento, mas um não enxerga os dados do outro.",
  "pegadinha": "Achar que nuvem privada precisa ficar no prédio do órgão.",
  "conhecimento": "Privada: uso exclusivo. Pública: aberta a muitos clientes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-01-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Operadores de busca",
  "subassunto": "Aspas e hífen",
  "dificuldade": 5,
  "raciocinio": "Conferir o espaço em cada operador.",
  "enunciado": "Na pesquisa “lei seca” -cerveja, as aspas exigem a expressão exata, e o hífen exclui as páginas que contenham a palavra seguinte, efeito que se mantém se for inserido um espaço entre o hífen e a palavra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As aspas e a exclusão estão certas. O hífen, porém, precisa estar colado à palavra. Com um espaço no meio, ele deixa de funcionar como comando de exclusão.",
  "pegadinha": "Deixar passar o detalhe do espaço.",
  "conhecimento": "Hífen de exclusão: colado à palavra e com espaço antes dele.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-02-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Operadores de busca",
  "subassunto": "Intervalo de números",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o filtro olha o texto ou a data.",
  "enunciado": "A pesquisa radar 2020..2024 traz páginas que contenham o termo e números situados nesse intervalo, o que não equivale a restringir os resultados às páginas publicadas entre 2020 e 2024.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os dois pontos seguidos procuram números no texto da página. Uma página de 2026 que cite o ano de 2021 pode aparecer. Para filtrar pela data de publicação, usa-se a ferramenta de período do buscador.",
  "pegadinha": "Confundir o número escrito na página com a data em que ela foi publicada.",
  "conhecimento": "Dois pontos seguidos: intervalo de números no texto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-03-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Como o buscador funciona",
  "subassunto": "Índice do buscador",
  "dificuldade": 5,
  "raciocinio": "Comparar com o índice de um livro, que é feito antes.",
  "enunciado": "Os rastreadores percorrem a internet e alimentam o índice antes das pesquisas, razão pela qual uma página recém-publicada pode ainda não aparecer nos resultados, embora já esteja acessível pelo endereço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O buscador não varre a internet na hora da pergunta. Ele consulta uma lista pronta, o índice. Enquanto a página nova não entra nessa lista, só chega a ela quem digita o endereço.",
  "pegadinha": "Pensar que a busca é feita ao vivo em toda a internet.",
  "conhecimento": "Primeiro rastreia, depois indexa, e só então responde.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-04-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Como o buscador funciona",
  "subassunto": "PageRank",
  "dificuldade": 5,
  "raciocinio": "Desconfiar de “peso igual a todos”.",
  "enunciado": "O PageRank estima a relevância de uma página com base nos links que ela recebe de outras, atribuindo peso igual a todos eles, independentemente da importância das páginas de origem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ideia dos links recebidos está certa, mas o peso não é igual. Um link de um site importante vale mais que o de um site desconhecido. Contam a quantidade e a qualidade.",
  "pegadinha": "Reduzir o PageRank à contagem de links.",
  "conhecimento": "PageRank: quantidade e qualidade dos links recebidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-05-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Como o buscador funciona",
  "subassunto": "SEO e anúncios",
  "dificuldade": 5,
  "raciocinio": "Ver se a posição foi conquistada ou comprada.",
  "enunciado": "O SEO reúne técnicas de conteúdo e de estrutura destinadas a melhorar a posição da página nos resultados orgânicos, posição que também pode ser obtida mediante pagamento por clique ao buscador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A definição de SEO está certa. Mas resultado orgânico é justamente o que não se compra. Quem paga por clique aparece na área de anúncios, marcada como patrocinada.",
  "pegadinha": "Misturar resultado orgânico com anúncio.",
  "conhecimento": "SEO: orgânico, sem pagar ao buscador. Anúncio: pago.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-05-06-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Operadores de busca",
  "subassunto": "Inurl e intitle",
  "dificuldade": 5,
  "raciocinio": "Traduzir o nome em inglês de cada operador.",
  "enunciado": "O operador inurl:multas restringe os resultados às páginas em cujo endereço apareça o termo, e o intitle:multas, àquelas em cujo título ele conste, admitindo-se a combinação de ambos com o operador site:.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "URL é o endereço da página, e title é o título. Cada operador olha para um desses lugares. O site: limita o domínio e pode ser usado junto com os dois.",
  "pegadinha": "Trocar endereço por título ou achar que operadores não se combinam.",
  "conhecimento": "inurl: endereço. intitle: título. site: domínio.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-022-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Pesquisa na web",
  "subassunto": "Escrita dos operadores",
  "dificuldade": 5,
  "raciocinio": "Conferir a escrita exata de cada comando.",
  "enunciado": "No Google, o operador site: deve ser escrito sem espaço entre os dois-pontos e o domínio, e o conectivo OR precisa estar em letras maiúsculas para ser interpretado como operador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Com um espaço depois dos dois-pontos, o comando deixa de funcionar. O mesmo vale para o “or” em minúsculas, que o buscador trata como palavra comum, e não como a opção “ou”.",
  "pegadinha": "Achar que o buscador ignora espaços e maiúsculas em todos os casos.",
  "conhecimento": "site: sem espaço. OR sempre em maiúsculas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-023-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Pesquisa na web",
  "subassunto": "Exclusão de domínio",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o efeito é da pesquisa ou do buscador inteiro.",
  "enunciado": "A pesquisa recurso de multa -site:exemplo.com traz páginas sobre o tema em quaisquer domínios, salvo as do domínio indicado, que, com essa instrução, é retirado do índice do buscador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O efeito na pesquisa está certo: as páginas daquele domínio não aparecem. Mas isso vale só para aquela consulta. O site continua no índice e volta a aparecer na busca seguinte.",
  "pegadinha": "Confundir esconder do resultado com apagar do índice.",
  "conhecimento": "Operador muda a consulta, e não o índice.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-024-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Pesquisa na web",
  "subassunto": "Operador OR",
  "dificuldade": 5,
  "raciocinio": "Traduzir o conectivo antes de julgar.",
  "enunciado": "A pesquisa “cinto de segurança” OR “cadeirinha infantil” site:gov.br limita-se às páginas de domínios terminados em gov.br que contenham, simultaneamente, as duas expressões exatas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O limite ao gov.br e as expressões exatas estão certos. O OR quer dizer “ou”: basta uma das expressões. Para exigir as duas, bastaria escrevê-las sem o OR.",
  "pegadinha": "Ler o OR como se fosse “e”.",
  "conhecimento": "OR: uma ou outra. Sem OR: todas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-07-1",
  "materia": "info",
  "aula": "info-05",
  "topico": "Pesquisa na web",
  "subassunto": "Filtro de formato",
  "dificuldade": 5,
  "raciocinio": "Tirar um filtro por vez e ver o que muda.",
  "enunciado": "A pesquisa “direção defensiva” site:gov.br filetype:pdf traz somente arquivos PDF de domínios governamentais com a expressão exata; retirado o filetype:pdf, tanto páginas quanto arquivos PDF podem ser exibidos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O filetype: escolhe o formato do arquivo. Sem ele, o buscador mostra todos os formatos, e o PDF continua entre eles. Os outros dois filtros, aspas e site:, seguem valendo.",
  "pegadinha": "Achar que, sem o filetype:, os PDFs somem.",
  "conhecimento": "Retirar um filtro amplia o resultado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-01-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Multimídia",
  "subassunto": "Contêiner e codec",
  "dificuldade": 5,
  "raciocinio": "Separar a caixa do conteúdo.",
  "enunciado": "O arquivo .mkv é um contêiner capaz de reunir vídeo, várias faixas de áudio e legendas, e a forma de compressão desses dados é definida pelo próprio contêiner, e não pelos codecs empregados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O contêiner é a caixa que guarda tudo junto. Quem comprime e descomprime o vídeo e o áudio são os codecs. Por isso dois arquivos .mkv podem ter qualidade e tamanho bem diferentes.",
  "pegadinha": "Atribuir à extensão do arquivo o trabalho do codec.",
  "conhecimento": "Contêiner guarda. Codec comprime e descomprime.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-02-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Multimídia",
  "subassunto": "Streaming e buffer",
  "dificuldade": 5,
  "raciocinio": "Distinguir guardar alguns segundos de baixar tudo.",
  "enunciado": "No streaming, o conteúdo é reproduzido à medida que os dados chegam, com o auxílio de uma memória temporária, o buffer, que compensa oscilações da rede, sem que o arquivo completo precise ser baixado antes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O programa guarda alguns segundos de vídeo adiantados. Se a rede falha um pouco, ele usa essa reserva, e a imagem não trava. Por isso o vídeo demora um instante para começar.",
  "pegadinha": "Achar que a espera inicial é o arquivo inteiro sendo baixado.",
  "conhecimento": "Streaming: assiste enquanto recebe. Buffer: pequena reserva.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-03-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Acesso remoto",
  "subassunto": "SSH e SFTP",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o S de SFTP vem do SSH.",
  "enunciado": "O SSH, que atende por padrão na porta 22, permite administrar equipamentos à distância por linha de comando, com criptografia, e serve também de base para a transferência segura de arquivos pelo SFTP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O SSH cria um canal cifrado entre dois computadores. Por esse canal passam comandos e também arquivos. O SFTP usa esse mesmo canal e a mesma porta, diferentemente do FTP comum, que não cifra nada.",
  "pegadinha": "Achar que o SSH serve só para digitar comandos.",
  "conhecimento": "SFTP roda sobre o SSH, na porta 22.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-04-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Acesso remoto",
  "subassunto": "Área de trabalho remota",
  "dificuldade": 5,
  "raciocinio": "Conferir as três afirmações, até a última.",
  "enunciado": "A Conexão de Área de Trabalho Remota do Windows permite ver e operar a tela de outro computador à distância, usa por padrão a porta 3389 e depende da instalação de programa de terceiro na máquina que inicia o acesso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A função e a porta estão certas. O programa, porém, já vem com o Windows, e não é preciso instalar nada de outra empresa para iniciar o acesso.",
  "pegadinha": "Confundir com ferramentas de acesso remoto de outras empresas.",
  "conhecimento": "Área de Trabalho Remota: recurso do próprio Windows, porta 3389.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-05-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Listas e grupos",
  "subassunto": "Lista de discussão",
  "dificuldade": 5,
  "raciocinio": "Ver onde se lê e onde se responde.",
  "enunciado": "Na lista de discussão, a mensagem enviada ao endereço do grupo é distribuída aos assinantes, que a recebem na própria caixa de correio, mas só podem respondê-la pela página do grupo na internet.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A distribuição por e-mail está certa. A resposta também é feita por e-mail: o assinante responde, e a lista repassa a todos. Quem depende de uma página é o fórum.",
  "pegadinha": "Misturar a lista com o fórum na parte final.",
  "conhecimento": "Lista: tudo por e-mail. Fórum: tudo na página.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-06-06-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Multimídia",
  "subassunto": "Formatos de áudio e vídeo",
  "dificuldade": 5,
  "raciocinio": "Separar vídeo de áudio e, no áudio, quem perde dados.",
  "enunciado": "Os formatos .mp4, .mov e .wmv são usados para vídeo, ao passo que .flac, .wav e .mp3 são usados para áudio, e, destes três, apenas o último emprega compressão com perda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O .mp3 descarta parte do som para ficar pequeno. O .flac comprime sem perder nada. O .wav, em geral, guarda o som sem compressão e fica grande.",
  "pegadinha": "Achar que toda compressão perde qualidade.",
  "conhecimento": "MP3: com perda. FLAC: sem perda. WAV: em geral, sem compressão.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-025-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Mídia, grupos e Telnet/SSH",
  "subassunto": "Comunicação assíncrona",
  "dificuldade": 5,
  "raciocinio": "Perguntar se todos precisam estar presentes.",
  "enunciado": "O fórum e a lista de discussão são formas de comunicação assíncrona, pois a participação independe de os envolvidos estarem conectados ao mesmo tempo, e ambos admitem a aprovação das mensagens por um moderador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Assíncrona é a conversa em que cada um lê e responde quando pode. Isso vale para os dois. Nos dois também pode haver uma pessoa que aprova a mensagem antes de ela aparecer.",
  "pegadinha": "Achar que a lista é síncrona porque todos recebem o e-mail juntos.",
  "conhecimento": "Assíncrona: cada um no seu tempo. Síncrona: todos juntos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-026-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Mídia, grupos e Telnet/SSH",
  "subassunto": "Síncrona e assíncrona",
  "dificuldade": 5,
  "raciocinio": "Ver se quem fala e quem ouve estão conectados na mesma hora.",
  "enunciado": "A resposta publicada em um fórum dias depois da abertura do tópico ilustra a comunicação assíncrona, e o servidor que assiste hoje à gravação da videochamada realizada ontem pelo grupo participa de comunicação síncrona.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O fórum está certo. A videochamada foi síncrona só para quem estava nela na hora. Quem vê a gravação no dia seguinte recebe a informação em outro momento, e isso é assíncrono.",
  "pegadinha": "Classificar pela ferramenta, e não pelo momento do contato.",
  "conhecimento": "O que define é o tempo: junto ou em momentos diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-prf14-q50-1",
  "materia": "info",
  "aula": "info-06",
  "topico": "Mídia, grupos e Telnet/SSH",
  "subassunto": "Webcast",
  "dificuldade": 5,
  "raciocinio": "Testar com a transmissão ao vivo.",
  "enunciado": "O webcast é o serviço de transmissão de áudio e vídeo pela Web no estilo da programação de TV, apoiado na tecnologia de streaming, em que a reprodução se inicia após o recebimento integral do arquivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O webcast é mesmo a programação transmitida pela Web, e ele usa o streaming. Mas, no streaming, a pessoa assiste enquanto os dados chegam, sem esperar o arquivo inteiro. Em uma transmissão ao vivo, aliás, nem existe arquivo completo.",
  "pegadinha": "Aprovar o item pelo conceito de webcast e não conferir o de streaming.",
  "conhecimento": "Webcast: serviço. Streaming: tecnologia de fluxo contínuo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-01-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Conceito",
  "subassunto": "Rede social e mídia social",
  "dificuldade": 5,
  "raciocinio": "Perguntar se se fala das pessoas ou da ferramenta.",
  "enunciado": "Rede social é uma estrutura de pessoas ou organizações ligadas por relações, conceito que não se confunde com o de mídia social, que designa os meios digitais usados para produzir e compartilhar conteúdo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Uma turma de amigos já é uma rede social, mesmo sem internet. A mídia social é a ferramenta digital em que o conteúdo circula. No dia a dia as duas expressões se misturam, mas o conceito é diferente.",
  "pegadinha": "Achar que rede social só existe na internet.",
  "conhecimento": "Rede social: relações. Mídia social: meio digital.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-02-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Redes corporativas",
  "subassunto": "Público da rede corporativa",
  "dificuldade": 5,
  "raciocinio": "Perguntar se qualquer pessoa pode entrar.",
  "enunciado": "A rede social corporativa pode reunir, em ambiente digital privado, colaboradores, fornecedores e clientes, situação em que, pela presença de público externo, passa a ser classificada como rede social aberta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: a empresa pode convidar parceiros e clientes. Mesmo assim, só entra quem ela autoriza. Por isso a rede continua privada, e não aberta.",
  "pegadinha": "Confundir público externo convidado com público em geral.",
  "conhecimento": "Corporativa: privada, com entrada controlada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-03-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Principais redes",
  "subassunto": "Microblog",
  "dificuldade": 5,
  "raciocinio": "Distinguir seguir de ser amigo.",
  "enunciado": "O microblog caracteriza-se por mensagens curtas e interação em tempo real, e nele a relação entre os usuários pode ser unilateral, já que seguir um perfil não exige ser seguido por ele.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No microblog, as pessoas publicam textos curtos, e as outras acompanham. É possível seguir um órgão público sem que ele siga de volta. Na amizade de outras redes, os dois lados precisam aceitar.",
  "pegadinha": "Achar que toda rede exige aceite dos dois lados.",
  "conhecimento": "Microblog: texto curto e seguidores, sem reciprocidade obrigatória.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-04-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Principais redes",
  "subassunto": "Conteúdo temporário",
  "dificuldade": 5,
  "raciocinio": "Pensar no que dá para fazer antes de o prazo acabar.",
  "enunciado": "Nas redes em que a imagem é publicada com tempo de exibição definido, o conteúdo deixa de ser visível aos destinatários ao fim do prazo, o que assegura que não restem cópias em poder de terceiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo só controla o que aparece no aplicativo. Enquanto a imagem está na tela, quem a recebe pode fazer uma captura ou fotografar com outro celular. A cópia continua existindo depois do prazo.",
  "pegadinha": "Acreditar que o conteúdo temporário some de todos os lugares.",
  "conhecimento": "Prazo de exibição não impede cópia.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-05-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Recursos",
  "subassunto": "Hashtag e menção",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a marca aponta para um tema ou para alguém.",
  "enunciado": "A hashtag, formada pelo símbolo # seguido de termo escrito sem espaços, reúne publicações sobre um mesmo assunto, ao passo que a menção a determinado perfil se faz, em geral, com o símbolo @.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O # marca o assunto e vira um link para as publicações com a mesma marca. O @ chama uma pessoa ou página, que costuma receber um aviso. Se houver espaço, a hashtag termina ali.",
  "pegadinha": "Trocar as funções de # e @.",
  "conhecimento": "# para assunto. @ para perfil.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-07-06-1",
  "materia": "info",
  "aula": "info-07",
  "topico": "Cuidados",
  "subassunto": "Perfil fechado",
  "dificuldade": 5,
  "raciocinio": "Perguntar se quem viu podia ver.",
  "enunciado": "A publicação da foto de um documento de ocorrência em perfil fechado fica restrita aos seguidores aprovados pelo titular, motivo pelo qual não caracteriza divulgação de informação funcional a terceiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O perfil fechado limita mesmo quem vê. Mas esses seguidores já são terceiros, sem direito de conhecer o documento. A informação do serviço saiu do órgão, ainda que para poucas pessoas.",
  "pegadinha": "Achar que público pequeno é o mesmo que sigilo.",
  "conhecimento": "Perfil fechado reduz o alcance, mas há divulgação.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-01-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "WhatsApp",
  "subassunto": "Código de verificação",
  "dificuldade": 5,
  "raciocinio": "Separar o aparelho, a linha e a conta.",
  "enunciado": "O código enviado pelo WhatsApp ao número informado comprova o acesso do usuário àquela linha; por isso, quem o repassa a terceiro pode perder o acesso à conta, ainda que mantenha o celular em seu poder.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O aplicativo entende que quem digita o código é o dono do número. Se um golpista recebe esse código, ele registra a conta em outro aparelho. O celular continua com a vítima, mas a conta vai para o golpista.",
  "pegadinha": "Achar que basta ter o aparelho nas mãos para estar protegido.",
  "conhecimento": "O código vale como chave da conta. A confirmação em duas etapas reforça a proteção.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-02-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "WhatsApp",
  "subassunto": "Aparelhos conectados",
  "dificuldade": 5,
  "raciocinio": "Conferir separadamente o funcionamento e a segurança.",
  "enunciado": "Os aparelhos conectados à conta do WhatsApp funcionam de forma independente, de modo que o computador continua a trocar mensagens com o celular principal sem internet, situação em que deixa de haver criptografia de ponta a ponta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O computador segue funcionando, e essa parte está certa. A proteção também continua igual. Cada aparelho conectado tem as próprias chaves, e as mensagens seguem cifradas de uma ponta à outra.",
  "pegadinha": "Achar que o celular principal é quem faz a criptografia.",
  "conhecimento": "Aparelho conectado: independente e com a mesma proteção.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-03-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "WhatsApp",
  "subassunto": "Versão comercial",
  "dificuldade": 5,
  "raciocinio": "Conferir cada diferença apontada.",
  "enunciado": "O WhatsApp Business oferece perfil comercial, mensagens automáticas e etiquetas para organizar as conversas e distingue-se do aplicativo comum, também, por dispensar a confirmação do número de telefone.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os recursos para empresas estão certos. Mas a conta comercial também nasce de um número de telefone, que precisa ser confirmado por código, como no aplicativo comum.",
  "pegadinha": "Aceitar a última diferença depois de três recursos verdadeiros.",
  "conhecimento": "Business: recursos de atendimento, com número confirmado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-04-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "Telegram",
  "subassunto": "Conversas na nuvem",
  "dificuldade": 5,
  "raciocinio": "Perguntar onde a conversa está guardada.",
  "enunciado": "No Telegram, as conversas comuns ficam armazenadas na nuvem e, por isso, aparecem em aparelho novo sem restauração de cópia de segurança, o que não ocorre com os chats secretos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As conversas comuns estão guardadas nos servidores do aplicativo. Basta entrar na conta para vê-las. O chat secreto fica só nos dois aparelhos em que começou e não passa para o aparelho novo.",
  "pegadinha": "Estender o funcionamento da nuvem aos chats secretos.",
  "conhecimento": "Conversa comum: nuvem. Chat secreto: só naqueles aparelhos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-05-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "Telegram",
  "subassunto": "Chat secreto",
  "dificuldade": 5,
  "raciocinio": "Ver o que o chat secreto tem que o comum não tem.",
  "enunciado": "No Telegram, as conversas comuns são protegidas por criptografia de ponta a ponta, proteção à qual o chat secreto acrescenta a autodestruição das mensagens e o vínculo aos aparelhos que o iniciaram.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As conversas comuns são cifradas só entre o aparelho e o servidor. Por isso o serviço consegue guardá-las e mostrá-las em vários aparelhos. A criptografia de ponta a ponta existe apenas no chat secreto. As outras duas características dele estão certas.",
  "pegadinha": "Achar que todo mensageiro usa ponta a ponta em todas as conversas.",
  "conhecimento": "Telegram: ponta a ponta só no chat secreto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-08-06-1",
  "materia": "info",
  "aula": "info-08",
  "topico": "Telegram",
  "subassunto": "Canal e grupo",
  "dificuldade": 5,
  "raciocinio": "Olhar a finalidade de cada recurso.",
  "enunciado": "No Telegram, o canal destina-se à difusão de mensagens a público amplo, com publicação reservada aos administradores, ao passo que o grupo se destina à conversa entre os membros, cujo envio de mensagens pode, contudo, ser restringido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O canal funciona como um mural: poucos publicam, e muitos leem. No grupo, todos podem conversar, mas o administrador pode limitar quem escreve. Essa limitação não transforma o grupo em canal.",
  "pegadinha": "Achar que grupo com restrição de envio vira canal.",
  "conhecimento": "Canal: difusão. Grupo: conversa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-01-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Endereços",
  "subassunto": "Partes do endereço",
  "dificuldade": 5,
  "raciocinio": "Achar a primeira barra depois do nome do site.",
  "enunciado": "No endereço https://www.gov.br/prf/servicos, o trecho https identifica o protocolo, e o trecho www.gov.br/prf, o domínio, cabendo a /servicos indicar o caminho da página dentro do site.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O protocolo está certo. O domínio termina na primeira barra simples: é só www.gov.br. Tudo o que vem depois dela, /prf/servicos, é o caminho.",
  "pegadinha": "Incluir a primeira pasta no domínio.",
  "conhecimento": "Protocolo, domínio até a primeira barra simples e, depois, caminho.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-02-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Privacidade",
  "subassunto": "Janela privativa",
  "dificuldade": 5,
  "raciocinio": "Separar o que fica no navegador do que passa pela rede.",
  "enunciado": "O arquivo baixado e o favorito criado em janela privativa permanecem após o seu fechamento, e o acesso realizado pode ser conhecido pelo provedor de internet e pelo administrador da rede.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A janela privativa só evita guardar rastros no navegador, como histórico e cookies. O que a pessoa salva de propósito fica. E os dados passam normalmente pela rede, que pode registrar os sites visitados.",
  "pegadinha": "Tomar privativo por invisível.",
  "conhecimento": "Modo privativo: sem rastro local, mas visível na rede.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-03-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Privacidade",
  "subassunto": "Cache e cookies",
  "dificuldade": 5,
  "raciocinio": "Usar as definições do próprio item para testar a conclusão.",
  "enunciado": "O cache guarda cópias de elementos das páginas para acelerar novas visitas, e os cookies guardam dados como o idioma e a sessão do usuário; por essa razão, a limpeza do cache encerra as sessões abertas nos sites.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas definições estão certas, mas a conclusão não combina com elas. Quem mantém a sessão aberta é o cookie. Limpar o cache apaga só as cópias das páginas, e o usuário continua conectado.",
  "pegadinha": "Trocar o efeito da limpeza do cache pelo da limpeza dos cookies.",
  "conhecimento": "Apagar cookies encerra sessões. Apagar cache, não.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-04-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Atalhos",
  "subassunto": "Histórico, downloads e favoritos",
  "dificuldade": 5,
  "raciocinio": "Conferir a ação exata, e não só o assunto.",
  "enunciado": "No Google Chrome e no Microsoft Edge, o atalho Ctrl+H abre o histórico, Ctrl+J abre a lista de downloads, e Ctrl+D mostra ou esconde a barra de favoritos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Ctrl+D adiciona a página aberta aos favoritos. Quem mostra ou esconde a barra é Ctrl+Shift+B.",
  "pegadinha": "Aceitar o terceiro atalho porque também trata de favoritos.",
  "conhecimento": "Ctrl+D: favoritar. Ctrl+Shift+B: barra de favoritos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-05-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Atalhos",
  "subassunto": "Reabrir guias",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o Shift inverte a ideia: reabrir, e não abrir.",
  "enunciado": "No Google Chrome e no Microsoft Edge, o atalho Ctrl+Shift+T reabre a última guia fechada e, acionado repetidas vezes, reabre as anteriores, da mais recente para a mais antiga.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O navegador guarda a lista das guias fechadas. A cada vez que o atalho é usado, ele traz de volta a próxima da lista, começando pela última que foi fechada.",
  "pegadinha": "Achar que só dá para recuperar uma guia.",
  "conhecimento": "Ctrl+T abre guia nova. Ctrl+Shift+T traz de volta a fechada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-09-06-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Segurança na navegação",
  "subassunto": "Cadeado e HTTPS",
  "dificuldade": 5,
  "raciocinio": "Conferir o domínio, além do cadeado.",
  "enunciado": "O protocolo HTTPS e o cadeado indicam que a comunicação com o site é criptografada e que o certificado corresponde ao endereço acessado, o que afasta a possibilidade de se tratar de página fraudulenta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas indicações estão certas. Mas o golpista também pode registrar um endereço parecido com o verdadeiro e conseguir um certificado para ele. A conexão fica segura, só que com o site errado.",
  "pegadinha": "Confundir conexão segura com site confiável.",
  "conhecimento": "HTTPS protege o caminho, e não garante a honestidade do site.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-016-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Recarregar sem cache",
  "dificuldade": 5,
  "raciocinio": "Escolher a medida que mexe só no que causa o problema.",
  "enunciado": "Se o navegador insiste em exibir a versão antiga de uma página, o atalho Ctrl+F5 a recarrega sem usar o cache, solução que, ao contrário da exclusão dos cookies, mantém abertas as sessões do usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A versão antiga vem das cópias guardadas no computador. Ctrl+F5 manda buscar tudo de novo no site. Os cookies não são tocados, e por isso ninguém precisa entrar outra vez nos sistemas.",
  "pegadinha": "Apagar tudo para resolver e acabar perdendo as sessões.",
  "conhecimento": "Ctrl+F5: recarrega ignorando o cache.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-017-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Guias e janelas",
  "dificuldade": 5,
  "raciocinio": "Imaginar a tela com uma guia só.",
  "enunciado": "No Google Chrome e no Microsoft Edge, Ctrl+T abre uma nova guia, Ctrl+N, uma nova janela, e Ctrl+W fecha a guia em uso, de modo que este último, com uma única guia aberta, encerra a janela.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "T de “tab”, que é guia, N de nova janela, e W fecha a guia atual. Se só existe uma guia, não sobra nada na janela, e ela fecha junto.",
  "pegadinha": "Achar que Ctrl+W nunca fecha a janela.",
  "conhecimento": "Ctrl+T: guia. Ctrl+N: janela. Ctrl+W: fecha a guia.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-018-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Certificado e chaves no HTTPS",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a tarefa pesada fica com a mais rápida.",
  "enunciado": "Na conexão HTTPS, o certificado digital permite autenticar o servidor, e a criptografia assimétrica cifra os dados trafegados ao longo de toda a sessão, por ser mais rápida que a simétrica em grandes volumes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O certificado está certo. A criptografia assimétrica é usada só no começo, para autenticar e combinar uma chave. Depois, os dados são cifrados com a chave simétrica, que é a mais rápida.",
  "pegadinha": "Inverter qual das duas é a rápida.",
  "conhecimento": "Assimétrica: início da conexão. Simétrica: todo o tráfego.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-044-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Histórico de downloads",
  "dificuldade": 5,
  "raciocinio": "Separar o registro do objeto registrado.",
  "enunciado": "A exclusão do histórico de downloads retira do navegador a lista dos arquivos baixados, mas não os próprios arquivos, que permanecem na pasta em que foram gravados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lista é só uma anotação do navegador. O arquivo fica na pasta do computador, como qualquer outro. Para apagá-lo, é preciso ir até a pasta e excluí-lo.",
  "pegadinha": "Achar que limpar o navegador apaga o PDF baixado.",
  "conhecimento": "Lista de downloads e arquivo baixado são coisas diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-045-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Domínio enganoso",
  "dificuldade": 5,
  "raciocinio": "Achar a barra e voltar lendo para a esquerda.",
  "enunciado": "No endereço https://www.gov.br.validacao-cadastro.com/login, o domínio registrado é validacao-cadastro.com, e o trecho www.gov.br constitui subdomínio criado livremente por quem controla aquele domínio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O domínio se lê da direita para a esquerda, a partir da primeira barra simples. O que vale é o final: validacao-cadastro.com. Tudo o que aparece antes pode ser inventado pelo dono do domínio, inclusive o nome do governo.",
  "pegadinha": "Olhar só o começo do endereço.",
  "conhecimento": "O dono do site está no fim do domínio, logo antes da barra.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q40-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Tipos de cookies",
  "dificuldade": 5,
  "raciocinio": "Desconfiar da falta de prazo.",
  "enunciado": "O cookie de sessão é descartado quando o navegador é encerrado, ao passo que o cookie persistente é gravado no disco e nele permanece até que o usuário o exclua, por não possuir prazo de validade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O cookie de sessão está certo. O persistente tem, sim, um prazo, definido pelo site. Quando esse prazo vence, o navegador o remove sozinho. O usuário também pode apagá-lo antes.",
  "pegadinha": "Entender persistente como eterno.",
  "conhecimento": "Cookie persistente: dura até a data marcada pelo site.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-prf14-q51-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Diretório, arquivo e parâmetros",
  "dificuldade": 5,
  "raciocinio": "Ler a URL da esquerda para a direita, parte por parte.",
  "enunciado": "Na URL https://prf.gov.br/PortalInternet/indexLeilao.faces, PortalInternet corresponde a um diretório, e indexLeilao.faces, ao arquivo acessado; eventual trecho posterior iniciado por ponto de interrogação traria parâmetros para a página.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Depois do domínio, cada parte entre barras é uma pasta, e a última, com ponto no nome, costuma ser o arquivo. O que vem após o ponto de interrogação são informações enviadas à página, como o número de uma consulta.",
  "pegadinha": "Trocar a pasta pelo arquivo ou estranhar os parâmetros.",
  "conhecimento": "Domínio, pasta, arquivo e, depois da interrogação, parâmetros.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-prf14-q53-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Nomes do modo privativo",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o recurso age no computador ou na rede.",
  "enunciado": "A navegação sem registro local recebe o nome de InPrivate no Microsoft Edge, de janela anônima no Google Chrome e de janela privativa no Mozilla Firefox e, nos três, impede que o site visitado conheça o endereço IP do usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os três nomes estão certos. Mas o site precisa do endereço IP para responder, e por isso ele sempre o recebe. Para trocar o IP que o site vê, seria preciso usar outro recurso, como uma VPN.",
  "pegadinha": "Atribuir ao modo privativo o efeito de uma VPN.",
  "conhecimento": "Modo privativo não esconde o IP.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-055-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Registros externos",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem mais anotou o acesso.",
  "enunciado": "A exclusão do histórico, dos cookies e do cache no navegador não elimina os registros de acesso mantidos pelo provedor de conexão e pelos sites visitados, que podem ser requisitados em investigação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O usuário só consegue apagar o que está no computador dele. O provedor e os sites guardam os próprios registros. Com ordem judicial, a polícia pode pedi-los, mesmo com o navegador limpo.",
  "pegadinha": "Achar que limpar o navegador apaga todas as provas.",
  "conhecimento": "Limpeza local não alcança registros de terceiros.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-01-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Sessão InPrivate",
  "dificuldade": 5,
  "raciocinio": "Pensar na sessão, e não em cada janela.",
  "enunciado": "No Microsoft Edge, as janelas InPrivate abertas ao mesmo tempo compartilham a mesma sessão, de modo que os cookies nela gravados são apagados quando se fecha a última delas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Duas janelas InPrivate não são dois mundos separados. Quem entrou em um site numa delas aparece conectado também na outra. A limpeza só ocorre quando todas são fechadas.",
  "pegadinha": "Achar que fechar uma janela já apaga tudo.",
  "conhecimento": "InPrivate: limpeza ao fechar todas as janelas privativas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-02-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Atalhos com Ctrl e Shift",
  "dificuldade": 5,
  "raciocinio": "Associar Delete a apagar.",
  "enunciado": "No Microsoft Edge, Ctrl+Shift+N abre uma janela InPrivate, Ctrl+Shift+T reabre a última guia fechada, e Ctrl+Shift+Delete abre a página com o histórico de navegação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Ctrl+Shift+Delete abre a tela para limpar os dados de navegação. O histórico abre com Ctrl+H.",
  "pegadinha": "Ligar o terceiro atalho ao histórico, que é só um dos dados que ele limpa.",
  "conhecimento": "Ctrl+Shift+Delete: limpar dados. Ctrl+H: ver histórico.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-03-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Prevenção de rastreamento",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o padrão costuma ser o meio-termo.",
  "enunciado": "Na prevenção de rastreamento do Microsoft Edge, o nível Estrito bloqueia a maioria dos rastreadores e pode prejudicar o funcionamento de alguns sites, razão pela qual o nível adotado por padrão é o Básico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O nível Estrito está bem descrito. O padrão, porém, é o do meio, o Equilibrado. O Básico é o mais permissivo: bloqueia os rastreadores prejudiciais e libera a maior parte dos outros.",
  "pegadinha": "Pular do Estrito para o Básico e esquecer o nível do meio.",
  "conhecimento": "Básico, Equilibrado (padrão) e Estrito.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-04-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "SmartScreen",
  "dificuldade": 5,
  "raciocinio": "Pensar no golpe que acabou de ser criado.",
  "enunciado": "O SmartScreen do Microsoft Edge alerta sobre páginas de phishing e downloads suspeitos com base em reputação e em listas de ameaças conhecidas, de modo que a falta de aviso não garante a segurança do site.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O recurso compara o site com o que já se sabe sobre ele. Um golpe criado há pouco pode ainda não estar na lista. Por isso, sem aviso, o cuidado continua necessário.",
  "pegadinha": "Entender o silêncio do recurso como aprovação.",
  "conhecimento": "SmartScreen avisa sobre o que conhece.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-05-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Leitura no Edge",
  "dificuldade": 5,
  "raciocinio": "Testar se um funciona sem o outro.",
  "enunciado": "A Leitura Avançada do Microsoft Edge exibe o conteúdo principal da página sem anúncios e menus, e o recurso Ler em voz alta, que narra o texto e destaca as palavras, depende da prévia ativação daquela.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas funções estão certas, mas elas são independentes. É possível ouvir o texto de uma página comum, sem ligar a Leitura Avançada. As duas também podem ser usadas juntas.",
  "pegadinha": "Criar uma dependência porque os recursos aparecem juntos.",
  "conhecimento": "Leitura Avançada limpa a tela. Ler em voz alta narra. Um não exige o outro.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-06-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Base do Edge",
  "dificuldade": 5,
  "raciocinio": "Ligar a base comum à troca de extensões.",
  "enunciado": "Construído sobre o Chromium desde 2020, o Microsoft Edge aceita extensões da loja do Google Chrome e conserva o modo Internet Explorer, destinado à abertura de sites antigos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Edge e o Chrome usam a mesma base, o Chromium. Por isso as extensões de um servem no outro. O modo Internet Explorer existe para sites velhos, comuns em sistemas internos, que não funcionam nos navegadores novos.",
  "pegadinha": "Achar que o Edge só aceita extensões da própria loja.",
  "conhecimento": "Edge: Chromium + modo Internet Explorer.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-07-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Perfis no Edge",
  "dificuldade": 5,
  "raciocinio": "Ver a quem pertence o perfil: ao programa ou ao sistema.",
  "enunciado": "No Microsoft Edge, cada perfil mantém favoritos, senhas, histórico e extensões próprios, e a alternância entre eles exige que se encerre a sessão do usuário no Windows.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A separação dos dados está certa. A troca de perfil, porém, é feita dentro do próprio navegador, com um clique. O Windows continua aberto com o mesmo usuário, e os dois perfis podem até ficar abertos juntos.",
  "pegadinha": "Confundir perfil do navegador com usuário do Windows.",
  "conhecimento": "Perfil do Edge: troca no navegador.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-08-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Limpeza do cache",
  "dificuldade": 5,
  "raciocinio": "Pensar no que acontece logo depois da limpeza.",
  "enunciado": "A limpeza do cache do navegador libera espaço em disco e pode corrigir falhas na exibição de páginas, mas, no primeiro acesso seguinte a cada site, o carregamento tende a ser mais lento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O cache guarda pedaços das páginas, como imagens. Sem ele, o navegador precisa baixar tudo de novo uma vez. Depois dessa visita, as cópias voltam a existir, e o site fica rápido outra vez.",
  "pegadinha": "Achar que limpar o cache sempre acelera a navegação.",
  "conhecimento": "Cache cheio: abre rápido. Cache vazio: baixa de novo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-09-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Suspensão de guias",
  "dificuldade": 5,
  "raciocinio": "Perguntar se faria sentido parar a página que se está lendo.",
  "enunciado": "No Microsoft Edge, a suspensão de guias reduz o consumo de memória e de processador e alcança, após o tempo configurado, todas as guias abertas, inclusive aquela que o usuário está visualizando.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A economia está certa. Mas só entram em suspensão as guias que ficaram paradas em segundo plano. A guia em uso continua ativa. A guia suspensa permanece na barra e volta a carregar ao ser clicada.",
  "pegadinha": "Deixar passar a inclusão da guia em uso.",
  "conhecimento": "Suspende só as guias paradas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a06-10-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Atalhos do Edge",
  "dificuldade": 5,
  "raciocinio": "Conferir se a ação fica na mesma janela.",
  "enunciado": "No Microsoft Edge, Ctrl+Shift+B mostra ou esconde a barra de favoritos, F11 alterna a exibição em tela cheia, e Ctrl+N abre uma nova guia na janela em uso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Ctrl+N abre uma janela nova, separada. A nova guia na mesma janela é aberta com Ctrl+T.",
  "pegadinha": "Trocar guia por janela.",
  "conhecimento": "Ctrl+N: janela. Ctrl+T: guia.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-01-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Chrome e Chromium",
  "dificuldade": 5,
  "raciocinio": "Separar o preço da licença.",
  "enunciado": "O Chromium é projeto de código aberto que serve de base ao Google Chrome, razão pela qual este, distribuído gratuitamente, também se classifica como software livre.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Chromium é aberto. O Chrome é montado sobre ele com partes próprias, que são fechadas. Ele é gratuito, mas gratuito e livre são coisas diferentes: livre é o programa cujo código pode ser visto, mudado e redistribuído.",
  "pegadinha": "Passar ao Chrome a classificação do Chromium.",
  "conhecimento": "Chrome: gratuito e proprietário. Chromium: aberto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-02-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Modo visitante",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que o outro consegue ver.",
  "enunciado": "No modo visitante do Google Chrome, ao contrário do que ocorre na janela anônima, quem navega não tem acesso aos favoritos nem às senhas salvas no perfil do dono do computador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A janela anônima ainda pertence ao perfil: mostra os favoritos e pode oferecer as senhas salvas. O modo visitante abre um espaço vazio, sem nada do dono. É o certo para emprestar o computador.",
  "pegadinha": "Achar que a janela anônima esconde os dados do dono.",
  "conhecimento": "Anônima: sem rastro. Visitante: sem rastro e sem os dados do perfil.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-03-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Página inicial e inicialização",
  "dificuldade": 5,
  "raciocinio": "Perguntar em que momento a página aparece.",
  "enunciado": "No Google Chrome, a página aberta pelo botão da página inicial e a exibida quando o navegador é iniciado são configuradas em separado, e esta última opção admite a retomada das guias da sessão anterior.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São duas escolhas. O botão da casinha leva a um endereço definido pelo usuário. Na abertura do programa, pode aparecer uma nova guia, páginas escolhidas ou as guias que estavam abertas antes.",
  "pegadinha": "Achar que as duas são sempre a mesma página.",
  "conhecimento": "Botão da casinha e inicialização: opções diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-04-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Restaurar configurações",
  "dificuldade": 5,
  "raciocinio": "Separar configuração de dado pessoal salvo.",
  "enunciado": "A restauração das configurações originais do Google Chrome desativa as extensões e apaga os dados temporários, como os cookies, bem como os favoritos e as senhas salvas no perfil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas primeiras consequências estão certas. Favoritos, histórico e senhas são mantidos. A restauração serve para corrigir problemas de funcionamento, sem apagar o que o usuário guardou.",
  "pegadinha": "Pensar que restaurar é zerar tudo.",
  "conhecimento": "Restaurar: extensões desligadas, cookies apagados, favoritos e senhas mantidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-05-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Gerenciador de tarefas do Chrome",
  "dificuldade": 5,
  "raciocinio": "Conferir a presença do Ctrl.",
  "enunciado": "No Google Chrome, o atalho Shift+Esc abre o gerenciador de tarefas do próprio navegador, que permite encerrar uma guia ou uma extensão travada sem fechar as demais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Chrome mantém guias e extensões em processos separados. O gerenciador dele mostra quanto cada uma consome e deixa encerrar só a que travou. O do Windows é outro, aberto com Ctrl+Shift+Esc.",
  "pegadinha": "Confundir com o Gerenciador de Tarefas do Windows.",
  "conhecimento": "Shift+Esc: Chrome. Ctrl+Shift+Esc: Windows.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-06-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Pedido Não rastrear",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem executa a medida: o site ou o navegador.",
  "enunciado": "Com a opção “Não rastrear” ativada, o navegador informa aos sites que o usuário não deseja ter sua navegação acompanhada, os quais ficam obrigados, a partir daí, a interromper a coleta de dados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O navegador realmente manda o aviso. Mas ele é só um pedido, e cada site decide se vai atender. Para impedir o rastreamento de fato, é preciso um bloqueio no próprio navegador.",
  "pegadinha": "Tratar um pedido como se fosse uma ordem.",
  "conhecimento": "“Não rastrear” pede. Bloqueador impede.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-07-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "O que fica da janela anônima",
  "dificuldade": 5,
  "raciocinio": "Separar o que foi salvo do que ficou por acaso.",
  "enunciado": "Na janela anônima do Google Chrome, o favorito criado pelo usuário fica salvo no perfil, ao passo que o arquivo por ele baixado é excluído do computador quando a janela é fechada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O favorito fica mesmo. O arquivo baixado também: ele continua na pasta de downloads. Só somem o histórico, os cookies e os dados digitados em formulários durante a sessão.",
  "pegadinha": "Tratar o download como dado temporário.",
  "conhecimento": "O que o usuário salva de propósito permanece.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-08-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Proteção reforçada",
  "dificuldade": 5,
  "raciocinio": "Procurar o preço da vantagem.",
  "enunciado": "Na Navegação segura do Google Chrome, a proteção reforçada age de modo mais rápido e proativo contra sites, downloads e extensões perigosos, em troca do envio de mais dados de navegação ao Google.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para avisar mais cedo, o serviço precisa saber mais sobre os sites abertos. O usuário ganha proteção e, em troca, compartilha mais informações. A proteção padrão envia menos dados.",
  "pegadinha": "Achar que mais segurança sempre traz mais privacidade.",
  "conhecimento": "Reforçada: mais proteção, mais dados enviados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-09-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Pesquisa padrão",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas permissões em separado.",
  "enunciado": "O Google Chrome admite vários perfis no mesmo computador e permite a troca do mecanismo de pesquisa padrão, que passa a atender também às consultas digitadas na barra de endereço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada pessoa pode ter o seu perfil. E o buscador usado não precisa ser o do Google: basta escolher outro nas configurações. A barra de endereço também faz pesquisas e segue essa escolha.",
  "pegadinha": "Achar que o Chrome só pesquisa no Google.",
  "conhecimento": "A barra de endereço usa o mecanismo padrão escolhido.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a07-10-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Barra de endereço",
  "dificuldade": 5,
  "raciocinio": "Perguntar onde a busca acontece.",
  "enunciado": "No Google Chrome, os atalhos Ctrl+L, Alt+D e F6 levam o cursor à barra de endereço, com o endereço atual já selecionado, e o atalho Ctrl+F localiza termos no histórico de navegação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os três primeiros estão certos. Ctrl+F procura uma palavra dentro da página aberta. Para pesquisar no histórico, abre-se antes o histórico com Ctrl+H.",
  "pegadinha": "Conferir só os atalhos da barra e aceitar o último.",
  "conhecimento": "Ctrl+F: localizar na página.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-01-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Motores de renderização",
  "dificuldade": 5,
  "raciocinio": "Separar a base do produto final.",
  "enunciado": "O Mozilla Firefox é software livre e usa o motor Gecko, ao passo que o Google Chrome e o Microsoft Edge usam o motor Blink, do projeto Chromium, sem que sejam, eles próprios, software livre.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O motor é a parte que transforma o código em página na tela. O Firefox tem o dele. Chrome e Edge usam o mesmo, vindo de um projeto aberto, mas os dois programas prontos têm partes fechadas.",
  "pegadinha": "Concluir que Chrome e Edge são livres porque a base é aberta.",
  "conhecimento": "Firefox: Gecko. Chrome e Edge: Blink.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-02-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Atalhos do Firefox",
  "dificuldade": 5,
  "raciocinio": "Lembrar que, em inglês, complemento é “add-on”, com A.",
  "enunciado": "No Mozilla Firefox, Ctrl+Shift+P abre uma janela privativa, Ctrl+Shift+S faz a captura de tela da página, e Ctrl+Shift+A exibe a lista de downloads.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Ctrl+Shift+A abre a tela de extensões e temas, os complementos do navegador. Os downloads aparecem com Ctrl+J, como no Chrome.",
  "pegadinha": "Aceitar o terceiro por não conhecer bem os atalhos do Firefox.",
  "conhecimento": "Firefox: P de privativa, S de captura, A de complementos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-03-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Ctrl+Shift+N",
  "dificuldade": 5,
  "raciocinio": "Conferir de qual navegador se trata.",
  "enunciado": "O atalho Ctrl+Shift+N, que abre uma janela de navegação privativa no Google Chrome e no Microsoft Edge, reabre a última janela fechada quando usado no Mozilla Firefox.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O mesmo atalho faz coisas diferentes. No Firefox, a janela privativa é aberta com Ctrl+Shift+P, e o N serve para trazer de volta a janela fechada.",
  "pegadinha": "Achar que os atalhos são iguais em todos os navegadores.",
  "conhecimento": "Privativa: N no Chrome e no Edge, P no Firefox.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-04-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Bloqueio mais rígido",
  "dificuldade": 5,
  "raciocinio": "Comparar a função, e não o nome.",
  "enunciado": "O nível Rigoroso da proteção contra rastreamento do Mozilla Firefox e o nível Estrito do Microsoft Edge têm em comum o bloqueio mais amplo de rastreadores e o risco de prejudicar o funcionamento de alguns sites.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os nomes mudam, mas a ideia é a mesma: bloquear o máximo. Alguns sites dependem de partes que são bloqueadas e deixam de abrir direito. Por isso nenhum dos dois é o nível padrão.",
  "pegadinha": "Achar que proteção maior não tem efeito colateral.",
  "conhecimento": "Firefox: Rigoroso. Edge: Estrito.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-05-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "DNS sobre HTTPS",
  "dificuldade": 5,
  "raciocinio": "Seguir os dois passos: consultar e conectar.",
  "enunciado": "O DNS sobre HTTPS cifra a consulta que traduz o nome do site em endereço IP, o que impede o provedor de conexão de conhecer o endereço IP dos servidores acessados pelo usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A consulta fica mesmo escondida. Mas, depois dela, o computador precisa se conectar ao site, e o provedor transporta esses pacotes. Para isso, ele continua vendo o endereço IP de destino.",
  "pegadinha": "Achar que cifrar a consulta esconde toda a navegação.",
  "conhecimento": "DNS sobre HTTPS esconde a pergunta, e não o destino dos pacotes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-06-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Somente HTTPS",
  "dificuldade": 5,
  "raciocinio": "Desconfiar da falta de exceção.",
  "enunciado": "O Modo somente HTTPS do Mozilla Firefox tenta abrir todos os sites com conexão criptografada e impede o acesso àqueles que não a ofereçam, sem possibilidade de exceção pelo usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A tentativa está certa. Se o site não tem HTTPS, o Firefox mostra um aviso, e o usuário decide se quer continuar. Não existe um bloqueio definitivo.",
  "pegadinha": "Confundir aviso com proibição.",
  "conhecimento": "Somente HTTPS: tenta, avisa e deixa escolher.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-07-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Limite da janela privativa",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a ameaça está dentro ou fora do navegador.",
  "enunciado": "A janela privativa do Mozilla Firefox evita o registro local do histórico, mas não protege o usuário contra programa espião instalado no computador, que continua capaz de capturar o que é digitado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O navegador só controla o que ele mesmo guarda. Um programa espião roda fora dele e vê o teclado e a tela em qualquer janela. Contra isso, o caminho é o antivírus.",
  "pegadinha": "Dar ao modo privativo a função de antivírus.",
  "conhecimento": "Privativa cuida do histórico, e não do computador.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-08-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Sincronização do Firefox",
  "dificuldade": 5,
  "raciocinio": "Pensar no uso mais comum: computador e celular.",
  "enunciado": "A sincronização do Mozilla Firefox leva favoritos, senhas e abas abertas a outro aparelho, desde que neste se use a mesma conta Mozilla e o mesmo sistema operacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A exigência da mesma conta está certa. O sistema operacional pode ser outro: dá para sincronizar o computador com Windows e o celular com Android, por exemplo.",
  "pegadinha": "Aceitar a segunda condição por vir junto da verdadeira.",
  "conhecimento": "Sincronização depende da conta, e não do sistema.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-09-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Modo leitura",
  "dificuldade": 5,
  "raciocinio": "Testar com uma página que quase não tem texto.",
  "enunciado": "O modo leitura do Mozilla Firefox, acionado por ícone na barra de endereço, exibe o texto e as imagens principais, sem anúncios e menus, e está disponível em qualquer página que se abra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A função e o ícone estão certos. Mas o ícone só aparece nas páginas que permitem esse modo, em geral as de texto, como notícias. Em uma tela de login, por exemplo, ele não surge.",
  "pegadinha": "Deixar passar a expressão “em qualquer página”.",
  "conhecimento": "Modo leitura: só quando a página permite.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a08-10-1",
  "materia": "info",
  "aula": "info-09",
  "topico": "Navegadores",
  "subassunto": "Firefox Relay",
  "dificuldade": 5,
  "raciocinio": "Ligar o nome à ideia de repassar.",
  "enunciado": "O Firefox Relay cria endereços de e-mail que encaminham as mensagens à caixa verdadeira do usuário, o que lhe permite cadastrar-se em sites sem revelar a eles o endereço real.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O site recebe um endereço de fachada. As mensagens chegam normalmente, porque são repassadas. Se começar a vir propaganda demais, o usuário desliga aquele endereço.",
  "pegadinha": "Confundir com a janela privativa, que não mexe no e-mail.",
  "conhecimento": "Relay: endereço de fachada que repassa as mensagens.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-01-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Campos da mensagem",
  "subassunto": "Responder a todos",
  "dificuldade": 5,
  "raciocinio": "Listar só os endereços que Bruno consegue ver.",
  "enunciado": "Ana envia mensagem a Bruno, no campo Para, a Carla, no campo Cc, e a Davi, no campo Cco. Se Bruno usar “Responder a todos”, a resposta chegará a Ana e a Carla, mas não a Davi.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Bruno só enxerga quem enviou e quem está em Para e Cc. Davi está oculto, e o programa de Bruno nem sabe que ele existe. Por isso a resposta não vai para ele.",
  "pegadinha": "Achar que “todos” inclui quem está em cópia oculta.",
  "conhecimento": "Responder a todos: remetente, Para e Cc.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-02-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Protocolos",
  "subassunto": "IMAP sem conexão",
  "dificuldade": 5,
  "raciocinio": "Separar onde fica o original de onde dá para ler.",
  "enunciado": "O IMAP mantém as mensagens no servidor e sincroniza as pastas entre os aparelhos, motivo pelo qual não é possível, sem conexão, ler no programa de e-mail as mensagens já abertas anteriormente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O original fica no servidor, mas o programa costuma guardar uma cópia local do que já foi baixado. Essa cópia pode ser lida sem internet. As mudanças são sincronizadas quando a conexão volta.",
  "pegadinha": "Achar que ficar no servidor impede ter cópia no aparelho.",
  "conhecimento": "IMAP: original no servidor, cópia local possível.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-03-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Protocolos",
  "subassunto": "SMTP e IMAP",
  "dificuldade": 5,
  "raciocinio": "Distinguir enviar de consultar o que já foi enviado.",
  "enunciado": "Em programa de e-mail configurado com IMAP, o envio da mensagem é feito pelo SMTP, cabendo ao IMAP o acesso às mensagens e às pastas mantidas no servidor, inclusive a de itens enviados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O SMTP só leva a mensagem embora. O IMAP cuida do que está guardado, e a pasta de enviados também está guardada no servidor. Por isso ela aparece igual no celular e no computador.",
  "pegadinha": "Achar que a pasta de enviados é assunto do SMTP.",
  "conhecimento": "SMTP envia. IMAP mostra o que está guardado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-04-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Ações sobre a mensagem",
  "subassunto": "Anexos ao responder",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a pessoa já tem o arquivo.",
  "enunciado": "A opção Encaminhar leva ao novo destinatário o texto e os anexos da mensagem recebida, ao passo que Responder a todos devolve esses anexos ao remetente e aos demais destinatários visíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Encaminhar está certo. Ao responder, o programa não devolve os anexos, porque todos já os receberam. Quem quiser mandar o arquivo de novo precisa anexá-lo.",
  "pegadinha": "Achar que toda ação sobre a mensagem carrega o anexo.",
  "conhecimento": "Encaminhar leva anexo. Responder, não.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-05-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Pastas",
  "subassunto": "Caixa de Saída",
  "dificuldade": 5,
  "raciocinio": "Ver em que etapa está a mensagem.",
  "enunciado": "No Outlook, a mensagem enviada sem conexão com a internet aguarda na Caixa de Saída e, concluído o envio após o retorno da conexão, passa à pasta de itens enviados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Caixa de Saída é a sala de espera. Só depois que a mensagem parte de verdade ela vai para os enviados. O rascunho é outra coisa: é o texto que o usuário ainda não mandou enviar.",
  "pegadinha": "Confundir Caixa de Saída com itens enviados ou com rascunhos.",
  "conhecimento": "Rascunho, Caixa de Saída e enviados, nessa ordem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-10-06-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Formas de acesso",
  "subassunto": "Webmail e cliente",
  "dificuldade": 5,
  "raciocinio": "Comparar o primeiro uso de cada um.",
  "enunciado": "O webmail, utilizado pelo navegador, dispensa a configuração dos servidores de entrada e de saída pelo usuário, informação que os programas clientes, como o Thunderbird, precisam ter para funcionar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No webmail, basta abrir o site e entrar com a senha. Já o programa instalado precisa saber de onde buscar as mensagens e por onde enviá-las. Alguns descobrem isso sozinhos, mas os dados continuam sendo necessários.",
  "pegadinha": "Achar que as duas formas pedem a mesma preparação.",
  "conhecimento": "Webmail: navegador. Cliente: programa com servidores configurados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-019-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Resposta de quem está em Cco",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem está oculto e para quem.",
  "enunciado": "A pessoa que recebe mensagem em cópia oculta e usa a opção Responder a todos envia a resposta apenas ao remetente, uma vez que os endereços dos campos Para e Cc não lhe são exibidos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem está em Cco vê, sim, os campos Para e Cc. Só o próprio endereço dela fica escondido dos outros. Se responder a todos, a mensagem chega a todas essas pessoas, e o sigilo se perde.",
  "pegadinha": "Inverter quem fica sem ver quem.",
  "conhecimento": "Quem está em Cco vê Para e Cc, mas não é visto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-020-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "POP3 com cópia no servidor",
  "dificuldade": 5,
  "raciocinio": "Distinguir guardar a mensagem de guardar o que se fez com ela.",
  "enunciado": "Configurado para manter cópia das mensagens no servidor, o POP3 passa a sincronizar entre os aparelhos as pastas e as marcações de mensagem lida, tal como ocorre no IMAP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O POP3 pode mesmo deixar uma cópia no servidor. Isso permite baixar a mensagem em outro aparelho, e nada mais. Pastas e marcações de lida continuam só no aparelho em que foram feitas.",
  "pegadinha": "Achar que deixar cópia é o mesmo que sincronizar.",
  "conhecimento": "Sincronizar pastas e lidas: só o IMAP.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-021-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Encaminhar, responder e Cco",
  "dificuldade": 5,
  "raciocinio": "Tratar as duas tarefas em separado.",
  "enunciado": "Para repassar a terceiro a planilha recebida em anexo, o servidor deve encaminhar a mensagem; ao responder ao remetente com a chefia em Cco, mantém esta informada sem que aquele o perceba.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Encaminhar leva o anexo a quem ainda não o tem. Responder só confirma, sem devolver o arquivo. E quem está em Cco recebe a mensagem sem aparecer para o destinatário.",
  "pegadinha": "Usar Cc, que mostraria a chefia ao remetente.",
  "conhecimento": "Encaminhar: novo destinatário. Cco: cópia que não aparece.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-046-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Visibilidade dos campos",
  "dificuldade": 5,
  "raciocinio": "Conferir quem está na lista dos que sabem.",
  "enunciado": "O destinatário incluído em Cco vê os endereços dos campos Para e Cc, mas não os de outras pessoas também postas em Cco, que são visíveis apenas ao remetente e ao destinatário do campo Para.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem está em Cco vê mesmo Para e Cc e não vê os outros ocultos. O erro está no fim: o destinatário do campo Para também não vê ninguém em Cco. Só o remetente sabe.",
  "pegadinha": "Dar ao campo Para um privilégio que ele não tem.",
  "conhecimento": "Cco: só o remetente conhece a lista.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-098-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Campos Received",
  "dificuldade": 5,
  "raciocinio": "Pensar em uma pilha de papéis.",
  "enunciado": "No cabeçalho completo de um e-mail, o trajeto é lido de baixo para cima, pois cada servidor acrescenta seu campo Received no topo, e os registros feitos pelo provedor do destinatário são mais confiáveis que os situados abaixo deles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada servidor põe a sua anotação em cima das outras. A mais antiga fica embaixo. As anotações do provedor de quem recebeu não passaram pela mão do remetente. As de baixo podem ter sido inventadas por ele.",
  "pegadinha": "Ler o cabeçalho de cima para baixo, como um texto comum.",
  "conhecimento": "Received: mais recente em cima, mais antigo embaixo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-098-2",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Campo From",
  "dificuldade": 5,
  "raciocinio": "Comparar com o remetente escrito em um envelope de carta.",
  "enunciado": "O campo From do cabeçalho de um e-mail é preenchido pelo servidor de saída depois de conferida a identidade do remetente, o que lhe confere valor para comprovar, por si só, a autoria da mensagem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem preenche o From é o próprio remetente, e ele pode escrever o nome de outra pessoa. Os registros SPF, DKIM e DMARC ajudam a descobrir a falsificação. Por isso o From sozinho não prova a autoria.",
  "pegadinha": "Confiar no nome que aparece como remetente.",
  "conhecimento": "From pode ser forjado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a05-03-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Todos em Cco",
  "dificuldade": 5,
  "raciocinio": "Ver quais endereços chegam a cada destinatário.",
  "enunciado": "O envio de comunicado com todos os destinatários em Cco evita que eles conheçam os endereços uns dos outros e que a resposta dada por um deles com “Responder a todos” alcance os demais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada pessoa vê só quem enviou. Se alguém clicar em “Responder a todos”, o programa dela não tem outros endereços para usar, e a resposta vai apenas ao remetente.",
  "pegadinha": "Achar que “todos” alcança quem não aparece na mensagem.",
  "conhecimento": "Todos em Cco: endereços protegidos e resposta só ao remetente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q24-1",
  "materia": "info",
  "aula": "info-10",
  "topico": "Correio eletrônico",
  "subassunto": "Onde a mensagem espera",
  "dificuldade": 5,
  "raciocinio": "Imaginar o computador do remetente desligado.",
  "enunciado": "O correio eletrônico independe de remetente e destinatário estarem conectados ao mesmo tempo, pois a mensagem enviada fica armazenada no computador do remetente até que o destinatário acesse sua caixa postal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa. Mas a mensagem espera no servidor de e-mail do destinatário. O remetente pode até desligar o computador, e ela chega do mesmo jeito.",
  "pegadinha": "Aceitar a explicação porque a conclusão é verdadeira.",
  "conhecimento": "A mensagem espera no servidor, e não no computador de quem enviou.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-01-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Princípios",
  "subassunto": "Integridade e disponibilidade",
  "dificuldade": 5,
  "raciocinio": "Testar cada princípio com os fatos narrados.",
  "enunciado": "A alteração não autorizada do valor de uma multa no banco de dados, sem divulgação do conteúdo nem interrupção do serviço, viola a integridade, mas não a confidencialidade nem a disponibilidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O dado foi mexido sem permissão: integridade. Ninguém divulgou o conteúdo: a confidencialidade não foi o alvo. O sistema continuou no ar: a disponibilidade também foi mantida.",
  "pegadinha": "Achar que todo ataque viola os três princípios ao mesmo tempo.",
  "conhecimento": "Integridade: o dado certo. Confidencialidade: só quem pode vê. Disponibilidade: acesso quando preciso.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-02-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Autenticação",
  "subassunto": "Fatores diferentes",
  "dificuldade": 5,
  "raciocinio": "Classificar cada prova antes de contar.",
  "enunciado": "O uso de senha e de código gerado por token físico constitui autenticação de dois fatores, ao passo que o uso de impressão digital e de reconhecimento facial envolve um único tipo de fator.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Existem três tipos: algo que se sabe, algo que se tem e algo que se é. Senha e token são de tipos diferentes. Digital e rosto são do mesmo tipo: os dois são características do corpo.",
  "pegadinha": "Contar quantas provas foram pedidas em vez de olhar o tipo delas.",
  "conhecimento": "Dois fatores exigem dois tipos, e não apenas duas provas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-03-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Criptografia",
  "subassunto": "O que é cifrado na assinatura",
  "dificuldade": 5,
  "raciocinio": "Separar o resumo do texto.",
  "enunciado": "Na assinatura digital, cifra-se com a chave privada do emissor o resumo criptográfico do documento, e não o documento inteiro, que permanece legível para quem o receba.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O programa calcula um resumo do documento, chamado hash, e cifra só esse resumo. O texto segue aberto. Por isso a assinatura prova quem assinou e que nada mudou, mas não esconde o conteúdo.",
  "pegadinha": "Achar que documento assinado é documento secreto.",
  "conhecimento": "Assinar: cifrar o resumo com a chave privada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-04-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Criptografia",
  "subassunto": "Sigilo com chave pública",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem possui a chave que abre.",
  "enunciado": "Se Paulo cifrar um arquivo com a chave pública de Rita, nem ele próprio conseguirá decifrá-lo a partir do arquivo cifrado, pois essa operação requer a chave privada dela.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada par de chaves funciona junto: o que a pública fecha só a privada abre. Paulo tem apenas a chave pública de Rita. Se quiser reler o texto, precisa ter guardado o original.",
  "pegadinha": "Achar que quem fechou consegue abrir.",
  "conhecimento": "Fechou com a pública de alguém, só a privada desse alguém abre.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-05-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Criptografia",
  "subassunto": "Esteganografia",
  "dificuldade": 5,
  "raciocinio": "Perguntar se existe impedimento real para usar as duas.",
  "enunciado": "A esteganografia oculta a própria existência da mensagem em outro conteúdo, como os pixels de uma fotografia, razão pela qual não admite emprego conjunto com a criptografia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A definição está certa. Mas as duas técnicas podem ser somadas: primeiro se cifra a mensagem, depois ela é escondida na foto. Quem achar o texto ainda terá de decifrá-lo.",
  "pegadinha": "Tratar técnicas diferentes como se uma excluísse a outra.",
  "conhecimento": "Criptografia esconde o sentido. Esteganografia esconde a existência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-11-06-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Criptografia",
  "subassunto": "Transposição e substituição",
  "dificuldade": 5,
  "raciocinio": "Contar as letras antes e depois.",
  "enunciado": "A transformação da palavra RADAR em DARRA ilustra a cifra de transposição, que conserva as letras e altera a posição delas, ao contrário da cifra de substituição, que troca as letras por outras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As letras são as mesmas: dois R, dois A e um D. Só a ordem mudou. Na substituição, o R poderia virar S, por exemplo, e apareceriam letras novas.",
  "pegadinha": "Achar que toda mudança de letras é substituição.",
  "conhecimento": "Transposição: muda o lugar. Substituição: muda a letra.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-030-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Não repúdio",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que faltou: segredo ou prova.",
  "enunciado": "A queda de um sistema durante um dia, sem acesso indevido a dados, afeta a disponibilidade, e a falta de registro capaz de provar a aprovação de despesa negada pela servidora que a fez afeta a confidencialidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa. Na segunda, o problema é não conseguir provar quem fez. Isso é falha de não repúdio, também chamado de irretratabilidade. Nenhum dado secreto foi revelado.",
  "pegadinha": "Ligar qualquer falha de registro à confidencialidade.",
  "conhecimento": "Não repúdio: quem fez não consegue negar.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-032-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Conferência da assinatura",
  "dificuldade": 5,
  "raciocinio": "Lembrar que, na assinatura, as duas chaves são da mesma pessoa.",
  "enunciado": "A mudança de uma única vírgula em ofício assinado digitalmente faz falhar a verificação da assinatura, a qual é realizada pelo destinatário com o emprego da chave privada dele.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: qualquer mudança altera o resumo. Mas a conferência usa a chave pública de quem assinou, que vem no certificado. A chave privada do destinatário não entra nessa operação.",
  "pegadinha": "Trocar a chave de quem assinou pela chave de quem recebeu.",
  "conhecimento": "Assina com a privada do autor, confere com a pública do autor.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-047-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Hash de arquivo renomeado",
  "dificuldade": 5,
  "raciocinio": "Separar o conteúdo dos dados sobre o arquivo.",
  "enunciado": "A mudança do nome e da pasta de um vídeo não altera o hash SHA-256 calculado sobre o seu conteúdo; eventual divergência entre os valores revelaria modificação do conteúdo, sem indicar, porém, o trecho modificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O hash é calculado só sobre o que está dentro do arquivo. Nome e pasta ficam fora da conta. Se o valor muda, sabe-se que algo mudou, mas o número não diz onde nem quanto.",
  "pegadinha": "Achar que renomear muda o hash ou que o hash aponta a alteração.",
  "conhecimento": "Hash avisa que mudou, e não o que mudou.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-048-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Certificados A1 e A3",
  "dificuldade": 5,
  "raciocinio": "Conferir com cuidado o último trecho.",
  "enunciado": "Furtado o notebook com certificado do tipo A1 instalado, convém pedir a revogação, porque a chave privada fica gravada em arquivo; no tipo A3, a chave fica em token ou cartão, do qual pode ser exportada mediante senha.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quase tudo está certo. O erro está no fim: a chave do A3 nasce no token ou no cartão e não sai de lá. A senha serve para usar a chave dentro do dispositivo, e não para copiá-la.",
  "pegadinha": "Confundir senha para usar com senha para copiar.",
  "conhecimento": "A1: arquivo no computador. A3: dispositivo, sem exportação da chave.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-049-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Autoridades da certificação",
  "dificuldade": 5,
  "raciocinio": "Montar a escada de cima para baixo.",
  "enunciado": "Na infraestrutura nacional de chaves públicas, a autoridade de registro identifica o solicitante, e a autoridade certificadora emite o certificado, sendo vedado à autoridade certificadora raiz emiti-lo para o usuário final.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A autoridade de registro é o balcão: confere os documentos da pessoa. A certificadora emite. A raiz fica no topo e só emite certificados para as certificadoras logo abaixo dela, conforme a Medida Provisória nº 2.200-2/2001.",
  "pegadinha": "Achar que a raiz, por ser a mais importante, pode emitir para todos.",
  "conhecimento": "Registro identifica, certificadora emite, e a raiz certifica as certificadoras.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-052-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Compactação e proteção",
  "dificuldade": 5,
  "raciocinio": "Perguntar qual das duas funções exige senha.",
  "enunciado": "Vídeos em MP4 tendem a diminuir pouco quando compactados em ZIP, por já estarem comprimidos, e a proteção do pacote por senha, quando utilizada, decorre da criptografia, e não da compactação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O MP4 já nasce reduzido, e sobra pouco para diminuir. Compactar só economiza espaço. O que protege o conteúdo é a cifra, um recurso a mais oferecido pelo programa.",
  "pegadinha": "Achar que o arquivo ZIP já é seguro por si.",
  "conhecimento": "Compactar reduz. Cifrar protege.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-052-2",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Compactação sem perda",
  "dificuldade": 5,
  "raciocinio": "Pensar em uma planilha que voltasse sem alguns números: ninguém usaria.",
  "enunciado": "A compactação em ZIP reduz o tamanho do arquivo pela eliminação de redundâncias, razão pela qual a planilha extraída do pacote volta com perda de parte das informações originais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A causa está certa, mas a consequência não. O ZIP anota as repetições de forma mais curta e sabe refazê-las. Na extração, o arquivo volta idêntico. Perda existe em outros formatos, como o JPEG das fotos.",
  "pegadinha": "Entender eliminar repetição como jogar informação fora.",
  "conhecimento": "ZIP: sem perda. JPEG e MP3: com perda.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-053-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Vulnerabilidade, ameaça e risco",
  "dificuldade": 5,
  "raciocinio": "Usar a imagem da casa com a porta aberta.",
  "enunciado": "Em diagnóstico de segurança, a falta de atualização dos computadores constitui ameaça, a campanha criminosa que explora essa falha, vulnerabilidade, e a combinação entre a probabilidade de exploração e o impacto, risco.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão trocados. A falha que já existe no computador é a vulnerabilidade. O criminoso, que vem de fora e pode se aproveitar dela, é a ameaça. O risco está certo.",
  "pegadinha": "Aceitar a troca porque o risco foi bem definido.",
  "conhecimento": "Vulnerabilidade: a porta aberta. Ameaça: o ladrão. Risco: a chance e o estrago.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-054-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Autenticação e autorização",
  "dificuldade": 5,
  "raciocinio": "Fazer as duas perguntas em ordem.",
  "enunciado": "Servidor que informa matrícula e senha corretas, mas é impedido de abrir menu reservado a outro perfil, teve a autenticação aceita e a autorização negada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A senha certa provou quem ele é: autenticação. O que ele pode fazer é outra pergunta: autorização. Nesse caso, o sistema sabe quem é a pessoa e, por isso mesmo, nega o menu.",
  "pegadinha": "Achar que a senha certa libera tudo.",
  "conhecimento": "Autenticação: quem é. Autorização: o que pode.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-055-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Senha e pergunta secreta",
  "dificuldade": 5,
  "raciocinio": "Classificar cada prova: sabe, tem ou é.",
  "enunciado": "A exigência de senha e, em seguida, de resposta a uma pergunta secreta caracteriza autenticação multifator, uma vez que a descoberta de uma dessas informações não basta para o acesso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A justificativa parece boa, mas as duas provas são do mesmo tipo: coisas que a pessoa sabe. Quem engana a vítima uma vez pode conseguir as duas. Para ser multifator, seria preciso juntar, por exemplo, o celular ou a digital.",
  "pegadinha": "Confundir duas etapas com dois fatores.",
  "conhecimento": "Sabe + sabe = um fator só.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-056-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Segregação de funções",
  "dificuldade": 5,
  "raciocinio": "Ver se a regra divide o trabalho ou corta o acesso.",
  "enunciado": "Impedir que o servidor que registra a entrada do veículo recolhido autorize a sua liberação concretiza o menor privilégio, e conferir a cada semestre as contas ativas, a revisão periódica dos acessos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A segunda parte está certa. A primeira é segregação de funções: dividir uma tarefa delicada entre duas pessoas. Menor privilégio é dar a cada uma só as permissões de que ela precisa.",
  "pegadinha": "Confundir dividir tarefas com reduzir permissões.",
  "conhecimento": "Segregação: duas pessoas. Menor privilégio: só o necessário.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q51-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Segundo passo da conta",
  "dificuldade": 5,
  "raciocinio": "Distinguir o código recebido do código calculado no aparelho.",
  "enunciado": "Na verificação em duas etapas da conta do Google, o segundo passo pode ser cumprido com aplicativo autenticador, capaz de gerar códigos sem conexão com a internet, ou com chave de segurança física.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O aplicativo calcula o código com a hora do aparelho e um segredo gravado nele, e por isso não precisa de internet. A chave física é um pequeno dispositivo, parecido com um pendrive. O SMS e os avisos no celular também são aceitos.",
  "pegadinha": "Achar que todo código precisa chegar pela rede.",
  "conhecimento": "SMS, ligação, aviso no celular, aplicativo autenticador e chave física.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-001-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Alcance da integridade",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a mudança foi autorizada.",
  "enunciado": "A integridade assegura que a informação permaneça, em todo o seu ciclo de vida, tal como foi criada, de modo que a correção de um dado por servidor autorizado também a viola.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A integridade proíbe a mudança indevida. Corrigir um erro, com autorização e registro, é permitido e até protege a qualidade do dado. O princípio não exige que a informação fique congelada.",
  "pegadinha": "Entender integridade como proibição de qualquer mudança.",
  "conhecimento": "Integridade: sem alteração não autorizada.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-005-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Cifra com a própria chave privada",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem possui a chave que abre a mensagem.",
  "enunciado": "A mensagem cifrada com a chave privada do remetente só pode ser decifrada com a chave pública dele, o que garante que apenas o destinatário consiga lê-la.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa. Mas a chave pública é conhecida por todos, e qualquer pessoa poderia abrir a mensagem. Esse uso prova quem enviou, e não guarda segredo. Para o sigilo, usa-se a chave pública do destinatário.",
  "pegadinha": "Parar na primeira parte, que é verdadeira.",
  "conhecimento": "Privada do remetente: autoria. Pública do destinatário: sigilo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-009-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Limite dos dois fatores",
  "dificuldade": 5,
  "raciocinio": "Contar o que está na mão do golpista em cada caso.",
  "enunciado": "A autenticação de dois fatores protege a conta quando apenas a senha é descoberta, mas pode ser vencida se a vítima, enganada, informar ao golpista também o código gerado em seu celular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O segundo fator barra quem tem só a senha. Mas, se a própria pessoa entrega o código, o golpista passa a ter as duas coisas. Por isso nenhum atendente verdadeiro pede esse código.",
  "pegadinha": "Achar que dois fatores tornam a conta impossível de invadir.",
  "conhecimento": "O código do segundo fator nunca se informa a ninguém.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-011-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Assinar e cifrar",
  "dificuldade": 5,
  "raciocinio": "Escolher a chave pela pergunta: quem deve conseguir abrir?",
  "enunciado": "A assinatura digital não torna sigiloso o conteúdo do ofício; para obter essa proteção, deve o remetente cifrá-lo, em operação distinta, com a própria chave privada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa, e a cifra é mesmo outra operação. Mas a chave está errada. Para que só o destinatário leia, usa-se a chave pública dele. Com a privada do remetente, qualquer pessoa abriria.",
  "pegadinha": "Usar na cifra a mesma chave da assinatura.",
  "conhecimento": "Assinar: minha privada. Cifrar para alguém: a pública dessa pessoa.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-022-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Hash não é cifra",
  "dificuldade": 5,
  "raciocinio": "Perguntar se dá para recuperar o original.",
  "enunciado": "A função hash produz saída de tamanho fixo, seja qual for o tamanho do arquivo, e não permite reconstruí-lo a partir dela, no que difere da criptografia, reversível por quem tenha a chave.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Um arquivo pequeno e um vídeo enorme geram resumos do mesmo tamanho. Do resumo não se volta ao arquivo. Na criptografia, quem tem a chave recupera o conteúdo.",
  "pegadinha": "Chamar o hash de arquivo criptografado.",
  "conhecimento": "Hash: só ida. Criptografia: ida e volta com a chave.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-023-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Medidas e princípios",
  "dificuldade": 5,
  "raciocinio": "Perguntar que problema cada medida resolve.",
  "enunciado": "Entre os princípios básicos da segurança da informação, a cópia de segurança atende sobretudo à disponibilidade, a criptografia do disco, à confidencialidade, e a conferência do hash, à integridade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A cópia permite voltar a usar os dados depois de uma perda. A cifra impede que um estranho leia o disco furtado. O hash mostra se o arquivo mudou. Cada medida protege mais um dos três lados.",
  "pegadinha": "Ligar a cópia de segurança ao sigilo.",
  "conhecimento": "Confidencialidade, integridade e disponibilidade: a tríade básica.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-01-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Autenticidade e tríade",
  "dificuldade": 5,
  "raciocinio": "Conferir a lista letra por letra.",
  "enunciado": "Quem envia mensagem fazendo-se passar pela chefia viola a autenticidade, princípio que forma, com a confidencialidade e a integridade, a tríade básica da segurança da informação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O princípio violado está certo. Mas a tríade é formada por confidencialidade, integridade e disponibilidade. A autenticidade é importante, só que fica fora desse trio clássico.",
  "pegadinha": "Aceitar a tríade com um princípio verdadeiro, mas trocado.",
  "conhecimento": "CID: confidencialidade, integridade e disponibilidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-03-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Conversa sigilosa nos dois sentidos",
  "dificuldade": 5,
  "raciocinio": "Refazer a pergunta em cada sentido da conversa.",
  "enunciado": "Na criptografia assimétrica, Ana envia mensagem sigilosa a Bruno cifrando-a com a chave pública dele, e Bruno lhe responde, com o mesmo sigilo, cifrando a resposta com a própria chave privada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ida está certa. Na volta, quem deve conseguir abrir é Ana. Então Bruno precisa usar a chave pública de Ana. Com a própria privada, ele só provaria que a mensagem é dele, e todos poderiam ler.",
  "pegadinha": "Achar que cada um usa sempre o próprio par.",
  "conhecimento": "Para ter sigilo, usa-se a chave pública de quem vai ler.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-04-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Origem do não repúdio",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem conseguiria fazer aquela operação.",
  "enunciado": "O não repúdio próprio da assinatura digital decorre do uso da chave privada, de posse exclusiva do titular, razão pela qual não é assegurado pelo simples cálculo do hash do documento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Qualquer pessoa pode calcular o hash de um arquivo. Ele mostra se o conteúdo mudou, mas não diz quem o fez. Já a chave privada é só do titular, e por isso ele não consegue negar que assinou.",
  "pegadinha": "Achar que o hash sozinho prova autoria.",
  "conhecimento": "Hash: integridade. Hash + chave privada: autoria e não repúdio.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-09-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Tipos de certificado",
  "dificuldade": 5,
  "raciocinio": "Associar a letra à finalidade.",
  "enunciado": "Na infraestrutura nacional de chaves públicas, os certificados do tipo A destinam-se à assinatura digital, os do tipo S, ao sigilo, e os do tipo T, ao carimbo do tempo, que comprova a existência do documento em certa data e hora.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A letra ajuda: A de assinatura, S de sigilo e T de tempo. O carimbo do tempo mostra que o documento já existia naquele momento. Ele não diz, sozinho, quem o escreveu.",
  "pegadinha": "Confundir o tipo T com token.",
  "conhecimento": "A, S e T: assinatura, sigilo e tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-10-1",
  "materia": "info",
  "aula": "info-11",
  "topico": "Pilares e criptografia",
  "subassunto": "Gerenciador de senhas",
  "dificuldade": 5,
  "raciocinio": "Perguntar como alguém lembraria dezenas de senhas diferentes.",
  "enunciado": "As boas práticas recomendam frases longas e senhas distintas para cada serviço, bem como desaconselham o uso de gerenciador de senhas, por reunir todas elas em um único local.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas primeiras recomendações estão certas. O gerenciador também é recomendado: ele guarda as senhas cifradas e permite usar uma diferente em cada lugar. A pessoa só precisa proteger bem a senha principal.",
  "pegadinha": "Aceitar a justificativa, que parece lógica.",
  "conhecimento": "Senha longa, única por serviço e guardada em gerenciador.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-01-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Vírus e worm",
  "subassunto": "Início pelo usuário",
  "dificuldade": 5,
  "raciocinio": "Olhar como ele passa de uma máquina para outra.",
  "enunciado": "O programa que se copia de um computador a outro pela rede, sem se inserir em arquivos, é worm, ainda que, na primeira máquina, sua execução tenha dependido do clique de um usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que define o worm é se espalhar sozinho, enviando cópias completas de si. O começo pode vir de um anexo aberto por alguém. Depois disso, ele segue sem ajuda. O vírus, ao contrário, vive dentro de outro arquivo.",
  "pegadinha": "Achar que o clique inicial transforma o worm em vírus.",
  "conhecimento": "Worm: cópia independente. Vírus: precisa de hospedeiro.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-02-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Códigos maliciosos",
  "subassunto": "Remoção do ransomware",
  "dificuldade": 5,
  "raciocinio": "Comparar com a porta trancada: prender o ladrão não traz a chave.",
  "enunciado": "O ransomware pode cifrar os arquivos ou apenas bloquear o uso do equipamento e, no primeiro caso, a sua remoção pelo antivírus basta para devolver os arquivos ao estado original.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois tipos existem. Mas retirar o programa não desfaz o que ele já fez. Os arquivos continuam cifrados e só voltam com a chave ou com uma cópia de segurança.",
  "pegadinha": "Achar que eliminar a causa repara o estrago.",
  "conhecimento": "Remover o ransomware não decifra os arquivos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-03-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Golpes",
  "subassunto": "Pharming e phishing",
  "dificuldade": 5,
  "raciocinio": "Ver onde está a fraude: na mensagem ou no caminho.",
  "enunciado": "No pharming, a vítima pode digitar corretamente o endereço do banco e, ainda assim, ser levada a página falsa, pois o que se adultera é a tradução do nome do site em endereço IP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O computador pergunta em que endereço numérico o banco está e recebe uma resposta falsa. A pessoa não errou nada. No phishing comum, ao contrário, ela é atraída por uma mensagem com link.",
  "pegadinha": "Achar que digitar o endereço certo evita qualquer golpe.",
  "conhecimento": "Phishing: isca na mensagem. Pharming: desvio na resolução do nome.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-04-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Códigos maliciosos",
  "subassunto": "Função do rootkit",
  "dificuldade": 5,
  "raciocinio": "Colocar os fatos em ordem: invadir e, depois, se esconder.",
  "enunciado": "O rootkit destina-se a manter, e não a obter, o acesso privilegiado em computador já comprometido, o que faz mediante a ocultação dos processos e arquivos do invasor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Primeiro o invasor entra, por outro meio. Depois instala o rootkit para não ser descoberto e continuar lá. O nome engana, porque “root” é o usuário com todos os poderes.",
  "pegadinha": "Deduzir pelo nome que ele serve para conseguir o acesso.",
  "conhecimento": "Rootkit: esconder e permanecer.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-05-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Tipos de vírus",
  "subassunto": "Vírus de boot",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a formatação alcança o lugar em que o vírus está.",
  "enunciado": "O vírus de boot aloja-se na área de inicialização do disco e é carregado antes do sistema operacional, razão pela qual a formatação rápida da unidade não assegura a sua remoção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A formatação rápida refaz principalmente a lista de arquivos. A área de inicialização pode continuar com o vírus. Como ele entra em ação antes do sistema, pode voltar a infectar a máquina.",
  "pegadinha": "Achar que formatar sempre limpa tudo.",
  "conhecimento": "Vírus de boot: no setor de carga, antes do sistema.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-06-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Tipos de vírus",
  "subassunto": "Polimórfico e metamórfico",
  "dificuldade": 5,
  "raciocinio": "Pensar em um procurado que troca de disfarce.",
  "enunciado": "O vírus metamórfico reescreve o próprio código e pode mudar até de comportamento, ao passo que o polimórfico altera a aparência e conserva a função, o que mantém eficaz a detecção por assinatura fixa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas definições estão certas. A conclusão, não. O antivírus por assinatura procura um trecho conhecido do código. Se a aparência muda a cada infecção, esse trecho some, e a detecção fica mais difícil.",
  "pegadinha": "Achar que a função igual facilita a detecção por assinatura.",
  "conhecimento": "Assinatura reconhece a forma, e não a função.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-12-07-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Ataques",
  "subassunto": "Ataque distribuído",
  "dificuldade": 5,
  "raciocinio": "Imaginar quantas portas seria preciso fechar.",
  "enunciado": "Na negação de serviço distribuída, os pedidos partem de grande número de máquinas, de modo que o bloqueio de um único endereço IP, medida útil contra o ataque de origem única, tem pouco efeito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Se o ataque vem de um só lugar, basta barrar esse lugar. No distribuído, milhares de máquinas infectadas participam. Barrar uma delas não muda quase nada.",
  "pegadinha": "Aplicar ao ataque distribuído a defesa do ataque simples.",
  "conhecimento": "DoS: uma origem. DDoS: muitas origens, em geral uma botnet.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-031-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Propagação do worm",
  "dificuldade": 5,
  "raciocinio": "Conferir cada semelhança que o item afirma.",
  "enunciado": "O worm pode deixar a rede lenta pelo volume de cópias que envia e tem a propagação contida pela correção da falha que explora, mas, tal como o vírus, precisa inserir-se em um arquivo hospedeiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lentidão e a correção da falha estão certas. Mas o worm é um programa completo: ele não precisa morar dentro de outro arquivo. Essa é a principal diferença em relação ao vírus.",
  "pegadinha": "Aceitar o final depois de duas informações verdadeiras.",
  "conhecimento": "Hospedeiro: só o vírus precisa.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-033-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "DNS do roteador",
  "dificuldade": 5,
  "raciocinio": "Localizar o ponto adulterado.",
  "enunciado": "Alterado por invasor o DNS configurado no roteador doméstico, podem ser desviados para páginas falsas todos os aparelhos da rede, situação que se corrige com a varredura de cada um deles por antivírus.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O alcance está certo: o roteador passa essa configuração a todos. Mas o problema está nele, e não nos aparelhos. É preciso corrigir o DNS no roteador e trocar a senha de fábrica.",
  "pegadinha": "Tratar o aparelho quando a falha está no roteador.",
  "conhecimento": "Corrige-se onde a alteração foi feita.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-057-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Componentes do ataque",
  "dificuldade": 5,
  "raciocinio": "Traduzir o nome em inglês e comparar com a função.",
  "enunciado": "O keylogger registra as teclas digitadas, o backdoor assegura o retorno do invasor sem a autenticação normal, e o screenlogger esconde do antivírus os arquivos e processos maliciosos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. O screenlogger captura imagens da tela. Quem esconde os arquivos e processos do invasor é o rootkit.",
  "pegadinha": "Aceitar o último nome por ser menos conhecido.",
  "conhecimento": "Key: tecla. Screen: tela. Backdoor: porta dos fundos. Rootkit: disfarce.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-058-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Dupla extorsão",
  "dificuldade": 5,
  "raciocinio": "Separar o dado perdido do dado vazado.",
  "enunciado": "A cópia de segurança íntegra e desconectada da rede permite recuperar os dados cifrados por ransomware, mas não afasta a ameaça de publicação dos documentos que os criminosos tenham copiado antes de cifrá-los.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São dois problemas. Para a cifra, a cópia resolve. Para os documentos que já saíram do órgão, não há cópia que adiante. Essa pressão em dobro é chamada de dupla extorsão.",
  "pegadinha": "Achar que ter cópia resolve todo o incidente.",
  "conhecimento": "Cópia devolve o acesso, e não o segredo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q44-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Phishing dirigido",
  "dificuldade": 5,
  "raciocinio": "Ligar o nome em inglês à pesca.",
  "enunciado": "O phishing preparado para pessoa ou grupo determinado, com uso de informações prévias sobre a vítima, é chamado de spear phishing e, quando dirigido à alta direção da instituição, de whaling.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O phishing comum é enviado para muita gente, como uma rede de pesca. O spear phishing mira alguém, como um arpão. O whaling busca o “peixe grande”, que é o chefe.",
  "pegadinha": "Estranhar os nomes e marcar como errado.",
  "conhecimento": "Phishing, spear phishing e whaling: do público geral ao alvo mais alto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q45-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Incidente sem intenção",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que aconteceu com os dados.",
  "enunciado": "O envio, por engano, de planilha com dados pessoais a destinatário errado não configura incidente de segurança, conceito restrito às ações praticadas com a intenção de obter ou divulgar os dados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O incidente é medido pelo risco aos dados, e não pela vontade de quem errou. Se uma pessoa não autorizada recebeu a planilha, a confidencialidade foi atingida. Erro humano é uma das causas mais comuns.",
  "pegadinha": "Exigir má intenção para haver incidente.",
  "conhecimento": "Incidente pode ser ataque, falha ou erro humano.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-pcpr26-q52-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Variações do phishing",
  "dificuldade": 5,
  "raciocinio": "Usar a letra inicial como pista.",
  "enunciado": "O phishing praticado por mensagem SMS denomina-se smishing, e o praticado por código QR adulterado, vishing.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O primeiro está certo. Vishing é o golpe feito por voz, em ligação telefônica. O que usa código QR é chamado de quishing.",
  "pegadinha": "Trocar o V de voz pelo Q de QR.",
  "conhecimento": "Smishing: SMS. Vishing: voz. Quishing: QR.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-002-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Nuvem sincronizada",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que a nuvem recebe logo depois do ataque.",
  "enunciado": "Contra o ransomware, a pasta sincronizada automaticamente com a nuvem equivale à cópia de segurança desconectada, porque os arquivos cifrados pelo programa malicioso não chegam a ser sincronizados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A sincronização copia qualquer mudança. Para ela, o arquivo cifrado é só uma versão nova e vai para a nuvem também. O que pode salvar são as versões antigas, se o serviço as guardar. A cópia desconectada fica fora do alcance do ataque.",
  "pegadinha": "Confundir sincronizar com fazer cópia de segurança.",
  "conhecimento": "Sincronizar repete a mudança, inclusive a ruim.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-008-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Phishing sem link",
  "dificuldade": 5,
  "raciocinio": "Testar com uma mensagem só de texto.",
  "enunciado": "Caracteriza o phishing o envio de mensagem em nome de instituição confiável para obter dados da vítima, desde que contenha link ou anexo malicioso, sem o que se trata de simples spam.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ideia central está certa, mas a condição não existe. Uma mensagem falsa do banco que só pede para responder com a senha também é phishing. O que importa é enganar a pessoa para conseguir os dados.",
  "pegadinha": "Achar que phishing sempre tem link.",
  "conhecimento": "Phishing: isca com identidade falsa, com ou sem link.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-029-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Voz clonada",
  "dificuldade": 5,
  "raciocinio": "Separar a técnica usada da emoção explorada.",
  "enunciado": "A ligação em que voz gerada por inteligência artificial imita a de um familiar para pedir transferência urgente reúne deepfake de áudio e engenharia social, e o reconhecimento da voz deixou de ser prova segura da identidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A voz falsa é a parte técnica. O pedido urgente, que mexe com a emoção, é a engenharia social. Como a voz pode ser imitada, o certo é desligar e ligar para o número conhecido do familiar.",
  "pegadinha": "Confiar na voz por ser muito parecida.",
  "conhecimento": "Deepfake + urgência: confirmar por outro canal.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-030-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Alvo da engenharia social",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem foi enganado: o programa ou alguém.",
  "enunciado": "A engenharia social explora a confiança, o medo ou a urgência da vítima, e não necessariamente falhas técnicas, de sorte que a atualização dos sistemas, embora recomendável, não basta para evitá-la.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O alvo é a pessoa. O computador pode estar em perfeita ordem, e o golpe funciona do mesmo jeito se ela entregar a senha. Por isso o treinamento das pessoas é tão importante quanto a atualização.",
  "pegadinha": "Achar que segurança é só assunto de máquina.",
  "conhecimento": "Engenharia social ataca pessoas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-080-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Envenenamento de ARP",
  "dificuldade": 5,
  "raciocinio": "Perguntar até onde chega a mensagem usada no ataque.",
  "enunciado": "No envenenamento de ARP, respostas falsas associam o IP do gateway ao endereço MAC do atacante, que passa a intermediar o tráfego da vítima, ataque que dispensa a presença dele na mesma rede local.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O funcionamento está certo. Mas o ARP só age dentro da rede local, e suas mensagens não passam pelo roteador. Então o ataque precisa partir de uma máquina ligada à mesma rede.",
  "pegadinha": "Achar que todo ataque de rede pode vir de qualquer lugar da internet.",
  "conhecimento": "ARP liga IP a MAC, só na rede local.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-088-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "DNSSEC",
  "dificuldade": 5,
  "raciocinio": "Lembrar da assinatura digital de documentos, que funciona do mesmo modo.",
  "enunciado": "O DNSSEC permite verificar, por meio de assinaturas digitais, a autenticidade e a integridade das respostas do DNS, mas não lhes confere sigilo, função que cabe ao DNS sobre HTTPS.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O DNSSEC é como um carimbo: mostra que a resposta é verdadeira. Mas qualquer um no caminho ainda consegue lê-la. O DNS sobre HTTPS cifra a conversa entre o aparelho e o servidor.",
  "pegadinha": "Achar que assinar é o mesmo que esconder.",
  "conhecimento": "DNSSEC: autenticidade e integridade. DNS sobre HTTPS: sigilo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-088-2",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "O que a vítima vê",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o navegador mostra o que foi digitado.",
  "enunciado": "No envenenamento do cache DNS de um provedor, os clientes que digitam corretamente o endereço do banco são desviados para servidor falso, o que podem perceber porque a barra do navegador passa a exibir o IP no lugar do nome.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O desvio está bem descrito. Mas a barra continua mostrando o nome correto do banco, e por isso o golpe engana tanto. O sinal que pode aparecer é o alerta de certificado inválido.",
  "pegadinha": "Achar que a barra de endereço denuncia o desvio.",
  "conhecimento": "No pharming, o nome na tela fica certo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-103-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "DHCP clandestino",
  "dificuldade": 5,
  "raciocinio": "Seguir a pergunta e a resposta na rede.",
  "enunciado": "Servidor DHCP clandestino que responda antes do oficial pode indicar às estações gateway e DNS controlados pelo atacante, o que se previne com o DHCP snooping, pelo qual o switch só aceita ofertas vindas de portas autorizadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ao ligar, o computador pergunta à rede qual configuração usar e costuma aceitar a primeira resposta. Se o atacante responde antes, ele escolhe o caminho dos dados. O switch protegido descarta respostas vindas de pontos não autorizados.",
  "pegadinha": "Desconhecer que o computador não confere quem respondeu.",
  "conhecimento": "DHCP entrega IP, gateway e DNS. Snooping filtra as ofertas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-220-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Fuga do antivírus",
  "dificuldade": 5,
  "raciocinio": "Ligar o nome à imagem de um túnel.",
  "enunciado": "Na técnica denominada tunelamento, o vírus percebe que está sendo executado em ambiente de teste isolado e deixa de praticar a ação maliciosa, a fim de não ser reconhecido pelo antivírus.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O que o item descreve é a antiemulação: fingir-se de inofensivo no teste. No tunelamento, o vírus segue o caminho das funções do sistema até o destino real e passa por baixo da vigilância do antivírus.",
  "pegadinha": "Aceitar a definição por ela descrever uma técnica que existe.",
  "conhecimento": "Tunelamento: passa por baixo. Antiemulação: finge no teste.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-221-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Uso das botnets",
  "dificuldade": 5,
  "raciocinio": "Pensar no que se faz com milhares de máquinas obedientes.",
  "enunciado": "O computador infectado por bot recebe comandos a distância e passa a integrar, com outros na mesma situação, uma botnet, cuja utilização se limita aos ataques de negação de serviço distribuída.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O funcionamento está certo. Mas a rede de máquinas controladas serve para muito mais: enviar spam, espalhar outros programas maliciosos, roubar dados e esconder a origem de ataques.",
  "pegadinha": "Tomar o uso mais famoso como único.",
  "conhecimento": "Botnet: rede de zumbis com vários usos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-223-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Troia bancário",
  "dificuldade": 5,
  "raciocinio": "Conferir disfarce, instalação e propagação.",
  "enunciado": "O aplicativo que a vítima instala por acreditar tratar-se de atualização do banco, e que se vale da permissão de acessibilidade para operar a conta sem se propagar a outros aparelhos, classifica-se como cavalo de Troia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Três pistas: parece legítimo, foi instalado pela própria pessoa e não se espalha sozinho. A permissão de acessibilidade deixa o programa ler a tela e tocar nos botões. Por isso as transferências saem do próprio celular.",
  "pegadinha": "Chamar de vírus ou de worm todo programa malicioso.",
  "conhecimento": "Cavalo de Troia: disfarce, sem replicação.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-05-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Troia que funciona",
  "dificuldade": 5,
  "raciocinio": "Lembrar da lenda: o cavalo era um presente de verdade, com soldados dentro.",
  "enunciado": "O jogo que funciona normalmente e, ao mesmo tempo, abre às escondidas o acesso do computador ao invasor não constitui cavalo de Troia, categoria reservada aos programas que apenas simulam ter utilidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O cavalo de Troia pode cumprir de verdade o que promete. O que o define é fazer também algo malicioso, sem o usuário saber. Funcionar bem, aliás, ajuda a não levantar suspeita.",
  "pegadinha": "Achar que o programa malicioso precisa ser falso por inteiro.",
  "conhecimento": "Troia: função visível + ação escondida.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-06-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Alcance do pharming",
  "dificuldade": 5,
  "raciocinio": "Ver quem consulta a lista adulterada.",
  "enunciado": "O pharming que resulta da alteração do arquivo hosts atinge o computador em que ela foi feita, ao passo que o praticado no servidor DNS do provedor pode alcançar todos os clientes que o consultam.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O arquivo hosts é uma pequena lista de nomes e endereços guardada no próprio computador. Mexer nele engana só aquela máquina. O servidor DNS responde a muita gente, e por isso o estrago é maior.",
  "pegadinha": "Achar que o pharming só ocorre no provedor.",
  "conhecimento": "Hosts: uma máquina. DNS do provedor: muitos clientes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-08-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Malwares e golpes",
  "subassunto": "Sniffing",
  "dificuldade": 5,
  "raciocinio": "Traduzir: “sniff” é farejar.",
  "enunciado": "A negação de serviço compromete a disponibilidade, a força bruta busca descobrir a senha por tentativas sucessivas, e o sniffing consiste na substituição do conteúdo de uma página por outro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. O sniffing é a captura dos dados que passam pela rede, como quem escuta uma conversa. Trocar o conteúdo de uma página, como uma pichação, é o defacement.",
  "pegadinha": "Aceitar o terceiro por não lembrar o significado do termo.",
  "conhecimento": "Sniffing: farejar a rede. Defacement: pichar a página.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q20-1",
  "materia": "info",
  "aula": "info-12",
  "topico": "Golpes",
  "subassunto": "Ameaça e proteção",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o item citado causa ou evita o dano.",
  "enunciado": "O phishing é ameaça que se apoia na imitação de pessoa ou entidade confiável, ao passo que a assinatura digital é recurso de segurança que permite ao destinatário conferir a autoria da mensagem recebida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O golpista finge ser outra pessoa. A assinatura ataca justamente esse ponto, porque ele não tem a chave privada de quem está imitando. Uma é o problema, e a outra ajuda a resolvê-lo.",
  "pegadinha": "Confundir o que ataca com o que protege.",
  "conhecimento": "Ameaça: phishing. Proteção: assinatura digital.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-01-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Antimalware",
  "subassunto": "Detecção heurística",
  "dificuldade": 5,
  "raciocinio": "Pensar na vantagem e no preço do método.",
  "enunciado": "A detecção heurística examina a estrutura e as características do código e, por isso, alcança ameaças ainda ausentes da base de assinaturas, com o risco, porém, de apontar como malicioso um programa legítimo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A heurística trabalha com suspeita: se o programa parece perigoso, ela avisa. Assim pega ameaças novas, mas às vezes erra com um programa bom. Esse erro é chamado de falso positivo.",
  "pegadinha": "Achar que o método que descobre mais também não erra.",
  "conhecimento": "Assinatura: compara com o conhecido. Heurística: desconfia do parecido.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-02-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Firewall",
  "subassunto": "Anexo permitido",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem está olhando o arquivo na hora em que ele é aberto.",
  "enunciado": "Se as regras do firewall permitem o recebimento de e-mails, o anexo infectado chega ao destinatário, hipótese em que o próprio firewall, quando ativo na estação, impede a execução do programa malicioso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: o tráfego era permitido e passou. Mas o firewall cuida das conexões, e não do que é aberto no computador. Barrar o programa é tarefa do antivírus.",
  "pegadinha": "Dar ao firewall da estação o papel do antivírus.",
  "conhecimento": "Firewall: tráfego. Antivírus: arquivos e programas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-03-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Firewall",
  "subassunto": "Firewall de borda e pessoal",
  "dificuldade": 5,
  "raciocinio": "Imaginar o ataque partindo da mesa ao lado.",
  "enunciado": "O firewall pode ser equipamento dedicado, posto na entrada da rede, ou programa instalado em cada computador, sendo dispensável o segundo quando existe o primeiro, por onde passa todo o tráfego.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois formatos existem. Mas o equipamento da entrada só vê o que vai para fora ou vem de fora. Se uma máquina da própria rede for infectada, o ataque às vizinhas não passa por ele. Aí o firewall do computador ajuda.",
  "pegadinha": "Aceitar que todo o tráfego passa pela borda.",
  "conhecimento": "Tráfego interno não cruza o firewall de borda.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-04-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Antimalware",
  "subassunto": "Filtro antispam",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o filtro precisa de treinamento.",
  "enunciado": "O filtro antispam que se aperfeiçoa com as correções do usuário pode classificar mensagem legítima como indesejada, sobretudo no início do uso, razão pela qual convém examinar periodicamente a pasta de spam.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O filtro aprende com exemplos. No começo, conhece pouco e erra mais. Quando o usuário marca “não é spam”, ele se ajusta. Olhar a pasta evita perder uma mensagem importante.",
  "pegadinha": "Confiar que tudo o que está no spam é lixo.",
  "conhecimento": "Falso positivo: mensagem boa tratada como spam.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-05-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Antimalware",
  "subassunto": "Base desatualizada",
  "dificuldade": 5,
  "raciocinio": "Separar as ameaças de antes e de depois da atualização.",
  "enunciado": "O antivírus que se vale apenas de assinaturas e está com a base desatualizada há meses não reconhece as ameaças surgidas depois da última atualização nem as que já constavam da base.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa. Mas o que já estava na base continua lá, e essas ameaças antigas seguem sendo reconhecidas. O perigo está nas novas.",
  "pegadinha": "Achar que base velha equivale a nenhuma proteção.",
  "conhecimento": "Base antiga: protege contra o antigo, e não contra o novo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-13-06-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Firewall",
  "subassunto": "Telnet e SSH",
  "dificuldade": 5,
  "raciocinio": "Ligar a regra à porta, e a porta ao serviço.",
  "enunciado": "O bloqueio da entrada pela porta 23, no filtro de pacotes, barra as conexões Telnet vindas de fora, mas não alcança o acesso remoto por SSH, que usa, por padrão, a porta 22 e cifra a comunicação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada serviço tem a sua porta padrão. Fechar a 23 atinge só o Telnet. O SSH faz um trabalho parecido, de acesso a distância, mas por outra porta e com criptografia.",
  "pegadinha": "Achar que fechar uma porta impede todo acesso remoto.",
  "conhecimento": "Telnet: 23, sem cifra. SSH: 22, com cifra.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-prf14-q49-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Proteção do computador",
  "subassunto": "Zona desmilitarizada",
  "dificuldade": 5,
  "raciocinio": "Comparar com a recepção e o cofre de um prédio.",
  "enunciado": "A DMZ situa-se entre a internet e a rede interna e nela se instalam os servidores que precisam ser acessados de fora, como o do sítio eletrônico, bem como aqueles que guardam os dados mais sensíveis do órgão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A posição e o primeiro uso estão certos. Os dados mais sensíveis, porém, ficam na rede interna, mais protegida. A DMZ é a área exposta: se um servidor dela for invadido, o invasor ainda não chegou ao que importa mais.",
  "pegadinha": "Entender a zona separada como a mais segura.",
  "conhecimento": "DMZ: o que o público acessa. Rede interna: o que se protege.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-info-prf14-q54-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Proteção do computador",
  "subassunto": "Funções próprias do firewall",
  "dificuldade": 5,
  "raciocinio": "Olhar a função, e não a embalagem.",
  "enunciado": "A filtragem de pacotes e o controle das portas são funções próprias do firewall, ao passo que a eliminação de programas maliciosos cabe ao antimalware, ainda que ambos sejam oferecidos no mesmo pacote de segurança.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Muitos produtos vêm com os dois juntos, e isso confunde. Mesmo assim, cada parte faz o seu trabalho. O firewall decide o que entra e sai. O antimalware procura e remove o que é perigoso.",
  "pegadinha": "Misturar as funções porque o produto é um só.",
  "conhecimento": "Firewall filtra. Antimalware elimina.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-021-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Proteção do computador",
  "subassunto": "Filtro de pacotes",
  "dificuldade": 5,
  "raciocinio": "Usar a comparação com a carta.",
  "enunciado": "O firewall do tipo filtro de pacotes decide com base em dados como origem, destino, porta e protocolo, sem examinar o conteúdo da mensagem, exame que pode ser feito pelo firewall de aplicação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O filtro de pacotes lê só o “envelope”: de onde vem, para onde vai e por qual porta. O de aplicação consegue olhar também o conteúdo. Por isso ele é mais completo e, em geral, mais lento.",
  "pegadinha": "Achar que todo firewall lê o conteúdo.",
  "conhecimento": "Filtro de pacotes: envelope. Firewall de aplicação: conteúdo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a09-07-1",
  "materia": "info",
  "aula": "info-13",
  "topico": "Proteção do computador",
  "subassunto": "IDS, IPS e controle de estado",
  "dificuldade": 5,
  "raciocinio": "Associar “estado” a memória.",
  "enunciado": "O IDS detecta e comunica tentativas de intrusão, o IPS pode também bloqueá-las, e o firewall com controle de estado distingue-se do filtro de pacotes simples por examinar cada pacote isoladamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "IDS e IPS estão certos: D de detectar e P de prevenir. O último está invertido. Quem examina cada pacote sozinho é o filtro simples. O de controle de estado acompanha a conexão inteira.",
  "pegadinha": "Conferir as siglas e relaxar no fim.",
  "conhecimento": "Controle de estado: lembra a conexão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-01-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Requisitos",
  "subassunto": "Memória do Windows 10",
  "dificuldade": 5,
  "raciocinio": "Conferir cada requisito nas duas versões.",
  "enunciado": "O computador com processador de 64 bits de 1 GHz, 1 GB de memória RAM e 32 GB de armazenamento atende aos requisitos mínimos do Windows 10 na versão de 32 bits e na de 64 bits.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Processador e armazenamento bastam para as duas. A memória, não: a versão de 32 bits pede 1 GB, mas a de 64 bits pede 2 GB.",
  "pegadinha": "Achar que o processador de 64 bits resolve tudo.",
  "conhecimento": "Windows 10: 1 GB para 32 bits e 2 GB para 64 bits.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-02-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Arquivos e pastas",
  "subassunto": "Arrastar na mesma unidade",
  "dificuldade": 5,
  "raciocinio": "Ver primeiro a unidade e depois a tecla.",
  "enunciado": "No Explorador de Arquivos, o arquivo arrastado para outra pasta da mesma unidade é movido, salvo se o usuário mantiver pressionada a tecla Ctrl, caso em que é copiado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Dentro do mesmo disco, o padrão é mover. A tecla Ctrl muda a ação para copiar, e um sinal de mais aparece perto do ponteiro.",
  "pegadinha": "Achar que a tecla não altera o resultado padrão.",
  "conhecimento": "Mesma unidade: move. Ctrl: copia. Shift: move.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-03-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Arquivos e pastas",
  "subassunto": "O que vai para a Lixeira",
  "dificuldade": 5,
  "raciocinio": "Perguntar onde o arquivo estava.",
  "enunciado": "O arquivo de pendrive excluído com a tecla Delete não vai para a Lixeira, o mesmo ocorrendo com o arquivo do disco local excluído pela opção do menu aberto com o botão direito do mouse.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A parte do pendrive está certa. No disco local, Delete e a opção Excluir do menu fazem a mesma coisa: mandam o arquivo para a Lixeira. Só pula essa etapa quem usa Shift+Delete.",
  "pegadinha": "Achar que o caminho usado para excluir muda o destino.",
  "conhecimento": "Importa a unidade, e não o botão usado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-04-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Arquivos e pastas",
  "subassunto": "Seleção com Shift e Ctrl",
  "dificuldade": 5,
  "raciocinio": "Contar os arquivos marcados em cada caso.",
  "enunciado": "Após clicar no 1º arquivo de uma lista e, com Shift, no 5º, o usuário acrescenta à seleção apenas o 9º com Ctrl e clique; se, em vez disso, usar Shift, ficarão selecionados todos, do 1º ao 9º.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Shift marca tudo o que está entre o primeiro clique e o último. O Ctrl acrescenta só o item clicado. Por isso a escolha da tecla muda o resultado.",
  "pegadinha": "Achar que Shift também acrescenta um item isolado.",
  "conhecimento": "Shift: intervalo. Ctrl: um por um.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-05-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Atalhos",
  "subassunto": "Atalhos com Alt",
  "dificuldade": 5,
  "raciocinio": "Conferir o verbo de cada atalho.",
  "enunciado": "No Windows, Alt+Tab exibe as janelas abertas para escolha, Alt+Esc passa de uma a outra sem exibir essa lista, e Alt+F4 minimiza a janela em uso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Alt+F4 fecha a janela. Se nenhuma estiver em uso e o foco estiver na área de trabalho, ele abre a opção de desligar o computador.",
  "pegadinha": "Aceitar minimizar no lugar de fechar.",
  "conhecimento": "Alt+F4: fechar.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-14-06-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Arquivos e pastas",
  "subassunto": "Caracteres proibidos",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o sinal já tem outro uso no Windows.",
  "enunciado": "O Windows aceita o nome multa_2026-1.pdf, mas recusa o nome multa_2026/1.pdf, uma vez que a barra está entre os caracteres reservados, assim como os dois-pontos e o asterisco.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Alguns sinais têm outra função no sistema. As barras separam pastas, os dois-pontos indicam a unidade, como em C:, e o asterisco serve para pesquisar. Por isso não entram no nome. Hífen e sublinhado podem.",
  "pegadinha": "Achar que o hífen também é proibido.",
  "conhecimento": "Proibidos: as duas barras, dois-pontos, asterisco, interrogação, aspas, os sinais de menor e maior e a barra vertical.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-007-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Windows 10",
  "subassunto": "Espaço da Lixeira",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o arquivo ainda pode ser restaurado.",
  "enunciado": "O arquivo enviado à Lixeira continua a ocupar espaço no disco e pode ser eliminado sem ação do usuário se ela atingir o limite de tamanho que lhe foi reservado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na Lixeira, o arquivo ainda existe. Só deixa de ocupar espaço quando ela é esvaziada. Como o espaço dela é limitado, o Windows apaga os itens mais antigos quando falta lugar para os novos.",
  "pegadinha": "Achar que excluir já libera o disco.",
  "conhecimento": "Lixeira: guarda temporária, com limite.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-074-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Windows 10",
  "subassunto": "Atribuições do sistema operacional",
  "dificuldade": 5,
  "raciocinio": "Separar o sistema dos programas que rodam nele.",
  "enunciado": "Cabe ao sistema operacional gerenciar os processos, a memória e os dispositivos de entrada e saída, estes por intermédio de drivers, bem como as caixas postais de correio eletrônico dos usuários.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Processos, memória e dispositivos estão certos. As caixas de e-mail são cuidadas pelos programas de correio e pelos servidores do provedor. Eles funcionam em cima do sistema, mas não fazem parte do papel dele.",
  "pegadinha": "Aceitar o último item porque o Windows vem com programa de e-mail.",
  "conhecimento": "Sistema operacional: processos, memória, arquivos e dispositivos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q17-1",
  "materia": "info",
  "aula": "info-14",
  "topico": "Arquivos e pastas",
  "subassunto": "Arrastar com Shift",
  "dificuldade": 5,
  "raciocinio": "Se há tecla, ela manda mais que a unidade.",
  "enunciado": "Ao arrastar um arquivo do disco local para um pendrive com a tecla Shift pressionada, o usuário o copia, pois, entre unidades diferentes, o original permanece na pasta de origem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Entre unidades diferentes, o padrão é mesmo copiar. Mas a tecla Shift muda isso: ela obriga a mover. O arquivo sai do disco e fica só no pendrive.",
  "pegadinha": "Aplicar a regra padrão e esquecer a tecla.",
  "conhecimento": "Shift: sempre move. Ctrl: sempre copia. Alt: cria atalho.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-01-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Requisitos",
  "subassunto": "Versão única de 64 bits",
  "dificuldade": 5,
  "raciocinio": "Procurar o requisito que falta, e não os que sobram.",
  "enunciado": "Ainda que disponha de 8 GB de memória RAM e de 256 GB de armazenamento, o computador com processador de 32 bits não pode receber o Windows 11, oferecido apenas em versão de 64 bits.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Memória e disco estão acima do mínimo, mas não compensam o processador. O Windows 10 foi o último a ter versão de 32 bits.",
  "pegadinha": "Deixar-se levar pelos números altos de memória e disco.",
  "conhecimento": "Windows 11: só 64 bits.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-02-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Requisitos",
  "subassunto": "Mínimos do Windows 11",
  "dificuldade": 5,
  "raciocinio": "Guardar os três juntos: 4, 64 e 2.0.",
  "enunciado": "Entre os requisitos mínimos para a instalação do Windows 11, figuram 4 GB de memória RAM, 64 GB de armazenamento e módulo TPM na versão 1.2 ou superior.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Memória e armazenamento estão certos. A versão exigida do TPM é a 2.0. A 1.2 é mais antiga e não atende ao requisito oficial.",
  "pegadinha": "Conferir os dois primeiros números e aceitar o terceiro.",
  "conhecimento": "4 GB de RAM, 64 GB de disco e TPM 2.0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-03-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Ferramentas",
  "subassunto": "Limpar e otimizar",
  "dificuldade": 5,
  "raciocinio": "Comparar com uma gaveta: arrumar não tira nada de dentro.",
  "enunciado": "No Windows, a Limpeza de Disco remove arquivos desnecessários, como os temporários, e a otimização de um HD amplia o espaço livre total por reunir as partes dispersas de cada arquivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Limpeza de Disco está certa. A otimização do HD junta os pedaços dos arquivos, e isso deixa a leitura mais rápida. Nada é apagado, e o espaço livre total continua o mesmo.",
  "pegadinha": "Achar que arrumar é o mesmo que esvaziar.",
  "conhecimento": "Limpar: libera espaço. Otimizar: ganha velocidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-04-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Atalhos",
  "subassunto": "Gerenciador de Tarefas",
  "dificuldade": 5,
  "raciocinio": "Lembrar o que aparece na tela depois do atalho.",
  "enunciado": "No Windows, o atalho Ctrl+Shift+Esc abre diretamente o Gerenciador de Tarefas, ao passo que Ctrl+Alt+Del encerra de imediato o programa que não responde.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O primeiro está certo. Ctrl+Alt+Del abre uma tela com opções: bloquear, trocar de usuário, sair e Gerenciador de Tarefas. Ele não fecha nenhum programa sozinho.",
  "pegadinha": "Repetir a ideia popular de que esse atalho “mata” o programa.",
  "conhecimento": "Ctrl+Alt+Del: tela de opções de segurança.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-05-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Segurança",
  "subassunto": "Perfis de rede",
  "dificuldade": 5,
  "raciocinio": "Perguntar se os outros aparelhos da rede são de confiança.",
  "enunciado": "O Firewall do Windows aplica regras conforme o perfil de rede, que pode ser de domínio, particular ou público, e neste último, próprio para o Wi-Fi de um terminal rodoviário, o computador não fica detectável pelos demais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em casa, é útil que os aparelhos se enxerguem, por exemplo para usar a impressora. Em local público, isso seria um risco. Por isso o perfil público esconde o computador dos outros aparelhos da rede.",
  "pegadinha": "Achar que a regra é a mesma em todo lugar.",
  "conhecimento": "Domínio, particular e público: o público é o mais fechado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-info-15-06-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Área de trabalho",
  "subassunto": "Áreas virtuais",
  "dificuldade": 5,
  "raciocinio": "Perguntar onde o arquivo fica gravado.",
  "enunciado": "As áreas de trabalho virtuais, criadas na Visão de Tarefas, permitem separar as janelas abertas por assunto, e o arquivo salvo na área de trabalho de uma delas não aparece nas demais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A separação das janelas está certa. Mas a pasta da área de trabalho é a mesma para todas. O arquivo salvo aparece em qualquer uma delas.",
  "pegadinha": "Imaginar que cada área virtual é um computador separado.",
  "conhecimento": "Áreas virtuais separam janelas, e não arquivos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-016-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "TPM e Inicialização Segura",
  "dificuldade": 5,
  "raciocinio": "Separar guardar chaves de conferir programas.",
  "enunciado": "O TPM 2.0 guarda chaves criptográficas em componente próprio e não se confunde com a Inicialização Segura, recurso do firmware UEFI que só permite carregar, na partida, programas com assinatura confiável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O TPM é como um cofre para as chaves, usado pelo BitLocker. A Inicialização Segura é um porteiro: confere quem pode entrar quando o computador liga. O Windows 11 exige o primeiro e que o equipamento seja compatível com o segundo.",
  "pegadinha": "Tratar os dois recursos como um só.",
  "conhecimento": "TPM: cofre de chaves. Inicialização Segura: porteiro da partida.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-044-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Bloqueio da sessão",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que acontece com o que estava aberto.",
  "enunciado": "No Windows 11, o atalho Windows+L bloqueia a sessão sem encerrar os programas abertos, que podem ser retomados quando o usuário se autenticar novamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O L vem de “lock”, que é trancar. A tela é fechada, mas tudo continua aberto por trás. Ao voltar e informar a senha, o usuário encontra o trabalho como deixou.",
  "pegadinha": "Confundir bloquear com sair da conta.",
  "conhecimento": "Bloquear: mantém aberto. Sair: fecha os programas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-046-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Disco cifrado",
  "dificuldade": 5,
  "raciocinio": "Perguntar qual é a ameaça: programa ou ladrão.",
  "enunciado": "O disco protegido pelo BitLocker, se retirado do notebook furtado e ligado a outro computador, permanece ilegível sem a chave de recuperação, proteção que o antivírus, mesmo atualizado, não oferece.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os dados estão cifrados no próprio disco, e a chave fica guardada no TPM do notebook. Em outra máquina, o disco só mostra dados embaralhados. O antivírus combate programas maliciosos, mas não esconde os arquivos.",
  "pegadinha": "Achar que antivírus protege contra furto.",
  "conhecimento": "BitLocker protege dados parados no disco.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-ti-046-2",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Controle de Conta de Usuário",
  "dificuldade": 5,
  "raciocinio": "Lembrar da janela que pergunta se o programa pode fazer alterações.",
  "enunciado": "O Controle de Conta de Usuário do Windows 11 pede credenciais de administrador quando o usuário padrão tenta instalar programa no sistema, mas não intervém quando a instalação parte de conta de administrador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na conta padrão, ele pede a senha de um administrador. Na conta de administrador, ele também aparece, só que pede apenas a confirmação. Assim, um programa não muda o sistema sem ninguém perceber.",
  "pegadinha": "Achar que o administrador nunca é consultado.",
  "conhecimento": "Padrão: senha do administrador. Administrador: confirmação.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-01-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Atalhos com a tecla Windows",
  "dificuldade": 5,
  "raciocinio": "Conferir a letra de cada atalho.",
  "enunciado": "No Windows 11, o atalho Windows+E abre o Explorador de Arquivos, Windows+Tab, a Visão de Tarefas, e Windows+I, a pesquisa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois primeiros estão certos. Windows+I abre as Configurações. A pesquisa abre com Windows+S.",
  "pegadinha": "Ligar o I a informação ou a internet.",
  "conhecimento": "E: Explorador. I: Configurações. S: pesquisa, de “search”.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-02-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Arquivo dentro da Lixeira",
  "dificuldade": 5,
  "raciocinio": "Lembrar o que acontece com o duplo clique ali.",
  "enunciado": "No Windows 11, o arquivo restaurado da Lixeira volta à pasta de onde foi excluído e, enquanto permanece nela, pode ser aberto e editado pelo programa correspondente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O retorno à pasta de origem está certo. Dentro da Lixeira, o arquivo não abre: o duplo clique só mostra as propriedades dele. Para editar, é preciso restaurar antes.",
  "pegadinha": "Tratar a Lixeira como uma pasta comum.",
  "conhecimento": "Na Lixeira, só dá para restaurar, ver propriedades ou excluir.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-03-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Mover e copiar por unidade",
  "dificuldade": 5,
  "raciocinio": "Ver o que sobrou na pasta de onde os arquivos saíram.",
  "enunciado": "Arrastados da pasta C:\\Relatórios, sem uso de teclas, um arquivo para a pasta C:\\Arquivo e outro para um pendrive, permanecerá na pasta de origem apenas o segundo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O primeiro foi para outra pasta do mesmo disco e, por isso, mudou de lugar. O segundo foi para outra unidade: o Windows fez uma cópia, e o original ficou onde estava.",
  "pegadinha": "Responder pelo destino, quando se pergunta pela origem.",
  "conhecimento": "Mesma unidade move. Unidade diferente copia.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-04-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Arquivos sob demanda",
  "dificuldade": 5,
  "raciocinio": "Acompanhar o ícone antes e depois de abrir.",
  "enunciado": "No Explorador de Arquivos, o arquivo do OneDrive indicado por uma nuvem azul não ocupa no disco o espaço do seu conteúdo e, depois de aberto, fica disponível no computador, podendo o usuário liberar esse espaço mais tarde.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A nuvem azul mostra que o conteúdo está só na internet. Ao abrir, ele é baixado, e o ícone vira um sinal verde. Com a opção de liberar espaço, o arquivo volta a ficar só na nuvem.",
  "pegadinha": "Achar que a nuvem azul indica erro ou arquivo em envio.",
  "conhecimento": "Nuvem azul: só na nuvem. Verde: também no computador.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-05-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "PowerShell e Prompt de Comando",
  "dificuldade": 5,
  "raciocinio": "Desconfiar da incompatibilidade total.",
  "enunciado": "O PowerShell utiliza cmdlets no formato verbo-substantivo, como Get-Process, e trabalha com objetos, motivo pelo qual não aceita comandos tradicionais do Prompt de Comando, como cd e dir.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O formato e os objetos estão certos. Mas o PowerShell aceita, sim, cd e dir. Eles funcionam como apelidos de cmdlets, o que facilita a vida de quem já usava o Prompt.",
  "pegadinha": "Achar que ferramenta diferente não reconhece os comandos antigos.",
  "conhecimento": "cd e dir funcionam nos dois.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-06-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Edições Home e Pro",
  "dificuldade": 5,
  "raciocinio": "Ver de que lado da conexão está o computador.",
  "enunciado": "O computador com Windows 11 Home pode conectar-se a outro pela Área de Trabalho Remota, mas não pode ser acessado por esse recurso, o que exige, entre outras edições, a Pro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São dois papéis: quem acessa e quem é acessado. O Home só faz o primeiro. Para receber a conexão, é preciso a edição Pro ou superior. O ingresso em domínio também pede a Pro.",
  "pegadinha": "Achar que o Home não tem nada de acesso remoto.",
  "conhecimento": "Home: acessa. Pro: acessa e é acessado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-07-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Restauração do Sistema",
  "dificuldade": 5,
  "raciocinio": "Ler o nome do recurso: é do sistema.",
  "enunciado": "A Restauração do Sistema remove os drivers e os programas instalados depois do ponto escolhido e devolve os documentos do usuário à versão que tinham naquela data.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa. Os documentos não são alterados: ficam como estão hoje. Para recuperar versões antigas deles, é preciso usar a cópia de segurança, como o Histórico de Arquivos.",
  "pegadinha": "Entender a restauração como volta completa no tempo.",
  "conhecimento": "Restaura o sistema, e não os arquivos pessoais.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-08-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Sensor de Armazenamento",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem dá a ordem.",
  "enunciado": "O Sensor de Armazenamento do Windows 11 pode apagar periodicamente arquivos temporários e itens antigos da Lixeira, sem nova ação do usuário, no que difere da Limpeza de Disco, executada quando ele a aciona.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os dois liberam espaço. O Sensor trabalha sozinho, de acordo com o que foi configurado. A Limpeza de Disco espera o usuário abrir a ferramenta e escolher o que apagar.",
  "pegadinha": "Achar que as duas ferramentas são a mesma.",
  "conhecimento": "Sensor: automático. Limpeza de Disco: manual.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-09-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Histórico da área de transferência",
  "dificuldade": 5,
  "raciocinio": "Perguntar para que serviria fixar, se tudo ficasse guardado.",
  "enunciado": "O histórico da área de transferência, aberto com Windows+V, reúne os últimos itens copiados e os conserva após a reinicialização do computador, fixados ou não.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O atalho e a função estão certos. Mas, ao reiniciar, os itens comuns são apagados. Só continuam os que o usuário fixou.",
  "pegadinha": "Não notar a expressão “fixados ou não”.",
  "conhecimento": "Reiniciou: ficam só os fixados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-info-a02-10-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Fechar a área virtual",
  "dificuldade": 5,
  "raciocinio": "Separar a área das janelas que estão nela.",
  "enunciado": "No Windows 11, o atalho Windows+Ctrl+F4 fecha a área de trabalho virtual em uso, cujas janelas passam para outra área, sem que os programas sejam encerrados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Só a divisória some. As janelas que estavam ali aparecem na área vizinha, e o trabalho continua aberto. Para criar uma área nova, usa-se Windows+Ctrl+D.",
  "pegadinha": "Confundir com Alt+F4, que fecha a janela.",
  "conhecimento": "Windows+Ctrl+D cria. Windows+Ctrl+F4 fecha a área.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q22-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Atalhos",
  "subassunto": "Recortar sem colar",
  "dificuldade": 5,
  "raciocinio": "Pensar no que ocorre quando se copia outra coisa depois.",
  "enunciado": "No Windows 11, o arquivo marcado com Ctrl+X é movido quando o usuário utiliza Ctrl+V em outra pasta e, se nada for colado, acaba excluído da pasta de origem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Recortar só marca o arquivo, que fica com aparência apagada. Ele só sai do lugar quando é colado em outro. Se o usuário desistir, nada acontece, e o arquivo continua na pasta.",
  "pegadinha": "Entender recortar como apagar.",
  "conhecimento": "Ctrl+X marca. Ctrl+V é que move.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q25-1",
  "materia": "info",
  "aula": "info-15",
  "topico": "Windows 11",
  "subassunto": "Exclusão com Shift",
  "dificuldade": 5,
  "raciocinio": "Comparar com o nome riscado do índice de um livro.",
  "enunciado": "A exclusão com Shift+Delete não passa pela Lixeira, mas, em disco rígido magnético, o conteúdo pode ser recuperado por programa especializado enquanto o espaço que ocupava não for regravado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Windows só risca o arquivo da lista e libera o lugar. Os dados continuam gravados até que outros sejam postos por cima. É assim que a perícia consegue recuperar arquivos apagados.",
  "pegadinha": "Achar que excluir sem Lixeira destrói os dados.",
  "conhecimento": "Excluir libera o espaço. Regravar é que apaga de verdade.",
  "origem": "inedita"
 }
];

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
 }
];

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-01",
  resumo: {
    ideia:
      "Rede é um conjunto de terminais, equipamentos e meios de transmissão que trocam dados. Esta aula classifica redes pelo sentido do sinal, pelo meio, pelo alcance e pelo desenho e fecha com a transformação digital: IoT, big data e IA. São 29 blocos: conceito de rede; tipos de conexão; direção de transmissão; modos de transmissão; classificação por alcance; arquitetura; topologias: barramento e anel; topologias: estrela e malha; meios de transmissão e cabo coaxial; par trançado; fibra óptica; placa de rede e hub; bridge e switch; roteador e access point; modem e gateway; padrões IEEE e Ethernet; Token Ring; Wi-Fi: riscos, segurança e modos; gerações do Wi-Fi; Bluetooth; WiMAX; internet: origem e comutação; TCP/IP e serviços; web e suas gerações; Surface, Deep e Dark Web; Internet das Coisas (IoT); tecnologias de acesso; telefonia móvel; transformação digital: big data e IA.",
    itens: [
      {
        parte: "1. Conceito de rede",
        termo: "O que é rede",
        faz: "Conjunto de terminais, equipamentos, meios de transmissão e de comutação que, ligados entre si, prestam serviços. Rede de computadores é um grupo de dispositivos ligados por cabo ou sem fio para trocar dados e dividir recursos, como impressora, arquivos e acesso à internet.",
        pista: "Ganhos: menos custo (uma impressora serve a todos) e dados centralizados em servidor ou na nuvem.",
      },
      {
        parte: "2. Tipos de conexão",
        termo: "Tipo de ligação",
        faz: "Ponto a ponto usa um enlace só entre dois nós. Ponto-multiponto divide o enlace entre vários.",
        pista: "Enlace (link) é o meio físico ou lógico que liga os aparelhos. Exemplo de ponto a ponto: controle remoto e TV. No ponto-multiponto, a divisão pode ser espacial (todos ao mesmo tempo) ou temporal (um de cada vez).",
      },
      {
        parte: "3. Direção de transmissão",
        termo: "Sentido do sinal",
        faz: "Simplex: um sentido só. Half-duplex: os dois, um de cada vez. Full-duplex: os dois ao mesmo tempo.",
        pista: "Simplex: quem envia nunca vira receptor (TV, rádio AM/FM, teclado). Half-duplex: rádio comunicador de “câmbio”. Full-duplex: celular, chamada telefônica, VoIP. “Transmitir e receber ao mesmo tempo” é full-duplex, não half.",
      },
      {
        parte: "4. Modos de transmissão",
        termo: "Destino",
        faz: "Unicast vai para um. Multicast vai para um grupo. Broadcast vai para todos.",
        pista: "Existe ainda o anycast (vai para o mais próximo de um grupo). Transmissão ao vivo para muitos assinantes ao mesmo tempo: o mais adequado é multicast. Unicast não quer dizer “sem simultaneidade”, só um destino por envio.",
      },
      {
        parte: "5. Classificação por alcance",
        termo: "Alcance",
        faz: "PAN: poucos metros. LAN: um local. MAN: uma cidade. WAN: países e continentes.",
        pista: "PAN: de centímetros a poucos metros, aparelhos de uma pessoa (Bluetooth, infravermelho, USB). LAN: de centenas de metros a poucos km, um prédio ou campus, com Ethernet e Wi-Fi e alta velocidade. MAN: dezenas de km, liga várias LANs de uma cidade (unidades de uma universidade em bairros diferentes, câmeras urbanas ligadas a uma central). WAN: dezenas a milhares de km, usa linha telefônica, cabo submarino, satélite e fibra de operadoras.",
      },
      {
        termo: "Internet é WAN",
        faz: "A internet é o exemplo clássico de WAN, não de MAN.",
        pista: "Quanto maior a rede, maior a exposição a riscos: a MAN já sofre mais que a LAN por causa da extensão.",
      },
      {
        termo: "Classificações raras",
        faz: "BAN: sensores no corpo e vestíveis. CAN: rede de campus, maior que a LAN e menor que a MAN. SAN: rede de armazenamento de um data center, que é área lógica, não geográfica. GAN: rede global, maior que a WAN. IAN: rede interplanetária.",
      },
      {
        parte: "6. Arquitetura",
        termo: "Arquitetura",
        faz: "Cliente/servidor tem papéis fixos. Ponto a ponto (P2P) não tem hierarquia.",
        pista: "Na rede há dispositivos intermediários (roteador, switch) e dispositivos finais ou hosts (computador, celular), que atuam como clientes ou servidores.",
      },
      {
        termo: "P2P (par a par)",
        faz: "Toda máquina oferece e consome recursos: ora é cliente, ora é servidora. É simples, barata e comum em casa. Em rede grande, a gestão fica difícil e insegura, porque não há autenticação, criptografia nem controle de acesso centralizados. Usos: VoIP e programas de troca de arquivos.",
        pista: "P2P pura: totalmente descentralizada. P2P híbrida: tem supernós que coordenam (dão acesso, indexam e liberam a busca).",
      },
      {
        termo: "Cliente/servidor",
        faz: "Uma máquina dedicada (servidor) atende aos pedidos dos clientes. É mais complexa, robusta e confiável; por isso é a escolha das redes grandes, como a internet. Componentes: servidores, clientes e a rede. Tipos de servidor: impressão, e-mail, arquivos, comunicação, banco de dados e páginas web.",
        pista: "Cliente não fala direto com outro cliente e, em regra, não fornece recursos.",
      },
      {
        termo: "Dois sentidos de “ponto a ponto”",
        faz: "Como tipo de conexão, é o enlace dedicado entre dois aparelhos. Como arquitetura (P2P), é a rede em que a mesma máquina é cliente e servidora.",
        pista: "Leia o contexto da questão para saber de qual dos dois se fala.",
      },
      {
        parte: "7. Topologias: barramento e anel",
        termo: "Topologias",
        faz: "Barramento: um cabo comum. Anel: círculo. Estrela: nó central. Malha: ligações diretas entre as estações.",
        pista: "Física é o desenho dos enlaces e nós; lógica é o caminho dos dados. Se a questão não diz qual, vale a física. Há outras: árvore (hierárquica), em cadeia (daisy chain) e híbrida ou mista.",
      },
      {
        termo: "Barramento",
        faz: "Um cabo central (backbone), antigamente coaxial com conector BNC, com terminadores nas pontas. É ponto-multiponto: o sinal corre nos dois sentidos e todos recebem, mas só o destino processa (a placa de rede filtra). Funciona em half-duplex e tem colisões.",
        pista: "Ruptura do cabo central derruba a rede toda. Vantagens: instalação fácil e pouco cabo. Desvantagens: o atraso cresce com o número de máquinas, a falha é difícil de isolar, e a rede é pouco escalável e pouco confiável.",
      },
      {
        termo: "Anel",
        faz: "Cada nó tem ligação ponto a ponto com os dois vizinhos e o sinal anda num sentido só (simplex). Cada nó regenera e repassa a mensagem; ela circula por todos, mas só o destino a pega e devolve uma confirmação. Não há colisão porque só transmite quem tem o token.",
        pista: "Escalabilidade limitada, latência que pode ser alta e manutenção complexa (a falha de um nó afeta a rede). Isolar o problema é simples: falta de confirmação gera alerta. Uso típico: sistemas de controle de tráfego.",
      },
      {
        parte: "8. Topologias: estrela e malha",
        termo: "Estrela",
        faz: "Todos ligam a um nó central (hub ou switch) por enlace ponto a ponto; não há tráfego direto entre estações. É a mais usada: incluir e tirar máquinas é fácil, cabo partido derruba só aquela máquina e a falha é fácil de achar.",
        pista: "Escalabilidade e confiabilidade altas, baixa complexidade, boa segurança e isolamento de falhas excelente. Ponto fraco: se o nó central cai, cai tudo.",
      },
      {
        termo: "Malha",
        faz: "Ligação ponto a ponto dedicada entre as estações, sem hierarquia. Completa (todas com todas) ou parcial; se a questão não diz, considere completa. Vantagens: sem disputa de tráfego, robusta, com privacidade, rotas alternativas e falhas fáceis de achar e isolar.",
        pista: "Desvantagens: custo alto e pouca escalabilidade (muitos cabos e portas). É usada em WANs para dar disponibilidade. Roteadores mesh de casa formam uma rede só e trocam de nó sozinhos; com repetidores comuns, seriam redes separadas.",
      },
      {
        termo: "Quadro das topologias",
        faz: "Barramento: half-duplex, ponto-multiponto, broadcast. Anel: simplex, ponto a ponto, broadcast. Estrela: ponto a ponto; com hub é half-duplex e broadcast; com switch é full-duplex e pode ser unicast, multicast ou broadcast. Malha: ponto a ponto, direção depende, unicast, multicast ou broadcast.",
      },
      {
        parte: "9. Meios de transmissão e cabo coaxial",
        termo: "Guiados e não guiados",
        faz: "Guiados usam cabo: coaxial, par trançado e fibra óptica. Não guiados usam irradiação pelo ar: rádio, infravermelho, micro-ondas, Bluetooth e redes sem fio.",
      },
      {
        termo: "Cabo coaxial",
        faz: "É resistente, mas não é imune à interferência.",
        pista: "Tem fio central de cobre, malha metálica de blindagem e isolantes. Barato e pouco flexível, alcança mais que o par trançado e usa conector BNC. Foi o cabo das redes até meados dos anos 90; hoje serve TV por assinatura e internet a cabo. Frente ao par trançado: largura de banda maior, mas taxa de transmissão menor; o sinal enfraquece rápido e pede repetidores.",
      },
      {
        termo: "Taxa × largura de banda",
        faz: "Largura de banda é a capacidade máxima teórica do meio (100 Mbps = 100 milhões de bits por segundo em condições ideais). Taxa de transferência (throughput) é o que chega de fato.",
      },
      {
        parte: "10. Par trançado",
        termo: "Par trançado",
        faz: "Tem 4 pares e usa conector RJ-45. STP tem blindagem, e UTP não tem.",
        pista: "O trançado reduz a interferência, mas não a elimina.",
      },
      {
        termo: "Detalhes do par trançado",
        faz: "Quanto mais voltas no trançado, menor a interferência. É o cabo mais usado por ser barato e flexível. Alcança menos que o coaxial e, comparado a ele, tem banda menor e taxa maior. Permite full-duplex, leva sinal analógico ou digital e tem pares coloridos em ordem padronizada. A banda depende da espessura do fio e da distância.",
      },
      {
        termo: "Categorias do par trançado",
        faz: "CAT3: 10 Mbps e 16 MHz. CAT4: 16 Mbps e 20 MHz. CAT5: 100 Mbps e 100 MHz. CAT5e: 1 Gbps e 100 MHz. CAT6: 10 Gbps e 250 MHz. CAT6A: 10 Gbps e 500 MHz. CAT7: 10 Gbps e 600 MHz. CAT7A: 10 Gbps e 1.000 MHz. CAT8: 40 Gbps e 2.000 MHz.",
        pista: "Em todas, a distância máxima é de 100 metros.",
      },
      {
        parte: "11. Fibra óptica",
        termo: "Fibra óptica",
        faz: "Usa luz e é imune à interferência eletromagnética.",
        pista: "Monomodo: um caminho, mais alcance. Multimodo: vários caminhos, menos alcance.",
      },
      {
        termo: "Detalhes da fibra",
        faz: "Tem núcleo e casca, de vidro (o mais comum) ou plástico. É comum nos backbones, chega a cerca de 1.600 Gbps e vai mais longe sem repetidor. Multimodo: diâmetro maior, mais atenuação, taxa menor, mais simples e barata, usada em LAN. Monomodo: diâmetro menor, menos atenuação, taxa maior, mais cara, usada em WAN. Conectores: ST e SC.",
        pista: "A fibra já foi simplex; hoje trabalha em full-duplex.",
      },
      {
        termo: "Comparação dos cabos",
        faz: "Coaxial: até cerca de 1 Gbps, centenas de metros, boa imunidade, custo médio. Par trançado: até 10 Gbps ou mais, até 100 m, imunidade moderada (melhor no STP), custo baixo. Fibra: dezenas a centenas de Gbps, vários km, imunidade excelente, custo mais alto.",
      },
      {
        parte: "12. Placa de rede e hub",
        termo: "Placa de rede (NIC)",
        faz: "Interna ou externa, com cabo ou sem fio, envia e recebe. Converte dados em sinais e sinais em dados. Traz o endereço MAC gravado de fábrica: 48 bits, escritos em 12 dígitos hexadecimais, aos pares (ex.: 00:1C:B3:09:85:15). Atua na camada 2.",
        pista: "Em regra o MAC não muda; cada fabricante recebe uma faixa de endereços.",
      },
      {
        termo: "Hub (concentrador)",
        faz: "Liga as máquinas em estrela física, mas repete tudo para todas as portas (broadcast): a lógica é de barramento. Trabalha em half-duplex, tem colisões e atua na camada 1. Barato e simples, mas ineficiente e em desuso.",
        pista: "Passivo só junta os cabos, sem energia. Ativo regenera o sinal (repetidor de várias portas). Se a questão não diz, considere ativo.",
      },
      {
        parte: "13. Bridge e switch",
        termo: "Bridge (ponte)",
        faz: "Liga segmentos de uma LAN como se fossem uma rede só e filtra o tráfego pelo MAC, com uma tabela de endereços por porta. Reduz o tráfego, separa domínios de colisão e aumenta a banda útil. Atua na camada 2 e está em desuso.",
        pista: "Tipos: simples (2 portas), multiporta, transparente (não precisa configurar) e de tradução (liga tecnologias diferentes, como Ethernet e Token Ring).",
      },
      {
        termo: "Switch (comutador)",
        faz: "Evolução do hub: entrega o quadro só à porta do destino. Aprende sozinho a tabela MAC × porta (autoaprendizado) e combina com cada aparelho taxa e direção (autonegociação: vale a menor). Permite conversas simultâneas sem colisão, em full-duplex; topologia física e lógica em estrela.",
        pista: "Cada porta é um domínio de colisão. Atua na camada 2 e é mais caro que o hub. Bridge e switch são da camada 2, mas a bridge liga poucos segmentos e o switch liga cada máquina.",
      },
      {
        termo: "Switch L2 × L3",
        faz: "L2 comuta quadros pelo MAC: separa domínios de colisão, mas não os de broadcast. L3 comuta e roteia pacotes pelo IP: separa colisão e broadcast e é mais avançado.",
      },
      {
        parte: "14. Roteador e access point",
        termo: "Roteador",
        faz: "Liga redes diferentes e escolhe a melhor rota pelo endereço IP; atua na camada 3. Em casa, liga a rede local à internet: portas LAN (internas) e porta WAN (externa). Também divide a rede em sub-redes, por exemplo para separar dados sensíveis.",
        pista: "Pode ser ponto único de falha.",
      },
      {
        termo: "Modos do roteador sem fio",
        faz: "Hotspot: dá só acesso à internet, sem os recursos da rede local (o celular que compartilha dados é um hotspot). Access point: estende os recursos da rede local ao sem fio. Repetidor: regenera e espalha o sinal.",
        pista: "Algumas provas chamam hotspot de access point público. Todo roteador sem fio faz os 3 papéis, mas nem todo access point roteia: roteador interliga redes; access point só estende a rede local.",
      },
      {
        parte: "15. Modem e gateway",
        termo: "Modem",
        faz: "Modulador-demodulador: converte sinal digital em analógico e vice-versa; atua nas camadas 1 e 2. Discado: ocupa a linha, cerca de 56 Kbps, com ruído. ADSL: usa a linha telefônica sem bloquear ligações (voz e dados em frequências separadas), é assimétrico (download maior que upload) e popularizou a banda larga. Cable modem: usa a rede coaxial da TV a cabo, mantém a velocidade a longa distância, mas cai quando muitos vizinhos usam ao mesmo tempo; permite pacote de TV, internet e telefone.",
        pista: "Banda é a quantidade de bits transmitida por unidade de tempo.",
      },
      {
        termo: "Gateway",
        faz: "Liga redes de arquiteturas e protocolos diferentes e traduz um protocolo para o outro. Pode atuar em todas as camadas do TCP/IP.",
      },
      {
        parte: "16. Padrões IEEE e Ethernet",
        termo: "Padrões IEEE",
        faz: "Ethernet (rede com cabo) é o 802.3. Wi-Fi é o 802.11. Bluetooth é o 802.15, de curto alcance, usado em PAN (rede pessoal).",
        pista: "O comitê 802 padroniza para que aparelhos de fabricantes diferentes conversem. Outros: 802.5 Token Ring (LAN com token), 802.16 WiMAX (rede metropolitana sem fio) e 802.20 banda larga móvel (WWAN, para aparelhos em movimento, como veículos).",
      },
      {
        termo: "Ethernet e CSMA/CD",
        faz: "Na origem era barramento com terminadores: todos recebem e só o MAC de destino processa. Para evitar colisão, o CSMA/CD escuta se o meio está livre antes de enviar; se colide, todos percebem, param e esperam um tempo aleatório. Meio compartilhado é um só domínio de colisão; o switch o divide.",
        pista: "Hoje a Ethernet é estrela com switch, em full-duplex e sem colisão.",
      },
      {
        termo: "Gerações e nomes da Ethernet",
        faz: "Ethernet: 10 Mbps (10BASE-T). Fast Ethernet: 100 Mbps (100BASE-T). Gigabit: 1.000 Mbps (1000BASE-T). 10 Gigabit: 10 Gbps; já existe a de 100 Gbps. No nome, o 1º número é a taxa; “Base” indica banda base; o final é a distância em centenas de metros (10Base5 = 500 m em coaxial grosso; 10Base2 = cerca de 200 m em coaxial fino) ou o meio (T = par trançado; F = fibra).",
        pista: "1 Gbps = 1.000 Mbps.",
      },
      {
        parte: "17. Token Ring",
        termo: "Token Ring (802.5)",
        faz: "Foi a principal concorrente da Ethernet até o começo dos anos 90, com 4 e depois 16 Mbps. É um anel lógico, unidirecional e ponto a ponto; fisicamente costuma ser estrela, com um concentrador (MAU). Sem colisões, com latência baixa e prioridade de tráfego.",
        pista: "Contras: mais cara, configuração complexa, pouco flexível e em declínio. A Ethernet, ao contrário, usa estrela ou barramento, pode ter colisão, divide a banda e é mais barata.",
      },
      {
        parte: "18. Wi-Fi: riscos, segurança e modos",
        termo: "Wi-Fi (802.11)",
        faz: "Rede local sem fio por ondas de rádio, que atravessam paredes (o infravermelho precisa de linha de visada). Em geral, as taxas são menores que as do cabo. Vantagens: mobilidade, instalação fácil, economia, modos de operação e várias faixas. Desvantagens: interferência, invasão se não houver criptografia, menor velocidade e qualidade variável.",
      },
      {
        termo: "Riscos do Wi-Fi",
        faz: "Acesso não autorizado, interferência, ataque de força bruta à senha, monitoramento do tráfego, ponto de acesso falso, falhas de segurança do aparelho, negação de serviço, uso excessivo da banda, senha compartilhada e configuração fraca.",
        pista: "Basta estar perto do sinal para tentar o ataque.",
      },
      {
        termo: "WEP, WPA, WPA2 e WPA3",
        faz: "WEP: chave compartilhada, inseguro. WPA: substituiu o WEP, mas também tem falhas. WPA2 (802.11i): criptografia forte, recomendado. WPA3: o mais forte e resiste a ataque de força bruta.",
      },
      {
        termo: "Ad-hoc × infraestrutura",
        faz: "Ad-hoc: aparelhos ligados direto, sem ponto central, de forma temporária e com alcance curto (em torno de 5 m), parecido com malha; menos escalável e menos seguro (ex.: troca de arquivos entre celulares). Infraestrutura: um access point ou hotspot central, alcance maior (em torno de 500 m), mais escalável e seguro; é o modo de casas e empresas.",
      },
      {
        parte: "19. Gerações do Wi-Fi",
        termo: "Gerações do Wi-Fi",
        faz: "802.11b (1999): 2,4 GHz, 11 Mbps. 802.11a (1999): 5 GHz, 54 Mbps. 802.11g (2003, Wi-Fi 3): 2,4 GHz, 54 Mbps. 802.11n (2009, Wi-Fi 4): 2,4 e 5 GHz, 600 Mbps. 802.11ac (2014, Wi-Fi 5): 5 GHz, 6,9 Gbps. 802.11ax (2019, Wi-Fi 6): 2,4 e 5 GHz, 9,6 Gbps. Wi-Fi 6E (2021): soma a faixa de 6 GHz, 9,6 Gbps. 802.11be (Wi-Fi 7): 2,4, 5 e 6 GHz, mais de 40 Gbps.",
        pista: "Os padrões não são evolução direta um do outro.",
      },
      {
        termo: "Novidades de cada geração",
        faz: "O g é compatível com o b. O n trouxe várias antenas e o dual band (duas faixas). O ac usa só 5 GHz, passa de 1 Gbps e atende vários usuários ao mesmo tempo. O 6 e o 6E trazem OFDMA e MU-MIMO, para lugares com muitos aparelhos. O 7 traz canais de 320 MHz e MLO (uso de várias faixas ao mesmo tempo).",
        pista: "A faixa de 2,4 GHz é “poluída”: micro-ondas, telefone sem fio, portão eletrônico e Bluetooth disputam o mesmo espaço.",
      },
      {
        parte: "20. Bluetooth",
        termo: "Bluetooth (802.15)",
        faz: "Rede pessoal sem fio (WPAN) para ligar periféricos: baixo custo, curto alcance (em geral menos de 10 m), taxa baixa, faixa de 2,4 GHz e conexões ad-hoc. Vantagens: baixo consumo, serve a IoT e sensores, permite malha e dispensa cabos. Desvantagens: alcance e banda limitados, interferência e riscos de segurança.",
      },
      {
        termo: "Piconet e scatternet",
        faz: "Piconet: estrela com 1 mestre e até 7 escravos ativos (máximo de 8 ativos); até 255 aparelhos podem ficar estacionados, sincronizados, mas inativos. Scatternet: 2 ou mais piconets ligadas; um aparelho pode ser escravo em várias, ou escravo numa e mestre noutra.",
        pista: "Cada piconet tem um único mestre, e um aparelho só é mestre de uma piconet.",
      },
      {
        termo: "Classes do Bluetooth",
        faz: "Classe 1: 100 mW, até 100 m. Classe 2: 2,5 mW, até 10 m. Classe 3: 1 mW, até 1 m.",
        pista: "O alcance não é ilimitado: cresce com a potência.",
      },
      {
        parte: "21. WiMAX",
        termo: "WiMAX (802.16)",
        faz: "Rede metropolitana sem fio (WMAN) de alta velocidade, criada com um consórcio de empresas para garantir a interoperabilidade. Alcança cerca de 40 km e serve zona rural ou remota, onde ADSL e cabo não compensam. Usa faixas licenciadas (2,5, 3,5 e 10,5 GHz), com concessão da agência reguladora de telecomunicações, modulações QPSK, QAM-16 e QAM-64, e suporta mobilidade e QoS.",
        pista: "Contras: implantação cara, latência maior que a da fibra, sofre com obstáculos e nem sempre há interoperabilidade.",
      },
      {
        parte: "22. Internet: origem e comutação",
        termo: "Origem da internet",
        faz: "Internet é um conjunto de redes distintas que seguem padrões comuns. Nasceu na Guerra Fria: a rede telefônica era centralizada e, por isso, vulnerável. Em 1957, depois do lançamento do primeiro satélite artificial, foi criada uma agência militar de pesquisa (ARPA); em 1969 surgiu a ARPANET, ligando universidades. A primeira grande inovação foi a comutação por pacotes.",
      },
      {
        termo: "Comutação",
        faz: "Por circuitos: reserva um caminho só para a conversa do começo ao fim (telefonia antiga). Por pacotes: divide os dados em pedaços que seguem caminhos diferentes e se juntam no destino (a internet).",
        pista: "Circuito: mesma rota e mesma ordem, com 3 fases (estabelecer, transferir e encerrar); desperdiça recursos e seria inviável na internet. Pacotes (anos 60): cada pacote leva dados e controle (origem e destino), é reordenado no destino; é resistente a falhas, barato e permite várias conversas ao mesmo tempo, mas exige protocolos de controle e mais processamento.",
      },
      {
        parte: "23. TCP/IP e serviços",
        termo: "TCP/IP",
        faz: "Virou o padrão da ARPANET em 1983 e funciona em qualquer tipo de máquina. O IP diz para onde vão os dados (endereçamento). O TCP cuida de como chegam: corrige erros, reenvia o que se perdeu e põe os pacotes em ordem.",
      },
      {
        termo: "Serviços da internet",
        faz: "WWW, o mais usado (HTTP e HTTPS). Correio eletrônico: mais antigo que a internet e assíncrono (POP3, IMAP e SMTP). Acesso remoto (SSH, RDP e VNC). Transferência de arquivos (FTP e P2P). Outros: grupos de discussão, mensagens, redes sociais e nuvem.",
      },
      {
        termo: "Termos de apoio",
        faz: "VoIP: voz sobre IP. Latência: atraso entre enviar e chegar. Colisão: dois enviam ao mesmo tempo no mesmo meio. CSMA: escutar o meio antes de transmitir. Token: permissão que circula e dá direito de transmitir. Frame Relay e MPLS: técnicas de comutação de operadoras para WAN (o MPLS encaminha por rótulos). FDDI: anel duplo de fibra óptica, de 100 Mbps. Modelo OSI: referência teórica de 7 camadas. IPv6: endereço de 128 bits.",
      },
      {
        parte: "24. Web e suas gerações",
        termo: "Web × internet",
        faz: "A internet é a infraestrutura: redes, cabos, roteadores e o TCP/IP. A Web é o conjunto de páginas ligadas por hiperlinks e abertas no navegador por HTTP ou HTTPS. Componentes da Web: hipertexto e hiperlinks, URL, navegadores, HTTP/HTTPS, servidores web, páginas em HTML e buscadores.",
        pista: "Web e internet não são sinônimos: a Web é só um dos serviços da internet.",
      },
      {
        termo: "Gerações da Web",
        faz: "Web 0.0 (1989): primeira especificação, com HTTP e HTML. Web 1.0 (anos 90): páginas estáticas, só leitura; empresas e governos publicam e o usuário só consome; diretórios montados à mão. Web 2.0 (anos 2000): interação e colaboração; o usuário produz e consome (redes sociais, blogs, wikis), com JavaScript, AJAX, XML, APIs e RSS. Web 3.0 (semântica): as máquinas entendem o significado dos dados, com IA, blockchain, big data, aprendizado de máquina e metadados; é personalizada e descentralizada (assistentes virtuais, contratos inteligentes, identidade digital própria) e devolve os dados ao usuário.",
      },
      {
        parte: "25. Surface, Deep e Dark Web",
        termo: "Surface Web",
        faz: "Parte indexada pelos buscadores, cujos robôs (rastreadores) percorrem e registram as páginas. É pública e não pede login.",
      },
      {
        termo: "Deep Web e Dark Web",
        faz: "Deep Web é tudo que os buscadores não indexam (e-mail, banco, sistemas com senha). Dark Web é uma pequena parte dela, oculta de propósito, acessada com programas próprios como o Tor.",
        pista: "Deep Web não é sinônimo de crime: a maior parte é conteúdo comum protegido por login.",
      },
      {
        termo: "Detalhes da Deep e da Dark Web",
        faz: "Deep Web: em geral exige login (e-mail, banco, intranet, bases acadêmicas, prontuários médicos) e é a maior parte da Web, como a parte submersa de um iceberg. Dark Web: usa redes criptografadas como o Tor (The Onion Router), que embrulha os dados em camadas de criptografia, como uma cebola, e nasceu de um projeto militar; usa navegador próprio (ou proxy configurado num navegador comum) e endereços .onion.",
        pista: "No Tor, o tráfego passa por pelo menos 3 servidores de voluntários: o IP fica difícil de rastrear, mas a navegação é lenta (muitos saltos, criptografar e descriptografar, pouca banda). Concentra conteúdo ilícito (drogas, armas, abuso infantil, documentos vazados e falsificações), com anonimato e alto risco.",
      },
      {
        parte: "26. Internet das Coisas (IoT)",
        termo: "Internet das Coisas (IoT)",
        faz: "Objetos do dia a dia ligados à rede, que coletam e trocam dados: câmeras, sensores, relógios, carros. É uma das bases da transformação digital, ao lado do big data e da IA.",
        pista: "Aparelho de IoT com a senha de fábrica é alvo fácil: invadido, pode virar parte de uma botnet.",
      },
      {
        termo: "Como a IoT funciona",
        faz: "Objetos com sensores e software trocam dados pela internet sem precisar de pessoa o tempo todo. A ideia vem dos anos 80, o nome é de 1999 (ligado ao RFID) e a expansão vem de 2010 em diante. Componentes: sensores (coletam, os “olhos”) e atuadores (agem, as “mãos”); comunicação; e nuvem, que processa e guarda os dados porque os aparelhos têm pouca capacidade, além de permitir controle remoto e análise com IA.",
        pista: "O IPv6 dá endereços quase ilimitados para tantos aparelhos. Tecnologias: Wi-Fi (banda alta), Bluetooth/BLE (baixo consumo), Zigbee (baixa potência, redes de sensores) e LPWAN (longo alcance, taxa baixa, pouco consumo, à bateria), a mais típica da IoT.",
      },
      {
        termo: "IoT no serviço público",
        faz: "Iluminação, trânsito, estacionamento e água monitorados; transporte público; alerta de enchentes e incêndios; economia de energia em prédios; hospitais conectados; vigilância de doenças; segurança comunitária; escolas e controle de frequência.",
        pista: "Vantagens: fidelização no varejo, planejamento de transporte, economia de energia, manutenção preditiva e monitoramento ambiental. Desvantagens: perda de empregos, exposição de hábitos de compra, spam, falha de rede com efeito em cadeia e dados pessoais em vestíveis.",
      },
      {
        parte: "27. Tecnologias de acesso",
        termo: "Acesso à internet",
        faz: "O provedor (ISP) liga o usuário à internet. Meios de acesso: ADSL (linha telefônica), cabo, fibra óptica, rede móvel (4G e 5G), rádio e satélite.",
        pista: "Até os anos 90, a internet era acadêmica e militar; a Web a popularizou. Os backbones (grandes operadoras e a rede acadêmica nacional) ligam os provedores, que atendem clientes ou provedores menores; entre continentes, há cabos submarinos.",
      },
      {
        termo: "Discada e ADSL",
        faz: "Discada (dial-up): ocupa a linha telefônica, de 56 a 128 kbps, cobra como ligação, cai com frequência e está obsoleta; não é banda larga. ADSL: banda larga pela linha telefônica, com voz e dados em frequências diferentes; assimétrica (download maior que upload), de 256 Kbps a vários Mbps, fica mais lenta quanto mais longe da central; conexão contínua, exige modem ADSL e vem sendo trocada por VDSL e fibra.",
      },
      {
        termo: "HFC e FTTH",
        faz: "HFC: fibra na rede principal e coaxial na distribuição do bairro, com canais separados para internet, TV e voz; o trecho coaxial é compartilhado (broadcast) e fica lento no horário de pico. FTTH: fibra até a casa, vários Gbps, estável, baixa latência e imune à interferência; o último trecho não é compartilhado e um aparelho (ONT) converte o sinal óptico; tem planos simétricos.",
        pista: "FTTH: instalação mais cara que a do HFC, mas manutenção mais barata.",
      },
      {
        termo: "PLC, rádio e satélite",
        faz: "PLC: internet pela rede elétrica, com adaptador na tomada; instalação fácil, mas velocidade variável e mais baixa, alcance limitado e ruído elétrico; pode ter criptografia. Rádio: antena da base até a do cliente, precisa de linha de visada, sofre com chuva e obstáculos e tem banda limitada, mas chega aonde não há cabo. Satélite: cobertura global, com antena parabólica e modem; latência alta (o sinal sobe e desce), sofre com chuva e é caro; empresas remotas usam redes VSAT.",
      },
      {
        parte: "28. Telefonia móvel",
        termo: "Gerações da telefonia móvel",
        faz: "1G: analógica, só voz (AMPS, de 1982 a 1990). 2G: primeira digital (GSM e CDMA). 2,5G: GPRS, dados limitados. 3G: voz, vídeo e internet rápida (UMTS e CDMA2000). 4G: LTE e WiMAX. 5G: usa OFDM, opera desde o fim de 2018 e tem mais banda.",
        pista: "A qualidade varia com a lotação da antena, a distância até a torre e os obstáculos. Há franquia de dados e cobrança de roaming fora da área.",
      },
      {
        parte: "29. Transformação digital: big data e IA",
        termo: "Big data",
        faz: "Bases de dados enormes, que chegam rápido e em formatos variados (texto, imagem, sinal de sensor). Os 3 Vs: volume, velocidade e variedade; muitos materiais somam veracidade e valor.",
        pista: "O ganho está em cruzar as bases para achar padrões, não só em guardar muito dado.",
      },
      {
        termo: "Inteligência artificial (IA)",
        faz: "Sistema que aprende padrões com dados e faz previsões ou classificações, como no reconhecimento de imagem. No aprendizado de máquina, a regra não é escrita à mão: o modelo a tira dos exemplos.",
        pista: "A IA generativa cria texto, imagem ou áudio e pode inventar, com toda a segurança, uma resposta ou uma lei que não existe.",
      },
      {
        termo: "Viés algorítmico",
        faz: "Se os dados de treino já trazem desigualdade, a IA repete e aumenta o erro. Exemplo: reconhecimento facial com muito mais falsos positivos para um grupo de pessoas.",
        pista: "O resultado da IA é ponto de partida: precisa de conferência humana e de outras provas.",
      },
      {
        termo: "Deepfake",
        faz: "Vídeo, foto ou voz falsos, feitos com IA. A voz clonada de um parente pedindo Pix com urgência junta deepfake de áudio e engenharia social.",
        pista: "Vídeo ou áudio suspeito vai para perícia antes de valer como prova.",
      },
    ],
    cuidado:
      "Topologia física é o desenho dos cabos. Topologia lógica é o caminho dos dados. Elas podem ser diferentes na mesma rede. Outras pegadinhas: transmitir e receber ao mesmo tempo é full-duplex, não half; a internet é WAN, não MAN; hub é camada 1 e repete para todas as portas, switch é camada 2 e entrega só ao destino, roteador é camada 3 e liga redes diferentes; só a fibra é imune à interferência, o coaxial não; o par trançado tem taxa maior e banda menor que o coaxial; a fibra monomodo vai mais longe e é mais cara que a multimodo; hotspot dá só internet, sem os recursos da rede local; a piconet tem no máximo 8 ativos (1 mestre e 7 escravos); ADSL não ocupa a linha e discada não é banda larga; Web não é internet, e Deep Web não é Dark Web; malha sem qualificação é a completa.",
  },
  questoes: [
    {
      topico: "Sentido da transmissão",
      subassunto: "Simplex, half-duplex e full-duplex",
      dificuldade: 4,
      raciocinio: "Em cada caso, ver se há volta e se ela ocorre ao mesmo tempo.",
      enunciado:
        "Três sistemas de uma rodovia funcionam assim: um painel de mensagens só recebe dados da central; no rádio das viaturas, só um fala por vez; na ligação telefônica, os dois falam ao mesmo tempo. Esses modos são, nessa ordem,",
      alternativas: [
        "half-duplex, simplex e full-duplex",
        "simplex, full-duplex e half-duplex",
        "simplex, half-duplex e full-duplex",
        "full-duplex, half-duplex e simplex",
        "half-duplex nos três, pois todos usam o mesmo canal",
      ],
      correta: 2,
      explicacao:
        "O painel só recebe: simplex. O rádio vai e volta, um de cada vez: half-duplex. O telefone vai e volta ao mesmo tempo: full-duplex.",
      explicacaoErradas:
        "“half-duplex, simplex e full-duplex” troca o painel e o rádio. “simplex, full-duplex e half-duplex” troca o rádio e o telefone. “full-duplex, half-duplex e simplex” inverte a ordem. “half-duplex nos três” ignora que o painel não responde e que o telefone não alterna.",
      pegadinha: "Achar que o rádio é full-duplex porque há conversa. Nele, quem fala não ouve.",
      conhecimento: "Half-duplex tem os dois sentidos, mas nunca ao mesmo tempo.",
    },
    {
      topico: "Meios de transmissão",
      subassunto: "Fibra monomodo e multimodo",
      dificuldade: 5,
      raciocinio: "Distância grande e interferência forte apontam para a fibra de um caminho só.",
      enunciado:
        "Dois prédios a 30 km um do outro serão ligados por um meio guiado, com alta taxa de dados, em uma área de forte interferência eletromagnética. A escolha mais adequada é",
      alternativas: [
        "fibra monomodo, por usar um único caminho de luz",
        "fibra multimodo, pois vários caminhos dão mais alcance",
        "par trançado UTP, pois o trançado elimina a interferência",
        "cabo coaxial, por ser imune à interferência eletromagnética",
        "par trançado STP, pois a blindagem garante dezenas de km",
      ],
      correta: 0,
      explicacao:
        "A fibra é imune à interferência eletromagnética. A monomodo tem um só caminho de luz e alcança distâncias e taxas maiores.",
      explicacaoErradas:
        "“fibra multimodo” inverte a regra: ela serve a distâncias menores. “par trançado UTP” não tem blindagem, e o trançado só reduz a interferência. “cabo coaxial” é resistente, mas não é imune. “par trançado STP” tem blindagem, mas não alcança dezenas de quilômetros.",
      pegadinha: "Pensar que mais caminhos de luz significam mais alcance. É o contrário.",
      conhecimento: "Monomodo é comum em WANs. Multimodo é comum em LANs.",
    },
    {
      topico: "Topologias",
      subassunto: "Física e lógica",
      dificuldade: 5,
      raciocinio: "Separar o desenho dos cabos do caminho que o sinal faz.",
      enunciado:
        "Em um posto, cada computador tem um cabo próprio até um concentrador central, e esse concentrador repete todo sinal recebido para todas as portas. A topologia dessa rede é",
      alternativas: [
        "física em barramento e lógica em estrela",
        "física e lógica em estrela, pois há nó central",
        "física em anel e lógica em barramento",
        "física em estrela e lógica em barramento",
        "física em malha e lógica em anel, por haver várias portas",
      ],
      correta: 3,
      explicacao:
        "Os cabos vão a um ponto central: estrela física. O sinal chega a todos, como em um cabo comum: barramento lógico.",
      explicacaoErradas:
        "“física em barramento e lógica em estrela” inverte as duas. “física e lógica em estrela” ignora que o sinal vai para todas as portas. “física em anel” não descreve cabos que vão a um centro. “física em malha” exigiria ligações diretas entre as estações.",
      pegadinha: "Olhar só o desenho dos cabos. O enunciado também descreve o caminho do sinal.",
      conhecimento: "Topologia física é o layout. Topologia lógica é o fluxo dos dados.",
    },
    {
      topico: "Topologias",
      subassunto: "Enlaces na malha completa",
      dificuldade: 5,
      raciocinio: "Cada par de postos tem um enlace: n · (n − 1) ÷ 2.",
      enunciado:
        "Seis postos serão ligados em malha completa, cada um com enlace dedicado para cada um dos outros. O número de enlaces necessários é",
      alternativas: ["30", "15", "6", "5", "36"],
      correta: 1,
      explicacao: "Cada enlace atende um par de postos: 6 · 5 ÷ 2 = 15.",
      explicacaoErradas:
        "“30” conta cada enlace duas vezes. “6” é o número de enlaces de um anel. “5” é o de uma estrela com um posto no centro. “36” multiplica 6 por 6, ligando cada posto a ele mesmo.",
      pegadinha: "Esquecer de dividir por 2. O enlace de A até B é o mesmo de B até A.",
      conhecimento: "Malha completa com n nós: n · (n − 1) ÷ 2 enlaces.",
    },
    {
      topico: "Classificação por alcance",
      subassunto: "PAN, MAN e WAN",
      dificuldade: 4,
      raciocinio: "Ordenar pelo tamanho da área que cada rede cobre.",
      enunciado:
        "Um agente liga um fone sem fio ao celular. A sede de um órgão liga suas unidades dentro de uma região metropolitana. O mesmo órgão liga superintendências de estados diferentes. Essas redes são, nessa ordem,",
      alternativas: [
        "LAN, MAN e WAN",
        "PAN, LAN e WAN",
        "PAN, LAN e MAN",
        "LAN, WAN e MAN",
        "PAN, MAN e WAN",
      ],
      correta: 4,
      explicacao:
        "Fone e celular: poucos metros, PAN. Unidades em uma mesma região urbana: MAN. Estados diferentes: WAN.",
      explicacaoErradas:
        "“LAN, MAN e WAN” exagera o alcance do fone. “PAN, LAN e WAN” reduz a região metropolitana a um único local. “PAN, LAN e MAN” reduz as duas últimas redes. “LAN, WAN e MAN” inverte as duas últimas.",
      pegadinha: "Chamar de LAN tudo o que é da mesma instituição. O que define é a área coberta.",
      conhecimento: "A sequência é PAN, LAN, MAN e WAN, da menor para a maior.",
    },
    {
      topico: "Arquitetura de rede",
      subassunto: "Ponto a ponto e cliente/servidor",
      dificuldade: 4,
      raciocinio: "Em P2P, não há papel fixo.",
      enunciado: "Sobre uma rede de arquitetura ponto a ponto (P2P), é correto afirmar que",
      alternativas: [
        "um servidor central autentica as máquinas e guarda os arquivos",
        "cada máquina pode oferecer e usar recursos, sem hierarquia fixa",
        "as máquinas só podem atuar como clientes de um servidor dedicado",
        "ela exige um link dedicado entre cada par de máquinas da rede",
        "ela só existe em redes locais, com máquinas no mesmo cabo físico",
      ],
      correta: 1,
      explicacao: "Em P2P, as máquinas têm o mesmo nível. Qualquer uma pode ser cliente ou servidora.",
      explicacaoErradas:
        "“um servidor central” e “só podem atuar como clientes” descrevem o modelo cliente/servidor. “link dedicado entre cada par” confunde arquitetura com topologia em malha. “só existe em redes locais” erra: P2P funciona pela internet.",
      pegadinha: "Confundir a arquitetura P2P com a ligação ponto a ponto. Uma é papel, a outra é enlace.",
      conhecimento: "Cliente/servidor tem papéis fixos. P2P não tem.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-02",
  resumo: {
    ideia:
      "Protocolos são as regras da conversa entre máquinas. O modelo OSI separa essa conversa em 7 camadas, e o TCP/IP é o conjunto usado na prática. São 33 blocos: protocolo; modelo OSI: ideia; protocolos por camada; física e enlace; rede e transporte; sessão, apresentação e aplicação; comunicação e dispositivos por camada; TCP/IP: camadas; IP: pacotes e roteamento; IP: melhor esforço, estático e dinâmico; IPv4 e classes; faixas privadas e NAT; IPv6 e IMEI; ICMP, ARP e RARP; TCP; portas e socket; unidades de dados; UDP e TCP × UDP; e-mail: termos e SMTP; POP3 e IMAP; webmail e MIME; DHCP; DNS; domínios e Whois; URL; esquemas e mailto; HTTP e códigos de status; HTTPS e certificado; FTP, download e upload; Telnet, SSH e outros protocolos; VoIP; convergência e videoconferência; glossário.",
    itens: [
      {
        parte: "1. Protocolo",
        termo: "O que é protocolo",
        faz: "Conjunto de regras e combinações que diz como os aparelhos de uma rede conversam: formato dos dados, ordem das mensagens, como achar e corrigir erros e quem pode usar o meio. Funciona como um idioma comum: deixa máquinas e programas diferentes se entenderem.",
        pista: "Glossário: protocolos de rede são as regras de como os dados são enviados e recebidos. Serviços de rede são as funções oferecidas, como dividir arquivos, impressoras e comunicação.",
      },
      {
        parte: "2. Modelo OSI: ideia",
        termo: "Camadas do OSI",
        faz: "De baixo para cima: física, enlace, rede, transporte, sessão, apresentação e aplicação. Cada camada tem uma tarefa e usa o serviço da camada de baixo, por uma interface entre vizinhas.",
        pista: "O OSI é um modelo teórico. Serve para estudar e entender; na prática a internet usa o TCP/IP.",
      },
      {
        termo: "Modelo OSI/ISO",
        faz: "Modelo de referência criado pela ISO, a organização internacional de padrões. OSI quer dizer interligação de sistemas abertos: sistemas feitos com padrões abertos, para que equipamentos de fabricantes diferentes conversem (interoperabilidade). Mudar o jeito de fazer uma camada não afeta as vizinhas.",
        pista: "O OSI não é uma arquitetura: diz o que cada camada faz, mas não fixa os protocolos exatos. Nem todo protocolo cabe certinho numa camada; o X.25, por exemplo, atua nas três primeiras.",
      },
      {
        termo: "Numeração das camadas",
        faz: "1 física, 2 enlace, 3 rede, 4 transporte, 5 sessão, 6 apresentação, 7 aplicação.",
        pista: "A questão pode listar de cima para baixo ou de baixo para cima: confira pelo nome, não só pela posição.",
      },
      {
        parte: "3. Protocolos por camada",
        termo: "Protocolos das camadas de cima",
        faz: "Aplicação: HTTP, SMTP, FTP, SSH, Telnet, SNMP, POP3, IMAP e DNS. Apresentação: AFP, ICA, LPP, NCP, NDR, TOX, XDR e PAD. Sessão: NETBIOS.",
      },
      {
        termo: "Protocolos das camadas de baixo",
        faz: "Transporte: TCP, UDP e NETBEUI. Rede: IP, ICMP, ARP, RARP e NAT. Enlace: Ethernet, Token Ring, Bluetooth e Wi-Fi. Física: USB e DSL.",
        pista: "Os mais cobrados: HTTP, SMTP, POP3, IMAP, FTP e DNS na aplicação; TCP e UDP no transporte; IP na rede.",
      },
      {
        parte: "4. Física e enlace",
        termo: "Camada física",
        faz: "Define o meio de transmissão (sinal elétrico, de luz ou de rádio), cabos, conectores e transceptores; como os bits viram sinal; voltagem, frequência e modulação; o sentido da transmissão (simplex, half-duplex ou full-duplex); e a topologia física. Envia e recebe bits brutos e não liga para o conteúdo.",
        pista: "Meio de transmissão é o que leva o sinal de uma ponta à outra, como cabo ou onda de rádio.",
      },
      {
        termo: "Camada de enlace",
        faz: "Transforma o meio bruto num link confiável entre aparelhos vizinhos da mesma rede local. Monta quadros (frames), usa o endereço físico (MAC), detecta e corrige erros, controla o fluxo e controla o acesso ao meio compartilhado.",
        pista: "Controle de erros: acha quadros estragados ou perdidos e manda de novo; a forma mais simples é o bit de paridade. Controle de fluxo: impede que quem envia afogue quem recebe (janela deslizante: o receptor diz quanto aguenta e confirma o que chegou).",
      },
      {
        termo: "Subcamadas LLC e MAC",
        faz: "O enlace se divide em duas. LLC (controle lógico do link): identifica o protocolo da camada de rede e cuida de fluxo e erros. MAC (controle de acesso ao meio): decide quem usa o meio e dá o endereço MAC a cada aparelho.",
        pista: "Acesso ao meio: a Ethernet usa CSMA/CD; o Token Ring usa a passagem de ficha (token).",
      },
      {
        parte: "5. Rede e transporte",
        termo: "Rede",
        faz: "IP endereça e roteia. ICMP relata erros. ARP descobre o MAC a partir do IP. NAT traduz endereços. A camada de rede entrega o pacote da origem ao destino, mesmo passando por várias redes, com o endereço lógico (IP) e a tabela de roteamento. Também controla congestionamento e quebra pacotes grandes em pedaços, que são montados de novo no destino.",
        pista: "Se as duas máquinas estão no mesmo link, em geral nem é preciso a camada de rede.",
      },
      {
        termo: "Transporte",
        faz: "TCP é confiável, confere a entrega e a ordem. UDP não abre conexão: é mais rápido e não confirma nada. A camada de transporte entrega de processo a processo (processo é um programa rodando): quebra a mensagem em segmentos e monta de novo, controla erros e fluxo de ponta a ponta, reenvia o que se perdeu e faz multiplexação. Pode ser com ou sem conexão.",
        pista: "Glossário: multiplexação é juntar vários sinais num mesmo meio ou canal; assim vários programas usam a rede ao mesmo tempo.",
      },
      {
        parte: "6. Sessão, apresentação e aplicação",
        termo: "Sessão e apresentação",
        faz: "Sessão abre, mantém e encerra o diálogo. Apresentação cuida de formato, compressão e criptografia. Na sessão: controla quem fala e quando (por turnos ou por ficha), em half ou full-duplex; sincroniza os dados sem repetir; e põe pontos de verificação para retomar depois de uma falha.",
        pista: "Exemplo: arquivo de 2.000 páginas com ponto de verificação a cada 100. Se a conexão cair na página 523, reenvia só da 501 à 523.",
      },
      {
        termo: "Apresentação",
        faz: "Funciona como tradutor: define o formato comum dos dados (sintaxe e significado), a codificação de caracteres, a compressão e a criptografia. Exemplo: converter um código de caracteres em outro, como EBCDIC em ASCII.",
        pista: "Ela garante que sistemas com formatos diferentes se entendam.",
      },
      {
        termo: "Aplicação",
        faz: "Dá ao usuário, gente ou programa, acesso à rede. É a interface entre o programa e as camadas de baixo. Serviços: e-mail, transferência e acesso a arquivos, bancos de dados e autenticação. Protocolos como HTTP (web) e SMTP (e-mail).",
        pista: "Navegador e programa de e-mail usam a camada de aplicação, mas não são protocolos.",
      },
      {
        parte: "7. Comunicação e dispositivos por camada",
        termo: "Tipos de comunicação",
        faz: "Nó a nó (também ponto a ponto ou salto a salto): liga vizinhos, na camada de enlace. Host a host: liga uma máquina a outra, sem olhar os aparelhos do meio, na camada de rede. Fim a fim (processo a processo ou ponta a ponta): liga programas nas duas máquinas, na camada de transporte.",
        pista: "Há autor que diz que a camada de rede também é nó a nó.",
      },
      {
        termo: "Equipamentos",
        faz: "Hub repete o sinal para todas as portas. Switch envia só à porta de destino, pelo endereço MAC. Roteador liga redes diferentes e escolhe o caminho pelo endereço IP. No OSI: hub fica na física; placa de rede, ponte (bridge), ponto de acesso e switch ficam no enlace; roteador fica na rede.",
        pista: "As camadas se somam: o roteador, na camada de rede, também trabalha na física e no enlace.",
      },
      {
        termo: "Caminho de um e-mail",
        faz: "Na origem, a mensagem desce da aplicação até a física, e cada camada junta seus dados (encapsulamento). No destino, sobe da física até a aplicação, e cada camada tira a sua parte.",
      },
      {
        parte: "8. TCP/IP: camadas",
        termo: "Arquitetura TCP/IP",
        faz: "Conjunto de protocolos usado na internet e em redes locais. Não depende de fabricante nem de sistema operacional. Surgiu antes do OSI.",
        pista: "Glossário: internet é a rede mundial de computadores ligados pelo TCP/IP.",
      },
      {
        termo: "Camadas do TCP/IP",
        faz: "A norma do TCP/IP (RFC 1122) traz 4 camadas: aplicação (junta aplicação, apresentação e sessão do OSI), transporte, internet (a camada de rede) e enlace (junta física e enlace).",
        pista: "Há autores com 3, 4 ou 5 camadas. O modelo híbrido tem 5: física, enlace, rede, transporte e aplicação.",
      },
      {
        termo: "Servidor e protocolo",
        faz: "O servidor costuma levar o nome do protocolo que usa: servidor HTTP, servidor SMTP, servidor DNS, servidor FTP.",
      },
      {
        parte: "9. IP: pacotes e roteamento",
        termo: "Protocolo IP",
        faz: "Base da internet (inter + net = entre redes). Cada aparelho ligado recebe um endereço único. Os dados são quebrados em pacotes com origem, destino e conteúdo, e os roteadores levam cada pacote até o destino.",
        pista: "O pacote IPv4 tem campos como versão, endereço de origem, endereço de destino e dados.",
      },
      {
        termo: "Fragmentação",
        faz: "Se o pacote é maior que o MTU (o maior tamanho de pacote ou quadro que a próxima rede aceita), o roteador o divide em pedaços, e o destino junta tudo de novo.",
      },
      {
        termo: "Roteamento",
        faz: "É escolher o caminho dos pacotes. O roteador consulta a tabela de roteamento (lista de rotas para cada destino) e manda o pacote ao próximo salto, olhando métricas como distância, largura de banda e atraso.",
      },
      {
        parte: "10. IP: melhor esforço, estático e dinâmico",
        termo: "IP não confiável",
        faz: "O IP trabalha no melhor esforço e sem conexão: não confirma a entrega, não controla o fluxo, não põe em ordem e não confere a integridade. Cada pacote anda sozinho, pode ir por outro caminho e chegar fora de ordem. Quem dá confiança é o TCP.",
        pista: "Sem controle de fluxo, a rede pode congestionar e perder pacotes.",
      },
      {
        termo: "IP estático e IP dinâmico",
        faz: "Estático (fixo): posto à mão pelo administrador ou por reserva no DHCP; bom para servidores, impressoras e roteadores, e fácil de administrar. Dinâmico: dado pelo servidor DHCP, por tempo limitado, tirado de uma faixa (pool) e renovado; eficiente em redes grandes. Muitas redes usam os dois.",
        pista: "Em casa, o padrão é o dinâmico: mais barato e simples.",
      },
      {
        parte: "11. IPv4 e classes",
        termo: "IPv4",
        faz: "Endereço de 32 bits, dividido em 4 octetos (grupos de 8 bits). Pode ser escrito em binário ou em decimal com pontos; cada octeto vai de 0 a 255. Dá 2^32 = 4.294.967.296 endereços.",
        pista: "Um octeto acima de 255 deixa o endereço inválido. O comando ipconfig mostra o IP da máquina.",
      },
      {
        termo: "Classes do IPv4",
        faz: "Pelo primeiro octeto: A, de 1 a 126 (grandes organizações); B, de 128 a 191 (médio porte); C, de 192 a 223 (pequenas); D, de 224 a 239 (multicast); E, de 240 a 255 (testes). O 0 e o 127 são reservados.",
        pista: "Endereçamento por classes é o sistema antigo de separar os IPs por faixa.",
      },
      {
        parte: "12. Faixas privadas e NAT",
        termo: "IP público e IP privado",
        faz: "Público: aparece na internet e é único no mundo todo. Privado: usado só dentro de uma rede local e não circula na internet. Faixas privadas: 10.0.0.0 a 10.255.255.255 (classe A), 172.16.0.0 a 172.31.255.255 (classe B) e 192.168.0.0 a 192.168.255.255 (classe C).",
        pista: "Na rede de casa, só o roteador tem IP público.",
      },
      {
        termo: "NAT",
        faz: "Traduz os IPs privados para o IP público do roteador, trocando o endereço no cabeçalho do pacote durante o caminho. Guarda uma tabela privado × público; na volta, consulta a tabela e entrega à máquina certa.",
        pista: "Foi a saída de curto prazo para a falta de IPv4, sem precisar pedir nada ao provedor. Pense num porteiro que recebe tudo pelo endereço do prédio e entrega em cada apartamento.",
      },
      {
        parte: "13. IPv6 e IMEI",
        termo: "IPv6",
        faz: "Surgiu porque o IPv4 (de 1983) estava se esgotando e não tratava bem áudio e vídeo em tempo real, criptografia e autenticação. Tem 128 bits (2^128, cerca de 340 undecilhões de endereços), em 8 grupos de 16 bits; cada grupo tem 4 dígitos hexadecimais (0 a 9 e A a F), separados por dois-pontos.",
        pista: "Letra como G ou H deixa o endereço inválido. O IPv6 tem endereços locais para redes privadas e não fala direto com o IPv4, só por meios indiretos.",
      },
      {
        termo: "Abreviar o IPv6",
        faz: "Zeros à esquerda podem sair (0074 vira 74; 0000 vira 0). Uma sequência de grupos zerados vira “::”, mas só uma vez por endereço. Exemplo: FDEC:0074:0000:0000:0000:B0FF:0000:FFF0 vira FDEC:74::B0FF:0:FFF0.",
        pista: "2001:C00::5400::9 é inválido: usou “::” duas vezes.",
      },
      {
        termo: "IMEI",
        faz: "Não é IP. É o número de 15 a 17 dígitos que identifica o aparelho celular. A operadora usa para bloquear aparelho roubado, barrar aparelho não homologado e localizar.",
      },
      {
        parte: "14. ICMP, ARP e RARP",
        termo: "ICMP",
        faz: "Ajudante do IP na camada de rede. Manda mensagens de erro e de controle, como destino inalcançável, redirecionamento e tempo esgotado. Usado em diagnóstico e para saber o estado de máquinas e roteadores.",
        pista: "O ICMP só avisa o erro; não corrige.",
      },
      {
        termo: "ARP e RARP",
        faz: "ARP: na rede local, descobre o MAC a partir do IP. Pergunta a todos (broadcast), e só responde quem tem aquele IP. Guarda uma tabela IP × MAC (comando arp -a). É essencial no IPv4. RARP faz o contrário: do MAC chega ao IP.",
        pista: "O MAC tem o formato XX-XX-XX-XX-XX-XX.",
      },
      {
        parte: "15. TCP",
        termo: "Protocolo TCP",
        faz: "Camada de transporte, confiável e orientado à conexão. Usa portas, funciona nos dois sentidos ao mesmo tempo (full-duplex), confirma o recebimento, reenvia o que não foi confirmado, põe os pacotes em ordem e usa soma de verificação (checksum) para achar erros. Usado na web e no e-mail.",
        pista: "A conexão é virtual, não física: o TCP roda em cima do IP, que não tem conexão. O IP é host a host; o TCP é fim a fim.",
      },
      {
        termo: "Aperto de mão em 3 vias",
        faz: "Antes de mandar dados, o TCP abre a conexão em três passos: SYN, SYN/ACK e ACK (three-way handshake). Depois vem a troca de segmentos e, no fim, o encerramento.",
        pista: "Por isso o TCP é mais lento, mas mais confiável.",
      },
      {
        termo: "Fluxo e congestionamento",
        faz: "Controle de fluxo (janela deslizante): não afogar o receptor. Controle de congestionamento: não afogar a rede.",
      },
      {
        parte: "16. Portas e socket",
        termo: "Portas",
        faz: "Números de 0 a 65535 (65.536 serviços num mesmo IP) que identificam o processo ou serviço. A porta de destino serve para entregar; a de origem, para a resposta voltar. O IP é a casa; a porta é o quarto.",
        pista: "Socket = protocolo + IP + porta. Navegador que recusa porta perigosa mostra ERR_UNSAFE_PORT.",
      },
      {
        termo: "Portas web e arquivos",
        faz: "HTTP 80, HTTPS 443, FTP 20 e 21, SSH 22, Telnet 23, DNS 53. Todas pelo TCP; o DNS usa TCP ou UDP.",
      },
      {
        termo: "Portas de e-mail",
        faz: "SMTP 25 ou 587 envia. POP3 110 e IMAP 143 recebem. Todas pelo TCP. A versão segura do IMAP (IMAPS) usa a 993.",
        pista: "No Brasil, a porta 587 foi adotada contra o spam. A norma original (RFC) fixa a 25.",
      },
      {
        termo: "Outras portas",
        faz: "DHCP: 67 e 68, pelo UDP. IRC: 194, pelo TCP. SNMP: 161, pelo UDP.",
      },
      {
        parte: "17. Unidades de dados",
        termo: "Unidades e endereços",
        faz: "Enlace: quadro e MAC. Rede: datagrama e IP. Transporte: segmento e porta. Física: bits. Sessão, apresentação e aplicação: mensagens, com endereço específico (URL).",
        pista: "Tipo de comunicação: física e enlace, ponto a ponto; rede, host a host; transporte para cima, fim a fim. “Pacote” é termo genérico para qualquer unidade.",
      },
      {
        parte: "18. UDP e TCP × UDP",
        termo: "Protocolo UDP",
        faz: "Camada de transporte, sem conexão e não confiável (melhor esforço). Usa portas como o TCP. Não controla fluxo nem congestionamento, não confirma, não reenvia e não põe em ordem; só faz uma checagem básica de erro, sem corrigir.",
        pista: "Pouco peso extra (overhead) e muita rapidez: ideal para tempo real, como vídeo ao vivo, jogos on-line e voz pela internet, em que perder um pedaço importa pouco.",
      },
      {
        termo: "TCP × UDP",
        faz: "TCP: mais lento, confiável, com conexão, reenvia o perdido, controla fluxo e congestionamento, aceita atraso mas não perda, só unicast, ponto a ponto; usado em e-mail e navegação. UDP: mais rápido, não confiável, sem conexão, não reenvia, sem esses controles, aceita perda mas não atraso, unicast, multicast ou broadcast, ponto a ponto ou ponto-multiponto; usado em voz pela internet e transmissão ao vivo.",
        pista: "Os dois funcionam em full-duplex.",
      },
      {
        parte: "19. E-mail: termos e SMTP",
        termo: "Termos do e-mail",
        faz: "Cliente de e-mail: programa instalado na máquina. Servidor de e-mail: máquina que guarda e envia as mensagens. Provedor de e-mail: empresa que hospeda o serviço. Webmail: o e-mail usado pelo navegador. Tudo funciona em cliente/servidor.",
        pista: "SMTP envia; POP3 recebe e copia; IMAP recebe e acessa.",
      },
      {
        termo: "SMTP",
        faz: "Camada de aplicação. Envia o e-mail do cliente ao servidor e de um servidor a outro. Não busca nem guarda mensagem. Tem autenticação contra spam e trabalha junto com POP3 e IMAP.",
        pista: "O servidor de saída olha o que vem depois do @ (domínio); o de chegada olha o que vem antes do @ (caixa postal). Entre servidores, o SMTP serve tanto para mandar quanto para receber.",
      },
      {
        termo: "E-mail é assíncrono",
        faz: "Quem envia e quem recebe não precisam estar conectados ao mesmo tempo. Conversa por chat e telefonema são síncronos.",
      },
      {
        parte: "20. POP3 e IMAP",
        termo: "POP3",
        faz: "Camada de aplicação. Baixa os e-mails para a máquina e, em regra, apaga do servidor. Modos: apagar ao baixar (libera espaço, mas atrapalha quem usa várias máquinas e deixa a mensagem exposta a vírus ou ao furto do aparelho) e manter ao baixar (tudo fica centralizado no servidor, mas a caixa pode lotar).",
        pista: "Aceita SSL/TLS e usuário e senha e permite ler sem internet, mas não sincroniza lido ou não lido entre aparelhos. Bom para quem usa um aparelho só.",
      },
      {
        termo: "IMAP",
        faz: "Camada de aplicação. Acessa, organiza e sincroniza os e-mails no próprio servidor, onde eles ficam. Serve para vários aparelhos. Permite ver o cabeçalho antes de baixar, buscar no conteúdo, baixar só parte, criar, apagar e renomear caixas, montar pastas em hierarquia e ter várias caixas postais.",
        pista: "Por padrão, a leitura é on-line.",
      },
      {
        termo: "POP3 × IMAP",
        faz: "Tudo o que foi listado para o IMAP o POP3 não faz. Portas: POP3 110; IMAP 143.",
      },
      {
        parte: "21. Webmail e MIME",
        termo: "Webmail",
        faz: "E-mail pelo navegador, sem programa instalado. Usa HTTP ou HTTPS, não IMAP (o navegador não fala IMAP). As mensagens ficam no servidor do provedor, e dá para abrir de qualquer aparelho com internet. Tem interface rica (arrastar e soltar, pastas, busca), segurança e atualização por conta do provedor e se liga a agenda, contatos, nuvem e programas de escritório.",
        pista: "Algumas questões chamam o servidor web do webmail de servidor de correio.",
      },
      {
        termo: "MIME",
        faz: "O e-mail original só levava texto ASCII de 7 bits: sem acentos de muitos idiomas, sem arquivos, fotos, áudio ou vídeo. O MIME estende o e-mail: converte o que não é ASCII em ASCII e de volta, permite anexos, tipos de conteúdo e codificação. Trabalha junto com o SMTP.",
        pista: "A versão segura, S/MIME, traz criptografia e assinatura.",
      },
      {
        parte: "22. DHCP",
        termo: "Serviços básicos",
        faz: "DHCP entrega IP automaticamente. DNS traduz nomes em IP.",
        pista: "Os dois são da camada de aplicação e funcionam em cliente/servidor.",
      },
      {
        termo: "DHCP",
        faz: "O servidor DHCP entrega, sozinho, o IP, a máscara de sub-rede, o gateway padrão e o endereço do DNS. Ao fim da conexão, recolhe o endereço. Configurar à mão numa rede grande, como uma de 500 máquinas, seria trabalhoso.",
        pista: "Roteador sem fio costuma ter servidor DHCP.",
      },
      {
        termo: "Tipos de alocação",
        faz: "Dinâmica (empresta o IP por um tempo), automática e estática ou por reserva (um IP certo ligado ao MAC do aparelho). O endereço lógico (IP) pode mudar; o físico (MAC) não muda.",
        pista: "O IP vem do provedor. Fixo: só o provedor ou o administrador muda, e serve a servidores. Dinâmico: dado a cada conexão, é o padrão dos clientes.",
      },
      {
        parte: "23. DNS",
        termo: "DNS",
        faz: "Camada de aplicação, cliente/servidor. Traduz (resolve) nomes de domínio em IP e também o contrário. Funciona por consulta e resposta, em níveis de servidores, guarda respostas recentes em cache para ganhar tempo e tem extensões de segurança contra ataques.",
        pista: "É como a agenda do celular: você procura pelo nome, e o aparelho acha o número. O computador só entende o IP.",
      },
      {
        termo: "Por que o DNS existe",
        faz: "Todo servidor tem um IP, e dá para abrir um site digitando o IP. Mas decorar o IP de todos os sites seria impossível. O DNS troca números por endereços com palavras (endereços léxicos), fáceis de guardar.",
      },
      {
        termo: "Espaço de nomes",
        faz: "O DNS é hierárquico e distribuído: os nomes são divididos em níveis, cada um com seus servidores. Espaço de nomes é o conjunto organizado de nomes possíveis; cada nome tem de ser único, como o IP.",
        pista: "O domínio é a parte principal da URL.",
      },
      {
        parte: "24. Domínios e Whois",
        termo: "Registro de domínios",
        faz: "No mundo, a ICANN controla o registro e a manutenção dos domínios e define o domínio de cada país (.br é do Brasil). No país, uma entidade nacional registra os domínios .br. Há categorias: .com.br para atividade comercial, .org.br para entidade sem fins lucrativos, .gov.br para governo; algumas exigem documentos.",
        pista: "Um site .br foi registrado no Brasil, mas não precisa estar hospedado aqui.",
      },
      {
        termo: "Regras do nome .br",
        faz: "De 2 a 26 caracteres, sem contar a categoria (nome de 1 letra é inválido). Letras e números, com pelo menos uma letra (só números é inválido). Não pode começar nem terminar com hífen. Desde 2008 aceita acento e cedilha.",
      },
      {
        termo: "Whois",
        faz: "Serviço que consulta quem responde por um domínio ou bloco de IP: titular, documento, contatos, servidor DNS, data de criação e de vencimento. Exemplo: o firewall barrou uma invasão e guardou o IP; o administrador consulta o Whois para saber de quem é.",
      },
      {
        parte: "25. URL",
        termo: "URL",
        faz: "Endereço de um recurso na rede. Sintaxe básica: protocolo://ip-ou-domínio:porta/caminho/recurso. Protocolo (ou esquema): como acessar. IP ou domínio: o servidor que hospeda. Porta: ponto lógico da conexão. Caminho: as pastas no servidor. Recurso: o arquivo ou item.",
        pista: "Só protocolo e domínio são obrigatórios. O “www” é prefixo e pode faltar. A porta padrão também pode faltar (443 no HTTPS).",
      },
      {
        termo: "URL completa",
        faz: "protocolo://nome-de-usuário@ip-ou-domínio:porta/caminho/recurso?query#fragmento. O nome de usuário serve para autenticar. A query começa com “?” e traz pares chave=valor separados por “&” (dados de formulário, filtros, página). O fragmento começa com “#” e leva a uma parte da página.",
      },
      {
        termo: "Parâmetros de rastreio",
        faz: "Links de propaganda podem trazer parâmetros utm_: utm_source (origem), utm_medium (meio, como anúncio pago), utm_campaign (campanha), utm_term (palavras-chave) e utm_content (versão do anúncio). Tirar esses parâmetros abre a mesma página, só que sem rastreio.",
      },
      {
        termo: "URL × domínio",
        faz: "Domínio é só o nome do servidor. Trocar o caminho ou o recurso muda a URL, mas não o domínio.",
      },
      {
        parte: "26. Esquemas e mailto",
        termo: "Esquemas",
        faz: "HTTP e HTTPS (páginas), FTP (arquivos), FILE (arquivo da própria máquina, file://) e MAILTO (e-mail).",
      },
      {
        termo: "mailto",
        faz: "Clicar num link mailto:endereço abre uma nova mensagem no programa de e-mail padrão, já com o destinatário preenchido.",
        pista: "O e-mail também roda em servidores, e o DNS converte os nomes para achar esses servidores.",
      },
      {
        parte: "27. HTTP e códigos de status",
        termo: "HTTP",
        faz: "Camada de aplicação, cliente/servidor. Carrega páginas, envia formulários, faz transações e busca recursos. Funciona por pedido e resposta: o navegador (cliente) faz requisições, e o servidor web dá respostas. Transfere, formata e mostra páginas com texto, áudio, imagem e vídeo.",
        pista: "É o protocolo de transferência de hipertexto. As páginas são escritas em HTML, que é linguagem de marcação (não de programação) e não cria criptografia.",
      },
      {
        termo: "Códigos de status",
        faz: "Toda resposta tem um código. 1XX informação (100: o servidor aceita atender). 2XX sucesso (200: deu certo; 204: sem conteúdo). 3XX redirecionamento (301: a página mudou de lugar; 304: a cópia em cache ainda vale). 4XX erro do cliente (403: proibido; 404: não encontrado). 5XX erro do servidor (500: erro interno; 503: tente mais tarde).",
        pista: "O código sempre existe, mas só aparece para o usuário quando dá erro. Quando grandes serviços caem, aparece erro 5XX: a falha está no servidor.",
      },
      {
        parte: "28. HTTPS e certificado",
        termo: "HTTPS",
        faz: "Mesma função do HTTP, com uma camada a mais de segurança: o SSL/TLS. Dá criptografia (quem interceptar não lê), integridade (os dados não foram mudados) e autenticação (confirma quem é o site). Usa certificado digital para provar a identidade do servidor. Porta 443.",
        pista: "Exemplo: numa rede Wi-Fi pública, comprar num site só HTTP deixa os dados do cartão passarem às claras; com HTTPS, mesmo interceptados, eles ficam ilegíveis.",
      },
      {
        termo: "Certificado digital",
        faz: "Documento que mostra que o site é quem diz ser. O site legítimo manda seus dados a uma autoridade certificadora, que cria o certificado. O navegador pede o certificado e confere com autoridades, como quem confere uma assinatura no cartório.",
        pista: "Aviso de certificado inválido em geral quer dizer: não encontrado, vencido ou revogado. Isso protege contra site falso com uma letra trocada no endereço.",
      },
      {
        termo: "Cadeado",
        faz: "Endereço começando com https:// e cadeado ao lado indicam conexão segura, com certificado recebido, conferido e válido. Não é garantia absoluta. Navegadores modernos marcam os sites só HTTP como “não seguros”.",
        pista: "Glossário: certificado digital liga a identidade de uma pessoa ou organização a uma chave pública.",
      },
      {
        parte: "29. FTP, download e upload",
        termo: "FTP",
        faz: "Camada de aplicação, cliente/servidor, para transferir arquivos entre sistemas: texto ou binário, upload e download, e comandos para mexer em pastas, renomear e apagar. Pede usuário e senha, mas pode ter acesso anônimo. Usado para distribuir arquivos, cópia de segurança e troca de dados.",
        pista: "Abre duas conexões: uma para os dados (porta TCP 20) e outra para o controle (porta TCP 21). Assim fica mais eficiente.",
      },
      {
        termo: "Modos do FTP",
        faz: "Fluxo contínuo (stream), o padrão: manda o arquivo em bytes seguidos ao TCP, que divide em pedaços. Blocado: manda em blocos, cada um com cabeçalho de 3 bytes (o 1º descreve o bloco; os 2 seguintes dão o tamanho). Comprimido: para arquivo muito grande, comprime antes de mandar.",
      },
      {
        termo: "Nem tudo é FTP",
        faz: "Também se transferem arquivos por e-mail (SMTP com MIME) e pela web (HTTP ou HTTPS), como ao baixar uma aula num site. O FTP é o único cujo objetivo principal é transferir arquivos. Hoje está em desuso por causa da nuvem, mas ainda cai em prova.",
        pista: "Empresas usam um servidor FTP como depósito central: os clientes fazem upload e download nele.",
      },
      {
        termo: "Download e upload",
        faz: "Download: trazer conteúdo da internet para o aparelho. Upload: mandar conteúdo do aparelho para a internet. Olha-se pelo lado de quem começou a transmissão.",
        pista: "Quase tudo na internet é cliente usando serviço de servidor: o filme que você assiste fica guardado no servidor do serviço de vídeo.",
      },
      {
        parte: "30. Telnet, SSH e outros protocolos",
        termo: "Telnet",
        faz: "Cliente/servidor para acesso remoto só por texto: abre um terminal virtual e executa comandos em outra máquina (até desligá-la), sem controlar a tela gráfica. A máquina que oferece o acesso é o servidor; a que acessa é o cliente. Não é seguro: até a senha passa em texto aberto. Está obsoleto. Porta 23.",
        pista: "Função principal: logon remoto.",
      },
      {
        termo: "SSH",
        faz: "Acesso remoto seguro, cliente/servidor. Autentica com chave pública e usa criptografia, garantindo sigilo e integridade mesmo numa rede insegura como a internet. Também serve para transferir arquivos com segurança. Porta 22.",
        pista: "Telnet não tem criptografia; SSH tem. Exemplo: técnico de suporte que resolve o problema acessando sua máquina de longe.",
      },
      {
        termo: "IRC e NNTP",
        faz: "IRC: bate-papo e troca de arquivos, em grupo ou em privado, cliente/servidor (porta 194). NNTP: grupos de discussão; busca, lê e publica artigos com transmissão confiável e servia para ler notícias. Os dois são da camada de aplicação; o NNTP está obsoleto.",
        pista: "Grupos de discussão são espaços on-line para postar e responder mensagens sobre um tema.",
      },
      {
        termo: "SNMP e RTP",
        faz: "SNMP: monitora e gerencia aparelhos da rede (roteadores, computadores, servidores) coletando métricas; usa UDP na porta 161 e está na 3ª versão (SNMPv3). Não serve para controle remoto. RTP: leva áudio e vídeo em tempo real em redes IP, é usado na voz pela internet e roda sobre o UDP.",
        pista: "Há polêmica se o RTP é da camada de transporte ou de aplicação: nem todo protocolo cabe certinho numa camada.",
      },
      {
        parte: "31. VoIP",
        termo: "VoIP",
        faz: "Voz sobre IP (telefonia IP): leva voz e multimídia (ligação, chamada de vídeo, conferência) pela internet ou outra rede IP. A voz vira dados digitais (0 e 1), como qualquer outro dado, em vez de passar pela rede telefônica comum.",
        pista: "A voz vai em pacotes com 10 a 30 milissegundos de áudio cada.",
      },
      {
        termo: "Pacotes × circuitos",
        faz: "Rede telefônica comum (PSTN): comutação por circuitos, com um caminho fixo e só seu durante toda a ligação; gasta mais banda. VoIP: comutação por pacotes (também chamada roteamento de conversação), que usa a banda com mais flexibilidade e eficiência.",
        pista: "Pegadinha: dizer que o VoIP usa circuitos e a PSTN usa pacotes está errado; é o contrário.",
      },
      {
        termo: "VoIP usa UDP",
        faz: "Numa ligação ao vivo, um pedaço perdido não adianta chegar depois; por isso o VoIP usa UDP. Já um áudio gravado deve ir por TCP, para chegar inteiro.",
        pista: "O SIP é um protocolo aberto que abre, muda e encerra sessões multimídia, como ligações pela internet; roda sobre TCP ou UDP e funciona por pedido e resposta, como o HTTP.",
      },
      {
        termo: "Vantagens do VoIP",
        faz: "Ligar e receber na rede local (LAN) e na pública (WAN); falar com fixo e celular por meio de adaptadores e gateways; dividir o canal com vídeo e imagens; crescer fácil, sem novas linhas dedicadas. A maior vantagem é o custo: a telefonia comum cobra por tempo, distância (local, interurbana, internacional), operadora, horário e dia; o VoIP pode baixar até 70%.",
        pista: "Para usar: trocar o telefone comum por um telefone IP ligado por conector RJ-45, ou usar um ATA (adaptador de terminal analógico), que converte sinal analógico em digital e vice-versa.",
      },
      {
        termo: "Desvantagens do VoIP",
        faz: "A qualidade cai sem boa internet; é menos confiável que a telefonia comum quando falta energia; pode ter atraso (latência), interrupção, cortes e perda de dados; e o canal é menos disponível, porque não é dedicado.",
      },
      {
        parte: "32. Convergência e videoconferência",
        termo: "Convergência de redes",
        faz: "Juntar duas ou mais redes diferentes numa só, que passa a prestar os serviços de todas. Antes havia uma rede para voz, outra para imagem, outra para vídeo; hoje uma rede digital leva voz, imagem e dados juntos, com gestão melhor e custo menor.",
        pista: "O maior exemplo é o VoIP. Empresas ganham desvio de chamadas, conferências, trabalho remoto, URA (atendimento automático), fila de espera com música, caixa postal e identificação de transferência.",
      },
      {
        termo: "Videoconferência",
        faz: "Tecnologia que permite ver e ouvir pessoas em lugares diferentes, como se estivessem juntas. Reduz custos e agiliza reuniões, sem deslocamento. Webconferência usa equipamento simples (celular, notebook, webcam); videoconferência usa equipamento mais sofisticado, como câmera para mostrar documentos, em salas preparadas. Essa diferença vem sumindo.",
        pista: "Glossário: webconferência é a reunião pela web, em geral com compartilhamento de tela e trabalho conjunto em tempo real.",
      },
      {
        termo: "Ponto a ponto e multiponto",
        faz: "Duas câmeras ligadas: ponto a ponto. Três ou mais: multiponto, em geral com uma MCU (unidade de controle multiponto) ligando as câmeras. Modo VAS (troca ativada por voz): destaca quem está falando. Modo presença contínua: mostra todas as câmeras ao mesmo tempo.",
      },
      {
        parte: "33. Glossário",
        termo: "Glossário: redes e camadas",
        faz: "Hierarquia de camadas: protocolos organizados em camadas com funções próprias. Dispositivos de rede: equipamentos que ligam e gerenciam a comunicação. Sistemas abertos: seguem padrões abertos e conversam entre si. Interoperabilidade: sistemas diferentes trabalhando juntos. Camada de sessão: abre, gerencia e encerra sessões entre aplicações.",
      },
      {
        termo: "Glossário: checagem de erros",
        faz: "Bit de paridade: bit a mais para que o total de bits 1 fique par ou ímpar; é a técnica mais simples. CRC: cálculo sobre os dados que detecta erros. Checksum (soma de verificação): valor calculado dos dados para conferir se chegaram íntegros.",
      },
      {
        termo: "Glossário: outros termos",
        faz: "SSL/TLS: protocolos de criptografia para comunicação segura na internet. Fragmentação: dividir dados em pedaços para redes com tamanho máximo e juntar no destino. Portas: números que identificam processos e permitem vários serviços na mesma máquina. Whois: consulta os dados de registro de um domínio.",
      },
    ],
    cuidado:
      "Protocolo de aplicação não é programa. O HTTP é a regra da conversa, e o navegador é quem a usa. Outras pegadinhas: o IP é host a host, e o TCP é fim a fim; o UDP é mais rápido, mas não garante entrega; o webmail usa HTTP ou HTTPS, não IMAP; o POP3 em regra apaga do servidor, e o IMAP mantém; o Telnet não tem criptografia, e o SSH tem; o VoIP usa UDP e comutação por pacotes; “::” só uma vez no IPv6; o FTP usa a porta 20 para dados e a 21 para controle.",
  },
  questoes: [
    {
      topico: "Modelo OSI",
      subassunto: "Função de cada camada",
      dificuldade: 5,
      raciocinio: "Tradução de formato e criptografia ficam logo abaixo da aplicação.",
      enunciado:
        "Em um sistema de consulta de placas, uma camada do modelo OSI converte o formato dos dados, comprime e criptografa as informações antes de entregá-las à aplicação. Essa camada é a de",
      alternativas: ["sessão", "transporte", "apresentação", "enlace", "rede"],
      correta: 2,
      explicacao: "A apresentação trata a forma dos dados: formato, compressão e criptografia.",
      explicacaoErradas:
        "“sessão” abre, mantém e encerra o diálogo. “transporte” cuida da entrega de ponta a ponta. “enlace” trata os quadros entre nós vizinhos. “rede” endereça e roteia os pacotes.",
      pegadinha: "Trocar sessão por apresentação. Uma cuida do diálogo, e a outra, da forma dos dados.",
      conhecimento: "Da quinta à sétima camada: sessão, apresentação e aplicação.",
    },
    {
      topico: "Camada de transporte",
      subassunto: "TCP ou UDP",
      dificuldade: 4,
      raciocinio: "Ao vivo, atraso pesa mais que a perda de um quadro.",
      enunciado:
        "As câmeras de um trecho transmitem imagens ao vivo para a central. Perder alguns quadros é aceitável, mas o atraso não é. O protocolo de transporte mais adequado é o",
      alternativas: [
        "TCP, pois reenvia cada quadro perdido sem gerar atraso",
        "ICMP, pois relata os erros e reenvia os quadros perdidos",
        "IP, pois garante a ordem de chegada dos quadros de vídeo",
        "UDP, pois não abre conexão nem confirma o recebimento",
        "TCP, pois não usa conexão e por isso é o mais rápido de todos",
      ],
      correta: 3,
      explicacao: "O UDP não abre conexão nem confirma a entrega. Perde confiabilidade e ganha rapidez.",
      explicacaoErradas:
        "“TCP, pois reenvia” traz justamente o atraso a evitar. “ICMP” só relata erros e fica na camada de rede. “IP” não garante ordem. “TCP, pois não usa conexão” descreve o UDP.",
      pegadinha: "Achar que o protocolo confiável é sempre o melhor. Em tempo real, ele atrasa.",
      conhecimento: "TCP: confiável. UDP: rápido e sem garantia.",
    },
    {
      topico: "Portas",
      subassunto: "Envio e recebimento de e-mail",
      dificuldade: 5,
      raciocinio: "Enviar é SMTP. Manter no servidor é IMAP.",
      enunciado:
        "Um agente configura um cliente de e-mail para enviar mensagens pela porta adotada no Brasil contra o spam e para ler as mensagens sem retirá-las do servidor. As portas padrão, nessa ordem, são",
      alternativas: ["25 e 110", "587 e 110", "143 e 587", "587 e 143", "443 e 143"],
      correta: 3,
      explicacao: "O envio usa SMTP, na porta 587. A leitura mantendo as mensagens no servidor usa IMAP, na porta 143.",
      explicacaoErradas:
        "“25 e 110” usa a porta antiga e o POP3. “587 e 110” acerta o envio, mas 110 é POP3. “143 e 587” inverte as duas. “443 e 143” usa HTTPS para enviar.",
      pegadinha: "Trocar POP3 por IMAP. Quem mantém a mensagem no servidor é o IMAP.",
      conhecimento: "POP3 baixa as mensagens. IMAP trabalha com elas no servidor.",
    },
    {
      topico: "Camada de rede",
      subassunto: "ARP e seus vizinhos",
      dificuldade: 4,
      raciocinio: "O computador tem o IP e quer o endereço físico.",
      enunciado:
        "Para entregar um pacote dentro da rede local, um computador sabe o IP do destino, mas precisa do endereço físico da placa de rede. O protocolo usado para isso é o",
      alternativas: ["RARP", "ARP", "ICMP", "DHCP", "DNS"],
      correta: 1,
      explicacao: "O ARP descobre o endereço MAC a partir do IP.",
      explicacaoErradas:
        "“RARP” faz o caminho inverso, do MAC para o IP. “ICMP” relata erros. “DHCP” entrega IP às máquinas. “DNS” traduz nomes em IP.",
      pegadinha: "Trocar ARP por RARP. O R indica o caminho reverso.",
      conhecimento: "ARP: IP para MAC. DNS: nome para IP.",
    },
    {
      topico: "Camadas e endereços",
      subassunto: "Unidade de dados por camada",
      dificuldade: 5,
      raciocinio: "Rede trabalha com IP. Enlace, com MAC. Transporte, com porta.",
      enunciado:
        "Quanto à unidade de dados e ao endereço usados em cada camada, a relação correta é",
      alternativas: [
        "enlace: segmento e endereço IP",
        "transporte: quadro e endereço MAC",
        "rede: datagrama e endereço IP",
        "física: datagrama e número de porta",
        "transporte: datagrama e endereço MAC",
      ],
      correta: 2,
      explicacao: "Na camada de rede, a unidade é o datagrama (pacote), e o endereço é o IP.",
      explicacaoErradas:
        "“enlace: segmento” erra: enlace usa quadro e MAC. “transporte: quadro” erra: transporte usa segmento e porta. “física” lida com bits, sem endereço. “transporte: datagrama” mistura duas camadas.",
      pegadinha: "Decorar só os nomes. Cada camada tem um par: unidade e endereço.",
      conhecimento: "Bits, quadros, datagramas e segmentos, de baixo para cima.",
    },
    {
      topico: "Serviços de rede",
      subassunto: "DHCP e DNS",
      dificuldade: 4,
      raciocinio: "Primeiro a máquina recebe o IP. Depois, o nome do site é traduzido.",
      enunciado:
        "Um notebook novo entra na rede do posto e recebe um IP sem configuração manual. Depois, o agente digita o nome de um site, que é traduzido para o IP do servidor. Esses serviços são, nessa ordem,",
      alternativas: [
        "DNS e DHCP, que atuam na camada de rede",
        "ARP e DNS, que atuam na camada de enlace",
        "DHCP e NAT, que traduzem os nomes dos sites",
        "NAT e DHCP, que distribuem os endereços IP",
        "DHCP e DNS, da camada de aplicação",
      ],
      correta: 4,
      explicacao: "O DHCP entrega o IP automaticamente. O DNS traduz o nome em IP. Os dois são da camada de aplicação.",
      explicacaoErradas:
        "“DNS e DHCP” inverte a ordem e erra a camada. “ARP e DNS” usa o ARP, que não entrega IP. “DHCP e NAT” erra: o NAT traduz endereços, não nomes. “NAT e DHCP” inverte os papéis.",
      pegadinha: "Trocar as funções. DHCP dá o endereço, e DNS traduz o nome.",
      conhecimento: "Sem DNS, seria preciso digitar o IP de cada site.",
    },
    {
      topico: "Equipamentos de rede",
      subassunto: "Hub e switch",
      dificuldade: 4,
      raciocinio: "O switch aprende em qual porta está cada MAC.",
      enunciado:
        "A troca do hub de um posto por um switch reduz o tráfego desnecessário na rede local porque o switch",
      alternativas: [
        "repete cada sinal para todas as portas, com maior potência",
        "traduz nomes de sites em endereços IP antes de transmitir",
        "envia cada quadro só à porta do destino, pelo endereço MAC",
        "cria redes sem fio para os computadores que estão no local",
        "atribui um endereço IP diferente a cada uma das suas portas",
      ],
      correta: 2,
      explicacao: "O switch lê o endereço MAC de destino e envia o quadro só à porta certa.",
      explicacaoErradas:
        "“repete cada sinal” descreve o hub. “traduz nomes” é função do DNS. “cria redes sem fio” é função do access point. “atribui um endereço IP” não é função do switch: quem entrega IP é o DHCP.",
      pegadinha: "Achar que hub e switch são iguais por terem a mesma aparência.",
      conhecimento: "Hub repete para todos. Switch encaminha ao destino.",
    },
  ],
};

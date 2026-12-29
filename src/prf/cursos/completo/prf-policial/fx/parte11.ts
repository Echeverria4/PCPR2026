// Arquivo gerado: não editar à mão (gerar_fx.py, fila do Gemini).
import type { QuestaoCurso } from "../../tipos";

export const FX_11: QuestaoCurso[] = [
 {
  "id": "mn-info-07-1-03",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "DNS",
  "dificuldade": 5,
  "raciocinio": "Pergunte: há nome para traduzir? Se a entrada já é o IP, o DNS não participa.",
  "enunciado": "Se o servidor DNS configurado em uma estação ficar indisponível, o usuário não conseguirá abrir o sítio desejado nem mesmo digitando diretamente no navegador o endereço IP do servidor web, pois toda conexão HTTP depende da prévia resolução de nome pelo serviço responsável por traduzir endereços léxicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O DNS só traduz nomes em endereços IP; ele existe porque decorar números seria impraticável. Quando o próprio IP é digitado, não há nome a traduzir, e o navegador conecta direto ao servidor. Sem DNS, cai o acesso por nome, mas o acesso pelo IP continua possível. A frase erra ao tornar a resolução obrigatória em todos os casos.",
  "pegadinha": "Confundir o serviço de tradução com a própria conexão ao servidor.",
  "conhecimento": "DNS traduz nome em IP; quem digita o IP dispensa a tradução.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-04",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "URL",
  "dificuldade": 5,
  "raciocinio": "Recorte a URL peça por peça e veja qual parte mudou.",
  "enunciado": "Na URL https://portal.exemplo.org:8443/consulta/autos.html?placa=AB12C34&pg=2#lista, a porta precisa constar do endereço por não ser a padrão do HTTPS, a query reúne dois pares chave=valor separados por &, o trecho após # é o fragmento, e a troca de autos.html por multas.html altera a URL sem alterar o domínio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A porta padrão do HTTPS é a 443 e pode ser omitida; qualquer outra, como 8443, tem de aparecer depois dos dois-pontos. A query começa em ? e separa os pares com &. O fragmento vem depois de #. O domínio é só o nome do servidor (portal.exemplo.org): mudar caminho ou recurso muda a URL, mas o domínio continua o mesmo.",
  "pegadinha": "Tratar URL e domínio como sinônimos ou achar que toda porta pode ser omitida.",
  "conhecimento": "URL = protocolo://domínio:porta/caminho/recurso?query#fragmento; domínio é só o servidor.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-05",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "Domínios .br",
  "dificuldade": 5,
  "raciocinio": "Confira as regras uma a uma: tamanho, letra obrigatória e hífen.",
  "enunciado": "No registro .br, o nome de domínio formado apenas por algarismos, como 1590.com.br, é aceito, desde que tenha de 2 a 26 caracteres, contados sem a categoria, e não comece nem termine com hífen, regra que vale também para os nomes com acento ou cedilha.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As regras do registro .br pedem de 2 a 26 caracteres sem contar a categoria, mas exigem também pelo menos uma letra: nome só com números é inválido. Além disso, não pode começar nem terminar com hífen, e acento e cedilha são aceitos. O limite de tamanho está certo; o erro está em aceitar nome só numérico.",
  "pegadinha": "Acertar o tamanho para esconder a exigência de letra.",
  "conhecimento": "Nome .br: 2 a 26 caracteres, ao menos uma letra, sem hífen nas pontas.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-06",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "HTTP: códigos de status",
  "dificuldade": 5,
  "raciocinio": "Olhe o primeiro dígito: ele decide a classe.",
  "enunciado": "A resposta HTTP 304 informa que a cópia guardada no cache do navegador continua válida, ao passo que a 301 indica que o recurso passou a outro endereço, e ambas pertencem à classe de redirecionamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os códigos 3XX são de redirecionamento. O 301 avisa que a página mudou de lugar de forma permanente. O 304 diz que o conteúdo não mudou e que o navegador pode usar a cópia que já tem em cache. Os dois começam com 3, por isso estão na mesma classe, ainda que o 304 não leve o usuário a outro endereço.",
  "pegadinha": "Supor que o 304 é erro por não trazer a página de novo.",
  "conhecimento": "1XX informação, 2XX sucesso, 3XX redirecionamento, 4XX cliente, 5XX servidor.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-07",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "HTTP: códigos de status",
  "dificuldade": 5,
  "raciocinio": "Pergunte de quem é a culpa: do pedido (4) ou de quem responde (5)?",
  "enunciado": "Quando um grande serviço on-line sai do ar por pane em seus próprios servidores, o navegador do usuário exibe, em regra, o código 403, que pertence à classe dos erros atribuídos ao servidor, diferentemente do código 404, que sinaliza recurso inexistente no endereço pedido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O 403 significa proibido e é da classe 4XX, a dos erros do lado do cliente, como pedir recurso sem permissão ou inexistente (404). Falha nos servidores do próprio serviço gera código da classe 5XX. A frase acerta a situação, mas troca a classe e o código.",
  "pegadinha": "Associar o 403 a pane do servidor porque o acesso falhou.",
  "conhecimento": "4XX = problema no pedido do cliente; 5XX = falha no servidor.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-08",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "HTTPS e certificado",
  "dificuldade": 5,
  "raciocinio": "Separe o que o certificado prova (identidade e sigilo do canal) do que não prova.",
  "enunciado": "O cadeado exibido ao lado de endereço iniciado por https:// indica que o certificado digital do servidor foi recebido e validado pelo navegador, o que não equivale a garantia absoluta de que o sítio seja confiável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O HTTPS acrescenta SSL/TLS ao HTTP, com criptografia, integridade e autenticação do servidor. O cadeado mostra que o certificado chegou, foi conferido e está válido. Isso prova a identidade técnica do servidor e protege o trajeto, mas não atesta a honestidade de quem mantém o sítio. Por isso o cadeado não é garantia absoluta.",
  "pegadinha": "Transformar o cadeado em garantia total de segurança.",
  "conhecimento": "Cadeado = certificado válido e canal cifrado; não é atestado de idoneidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-09",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "FTP",
  "dificuldade": 5,
  "raciocinio": "Pergunte quantos canais o FTP usa e o que passa por cada um.",
  "enunciado": "Para transferir arquivos entre a estação e o servidor, o FTP mantém uma única conexão TCP, na porta 21, pela qual trafegam alternadamente os comandos de controle, como listar, renomear e apagar pastas, e o conteúdo dos arquivos enviados ou baixados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O FTP abre duas conexões TCP: a de controle, na porta 21, para comandos como listar, renomear e apagar; e a de dados, na porta 20, para o conteúdo dos arquivos. Essa separação torna a transferência mais eficiente. A porta 21 está certa, mas só para o controle.",
  "pegadinha": "Citar a porta certa para esconder a segunda conexão.",
  "conhecimento": "FTP: 21 controle, 20 dados; duas conexões.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-10",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "Webmail",
  "dificuldade": 5,
  "raciocinio": "Pergunte qual programa o usuário abre: navegador (HTTP) ou cliente de e-mail (POP3 ou IMAP).",
  "enunciado": "O usuário que consulta a caixa postal pelo navegador, em serviço de webmail, comunica-se com o servidor por HTTP ou HTTPS, e não por IMAP, ainda que as mensagens permaneçam armazenadas no servidor do provedor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O navegador não fala IMAP nem POP3: o webmail é uma página web, acessada por HTTP ou HTTPS. Do lado do provedor, as mensagens continuam guardadas no servidor, como no IMAP, o que permite abrir a caixa de qualquer aparelho. O que muda é o protocolo entre o usuário e o servidor web.",
  "pegadinha": "Concluir que é IMAP só porque as mensagens ficam no servidor.",
  "conhecimento": "Webmail = HTTP ou HTTPS; IMAP e POP3 são de programas de e-mail.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-11",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "SMTP",
  "dificuldade": 5,
  "raciocinio": "Localize o trecho: entre servidores (SMTP) ou do servidor ao usuário (POP3 ou IMAP)?",
  "enunciado": "No trajeto de uma mensagem do servidor de correio do remetente até o servidor do destinatário, o SMTP atua apenas na saída, cabendo ao POP3 ou ao IMAP receber a mensagem no servidor de destino.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Entre servidores, o SMTP faz as duas pontas: o servidor de origem envia e o de destino recebe pelo próprio SMTP. POP3 e IMAP entram só depois, quando o destinatário, com seu programa, busca a mensagem na caixa postal. Logo, eles não fazem a recepção entre servidores.",
  "pegadinha": "Aplicar ao trecho entre servidores a regra de que POP3 e IMAP recebem.",
  "conhecimento": "SMTP: cliente→servidor e servidor→servidor; POP3 e IMAP: caixa→usuário.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-12",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "NAT e IP privado",
  "dificuldade": 5,
  "raciocinio": "Pergunte em que rede o endereço vale: só na local ou na internet?",
  "enunciado": "Duas estações situadas em redes domésticas distintas, ambas com o endereço privado 192.168.0.10, podem navegar ao mesmo tempo na internet sem conflito, pois o NAT de cada roteador substitui esse endereço pelo IP público do próprio roteador e guarda uma tabela para devolver as respostas à máquina certa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O IP privado vale só dentro da rede local e não circula na internet; por isso o mesmo número pode se repetir em redes diferentes. O NAT troca o endereço privado pelo IP público do roteador no cabeçalho e registra a correspondência; na volta, consulta a tabela e entrega à estação. Na internet, aparecem dois IPs públicos distintos.",
  "pegadinha": "Achar que dois IPs iguais sempre geram conflito, mesmo em redes separadas.",
  "conhecimento": "IP privado repete-se entre redes; na internet só circula o público, via NAT.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-13",
  "materia": "info",
  "aula": "info-02",
  "topico": "Internet: endereços, domínios e serviços",
  "subassunto": "IPv6",
  "dificuldade": 5,
  "raciocinio": "Conte quantas vezes aparece o :: e veja se o total de grupos ainda pode ser recuperado.",
  "enunciado": "O endereço IPv6 2001:0DB8:0000:0000:0008:0000:0000:0417 pode ser abreviado como 2001:DB8::8::417, com a supressão dos zeros à esquerda e a substituição das duas sequências de grupos zerados por dois-pontos duplos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os zeros à esquerda podem sair, mas o :: só pode aparecer uma vez no endereço; com dois, não se sabe quantos grupos zerados há em cada trecho. Formas válidas seriam 2001:DB8::8:0:0:417 ou 2001:DB8:0:0:8::417. A primeira parte da regra está certa; o erro está no uso duplo do ::.",
  "pegadinha": "Aplicar corretamente a primeira regra para esconder a violação da segunda.",
  "conhecimento": "IPv6: corta zeros à esquerda à vontade; :: só uma vez.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-14",
  "materia": "info",
  "aula": "info-03",
  "topico": "Intranet, extranet e VPN",
  "subassunto": "Tipos de VPN",
  "dificuldade": 5,
  "raciocinio": "Pergunte o que está em cada ponta do túnel: um aparelho ou uma rede?",
  "enunciado": "Na VPN do tipo client-to-site, o canal criptografado estabelece-se entre dois gateways, um em cada extremidade do trajeto pela internet, razão pela qual essa modalidade também é denominada roteador a roteador ou gateway a gateway.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Canal entre dois gateways, chamado gateway a gateway ou roteador a roteador, é a VPN site-to-site, que liga duas redes inteiras, como duas unidades. A client-to-site, ou de acesso remoto, liga um único aparelho a uma rede remota, como o servidor que usa o programa de VPN no notebook. A frase descreve o tipo vizinho.",
  "pegadinha": "Trocar a descrição de um tipo de VPN pela do outro.",
  "conhecimento": "Client-to-site: aparelho com rede; site-to-site: rede com rede.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-07-1-15",
  "materia": "info",
  "aula": "info-03",
  "topico": "Intranet, extranet e VPN",
  "subassunto": "VPN: funcionamento",
  "dificuldade": 5,
  "raciocinio": "Siga o pacote: cifra, encapsula, viaja, desencapsula, decifra.",
  "enunciado": "Na VPN, o pacote é criptografado e encapsulado com um cabeçalho adicional antes de atravessar a internet, sendo desencapsulado e descriptografado no destino, e a rede é chamada virtual porque se apoia em infraestrutura pública, e não em enlaces próprios.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O passo a passo é: criptografar (o pacote fica ilegível se interceptado), encapsular (ganha cabeçalho extra), atravessar a internet e, no destino, desencapsular e descriptografar. O termo virtual vem de o túnel ser lógico, montado sobre a rede pública. O caminho é público, mas o conteúdo segue protegido.",
  "pegadinha": "Achar que virtual significa sem criptografia ou que a VPN usa linha dedicada.",
  "conhecimento": "VPN = túnel lógico cifrado sobre a internet; virtual porque não usa cabo próprio.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-13-1-01",
  "materia": "info",
  "aula": "info-13",
  "topico": "Antivírus e proteção do computador",
  "subassunto": "Dois antimalwares ao mesmo tempo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se os dois ficam ativos em tempo real; se ficam, há conflito, lentidão e desacordo, e a segurança cai.",
  "enunciado": "Para reforçar a proteção de uma estação que trata dados sigilosos, um técnico instalou um segundo antimalware com proteção residente, ao lado do primeiro; o procedimento eleva a segurança, pois bases diferentes cobrem as lacunas uma da outra e reduzem os falsos negativos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Dois antimalwares residentes juntos diminuem a segurança: brigam pelos mesmos arquivos (conflito), varrem tudo em tempo real ao mesmo tempo (concorrência), discordam entre si e geram falsos positivos e negativos (desacordo) e gastam mais memória e processador. Para uma segunda opinião, usa-se uma ferramenta sob demanda, acionada de forma pontual e manual.",
  "pegadinha": "A ideia de que duas bases somam proteção parece lógica, mas o desacordo entre elas aumenta justamente os falsos negativos e positivos.",
  "conhecimento": "Um antimalware residente só; o segundo, se houver, roda sob demanda.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-13-1-02",
  "materia": "info",
  "aula": "info-13",
  "topico": "Antivírus e proteção do computador",
  "subassunto": "Interceptação de comportamento",
  "dificuldade": 5,
  "raciocinio": "Identifique o que dispara o bloqueio: se é a ação suspeita em curso, e não o nome do arquivo, trata-se de interceptação.",
  "enunciado": "Um programa ausente de qualquer base de assinaturas começa a cifrar dezenas de arquivos do usuário em poucos segundos; uma proteção que vigia em tempo real chamadas sensíveis ao sistema pode interromper o processo mesmo sem reconhecer o programa, ao custo de mais recursos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A proteção de terceira geração não depende de saber quem é o programa: intercepta em tempo real ações suspeitas, como cifrar muitos arquivos de uma vez, e barra o processo pelo que ele faz. É útil contra ameaças novas, como o sequestro de dados, mas pesa mais no sistema e pode acusar falsos positivos.",
  "pegadinha": "O fato de o programa não estar em nenhuma base induz a pensar que nada o detecta, mas a vigilância de ações não precisa de assinatura.",
  "conhecimento": "Assinatura reconhece o conhecido; interceptação barra pelo comportamento, mesmo o desconhecido.",
  "origem": "inedita"
 },
 {
  "id": "mn-info-13-1-03",
  "materia": "info",
  "aula": "info-13",
  "topico": "Firewall e redes seguras",
  "subassunto": "NGFW e inspeção profunda",
  "dificuldade": 5,
  "raciocinio": "Separe as duas partes: ver o conteúdo explica barrar ataque em porta aberta; ser equipamento de rede explica não substituir o antivírus local.",
  "enunciado": "Um firewall de próxima geração pode barrar um ataque que chega por uma porta liberada, pois analisa o conteúdo do tráfego e reconhece o aplicativo em uso mesmo em conexão segura; ainda assim, não dispensa o antivírus instalado em cada máquina da rede.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O NGFW vai além de porta e protocolo: faz inspeção profunda do conteúdo, controla aplicações, previne intrusões e usa bases atualizadas de ameaças. Por isso pega ataque escondido em porta permitida. Mesmo trazendo antimalware voltado para a rede, ele complementa, e não substitui, o antivírus de cada estação.",
  "pegadinha": "A ressalva final parece contradizer a força do NGFW, mas é exatamente a regra: ele complementa a proteção das máquinas.",
  "conhecimento": "NGFW inspeciona conteúdo e aplicação; o antivírus da estação continua necessário.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-01",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Crimes contra a administração da Justiça e as finanças públicas",
  "subassunto": "Evasão mediante violência",
  "dificuldade": 5,
  "raciocinio": "Pergunte contra quem a violência foi dirigida.",
  "enunciado": "O preso que, durante a madrugada, serra as grades da cela e foge sem encostar em ninguém comete o crime de evasão mediante violência, pois o tipo alcança a violência empregada contra coisa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 352 pune o preso que se evade ou tenta evadir-se usando violência contra a pessoa. A violência contra coisa, como serrar grades ou arrombar a porta, não basta. A fuga sem violência contra pessoa não é crime para o preso, que pode responder pelo dano e sofrer sanção disciplinar.",
  "pegadinha": "O estrago na cela parece ser a violência exigida pelo tipo.",
  "conhecimento": "Evasão (art. 352): só com violência contra a pessoa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-02",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Crimes contra a administração da Justiça e as finanças públicas",
  "subassunto": "Coação no curso do processo",
  "dificuldade": 5,
  "raciocinio": "Veja o tipo de processo: dignidade sexual atrai o aumento.",
  "enunciado": "O irmão do réu que ameaça gravemente a vítima de estupro para que ela mude a versão em juízo comete coação no curso do processo, com a pena aumentada de um terço até a metade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 344 pune o uso de violência ou grave ameaça contra autoridade, parte ou qualquer pessoa que atua no processo, para favorecer interesse próprio ou alheio. É crime comum: não precisa ser o réu. O parágrafo único, incluído em 2021, aumenta a pena de 1/3 até a metade quando o processo envolve crime contra a dignidade sexual.",
  "pegadinha": "Achar que só o próprio réu pode cometer o crime.",
  "conhecimento": "Coação no processo: crime comum; aumento de 1/3 até a metade em processo de crime contra a dignidade sexual.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-03",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Crimes contra a administração da Justiça e as finanças públicas",
  "subassunto": "Patrocínio infiel",
  "dificuldade": 5,
  "raciocinio": "Pergunte se houve traição consciente ou só falha.",
  "enunciado": "O advogado que, por esquecimento, perde o prazo do recurso e causa a derrota do cliente comete patrocínio infiel, crime que, na forma do caput, é material e exige prejuízo ao cliente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 355 exige que o advogado traia o dever profissional, de forma dolosa, prejudicando interesse que lhe foi confiado. Não há modalidade culposa: o descuido ou a negligência pode gerar responsabilidade civil e disciplinar, mas não o crime. A segunda parte é correta: o caput é material e exige prejuízo.",
  "pegadinha": "A parte correta sobre o prejuízo esconde a falta de dolo no caso.",
  "conhecimento": "Patrocínio infiel: só doloso; mero descuido do advogado não é crime.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-04",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Crimes contra a administração da Justiça e as finanças públicas",
  "subassunto": "Cancelamento de restos a pagar",
  "dificuldade": 5,
  "raciocinio": "Some as três exigências: omissão, tentativa e pena máxima.",
  "enunciado": "Deixar de ordenar o cancelamento de restos a pagar inscritos acima do limite legal é crime omissivo próprio, que não admite tentativa e, pela pena máxima, é de menor potencial ofensivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 359-F pune quem deixa de ordenar, autorizar ou promover o cancelamento de restos a pagar inscritos em valor superior ao permitido em lei. A pena é de detenção de 6 meses a 2 anos, o que o torna infração de menor potencial ofensivo. Por ser omissivo puro, consuma-se ao fim do prazo e não admite tentativa.",
  "pegadinha": "Supor que todo crime contra as finanças públicas é grave demais para o juizado.",
  "conhecimento": "Art. 359-F: omissivo puro, sem tentativa, pena máxima de 2 anos.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-05",
  "materia": "penal",
  "aula": "penal-13",
  "topico": "Crimes em licitações e contratos",
  "subassunto": "Aprovação de contas",
  "dificuldade": 5,
  "raciocinio": "Lembre a independência entre a esfera de contas e a penal.",
  "enunciado": "A aprovação, pelo tribunal de contas, das contas do gestor que contratou diretamente fora das hipóteses legais não impede a ação penal pelo crime de contratação direta ilegal, que é pública incondicionada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As esferas são independentes: a decisão do tribunal de contas, órgão administrativo de controle, não vincula o juízo criminal. Por isso, a aprovação das contas não afasta, por si só, o crime do art. 337-E. Todos os crimes em licitações e contratos do Código Penal são de ação penal pública incondicionada.",
  "pegadinha": "A aprovação pelo órgão de controle parece provar a regularidade da contratação.",
  "conhecimento": "Contas aprovadas não afastam o crime; a ação penal é pública incondicionada.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-06",
  "materia": "penal",
  "aula": "penal-13",
  "topico": "Crimes em licitações e contratos",
  "subassunto": "Suspensão condicional do processo",
  "dificuldade": 5,
  "raciocinio": "Confira a pena mínima de cada crime citado.",
  "enunciado": "O servidor denunciado por modificação irregular do contrato em favor do contratado pode receber proposta de suspensão condicional do processo, assim como o acusado de perturbação de processo licitatório.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A suspensão condicional do processo cabe quando a pena mínima é de até 1 ano. A perturbação de processo licitatório (art. 337-I) tem pena mínima de 6 meses e admite o benefício. A modificação ou o pagamento irregular em contrato (art. 337-H) tem reclusão de 4 a 8 anos, pena mínima que impede a suspensão.",
  "pegadinha": "A segunda parte verdadeira dá credibilidade à primeira.",
  "conhecimento": "Suspensão do processo: pena mínima de até 1 ano. Art. 337-H (mínimo de 4 anos) fica de fora.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-07",
  "materia": "penal",
  "aula": "penal-13",
  "topico": "Crimes em licitações e contratos",
  "subassunto": "Projetista e benefício",
  "dificuldade": 5,
  "raciocinio": "Leia o § 2º: com o fim de obter, não depois de obter.",
  "enunciado": "O projetista que omite condição de contorno relevante no projeto básico, para frustrar o caráter competitivo, só responde pelo crime se obtiver o benefício visado, caso em que a pena é aplicada em dobro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 337-O é crime formal: consuma-se com a omissão ou a alteração dos dados, sem depender do resultado. O § 2º manda aplicar a pena em dobro quando o crime é praticado com o fim de obter benefício, direto ou indireto, próprio ou de outrem. Basta a finalidade; não se exige que o benefício seja alcançado.",
  "pegadinha": "A ligação entre benefício e aumento faz supor que o resultado é exigido.",
  "conhecimento": "Projetista (art. 337-O): formal; pena em dobro pela finalidade de benefício, mesmo sem obtê-lo.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-1-08",
  "materia": "penal",
  "aula": "penal-13",
  "topico": "Crimes em licitações e contratos",
  "subassunto": "Lei penal no tempo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a conduta continua prevista em outro tipo e qual pena é melhor ao réu.",
  "enunciado": "A contratação direta fora das hipóteses legais praticada antes da Lei 14.133/2021 continua punível após a revogação do antigo crime da Lei 8.666/1993, mas com a pena da lei anterior, por ser mais branda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Houve continuidade normativo-típica: o art. 337-E do CP sucedeu o antigo art. 89 da Lei 8.666/1993, e a conduta não deixou de ser crime, o que afasta a abolitio criminis. Como a pena nova (reclusão de 4 a 8 anos) é mais grave que a antiga (detenção de 3 a 5 anos), ela não retroage aos fatos anteriores.",
  "pegadinha": "A revogação do artigo antigo sugere abolitio criminis.",
  "conhecimento": "Contratação direta ilegal: continuidade normativo-típica; a pena nova, mais grave, não retroage.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-12-2-01",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Crimes contra a administração da Justiça e as finanças públicas",
  "subassunto": "Motim de presos",
  "dificuldade": 5,
  "raciocinio": "Ver quem pode cometer o crime, se exige resultado e o que acontece com a violência empregada.",
  "enunciado": "O motim de presos só pode ser praticado por pessoas presas, em grupo, e exige a efetiva perturbação da ordem ou da disciplina da prisão; se houver violência, a pena a ela correspondente se soma à do motim.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 354 do Código Penal, os presos se amotinam e perturbam a ordem ou a disciplina da prisão: só presos podem cometer, em concurso de várias pessoas, e o crime é material. A pena é de detenção de seis meses a dois anos, além da pena correspondente à violência.",
  "pegadinha": "Achar que o simples ajuste entre os presos, sem perturbar a ordem da prisão, já consuma o motim.",
  "conhecimento": "Motim: crime próprio de presos, coletivo, material e com soma da pena da violência.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Crimes de perigo, omissão de socorro, maus-tratos e rixa",
  "subassunto": "Omissão de socorro no trânsito",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o omitente estava envolvido no sinistro; se sim, a lei especial cobra dele o socorro mesmo que outro o preste.",
  "enunciado": "O condutor que, sem culpa, se envolve em sinistro de trânsito e se afasta sem socorrer a vítima não pratica crime se a omissão for suprida por terceiros que prestam o socorro logo em seguida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O condutor envolvido no sinistro sem culpa não responde pelo art. 135 do CP, mas pelo art. 304 do CTB, norma especial. O parágrafo único desse artigo diz que o crime existe ainda que a omissão seja suprida por terceiros, ou que a vítima tenha morte instantânea ou ferimentos leves. O socorro alheio, portanto, não apaga o dever do envolvido.",
  "pegadinha": "O socorro prestado por outra pessoa parece tornar a omissão irrelevante.",
  "conhecimento": "Envolvido sem culpa que não socorre: art. 304 do CTB, mesmo com socorro prestado por terceiros.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-02",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Incêndio em coisa própria",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem ficou em risco; se ninguém além do próprio dono, procure outro crime.",
  "enunciado": "O comerciante que ateia fogo à própria loja, isolada em área rural e sem expor pessoas ou bens alheios a risco, para receber o seguro, não pratica incêndio, mas pode responder por fraude para recebimento de seguro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O incêndio do art. 250 é crime de perigo concreto: exige que o fogo exponha a perigo a vida, a integridade física ou o patrimônio de outrem. Sem esse perigo comum, queimar coisa própria não é incêndio. Resta o art. 171, § 2º, V, que pune quem destrói coisa própria para obter indenização ou valor de seguro.",
  "pegadinha": "Ver fogo e pensar logo no art. 250, sem checar o perigo a terceiros.",
  "conhecimento": "Fogo sem perigo comum não é incêndio. Destruir coisa própria pelo seguro é fraude do art. 171, § 2º, V.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-03",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Explosivo e Estatuto do Desarmamento",
  "dificuldade": 5,
  "raciocinio": "Veja o objeto: artefato explosivo vai para a lei especial; gás tóxico fica no CP.",
  "enunciado": "Possuir artefato explosivo sem autorização configura crime do Estatuto do Desarmamento, e não o art. 253 do CP, que continua aplicável, por exemplo, a quem transporta gás tóxico ou asfixiante sem licença.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 10.826/03 pune quem possui, detém, fabrica ou emprega artefato explosivo ou incendiário sem autorização. Por ser norma posterior e especial, ela afastou o art. 253 do CP nesse ponto. O art. 253 segue válido para o que a lei especial não alcança, como o gás tóxico ou asfixiante e o material destinado à sua fabricação.",
  "pegadinha": "Achar que o art. 253 foi todo revogado ou que ainda cobre o artefato explosivo.",
  "conhecimento": "Artefato explosivo sem autorização: Estatuto do Desarmamento. Gás tóxico ou asfixiante: art. 253 do CP.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-04",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Epidemia e crimes hediondos",
  "dificuldade": 5,
  "raciocinio": "Localize o parágrafo citado pela lei: o § 1º é doloso; a culpa está no § 2º.",
  "enunciado": "A epidemia culposa com resultado morte é crime hediondo, porque a Lei 8.072/90 inclui a epidemia com resultado morte no rol sem fazer distinção entre a forma dolosa e a forma culposa do delito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei de crimes hediondos menciona a epidemia com resultado morte do art. 267, § 1º, que é a forma dolosa com a pena em dobro. A forma culposa com morte está no § 2º, com detenção de 2 a 4 anos, e fica fora do rol. Não há crime hediondo culposo no sistema: o rol só traz figuras dolosas.",
  "pegadinha": "A expressão com resultado morte parece abranger as duas formas.",
  "conhecimento": "Hediondo: só a epidemia dolosa com morte (art. 267, § 1º). A culposa com morte não entra.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-05",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Falsificação de alimento",
  "dificuldade": 5,
  "raciocinio": "Procure no tipo as duas saídas: nocividade ou perda de valor nutritivo.",
  "enunciado": "O comerciante que acrescenta água ao leite que vende, reduzindo-lhe o valor nutritivo sem torná-lo nocivo à saúde, pratica falsificação de substância alimentícia, crime contra a saúde pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 272 pune quem corrompe, adultera, falsifica ou altera alimento destinado a consumo, tornando-o nocivo à saúde ou reduzindo-lhe o valor nutritivo. As duas hipóteses são alternativas: basta a perda de valor nutritivo, ainda que o produto não faça mal. A pena é de reclusão de 4 a 8 anos e multa.",
  "pegadinha": "Pensar que só há crime contra a saúde quando o alimento faz mal.",
  "conhecimento": "Art. 272: alimento nocivo OU com valor nutritivo reduzido. Um dos dois basta.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-06",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Medicamento sem registro",
  "dificuldade": 5,
  "raciocinio": "Lembre que o STF fez valer a pena antiga do próprio art. 273, sem buscar outra lei.",
  "enunciado": "Para o STF, a quem importa medicamento sem registro no órgão sanitário aplica-se a pena do tráfico de drogas, afastada a reclusão de 10 a 15 anos do art. 273 por violar a proporcionalidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF declarou inconstitucional a pena de 10 a 15 anos para a importação de medicamento sem registro (art. 273, § 1º-B, I), por ser desproporcional. Em vez dela, mandou aplicar o preceito secundário original do art. 273, reclusão de 1 a 3 anos e multa. A pena do tráfico chegou a ser usada por alguns julgados, mas não foi a solução adotada.",
  "pegadinha": "A pena do tráfico já foi usada por alguns julgados e parece solução razoável.",
  "conhecimento": "Importar remédio sem registro: pena original do art. 273, de 1 a 3 anos, e não a do tráfico.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-07",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Infração de medida sanitária",
  "dificuldade": 5,
  "raciocinio": "Veja se o tipo pede resultado; aqui basta descumprir a ordem sanitária.",
  "enunciado": "A enfermeira que, durante surto de doença contagiosa, descumpre isolamento determinado pelo poder público responde pelo art. 268 com aumento de um terço, ainda que ninguém seja contaminado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A infração de medida sanitária preventiva é crime de perigo abstrato: consuma com o descumprimento da determinação, sem prova de contágio. O parágrafo único aumenta a pena de um terço se o agente é funcionário da saúde pública ou exerce a profissão de médico, farmacêutico, dentista ou enfermeiro.",
  "pegadinha": "A ausência de contaminação parece afastar o crime.",
  "conhecimento": "Art. 268: perigo abstrato; aumento de 1/3 para funcionário da saúde, médico, farmacêutico, dentista ou enfermeiro.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-08",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Desabamento culposo",
  "dificuldade": 5,
  "raciocinio": "Procure o parágrafo de culpa; no perigo comum, só os arts. 253, 255 e 257 não têm forma culposa.",
  "enunciado": "O desabamento de prédio causado por imperícia do engenheiro responsável, expondo vizinhos a perigo concreto, é fato atípico, pois o crime de desabamento ou desmoronamento só é punido na forma dolosa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 256 pune quem causa desabamento ou desmoronamento, expondo a perigo a vida, a integridade física ou o patrimônio de outrem. O parágrafo único prevê a forma culposa, com detenção de 6 meses a 1 ano. A imperícia do profissional é modalidade de culpa e, havendo perigo concreto, o crime existe.",
  "pegadinha": "Supor que todo crime de perigo comum exige dolo.",
  "conhecimento": "Desabamento admite culpa (art. 256, parágrafo único), desde que haja perigo concreto.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-09",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crimes de perigo comum e contra a saúde pública",
  "subassunto": "Exercício ilegal da medicina",
  "dificuldade": 5,
  "raciocinio": "Leia a expressão ainda que a título gratuito no tipo.",
  "enunciado": "Quem, sem habilitação legal, atende pacientes com habitualidade como se fosse médico só pratica exercício ilegal da medicina se cobrar pelos atendimentos, pois o fim de lucro integra o tipo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 282 pune quem exerce a profissão de médico, médico veterinário, dentista ou farmacêutico sem autorização legal, ainda que a título gratuito. O fim de lucro não é elementar: apenas acrescenta a pena de multa. Exige-se a habitualidade, porque exercer indica repetição; um atendimento isolado não basta.",
  "pegadinha": "Associar exercício profissional à cobrança.",
  "conhecimento": "Art. 282: crime mesmo gratuito; o lucro só soma multa. Exige habitualidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-10",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Incitação genérica",
  "dificuldade": 5,
  "raciocinio": "Pergunte qual crime foi estimulado; se não há resposta, falta elementar.",
  "enunciado": "O orador que, em ato público, conclama a plateia a desobedecer às leis de forma genérica, sem apontar fato criminoso determinado, não pratica incitação ao crime, que exige estímulo a crime certo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 286 pune incitar, publicamente, a prática de crime. A incitação deve apontar crime determinado, ou crimes determinados; estímulo vago a desrespeitar a ordem jurídica não basta. Também não há o delito se o estímulo é à prática de contravenção ou de mero ato imoral. A pena é de detenção de 3 a 6 meses, ou multa.",
  "pegadinha": "O tom agressivo do discurso faz parecer que qualquer conclamação basta.",
  "conhecimento": "Incitação exige publicidade e crime determinado.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-11",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Incitação e instigação",
  "dificuldade": 5,
  "raciocinio": "Veja o público: pessoa certa em conversa reservada afasta o art. 286.",
  "enunciado": "O agente que, em conversa reservada, instiga um amigo a furtar um veículo pratica o crime de incitação ao crime, ainda que o amigo desista da ideia e o furto não chegue a ser tentado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A incitação do art. 286 exige publicidade: o estímulo deve chegar a número indeterminado de pessoas. A instigação dirigida a pessoa certa, em particular, é participação moral no crime visado e, pelo art. 31 do CP, não é punível se o crime não chega, ao menos, a ser tentado.",
  "pegadinha": "Os verbos incitar e instigar parecem sinônimos.",
  "conhecimento": "Incitação: pública. Instigação particular: participação, punível só se o crime for ao menos tentado.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-12",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Animosidade nas Forças Armadas",
  "dificuldade": 5,
  "raciocinio": "Note a expressão na mesma pena incorre: é equiparação.",
  "enunciado": "Incitar, publicamente, animosidade das Forças Armadas contra os poderes constitucionais sujeita o agente à mesma pena da incitação ao crime, por se tratar de forma equiparada prevista no próprio art. 286.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O parágrafo único do art. 286, incluído em 2021, diz que incorre na mesma pena quem incita, publicamente, animosidade entre as Forças Armadas, ou delas contra os poderes constitucionais, as instituições civis ou a sociedade. Não é qualificadora nem causa de aumento: a pena é a mesma do caput.",
  "pegadinha": "Imaginar que o tema militar torna a pena maior.",
  "conhecimento": "Art. 286, parágrafo único: animosidade nas Forças Armadas; mesma pena do caput.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-13",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Incitação ao genocídio",
  "dificuldade": 5,
  "raciocinio": "Antes do tipo geral, procure se há incitação prevista em lei especial.",
  "enunciado": "Quem incita, direta e publicamente, a prática de genocídio contra grupo étnico responde pelo art. 286 do CP, pois a incitação de qualquer crime, inclusive o genocídio, se ajusta a esse tipo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A incitação direta e pública ao genocídio tem tipo próprio no art. 3º da Lei 2.889/56, punida com metade das penas do genocídio. Pela especialidade, essa lei prevalece sobre o art. 286. O mesmo raciocínio afasta o CP quando há tipo especial, como a incitação à discriminação na lei de racismo.",
  "pegadinha": "A redação ampla do art. 286, que fala em crime sem restrição, sugere que tudo cabe nele.",
  "conhecimento": "Incitar genocídio: Lei 2.889/56, art. 3º. A lei especial afasta o art. 286.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-14",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Apologia e incitação",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o agente elogia o passado ou chama para o futuro.",
  "enunciado": "Exaltar publicamente, em rede social, a coragem do autor de um roubo já praticado configura apologia de autor de crime, e não incitação, porque o estímulo à repetição da conduta é apenas indireto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 287 pune fazer, publicamente, apologia de fato criminoso ou de autor de crime, com detenção de 3 a 6 meses, ou multa. A apologia é o elogio de algo já ocorrido, que estimula a prática de forma indireta. A incitação do art. 286 é estímulo direto a crime futuro. O elogio precisa ligar-se ao crime; louvar outra qualidade do autor não basta.",
  "pegadinha": "Os dois tipos são vizinhos e têm a mesma pena.",
  "conhecimento": "Incitação: estímulo direto a crime futuro. Apologia: elogio de crime ou autor, estímulo indireto.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-15",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Marcha pela legalização",
  "dificuldade": 5,
  "raciocinio": "Separe debate sobre a lei, que é livre, de exaltação de crime cometido.",
  "enunciado": "Para o STF, a marcha pública em defesa da descriminalização do uso de determinada droga configura apologia de fato criminoso, porque exalta conduta que a lei ainda tipifica como crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No julgamento da ADPF 187, o STF deu ao art. 287 interpretação conforme a Constituição para excluir as manifestações públicas em favor da legalização de drogas. Defender a mudança da lei é exercício das liberdades de reunião e de expressão, e não elogio ao crime. A decisão não autoriza o uso de drogas durante o evento.",
  "pegadinha": "Confundir defesa de mudança da lei com elogio do crime.",
  "conhecimento": "Defender a legalização de droga não é apologia (ADPF 187).",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-16",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Associação e concurso de pessoas",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o grupo duraria além do crime planejado.",
  "enunciado": "Três pessoas que se reúnem uma única vez para planejar e executar um roubo específico não formam associação criminosa: há só concurso de pessoas no roubo, por faltar estabilidade e permanência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 288 pune a associação de 3 ou mais pessoas para o fim específico de cometer crimes, com reclusão de 1 a 3 anos. Exige vínculo estável e permanente, voltado a crimes indeterminados. A união ocasional para um crime certo é apenas concurso de agentes no crime praticado, sem crime autônomo de associação.",
  "pegadinha": "O número mínimo de três parece bastar.",
  "conhecimento": "Associação: estável, permanente, para crimes. União para um só crime: concurso de pessoas.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-17",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Consumação da associação",
  "dificuldade": 5,
  "raciocinio": "Lembre que a lei pode punir a preparação como crime próprio; o art. 288 é um desses casos.",
  "enunciado": "A associação criminosa só se consuma quando o grupo pratica o primeiro dos crimes visados, pois antes disso há apenas ato preparatório, que o direito penal, em regra, não pune.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A associação criminosa é crime formal e autônomo: consuma no momento em que se forma o vínculo estável entre os integrantes, ainda que nenhum crime visado seja praticado. É exceção legal à impunidade dos atos preparatórios. Se os crimes forem cometidos, há concurso material entre eles e o art. 288.",
  "pegadinha": "A regra de que preparação não se pune parece valer aqui.",
  "conhecimento": "Art. 288 consuma com a união estável, sem precisar de crime-fim. Crimes praticados somam-se em concurso material.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-18",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Morte de integrante",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o fato da associação continua provado; a morte não o desfaz.",
  "enunciado": "Se um dos três integrantes de associação criminosa morre antes da sentença, os outros dois podem ser condenados pelo art. 288, porque a extinção da punibilidade de um não desfaz o número mínimo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O número mínimo é exigido no momento da formação do grupo. A morte posterior de um integrante extingue só a punibilidade dele, mas não apaga o fato de que três pessoas se associaram. Situação diferente é a absolvição que nega a participação de um deles: aí o grupo deixa de ter três membros provados.",
  "pegadinha": "A redução a dois réus parece derrubar o mínimo legal.",
  "conhecimento": "Extinção da punibilidade de um integrante não afasta o crime dos demais.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-19",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Absolvição de integrante",
  "dificuldade": 5,
  "raciocinio": "Conte os associados que sobram depois da sentença.",
  "enunciado": "Absolvido um dos três denunciados por associação criminosa por não integrar o grupo, sem notícia de outro membro, os dois restantes podem ser condenados pelo art. 288 se provada a estabilidade do vínculo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Se a absolvição reconhece que um dos três não integrava o grupo, e não há notícia de outro membro, restam só duas pessoas associadas, número inferior ao mínimo legal. O fato fica atípico para os demais. Diferente é a morte de um dos integrantes ou a falta de identificação de algum deles, que não afastam o crime.",
  "pegadinha": "A estabilidade provada faz esquecer o número mínimo.",
  "conhecimento": "Absolvição que deixa menos de três associados provados afasta o art. 288 para todos.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-20",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Associação e organização criminosa",
  "dificuldade": 5,
  "raciocinio": "Compare os requisitos do art. 288 com os da Lei 12.850.",
  "enunciado": "A associação criminosa dispensa que todos os integrantes se conheçam pessoalmente e que haja hierarquia ou divisão de tarefas, requisitos que a lei exige apenas da organização criminosa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 288 exige só a união estável de 3 ou mais pessoas para cometer crimes. Os membros não precisam se conhecer nem se reunir no mesmo lugar, e a lei não pede hierarquia. A Lei 12.850/13, ao definir organização criminosa, exige associação de 4 ou mais pessoas estruturalmente ordenada e com divisão de tarefas.",
  "pegadinha": "Imaginar que todo grupo criminoso precisa de chefe e de contato entre todos.",
  "conhecimento": "Associação: 3 ou mais, estável, sem estrutura exigida. Organização criminosa: 4 ou mais, ordenada, com divisão de tarefas.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-21",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Grupo para contravenção",
  "dificuldade": 5,
  "raciocinio": "Leia o fim do grupo: crime ou contravenção?",
  "enunciado": "Quatro pessoas que se unem de forma estável e permanente para explorar o jogo do bicho praticam associação criminosa, já que o art. 288 alcança grupos voltados a qualquer infração penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 288 fala em fim específico de cometer crimes. O jogo do bicho é contravenção penal, e a associação para contravenções não se ajusta ao tipo; usar o art. 288 seria analogia contra o réu. A organização criminosa da Lei 12.850, por sua vez, fala em infrações penais, mas exige pena máxima superior a 4 anos ou caráter transnacional.",
  "pegadinha": "A expressão infração penal, usada na Lei 12.850, contamina a leitura do art. 288.",
  "conhecimento": "Art. 288: só crimes. Grupo para contravenção não é associação criminosa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-22",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Associação para o tráfico",
  "dificuldade": 5,
  "raciocinio": "Procure a lei específica do crime-fim antes de ir ao art. 288.",
  "enunciado": "Três pessoas associadas de forma estável para praticar tráfico de drogas respondem pelo art. 288 do CP com a pena maior prevista no art. 8º da Lei 8.072/90 para associação voltada a crimes hediondos e equiparados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A associação para o tráfico tem tipo próprio no art. 35 da Lei 11.343/06, que exige 2 ou mais pessoas e pune a associação para praticar, reiteradamente ou não, o tráfico e outros crimes da lei. Pela especialidade, afasta o art. 288 e o art. 8º da Lei 8.072, que fica para hediondos, tortura e terrorismo.",
  "pegadinha": "O art. 8º da Lei 8.072 menciona o tráfico e parece aplicável.",
  "conhecimento": "Associação para tráfico: art. 35 da Lei de Drogas, com 2 ou mais pessoas.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-23",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Milícia privada",
  "dificuldade": 5,
  "raciocinio": "Leia os cinco verbos do art. 288-A: financiar está entre eles.",
  "enunciado": "A milícia privada pode ser praticada por quem apenas custeia o grupo, sem participar de suas ações, e a lei não fixa número mínimo de integrantes, ao contrário do que ocorre na associação criminosa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 288-A pune constituir, organizar, integrar, manter ou custear organização paramilitar, milícia particular, grupo ou esquadrão com a finalidade de praticar crimes do CP, com reclusão de 4 a 8 anos. Custear é núcleo do tipo. O artigo não diz quantos integrantes são necessários; a doutrina diverge, enquanto o art. 288 fixa 3 ou mais.",
  "pegadinha": "Pensar que só quem age armado no grupo responde.",
  "conhecimento": "Milícia: custear já é crime; a lei não fixa número mínimo de integrantes.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-24",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Associação armada",
  "dificuldade": 5,
  "raciocinio": "Confira a fração atual: até a metade.",
  "enunciado": "Na associação criminosa armada, a pena é aplicada em dobro, e o mesmo aumento incide quando o grupo conta com a participação de criança ou adolescente, ainda que o menor não porte arma.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Desde a Lei 12.850/13, o parágrafo único do art. 288 aumenta a pena até a metade se a associação é armada ou se houver participação de criança ou adolescente. A pena em dobro era a regra da antiga quadrilha ou bando armado, substituída pela reforma.",
  "pegadinha": "A memória da antiga quadrilha armada, com pena em dobro.",
  "conhecimento": "Art. 288, parágrafo único: aumento até a metade (armada ou com criança ou adolescente).",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-25",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Contratação de crime",
  "dificuldade": 5,
  "raciocinio": "Lembre a regra nova: contratar o grupo também é punido pelo art. 288.",
  "enunciado": "Quem contrata integrante de associação criminosa para praticar um crime incorre na pena do caput do art. 288, seja qual for a pena do crime encomendado, conforme alteração feita em 2025.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 15.245/2025 incluiu no art. 288 regra para quem solicita ou contrata a prática de crime a integrante de associação criminosa: incorre na pena do caput, de 1 a 3 anos, independentemente da pena do crime encomendado. A regra alcança quem alimenta o grupo de fora, sem integrá-lo.",
  "pegadinha": "Pensar que quem é de fora do grupo só responde pelo crime encomendado.",
  "conhecimento": "Contratar crime de integrante de associação: pena do caput do art. 288 (Lei 15.245/2025).",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-03-1-26",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Organização criminosa e pena máxima",
  "dificuldade": 5,
  "raciocinio": "Confira a pena máxima do crime-fim: precisa superar 4 anos.",
  "enunciado": "Quatro pessoas, em grupo estruturado e com divisão de tarefas, que se unem para praticar furtos simples no território nacional não formam organização criminosa, embora possam responder por associação criminosa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 12.850/13 exige que a organização vise infrações com pena máxima superior a 4 anos ou de caráter transnacional. O furto simples tem pena máxima de exatamente 4 anos e, sem transnacionalidade, não preenche o requisito. O grupo estável de 3 ou mais pessoas para cometer crimes, porém, configura o art. 288.",
  "pegadinha": "Ver estrutura e divisão de tarefas e concluir logo pela organização criminosa.",
  "conhecimento": "Organização criminosa: pena máxima acima de 4 anos ou transnacional. Furto simples (máximo de 4) não basta.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-01",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Função transitória e gratuita",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a atividade exercida é pública; o pagamento não importa.",
  "enunciado": "O cidadão convocado para atuar como mesário nas eleições, embora exerça a atividade de forma transitória e sem remuneração, é funcionário público para fins penais e pode ser autor de crime funcional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 327 considera funcionário público, para efeitos penais, quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública. Cargo e emprego pressupõem remuneração, mas a função pode ser exercida sem pagamento, como ocorre com o jurado e o mesário. Vale a natureza pública da atividade, e não o vínculo.",
  "pegadinha": "A ausência de salário e de concurso faz parecer que não há vínculo público.",
  "conhecimento": "Função pública, ainda que transitória e gratuita, basta para o conceito penal.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-02",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Munus público",
  "dificuldade": 5,
  "raciocinio": "Separe função pública, exercida no interesse da administração, de encargo imposto a particular.",
  "enunciado": "O inventariante judicial que se apropria de bens do espólio responde por peculato, pois o encargo que lhe foi atribuído pelo juízo equipara-se ao exercício de função pública para fins penais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Tutor, curador, inventariante e depositário judicial exercem munus público: encargo imposto por lei ou pelo juiz, sem cargo, emprego ou função na administração. Por isso não são funcionários públicos para fins penais. A apropriação feita nessa qualidade é apropriação indébita com a pena aumentada (art. 168, § 1º, II).",
  "pegadinha": "A nomeação pelo juiz parece dar ao encargo natureza de função pública.",
  "conhecimento": "Munus público (tutor, curador, inventariante, depositário judicial) não torna ninguém funcionário público.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-03",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Agentes políticos",
  "dificuldade": 5,
  "raciocinio": "Lembre que o critério penal é a natureza da função, não o regime jurídico.",
  "enunciado": "Parlamentares, magistrados e membros do Ministério Público, embora sejam agentes políticos com regime próprio, enquadram-se no conceito penal de funcionário público e respondem por crimes funcionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O conceito do art. 327 é mais amplo que o do Direito Administrativo e adota critério objetivo: basta que a função exercida seja pública. Alcança servidores efetivos, comissionados, temporários, empregados públicos e também os agentes políticos dos três Poderes e do Ministério Público, em qualquer esfera da Federação.",
  "pegadinha": "O regime constitucional próprio dos agentes políticos sugere que estão fora do conceito.",
  "conhecimento": "Agente político também é funcionário público para fins penais.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-04",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Mandato eletivo e aumento de pena",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o agente exercia, de fato, direção administrativa.",
  "enunciado": "O vereador que comete crime funcional tem a pena aumentada da terça parte, pois o simples exercício de mandato eletivo equivale à função de direção prevista no § 2º do art. 327 do CP.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O § 2º aumenta a pena de um terço para ocupantes de cargo em comissão ou de função de direção ou assessoramento em órgão da administração direta, sociedade de economia mista, empresa pública ou fundação instituída pelo poder público. O mandato eletivo, por si só, não basta; para o STF, o aumento alcança o chefe do Executivo, que acumula funções políticas e de direção administrativa.",
  "pegadinha": "O prestígio do mandato faz supor a incidência automática do aumento.",
  "conhecimento": "Aumento do § 2º: cargo em comissão ou função de direção ou assessoramento. Mandato sozinho não basta.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-05",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Aumento de pena: alcance",
  "dificuldade": 5,
  "raciocinio": "Confira duas coisas: o tipo de função e a entidade do rol.",
  "enunciado": "O ocupante de função de assessoramento em sociedade de economia mista que comete crime funcional tem a pena aumentada da terça parte, aumento que não alcança o empregado comum de entidade paraestatal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O § 2º do art. 327 lista os ocupantes de cargo em comissão ou de função de direção ou assessoramento de órgão da administração direta, sociedade de economia mista, empresa pública ou fundação instituída pelo poder público. A entidade paraestatal não está no rol, e o empregado sem função de direção também fica fora: não se amplia causa de aumento por analogia.",
  "pegadinha": "Achar que toda pessoa equiparada a funcionário também recebe o aumento.",
  "conhecimento": "Aumento de 1/3: comissão, direção ou assessoramento na administração direta, sociedade de economia mista, empresa pública ou fundação pública.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-06",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Concessionária de serviço público",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a atividade é típica da administração e se há contrato ou convênio.",
  "enunciado": "O empregado de empresa concessionária de serviço público de transporte coletivo, que executa atividade típica da administração por meio de contrato, equipara-se a funcionário público para fins penais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O § 1º do art. 327 equipara a funcionário público quem trabalha para empresa prestadora de serviço contratada ou conveniada para a execução de atividade típica da administração pública. As concessionárias e permissionárias de serviços como transporte coletivo, coleta de lixo e energia executam serviço público por delegação e entram nessa regra.",
  "pegadinha": "A natureza privada da empresa faz parecer que seus empregados são particulares comuns.",
  "conhecimento": "Empresa contratada ou conveniada para atividade típica da administração: seus empregados são equiparados.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-07",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Insignificância",
  "dificuldade": 5,
  "raciocinio": "Lembre que o bem protegido inclui a moralidade administrativa.",
  "enunciado": "Pela Súmula 599 do STJ, o princípio da insignificância aplica-se aos crimes contra a administração pública quando o prejuízo é ínfimo, já que o bem protegido nesses delitos é apenas o patrimônio público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula 599 do STJ diz o contrário: o princípio da insignificância é inaplicável aos crimes contra a administração pública. O fundamento é que esses tipos protegem também a moralidade administrativa, que não se mede pelo valor do bem. O próprio STJ admite, em casos excepcionais, afastar a súmula diante de lesão ínfima.",
  "pegadinha": "O valor pequeno do bem faz pensar em fato irrelevante.",
  "conhecimento": "Súmula 599 do STJ: em regra, sem insignificância nos crimes contra a administração pública.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-08",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Perda do cargo e decisão motivada",
  "dificuldade": 5,
  "raciocinio": "Lembre que esse efeito depende de fundamentação expressa.",
  "enunciado": "A perda do cargo é efeito automático da condenação do funcionário a pena privativa de liberdade igual ou superior a 1 ano por crime praticado com violação de dever para com a administração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 92, I, prevê a perda do cargo, função ou mandato quando a pena é igual ou superior a 1 ano em crime com abuso de poder ou violação de dever para com a administração, ou superior a 4 anos nos demais casos. Nessa hipótese, o efeito não é automático: deve ser declarado de forma motivada na sentença.",
  "pegadinha": "Os requisitos objetivos presentes parecem dispensar a decisão do juiz.",
  "conhecimento": "Perda do cargo (art. 92, I): exige declaração motivada na sentença.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-09",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Perda do cargo em crime comum",
  "dificuldade": 5,
  "raciocinio": "Veja o tamanho da pena: acima de 4 anos dispensa o vínculo com o cargo.",
  "enunciado": "O funcionário condenado a 5 anos de reclusão por crime sem qualquer relação com o cargo pode perder a função pública, desde que o juiz declare esse efeito de forma motivada na sentença.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 92, I, b, a perda do cargo, função ou mandato também cabe quando a pena privativa de liberdade aplicada é superior a 4 anos, em qualquer crime, ainda que sem abuso de poder ou violação de dever funcional. Como nos demais casos do inciso, exige declaração motivada na sentença.",
  "pegadinha": "A falta de ligação com o cargo sugere que a função não pode ser atingida.",
  "conhecimento": "Pena acima de 4 anos, em qualquer crime: perda do cargo possível, com decisão motivada.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-10",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Defensor dativo",
  "dificuldade": 5,
  "raciocinio": "Pergunte em nome de quem ele atua: aqui, no lugar do serviço público de defensoria.",
  "enunciado": "O advogado nomeado como defensor dativo, em razão de convênio firmado com a defensoria pública para atuar onde ela não está presente, é considerado funcionário público para fins penais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STJ tem considerado funcionário público, nos termos do art. 327, o defensor dativo que atua por força de convênio com a defensoria pública, em local não atendido por ela. Ele exerce função pública de assistência jurídica, ainda que de forma transitória e sem vínculo de cargo. Por isso, pode responder por crime funcional.",
  "pegadinha": "A atividade de advogado, em regra privada, faz parecer que ele atua como particular.",
  "conhecimento": "Defensor dativo por convênio: funcionário público para fins penais (STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-11",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Estagiário de órgão público",
  "dificuldade": 5,
  "raciocinio": "Lembre que o art. 327 aceita função transitória e sem cargo.",
  "enunciado": "O estagiário de órgão público que se apropria de valores a que teve acesso em razão do estágio pode responder por crime funcional, pois exerce função pública, ainda que de forma transitória.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o STJ, o estagiário que atua em órgão ou entidade pública exerce função pública e se enquadra no art. 327, que dispensa cargo efetivo, remuneração e permanência. Se, valendo-se das facilidades do estágio, apropria-se de valores sob guarda da administração, pode responder por peculato.",
  "pegadinha": "O vínculo precário de aprendizado parece afastar a condição de funcionário.",
  "conhecimento": "Estagiário de órgão público: funcionário público para fins penais (STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-12",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Alcance do conceito",
  "dificuldade": 5,
  "raciocinio": "Veja se a lei especial traz conceito próprio; se não traz, use o art. 327.",
  "enunciado": "O conceito de funcionário público do art. 327 do CP aplica-se também às leis penais especiais que usam essa expressão, salvo quando a própria lei especial traz definição diversa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 327 é norma penal explicativa: esclarece o sentido de funcionário público sempre que a expressão aparece no Código Penal ou em leis penais especiais. Só não se aplica quando a lei especial define o termo de outro modo, como faz a lei de abuso de autoridade ao conceituar agente público.",
  "pegadinha": "Pensar que o conceito só vale dentro do Código Penal.",
  "conhecimento": "Art. 327: norma explicativa, vale para o CP e para leis especiais, salvo definição própria.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-13",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Servidor aposentado",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a pessoa exercia função pública na data do fato.",
  "enunciado": "O servidor aposentado continua sendo funcionário público para fins penais, de modo que pode responder por crime funcional ao usar o antigo cargo para exigir vantagem de particular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O conceito penal depende do exercício atual de cargo, emprego ou função pública. Com a aposentadoria, cessa esse exercício, e o inativo deixa de ser funcionário público para fins penais. Se usar o antigo cargo para obter vantagem, responderá por crime comum, conforme o caso, e não por crime funcional.",
  "pegadinha": "O vínculo previdenciário com o ente público parece manter a condição.",
  "conhecimento": "Aposentado não exerce função: não é funcionário público para fins penais.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-14",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Emprego público",
  "dificuldade": 5,
  "raciocinio": "Lembre os três itens do caput: cargo, emprego ou função.",
  "enunciado": "O empregado de sociedade de economia mista, por ser contratado pelo regime celetista e sem estabilidade, não é funcionário público para fins penais, salvo se ocupar função de direção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem exerce emprego público é funcionário público para fins penais, segundo o próprio caput do art. 327. Os empregados de empresas públicas e sociedades de economia mista, ainda que regidos pela CLT, entram no conceito. A função de direção importa só para o aumento de pena do § 2º, e não para a condição de funcionário.",
  "pegadinha": "O regime trabalhista privado faz parecer que o vínculo não é público.",
  "conhecimento": "Emprego público (CLT) também conta: empregado de empresa estatal é funcionário público para fins penais.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-15",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Contratado temporário",
  "dificuldade": 5,
  "raciocinio": "Lembre a palavra transitoriamente no caput do art. 327.",
  "enunciado": "O agente contratado por tempo determinado para atender necessidade temporária de excepcional interesse público não é funcionário público para fins penais, por não ocupar cargo efetivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A contratação temporária prevista na Constituição gera exercício de função pública, e o art. 327 alcança quem exerce função pública, ainda que de forma transitória. Não se exige cargo efetivo nem concurso: o contratado temporário responde por crimes funcionais como qualquer servidor.",
  "pegadinha": "A falta de concurso e de cargo efetivo parece excluir o agente.",
  "conhecimento": "Contratado temporário exerce função pública: é funcionário público para fins penais.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-16",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação, condescendência e advocacia administrativa",
  "subassunto": "Prevaricação e pedido de terceiro",
  "dificuldade": 5,
  "raciocinio": "Pergunte de onde partiu a iniciativa: do próprio agente ou do pedido alheio.",
  "enunciado": "O servidor que, atendendo a pedido de um amigo influente e sem receber vantagem alguma, deixa de praticar ato de ofício pratica prevaricação, por agir para satisfazer sentimento pessoal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando o funcionário deixa de praticar ou retarda ato de ofício cedendo a pedido ou influência de outrem, a lei prevê figura própria: a corrupção passiva privilegiada (art. 317, § 2º), com detenção de 3 meses a 1 ano ou multa. Na prevaricação, o agente age por iniciativa própria, movido por interesse ou sentimento pessoal.",
  "pegadinha": "A amizade parece ser o sentimento pessoal da prevaricação.",
  "conhecimento": "Cedeu a pedido ou influência de outrem: corrupção passiva privilegiada. Agiu por conta própria: prevaricação.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-17",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação, condescendência e advocacia administrativa",
  "subassunto": "Advocacia administrativa formal",
  "dificuldade": 5,
  "raciocinio": "Veja se o agente já usou o cargo para defender o interesse; isso basta.",
  "enunciado": "O servidor que, valendo-se da sua condição, intercede junto a colega de outro órgão para acelerar processo de interesse de um conhecido pratica advocacia administrativa, ainda que o pedido seja negado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 321 pune patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário. Não é preciso que o agente tenha atribuição sobre o caso nem que atue no próprio órgão. O crime é formal: consuma com o ato de patrocínio, sem depender do sucesso do pedido.",
  "pegadinha": "A recusa do colega faz parecer que houve só tentativa.",
  "conhecimento": "Advocacia administrativa: consuma com o patrocínio; o resultado é dispensável.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-18",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação, condescendência e advocacia administrativa",
  "subassunto": "Interesse pessoal patrimonial",
  "dificuldade": 5,
  "raciocinio": "Pergunte se alguém pagou ou prometeu algo ao agente.",
  "enunciado": "Na prevaricação, o interesse pessoal que move o agente pode ter natureza patrimonial, como favorecer negócio próprio, desde que não haja vantagem solicitada ou recebida de terceiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 319 exige o fim de satisfazer interesse ou sentimento pessoal. O interesse pode ser moral ou material, inclusive econômico do próprio agente. O que distingue a prevaricação da corrupção passiva é a ausência de vantagem indevida solicitada, recebida ou aceita de outra pessoa: havendo essa vantagem, o crime passa a ser o do art. 317.",
  "pegadinha": "A palavra patrimonial lembra logo a corrupção.",
  "conhecimento": "Interesse pessoal na prevaricação pode ser material; vantagem vinda de terceiro leva à corrupção passiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-19",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação, condescendência e advocacia administrativa",
  "subassunto": "Disposição expressa de lei",
  "dificuldade": 5,
  "raciocinio": "Separe as três condutas do art. 319 e veja a quem se liga cada expressão.",
  "enunciado": "Na prevaricação, todas as modalidades exigem ato contrário a disposição expressa de lei, de modo que deixar de praticar ato de ofício por amizade, sem violar lei expressa, é fato atípico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 319 tem três condutas: retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei. A exigência de violar lei expressa é só da terceira modalidade. Nas omissivas, basta que o retardo ou a omissão sejam indevidos e motivados por interesse ou sentimento pessoal.",
  "pegadinha": "A expressão final do tipo parece valer para todas as condutas.",
  "conhecimento": "Contra disposição expressa de lei: só na forma de praticar o ato. Nas omissivas, basta ser indevido.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-20",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Transação comercial internacional",
  "dificuldade": 5,
  "raciocinio": "Pergunte qual negócio internacional o ato atingiria.",
  "enunciado": "Oferecer vantagem a funcionário público estrangeiro para obter visto de turismo pessoal, sem relação com transação comercial internacional, não configura a corrupção ativa em transação comercial internacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 337-B pune prometer, oferecer ou dar vantagem indevida a funcionário público estrangeiro para que pratique, omita ou retarde ato de ofício relacionado à transação comercial internacional. Esse vínculo é elementar do tipo. Sem ele, o fato não se ajusta ao art. 337-B, ainda que possa ter outra consequência jurídica.",
  "pegadinha": "A figura do funcionário estrangeiro parece bastar.",
  "conhecimento": "Art. 337-B: ato de ofício ligado a transação comercial internacional.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-21",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Natureza da responsabilidade",
  "dificuldade": 5,
  "raciocinio": "Lembre as duas esferas do art. 1º: administrativa e civil.",
  "enunciado": "A Lei Anticorrupção instituiu a responsabilidade penal objetiva da pessoa jurídica pelos atos lesivos à administração pública estrangeira praticados em seu interesse ou benefício.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei 12.846/13 trata da responsabilização objetiva da pessoa jurídica apenas nas esferas administrativa e civil. Não cria crimes nem responsabilidade penal da empresa. As pessoas naturais envolvidas podem responder pelos crimes do CP, como a corrupção ativa em transação comercial internacional, mas mediante dolo.",
  "pegadinha": "A palavra objetiva e o tema corrupção sugerem esfera penal.",
  "conhecimento": "Lei 12.846: responsabilidade objetiva administrativa e civil da pessoa jurídica, nunca penal.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-22",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Leniência e reparação",
  "dificuldade": 5,
  "raciocinio": "Separe sanção de reparação: só a primeira pode ser aliviada.",
  "enunciado": "Celebrado o acordo de leniência, a pessoa jurídica que colabora efetivamente com a apuração fica isenta da obrigação de reparar integralmente o dano causado à administração pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O acordo de leniência pode isentar a pessoa jurídica da publicação extraordinária da decisão e da proibição de receber incentivos e empréstimos públicos, além de reduzir em até 2/3 o valor da multa. Mas a lei é expressa: o acordo não exime a pessoa jurídica da obrigação de reparar integralmente o dano.",
  "pegadinha": "Os benefícios do acordo parecem incluir o perdão do prejuízo.",
  "conhecimento": "Leniência: reduz a multa em até 2/3 e isenta algumas sanções, mas nunca a reparação integral.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-23",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Incorporação e sucessão",
  "dificuldade": 5,
  "raciocinio": "Leia o limite da sucessão: multa e reparação.",
  "enunciado": "Na incorporação de pessoa jurídica que praticou ato lesivo, a sucessora responde por todas as sanções previstas na Lei Anticorrupção, inclusive a proibição de receber incentivos públicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A responsabilidade subsiste na alteração contratual, transformação, incorporação, fusão ou cisão. Na fusão e na incorporação, porém, a sucessora responde só pela multa e pela reparação integral do dano, até o limite do patrimônio transferido. As demais sanções não se aplicam, salvo simulação ou evidente intuito de fraude.",
  "pegadinha": "A regra de que a responsabilidade subsiste parece transferir todas as sanções.",
  "conhecimento": "Fusão e incorporação: sucessora paga multa e reparação, até o patrimônio transferido.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-24",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Atos praticados no exterior",
  "dificuldade": 5,
  "raciocinio": "Lembre a regra expressa de extraterritorialidade da lei.",
  "enunciado": "A Lei Anticorrupção aplica-se aos atos lesivos praticados por pessoa jurídica nacional contra a administração pública estrangeira, ainda que cometidos fora do território nacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 28 da Lei 12.846/13 prevê expressamente a aplicação da lei aos atos lesivos praticados por pessoa jurídica nacional contra a administração pública estrangeira, ainda que cometidos no exterior. A regra cumpre compromisso internacional de combate à corrupção em negócios internacionais.",
  "pegadinha": "A territorialidade parece impedir a aplicação da lei a fatos ocorridos fora.",
  "conhecimento": "Pessoa jurídica nacional, ato contra administração estrangeira no exterior: aplica-se a Lei 12.846.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-25",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Sociedade de fato",
  "dificuldade": 5,
  "raciocinio": "Leia a lista ampla do art. 1º, parágrafo único.",
  "enunciado": "A sociedade de fato, não personificada, escapa da Lei Anticorrupção, pois a responsabilização objetiva só alcança pessoas jurídicas regularmente constituídas e registradas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O parágrafo único do art. 1º aplica a lei às sociedades empresárias e simples, personificadas ou não, a fundações, associações e sociedades estrangeiras com sede, filial ou representação no território nacional, constituídas de fato ou de direito, ainda que temporariamente. A falta de registro não afasta a responsabilidade.",
  "pegadinha": "A expressão pessoa jurídica faz pensar só em empresa registrada.",
  "conhecimento": "Lei 12.846 alcança sociedades personificadas ou não, de fato ou de direito.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-especial-10-1-26",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção e crimes contra a administração estrangeira",
  "subassunto": "Grupo econômico",
  "dificuldade": 5,
  "raciocinio": "Veja o limite da solidariedade no art. 4º, § 2º.",
  "enunciado": "As sociedades controladoras, controladas e coligadas respondem solidariamente pelos atos lesivos da Lei Anticorrupção, mas essa solidariedade limita-se à multa e à reparação integral do dano.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 4º, § 2º, prevê responsabilidade solidária das sociedades controladoras, controladas, coligadas e, no âmbito do contrato, das consorciadas. A solidariedade é restrita à obrigação de pagar multa e reparar integralmente o dano; as demais sanções recaem sobre a pessoa jurídica autora do ato.",
  "pegadinha": "A solidariedade parece abranger todas as sanções.",
  "conhecimento": "Grupo econômico: solidariedade só na multa e na reparação integral.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-01",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação e sujeitos do crime",
  "subassunto": "Crime vago",
  "dificuldade": 5,
  "raciocinio": "Separe sobre quem recai a conduta, o objeto material, de quem é o titular do bem atingido, o sujeito passivo.",
  "enunciado": "No vilipêndio a cadáver, o morto não figura como sujeito passivo, mas como objeto material, e o crime classifica-se como vago, por ter como vítima a coletividade, que não possui personalidade jurídica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Morto não é titular de direitos e, por isso, não pode ser sujeito passivo: é o objeto sobre o qual recai a conduta. O bem protegido é o sentimento de respeito aos mortos, que pertence à coletividade. Quando a vítima é um ente sem personalidade jurídica, como a coletividade ou a família, o crime é chamado vago.",
  "pegadinha": "A palavra vítima faz pensar no próprio morto como sujeito passivo.",
  "conhecimento": "Crime vago: sujeito passivo sem personalidade jurídica. Morto e animal são objeto material.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Dispositivo de uso alheio",
  "dificuldade": 5,
  "raciocinio": "Pergunte de quem são os dados e quem usa o aparelho; se é outra pessoa, o dono também pode invadir.",
  "enunciado": "Pode cometer invasão de dispositivo informático o próprio dono do aparelho, se este estiver em uso por outra pessoa, já que o tipo penal protege o dispositivo de uso alheio, e não apenas o de propriedade alheia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Desde 2021, o tipo fala em dispositivo informático de uso alheio. O que se protege é a privacidade de quem usa o aparelho, e não a propriedade. Assim, o dono que invade, sem autorização, o computador que cedeu a outra pessoa, para obter os dados dela, pode responder pelo crime.",
  "pegadinha": "Parece impossível invadir o que é seu, mas o tipo olha para o uso, e não para a propriedade.",
  "conhecimento": "Invasão de dispositivo: protege quem usa o aparelho, não quem é o dono.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Autorização tácita",
  "dificuldade": 5,
  "raciocinio": "Lembre a expressão da lei: sem autorização expressa ou tácita; qualquer das duas exclui o crime.",
  "enunciado": "Somente a autorização expressa do usuário afasta o crime de invasão de dispositivo informático, de modo que o consentimento tácito, deduzido do comportamento do titular, não exclui a tipicidade da conduta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O tipo exige que a invasão ocorra sem autorização expressa ou tácita do usuário do dispositivo. Logo, também o consentimento tácito, que se extrai do comportamento do titular, afasta o crime. Por exemplo, quem recebe o aparelho do dono para resolver um problema e acessa os arquivos necessários age com autorização tácita.",
  "pegadinha": "A exigência de autorização por escrito ou falada soa mais protetiva, mas a lei aceita a tácita.",
  "conhecimento": "Autorização expressa ou tácita do usuário afasta a invasão.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Forma qualificada",
  "dificuldade": 5,
  "raciocinio": "Veja o que o invasor obteve; se foi o controle remoto do aparelho, aplica-se a forma qualificada.",
  "enunciado": "Quem invade o computador de outra pessoa e instala programa que lhe permite controlar o aparelho a distância, sem autorização, responde pela forma qualificada da invasão de dispositivo, punida com reclusão de dois a cinco anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A invasão é qualificada quando dela resulta a obtenção de comunicações eletrônicas privadas, de segredos comerciais ou industriais, de informações sigilosas definidas em lei ou o controle remoto não autorizado do dispositivo. Nesses casos, a pena passa a ser de reclusão de dois a cinco anos, e multa.",
  "pegadinha": "O controle a distância parece só um detalhe técnico, mas está expresso entre as qualificadoras.",
  "conhecimento": "Controle remoto, comunicações privadas, segredos e dados sigilosos: invasão qualificada.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Aumento por divulgação",
  "dificuldade": 5,
  "raciocinio": "Pergunte se houve obtenção de comunicação privada, segredo, dado sigiloso ou controle; sem isso, não há esse aumento.",
  "enunciado": "O aumento de um a dois terços pela divulgação, comercialização ou transmissão a terceiro dos dados obtidos alcança a invasão de dispositivo em sua forma simples, ainda que não se obtenham comunicações privadas ou segredos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Esse aumento vale apenas para a forma qualificada, isto é, quando a invasão resulta na obtenção de comunicações privadas, segredos comerciais ou industriais, informações sigilosas ou controle remoto. A lei diz expressamente que ele incide na hipótese da qualificadora, e não no tipo básico.",
  "pegadinha": "A divulgação agrava o dano em qualquer caso, o que faz parecer que o aumento vale para todas as formas.",
  "conhecimento": "Aumento de um a dois terços pela divulgação: só sobre a invasão qualificada.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Aumento pela vítima",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a vítima preside a Casa; se não preside, o aumento não incide.",
  "enunciado": "A pena da invasão de dispositivo informático aumenta de um terço à metade quando a vítima é membro do Congresso Nacional, independentemente de exercer a presidência de alguma das Casas legislativas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O aumento de um terço à metade alcança chefes do Executivo, o presidente da Corte constitucional, os presidentes das Casas legislativas e os dirigentes máximos da administração direta e indireta. Entre parlamentares, só os que presidem a Casa estão na lista; o deputado ou o senador comum não gera o aumento.",
  "pegadinha": "A lista traz autoridades legislativas, o que leva a crer que todo parlamentar está nela.",
  "conhecimento": "Aumento pela vítima: chefes de Poder e presidentes de Casa, e não qualquer parlamentar.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-07",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Instalação de vulnerabilidade",
  "dificuldade": 5,
  "raciocinio": "Veja a finalidade da invasão; se era instalar a brecha para obter vantagem, o crime existe.",
  "enunciado": "Configura invasão de dispositivo informático instalar, sem autorização, uma falha de segurança no computador da vítima com o fim de obter vantagem ilícita, ainda que nenhum dado tenha sido copiado, alterado ou apagado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O tipo tem duas finalidades possíveis: obter, adulterar ou destruir dados, ou instalar vulnerabilidades para obter vantagem ilícita. Na segunda, basta invadir com esse fim e instalar a brecha. Como o crime é formal, não depende de que algum dado seja efetivamente copiado ou alterado.",
  "pegadinha": "A ausência de dados copiados ou apagados faz pensar que o crime não se completou.",
  "conhecimento": "Invadir para instalar brecha e obter vantagem ilícita já é crime, sem mexer em dados.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Dispositivo desconectado",
  "dificuldade": 5,
  "raciocinio": "Pergunte se é dispositivo informático de uso alheio; estar fora da rede não importa.",
  "enunciado": "Configura invasão de dispositivo informático o acesso não autorizado a um pendrive de uso alheio, ainda que desconectado de qualquer rede, com o fim de destruir arquivos nele armazenados pelo usuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O tipo protege o dispositivo informático de uso alheio conectado ou não à rede de computadores. Um pendrive, um disco externo ou um computador sem internet também são protegidos. O fim de destruir dados sem autorização está entre as finalidades previstas no tipo.",
  "pegadinha": "A palavra invasão sugere ataque pela internet, mas a lei dispensa a conexão.",
  "conhecimento": "Conectado ou não à rede: o dispositivo está protegido.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Divulgação de segredo",
  "dificuldade": 5,
  "raciocinio": "Veja se houve divulgação sem justa causa de conteúdo confidencial capaz de causar dano; o modo de obter a carta não importa.",
  "enunciado": "Comete divulgação de segredo o destinatário de carta confidencial que, sem justa causa, torna público seu conteúdo, capaz de causar dano a outrem, ainda que a tenha recebido de forma totalmente lícita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime de divulgação de segredo pune quem divulga, sem justa causa, conteúdo de documento particular ou de correspondência confidencial de que é destinatário ou detentor, quando a divulgação possa causar dano. Ou seja, o autor é justamente quem recebeu ou guarda o documento de forma legítima.",
  "pegadinha": "Receber a carta de forma lícita parece afastar o crime, mas o tipo foi feito exatamente para esse caso.",
  "conhecimento": "Divulgação de segredo: o destinatário ou detentor legítimo que divulga sem justa causa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Ação penal na divulgação de segredo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se houve prejuízo para a Administração; se não houve, a ação depende de representação.",
  "enunciado": "A divulgação, sem justa causa, de documento particular confidencial capaz de causar dano a outrem procede-se mediante ação penal pública incondicionada, ainda que não haja prejuízo para a Administração Pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Em regra, a divulgação de segredo procede-se mediante representação da vítima. A ação só passa a ser incondicionada quando resulta prejuízo para a Administração Pública. Como no caso não houve esse prejuízo, depende de representação.",
  "pegadinha": "A proteção da intimidade parece interesse público, mas a lei deixa a iniciativa com a vítima.",
  "conhecimento": "Divulgação de segredo: representação; incondicionada só com prejuízo à Administração.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-11",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Segredo profissional",
  "dificuldade": 5,
  "raciocinio": "Pergunte como o agente soube do segredo; se não foi pela atividade, não há esse crime.",
  "enunciado": "O amigo íntimo que revela segredo confiado em conversa particular não comete violação de segredo profissional, pois o tipo exige que a ciência do segredo decorra de função, ministério, ofício ou profissão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A violação de segredo profissional é crime próprio: só pratica quem soube do segredo em razão de função, ministério, ofício ou profissão. A confidência feita por amizade não tem esse vínculo. A revelação pode até gerar outras consequências, mas não esse crime.",
  "pegadinha": "A quebra de confiança parece grave o bastante para ser crime, mas falta o vínculo exigido pelo tipo.",
  "conhecimento": "Segredo profissional: a ciência tem de vir da função, do ministério, do ofício ou da profissão.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Invasão de dispositivo e violação de segredo",
  "subassunto": "Ministério religioso",
  "dificuldade": 5,
  "raciocinio": "Lembre as quatro fontes de ciência do segredo; a religiosa entra como ministério.",
  "enunciado": "O sacerdote que, sem justa causa, revela a terceiros segredo ouvido em confissão, capaz de causar dano, não comete violação de segredo profissional, por não exercer profissão nem ofício remunerado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O tipo inclui expressamente o ministério, que abrange a atividade religiosa. Assim, o sacerdote que revela, sem justa causa, segredo conhecido no exercício do ministério, com potencial de dano, comete o crime. A remuneração não é exigida.",
  "pegadinha": "O item foca em profissão e ofício e esquece o ministério, que também está no tipo.",
  "conhecimento": "Função, ministério, ofício ou profissão: o ministério religioso está incluído.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-13",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Induzimento ao suicídio: vítima menor",
  "dificuldade": 5,
  "raciocinio": "Lembre que motivo torpe, egoístico ou fútil e vítima menor ou vulnerável dobram a pena.",
  "enunciado": "Quem instiga adolescente de dezesseis anos a se suicidar tem a pena aumentada de um terço, causa de aumento prevista para o induzimento, a instigação ou o auxílio a suicídio quando a vítima é menor de idade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando a vítima é menor, mas tem catorze anos ou mais, ou tem a capacidade de resistência diminuída, a pena é duplicada. A mesma duplicação vale para motivo egoístico, torpe ou fútil. Se a vítima tem menos de catorze anos, a solução é outra: o agente pode responder por lesão gravíssima ou homicídio.",
  "pegadinha": "A causa de aumento existe, mas a fração do item está errada.",
  "conhecimento": "Vítima menor, de catorze a dezessete anos: pena duplicada.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-14",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Induzimento ao suicídio: líder de grupo",
  "dificuldade": 5,
  "raciocinio": "Separe o meio usado, internet ou transmissão, da posição do agente, líder ou administrador.",
  "enunciado": "A pena do induzimento, da instigação ou do auxílio a suicídio ou a automutilação aumenta de metade se o agente é líder, coordenador ou administrador de grupo, de comunidade ou de rede virtual, ou por estes responsável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei prevê esse aumento de metade para quem comanda ou administra grupos e redes virtuais usados para estimular suicídio ou automutilação. Ele é distinto do aumento de até o dobro pelo uso da internet, da rede social ou da transmissão em tempo real.",
  "pegadinha": "Há dois aumentos ligados ao ambiente virtual, e o item cobra o do líder, que é de metade.",
  "conhecimento": "Líder ou administrador de grupo ou rede virtual: aumento de metade.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-15",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Infanticídio culposo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a mãe quis a morte; se não quis, sai do infanticídio e cai no homicídio culposo.",
  "enunciado": "Não existe infanticídio culposo; segundo a doutrina majoritária, a mãe que, por descuido e sob influência do estado puerperal, causa a morte do recém-nascido logo após o parto responde por homicídio culposo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O infanticídio só é punido na forma dolosa, e a lei não prevê modalidade culposa. Como a morte culposa de alguém está prevista no homicídio culposo, a doutrina majoritária aplica esse tipo. Há posição minoritária que considera o fato atípico, por causa do estado puerperal.",
  "pegadinha": "O estado puerperal faz pensar que tudo o que a mãe causar nesse período será infanticídio.",
  "conhecimento": "Infanticídio: só doloso. Morte culposa do recém-nascido pela mãe: homicídio culposo.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-16",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Infanticídio e erro sobre a pessoa",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem a mãe queria matar; se era o próprio filho, responde por infanticídio.",
  "enunciado": "A mãe que, sob influência do estado puerperal, mata outro recém-nascido no berçário, supondo ser o próprio filho, responde por homicídio, pois a vítima efetiva não era seu filho, elementar do infanticídio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No erro sobre a pessoa, consideram-se as qualidades da vítima que o agente queria atingir, e não as da que foi atingida. Como a mãe queria matar o próprio filho, sob influência do estado puerperal, responde por infanticídio, ainda que tenha matado outra criança.",
  "pegadinha": "A vítima real não ser filho da mãe parece afastar a elementar, mas a lei manda olhar a vítima visada.",
  "conhecimento": "Erro sobre a pessoa: vale a vítima que se queria atingir.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-17",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Infanticídio durante o parto",
  "dificuldade": 5,
  "raciocinio": "Veja se o parto já tinha começado; se tinha, não é mais aborto.",
  "enunciado": "A mãe que, sob influência do estado puerperal, mata o filho durante o trabalho de parto, antes mesmo da expulsão completa, comete infanticídio, e não aborto, pois o parto já se iniciou.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O infanticídio alcança a morte do filho durante o parto ou logo após. Depois que o parto começa, já não se fala em aborto, que é a interrupção da gravidez com morte do produto da concepção antes do parto. Por isso, a morte durante o trabalho de parto, sob influência do estado puerperal, é infanticídio.",
  "pegadinha": "O filho ainda não ter saído por completo faz pensar em aborto.",
  "conhecimento": "Antes do parto: aborto. Durante o parto ou logo após, sob estado puerperal: infanticídio.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-18",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Aborto necessário praticado por enfermeira",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem fez o procedimento; se não foi médico, a base é o estado de necessidade.",
  "enunciado": "A enfermeira que, sem médico disponível, interrompe a gravidez para salvar a gestante de perigo atual de morte é beneficiada pelo aborto necessário, causa específica de exclusão do crime prevista para essa situação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O aborto necessário, previsto no Código Penal, exige que seja feito por médico. A enfermeira não está nessa regra. Ela pode ficar sem punição, mas pelo estado de necessidade, excludente geral de ilicitude, se presentes o perigo atual e a falta de outro meio.",
  "pegadinha": "O resultado, ficar sem pena, até pode ser o mesmo; o erro está no fundamento.",
  "conhecimento": "Aborto necessário: só o médico. Outra pessoa: pode haver estado de necessidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-19",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Aborto necessário sem consentimento",
  "dificuldade": 5,
  "raciocinio": "Pergunte qual é a hipótese; se é risco de vida da gestante, o consentimento não é exigido.",
  "enunciado": "No aborto necessário, praticado por médico quando não há outro meio de salvar a vida da gestante, a lei não exige o consentimento dela nem de seu representante, ao contrário do que ocorre no aborto de gravidez resultante de estupro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei exige consentimento da gestante, ou do representante legal se ela for incapaz, apenas no aborto de gravidez resultante de estupro. No aborto necessário, a prioridade é salvar a vida da gestante, e o médico pode agir mesmo sem esse consentimento.",
  "pegadinha": "Parece natural exigir consentimento sempre, mas a lei só o pede na hipótese de estupro.",
  "conhecimento": "Aborto necessário: dispensa consentimento. Aborto por estupro: exige consentimento.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-20",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Suicídio, infanticídio e aborto",
  "subassunto": "Aumento pelo resultado no aborto",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem sofreu o resultado e quem o causou; se foi a própria gestante, não há aumento.",
  "enunciado": "A gestante que pratica autoaborto e, em razão dos meios empregados, sofre lesão corporal de natureza grave tem a pena aumentada de um terço, nos termos da forma majorada prevista para o crime de aborto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O aumento de um terço pela lesão grave e a duplicação pela morte só se aplicam ao aborto praticado por terceiro, com ou sem consentimento da gestante. A própria gestante não sofre esse aumento, pois o Direito Penal não pune a autolesão.",
  "pegadinha": "O aumento existe, mas o item o aplica a quem a lei não alcança.",
  "conhecimento": "Aumento por lesão grave ou morte: só para o terceiro que provoca o aborto.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-21",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal",
  "subassunto": "Perigo de vida",
  "dificuldade": 5,
  "raciocinio": "Procure no caso a prova do risco efetivo de morte; sem ela, não há essa qualificadora.",
  "enunciado": "A qualificadora do perigo de vida na lesão corporal exige probabilidade concreta e imediata de morte, comprovada por perícia, não bastando que o golpe atinja região do corpo em que ferimentos costumam ser fatais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O perigo de vida é perigo concreto: precisa ficar demonstrado, em regra por laudo, que a vítima correu risco real e atual de morrer. A simples sede da lesão, como peito ou cabeça, não basta. Se não houver esse risco efetivo, a lesão não será grave por esse motivo.",
  "pegadinha": "A região atingida impressiona, mas a lei pede o perigo real, e não o presumido.",
  "conhecimento": "Perigo de vida: risco concreto de morte, provado por perícia.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x03-1-22",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal",
  "subassunto": "Ação penal na lesão culposa",
  "dificuldade": 5,
  "raciocinio": "Lembre que a lei citou duas lesões: a leve e a culposa.",
  "enunciado": "A lesão corporal culposa é crime de ação penal pública incondicionada, sendo somente a lesão corporal dolosa de natureza leve dependente de representação da vítima, segundo a Lei dos Juizados Especiais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei dos Juizados Especiais exige representação tanto para a lesão corporal dolosa leve quanto para a lesão corporal culposa. A exceção mais conhecida é a lesão praticada com violência doméstica contra a mulher, que é de ação incondicionada.",
  "pegadinha": "O item lembra da lesão leve e esquece a culposa, que está na mesma regra.",
  "conhecimento": "Lesão leve dolosa e lesão culposa: as duas dependem de representação.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-01",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Normas permissivas",
  "dificuldade": 5,
  "raciocinio": "Pergunte o que a norma faz: se autoriza a conduta, é permissiva; se só define um termo, é explicativa.",
  "enunciado": "As normas que afastam a ilicitude, como a legítima defesa e o estrito cumprimento de dever legal, classificam-se como normas penais não incriminadoras explicativas, já que apenas esclarecem o alcance de conceitos usados nos tipos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As excludentes de ilicitude são normas não incriminadoras permissivas, também chamadas justificantes: autorizam uma conduta que, em tese, seria típica. Explicativas, ou complementares, são as que apenas esclarecem um conceito, como a definição de funcionário público. Nenhuma das duas cria crime ou comina pena, mas cada uma cumpre papel diferente.",
  "pegadinha": "O item acerta ao dizer que são não incriminadoras e erra apenas a espécie.",
  "conhecimento": "Excludente de ilicitude: norma permissiva. Definição legal de um termo: norma explicativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-02",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Normas explicativas",
  "dificuldade": 5,
  "raciocinio": "Veja se o trecho tem pena; sem pena e apenas com definição, é norma explicativa.",
  "enunciado": "O dispositivo que define o que se compreende pela expressão casa, para fins do crime de violação de domicílio, é norma penal não incriminadora explicativa, ainda que esteja no mesmo artigo que descreve a conduta criminosa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O parágrafo que diz o que se entende por casa (compartimento habitado, aposento ocupado de habitação coletiva, compartimento fechado ao público onde alguém exerce profissão) não descreve conduta nem comina pena. Ele só esclarece o alcance do tipo. Por isso é norma explicativa, mesmo estando dentro do artigo incriminador.",
  "pegadinha": "Estar no mesmo artigo do crime leva a crer que o trecho também é incriminador.",
  "conhecimento": "A posição no texto não muda a natureza: quem só define termo é norma explicativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-03",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Norma penal em branco homovitelina e heterovitelina",
  "dificuldade": 5,
  "raciocinio": "Primeiro veja a natureza do complemento, lei ou ato; se é lei, veja se vem do mesmo diploma ou de outro.",
  "enunciado": "O crime de contrair casamento induzindo em erro essencial o outro contraente é norma penal em branco homogênea heterovitelina, pois o conceito de erro essencial provém de lei, porém de outro ramo do direito, a lei civil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na norma penal em branco homogênea, o complemento tem a mesma natureza da norma penal: é lei. Se a lei que completa está no mesmo diploma, a norma é homovitelina; se está em diploma de outro ramo, como o Código Civil, é heterovitelina. No crime citado, o sentido de erro essencial vem da lei civil, daí a classificação.",
  "pegadinha": "Heterovitelina não é o mesmo que heterogênea: esta usa ato infralegal, aquela usa lei de outro ramo.",
  "conhecimento": "Homogênea: complemento é lei. Homovitelina: mesmo diploma. Heterovitelina: diploma de outro ramo.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-04",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Norma penal em branco heterogênea e reserva legal",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem define o núcleo do crime e a pena: se é a lei, a técnica é válida.",
  "enunciado": "Prevalece na doutrina e na jurisprudência que a norma penal em branco heterogênea ofende a reserva legal, pois permite que a conduta proibida seja definida por ato infralegal, como portaria de órgão do Poder Executivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O entendimento dominante admite a norma penal em branco heterogênea: o núcleo da proibição e a pena estão na lei, e o ato infralegal só detalha um dado técnico e mutável, como a lista de substâncias proibidas da agência sanitária federal. O que a reserva legal não aceita é que o ato infralegal crie a conduta ou a pena.",
  "pegadinha": "Parece lógico que uma portaria não possa interferir em crime, mas completar não é criar.",
  "conhecimento": "A lei traz o núcleo e a pena; o ato infralegal só completa o dado técnico.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-05",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Especialidade",
  "dificuldade": 5,
  "raciocinio": "Ache o elemento a mais: se o objeto é droga, o tipo especial afasta o geral.",
  "enunciado": "A importação clandestina de cocaína configura tráfico de drogas, e não contrabando, ainda que a droga seja mercadoria de importação proibida, por aplicação do princípio da especialidade no conflito aparente de normas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O contrabando pune importar ou exportar mercadoria proibida, de forma genérica. O tráfico também traz o verbo importar, mas com um elemento a mais: o objeto é droga. Como o tipo do tráfico tem todos os elementos do contrabando e mais um elemento especializante, ele prevalece.",
  "pegadinha": "A droga é, de fato, mercadoria proibida, o que faz parecer que os dois crimes concorrem.",
  "conhecimento": "Importar droga: tráfico, norma especial. Importar outra mercadoria proibida: contrabando, norma geral.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-06",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Crime progressivo e progressão criminosa",
  "dificuldade": 5,
  "raciocinio": "Veja quando nasceu a vontade de matar: desde o início, crime progressivo; durante a execução, progressão criminosa.",
  "enunciado": "Configura crime progressivo a situação em que o agente, pretendendo de início apenas ferir a vítima, muda de intenção durante a agressão e passa a querer matá-la, respondendo, ao final, somente pelo homicídio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Esse caso é de progressão criminosa: o dolo muda no curso da execução, e o crime mais grave absorve o anterior. No crime progressivo, o agente quer o resultado mais grave desde o começo e, para chegar a ele, passa necessariamente por um crime menor, como as lesões até a morte. Nos dois casos, responde só pelo crime mais grave.",
  "pegadinha": "A consequência, responder só pelo homicídio, está correta; o erro está no nome do instituto.",
  "conhecimento": "Crime progressivo: dolo único desde o início. Progressão criminosa: o dolo muda no meio do caminho.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-07",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Especialidade e pena mais branda",
  "dificuldade": 5,
  "raciocinio": "Compare os elementos dos tipos: o que tem tudo do outro e mais um detalhe prevalece, seja qual for a pena.",
  "enunciado": "A norma especial prevalece sobre a geral mesmo quando comina pena mais branda, pois a especialidade decorre da comparação abstrata dos elementos dos tipos, e não da gravidade das sanções previstas em cada um.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na especialidade, a norma especial tem todos os elementos da geral e mais algum elemento especializante. Essa relação se vê em abstrato, só lendo os dois tipos, antes de qualquer caso concreto, e não depende de qual pena é maior. Por isso o tipo especial se aplica ainda que puna com menos rigor.",
  "pegadinha": "A intuição de que deve valer sempre a norma mais severa é justamente o que o item derruba.",
  "conhecimento": "Especialidade: comparação abstrata dos tipos; a pena maior ou menor não importa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-08",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Subsidiariedade expressa e tácita",
  "dificuldade": 5,
  "raciocinio": "Se o tipo menor está contido no maior como meio ou elemento, há subsidiariedade, com ou sem ressalva escrita.",
  "enunciado": "A subsidiariedade só pode ser reconhecida quando o tipo penal menos grave contém cláusula expressa de reserva, como a ressalva de que o fato não constitua crime mais grave, inexistindo subsidiariedade tácita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A subsidiariedade pode ser expressa, quando a própria lei faz a ressalva, ou tácita, quando o tipo menos grave funciona como elemento ou meio de execução de outro mais grave, sem previsão escrita. Por exemplo, o constrangimento ilegal fica afastado quando a violência ou a ameaça serve ao roubo.",
  "pegadinha": "A cláusula expressa é o exemplo mais lembrado, e o item a transforma em requisito.",
  "conhecimento": "Subsidiariedade expressa: ressalva na lei. Tácita: o tipo menor cabe dentro do maior.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-09",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Pós-fato impunível",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o fato posterior criou nova lesão a outro bem ou a outra vítima; se não criou, é absorvido.",
  "enunciado": "Quem furta um aparelho e, dias depois, o destrói para não deixar vestígios responde apenas pelo furto, sendo a destruição pós-fato impunível, já que não atinge bem jurídico de vítima diversa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A destruição da coisa já subtraída é desdobramento do furto: atinge o mesmo patrimônio da mesma vítima, que já tinha sido lesado. Por isso o dano posterior é absorvido pela consunção, na forma de pós-fato impunível. Se o fato posterior atingisse outra vítima ou outro bem jurídico, haveria novo crime.",
  "pegadinha": "A destruição é, isoladamente, um crime de dano, o que leva a pensar em dois crimes.",
  "conhecimento": "Fato posterior contra o mesmo bem e a mesma vítima: pós-fato impunível.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-10",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Consunção e crime-fim de pena menor",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o falso perdeu toda a utilidade depois do crime-fim; se perdeu, é absorvido.",
  "enunciado": "Segundo o STJ, o uso de documento falso que se exaure no descaminho, sem outra potencialidade lesiva, é absorvido por este, ainda que o crime-fim tenha pena menor que a cominada ao crime-meio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em tese fixada em recurso repetitivo, o STJ aplicou a consunção ao falso usado apenas para iludir o pagamento do tributo no descaminho, mesmo sendo menor a pena do descaminho. O que importa é que o falso se esgote no crime-fim. A mesma lógica vale para o falso que se exaure no estelionato (Súmula 17 do STJ).",
  "pegadinha": "A ideia de que o crime mais grave não pode ser absorvido pelo mais leve parece intuitiva, mas não é a regra.",
  "conhecimento": "A consunção olha a relação de meio e fim, e não qual pena é maior.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-11",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Conflito aparente e classificação das normas penais",
  "subassunto": "Alternatividade",
  "dificuldade": 5,
  "raciocinio": "Verifique se é o mesmo objeto e o mesmo contexto; se for, há um só crime.",
  "enunciado": "Quem adquire um veículo sabendo ser produto de crime e, em seguida, o transporta e o oculta em galpão responde por três receptações em concurso material, porque cada verbo do tipo constitui crime autônomo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A receptação é tipo misto alternativo, de ação múltipla ou conteúdo variado: adquirir, receber, transportar, conduzir ou ocultar a mesma coisa, no mesmo contexto, configura crime único. É o princípio da alternatividade. Os vários verbos podem pesar na pena-base, mas não multiplicam o crime.",
  "pegadinha": "Contar um crime por verbo parece rigoroso, mas ignora a alternatividade.",
  "conhecimento": "Vários verbos do mesmo tipo, mesmo objeto e mesmo contexto: crime único.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-12",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo, culpa e crime preterdoloso",
  "subassunto": "Culpa imprópria",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o agente queria o resultado; se queria, mas por erro evitável, é culpa imprópria.",
  "enunciado": "Quem, por erro evitável, supõe estar sendo atacado e atira para matar o suposto agressor responde por crime culposo, se previsto, e admite-se tentativa nessa culpa imprópria, já que o resultado foi querido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na culpa imprópria, por extensão ou assimilação, o agente quer o resultado, mas age por erro evitável sobre uma situação que, se existisse, tornaria a ação legítima. A lei manda puni-lo a título de culpa. Como há vontade dirigida ao resultado, admite-se tentativa, exceção à regra de que crime culposo não a admite.",
  "pegadinha": "A regra geral é que crime culposo não admite tentativa; esta é a exceção.",
  "conhecimento": "Culpa imprópria: resultado querido, punição a título de culpa e tentativa possível.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-13",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo, culpa e crime preterdoloso",
  "subassunto": "Dolo alternativo",
  "dificuldade": 5,
  "raciocinio": "Veja qual era o resultado mais grave aceito; é por ele que o agente responde, consumado ou tentado.",
  "enunciado": "Quem dispara contra a vítima aceitando, indiferentemente, feri-la ou matá-la, e apenas a fere, responde por lesão corporal consumada, pois, no dolo alternativo, prevalece o resultado efetivamente produzido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No dolo alternativo, a vontade se dirige a um ou outro resultado com a mesma intensidade. A doutrina majoritária entende que o agente responde pelo resultado mais grave que aceitou: se apenas feriu, responde por tentativa de homicídio, já que também quis matar.",
  "pegadinha": "Parece justo punir só o que aconteceu, mas a vontade de matar também existia.",
  "conhecimento": "Dolo alternativo: responde pelo resultado mais grave querido, ainda que tentado.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-14",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo, culpa e crime preterdoloso",
  "subassunto": "Preterdolo e tentativa",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o resultado mais grave era querido; se não era, não há como tentá-lo.",
  "enunciado": "Por ser culposo o resultado agravador, o crime preterdoloso não admite tentativa: se a vítima da agressão dolosa sobrevive, o agressor responde pela lesão corporal, e não por tentativa de lesão seguida de morte.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No preterdolo há dolo na conduta anterior e culpa no resultado mais grave. Como não se tenta o que não se quer, não existe tentativa do resultado culposo. Se a morte não ocorre, sobra apenas o crime doloso antecedente, a lesão corporal, com a gravidade que tiver causado.",
  "pegadinha": "A expressão tentativa de lesão seguida de morte soa técnica, mas descreve algo que não existe.",
  "conhecimento": "Preterdolo: dolo antes, culpa depois; não admite tentativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-15",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo, culpa e crime preterdoloso",
  "subassunto": "Dolo genérico e específico",
  "dificuldade": 5,
  "raciocinio": "Procure no tipo uma finalidade além do verbo; se ela falta no caso, não há crime.",
  "enunciado": "Quem subtrai veículo alheio só para dar uma volta e o devolve intacto, logo depois, no mesmo local, pratica furto, pois o dolo genérico de subtrair basta à tipicidade, sendo irrelevante a finalidade de ficar com a coisa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O furto exige, além da vontade de subtrair, uma finalidade especial: ter a coisa para si ou para outrem, de forma definitiva. Sem esse elemento subjetivo especial, antes chamado dolo específico, o fato é atípico. É o chamado furto de uso, quando a coisa é devolvida rapidamente, intacta e no mesmo lugar.",
  "pegadinha": "O item diz que o dolo genérico basta, ignorando o fim especial que o tipo exige.",
  "conhecimento": "Quando o tipo exige finalidade especial, a vontade de praticar o verbo não basta.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-16",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Concurso de pessoas",
  "subassunto": "Autoria mediata",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o executor é culpável; se não é, quem o manipulou é o autor do crime.",
  "enunciado": "Quem convence pessoa com grave doença mental, incapaz de entender o caráter ilícito do fato, a incendiar a casa de um desafeto é autor mediato do crime, e não partícipe, pois usa o executor como mero instrumento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na autoria mediata, o agente domina o fato usando outra pessoa que age sem culpabilidade, como o inimputável, o coagido de forma irresistível ou quem foi induzido em erro. Não há concurso de pessoas com o executor: o autor mediato responde pelo crime como se o tivesse executado.",
  "pegadinha": "Como o agente só convence, parece participação por induzimento, mas o executor não tem culpabilidade.",
  "conhecimento": "Executor sem culpabilidade usado como instrumento: quem o usa é autor mediato.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-17",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Concurso de pessoas",
  "subassunto": "Domínio do fato",
  "dificuldade": 5,
  "raciocinio": "Procure a prova do controle efetivo; sem ela, a imputação seria objetiva, o que o Direito Penal proíbe.",
  "enunciado": "Pela teoria do domínio do fato, o dirigente de uma empresa pode ser punido como autor de crime cometido por subordinados com base apenas na posição hierárquica, dispensando-se a prova de que tenha controlado a conduta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A teoria do domínio do fato serve para dizer quem é autor, isto é, quem controla se e como o crime acontece. Ela não autoriza responsabilidade penal objetiva. O STJ já decidiu que o simples cargo de direção não basta: é preciso demonstrar que o agente efetivamente comandou, determinou ou controlou a prática do crime.",
  "pegadinha": "A teoria é associada a chefes e mandantes, e o item usa isso para sugerir punição pelo simples posto.",
  "conhecimento": "Domínio do fato exige controle real da conduta, nunca apenas o cargo.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-18",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Concurso de pessoas",
  "subassunto": "Participação de menor importância",
  "dificuldade": 5,
  "raciocinio": "Veja se o agente executou o verbo do tipo; se executou, é coautor e não tem a redução.",
  "enunciado": "A redução de pena de um sexto a um terço prevista para a participação de menor importância é restrita ao partícipe, não alcançando o coautor que executou o núcleo do tipo, ainda que sua contribuição tenha sido pequena.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Código Penal fala em participação de menor importância. O STJ entende que ela não se aplica ao coautor, porque quem realiza o verbo do tipo ou divide o domínio do fato não tem atuação secundária. A redução fica para o partícipe cuja colaboração foi pouco relevante para o crime.",
  "pegadinha": "A ideia de contribuição pequena serve tanto para um quanto para o outro, mas a regra vale só para o partícipe.",
  "conhecimento": "Menor importância: só para o partícipe; o coautor não tem essa redução.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-19",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tentativa, desistência e crime impossível",
  "subassunto": "Flagrante esperado",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a ideia do crime partiu dos autores; se partiu e a polícia só esperou, há tentativa.",
  "enunciado": "Avisados de que um grupo roubaria um caminhão de cargas, policiais ficaram de tocaia sem incentivar ninguém e prenderam os autores no início da execução; segundo súmula do STF, há crime impossível, por ser inviável a consumação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A súmula do STF trata do flagrante preparado: a polícia provoca o crime e, ao mesmo tempo, torna impossível a consumação. No caso, a polícia só aguardou, sem induzir ninguém: é flagrante esperado, válido, e os presos respondem por tentativa de roubo.",
  "pegadinha": "Nos dois casos a consumação foi barrada pela polícia; o que muda é quem provocou o crime.",
  "conhecimento": "Polícia que induz e impede a consumação: crime impossível. Polícia que só aguarda: flagrante válido.",
  "origem": "inedita"
 },
 {
  "id": "mn-penal-geral-x04-1-20",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tentativa, desistência e crime impossível",
  "subassunto": "Impropriedade relativa do objeto",
  "dificuldade": 5,
  "raciocinio": "Pergunte se havia algo a ser subtraído naquela situação; se havia, a impropriedade é relativa.",
  "enunciado": "O batedor de carteiras que enfia a mão no bolso vazio da vítima, quando o dinheiro estava em outro bolso, responde por tentativa de furto, pois a impropriedade do objeto é apenas relativa, e não absoluta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime impossível exige meio absolutamente ineficaz ou objeto absolutamente impróprio. Se a vítima tinha dinheiro consigo, o objeto existia e podia ser atingido; a frustração foi acidental. Pela teoria objetiva temperada, a impropriedade relativa leva à tentativa punível. Seria crime impossível se a vítima não levasse nada.",
  "pegadinha": "O bolso estava vazio, e isso induz a pensar em objeto impróprio.",
  "conhecimento": "Objeto ausente por completo: crime impossível. Objeto presente, mas não alcançado: tentativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-01",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Cautelares diversas, fiança e liberdade provisória",
  "subassunto": "Cautelares reais e pessoais",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a medida prende ou impõe dever à pessoa, ou se bloqueia patrimônio.",
  "enunciado": "O arresto de bens do acusado, decretado para garantir a futura reparação do dano à vítima, classifica-se como medida cautelar pessoal, pois restringe direitos do próprio acusado, assim como a prisão temporária.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O arresto, ao lado do sequestro e da hipoteca legal, é medida cautelar real: recai sobre o patrimônio para assegurar a reparação do dano, o pagamento de multas ou a perda de bens. Cautelares pessoais, como as prisões e as medidas do art. 319, recaem sobre a pessoa, restringindo sua liberdade ou impondo deveres.",
  "pegadinha": "Classificar pela pessoa atingida, e não pelo objeto sobre o qual a medida recai.",
  "conhecimento": "Recai sobre bens: cautelar real. Recai sobre a pessoa: cautelar pessoal.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Cautelares diversas, fiança e liberdade provisória",
  "subassunto": "Liberdade negada pelo art. 310",
  "dificuldade": 5,
  "raciocinio": "Confira se o preso se encaixa em uma das quatro situações do § 2º.",
  "enunciado": "Preso em flagrante portando arma de fogo de uso restrito, o autuado, segundo o texto do art. 310, § 2º, do CPP, terá a liberdade provisória negada pelo juiz, com ou sem medidas cautelares, regra que a doutrina critica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O § 2º do art. 310 manda o juiz negar a liberdade provisória, com ou sem cautelares, se o agente for reincidente, integrar organização criminosa armada ou milícia, ou portar arma de fogo de uso restrito. A regra é criticada porque o STF já derrubou outras vedações automáticas de liberdade, como a que existia para o tráfico.",
  "pegadinha": "Pensar que a lei prevê só a substituição por cautelares nesses casos.",
  "conhecimento": "Art. 310, § 2º: reincidente, organização armada, milícia ou arma de uso restrito: liberdade negada.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-03",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Cautelares diversas, fiança e liberdade provisória",
  "subassunto": "Subsidiariedade da preventiva",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a decisão aponta fatos do caso ou só repete a gravidade do tipo penal.",
  "enunciado": "Ao decretar a preventiva, o juiz pode afirmar que a gravidade abstrata do crime torna presumivelmente insuficientes as cautelares diversas, sem precisar demonstrar, no caso concreto, por que cada uma delas não bastaria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A preventiva é subsidiária: só cabe quando nenhuma outra medida for suficiente (art. 282, § 6º). O juiz deve justificar, de forma individualizada e com base em elementos concretos, a insuficiência das medidas do art. 319. Fundamentação genérica ou baseada em presunções abstratas não é admitida.",
  "pegadinha": "Aceitar a gravidade em abstrato do crime como motivo suficiente.",
  "conhecimento": "Preventiva: último recurso, com justificativa concreta da insuficiência das demais cautelares.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-04",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Cautelares diversas, fiança e liberdade provisória",
  "subassunto": "Proibição de contato com corréu",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a lei nomeou quem é a pessoa ou só exigiu ligação com o fato.",
  "enunciado": "A proibição de manter contato com pessoa determinada pode alcançar o corréu, e não apenas a vítima ou a testemunha, quando, por circunstâncias ligadas ao fato, o acusado deva permanecer distante dele para proteger a instrução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 319, III, do CPP fala em pessoa determinada, sem limitar a vítima ou testemunha. A medida impede qualquer comunicação com quem, por circunstâncias do fato, o acusado deva manter distância, o que inclui corréus, por exemplo para evitar combinação de versões. É comum em organização criminosa e coação de testemunhas.",
  "pegadinha": "Restringir a medida à vítima, como nas protetivas de violência doméstica.",
  "conhecimento": "Proibição de contato: qualquer pessoa determinada ligada ao fato, inclusive corréu.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-05",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Inquérito policial: conceito e características",
  "subassunto": "Diligência que não pode ser negada",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a infração deixou vestígios.",
  "enunciado": "Requerido pelo ofendido o exame de corpo de delito em lesão que deixou vestígios, o delegado não pode indeferi-lo, embora possa negar, de forma justificada, outras diligências pedidas pelo ofendido ou pelo indiciado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O inquérito é discricionário: o delegado escolhe as diligências e pode negar, fundamentadamente, os pedidos do ofendido ou do indiciado (art. 14). O exame de corpo de delito, porém, nunca pode ser negado quando a infração deixa vestígios (arts. 158 e 184). Essa é a exceção à discricionariedade.",
  "pegadinha": "Achar que a discricionariedade do inquérito não tem exceção.",
  "conhecimento": "Delegado pode negar diligências, menos o exame de corpo de delito.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-06",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Inquérito policial: conceito e características",
  "subassunto": "Oficiosidade e oficialidade",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a frase fala de quem dá início ou de quem conduz a investigação.",
  "enunciado": "Pela oficialidade, o delegado deve instaurar o inquérito de ofício assim que souber de qualquer crime, inclusive o de ação privada, pois a investigação é sempre conduzida por órgão estatal, e não pelo ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A instauração de ofício é a oficiosidade, e vale para a ação pública incondicionada; na ação privada, o inquérito depende de requerimento de quem pode ajuizar a queixa. A oficialidade é outra ideia: a investigação é feita por órgão oficial do Estado, mesmo quando o crime é de ação privada.",
  "pegadinha": "Trocar os dois princípios e estender a instauração de ofício à ação privada.",
  "conhecimento": "Oficiosidade: instaura de ofício (ação pública incondicionada). Oficialidade: órgão oficial investiga.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-04-1-07",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Audiência de custódia e cumprimento da prisão",
  "subassunto": "Prisão perto da eleição",
  "dificuldade": 5,
  "raciocinio": "Conte os dias até a eleição e veja se a prisão está entre as exceções.",
  "enunciado": "Três dias antes da eleição, não pode ser cumprido mandado de prisão preventiva contra eleitor, pois, nesse período, ele só é preso em flagrante, por sentença condenatória por crime inafiançável ou por desrespeito a salvo-conduto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 236 do Código Eleitoral protege o eleitor de cinco dias antes até 48 horas depois da eleição. Nesse intervalo, a prisão só ocorre em flagrante, por sentença condenatória por crime inafiançável ou por desrespeito a salvo-conduto. A preventiva não está entre as exceções e aguarda o fim do período.",
  "pegadinha": "Pensar que a ordem judicial de preventiva sempre pode ser cumprida a qualquer tempo.",
  "conhecimento": "Eleitor: de 5 dias antes a 48 horas depois da eleição, só flagrante, condenação por inafiançável ou salvo-conduto.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-01",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Não autoincriminação",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o ato exige conduta ativa do investigado.",
  "enunciado": "O investigado pode recusar-se a participar da reprodução simulada dos fatos, sem que a recusa configure crime de desobediência ou possa ser interpretada em seu desfavor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O princípio da não autoincriminação garante que ninguém é obrigado a produzir prova contra si mesmo. Ele alcança comportamentos ativos, como participar da reconstituição do crime, soprar o etilômetro ou fornecer material gráfico. A recusa é exercício de direito e não gera desobediência nem presunção de culpa.",
  "pegadinha": "Achar que a reconstituição ordenada pela autoridade é de cumprimento obrigatório.",
  "conhecimento": "Ninguém é obrigado a colaborar ativamente com a prova contra si.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-02",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Execução provisória da pena",
  "dificuldade": 5,
  "raciocinio": "Lembre o marco atual: trânsito em julgado, salvo a exceção do júri.",
  "enunciado": "Segundo o STF, a presunção de inocência não impede a execução da pena depois que a condenação é confirmada por tribunal de segundo grau, ainda que estejam pendentes recursos especial e extraordinário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No julgamento das ações declaratórias sobre o art. 283 do CPP, em 2019, o STF decidiu que a pena só pode ser executada após o trânsito em julgado da condenação. Antes disso, a prisão só cabe como medida cautelar, com fundamento concreto. A confirmação em segundo grau, por si só, não autoriza a execução.",
  "pegadinha": "A posição antiga do STF, de 2016, ainda aparece em muitos materiais.",
  "conhecimento": "Presunção de inocência: em regra, pena só se executa após o trânsito em julgado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-03",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Soberania do júri",
  "dificuldade": 5,
  "raciocinio": "Separe a regra geral da exceção ligada à soberania dos veredictos.",
  "enunciado": "Embora a presunção de inocência impeça, em regra, a execução da pena antes do trânsito em julgado, o STF admite a execução imediata da condenação imposta pelo tribunal do júri, qualquer que seja a pena aplicada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em 2024, o STF fixou que a soberania dos veredictos autoriza a execução imediata da condenação pelo conselho de sentença, independentemente do total da pena. O tribunal afastou o limite de 15 anos previsto no CPP. É a exceção à regra geral de que a pena só se executa após o trânsito em julgado.",
  "pegadinha": "O limite de 15 anos do texto do CPP faz supor que penas menores não se executam.",
  "conhecimento": "Júri: execução imediata da condenação, sem limite mínimo de pena (STF, 2024).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-04",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Prova derivada da ilícita",
  "dificuldade": 5,
  "raciocinio": "Procure no item a exceção que a lei prevê.",
  "enunciado": "As provas derivadas das ilícitas são sempre inadmissíveis no processo penal, ainda que pudessem ser obtidas por uma fonte independente, em razão da teoria dos frutos da árvore envenenada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 157, § 1º, do CPP declara inadmissíveis as provas derivadas das ilícitas, salvo quando não evidenciado o nexo de causalidade entre umas e outras ou quando as derivadas puderem ser obtidas por fonte independente das primeiras. A regra dos frutos da árvore envenenada admite essas exceções.",
  "pegadinha": "A palavra sempre transforma regra com exceções em regra absoluta.",
  "conhecimento": "Prova derivada da ilícita: inadmissível, salvo sem nexo causal ou com fonte independente.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-05",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Duplo grau de jurisdição",
  "dificuldade": 5,
  "raciocinio": "Lembre onde o direito de recorrer aparece de forma expressa.",
  "enunciado": "O duplo grau de jurisdição não está previsto de forma expressa na Constituição, decorre da Convenção Americana de Direitos Humanos e admite exceções, como nas ações penais originárias da Suprema Corte.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Constituição organiza tribunais e recursos, mas não traz o duplo grau como garantia expressa. O direito de recorrer da sentença a juiz ou tribunal superior está na Convenção Americana de Direitos Humanos. Não é absoluto: nos processos de competência originária do STF não há instância revisora acima.",
  "pegadinha": "A importância do princípio faz supor que está escrito na Constituição.",
  "conhecimento": "Duplo grau: implícito na Constituição, expresso na Convenção Americana, com exceções.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-06",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Favor rei e revisão criminal",
  "dificuldade": 5,
  "raciocinio": "Pergunte a quem a revisão criminal pode beneficiar.",
  "enunciado": "O princípio do favor rei explica por que a revisão criminal pode ser ajuizada tanto em favor do condenado quanto contra o réu absolvido, desde que surjam provas novas após o trânsito em julgado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O favor rei orienta a interpretação em favor do acusado quando há dúvida ou conflito de normas. Uma de suas expressões é a revisão criminal, que só existe em favor do condenado (pro reo). Não há revisão criminal contra o réu absolvido, ainda que surjam provas novas depois do trânsito em julgado.",
  "pegadinha": "A ideia de provas novas faz parecer que a revisão serve aos dois lados.",
  "conhecimento": "Revisão criminal: só em favor do condenado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-07",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Acesso do defensor aos autos",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a prova já foi documentada.",
  "enunciado": "Pela Súmula Vinculante 14, o defensor tem acesso amplo a todas as diligências do inquérito, inclusive às interceptações telefônicas ainda em andamento, em respeito à ampla defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 14 garante ao defensor acesso amplo aos elementos de prova já documentados em procedimento investigatório, que digam respeito ao exercício do direito de defesa. Diligências em curso, como uma interceptação ainda em execução, ficam fora do acesso até serem documentadas, para não frustrar a investigação.",
  "pegadinha": "A expressão acesso amplo esconde o limite das diligências em curso.",
  "conhecimento": "Súmula Vinculante 14: acesso ao que já está documentado nos autos.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-08",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Iniciativa probatória do juiz",
  "dificuldade": 5,
  "raciocinio": "Separe a iniciativa supletiva da substituição da acusação.",
  "enunciado": "Mesmo com a estrutura acusatória reforçada em 2019, o juiz pode, de forma pontual, determinar diligências antes da sentença para esclarecer dúvida sobre ponto relevante, segundo o STF.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 156, II, do CPP permite ao juiz determinar, no curso da instrução ou antes da sentença, diligências para dirimir dúvida sobre ponto relevante. Ao julgar a reforma de 2019, o STF manteve essa possibilidade de forma pontual e suplementar, vedando apenas que o juiz substitua a atuação probatória da acusação.",
  "pegadinha": "Supor que o sistema acusatório proíbe qualquer iniciativa do juiz.",
  "conhecimento": "Juiz pode produzir prova de forma suplementar e pontual; não pode substituir a acusação.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-09",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Princípios do processo penal",
  "subassunto": "Autodefesa e falsa identidade",
  "dificuldade": 5,
  "raciocinio": "Separe o direito de calar do ato de mentir sobre a própria identidade.",
  "enunciado": "O princípio da não autoincriminação autoriza o preso a atribuir-se identidade falsa perante a autoridade policial para ocultar mandado de prisão em aberto, sem cometer crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula 522 do STJ afirma que a conduta de atribuir-se falsa identidade perante autoridade policial é típica, ainda que em situação de alegada autodefesa. A não autoincriminação protege o silêncio e a recusa em colaborar, mas não autoriza condutas ativas que enganem a autoridade.",
  "pegadinha": "O direito de não produzir prova contra si parece cobrir qualquer conduta defensiva.",
  "conhecimento": "Falsa identidade perante a polícia é crime, mesmo em autodefesa (Súmula 522 do STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-10",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Início do prazo",
  "dificuldade": 5,
  "raciocinio": "Lembre o marco do processo penal: a data da intimação.",
  "enunciado": "Intimado o réu por carta precatória, o prazo para recorrer começa a correr a partir da data da intimação, e não da juntada aos autos da carta precatória cumprida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Súmula 710 do STF estabelece que, no processo penal, os prazos contam-se da data da intimação, e não da juntada aos autos do mandado ou da carta precatória ou de ordem. É diferença marcante em relação ao processo civil, em que a juntada costuma ser o marco inicial.",
  "pegadinha": "A regra do processo civil, que conta da juntada, confunde o candidato.",
  "conhecimento": "Súmula 710 do STF: prazo penal corre da intimação, não da juntada.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-11",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Prazos do juiz",
  "dificuldade": 5,
  "raciocinio": "Lembre que a decisão mais importante tem o prazo maior.",
  "enunciado": "Contados do termo de conclusão, o juiz tem 5 dias para proferir decisão definitiva e 10 dias para a interlocutória simples, prazos que podem ser excedidos por igual tempo com motivo justo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 800 do CPP fixa 10 dias para decisão definitiva ou interlocutória mista, 5 dias para interlocutória simples e 1 dia para despacho de expediente, contados do termo de conclusão. Com motivo justo, os prazos podem ser excedidos por igual tempo. O item inverteu os prazos.",
  "pegadinha": "A parte correta sobre a prorrogação dá credibilidade aos números trocados.",
  "conhecimento": "Juiz: 10 dias (definitiva ou mista), 5 (interlocutória simples), 1 (expediente).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-12",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Prazos impróprios",
  "dificuldade": 5,
  "raciocinio": "Separe a validade do ato da responsabilidade pelo atraso.",
  "enunciado": "A sentença proferida pelo juiz depois de esgotado o prazo legal é válida, pois os prazos fixados para o magistrado são impróprios e não geram preclusão, sem prejuízo de sanção funcional pelo atraso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os prazos do juiz são impróprios: o descumprimento não impede a prática do ato nem o torna nulo. O atraso injustificado pode gerar consequências administrativas, como a perda de dias de vencimento prevista no art. 801 do CPP, mas a decisão tardia produz todos os efeitos.",
  "pegadinha": "Pensar que o prazo vencido torna nula a decisão.",
  "conhecimento": "Prazo do juiz é impróprio: o ato atrasado vale, mas pode haver sanção funcional.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-13",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Rejeição da denúncia",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o juiz decidiu sobre culpa ou só sobre a admissibilidade.",
  "enunciado": "A decisão que rejeita a denúncia por falta de justa causa é definitiva em sentido estrito, por julgar o mérito da acusação, e deve ser impugnada por apelação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A rejeição da denúncia é decisão interlocutória mista terminativa: encerra o processo sem julgar o mérito. O recurso cabível é o recurso em sentido estrito, previsto no art. 581, I, do CPP. A apelação residual do art. 593, II, só se usa quando a decisão não está no rol do art. 581.",
  "pegadinha": "O fim do processo faz parecer que houve julgamento de mérito.",
  "conhecimento": "Rejeição da denúncia: interlocutória mista terminativa, atacada por recurso em sentido estrito.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-14",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Extinção da punibilidade",
  "dificuldade": 5,
  "raciocinio": "Lembre que a pretensão punitiva é o mérito, e ela é resolvida aqui.",
  "enunciado": "A decisão que declara extinta a punibilidade pela prescrição é definitiva em sentido estrito, pois encerra a relação processual com julgamento do mérito, sem condenar nem absolver o acusado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As decisões definitivas em sentido estrito, ou terminativas de mérito, encerram o processo ou o procedimento com julgamento de mérito, mas sem condenar nem absolver. Exemplos: a que declara extinta a punibilidade, a que resolve a restituição de coisa apreendida e a que levanta o sequestro de bens.",
  "pegadinha": "A ausência de condenação ou absolvição sugere decisão sem mérito.",
  "conhecimento": "Extinção da punibilidade: decisão definitiva em sentido estrito.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-15",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Atos em domingos e feriados",
  "dificuldade": 5,
  "raciocinio": "Separe atos comuns de sessões de julgamento.",
  "enunciado": "Os atos processuais, como a citação e a intimação, não podem ser praticados em domingos e feriados, mas a sessão de julgamento iniciada em dia útil prossegue mesmo com a chegada do feriado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 797 do CPP permite a prática dos atos processuais em período de férias, domingos e feriados. A exceção são as sessões de julgamento, que não são marcadas para esses dias; se iniciadas em dia útil, não se interrompem pela superveniência de feriado ou domingo. Só a segunda parte do item está correta.",
  "pegadinha": "A parte certa sobre o julgamento iniciado dá aparência de verdade ao todo.",
  "conhecimento": "Atos podem ocorrer em domingos e feriados; só sessões de julgamento não são marcadas neles.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-16",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Ato inexistente",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o autor do ato tinha jurisdição.",
  "enunciado": "A sentença assinada por juiz já aposentado é considerada ato inexistente, defeito mais grave que a nulidade absoluta, e não se convalida nem mesmo com o trânsito em julgado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na escala dos defeitos, a inexistência é o mais grave: falta ao ato um elemento essencial, como a jurisdição de quem o pratica. O juiz aposentado não tem mais jurisdição. O ato inexistente não chega a produzir efeitos jurídicos e não se convalida, ao contrário de certas nulidades relativas.",
  "pegadinha": "Tratar o caso como simples nulidade, que poderia ser sanada.",
  "conhecimento": "Sentença de quem não tem jurisdição: ato inexistente, que não se convalida.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-17",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Violência doméstica sem violência física",
  "dificuldade": 5,
  "raciocinio": "Veja o contexto do crime, além do meio empregado.",
  "enunciado": "Cabe acordo de não persecução penal no crime de dano praticado contra a ex-companheira, no contexto de violência doméstica, sem violência à pessoa, pois a vedação legal alcança apenas crimes violentos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 28-A, § 2º, IV, do CPP veda o acordo nos crimes praticados no âmbito de violência doméstica ou familiar, ou contra a mulher por razões da condição do sexo feminino. A vedação é autônoma: vale ainda que o crime não tenha violência ou grave ameaça à pessoa.",
  "pegadinha": "A exigência geral de crime sem violência parece ser a única barreira.",
  "conhecimento": "Violência doméstica ou crime contra a mulher por razões de gênero: sem acordo de não persecução.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-18",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Tentativa e pena mínima",
  "dificuldade": 5,
  "raciocinio": "Faça a conta com a redução máxima da tentativa.",
  "enunciado": "Para aferir a pena mínima no acordo de não persecução penal, a tentativa é considerada com a redução máxima de dois terços, de modo que crime com pena mínima de 6 anos, se tentado, pode em tese admitir o acordo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na apuração da pena mínima inferior a 4 anos, consideram-se as causas de aumento e de diminuição aplicáveis ao caso. As de diminuição entram pela fração que mais reduz a pena, e as de aumento, pela que menos aumenta. Com a tentativa, 6 anos reduzidos de dois terços resultam em 2 anos.",
  "pegadinha": "A pena mínima abstrata de 6 anos parece impedir o acordo.",
  "conhecimento": "Diminuição pela fração máxima, aumento pela mínima, no cálculo da pena mínima do acordo.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-19",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Descumprimento do acordo",
  "dificuldade": 5,
  "raciocinio": "Lembre que o acordo não é pena; descumprido, volta a acusação.",
  "enunciado": "Descumprido o acordo de não persecução penal, o Ministério Público comunica o juízo para a rescisão e o posterior oferecimento de denúncia, e o descumprimento pode justificar a recusa da suspensão condicional do processo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 28-A, § 10, prevê que, descumprida qualquer condição, o MP comunica o juízo para rescindir o acordo e depois oferecer denúncia. O § 11 permite que o descumprimento seja usado como justificativa para o eventual não oferecimento da suspensão condicional do processo.",
  "pegadinha": "Imaginar que o juiz converte o acordo descumprido em pena.",
  "conhecimento": "Descumpriu: rescisão, denúncia e possível recusa da suspensão condicional do processo.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-20",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Prestação de serviço no acordo",
  "dificuldade": 5,
  "raciocinio": "Grave a fração própria do acordo: um a dois terços.",
  "enunciado": "No acordo de não persecução penal, a prestação de serviço à comunidade é fixada pelo tempo correspondente à pena mínima do crime, diminuída de um sexto a um terço, em local indicado pelo juízo da execução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 28-A, III, prevê prestação de serviço à comunidade por período correspondente à pena mínima cominada, diminuída de um a dois terços, em local indicado pelo juízo da execução. A fração do item está errada, embora o restante corresponda à lei.",
  "pegadinha": "A fração de 1/6 a 1/3 lembra outras causas de diminuição do Código Penal.",
  "conhecimento": "Serviço comunitário no acordo: pena mínima reduzida de 1/3 a 2/3.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-21",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Termo circunstanciado e flagrante",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o autor assumiu o compromisso.",
  "enunciado": "Ao autor de infração de menor potencial ofensivo que, após o termo circunstanciado, assume o compromisso de comparecer ao juizado não se impõe prisão em flagrante nem se exige fiança, o que muda se ele recusar o compromisso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 69, parágrafo único, da Lei 9.099/1995 dispensa a prisão em flagrante e a fiança quando o autor do fato é encaminhado ao juizado ou assume o compromisso de lá comparecer. Se ele se recusa a assumir esse compromisso, a autoridade pode lavrar o auto de prisão em flagrante.",
  "pegadinha": "Achar que a infração de menor potencial ofensivo nunca admite flagrante.",
  "conhecimento": "Compromisso de comparecer ao juizado: sem auto de prisão e sem fiança. Recusa: flagrante possível.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-22",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Acordo de não persecução penal e juizado",
  "subassunto": "Transação descumprida",
  "dificuldade": 5,
  "raciocinio": "Lembre que a transação não é condenação.",
  "enunciado": "Descumprida a pena restritiva de direitos fixada em transação penal homologada, o juiz a converte em pena privativa de liberdade, já que a homologação faz coisa julgada material.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 35 dispõe que a homologação da transação penal não faz coisa julgada material. Descumpridas suas cláusulas, retoma-se a situação anterior: o MP pode oferecer denúncia ou requisitar inquérito. Não há conversão em pena privativa de liberdade, que exigiria processo e condenação.",
  "pegadinha": "A palavra homologação faz pensar em decisão definitiva.",
  "conhecimento": "Transação descumprida: volta a situação anterior (Súmula Vinculante 35).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-23",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada",
  "subassunto": "Juízo incompetente",
  "dificuldade": 5,
  "raciocinio": "Pergunte quando a vítima exerceu o direito.",
  "enunciado": "A queixa oferecida dentro do prazo de seis meses, ainda que perante juízo incompetente, impede a decadência, mesmo que a remessa ao juízo competente ocorra depois do fim do prazo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O prazo decadencial se cumpre com o exercício tempestivo do direito de queixa. Para a jurisprudência, o ajuizamento no prazo, mesmo em juízo incompetente, demonstra a vontade de processar e afasta a decadência. A posterior remessa dos autos ao juízo competente não prejudica o querelante.",
  "pegadinha": "A ideia de que só a queixa no juízo certo interrompe o prazo.",
  "conhecimento": "Queixa no prazo, mesmo em juízo incompetente: sem decadência.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-24",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada",
  "subassunto": "Silêncio sobre o perdão",
  "dificuldade": 5,
  "raciocinio": "Lembre o efeito do silêncio no art. 58.",
  "enunciado": "Concedido o perdão nos autos, o querelado é intimado para dizer, em três dias, se o aceita, e o seu silêncio importa recusa, de modo que a ação penal privada prossegue.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O perdão é ato bilateral: só extingue a punibilidade se for aceito. Pelo art. 58 do CPP, o querelado é intimado para dizer, em três dias, se o aceita, com a ciência de que o silêncio importará aceitação. O item inverteu o efeito do silêncio.",
  "pegadinha": "A bilateralidade do perdão faz supor que só a aceitação expressa vale.",
  "conhecimento": "Perdão: 3 dias para responder; o silêncio vale como aceitação.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-1-25",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada",
  "subassunto": "Pedido de condenação",
  "dificuldade": 5,
  "raciocinio": "Lembre que a disponibilidade é traço da ação privada.",
  "enunciado": "Assim como o juiz pode condenar na ação penal pública mesmo com o pedido de absolvição do Ministério Público, na ação privada exclusiva a falta de pedido de condenação nas alegações finais não impede a condenação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na ação pública, o art. 385 do CPP permite ao juiz condenar ainda que o MP peça absolvição. Na ação privada exclusiva, a regra é outra: deixar de formular pedido de condenação nas alegações finais gera perempção (art. 60, III), com extinção da punibilidade.",
  "pegadinha": "A comparação com a ação pública, correta na primeira parte, induz ao erro.",
  "conhecimento": "Ação privada: sem pedido de condenação nas alegações finais, há perempção.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-2-01",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Atos, prazos e decisões judiciais",
  "subassunto": "Decisões subjetivamente plúrimas e complexas",
  "dificuldade": 5,
  "raciocinio": "Ver se os membros do órgão têm a mesma função (plúrima) ou funções diferentes (complexa).",
  "enunciado": "A decisão proferida por câmara ou turma de tribunal, órgão colegiado homogêneo, classifica-se como subjetivamente complexa, da mesma forma que a sentença do tribunal do júri.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Decisão de órgão colegiado homogêneo, como câmaras, turmas e seções dos tribunais, é subjetivamente plúrima. Subjetivamente complexa é a de órgão colegiado heterogêneo, como o júri, em que os jurados decidem sobre o crime e a autoria e o juiz presidente fixa a pena.",
  "pegadinha": "Chamar de complexa toda decisão tomada por mais de uma pessoa.",
  "conhecimento": "Plúrima: colegiado homogêneo. Complexa: colegiado heterogêneo, como o júri.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-06-2-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Flagrante pelos crimes do inciso VII",
  "dificuldade": 5,
  "raciocinio": "Ligar o crime da lista do inciso VII ao § 2º do art. 5º, que trata do flagrante.",
  "enunciado": "O preso em flagrante por crime contra a liberdade sexual é submetido à identificação criminal com coleta de material biológico para obtenção do perfil genético, ainda que apresente documento civil íntegro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Desde a Lei nº 15.295/2025, o art. 5º, § 2º, da Lei nº 12.037/2009 manda identificar criminalmente, com coleta de material biológico para o perfil genético, quem é preso em flagrante por um dos crimes do inciso VII do art. 3º, entre eles os crimes contra a liberdade sexual.",
  "pegadinha": "Achar que, no flagrante, o documento civil íntegro afasta a identificação criminal e que o perfil genético só vem depois da denúncia.",
  "conhecimento": "No flagrante pelos crimes do inciso VII, há identificação criminal com perfil genético mesmo com documento.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-07-1-01",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Perfil genético na identificação criminal",
  "dificuldade": 5,
  "raciocinio": "Separe o conteúdo da identificação: digitais e foto vêm da lei; material biológico precisa de ordem judicial.",
  "enunciado": "Indiciado solto por furto simples apresenta carteira de identidade com rasura evidente. Nesse caso, a autoridade policial pode submetê-lo à identificação criminal e incluir nela a coleta de material biológico para obter seu perfil genético, independentemente de decisão judicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A rasura autoriza a identificação criminal (Lei 12.037/2009, art. 3º, I), feita pelos processos datiloscópico e fotográfico. A coleta de material biológico depende de decisão judicial na identificação essencial às investigações (art. 5º, parágrafo único), e o furto simples não está entre os crimes graves que a lei passou a prever em 2025.",
  "pegadinha": "Achar que toda identificação criminal já inclui o perfil genético.",
  "conhecimento": "Rasura dá digitais e foto; material biológico na identificação exige ordem do juiz ou as hipóteses graves da lei.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-01",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Congelamento de dados na internet",
  "dificuldade": 5,
  "raciocinio": "Pergunte se houve decisão judicial antes de mexer nos dados.",
  "enunciado": "Segundo o STF, são nulas as provas obtidas a partir de dados de contas na internet preservados pelo provedor a pedido direto do Ministério Público, sem ordem judicial de quebra de sigilo e fora das hipóteses legais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em 2024, o STF entendeu que o congelamento de dados de contas na internet, solicitado diretamente pelo Ministério Público ao provedor, sem autorização judicial e fora das hipóteses legais, viola o sigilo e a intimidade. As provas obtidas a partir desse material foram declaradas nulas.",
  "pegadinha": "A ideia de que só a entrega do conteúdo, e não sua preservação, exige ordem judicial.",
  "conhecimento": "Dados de internet preservados a pedido direto do MP, sem ordem judicial: prova nula (STF, 2024).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-02",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Exceção da boa-fé",
  "dificuldade": 5,
  "raciocinio": "Lembre as exceções que o art. 157 realmente traz.",
  "enunciado": "A jurisprudência nacional admite a prova obtida por policiais que, de boa-fé, acreditavam agir com base em mandado depois anulado, aplicando a chamada exceção da boa-fé.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A exceção da boa-fé, desenvolvida no direito estrangeiro, permite aproveitar a prova quando o agente acreditava agir conforme a lei. Os tribunais nacionais não a acolhem: as exceções aceitas são a ausência de nexo causal, a fonte independente e, para parte da doutrina, a descoberta inevitável.",
  "pegadinha": "O nome técnico da teoria dá aparência de regra aceita.",
  "conhecimento": "Boa-fé do agente não salva a prova ilícita no direito nacional.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-03",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Prova ilegítima",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a norma violada é material ou processual.",
  "enunciado": "Diferentemente da prova ilícita, a prova ilegítima, que viola norma processual, segue o regime das nulidades, e, se a nulidade for relativa, pode ser aproveitada quando a parte não a impugna no momento oportuno.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A prova ilegítima viola regra de direito processual e é tratada pelas nulidades. Na nulidade absoluta, a prova não se usa, embora os tribunais exijam demonstração de prejuízo. Na relativa, há preclusão se a parte não reclama a tempo, e o juiz não a reconhece de ofício.",
  "pegadinha": "Tratar toda prova ilegal pelo mesmo regime de desentranhamento.",
  "conhecimento": "Prova ilegítima: regime das nulidades; a relativa preclui sem impugnação.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-04",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Ilicitude e trancamento da ação",
  "dificuldade": 5,
  "raciocinio": "Verifique se sobram provas sem ligação com a ilícita.",
  "enunciado": "Reconhecida a ilicitude da interceptação telefônica que deu início à investigação, a ação penal deve ser trancada, ainda que existam outras provas válidas e autônomas sobre a autoria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STF, o reconhecimento de uma prova ilícita não leva, por si só, ao trancamento da ação penal. A prova ilícita e as dela derivadas saem dos autos, mas o processo segue se houver outras provas válidas, sem nexo causal com a ilícita, capazes de sustentar a acusação.",
  "pegadinha": "A origem ilícita da investigação parece contaminar tudo.",
  "conhecimento": "Prova ilícita sai dos autos; a ação continua se houver provas autônomas.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-05",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Encontro fortuito de provas",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a diligência original era lícita.",
  "enunciado": "Na interceptação telefônica autorizada para apurar tráfico de drogas, a descoberta casual de crime de corrupção praticado por outra pessoa pode fundamentar a investigação desse novo fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a serendipidade, ou encontro fortuito de provas. Se a diligência original é lícita, a prova de outro fato ou de outra pessoa achada por acaso não é ilícita e pode fundamentar decisões sobre o fato descoberto, como a abertura de nova investigação.",
  "pegadinha": "Achar que a autorização judicial limita o uso da prova ao crime investigado.",
  "conhecimento": "Serendipidade: prova achada por acaso em diligência lícita pode ser usada.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-06",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Natureza da prova derivada",
  "dificuldade": 5,
  "raciocinio": "Localize o vício: está na prova de origem, não na derivada.",
  "enunciado": "A prova derivada da ilícita é, em si mesma, obtida de modo regular, e sua inadmissibilidade decorre apenas do nexo causal com a prova ilícita originária, que a contamina.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na teoria dos frutos da árvore envenenada, a prova derivada não tem vício próprio: ela só existe porque a ilícita lhe abriu o caminho. Por isso, desfeito o nexo causal entre uma e outra, ou havendo fonte independente, a derivada pode ser aproveitada.",
  "pegadinha": "Pensar que a derivada também foi obtida por meio ilegal.",
  "conhecimento": "Prova derivada: lícita em si, contaminada pelo nexo causal com a ilícita.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-07",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas ilícitas",
  "subassunto": "Compartilhamento de dados fiscais",
  "dificuldade": 5,
  "raciocinio": "Lembre a tese: integral, formal e sigiloso.",
  "enunciado": "Para o STF, o compartilhamento com o Ministério Público, sem autorização judicial, de dados bancários e fiscais obtidos pelo órgão de fiscalização tributária torna a prova ilícita se for feito na íntegra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No Tema 990, o STF declarou constitucional o compartilhamento com o Ministério Público e a polícia, sem prévia autorização judicial, da íntegra do procedimento fiscalizatório e dos relatórios de inteligência financeira. Exige-se comunicação por canal formal, com garantia de sigilo e controle posterior.",
  "pegadinha": "A proteção do sigilo bancário faz supor que só dados resumidos podem ser repassados.",
  "conhecimento": "Tema 990 do STF: compartilhamento integral, sem ordem judicial, por canal formal e com sigilo.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-08",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Busca e apreensão",
  "subassunto": "Mandado genérico",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o mandado identifica o imóvel alvo.",
  "enunciado": "É nulo o mandado de busca domiciliar genérico, que autoriza vasculhar todas as casas de uma comunidade, pois a ordem deve indicar, o mais precisamente possível, a casa e o nome do morador.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 243, I, do CPP exige que o mandado indique, o mais precisamente possível, a casa da diligência e o nome do proprietário ou morador. O mandado coletivo, que libera buscas em áreas inteiras, não individualiza o alvo e viola a inviolabilidade do domicílio, segundo os tribunais superiores.",
  "pegadinha": "A urgência da operação policial parece justificar ordem genérica.",
  "conhecimento": "Mandado de busca precisa individualizar a casa e o morador.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-09",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Busca e apreensão",
  "subassunto": "Documento em poder do defensor",
  "dificuldade": 5,
  "raciocinio": "Procure a ressalva do corpo de delito.",
  "enunciado": "É vedada, em qualquer hipótese, a apreensão de documento que esteja em poder do defensor do acusado, ainda que o documento constitua o próprio corpo de delito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 243, § 2º, do CPP proíbe a apreensão de documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito. A proteção resguarda a defesa, mas não transforma o advogado em esconderijo para a prova material do crime.",
  "pegadinha": "A expressão em qualquer hipótese apaga a exceção legal.",
  "conhecimento": "Documento com o defensor: não se apreende, salvo se for corpo de delito.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-10",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Busca e apreensão",
  "subassunto": "Busca pessoal no curso da domiciliar",
  "dificuldade": 5,
  "raciocinio": "Lembre as três hipóteses do art. 244.",
  "enunciado": "A busca pessoal dispensa mandado quando determinada no curso de busca domiciliar, como a revista do morador encontrado no imóvel durante o cumprimento da ordem judicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 244 do CPP dispensa mandado para a busca pessoal em três situações: no caso de prisão, quando houver fundada suspeita de posse de arma proibida ou de objetos que constituam corpo de delito, e quando a medida for determinada no curso de busca domiciliar.",
  "pegadinha": "Supor que o mandado para a casa não alcança as pessoas que estão nela.",
  "conhecimento": "Busca pessoal sem mandado: prisão, fundada suspeita ou no curso de busca domiciliar.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-11",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Busca e apreensão",
  "subassunto": "Recusa do morador",
  "dificuldade": 5,
  "raciocinio": "Lembre que o mandado já autoriza vencer a resistência.",
  "enunciado": "Durante o dia, se o morador se recusa a abrir a porta depois da leitura do mandado, os executores devem pedir ao juiz nova autorização para arrombá-la e forçar a entrada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pelo art. 245, § 2º, do CPP, em caso de desobediência do morador, a porta será arrombada e a entrada forçada, sem necessidade de nova ordem. Se o morador continuar resistindo, admite-se o uso de força contra coisas no interior da casa para descobrir o que se procura (§ 3º).",
  "pegadinha": "Pensar que o arrombamento exige ordem judicial específica.",
  "conhecimento": "Desobediência do morador: arromba-se a porta com o próprio mandado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-12",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Busca e apreensão",
  "subassunto": "Moradores ausentes",
  "dificuldade": 5,
  "raciocinio": "Lembre a figura do vizinho no § 4º do art. 245.",
  "enunciado": "Ausentes os moradores, a busca domiciliar autorizada por mandado não pode ser realizada durante o dia, devendo ser adiada até que alguém possa acompanhar a diligência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 245, § 4º, do CPP permite a busca na ausência dos moradores, com arrombamento e uso de força contra coisas, se necessário. Nesse caso, deve ser intimado a assistir à diligência qualquer vizinho, se houver e estiver presente. Ao final, lavra-se auto circunstanciado com duas testemunhas.",
  "pegadinha": "A proteção do domicílio faz supor que a presença do morador é indispensável.",
  "conhecimento": "Casa vazia: a busca prossegue, com vizinho intimado para acompanhar.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-13",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Interrogatório, confissão e acareação",
  "subassunto": "Entrevista com o defensor",
  "dificuldade": 5,
  "raciocinio": "Lembre que o direito vale em toda modalidade de interrogatório.",
  "enunciado": "Em qualquer modalidade de interrogatório, o réu tem direito a entrevista prévia e reservada com seu defensor; na videoconferência, garante-se ainda canal telefônico reservado entre o defensor do presídio e o advogado da sala de audiência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 185, § 5º, do CPP assegura ao réu, em qualquer modalidade de interrogatório, o direito de entrevista prévia e reservada com o defensor. Na videoconferência, garante-se também o acesso a canais telefônicos reservados para comunicação entre o defensor que está no presídio e o advogado presente na sala de audiência.",
  "pegadinha": "Achar que a videoconferência dispensa o contato reservado com a defesa.",
  "conhecimento": "Entrevista prévia e reservada em qualquer interrogatório; na videoconferência, canal reservado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-14",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Interrogatório, confissão e acareação",
  "subassunto": "Silêncio e qualificação",
  "dificuldade": 5,
  "raciocinio": "Separe as duas partes do interrogatório.",
  "enunciado": "O direito ao silêncio alcança todas as perguntas do interrogatório, inclusive as da primeira parte, sobre a qualificação do acusado, que pode deixar de informar nome e dados pessoais sem consequência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O interrogatório tem duas partes: sobre a pessoa do acusado e sobre os fatos. Para a doutrina majoritária, o silêncio protege as respostas sobre os fatos imputados, mas não a qualificação. Recusar dados de identidade pode gerar consequência legal, e mentir sobre eles pode configurar crime.",
  "pegadinha": "A amplitude do direito ao silêncio parece abranger todo o ato.",
  "conhecimento": "Silêncio: cobre os fatos, não a qualificação do acusado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-15",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Interrogatório, confissão e acareação",
  "subassunto": "Intimação da videoconferência",
  "dificuldade": 5,
  "raciocinio": "Grave o número do § 3º do art. 185: dez dias.",
  "enunciado": "O interrogatório por videoconferência depende de decisão fundamentada, e as partes devem ser intimadas dessa decisão com dez dias de antecedência da realização do ato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 185, § 2º, do CPP permite a videoconferência de forma excepcional, por decisão fundamentada, em hipóteses como risco à segurança pública ou relevante dificuldade de comparecimento. O § 3º determina que as partes sejam intimadas da decisão com 10 dias de antecedência.",
  "pegadinha": "Confundir esse prazo com outros prazos curtos do processo.",
  "conhecimento": "Videoconferência: decisão fundamentada e intimação das partes com 10 dias de antecedência.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-16",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Interrogatório, confissão e acareação",
  "subassunto": "Acareação entre ofendidos",
  "dificuldade": 5,
  "raciocinio": "Lembre que o art. 229 inclui expressamente os ofendidos.",
  "enunciado": "A acareação é admitida entre acusados, entre testemunhas e entre acusado e testemunha, mas não entre as pessoas ofendidas, cujas declarações não podem ser confrontadas entre si.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 229 do CPP admite a acareação entre acusados, entre acusado e testemunha, entre testemunhas, entre acusado ou testemunha e a pessoa ofendida, e entre as pessoas ofendidas, sempre que divergirem em declarações sobre fatos ou circunstâncias relevantes.",
  "pegadinha": "A lista correta do início faz parecer que a enumeração está completa.",
  "conhecimento": "Acareação cabe também entre ofendidos e entre ofendido e acusado ou testemunha.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-17",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Prova testemunhal",
  "subassunto": "Arguição de suspeição",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o caso está entre os de proibição ou dispensa legal.",
  "enunciado": "Arguida a suspeição da testemunha por amizade íntima com o réu, o juiz não a exclui: consigna a arguição e a resposta, e a testemunha depõe, cabendo ao juiz valorar o depoimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 214 do CPP permite às partes, antes do depoimento, contraditar a testemunha ou arguir circunstâncias que a tornem suspeita. O juiz consigna a contradita e a resposta, mas só exclui a testemunha ou deixa de compromissá-la nos casos de proibição ou dispensa previstos nos arts. 207 e 208.",
  "pegadinha": "A amizade íntima parece impedir o depoimento.",
  "conhecimento": "Suspeição não exclui a testemunha; só proibição e dispensa têm esse efeito.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-18",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Prova testemunhal",
  "subassunto": "Depoimento por escrito",
  "dificuldade": 5,
  "raciocinio": "Lembre a regra do art. 204 e a exceção restrita às altas autoridades.",
  "enunciado": "A testemunha comum pode trazer seu depoimento por escrito, desde que o leia em audiência e confirme o conteúdo perante o juiz e as partes, que poderão formular perguntas em seguida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 204 do CPP determina que o depoimento seja prestado oralmente, sem que se permita à testemunha trazê-lo por escrito. Admite-se apenas breve consulta a apontamentos. O depoimento escrito é exceção reservada a algumas autoridades, como o Presidente e o Vice-Presidente da República.",
  "pegadinha": "A leitura em audiência parece suprir a exigência de oralidade.",
  "conhecimento": "Testemunha comum depõe oralmente; só pode consultar breves apontamentos.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-19",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Prova testemunhal",
  "subassunto": "Apreciações pessoais",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a impressão faz parte do próprio relato.",
  "enunciado": "O juiz não permite que a testemunha manifeste suas apreciações pessoais sobre os fatos, salvo quando essas impressões forem inseparáveis da narrativa do que ela presenciou.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 213 do CPP impede que a testemunha emita opiniões pessoais, pois sua função é relatar fatos que percebeu. A exceção são as impressões inseparáveis da narrativa, como dizer que o motorista parecia embriagado ao descrever como ele dirigia e falava.",
  "pegadinha": "Supor que toda impressão pessoal é proibida.",
  "conhecimento": "Testemunha narra fatos; opinião só quando inseparável do relato.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x02-1-20",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Prova testemunhal",
  "subassunto": "Servidor civil como testemunha",
  "dificuldade": 5,
  "raciocinio": "Separe militares de funcionários públicos civis no art. 221.",
  "enunciado": "O policial rodoviário arrolado como testemunha é requisitado diretamente ao seu superior hierárquico, como ocorre com os militares, dispensando-se a expedição de mandado de intimação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 221 do CPP prevê que os militares serão requisitados à autoridade superior. Para os funcionários públicos civis, a regra é outra: expede-se mandado de intimação, e sua expedição deve ser imediatamente comunicada ao chefe da repartição, com indicação do dia e da hora do depoimento.",
  "pegadinha": "A atividade policial faz supor o mesmo tratamento dado aos militares.",
  "conhecimento": "Militar: requisição ao superior. Servidor civil: mandado e comunicação ao chefe da repartição.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-01",
  "materia": "proc",
  "aula": "proc-03",
  "topico": "Exame de corpo de delito e perícias",
  "subassunto": "Exame indireto pela prova testemunhal",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o vestígio ainda existia quando o exame deveria ter sido feito.",
  "enunciado": "Lançado o corpo da vítima de homicídio em alto-mar e nunca encontrado, a prova testemunhal pode suprir a falta do exame de corpo de delito, e a ausência do laudo não gera nulidade, pois o exame direto tornou-se impossível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 167 do CPP permite que a prova testemunhal supra a falta do exame quando os vestígios desapareceram. A nulidade do art. 564, III, b, só alcança a falta do exame que era possível de fazer. Como o corpo nunca foi achado, não havia vestígio a examinar, e os relatos de quem viu o fato sustentam a materialidade. A confissão isolada, porém, nunca faz esse papel.",
  "pegadinha": "Achar que, sem corpo, nunca há prova da materialidade do homicídio.",
  "conhecimento": "Vestígio desaparecido: testemunha supre (art. 167). Exame possível e não feito: nulidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Autoria ignorada",
  "dificuldade": 5,
  "raciocinio": "Pergunte se já existe alguém para ser encaminhado ao Juizado.",
  "enunciado": "Constatado dano simples em muro de residência, sem nenhum indício de quem o praticou, a autoridade policial não lavra termo circunstanciado, mas instaura inquérito por portaria, embora a infração seja de menor potencial ofensivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O termo circunstanciado pressupõe autor identificado, que será encaminhado ao Juizado ou assumirá o compromisso de comparecer. Sem autoria conhecida, não há quem levar à audiência preliminar, e o caminho é o inquérito, instaurado por portaria, até que o autor seja descoberto. A pena baixa, sozinha, não garante o procedimento simplificado.",
  "pegadinha": "Pensar que toda infração de menor potencial gera termo circunstanciado.",
  "conhecimento": "Menor potencial com autor desconhecido: inquérito por portaria, não termo circunstanciado.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-03",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Complexidade da apuração",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a apuração cabe na simplicidade e na rapidez do juizado.",
  "enunciado": "Por ser a natureza da infração fixada pela pena máxima, a contravenção que exija perícias demoradas e diligências em várias cidades seguirá apurada por termo circunstanciado, pois a complexidade não afasta o rito simplificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A complexidade da investigação justifica a instauração de inquérito mesmo na infração de menor potencial ofensivo. O rito dos juizados se orienta pela simplicidade, celeridade e informalidade, e esses princípios não se conciliam com apurações longas e cheias de diligências. Nesse caso, a autoridade instaura inquérito, e a pena baixa não impede essa escolha.",
  "pegadinha": "Confundir o critério que define a infração (pena) com o que define o instrumento de apuração.",
  "conhecimento": "Menor potencial, mas apuração complexa: inquérito policial.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-04",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Condução à delegacia",
  "dificuldade": 5,
  "raciocinio": "Separe as fases do flagrante e veja qual delas a lei afasta.",
  "enunciado": "O policial que surpreende o autor de vias de fato não pode conduzi-lo à delegacia, porque, na infração de menor potencial ofensivo, é vedada qualquer etapa da prisão em flagrante, inclusive a captura e a condução coercitiva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O flagrante é um procedimento que começa na captura e termina na lavratura do auto. Na infração de menor potencial, o que normalmente não se perfaz é o auto de prisão. A condução do autor à delegacia é permitida e até necessária, pois é lá que se lavra o termo e se colhe o compromisso de comparecer ao Juizado.",
  "pegadinha": "Tomar a frase não cabe flagrante como proibição de levar o autor à delegacia.",
  "conhecimento": "Menor potencial: captura e condução podem ocorrer; o que se evita é o auto de prisão.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-05",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Recusa ao compromisso",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o autor foi ao Juizado ou assinou o compromisso.",
  "enunciado": "Lavrado o termo circunstanciado por dano simples, o autor que não pode ser levado de imediato ao Juizado e se recusa a assumir o compromisso de comparecer poderá ser autuado em flagrante, pois o benefício depende dessa conduta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O parágrafo único do art. 69 da Lei 9.099/1995 afasta a prisão em flagrante e a fiança somente quando o autor é encaminhado imediatamente ao Juizado ou assume o compromisso de ir. Sem nenhuma das duas condutas, lavra-se o auto de prisão em flagrante. A exceção fica com o usuário de drogas, para quem não há prisão nem com a recusa.",
  "pegadinha": "Imaginar que a infração de menor potencial nunca admite prisão em flagrante.",
  "conhecimento": "Sem encaminhamento imediato e sem compromisso: auto de prisão em flagrante.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-06",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Porte de droga e magistrado",
  "dificuldade": 5,
  "raciocinio": "Lembre que lavrar termo não é investigar, e veja quem a lei pôs primeiro.",
  "enunciado": "Segundo o STF, no porte de droga para consumo pessoal, cabe ao juiz lavrar o termo circunstanciado e requisitar exames, e somente na ausência dele o delegado o fará, sem ofensa ao sistema acusatório, pois esses atos não são investigação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No julgamento sobre os §§ 2º e 3º do art. 48 da Lei 11.343/2006, o STF validou a regra de que o termo é lavrado pelo juiz e, na falta dele, pela autoridade policial. Para a Corte, lavrar o termo e requisitar perícias não são atos de investigação, por isso não comprometem a imparcialidade do magistrado.",
  "pegadinha": "Inverter a ordem e pôr o delegado como primeiro responsável.",
  "conhecimento": "Uso pessoal de droga: termo pelo juiz; delegado só na ausência dele (STF).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-07",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Doutrina e entendimento do STF",
  "dificuldade": 5,
  "raciocinio": "Separe o que diz a doutrina majoritária do que decidiu o Supremo.",
  "enunciado": "Prevaleceu no STF a posição doutrinária de que a autoridade policial do art. 69 da Lei 9.099/1995 é apenas o delegado, por ser o termo substituto do inquérito, que é presidido exclusivamente por ele, e não por outros agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Essa leitura restritiva é da doutrina majoritária, mas não foi a que venceu no STF. A Corte entendeu que o termo apenas constata a infração de menor potencial, não é atividade investigativa e, por isso, não é função privativa da polícia judiciária. Assim, outras autoridades policiais reconhecidas em lei podem lavrá-lo.",
  "pegadinha": "Usar o argumento doutrinário do substituto do inquérito como se fosse a tese vencedora.",
  "conhecimento": "Termo circunstanciado não é investigação: não é exclusivo do delegado (STF).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-08",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Enunciado dos juizados",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o ato exige investigação ou apenas registro da ocorrência.",
  "enunciado": "Enunciado do fórum nacional dos juizados especiais admite que, atendidas as peculiaridades locais, o termo circunstanciado seja lavrado pela polícia civil ou pela militar, embora esta não tenha delegado em sua carreira.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O enunciado 34 do fórum nacional dos juizados especiais prevê a lavratura pela polícia civil ou militar, conforme as peculiaridades locais. Como a polícia militar não tem delegado, o enunciado, somado à posição do STF, confirma que o termo pode ser lavrado por agentes que não sejam delegados de polícia.",
  "pegadinha": "Supor que o termo lavrado por policial militar seja nulo por falta de delegado.",
  "conhecimento": "Fórum dos juizados: termo pela polícia civil ou militar, conforme a realidade local.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-09",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Competência para legislar",
  "dificuldade": 5,
  "raciocinio": "Separe direito processual, privativo, de procedimento e juizados, concorrentes.",
  "enunciado": "Lei estadual que atribui à polícia militar a lavratura do termo circunstanciado é formalmente inválida, por tratar de processo penal, matéria de competência privativa da União, embora o termo não seja ato de investigação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF considerou válida essa lei também no aspecto formal. Para a Corte, o tema se enquadra na competência legislativa concorrente sobre criação, funcionamento e processo do juizado de pequenas causas e sobre procedimentos em matéria processual (art. 24, X e XI, da Constituição). Assim, o estado pode legislar sobre quem lavra o termo.",
  "pegadinha": "Tratar todo tema ligado a processo como privativo da União.",
  "conhecimento": "Lavratura do termo por lei estadual: competência concorrente (art. 24, X e XI).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-10",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Afastamento do lar e vítima homem",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem é a vítima e qual lei rege o caso.",
  "enunciado": "Na ameaça praticada por um irmão contra outro, adultos que moram juntos, o juiz pode determinar o afastamento do autor do lar como medida de cautela, pois a Lei 9.099/1995 prevê a medida em violência doméstica sem distinguir o sexo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O parágrafo único do art. 69 fala em violência doméstica, expressão mais ampla que a violência doméstica e familiar contra a mulher. Quando a vítima é homem, a lei protetiva da mulher não incide, mas a Lei 9.099/1995 se aplica, e com ela a possibilidade de afastar o autor do lar, do domicílio ou do local de convivência com a vítima.",
  "pegadinha": "Achar que o afastamento do lar só existe na lei de proteção à mulher.",
  "conhecimento": "Violência doméstica contra homem: Lei 9.099 aplicável, com afastamento do lar possível.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-11",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Natureza cautelar do afastamento",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a medida restringe a liberdade de ir e vir ou só protege a vítima.",
  "enunciado": "Para determinar o afastamento do autor do lar na infração de menor potencial em violência doméstica, o juiz deve verificar o fumus comissi delicti e o periculum libertatis, os mesmos requisitos exigidos para as prisões cautelares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O afastamento do lar é medida cautelar e exige fumus comissi delicti e periculum in mora, isto é, o perigo de novos danos à vítima pela demora. Não se fala em periculum libertatis, próprio das prisões cautelares, porque aqui não está em jogo a liberdade de locomoção do autor, e sim a proteção imediata da vítima.",
  "pegadinha": "Copiar os requisitos da prisão preventiva para toda medida cautelar.",
  "conhecimento": "Afastamento do lar: fumus comissi delicti e periculum in mora, não periculum libertatis.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-12",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Contravenções e pena máxima",
  "dificuldade": 5,
  "raciocinio": "Pergunte primeiro se a infração é crime ou contravenção.",
  "enunciado": "Somente é infração de menor potencial ofensivo a contravenção penal cuja pena máxima não ultrapasse dois anos; se a prisão simples prevista superar esse limite, a apuração se fará por inquérito, e não por termo circunstanciado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 61 da Lei 9.099/1995 considera de menor potencial ofensivo todas as contravenções penais, sem limite de pena, e os crimes com pena máxima não superior a dois anos, cumulada ou não com multa. O teto de dois anos vale apenas para os crimes. Toda contravenção, portanto, segue em regra o rito dos juizados.",
  "pegadinha": "Aplicar às contravenções o teto de dois anos, que a lei reserva aos crimes.",
  "conhecimento": "Contravenção: sempre menor potencial. Crime: só com pena máxima de até 2 anos.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-13",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Pena máxima de dois anos",
  "dificuldade": 5,
  "raciocinio": "Olhe só a pena máxima de prisão e compare com dois anos.",
  "enunciado": "O crime punido com detenção de seis meses a dois anos e multa é de menor potencial ofensivo, e o autor identificado, surpreendido na prática, terá a ocorrência registrada em termo circunstanciado, e não em inquérito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei considera de menor potencial o crime com pena máxima não superior a dois anos, cumulada ou não com multa. Dois anos exatos estão dentro do limite, e a multa cumulada não altera a classificação. Com autor conhecido e apuração simples, a autoridade lavra o termo e o encaminha ao Juizado.",
  "pegadinha": "Pensar que a multa cumulada ou o limite exato de dois anos retiram o crime do juizado.",
  "conhecimento": "Pena máxima até 2 anos, com ou sem multa: menor potencial ofensivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-14",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Fase preliminar",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem atua no art. 69: a autoridade policial ou o juiz.",
  "enunciado": "A fase preliminar dos juizados criminais divide-se em fase de delegacia e audiência preliminar, e o art. 69 da Lei 9.099/1995, ao tratar da lavratura do termo circunstanciado, disciplina a segunda dessas etapas, perante o juiz.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 69 cuida da fase de delegacia, primeiro momento da fase preliminar. Nela a autoridade policial lavra o termo, encaminha o autor e a vítima ao Juizado e requisita os exames necessários. A audiência preliminar, com a tentativa de composição dos danos e de transação, vem depois e ocorre perante o Juizado.",
  "pegadinha": "Trocar a ordem das duas etapas da fase preliminar.",
  "conhecimento": "Art. 69: fase de delegacia. Depois vem a audiência preliminar.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-15",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Exames periciais no termo",
  "dificuldade": 5,
  "raciocinio": "Releia o que o art. 69 manda a autoridade policial providenciar.",
  "enunciado": "Por ser procedimento simplificado, o termo circunstanciado não admite requisição de exames periciais pela autoridade policial, cabendo ao juiz determiná-los na audiência preliminar, quando o autor e a vítima comparecerem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O próprio art. 69 manda a autoridade policial providenciar as requisições dos exames periciais necessários ao lavrar o termo. O documento traz as declarações do autor, da vítima e das testemunhas e, nos crimes que deixam vestígios, o exame de corpo de delito. A simplicidade do rito não retira da polícia esse dever.",
  "pegadinha": "Confundir procedimento simples com procedimento sem perícia.",
  "conhecimento": "Ao lavrar o termo, a autoridade policial já requisita os exames necessários.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-16",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Socorro no trânsito",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o socorro foi imediato e completo.",
  "enunciado": "O condutor que, após acidente com vítima, foge sem prestar socorro e é alcançado logo depois pode ser autuado em flagrante, pois o código de trânsito só afasta a prisão e a fiança de quem presta pronto e integral socorro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 301 do código de trânsito afasta a prisão em flagrante e a fiança do condutor que presta pronto e integral socorro à vítima. Pela interpretação a contrário, quem não socorre não recebe o benefício, e a autoridade lavra o auto de prisão em flagrante. O socorro parcial ou tardio também não satisfaz a exigência legal.",
  "pegadinha": "Achar que todo crime de trânsito afasta o flagrante, haja ou não socorro.",
  "conhecimento": "Pronto e integral socorro: sem flagrante e sem fiança. Sem socorro: flagrante possível.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-17",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Iniciativa no inciso IV",
  "dificuldade": 5,
  "raciocinio": "Pergunte quem assina a ordem na hipótese do inciso IV.",
  "enunciado": "Na identificação criminal essencial às investigações, a lei prevê que o juiz decida de ofício ou mediante representação do delegado ou requerimento do Ministério Público ou da defesa, e não por simples despacho policial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 3º, IV, da Lei 12.037/2009 condiciona essa hipótese a despacho da autoridade judiciária, que decide de ofício ou por provocação do delegado, do Ministério Público ou da defesa. O delegado não a determina sozinho. Parte da doutrina restringe a atuação de ofício à fase processual, em respeito ao sistema acusatório.",
  "pegadinha": "Esquecer que a defesa também pode provocar a decisão.",
  "conhecimento": "Inciso IV: decisão judicial, de ofício ou a pedido de delegado, MP ou defesa.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-18",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Flagrante por crime do inciso VII",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o crime está na lista do inciso VII e se houve flagrante.",
  "enunciado": "Preso em flagrante por estupro de vulnerável, o autor que apresenta documento civil íntegro será submetido à identificação criminal, com coleta de material biológico para obtenção do perfil genético, desde a Lei 15.295/2025.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O § 2º do art. 5º da Lei 12.037/2009, incluído pela Lei 15.295/2025, manda submeter à identificação criminal, com coleta de material biológico, quem é preso em flagrante por crime do inciso VII do art. 3º. Os crimes sexuais contra vulnerável estão nessa lista. Nesse caso, não é preciso esperar o recebimento da denúncia.",
  "pegadinha": "Pensar que o documento íntegro sempre impede a identificação criminal.",
  "conhecimento": "Flagrante por crime do inciso VII: identificação criminal com perfil genético.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-19",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Vestígio de pessoa indeterminada",
  "dificuldade": 5,
  "raciocinio": "Pergunte de quem é o material: de pessoa certa ou de alguém ainda desconhecido.",
  "enunciado": "O exame de DNA em material biológico de pessoa indeterminada, recolhido no local do crime, depende de autorização judicial, por equiparar-se à identificação criminal pelo perfil genético prevista no inciso IV da lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando o material biológico pertence a pessoa indeterminada, como sangue achado na cena do crime, o exame de DNA não depende de ordem do juiz. Cabe ao delegado determinar a perícia, com base no art. 6º, VII, do CPP. A reserva judicial do inciso IV protege o indiciado identificado, e não alcança vestígio sem dono conhecido.",
  "pegadinha": "Estender a reserva judicial do inciso IV a qualquer exame de DNA.",
  "conhecimento": "Material de pessoa indeterminada: o delegado determina a perícia (CPP, art. 6º, VII).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-20",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Documentos conflitantes",
  "dificuldade": 5,
  "raciocinio": "Pergunte em qual inciso o caso se encaixa e se só o IV pede juiz.",
  "enunciado": "Apresentadas pelo indiciado identidade e carteira de trabalho com datas de nascimento diferentes, a identificação criminal só será possível por ordem judicial, já que nenhum dos documentos tem rasura ou sinal de falsificação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 3º, III, da Lei 12.037/2009 autoriza a identificação criminal quando o indiciado portar documentos de identidade distintos, com informações conflitantes entre si. Essa hipótese não depende de decisão do juiz. A ordem judicial só é exigida no inciso IV, quando a identificação é essencial às investigações.",
  "pegadinha": "Estender a exigência de decisão judicial do inciso IV a todas as hipóteses do art. 3º.",
  "conhecimento": "Documentos com dados conflitantes: identificação criminal cabível sem ordem judicial (art. 3º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-21",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Recusa do condenado",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a pessoa já é condenada e se a coleta é obrigatória.",
  "enunciado": "O condenado por crime hediondo que se recusa a fornecer material biológico para identificação do perfil genético, nos casos de coleta obrigatória previstos na lei de execução penal, comete falta grave.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 9º-A da lei de execução penal prevê a coleta obrigatória do perfil genético de condenados por certos crimes graves, como os hediondos. A recusa do condenado em se submeter ao procedimento constitui falta grave, com reflexos na execução. A regra difere da fase de investigação, em que ninguém é obrigado a produzir prova contra si.",
  "pegadinha": "Achar que a recusa do condenado não gera consequência, como ocorre com o investigado.",
  "conhecimento": "Condenado que recusa a coleta obrigatória: falta grave (LEP, art. 9º-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-22",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Documento antigo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o documento, mesmo verdadeiro, deixa ver quem é a pessoa.",
  "enunciado": "Mesmo com carteira de identidade sem rasura, cabe a identificação criminal se a foto, tirada na infância e muito antiga, impedir a identificação completa do indiciado, pois a lei considera o estado e a distância temporal do documento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 3º, VI, da Lei 12.037/2009 autoriza a identificação criminal quando o estado de conservação, a distância temporal ou a localidade da expedição do documento impossibilitarem a completa identificação dos caracteres essenciais. Documento íntegro, mas que não permite reconhecer a pessoa, não afasta a medida.",
  "pegadinha": "Pensar que só documento rasurado ou falso permite a identificação criminal.",
  "conhecimento": "Documento velho ou que não permite reconhecer a pessoa: identificação criminal possível.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-23",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Organização criminosa sem armas",
  "dificuldade": 5,
  "raciocinio": "Pergunte se havia arma de fogo usada ou disponível para o grupo.",
  "enunciado": "Recebida a denúncia por organização criminosa que não usa nem tem armas de fogo à disposição, o réu civilmente identificado será submetido à identificação criminal, pois todo crime de organização criminosa está no inciso VII.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O inciso VII do art. 3º da Lei 12.037/2009 só inclui a organização criminosa do art. 2º da Lei 12.850/2013 que utilize ou tenha à disposição armas de fogo. Sem esse elemento, o crime não está na lista, e o réu civilmente identificado não passa pela identificação criminal por esse motivo, salvo outra hipótese legal.",
  "pegadinha": "Ler a organização criminosa da lista sem o requisito das armas.",
  "conhecimento": "Inciso VII: só organização criminosa armada, com uso ou disponibilidade de arma de fogo.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-1-24",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Identificação criminal e bancos de dados",
  "subassunto": "Gatilho do inciso VII",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o juiz já recebeu a denúncia.",
  "enunciado": "Oferecida pelo Ministério Público denúncia por estupro contra réu solto e civilmente identificado, ele já deve ser submetido à identificação criminal, pois o inciso VII se aplica desde o oferecimento da acusação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O gatilho do inciso VII é o recebimento da denúncia pelo juiz, e não o oferecimento pelo Ministério Público. Enquanto a peça não for recebida, o réu solto e civilmente identificado não passa pela identificação criminal com base nesse inciso. A exceção é o flagrante pelos crimes da lista, que tem regra própria no § 2º do art. 5º.",
  "pegadinha": "Confundir oferecimento da denúncia com seu recebimento pelo juiz.",
  "conhecimento": "Inciso VII: identificação a partir do recebimento da denúncia, não do oferecimento.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-2-01",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Reclusão e menor potencial ofensivo",
  "dificuldade": 5,
  "raciocinio": "Conferir a pena máxima e ignorar se a pena é de reclusão ou de detenção.",
  "enunciado": "O crime punido com reclusão não é infração de menor potencial ofensivo, ainda que a pena máxima cominada seja de dois anos, porque a lei dos juizados criminais alcança apenas os crimes punidos com detenção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 61 da Lei nº 9.099/1995 considera de menor potencial ofensivo as contravenções e os crimes com pena máxima não superior a dois anos, cumulada ou não com multa. A lei não distingue reclusão de detenção: o critério é só a pena máxima.",
  "pegadinha": "Usar a espécie de pena privativa de liberdade como critério, quando a lei olha apenas a pena máxima.",
  "conhecimento": "Menor potencial ofensivo: contravenção ou crime com pena máxima de até dois anos, seja reclusão, seja detenção.",
  "origem": "inedita"
 },
 {
  "id": "mn-proc-x04-2-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Termo circunstanciado",
  "subassunto": "Contravenção em violência doméstica",
  "dificuldade": 5,
  "raciocinio": "Lembrar que, no ambiente doméstico contra a mulher, a vedação atinge qualquer infração penal.",
  "enunciado": "A vedação à aplicação da lei dos juizados criminais nos casos de violência doméstica e familiar contra a mulher alcança também as contravenções penais, como as vias de fato, apuradas por inquérito, e não por termo circunstanciado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em violência doméstica e familiar contra a mulher, a Lei nº 9.099/1995 não se aplica, e há inquérito, não termo circunstanciado. O STJ firmou que essa vedação vale também para as contravenções, como as vias de fato, e não só para os crimes.",
  "pegadinha": "Achar que, por falar a lei em crimes, a contravenção de vias de fato contra a mulher segue com termo circunstanciado.",
  "conhecimento": "Violência doméstica contra a mulher: sem juizado e sem termo circunstanciado, inclusive nas contravenções.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-01",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Muito e mais: advérbio ou pronome",
  "dificuldade": 5,
  "raciocinio": "Veja a palavra que vem logo depois: substantivo, ou adjetivo e advérbio.",
  "enunciado": "No período “As equipes, muito bem treinadas, receberam mais recursos e muitas viaturas novas”, “muito” é advérbio invariável, enquanto “mais” e “muitas”, por acompanharem substantivos, classificam-se como pronomes indefinidos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Junto de adjetivo ou de outro advérbio, “muito” e “mais” são advérbios e não variam: em “muito bem treinadas”, “muito” intensifica o advérbio “bem”. Ao lado de substantivo, passam a pronomes indefinidos: “mais recursos”, “muitas viaturas”. O “mais” não mostra flexão, mas a classe muda do mesmo modo.",
  "pegadinha": "Achar que “mais”, por não variar na forma, só pode ser advérbio.",
  "conhecimento": "Ao lado de substantivo: pronome; ao lado de adjetivo ou advérbio: advérbio.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-02",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Todo no sentido de completamente",
  "dificuldade": 5,
  "raciocinio": "Troque por “completamente” e veja se a flexão é a usual.",
  "enunciado": "Em “A agente voltou da ocorrência toda molhada”, a flexão de “toda” desrespeita a norma-padrão, pois, com o sentido de “completamente”, o termo é advérbio e deve ficar invariável: “todo molhada”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com o sentido de “completamente”, “todo” costuma concordar com a palavra a que se refere, mesmo funcionando como advérbio: “chegou todo sujo”, “ficou toda molhada”. Essa concordância é uma exceção aceita à invariabilidade do advérbio; logo, “toda molhada” está de acordo com a norma, e a forma imposta no item é que destoa do uso.",
  "pegadinha": "Aplicar a “todo” a regra geral de invariabilidade do advérbio.",
  "conhecimento": "“Todo” = completamente: concorda com o termo a que se refere.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-03",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Advérbios interrogativos",
  "dificuldade": 5,
  "raciocinio": "Transforme em pergunta direta: “Por que deixou?”, “Onde guardou?”.",
  "enunciado": "Em “O condutor não soube explicar por que deixara o acostamento nem onde havia guardado os documentos”, “por que” e “onde” introduzem interrogativas indiretas, valendo, respectivamente, como causa e lugar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Onde”, “quando”, “como” e “por que” são advérbios interrogativos tanto na pergunta direta quanto na indireta, que aparece depois de verbos como “saber” e “explicar”, sem ponto de interrogação. “Por que” é locução adverbial interrogativa de causa e, nesse uso, se escreve separado e sem acento; “onde” indica lugar.",
  "pegadinha": "Pensar que só há interrogativa quando existe ponto de interrogação.",
  "conhecimento": "Pergunta indireta também tem advérbio interrogativo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-04",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Locução adverbial, prepositiva e conjuntiva",
  "dificuldade": 5,
  "raciocinio": "Olhe a última palavra da locução.",
  "enunciado": "Em “A equipe parou a fim de vistoriar a carga, contanto que o motorista colaborasse”, “a fim de” e “contanto que” são locuções adverbiais de finalidade e de condição, já que exprimem circunstâncias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Locução prepositiva termina em preposição e equivale a uma preposição: “a fim de” = “para”. Locução conjuntiva termina em “que” e liga orações: “contanto que” = “desde que”. As duas exprimem finalidade e condição, mas não são locuções adverbiais; locução adverbial é, por exemplo, “a todo momento”.",
  "pegadinha": "Classificar como adverbial toda locução que carrega ideia de circunstância.",
  "conhecimento": "Termina em preposição: prepositiva; termina em “que”: conjuntiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-05",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Com efeito",
  "dificuldade": 5,
  "raciocinio": "Troque por “de fato” e veja se o sentido se mantém.",
  "enunciado": "No período “O laudo apontou falha nos freios; com efeito, o veículo não parou no teste de frenagem”, a locução “com efeito” tem valor conclusivo, equivale a “portanto” e introduz a consequência do que foi dito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Com efeito” é locução adverbial de afirmação: significa “de fato”, “realmente”, e reforça o que já foi dito. No exemplo, o resultado do teste confirma o laudo; não é uma conclusão tirada dele. A troca por “portanto” mudaria a relação entre as orações para conclusão.",
  "pegadinha": "Confundir “com efeito” com conectivos conclusivos por causa da palavra “efeito”.",
  "conhecimento": "“Com efeito” = de fato, realmente: afirmação e reforço.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-06",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Interjeição e locução interjetiva",
  "dificuldade": 5,
  "raciocinio": "Veja se a expressão vale por um grito de emoção.",
  "enunciado": "Nas falas “Psiu, o rádio está chamando!” e “Quem me dera ser escalado no plantão de folga!”, “psiu” é interjeição de chamamento e “quem me dera”, locução interjetiva que exprime desejo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Interjeição é palavra invariável que mostra emoção ou chama a atenção. “Psiu” pode chamar alguém ou mandar calar; no exemplo, chama a atenção para o rádio. “Quem me dera”, com várias palavras, vale por uma interjeição de desejo: é locução interjetiva, como “ai de mim!” e “ora bolas!”.",
  "pegadinha": "Analisar “quem me dera” como oração comum, com sujeito e verbo.",
  "conhecimento": "Várias palavras com valor de interjeição: locução interjetiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-07",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Advérbios de tempo pouco usados",
  "dificuldade": 5,
  "raciocinio": "Teste trocando “amiúde” por “frequentemente”.",
  "enunciado": "Em “Doravante, a fiscalização ocorrerá amiúde nesse trecho”, “doravante” significa “daqui em diante” e “amiúde”, “de vez em quando”, ambos advérbios de tempo que projetam a ação para o futuro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Doravante” significa “daqui em diante” e lança a ação para o futuro. Já “amiúde” significa “com frequência”, “muitas vezes”, e não “de vez em quando”, que sugere pouca frequência. A troca inverte a ideia: o trecho anuncia fiscalização constante, não esporádica.",
  "pegadinha": "Aceitar uma definição próxima, mas com intensidade oposta.",
  "conhecimento": "Amiúde = frequentemente; doravante = daqui em diante.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-08",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Advérbios de modo pouco usados",
  "dificuldade": 5,
  "raciocinio": "Troque cada palavra pelo sinônimo e releia a frase.",
  "enunciado": "Em “Os condutores, adrede combinados, bloquearam a pista, e debalde a equipe tentou dispersá-los”, “adrede” indica ação planejada antes e “debalde”, esforço em vão, ambos advérbios de modo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Adrede” significa “de propósito, combinado antes”; “debalde” significa “em vão”. Os dois exprimem a maneira como a ação ocorreu e se classificam como advérbios de modo, ao lado de “acinte” (de propósito, para provocar) e de locuções como “às pressas” e “à toa”.",
  "pegadinha": "Confundir “adrede” (planejado) com “acinte” (para provocar).",
  "conhecimento": "Adrede: de caso pensado; debalde: em vão; acinte: para provocar.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-09",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Advérbios em -mente fora do modo",
  "dificuldade": 5,
  "raciocinio": "Troque por “talvez”: se couber, é dúvida.",
  "enunciado": "Em “Atualmente, a rodovia possivelmente recebe mais tráfego noturno”, os advérbios em “-mente” não são de modo: “atualmente” indica tempo, e “possivelmente”, afirmação, no grupo de “certamente” e “decerto”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quase todo advérbio em “-mente” é de modo, mas há exceções. “Atualmente” indica tempo, como o item afirma. “Possivelmente”, porém, exprime dúvida, ao lado de “talvez” e “porventura”; quem afirma com segurança são “certamente” e “decerto”.",
  "pegadinha": "Juntar “possivelmente” e “certamente” por terem a mesma terminação.",
  "conhecimento": "-mente nem sempre é modo: atualmente (tempo), certamente (afirmação), possivelmente (dúvida).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-10",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Mal como advérbio",
  "dificuldade": 5,
  "raciocinio": "Troque por “bem”: se couber, é advérbio.",
  "enunciado": "Em “A mal planejada operação terminou sem apreensões”, “mal” modifica o particípio “planejada” e é advérbio, como seria “bem” em “a bem planejada operação”, e não adjetivo ligado a “operação”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Mal” aí não qualifica o substantivo “operação”; ele diz como a operação foi planejada, modificando o particípio “planejada”. Por isso pode ser trocado por “bem” ou por “pessimamente” e não varia. É advérbio de modo, e não adjetivo.",
  "pegadinha": "Achar que “mal” é adjetivo por estar perto de um substantivo.",
  "conhecimento": "“Mal” antes de particípio: advérbio de modo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-11",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Adjetivo com valor de advérbio",
  "dificuldade": 5,
  "raciocinio": "Pergunte: a palavra diz como foi a ação ou como estava o ser?",
  "enunciado": "Em “As viaturas chegaram rápido ao local”, a troca de “rápido” por “rápidas” manteria classe e sentido, pois, nas duas versões, a palavra é adjetivo referente ao substantivo “viaturas”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ligada ao verbo, “rápido” tem valor de advérbio e fica invariável: indica o modo de chegar. Na forma “rápidas”, a palavra passa a adjetivo referente a “viaturas” e descreve o estado delas na chegada. A classe e o sentido mudam.",
  "pegadinha": "Achar que a flexão é só questão de concordância, sem mudança de classe.",
  "conhecimento": "Adjetivo ligado ao verbo vira advérbio e não varia.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-12",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Advérbio e interjeição",
  "subassunto": "Advérbios em -mente em sequência",
  "dificuldade": 5,
  "raciocinio": "Restaure o sufixo e veja se a frase se mantém.",
  "enunciado": "No período “O agente explicou a infração calma e objetivamente”, o sufixo “-mente” pode ficar só no último advérbio, e “calma”, apesar da forma feminina, conserva o valor de advérbio de modo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quando dois advérbios em “-mente” vêm coordenados, a norma permite deixar o sufixo apenas no último: “calma e objetivamente” = “calmamente e objetivamente”. A forma “calma” é a base feminina do advérbio, e não um adjetivo ligado a algum substantivo da frase.",
  "pegadinha": "Tomar “calma” por adjetivo ou substantivo por estar sem o sufixo.",
  "conhecimento": "Dois advérbios em -mente seguidos: o sufixo pode ficar só no último.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-13",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Classe e função",
  "dificuldade": 5,
  "raciocinio": "“Classe gramatical” pede nome de classe: advérbio, adjetivo, substantivo.",
  "enunciado": "Ao pedir a classe gramatical de “ontem” em “Ontem a ponte foi interditada”, a resposta adequada é “adjunto adverbial de tempo”, pois a classe se identifica pelo papel que a palavra exerce na oração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Classe é o tipo da palavra; função é o papel dela na frase. “Ontem” é advérbio de tempo (classe) e exerce a função de adjunto adverbial de tempo. Quem responde “adjunto adverbial” a uma pergunta sobre classe troca a morfologia pela sintaxe.",
  "pegadinha": "Responder com a função quando a prova pede a classe.",
  "conhecimento": "Classe: o que a palavra é. Função: o que ela faz na frase.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-14",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Locuções",
  "dificuldade": 5,
  "raciocinio": "Ache a palavra única que substitui a locução.",
  "enunciado": "Em “O agente agiu com prudência diante de uma ameaça de morte”, “com prudência” equivale a “prudentemente”, locução adverbial, e “de morte” equivale a “mortal”, locução adjetiva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Duas ou mais palavras podem valer por uma classe só. “Com prudência” liga-se ao verbo “agiu” e indica modo: locução adverbial (= prudentemente). “De morte” caracteriza o substantivo “ameaça”: locução adjetiva (= mortal). A troca pela palavra única revela a classe.",
  "pegadinha": "Classificar as duas como adjetivas por começarem com preposição.",
  "conhecimento": "Locução que caracteriza substantivo: adjetiva; que modifica verbo: adverbial.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-15",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Numeral adjetivo e substantivo",
  "dificuldade": 5,
  "raciocinio": "Veja se há substantivo ao lado do numeral.",
  "enunciado": "Em “Duas testemunhas foram ouvidas; as duas confirmaram a versão”, o primeiro “duas” acompanha o substantivo e tem valor adjetivo, enquanto o segundo, sozinho, tem valor de substantivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O numeral muda de papel conforme a companhia. Junto de um substantivo, ele o determina, como faria um adjetivo: “duas testemunhas”. Sem substantivo ao lado, ele próprio é o núcleo do termo, com valor de substantivo: “as duas confirmaram”. Nos dois casos a classe continua sendo numeral.",
  "pegadinha": "Achar que o segundo “duas” deixa de ser numeral.",
  "conhecimento": "Numeral com substantivo: valor adjetivo; sozinho: valor substantivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-16",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Palavras que parecem numerais",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a palavra indica um número exato de posição.",
  "enunciado": "Em “O penúltimo veículo da fila trazia carga de primeira qualidade”, “penúltimo” e “primeira” são numerais ordinais, pois ambos indicam a posição de um elemento dentro de uma série.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Último”, “penúltimo”, “antepenúltimo”, “anterior” e “posterior” são adjetivos, e não numerais. Em “de primeira qualidade”, o ordinal não marca posição: virou adjetivo (= excelente), por derivação imprópria. Nenhum dos dois é numeral ordinal no período.",
  "pegadinha": "Ver ordem em “penúltimo” e esquecer o sentido de “primeira qualidade”.",
  "conhecimento": "Penúltimo, último, anterior: adjetivos. “De primeira” = adjetivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-17",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Numerais coletivos",
  "dificuldade": 5,
  "raciocinio": "Associe lustro a quinquênio.",
  "enunciado": "Em “A duplicação da rodovia durou um lustro, e a interdição da ponte, apenas um tríduo”, “lustro” e “tríduo” são numerais coletivos que indicam, respectivamente, cinco anos e três dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Numerais coletivos indicam um conjunto exato. “Lustro”, como “quinquênio”, equivale a cinco anos; “tríduo” equivale a três dias; “novena”, a nove dias. Outros cobrados: “grosa” (doze dúzias), “biênio” (dois anos) e “decênio” (dez anos).",
  "pegadinha": "Confundir “lustro” com dez anos (decênio).",
  "conhecimento": "Lustro = 5 anos; tríduo = 3 dias; grosa = 12 dúzias.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-18",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Gênero do numeral",
  "dificuldade": 5,
  "raciocinio": "Teste com outra centena: “trezentas” soa normal?",
  "enunciado": "Em “Foram lavradas duzentas autuações durante a operação”, a flexão de “duzentas” está correta, mas apenas por exceção: entre os cardinais, só “um”, “dois” e “duzentos” variam em gênero.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Variam em gênero “um/uma”, “dois/duas” e todas as centenas a partir de “duzentos”: duzentas, trezentas, quatrocentas, e assim por diante. Logo, “duzentas autuações” está correta, mas não por ser um caso isolado: “trezentas multas” e “quinhentas placas” seguem a mesma regra.",
  "pegadinha": "Achar que a variação para em “duzentos”.",
  "conhecimento": "Variam: um, dois e as centenas de duzentos em diante.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-19",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Um: artigo ou numeral",
  "dificuldade": 5,
  "raciocinio": "Tente “um único”: se couber, é numeral.",
  "enunciado": "Em “Apreenderam somente um fuzil no veículo” e “Num dia qualquer, o posto recebeu a denúncia”, o primeiro “um” é numeral, por indicar quantidade, e o segundo, contraído com “em”, é artigo indefinido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Um” é numeral quando indica quantidade exata, o que “somente” deixa claro: um, e não dois. É artigo indefinido quando apresenta algo vago, como em “num dia qualquer” (em + um). O teste é trocar por “um único”: só cabe no primeiro caso.",
  "pegadinha": "Classificar todo “um” como artigo.",
  "conhecimento": "Quantidade: numeral; ser vago: artigo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-20",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "O e a: três classes",
  "dificuldade": 5,
  "raciocinio": "Veja se o “a” concorda com a palavra seguinte.",
  "enunciado": "Em “A equipe seguiu a pé até a ponte e, ali, a encontrou interditada”, o “a” de “a pé” é artigo, o de “a ponte” também é artigo, e o de “a encontrou” é pronome oblíquo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“A” pode ter três classes. Antes de substantivo, determinando-o, é artigo: “a ponte”. Junto do verbo, retomando um ser, é pronome oblíquo: “a encontrou” (= encontrou ela, a ponte). Em locução como “a pé” ou “a trote”, é preposição; tanto que “pé” é masculino e não admitiria artigo feminino.",
  "pegadinha": "Classificar como artigo todo “a” que vem antes de um substantivo.",
  "conhecimento": "“A” antes de substantivo: artigo; junto do verbo: pronome; em locução: preposição.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-21",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Só: denotativa ou adjetivo",
  "dificuldade": 5,
  "raciocinio": "Troque por “sozinho” ou por “apenas”.",
  "enunciado": "Em “Só o motorista fumava charutos” e “O motorista fumava charutos só”, a mudança de posição altera a classe: no primeiro caso, “só” é palavra denotativa de exclusão; no segundo, adjetivo com o sentido de “sozinho”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Só o motorista fumava” = ninguém mais fumava: palavra denotativa de exclusão (= apenas). “Fumava charutos só” = fumava sozinho: adjetivo referente a “motorista”, que iria para o plural com sujeito plural (“fumavam sós”). A posição muda a classe e o sentido.",
  "pegadinha": "Tratar “só” sempre como advérbio.",
  "conhecimento": "Só = apenas: denotativa; só = sozinho: adjetivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-22",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Posição do não",
  "dificuldade": 5,
  "raciocinio": "Pergunte em cada frase: o autor tem certeza ou dúvida?",
  "enunciado": "As frases “Essa versão não pode ser verdadeira” e “Essa versão pode não ser verdadeira” têm o mesmo sentido, pois a posição do “não”, antes ou depois do auxiliar, não interfere na negação do fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A posição do “não” muda o alcance da negação. “Não pode ser verdadeira” nega a possibilidade: exprime certeza de que é falsa. “Pode não ser verdadeira” mantém a possibilidade e nega só o “ser”: exprime dúvida. A primeira é categórica; a segunda, hipotética.",
  "pegadinha": "Achar que o “não” nega a frase toda onde quer que esteja.",
  "conhecimento": "“Não pode ser”: certeza; “pode não ser”: dúvida.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-23",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Substantivo, adjetivo e artigo",
  "subassunto": "Todo e todo o",
  "dificuldade": 5,
  "raciocinio": "Troque por “qualquer” e por “inteira” e veja qual cabe.",
  "enunciado": "Nas ordens “Toda viatura deve ser vistoriada” e “Toda a viatura deve ser vistoriada”, o artigo após “toda” é facultativo e não altera o sentido, que nos dois casos é o de “qualquer viatura”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sem artigo, “toda viatura” significa “qualquer viatura”, cada uma delas. Com artigo, “toda a viatura” significa “a viatura inteira”, em todas as suas partes, como “a viatura toda”. A primeira ordem alcança a frota; a segunda, um único veículo por completo.",
  "pegadinha": "Tratar o artigo como enfeite, sem efeito no sentido.",
  "conhecimento": "Todo + substantivo: qualquer. Todo o + substantivo: inteiro.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-24",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Substantivo, adjetivo e artigo",
  "subassunto": "Sem artigo, sentido geral",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o texto fala de qualquer um ou de um ser certo.",
  "enunciado": "Em “O agente não aceita favor de condutor” e “O agente não aceitou o favor do condutor parado”, a ausência de artigo na primeira frase dá sentido genérico, e o artigo da segunda aponta um ser determinado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sem artigo, o substantivo fica geral: “favor de condutor” é qualquer favor, de qualquer condutor. Com artigo, o ser é certo e identificado: “o favor do condutor parado”, aquele condutor específico. A mesma lógica explica a crase: “em casa” × “na casa da vizinha”.",
  "pegadinha": "Achar que a falta de artigo é erro de redação.",
  "conhecimento": "Sem artigo: sentido geral. Com artigo: ser determinado.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-1-25",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Substantivo, adjetivo e artigo",
  "subassunto": "Artigo que generaliza ou destaca",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a frase fala de um indivíduo ou da categoria inteira.",
  "enunciado": "Em “O motorista profissional precisa de descanso” e “Na corporação, ele é o perito”, o primeiro artigo generaliza, alcançando toda a categoria, e o segundo destaca o ser como o mais conhecido ou o melhor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O artigo definido nem sempre aponta um ser já citado. Em “o motorista profissional precisa de descanso”, ele generaliza: vale para todo motorista profissional. Em “ele é o perito”, com ênfase, destaca o ser como referência no assunto, o mais conhecido ou o melhor.",
  "pegadinha": "Achar que o artigo definido sempre retoma algo já mencionado.",
  "conhecimento": "Artigo definido pode generalizar a espécie ou destacar um ser.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-2-01",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Flexão de número em substantivos e adjetivos compostos",
  "dificuldade": 5,
  "raciocinio": "Verificar a classe de cada elemento dos compostos e lembrar que “azul-celeste” é exceção invariável.",
  "enunciado": "Em “Os fiscais conferiram os para-choques das viaturas e distribuíram uniformes azul-escuros, coletes amarelo-limão e capas azul-celestes”, apenas o último vocábulo composto descumpre a norma-padrão quanto à flexão de número.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos substantivos compostos formados por verbo mais substantivo, apenas o segundo termo vai ao plural, por isso “para-choques” está adequado. Nos adjetivos compostos formados por dois adjetivos, só o último varia, validando “azul-escuros”; já quando o segundo termo é um substantivo que nomeia cor, o composto fica invariável, como em “amarelo-limão”. Por exceção da norma-padrão, “azul-celeste” e “azul-marinho” nunca variam, de modo que o correto é “capas azul-celeste”, sendo esse o único erro da frase.",
  "pegadinha": "Achar que “azul-celeste” varia como “azul-escuro” ou acreditar que “amarelo-limão” deveria ir para o plural.",
  "conhecimento": "Em adjetivos compostos, só o último elemento varia, salvo quando há substantivo designando cor ou nas exceções invariáveis “azul-marinho” e “azul-celeste”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-2-02",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Ordem entre substantivo e adjetivo: mudança de sentido e de classe",
  "dificuldade": 5,
  "raciocinio": "Observar qual termo é o núcleo (substantivo) e qual o caracteriza (adjetivo) antes e depois da inversão.",
  "enunciado": "Tanto a inversão de “o diretor antigo” para “o antigo diretor” quanto a de “o militar estrangeiro” para “o estrangeiro militar” alteram o sentido das expressões, mas preservam inalterada a classe gramatical de cada vocábulo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Trocar a ordem entre substantivo e adjetivo pode mudar apenas o sentido ou alterar também a classe das palavras. Em “o diretor antigo” (no cargo há muito tempo) e “o antigo diretor” (ex-diretor), o sentido muda, mas “diretor” segue como substantivo e “antigo” segue como adjetivo. Já em “o militar estrangeiro”, o núcleo substantivo é “militar” e “estrangeiro” é adjetivo; ao inverter para “o estrangeiro militar”, os papéis se trocam, pois “estrangeiro” vira substantivo e “militar” passa a adjetivo.",
  "pegadinha": "Tratar toda inversão entre dois termos nominais como simples mudança de sentido sem perceber a troca de núcleo substantivo.",
  "conhecimento": "A inversão de posição entre termos nominais pode alterar apenas o sentido ou trocar também a classe gramatical de substantivo e adjetivo conforme quem ocupa o papel de núcleo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-2-03",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "Classes conforme o contexto: “até” e “só”",
  "dificuldade": 5,
  "raciocinio": "Trocar “até” por limite ou “inclusive” e testar se “só” equivale a “sozinho” (adjetivo variável) ou a “apenas” (invariável).",
  "enunciado": "Em “A equipe seguiu até o viaduto, e até o inspetor retornou só”, o primeiro “até” é preposição, o segundo é palavra denotativa de inclusão e “só” é adjetivo, devendo assumir a forma “sós” caso se empregue “os inspetores retornaram”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A classe de uma palavra depende do papel que ela desempenha na frase. Antes de lugar ou tempo, “até” funciona como preposição (“seguiu até o viaduto”); já com sentido de “inclusive”, atua como palavra denotativa de inclusão (“até o inspetor”). Por fim, quando “só” equivale a “sozinho”, ele pertence à classe dos adjetivos e precisa concordar em número com o nome a que se refere, passando para “sós” em “os inspetores retornaram sós”.",
  "pegadinha": "Classificar todo “até” como preposição ou supor que “só” é sempre invariável mesmo quando significa “sozinho”.",
  "conhecimento": "“Até” é preposição quando indica limite espacial ou temporal e palavra denotativa de inclusão quando equivale a “inclusive”; “só” no sentido de “sozinho” é adjetivo e varia em número (“sós”).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-01",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "numeral multiplicativo e fracionário",
  "dificuldade": 5,
  "raciocinio": "Dobro multiplica; um terço reparte.",
  "enunciado": "Em “O peso da carga chegou ao dobro do permitido, e a equipe reteve um terço dos volumes”, “dobro” é numeral multiplicativo e “um terço” é numeral fracionário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Numeral multiplicativo indica quantas vezes algo se multiplica: dobro, triplo, duplo. Numeral fracionário indica uma parte de um todo: meio, um terço, vinte avos. Por isso “dobro” é multiplicativo e “um terço” é fracionário.",
  "pegadinha": "Chamar “dobro” de cardinal ou “um terço” de ordinal só porque lembram números da contagem.",
  "conhecimento": "Multiplicativo: dobro, triplo. Fracionário: meio, um terço, avos.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-02",
  "materia": "pt",
  "aula": "pt-02",
  "topico": "Classes de palavras: visão geral",
  "subassunto": "valor de um: quantidade ou ideia vaga",
  "dificuldade": 5,
  "raciocinio": "“Somente um” conta; “num plantão qualquer” é vago: classes diferentes.",
  "enunciado": "Em “Somente um agente ficou no posto” e em “Num plantão qualquer, a viatura quebrou”, a palavra “um” indica quantidade nas duas frases, sendo numeral em ambas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na primeira frase, “um” indica quantidade (um só agente), então é numeral. Na segunda, “num” (em + um) indica algo vago, um plantão qualquer, então é artigo indefinido. A mesma forma muda de classe conforme o uso.",
  "pegadinha": "Classificar a palavra pela forma, sem olhar o sentido na frase.",
  "conhecimento": "“Um” que conta é numeral; “um” que indica algo vago é artigo indefinido.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-03",
  "materia": "pt",
  "aula": "pt-08",
  "topico": "Período composto e orações",
  "subassunto": "verbo subentendido na comparação",
  "dificuldade": 5,
  "raciocinio": "Fiscaliza + (fiscaliza) subentendido = duas orações.",
  "enunciado": "No período “O novo agente fiscaliza tanto quanto o veterano”, há duas orações, ainda que o segundo verbo não esteja escrito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada oração tem um verbo, e na comparação o segundo verbo costuma ficar subentendido: “tanto quanto o veterano (fiscaliza)”. Mesmo oculto, ele conta. Por isso o período tem duas orações.",
  "pegadinha": "Contar só os verbos escritos e chamar o período de simples.",
  "conhecimento": "Na comparação, o verbo subentendido também conta como oração.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-04",
  "materia": "pt",
  "aula": "pt-08",
  "topico": "Período composto e orações",
  "subassunto": "mandar seguido de infinitivo",
  "dificuldade": 5,
  "raciocinio": "Sujeitos diferentes (inspetor, motorista): dois verbos, duas orações.",
  "enunciado": "Em “O inspetor mandou o motorista descer da cabine”, “mandou descer” forma locução verbal, de modo que o período é simples.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Mandar, deixar e fazer, e também ver, ouvir e sentir, seguidos de infinitivo, não formam locução verbal. Cada verbo tem seu sujeito: o inspetor mandou; o motorista desce. Então são duas orações, e o período é composto.",
  "pegadinha": "Tratar “mandou descer” como locução só porque os verbos estão lado a lado.",
  "conhecimento": "Mandar, deixar, fazer, ver, ouvir e sentir + infinitivo: duas orações.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-05",
  "materia": "pt",
  "aula": "pt-08",
  "topico": "Período composto e orações",
  "subassunto": "realce com ser e que",
  "dificuldade": 5,
  "raciocinio": "Tirando o realce, sobra “A perícia encontrou o vestígio”: um verbo só.",
  "enunciado": "O período “Foi a perícia que encontrou o vestígio” é composto, porque apresenta duas formas verbais: “foi” e “encontrou”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O “foi… que” aqui só realça um termo e pode sair sem prejuízo: “A perícia encontrou o vestígio”. Esse “ser + que” de realce não conta como oração. Sobra um verbo, então o período é simples.",
  "pegadinha": "Contar o verbo “ser” do realce como se fosse uma oração.",
  "conhecimento": "“Ser + que” de realce sai da frase e não conta na contagem de orações.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-06",
  "materia": "pt",
  "aula": "pt-08",
  "topico": "Período composto e orações",
  "subassunto": "subordinadas enfileiradas por e",
  "dificuldade": 5,
  "raciocinio": "Pediu o quê? Que revisasse e que enviasse: as duas completam o verbo.",
  "enunciado": "Em “O chefe pediu que a equipe revisasse o laudo e que enviasse a cópia ao juízo”, as duas orações iniciadas por “que” continuam subordinadas, embora estejam unidas pela conjunção “e”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As duas orações com “que” completam o verbo “pediu”: pediu isto e aquilo. Elas são objetos de “pediu”, logo são subordinadas. O “e” só organiza as duas, sem torná-las independentes.",
  "pegadinha": "Ver o “e” e concluir que as orações são coordenadas à principal.",
  "conhecimento": "Duas subordinadas ligadas por “e” continuam subordinadas.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-02-3-07",
  "materia": "pt",
  "aula": "pt-11",
  "topico": "Regência verbal",
  "subassunto": "esquecer com e sem pronome",
  "dificuldade": 5,
  "raciocinio": "Faltou o “se”: ou “esqueceu o número”, ou “esqueceu-se do número”.",
  "enunciado": "Na frase “O agente esqueceu do número do lacre ao preencher o auto”, a regência segue a norma-padrão, pois o verbo “esquecer” pede a preposição “de”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com “esquecer”, é tudo ou nada: sem pronome e sem preposição (“esqueceu o número”) ou com pronome e com “de” (“esqueceu-se do número”). “Esqueceu do número”, sem o pronome, foge da norma-padrão.",
  "pegadinha": "Aceitar o “de” sem perceber que falta o pronome “se”.",
  "conhecimento": "Esquecer algo; esquecer-se de algo. Nunca “esqueceu de” sem o pronome.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-01",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Compostos com elemento de ligação",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o composto nomeia uma planta ou um animal.",
  "enunciado": "Seguindo a regra dos compostos com elemento de ligação, grafam-se sem hífen “mão de obra”, “fim de semana” e “pimenta do reino”, pois o Acordo só manteve o hífen em poucos consagrados, como “cor-de-rosa” e “pé-de-meia”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os compostos com palavra de ligação perderam o hífen, como “mão de obra” e “fim de semana”. A exceção alcança, além de poucos consagrados, os nomes de espécies de plantas e animais, que mantêm o hífen: “pimenta-do-reino”, “erva-doce”, “bem-te-vi”. Por isso, “pimenta do reino” sem hífen está fora da norma.",
  "pegadinha": "Esquecer que nomes de espécies botânicas e zoológicas conservam o hífen.",
  "conhecimento": "Composto com ligação: sem hífen, salvo plantas, animais e poucos consagrados.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-02",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Prefixo antes de h",
  "dificuldade": 5,
  "raciocinio": "Veja qual é o prefixo antes de olhar o h.",
  "enunciado": "Diante de palavra iniciada por h, o prefixo pede hífen, como em “anti-higiênico” e “sobre-humano”, mas “des-” e “in-” se unem ao segundo elemento, que perde o h, como em “desumano” e “inábil”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regra geral manda usar hífen quando o segundo elemento começa por h: “super-homem”, “pré-história”, “anti-higiênico”. Os prefixos des- e in- fogem dessa regra: juntam-se à palavra, e o h desaparece, formando “desumano” e “inábil”. Com sub-, as duas formas são aceitas: “sub-humano” e “subumano”.",
  "pegadinha": "Aplicar o hífen de anti- e super- também a des- e in-.",
  "conhecimento": "Prefixo + h: hífen. Des- e in-: juntam, e o h cai.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-03",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Prefixos pan- e circum-",
  "dificuldade": 5,
  "raciocinio": "Olhe a primeira letra do segundo elemento e compare com vogal, h, m e n.",
  "enunciado": "Grafam-se sem hífen “panamericano” e “circunavegação”, pois os prefixos “pan-” e “circum-” só exigem hífen quando o segundo elemento começa por h, juntando-se a ele diante de qualquer outra letra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pan- e circum- pedem hífen antes de vogal, h, m e n: “pan-americano”, “pan-africano”, “circum-navegação”, “circum-escolar”. Assim, “panamericano” e “circunavegação” estão fora da norma. Só diante das demais letras os elementos se juntam.",
  "pegadinha": "Reduzir a regra ao h, esquecendo vogal, m e n.",
  "conhecimento": "Pan- e circum-: hífen antes de vogal, h, m e n.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-04",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Não e quase como prefixo",
  "dificuldade": 5,
  "raciocinio": "Lembre que não e quase são palavras independentes, e não prefixos típicos.",
  "enunciado": "Empregados com valor de prefixo, “não” e “quase” dispensam o hífen, razão por que se escrevem “não fumante”, “não violência” e “quase morte”, sem que isso altere o sentido de negação ou de aproximação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo Acordo vigente, não e quase usados como prefixo ficam separados e sem hífen: “não fumante”, “não violência”, “quase morte”. O sentido de negação ou de proximidade permanece. A grafia com hífen, comum antes do Acordo, deixou de ser usada.",
  "pegadinha": "Manter o hífen antigo de não-violência.",
  "conhecimento": "Não e quase como prefixo: sem hífen.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-05",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Falsos prefixos",
  "dificuldade": 5,
  "raciocinio": "Olhe a última letra do elemento e a primeira letra da palavra.",
  "enunciado": "Elementos como “bio-”, “geo-” e “hidro-” seguem a regra dos prefixos: há hífen em “geo-história”, por vir h, mas não em “biossegurança” e “hidrossolúvel”, nas quais o s inicial se dobra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os falsos prefixos se comportam como prefixos comuns: hífen só antes de vogal igual (bio-óleo) ou de h (geo-história). Nos demais casos, juntam-se, e o r ou o s inicial do segundo elemento se dobra para manter o som: “biossegurança”, “hidrossolúvel”, “geopolítica”.",
  "pegadinha": "Tratar falsos prefixos como se sempre exigissem hífen.",
  "conhecimento": "Bio, geo, hidro: hífen antes de h ou de vogal igual; r e s dobram.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-06",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Títulos de obras",
  "dificuldade": 5,
  "raciocinio": "Separe as palavras principais das palavras de ligação.",
  "enunciado": "Em títulos de obras, todas as palavras recebem inicial maiúscula, inclusive artigos, preposições e conjunções internos, como em “Guia De Trânsito Para A Estrada”, para destacar o nome da publicação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nos títulos, as palavras principais vão com maiúscula, mas artigos, preposições e conjunções no meio do título ficam em minúscula: “Guia de Trânsito para a Estrada”. A primeira palavra do título sempre leva maiúscula, qualquer que seja sua classe.",
  "pegadinha": "Pôr maiúscula em todas as palavras do título.",
  "conhecimento": "Título: palavras principais com maiúscula; artigo, preposição e conjunção internos em minúscula.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-07",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Maiúscula depois de dois-pontos",
  "dificuldade": 5,
  "raciocinio": "Pergunte se ali começa uma citação.",
  "enunciado": "Depois de dois-pontos, a palavra seguinte começa com minúscula quando não se inicia citação, como em “trouxe três itens: cones, coletes e lanternas”, mas vai com maiúscula se abrir citação direta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Após dois-pontos que introduzem enumeração ou explicação, usa-se minúscula. A maiúscula aparece quando se inicia citação, como em: o agente disse: “Pare o veículo”. O começo de período também leva maiúscula, como regra geral da escrita.",
  "pegadinha": "Pensar que tudo depois de dois-pontos vai com maiúscula.",
  "conhecimento": "Dois-pontos: minúscula; citação depois deles: maiúscula.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-08",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Composto que se aglutinou",
  "dificuldade": 5,
  "raciocinio": "Guarde a lista dos que se aglutinaram; os demais compostos sem ligação mantêm o hífen.",
  "enunciado": "Por terem perdido a noção de composição, grafam-se aglutinados “girassol”, “pontapé” e “vagalume”, do mesmo modo que “mandachuva” e “paraquedas”, que deixaram de ser escritos com hífen.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Girassol, pontapé, mandachuva e paraquedas se escrevem juntos. Vaga-lume, porém, continua com hífen, como guarda-chuva, arco-íris e segunda-feira: é composto sem palavra de ligação que conserva o hífen. A grafia “vagalume” está fora da norma vigente.",
  "pegadinha": "Juntar vaga-lume por analogia com paraquedas.",
  "conhecimento": "Vaga-lume, guarda-chuva, arco-íris: hífen. Girassol, pontapé, paraquedas: juntos.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-09",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Prefixo co-",
  "dificuldade": 5,
  "raciocinio": "Lembre que co- nunca leva hífen.",
  "enunciado": "O prefixo “co-” une-se ao segundo elemento mesmo diante de h, que cai, como em “coerdeiro”, e diante de r, que se dobra, como em “corréu”, sem empregar hífen em nenhum desses casos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Co- se escreve sempre junto: “coautor”, “coobrigado”, “coexistir”. Diante de h, o h desaparece (“coerdeiro”); diante de r ou s, a letra dobra (“corréu”, “cosseno”). É exceção à regra geral, que usaria hífen antes de h.",
  "pegadinha": "Escrever co-herdeiro ou co-réu.",
  "conhecimento": "Co-: sempre junto; o h cai, e r ou s dobram.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-10",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Pronomes de tratamento",
  "dificuldade": 5,
  "raciocinio": "Lembre que a abreviação só encurta a palavra; não muda a inicial.",
  "enunciado": "Os pronomes de tratamento levam inicial maiúscula quando escritos por extenso, como “Vossa Excelência”, mas suas abreviaturas se escrevem com minúsculas, como “v. exa.” e “v. sa.”, por serem formas reduzidas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Tanto as formas por extenso quanto as abreviaturas dos pronomes de tratamento levam maiúscula: “Vossa Excelência” (V. Exa.) e “Vossa Senhoria” (V. Sa.). A redução da palavra não muda a regra da inicial maiúscula.",
  "pegadinha": "Achar que a abreviatura dispensa a maiúscula.",
  "conhecimento": "Tratamento: maiúscula por extenso e na abreviatura (V. Exa., V. Sa.).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-11",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "S e ss em derivados",
  "dificuldade": 5,
  "raciocinio": "Procure o verbo ou a palavra de origem.",
  "enunciado": "Os substantivos derivados de verbos em -nder e -ndir levam s, como “pretensão” e “expansão”, ao passo que os derivados de verbos em -ceder levam ss, como “concessão” e “excesso”, regra que não alcança “exceção”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pretender gera pretensão; expandir, expansão; defender, defesa. Já conceder gera concessão; exceder, excesso; anteceder, antecessor. “Exceção” não segue essa linha porque se liga a “exceto”, e palavras ligadas a -to formam -ção, com ç.",
  "pegadinha": "Escrever excessão por analogia com excesso.",
  "conhecimento": "-nder e -ndir: s. -ceder: ss. Exceção: ç, de exceto.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-12",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "Isar e izar",
  "dificuldade": 5,
  "raciocinio": "Antes de aplicar a regra, confira se a palavra está na lista das exceções.",
  "enunciado": "Escreve-se “catequisar”, com s, porque deriva de “catequese”, assim como “analisar” vem de “análise” e “paralisar” de “paralisia”, nos quais a palavra de origem já traz a letra s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A regra geral funciona: se a palavra de origem tem s, usa-se -isar (análise, analisar; pesquisa, pesquisar). Mas há exceções consagradas com z: catequizar, batizar, sintetizar e hipnotizar. A grafia correta é “catequizar”, mesmo vindo de catequese.",
  "pegadinha": "Aplicar a regra geral sem lembrar as exceções.",
  "conhecimento": "-isar se a origem tem s; exceções com z: catequizar, batizar, sintetizar, hipnotizar.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-13",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "Pôr e querer",
  "dificuldade": 5,
  "raciocinio": "Lembre que o s entre vogais soa como z.",
  "enunciado": "Ao contrário de “pus” e “quis”, as formas “puzeram” e “quizesse” devem ser escritas com z, pois nelas a letra entre vogais tem som de z, e a grafia acompanha a pronúncia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os verbos pôr, querer e usar levam s em todas as formas: pus, puseram, pusermos; quis, quisesse, quiseram; usasse, usassem. O som de z entre vogais não muda a letra. Por isso, “puseram” e “quisesse” são as grafias corretas.",
  "pegadinha": "Escrever com z porque o som é de z.",
  "conhecimento": "Pôr, querer e usar: sempre com s.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-14",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "X e ch depois de en-",
  "dificuldade": 5,
  "raciocinio": "Procure se existe palavra primitiva com ch.",
  "enunciado": "Depois de “en-”, emprega-se x, como em “enxurrada” e “enxergar”, mas “enchente” se escreve com ch por derivar de “cheio”, do mesmo modo que “encharcar” vem de “charco”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Depois de en- inicial, a regra é x: enxada, enxerto, enxurrada. As exceções vêm da família da palavra: encher e enchente (de cheio), encharcar (de charco), enchiqueirar (de chiqueiro). A palavra derivada segue a primitiva.",
  "pegadinha": "Escrever enxente aplicando a regra geral.",
  "conhecimento": "Depois de en-: x, salvo quando a palavra de origem tem ch.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-15",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "Consertar e concertar",
  "dificuldade": 5,
  "raciocinio": "Pergunte se algo foi reparado ou combinado.",
  "enunciado": "Na frase “Os chefes das equipes consertaram um acordo para a operação conjunta”, o verbo está bem empregado, pois “consertar” tem o sentido de ajustar, combinar ou harmonizar interesses.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Consertar é reparar, arrumar o que estragou: consertar a viatura. Concertar é combinar, harmonizar: concertar um acordo. Na frase, o sentido é de combinação, e a forma correta é “concertaram um acordo”.",
  "pegadinha": "Usar consertar para acordo, por ser a forma mais comum.",
  "conhecimento": "Consertar: reparar. Concertar: combinar.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-16",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "Dígrafo sc",
  "dificuldade": 5,
  "raciocinio": "Lembre a palavra de origem: descer, nascer.",
  "enunciado": "Estão corretamente grafadas “imprescindível”, “rescisão” e “ressuscitar”, e, na conjugação de “descer” e “nascer”, o dígrafo passa a sç antes de a e o, como em “desça” e “nasço”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Essas palavras pertencem à lista do dígrafo sc: imprescindível, rescisão, ressuscitar, discernimento, ascensão. Na conjugação, antes de a e o, o sc vira sç: nasço, nasça, desço, desça, cresço. Formas como desso ou nasso estão fora da norma.",
  "pegadinha": "Trocar sc por ss em desça e nasço.",
  "conhecimento": "Sc vira sç antes de a e o na conjugação.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-1-17",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Ortografia e emprego das letras",
  "subassunto": "Pelir e correr",
  "dificuldade": 5,
  "raciocinio": "Ligue o substantivo ao verbo de origem.",
  "enunciado": "Os verbos em -pelir formam derivados em -puls, como “expulsão” e “compulsório”, e os verbos em -correr formam derivados em -curs, como “percurso” e “concurso”, todos grafados com s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Expelir dá expulsão; impelir, impulso; compelir, compulsório. Concorrer dá concurso; discorrer, discurso; percorrer, percurso. Em todos, a letra é s, e não ç ou ss, como nas grafias erradas expulção ou percursso.",
  "pegadinha": "Escrever expulção por confusão com -ção.",
  "conhecimento": "-pelir: -puls. -correr: -curs. Sempre com s.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-2-01",
  "materia": "pt",
  "aula": "pt-01",
  "topico": "Hífen e maiúsculas",
  "subassunto": "Prefixos pré- e pós- tônicos e átonos",
  "dificuldade": 5,
  "raciocinio": "Verifique se o prefixo tem acento e força própria na pronúncia (usa hífen) ou se é fraco e sem acento (junta tudo, mesmo com vogais iguais).",
  "enunciado": "Conforme a ortografia oficial vigente, o hífen é obrigatório em “pré-estreia” e “pós-parto”, mas vedado em “preexistente” e “posfácio”, ainda que em “preexistente” haja encontro de vogais idênticas entre o prefixo e o segundo elemento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na ortografia oficial (Acordo Ortográfico, Base XVI), os prefixos “pré-”, “pró-” e “pós-” exigem hífen quando são tônicos e levam acento gráfico, pois mantêm pronúncia forte e separada, como em “pré-estreia” e “pós-parto”. Quando aparecem sem acento e com pronúncia fraca, eles se juntam diretamente à palavra seguinte sem hífen, como em “preexistente” e “posfácio”. Essa união dos prefixos átonos vale mesmo quando duas vogais iguais se encontram, caso do duplo “e” em “preexistente”. Assim, a exigência e a proibição descritas na frase correspondem às regras vigentes.",
  "pegadinha": "O encontro de duas vogais iguais em “preexistente” leva a pensar que o hífen seria obrigatório pela regra geral dos prefixos.",
  "conhecimento": "Os prefixos “pré-”, “pró-” e “pós-” usam hífen quando tônicos e acentuados, mas aglutinam-se sem hífen nas formas átonas, mesmo diante de vogal igual.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-2-02",
  "materia": "pt",
  "aula": "pt-08",
  "topico": "Orações coordenadas",
  "subassunto": "Coordenada explicativa com porquanto versus conclusiva",
  "dificuldade": 5,
  "raciocinio": "Identifique se a segunda oração justifica a ordem anterior (explicativa) ou apresenta uma conclusão (conclusiva) antes de aceitar a troca do conectivo.",
  "enunciado": "Em “Mantenha distância do veículo à frente, porquanto a neblina reduz a visibilidade na pista.”, o conectivo “porquanto” introduz oração coordenada sindética, podendo ser substituído, sem prejuízo gramatical nem de sentido, pela locução “por conseguinte”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira oração traz uma ordem no imperativo, e a segunda apresenta a justificativa dessa ordem, formando uma oração coordenada sindética explicativa. O conectivo “porquanto” tem sentido explicativo e equivale a “pois” ou “porque”. Já a locução “por conseguinte” tem valor conclusivo, equivalente a “portanto” ou “logo”. Trocar um conectivo explicativo por um conclusivo altera a relação lógica entre as orações e muda o sentido original do período.",
  "pegadinha": "A semelhança sonora entre “porquanto” e “portanto” induz o candidato a classificar a oração como conclusiva e aceitar a troca por “por conseguinte”.",
  "conhecimento": "“Porquanto” introduz oração coordenada explicativa (equivalente a “pois” e “porque”), não podendo substituir conectivos conclusivos como “por conseguinte” ou “portanto”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-04-2-03",
  "materia": "pt",
  "aula": "pt-12",
  "topico": "Coerência e textualidade",
  "subassunto": "Alteração de sentido versus preservação da coerência",
  "dificuldade": 5,
  "raciocinio": "Separe mudança de sentido de quebra de coerência: se a nova relação lógica continua fazendo sentido no texto e no mundo real, o enunciado segue coerente.",
  "enunciado": "Em “O sistema bloqueou o acesso quando identificou três senhas incorretas.”, a substituição de “quando” por “porque” preserva a correção gramatical, mas compromete a coerência textual ao converter uma relação temporal em uma relação causal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Trocar “quando” por “porque” realmente muda o sentido original, pois a segunda oração deixa de indicar o momento do bloqueio e passa a indicar o motivo dele. Essa mudança, porém, não gera contradição nem contraria a realidade, já que errar a senha três vezes é uma causa lógica para o bloqueio de um sistema. Mudar o sentido de uma frase não equivale a torná-la incoerente. Portanto, a substituição mantém tanto a correção gramatical quanto a coerência textual.",
  "pegadinha": "O item apresenta duas informações verdadeiras nas pontas para levar o candidato a confundir alteração de sentido com perda de coerência textual.",
  "conhecimento": "Uma reescrita pode alterar o sentido original ao trocar a relação entre as orações e, ainda assim, preservar integralmente a correção gramatical e a coerência textual.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-01",
  "materia": "pt",
  "aula": "pt-03",
  "topico": "Preposições",
  "subassunto": "Preposição acidental e conjunção",
  "dificuldade": 5,
  "raciocinio": "Veja se há verbo logo depois de “segundo”.",
  "enunciado": "Em “Segundo o laudo, o veículo trafegava acima do limite” e “Segundo informou o laudo, o veículo trafegava acima do limite”, “segundo” é preposição acidental nos dois períodos, pois equivale a “conforme” em ambos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Segundo” só funciona como preposição acidental quando não vem verbo depois: “segundo o laudo” = conforme o laudo. Quando introduz oração com verbo, como em “segundo informou o laudo”, passa a conjunção. O sentido de conformidade é o mesmo, mas a classe muda.",
  "pegadinha": "Classificar pela ideia de conformidade, e não pela presença de verbo.",
  "conhecimento": "“Segundo” + nome: preposição; “segundo” + verbo: conjunção.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-02",
  "materia": "pt",
  "aula": "pt-03",
  "topico": "Preposições",
  "subassunto": "Pronome reto e oblíquo depois de preposição",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a palavra só existe como preposição.",
  "enunciado": "Em “Todos foram autuados, menos eu” e “O agente veio até mim”, usa-se a forma reta depois da preposição acidental “menos” e a oblíqua depois da essencial “até”, que ali indica limite.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Depois de preposição essencial, o pronome fica na forma oblíqua: “até mim”, “para ti”, “sem mim”. Depois de preposição acidental, como “menos”, “exceto”, “salvo” e “fora”, usa-se a forma reta: “todos, menos eu”. Em “veio até mim”, “até” marca o limite do movimento e é preposição essencial.",
  "pegadinha": "Usar “mim” depois de qualquer preposição.",
  "conhecimento": "Essencial: mim, ti. Acidental (menos, exceto, salvo): eu, tu.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-03",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Certo antes e depois do nome",
  "dificuldade": 5,
  "raciocinio": "Troque por “alguns” e por “corretos” e veja qual cabe.",
  "enunciado": "Em “Certos condutores ignoram a sinalização” e “Os condutores certos respeitam a sinalização”, a posição de “certo” altera a classe: antes do nome, é pronome indefinido; depois, adjetivo com sentido de “corretos”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Antes do substantivo, “certo” é pronome indefinido e equivale a “alguns”: “certos condutores” = alguns condutores, sem dizer quais. Depois do substantivo, é adjetivo e significa “exatos”, “adequados”: “os condutores certos” são os que agem corretamente. A troca de posição muda classe e sentido.",
  "pegadinha": "Achar que a posição da palavra nunca muda a classe.",
  "conhecimento": "Certo antes do nome: indefinido (= algum); depois: adjetivo (= exato).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-04",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Algum depois do nome",
  "dificuldade": 5,
  "raciocinio": "Troque por “nenhuma” e veja se o sentido se mantém.",
  "enunciado": "Em “Prova alguma foi descartada pela perícia”, o pronome indefinido “alguma”, posposto ao substantivo, conserva o sentido positivo de “ao menos uma prova”, como ocorreria em “alguma prova”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Posposto ao substantivo, “algum” ganha sentido negativo e equivale a “nenhum”: “prova alguma foi descartada” = nenhuma prova foi descartada. Anteposto, é positivo: “alguma prova foi descartada” indica que ao menos uma foi. A troca de posição inverte a informação.",
  "pegadinha": "Ler “prova alguma” como se fosse “alguma prova”.",
  "conhecimento": "Algum depois do nome = nenhum.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-05",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Mesmo: pronome ou advérbio",
  "dificuldade": 5,
  "raciocinio": "Troque por “realmente”: se couber, não varia.",
  "enunciado": "Em “As provas reunidas são mesmo frágeis” e “As mesmas provas foram reexaminadas”, o primeiro “mesmo” é advérbio invariável, com sentido de “de fato”, e o segundo é pronome que concorda com “provas”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Junto de nome, “mesmo” é pronome demonstrativo e concorda: “as mesmas provas”. Junto do verbo, com sentido de “de fato”, “realmente”, é advérbio e fica invariável: “são mesmo frágeis”, e não “são mesmas frágeis”. A posição muda a classe e o sentido.",
  "pegadinha": "Flexionar “mesmo” quando ele significa “realmente”.",
  "conhecimento": "“Mesmo” = de fato: advérbio invariável. Junto de nome: pronome variável.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-06",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Dono do possessivo",
  "dificuldade": 5,
  "raciocinio": "Pergunte “de quem?” e volte no texto.",
  "enunciado": "No período “A frota passou por revisão, e seus pneus foram trocados”, o possessivo “seus” concorda com a coisa possuída, “pneus”, e tem como possuidor o termo “revisão”, o mais próximo dele.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O possessivo concorda com a coisa possuída: “seus” está no masculino plural por causa de “pneus”, como o item diz. Mas o dono se acha perguntando “pneus de quem?”: da frota, e não da revisão. A proximidade não define o possuidor; quem define é o sentido.",
  "pegadinha": "Ligar o possessivo ao nome mais próximo.",
  "conhecimento": "Possessivo: concorda com a coisa; o dono se acha pelo sentido.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-07",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Ambiguidade do seu",
  "dificuldade": 5,
  "raciocinio": "Veja quantos nomes de terceira pessoa podem ser o dono.",
  "enunciado": "Em “O agente conversou com a condutora no seu veículo”, o possessivo admite dois possuidores; a troca por “no veículo dela” ou por “no veículo dele” desfaz a ambiguidade sem prejuízo da correção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Seu” pode referir-se ao agente ou à condutora, pois os dois são de terceira pessoa. A forma “dele” ou “dela” indica o dono com clareza: “no veículo dela” aponta a condutora; “no veículo dele”, o agente. As duas versões estão corretas.",
  "pegadinha": "Pensar que “seu” sempre remete ao sujeito.",
  "conhecimento": "“Seu” ambíguo: use “dele” ou “dela”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-08",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Oblíquo com valor de posse",
  "dificuldade": 5,
  "raciocinio": "Faça o teste: “o braço dele” × “a notificação dele”.",
  "enunciado": "Em “O socorrista enfaixou-lhe o braço” e “O agente entregou-lhe a notificação”, o pronome “lhe” tem valor possessivo nas duas frases, equivalendo, respectivamente, a “seu braço” e a “sua notificação”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No primeiro caso, “lhe” vale por possessivo: “enfaixou o braço dele”. No segundo, indica a quem se entrega: “entregou a notificação a ele”, objeto indireto. Trocar por “sua notificação” muda o sentido, pois a notificação não era dele antes da entrega.",
  "pegadinha": "Ver valor de posse em todo “lhe” junto de verbo e substantivo.",
  "conhecimento": "Se a troca por possessivo mantém o sentido, é posse; se não, é objeto indireto.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-09",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Anáfora e catáfora",
  "dificuldade": 5,
  "raciocinio": "Veja se o conteúdo do pronome está antes ou depois dele.",
  "enunciado": "No período “O agente só pensava nisto: concluir a perícia antes do fim do plantão”, o demonstrativo “isto” é anafórico, pois retoma uma ideia apresentada anteriormente no texto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Isto”, aí, anuncia o que vem depois dos dois-pontos: concluir a perícia. É, portanto, catafórico. Anafórico é o pronome que retoma algo já dito, como “isso” em “concluiu a perícia; isso o aliviou”.",
  "pegadinha": "Achar que todo pronome demonstrativo retoma algo já dito.",
  "conhecimento": "Anafórico retoma o anterior; catafórico anuncia o que vem.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-10",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Este e aquele em pares",
  "dificuldade": 5,
  "raciocinio": "Confirme pelo gênero dos pronomes.",
  "enunciado": "Em “O caminhão e a motocicleta foram retidos: esta por falta de licenciamento, aquele por excesso de peso”, “esta” retoma o termo mais próximo, e “aquele”, o mais distante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Com dois termos citados, “este” retoma o mais próximo, ou seja, o último mencionado (“motocicleta”), e “aquele” retoma o mais distante, o primeiro (“caminhão”). O gênero confirma: “esta” é feminino, como “motocicleta”, e “aquele” é masculino, como “caminhão”.",
  "pegadinha": "Inverter as referências por seguir a ordem da frase.",
  "conhecimento": "Em pares: este = último citado; aquele = primeiro citado.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-11",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "O e a como demonstrativos",
  "dificuldade": 5,
  "raciocinio": "Troque por “aquela”: se couber, é demonstrativo.",
  "enunciado": "Em “Das duas viaturas, a equipe escolheu a que estava abastecida”, o “a” antes de “que” equivale a “aquela” e classifica-se como pronome demonstrativo, e não como artigo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Antes de “que” ou de “de”, o “a” costuma valer por “aquela”: “escolheu aquela que estava abastecida”. Nesse uso, é pronome demonstrativo. O artigo acompanharia um substantivo expresso logo depois dele, como em “a viatura abastecida”.",
  "pegadinha": "Classificar como artigo por ter a mesma forma.",
  "conhecimento": "“O” ou “a” antes de “que” ou “de” = aquele, aquela: demonstrativo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-12",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "O neutro",
  "dificuldade": 5,
  "raciocinio": "Troque por “isso”: se couber, o “o” não varia.",
  "enunciado": "Em “A agente é cuidadosa? Ela o é”, o pronome “o” deveria flexionar-se no feminino, “Ela a é”, pois retoma o adjetivo “cuidadosa”, que está no feminino singular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando retoma um adjetivo ou uma ideia inteira, o “o” é demonstrativo neutro (= isso) e não varia: “ela o é” = ela é isso, cuidadosa. A forma “ela a é” estaria fora da norma. A flexão só acompanha o gênero quando o pronome substitui um substantivo.",
  "pegadinha": "Flexionar o “o” pelo gênero do adjetivo retomado.",
  "conhecimento": "“O” que retoma adjetivo ou ideia: neutro, invariável.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-13",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Tal e semelhante",
  "dificuldade": 5,
  "raciocinio": "Troque por “essa” e veja se o sentido se mantém.",
  "enunciado": "Em “O comando não admitirá semelhante conduta, e tal decisão será comunicada às equipes”, os vocábulos “semelhante” e “tal” atuam como pronomes demonstrativos, equivalendo a “essa”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Além de “este”, “esse” e “aquele”, também são demonstrativos “tal” e “semelhante” quando equivalem a “esse” ou “essa”: “semelhante conduta” = essa conduta; “tal decisão” = essa decisão. Nesse uso, não indicam comparação nem qualidade.",
  "pegadinha": "Tomar “semelhante” por adjetivo de comparação.",
  "conhecimento": "Tal e semelhante = esse, essa: demonstrativos.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-14",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Dentro e fora do texto",
  "dificuldade": 5,
  "raciocinio": "Pergunte: o pronome aponta para uma palavra do texto ou para um lugar real?",
  "enunciado": "Na placa afixada à margem da rodovia, “Neste trecho, a velocidade máxima é reduzida”, o pronome “neste” é endofórico, pois retoma o termo “trecho”, citado no próprio texto da placa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Neste” acompanha “trecho” e aponta para o lugar real onde a placa está, fora do texto. É dêitico, ou exofórico: o sentido depende de onde o texto é lido. Endofórico seria o pronome que retoma ou anuncia algo do próprio texto.",
  "pegadinha": "Achar que o pronome retoma o substantivo que ele acompanha.",
  "conhecimento": "Aponta para o mundo fora do texto: exofórico (dêitico).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-15",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Bastante depois do nome",
  "dificuldade": 5,
  "raciocinio": "Troque por “suficientes”.",
  "enunciado": "Em “A equipe já reuniu provas bastantes para o indiciamento”, “bastantes” vem depois do substantivo, tem sentido de “suficientes” e funciona como adjetivo, por isso concorda com “provas”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Bastante” tem três papéis. Antes do nome, é indefinido (= muitos): “bastantes provas”. Depois do nome, é adjetivo (= suficientes): “provas bastantes”. Junto de verbo ou de adjetivo, é advérbio e não varia. Nos dois primeiros casos há concordância.",
  "pegadinha": "Achar que “bastante” só varia quando vem antes do nome.",
  "conhecimento": "Bastante depois do nome = suficiente: adjetivo, varia.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-16",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Pronome adjetivo e substantivo",
  "dificuldade": 5,
  "raciocinio": "Veja se há substantivo logo depois do pronome.",
  "enunciado": "Em “Estas viaturas foram revisadas na semana passada; aquelas ainda aguardam peças”, os dois demonstrativos são pronomes adjetivos, pois ambos se referem ao substantivo “viaturas”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pronome adjetivo acompanha o nome; pronome substantivo fica no lugar dele. “Estas” acompanha “viaturas” e é adjetivo. “Aquelas” aparece sozinho, no lugar de “viaturas”, que ficou subentendido: é pronome substantivo, mesmo se referindo ao mesmo nome.",
  "pegadinha": "Classificar pela referência, e não pela presença do nome ao lado.",
  "conhecimento": "Acompanha o nome: adjetivo; substitui o nome: substantivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-17",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "O qual desfaz ambiguidade",
  "dificuldade": 5,
  "raciocinio": "Veja quantos nomes o relativo poderia retomar.",
  "enunciado": "Em “A equipe ouviu o irmão da condutora, o qual presenciou o acidente”, o relativo indica que a testemunha é o irmão; com “que” no lugar de “o qual”, o período admitiria duas leituras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“O qual” mostra gênero e número e, por isso, aponta o antecedente certo: “o qual” só pode retomar “irmão”. Com “que”, invariável, o relativo poderia retomar “irmão” ou “condutora”. Com “a qual”, a testemunha passaria a ser a condutora.",
  "pegadinha": "Achar que “que” e “o qual” são sempre equivalentes.",
  "conhecimento": "“O qual” desfaz ambiguidade por mostrar gênero e número.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-18",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Concordância do o qual",
  "dificuldade": 5,
  "raciocinio": "Conte os antecedentes e veja os gêneros.",
  "enunciado": "Em “O motorista e a passageira, as quais estavam sem cinto, foram autuados”, o relativo concorda com o termo mais próximo do antecedente composto, como admite a norma-padrão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“O qual” concorda com o antecedente. Antecedente composto leva o relativo ao plural e, se mistura masculino e feminino, ao masculino plural: “o motorista e a passageira, os quais estavam sem cinto”. A forma “as quais” não alcança os dois termos.",
  "pegadinha": "Aplicar ao relativo a concordância com o termo mais próximo.",
  "conhecimento": "Antecedente composto misto: “os quais”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-19",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Preposição longa e o qual",
  "dificuldade": 5,
  "raciocinio": "Conte as sílabas da preposição; atenção a “sem” e “sob”.",
  "enunciado": "Em “O laudo é o documento sem o qual o inquérito não avança”, a troca de “sem o qual” por “sem que” preservaria a correção, pois “que” e “o qual” se alternam após qualquer preposição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Preposições de uma sílaba, como “a”, “com”, “de”, “em” e “por”, combinam bem com “que”. Já “sem” e “sob”, as preposições de duas ou mais sílabas e as locuções prepositivas pedem “o qual”: “sem o qual”, “sobre o qual”. Além disso, “sem que” seria lido como conjunção.",
  "pegadinha": "Achar que “que” e “o qual” se alternam livremente depois de preposição.",
  "conhecimento": "Sem, sob e preposições longas: “o qual”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-20",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Preposição que muda o sentido",
  "dificuldade": 5,
  "raciocinio": "Remonte a frase sem o relativo: “entende os sistemas” × “entende dos sistemas”.",
  "enunciado": "Em “Estes são os sistemas que o técnico entende” e “Estes são os sistemas dos quais o técnico entende”, as duas formas são corretas, mas a preposição altera o sentido do verbo “entender”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sem preposição, “entender” significa “compreender”: o técnico compreende os sistemas. Com a preposição “de”, significa “ter conhecimento técnico”, dominar o assunto: “entende dos sistemas”. Por isso a preposição vem antes do relativo: “dos quais”.",
  "pegadinha": "Achar que uma das formas é erro de regência.",
  "conhecimento": "Preposição antes do relativo pode mudar o sentido do verbo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-21",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Quem com antecedente",
  "dificuldade": 5,
  "raciocinio": "Veja se há antecedente antes do “quem”.",
  "enunciado": "Em “A testemunha a quem o agente entregou a intimação não compareceu”, o relativo “quem” vem precedido de preposição, como sempre ocorre quando ele possui antecedente expresso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Quem” relativo refere-se a pessoa. Quando tem antecedente na frase, vem sempre depois de preposição: “a testemunha a quem entregou”, “o colega de quem falei”. Sem antecedente, aparece sozinho: “quem estuda passa” (= aquele que estuda).",
  "pegadinha": "Aceitar construções como “a testemunha quem compareceu”.",
  "conhecimento": "“Quem” com antecedente: sempre com preposição.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-22",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Função do relativo",
  "dificuldade": 5,
  "raciocinio": "Remonte: “o agente obedeceu à ordem”.",
  "enunciado": "Em “A ordem a que o agente obedeceu veio do comando regional”, o relativo “a que” exerce, na oração adjetiva, a função de objeto direto, pois retoma “ordem”, núcleo do sujeito da principal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O relativo faz, na sua oração, o papel do termo que retoma. Remontando: “o agente obedeceu à ordem”. Como “obedecer” pede a preposição “a”, o relativo exerce a função de objeto indireto. A função de “ordem” na oração principal não passa para o relativo.",
  "pegadinha": "Dar ao relativo a função do antecedente na oração principal.",
  "conhecimento": "Função do relativo: troque pelo antecedente e remonte a oração adjetiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-23",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Quanto relativo",
  "dificuldade": 5,
  "raciocinio": "Troque por “o que”.",
  "enunciado": "Em “O condutor apresentou tudo quanto a fiscalização exigiu”, o vocábulo “quanto” é pronome relativo que retoma “tudo” e pode ser substituído por “o que” sem prejuízo da correção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Quanto” é relativo quando vem depois de “tudo”, “todo”, “todos” ou “tanto”: “tudo quanto exigiu” = “tudo o que exigiu”. Retoma o antecedente e abre a oração adjetiva. Fora dessa construção, pode ser indefinido ou interrogativo.",
  "pegadinha": "Classificar “quanto” como advérbio de intensidade.",
  "conhecimento": "“Quanto” depois de tudo, todo ou tanto: relativo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-1-24",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes relativos",
  "subassunto": "Como relativo",
  "dificuldade": 5,
  "raciocinio": "Troque por “pelo qual”.",
  "enunciado": "No período “O modo como o condutor reagiu à abordagem foi registrado”, “como” é conjunção, e não pronome relativo, pois o termo “modo” não pode funcionar como antecedente de relativo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Como” é relativo quando retoma um termo de modo: “o modo como reagiu” = “o modo pelo qual reagiu”. “Modo” é o antecedente, e a oração “como o condutor reagiu à abordagem” é adjetiva. Sem antecedente, “como” passaria a conjunção ou advérbio.",
  "pegadinha": "Achar que só “que”, “o qual” e “cujo” são relativos.",
  "conhecimento": "“Como” depois de modo, maneira ou forma: relativo (= pelo qual).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-2-01",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes demonstrativos, indefinidos e possessivos",
  "subassunto": "Locução pronominal indefinida",
  "dificuldade": 5,
  "raciocinio": "Troque por “qualquer pessoa que” e veja se o sentido se mantém.",
  "enunciado": "Em “Quem quer que estacione sobre a calçada será autuado”, a expressão “quem quer que” é locução conjuntiva concessiva, com sentido equivalente ao de “ainda que”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Quem quer que” é locução pronominal indefinida: equivale a “qualquer pessoa que” e funciona como sujeito de “estacione”. Ela não liga orações com ideia de concessão. O sentido da frase é: qualquer pessoa que estacione ali será autuada.",
  "pegadinha": "Confundir “quem quer que” com “ainda que” por causa do subjuntivo.",
  "conhecimento": "Quem quer que, cada um, qualquer um, seja quem for: locuções pronominais indefinidas.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-2-02",
  "materia": "pt",
  "aula": "pt-09",
  "topico": "Dois-pontos, aspas, travessão e outros sinais",
  "subassunto": "Dois-pontos explicativos",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o segundo trecho diz por que ou o que resultou.",
  "enunciado": "Em “A rodovia foi interditada: havia óleo espalhado nas duas faixas”, os dois-pontos introduzem a consequência da interdição e poderiam ser substituídos por “portanto”, sem prejuízo do sentido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois-pontos abrem a explicação do fato anterior: o óleo nas faixas é o motivo da interdição. A troca possível é por “pois”. “Portanto” indicaria conclusão e inverteria a relação, apresentando o óleo como efeito da interdição.",
  "pegadinha": "Ler como consequência o trecho que explica o motivo.",
  "conhecimento": "Dois-pontos abrem explicação, citação ou enumeração.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-05-2-03",
  "materia": "pt",
  "aula": "pt-11",
  "topico": "Regência verbal",
  "subassunto": "Lembrar pronominal",
  "dificuldade": 5,
  "raciocinio": "Veja se o pronome e a preposição aparecem juntos.",
  "enunciado": "Na reescrita de “O condutor lembrou o horário da audiência” como “O condutor lembrou-se do horário da audiência”, mantém-se a correção, o que não ocorreria com “O condutor lembrou do horário da audiência”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Lembrar” e “esquecer” seguem o tudo ou nada: sem pronome, não há preposição (“lembrou o horário”); com pronome, entra o “de” (“lembrou-se do horário”). “Lembrou do horário” usa a preposição sem o pronome, e a norma-padrão não aceita essa mistura.",
  "pegadinha": "Aceitar o “de” sem o pronome por ser comum na fala.",
  "conhecimento": "Sem pronome e sem “de”, ou com pronome e com “de”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-01",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Tratamento sem artigo",
  "dificuldade": 5,
  "raciocinio": "Troque por um masculino: “encaminho a Vossa Senhoria” × “ao senhor”.",
  "enunciado": "No ofício “Encaminho à Vossa Senhoria o relatório da operação”, o acento grave está correto, pois o verbo “encaminhar” exige a preposição “a” e a forma de tratamento admite artigo feminino.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As formas com “Vossa” e “Sua” não aceitam artigo. Sem artigo, não há fusão de “a” + “a”, e o certo é “encaminho a Vossa Senhoria”. O verbo de fato pede a preposição, mas só ela aparece. Já “senhora” e “doutora” admitem artigo: “encaminho à senhora”.",
  "pegadinha": "Ver crase só porque o verbo pede “a” e a palavra é feminina.",
  "conhecimento": "“Vossa” e “Sua” não aceitam artigo: sem crase antes delas.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-02",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Formas de tratamento por cargo",
  "dificuldade": 5,
  "raciocinio": "Associe cada forma a um único cargo.",
  "enunciado": "Segundo a tradição das formas de tratamento, dirige-se a reitor de universidade com “Vossa Magnificência”, e a cardeal, com “Vossa Santidade”, forma que também se aplica ao papa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Vossa Magnificência” é a forma tradicional para reitor de universidade, com o vocativo “Magnífico Reitor”. “Vossa Santidade”, porém, é exclusiva do papa; a cardeal dirige-se com “Vossa Eminência”. Bispos e arcebispos recebem “Vossa Excelência Reverendíssima”.",
  "pegadinha": "Estender ao cardeal a forma reservada ao papa.",
  "conhecimento": "Papa: Santidade; cardeal: Eminência; reitor: Magnificência.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-03",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "O e lhe",
  "dificuldade": 5,
  "raciocinio": "Veja se o verbo pede preposição.",
  "enunciado": "Na reescrita de “O agente obedeceu ao comandante” como “O agente obedeceu-o”, a norma é respeitada, pois o pronome oblíquo “o” substitui adequadamente complemento referente a pessoa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Obedecer” pede a preposição “a”: o complemento é objeto indireto. Objeto indireto de pessoa se troca por “lhe”, e não por “o”: “o agente obedeceu-lhe”. “O”, “a”, “os” e “as” só substituem objeto direto, sem preposição.",
  "pegadinha": "Escolher o pronome pelo fato de o complemento ser pessoa.",
  "conhecimento": "Com preposição “a” (pessoa): lhe. Sem preposição: o, a.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-04",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Pronomes combinados",
  "dificuldade": 5,
  "raciocinio": "Desfaça a junção: entregou-lhe + o documento.",
  "enunciado": "Em “O documento? O agente entregou-lho na hora”, a forma “lho” resulta da junção de “lhe” com “o” e equivale a “entregou-lhe o documento”, construção formal admitida pela norma.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Dois oblíquos podem se juntar: “lhe” + “o” = “lho”; “me” + “o” = “mo”; “nos” + “o” = “no-lo”. Em “entregou-lho”, “lhe” é o objeto indireto (a quem se entrega) e “o” é o objeto direto (o documento). São formas raras, mas corretas.",
  "pegadinha": "Achar que “lho” é erro de grafia de “lhe”.",
  "conhecimento": "lhe + o = lho; me + o = mo; nos + o = no-lo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-05",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Reto como objeto",
  "dificuldade": 5,
  "raciocinio": "Veja se há “todos”, “só”, “apenas” ou numeral junto do pronome.",
  "enunciado": "Embora o pronome reto não funcione, em regra, como objeto na escrita formal, aceita-se, com cautela, “A equipe encontrou só ela no veículo”, por vir o pronome acompanhado de “só”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na escrita formal, objeto direto pede “o”, “a”, “os”, “as”: “encontrou-a”, e não “encontrou ela”. A exceção aceita com cautela é o reto acompanhado de “todos”, “só”, “apenas” ou numeral: “vi todos eles”, “encontrou só ela”.",
  "pegadinha": "Rejeitar toda ocorrência de reto como objeto, sem ver a exceção.",
  "conhecimento": "Reto como objeto: só com todos, só, apenas ou numeral.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-06",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Lembrar: lhe ou o",
  "dificuldade": 5,
  "raciocinio": "Veja se o “de” aparece antes do fato lembrado.",
  "enunciado": "Em “O agente lembrou-lhe que o prazo acabava” e “O agente lembrou-o de que o prazo acabava”, as duas construções são corretas: na primeira, a pessoa é objeto indireto; na segunda, objeto direto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Lembrar algo a alguém”: a coisa é objeto direto e a pessoa, indireto (“lembrou-lhe que...”). “Lembrar alguém de algo”: a pessoa é objeto direto e a coisa vem com “de” (“lembrou-o de que...”). O mesmo vale para “avisar” e “informar”.",
  "pegadinha": "Achar que só uma das construções é correta.",
  "conhecimento": "Lembrar algo a alguém: lhe. Lembrar alguém de algo: o.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-07",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Função do me",
  "dificuldade": 5,
  "raciocinio": "Troque por “a mim” e veja se o verbo pede preposição.",
  "enunciado": "Em “O fiscal me viu no acostamento” e “O fiscal me entregou a notificação”, o pronome “me” exerce a mesma função sintática nas duas frases, a de objeto direto do verbo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Me”, “te”, “se”, “nos” e “vos” podem ser objeto direto ou indireto, conforme o verbo. Em “me viu”, quem é visto sou eu: objeto direto. Em “me entregou a notificação”, a notificação é o objeto direto, e “me” indica a quem se entrega: objeto indireto (= entregou a mim).",
  "pegadinha": "Dar a “me” sempre a mesma função.",
  "conhecimento": "Me, te, se, nos, vos: direto ou indireto conforme o verbo.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-08",
  "materia": "pt",
  "aula": "pt-04",
  "topico": "Pronomes pessoais e de tratamento",
  "subassunto": "Plural e formas religiosas",
  "dificuldade": 5,
  "raciocinio": "Leia a abreviatura por extenso, no plural.",
  "enunciado": "No plural, as abreviaturas das formas de tratamento recebem “s”, como em “V. Exas.” e “V. Sas.”, e a bispos e arcebispos dirige-se com “Vossa Excelência Reverendíssima”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No plural, a abreviatura ganha “s”: “V. Exas.” (Vossas Excelências), “V. Sas.” (Vossas Senhorias). Bispos e arcebispos recebem “Vossa Excelência Reverendíssima”; sacerdotes, “Vossa Reverendíssima”; cardeais, “Vossa Eminência”.",
  "pegadinha": "Pluralizar só o “Vossa” na abreviatura.",
  "conhecimento": "Plural das abreviaturas: V. Exas., V. Sas.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-09",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Particípios que não existem",
  "dificuldade": 5,
  "raciocinio": "Veja se “chego” e “trago” cabem depois de “eu” no presente.",
  "enunciado": "Em “A equipe já tinha chego ao posto quando o reboque foi trago até a pista”, “chego” e “trago” são particípios irregulares aceitos pela norma, ao lado de “chegado” e “trazido”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Chegar” e “trazer” não têm particípio duplo. As formas da norma são “chegado” e “trazido”: “tinha chegado”, “foi trazido”. “Chego” e “trago” são formas do presente do indicativo (eu chego, eu trago) e não funcionam como particípio.",
  "pegadinha": "Supor particípio duplo em todo verbo, por analogia com “aceito” e “entregue”.",
  "conhecimento": "Chegar: chegado. Trazer: trazido. Sem forma curta.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-10",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Exceções do -iar",
  "dificuldade": 5,
  "raciocinio": "Lembre a lista das exceções do “-iar”.",
  "enunciado": "Em “O comandante medeia a negociação enquanto os condutores anseiam pela liberação da via”, as formas “medeia” e “anseiam” estão corretas, pois esses verbos em “-iar” seguem o modelo de “passear”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A maioria dos verbos em “-iar” é regular (copio, negocio, premio). As exceções, “mediar”, “ansiar”, “remediar”, “incendiar”, “intermediar” e “odiar”, conjugam-se como os de “-ear” e ganham “ei” nas formas fortes: medeio, medeia; anseio, anseiam.",
  "pegadinha": "Conjugar “mediar” como “copiar” (“media”).",
  "conhecimento": "Mediar, ansiar, remediar, incendiar, intermediar, odiar: como passear.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-11",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Verbos em -ear",
  "dificuldade": 5,
  "raciocinio": "Ache a sílaba forte em cada forma: fre-A-mos.",
  "enunciado": "Em “Nós freiamos a viatura antes da faixa, e eles freiam o caminhão logo depois”, as duas formas de “frear” estão corretas, pois os verbos em “-ear” recebem “i” em todas as pessoas do presente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os verbos em “-ear” ganham “i” só nas formas em que a força da voz cai no radical: freio, freias, freia, freiam. Em “nós” e “vós”, a força sai do radical e o “i” não entra: freamos, freais. Logo, “eles freiam” está certo, mas “nós freiamos” não.",
  "pegadinha": "Estender o “i” a “nós” e a “vós”.",
  "conhecimento": "-ear: “i” nas formas fortes; nós e vós sem “i”.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-12",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Prover e provir",
  "dificuldade": 5,
  "raciocinio": "Pergunte se o sentido é “fornecer” ou “vir de”.",
  "enunciado": "Em “O fundo proveu as viaturas com recursos que provieram das multas arrecadadas”, “proveu” é de “prover” (abastecer) e “provieram” é de “provir” (ter origem), ambas na forma correta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Prover” significa fornecer e, fora do presente, é regular: proveu, provesse, se prover. “Provir” significa vir de e segue “vir”: proveio, provieram, proviesse. No período, os recursos foram fornecidos (proveu) e tiveram origem nas multas (provieram).",
  "pegadinha": "Trocar “provieram” por “proveram” ou o contrário.",
  "conhecimento": "Prover = fornecer (proveu); provir = originar-se (proveio, provieram).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-13",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Derivados de ver",
  "dificuldade": 5,
  "raciocinio": "Troque por “fizer”: se couber, use a base do perfeito (reviu → revir).",
  "enunciado": "Em “Se o perito rever o laudo até sexta-feira, a autuação será mantida”, a forma “rever” está correta, pois o futuro do subjuntivo coincide com o infinitivo nos derivados de “ver”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os derivados de “ver” seguem o verbo base: se eu vir, se ele vir → se ele revir, previr, antevir. O futuro do subjuntivo nasce do perfeito (viu → vir; reviu → revir). O certo é “se o perito revir o laudo”.",
  "pegadinha": "Confundir o futuro do subjuntivo com o infinitivo.",
  "conhecimento": "Futuro do subjuntivo de rever: revir.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-14",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Aderir e similares",
  "dificuldade": 5,
  "raciocinio": "Parta de “eu confiro” e forme o subjuntivo a partir dele.",
  "enunciado": "Em “É preciso que nós conferamos a carga e que o motorista divirja do laudo por escrito”, as formas do presente do subjuntivo de “conferir” e de “divergir” seguem a norma-padrão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Verbos como “aderir”, “conferir” e “divergir” trocam o “e” do radical por “i” na 1ª pessoa do presente e em todo o presente do subjuntivo: confiro, confira, confiramos; divirjo, divirja. “Divirja” está certo, mas o correto é “que nós confiramos”.",
  "pegadinha": "Achar que o “i” some em “nós” também no subjuntivo.",
  "conhecimento": "Aderir e similares: “i” em todo o presente do subjuntivo (confiramos).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-15",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Querer e requerer",
  "dificuldade": 5,
  "raciocinio": "Forme o perfeito: requereu → requeresse.",
  "enunciado": "Em “Caso o condutor requisesse a segunda via, o posto a emitiria no mesmo dia”, a forma “requisesse” segue a norma, já que “requerer” se conjuga como “querer” nos tempos derivados do perfeito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Requerer” não segue “querer”. Só o presente muda (requeiro, requeira); nos demais tempos, é regular: requeri, requereu, requeresse, se requerer. O certo é “caso o condutor requeresse”. “Requis” e “requisesse” não existem na norma.",
  "pegadinha": "Aplicar a “requerer” a base “quis-” de “querer”.",
  "conhecimento": "Requerer: requeiro, mas requeri e requeresse.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-16",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Caber",
  "dificuldade": 5,
  "raciocinio": "Parta do perfeito “coube” para formar o imperfeito do subjuntivo.",
  "enunciado": "Em “Se toda a carga cabesse no baú, o caminhão seguiria viagem”, a forma “cabesse” está correta, pois “caber” só é irregular na primeira pessoa do presente do indicativo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "“Caber” é irregular também no perfeito e nos tempos que saem dele: coube, coubesse, couber. O certo é “se toda a carga coubesse no baú”. No presente, a irregularidade aparece em “caibo” e em todo o subjuntivo: “que eu caiba”.",
  "pegadinha": "Achar que a irregularidade de “caber” se limita a “caibo”.",
  "conhecimento": "Caber: caibo, coube, coubesse, couber.",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-17",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Verbos com g",
  "dificuldade": 5,
  "raciocinio": "Leia em voz alta: “ga” muda o som do radical.",
  "enunciado": "Em “Exige-se que a fiscalização abranja todo o trecho e proteja os pedestres”, o “g” de “abranger” e de “proteger” passa a “j” antes de “a”, para manter o som do radical.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos verbos terminados em “-ger” e “-gir”, o “g” vira “j” antes de “a” e “o”, para preservar o som: abranjo, abranja; protejo, proteja; elejo, eleja. Nos demais tempos, seguem o modelo regular: abrangeu, protegesse.",
  "pegadinha": "Escrever “abranga” ou “protega” por manter o “g”.",
  "conhecimento": "-ger: “j” antes de a e o (abranja, proteja).",
  "origem": "inedita"
 },
 {
  "id": "mn-pt-06-1-18",
  "materia": "pt",
  "aula": "pt-05",
  "topico": "Verbos irregulares e formas nominais",
  "subassunto": "Irregular não é defectivo",
  "dificuldade": 5,
  "raciocinio": "Pergunte se a forma existe, ainda que estranha.",
  "enunciado": "“Polir” e “sortir” não são verbos defectivos e têm todas as formas do presente, ainda que irregulares, como em “eu pulo o metal” e “eu surto o estoque do almoxarifado”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Defectivo é o verbo que não tem algumas formas. “Polir” e “sortir” têm todas, mas com mudança no radical: “polir” faz “pulo”, “pules”, “pule”; “sortir” (abastecer) faz “surto”, “surtes”. Também não são defectivos “caber”, “valer”, “rir” e “sacudir”.",
  "pegadinha": "Confundir verbo irregular com verbo defectivo.",
  "conhecimento": "Polir: pulo; sortir: surto. Irregulares, não defectivos.",
  "origem": "inedita"
 }
];

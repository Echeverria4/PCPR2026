import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-09",
  resumo: {
    ideia:
      "Cada infração tem natureza, penalidade e, às vezes, medida administrativa. As provas cobram os detalhes: o fator da multa, a suspensão e a diferença entre artigos parecidos. São 36 blocos: o que é infração; pontos que ficam fora; habilitação; álcool e exame toxicológico; cinto e crianças; direção perigosa; sinistro; reparo e pane seca; estacionar: graves e gravíssima; estacionar: médias e leves; parar; faixas e contramão; veículos de emergência; distância, calçada e ré; sinalizar e dar passagem; ultrapassagem proibida; retorno e conversão; sinal, trilho e bloqueios; preferência; velocidade; reduzir a velocidade; placas, faróis e sons; art. 230: as gravíssimas; art. 230: graves e médias; art. 231; documentos e registro; pessoas e carga; motos e bicicletas; luzes; mãos e atenção; bloquear a via e pedestre; fatores da multa; suspensão e dobro; medidas e apreensão revogada; infração e crime; pares que confundem.",
    itens: [
      {
        parte: "1. O que é infração",
        termo: "Infração de trânsito",
        faz: "Deixar de cumprir qualquer regra do CTB ou da legislação complementar, como as resoluções do Contran (art. 161). O infrator responde às penalidades e medidas do capítulo das infrações e, se for o caso, às punições dos crimes de trânsito.",
      },
      {
        termo: "Quatro naturezas",
        faz: "Gravíssima, grave, média e leve. Não existe infração “levíssima”.",
        pista: "O parágrafo que deixava resolução do Contran criar penalidade própria foi revogado (Lei 14.071/2020). Hoje a resolução aponta o artigo do CTB que se aplica.",
      },
      {
        termo: "Valor de cada natureza",
        faz: "Gravíssima: R$ 293,47. Grave: R$ 195,23. Média: R$ 130,16. Leve: R$ 88,38 (art. 258).",
      },
      {
        termo: "Pontos por natureza",
        faz: "Gravíssima: 7 pontos. Grave: 5. Média: 4. Leve: 3 (art. 259).",
        pista: "Sem cinto (art. 167) é grave: 5 pontos.",
      },
      {
        termo: "Multa multiplicada",
        faz: "Quando o artigo diz “multa (cinco vezes)”, multiplica-se o valor da natureza. Gravíssima de 5 vezes = 5 × R$ 293,47.",
      },
      {
        termo: "Infrações ao mesmo tempo",
        faz: "Duas ou mais infrações cometidas juntas: as penalidades se somam (art. 266).",
      },
      {
        termo: "Infração e crime juntos",
        faz: "A mesma conduta pode ser infração e crime. Dirigir sob efeito de álcool: art. 165 e crime do art. 306. Racha: art. 173 e crime do art. 308. Uma punição não afasta a outra.",
      },
      {
        parte: "2. Pontos que ficam fora",
        termo: "Passageiro de ônibus de viagem longa",
        faz: "Infração cometida por passageiro de ônibus em viagem de longa distância por rodovia (linha regular, fretamento ou turismo) não gera pontos para o motorista (art. 259, § 4º, I).",
      },
      {
        termo: "Infrações de papel",
        faz: "Não somam pontos ao condutor: art. 221 (placa fora do padrão), 230 VII (cor alterada), 230 XXI (sem inscrição da tara), 232 (sem documento de porte), 233 (sem registro em 30 dias), 240 (sem baixa) e 241 (cadastro desatualizado). A multa e a medida continuam (§ 4º, II).",
      },
      {
        termo: "Suspensão direta sem pontos",
        faz: "Infração que já traz suspensão no próprio artigo não soma pontos (§ 4º, III): 165, 165-A, 170, 173 a 176, 191, 210, 218 III, 244 I, II, III e V e 253-A.",
        pista: "Nessas, a suspensão vem direto do artigo, sem depender da soma de pontos.",
      },
      {
        parte: "3. Habilitação",
        termo: "Art. 162",
        faz: "Sem habilitação, ou com ela cassada ou suspensa: multa de 3 vezes. Categoria diferente: 2 vezes. Vencida há mais de 30 dias: multa simples.",
      },
      {
        termo: "162 I e II",
        faz: "Dirigir sem CNH, PPD ou ACC (I) ou com ela cassada ou suspensa (II): gravíssima, 3 vezes. Medida: retenção até chegar condutor habilitado; no II, também o recolhimento do documento.",
      },
      {
        termo: "162 III",
        faz: "CNH ou PPD de categoria diferente da do veículo: gravíssima, 2 vezes, retenção até chegar condutor habilitado.",
        pista: "Com categoria B, dirigir veículo escolar, que exige D (art. 138), cai aqui.",
      },
      {
        termo: "162 V",
        faz: "CNH vencida há mais de 30 dias: gravíssima, multa simples, retenção até chegar condutor habilitado. Vencida há 30 dias ou menos não cai neste inciso.",
      },
      {
        termo: "162 VI",
        faz: "Dirigir sem lentes, aparelho de audição, prótese ou adaptação do veículo exigidos na CNH: gravíssima, multa simples, retenção até resolver ou chegar condutor habilitado.",
      },
      {
        termo: "162 VII",
        faz: "Dirigir sem os cursos especializados obrigatórios (ex.: transporte escolar, coletivo, emergência, carga perigosa): gravíssima, multa simples, retenção.",
      },
      {
        termo: "Entregar a direção",
        faz: "A quem está no art. 162: arts. 163 e 164. A habilitado sem condições físicas ou psíquicas: art. 166.",
      },
      {
        termo: "163 e 164",
        faz: "163: entregar a direção. 164: deixar a pessoa pegar o veículo e dirigir. Penalidade: a do inciso do 162 em que ela se encaixa (1, 2 ou 3 vezes). Medida: retenção até chegar condutor habilitado.",
      },
      {
        termo: "Art. 166",
        faz: "Entregar a direção a quem é habilitado, mas está sem condições físicas ou psíquicas de dirigir com segurança: gravíssima, multa simples, sem medida.",
        pista: "Ex.: passar o volante a alguém habilitado que está exausto e cochilando.",
      },
      {
        parte: "4. Álcool e exame toxicológico",
        termo: "Álcool e recusa",
        faz: "Arts. 165 e 165-A: gravíssima, multa de 10 vezes, suspensão por 12 meses. Reincidência em 12 meses: multa em dobro.",
      },
      {
        termo: "Medidas do 165 e do 165-A",
        faz: "Recolhimento do documento de habilitação e retenção do veículo. Sem condutor habilitado no local, o veículo vai para o depósito (art. 270, § 4º).",
      },
      {
        termo: "Qualquer quantidade de álcool",
        faz: "Qualquer concentração de álcool no sangue ou no ar dos pulmões já sujeita às penalidades do art. 165 (art. 276). A margem de tolerância do aparelho é fixada pelo Contran.",
      },
      {
        termo: "Recusa basta",
        faz: "O 165-A se completa só com a recusa ao teste, exame clínico, perícia ou outro procedimento do art. 277. Não precisa haver sinal de embriaguez.",
      },
      {
        termo: "165-B",
        faz: "Dirigir sem ter feito o exame toxicológico do art. 148-A: gravíssima, 5 vezes. Reincidência em 12 meses: 10 vezes e suspensão.",
      },
      {
        termo: "Exame periódico",
        faz: "Categorias C, D e E com menos de 70 anos refazem o exame toxicológico a cada 2 anos e 6 meses (art. 148-A, § 2º). Exame atrasado e dirigir depois do 30º dia do vencimento: 165-B.",
      },
      {
        termo: "165-C",
        faz: "Dirigir tendo resultado positivo no exame toxicológico: gravíssima, 5 vezes. Reincidência em 12 meses: 10 vezes e suspensão.",
      },
      {
        termo: "165-D",
        faz: "Não fazer o exame periódico mais de 30 dias depois do vencimento, mesmo sem dirigir: gravíssima, 5 vezes. Quem aplica é o órgão de registro da CNH.",
        pista: "165-B pune dirigir sem o exame; 165-D pune só deixar de fazer.",
      },
      {
        termo: "Redação antiga do toxicológico",
        faz: "Textos antigos falam em suspensão de 3 meses. Vale a redação da Lei 14.599/2023: 5 vezes e, na reincidência, 10 vezes e suspensão.",
      },
      {
        parte: "5. Cinto e crianças",
        termo: "Art. 167",
        faz: "Condutor ou passageiro sem cinto: grave, multa, retenção até o infrator pôr o cinto.",
        pista: "O cinto é obrigatório em todas as vias, salvo exceções do Contran (art. 65).",
      },
      {
        termo: "Art. 168",
        faz: "Transportar criança sem as normas de segurança especiais: gravíssima, multa, retenção até resolver.",
      },
      {
        termo: "Banco traseiro",
        faz: "Criança com menos de 10 anos que não chegou a 1,45 m vai no banco de trás, em dispositivo de retenção adequado à idade, ao peso e à altura (art. 64).",
      },
      {
        termo: "Criança na moto",
        faz: "Levar na moto criança com menos de 10 anos, ou sem condições de cuidar da própria segurança: art. 244, V, gravíssima e suspensão.",
      },
      {
        parte: "6. Direção perigosa",
        termo: "Art. 169",
        faz: "Dirigir sem atenção ou sem os cuidados indispensáveis à segurança: leve, multa.",
        pista: "Ex.: carga com amarração frouxa (Res. Contran 945).",
      },
      {
        termo: "Art. 170",
        faz: "Dirigir ameaçando pedestres que atravessam a via ou outros veículos: gravíssima, multa e suspensão. Medida: retenção e recolhimento do documento.",
      },
      {
        termo: "Art. 171",
        faz: "Usar o veículo para jogar água ou detritos em pedestres ou veículos: média.",
        pista: "Ex.: passar na poça e molhar quem espera no ponto.",
      },
      {
        termo: "Art. 172",
        faz: "Jogar do veículo, ou abandonar na via, objetos ou substâncias: média.",
      },
      {
        termo: "Racha",
        faz: "Art. 173, disputar corrida: gravíssima, 10 vezes e suspensão. Medida: recolhimento do documento e remoção do veículo. Reincidência em 12 meses: multa em dobro.",
      },
      {
        termo: "Evento sem permissão",
        faz: "Art. 174: promover na via, ou participar como condutor, de competição, evento, exibição ou demonstração de perícia sem permissão da autoridade: mesmas penalidades do 173. Vale para promotores e condutores (§ 1º).",
      },
      {
        termo: "Manobra perigosa",
        faz: "Art. 175: exibir manobra com arrancada brusca, derrapagem ou freada arrastando os pneus: mesmas penalidades do 173.",
      },
      {
        parte: "7. Sinistro",
        termo: "Socorro",
        faz: "Envolvido que não socorre, art. 176: gravíssima, 5 vezes e suspensão. Terceiro chamado pelo agente, art. 177: grave.",
      },
      {
        termo: "Cinco deveres do 176",
        faz: "Envolvido em sinistro com vítima que deixa de: I socorrer; II evitar perigo no local; III preservar o local para polícia e perícia; IV remover o veículo quando o policial ou agente mandar; V identificar-se e informar o policial para o boletim.",
      },
      {
        termo: "Pena igual nos cinco",
        faz: "Todos os incisos do 176: gravíssima, 5 vezes, suspensão e recolhimento do documento de habilitação.",
      },
      {
        termo: "Art. 178",
        faz: "Sinistro sem vítima: deixar de remover o veículo quando isso for preciso para a segurança e a fluidez: média.",
      },
      {
        termo: "176 IV × 178",
        faz: "Com vítima, não remove quando o agente manda: 176 IV, gravíssima. Sem vítima, não remove: 178, média.",
      },
      {
        termo: "Socorro também é crime",
        faz: "Deixar de socorrer pode ser crime (art. 304) ou aumentar a pena do homicídio e da lesão culposos no trânsito (art. 302, § 1º, III).",
      },
      {
        parte: "8. Reparo e pane seca",
        termo: "Art. 179",
        faz: "Fazer ou deixar fazer conserto na via, salvo se for impossível remover e o veículo estiver sinalizado. Na pista de rodovia ou via de trânsito rápido: grave, remoção (I). Nas demais vias: leve (II).",
      },
      {
        termo: "Art. 180",
        faz: "Veículo parado na via por falta de combustível: média, remoção.",
      },
      {
        parte: "9. Estacionar: graves e gravíssima",
        termo: "Remoção primeiro",
        faz: "Quase todo estacionamento irregular do art. 181 tem remoção. A penalidade é aplicada de preferência depois da remoção (§ 1º).",
      },
      {
        termo: "Gravíssimas do 181",
        faz: "V: na pista de rolamento de estrada, rodovia, via de trânsito rápido ou via com acostamento. XX: em vaga de idoso ou de pessoa com deficiência sem a credencial.",
      },
      {
        termo: "Estacionar grave",
        faz: "III a mais de 1 m da guia; VIII no passeio, faixa de pedestre, ciclovia, ciclofaixa, ilha, canteiro ou gramado; XI em fila dupla; XII no cruzamento, atrapalhando; XIV em viaduto, ponte ou túnel.",
      },
      {
        termo: "Calço, placa e proibido parar",
        faz: "Também graves: XVI em aclive ou declive sem freio e sem calço (veículo acima de 3.500 kg); XVII contra a placa de estacionamento regulamentado; XIX onde a placa proíbe parar e estacionar.",
      },
      {
        termo: "Calço abandonado",
        faz: "No caso do XVI, é proibido deixar o calço de segurança largado na via (§ 2º).",
      },
      {
        parte: "10. Estacionar: médias e leves",
        termo: "Estacionar médio",
        faz: "I na esquina a menos de 5 m; IV fora das posições do CTB; VI junto a hidrante ou tampa de galeria identificados; IX na guia rebaixada de garagem; X impedindo outro veículo de sair; XIII no ponto de ônibus (ou 10 m antes e depois do marco); XV na contramão; XVIII onde a placa proíbe estacionar.",
      },
      {
        termo: "Estacionar leve",
        faz: "II de 50 cm a 1 m da guia; VII no acostamento, salvo força maior.",
      },
      {
        termo: "Contramão sem remoção",
        faz: "Estacionar na contramão (181 XV) é o único caso do artigo sem remoção.",
      },
      {
        termo: "Distância da guia",
        faz: "Até 50 cm: sem infração por distância. De 50 cm a 1 m: leve. Mais de 1 m: grave. Vale para estacionar; para parar, as naturezas mudam (bloco 11).",
      },
      {
        termo: "Acostamento × pista ao estacionar",
        faz: "Estacionar no acostamento: leve (VII). Na pista de rolamento da rodovia: gravíssima (V).",
      },
      {
        parte: "11. Parar",
        termo: "Parar × estacionar",
        faz: "Parada é ficar só o tempo do embarque ou desembarque. As infrações de parar (art. 182) são mais brandas e não têm remoção.",
      },
      {
        termo: "Parar grave",
        faz: "V na pista de rodovia, de via de trânsito rápido ou de via com acostamento; XI sobre ciclovia ou ciclofaixa.",
      },
      {
        termo: "Parar médio",
        faz: "I na esquina a menos de 5 m; III a mais de 1 m da guia; VII no cruzamento, atrapalhando; VIII em viaduto, ponte ou túnel; IX na contramão; X onde a placa proíbe parar.",
      },
      {
        termo: "Parar leve",
        faz: "II de 50 cm a 1 m da guia; IV fora das posições do CTB; VI no passeio, na faixa de pedestre, em ilha ou canteiro.",
      },
      {
        termo: "Art. 183",
        faz: "Parar sobre a faixa de pedestres quando o sinal muda: média.",
      },
      {
        termo: "Ciclovia: parar × estacionar",
        faz: "Parar na ciclovia: grave (182 XI). Estacionar nela: grave com remoção (181 VIII).",
      },
      {
        termo: "Faixa de pedestre: parar × estacionar",
        faz: "Parar no passeio ou na faixa: leve (182 VI). Estacionar ali: grave com remoção (181 VIII).",
      },
      {
        parte: "12. Faixas e contramão",
        termo: "184 I e II",
        faz: "Transitar na faixa ou pista exclusiva de certo tipo de veículo. Da direita (I): leve, salvo para entrar em imóvel ou virar à direita. Da esquerda (II): grave.",
      },
      {
        termo: "Faixa exclusiva de ônibus",
        faz: "184 III: transitar na faixa ou via exclusiva do transporte coletivo, salvo força maior e com autorização: gravíssima, remoção. O texto ainda cita apreensão do veículo.",
      },
      {
        termo: "Art. 185",
        faz: "Com o veículo em movimento, deixar de mantê-lo na faixa indicada pela sinalização (I, salvo emergência), ou, sendo lento ou grande, deixar de usar as faixas da direita (II): média.",
      },
      {
        termo: "Contramão",
        faz: "Em via de duplo sentido: grave. Em via de sentido único: gravíssima.",
      },
      {
        termo: "Quando a contramão é permitida",
        faz: "Em via de duplo sentido, só para ultrapassar, pelo tempo necessário e respeitando quem vem de frente (art. 186, I).",
      },
      {
        termo: "Art. 187",
        faz: "Transitar em local e horário proibidos pela autoridade (ex.: restrição de horário para caminhões): média. O inciso II foi revogado.",
      },
      {
        termo: "Art. 188",
        faz: "Andar lado a lado com outro veículo, atrapalhando o trânsito: média.",
      },
      {
        parte: "13. Veículos de emergência",
        termo: "Art. 189",
        faz: "Não dar passagem a veículo com batedores, de bombeiros, de polícia, de fiscalização de trânsito ou ambulância, em serviço de urgência e com sirene e luz ligadas: gravíssima.",
      },
      {
        termo: "Art. 190",
        faz: "Seguir veículo de urgência que está com prioridade, aproveitando o caminho aberto: grave.",
      },
      {
        termo: "Art. 222",
        faz: "O próprio veículo de polícia, bombeiro, fiscalização ou ambulância que, no atendimento de emergência, não mantém a luz intermitente ligada, mesmo parado: média.",
      },
      {
        termo: "189 × 190",
        faz: "Não abrir caminho: gravíssima (189). Ir atrás aproveitando: grave (190).",
      },
      {
        parte: "14. Distância, calçada e ré",
        termo: "Art. 192",
        faz: "Não guardar distância de segurança lateral e frontal dos outros veículos e do bordo da pista, conforme a velocidade, o tempo e o veículo: grave.",
      },
      {
        termo: "Art. 193",
        faz: "Transitar em calçada, passeio, passarela, ciclovia, ciclofaixa, ilha, refúgio, canteiro, acostamento, marca de canalização, gramado ou jardim: gravíssima, 3 vezes.",
        pista: "Rodar pelo acostamento: 193 (3 vezes). Ultrapassar pelo acostamento: 202 I (5 vezes).",
      },
      {
        termo: "Art. 194",
        faz: "Andar de marcha a ré além do necessário para pequenas manobras, ou com risco: grave.",
      },
      {
        termo: "Art. 195",
        faz: "Desobedecer a ordem da autoridade de trânsito ou de seus agentes: grave.",
      },
      {
        termo: "Art. 201",
        faz: "Não guardar 1,5 m de distância lateral ao passar ou ultrapassar bicicleta: média.",
      },
      {
        parte: "15. Sinalizar e dar passagem",
        termo: "Art. 196",
        faz: "Não indicar com antecedência, por gesto de braço ou pisca, a saída, a parada, a mudança de direção ou de faixa: grave.",
      },
      {
        termo: "Art. 197",
        faz: "Não passar antes para a faixa mais à esquerda ou mais à direita quando vai manobrar para esse lado: média.",
      },
      {
        termo: "Art. 198",
        faz: "Não dar passagem pela esquerda quando pedido: média.",
      },
      {
        termo: "Art. 199",
        faz: "Ultrapassar pela direita: média. Exceção: o veículo da frente está na faixa certa e sinalizou que vai entrar à esquerda.",
      },
      {
        termo: "Art. 200",
        faz: "Ultrapassar pela direita ônibus ou escolar parado para embarque ou desembarque: gravíssima, salvo se houver refúgio para o pedestre.",
        pista: "Pela direita comum: média (199). Coletivo parado: gravíssima (200).",
      },
      {
        parte: "16. Ultrapassagem proibida",
        termo: "Ultrapassagem",
        faz: "Arts. 202 e 203: multa de 5 vezes. Forçar passagem, art. 191: multa de 10 vezes e suspensão.",
      },
      {
        termo: "Art. 202",
        faz: "Ultrapassar pelo acostamento (I) ou em interseção e passagem de nível (II): gravíssima, 5 vezes. Não tem dobro na reincidência.",
      },
      {
        termo: "Art. 203",
        faz: "Ultrapassar pela contramão: I em curva, aclive ou declive sem visibilidade; II na faixa de pedestre; III em ponte, viaduto ou túnel; IV veículos parados em fila em sinal, cancela ou cruzamento; V onde há linha amarela contínua, simples ou dupla: gravíssima, 5 vezes. Reincidência em 12 meses: dobro.",
      },
      {
        termo: "Art. 191",
        faz: "Ao ultrapassar, forçar passagem entre veículos que vêm em sentidos opostos e estão quase se cruzando: gravíssima, 10 vezes, suspensão. Reincidência em 12 meses: dobro.",
      },
      {
        termo: "Art. 205",
        faz: "Ultrapassar cortejo, préstito, desfile ou formação militar em movimento, sem autorização: leve.",
      },
      {
        termo: "Art. 211",
        faz: "Ultrapassar veículos parados em fila por sinal, cancela, bloqueio parcial ou outro obstáculo: grave. Exceção: veículos não motorizados.",
        pista: "Furar a fila pela contramão: 203 IV (gravíssima, 5 vezes). Sem usar a contramão: 211 (grave).",
      },
      {
        termo: "Como ultrapassar certo",
        faz: "Sinalizar antes; afastar-se de quem é ultrapassado, deixando espaço lateral seguro; voltar à faixa com sinal, sem pôr em perigo quem foi ultrapassado (art. 29, XI).",
      },
      {
        parte: "17. Retorno e conversão",
        termo: "Art. 204",
        faz: "Não parar no acostamento à direita para esperar a vez de cruzar a pista ou entrar à esquerda, onde não há local próprio de retorno: grave.",
      },
      {
        termo: "Art. 206",
        faz: "Fazer retorno: I onde a placa proíbe; II em curva, aclive, declive, ponte, viaduto ou túnel; III passando sobre calçada, canteiro, ilha, faixa de pedestre ou de ciclista; IV no cruzamento, entrando na contramão da transversal; V atrapalhando ou com risco, mesmo onde é permitido: gravíssima.",
      },
      {
        termo: "Art. 207",
        faz: "Virar à direita ou à esquerda onde a placa proíbe: grave.",
      },
      {
        termo: "206 × 207",
        faz: "Retorno proibido: gravíssima. Conversão proibida: grave.",
      },
      {
        parte: "18. Sinal, trilho e bloqueios",
        termo: "Art. 208",
        faz: "Avançar o sinal vermelho ou a parada obrigatória: gravíssima. Exceção: onde a placa libera a conversão à direita no vermelho (art. 44-A).",
      },
      {
        termo: "Art. 212",
        faz: "Não parar antes de atravessar a linha férrea: gravíssima.",
      },
      {
        termo: "Bloqueios",
        faz: "Art. 209: grave. Bloqueio policial, art. 210: gravíssima, multa, apreensão e suspensão.",
        pista: "Art. 253-A: 20 vezes, e 60 para organizadores.",
      },
      {
        termo: "Art. 209 por inteiro",
        faz: "Furar bloqueio viário sem autorização, com ou sem sinalização, ou deixar de entrar na área de pesagem: grave, multa simples.",
      },
      {
        termo: "Art. 209-A",
        faz: "Fugir da cobrança pelo uso de rodovia ou via urbana (pedágio) para não pagar, ou deixar de pagar na forma estabelecida: grave.",
      },
      {
        termo: "Art. 210 por inteiro",
        faz: "Furar bloqueio policial: gravíssima, multa e suspensão. Medida: remoção do veículo e recolhimento do documento. O texto ainda cita apreensão do veículo.",
      },
      {
        parte: "19. Preferência",
        termo: "Art. 213",
        faz: "Não parar quando a marcha é cortada por agrupamento: de pessoas, como passeata ou desfile (I), gravíssima; de veículos, como cortejo ou formação militar (II), grave.",
      },
      {
        termo: "214 gravíssimo",
        faz: "Não dar preferência a pedestre ou veículo não motorizado: I que está na faixa a ele destinada; II que não terminou a travessia, mesmo com sinal verde para o veículo; III pessoa com deficiência física, criança, idoso ou gestante.",
      },
      {
        termo: "214 grave",
        faz: "IV que já começou a travessia, mesmo sem faixa ou sinal para ele; V que atravessa a via transversal para onde o veículo vai entrar.",
      },
      {
        termo: "Pedestre na conversão",
        faz: "Na mudança de direção, o condutor cede passagem aos pedestres e ciclistas e aos veículos que vêm em sentido contrário (art. 38, parágrafo único). Pedestre atravessando a via em que ele entra: 214 V, grave.",
      },
      {
        termo: "Art. 215",
        faz: "Não dar preferência em cruzamento sem sinalização, a quem vem por rodovia ou rotatória, ou a quem vem da direita (I), ou onde há placa “Dê a preferência” (II): grave.",
      },
      {
        termo: "Art. 216",
        faz: "Entrar ou sair de imóvel à beira da via sem se posicionar bem e sem cuidado com pedestres e veículos: média.",
      },
      {
        termo: "Art. 217",
        faz: "Entrar ou sair de fila de estacionados sem dar preferência a pedestres e veículos: média.",
      },
      {
        parte: "20. Velocidade",
        termo: "Velocidade",
        faz: "Até 20% acima: média. De 20% a 50%: grave. Acima de 50%: gravíssima, 3 vezes e suspensão.",
      },
      {
        termo: "Como se mede o excesso",
        faz: "O art. 218 exige medição por instrumento ou equipamento hábil, em rodovias, vias de trânsito rápido, arteriais e demais vias.",
      },
      {
        termo: "218 III hoje",
        faz: "Mais de 50% acima: multa (3 vezes) e suspensão. Não há mais o recolhimento do documento como medida.",
      },
      {
        termo: "Limites sem placa na cidade",
        faz: "Vale o que a placa indica. Sem placa (art. 61): via de trânsito rápido 80 km/h; arterial 60; coletora 40; local 30.",
      },
      {
        termo: "Limites sem placa fora da cidade",
        faz: "Rodovia de pista dupla: 110 km/h para automóvel, camioneta, caminhonete e moto; 90 para os demais. Pista simples: 100 e 90. Estrada (não pavimentada): 60.",
      },
      {
        termo: "Art. 219",
        faz: "Andar abaixo da metade da velocidade máxima, atrapalhando o trânsito: média. Não vale quando o trânsito ou o tempo não permitem, nem para quem está na faixa da direita.",
      },
      {
        parte: "21. Reduzir a velocidade",
        termo: "Art. 220",
        faz: "Deixar de reduzir a velocidade de forma compatível com a segurança, em 14 situações. Três são gravíssimas; as outras, graves.",
      },
      {
        termo: "220 gravíssimo",
        faz: "I perto de passeata, aglomeração, cortejo ou desfile; XIII ao ultrapassar ciclista; XIV perto de escola, hospital, estação de embarque ou onde há muitos pedestres.",
      },
      {
        termo: "220 grave",
        faz: "II onde o agente controla o trânsito por gestos ou apito; III perto da guia ou do acostamento; IV em cruzamento sem sinalização; V em via rural sem cerca; VI em curva fechada; VII perto de obras ou trabalhadores; VIII sob chuva, neblina, cerração ou vento forte; IX com má visibilidade; X em pista escorregadia ou com defeito; XI com animais na pista; XII em declive.",
      },
      {
        termo: "220 III não é gravíssimo",
        faz: "O III (guia ou acostamento) é grave. O inciso que virou gravíssimo é o XIII (ultrapassar ciclista).",
      },
      {
        termo: "Velocidade perto de escola e crime",
        faz: "Correr perto de escola, hospital ou estação, gerando perigo de dano, também pode ser crime (art. 311).",
      },
      {
        parte: "22. Placas, faróis e sons",
        termo: "Art. 221",
        faz: "Placas fora do modelo do Contran: média. Medida: retenção para regularizar e apreensão das placas. Responde também quem fabrica, distribui ou coloca placa não autorizada.",
      },
      {
        termo: "Art. 223",
        faz: "Farol desregulado ou luz alta que ofusca outro condutor: grave, retenção para regularização.",
      },
      {
        termo: "Art. 224",
        faz: "Usar luz alta em via com iluminação pública: leve.",
      },
      {
        termo: "Art. 225",
        faz: "Deixar de sinalizar a via (e, à noite, de manter as luzes acesas) quando precisa tirar o veículo da pista ou ficar no acostamento (I), ou quando a carga cai na via e não sai na hora (II): grave.",
      },
      {
        termo: "Art. 226",
        faz: "Não retirar o material usado na sinalização temporária da via: média.",
      },
      {
        termo: "Art. 227",
        faz: "Buzina: fora do toque breve de aviso; prolongada e repetida; entre 22h e 6h; onde a placa proíbe; fora do padrão do Contran. Todos: leve.",
      },
      {
        termo: "Art. 228",
        faz: "Som em volume ou frequência não autorizados pelo Contran: grave, retenção para regularização.",
      },
      {
        termo: "Art. 229",
        faz: "Alarme ou aparelho que produz ruído e perturba o sossego, fora das normas: média, remoção. O texto ainda cita apreensão.",
        pista: "Som alto do aparelho: 228, grave. Alarme ou ruído: 229, média.",
      },
      {
        parte: "23. Art. 230: as gravíssimas",
        termo: "Art. 230",
        faz: "Conduzir o veículo em situação irregular. São 23 incisos: I a VI e XX gravíssimos; VII a XIX graves; XXI a XXIII médios.",
      },
      {
        termo: "230 I a VI",
        faz: "I lacre, chassi, selo ou placa violado ou falsificado; II passageiro em compartimento de carga; III com aparelho anti-radar; IV sem alguma das placas; V sem registro ou licenciamento; VI placa ilegível ou sem visibilidade. Todos gravíssimos, remoção.",
      },
      {
        termo: "Passageiro na carroceria",
        faz: "230 II: só é permitido por força maior, com permissão da autoridade e na forma do Contran.",
      },
      {
        termo: "Licenciamento vencido",
        faz: "Veículo não registrado ou não licenciado: 230 V, gravíssima, remoção. É diferente de esquecer o documento (232, leve).",
      },
      {
        termo: "230 XX",
        faz: "Conduzir escolar sem a autorização do art. 136: gravíssima, 5 vezes, remoção.",
      },
      {
        parte: "24. Art. 230: graves e médias",
        termo: "230 VII a XIX",
        faz: "VII cor ou característica alterada; VIII sem inspeção obrigatória; IX sem equipamento obrigatório ou com ele sem funcionar; X equipamento fora do padrão; XI descarga livre ou silenciador defeituoso; XII equipamento proibido; XIII iluminação ou sinalização alteradas; XIV tacógrafo viciado ou defeituoso, quando exigido.",
      },
      {
        termo: "230 XV a XIX",
        faz: "XV propaganda no para-brisa ou em toda a traseira; XVI vidros com película, painel ou pintura; XVII cortinas ou persianas fechadas sem autorização; XVIII mau estado de conservação ou reprovado na inspeção; XIX sem ligar o limpador sob chuva. Do VII ao XIX: grave, retenção para regularização.",
      },
      {
        termo: "230 XXI a XXIII",
        faz: "XXI veículo de carga sem a inscrição da tara; XXII lâmpada queimada ou defeito na iluminação; XXIII descumprir o tempo de direção e descanso do art. 67-C (carga ou coletivo). Todos médios.",
      },
      {
        termo: "Lâmpada queimada × luz alterada",
        faz: "Defeito ou lâmpada queimada: 230 XXII, média. Iluminação alterada: 230 XIII, grave.",
      },
      {
        termo: "Tempo de direção (art. 67-C)",
        faz: "No máximo 5h30 seguidas ao volante. Carga: 30 minutos de descanso a cada 6 horas. Passageiros: 30 minutos a cada 4 horas. Em 24 horas, ao menos 11 horas de descanso.",
      },
      {
        termo: "Medida do 230 XXIII",
        faz: "Retenção do veículo até cumprir o descanso.",
      },
      {
        termo: "Condutor estrangeiro (230, § 2º)",
        faz: "O veículo só é liberado depois que a multa é paga ou depositada, em juízo ou na via administrativa.",
      },
      {
        parte: "25. Art. 231",
        termo: "231 I e II",
        faz: "Transitar danificando a via (I) ou derramando, lançando ou arrastando na via a carga, combustível ou lubrificante, ou objeto que possa causar sinistro (II): gravíssima, retenção para regularização.",
      },
      {
        termo: "231 III e IV",
        faz: "III fumaça, gases ou partículas acima do limite do Contran; IV dimensões do veículo ou da carga acima do limite, sem autorização: grave, retenção.",
      },
      {
        termo: "Excesso de peso (231 V)",
        faz: "Média, com multa acrescida a cada 200 kg ou fração de excesso. Medida: retenção e transbordo do excesso. Quando medido por balança, há tolerância definida pelo Contran.",
      },
      {
        termo: "Tabela do excesso",
        faz: "Acréscimo por 200 kg ou fração: até 600 kg, R$ 5,32; de 601 a 800, R$ 10,64; de 801 a 1.000, R$ 21,28; de 1.001 a 3.000, R$ 31,92; de 3.001 a 5.000, R$ 42,56; acima de 5.001, R$ 53,20.",
      },
      {
        termo: "231 VI",
        faz: "Fora da autorização especial para dimensões excedentes, ou com ela vencida: grave, remoção. O texto ainda cita apreensão do veículo.",
      },
      {
        termo: "231 VII e VIII",
        faz: "VII com lotação acima da permitida; VIII transporte pago de pessoas ou bens sem licença para isso (salvo força maior ou permissão): gravíssima, remoção.",
      },
      {
        termo: "231 IX",
        faz: "Descer ladeira com o veículo desligado ou desengrenado (banguela): média, retenção.",
      },
      {
        termo: "231 X",
        faz: "Exceder a capacidade máxima de tração: de média a gravíssima, conforme a relação entre o excesso e a capacidade (regra do Contran). Medida: retenção e transbordo.",
      },
      {
        termo: "Só segue depois de descarregar",
        faz: "Com excesso de peso ou de tração, além da multa, o veículo só continua viagem depois de descarregar o que passa do limite (parágrafo único do 231).",
      },
      {
        parte: "26. Documentos e registro",
        termo: "Art. 232",
        faz: "Conduzir sem os documentos de porte obrigatório: leve, retenção até apresentar o documento.",
      },
      {
        termo: "Porte dispensado",
        faz: "O porte do licenciamento (art. 133) e da habilitação (art. 159) é dispensado quando o agente consegue consultar o sistema na hora da fiscalização.",
      },
      {
        termo: "Art. 233",
        faz: "Não registrar o veículo em 30 dias, nos casos do art. 123 (ex.: compra e venda, mudança de domicílio): média, remoção.",
      },
      {
        termo: "Art. 234",
        faz: "Falsificar ou adulterar documento de habilitação ou do veículo: gravíssima, remoção.",
      },
      {
        termo: "Art. 238",
        faz: "Recusar-se a entregar ao agente, mediante recibo, os documentos de habilitação, registro e licenciamento para conferir a autenticidade: gravíssima, remoção.",
      },
      {
        termo: "Art. 239",
        faz: "Tirar do local, sem permissão, veículo retido para regularização: gravíssima, remoção.",
      },
      {
        termo: "Art. 240",
        faz: "Não dar baixa no registro de veículo irrecuperável ou desmontado de vez: grave, recolhimento do CRV e do licenciamento.",
      },
      {
        termo: "Art. 241",
        faz: "Não atualizar o cadastro do veículo ou da habilitação: leve.",
      },
      {
        termo: "Art. 242",
        faz: "Declarar endereço falso para registro, licenciamento ou habilitação: gravíssima, só multa.",
      },
      {
        termo: "Art. 243",
        faz: "Seguradora que não comunica a perda total ao órgão de trânsito nem devolve placas e documentos: grave, recolhimento das placas e documentos.",
      },
      {
        parte: "27. Pessoas e carga",
        termo: "Art. 235",
        faz: "Levar pessoas, animais ou carga nas partes externas do veículo, salvo autorização: grave, retenção para transbordo.",
      },
      {
        termo: "Art. 236",
        faz: "Rebocar outro veículo com cabo flexível ou corda, salvo emergência: média.",
      },
      {
        termo: "Art. 237",
        faz: "Veículo fora das especificações ou sem as inscrições e símbolos exigidos para identificá-lo: grave, retenção.",
      },
      {
        termo: "Art. 245",
        faz: "Usar a via como depósito de mercadoria, material ou equipamento sem autorização: grave, remoção da mercadoria ou do material. Responde a pessoa física ou jurídica responsável.",
      },
      {
        termo: "Art. 246",
        faz: "Não sinalizar obstáculo na via ou na calçada, ou obstruir a via sem motivo: gravíssima, multa agravada em até 5 vezes, conforme o risco.",
        pista: "Responde quem causou a obstrução. A autoridade sinaliza ou desobstrui à custa do responsável.",
      },
      {
        termo: "Art. 247",
        faz: "Não conduzir bicicleta, carroça e outros veículos de tração humana ou animal pelo bordo da pista, em fila única, quando não há acostamento nem faixa própria: média.",
      },
      {
        termo: "Art. 248",
        faz: "Veículo de passageiros com carga excedente, fora do art. 109: grave, retenção para transbordo.",
      },
      {
        termo: "Art. 249",
        faz: "À noite, parado para embarque, desembarque, carga ou descarga, não manter acesas as luzes de posição: média.",
      },
      {
        parte: "28. Motos e bicicletas",
        termo: "244 gravíssimo",
        faz: "Moto, motoneta ou ciclomotor: I sem capacete ou vestuário exigido; II com passageiro sem capacete ou fora do assento próprio; III empinando ou fazendo malabarismo; V com criança menor de 10 anos ou sem condição de se cuidar. O IV foi revogado.",
      },
      {
        termo: "Pena do 244 gravíssimo",
        faz: "Gravíssima, multa e suspensão direta. Medida: retenção até regularizar e recolhimento da habilitação.",
      },
      {
        termo: "244 grave",
        faz: "VI rebocando outro veículo; VII sem as duas mãos no guidão (salvo para sinalizar); VIII com carga incompatível; IX transporte pago de mercadoria fora das regras. Grave, “apreensão do veículo para regularização”.",
      },
      {
        termo: "Reboque de moto permitido",
        faz: "O VI não vale para moto ou motoneta que puxa semirreboque próprio e homologado (§ 3º).",
      },
      {
        termo: "244 médio",
        faz: "X capacete sem viseira ou óculos, ou com eles fora do padrão; XI passageiro nessa mesma situação: média, retenção até regularizar.",
      },
      {
        termo: "Bicicleta no 244",
        faz: "Para ciclos valem os incisos III, VII e VIII e mais: passageiro fora da garupa ou assento próprio; andar em via de trânsito rápido ou rodovia, salvo com acostamento ou faixa própria; levar criança sem condição de se cuidar. Média (§ 1º).",
      },
      {
        termo: "Ciclomotor no 244",
        faz: "Ciclomotor em via de trânsito rápido ou rodovia sem acostamento ou faixa própria: média (§ 2º).",
      },
      {
        parte: "29. Luzes",
        termo: "Art. 250",
        faz: "Com o veículo em movimento, deixar de manter acesa a luz baixa: a) à noite; b) de dia, em túnel e sob chuva, neblina ou cerração; c) de dia, ônibus em faixa ou pista exclusiva; d) de dia, moto, motoneta e ciclomotor; e) de dia, em rodovia de pista simples fora da cidade, se o veículo não tem luz de rodagem diurna. Média.",
      },
      {
        termo: "Luz de rodagem diurna",
        faz: "Na rodovia de pista simples, de dia, quem tem luz de rodagem diurna não precisa ligar a luz baixa. Em pista dupla, de dia, sem chuva e fora de túnel, só moto, motoneta, ciclomotor e ônibus em faixa exclusiva precisam dela.",
      },
      {
        termo: "250 III e IV",
        faz: "III placa traseira apagada à noite: média. IV ônibus ou escolar andando com a porta aberta: gravíssima, retenção até regularizar. O II foi revogado.",
      },
      {
        termo: "Art. 251",
        faz: "Usar o pisca-alerta fora de imobilização ou emergência (I), ou alternar luz baixa e alta (II): média.",
      },
      {
        termo: "Quando pode piscar o farol",
        faz: "251 II não vale: a) em piscadas curtas para avisar que vai ultrapassar; b) em imobilização ou emergência, com pisca-alerta; c) quando a placa manda usar o pisca-alerta.",
      },
      {
        parte: "30. Mãos e atenção",
        termo: "Art. 252",
        faz: "Segurar ou manusear celular: gravíssima. Fones ligados a aparelho sonoro: média.",
      },
      {
        termo: "252 I a VII",
        faz: "Dirigir: I com o braço para fora; II com pessoa, animal ou volume à esquerda ou entre braços e pernas; III com incapacidade física ou mental passageira; IV com calçado que não se firma no pé ou atrapalha os pedais; V com uma mão só; VI com fones ligados a som ou celular; VII cobrando passagem em movimento. Todos médios.",
      },
      {
        termo: "Uma mão só: exceções",
        faz: "252 V não vale para fazer sinal de braço, trocar a marcha ou acionar equipamento do veículo.",
      },
      {
        termo: "252 V com celular",
        faz: "Se a mão fora do volante está segurando ou manuseando o celular, a infração passa a gravíssima (parágrafo único).",
      },
      {
        parte: "31. Bloquear a via e pedestre",
        termo: "Art. 253",
        faz: "Bloquear a via com veículo: gravíssima, remoção. O texto ainda cita apreensão do veículo.",
      },
      {
        termo: "Art. 253-A",
        faz: "Usar veículo para, de propósito, interromper, restringir ou perturbar a circulação sem autorização: gravíssima, 20 vezes e suspensão por 12 meses, remoção.",
      },
      {
        termo: "253-A: organizadores",
        faz: "§ 1º organizadores: 60 vezes. § 2º reincidência em 12 meses: dobro. § 3º vale para pessoa física ou jurídica; a autoridade restabelece a circulação na hora, se puder.",
      },
      {
        termo: "Art. 254",
        faz: "Pedestre proibido de: I ficar ou andar na pista, salvo para cruzar onde pode; II cruzar a pista em viaduto, ponte ou túnel sem permissão; III atravessar dentro do cruzamento sem sinal para isso; IV usar a via em grupo que atrapalhe, ou para brincadeira, esporte ou desfile sem licença; V andar fora da faixa, passarela ou passagem aérea ou subterrânea; VI desobedecer a sinalização própria.",
      },
      {
        termo: "Multa do pedestre",
        faz: "Art. 254: leve, multa de 50% do valor da leve (R$ 44,19).",
      },
      {
        termo: "Art. 255",
        faz: "Pedalar em passeio onde não é permitido, ou de forma agressiva: média, remoção da bicicleta mediante recibo para pagar a multa.",
      },
      {
        parte: "32. Fatores da multa",
        termo: "Fator 2 e 3",
        faz: "2 vezes: 162 III (categoria diferente). 3 vezes: 162 I e II (sem habilitação ou com ela cassada ou suspensa), 193 (calçada, acostamento etc.) e 218 III (mais de 50% acima).",
      },
      {
        termo: "Fator 5",
        faz: "165-B, 165-C e 165-D (toxicológico), 176 (deveres no sinistro), 202 e 203 (ultrapassagens) e 230 XX (escolar sem autorização).",
      },
      {
        termo: "Fator 10 e 20",
        faz: "10 vezes: 165 (álcool), 165-A (recusa), 173 a 175 (racha, evento e manobra perigosa) e 191 (forçar passagem). 20 vezes: 253-A (60 para organizadores).",
      },
      {
        termo: "Fator variável",
        faz: "246: até 5 vezes, conforme o risco. 254: metade da leve. 231 V: multa média mais o acréscimo por 200 kg de excesso.",
      },
      {
        termo: "Toxicológico na reincidência",
        faz: "165-B e 165-C: 5 vezes. Se repetir em 12 meses: 10 vezes e suspensão.",
      },
      {
        parte: "33. Suspensão e dobro",
        termo: "Suspensão direta: lista",
        faz: "165, 165-A, 170, 173, 174, 175, 176, 191, 210, 218 III, 244 I, II, III e V e 253-A. Nesses casos a suspensão vem da própria infração, sem esperar a soma de pontos.",
      },
      {
        termo: "Suspensão por pontos",
        faz: "Em 12 meses: 20 pontos se há 2 ou mais gravíssimas; 30 pontos se há 1; 40 pontos se não há nenhuma (art. 261, I).",
      },
      {
        termo: "Gravíssima não suspende sozinha",
        faz: "Só suspende de forma direta quando o artigo diz “suspensão do direito de dirigir”. Nas outras gravíssimas, contam os pontos.",
      },
      {
        termo: "Dobro na reincidência",
        faz: "Repetir em 12 meses dobra a multa em: 165, 165-A, 173, 174, 175, 191, 203 e 253-A.",
      },
      {
        termo: "Fator × dobro",
        faz: "O fator multiplica o valor da natureza. O dobro incide sobre essa multa já multiplicada. Ex.: 191 vale 10 vezes; na reincidência em 12 meses, 20 vezes.",
      },
      {
        parte: "34. Medidas e apreensão revogada",
        termo: "Penalidade × medida",
        faz: "Penalidade pune (multa, suspensão). Medida administrativa corrige na hora (retenção, remoção, recolhimento, transbordo) e não impede a penalidade (art. 269, § 2º).",
      },
      {
        termo: "Retenção",
        faz: "O veículo fica no local até resolver a falha. Se não dá para resolver ali e o veículo é seguro, é liberado a condutor habilitado, com recolhimento do licenciamento e prazo para regularizar. Sem condutor habilitado: remoção (art. 270).",
      },
      {
        termo: "Retenção adiada",
        faz: "O agente pode não reter na hora ônibus com passageiros, ou veículo com produto perigoso ou perecível, se ele é seguro para circular (art. 270, § 5º).",
      },
      {
        termo: "Remoção",
        faz: "O veículo vai para o depósito (art. 271).",
      },
      {
        termo: "Apreensão revogada",
        faz: "A Lei 13.281/2016 revogou a apreensão do veículo como penalidade (art. 256, IV, e art. 262). Vários artigos ainda citam “apreensão”; na prática fica a remoção.",
      },
      {
        termo: "Documento digital",
        faz: "Se o documento é digital, o recolhimento é feito por registro no sistema (art. 269, § 5º).",
      },
      {
        parte: "35. Infração e crime",
        termo: "Duas esferas",
        faz: "A penalidade administrativa não afasta a punição pelo crime de trânsito (art. 256, § 1º). O mesmo fato pode gerar multa e processo penal.",
      },
      {
        termo: "Sem habilitação e crime",
        faz: "Dirigir sem habilitação é sempre infração (162 I). Só vira crime (art. 309) quando gera perigo de dano.",
      },
      {
        termo: "Entregar a direção e crime",
        faz: "Entregar a direção a quem não pode dirigir: infração (163 e 164) e crime (art. 310). O crime não exige perigo concreto (Súmula 575 do STJ).",
      },
      {
        termo: "Fugir do local",
        faz: "Sair do local do sinistro para fugir da responsabilidade é crime (art. 305), além das infrações do 176.",
      },
      {
        parte: "36. Pares que confundem",
        termo: "Placas: quatro artigos",
        faz: "Fora do modelo: 221, média. Sem alguma placa: 230 IV, gravíssima. Ilegível: 230 VI, gravíssima. Falsificada ou violada: 230 I, gravíssima.",
      },
      {
        termo: "Documentos: três artigos",
        faz: "Esqueceu o documento: 232, leve. Recusou-se a entregar: 238, gravíssima. Falsificou: 234, gravíssima.",
      },
      {
        termo: "Faróis: quatro artigos",
        faz: "Farol desregulado ou alta que ofusca: 223, grave. Alta em via iluminada: 224, leve. Sem luz baixa quando exigida: 250 I, média. Piscar alta e baixa sem motivo: 251 II, média.",
      },
      {
        termo: "Bloquear × furar bloqueio",
        faz: "Furar bloqueio viário: 209, grave. Furar bloqueio policial: 210, gravíssima. Bloquear a via com veículo: 253, gravíssima. Interromper a via de propósito: 253-A, 20 vezes.",
      },
      {
        termo: "Leitura de prova",
        faz: "Primeiro ache o verbo (estacionar, parar, transitar, ultrapassar, conduzir). Depois o local ou a situação. Só então a natureza e a medida.",
      },
    ],
    cuidado: "Reincidência no tempo de direção do art. 230, XXIII, muda a natureza: de média para grave.",
  },
  questoes: [
    {
      topico: "Habilitação",
      subassunto: "CNH vencida",
      dificuldade: 4,
      raciocinio: "A infração só nasce depois de 30 dias.",
      enunciado:
        "Na abordagem, a equipe constata que a CNH de um condutor venceu há 25 dias e a de outro, há 35 dias. Pelo art. 162, V, do CTB,",
      alternativas: [
        "os dois cometem infração gravíssima, pois CNH vencida não habilita ninguém",
        "os dois cometem infração média, com prazo de 30 dias para a renovação",
        "só o segundo comete a infração, pois ela exige mais de 30 dias",
        "nenhum comete infração, pois o vencimento só pesa depois de 60 dias",
        "só o primeiro comete a infração, pois o segundo já perdeu a habilitação",
      ],
      correta: 2,
      explicacao: "O inciso V pune dirigir com CNH vencida há mais de 30 dias: gravíssima, multa e retenção até a apresentação de condutor habilitado.",
      explicacaoErradas:
        "“os dois cometem” ignora os 30 dias. “infração média” erra a natureza. “60 dias” erra o prazo. “perdeu a habilitação” não é o efeito do vencimento.",
      pegadinha: "Achar que qualquer dia de atraso é infração.",
      conhecimento: "Dirigir com categoria diferente da do veículo é gravíssima com multa de 2 vezes, pelo inciso III.",
    },
    {
      topico: "Habilitação",
      subassunto: "Entrega da direção",
      dificuldade: 5,
      raciocinio: "Veja se quem recebe a direção é habilitado.",
      enunciado:
        "O dono de um carro entrega a direção a um amigo habilitado, que está visivelmente sem condições físicas de dirigir com segurança. A conduta do dono se enquadra",
      alternativas: [
        "no art. 166, que pune confiar a direção a habilitado sem condições",
        "no art. 163, que vale para toda entrega de direção a outra pessoa na via",
        "no art. 164, que pune a posse do veículo por quem não é seu proprietário",
        "no art. 162, pois a infração é só de quem dirige, e não de quem entrega",
        "em nenhum artigo, pois a CNH válida do amigo afasta a infração",
      ],
      correta: 0,
      explicacao: "O art. 166 pune confiar ou entregar a direção a pessoa que, mesmo habilitada, não está em condições de dirigir com segurança. É gravíssima, com multa.",
      explicacaoErradas:
        "“art. 163” e “art. 164” remetem às condições do art. 162, como falta de habilitação. “só de quem dirige” e “CNH válida” contrariam o art. 166.",
      pegadinha: "Parar no art. 163 sem olhar as condições de quem recebe.",
      conhecimento: "Devolver o veículo a quem não pode dirigir também se liga ao crime do art. 310.",
    },
    {
      topico: "Velocidade",
      subassunto: "Art. 218",
      dificuldade: 4,
      raciocinio: "Calcule o excesso em relação à máxima da via.",
      enunciado: "Em trecho com máxima de 80 km/h, a velocidade considerada de um veículo é de 110 km/h. Pelo art. 218 do CTB, a infração é",
      alternativas: [
        "média, pois o excesso não passa de 50% da máxima",
        "gravíssima, com multa de três vezes e suspensão",
        "grave com suspensão, pois o excesso passa de 30%",
        "grave, pois o excesso está entre 20% e 50%",
        "leve, pois a medição foi eletrônica",
      ],
      correta: 3,
      explicacao: "São 30 km/h acima de 80 km/h, ou 37,5%. Mais de 20% até 50% é infração grave, com multa.",
      explicacaoErradas:
        "“média” vale até 20%. “gravíssima” exige mais de 50%. “suspensão” não existe na faixa grave. “leve” não aparece no artigo.",
      pegadinha: "Calcular o excesso sobre 110 km/h, e não sobre 80 km/h.",
      conhecimento: "Acima de 50%, a multa é de 3 vezes e há suspensão do direito de dirigir.",
    },
    {
      topico: "Circulação",
      subassunto: "Contramão",
      dificuldade: 4,
      raciocinio: "A via de sentido único é a hipótese mais grave.",
      enunciado:
        "Um condutor anda pela contramão em via de duplo sentido, sem estar ultrapassando. Outro entra contra o fluxo em via sinalizada de sentido único. Pelo art. 186 do CTB, as infrações são, nessa ordem,",
      alternativas: ["gravíssima e grave", "grave e gravíssima", "grave e grave", "gravíssima e gravíssima", "média e grave"],
      correta: 1,
      explicacao: "O inciso I, duplo sentido, é infração grave. O inciso II, sentido único, é gravíssima.",
      explicacaoErradas:
        "“gravíssima e grave” inverte os incisos. “grave e grave” e “gravíssima e gravíssima” igualam hipóteses diferentes. “média” não aparece no artigo.",
      pegadinha: "Inverter os incisos.",
      conhecimento: "A exceção do inciso I vale só para ultrapassar, pelo tempo necessário e respeitada a preferência de quem vem em sentido contrário.",
    },
    {
      topico: "Circulação",
      subassunto: "Ultrapassagem",
      dificuldade: 5,
      raciocinio: "Separe o art. 203 do art. 191.",
      enunciado:
        "Um condutor ultrapassa pela contramão em trecho de linha dupla contínua amarela, sem forçar passagem entre veículos. A penalidade do art. 203 do CTB é",
      alternativas: [
        "multa de três vezes e suspensão do direito de dirigir",
        "multa de dez vezes e suspensão, regra de toda ultrapassagem proibida",
        "multa simples, pois a infração é de natureza grave",
        "multa de cinco vezes e suspensão do direito de dirigir",
        "multa de cinco vezes, em dobro se reincidir em 12 meses",
      ],
      correta: 4,
      explicacao: "O art. 203 traz infração gravíssima e multa de 5 vezes, sem suspensão. O parágrafo único aplica a multa em dobro na reincidência em 12 meses.",
      explicacaoErradas:
        "“três vezes” erra o fator. “dez vezes e suspensão” é do art. 191. “multa simples” erra a natureza. “cinco vezes e suspensão” acrescenta a suspensão.",
      pegadinha: "Colocar suspensão no art. 203.",
      conhecimento: "Forçar passagem entre veículos que se aproximam em sentidos opostos é a conduta do art. 191.",
    },
    {
      topico: "Circulação",
      subassunto: "Acostamento",
      dificuldade: 5,
      raciocinio: "Os dois casos são gravíssimos, mas o fator muda.",
      enunciado:
        "Na rodovia, um condutor transita pelo acostamento sem emergência. Outro usa o acostamento para ultrapassar um caminhão. Pelos arts. 193 e 202, I, do CTB, as multas são, nessa ordem, de",
      alternativas: ["1 e 5 vezes", "5 e 3 vezes", "5 e 5 vezes", "3 e 5 vezes", "3 e 3 vezes"],
      correta: 3,
      explicacao: "O art. 193 traz multa de 3 vezes. O art. 202, I, traz multa de 5 vezes. Ambas são gravíssimas.",
      explicacaoErradas:
        "“1 e 5” ignora o fator do art. 193. “5 e 3” inverte os fatores. “5 e 5” e “3 e 3” igualam condutas diferentes.",
      pegadinha: "Dar o mesmo fator a duas condutas no acostamento.",
      conhecimento: "O art. 202, II, também pune a ultrapassagem em interseções e passagens de nível.",
    },
    {
      topico: "Fiscalização",
      subassunto: "Bloqueio policial",
      dificuldade: 4,
      raciocinio: "O bloqueio policial tem artigo próprio.",
      enunciado: "Em operação da PRF, um condutor transpõe sem autorização um bloqueio viário policial. Pelo art. 210 do CTB, trata-se de infração",
      alternativas: [
        "gravíssima, com multa, apreensão do veículo e suspensão do direito de dirigir",
        "grave, com multa simples, igual à do bloqueio viário que não é policial na via",
        "grave, com multa e retenção do veículo até a chegada de condutor habilitado",
        "gravíssima, com multa de dez vezes e cassação imediata da CNH do condutor",
        "média, com multa e recolhimento do CLA, pois não houve sinistro nem vítima",
      ],
      correta: 0,
      explicacao: "O art. 210 é gravíssimo, com multa, apreensão do veículo e suspensão, além de remoção e recolhimento do documento de habilitação.",
      explicacaoErradas:
        "“grave” é a natureza do art. 209. “cassação imediata” não consta do art. 210. “média” e “recolhimento do CLA” não constam do artigo.",
      pegadinha: "Trocar o art. 210 pelo art. 209.",
      conhecimento: "Deixar de entrar na área de pesagem é infração do art. 209.",
    },
    {
      topico: "Motocicletas",
      subassunto: "Criança na garupa",
      dificuldade: 4,
      raciocinio: "A idade pesa mesmo com o capacete.",
      enunciado:
        "Uma motocicleta passa com condutor e passageiro de 9 anos, ambos de capacete, com o passageiro no assento suplementar. Pelo art. 244, V, do CTB,",
      alternativas: [
        "não há infração, pois todos os equipamentos de segurança estão em uso",
        "há infração média, com multa simples, por ser passageiro com capacete",
        "há infração gravíssima, com multa e suspensão do direito de dirigir",
        "há infração grave, que só existe se a criança tiver menos de 7 anos",
        "há infração leve, sanada com a troca do passageiro no local da fiscalização",
      ],
      correta: 2,
      explicacao: "O inciso V pune transportar criança menor de 10 anos ou sem condições de cuidar da própria segurança: gravíssima, multa e suspensão.",
      explicacaoErradas:
        "“não há infração” esquece a idade. “infração média”, “menos de 7 anos” e “infração leve” contrariam o inciso V.",
      pegadinha: "Olhar só para o capacete.",
      conhecimento: "Levar passageiro sem capacete, ou fora do assento suplementar, também está no art. 244, inciso II.",
    },
    {
      topico: "Motorista profissional",
      subassunto: "Tempo de direção",
      dificuldade: 5,
      raciocinio: "A reincidência muda a natureza.",
      enunciado:
        "Um motorista de ônibus é flagrado pela segunda vez em 12 meses desrespeitando o tempo de direção e o descanso do art. 67-C. Pelo art. 230, XXIII e § 1º, do CTB, a infração",
      alternativas: [
        "continua média, pois a reincidência aqui só gera multa em dobro",
        "passa a gravíssima, com suspensão do direito de dirigir por 12 meses",
        "passa a leve, com advertência por escrito no lugar da multa",
        "é convertida automaticamente em grave",
        "deixa de ser punida, pois o transporte coletivo é serviço essencial",
      ],
      correta: 3,
      explicacao:
        "A infração é média, com retenção para cumprir o descanso. Se o condutor cometeu infração igual nos últimos 12 meses, ela é convertida automaticamente em grave.",
      explicacaoErradas:
        "“multa em dobro” não é a regra desse parágrafo. “gravíssima” exagera. “passa a leve” e “deixa de ser punida” não constam do artigo.",
      pegadinha: "Aplicar a dobra da multa.",
      conhecimento: "Para condutor estrangeiro, a liberação depende do pagamento ou do depósito da multa, pelo § 2º.",
    },
    {
      topico: "Direção",
      subassunto: "Celular e fones",
      dificuldade: 4,
      raciocinio: "Segurar ou manusear o celular agrava o inciso V.",
      enunciado:
        "Um condutor dirige segurando o telefone celular com uma das mãos. Outro dirige com fones nos ouvidos ligados a aparelho sonoro. Pelo art. 252 do CTB, as infrações são, nessa ordem,",
      alternativas: ["grave e média", "gravíssima e média", "média e média", "gravíssima e grave", "média e leve"],
      correta: 1,
      explicacao: "O parágrafo único faz do uso do celular em mãos infração gravíssima. Os fones, no inciso VI, são infração média.",
      explicacaoErradas:
        "“grave e média” erra a primeira. “média e média” esquece o parágrafo único. “gravíssima e grave” e “média e leve” erram a natureza dos fones.",
      pegadinha: "Tratar os dois como a mesma infração.",
      conhecimento: "Dirigir com o braço do lado de fora também é infração média, pelo inciso I.",
    },
    {
      topico: "Fiscalização",
      subassunto: "Interrupção da via",
      dificuldade: 5,
      raciocinio: "O organizador tem multa própria.",
      enunciado:
        "Um grupo usa caminhões para interromper de propósito, sem autorização, uma rodovia federal. Um dos integrantes organizou o ato. Pelo art. 253-A, § 1º, do CTB, a multa dele",
      alternativas: [
        "é agravada em 60 vezes, pois ele organizou a conduta",
        "é agravada em 20 vezes, igual à de todos os participantes do bloqueio",
        "é agravada em 10 vezes, pois a regra geral da gravíssima não muda aqui",
        "é de 40 vezes, pois quem organiza paga o dobro de quem participa",
        "é aplicada só à pessoa jurídica, que responde pelos seus motoristas",
      ],
      correta: 0,
      explicacao: "A multa do caput é de 20 vezes, com suspensão por 12 meses. O § 1º agrava a multa em 60 vezes para os organizadores.",
      explicacaoErradas:
        "“20 vezes” é a dos participantes. “10 vezes” não é o fator do artigo. “40 vezes” aplica uma dobra que vale para reincidência. “só à pessoa jurídica” contraria o § 3º.",
      pegadinha: "Dobrar a multa do caput.",
      conhecimento: "O § 3º manda a autoridade restabelecer de imediato, se possível, a circulação normal.",
    },
    {
      topico: "Sinistros",
      subassunto: "Socorro",
      dificuldade: 5,
      raciocinio: "O envolvido responde mais do que o terceiro.",
      enunciado:
        "Um condutor envolvido em sinistro com vítima não a socorre, podendo fazê-lo. Outro condutor, que não se envolveu no sinistro, recusa o socorro pedido pelo agente. Pelos arts. 176 e 177 do CTB, as infrações são",
      alternativas: [
        "gravíssima nos dois casos, com suspensão do direito de dirigir para ambos",
        "grave nos dois casos, pois a conduta omissiva é a mesma nas duas situações",
        "grave a do envolvido e gravíssima a do terceiro, chamado pelo próprio agente",
        "gravíssima a do envolvido e média a do terceiro, por ser conduta sem dolo",
        "gravíssima a do envolvido e grave a do terceiro que recusou o pedido",
      ],
      correta: 4,
      explicacao: "O art. 176 é gravíssimo, com multa de 5 vezes e suspensão. O art. 177, para quem foi solicitado pela autoridade ou seus agentes, é grave.",
      explicacaoErradas:
        "“nos dois casos” iguala artigos diferentes. “grave a do envolvido” inverte as naturezas. “média” erra o art. 177.",
      pegadinha: "Inverter os artigos.",
      conhecimento: "O art. 176 também pune não preservar o local e não se identificar ao policial.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Dirigir sob influência de álcool (art. 165)",
      dificuldade: 5,
      raciocinio: "Conferir penalidade e medida administrativa do art. 165, até a última palavra.",
      enunciado:
        "Item no estilo Cebraspe: “Dirigir sob a influência de álcool é infração gravíssima, punida com multa multiplicada por dez e suspensão do direito de dirigir por doze meses, com as medidas administrativas de recolhimento do documento de habilitação e remoção do veículo.” Esse item está",
      alternativas: [
        "certo, pois penalidades e medidas são as previstas no art. 165",
        "errado, pois a multa do art. 165 é multiplicada por cinco vezes",
        "errado, pois a suspensão prevista no art. 165 é de seis meses",
        "errado, pois a medida do art. 165 é a retenção do veículo",
        "errado, pois o art. 165 não prevê o recolhimento da habilitação",
      ],
      correta: 3,
      explicacao:
        "Infração gravíssima, multa ×10, suspensão por 12 meses e recolhimento do documento de habilitação estão certos. O erro está na última medida: o art. 165 prevê a retenção do veículo, e não a remoção.",
      explicacaoErradas:
        "“certo” ignora a troca de “retenção” por “remoção”. A multa é multiplicada por dez, e a suspensão é de 12 meses. O recolhimento da habilitação está no próprio artigo.",
      pegadinha: "Palavra trocada: “retenção” virou “remoção”, duas medidas parecidas.",
      conhecimento: "Retenção: o veículo fica no local até aparecer um condutor habilitado. Se ninguém aparecer, aí sim ele é removido (art. 270, § 4º).",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Excesso de velocidade (art. 218)",
      dificuldade: 5,
      raciocinio: "As faixas estão certas. Ver se o art. 218 fixa prazo para a suspensão.",
      enunciado:
        "Item no estilo Cebraspe: “Transitar em velocidade superior à máxima permitida em até 20% é infração média; em mais de 20% até 50%, grave; e em mais de 50%, gravíssima, punida com multa multiplicada por três e suspensão do direito de dirigir por doze meses.” Esse item está",
      alternativas: [
        "certo, pois as três faixas e as penalidades são as do art. 218",
        "errado, pois acima de 50% a infração é grave, e não gravíssima",
        "errado, pois a faixa de até 20% acima do limite é infração leve",
        "errado, pois o art. 218 não fixa doze meses para a suspensão",
        "errado, pois acima de 50% a multa é multiplicada por dez vezes",
      ],
      correta: 3,
      explicacao:
        "As faixas estão certas: até 20%, média; de 20% a 50%, grave; acima de 50%, gravíssima com multa ×3 e suspensão. O erro está no fim: o art. 218, III, não fixa prazo para a suspensão. Vale então o art. 261, § 1º, II: de 2 a 8 meses.",
      explicacaoErradas:
        "“certo” ignora os doze meses acrescentados. Acima de 50% é gravíssima. Até 20% é média, e não leve. A multa é ×3, e não ×10.",
      pegadinha: "Começo certo, final errado: os doze meses são do álcool (art. 165), e não da velocidade.",
      conhecimento: "Infração com suspensão sem prazo próprio: 2 a 8 meses (art. 261, § 1º, II).",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Recusa ao teste de alcoolemia (art. 165-A)",
      dificuldade: 4,
      raciocinio: "Nem todo item tem pegadinha: comparar com o art. 165-A antes de marcar errado.",
      enunciado:
        "Item no estilo Cebraspe: “Recusar-se a ser submetido a teste, exame clínico, perícia ou outro procedimento que permita certificar influência de álcool é infração gravíssima, com multa multiplicada por dez e suspensão do direito de dirigir por doze meses.” Esse item está",
      alternativas: [
        "certo, pois a recusa tem as mesmas penalidades do art. 165",
        "errado, pois a recusa ao teste do etilômetro é infração grave",
        "errado, pois quem recusa o teste não pode ser punido sem prova",
        "errado, pois a recusa gera só multa, sem suspender o direito",
        "errado, pois a recusa é punida com multa multiplicada por cinco",
      ],
      correta: 0,
      explicacao:
        "O item segue o art. 165-A: a recusa é infração gravíssima, com multa ×10 e suspensão do direito de dirigir por 12 meses, as mesmas penalidades de quem dirige sob influência de álcool.",
      explicacaoErradas:
        "A recusa é gravíssima, e não grave. A própria recusa já é a infração, sem precisar provar o álcool. Há suspensão por 12 meses, e a multa é ×10.",
      pegadinha: "Achar que recusar o teste é mais leve que dirigir alcoolizado. Este item está certo.",
      conhecimento: "Recusar o bafômetro tem a mesma punição administrativa de dirigir alcoolizado.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Faixas exclusivas (art. 184)",
      dificuldade: 5,
      raciocinio: "Cada inciso do art. 184 tem natureza própria: veja qual é a faixa e para quem ela é reservada.",
      enunciado:
        "Em três avenidas, um automóvel anda, sem converter nem entrar em imóvel: na faixa da direita exclusiva para caminhões, na faixa da esquerda exclusiva para motocicletas e na faixa exclusiva do transporte público coletivo de passageiros. Pelo art. 184 do CTB, as infrações são, nessa ordem,",
      alternativas: [
        "grave, leve e gravíssima",
        "leve, grave e gravíssima",
        "leve, leve e gravíssima",
        "média, grave e gravíssima",
        "grave, grave e grave",
      ],
      correta: 1,
      explicacao:
        "A faixa da direita exclusiva para certo tipo de veículo é o inciso I: leve. A faixa da esquerda é o inciso II: grave. A faixa ou via exclusiva do transporte público coletivo é o inciso III: gravíssima, com remoção do veículo.",
      explicacaoErradas:
        "“grave, leve” inverte os incisos I e II. “leve, leve” iguala a direita e a esquerda. “média” não aparece no art. 184. “grave, grave e grave” ignora que cada inciso tem natureza própria.",
      pegadinha: "Achar que toda faixa exclusiva tem a mesma natureza.",
      conhecimento: "Entrar na faixa exclusiva da direita para acessar um imóvel ou para converter à direita não é a infração do inciso I.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Sobre a faixa de pedestres (arts. 181, 182 e 183)",
      dificuldade: 5,
      raciocinio: "Separe estacionar, parar e ficar sobre a faixa por causa do semáforo.",
      enunciado:
        "Três carros ficam sobre a faixa de pedestres. O primeiro fica ali enquanto o motorista faz compras. O segundo, só o tempo de um passageiro descer. O terceiro, no trânsito lento, fica sobre a faixa quando o semáforo muda. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: [
        "grave, média e leve",
        "gravíssima, grave e média",
        "média, leve e grave",
        "grave, leve e média",
        "leve, leve e média",
      ],
      correta: 3,
      explicacao:
        "O primeiro estaciona, pois fica além do tempo de embarque e desembarque: art. 181, VIII, grave, com remoção do veículo. O segundo faz uma parada: art. 182, VI, leve. O terceiro para sobre a faixa na mudança do sinal luminoso: art. 183, média.",
      explicacaoErradas:
        "“grave, média e leve” troca a parada com o art. 183. “gravíssima” não aparece nesses artigos. “média, leve e grave” rebaixa o estacionamento. “leve, leve” iguala estacionar e parar.",
      pegadinha: "Tratar estacionar e parar como a mesma infração.",
      conhecimento: "Parada é ficar imóvel só pelo tempo de embarque ou desembarque. Passou disso, é estacionamento (Anexo I do CTB).",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Estacionamento proibido (art. 181)",
      dificuldade: 4,
      raciocinio: "No art. 181, a natureza muda com o local e com a placa.",
      enunciado: "Das formas de estacionar abaixo, todas do art. 181 do CTB, a única infração gravíssima é estacionar",
      alternativas: [
        "em local e horário proibidos pela placa “Proibido Parar e Estacionar”",
        "ao lado de outro veículo, em fila dupla, numa rua de comércio",
        "sobre a ciclofaixa, mesmo sem nenhum ciclista passando",
        "numa ponte, encostado à guia da calçada",
        "na vaga reservada a idosos, sem a credencial que comprove a condição",
      ],
      correta: 4,
      explicacao: "A vaga reservada a pessoa com deficiência ou a idoso, sem a credencial, é o inciso XX: gravíssima, com remoção do veículo.",
      explicacaoErradas:
        "A placa “Proibido Parar e Estacionar” é o inciso XIX, grave. Fila dupla é o XI, grave. Ciclofaixa entra no VIII, grave. Ponte é o XIV, grave.",
      pegadinha: "Achar que a placa “Proibido Parar e Estacionar” leva à gravíssima.",
      conhecimento: "Sob a placa “Proibido Estacionar”, o inciso XVIII é média. Na pista de rolamento de rodovia, o inciso V é gravíssima.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Infração leve (art. 169)",
      dificuldade: 4,
      raciocinio: "Compare a natureza que a lei dá a cada conduta, sem julgar pelo perigo que ela parece ter.",
      enunciado: "Das condutas abaixo, a única que o CTB classifica como infração leve é",
      alternativas: [
        "usar o veículo para jogar água ou detritos sobre os pedestres",
        "ficar com o veículo parado na via por falta de combustível",
        "dirigir sem atenção ou sem os cuidados indispensáveis à segurança",
        "deixar de guardar distância de segurança do veículo da frente",
        "deixar na via os cones usados na sinalização temporária",
      ],
      correta: 2,
      explicacao: "Dirigir sem atenção ou sem os cuidados indispensáveis à segurança é o art. 169: infração leve, só com multa.",
      explicacaoErradas:
        "Jogar água ou detritos é o art. 171, média. A pane seca é o art. 180, média, com remoção. A distância de segurança é o art. 192, grave. Deixar os cones é o art. 226, média.",
      pegadinha: "Achar que a falta de atenção é grave por causa do risco que traz.",
      conhecimento: "O art. 169 costuma ser usado quando a falta de cuidado não tem um artigo próprio.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Reparo na via (art. 179)",
      dificuldade: 5,
      raciocinio: "A exceção do art. 179 exige duas condições ao mesmo tempo.",
      enunciado:
        "Um motorista troca as pastilhas de freio numa rua de bairro, com o carro bem sinalizado, mas sem nada que impedisse levá-lo dali. Na semana seguinte, faz o mesmo na pista de rolamento de uma rodovia. Pelo art. 179 do CTB,",
      alternativas: [
        "há infração leve na rua e infração grave na rodovia, onde cabe a remoção do veículo",
        "não há infração na rua, pois o carro estava sinalizado, e há infração grave na rodovia",
        "há infração média nos dois casos, a mesma natureza da pane por falta de combustível",
        "há infração grave nos dois casos, pois o reparo foi feito na via pública",
        "há infração leve na rua e infração gravíssima na rodovia, onde cabe a remoção do veículo",
      ],
      correta: 0,
      explicacao:
        "A exceção do art. 179 vale só quando há impedimento absoluto de remover o veículo e ele está sinalizado. Sem o impedimento, há infração: nas demais vias, o inciso II, leve; na pista de rolamento de rodovia, o inciso I, grave, com remoção do veículo.",
      explicacaoErradas:
        "“não há infração na rua” esquece que a sinalização sozinha não basta. “média nos dois casos” confunde com o art. 180. “grave nos dois casos” ignora o inciso II. “gravíssima” não aparece no art. 179.",
      pegadinha: "Achar que sinalizar o veículo já libera o conserto na via.",
      conhecimento: "O inciso I vale também para as vias de trânsito rápido.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Passeatas e cortejos (arts. 205 e 213)",
      dificuldade: 5,
      raciocinio: "O art. 213 separa agrupamento de pessoas e de veículos; o art. 205 trata de ultrapassar.",
      enunciado:
        "Um condutor não para quando uma passeata corta a sua marcha. Outro não para quando uma formação militar de veículos corta a sua. Um terceiro, sem autorização, ultrapassa um veículo em movimento dessa formação. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: [
        "grave, gravíssima e leve",
        "gravíssima, gravíssima e média",
        "gravíssima, grave e leve",
        "grave, grave e leve",
        "gravíssima, grave e grave",
      ],
      correta: 2,
      explicacao:
        "Passeata é agrupamento de pessoas: art. 213, I, gravíssima. Formação militar é agrupamento de veículos: art. 213, II, grave. Ultrapassar veículo da formação sem autorização é o art. 205: leve.",
      explicacaoErradas:
        "“grave, gravíssima” inverte pessoas e veículos. “gravíssima, gravíssima e média” iguala os dois incisos e erra o art. 205. “grave, grave” rebaixa a passeata. “e grave” no fim esquece que o art. 205 é leve.",
      pegadinha: "Achar que ultrapassar o cortejo é tão grave quanto não parar diante dele.",
      conhecimento: "Com autorização da autoridade de trânsito ou de seus agentes, ultrapassar o cortejo não é infração.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Preferência do pedestre (art. 214)",
      dificuldade: 5,
      raciocinio: "Nem todo inciso do art. 214 é gravíssimo: veja quem atravessa e onde.",
      enunciado:
        "Ao entrar numa rua sem faixa de pedestres e sem semáforo, um condutor não dá preferência a um adulto de 30 anos que já atravessava essa rua. Logo atrás, outro condutor faz o mesmo com uma criança que atravessava no mesmo ponto. Pelo art. 214 do CTB, as infrações são, nessa ordem,",
      alternativas: [
        "gravíssima e gravíssima",
        "grave e grave",
        "média e gravíssima",
        "gravíssima e grave",
        "grave e gravíssima",
      ],
      correta: 4,
      explicacao:
        "O adulto que já iniciou a travessia, ou que atravessa a rua para onde o veículo vai, está nos incisos IV e V: grave. Crianças, idosos, gestantes e pessoas com deficiência física estão no inciso III: gravíssima, com ou sem faixa.",
      explicacaoErradas:
        "“gravíssima e gravíssima” trata o adulto como se estivesse na faixa. “grave e grave” esquece a proteção do inciso III. “média” não aparece no art. 214. “gravíssima e grave” inverte os casos.",
      pegadinha: "Achar que toda falta de preferência ao pedestre é gravíssima.",
      conhecimento: "Pedestre na faixa ou que não concluiu a travessia quando o sinal abre para o veículo: incisos I e II, gravíssima.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Luz alta (arts. 223 e 224)",
      dificuldade: 4,
      raciocinio: "Separe o uso da luz alta em via iluminada do ofuscamento de outro condutor.",
      enunciado:
        "À noite, numa avenida com iluminação pública, um motorista usa a luz alta sem ofuscar ninguém. Depois, numa rodovia escura, mantém a luz alta e ofusca quem vem no sentido contrário. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: ["média e grave", "leve e grave", "leve e gravíssima", "grave e grave", "leve e média"],
      correta: 1,
      explicacao:
        "Usar a luz alta em via com iluminação pública é o art. 224: leve. Usar a luz alta de forma a perturbar a visão de outro condutor é o art. 223: grave, com retenção do veículo para regularização.",
      explicacaoErradas:
        "“média” no primeiro caso erra o art. 224. “gravíssima” não aparece no art. 223. “grave e grave” iguala condutas diferentes. “leve e média” rebaixa o ofuscamento.",
      pegadinha: "Achar que a luz alta só é infração quando ofusca alguém.",
      conhecimento:
        "De dia, em rodovia de pista simples fora do perímetro urbano, o carro sem luz de rodagem diurna anda com a luz baixa acesa; sem ela, é o art. 250, I, média.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Iluminação do veículo (art. 230)",
      dificuldade: 5,
      raciocinio: "No art. 230, o defeito e a alteração do sistema de iluminação estão em incisos diferentes.",
      enunciado: "Na abordagem, um carro tem cinco irregularidades, todas do art. 230 do CTB. Delas, a única infração média é a do veículo",
      alternativas: [
        "com a lâmpada de uma das luzes de freio queimada",
        "com faróis trocados por outros, que alteram o sistema de iluminação",
        "com os vidros cobertos por película fora do permitido",
        "com a placa traseira sem condições de legibilidade",
        "com o silenciador do motor inoperante",
      ],
      correta: 0,
      explicacao: "Lâmpada queimada é o inciso XXII do art. 230: média. As outras irregularidades estão em incisos mais pesados.",
      explicacaoErradas:
        "Faróis trocados alteram o sistema de iluminação: inciso XIII, grave. Película fora do permitido é o XVI, grave. Placa ilegível é o VI, gravíssima. Silenciador inoperante é o XI, grave.",
      pegadinha: "Confundir o defeito, que é média, com a alteração do sistema de iluminação, que é grave.",
      conhecimento: "No art. 230, os incisos I a VI e o XX são gravíssimos; do VII ao XIX, graves; o XXI e o XXII, médios.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Ordens e documentos na fiscalização",
      dificuldade: 4,
      raciocinio: "Desobedecer ao agente tem natureza diferente de recusar documentos ou retirar veículo retido.",
      enunciado: "Numa operação da PRF, das condutas abaixo, a única infração grave, e não gravíssima, é",
      alternativas: [
        "recusar-se a entregar ao agente, mediante recibo, o documento do veículo",
        "retirar do local, sem permissão, o veículo retido para regularização",
        "levar antirradar instalado no veículo",
        "desobedecer às ordens dadas pelo agente de trânsito",
        "transpor, sem autorização, o bloqueio viário montado pela polícia",
      ],
      correta: 3,
      explicacao: "Desobedecer às ordens da autoridade de trânsito ou de seus agentes é o art. 195: grave, só com multa.",
      explicacaoErradas:
        "Recusar a entrega dos documentos para conferir a autenticidade é o art. 238, gravíssima. Retirar o veículo retido é o art. 239, gravíssima. Antirradar é o art. 230, III, gravíssima. Transpor bloqueio policial é o art. 210, gravíssima.",
      pegadinha: "Achar que desobedecer ao agente é sempre gravíssima.",
      conhecimento: "Nos arts. 238 e 239, a medida administrativa é a remoção do veículo.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Pontos na CNH (art. 259)",
      dificuldade: 5,
      raciocinio: "Some os pontos pela natureza, mas antes veja as exceções do § 4º do art. 259.",
      enunciado:
        "Na mesma abordagem, o condutor de um automóvel é autuado por dirigir sem atenção (art. 169), por estar sem a CNH, sem como consultar o sistema no local (art. 232), e pela cor do veículo alterada (art. 230, VII). Pelo art. 259 do CTB, ele recebe, ao todo,",
      alternativas: ["11 pontos", "8 pontos", "3 pontos", "6 pontos", "nenhum ponto"],
      correta: 2,
      explicacao:
        "O art. 169 é leve: 3 pontos. O art. 232 e o inciso VII do art. 230 estão no § 4º, II, do art. 259: não geram pontos, embora as multas continuem. Total: 3 pontos.",
      explicacaoErradas:
        "“11 pontos” soma tudo sem as exceções. “8 pontos” tira só o art. 232. “6 pontos” tira só a cor alterada. “nenhum ponto” esquece o art. 169.",
      pegadinha: "Somar os pontos de todas as infrações sem olhar o § 4º do art. 259.",
      conhecimento:
        "Também não geram pontos os arts. 221, 233, 233-A, 240 e 241, o inciso XXI do art. 230 e as infrações punidas de forma específica com suspensão.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Veículos de urgência (arts. 189 e 190)",
      dificuldade: 4,
      raciocinio: "Não dar passagem e seguir o veículo de urgência estão em artigos diferentes.",
      enunciado:
        "Uma ambulância em serviço de urgência, com alarme sonoro e iluminação intermitente ligados, se aproxima. Um condutor não lhe dá passagem. Outro aproveita o caminho aberto e passa a seguir a ambulância. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: ["grave e gravíssima", "gravíssima e gravíssima", "grave e grave", "gravíssima e média", "gravíssima e grave"],
      correta: 4,
      explicacao:
        "Deixar de dar passagem ao veículo de urgência identificado é o art. 189: gravíssima. Seguir veículo em serviço de urgência é o art. 190: grave.",
      explicacaoErradas:
        "“grave e gravíssima” inverte os artigos. “gravíssima e gravíssima” iguala condutas diferentes. “grave e grave” rebaixa o art. 189. “média” no segundo caso erra o art. 190.",
      pegadinha: "Achar que seguir a ambulância é tão grave quanto não dar passagem a ela.",
      conhecimento:
        "Se a própria viatura ou ambulância deixa de manter a iluminação intermitente ligada no atendimento de emergência, ainda que parada, é o art. 222: média.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Motocicleta (art. 244)",
      dificuldade: 4,
      raciocinio: "No art. 244, só os incisos I a V levam à suspensão do direito de dirigir.",
      enunciado:
        "Pelo art. 244 do CTB, a única conduta abaixo que é infração gravíssima, com suspensão do direito de dirigir, é conduzir a motocicleta",
      alternativas: [
        "rebocando outro veículo, ainda que por poucos metros",
        "equilibrando-se apenas em uma roda",
        "sem segurar o guidom com as duas mãos, fora da indicação de manobra",
        "com carga incompatível com as especificações da moto",
        "com o capacete sem viseira e sem óculos de proteção",
      ],
      correta: 1,
      explicacao:
        "Fazer malabarismo ou equilibrar-se em uma roda é o inciso III: gravíssima, com multa e suspensão do direito de dirigir, retenção do veículo e recolhimento do documento de habilitação.",
      explicacaoErradas:
        "Rebocar outro veículo é o inciso VI, grave. Não segurar o guidom com as duas mãos é o VII, grave. Carga incompatível é o VIII, grave. Capacete sem viseira nem óculos é o X, média.",
      pegadinha: "Achar que toda infração com motocicleta leva à suspensão.",
      conhecimento: "Por ser punida de forma específica com suspensão, a infração do inciso III não gera pontos (art. 259, § 4º, III).",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Ultrapassar pela direita (arts. 199 e 200)",
      dificuldade: 5,
      raciocinio: "O art. 200 protege quem embarca ou desembarca do ônibus.",
      enunciado:
        "Um condutor ultrapassa pela direita um caminhão lento, que não sinalizava a entrada à esquerda. Mais adiante, ultrapassa pela direita um ônibus de transporte coletivo parado no ponto para o desembarque, num local sem refúgio para pedestres. Pelo CTB,",
      alternativas: [
        "as duas são infrações médias, pois o art. 200 só repete o art. 199",
        "a primeira é grave e a segunda, gravíssima, pois havia passageiros",
        "só a segunda é infração, pois o caminhão andava devagar",
        "a primeira é média e a segunda, gravíssima, por faltar refúgio",
        "as duas são gravíssimas, pois ultrapassar pela direita é proibido",
      ],
      correta: 3,
      explicacao:
        "Ultrapassar pela direita, fora da exceção do veículo que vai entrar à esquerda, é o art. 199: média. Ultrapassar pela direita ônibus de transporte coletivo ou de escolares parado para embarque ou desembarque, sem refúgio de segurança para o pedestre, é o art. 200: gravíssima.",
      explicacaoErradas:
        "“as duas são infrações médias” ignora o art. 200. “a primeira é grave” erra o art. 199. “só a segunda” esquece que o caminhão lento não autoriza passar pela direita. “as duas são gravíssimas” eleva o art. 199.",
      pegadinha: "Achar que toda ultrapassagem pela direita é gravíssima.",
      conhecimento: "Havendo refúgio de segurança para o pedestre, o art. 200 não se aplica.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Retorno e conversão proibidos (arts. 206 e 207)",
      dificuldade: 5,
      raciocinio: "Com a mesma placa de proibição, o retorno e a conversão têm naturezas diferentes.",
      enunciado:
        "Num cruzamento com placas que proíbem retornar e virar à esquerda, um condutor faz o retorno e outro vira à esquerda. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: ["gravíssima e grave", "grave e grave", "gravíssima e gravíssima", "grave e gravíssima", "grave e média"],
      correta: 0,
      explicacao:
        "Retornar em local proibido pela sinalização é o art. 206, I: gravíssima. Converter à direita ou à esquerda em local proibido pela sinalização é o art. 207: grave.",
      explicacaoErradas:
        "“grave e grave” rebaixa o retorno. “gravíssima e gravíssima” eleva a conversão. “grave e gravíssima” inverte os artigos. “média” não aparece nesses artigos.",
      pegadinha: "Achar que a mesma placa leva à mesma natureza.",
      conhecimento: "Todo o art. 206 é gravíssimo: também o retorno em curva, aclive, declive, ponte, viaduto ou túnel e o retorno por cima do canteiro.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Pedestre infrator (art. 254)",
      dificuldade: 4,
      raciocinio: "Pedestre também comete infração, mas a multa dele tem valor próprio.",
      enunciado: "Um pedestre anda pela pista de rolamento de uma rodovia, sem estar atravessando. Pelo art. 254 do CTB, a conduta",
      alternativas: [
        "não é infração, pois o CTB só aplica multa a condutores",
        "é infração leve, com multa prevista de R$ 88,38",
        "é infração leve, com multa prevista de R$ 44,19",
        "é infração média, com multa prevista de R$ 65,08",
        "é infração grave, com multa prevista de R$ 97,62",
      ],
      correta: 2,
      explicacao:
        "O inciso I do art. 254 proíbe ao pedestre permanecer ou andar nas pistas de rolamento, salvo para cruzá-las onde for permitido. É infração leve, com multa de 50% do valor da leve: metade de R$ 88,38, ou R$ 44,19.",
      explicacaoErradas:
        "“não é infração” contraria o art. 254. “R$ 88,38” é a multa leve cheia. “média” e “grave” erram a natureza, embora os valores sejam metade dessas multas.",
      pegadinha: "Usar o valor cheio da multa leve.",
      conhecimento:
        "Sem outra infração nos últimos 12 meses, a infração leve ou média recebe advertência por escrito no lugar da multa (art. 267).",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Sinalizar a via (arts. 225, 226 e 246)",
      dificuldade: 5,
      raciocinio: "Separe o veículo parado, o obstáculo deixado na via e o material esquecido.",
      enunciado:
        "À noite, um caminhão com defeito fica no acostamento, sem sinalizar com o triângulo e com as luzes apagadas. Numa obra, uma empresa deixa material sobre a pista, sem sinalizar. Terminado um reparo, um motorista vai embora e deixa os cones na via. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: [
        "gravíssima, gravíssima e grave",
        "grave, gravíssima e média",
        "média, grave e leve",
        "grave, grave e média",
        "gravíssima, grave e média",
      ],
      correta: 1,
      explicacao:
        "O caminhão no acostamento sem sinalização é o art. 225, I: grave. O obstáculo na pista sem sinalização é o art. 246: gravíssima, com multa que a autoridade pode agravar em até cinco vezes, conforme o risco. Deixar na via o material da sinalização temporária é o art. 226: média.",
      explicacaoErradas:
        "“gravíssima, gravíssima” eleva o art. 225. “média, grave e leve” rebaixa os três. “grave, grave” rebaixa o art. 246. “gravíssima, grave” inverte os arts. 225 e 246.",
      pegadinha: "Tratar o caminhão parado e o obstáculo na pista como a mesma infração.",
      conhecimento: "No art. 246, a multa recai sobre a pessoa física ou jurídica responsável pela obstrução.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Lentes e adaptações (art. 162, VI)",
      dificuldade: 4,
      raciocinio: "A exigência da CNH descumprida está no art. 162, junto com os casos de habilitação.",
      enunciado: "A CNH de um condutor exige o uso de lentes corretoras, mas ele é abordado dirigindo sem elas. Pelo CTB, a infração é",
      alternativas: [
        "média, com multa e retenção do veículo até a regularização",
        "grave, com multa e recolhimento do documento de habilitação",
        "leve, pois é só uma restrição anotada na CNH",
        "gravíssima, com multa de três vezes e retenção do veículo",
        "gravíssima, com multa simples e retenção do veículo",
      ],
      correta: 4,
      explicacao:
        "Dirigir sem as lentes corretoras, o aparelho de audição, a prótese ou as adaptações exigidas na habilitação é o art. 162, VI: gravíssima, com multa simples e retenção do veículo até o saneamento da irregularidade ou a apresentação de condutor habilitado.",
      explicacaoErradas:
        "“média” e “leve” erram a natureza. “grave, com recolhimento” erra a natureza e a medida. “três vezes” é a multa dos incisos I e II, para quem não tem habilitação ou dirige com ela cassada ou suspensa.",
      pegadinha: "Achar que a restrição da CNH é só uma anotação, sem peso de infração gravíssima.",
      conhecimento: "Dirigir com CNH de categoria diferente da do veículo é gravíssima, com multa de duas vezes (inciso III).",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Reduzir a velocidade (art. 220)",
      dificuldade: 5,
      raciocinio: "No art. 220, só três incisos são gravíssimos; os outros são graves.",
      enunciado:
        "O art. 220 do CTB pune quem deixa de reduzir a velocidade de forma compatível com a segurança. Das situações abaixo, a única em que essa infração é gravíssima é",
      alternativas: [
        "sob chuva forte, neblina ou ventos fortes",
        "num trecho em curva de pequeno raio",
        "ao se aproximar de obras ou trabalhadores na pista, em local sinalizado",
        "nas proximidades de uma escola ou de um hospital",
        "em declive acentuado, com o veículo carregado",
      ],
      correta: 3,
      explicacao:
        "Nas proximidades de escolas, hospitais, estações de embarque e desembarque ou onde haja intensa movimentação de pedestres, o inciso XIV é gravíssimo. Os outros casos da lista estão entre os incisos II e XII: graves.",
      explicacaoErradas:
        "Chuva e ventos fortes é o inciso VIII. Curva de pequeno raio é o VI. Obras ou trabalhadores na pista é o VII. Declive é o XII. Todos graves.",
      pegadinha: "Achar que chuva ou obras na pista pesam mais que a escola.",
      conhecimento: "O inciso I, ao se aproximar de passeatas, aglomerações, cortejos e desfiles, também é gravíssimo.",
    },
    {
      topico: "Natureza da infração",
      subassunto: "Ciclistas (arts. 201, 220 e 255)",
      dificuldade: 5,
      raciocinio: "A distância lateral e a redução da velocidade ao passar pelo ciclista têm naturezas diferentes.",
      enunciado:
        "Um motorista reduz a velocidade, mas ultrapassa um ciclista a menos de 1,50 m dele. Outro mantém a distância, mas não reduz a velocidade ao ultrapassar. Um terceiro anda de bicicleta num passeio onde isso não é permitido. Pelo CTB, as infrações são, nessa ordem,",
      alternativas: [
        "média, gravíssima e média",
        "grave, grave e leve",
        "gravíssima, média e média",
        "média, grave e leve",
        "gravíssima, gravíssima e grave",
      ],
      correta: 0,
      explicacao:
        "Passar ou ultrapassar bicicleta sem a distância lateral de 1,50 m é o art. 201: média. Deixar de reduzir a velocidade ao ultrapassar ciclista é o art. 220, XIII: gravíssima. Bicicleta em passeio onde ela não é permitida é o art. 255: média, com remoção da bicicleta.",
      explicacaoErradas:
        "“grave, grave e leve” erra os três. “gravíssima, média” inverte os dois motoristas. “média, grave e leve” rebaixa o inciso XIII e o art. 255. “gravíssima, gravíssima e grave” eleva o art. 201 e o art. 255.",
      pegadinha: "Achar que a distância de 1,50 m é gravíssima e a velocidade, média.",
      conhecimento: "No art. 255, a bicicleta é removida mediante recibo para o pagamento da multa.",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Entregar a direção a quem tem outra categoria (arts. 162, III, e 163)",
      dificuldade: 5,
      raciocinio: "Quem dirige com a categoria errada comete o art. 162, III. Quem entrega a direção comete o art. 163, com a mesma infração e a mesma penalidade.",
      enunciado:
        "Sílvio é dono de um caminhão que exige habilitação na categoria C. Ele entregou a direção a Hugo, que só tem habilitação na categoria B.\n\nNessa situação hipotética, Sílvio e Hugo cometem, cada um, infração gravíssima, punida com multa multiplicada por duas vezes.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "Hugo dirige com habilitação de categoria diferente da do veículo: art. 162, III, gravíssima, multa (duas vezes) e retenção do veículo até a apresentação de condutor habilitado. Sílvio entrega a direção a pessoa nessa condição: art. 163, com a mesma infração e a mesma penalidade. São duas infrações: uma de Hugo, que dirigiu, e outra de Sílvio, que entregou a direção.",
      pegadinha: "Achar que só quem dirige comete a infração.",
      conhecimento: "Sem nenhuma habilitação, a multa seria multiplicada por três vezes (art. 162, I).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Natureza do excesso de tempo ao volante (art. 230, XXIII)",
      dificuldade: 4,
      raciocinio: "Lembre a natureza do art. 230, XXIII, e a medida que garante o descanso.",
      enunciado:
        "Renato, motorista profissional de transporte de cargas, foi flagrado depois de dirigir 8 horas seguidas, sem nenhum intervalo. É a primeira vez em 12 meses que ele comete essa infração.\n\nNessa situação hipotética, a infração é de natureza média, e a medida administrativa é a retenção do veículo para cumprimento do tempo de descanso aplicável.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "Conduzir em desacordo com o art. 67-C, quanto ao tempo ao volante e aos intervalos para descanso, em veículo de carga ou coletivo de passageiros, é o art. 230, XXIII: infração média, multa e retenção do veículo para cumprimento do tempo de descanso aplicável.",
      pegadinha: "Achar que uma infração tão perigosa já nasce grave ou gravíssima. Na primeira vez, ela é média.",
      conhecimento: "Se o condutor cometeu infração igual nos últimos 12 meses, ela passa automaticamente a grave (art. 230, § 1º).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Condutor estrangeiro (art. 230, § 2º)",
      dificuldade: 5,
      raciocinio: "Lembre a regra extra do art. 230 para o condutor estrangeiro: o veículo só é liberado com a multa paga ou depositada.",
      enunciado:
        "Juan, motorista profissional estrangeiro, dirigia um caminhão de carga numa rodovia federal e foi flagrado depois de 7 horas ao volante sem nenhum intervalo. O caminhão foi retido.\n\nNessa situação hipotética, a liberação do veículo fica condicionada ao pagamento ou ao depósito, judicial ou administrativo, da multa.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "Juan cometeu a infração do art. 230, XXIII. O § 2º desse artigo diz que, “em se tratando de condutor estrangeiro, a liberação do veículo fica condicionada ao pagamento ou ao depósito, judicial ou administrativo, da multa”.",
      pegadinha: "Achar que basta cumprir o descanso para liberar o caminhão. Para o estrangeiro, também é preciso pagar ou depositar a multa.",
      conhecimento: "A retenção do art. 230, XXIII, serve para o cumprimento do tempo de descanso aplicável.",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Permitir que outro pegue o carro (art. 164)",
      dificuldade: 5,
      raciocinio: "Não é só quem entrega a direção que comete infração. Quem permite que a pessoa tome posse do veículo e dirija também comete.",
      enunciado:
        "Fábio deixou o filho Caio, de 16 anos, pegar o carro da família e sair dirigindo pela rua.\n\nNessa situação hipotética, mesmo sem ter entregado a direção pessoalmente, Fábio comete infração gravíssima, punida com multa multiplicada por três vezes.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "O art. 164 pune quem permite que pessoa nas condições do art. 162 “tome posse do veículo automotor e passe a conduzi-lo na via”, com a mesma infração e a mesma penalidade do art. 162. Caio, de 16 anos, não tem habilitação: art. 162, I, gravíssima, com multa (três vezes).",
      pegadinha: "Achar que só há infração quando o dono entrega a direção (art. 163).",
      conhecimento:
        "Permitir que pessoa não habilitada dirija também é crime do art. 310, mesmo sem perigo concreto de dano (Súmula 575 do STJ).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Sem o curso especializado obrigatório (arts. 162, VII, e 163)",
      dificuldade: 5,
      raciocinio: "Confira a natureza e também a multa: nem todo inciso do art. 162 multiplica a multa.",
      enunciado:
        "Marta é dona de uma carreta que transporta produtos perigosos. Ela entregou a direção a Paulo, habilitado na categoria E, mas sem o curso especializado obrigatório para esse transporte.\n\nNessa situação hipotética, Paulo e Marta cometem infração gravíssima, punida com multa multiplicada por duas vezes.",
      alternativas: ["Certo", "Errado"],
      correta: 1,
      ordemFixa: true,
      explicacao:
        "Dirigir sem os cursos especializados ou específicos obrigatórios é o art. 162, VII: infração gravíssima, com multa simples, e retenção do veículo até a apresentação de condutor habilitado. Marta comete o art. 163, com a mesma infração e a mesma penalidade. A natureza está certa, mas a multa não é multiplicada.",
      pegadinha: "Começo certo, final errado: a multa de duas vezes é do art. 162, III (categoria diferente), e não do inciso VII.",
      conhecimento:
        "Para conduzir veículo de produto perigoso, é preciso ser aprovado em curso especializado e em curso de treinamento de prática veicular em situação de risco (art. 145, IV).",
    },
  ],
};

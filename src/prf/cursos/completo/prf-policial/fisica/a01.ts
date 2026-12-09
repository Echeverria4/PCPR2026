import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-01",
  resumo: {
    ideia:
      "Cinemática descreve o movimento sem olhar a causa. Antes de calcular, defina o referencial, o tamanho do móvel e se a pergunta é sobre posição ou sobre caminho. São 12 blocos: física e Mecânica; referencial, movimento e repouso; trajetória; tempo: instante e intervalo; ponto material e corpo extenso; posição, deslocamento e distância; velocidade média; velocidade média por trechos; unidades e conversões; velocidade relativa e encontro; radar, sensores e limites; leituras de prova.",
    itens: [
      {
        parte: "1. Física e Mecânica",
        termo: "Áreas da Física",
        faz: "Mecânica (movimento, repouso e equilíbrio), Termologia (calor e temperatura), Óptica (luz), Ondulatória (ondas), Eletricidade (eletrostática e eletrodinâmica) e Eletromagnetismo.",
        pista: "A Mecânica é a base de quase todas as questões ligadas ao trânsito.",
      },
      {
        termo: "Divisão da Mecânica",
        faz: "Cinemática descreve o movimento sem olhar a causa. Dinâmica estuda as causas (as forças). Estática estuda o equilíbrio (corpos parados ou sem força resultante).",
      },
      {
        termo: "Cinemática",
        faz: "Responde onde, quando e com que rapidez o móvel está. Não pergunta por que ele se move.",
        pista: "Força e massa não entram na Cinemática; entram na Dinâmica.",
      },
      {
        termo: "Grandezas da Cinemática",
        faz: "Posição, tempo, deslocamento, distância percorrida, velocidade e aceleração.",
      },
      {
        parte: "2. Referencial, movimento e repouso",
        termo: "Referencial",
        faz: "É o ponto de comparação. Movimento e repouso dependem dele.",
        pista: "Sem dizer “em relação a quê”, não dá para afirmar que algo está parado ou andando.",
      },
      {
        termo: "Movimento",
        faz: "O corpo está em movimento quando a posição dele muda com o tempo em relação ao referencial.",
      },
      {
        termo: "Repouso",
        faz: "O corpo está em repouso quando a posição dele não muda com o tempo em relação ao referencial.",
      },
      {
        termo: "Movimento é relativo",
        faz: "O mesmo corpo pode estar parado para um observador e andando para outro.",
        pista: "Passageiros sentados no ônibus: parados entre si, em movimento em relação à pista.",
      },
      {
        termo: "Repouso entre dois corpos",
        faz: "Dois corpos que andam juntos, com a mesma velocidade, no mesmo sentido, ficam parados um em relação ao outro.",
        pista: "Helicóptero que acompanha um barco, sempre logo acima dele: está em repouso em relação ao barco e em movimento em relação à água.",
      },
      {
        termo: "Velocidade depende do referencial",
        faz: "Viatura a 110 km/h atrás de um carro a 95 km/h, no mesmo sentido: em relação ao carro, a viatura se aproxima a 15 km/h.",
      },
      {
        termo: "Referencial padrão",
        faz: "Quando a questão não diz nada, o referencial é o solo (a pista, a Terra).",
      },
      {
        parte: "3. Trajetória",
        termo: "Trajetória",
        faz: "Linha formada pelas posições sucessivas do móvel. Também depende do referencial.",
      },
      {
        termo: "Objeto largado de veículo em movimento",
        faz: "Para quem está dentro do veículo, o objeto cai em linha reta, na vertical. Para quem está no solo, ele descreve uma curva (parábola).",
        pista: "Mesma queda, duas trajetórias: muda só o observador.",
      },
      {
        termo: "Inércia na queda",
        faz: "O objeto largado mantém a velocidade horizontal do veículo. Se o veículo segue em velocidade constante e em linha reta, o objeto cai logo abaixo dele (ou ao pé do mastro, num barco).",
        pista: "Vale desprezando a resistência do ar.",
      },
      {
        termo: "Bola lançada para cima no veículo",
        faz: "Num veículo em velocidade constante e em linha reta, a bola jogada para cima volta à mão de quem lançou. Se o veículo acelerar, ela cai atrás; se frear, cai à frente.",
      },
      {
        termo: "Trajetória × deslocamento",
        faz: "A trajetória é o caminho desenhado. O deslocamento liga só o ponto de saída ao ponto de chegada.",
      },
      {
        parte: "4. Tempo: instante e intervalo",
        termo: "Instante",
        faz: "Momento em que algo acontece (t).",
        pista: "“O carro passou pelo radar às 14 h 05 min” é um instante.",
      },
      {
        termo: "Intervalo de tempo",
        faz: "Δt = t final − t inicial. É quanto tempo durou.",
        pista: "Saiu às 9 h 40 e chegou às 11 h 10: Δt = 1 h 30 min.",
      },
      {
        termo: "Converter tempo",
        faz: "1 h = 60 min = 3.600 s. Minutos para horas: divida por 60. Segundos para horas: divida por 3.600.",
        pista: "45 min = 0,75 h; 1 h 12 min = 1,2 h; 1.800 s = 0,5 h.",
      },
      {
        termo: "Relógios diferentes",
        faz: "Se o relógio da chegada está adiantado ou atrasado em relação ao da saída, corrija um deles antes de subtrair.",
        pista: "Saída às 8 h 00 num relógio; chegada às 10 h 20 em outro que está 10 min adiantado: a viagem durou 2 h 10 min.",
      },
      {
        termo: "Tempo igual para todos",
        faz: "Na física clássica, o intervalo de tempo é o mesmo em qualquer referencial. Só posição, trajetória e velocidade mudam.",
      },
      {
        parte: "5. Ponto material e corpo extenso",
        termo: "Ponto material",
        faz: "O tamanho do móvel não importa para o cálculo.",
        pista: "Carro numa viagem de 300 km: os 4 m do carro não mudam nada.",
      },
      {
        termo: "Corpo extenso",
        faz: "O tamanho importa. Ao cruzar uma ponte, some a ponte e o veículo.",
        pista: "Ponte de 160 m e caminhão de 20 m: a distância a vencer é 180 m.",
      },
      {
        termo: "Depende da situação",
        faz: "O mesmo veículo pode ser ponto material numa viagem longa e corpo extenso ao entrar numa garagem, cruzar um túnel ou fazer uma ultrapassagem.",
      },
      {
        termo: "Túnel e ponte",
        faz: "Da entrada da frente até a saída da traseira: comprimento da obra + comprimento do veículo. Tempo com o veículo inteiro lá dentro: (obra − veículo) ÷ velocidade.",
      },
      {
        termo: "Ultrapassagem",
        faz: "Para ultrapassar por completo, o veículo de trás precisa andar, em relação ao da frente, a soma dos dois comprimentos (mais as folgas, se houver).",
        pista: "Use a velocidade relativa: no mesmo sentido, a diferença das velocidades.",
      },
      {
        termo: "Fila de veículos",
        faz: "Espaço de cada veículo na fila = comprimento da fila ÷ número de veículos (já inclui o vão entre eles).",
        pista: "Fila de 2 km com 250 carros: 8 m por carro.",
      },
      {
        termo: "Quantos veículos passam",
        faz: "Veículos que passam por um ponto = distância que a fila anda (v × Δt) ÷ espaço de cada veículo.",
        pista: "Fila andando a 3 m/s por 10 min = 1.800 m; com 9 m por carro, passam 200 carros.",
      },
      {
        parte: "6. Posição, deslocamento e distância",
        termo: "Posição (S)",
        faz: "Lugar do móvel na trajetória, medido a partir de uma origem escolhida. Pode ser negativa (antes da origem).",
      },
      {
        termo: "Origem",
        faz: "Ponto onde S = 0. Não precisa ser o ponto de onde o móvel saiu.",
      },
      {
        termo: "Marco quilométrico",
        faz: "A placa “km 140” só diz a posição na rodovia. Não diz quanto o carro já andou, nem que ele está em movimento, nem a distância em linha reta até o km 0.",
        pista: "A estrada faz curvas: a distância em linha reta costuma ser menor.",
      },
      {
        termo: "Deslocamento",
        faz: "É a posição final menos a inicial. Ida e volta se anulam.",
        pista: "Δs = S final − S inicial.",
      },
      {
        termo: "Sinal do deslocamento",
        faz: "Δs positivo: andou a favor da orientação da trajetória. Negativo: andou contra. Zero: voltou ao ponto de partida.",
      },
      {
        termo: "Espaço percorrido",
        faz: "É tudo o que o móvel andou. Ida e volta se somam.",
        pista: "Nunca é negativo: soma os módulos de cada trecho.",
      },
      {
        termo: "Ida e volta",
        faz: "Foi do km 30 ao km 90 e voltou ao km 50: deslocamento = 50 − 30 = 20 km; distância percorrida = 60 + 40 = 100 km.",
      },
      {
        termo: "Quando os dois coincidem",
        faz: "Só em linha reta e sem voltar o módulo do deslocamento é igual à distância percorrida.",
      },
      {
        parte: "7. Velocidade média",
        termo: "Velocidade média",
        faz: "Distância total dividida pelo tempo total.",
        pista: "Não é a média simples das velocidades.",
      },
      {
        termo: "Fórmula da velocidade média",
        faz: "Vm = Δs ÷ Δt, com Δt sendo o tempo total, do início ao fim.",
      },
      {
        termo: "Paradas contam",
        faz: "Tempo parado (abastecer, comer, fiscalização) entra no tempo total e baixa a velocidade média.",
        pista: "240 km em 3 h rodando + 1 h parado: Vm = 240 ÷ 4 = 60 km/h.",
      },
      {
        termo: "Média não é constante",
        faz: "Vm de 80 km/h não quer dizer que o carro andou sempre a 80. Em vários momentos ele foi mais rápido; em outros, mais devagar ou parado.",
      },
      {
        termo: "Velocidade instantânea",
        faz: "É a velocidade em um momento exato, como a do velocímetro.",
        pista: "Para compensar as paradas, em algum momento a instantânea passou da média.",
      },
      {
        termo: "O que a média não garante",
        faz: "Sabendo só a Vm, não dá para afirmar que o móvel ficou sempre acima, ou sempre abaixo, de um valor, nem quanto tempo passou em cada velocidade.",
        pista: "Média de 300 km/h numa corrida não garante metade do tempo a 300 km/h.",
      },
      {
        termo: "Média acima do limite",
        faz: "Se a Vm passou do limite, com certeza em algum momento o veículo andou acima do limite. Se a Vm ficou abaixo, nada se conclui sobre os picos.",
      },
      {
        parte: "8. Velocidade média por trechos",
        termo: "Vários trechos",
        faz: "Some todas as distâncias e some todos os tempos. Depois divida: Vm = distância total ÷ tempo total.",
      },
      {
        termo: "Tempo de cada trecho",
        faz: "Calcule t = d ÷ v em cada trecho antes de somar.",
        pista: "120 km a 60 km/h = 2 h; 120 km a 40 km/h = 3 h. Total: 240 km em 5 h = 48 km/h, e não 50.",
      },
      {
        termo: "Distâncias iguais",
        faz: "Com dois trechos de mesma distância, Vm = 2·v1·v2 ÷ (v1 + v2).",
        pista: "60 e 40 km/h: 2·60·40 ÷ 100 = 48 km/h. Só vale para distâncias iguais.",
      },
      {
        termo: "Tempos iguais",
        faz: "Se o móvel passa o MESMO TEMPO em cada velocidade, aí sim a Vm é a média simples: (v1 + v2) ÷ 2.",
      },
      {
        termo: "Consumo médio (km/L)",
        faz: "Desempenho do percurso todo = km totais ÷ litros totais. Não é a média simples dos km/L de cada trecho.",
        pista: "100 km com 10 L (10 km/L) e 100 km com 5 L (20 km/L): 200 ÷ 15 ≈ 13,3 km/L, e não 15.",
      },
      {
        termo: "Tabela de hodômetro",
        faz: "Para a Vm da viagem toda, use só a primeira e a última leitura (km e horário). As do meio servem para trechos.",
      },
      {
        termo: "Voltas numa pista",
        faz: "Distância = número de voltas × comprimento da volta. Depois divida pelo tempo total.",
        pista: "10 voltas numa pista de 400 m em 50 min: 4.000 m ÷ 3.000 s ≈ 1,33 m/s.",
      },
      {
        parte: "9. Unidades e conversões",
        termo: "Unidades",
        faz: "De km/h para m/s, divida por 3,6. De m/s para km/h, multiplique por 3,6.",
        pista: "36 km/h = 10 m/s; 72 km/h = 20 m/s; 108 km/h = 30 m/s.",
      },
      {
        termo: "Por que 3,6",
        faz: "1 km/h = 1.000 m ÷ 3.600 s. Dividindo, 1 m/s = 3,6 km/h.",
      },
      {
        termo: "Unidades do SI",
        faz: "No Sistema Internacional: distância em metros (m), tempo em segundos (s) e velocidade em m/s.",
      },
      {
        termo: "Comparar velocidades",
        faz: "Com valores em km/h, m/min e cm/s, passe todos para m/s antes de dizer qual é maior.",
        pista: "1.200 m/min = 20 m/s e 72 km/h = 20 m/s: são iguais.",
      },
      {
        termo: "Resultado na unidade dos dados",
        faz: "Distância em km e tempo em h dão velocidade em km/h. Se as unidades estão misturadas, converta antes de dividir.",
      },
      {
        termo: "Desatenção ao volante",
        faz: "Distância andada sem olhar a pista = velocidade (em m/s) × tempo de distração.",
        pista: "A 108 km/h (30 m/s), 3 s olhando o celular = 90 m sem ver a via.",
      },
      {
        termo: "Passos e distância",
        faz: "Distância = passos por segundo × tamanho do passo × tempo.",
        pista: "2 passos/s de 0,7 m durante 10 min (600 s) = 840 m.",
      },
      {
        parte: "10. Velocidade relativa e encontro",
        termo: "Mesmo sentido",
        faz: "Velocidade relativa = diferença das velocidades (a maior menos a menor).",
      },
      {
        termo: "Sentidos opostos",
        faz: "Velocidade relativa = soma das velocidades.",
      },
      {
        termo: "Tempo de encontro",
        faz: "t = distância entre os móveis ÷ velocidade relativa.",
        pista: "Dois carros a 300 km um do outro, indo um contra o outro a 70 e 80 km/h: 300 ÷ 150 = 2 h.",
      },
      {
        termo: "Onde se encontram",
        faz: "Posição de encontro = posição inicial de um deles + velocidade dele × tempo de encontro.",
        pista: "No exemplo acima: 70 × 2 = 140 km a partir do ponto de saída do primeiro carro.",
      },
      {
        termo: "Equação da posição",
        faz: "S = S0 + v·t. Quem anda contra a orientação da trajetória entra com v negativa.",
      },
      {
        termo: "Igualar posições",
        faz: "Para achar o encontro, escreva a equação S de cada móvel e faça SA = SB. O t encontrado vale para os dois.",
      },
      {
        termo: "Perseguição",
        faz: "No mesmo sentido: tempo para alcançar = distância inicial entre eles ÷ (v de trás − v da frente).",
        pista: "Viatura 3 km atrás, a 120 km/h, de um carro a 90 km/h: 3 ÷ 30 = 0,1 h = 6 min.",
      },
      {
        parte: "11. Radar, sensores e limites",
        termo: "Radar mede a instantânea",
        faz: "O radar fixo registra a velocidade no momento da passagem, e não a média do trajeto.",
      },
      {
        termo: "Sensores no piso",
        faz: "Dois sensores a uma distância curta medem o tempo entre os acionamentos: v = d ÷ Δt, ou Δt = d ÷ v.",
        pista: "Sensores a 3 m e carro a 30 m/s: Δt = 0,1 s = 100 ms.",
      },
      {
        termo: "Média num trecho fiscalizado",
        faz: "Quando se mede o tempo entre dois pontos distantes, o que se calcula é a velocidade média do trecho.",
      },
      {
        termo: "Tempo mínimo do trecho",
        faz: "Para não passar da média permitida, o tempo total não pode ser menor que distância ÷ velocidade limite.",
      },
      {
        termo: "Quanto ainda pode correr",
        faz: "Velocidade máxima no restante = distância que falta ÷ (tempo mínimo total − tempo já gasto).",
        pista: "Trecho de 30 km com média máxima de 90 km/h: mínimo de 20 min. Fez 15 km em 12 min; faltam 15 km em 8 min: até 112,5 km/h.",
      },
      {
        termo: "Limites nas rodovias (CTB)",
        faz: "Sem placa: pista dupla, 110 km/h para automóveis, camionetas e motocicletas e 90 km/h para os demais; pista simples, 100 km/h para automóveis, camionetas e motocicletas e 90 km/h para os demais; estradas, 60 km/h.",
      },
      {
        termo: "Limites nas vias urbanas (CTB)",
        faz: "Sem placa: 80 km/h na via de trânsito rápido, 60 km/h na arterial, 40 km/h na coletora e 30 km/h na local.",
      },
      {
        parte: "12. Leituras de prova",
        termo: "Onda verde",
        faz: "Semáforos sincronizados: v = distância entre dois sinais ÷ intervalo entre as aberturas.",
        pista: "Sinais a 500 m que abrem com 30 s de diferença: 500 ÷ 30 ≈ 16,7 m/s = 60 km/h.",
      },
      {
        termo: "Relâmpago e trovão",
        faz: "A luz chega quase na hora; o som anda cerca de 340 m/s. Distância ≈ 340 × atraso em segundos.",
        pista: "Trovão 5 s depois do clarão: cerca de 1.700 m.",
      },
      {
        termo: "Desvio no caminho",
        faz: "Para chegar no mesmo horário por um caminho mais longo, a velocidade média sobe na mesma proporção da distância.",
        pista: "200 km em vez de 160 km, nas mesmas 2 h: de 80 para 100 km/h.",
      },
      {
        termo: "Queda no vácuo",
        faz: "Sem ar, todos os corpos caem com a mesma aceleração, qualquer que seja a massa.",
        pista: "Detalhes na aula de queda livre.",
      },
      {
        termo: "Ler o que a questão pede",
        faz: "Distância ou deslocamento? Média ou instantânea? km/h ou m/s? Responda exatamente o que foi perguntado.",
      },
      {
        termo: "Desconfie da média simples",
        faz: "Sempre que aparecerem velocidades de trechos, calcule os tempos. A média simples só serve quando os tempos são iguais.",
      },
    ],
    cuidado:
      "Antes de usar a fórmula, deixe tudo na mesma unidade. Metro com km/h dá resposta errada. E velocidade média é sempre distância total ÷ tempo total, com as paradas incluídas, nunca a média simples das velocidades (a não ser com tempos iguais).",
  },
  questoes: [
    {
      topico: "Corpo extenso",
      subassunto: "Travessia de ponte",
      dificuldade: 5,
      raciocinio: "A traseira precisa sair da ponte. Some os comprimentos e converta a velocidade.",
      enunciado:
        "Um caminhão de 20 m atravessa uma ponte de 180 m a 72 km/h constantes. O tempo, do início da entrada ao fim da saída, é de",
      alternativas: ["9 s", "10 s", "8 s", "2,8 s", "36 s"],
      correta: 1,
      explicacao: "72 km/h são 20 m/s. A distância é 180 + 20 = 200 m. Logo, 200 ÷ 20 = 10 s.",
      explicacaoErradas:
        "“9 s” ignora o tamanho do caminhão. “8 s” subtrai esse tamanho. “2,8 s” divide 200 por 72, sem converter. “36 s” divide por 3,6 duas vezes.",
      pegadinha: "Tratar o caminhão como ponto material em uma ponte curta.",
      conhecimento: "Quando o tamanho do móvel é relevante, ele entra na distância.",
    },
    {
      topico: "Referencial",
      subassunto: "Movimento e repouso",
      dificuldade: 4,
      raciocinio: "A resposta muda conforme o ponto de comparação.",
      enunciado: "Um agente segue sentado em uma viatura que anda por uma rodovia reta. Sobre esse agente, é correto afirmar que",
      alternativas: [
        "ele está em repouso em relação à viatura e em movimento em relação ao posto",
        "ele está em movimento em relação à viatura e em repouso em relação ao posto",
        "ele está em repouso em relação a tudo, pois segue sentado no banco da viatura",
        "ele está em movimento em relação a tudo, pois a rodovia é o referencial absoluto",
        "ele não pode ser analisado, pois um móvel só existe se ele tiver movimento próprio",
      ],
      correta: 0,
      explicacao: "A distância até a viatura não muda, e a distância até o posto muda.",
      explicacaoErradas:
        "“em movimento em relação à viatura” inverte os referenciais. “em repouso em relação a tudo” e “em movimento em relação a tudo” ignoram que isso depende do referencial. “só existe se ele tiver movimento próprio” inventa uma regra.",
      pegadinha: "Falar em movimento sem dizer em relação a quê.",
      conhecimento: "Não existe repouso absoluto em cinemática.",
    },
    {
      topico: "Deslocamento",
      subassunto: "Espaço percorrido",
      dificuldade: 5,
      raciocinio: "Deslocamento olha só início e fim. Espaço percorrido soma tudo.",
      enunciado:
        "Uma viatura sai do km 100, vai até o km 160 e retorna ao km 130. O deslocamento e o espaço percorrido são, nessa ordem,",
      alternativas: ["90 km e 30 km", "30 km e 30 km", "60 km e 30 km", "30 km e 90 km", "90 km e 90 km"],
      correta: 3,
      explicacao: "Deslocamento: 130 − 100 = 30 km. Espaço percorrido: 60 km na ida e 30 km na volta, 90 km.",
      explicacaoErradas:
        "“90 km e 30 km” inverte os conceitos. “30 km e 30 km” e “90 km e 90 km” tratam os dois como iguais. “60 km e 30 km” separa a ida da volta.",
      pegadinha: "Achar que deslocamento e espaço percorrido são sinônimos.",
      conhecimento: "Só em trajeto sem volta os dois coincidem.",
    },
    {
      topico: "Velocidade média",
      subassunto: "Trechos com velocidades diferentes",
      dificuldade: 5,
      raciocinio: "Calcule o tempo de cada trecho e divida o total pelo total.",
      enunciado:
        "Uma viatura anda 60 km a 60 km/h e depois mais 60 km a 120 km/h. A velocidade média em todo o trajeto é de",
      alternativas: ["90 km/h", "80 km/h", "60 km/h", "120 km/h", "40 km/h"],
      correta: 1,
      explicacao: "Tempos: 1 h e 0,5 h. Logo, 120 km ÷ 1,5 h = 80 km/h.",
      explicacaoErradas:
        "“90 km/h” é a média simples. “60 km/h” e “120 km/h” repetem um trecho. “40 km/h” divide só 60 km pelo tempo total.",
      pegadinha: "Fazer a média simples quando os tempos são diferentes.",
      conhecimento: "O trecho mais lento pesa mais, porque dura mais.",
    },
    {
      topico: "Unidades",
      subassunto: "De km/h para m/s",
      dificuldade: 4,
      raciocinio: "Converta antes de multiplicar pelo tempo.",
      enunciado: "A 108 km/h, um condutor olha o celular por 2 s. Nesse tempo, o veículo percorre",
      alternativas: ["216 m", "30 m", "60 m", "15 m", "389 m"],
      correta: 2,
      explicacao: "108 km/h são 30 m/s. Em 2 s, são 60 m.",
      explicacaoErradas:
        "“216 m” multiplica 108 por 2, sem converter. “30 m” vale para 1 s. “15 m” divide por 2. “389 m” multiplica 108 por 3,6.",
      pegadinha: "Multiplicar km/h por segundos.",
      conhecimento: "Divida por 3,6 para chegar a m/s.",
    },
    {
      topico: "Velocidade média",
      subassunto: "Média e instantânea",
      dificuldade: 5,
      raciocinio: "A média não pode ser maior do que todas as velocidades do trajeto.",
      enunciado:
        "Um veículo percorreu 30 km em 15 min, em trecho com limite de 110 km/h. Dois radares pontuais marcaram 90 km/h. Conclui-se que",
      alternativas: [
        "os radares erraram, pois a média sempre coincide com a instantânea",
        "o veículo nunca passou de 90 km/h, pois os radares mediram assim",
        "a velocidade média foi de 90 km/h, igual à medida nos dois radares",
        "a velocidade média foi de 30 km/h, pois o trecho tem 30 km ao todo",
        "em algum instante a velocidade chegou a pelo menos 120 km/h",
      ],
      correta: 4,
      explicacao: "15 min é 0,25 h. Logo, 30 ÷ 0,25 = 120 km/h. Para a média ser essa, algum instante alcançou esse valor.",
      explicacaoErradas:
        "“os radares erraram” ignora que média e instantânea medem coisas diferentes. “nunca passou de 90 km/h” contraria a média. “foi de 90 km/h” toma um instante pelo todo. “foi de 30 km/h” não divide pelo tempo.",
      pegadinha: "Achar que o valor do radar vale para todo o trecho.",
      conhecimento: "O radar mede um instante. A média olha o trecho inteiro.",
    },
  ],
};

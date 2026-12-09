import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-05",
  resumo: {
    ideia:
      "Velocidade tem direção e sentido, então o resultado depende de como os movimentos se combinam. No movimento circular, a direção muda o tempo todo. São 13 blocos: deslocamento como vetor; velocidade vetorial; aceleração tangencial e centrípeta; velocidade relativa; barco, rio e vento; movimento circular: ângulos; movimento circular uniforme; período e frequência; rodas e velocímetro; transmissão de movimento circular; bicicleta e moto; mesmo disco e satélite; leituras de prova.",
    itens: [
      {
        parte: "1. Deslocamento como vetor",
        termo: "Cinemática vetorial",
        faz: "Estuda o movimento levando em conta módulo, direção e sentido de posição, velocidade e aceleração.",
      },
      {
        termo: "Vetor deslocamento",
        faz: "Seta reta que liga o ponto de partida ao ponto de chegada, seja qual for o caminho feito.",
        pista: "Estrada cheia de curvas com 50 km de percurso pode ligar dois pontos a 30 km em linha reta.",
      },
      {
        termo: "Deslocamento vetorial × distância percorrida",
        faz: "O deslocamento vetorial é menor que a distância percorrida ou, no máximo, igual a ela.",
      },
      {
        termo: "Quando são iguais",
        faz: "Só em trajetória reta e sem volta. Dizer que o deslocamento vetorial é sempre menor está errado.",
      },
      {
        termo: "Exemplo com pontos cardeais",
        faz: "500 m para o norte, 400 m para o leste e 200 m para o sul: sobra 300 m ao norte e 400 m a leste. Deslocamento = 500 m (Pitágoras); distância percorrida = 1.100 m.",
      },
      {
        termo: "Ternas pitagóricas",
        faz: "Triângulos retângulos prontos: 3-4-5, 6-8-10, 5-12-13, 8-15-17. Os dois menores são catetos; o maior, a hipotenusa.",
      },
      {
        termo: "Soma por componentes",
        faz: "Some separadamente as partes horizontais e as verticais dos vetores. O módulo final sai por Pitágoras.",
        pista: "(4, 0) + (0, 5) + (2, 3) = (6, 8): módulo 10.",
      },
      {
        termo: "Alcance em linha reta",
        faz: "Sinal de rádio vai em linha reta da antena ao receptor, sem seguir as ruas: o alcance necessário é o módulo do deslocamento vetorial.",
      },
      {
        parte: "2. Velocidade vetorial",
        termo: "Velocidade vetorial média",
        faz: "Deslocamento vetorial ÷ intervalo de tempo. Tem a direção e o sentido do vetor deslocamento.",
      },
      {
        termo: "Vetorial média ≤ escalar média",
        faz: "Como o deslocamento vetorial não passa da distância percorrida, a velocidade vetorial média é menor ou igual à velocidade escalar média.",
        pista: "Item que diz “vetorial 3 m/s e escalar 1 m/s” está errado sem fazer conta.",
      },
      {
        termo: "Exemplo das duas médias",
        faz: "No exemplo de 500 m de deslocamento e 1.100 m de percurso, feito em 250 s: vetorial média = 2 m/s; escalar média = 4,4 m/s.",
      },
      {
        termo: "Paradas entram no tempo",
        faz: "Na média, conte o tempo total, inclusive as paradas.",
        pista: "300 km ao norte em 2 h, parada de 1 h, 400 km a leste em 2 h: 500 km ÷ 5 h = 100 km/h (vetorial); 700 km ÷ 5 h = 140 km/h (escalar).",
      },
      {
        termo: "Velocidade instantânea",
        faz: "Em cada ponto, a velocidade vetorial é tangente à trajetória e aponta no sentido do movimento.",
      },
      {
        termo: "Variação da velocidade vetorial",
        faz: "Δv = v final − v inicial, feita como subtração de vetores (some v final com o oposto de v inicial).",
      },
      {
        parte: "3. Aceleração tangencial e centrípeta",
        termo: "Aceleração tangencial",
        faz: "Muda o valor (módulo) da velocidade. Direção tangente à trajetória. Existe em reta ou em curva, sempre que a rapidez muda.",
      },
      {
        termo: "Sentido da tangencial",
        faz: "A favor da velocidade: movimento acelerado. Contra a velocidade: retardado. O módulo é a aceleração escalar das aulas anteriores.",
      },
      {
        termo: "Aceleração centrípeta",
        faz: "acp = v² ÷ R. Aponta para o centro da curva.",
        pista: "Também acp = ω²·R. Muda só a direção da velocidade.",
      },
      {
        termo: "Direção da centrípeta",
        faz: "Radial (na linha do raio) e sempre para o centro da curva.",
      },
      {
        termo: "Curva exige centrípeta",
        faz: "Toda trajetória curva tem aceleração centrípeta. Em linha reta, a centrípeta é zero.",
      },
      {
        termo: "Aceleração total",
        faz: "É a soma vetorial da tangencial com a centrípeta. Para achar a centrípeta, projete a aceleração total na direção do raio.",
        pista: "Aceleração de 20 m/s² fazendo 30° com a velocidade: a parte para o centro é 20·sen 30° = 10 m/s².",
      },
      {
        termo: "Itens clássicos de aceleração",
        faz: "MCU tem aceleração total nula (errado). Circular variado tem tangencial nula (errado). Movimento em reta tem centrípeta nula (certo). MCU tem centrípeta de módulo constante (certo).",
      },
      {
        parte: "4. Velocidade relativa",
        termo: "Movimento relativo",
        faz: "Estudo do movimento de um corpo visto de outro corpo que também se move (troca-se o referencial do chão por um referencial móvel).",
      },
      {
        termo: "Velocidade relativa",
        faz: "Mesmo sentido: subtraia. Sentidos opostos: some. Perpendiculares: use Pitágoras.",
        pista: "É a diferença vetorial entre as velocidades medidas em relação ao chão.",
      },
      {
        termo: "Sentidos opostos",
        faz: "Na mesma via, em sentidos contrários, os módulos se somam: 70 km/h e 90 km/h ⇒ 160 km/h de aproximação.",
      },
      {
        termo: "Mesmo sentido",
        faz: "A maior menos a menor: 110 km/h atrás de 80 km/h ⇒ aproxima-se a 30 km/h.",
      },
      {
        termo: "Repouso relativo",
        faz: "Mesma velocidade, mesma direção e mesmo sentido: um fica parado em relação ao outro; nem se afastam nem se aproximam.",
        pista: "Mesmo valor em sentidos opostos não é repouso relativo: a velocidade relativa é o dobro.",
      },
      {
        termo: "Viatura acompanhando um veículo",
        faz: "Se a viatura segue atrás mantendo a mesma distância, as velocidades são iguais. O velocímetro da viatura mostra a velocidade do veículo da frente.",
      },
      {
        termo: "Velocidades perpendiculares",
        faz: "Ruas que se cruzam em ângulo reto: v relativa = √(vA² + vB²).",
        pista: "6 m/s e 8 m/s ⇒ 10 m/s (e não 14 m/s).",
      },
      {
        parte: "5. Barco, rio e vento",
        termo: "Rio abaixo e rio acima",
        faz: "A favor da correnteza: v barco + v correnteza. Contra: v barco − v correnteza (v barco = velocidade em relação à água).",
      },
      {
        termo: "Achar barco e correnteza",
        faz: "Monte as duas equações (ida e volta) e some: sai o dobro da velocidade do barco.",
        pista: "18 km a favor em 1 h (18 km/h) e 18 km contra em 1,5 h (12 km/h): barco 15 km/h e correnteza 3 km/h.",
      },
      {
        termo: "Travessia com o barco reto",
        faz: "Barco apontado perpendicular às margens: tempo de travessia = largura ÷ velocidade do barco. A correnteza não muda esse tempo.",
        pista: "Rio de 120 m e barco a 3 m/s: 40 s.",
      },
      {
        termo: "Quanto o barco é arrastado",
        faz: "Durante a travessia, a correnteza leva o barco rio abaixo: arrasto = v correnteza × tempo de travessia.",
        pista: "Correnteza de 1 m/s por 40 s: chega 40 m abaixo do ponto em frente.",
      },
      {
        termo: "Velocidade resultante do barco",
        faz: "Para quem está na margem: soma vetorial da velocidade do barco (em relação à água) com a da correnteza.",
      },
      {
        termo: "Chegar bem em frente",
        faz: "Aponte o barco um pouco rio acima. O ângulo com a reta da travessia sai de sen θ = v correnteza ÷ v barco.",
        pista: "Barco a 4 m/s e correnteza a 2 m/s: sen θ = 0,5 ⇒ θ = 30°. A velocidade resultante é √(16 − 4) ≈ 3,5 m/s.",
      },
      {
        termo: "Avião com vento lateral",
        faz: "Mesma ideia do barco: para seguir reto, o avião aponta contra o vento. sen θ = v vento ÷ v avião (em relação ao ar).",
        pista: "Avião a 200 km/h e vento lateral de 100 km/h: 30°.",
      },
      {
        termo: "Escada rolante",
        faz: "Quem anda na escada tem velocidade em relação ao chão igual à própria velocidade somada (mesmo sentido) ou subtraída (sentido contrário) da velocidade da escada.",
      },
      {
        termo: "Independência na travessia",
        faz: "O movimento de atravessar e o de ser arrastado acontecem juntos e sem interferir um no outro (princípio de Galileu).",
      },
      {
        parte: "6. Movimento circular: ângulos",
        termo: "Movimento circular",
        faz: "Todo movimento cuja trajetória é uma circunferência. Além de distâncias, o corpo descreve ângulos.",
      },
      {
        termo: "Espaço angular",
        faz: "Ângulo central descrito pelo corpo: φ = S ÷ R (arco dividido pelo raio), em radianos.",
        pista: "Arco de 6 m num círculo de raio 2 m: 3 rad.",
      },
      {
        termo: "Volta completa em radianos",
        faz: "Uma volta = 2π rad (cerca de 6,28 rad). Meia volta = π rad. Em prova, π costuma valer 3 ou 3,14.",
      },
      {
        termo: "Velocidade angular",
        faz: "ω = 2π ÷ T = 2π·f.",
        pista: "Em geral, ω = Δφ ÷ Δt (rapidez com que o ângulo é descrito), em rad/s.",
      },
      {
        termo: "Velocidade linear",
        faz: "v = ω·R.",
        pista: "É a rapidez ao longo da linha da trajetória; a angular é v ÷ R.",
      },
      {
        parte: "7. Movimento circular uniforme",
        termo: "MCU",
        faz: "Movimento circular com velocidade de módulo constante: arcos iguais e ângulos iguais em tempos iguais.",
      },
      {
        termo: "Velocidade no MCU",
        faz: "Módulo constante, mas direção e sentido mudam a cada ponto. A velocidade vetorial NÃO é constante.",
      },
      {
        termo: "Acelerações no MCU",
        faz: "Tangencial nula. Centrípeta com módulo constante e direção variável (sempre para o centro).",
      },
      {
        termo: "MCU tem força",
        faz: "Como há aceleração centrípeta, há força resultante para o centro. Dizer que o MCU, “por ser uniforme”, não tem força está errado.",
      },
      {
        termo: "Exemplo de curva",
        faz: "Carro a 72 km/h (20 m/s) numa curva de raio 100 m: acp = 400 ÷ 100 = 4 m/s².",
      },
      {
        termo: "Centrípeta comparada com g",
        faz: "Converta km/h para m/s e compare com g (≈ 9,8 m/s²).",
        pista: "72 km/h numa curva de raio 50 m: 400 ÷ 50 = 8 m/s², menor que g.",
      },
      {
        parte: "8. Período e frequência",
        termo: "Movimento periódico",
        faz: "Movimento que se repete em intervalos de tempo iguais. Exemplos: MCU, rotação da Terra, pisca-alerta.",
      },
      {
        termo: "Período",
        faz: "T é o tempo de uma volta, em segundos.",
      },
      {
        termo: "Frequência",
        faz: "f é o número de voltas por segundo, em hertz. f = 1 ÷ T.",
        pista: "T = 0,25 s ⇒ f = 4 Hz (4 voltas por segundo).",
      },
      {
        termo: "rpm e hertz",
        faz: "De rpm (voltas por minuto) para Hz: divida por 60. De Hz para rpm: multiplique por 60.",
        pista: "1.200 rpm = 20 Hz; T = 0,05 s; ω = 40π rad/s.",
      },
      {
        termo: "Períodos dos ponteiros",
        faz: "Segundos: 60 s. Minutos: 1 h = 3.600 s. Horas: 12 h = 43.200 s.",
      },
      {
        termo: "Velocidade da ponta de um ponteiro",
        faz: "v = 2π·R ÷ T.",
        pista: "Ponteiro dos segundos de 10 cm, com π = 3: v = 60 ÷ 60 = 1 cm/s.",
      },
      {
        termo: "Comparar dois ponteiros",
        faz: "Razão das velocidades das pontas = (R1 ÷ T1) ÷ (R2 ÷ T2).",
        pista: "Minutos com 3 cm (T = 1 h) e horas com 2 cm (T = 12 h): (3 ÷ 1) ÷ (2 ÷ 12) = 18 vezes.",
      },
      {
        parte: "9. Rodas e velocímetro",
        termo: "Velocidade do carro pela roda",
        faz: "Sem derrapar, a velocidade do carro é a velocidade da borda do pneu: v = 2π·R·f.",
        pista: "Raio de 0,3 m, 10 voltas por segundo e π = 3: v = 18 m/s (64,8 km/h).",
      },
      {
        termo: "Ponto da roda",
        faz: "Todos os pontos de uma roda têm o mesmo ω = 2π·f, mas a velocidade linear cresce com a distância ao eixo.",
        pista: "Eixo a 1.800 rpm (30 Hz): ω = 60π rad/s para qualquer ponto da roda.",
      },
      {
        termo: "Pneu gasto e velocímetro",
        faz: "O velocímetro mede a rotação e foi calibrado para o pneu novo. Com o pneu menor, a velocidade real é menor que a marcada: v real = v marcada × (R gasto ÷ R novo).",
        pista: "Pneu com 95% do diâmetro e velocímetro marcando 80 km/h: real = 76 km/h.",
      },
      {
        termo: "Pneu maior que o original",
        faz: "Com pneu maior, o carro anda mais rápido do que o velocímetro mostra.",
      },
      {
        parte: "10. Transmissão de movimento circular",
        termo: "Três formas de transmitir",
        faz: "Por contato (engrenagens que se tocam), por correia ou corrente, e por eixo.",
      },
      {
        termo: "Por contato",
        faz: "Sem escorregar, as bordas têm a mesma velocidade linear: ωA·RA = ωB·RB. As duas giram em sentidos opostos.",
      },
      {
        termo: "Raio maior, giro mais lento",
        faz: "Com velocidade linear igual, quem tem raio maior tem menor ω e menor frequência, e maior período.",
      },
      {
        termo: "Dentes e raio",
        faz: "Em engrenagens, o número de dentes é proporcional ao raio.",
        pista: "Engrenagem de 40 dentes ligada a uma de 10 dentes: a pequena gira 4 vezes mais rápido.",
      },
      {
        termo: "Polias com correia",
        faz: "Têm a mesma velocidade linear: f1·R1 = f2·R2.",
        pista: "Correia sem escorregar e sem esticar. Polia de 30 cm a 100 rpm move uma de 10 cm a 300 rpm.",
      },
      {
        termo: "Sentido com correia",
        faz: "Com correia comum, as polias giram no mesmo sentido; com correia cruzada, em sentidos opostos.",
      },
      {
        termo: "Períodos com correia",
        faz: "Os períodos são diretamente proporcionais aos raios: TA ÷ TB = RA ÷ RB.",
      },
      {
        termo: "Polias no mesmo eixo",
        faz: "Têm a mesma velocidade angular.",
        pista: "Mesma frequência e mesmo período; a velocidade linear é maior na de raio maior.",
      },
      {
        parte: "11. Bicicleta e moto",
        termo: "Peças da bicicleta",
        faz: "Coroa (presa aos pedais) → corrente → catraca. A catraca fica no mesmo eixo da roda traseira.",
      },
      {
        termo: "Da coroa para a catraca",
        faz: "Corrente: f catraca = f coroa × (R coroa ÷ R catraca). Catraca e roda: mesma frequência.",
      },
      {
        termo: "Exemplo da bicicleta",
        faz: "Coroa de 12 cm, catraca de 4 cm, 1 pedalada por segundo: catraca e roda a 3 Hz. Roda de raio 0,35 m e π = 3: v = 2·3·0,35·3 = 6,3 m/s.",
      },
      {
        termo: "Velocidade angular da catraca",
        faz: "Se a catraca tem raio 3 vezes menor que a coroa, sua velocidade angular é 3 vezes maior.",
      },
      {
        termo: "Borda da coroa",
        faz: "v = 2π·R coroa·f pedal. É bem menor que a velocidade da bicicleta.",
        pista: "Coroa de 12 cm, 1 Hz e π = 3: 0,72 m/s.",
      },
      {
        termo: "Moto: pinhão e coroa",
        faz: "O pinhão do motor puxa a corrente; a coroa gira junto com a roda traseira. Mesma conta: f coroa = f pinhão × (R pinhão ÷ R coroa); depois v = 2π·R roda·f.",
        pista: "Pinhão de 5 cm a 3.000 rpm (50 Hz) e coroa de 25 cm: 10 Hz. Roda de raio 0,3 m (π = 3): 18 m/s.",
      },
      {
        parte: "12. Mesmo disco e satélite",
        termo: "Pontos no mesmo disco",
        faz: "Todos têm a mesma velocidade angular (descrevem o mesmo ângulo no mesmo tempo). Quem está mais longe do centro tem maior velocidade linear e maior centrípeta (ω²·R).",
      },
      {
        termo: "Disco acelerando",
        faz: "Se o disco gira cada vez mais rápido, a aceleração tangencial também é maior no ponto mais longe do centro.",
      },
      {
        termo: "Bicicletas com rodas diferentes",
        faz: "Na mesma velocidade, a roda menor gira com maior frequência e maior ω; a roda maior tem maior período.",
      },
      {
        termo: "Satélite geoestacionário",
        faz: "Dá uma volta a cada 24 h, junto com a Terra: mesma velocidade angular. Como o raio da órbita é maior, a velocidade linear do satélite é maior.",
      },
      {
        parte: "13. Leituras de prova",
        termo: "Circular uniformemente variado",
        faz: "Partindo do repouso com aceleração constante, os arcos descritos em tempos iguais seguem 1 : 3 : 5 : 7 (números ímpares).",
      },
      {
        termo: "Ordem de grandeza",
        faz: "Escreva o número como a·10ⁿ. Se a < 3,16, a ordem é 10ⁿ; se a ≥ 3,16, é 10ⁿ⁺¹.",
        pista: "Luz piscando a 2 Hz durante um dia: 2 × 86.400 ≈ 1,7·10⁵ ⇒ ordem de grandeza 10⁵.",
      },
      {
        termo: "Segundos num dia",
        faz: "1 dia = 24 × 3.600 = 86.400 s.",
      },
      {
        termo: "Comparar caminhos de dois veículos",
        faz: "Tempo de cada um = distância ÷ velocidade média; a diferença entre os tempos diz quem chega antes e por quanto.",
        pista: "60 km a 120 km/h (30 min) contra 40 km a 100 km/h (24 min): o segundo chega 6 min antes.",
      },
      {
        termo: "Perseguição sem ver o velocímetro",
        faz: "Resposta da pergunta da aula: mantenha a distância constante. Repouso relativo ⇒ a velocidade da viatura é igual à do veículo seguido.",
      },
    ],
    cuidado:
      "No movimento circular uniforme, o valor da velocidade é constante, mas existe aceleração, porque a direção muda. Correia e contato: mesma velocidade linear. Mesmo eixo: mesma velocidade angular.",
  },
  questoes: [
    {
      topico: "Velocidade relativa",
      subassunto: "Ultrapassagem",
      dificuldade: 5,
      raciocinio: "Mesmo sentido: diferença das velocidades. Some os comprimentos.",
      enunciado:
        "Uma viatura de 5 m, a 100 km/h, ultrapassa um caminhão de 20 m, a 80 km/h, no mesmo sentido. Do início ao fim da ultrapassagem, passam cerca de",
      alternativas: ["1,25 s", "0,5 s", "3,6 s", "0,9 s", "4,5 s"],
      correta: 4,
      explicacao: "A diferença é 20 km/h, cerca de 5,6 m/s. Logo, 25 m ÷ 5,6 m/s ≈ 4,5 s.",
      explicacaoErradas:
        "“1,25 s” divide 25 por 20, sem converter. “0,5 s” soma as velocidades. “3,6 s” ignora o tamanho da viatura. “0,9 s” usa só o tamanho da viatura.",
      pegadinha: "Somar as velocidades em uma ultrapassagem.",
      conhecimento: "Quanto menor a diferença de velocidades, mais longa a ultrapassagem.",
    },
    {
      topico: "Velocidade relativa",
      subassunto: "Direções perpendiculares",
      dificuldade: 5,
      raciocinio: "Vetores perpendiculares: Pitágoras.",
      enunciado:
        "Em um cruzamento, um carro anda a 30 m/s para leste e outro a 40 m/s para o norte. A velocidade de um em relação ao outro tem módulo de",
      alternativas: ["70 m/s", "50 m/s", "10 m/s", "35 m/s", "25 m/s"],
      correta: 1,
      explicacao: "30² + 40² = 2.500. A raiz é 50 m/s.",
      explicacaoErradas:
        "“70 m/s” vale para sentidos opostos. “10 m/s” vale para o mesmo sentido. “35 m/s” é a média. “25 m/s” é a metade do resultado.",
      pegadinha: "Somar ou subtrair direto, sem olhar a direção.",
      conhecimento: "O trio 3, 4 e 5 aparece bastante em provas.",
    },
    {
      topico: "Movimento circular",
      subassunto: "Período e frequência",
      dificuldade: 4,
      raciocinio: "Divida rpm por 60 para chegar a hertz.",
      enunciado: "Uma roda gira a 600 rpm. A frequência e o período são, nessa ordem,",
      alternativas: ["600 Hz e 0,1 s", "10 Hz e 10 s", "10 Hz e 0,1 s", "60 Hz e 0,1 s", "600 Hz e 60 s"],
      correta: 2,
      explicacao: "600 ÷ 60 = 10 Hz. Logo, T = 1 ÷ 10 = 0,1 s.",
      explicacaoErradas:
        "“600 Hz e 0,1 s” não converte. “10 Hz e 10 s” usa f como período. “60 Hz e 0,1 s” divide por 10. “600 Hz e 60 s” mantém as unidades de origem.",
      pegadinha: "Ler rpm como hertz.",
      conhecimento: "Período e frequência são inversos.",
    },
    {
      topico: "Movimento circular",
      subassunto: "Velocidade linear",
      dificuldade: 5,
      raciocinio: "Use v = 2π·f·R.",
      enunciado: "Um pneu de raio 0,30 m gira a 10 Hz sem deslizar. Usando π = 3, a velocidade do veículo é de",
      alternativas: ["3 m/s", "9 m/s", "60 m/s", "18 m/s", "200 m/s"],
      correta: 3,
      explicacao: "v = 2 · 3 · 10 · 0,30 = 18 m/s.",
      explicacaoErradas:
        "“3 m/s” multiplica só f e R. “9 m/s” esquece o 2. “60 m/s” esquece o raio. “200 m/s” divide pelo raio.",
      pegadinha: "Esquecer o 2 de 2π.",
      conhecimento: "Em uma volta, a roda avança uma circunferência.",
    },
    {
      topico: "Movimento circular",
      subassunto: "Aceleração centrípeta",
      dificuldade: 5,
      raciocinio: "Velocidade entra ao quadrado, raio entra dividindo.",
      enunciado:
        "Um veículo faz uma curva. Em outra curva, de raio duas vezes maior, ele anda com o dobro da velocidade. A aceleração centrípeta fica",
      alternativas: ["2 vezes maior", "4 vezes maior", "8 vezes maior", "igual", "pela metade"],
      correta: 0,
      explicacao: "acp = v² ÷ R. Fica 2² ÷ 2 = 2 vezes maior.",
      explicacaoErradas:
        "“4 vezes maior” ignora o raio. “8 vezes maior” multiplica pelo raio. “igual” trata a velocidade sem o quadrado. “pela metade” olha só o raio.",
      pegadinha: "Esquecer o quadrado da velocidade.",
      conhecimento: "Curva fechada e velocidade alta exigem mais aderência.",
    },
    {
      topico: "Transmissão",
      subassunto: "Polias com correia",
      dificuldade: 5,
      raciocinio: "Com correia, f·R é igual nas duas polias.",
      enunciado:
        "Uma polia de raio 10 cm gira a 300 rpm e, por correia, move outra de raio 30 cm. A segunda polia gira a",
      alternativas: ["900 rpm", "300 rpm", "30 rpm", "100 rpm", "3.000 rpm"],
      correta: 3,
      explicacao: "300 · 10 = f · 30. Logo, f = 100 rpm.",
      explicacaoErradas:
        "“900 rpm” inverte a proporção. “300 rpm” confunde correia com mesmo eixo. “30 rpm” divide por 10. “3.000 rpm” multiplica por 10.",
      pegadinha: "Achar que a polia maior gira mais rápido.",
      conhecimento: "Polia maior gira menos vezes.",
    },
  ],
};

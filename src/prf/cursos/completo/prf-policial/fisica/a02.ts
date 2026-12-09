import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-02",
  resumo: {
    ideia:
      "No MRU, a velocidade é constante e diferente de zero. O móvel anda distâncias iguais em tempos iguais, em linha reta. São 10 blocos: o que é MRU; progressivo e retrógrado; equação horária; ler e usar a equação; encontro de móveis; ultrapassagem; gráfico S × t; gráficos v × t e a × t; gráficos por trechos; leituras de prova.",
    itens: [
      {
        parte: "1. O que é MRU",
        termo: "MRU",
        faz: "Movimento Retilíneo Uniforme: trajetória em linha reta e velocidade constante (diferente de zero) o tempo todo.",
      },
      {
        termo: "Sem aceleração",
        faz: "Sem curvas, não há aceleração centrípeta. Sem mudar o valor da velocidade, não há aceleração tangencial. No MRU a aceleração é zero.",
        pista: "Centrípeta e tangencial aparecem nas aulas de MRUV e de movimento circular.",
      },
      {
        termo: "Vetor velocidade constante",
        faz: "No MRU a velocidade não muda em valor (módulo), direção nem sentido.",
      },
      {
        termo: "Média igual à instantânea",
        faz: "Como a velocidade não muda, a velocidade média é igual à instantânea em qualquer momento.",
      },
      {
        termo: "Distâncias iguais em tempos iguais",
        faz: "A marca do MRU: a cada intervalo igual de tempo, o móvel anda a mesma distância.",
        pista: "Tabela com +5 m a cada 2 s, sempre: é MRU, com v = 2,5 m/s.",
      },
      {
        termo: "Identificar pela tabela",
        faz: "Se a posição sobe (ou desce) sempre o mesmo tanto a cada intervalo igual, é MRU. Se o acréscimo muda, é movimento variado.",
      },
      {
        termo: "Deslocamento igual à distância",
        faz: "Como o móvel do MRU não volta, o módulo do deslocamento é igual à distância percorrida.",
      },
      {
        parte: "2. Progressivo e retrógrado",
        termo: "Progressivo",
        faz: "Velocidade positiva: a posição cresce.",
        pista: "Anda a favor da orientação da trajetória: S final > S inicial.",
      },
      {
        termo: "Retrógrado",
        faz: "Velocidade negativa: a posição diminui.",
        pista: "Anda contra a orientação: S final < S inicial. Ex.: veículo de ré numa pista orientada para a frente.",
      },
      {
        termo: "Sinal é convenção",
        faz: "Quem decide o que é positivo é a orientação escolhida para a trajetória. Invertendo a orientação, o progressivo vira retrógrado.",
      },
      {
        termo: "Progressivo × acelerado",
        faz: "Progressivo e retrógrado falam do sentido (sinal de v). Acelerado e retardado falam se o valor da velocidade sobe ou desce. No MRU não há acelerado nem retardado.",
      },
      {
        parte: "3. Equação horária",
        termo: "Equação horária",
        faz: "S = S0 + v·t. S0 é a posição inicial, v é a velocidade e t é o tempo.",
        pista: "S = 5 + 3t: sai da posição 5 m e anda 3 m a cada segundo.",
      },
      {
        termo: "De onde vem a fórmula",
        faz: "v = ΔS ÷ Δt ⇒ S − S0 = v·(t − t0). Com t0 = 0, fica S = S0 + v·t.",
      },
      {
        termo: "Posição inicial (S0)",
        faz: "Posição do móvel quando começa a contagem do tempo (t = 0). Não precisa ser zero.",
        pista: "Carro que começa a ser observado no km 320: S0 = 320 km.",
      },
      {
        termo: "Relógio como instante zero",
        faz: "Se a questão dá horários, escolha um deles como t = 0 e conte o tempo a partir dele.",
        pista: "Passa no km 5 às 14 h, a 40 km/h constantes. Às 14 h 45 (t = 0,75 h): S = 5 + 40·0,75 = 35 km.",
      },
      {
        termo: "Equações de exemplo",
        faz: "S = 8 + 2t (sai de 8 m, progressivo); S = 20 − 4t (sai de 20 m, retrógrado); S = 6t (sai da origem).",
      },
      {
        termo: "Contagem começando depois",
        faz: "Se o movimento começa num t0 diferente de zero, use S = S0 + v·(t − t0).",
      },
      {
        parte: "4. Ler e usar a equação",
        termo: "Termo sem t",
        faz: "É a posição inicial S0.",
      },
      {
        termo: "Número que multiplica t",
        faz: "É a velocidade, com sinal. A unidade é a dos dados (km e h dão km/h).",
      },
      {
        termo: "Exemplo de leitura",
        faz: "S = 50 + 90t (em km e h): em t = 0 o móvel está no km 50, e não na origem; a velocidade é constante, de 90 km/h; a aceleração é nula.",
        pista: "Errado dizer que a aceleração vale 90 km/h²: no MRU ela é zero.",
      },
      {
        termo: "Calcular a posição",
        faz: "Substitua o t pedido na equação.",
        pista: "S = 50 + 90t, em t = 2 h: S = 230 km.",
      },
      {
        termo: "Calcular o instante",
        faz: "Dada uma posição, iguale a equação a ela e resolva para t.",
        pista: "Quando S = 320? 50 + 90t = 320 ⇒ t = 3 h.",
      },
      {
        termo: "Posição × distância da partida",
        faz: "A posição S é medida a partir da origem. A distância até o ponto de partida é S − S0.",
        pista: "S = 230 km e saiu do km 50: está a 180 km do ponto de saída.",
      },
      {
        parte: "5. Encontro de móveis",
        termo: "Encontro",
        faz: "Escreva a equação de cada móvel e iguale as duas posições.",
        pista: "O t encontrado vale para os dois; ponha em qualquer das equações para achar o local.",
      },
      {
        termo: "Montar as equações",
        faz: "Use uma única origem e uma única orientação para os dois móveis. Quem anda contra a orientação recebe v negativa.",
      },
      {
        termo: "Exemplo de encontro",
        faz: "A está no 10 m a 4 m/s; B está no 100 m a 2 m/s, vindo no sentido contrário: 10 + 4t = 100 − 2t ⇒ t = 15 s, na posição 70 m.",
      },
      {
        termo: "Sentidos",
        faz: "Na mesma direção: mesmo sentido subtrai, sentido oposto soma.",
        pista: "Atalho: tempo de encontro = distância entre eles ÷ velocidade relativa.",
      },
      {
        termo: "Distância entre dois móveis",
        faz: "Num instante t, a distância entre eles é |SA − SB|.",
        pista: "Carro a 90 km/h e ônibus a 60 km/h saem juntos: após 2 h, 180 − 120 = 60 km de diferença.",
      },
      {
        termo: "Encontro no gráfico",
        faz: "No gráfico S × t, o encontro é o ponto onde as retas se cruzam: mesmo instante e mesma posição.",
      },
      {
        parte: "6. Ultrapassagem",
        termo: "Ultrapassagem de pontos materiais",
        faz: "Ocorre quando as posições ficam iguais: basta igualar as equações.",
      },
      {
        termo: "Ultrapassagem de corpos extensos",
        faz: "Começa quando a frente de quem passa alinha com a traseira do outro e termina quando a traseira de quem passa alinha com a frente do outro: distância relativa = soma dos comprimentos.",
      },
      {
        termo: "Velocidade relativa na ultrapassagem",
        faz: "v relativa = (comprimento 1 + comprimento 2) ÷ tempo da ultrapassagem. No mesmo sentido, v relativa = v de quem passa − v de quem é passado.",
      },
      {
        termo: "Exemplo de ultrapassagem",
        faz: "Carro de 4 m passa um caminhão de 16 m em 5 s: v relativa = 20 ÷ 5 = 4 m/s = 14,4 km/h. Se o carro vai a 100 km/h, o caminhão vai a 85,6 km/h.",
      },
      {
        termo: "Veículos iguais",
        faz: "Se os dois têm o mesmo comprimento L, a distância relativa é 2L.",
      },
      {
        termo: "Distância andada durante a ultrapassagem",
        faz: "Em relação ao solo, quem ultrapassa anda a própria velocidade × o tempo, e não só a soma dos comprimentos.",
        pista: "Carro a 25 m/s durante 5 s: 125 m de pista.",
      },
      {
        termo: "Converter antes",
        faz: "Velocidades em km/h e comprimentos em metros: passe tudo para m/s antes de calcular.",
      },
      {
        parte: "7. Gráfico S × t",
        termo: "Gráfico S × t",
        faz: "É uma reta. A inclinação dá a velocidade.",
        pista: "É reta porque a equação é do 1º grau: S = S0 + v·t.",
      },
      {
        termo: "Reta crescente",
        faz: "Movimento progressivo (v > 0).",
      },
      {
        termo: "Reta decrescente",
        faz: "Movimento retrógrado (v < 0).",
      },
      {
        termo: "Reta horizontal",
        faz: "A posição não muda: o móvel está parado (v = 0).",
      },
      {
        termo: "Onde corta o eixo S",
        faz: "O ponto em que a reta corta o eixo vertical (t = 0) é a posição inicial S0.",
      },
      {
        termo: "Inclinação é velocidade",
        faz: "v = ΔS ÷ Δt, que é numericamente a tangente do ângulo da reta com o eixo do tempo.",
        pista: "Reta que vai de 20 m (t = 0) a 80 m (t = 4 s): v = 60 ÷ 4 = 15 m/s.",
      },
      {
        termo: "Mais inclinada, mais rápida",
        faz: "Entre duas retas no mesmo gráfico, a mais inclinada (em módulo) tem a maior velocidade.",
      },
      {
        termo: "Proporção na reta",
        faz: "Numa reta que sai da origem, metade do tempo dá metade do deslocamento.",
      },
      {
        parte: "8. Gráficos v × t e a × t",
        termo: "Gráfico v × t",
        faz: "É uma reta horizontal. A área sob ela dá o deslocamento.",
        pista: "Acima do eixo do tempo: progressivo. Abaixo: retrógrado.",
      },
      {
        termo: "Reta abaixo do eixo",
        faz: "Velocidade constante e negativa: MRU retrógrado.",
      },
      {
        termo: "Área é deslocamento",
        faz: "Área do retângulo sob a reta = v × Δt = deslocamento no intervalo.",
        pista: "v = 12 m/s de 2 s a 7 s: área = 12 × 5 = 60 m.",
      },
      {
        termo: "Área abaixo do eixo",
        faz: "Área abaixo do eixo do tempo conta como deslocamento negativo (contra a orientação).",
      },
      {
        termo: "Gráfico a × t do MRU",
        faz: "A aceleração é sempre zero: a linha fica em cima do eixo do tempo.",
      },
      {
        parte: "9. Gráficos por trechos",
        termo: "Ler trecho por trecho",
        faz: "v positiva constante: S sobe em reta. v = 0: S fica horizontal (parado). v negativa constante: S desce em reta. Em todos esses trechos a aceleração é zero.",
      },
      {
        termo: "Montar a equação pelo gráfico",
        faz: "Leia S0 no eixo vertical e calcule v pela inclinação. Depois escreva S = S0 + v·t.",
        pista: "Reta de 40 m (t = 0) a 240 m (t = 10 s): v = 20 m/s, logo S = 40 + 20t.",
      },
      {
        termo: "Média no gráfico",
        faz: "Para a velocidade média, use só a posição final, a inicial e o tempo total. O que acontece no meio não muda a média.",
      },
      {
        termo: "Reta ou curva",
        faz: "Reta no gráfico S × t indica MRU. Curva indica velocidade mudando (movimento variado).",
      },
      {
        termo: "Escolher o gráfico pela história",
        faz: "“Sai a 10 km de casa e volta para casa” é uma reta decrescente que termina em S = 0. Se a volta leva 2 h em velocidade constante, em 1 h ele está na metade do caminho.",
      },
      {
        parte: "10. Leituras de prova",
        termo: "Trovão no MRU",
        faz: "Atraso = d ÷ v do som − d ÷ v da luz. Como a luz é rapidíssima, atraso ≈ d ÷ 340.",
        pista: "Atraso de 4 s: d ≈ 1.360 m.",
      },
      {
        termo: "Eco e sonar",
        faz: "O som vai e volta: a distância até o obstáculo é v × tempo total ÷ 2.",
        pista: "Eco ouvido 6 s depois, na água (cerca de 1.500 m/s): 1.500 × 6 ÷ 2 = 4.500 m.",
      },
      {
        termo: "Meta de tempo",
        faz: "Tempo que sobra = tempo da meta − tempo já gasto. Velocidade necessária = distância que falta ÷ tempo que sobra.",
        pista: "Meta de 12 km em 1 h; fez 3 km em 20 min: faltam 9 km em 40 min, ou seja, 13,5 km/h.",
      },
      {
        termo: "Quem chega primeiro",
        faz: "Na mesma distância, chega antes quem tem maior velocidade. Calcule tempo = distância ÷ velocidade de cada um.",
      },
    ],
    cuidado:
      "Sinal negativo na velocidade indica o sentido, e não que o móvel freia. No MRU a aceleração é sempre zero. E S é a posição medida da origem, e não a distância andada desde a partida.",
  },
  questoes: [
    {
      topico: "Encontro",
      subassunto: "Sentidos opostos",
      dificuldade: 5,
      raciocinio: "Iguale as posições, ache o tempo e volte a uma das equações.",
      enunciado:
        "Uma viatura parte do km 40 a 90 km/h, no sentido crescente. No mesmo instante, um caminhão parte do km 160 a 60 km/h, no sentido decrescente. Eles se cruzam no",
      alternativas: ["km 100", "km 88", "km 72", "km 400", "km 112"],
      correta: 4,
      explicacao: "40 + 90t = 160 − 60t, então t = 0,8 h. Logo, 40 + 90 · 0,8 = 112.",
      explicacaoErradas:
        "“km 100” é o ponto médio, que ignora a diferença de velocidades. “km 88” troca as velocidades. “km 72” esquece o km inicial. “km 400” subtrai as velocidades.",
      pegadinha: "Marcar o ponto médio. Quem anda mais rápido avança mais.",
      conhecimento: "Em sentidos opostos, a distância cai pela soma das velocidades.",
    },
    {
      topico: "Encontro",
      subassunto: "Alcance",
      dificuldade: 5,
      raciocinio: "Mesmo sentido: use a diferença das velocidades.",
      enunciado:
        "Um veículo em fuga, a 100 km/h, tem 2 km de vantagem sobre uma viatura a 140 km/h, no mesmo sentido. Mantidas as velocidades, a viatura o alcança em",
      alternativas: ["3 min", "5 min", "30 s", "1,2 min", "51 s"],
      correta: 0,
      explicacao: "A diferença é 40 km/h. Logo, 2 ÷ 40 = 0,05 h, que são 3 min.",
      explicacaoErradas:
        "“5 min” lê 0,05 h como 5 minutos. “30 s” soma as velocidades. “1,2 min” divide só por 100. “51 s” divide só por 140.",
      pegadinha: "Ler 0,05 h como 5 minutos. Multiplique por 60.",
      conhecimento: "Hora decimal vira minuto multiplicando por 60.",
    },
    {
      topico: "Equação horária",
      subassunto: "Classificação",
      dificuldade: 4,
      raciocinio: "Leia o sinal de v e faça S = 0.",
      enunciado: "Um móvel segue S = 20 − 5t, no SI. Esse movimento",
      alternativas: [
        "é progressivo e o móvel passa pela origem em t = 4 s",
        "é retrógrado e o móvel passa pela origem em t = 15 s",
        "é retrógrado e o móvel passa pela origem em t = 4 s",
        "é progressivo e o móvel passa pela origem em t = 15 s",
        "é variado, pois o sinal negativo indica que o móvel freia",
      ],
      correta: 2,
      explicacao: "A velocidade é −5 m/s, e isso é retrógrado. Com S = 0, t = 20 ÷ 5 = 4 s.",
      explicacaoErradas:
        "“é progressivo” ignora o sinal negativo. “t = 15 s” subtrai 5 de 20, em vez de dividir. “é variado” erra: a velocidade é constante.",
      pegadinha: "Ler o sinal negativo como freada.",
      conhecimento: "Origem é o ponto em que S = 0.",
    },
    {
      topico: "Gráficos",
      subassunto: "Área do gráfico v × t",
      dificuldade: 5,
      raciocinio: "Área acima do eixo soma. Área abaixo desconta no deslocamento.",
      enunciado:
        "Um gráfico v × t mostra 20 m/s durante 30 s e, em seguida, −10 m/s durante 10 s. O deslocamento e o espaço percorrido são, nessa ordem,",
      alternativas: ["700 m e 500 m", "500 m e 500 m", "600 m e 100 m", "500 m e 700 m", "700 m e 700 m"],
      correta: 3,
      explicacao: "Áreas: 600 m e −100 m. Deslocamento: 500 m. Espaço percorrido: 700 m.",
      explicacaoErradas:
        "“700 m e 500 m” inverte os conceitos. “500 m e 500 m” e “700 m e 700 m” tratam os dois como iguais. “600 m e 100 m” apenas lista as áreas.",
      pegadinha: "Somar as áreas sem olhar o sinal.",
      conhecimento: "Para o espaço percorrido, use as áreas sem sinal.",
    },
    {
      topico: "Gráficos",
      subassunto: "Gráfico S × t",
      dificuldade: 4,
      raciocinio: "O ponto em t = 0 dá S0. A inclinação dá v.",
      enunciado: "O gráfico S × t de um móvel é uma reta que passa por (0 s; 10 m) e (5 s; 35 m). A equação horária é",
      alternativas: ["S = 35 + 5t", "S = 10 + 5t", "S = 10 + 7t", "S = 5 + 10t", "S = 10 + 25t"],
      correta: 1,
      explicacao: "S0 = 10 m. A velocidade é (35 − 10) ÷ 5 = 5 m/s.",
      explicacaoErradas:
        "“S = 35 + 5t” usa o ponto final como início. “S = 10 + 7t” divide 35 por 5. “S = 5 + 10t” troca os valores. “S = 10 + 25t” esquece de dividir pelo tempo.",
      pegadinha: "Dividir a posição final pelo tempo, sem subtrair a inicial.",
      conhecimento: "Velocidade é a variação da posição dividida pelo tempo.",
    },
    {
      topico: "Velocidade constante",
      subassunto: "Medição entre sensores",
      dificuldade: 4,
      raciocinio: "Calcule em m/s e converta multiplicando por 3,6.",
      enunciado:
        "Dois sensores na pista, a 400 m um do outro, registram a passagem de um veículo com 16 s de diferença. A velocidade constante dele é de",
      alternativas: ["25 km/h", "6,9 km/h", "90 km/h", "0,025 km/h", "1,5 km/h"],
      correta: 2,
      explicacao: "400 ÷ 16 = 25 m/s. Logo, 25 · 3,6 = 90 km/h.",
      explicacaoErradas:
        "“25 km/h” não converte. “6,9 km/h” divide por 3,6. “0,025 km/h” divide 0,4 km por 16 s sem converter o tempo. “1,5 km/h” lê km/min como km/h.",
      pegadinha: "Trocar a operação da conversão.",
      conhecimento: "Para sair de m/s, multiplique por 3,6.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-03",
  resumo: {
    ideia:
      "No MRUV, a trajetória é reta e a aceleração é constante. A velocidade muda sempre no mesmo ritmo. São 13 blocos: o que é MRUV; aceleração; acelerado e retardado; equação da velocidade; equação da posição; exemplo completo de equação; velocidade média no MRUV; equação de Torricelli; encontro com MRUV; gráfico v × t; gráficos S × t e a × t; freada e distância de parada; leituras de prova.",
    itens: [
      {
        parte: "1. O que é MRUV",
        termo: "MRUV",
        faz: "Movimento Retilíneo Uniformemente Variado: trajetória reta e aceleração constante (diferente de zero).",
      },
      {
        termo: "Velocidade muda no mesmo ritmo",
        faz: "A cada segundo, a velocidade sobe (ou desce) sempre o mesmo valor.",
        pista: "a = 3 m/s²: 0, 3, 6, 9, 12 m/s, um valor a cada segundo.",
      },
      {
        termo: "Espaços diferentes em tempos iguais",
        faz: "No MRUV, em intervalos iguais o móvel anda distâncias cada vez maiores (se acelera) ou menores (se freia).",
      },
      {
        termo: "Freada como MRUV",
        faz: "Uma freada com desaceleração constante é MRUV. Por isso o MRUV aparece na perícia de acidentes e no cálculo da distância de parada.",
      },
      {
        termo: "Aceleração tangencial",
        faz: "A aceleração desta aula é a tangencial: muda o valor (módulo) da velocidade. Como a trajetória é reta, não há aceleração centrípeta.",
      },
      {
        parte: "2. Aceleração",
        termo: "Aceleração média",
        faz: "a = Δv ÷ Δt: quanto a velocidade muda a cada unidade de tempo.",
      },
      {
        termo: "Unidade da aceleração",
        faz: "No SI, m/s² (metro por segundo, a cada segundo). Também aparecem cm/s² e km/h².",
      },
      {
        termo: "Converter antes de calcular",
        faz: "Com velocidades em km/h, divida por 3,6 antes de achar a aceleração em m/s².",
        pista: "De 0 a 108 km/h (30 m/s) em 10 s: a = 3 m/s².",
      },
      {
        termo: "Aceleração negativa",
        faz: "De 25 m/s para 5 m/s em 4 s: a = (5 − 25) ÷ 4 = −5 m/s². A velocidade cai 5 m/s a cada segundo.",
      },
      {
        termo: "Intervalo longo",
        faz: "Se o tempo é de horas, a aceleração média sai minúscula (milésimos de m/s²). Acelerações de veículos costumam ser medidas em segundos.",
      },
      {
        termo: "Sinal da aceleração",
        faz: "a > 0: o valor algébrico de v sobe. a < 0: o valor algébrico de v desce. Se o móvel ganha ou perde rapidez depende também do sinal de v.",
      },
      {
        parte: "3. Acelerado e retardado",
        termo: "Acelerado",
        faz: "Velocidade e aceleração têm o mesmo sinal.",
        pista: "O módulo da velocidade aumenta.",
      },
      {
        termo: "Retardado",
        faz: "Velocidade e aceleração têm sinais opostos.",
        pista: "O módulo da velocidade diminui.",
      },
      {
        termo: "Quatro combinações",
        faz: "v+ e a+: progressivo acelerado. v− e a−: retrógrado acelerado. v+ e a−: progressivo retardado. v− e a+: retrógrado retardado.",
      },
      {
        termo: "Pegadinha do sinal",
        faz: "Aceleração positiva NÃO quer dizer movimento acelerado. Quem decide é a comparação entre os sinais de v e de a.",
      },
      {
        termo: "Classificar num instante",
        faz: "Calcule v naquele instante e compare o sinal com o de a.",
        pista: "v = −6 + 2t, em t = 5 s: v = 4 (positiva) e a = 2 (positiva): acelerado.",
      },
      {
        parte: "4. Equação da velocidade",
        termo: "Velocidade",
        faz: "v = v0 + a·t.",
        pista: "v0 é a velocidade em t = 0 e a é a aceleração.",
      },
      {
        termo: "De onde vem a equação",
        faz: "a = (v − v0) ÷ (t − t0). Com t0 = 0: v = v0 + a·t. É do 1º grau no tempo, parecida com S = S0 + v·t do MRU.",
      },
      {
        termo: "Exemplos da equação da velocidade",
        faz: "v = 4 + 2t (v0 = 4, a = 2); v = 10 − 3t (v0 = 10, a = −3); v = −5t (sai do repouso, a = −5).",
      },
      {
        termo: "Calcular v num instante",
        faz: "Substitua o t pedido.",
        pista: "v = 10 − 3t: em t = 2 s, v = 4 m/s; em t = 6 s, v = −8 m/s (já inverteu o sentido).",
      },
      {
        termo: "Instante de parada",
        faz: "Faça v = 0 na equação da velocidade e resolva para t.",
        pista: "v = 12 − 4t = 0 ⇒ t = 3 s.",
      },
      {
        termo: "Inversão de sentido",
        faz: "O móvel só inverte o sentido depois de parar (v = 0). O instante em que v = 0 é o instante da inversão.",
      },
      {
        parte: "5. Equação da posição",
        termo: "Posição",
        faz: "S = S0 + v0·t + a·t²/2.",
        pista: "O número na frente de t² é a metade da aceleração.",
      },
      {
        termo: "Equação do 2º grau",
        faz: "No MRUV, a posição é uma função do 2º grau do tempo.",
      },
      {
        termo: "Ler os coeficientes",
        faz: "O termo solto é S0; o número que multiplica t é v0; o número que multiplica t² é a metade de a (para achar a, dobre).",
      },
      {
        termo: "Exemplos de leitura",
        faz: "S = 6 + 4t + 3t² ⇒ S0 = 6 m, v0 = 4 m/s, a = 6 m/s². S = 5t − t² ⇒ S0 = 0, v0 = 5 m/s, a = −2 m/s².",
      },
      {
        termo: "Da posição para a velocidade",
        faz: "Leia v0 e a na equação da posição e monte v = v0 + a·t.",
        pista: "S = 15 + 2t + t² ⇒ v = 2 + 2t.",
      },
      {
        termo: "De onde vem a equação da posição",
        faz: "A área do trapézio sob o gráfico v × t, (v + v0)·t ÷ 2, dá ΔS. Trocando v por v0 + a·t, sai S = S0 + v0·t + a·t²/2.",
      },
      {
        parte: "6. Exemplo completo de equação",
        termo: "Passo 1: coeficientes",
        faz: "S = 20 − 6t + 3t² (SI): S0 = 20 m, v0 = −6 m/s, a = 6 m/s².",
      },
      {
        termo: "Passo 2: velocidade",
        faz: "v = −6 + 6t.",
      },
      {
        termo: "Passo 3: inversão",
        faz: "v = 0 ⇒ t = 1 s. Antes de 1 s o móvel é retrógrado e retardado; depois, progressivo e acelerado.",
      },
      {
        termo: "Passo 4: posição num instante",
        faz: "Em t = 4 s: S = 20 − 24 + 48 = 44 m.",
      },
      {
        termo: "Posição máxima ou mínima",
        faz: "Fica no vértice da parábola, no instante em que v = 0. Calcule S nesse instante (é o “y do vértice” da Matemática).",
        pista: "S = 3 + 4t − t²: v = 4 − 2t = 0 em t = 2 s; S máxima = 3 + 8 − 4 = 7 m.",
      },
      {
        termo: "Posição máxima × afastamento",
        faz: "No exemplo, 7 m é a posição máxima. O quanto ele se afastou do ponto de partida é 7 − 3 = 4 m. Não confunda os dois.",
      },
      {
        parte: "7. Velocidade média no MRUV",
        termo: "Média das velocidades",
        faz: "Só no MRUV: Vm = (v inicial + v final) ÷ 2.",
      },
      {
        termo: "Deslocamento pela média",
        faz: "ΔS = Vm × Δt = (v0 + v) ÷ 2 × Δt. Atalho quando se sabem o tempo e as duas velocidades.",
        pista: "De 8 m/s para 20 m/s em 6 s: Vm = 14 m/s e ΔS = 84 m.",
      },
      {
        termo: "Só vale no MRUV",
        faz: "Se a aceleração não for constante, ou houver trechos diferentes, volte para distância total ÷ tempo total.",
      },
      {
        termo: "Partida do repouso",
        faz: "Saindo do repouso até a velocidade v, a média é v ÷ 2. Daí, d = (v ÷ 2)·t e t = 2d ÷ v.",
      },
      {
        parte: "8. Equação de Torricelli",
        termo: "Torricelli",
        faz: "v² = v0² + 2·a·ΔS. Serve quando o tempo não aparece.",
        pista: "Freadas e arrancadas em que só se conhecem as velocidades e a distância.",
      },
      {
        termo: "Sinal na freada",
        faz: "Na freada, a entra negativa: v² = v0² − 2·|a|·ΔS.",
      },
      {
        termo: "Distância até parar",
        faz: "Com v final = 0: d = v0² ÷ (2·|a|).",
        pista: "30 m/s e desaceleração de 5 m/s²: d = 900 ÷ 10 = 90 m.",
      },
      {
        termo: "Velocidade pela marca de frenagem",
        faz: "Com o comprimento da marca no asfalto e a desaceleração, a perícia estima a velocidade antes da freada: v0 = √(2·|a|·d).",
        pista: "Marca de 40 m com 5 m/s²: v0 = √400 = 20 m/s = 72 km/h.",
      },
      {
        termo: "Arrancada com distância",
        faz: "Saindo do repouso: v² = 2·a·d.",
        pista: "a = 2 m/s² ao longo de 100 m: v = 20 m/s.",
      },
      {
        termo: "Tempo depois de Torricelli",
        faz: "Achada a aceleração, use v = v0 + a·t para o tempo, ou t = 2d ÷ (v0 + v).",
      },
      {
        parte: "9. Encontro com MRUV",
        termo: "Igualar as posições no MRUV",
        faz: "Monte S de cada móvel (MRU ou MRUV) e iguale. Costuma sair uma equação do 2º grau.",
      },
      {
        termo: "Duas raízes",
        faz: "Se der t = 0 e outro valor, o t = 0 é a saída juntos; o encontro procurado é o outro.",
      },
      {
        termo: "Carro parado e caminhão passando",
        faz: "Carro sai do repouso com a = 4 m/s² no momento em que um caminhão passa a 12 m/s: 2t² = 12t ⇒ t = 6 s, na posição 72 m.",
      },
      {
        termo: "Sem encontro",
        faz: "Se a equação não tiver raiz positiva (Δ < 0), os móveis não se encontram.",
      },
      {
        termo: "Velocidades iguais não é encontro",
        faz: "No instante em que as velocidades ficam iguais, a distância entre os dois é a maior (ou a menor), e não o encontro.",
        pista: "No exemplo do caminhão, em t = 3 s os dois estão a 12 m/s e o caminhão está 18 m à frente.",
      },
      {
        parte: "10. Gráfico v × t",
        termo: "Gráfico v × t",
        faz: "É uma reta inclinada. A inclinação dá a aceleração e a área dá o deslocamento.",
        pista: "É reta porque v = v0 + a·t é do 1º grau.",
      },
      {
        termo: "Inclinação é aceleração",
        faz: "a é a tangente do ângulo da reta com o eixo do tempo. Reta subindo: a > 0. Reta descendo: a < 0.",
      },
      {
        termo: "Onde corta o eixo v",
        faz: "O ponto em t = 0 é a velocidade inicial v0.",
      },
      {
        termo: "Área com sinal",
        faz: "Área acima do eixo do tempo: deslocamento positivo. Abaixo: deslocamento negativo (movimento contra a orientação).",
      },
      {
        termo: "Área em qualquer v × t",
        faz: "A regra da área vale para todo gráfico v × t, e não só para retas.",
      },
      {
        termo: "Trapézio de várias fases",
        faz: "Acelerar, seguir constante e frear formam um trapézio. Área = (base maior + base menor) × altura ÷ 2 = distância total.",
        pista: "Sobe a 20 m/s em 8 s, segue 50 s, freia em 4 s: área = (62 + 50) × 20 ÷ 2 = 1.120 m.",
      },
      {
        termo: "Trecho por trecho no v × t",
        faz: "Reta horizontal: MRU. Reta inclinada: MRUV. Linha em cima do eixo: parado.",
      },
      {
        termo: "Reta inclinada é aceleração constante",
        faz: "Velocidade subindo em linha reta quer dizer aceleração constante, e não “aceleração aumentando”.",
      },
      {
        parte: "11. Gráficos S × t e a × t",
        termo: "Gráfico S × t",
        faz: "É uma parábola.",
        pista: "A posição é do 2º grau no tempo.",
      },
      {
        termo: "Concavidade",
        faz: "a > 0: parábola com a boca para cima. a < 0: boca para baixo.",
      },
      {
        termo: "Vértice",
        faz: "No vértice a velocidade é zero: é o instante da inversão de sentido. Sem vértice no trecho, não houve inversão.",
      },
      {
        termo: "Inclinação da tangente",
        faz: "A velocidade em cada instante é a inclinação da reta que toca a curva naquele ponto. Ela muda de instante para instante.",
      },
      {
        termo: "Montar a equação pelo S × t",
        faz: "Leia S0 onde a curva corta o eixo S. Use o vértice (v = 0) e mais um ponto conhecido para achar v0 e a.",
      },
      {
        termo: "Gráfico a × t",
        faz: "Reta horizontal (aceleração constante). Acima do eixo: a > 0. Abaixo: a < 0.",
      },
      {
        termo: "Área do a × t",
        faz: "A área sob o gráfico a × t dá a variação de velocidade (Δv).",
        pista: "a = 3 m/s² durante 4 s: Δv = 12 m/s.",
      },
      {
        termo: "Trio de gráficos do MRUV",
        faz: "Parábola no S × t, reta inclinada no v × t e reta horizontal no a × t descrevem o mesmo MRUV.",
      },
      {
        parte: "12. Freada e distância de parada",
        termo: "Distância de reação",
        faz: "Distância andada entre perceber o perigo e pisar no freio. A velocidade ainda é constante: d reação = v × tempo de reação.",
      },
      {
        termo: "Tempo de reação",
        faz: "Conta da percepção do perigo até a ação no freio. É quase o mesmo em qualquer velocidade.",
        pista: "Faróis acesos de dia ajudam o veículo a ser visto, mas não mudam o tempo de reação de quem já percebeu o perigo.",
      },
      {
        termo: "Distância de frenagem",
        faz: "Distância do pisar no freio até parar: v0² ÷ (2·|a|), por Torricelli.",
      },
      {
        termo: "Parada total",
        faz: "Tempo de reação em velocidade constante mais a distância de frenagem.",
        pista: "Distância de parada = distância de reação + distância de frenagem.",
      },
      {
        termo: "Reação cresce com a velocidade",
        faz: "Mesmo com o tempo de reação igual, quem anda mais rápido percorre mais metros enquanto reage.",
        pista: "1 s a 20 m/s = 20 m; a 30 m/s = 30 m.",
      },
      {
        termo: "Velocidade ao quadrado",
        faz: "Dobrar a velocidade multiplica a frenagem por 4; triplicar multiplica por 9. Já a distância de reação só dobra ou triplica.",
      },
      {
        termo: "Gráfico v × t da parada",
        faz: "Trecho horizontal (reação) seguido de uma reta descendo até zero (frenagem).",
      },
      {
        termo: "Distância segura",
        faz: "Espaço mantido até o veículo da frente para dar tempo de reagir e frear sem colidir (direção defensiva).",
      },
      {
        parte: "13. Leituras de prova",
        termo: "Semáforo amarelo",
        faz: "Para cruzar a distância d em t segundos acelerando: d = v0·t + a·t²/2 dá a aceleração mínima. Depois, v = v0 + a·t dá a velocidade ao cruzar.",
        pista: "A 12 m/s, faltam 48 m e restam 3 s: 48 = 36 + 4,5a ⇒ a ≈ 2,7 m/s²; cruza a cerca de 20 m/s (72 km/h).",
      },
      {
        termo: "Excesso de velocidade (CTB, art. 218)",
        faz: "Acima do limite em até 20%: infração média. Em mais de 20% até 50%: grave. Em mais de 50%: gravíssima, com multa multiplicada por 3 e suspensão do direito de dirigir.",
        pista: "Via de 60 km/h: acima de 90 km/h já passa de 50%.",
      },
      {
        termo: "Radar em dois pontos (MRUV)",
        faz: "Com as velocidades nos dois pontos e o tempo entre eles: d = (v1 + v2) ÷ 2 × t.",
        pista: "8 m/s e 22 m/s, 6 s depois: d = 15 × 6 = 90 m.",
      },
      {
        termo: "Teste de arrancada",
        faz: "Do repouso até v em t segundos: a = v ÷ t; Vm = v ÷ 2; d = Vm × t.",
      },
      {
        termo: "Ultrapassagem acelerando",
        faz: "Quem ultrapassa acelerando faz MRUV, e não MRU. Use S = S0 + v0·t + a·t²/2, no referencial do solo ou com velocidades relativas.",
      },
    ],
    cuidado:
      "A distância de frenagem cresce com o quadrado da velocidade. Dobrou a velocidade, a distância fica quatro vezes maior. E aceleração positiva não quer dizer movimento acelerado: compare os sinais de v e de a.",
  },
  questoes: [
    {
      topico: "Torricelli",
      subassunto: "Distância de frenagem",
      dificuldade: 5,
      raciocinio: "Sem tempo no enunciado: Torricelli, com a velocidade em m/s.",
      enunciado: "Um veículo a 72 km/h freia com desaceleração constante de 5 m/s² até parar. A distância de frenagem é de",
      alternativas: ["80 m", "4 m", "518 m", "20 m", "40 m"],
      correta: 4,
      explicacao: "72 km/h são 20 m/s. Com v = 0: 0 = 400 − 10·ΔS. Logo, ΔS = 40 m.",
      explicacaoErradas:
        "“80 m” esquece o 2 da fórmula. “4 m” divide 20 por 5, que dá o tempo em segundos. “518 m” usa 72 sem converter. “20 m” repete o valor da velocidade em m/s.",
      pegadinha: "Usar km/h em uma fórmula com aceleração em m/s².",
      conhecimento: "Converta sempre antes de usar Torricelli.",
    },
    {
      topico: "Torricelli",
      subassunto: "Velocidade dobrada",
      dificuldade: 5,
      raciocinio: "A distância é proporcional ao quadrado da velocidade.",
      enunciado:
        "A 60 km/h, um veículo para em 20 m. Com a mesma desaceleração, a 120 km/h a distância de frenagem será de",
      alternativas: ["80 m", "20 m", "160 m", "40 m", "60 m"],
      correta: 0,
      explicacao: "Velocidade 2 vezes maior gera distância 2² = 4 vezes maior. Logo, 80 m.",
      explicacaoErradas:
        "“40 m” supõe relação direta. “20 m” ignora a velocidade. “160 m” usa 2³. “60 m” soma a velocidade à distância.",
      pegadinha: "Dobrar a distância quando a velocidade dobra.",
      conhecimento: "É por isso que o excesso de velocidade pesa tanto na frenagem.",
    },
    {
      topico: "Classificação",
      subassunto: "Acelerado e retardado",
      dificuldade: 4,
      raciocinio: "Calcule v naquele instante e compare os sinais.",
      enunciado: "Um móvel segue v = 30 − 6t, no SI. No instante t = 7 s, o movimento é",
      alternativas: [
        "progressivo e retardado, pois a velocidade ainda é positiva",
        "retrógrado e acelerado, pois v e a têm o mesmo sinal",
        "progressivo e acelerado, pois o tempo segue aumentando",
        "retrógrado e retardado, pois a aceleração é negativa",
        "uniforme, pois a aceleração tem valor constante",
      ],
      correta: 1,
      explicacao: "v = 30 − 42 = −12 m/s, e a = −6 m/s². Os sinais são iguais.",
      explicacaoErradas:
        "“progressivo e retardado” vale antes de t = 5 s. “progressivo e acelerado” ignora o sinal de v. “retrógrado e retardado” olha só o sinal de a. “uniforme” exigiria aceleração nula.",
      pegadinha: "Olhar só o sinal da aceleração.",
      conhecimento: "Em t = 5 s, o móvel para e muda de sentido.",
    },
    {
      topico: "Gráficos",
      subassunto: "Área e inclinação",
      dificuldade: 5,
      raciocinio: "A área é um trapézio, e a inclinação é Δv ÷ Δt.",
      enunciado:
        "Em um gráfico v × t, a velocidade sobe em linha reta de 10 m/s para 30 m/s em 8 s. O deslocamento e a aceleração são, nessa ordem,",
      alternativas: [
        "240 m e 2,5 m/s²",
        "160 m e 2,5 m/s²",
        "80 m e 2,5 m/s²",
        "160 m e 3,75 m/s²",
        "240 m e 3,75 m/s²",
      ],
      correta: 1,
      explicacao: "Área: (10 + 30) ÷ 2 · 8 = 160 m. Aceleração: 20 ÷ 8 = 2,5 m/s².",
      explicacaoErradas:
        "“240 m” usa 30 · 8, como se a velocidade fosse sempre 30 m/s. “80 m” usa 10 · 8. “3,75 m/s²” divide 30 por 8, sem subtrair a velocidade inicial.",
      pegadinha: "Calcular um retângulo no lugar do trapézio.",
      conhecimento: "No MRUV, a velocidade média é a média das velocidades inicial e final.",
    },
    {
      topico: "Parada total",
      subassunto: "Tempo de reação",
      dificuldade: 5,
      raciocinio: "Some o trecho sem freio ao trecho de frenagem.",
      enunciado:
        "A 90 km/h, um condutor leva 1 s para reagir e então freia a 5 m/s². A distância total até parar é de",
      alternativas: ["87,5 m", "62,5 m", "150 m", "125 m", "37,5 m"],
      correta: 0,
      explicacao: "90 km/h são 25 m/s. Reação: 25 m. Frenagem: 625 ÷ 10 = 62,5 m. Total: 87,5 m.",
      explicacaoErradas:
        "“62,5 m” ignora a reação. “150 m” soma a reação a uma frenagem sem o 2. “125 m” esquece o 2 e a reação. “37,5 m” subtrai a reação.",
      pegadinha: "Esquecer que o veículo anda enquanto o condutor reage.",
      conhecimento: "Durante a reação, a velocidade é constante.",
    },
    {
      topico: "Função horária",
      subassunto: "Leitura dos coeficientes",
      dificuldade: 4,
      raciocinio: "O número junto de t² é a metade da aceleração.",
      enunciado: "Um móvel segue S = 5 + 10t + 2t², no SI. A velocidade inicial e a aceleração são, nessa ordem,",
      alternativas: ["10 m/s e 2 m/s²", "5 m/s e 10 m/s²", "2 m/s e 10 m/s²", "5 m/s e 4 m/s²", "10 m/s e 4 m/s²"],
      correta: 4,
      explicacao: "v0 = 10 m/s. Como a/2 = 2, a = 4 m/s².",
      explicacaoErradas:
        "“10 m/s e 2 m/s²” esquece a metade. “5 m/s e 10 m/s²” lê a posição como velocidade. “2 m/s e 10 m/s²” troca os valores. “5 m/s e 4 m/s²” erra a velocidade inicial.",
      pegadinha: "Ler o 2 de t² como a aceleração.",
      conhecimento: "O termo independente é a posição inicial.",
    },
  ],
};

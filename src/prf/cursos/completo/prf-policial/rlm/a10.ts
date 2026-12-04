import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-10",
  resumo: {
    ideia:
      "Função do 1º grau (ou afim) é f(x) = ax + b, com a ≠ 0. O gráfico é uma reta: o a diz a inclinação, e o b diz onde ela corta o eixo y. A aula ensina a achar a lei pela reta ou por dois pontos, a raiz, o sinal e a resolver problemas com parte fixa e parte variável. São 9 blocos: o que é a função do 1º grau; domínio e imagem; coeficientes; gráfico; classificação; duas retas; raiz e estudo do sinal; função e PA; problemas do 1º grau.",
    itens: [
      {
        parte: "1. O que é a função do 1º grau",
        termo: "Função do 1º grau",
        faz: "Lei f(x) = ax + b, com a e b números reais e a ≠ 0. É do 1º grau porque o maior expoente do x é 1. Para cada x, a lei dá um único y.",
        pista: "Também se chama função afim.",
      },
      {
        termo: "Quem é o a e quem é o b",
        faz: "O a é o número que multiplica o x; o b é o número sozinho, mesmo que venha na frente. f(x) = 7 + 2x: a = 2 e b = 7. y = 5x: a = 5 e b = 0. f(x) = −1 − 4x: a = −4 e b = −1.",
        pista: "O sinal vai junto com o número: em −4x, o a é −4.",
      },
      {
        termo: "Equação geral da reta",
        faz: "Às vezes a função vem “desarrumada”, como 6x + 2y − 4 = 0. Isole o y: 2y = −6x + 4 ⇒ y = −3x + 2. Agora dá para ler: a = −3 e b = 2.",
      },
      {
        termo: "Achar x pela imagem",
        faz: "Para achar f(4), troque x por 4. Para achar o x que dá certo valor, iguale e resolva. f(x) = 3x − 2: f(4) = 10. Se f(x) = 13, então 3x − 2 = 13 ⇒ x = 5.",
      },
      {
        parte: "2. Domínio e imagem",
        termo: "Domínio e imagem",
        faz: "Sem restrição no enunciado, os dois são todos os reais. O x pode ser qualquer número, e a reta sobe (ou desce) sem parar, então o y também alcança qualquer valor.",
      },
      {
        termo: "Domínio limitado pelo problema",
        faz: "Em problema real, o próprio enunciado corta o domínio: quilômetros, horas e quantidades não são negativos. Às vezes a fórmula vale só numa faixa, como q(p) = 2.000 − 2p para 200 < p < 800. Aí q(300) = 1.400, mas fora da faixa a fórmula não vale.",
        pista: "Receita = preço × quantidade. Se a quantidade cai com o preço, a receita vira uma conta do 2º grau (próxima aula).",
      },
      {
        parte: "3. Coeficientes",
        termo: "Coeficiente angular (a)",
        faz: "Quanto y muda quando x sobe 1. a = (y₂ − y₁) ÷ (x₂ − x₁), ou seja, variação de y ÷ variação de x (Δy/Δx). Também se chama declividade, inclinação ou taxa de variação.",
        pista: "O a nunca é zero na função do 1º grau.",
      },
      {
        termo: "Coeficiente linear (b)",
        faz: "É f(0): o ponto em que a reta corta o eixo y. Para achá-lo, faça x = 0. Pode ser positivo, negativo ou zero.",
        pista: "y = −3x + 2 corta o eixo y no ponto (0, 2).",
      },
      {
        termo: "Coeficiente angular por dois pontos",
        faz: "A reta passa por (1, 5) e (3, 11). O y subiu 6 enquanto o x subiu 2: a = 6 ÷ 2 = 3.",
        pista: "Se os dois pontos têm o mesmo y, como (−1, 3) e (−2, 3), a = 0: a reta é horizontal.",
      },
      {
        termo: "Lei de formação por dois pontos",
        faz: "Ache o a e depois troque um dos pontos na lei para achar o b. Com a = 3 e o ponto (1, 5): 5 = 3 · 1 + b ⇒ b = 2. Lei: f(x) = 3x + 2.",
        pista: "Confira com o outro ponto: f(3) = 9 + 2 = 11.",
      },
      {
        termo: "Ler a e b no gráfico",
        faz: "Reta subindo: a > 0. Descendo: a < 0. Corta o eixo y acima da origem: b > 0. Abaixo: b < 0. Passa pela origem: b = 0.",
      },
      {
        parte: "4. Gráfico",
        termo: "Gráfico é uma reta",
        faz: "Todo gráfico de função do 1º grau é uma reta inclinada em relação ao eixo x. Nunca é vertical nem horizontal.",
      },
      {
        termo: "Dois pontos bastam",
        faz: "Para desenhar, ache dois pontos e ligue. O mais fácil: x = 0 e y = 0. Em y = −3x + 9: x = 0 dá y = 9, ponto (0, 9); y = 0 dá x = 3, ponto (3, 0).",
      },
      {
        termo: "Interseções com os eixos",
        faz: "A reta corta o eixo x na raiz, ponto (−b/a, 0), e o eixo y no b, ponto (0, b). Toda função do 1º grau tem uma única raiz.",
      },
      {
        parte: "5. Classificação",
        termo: "Crescente ou decrescente",
        faz: "a > 0: crescente (x aumenta, y aumenta). a < 0: decrescente (x aumenta, y diminui).",
        pista: "f(x) = 10 − x é decrescente: o a é −1, mesmo vindo depois do 10.",
      },
      {
        termo: "Função afim",
        faz: "É o nome geral: f(x) = ax + b, com a ≠ 0 e qualquer b. A linear e a identidade são casos especiais dela.",
      },
      {
        termo: "Função linear",
        faz: "Caso em que b = 0: f(x) = ax. Só aí x e y são diretamente proporcionais, e a reta passa pela origem.",
        pista: "“Para cada R$ 1 investido, economizam-se R$ 3”: E = 3x. É linear, porque não há parte fixa.",
      },
      {
        termo: "Função identidade",
        faz: "f(x) = x: a = 1 e b = 0. Cada x vai para ele mesmo, então domínio e imagem são iguais. A reta corta ao meio o 1º e o 3º quadrantes.",
        pista: "É um caso especial da linear. Alguns materiais separam: linear com a ≠ 1; identidade com a = 1.",
      },
      {
        termo: "Função constante (a = 0)",
        faz: "f(x) = 4: todo x dá 4. O gráfico é uma reta horizontal (paralela ao eixo x). Não é do 1º grau, porque a função do 1º grau exige a ≠ 0, mas costuma ser estudada junto.",
      },
      {
        parte: "6. Duas retas",
        termo: "Retas paralelas",
        faz: "Mesmo a e b diferentes: mesma inclinação, nunca se cruzam. y = 2x + 1 e y = 2x − 5 são paralelas.",
      },
      {
        termo: "Retas concorrentes",
        faz: "Coeficientes angulares diferentes: as retas se cruzam em um único ponto.",
      },
      {
        termo: "Retas perpendiculares",
        faz: "Concorrentes que se cruzam em ângulo reto. O a de uma é o oposto do inverso da outra: a₁ · a₂ = −1. y = 2x e y = −x/2 + 3: 2 · (−1/2) = −1.",
      },
      {
        termo: "Ponto de encontro de duas retas",
        faz: "Iguale as duas leis. y = 2x + 1 e y = −x + 7: 2x + 1 = −x + 7 ⇒ 3x = 6 ⇒ x = 2. Trocando, y = 5. As retas se cruzam em (2, 5).",
        pista: "Confira na outra lei: −2 + 7 = 5.",
      },
      {
        parte: "7. Raiz e estudo do sinal",
        termo: "Raiz",
        faz: "Valor de x que zera a função: x = −b ÷ a. Ou iguale f(x) a zero e resolva. f(x) = 4x − 10: 4x = 10 ⇒ x = 2,5.",
        pista: "Raiz e zero da função são a mesma coisa.",
      },
      {
        termo: "Estudo do sinal",
        faz: "À direita da raiz, f tem o sinal de a. À esquerda, o sinal contrário. Na raiz, f vale zero.",
      },
      {
        termo: "Sinal com a positivo",
        faz: "f(x) = 2x − 8: raiz 4. Para x < 4, f é negativa (f(0) = −8). Para x > 4, f é positiva (f(5) = 2).",
      },
      {
        termo: "Sinal com a negativo",
        faz: "f(x) = −3x + 6: raiz 2. Para x < 2, f é positiva (f(0) = 6). Para x > 2, f é negativa (f(3) = −3).",
        pista: "Na dúvida, teste um número de cada lado da raiz.",
      },
      {
        parte: "8. Função e PA",
        termo: "Ligação com a PA",
        faz: "f(1), f(2), f(3)... formam uma progressão aritmética de razão a. f(x) = 3x + 2: 5, 8, 11, 14... A cada passo, soma 3.",
      },
      {
        termo: "Ano zero",
        faz: "Quando o tempo é contado a partir de um ano inicial, ele é t = 0. Frota V(t) = 40t + 300: no ano inicial, 300 veículos; três anos depois (t = 3), 420.",
        pista: "Se a fórmula vier como 4P = t + 12, isole primeiro: P = (t + 12) ÷ 4. Em t = 0, P = 3.",
      },
      {
        parte: "9. Problemas do 1º grau",
        termo: "Problemas de custo",
        faz: "A taxa fixa é o b, e o valor por unidade é o a.",
      },
      {
        termo: "Parte fixa e parte variável",
        faz: "Táxi com R$ 6 de saída e R$ 2,50 por km: P(x) = 6 + 2,5x. Uma corrida de R$ 41: 2,5x = 35 ⇒ x = 14 km.",
      },
      {
        termo: "Comparar dois planos",
        faz: "Plano A: R$ 20 + R$ 0,50 por unidade. Plano B: R$ 12 + R$ 0,90. Iguale: 20 + 0,5x = 12 + 0,9x ⇒ 8 = 0,4x ⇒ x = 20. Com 20 unidades, tanto faz (R$ 30 nos dois).",
        pista: "Abaixo de 20, vence o de menor parte fixa (B). Acima de 20, vence o de menor valor por unidade (A).",
      },
      {
        termo: "Custo, receita e lucro",
        faz: "Custo C = 1.200 + 18x; cada peça vendida a R$ 30 dá receita R = 30x. Lucro = receita − custo = 12x − 1.200. Sem lucro nem prejuízo: 12x = 1.200 ⇒ x = 100 peças.",
        pista: "Lucro de R$ 1.200 pede 200 peças; o dobro (R$ 2.400) pede 300, e não 400. Dobrar o lucro não é dobrar a produção.",
      },
      {
        termo: "Parte fixa quebra a proporção",
        faz: "Água por dia: 400 mL fixos + 35 mL por kg. Com 60 kg: 400 + 2.100 = 2.500 mL. Com 120 kg: 400 + 4.200 = 4.600 mL, e não o dobro (5.000).",
      },
    ],
    cuidado:
      "Não use regra de três em função com b diferente de zero: a parte fixa quebra a proporção. No estudo do sinal, olhe o a: com a negativo, a função é positiva antes da raiz e negativa depois. E reta horizontal (a = 0) não é função do 1º grau.",
  },
  questoes: [
    {
      topico: "Função do 1º grau",
      subassunto: "Lei da função a partir de dois pontos",
      dificuldade: 5,
      raciocinio: "Calcular a, depois b, depois zerar a função.",
      enunciado:
        "O gráfico de uma função do 1º grau passa pelos pontos (1, 5) e (3, 11). A raiz dessa função é",
      alternativas: ["−2", "−2/3", "2/3", "−3/2", "3/2"],
      correta: 1,
      explicacao:
        "a = (11 − 5) ÷ (3 − 1) = 3. Com o ponto (1, 5): 5 = 3 + b, então b = 2. A raiz vem de 3x + 2 = 0: x = −2/3.",
      explicacaoErradas:
        "“2/3” troca o sinal. “−3/2” e “3/2” invertem a fração. “−2” usa só o b, com o sinal trocado.",
      pegadinha:
        "Fazer b ÷ a sem o sinal. A raiz é −b ÷ a.",
      conhecimento: "Raiz da função afim: x = −b ÷ a.",
    },
    {
      topico: "Função do 1º grau",
      subassunto: "Taxa fixa e valor por unidade",
      dificuldade: 4,
      raciocinio: "Tirar a taxa fixa do total e dividir pelo valor por quilômetro.",
      enunciado:
        "Um guincho cobra taxa fixa de R$ 80,00 mais R$ 6,50 por quilômetro. Um serviço custou R$ 275,00. A distância percorrida, em km, foi de",
      alternativas: ["30", "42,3", "54,6", "12,3", "195"],
      correta: 0,
      explicacao: "80 + 6,5x = 275. Logo, 6,5x = 195 e x = 30 km.",
      explicacaoErradas:
        "“42,3” divide o total sem tirar a taxa. “54,6” soma a taxa em vez de tirar. “12,3” divide a taxa por 6,50. “195” é o valor pago pelos quilômetros, e não a distância.",
      pegadinha:
        "Dividir o total direto. A taxa fixa não depende dos quilômetros.",
      conhecimento: "Custo = parte fixa + valor unitário × quantidade.",
    },
    {
      topico: "Crescimento e decrescimento",
      subassunto: "Coeficiente com parâmetro",
      dificuldade: 5,
      raciocinio: "O coeficiente de x tem de ser negativo.",
      enunciado: "A função f(x) = (3 − 2k)x + 5 é decrescente para",
      alternativas: ["k < 3/2", "k > 2/3", "k < −3/2", "k = 3/2", "k > 3/2"],
      correta: 4,
      explicacao: "Decrescente exige 3 − 2k < 0. Logo, −2k < −3 e k > 3/2.",
      explicacaoErradas:
        "“k < 3/2” deixa o coeficiente positivo: a função cresce. “k > 2/3” inverte a fração. “k < −3/2” troca o sinal do 3/2. “k = 3/2” zera o coeficiente, e a função fica constante.",
      pegadinha:
        "Esquecer de inverter o sinal da desigualdade ao dividir por −2.",
      conhecimento: "Multiplicar ou dividir uma desigualdade por número negativo inverte o sinal.",
    },
    {
      topico: "Função do 1º grau",
      subassunto: "Ponto em que duas retas se encontram",
      dificuldade: 5,
      raciocinio: "Igualar as duas funções, achar x e calcular o valor.",
      enunciado:
        "Duas locadoras cobram: a primeira, R$ 50,00 mais R$ 2,00 por km; a segunda, R$ 20,00 mais R$ 3,50 por km. Na quilometragem em que as duas cobram o mesmo, o valor pago é de",
      alternativas: ["R$ 20,00", "R$ 90,00", "R$ 40,00", "R$ 70,00", "R$ 120,00"],
      correta: 1,
      explicacao: "50 + 2x = 20 + 3,5x dá 30 = 1,5x e x = 20 km. Valor: 50 + 2 · 20 = R$ 90,00.",
      explicacaoErradas:
        "“R$ 20,00” é a quilometragem, e não o valor. “R$ 40,00” e “R$ 70,00” esquecem as taxas fixas. “R$ 120,00” soma a taxa da primeira ao preço por km da segunda.",
      pegadinha:
        "Parar em x = 20. O enunciado pede o valor pago, e não a distância.",
      conhecimento: "O encontro de duas retas é a solução do sistema formado por elas.",
    },
    {
      topico: "Estudo do sinal",
      subassunto: "Coeficiente negativo",
      dificuldade: 4,
      raciocinio: "Montar a inequação e dividir por um número negativo.",
      enunciado: "A função f(x) = 8 − 2x é positiva para",
      alternativas: ["x < 4", "x > 4", "x < −4", "x > −4", "x < 8"],
      correta: 0,
      explicacao: "8 − 2x > 0 dá −2x > −8. Ao dividir por −2, o sinal inverte: x < 4.",
      explicacaoErradas:
        "“x > 4” não inverte o sinal. “x < −4” e “x > −4” trocam o sinal da raiz. “x < 8” toma o b como raiz.",
      pegadinha:
        "Olhar só o “maior que zero” e manter o sinal. Com a negativo, a função é positiva à esquerda da raiz.",
      conhecimento: "À direita da raiz, f tem o sinal de a.",
    },
    {
      topico: "Função do 1º grau",
      subassunto: "Valores da função como progressão",
      dificuldade: 5,
      raciocinio: "Achar quanto a função sobe por unidade e andar até x = 20.",
      enunciado: "Uma função do 1º grau tem f(3) = 11 e f(7) = 23. O valor de f(20) é",
      alternativas: ["59", "62", "60", "65,7", "73,3"],
      correta: 1,
      explicacao:
        "De 3 para 7, a função sobe 12 em 4 passos: a = 3. Então, f(20) = 23 + 13 · 3 = 62.",
      explicacaoErradas:
        "“60” esquece o b e faz 3 · 20. “59” anda 12 passos a partir de 7, em vez de 13. “65,7” e “73,3” usam regra de três com f(7) e com f(3), como se não houvesse parte fixa.",
      pegadinha:
        "Usar regra de três. Só a função linear, com b = 0, é proporcional.",
      conhecimento: "Em f(x) = ax + b, cada passo de 1 em x soma a em y, como a razão de uma PA.",
    },
  ],
};

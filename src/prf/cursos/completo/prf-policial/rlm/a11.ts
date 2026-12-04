import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-11",
  resumo: {
    ideia:
      "Função do 2º grau (ou quadrática) é f(x) = ax² + bx + c, com a ≠ 0. O gráfico é uma parábola: o a diz se ela abre para cima ou para baixo, o delta diz quantas vezes ela toca o eixo x, e o vértice é o ponto de máximo ou de mínimo. A prova cobra muito altura máxima, lucro máximo e maior arrecadação. São 9 blocos: o que é a função do 2º grau; gráfico e coeficientes; raízes e delta; forma fatorada e soma e produto; vértice; montar a lei; domínio, imagem e comportamento; sinal da parábola; problemas de máximo e mínimo.",
    itens: [
      {
        parte: "1. O que é a função do 2º grau",
        termo: "Função do 2º grau",
        faz: "Lei f(x) = ax² + bx + c, com a, b e c reais e a ≠ 0. É do 2º grau porque o maior expoente do x é 2. Se a fosse zero, sobraria bx + c: função do 1º grau.",
        pista: "Também se chama função quadrática.",
      },
      {
        termo: "Quem é a, b e c",
        faz: "O a acompanha o x², o b acompanha o x, e o c é o número sozinho, em qualquer ordem. f(x) = 5 − x²: a = −1, b = 0, c = 5. y = 4x²: a = 4, b = 0, c = 0.",
        pista: "O b e o c podem ser zero. Só o a não pode.",
      },
      {
        termo: "Condição para ser do 2º grau",
        faz: "Se o número do x² tem letra, exija que ele não seja zero. f(x) = (k − 3)x² + 2x + 1 é do 2º grau só se k ≠ 3.",
      },
      {
        termo: "Trocar x pelo número",
        faz: "N(p) = −p²/20 + 6p dá quantos acertaram p% da prova. Para p = 60: −3.600/20 + 360 = −180 + 360 = 180.",
        pista: "Faça primeiro a potência, depois a divisão e a multiplicação, e só no fim a soma.",
      },
      {
        parte: "2. Gráfico e coeficientes",
        termo: "Parábola",
        faz: "É o gráfico de toda função do 2º grau. Dá para desenhar escolhendo alguns valores de x e calculando o y de cada um, mas na prova basta olhar os coeficientes.",
      },
      {
        termo: "Coeficiente a",
        faz: "a > 0: concavidade para cima e ponto de mínimo. a < 0: concavidade para baixo e ponto de máximo.",
        pista: "a > 0: “boca” para cima, como um sorriso. a < 0: “boca” para baixo.",
      },
      {
        termo: "Coeficiente c",
        faz: "Ponto em que a parábola corta o eixo y: f(0) = c. Pode ser positivo, negativo ou zero.",
      },
      {
        termo: "Coeficiente b",
        faz: "Se a parábola cruza o eixo y subindo, b > 0. Se cruza descendo, b < 0. Se b = 0, o vértice fica em cima do eixo y.",
        pista: "y = x² − 4x + 2: abre para cima (a = 1), corta o eixo y em 2 (c = 2) e passa por ele descendo (b = −4).",
      },
      {
        parte: "3. Raízes e delta",
        termo: "Raízes",
        faz: "Δ > 0: duas raízes. Δ = 0: uma raiz dupla. Δ < 0: a parábola não toca o eixo x.",
        pista: "As raízes são os pontos em que a parábola corta o eixo x, ou seja, onde f(x) = 0.",
      },
      {
        termo: "Achar as raízes",
        faz: "Δ = b² − 4ac e x = (−b ± √Δ) ÷ 2a. f(x) = 2x² + 7x + 3: Δ = 49 − 24 = 25. x = (−7 ± 5) ÷ 4: x = −1/2 ou x = −3.",
      },
      {
        termo: "Raiz dupla",
        faz: "f(x) = −2x² + 8x − 8: Δ = 64 − 64 = 0. Uma só raiz: x = −8 ÷ (−4) = 2. A parábola só toca o eixo x, bem no vértice.",
      },
      {
        termo: "Delta negativo",
        faz: "f(x) = x² − 2x + 5: Δ = 4 − 20 = −16. Não há raiz real: a parábola fica inteira de um lado do eixo x (aqui, acima, porque a > 0).",
      },
      {
        termo: "Achar k pelo delta",
        faz: "“Raízes reais e iguais” é Δ = 0. Em x² − 6x + k = 0: 36 − 4k = 0 ⇒ k = 9. “Duas raízes reais e diferentes” é Δ > 0; “nenhuma raiz real” é Δ < 0.",
      },
      {
        parte: "4. Forma fatorada e soma e produto",
        termo: "Forma fatorada",
        faz: "f(x) = a(x − x₁)(x − x₂). É útil quando o problema já dá as raízes.",
        pista: "Raízes −2 e 4: f(x) = a(x + 2)(x − 4). O sinal dentro do parêntese é o contrário do sinal da raiz.",
      },
      {
        termo: "Soma e produto",
        faz: "Soma das raízes = −b/a. Produto = c/a. Em 2x² + 2x − 12: soma −1 e produto −6. Os números são 2 e −3.",
        pista: "Se a pergunta é só a soma das raízes, nem precisa achá-las: em 3x² − 45x + 100, a soma é 45 ÷ 3 = 15.",
      },
      {
        parte: "5. Vértice",
        termo: "Vértice",
        faz: "xᵥ = −b ÷ 2a e yᵥ = −Δ ÷ 4a.",
        pista: "xᵥ é a média das raízes.",
      },
      {
        termo: "Mínimo ou máximo",
        faz: "O vértice é o ponto em que a parábola muda de direção. a > 0: é o ponto de mínimo, e não existe máximo. a < 0: é o ponto de máximo, e não existe mínimo.",
        pista: "“O menor valor de −3x² + ... ocorre em ...”: errado de cara. Com a < 0, a parábola desce sem fim; não há menor valor.",
      },
      {
        termo: "yᵥ pela troca",
        faz: "Em vez da fórmula, ache xᵥ e troque na lei. f(x) = x² + 6x + 5: xᵥ = −6 ÷ 2 = −3; f(−3) = 9 − 18 + 5 = −4. Pela fórmula: Δ = 16 e −16 ÷ 4 = −4. Vértice (−3, −4).",
      },
      {
        termo: "Eixo de simetria",
        faz: "A reta vertical x = xᵥ corta a parábola em duas metades iguais. Pontos com a mesma altura ficam à mesma distância dele: se f(1) = f(7), então xᵥ = (1 + 7) ÷ 2 = 4.",
      },
      {
        termo: "Forma do vértice",
        faz: "f(x) = a(x − xᵥ)² + yᵥ mostra o vértice direto. f(x) = −(x − 2)² + 3 tem vértice (2, 3) e, como a < 0, valor máximo 3.",
      },
      {
        parte: "6. Montar a lei",
        termo: "Lei pelas raízes e um ponto",
        faz: "Raízes −2 e 4 e o ponto (2, −16): f(x) = a(x + 2)(x − 4). Trocando o ponto: −16 = a · 4 · (−2) ⇒ a = 2. Lei: f(x) = 2(x + 2)(x − 4) = 2x² − 4x − 16.",
      },
      {
        termo: "Vértice e mais um ponto",
        faz: "Vértice (1, 2) e o ponto (3, 10): f(x) = a(x − 1)² + 2. Trocando: 10 = 4a + 2 ⇒ a = 2. Então f(4) = 2 · 9 + 2 = 20.",
        pista: "Pela simetria, f(−1) também vale 10: −1 e 3 estão à mesma distância do 1.",
      },
      {
        termo: "Três pontos dão a lei",
        faz: "f(0) = 4, f(1) = 3 e f(2) = 6. O primeiro dá c = 4. Os outros: a + b = −1 e 4a + 2b = 2, ou seja, 2a + b = 1. Subtraindo: a = 2 e b = −3. Lei: f(x) = 2x² − 3x + 4.",
        pista: "Comece sempre pelo f(0): ele entrega o c de graça.",
      },
      {
        parte: "7. Domínio, imagem e comportamento",
        termo: "Domínio e imagem",
        faz: "Domínio: todos os reais. Imagem: de yᵥ para cima se a > 0, e de yᵥ para baixo se a < 0.",
        pista: "x² + 6x + 5 (vértice (−3, −4)): imagem [−4, +∞). −x² + 4x (vértice (2, 4)): imagem (−∞, 4].",
      },
      {
        termo: "Sobe e desce da parábola",
        faz: "a > 0: decresce até o xᵥ e cresce depois dele. a < 0: cresce até o xᵥ e decresce depois.",
      },
      {
        termo: "Máximo num intervalo",
        faz: "Se o x só vale num trecho, compare o vértice com as duas pontas. f(t) = t² − 8t + 20 para t de 1 a 10: f(4) = 4 é o mínimo; nas pontas, f(1) = 13 e f(10) = 40. O máximo é 40, numa ponta.",
        pista: "Leia como o tempo é contado: se t = 1 é a primeira hora, o t = 0 nem faz parte do problema.",
      },
      {
        termo: "Simplificar muda o domínio",
        faz: "f(x) = (x² − 16)/(x − 4) e g(x) = x + 4 dão o mesmo valor para todo x ≠ 4. Mas em x = 4, f não existe (o denominador zera) e g vale 8. Então não são iguais para todo número real.",
      },
      {
        termo: "Parábola par",
        faz: "Sem o termo em x (b = 0), como f(x) = x² − 9, a função é par: f(−x) = f(x), e o gráfico é simétrico em relação ao eixo y. Ela não é ímpar.",
      },
      {
        parte: "8. Sinal da parábola",
        termo: "Sinal da parábola",
        faz: "Com duas raízes: fora delas, f tem o sinal de a; entre elas, o sinal contrário. x² − 5x + 4 (raízes 1 e 4): negativa entre 1 e 4 (f(2) = −2) e positiva fora (f(0) = 4).",
      },
      {
        termo: "Sinal constante",
        faz: "Para ser positiva em todo x, é preciso a > 0 e Δ < 0. Para ser negativa em todo x, a < 0 e Δ < 0.",
        pista: "x² − 2x + 5 (a = 1 e Δ = −16) é positiva para qualquer x.",
      },
      {
        parte: "9. Problemas de máximo e mínimo",
        termo: "Altura máxima e alcance",
        faz: "Uma bola segue h(x) = −x²/8 + x. As raízes, x = 0 e x = 8, dão a saída e a queda: alcance de 8 m. A altura máxima está no vértice: xᵥ = 4 e h(4) = −2 + 4 = 2 m.",
      },
      {
        termo: "Maior arrecadação",
        faz: "Salão com 100 vagas: cada inscrito paga R$ 60 mais R$ 2 por vaga vazia. Com x inscritos, cada um paga 60 + 2(100 − x) = 260 − 2x. Arrecadação: x(260 − 2x) = 260x − 2x². Máximo em xᵥ = 260 ÷ 4 = 65 inscritos, pagando R$ 130 cada: R$ 8.450.",
      },
      {
        termo: "Lucro máximo",
        faz: "Lucro = receita − custo. Receita 100x − x² e custo 20x + 700: lucro −x² + 80x − 700. Máximo em x = 40, com lucro de −1.600 + 3.200 − 700 = 900.",
      },
      {
        termo: "Produto p(1 − p)",
        faz: "Quando algo depende de quem já sabe (p) vezes quem ainda não sabe (1 − p), a conta é p − p², uma parábola com a < 0. O máximo é em p = 0,5 e vale 0,25. Então o valor nunca passa de 25%.",
      },
      {
        termo: "Encontro de curvas",
        faz: "Para saber quando duas funções são iguais (oferta e consumo, receita e custo), iguale as leis. f(x) = x² e g(x) = x + 6: x² − x − 6 = 0 ⇒ x = 3 ou x = −2. Os pontos de encontro são (3, 9) e (−2, 4).",
      },
    ],
    cuidado:
      "Leia o que se pede: xᵥ diz onde o máximo acontece, e yᵥ diz quanto ele vale. Com a < 0 não existe valor mínimo, e com a > 0 não existe máximo. Se o x só vale num intervalo, confira também as pontas.",
  },
  questoes: [
    {
      topico: "Vértice da parábola",
      subassunto: "Valor máximo",
      dificuldade: 5,
      raciocinio: "Com a < 0, o máximo é o y do vértice.",
      enunciado:
        "A arrecadação diária de um pedágio, em reais, é dada por R(p) = −2p² + 120p, em que p é o preço da tarifa. O maior valor possível de R é",
      alternativas: ["1.800", "30", "60", "3.600", "7.200"],
      correta: 0,
      explicacao: "pᵥ = −120 ÷ (−4) = 30. R(30) = −2 · 900 + 120 · 30 = 1.800.",
      explicacaoErradas:
        "“30” é o preço que dá o máximo, e não o máximo. “60” é a raiz não nula. “3.600” esquece o a em −Δ ÷ 4a, e “7.200” divide Δ por 2.",
      pegadinha:
        "Responder com o x do vértice. A pergunta é sobre o valor de R.",
      conhecimento: "yᵥ = −Δ ÷ 4a.",
    },
    {
      topico: "Coeficientes da parábola",
      subassunto: "Sinais de a, b e c",
      dificuldade: 5,
      raciocinio: "Ler a na concavidade, c no corte com o eixo y e b no sinal de xᵥ.",
      enunciado:
        "Uma parábola f(x) = ax² + bx + c tem a concavidade voltada para baixo, corta o eixo y acima da origem e tem o vértice à direita do eixo y. Sobre os coeficientes, é correto afirmar:",
      alternativas: [
        "a > 0, b > 0, c > 0",
        "a < 0, b > 0, c > 0",
        "a < 0, b < 0, c > 0",
        "a < 0, b > 0, c < 0",
        "a > 0, b < 0, c < 0",
      ],
      correta: 1,
      explicacao:
        "Concavidade para baixo: a < 0. Corte acima da origem: c > 0. Vértice à direita: −b ÷ 2a > 0. Como a é negativo, b tem de ser positivo.",
      explicacaoErradas:
        "“a > 0, b > 0, c > 0” e “a > 0, b < 0, c < 0” erram a concavidade. “a < 0, b < 0, c > 0” deixaria o vértice à esquerda. “a < 0, b > 0, c < 0” faria a parábola cortar o eixo y abaixo da origem.",
      pegadinha:
        "Achar que vértice à direita indica b negativo. Isso só vale com a positivo.",
      conhecimento: "xᵥ = −b ÷ 2a: o sinal de xᵥ depende de a e de b juntos.",
    },
    {
      topico: "Forma fatorada",
      subassunto: "Valor mínimo a partir das raízes",
      dificuldade: 4,
      raciocinio: "Montar a forma fatorada, achar a com o ponto dado e calcular no meio das raízes.",
      enunciado:
        "Uma função do 2º grau tem raízes 1 e 5, e seu gráfico corta o eixo y no ponto (0, 10). O valor mínimo dessa função é",
      alternativas: ["−2", "−4", "10", "8", "−8"],
      correta: 4,
      explicacao:
        "f(x) = a(x − 1)(x − 5). Com f(0) = 10: 5a = 10 e a = 2. O vértice está em x = 3: f(3) = 2 · 2 · (−2) = −8.",
      explicacaoErradas:
        "“−4” usa a = 1. “−2” inverte a divisão e usa a = 1/2. “8” troca o sinal. “10” é o ponto de corte, e não o mínimo.",
      pegadinha:
        "Supor a = 1 só porque as raízes foram dadas. O ponto (0, 10) serve para achar o a.",
      conhecimento: "f(x) = a(x − x₁)(x − x₂) e xᵥ = (x₁ + x₂) ÷ 2.",
    },
    {
      topico: "Domínio e imagem",
      subassunto: "Imagem pelo vértice",
      dificuldade: 5,
      raciocinio: "Achar yᵥ e usar o sinal de a.",
      enunciado: "A imagem da função f(x) = x² − 4x + 7, de ℝ em ℝ, é",
      alternativas: ["[2, +∞)", "[3, +∞)", "(−∞, 3]", "[7, +∞)", "ℝ"],
      correta: 1,
      explicacao: "xᵥ = 2 e yᵥ = 4 − 8 + 7 = 3. Como a > 0, a imagem é de 3 para cima.",
      explicacaoErradas:
        "“[2, +∞)” usa o xᵥ. “(−∞, 3]” valeria com a negativo. “[7, +∞)” usa o c como mínimo. “ℝ” é o domínio, e não a imagem.",
      pegadinha:
        "Usar o x do vértice. A imagem é feita de valores de y.",
      conhecimento: "a > 0: imagem [yᵥ, +∞). a < 0: imagem (−∞, yᵥ].",
    },
    {
      topico: "Estudo do sinal",
      subassunto: "Expressão sempre positiva",
      dificuldade: 5,
      raciocinio: "Com a > 0, a parábola não pode tocar o eixo x.",
      enunciado: "A expressão x² − 2x + k é positiva para todo x real se, e somente se,",
      alternativas: ["k > 1", "k ≥ 1", "k < 1", "k > 0", "k > 4"],
      correta: 0,
      explicacao: "Com a > 0, é preciso Δ < 0: 4 − 4k < 0, ou seja, k > 1.",
      explicacaoErradas:
        "“k ≥ 1” aceita k = 1, em que a expressão vale zero em x = 1. “k < 1” dá duas raízes reais. “k > 0” olha só para o c. “k > 4” esquece de dividir por 4.",
      pegadinha:
        "Aceitar Δ = 0. Nesse caso, a expressão zera em um ponto e deixa de ser positiva ali.",
      conhecimento: "ax² + bx + c > 0 para todo x exige a > 0 e Δ < 0.",
    },
    {
      topico: "Vértice da parábola",
      subassunto: "Área máxima",
      dificuldade: 5,
      raciocinio: "Escrever a área em função de um lado e achar o vértice.",
      enunciado:
        "Com 200 m de tela, vai-se cercar um pátio retangular junto a um muro reto, que dispensa tela em um dos lados. A maior área possível, em m², é",
      alternativas: ["2.500", "4.444", "10.000", "20.000", "5.000"],
      correta: 4,
      explicacao:
        "Com dois lados x e um lado 200 − 2x, a área é A = x(200 − 2x). As raízes são 0 e 100, então x = 50. O outro lado é 100, e a área é 5.000 m².",
      explicacaoErradas:
        "“2.500” usa um quadrado de lado 50, com tela nos quatro lados. “4.444” usa três lados iguais. “10.000” é um quadrado de lado 100. “20.000” multiplica 200 por 100.",
      pegadinha:
        "Achar que o melhor é sempre um quadrado. Com um lado livre, o lado paralelo ao muro fica com o dobro do outro.",
      conhecimento: "xᵥ é a média das raízes da função da área.",
    },
  ],
};

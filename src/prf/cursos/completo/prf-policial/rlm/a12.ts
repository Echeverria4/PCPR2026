import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-12",
  resumo: {
    ideia:
      "Na função exponencial, a variável está no expoente: f(x) = aˣ, com a > 0 e a diferente de 1. Equação e inequação exponencial se resolvem deixando tudo na mesma base. A prova cobra muito modelos de crescimento, queda pela metade, resfriamento de corpos e valores com limite. São 9 blocos: potências e raízes; equações exponenciais; substituição; inequações exponenciais; a função exponencial; mexer no gráfico; número de Euler; crescimento e queda; modelos com limite e resfriamento.",
    itens: [
      {
        parte: "1. Potências e raízes",
        termo: "Produto e divisão de potências",
        faz: "Mesma base: na multiplicação, some os expoentes; na divisão, subtraia. 3² · 3⁴ = 3⁶. 5⁷ ÷ 5³ = 5⁴.",
        pista: "Potência de potência multiplica os expoentes: (2³)² = 2⁶ = 64.",
      },
      {
        termo: "Expoente zero e negativo",
        faz: "Todo número diferente de zero elevado a 0 dá 1: 7⁰ = 1. Expoente negativo inverte a base: 2⁻³ = 1/2³ = 1/8. (2/3)⁻² = (3/2)² = 9/4.",
      },
      {
        termo: "Mesmo expoente, bases diferentes",
        faz: "(a · b)ⁿ = aⁿ · bⁿ. Ao contrário também vale: 2³ · 5³ = (2 · 5)³ = 10³ = 1.000.",
      },
      {
        termo: "Raiz vira potência",
        faz: "O índice da raiz vai para baixo do expoente: ∛(5²) = 5^(2/3) e √7 = 7^(1/2).",
        pista: "√8 = √(2³) = 2^(3/2).",
      },
      {
        termo: "Decimal vira fração",
        faz: "Transforme o decimal em fração para achar a base: 0,5 = 1/2 = 2⁻¹. 0,04 = 4/100 = 1/25 = 5⁻².",
      },
      {
        parte: "2. Equações exponenciais",
        termo: "Equação exponencial",
        faz: "É a equação com o x no expoente, como 3ˣ = 81. O caminho quase sempre é deixar os dois lados na mesma base.",
      },
      {
        termo: "Igualar as bases",
        faz: "Escreva tudo na mesma base. Aí os expoentes são iguais: 2ˣ = 2⁵ dá x = 5. 8ˣ = 32 vira 2³ˣ = 2⁵, então 3x = 5 e x = 5/3.",
        pista: "Fatore o número: 81 = 3⁴, 125 = 5³, 64 = 2⁶ = 4³ = 8².",
      },
      {
        termo: "Base com decimal ou raiz",
        faz: "(0,5)ˣ = 16: 2⁻ˣ = 2⁴ ⇒ x = −4. 9ˣ = √27: 3²ˣ = 3^(3/2) ⇒ 2x = 3/2 ⇒ x = 3/4.",
      },
      {
        termo: "Expoente do 2º grau",
        faz: "Depois de igualar as bases, pode sobrar uma equação do 2º grau. 3^(x² − 3x) = 81 = 3⁴ ⇒ x² − 3x − 4 = 0 ⇒ x = 4 ou x = −1. As duas servem.",
      },
      {
        termo: "Pôr em evidência",
        faz: "Soma de potências da mesma base: tire a menor para fora. 5ˣ + 5ˣ⁺¹ = 150: 5ˣ(1 + 5) = 150 ⇒ 5ˣ = 25 ⇒ x = 2.",
        pista: "5ˣ⁺¹ = 5ˣ · 5. A potência maior “guarda” a menor dentro dela.",
      },
      {
        parte: "3. Substituição",
        termo: "Substituição",
        faz: "Se 2ˣ aparece várias vezes, chame 2ˣ de y e resolva a equação do 2º grau. Depois, volte para x.",
        pista: "4ˣ = (2²)ˣ = (2ˣ)² = y².",
      },
      {
        termo: "Volta da substituição",
        faz: "4ˣ − 5 · 2ˣ + 4 = 0: y² − 5y + 4 = 0 ⇒ y = 1 ou y = 4. Volte: 2ˣ = 1 ⇒ x = 0; 2ˣ = 4 ⇒ x = 2.",
      },
      {
        termo: "Descartar y negativo",
        faz: "9ˣ − 2 · 3ˣ − 3 = 0: y² − 2y − 3 = 0 ⇒ y = 3 ou y = −1. Como 3ˣ nunca é negativo, fica só 3ˣ = 3 ⇒ x = 1.",
      },
      {
        termo: "Diferença de potências",
        faz: "9ˣ − 3ˣ = 72: y² − y − 72 = 0 ⇒ y = 9 ou y = −8. Fica 3ˣ = 9 ⇒ x = 2. Confira: 81 − 9 = 72.",
      },
      {
        termo: "Bases diferentes",
        faz: "4ˣ + 6ˣ = 2 · 9ˣ. Divida tudo por 9ˣ: (4/9)ˣ + (6/9)ˣ = 2. Com y = (2/3)ˣ: y² + y − 2 = 0 ⇒ y = 1 ou y = −2. Fica (2/3)ˣ = 1 ⇒ x = 0.",
        pista: "Funciona porque 4 = 2², 9 = 3² e 6 = 2 · 3 fica “no meio”.",
      },
      {
        parte: "4. Inequações exponenciais",
        termo: "Inequação exponencial",
        faz: "Deixe os dois lados na mesma base e compare os expoentes. Antes de comparar, olhe a base: ela decide se o sinal fica igual ou vira.",
      },
      {
        termo: "Base maior que 1",
        faz: "A função é crescente: expoente maior dá valor maior. Na inequação, o sinal se mantém. 2ˣ > 8 = 2³ ⇒ x > 3.",
      },
      {
        termo: "Base entre 0 e 1",
        faz: "A função é decrescente: expoente maior dá valor menor. Na inequação, o sinal se inverte. (1/3)ˣ ≥ 1/9 = (1/3)² ⇒ x ≤ 2.",
        pista: "Confira: x = 1 dá 1/3, que é maior que 1/9. Já x = 3 dá 1/27, que é menor.",
      },
      {
        termo: "Multiplicar por −1",
        faz: "Trocar o sinal dos dois lados também vira a desigualdade: −x > 2 ⇒ x < −2. Se a base estiver entre 0 e 1, podem acontecer as duas viradas; faça uma de cada vez.",
      },
      {
        termo: "Estudo do sinal no expoente",
        faz: "2^(x² − 9) ≥ 1 = 2⁰ ⇒ x² − 9 ≥ 0. A parábola x² − 9 tem raízes −3 e 3 e é positiva fora delas: x ≤ −3 ou x ≥ 3.",
        pista: "Se o expoente for uma fração com x embaixo, estude o sinal de cima e de baixo, e tire da resposta o x que zera o denominador.",
      },
      {
        termo: "Inequação com substituição",
        faz: "9ˣ − 12 · 3ˣ + 27 ≤ 0: com y = 3ˣ, y² − 12y + 27 ≤ 0. Raízes 3 e 9; a parábola é negativa entre elas: 3 ≤ 3ˣ ≤ 9 ⇒ 1 ≤ x ≤ 2.",
        pista: "Evidência também vale aqui: 2ˣ⁺¹ + 2ˣ > 24 ⇒ 3 · 2ˣ > 24 ⇒ 2ˣ > 8 ⇒ x > 3.",
      },
      {
        parte: "5. A função exponencial",
        termo: "Função exponencial",
        faz: "f(x) = aˣ, com a > 0 e a ≠ 1. O x pode ser qualquer número real (domínio ℝ), e o resultado é sempre positivo.",
        pista: "2ˣ e (0,5)ˣ têm a mesma imagem, (0, +∞), mas a primeira cresce e a segunda decresce.",
      },
      {
        termo: "Por que a > 0 e a ≠ 1",
        faz: "Com a = 1, 1ˣ = 1 sempre: vira função constante. Com a = 0, 0ˣ dá zero ou nem existe (0⁰ e 0⁻¹ não têm valor). Com a negativo, (−4)^(1/2) = √−4 não é número real.",
      },
      {
        termo: "Gráfico",
        faz: "f(x) = aˣ corta o eixo y em (0, 1) e nunca toca o eixo x. Imagem: (0, +∞).",
        pista: "a⁰ = 1 para qualquer base: por isso toda exponencial básica passa por (0, 1).",
      },
      {
        termo: "Assíntota horizontal",
        faz: "O eixo x (a reta y = 0) é a assíntota: a curva chega cada vez mais perto dele sem nunca tocar. Com a > 1, isso acontece para a esquerda; com 0 < a < 1, para a direita.",
        pista: "2⁻¹⁰ = 1/1.024: bem perto de zero, mas ainda positivo.",
      },
      {
        termo: "Cresce ou decresce sempre",
        faz: "a > 1: quanto maior o x, maior o f(x), sem exceção (2⁵ = 32 > 2³ = 8). 0 < a < 1: quanto maior o x, menor o f(x) ((1/2)³ = 1/8 < (1/2)¹ = 1/2).",
        pista: "Por isso se diz estritamente crescente ou estritamente decrescente.",
      },
      {
        termo: "Exponencial não é parábola",
        faz: "O gráfico de aˣ nunca é parábola nem reta, nem mesmo num trecho pequeno. Se a prova disser que uma função com x no expoente tem gráfico de parábola, está errado.",
      },
      {
        parte: "6. Mexer no gráfico",
        termo: "Somar fora sobe ou desce",
        faz: "2ˣ + 3 é o gráfico de 2ˣ subido 3 casas: a assíntota vai para y = 3 e a imagem vira (3, +∞). (1/2)ˣ − 1 desce 1: assíntota y = −1 e imagem (−1, +∞).",
      },
      {
        termo: "Somar no expoente anda para o lado",
        faz: "2ˣ⁻¹ é o gráfico de 2ˣ andando 1 casa para a direita; 2ˣ⁺³ anda 3 para a esquerda. A assíntota (y = 0) e a imagem não mudam.",
      },
      {
        termo: "Multiplicar a função por um número",
        faz: "k · aˣ, com k positivo, corta o eixo y em (0, k) e anda para o lado. Com a > 1 e k > 1, vai para a esquerda; com 0 < a < 1 e k > 1, vai para a direita.",
        pista: "Se k é potência da base, a conta é direta: 4 · 2ˣ = 2ˣ⁺², ou seja, 2 casas para a esquerda.",
      },
      {
        termo: "Multiplicar o x",
        faz: "2^(3x) fica mais “em pé” (sobe mais rápido); 2^(x/3) fica mais “deitada”. As duas continuam passando por (0, 1).",
      },
      {
        termo: "Sinal de menos na frente",
        faz: "−2ˣ é o espelho de 2ˣ em relação ao eixo x: fica toda abaixo dele, corta o eixo y em (0, −1), e a imagem vira (−∞, 0).",
      },
      {
        termo: "Módulo no x",
        faz: "2^|x|: para x ≥ 0, é igual a 2ˣ; para x negativo, é o espelho dessa parte em relação ao eixo y. O menor valor é 1, em x = 0.",
        pista: "Translação e espelho quase não caem, mas ajudam a ler gráficos.",
      },
      {
        parte: "7. Número de Euler",
        termo: "Número de Euler",
        faz: "e ≈ 2,718, um número irracional (infinitas casas, sem repetir). Como a base é maior que 1, a função eˣ é crescente.",
        pista: "Na conta, troque o e por 2,72 (ou 2,7) só no fim. e² ≈ 7,4 e e³ ≈ 20,1.",
      },
      {
        termo: "e com expoente negativo",
        faz: "e⁻ᵗ = 1/eᵗ. Como eᵗ cresce sem parar, e⁻ᵗ cai e chega perto de zero sem nunca chegar. e⁻¹ ≈ 1/2,72 ≈ 0,37.",
      },
      {
        termo: "Piso que nunca é atingido",
        faz: "Acidentes por ano: A(t) = 500 + 200e⁻ᵗ. No início (t = 0): 700. Depois de 1 ano: 500 + 200 ÷ 2,72 ≈ 574. A parcela 200e⁻ᵗ é sempre positiva, então A fica sempre acima de 500.",
        pista: "Dizer que um dia haverá menos de 500 é errado: 500 é o piso, e nem ele é atingido.",
      },
      {
        parte: "8. Crescimento e queda",
        termo: "Crescimento e queda",
        faz: "Em f(t) = C · aᵗ, C é o valor inicial, e a diz quanto o valor muda a cada período. a > 1: cresce. 0 < a < 1: cai.",
      },
      {
        termo: "Razão constante",
        faz: "Na exponencial, cada passo multiplica pelo mesmo número, como numa PG. Pontos (1, 200), (2, 300) e (3, 450): 300 ÷ 200 = 1,5 e 450 ÷ 300 = 1,5. Estão numa exponencial. Se as divisões derem números diferentes, não estão.",
        pista: "Na função do 1º grau, cada passo soma o mesmo número; na exponencial, multiplica.",
      },
      {
        termo: "Crescer uma porcentagem por período",
        faz: "Crescer 10% ao mês é multiplicar por 1,1 a cada mês. 1.000 vira 1.100, depois 1.210, depois 1.331. Depois de n meses: 1.000 · 1,1ⁿ.",
        pista: "Em 3 meses o aumento foi de 33,1%, e não de 30%.",
      },
      {
        termo: "Cair pela metade",
        faz: "M(t) = 64 · 2^(−t/10): a cada 10 anos, a quantidade cai à metade. Em t = 30, são três metades: 64 → 32 → 16 → 8.",
        pista: "É a meia-vida, usada na datação por carbono 14 e no tempo de um remédio no sangue.",
      },
      {
        termo: "Achar a razão por dois dados",
        faz: "Gasto de 50 num ano e 60 no seguinte, crescendo de forma exponencial: a razão é 60 ÷ 50 = 1,2. No ano depois: 60 · 1,2 = 72.",
        pista: "Na fórmula C · 2^(kt), essa razão é o próprio 2ᵏ: nem precisa achar o k.",
      },
      {
        termo: "Achar o t pelo ano",
        faz: "Se t = 0 representa 2010, o ano de 2040 é t = 2040 − 2010 = 30. Ache o t antes de trocar na fórmula.",
      },
      {
        parte: "9. Modelos com limite e resfriamento",
        termo: "Valor com teto",
        faz: "h(t) = 10(1 − 2^(−t/4)) começa em 0 e sobe chegando perto de 10, sem nunca passar. Metade do teto: 1 − 2^(−t/4) = 1/2 ⇒ 2^(−t/4) = 2⁻¹ ⇒ t = 4.",
      },
      {
        termo: "Teto com e",
        faz: "P(t) = 4(1 − e^(−0,05t)) + 2: em t = 0, P = 2. Com o tempo, e^(−0,05t) vai a zero e P chega perto de 4 + 2 = 6. Em t = 20: 4(1 − e⁻¹) + 2 ≈ 4 · 0,63 + 2 ≈ 4,5.",
      },
      {
        termo: "Fração com exponencial",
        faz: "V(t) = 500 + 1.000 ÷ (1 + 4e⁻ᵗ). Em t = 0: 500 + 1.000 ÷ 5 = 700. Com o tempo, 4e⁻ᵗ vai a zero, e V chega perto de 500 + 1.000 = 1.500, sem atingir.",
        pista: "Para achar o limite, troque o termo com e⁻ᵗ por zero.",
      },
      {
        termo: "Resfriamento de um corpo",
        faz: "A diferença entre a temperatura do corpo e a do ambiente é multiplicada pelo mesmo número a cada hora. Ambiente a 10 °C; às 9h, o corpo está a 28 °C, e às 10h, a 22 °C. Diferenças: 18 e 12. Fator: 12 ÷ 18 = 2/3 por hora.",
        pista: "A fórmula costuma vir como T(t) = Tₐ + (T₀ − Tₐ) · e^(−kt), em que Tₐ é o ambiente.",
      },
      {
        termo: "Voltar no tempo",
        faz: "No mesmo caso, quando o corpo estava a 37 °C? A diferença era 27. Como 27 · 2/3 = 18, isso foi uma hora antes das 9h: às 8h.",
      },
      {
        termo: "Exponencial contra parábola",
        faz: "Igualar uma exponencial a uma parábola não tem conta simples. Desenhe os dois gráficos e conte os encontros. 2ˣ e x² se encontram em x = 2 e x = 4 (4 = 4 e 16 = 16), e mais uma vez entre −1 e 0.",
      },
    ],
    cuidado:
      "Na volta da substituição, 2ˣ não pode ser negativo nem zero. Descarte esses valores de y. Na inequação, olhe a base antes de comparar os expoentes: entre 0 e 1, o sinal vira. E crescer 10% por período é multiplicar por 1,1 a cada vez, e não somar 10% do valor inicial.",
  },
  questoes: [
    {
      topico: "Equação exponencial",
      subassunto: "Igualar as bases",
      dificuldade: 4,
      raciocinio: "Escrever 4 e 8 como potências de 2 e igualar os expoentes.",
      enunciado: "A solução da equação 4ˣ⁺¹ = 8ˣ⁻¹ é",
      alternativas: ["−1", "5", "2", "3", "−5"],
      correta: 1,
      explicacao: "2^(2x + 2) = 2^(3x − 3). Logo, 2x + 2 = 3x − 3 e x = 5.",
      explicacaoErradas:
        "“2” multiplica só o x: 2x + 1 = 3x − 1. “3” faz isso só no lado direito: 2x + 2 = 3x − 1. “−1” erra o sinal: 2x + 2 = 3x + 3. “−5” troca o sinal da resposta.",
      pegadinha:
        "Multiplicar só o x pelo novo expoente. A multiplicação alcança o expoente inteiro, com o número junto.",
      conhecimento: "(aᵐ)ⁿ = aᵐⁿ: o expoente de fora multiplica todo o expoente de dentro.",
    },
    {
      topico: "Equação exponencial",
      subassunto: "Substituição por y",
      dificuldade: 5,
      raciocinio: "Chamar 2ˣ de y, resolver e voltar para x.",
      enunciado: "A soma das soluções da equação 4ˣ − 6 · 2ˣ + 8 = 0 é",
      alternativas: ["3", "1", "2", "6", "8"],
      correta: 0,
      explicacao: "Com y = 2ˣ: y² − 6y + 8 = 0, com y = 2 e y = 4. Então, x = 1 e x = 2. A soma é 3.",
      explicacaoErradas:
        "“6” soma os valores de y, e “8” multiplica esses valores. “2” multiplica as soluções. “1” fica só com a menor solução.",
      pegadinha:
        "Parar em y. A pergunta é sobre x, e falta voltar pela igualdade 2ˣ = y.",
      conhecimento: "4ˣ = (2ˣ)².",
    },
    {
      topico: "Função exponencial",
      subassunto: "Valor que cai pela metade",
      dificuldade: 5,
      raciocinio: "Dividir os dois lados por 80.000 e igualar as bases.",
      enunciado:
        "O valor de uma viatura, em reais, é dado por V(t) = 80.000 · (1/2) elevado a t/4, com t em anos. O valor cairá para R$ 10.000,00 em quantos anos?",
      alternativas: ["3", "8", "16", "32", "12"],
      correta: 4,
      explicacao: "10.000 ÷ 80.000 = 1/8 = (1/2)³. Logo, t/4 = 3 e t = 12.",
      explicacaoErradas:
        "“3” para no expoente. “8” usa a razão entre os valores. “32” multiplica 8 por 4. “16” toma 8 como 2⁴.",
      pegadinha:
        "Parar em t/4 = 3. O resultado é o expoente, e ainda falta achar t.",
      conhecimento: "Se o valor cai à metade a cada 4 anos, três metades levam 12 anos.",
    },
    {
      topico: "Inequação exponencial",
      subassunto: "Base entre 0 e 1",
      dificuldade: 5,
      raciocinio: "Escrever 1/27 na base 1/3 e inverter o sinal.",
      enunciado: "A solução da inequação (1/3) elevado a (2x − 1) ≥ 1/27 é",
      alternativas: ["x ≥ 2", "x ≤ 2", "x ≥ −1", "x ≤ −1", "x ≤ 1/2"],
      correta: 1,
      explicacao: "1/27 = (1/3)³. Como a base está entre 0 e 1, o sinal inverte: 2x − 1 ≤ 3 e x ≤ 2.",
      explicacaoErradas:
        "“x ≥ 2” não inverte o sinal. “x ≥ −1” e “x ≤ −1” usam o expoente −3 com a base 1/3. “x ≤ 1/2” iguala o expoente a zero.",
      pegadinha:
        "Manter o sinal. Com base entre 0 e 1, a função é decrescente.",
      conhecimento: "Base maior que 1: sinal mantido. Base entre 0 e 1: sinal invertido.",
    },
    {
      topico: "Função exponencial",
      subassunto: "Lei da função a partir de dois pontos",
      dificuldade: 4,
      raciocinio: "f(0) dá o k. f(2) dá a base.",
      enunciado: "Uma função da forma f(x) = k · aˣ, com a > 0, tem f(0) = 3 e f(2) = 12. O valor de f(3) é",
      alternativas: ["24", "16,5", "18", "36", "48"],
      correta: 0,
      explicacao: "f(0) = k = 3. f(2) = 3a² = 12, então a = 2. Logo, f(3) = 3 · 8 = 24.",
      explicacaoErradas:
        "“16,5” trata o crescimento como reta. “18” usa regra de três a partir de f(2). “36” multiplica 3 por 12. “48” multiplica 12 por 4, em vez de 2.",
      pegadinha:
        "Usar a como 4, porque 12 ÷ 3 = 4. O 4 é o crescimento em dois passos.",
      conhecimento: "Na exponencial, cada passo multiplica o valor pela base.",
    },
    {
      topico: "Função exponencial",
      subassunto: "Condição na base",
      dificuldade: 5,
      raciocinio: "A base inteira, k − 3, tem de estar entre 0 e 1.",
      enunciado: "A função f(x) = (k − 3)ˣ é decrescente para",
      alternativas: ["k < 4", "k > 4", "k < 3", "0 < k < 1", "3 < k < 4"],
      correta: 4,
      explicacao: "A condição é 0 < k − 3 < 1. Somando 3 a tudo: 3 < k < 4.",
      explicacaoErradas:
        "“k < 4” aceita base negativa ou zero. “k > 4” dá base maior que 1, e a função cresce. “k < 3” deixa a base negativa. “0 < k < 1” aplica a regra em k, e não em k − 3.",
      pegadinha:
        "Esquecer que a base tem de ser positiva. Exigir só k − 3 < 1 não basta.",
      conhecimento: "Base da exponencial: positiva e diferente de 1.",
    },
  ],
};

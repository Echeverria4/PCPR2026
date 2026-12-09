import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-13",
  resumo: {
    ideia:
      "Logaritmo responde a uma pergunta: a que expoente devo elevar a base para chegar a este número? log₂ 8 = 3, porque 2³ = 8. Ele é a operação inversa da exponencial e serve para tirar o x do expoente quando as bases não fecham. São 10 blocos: o que é logaritmo; consequências da definição; base 10 e base e; propriedades; contas com log 2 e log 3; mudança de base; função logarítmica; equações logarítmicas; inequações logarítmicas; problemas com logaritmo.",
    itens: [
      {
        parte: "1. O que é logaritmo",
        termo: "Definição",
        faz: "Dizer que o logaritmo de a na base b vale x é dizer que bˣ = a. Em log₂ 8 = 3, o 2 é a base, o 8 é o logaritmando, e o 3 é o logaritmo.",
      },
      {
        termo: "A pergunta do logaritmo",
        faz: "Pergunte sempre: a base elevada a quanto dá o número? log₃ 81: 3 elevado a quanto dá 81? Resposta: 4. log₅ (1/25) = −2, porque 5⁻² = 1/25.",
      },
      {
        termo: "Quando as bases não fecham",
        faz: "3ˣ = 81 se resolve igualando as bases. Mas 3ˣ = 5 não tem base comum. A resposta é x = log₃ 5: é para isso que o logaritmo existe.",
      },
      {
        termo: "Condições de existência",
        faz: "O número tem de ser positivo. A base tem de ser positiva e diferente de 1.",
        pista: "log₂ 0 e log₂ (−4) não existem: nenhuma potência de 2 dá zero ou número negativo.",
      },
      {
        parte: "2. Consequências da definição",
        termo: "Log da própria base",
        faz: "log_b b = 1, porque b¹ = b. log₇ 7 = 1.",
      },
      {
        termo: "Log de 1",
        faz: "log_b 1 = 0 em qualquer base, porque todo número (menos o zero) elevado a 0 dá 1.",
      },
      {
        termo: "Base elevada ao próprio log",
        faz: "b^(log_b a) = a. 5^(log₅ 9) = 9. Por isso (√3)^(log_√3 4) é exatamente 4, um número racional.",
      },
      {
        termo: "Log de uma potência da base",
        faz: "log_b bⁿ = n. log₂ 2⁷ = 7 e log 10⁵ = 5.",
      },
      {
        termo: "Logs iguais, números iguais",
        faz: "Na mesma base, log_b x = log_b y só acontece se x = y. É a regra usada nas equações.",
      },
      {
        parte: "3. Base 10 e base e",
        termo: "Base 10",
        faz: "Quando a base não aparece, ela é 10. É o logaritmo decimal: log 1.000 = 3 e log 0,01 = −2.",
      },
      {
        termo: "Logaritmo natural",
        faz: "É o logaritmo na base e (≈ 2,718), escrito ln. Vale ln 1 = 0 e ln e = 1.",
        pista: "Também é chamado de logaritmo neperiano.",
      },
      {
        termo: "e e ln se desfazem",
        faz: "e^(ln x) = x e ln(eˣ) = x. Por isso eˣ e ln x são funções inversas. e^(ln 7) = 7.",
      },
      {
        parte: "4. Propriedades",
        termo: "Produto e divisão",
        faz: "O log do produto é a soma dos logs. O log da divisão é a diferença. log 6 = log 2 + log 3 e log (3/2) = log 3 − log 2.",
      },
      {
        termo: "Potência",
        faz: "O expoente desce multiplicando: log aⁿ = n · log a. log 9 = log 3² = 2 · log 3.",
      },
      {
        termo: "Raiz no logaritmo",
        faz: "Raiz vira expoente em fração, e a fração desce: log √10 = (1/2) · log 10 = 1/2. log ∛2 = (1/3) · log 2.",
      },
      {
        termo: "Base com expoente",
        faz: "O expoente da base desce dividindo: log_(bⁿ) a = (1/n) · log_b a. log₄ 32 = (1/2) · log₂ 32 = 5/2.",
        pista: "Confira: 4^(5/2) = (√4)⁵ = 2⁵ = 32.",
      },
      {
        termo: "Usar ao contrário",
        faz: "Soma de logs vira produto: log₃ a + log₃ b + log₃ c = 5 ⇒ log₃ (a · b · c) = 5 ⇒ a · b · c = 3⁵ = 243.",
        pista: "Se a soma dos logs (base 10) de dois números é 6, o produto deles é 10⁶ = 1 milhão.",
      },
      {
        parte: "5. Contas com log 2 e log 3",
        termo: "Escrever com log 2 e log 3",
        faz: "A prova dá log 2 ≈ 0,301 e log 3 ≈ 0,477. Decomponha o número: log 12 = log (2² · 3) = 2 · 0,301 + 0,477 = 1,079.",
      },
      {
        termo: "log 5 sai do 10",
        faz: "5 = 10 ÷ 2, então log 5 = log 10 − log 2 = 1 − 0,301 = 0,699.",
      },
      {
        termo: "Número com vírgula",
        faz: "log 1,5 = log (3/2) = 0,477 − 0,301 = 0,176. E log 15 = log (10 · 1,5) = 1 + 0,176 = 1,176.",
      },
      {
        termo: "Conferir a decomposição",
        faz: "log 48 = log (2⁴ · 3) = 4 · 0,301 + 0,477 = 1,681.",
        pista: "Erro comum é trocar os expoentes: 48 = 2⁴ · 3, e não 2 · 3⁴ (que dá 162).",
      },
      {
        termo: "Tamanho de um número grande",
        faz: "O log diz quantas casas o número tem. log 3²⁰ = 20 · 0,477 = 9,54. Como 9,54 fica entre 9 e 10, 3²⁰ fica entre 10⁹ (1 bilhão) e 10¹⁰ (10 bilhões).",
      },
      {
        termo: "Log de expressão com letras",
        faz: "log x = 0,02 e log y = 0,3. Então log (x¹⁰⁰ · y²) = 100 · 0,02 + 2 · 0,3 = 2 + 0,6 = 2,6.",
      },
      {
        parte: "6. Mudança de base",
        termo: "Mudança de base",
        faz: "O log de a na base b é igual a log a ÷ log b, na base que for mais fácil. log₂ 3 = log 3 ÷ log 2 ≈ 0,477 ÷ 0,301 ≈ 1,58.",
      },
      {
        termo: "Inverter base e número",
        faz: "log_a b = 1 ÷ log_b a. Se log₅ x = 0,2, então log_x 5 = 1 ÷ 0,2 = 5, e log_x 25 = 2 · 5 = 10.",
      },
      {
        termo: "Corrente de logs",
        faz: "log_a b · log_b c = log_a c: o número do meio some. log₂ 3 · log₃ 8 = log₂ 8 = 3.",
      },
      {
        termo: "Trocar ln por log",
        faz: "Pela mudança de base, log₂ x · ln 2 = ln x, e log x · ln 10 = ln x. Então log₂ x · ln 2 = log x · ln 10.",
      },
      {
        parte: "7. Função logarítmica",
        termo: "Função logarítmica",
        faz: "É a inversa da exponencial. O gráfico corta o eixo x em (1, 0).",
      },
      {
        termo: "Domínio e imagem",
        faz: "Domínio: só x positivo, (0, +∞). Imagem: todos os reais. O eixo y é a assíntota: a curva chega perto dele sem tocar.",
      },
      {
        termo: "Crescente ou decrescente",
        faz: "Base maior que 1: crescente (log₂ 8 = 3 > log₂ 4 = 2). Base entre 0 e 1: decrescente (log_(1/2) 8 = −3 < log_(1/2) 4 = −2).",
      },
      {
        termo: "Espelho da exponencial",
        faz: "Os gráficos de 2ˣ e log₂ x são simétricos em relação à reta y = x. O ponto (3, 8) de 2ˣ vira o ponto (8, 3) de log₂ x.",
      },
      {
        termo: "Domínio com x dentro",
        faz: "O que está dentro do log tem de ser positivo. log (3 − 2x): 3 − 2x > 0 ⇒ x < 3/2. log₃ (x² − 7x + 10): raízes 2 e 5, positiva fora delas ⇒ x < 2 ou x > 5.",
      },
      {
        termo: "Domínio com x na base",
        faz: "log_(x − 2) (10 − x): dentro positivo (x < 10), base positiva (x > 2) e base diferente de 1 (x ≠ 3). Domínio: 2 < x < 10, com x ≠ 3.",
      },
      {
        termo: "Log no denominador",
        faz: "f(x) = 1/ln x não existe em x = 1, porque ln 1 = 0. Para x > 1, ln x cresce, então f diminui e chega cada vez mais perto de zero.",
      },
      {
        parte: "8. Equações logarítmicas",
        termo: "Equação",
        faz: "Resolva e confira cada resultado nas condições de existência.",
      },
      {
        termo: "Logs iguais dos dois lados",
        faz: "log₃ (2x + 1) = log₃ 9 ⇒ 2x + 1 = 9 ⇒ x = 4.",
      },
      {
        termo: "Log igual a um número",
        faz: "Use a definição: log₂ (x + 5) = 3 ⇒ x + 5 = 2³ = 8 ⇒ x = 3.",
      },
      {
        termo: "Juntar os logs antes",
        faz: "log₂ (x − 1) + log₂ 4 = log₂ (x + 5) ⇒ log₂ [4(x − 1)] = log₂ (x + 5) ⇒ 4x − 4 = x + 5 ⇒ x = 3.",
      },
      {
        termo: "Descartar resposta",
        faz: "log (x − 2) + log (x + 1) = 1 ⇒ (x − 2)(x + 1) = 10 ⇒ x² − x − 12 = 0 ⇒ x = 4 ou x = −3. Com x = −3, x − 2 fica negativo: descarte. Resposta: 4.",
      },
      {
        termo: "Incógnita auxiliar",
        faz: "(log₂ x)² − log₂ x − 2 = 0. Chame log₂ x de y: y² − y − 2 = 0 ⇒ y = 2 ou y = −1. Volte: x = 2² = 4 ou x = 2⁻¹ = 1/2.",
        pista: "Aqui o y pode ser negativo, porque o log pode dar negativo. Quem não pode ser negativo é o x.",
      },
      {
        termo: "Equação pelo gráfico",
        faz: "ln x = e⁻ˣ não tem conta simples. Olhe os gráficos: ln x só cresce, e e⁻ˣ só decresce. Por isso eles se cruzam uma única vez.",
      },
      {
        parte: "9. Inequações logarítmicas",
        termo: "Inequação",
        faz: "Base maior que 1: o sinal se mantém. Base entre 0 e 1: o sinal se inverte.",
      },
      {
        termo: "Log menor que um número",
        faz: "log₃ (x + 1) < 2 ⇒ x + 1 < 3² = 9 ⇒ x < 8. Existência: x + 1 > 0 ⇒ x > −1. Resposta: −1 < x < 8.",
      },
      {
        termo: "Base entre 0 e 1 vira o sinal",
        faz: "log_(1/2) (x − 3) > log_(1/2) 5 ⇒ x − 3 < 5 ⇒ x < 8. Existência: x > 3. Resposta: 3 < x < 8.",
      },
      {
        termo: "Resposta é o encontro",
        faz: "Na inequação, faça duas contas: a da desigualdade e a da existência de cada log. A resposta é só o trecho que serve nas duas.",
      },
      {
        parte: "10. Problemas com logaritmo",
        termo: "Juros compostos",
        faz: "O tempo fica no expoente: M = C·(1 + i)ᵗ. Para achar t, use log: t = log(M/C) ÷ log(1 + i).",
        pista: "Dobrar o capital a 10% por período: log 2 ÷ log 1,1 ≈ 0,301 ÷ 0,041 ≈ 7,3 períodos.",
      },
      {
        termo: "Achar o tempo no crescimento",
        faz: "Área de 20 m² que vira 200 m² em 3 horas, crescendo de forma exponencial: A = 20 · 10^(t/3). Para 600 m²: 10^(t/3) = 30 ⇒ t/3 = log 30 = 1 + log 3 ⇒ t = 3 + 3 · 0,477 ≈ 4,4 horas.",
      },
      {
        termo: "Achar a constante com ln",
        faz: "e^(−20k) = 1/4. Aplique ln: −20k = ln (1/4) = −2 · ln 2. Com ln 2 ≈ 0,7: 20k = 1,4 ⇒ k = 0,07.",
      },
      {
        termo: "Escalas com log",
        faz: "Em N = 10 · log (I/I₀), N = 60 dá log (I/I₀) = 6 ⇒ I = 10⁶ · I₀. Cada 10 pontos a mais na escala multiplicam a intensidade por 10.",
        pista: "Escala de terremotos: M = (2/3) · log (E/E₀). Com M = 6, log (E/E₀) = 9 ⇒ E = 10⁹ · E₀.",
      },
      {
        termo: "PG com log",
        faz: "Cultura com 5 células; a cada geração, cada uma vira 3. Na geração 21, são 5 · 3²⁰. log = log 5 + 20 · log 3 ≈ 0,699 + 9,54 = 10,24. Passa de 10¹⁰: mais de 10 bilhões.",
      },
    ],
    cuidado:
      "log (a + b) não é log a + log b. A soma de logs vem do produto. Toda resposta passa pela condição de existência: número positivo, base positiva e diferente de 1. Na base entre 0 e 1, o sinal da inequação vira.",
  },
  questoes: [
    {
      topico: "Propriedades dos logaritmos",
      subassunto: "Decompor em fatores",
      dificuldade: 4,
      raciocinio: "Escrever 72 como 2³ · 3² e aplicar as propriedades.",
      enunciado: "Sendo log 2 = 0,30 e log 3 = 0,48, o valor de log 72 é",
      alternativas: ["1,86", "0,78", "0,864", "1,38", "2,04"],
      correta: 0,
      explicacao: "72 = 2³ · 3². Logo, log 72 = 3 · 0,30 + 2 · 0,48 = 0,90 + 0,96 = 1,86.",
      explicacaoErradas:
        "“0,78” soma log 2 e log 3 sem os expoentes. “0,864” multiplica as parcelas. “1,38” esquece o expoente de 3². “2,04” troca os expoentes.",
      pegadinha:
        "Multiplicar os logs. O log do produto é a soma dos logs.",
      conhecimento: "log (a · b) = log a + log b e log aⁿ = n · log a.",
    },
    {
      topico: "Equação logarítmica",
      subassunto: "Raiz fora das condições de existência",
      dificuldade: 5,
      raciocinio: "Juntar os logs, resolver e testar cada raiz.",
      enunciado:
        "Sobre as soluções reais da equação log₂ (x − 1) + log₂ (x + 1) = 3, é correto afirmar:",
      alternativas: [
        "somente x = −3",
        "somente x = 3",
        "x = −3 ou x = 3",
        "somente x = 4",
        "não há solução",
      ],
      correta: 1,
      explicacao:
        "(x − 1)(x + 1) = 2³ dá x² = 9, com x = 3 ou x = −3. Para x = −3, x − 1 é negativo, e o log não existe. Sobra x = 3.",
      explicacaoErradas:
        "“x = −3 ou x = 3” não testa as raízes. “somente x = −3” fica com a raiz inválida. “somente x = 4” soma os logaritmandos, em vez de multiplicar. “não há solução” descarta também o 3, que serve.",
      pegadinha:
        "Parar em x² = 9. Toda raiz de equação logarítmica precisa passar pelas condições de existência.",
      conhecimento: "O logaritmando tem de ser positivo.",
    },
    {
      topico: "Equação exponencial com logaritmo",
      subassunto: "Tempo para dobrar",
      dificuldade: 5,
      raciocinio: "Montar 1,1ᵗ = 2 e aplicar log dos dois lados.",
      enunciado:
        "O número de acidentes em um trecho cresce 10% ao ano. Sendo log 2 = 0,30 e log 1,1 = 0,04, o número de acidentes dobrará em quantos anos?",
      alternativas: ["0,012", "0,13", "3,33", "25", "7,5"],
      correta: 4,
      explicacao: "1,1ᵗ = 2 dá t · log 1,1 = log 2. Logo, t = 0,30 ÷ 0,04 = 7,5 anos.",
      explicacaoErradas:
        "“0,012” multiplica os logs. “0,13” divide ao contrário. “3,33” é 1 ÷ 0,30, e “25” é 1 ÷ 0,04.",
      pegadinha:
        "Dividir 100% por 10% e dizer 10 anos. O crescimento é sobre o valor já aumentado.",
      conhecimento: "Quando a incógnita está no expoente e as bases não se igualam, usa-se log.",
    },
    {
      topico: "Mudança de base",
      subassunto: "Bases que são potências de 2",
      dificuldade: 4,
      raciocinio: "Escrever 4 e 32 como potências de 2.",
      enunciado: "O valor de log₄ 32 é",
      alternativas: ["8", "5/2", "3", "2/5", "5"],
      correta: 1,
      explicacao: "4ˣ = 32 dá 2^(2x) = 2⁵. Logo, 2x = 5 e x = 5/2.",
      explicacaoErradas:
        "“8” divide 32 por 4. “2/5” inverte a fração. “5” é o log de 32 na base 2. “3” arredonda, mas 4³ = 64.",
      pegadinha:
        "Dividir o número pela base. O log é um expoente, e não uma divisão.",
      conhecimento: "Log de a na base b = log a ÷ log b, em qualquer base comum.",
    },
    {
      topico: "Condições de existência",
      subassunto: "Domínio com base variável",
      dificuldade: 5,
      raciocinio: "Exigir número positivo, base positiva e base diferente de 1.",
      enunciado: "O domínio da função f(x) = log de (5 − x) na base (x − 1) é",
      alternativas: [
        "1 < x < 5 e x ≠ 2",
        "1 < x < 5",
        "x > 1, com x ≠ 2 e x ≠ 5",
        "x < 5 e x ≠ 2",
        "2 < x < 5",
      ],
      correta: 0,
      explicacao:
        "5 − x > 0 dá x < 5. x − 1 > 0 dá x > 1. x − 1 ≠ 1 dá x ≠ 2. As três condições valem juntas.",
      explicacaoErradas:
        "“1 < x < 5” aceita x = 2, em que a base vale 1. “x > 1, com x ≠ 2 e x ≠ 5” deixa entrar valores acima de 5. “x < 5 e x ≠ 2” aceita base negativa. “2 < x < 5” exclui sem motivo os valores entre 1 e 2.",
      pegadinha:
        "Esquecer que a base não pode ser 1. Essa é a condição mais esquecida.",
      conhecimento: "Log de a na base b existe com a > 0, b > 0 e b ≠ 1.",
    },
    {
      topico: "Inequação logarítmica",
      subassunto: "Base entre 0 e 1",
      dificuldade: 5,
      raciocinio: "Inverter o sinal e juntar a condição de existência.",
      enunciado: "A solução da inequação log de (x − 1) na base 1/2 > −2 é",
      alternativas: ["x > 5", "1 < x < 5", "x < 5", "x > 1", "1 < x < 5/4"],
      correta: 1,
      explicacao:
        "−2 é o log de 4 na base 1/2, pois (1/2)⁻² = 4. Com base entre 0 e 1, o sinal inverte: x − 1 < 4. Com a condição x − 1 > 0, fica 1 < x < 5.",
      explicacaoErradas:
        "“x > 5” não inverte o sinal. “x < 5” inverte, mas esquece a condição de existência. “x > 1” usa só essa condição. “1 < x < 5/4” usa (1/2)² em vez de (1/2)⁻².",
      pegadinha:
        "Resolver a inequação e parar. O logaritmando também tem de ser positivo.",
      conhecimento: "Inequação logarítmica: resolva e faça a interseção com a condição de existência.",
    },
  ],
};

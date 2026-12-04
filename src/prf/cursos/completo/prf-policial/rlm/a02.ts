import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-02",
  resumo: {
    ideia:
      "Os conjuntos numéricos se encaixam: naturais dentro dos inteiros, inteiros dentro dos racionais, e racionais e irracionais formam os reais. A prova cobra classificar um número, as regras de par e ímpar e, principalmente, se uma operação “sempre” dá um número do mesmo conjunto. Para derrubar um “sempre”, basta um contraexemplo. São 10 blocos: naturais; inteiros; par e ímpar; racionais; irracionais e reais; complexos; operações: o que dá sempre; pegadinhas das questões; revisão: palavras de conjuntos; extra dos slides: conectivos lógicos.",
    itens: [
      {
        parte: "1. Naturais",
        termo: "Naturais (ℕ)",
        faz: "0, 1, 2, 3… Os números que surgem da necessidade de contar. Não têm negativos nem números “quebrados” (decimais). São infinitos.",
      },
      {
        termo: "O asterisco",
        faz: "O * tira o zero do conjunto: ℕ* = {1, 2, 3, …}.",
      },
      {
        termo: "Antecessor e sucessor",
        faz: "Sucessor é o número seguinte (a + 1); antecessor é o anterior (a − 1). Todo natural tem sucessor. O zero é o único natural sem antecessor natural.",
      },
      {
        termo: "Número primo",
        faz: "Natural com exatamente dois divisores naturais: 1 e ele mesmo. Exemplos: 2, 3, 5, 7, 11. O 1 não é primo (tem um divisor só), e o 2 é o único primo par.",
      },
      {
        parte: "2. Inteiros",
        termo: "Inteiros (ℤ)",
        faz: "Os naturais mais os negativos: …, −2, −1, 0, 1, 2… Todo natural é inteiro, mas nem todo inteiro é natural: ℕ ⊂ ℤ.",
      },
      {
        termo: "Símbolos de ℤ",
        faz: "ℤ* tira o zero. ℤ+ são os não negativos (0, 1, 2…). ℤ− são os não positivos (…, −2, −1, 0). Com * junto, sai também o zero: ℤ*+ = {1, 2, 3…}.",
        pista: "O zero está em ℤ+ e em ℤ−, porque não é positivo nem negativo.",
      },
      {
        termo: "Oposto",
        faz: "Número com o mesmo valor e sinal contrário: o oposto de 5 é −5. Somados, dão zero.",
      },
      {
        parte: "3. Par e ímpar",
        termo: "Par e ímpar",
        faz: "Par é 2n; ímpar é 2n + 1 (n inteiro). Par ± par = par; ímpar ± ímpar = par; ímpar ± par = ímpar.",
      },
      {
        termo: "Pelo último algarismo",
        faz: "Termina em 0, 2, 4, 6 ou 8: par. Termina em 1, 3, 5, 7 ou 9: ímpar. Vale também para negativos: −4 é par.",
      },
      {
        termo: "Consecutivos",
        faz: "Dois inteiros seguidos (x e x + 1) sempre têm um par e um ímpar. Por isso a soma deles, 2x + 1, é sempre ímpar.",
      },
      {
        termo: "Produto",
        faz: "Basta um fator par para o produto ser par. Ímpar × ímpar = ímpar. Então: se um produto é par, pelo menos um fator é par; se o cubo de um inteiro é ímpar, o número é ímpar.",
      },
      {
        termo: "Muitas parcelas",
        faz: "Numa soma, conte os ímpares: quantidade par de ímpares dá soma par; quantidade ímpar de ímpares dá soma ímpar. Os pares não mudam nada. Três ímpares e três pares: soma ímpar.",
      },
      {
        parte: "4. Racionais",
        termo: "Racionais (ℚ)",
        faz: "Podem ser escritos como fração a/b de inteiros, com b diferente de zero. Exemplos: 1/2 = 0,5; 5 = 5/1; −3/4.",
      },
      {
        termo: "Quem é racional",
        faz: "Os inteiros, os decimais finitos (como 743,84) e as dízimas periódicas. Todo inteiro é racional: ℤ ⊂ ℚ.",
      },
      {
        termo: "Dízima periódica",
        faz: "Decimal infinito com repetição. É racional, porque vira fração. Exemplos: 0,333…; 1,6767…; 0,2222…",
      },
      {
        termo: "Fração geratriz",
        faz: "É a fração que gera a dízima. Na dízima simples, o denominador tem um 9 por algarismo do período: 0,222… = 2/9; 0,333… = 3/9 = 1/3.",
        pista: "As dízimas têm aula própria (aula 5, frações).",
      },
      {
        parte: "5. Irracionais e reais",
        termo: "Irracionais",
        faz: "Decimal infinito e não periódico: √2, π, e. Não viram fração de inteiros.",
        pista: "Símbolo: 𝕀 ou ℝ − ℚ (os reais que não são racionais).",
      },
      {
        termo: "Os irracionais famosos",
        faz: "π ≈ 3,14159…; o número e (de Euler) ≈ 2,71828…; a razão áurea φ = (1 + √5)/2 ≈ 1,618…",
      },
      {
        termo: "Raízes",
        faz: "Raiz não exata é irracional: √2, √3, √5. Raiz exata não é: √4 = 2 é natural.",
      },
      {
        termo: "Reais (ℝ)",
        faz: "Racionais e irracionais juntos: todos os números do dia a dia. Raiz quadrada de negativo fica fora.",
        pista: "Cadeia: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Os irracionais ficam ao lado dos racionais, sem se misturar.",
      },
      {
        termo: "Intervalos",
        faz: "Colchete fechado inclui o extremo; parêntese ou colchete aberto não inclui. [−7, 5] são todos os reais de −7 a 5, com os dois extremos.",
      },
      {
        parte: "6. Complexos",
        termo: "Complexos (ℂ)",
        faz: "Números da forma z = a + bi, com a e b reais e i = √−1 (unidade imaginária).",
      },
      {
        termo: "Real é complexo",
        faz: "Com b = 0, sobra z = a: todo real é complexo (ℝ ⊂ ℂ). O contrário não vale: 2 + i é complexo e não é real.",
      },
      {
        parte: "7. Operações: o que dá sempre",
        termo: "Soma",
        faz: "Sempre fecha em ℕ, ℤ, ℚ e ℝ. Nos irracionais, não: (3 + √5) + (3 − √5) = 6.",
      },
      {
        termo: "Subtração",
        faz: "Sempre fecha em ℤ, ℚ e ℝ. Em ℕ, não: 10 − 100 = −90. Nos irracionais, também não: (√3 + 1) − √3 = 1.",
      },
      {
        termo: "Multiplicação",
        faz: "Sempre fecha em ℕ, ℤ, ℚ e ℝ. Nos irracionais, não: √2 × √8 = √16 = 4.",
      },
      {
        termo: "Divisão",
        faz: "Sempre fecha só em ℚ e ℝ (sem dividir por zero). Em ℕ: 1 ÷ 2 = 0,5. Em ℤ: 5 ÷ (−2) = −2,5. Nos irracionais: √50 ÷ √2 = √25 = 5.",
        pista: "De dois irracionais divididos, só se garante que o resultado é real.",
      },
      {
        termo: "Racional com irracional",
        faz: "Racional ± irracional dá sempre irracional. Racional diferente de zero × irracional também dá sempre irracional: 3 × √2 é irracional.",
        pista: "Com o zero não vale: 0 × √2 = 0.",
      },
      {
        termo: "Contraexemplo",
        faz: "Para mostrar que um “sempre” é falso, basta um caso que não funciona. Para irracionais, os casos mais usados são raízes que se completam (√2 × √8) e somas que se cancelam (a + √2 com a − √2).",
      },
      {
        parte: "8. Pegadinhas das questões",
        termo: "Soma racional",
        faz: "A soma pode ser racional sem que as parcelas sejam: (2 + √3) + (2 − √3) = 4. Logo, “a + b é racional só se a e b forem racionais” está errado.",
      },
      {
        termo: "Raiz de número entre 0 e 1",
        faz: "A raiz fica maior que o número: √0,04 = 0,2 e √0,8 ≈ 0,89. Se M² = 0,8, então M é irracional, mas maior que 0,8.",
      },
      {
        termo: "Raiz dentro de raiz",
        faz: "Parecer irracional não basta. Exemplo: 4 + 2√3 = (1 + √3)² e 4 − 2√3 = (√3 − 1)². Então √(4 + 2√3) − √(4 − 2√3) = (1 + √3) − (√3 − 1) = 2, racional.",
        pista: "Outra saída: chame a expressão de x, eleve ao quadrado e use (a + b)(a − b) = a² − b². No fim, descarte o sinal que não faz sentido.",
      },
      {
        termo: "Comparar decimais",
        faz: "Compare casa por casa: e = 2,7182… é menor que 2,72. E a diferença entre e e uma dízima periódica (racional) é irracional.",
      },
      {
        termo: "Quadrado e desigualdade",
        faz: "Com negativos, a > b não garante a² > b². Exemplo: 1 > −2, mas 1² = 1 é menor que (−2)² = 4.",
      },
      {
        termo: "Menor elemento",
        faz: "Todo conjunto não vazio de naturais (ou de inteiros positivos) tem um menor elemento. Nos racionais e nos reais isso falha: no intervalo aberto (10, 15) sempre existe um número mais perto de 10, e não há um menor.",
      },
      {
        parte: "9. Revisão: palavras de conjuntos",
        termo: "Não A",
        faz: "Tudo o que está fora de A: o complementar de A.",
      },
      {
        termo: "A mas não B",
        faz: "O que está em A e fora de B: A − B.",
      },
      {
        termo: "Nem A nem B",
        faz: "O que está fora dos dois: o complementar de A ∪ B, que é igual a A' ∩ B'.",
      },
      {
        parte: "10. Extra dos slides: conectivos lógicos",
        termo: "Conectivos",
        faz: "~ ou ¬ é “não” (negação). ∧ é “e” (conjunção). ∨ é “ou” (disjunção). → é “se…, então…” (condicional). ↔ é “se e somente se” (bicondicional).",
      },
      {
        termo: "Ordem dos conectivos",
        faz: "Sem parênteses, resolve-se primeiro ~, depois ∧, depois ∨, depois → e, por último, ↔. Parênteses vêm antes de tudo. Assim, ~p → q ∧ r se lê (~p) → (q ∧ r).",
        pista: "Alguns materiais põem ∧ e ∨ no mesmo nível. Quando há risco de dúvida, a questão costuma trazer parênteses.",
      },
    ],
    cuidado:
      "Parecer irracional não basta: faça a conta antes. √2 · √8 = 4 e √0,04 = 0,2, e os dois resultados são racionais. Para derrubar um “sempre”, basta um contraexemplo. O que vale sempre: racional com racional (+, −, × e ÷ por número diferente de zero) dá racional; racional com irracional (+ e −, ou × por racional diferente de zero) dá irracional.",
  },
  questoes: [
    {
      topico: "Números irracionais",
      subassunto: "Operações entre racionais e irracionais",
      dificuldade: 5,
      raciocinio: "Procurar um contraexemplo para cada “sempre” e “nunca”.",
      enunciado: "Sobre as operações com números reais, assinale a afirmação verdadeira.",
      alternativas: [
        "A soma de dois números irracionais é sempre um número irracional.",
        "O produto de dois números irracionais é sempre um número irracional.",
        "A soma de um número racional com um irracional é sempre irracional.",
        "O produto de um número racional por um irracional é sempre irracional.",
        "O quociente de dois números irracionais nunca resulta em número inteiro.",
      ],
      correta: 2,
      explicacao:
        "Se a soma de um racional com um irracional fosse racional, o irracional seria a diferença de dois racionais, e isso daria um racional. Logo, a soma é irracional.",
      explicacaoErradas:
        "√2 + (−√2) = 0 derruba a soma de dois irracionais. √2 · √2 = 2 derruba o produto. 0 · √2 = 0 derruba o produto por racional. √8 ÷ √2 = 2 derruba o quociente.",
      pegadinha:
        "Esquecer o zero. Multiplicar um irracional por racional diferente de zero dá irracional, mas multiplicar por zero dá zero.",
      conhecimento:
        "Em afirmações com “sempre” e “nunca”, um único contraexemplo basta para mostrar que são falsas.",
    },
    {
      topico: "Números racionais",
      subassunto: "Fração geratriz de dízima composta",
      dificuldade: 4,
      raciocinio: "Separar o que se repete do que vem antes dele e eliminar o período por subtração.",
      enunciado: "A fração irredutível que representa a dízima periódica 1,2333… é",
      alternativas: ["37/30", "37/33", "11/9", "122/99", "123/100"],
      correta: 0,
      explicacao:
        "Com x = 1,2333…, temos 100x = 123,33… e 10x = 12,33…. Subtraindo, 90x = 111, logo x = 111/90 = 37/30.",
      explicacaoErradas:
        "“37/33” usa 99 no lugar de 90. “11/9” vale 1,222…, e “122/99” vale 1,2323…. “123/100” corta a dízima e vale exatamente 1,23.",
      pegadinha:
        "Tratar o 2 como parte do período. Só o 3 se repete, então a dízima é composta, e o denominador é 90.",
      conhecimento:
        "Dízima composta: o número inteiro até o período menos a parte que não se repete, sobre noves e zeros.",
    },
    {
      topico: "Par e ímpar",
      subassunto: "Paridade de expressões",
      dificuldade: 5,
      raciocinio: "Fatorar a expressão e olhar para dois inteiros consecutivos.",
      enunciado: "Para qualquer número inteiro n, é correto afirmar que",
      alternativas: [
        "n² + 1 é sempre ímpar",
        "n² + n é sempre par",
        "n³ − n é sempre ímpar",
        "2n + 1 é sempre primo",
        "n² + n + 1 é sempre par",
      ],
      correta: 1,
      explicacao:
        "n² + n = n(n + 1). Entre dois inteiros consecutivos, um é par, e por isso o produto é par.",
      explicacaoErradas:
        "Com n = 1, n² + 1 = 2, que é par. n³ − n = (n − 1)n(n + 1) é sempre par. Com n = 4, 2n + 1 = 9, que não é primo. n² + n + 1 é um par mais 1, ou seja, sempre ímpar.",
      pegadinha:
        "Testar só um valor e generalizar. Teste um par e um ímpar, ou fatore a expressão.",
      conhecimento: "O produto de dois inteiros consecutivos é sempre par.",
    },
    {
      topico: "Classificação dos números",
      subassunto: "Resultado que muda a classificação",
      dificuldade: 4,
      raciocinio: "Calcular cada valor antes de classificar.",
      enunciado:
        "Considere os números √2 · √8, 0,999…, √0,04, π + 1 e −√16. Assinale a afirmação correta.",
      alternativas: [
        "√2 · √8 é irracional, pois os dois fatores são irracionais.",
        "0,999… é menor que 1 e, por isso, não representa um inteiro.",
        "√0,04 é irracional, pois 0,04 não é um quadrado perfeito.",
        "−√16 é um número inteiro, mas não é um número natural.",
        "π + 1 é racional, pois resulta da soma de dois números reais.",
      ],
      correta: 3,
      explicacao: "−√16 = −4. É inteiro e negativo, portanto não é natural.",
      explicacaoErradas:
        "√2 · √8 = √16 = 4. 0,999… é exatamente 1. √0,04 = 0,2, que é racional. π + 1 é a soma de um irracional com um racional, logo é irracional.",
      pegadinha:
        "Ver um radical e concluir que o número é irracional. A raiz pode ser exata.",
      conhecimento: "0,999… = 9/9 = 1. Uma dízima pode representar um número inteiro.",
    },
    {
      topico: "Intervalos reais",
      subassunto: "Diferença de intervalos",
      dificuldade: 5,
      raciocinio: "Marcar os dois intervalos na reta e ver o que sobra de A depois de retirar B.",
      enunciado:
        "Sejam A = [−2, 3[ e B = ]1, 5]. O número de valores inteiros que pertencem a A − B é",
      alternativas: ["1", "3", "4", "5", "8"],
      correta: 2,
      explicacao:
        "Retirando de A os números maiores que 1, sobra [−2, 1]. Como 1 não está em B, ele continua em A − B. Os inteiros são −2, −1, 0 e 1: quatro valores.",
      explicacaoErradas:
        "“1” conta os inteiros de A ∩ B, só o 2. “3” exclui o 1 por engano. “5” conta os inteiros do próprio A. “8” conta os inteiros de A ∪ B.",
      pegadinha:
        "Ver o 1 como extremo aberto e retirá-lo. Ele é aberto em B, justamente por isso não sai de A.",
      conhecimento:
        "Extremo aberto em B significa que aquele valor não pertence a B, então ele não é retirado na diferença.",
    },
    {
      topico: "Números racionais",
      subassunto: "Posição de um algarismo na dízima",
      dificuldade: 5,
      raciocinio: "Achar o período e usar o resto da divisão da posição pelo tamanho do período.",
      enunciado:
        "A fração 1/7 tem a representação decimal 0,142857142857…. O algarismo que ocupa a 100ª casa depois da vírgula é",
      alternativas: ["1", "2", "4", "7", "8"],
      correta: 4,
      explicacao:
        "O período tem 6 algarismos. Como 100 = 6 · 16 + 4, a 100ª casa é o 4º algarismo do período: 8.",
      explicacaoErradas:
        "“1” seria resto 1, “4” seria resto 2, “2” seria resto 3 e “7” seria resto 0. O resto correto é 4.",
      pegadinha:
        "Usar o quociente 16 em vez do resto. Quem indica a posição dentro do período é o resto.",
      conhecimento:
        "Em uma sequência que se repete, a posição é dada pelo resto. Resto zero indica o último termo do período.",
    },
  ],
};

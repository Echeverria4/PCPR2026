import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-03",
  resumo: {
    ideia:
      "Esta aula é a base de todas as contas: as quatro operações, os sinais, as potências, as raízes e as expressões com letras. A maioria dos erros de prova vem de sinal, da ordem errada ou de um produto notável aberto pela metade. São 12 blocos: soma e subtração; regras de sinais; multiplicação; divisão; potências; raízes; racionalização; ordem das operações; situações-problema; expressões algébricas; produtos notáveis; fatoração.",
    itens: [
      {
        parte: "1. Soma e subtração",
        termo: "Soma",
        faz: "Junta duas ou mais parcelas num só número. Arme uma conta embaixo da outra, unidade embaixo de unidade, e comece pela direita. Passou de 9, “vai um” para a coluna ao lado: 68 + 47 = 115.",
      },
      {
        termo: "Propriedades da soma",
        faz: "Elemento neutro: somar 0 não muda nada (x + 0 = x). Comutativa: a ordem não muda o resultado (3 + 8 = 8 + 3). Associativa: com três ou mais parcelas, pode somar em qualquer agrupamento. Fechamento: soma de naturais dá natural; o mesmo vale em ℤ, ℚ e ℝ.",
        pista: "Os irracionais não têm fechamento: (2 + √3) + (2 − √3) = 4.",
      },
      {
        termo: "Subtração",
        faz: "Retira uma quantidade de outra. O primeiro número é o minuendo; o segundo, o subtraendo; o resultado, a diferença. Se o algarismo de cima for menor, “pegue emprestado” do vizinho da esquerda: 243 − 68 = 175.",
      },
      {
        termo: "O que a subtração não tem",
        faz: "Não é comutativa (9 − 4 ≠ 4 − 9) nem associativa: (9 − 4) − 2 = 3, mas 9 − (4 − 2) = 7. O zero só é neutro à direita: x − 0 = x, mas 0 − x = −x.",
      },
      {
        termo: "Decimais",
        faz: "Na soma e na subtração, alinhe as vírgulas e complete com zeros: 120 + 3,75 vira 120,00 + 3,75 = 123,75. Na multiplicação, as casas se somam: 0,2 × 0,03 = 0,006. Na divisão, iguale as casas e tire a vírgula: 1,2 ÷ 0,04 = 120 ÷ 4 = 30.",
        pista: "Decimal vira fração: 0,25 = 25/100 = 1/4.",
      },
      {
        parte: "2. Regras de sinais",
        termo: "Somar com sinais",
        faz: "Sinais iguais: some e repita o sinal: (−7) + (−5) = −12. Sinais diferentes: subtraia e fique com o sinal do número “maior” sem o sinal: (−9) + 4 = −5.",
      },
      {
        termo: "Menos antes do parêntese",
        faz: "Um sinal de menos na frente do parêntese troca o sinal de tudo o que está dentro: 15 − (−4) = 15 + 4 = 19; 10 − (3 − 8) = 10 − 3 + 8 = 15.",
      },
      {
        termo: "Jogo de sinais",
        faz: "Na multiplicação e na divisão: sinais iguais dão +; sinais diferentes dão −. (−6) × (−3) = 18; (−20) ÷ 4 = −5.",
        pista: "Muitos fatores negativos: quantidade par de negativos dá +; quantidade ímpar dá −.",
      },
      {
        termo: "Base negativa",
        faz: "(−2)⁴ = 16, porque o sinal está na base. −2⁴ = −16, porque o sinal fica fora da potência. Com expoente ímpar, o negativo continua negativo: (−2)³ = −8.",
      },
      {
        parte: "3. Multiplicação",
        termo: "Multiplicação",
        faz: "É somar o mesmo número várias vezes: 4 × 3 = 4 + 4 + 4 = 12. Os números são os fatores e o resultado é o produto. Na conta armada, cada algarismo de baixo multiplica todos os de cima, e cada nova linha anda uma casa para a esquerda: 46 × 23 = 138 + 920 = 1058.",
        pista: "Saber a tabuada de cor poupa tempo em toda a matéria.",
      },
      {
        termo: "Propriedades da multiplicação",
        faz: "Elemento neutro é o 1 (x × 1 = x), não o 0. Comutativa (a ordem dos fatores não muda o produto) e associativa valem. Fechamento vale em ℕ, ℤ, ℚ e ℝ, mas não nos irracionais (√2 × √2 = 2).",
        pista: "Qualquer número vezes 0 dá 0.",
      },
      {
        termo: "Elemento inverso",
        faz: "É o número que, multiplicado pelo original, dá 1: o inverso de x é 1/x. O inverso de 4 é 1/4, porque 4 × 1/4 = 1. O zero não tem inverso.",
      },
      {
        termo: "Distributiva e evidência",
        faz: "Distributiva: o número de fora multiplica cada parcela de dentro: 3 × (x + 5) = 3x + 15. O caminho de volta é pôr em evidência o que se repete: 2 + 2x = 2 × (1 + x).",
      },
      {
        parte: "4. Divisão",
        termo: "Termos da divisão",
        faz: "Dividendo (o número dividido), divisor (por quanto se divide), quociente (o resultado) e resto (o que sobra). Resto zero: divisão exata. Resto diferente de zero: divisão não exata.",
        pista: "Não existe divisão por zero.",
      },
      {
        termo: "Relação fundamental",
        faz: "Dividendo = divisor × quociente + resto, e o resto é sempre menor que o divisor. Exemplo: 100 ÷ 7 dá quociente 14 e resto 2, porque 7 × 14 + 2 = 100.",
        pista: "Para achar o divisor: (dividendo − resto) ÷ quociente. Se 250 ÷ a dá quociente 12 e resto 10, então a = 240 ÷ 12 = 20.",
      },
      {
        termo: "Conta armada",
        faz: "Comece pela esquerda. Pergunte quantas vezes o divisor cabe no pedaço, sem passar. Subtraia, desça o próximo algarismo e repita. Se o número formado for menor que o divisor, ponha 0 no quociente e desça mais um: 1236 ÷ 12 = 103.",
      },
      {
        parte: "5. Potências",
        termo: "Potência",
        faz: "É multiplicar a base por ela mesma tantas vezes quanto diz o expoente: 3⁴ = 3 × 3 × 3 × 3 = 81. Em 3⁴, 3 é a base, 4 é o expoente e 81 é a potência.",
        pista: "“Exponenciação” é outro nome para potenciação.",
      },
      {
        termo: "Valores para decorar",
        faz: "Quadrados de 1 a 15: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Potências de 2: 2, 4, 8, 16, 32, 64, 128, 256, 512 e 2¹⁰ = 1024.",
      },
      {
        termo: "Propriedades da potência",
        faz: "Mesma base: no produto, soma os expoentes (2⁵ × 2³ = 2⁸); na divisão, subtrai (3⁷ ÷ 3⁵ = 3²). Potência de potência: multiplica os expoentes ((5²)³ = 5⁶).",
      },
      {
        termo: "Potência de produto e de fração",
        faz: "O expoente vai para cada fator: (2 × 5)³ = 2³ × 5³ = 8 × 125 = 1000. Na fração, vai para cima e para baixo: (2/3)² = 4/9.",
      },
      {
        termo: "Expoente zero e negativo",
        faz: "a⁰ = 1, com a diferente de zero. Expoente negativo inverte a base: 2⁻³ = 1/8; 10⁻² = 0,01; (2/3)⁻² = (3/2)² = 9/4.",
        pista: "0 elevado a qualquer expoente positivo dá 0; 1 elevado a qualquer expoente dá 1.",
      },
      {
        termo: "Base entre 0 e 1",
        faz: "A potência fica menor que o número: 0,3² = 0,09. A raiz fica maior: √0,09 = 0,3. Por isso, “∛x < √x” só vale para x maior que 1. Com x = 1/64: √x = 1/8 e ∛x = 1/4, que é maior.",
      },
      {
        termo: "Expoente não se distribui na soma",
        faz: "(3 + 4)² = 49, mas 3² + 4² = 25. Na diferença também não: 2³ − 1³ = 7, mas (2 − 1)³ = 1. Resolva primeiro o que está no parêntese.",
      },
      {
        termo: "Soma de potências de 2",
        faz: "Todo natural a partir de 1 se escreve, de um só jeito, como soma de potências de 2 diferentes: 22 = 16 + 4 + 2 = 2⁴ + 2² + 2¹. O 2⁰ = 1 só entra quando o número é ímpar.",
      },
      {
        parte: "6. Raízes",
        termo: "Raiz",
        faz: "É a volta da potência: ⁿ√a = b quando bⁿ = a. √49 = 7 (7² = 49); ∛125 = 5; ⁴√81 = 3. O número de fora é o índice; o de dentro, o radicando.",
        pista: "Raiz quadrada não exata é irracional: √2 ≈ 1,414.",
      },
      {
        termo: "Raiz como potência",
        faz: "ⁿ√(aᵐ) = a^(m/n). O expoente de dentro vai para cima; o índice de fora vai para baixo. ∛(8²) = 8^(2/3) = 2² = 4; 144^(1/2) = √144 = 12.",
        pista: "Virou potência, valem todas as propriedades das potências.",
      },
      {
        termo: "Produto e divisão de raízes",
        faz: "Com o mesmo índice, junte os radicandos: √3 × √12 = √36 = 6; ∛54 ÷ ∛2 = ∛27 = 3.",
      },
      {
        termo: "Potência de raiz e raiz de raiz",
        faz: "O expoente pode entrar na raiz: (√5)⁴ = √(5⁴) = √625 = 25. Raiz de raiz: multiplique os índices: √(∛64) = ⁶√64 = 2.",
      },
      {
        termo: "Simplificar raiz",
        faz: "Separe um fator que tenha raiz exata: √18 = √(9 × 2) = 3√2; √72 = √(36 × 2) = 6√2.",
      },
      {
        termo: "Radiciação",
        faz: "Só se somam raízes iguais: 2√3 + 5√3 = 7√3. Raízes diferentes ficam como estão: √2 + √3 não é √5. Simplifique antes, para ver se ficam iguais: √50 = 5√2.",
        pista: "√(a + b) não é igual a √a + √b.",
      },
      {
        parte: "7. Racionalização",
        termo: "Racionalização",
        faz: "Tira a raiz do denominador sem mudar o valor, multiplicando em cima e embaixo pelo mesmo número. Raiz quadrada sozinha: multiplique por ela: 6/√3 = 6√3/3 = 2√3.",
      },
      {
        termo: "Conjugado",
        faz: "Denominador com soma ou diferença com raiz: multiplique pelo conjugado (troque o sinal do meio). 2/(√3 + 1) = 2(√3 − 1)/(3 − 1) = √3 − 1. E 1/(√5 − 2) = (√5 + 2)/(5 − 4) = √5 + 2.",
        pista: "Funciona porque (a + b)(a − b) = a² − b² faz a raiz sumir.",
      },
      {
        termo: "Raiz de outro índice",
        faz: "Complete o expoente até ele igualar o índice: 1/∛2 = ∛4/(∛2 × ∛4) = ∛4/∛8 = ∛4/2.",
      },
      {
        parte: "8. Ordem das operações",
        termo: "Ordem das operações",
        faz: "Primeiro os sinais de agrupamento: parênteses ( ), depois colchetes [ ], por fim chaves { }. Dentro de cada um: potência e raiz; depois multiplicação e divisão; por fim, soma e subtração.",
      },
      {
        termo: "Da esquerda para a direita",
        faz: "Multiplicação e divisão têm o mesmo peso: faça na ordem em que aparecem. Soma e subtração também. 24 ÷ 4 × 2 = 6 × 2 = 12 (não 3). 10 − 4 + 3 = 9 (não 3).",
      },
      {
        termo: "Exemplo completo",
        faz: "2 + 3 × [8 − (1 + 2)²]: parêntese, 1 + 2 = 3; potência, 3² = 9; colchete, 8 − 9 = −1; multiplicação, 3 × (−1) = −3; soma, 2 − 3 = −1.",
      },
      {
        parte: "9. Situações-problema",
        termo: "Do texto para a conta",
        faz: "Leia, separe os dados e escreva a conta antes de calcular. Converta as unidades primeiro: 1 h 20 min = 80 min; 0,5 h = 30 min; (0,5)³ h = 0,125 h = 7,5 min.",
      },
      {
        termo: "Parte fixa e parte variável",
        faz: "Valor = parte fixa + preço por unidade × quantidade. Taxa de R$ 40 mais R$ 12 por pessoa, com 25 pessoas: 40 + 12 × 25 = 40 + 300 = R$ 340.",
      },
      {
        termo: "Contar ligações",
        faz: "Se cada item é atendido por vários, multiplique para achar o total de atendimentos e depois divida. 12 turmas, cada uma com 3 instrutores: 36 atendimentos. Divididos igualmente por 9 instrutores, dão 4 turmas para cada.",
      },
      {
        termo: "Menor quantidade",
        faz: "Para usar o menor número de notas ou pacotes, comece pelo maior valor. R$ 380 em notas de 100, 50, 20 e 10: 3 de 100, 1 de 50, 1 de 20 e 1 de 10, ou seja, 6 notas.",
        pista: "Se sobrar um resto impossível, volte uma unidade do maior. 33 kg em pacotes de 5 kg e 2 kg: 6 de 5 deixa 3 kg (não fecha); 5 de 5 deixa 8 kg = 4 de 2. Total: 9 pacotes.",
      },
      {
        termo: "“Pelo menos” em grupos",
        faz: "Some todos os grupos que cumprem a condição. Se 5 fizeram 1 curso, 12 fizeram 2 e 30 fizeram 3 ou mais, então fizeram pelo menos 2 cursos 12 + 30 = 42 pessoas.",
      },
      {
        termo: "Acertos e erros",
        faz: "Monte duas contas e some uma com a outra. Prova de 20 questões, todas respondidas, +3 por acerto e −1 por erro, nota 40: A + E = 20 e 3A − E = 40. Somando: 4A = 60, logo A = 15 e E = 5.",
      },
      {
        parte: "10. Expressões algébricas",
        termo: "Expressão algébrica",
        faz: "Conta com números e letras. Cada parcela é um termo algébrico, com coeficiente (o número) e parte literal (as letras). Em 7x²y, o coeficiente é 7 e a parte literal é x²y.",
      },
      {
        termo: "Monômio a polinômio",
        faz: "Pelo número de termos: monômio tem 1 (5ab); binômio, 2 (x + 3); trinômio, 3 (x² − x + 1); polinômio, mais de 3.",
      },
      {
        termo: "Valor numérico",
        faz: "Troque cada letra pelo número, sempre entre parênteses quando for negativo. Com x = −2 e y = 3: x² + 2y = (−2)² + 2 × 3 = 4 + 6 = 10; x³ + y = −8 + 3 = −5.",
      },
      {
        termo: "Termos semelhantes",
        faz: "Têm a mesma parte literal, com as mesmas letras e os mesmos expoentes: 4ab e −9ab são semelhantes; x²y e xy² não são. Só termos semelhantes se somam: 5x + 2y + 3x = 8x + 2y.",
      },
      {
        termo: "Distributiva com letras",
        faz: "Multiplique e depois junte os semelhantes: 3(x − 2y) + 2(4x + y) = 3x − 6y + 8x + 2y = 11x − 4y.",
      },
      {
        parte: "11. Produtos notáveis",
        termo: "Quadrado da soma e da diferença",
        faz: "(a ± b)² = a² ± 2ab + b². O termo do meio nunca some: (x + 3)² = x² + 6x + 9.",
      },
      {
        termo: "Produto da soma pela diferença",
        faz: "(a + b)(a − b) = a² − b².",
        pista: "Serve para contas grandes de cabeça: 51 × 49 = 50² − 1² = 2499. E (30 + √3)² − (30 − √3)² = 60 × 2√3 = 120√3.",
      },
      {
        termo: "Cubo da soma e da diferença",
        faz: "(a + b)³ = a³ + 3a²b + 3ab² + b³ e (a − b)³ = a³ − 3a²b + 3ab² − b³. Exemplo: (x + 2)³ = x³ + 6x² + 12x + 8.",
      },
      {
        termo: "Soma e diferença de cubos",
        faz: "a³ − b³ = (a − b)(a² + ab + b²) e a³ + b³ = (a + b)(a² − ab + b²). Assim, (x³ − 8) ÷ (x − 2) = x² + 2x + 4.",
      },
      {
        termo: "Raiz que esconde um quadrado",
        faz: "Algumas raízes guardam um produto notável: 7 − 2√6 = 6 − 2√6 + 1 = (√6 − 1)². Logo, √(7 − 2√6) = √6 − 1.",
        pista: "Procure dois números cuja soma é o número de fora e cujo produto é o de dentro da raiz (aqui, 6 + 1 = 7 e 6 × 1 = 6).",
      },
      {
        parte: "12. Fatoração",
        termo: "Fatoração",
        faz: "É o caminho inverso: escrever a expressão como produto, para simplificar.",
      },
      {
        termo: "Fator comum",
        faz: "Ponha em evidência o que aparece em todos os termos: 6a²b − 9ab = 3ab(2a − 3).",
      },
      {
        termo: "Agrupamento",
        faz: "Separe em pares, tire o comum de cada par e depois o parêntese que se repete: ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).",
      },
      {
        termo: "Soma e produto",
        faz: "Para fatorar x² + Sx + P, ache dois números com soma S e produto P. x² − 2x − 15: −5 e 3 (soma −2, produto −15), então (x − 5)(x + 3).",
        pista: "Tire antes o fator comum: x⁴ − 5x³ − 14x² = x²(x² − 5x − 14) = x²(x − 7)(x + 2).",
      },
      {
        termo: "Trinômio quadrado perfeito",
        faz: "É a volta do quadrado da soma: x² + 10x + 25 = (x + 5)², porque 10x = 2 × x × 5.",
      },
      {
        termo: "Simplificar fração com letras",
        faz: "Fatore em cima e embaixo e corte o fator igual (que não pode ser zero): (x² − 9)/(x + 3) = (x + 3)(x − 3)/(x + 3) = x − 3, com x ≠ −3.",
      },
    ],
    cuidado:
      "Ao elevar (x + 1/x) ao quadrado, o termo do meio vale 2 e não some: (x + 1/x)² = x² + 2 + 1/x². Também caem muito: −3² = −9, mas (−3)² = 9; multiplicação e divisão seguem a ordem em que aparecem (24 ÷ 4 × 2 = 12); e √(a + b) não é √a + √b.",
  },
  questoes: [
    {
      topico: "Potenciação",
      subassunto: "Sinal em base negativa",
      dificuldade: 4,
      raciocinio: "Ver se o sinal está dentro ou fora dos parênteses em cada potência.",
      enunciado: "O valor de −2⁴ + (−2)⁴ − (−2)³ − 2⁰ é",
      alternativas: ["−9", "7", "8", "9", "39"],
      correta: 1,
      explicacao:
        "−2⁴ = −16; (−2)⁴ = 16; −(−2)³ = −(−8) = 8; −2⁰ = −1. A soma é −16 + 16 + 8 − 1 = 7.",
      explicacaoErradas:
        "“39” lê −2⁴ como 16. “−9” troca o sinal de −(−2)³. “8” toma 2⁰ como zero, e “9” soma 1 em vez de subtrair.",
      pegadinha:
        "Tratar −2⁴ como (−2)⁴. Sem parênteses, a potência vale só para o 2.",
      conhecimento:
        "Base negativa com expoente par dá positivo, com expoente ímpar dá negativo. Sem parênteses, o sinal fica de fora.",
    },
    {
      topico: "Potenciação",
      subassunto: "Propriedades com expoente desconhecido",
      dificuldade: 5,
      raciocinio: "Escrever 4 como 2² e usar o valor dado de 2ˣ.",
      enunciado: "Se 2ˣ = 5, o valor de 4ˣ⁺¹ é",
      alternativas: ["20", "25", "50", "400", "100"],
      correta: 4,
      explicacao: "4ˣ⁺¹ = 4 · 4ˣ = 4 · (2²)ˣ = 4 · (2ˣ)² = 4 · 25 = 100.",
      explicacaoErradas:
        "“20” faz 4 · 5, sem elevar 2ˣ ao quadrado. “25” esquece o fator 4. “50” dobra 25 em vez de multiplicar por 4. “400” multiplica por 16.",
      pegadinha:
        "Trocar 4ˣ por 2ˣ. Quando a base dobra de 2 para 4, a potência vira o quadrado de 2ˣ.",
      conhecimento: "(aᵐ)ⁿ = aᵐⁿ e aᵐ⁺ⁿ = aᵐ · aⁿ.",
    },
    {
      topico: "Produtos notáveis",
      subassunto: "Quadrado da soma com inverso",
      dificuldade: 5,
      raciocinio: "Elevar a igualdade ao quadrado e isolar o que foi pedido.",
      enunciado: "Se x + 1/x = 5, então x² + 1/x² vale",
      alternativas: ["23", "10", "24", "25", "27"],
      correta: 0,
      explicacao:
        "(x + 1/x)² = x² + 2 · x · (1/x) + 1/x² = x² + 2 + 1/x². Logo, 25 = x² + 2 + 1/x², e o valor é 23.",
      explicacaoErradas:
        "“25” esquece o termo do meio. “27” soma 2 em vez de subtrair. “10” dobra o 5 em vez de elevar ao quadrado. “24” subtrai só 1, sem dobrar o produto x · (1/x).",
      pegadinha:
        "Elevar cada parcela ao quadrado e pular o termo do meio. O produto x · (1/x) vale 1, e o termo do meio vale 2.",
      conhecimento: "(a + b)² = a² + 2ab + b².",
    },
    {
      topico: "Produtos notáveis",
      subassunto: "Diferença de quadrados no cálculo",
      dificuldade: 4,
      raciocinio: "Ver a conta como a² − b² e trocar pelo produto da soma pela diferença.",
      enunciado: "O valor de 1.002² − 998² é",
      alternativas: ["16", "2.000", "4.000", "8.000", "16.000"],
      correta: 3,
      explicacao: "a² − b² = (a + b)(a − b) = 2.000 · 4 = 8.000.",
      explicacaoErradas:
        "“16” eleva a diferença ao quadrado, pois (1.002 − 998)² = 16. “2.000” é só a soma. “4.000” usa a diferença como 2, e “16.000” usa a diferença como 8.",
      pegadinha:
        "Fazer (a − b)². Esse é outro produto notável, com um valor bem diferente de a² − b².",
      conhecimento: "a² − b² = (a + b)(a − b).",
    },
    {
      topico: "Expressões numéricas",
      subassunto: "Ordem das operações",
      dificuldade: 4,
      raciocinio: "Resolver de dentro para fora, com potência antes de subtração e divisão antes de subtração.",
      enunciado: "O valor de 2 + 3 · [12 − (8 − 2²) ÷ 2] é",
      alternativas: ["−16", "14", "32", "38", "50"],
      correta: 2,
      explicacao:
        "8 − 4 = 4; 4 ÷ 2 = 2; 12 − 2 = 10; 3 · 10 = 30; 2 + 30 = 32.",
      explicacaoErradas:
        "“50” soma 2 + 3 antes de multiplicar. “14” subtrai antes de dividir, com (12 − 4) ÷ 2. “−16” calcula (8 − 2)² em vez de 8 − 2². “38” ignora tudo o que está nos parênteses e faz 2 + 3 · 12.",
      pegadinha:
        "Ler da esquerda para a direita. A multiplicação vem antes da soma, mesmo aparecendo depois dela.",
      conhecimento:
        "Primeiro parênteses, colchetes e chaves. Dentro deles: potência e raiz, multiplicação e divisão, soma e subtração.",
    },
    {
      topico: "Radiciação",
      subassunto: "Soma de raízes depois de simplificar",
      dificuldade: 4,
      raciocinio: "Tirar da raiz o maior quadrado perfeito de cada número.",
      enunciado: "O valor de √50 − √18 + √8 é",
      alternativas: ["6√2", "0", "2√10", "4√2", "10√2"],
      correta: 3,
      explicacao: "√50 = 5√2, √18 = 3√2 e √8 = 2√2. Logo, 5√2 − 3√2 + 2√2 = 4√2.",
      explicacaoErradas:
        "“2√10” faz a conta dentro de uma só raiz: √(50 − 18 + 8) = √40. “10√2” soma todos os coeficientes. “6√2” inverte os sinais das duas últimas raízes, e “0” troca só o sinal de √8.",
      pegadinha:
        "Operar dentro de uma raiz só. √a + √b não é igual a √(a + b).",
      conhecimento: "Só se somam radicais com o mesmo índice e o mesmo radicando.",
    },
  ],
};

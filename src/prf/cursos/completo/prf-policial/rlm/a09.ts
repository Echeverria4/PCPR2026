import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-09",
  resumo: {
    ideia:
      "Função é uma regra que liga cada elemento de um conjunto a um único elemento de outro. Antes dela, a aula trata de pares ordenados, plano cartesiano e produto cartesiano. Depois, ensina a ler gráficos, classificar funções e montar a composta e a inversa. São 10 blocos: plano cartesiano; produto cartesiano e relação; o que é função; domínio e imagem; ler gráficos; principais funções; injetora, sobrejetora e bijetora; comportamento da função; função composta; função inversa.",
    itens: [
      {
        parte: "1. Plano cartesiano",
        termo: "Par ordenado",
        faz: "(a, b) é diferente de (b, a), a não ser que a = b. A ordem importa: o primeiro número é o x, o segundo é o y.",
        pista: "Num conjunto comum a ordem não importa: {1, 2} = {2, 1}. No par ordenado, importa: (1, 2) ≠ (2, 1).",
      },
      {
        termo: "Plano cartesiano",
        faz: "Duas retas numéricas que se cruzam em ângulo reto na origem (0, 0). O eixo horizontal é o eixo x (das abscissas); o vertical é o eixo y (das ordenadas). Cada par ordenado é um ponto: (3, 2) fica 3 para a direita e 2 para cima.",
      },
      {
        termo: "Ponto sobre o eixo",
        faz: "Se o y é zero, o ponto está no eixo x: (4, 0). Se o x é zero, está no eixo y: (0, −3). Ponto sobre um eixo não pertence a nenhum quadrante.",
      },
      {
        termo: "Quadrantes",
        faz: "Contam-se no sentido anti-horário. 1º (+, +); 2º (−, +); 3º (−, −); 4º (+, −).",
      },
      {
        parte: "2. Produto cartesiano e relação",
        termo: "Produto cartesiano",
        faz: "A × B reúne todos os pares com o primeiro elemento em A e o segundo em B. Número de pares: n(A) · n(B). A = {1, 2} e B = {7, 8, 9}: (1, 7), (1, 8), (1, 9), (2, 7), (2, 8), (2, 9); são 2 · 3 = 6 pares.",
        pista: "A × B é diferente de B × A: em B × A, o primeiro número vem de B.",
      },
      {
        termo: "Relação",
        faz: "Qualquer subconjunto de A × B. No diagrama, cada par vira uma seta: A é o conjunto de partida e B, o de chegada. {(1, 7), (2, 9)} é uma relação de A em B.",
      },
      {
        termo: "Quantas relações existem",
        faz: "Número de relações de A em B = 2 elevado a n(A) · n(B). Sem contar a relação vazia, tire 1. A com 2 elementos e B com 2: 2⁴ = 16 relações, 15 não vazias.",
      },
      {
        parte: "3. O que é função",
        termo: "Função",
        faz: "Todo elemento de A tem exatamente uma imagem em B. Toda função é uma relação, mas nem toda relação é função.",
        pista: "Sobrou elemento em A, ou um elemento tem duas imagens? Não é função.",
      },
      {
        termo: "O que pode na função",
        faz: "Pode sobrar elemento em B, sem seta chegando. E dois elementos de A podem ter a mesma imagem: 2 e −2 indo para 4 é permitido.",
      },
      {
        termo: "Teste da reta vertical",
        faz: "Um gráfico é de função se toda reta vertical traçada sobre o domínio corta o gráfico em um único ponto. Se alguma corta em dois pontos, um mesmo x tem duas imagens: não é função. Um círculo, por exemplo, não é função.",
      },
      {
        termo: "Função no dia a dia",
        faz: "Cada carro licenciado e a sua placa: é função (cada carro tem uma placa só) e injetora (placas diferentes). Cada infração e o valor da multa: é função, mas não injetora (infrações diferentes podem ter o mesmo valor). Cada nota possível e os candidatos que a tiraram: não é função no sentido matemático (uma nota pode ter vários candidatos ou nenhum).",
      },
      {
        termo: "Definição frouxa e definição rigorosa",
        faz: "A prova pode trazer definições de “função” de dicionário. Uma do tipo “qualquer correspondência entre conjuntos” aceita quase tudo. A rigorosa exige que todo elemento do primeiro conjunto tenha uma só imagem. Tudo o que cumpre a rigorosa cumpre também a frouxa; o contrário não vale.",
        pista: "Na definição matemática, “a cada valor corresponde um valor” quer dizer um só para cada x; não impede que dois x tenham a mesma imagem.",
      },
      {
        parte: "4. Domínio e imagem",
        termo: "Domínio, contradomínio e imagem",
        faz: "Domínio: de onde x sai. Contradomínio: o conjunto de chegada. Imagem: os valores que f atinge de fato. f: A → B, com f(x) = 2x, A = {1, 2, 3} e B = {2, 4, 6, 8}: a imagem é {2, 4, 6}; o 8 ficou sem seta.",
        pista: "A imagem fica dentro do contradomínio, mas nem sempre é igual a ele.",
      },
      {
        termo: "Valor numérico",
        faz: "Troque o x pelo número: em f(x) = 2x − 1, f(3) = 2·3 − 1 = 5.",
        pista: "Então o ponto (3, 5) pertence ao gráfico de f. Lê-se “f de 3 é igual a 5”.",
      },
      {
        termo: "Lei de correspondência",
        faz: "É a regra que diz para onde vai cada x, como f(x) = 2x (“cada número vai para o seu dobro”). Muitas questões dão só a lei; aí o domínio costuma ser o maior conjunto de números reais em que a conta faz sentido.",
      },
      {
        termo: "Restrições do domínio",
        faz: "Denominador diferente de zero. Em raiz de índice par, o radicando não pode ser negativo.",
        pista: "f(x) = 1/(x − 4): x ≠ 4. g(x) = √(x − 3): x ≥ 3. Já √(x² + 2x + 1) = √((x + 1)²) aceita qualquer x real, porque um quadrado nunca é negativo.",
      },
      {
        parte: "5. Ler gráficos",
        termo: "Zeros da função",
        faz: "São os valores de x em que f(x) = 0, ou seja, onde o gráfico corta o eixo x. Se o gráfico toca o eixo x em três pontos, a função tem três zeros (raízes).",
      },
      {
        termo: "Imagem de um intervalo",
        faz: "f([a, b]) é o conjunto dos valores de y que o gráfico alcança enquanto x anda de a até b. Olhe o ponto mais baixo e o mais alto do gráfico nesse trecho.",
      },
      {
        termo: "Custo e receita",
        faz: "Lucro existe quando a receita fica acima do custo. Nos pontos em que as duas linhas se cruzam, não há lucro nem prejuízo. Se elas se cruzam em n e em m, o lucro está só entre n e m, e não em todo valor maior que n.",
      },
      {
        parte: "6. Principais funções",
        termo: "Galeria de gráficos",
        faz: "Constante, f(x) = 5: reta horizontal. 1º grau, f(x) = −x + 1: reta inclinada. 2º grau, f(x) = x²: parábola. Exponencial, f(x) = 2ˣ: curva que dispara. Logarítmica, f(x) = log₂ x: curva que cresce devagar. Modular, f(x) = |x − 5|: forma de V.",
        pista: "Cada uma tem aula própria. Aqui, basta reconhecer o formato.",
      },
      {
        termo: "Função constante",
        faz: "Todo x tem a mesma imagem: f(x) = 5 para qualquer x. É função (cada x tem uma só imagem), mas não é injetora.",
      },
      {
        parte: "7. Injetora, sobrejetora e bijetora",
        termo: "Injetora",
        faz: "Elementos diferentes têm imagens diferentes.",
        pista: "f(x) = x² em ℝ não é injetora: f(2) = f(−2) = 4. Já f(x) = −2x + 5 é injetora.",
      },
      {
        termo: "Teste da reta horizontal",
        faz: "Se toda reta horizontal corta o gráfico no máximo uma vez, a função é injetora. Se alguma corta duas vezes, dois x têm a mesma imagem.",
        pista: "Reta vertical: testa se é função. Reta horizontal: testa se é injetora.",
      },
      {
        termo: "Sobrejetora",
        faz: "A imagem é igual ao contradomínio: todo elemento de B recebe pelo menos uma seta.",
      },
      {
        termo: "Bijetora",
        faz: "É injetora e sobrejetora ao mesmo tempo. Só ela tem inversa.",
        pista: "Uma função pode ser só injetora, só sobrejetora, as duas (bijetora) ou nenhuma.",
      },
      {
        parte: "8. Comportamento da função",
        termo: "Crescente e decrescente",
        faz: "Crescente: x aumenta e f(x) aumenta. Decrescente: x aumenta e f(x) diminui. Na função f(x) = ax + b, quem decide é o a: positivo sobe, negativo desce.",
      },
      {
        termo: "Estritamente ou não",
        faz: "Estritamente crescente: sempre que x aumenta, f(x) aumenta (x₁ < x₂ ⇒ f(x₁) < f(x₂)). Se o gráfico tem um trecho plano no meio, é só “não decrescente”. Muitas questões chamam as duas de “crescente”.",
      },
      {
        termo: "Par e ímpar",
        faz: "Par: f(−x) = f(x), o gráfico é simétrico em relação ao eixo y (como x²). Ímpar: f(−x) = −f(x), simétrico em relação à origem (como x³).",
        pista: "Polinômio só com expoentes pares (4x² + 2x⁴) é par; só com expoentes ímpares (5x³ + 3x⁵) é ímpar.",
      },
      {
        termo: "Par não é injetora",
        faz: "Numa função par de ℝ em ℝ, x e −x têm a mesma imagem. Então ela nunca é injetora.",
      },
      {
        parte: "9. Função composta",
        termo: "Composta",
        faz: "f(g(x)) aplica g primeiro e depois f. A ordem muda o resultado.",
        pista: "f(x) = x² e g(x) = 3x: f(g(x)) = (3x)² = 9x², mas g(f(x)) = 3x². Troque o x de f pela expressão inteira de g.",
      },
      {
        termo: "Composta na prática",
        faz: "Um carro faz 12 km por litro: litros = x/12. O litro custa R$ 6: custo = 6 × litros. Juntando: custo(x) = 6 · x/12 = x/2. Em 240 km, R$ 120.",
      },
      {
        parte: "10. Função inversa",
        termo: "Inversa",
        faz: "Troque x por y e isole y.",
        pista: "y = 3x − 5 ⇒ x = 3y − 5 ⇒ y = (x + 5)/3. Então f⁻¹(x) = (x + 5)/3. A inversa faz o caminho de volta: f leva 3 em 4, e f⁻¹ leva 4 em 3.",
      },
      {
        termo: "Atalho para f⁻¹ de um número",
        faz: "Para achar f⁻¹(4), não precisa da inversa inteira: resolva f(x) = 4. 3x − 5 = 4 ⇒ x = 3, então f⁻¹(4) = 3.",
      },
      {
        termo: "Inversa de fração",
        faz: "f(x) = (2x + 3)/(x − 1): troque e isole. x = (2y + 3)/(y − 1) ⇒ xy − x = 2y + 3 ⇒ y(x − 2) = x + 3 ⇒ f⁻¹(x) = (x + 3)/(x − 2).",
        pista: "Confira: f(2) = 7 e f⁻¹(7) = 10/5 = 2.",
      },
      {
        termo: "Sem inversa",
        faz: "Se a função não é bijetora, não tem inversa. f(x) = x² − 4 em ℝ não é injetora (f(1) = f(−1)), então não tem inversa em ℝ; só passa a ter se o domínio for restrito, por exemplo, a x ≥ 0.",
      },
    ],
    cuidado:
      "O contradomínio muda a classificação: x² é sobrejetora em [0, +∞), mas não em ℝ. Não confunda os testes: reta vertical diz se é função; reta horizontal diz se é injetora. E na composta, a ordem importa: f(g(x)) quase nunca é igual a g(f(x)).",
  },
  questoes: [
    {
      topico: "Plano cartesiano",
      subassunto: "Sinais das coordenadas",
      dificuldade: 4,
      raciocinio: "Tirar os sinais de a e b e aplicar nas novas coordenadas.",
      enunciado: "Se o ponto (a, b) está no 2º quadrante, então o ponto (−b, a · b) está",
      alternativas: [
        "no 1º quadrante",
        "no 3º quadrante",
        "no 2º quadrante",
        "no 4º quadrante",
        "sobre o eixo y",
      ],
      correta: 1,
      explicacao:
        "No 2º quadrante, a < 0 e b > 0. Logo, −b < 0 e a · b < 0. As duas coordenadas são negativas, o que dá o 3º quadrante.",
      explicacaoErradas:
        "“no 2º quadrante” repete o ponto de origem. “no 4º quadrante” trata −b como positivo. “no 1º quadrante” erra os dois sinais. “sobre o eixo y” exigiria a primeira coordenada igual a zero.",
      pegadinha:
        "Achar que −b é sempre negativo por ter o sinal de menos. Aqui é, porque b é positivo, mas o sinal depende de b.",
      conhecimento: "O sinal de menos troca o sinal do número, seja ele qual for.",
    },
    {
      topico: "Definição de função",
      subassunto: "Reconhecer uma função em pares",
      dificuldade: 4,
      raciocinio: "Ver se cada elemento de A aparece uma única vez como primeiro elemento e se a imagem está em B.",
      enunciado:
        "Sejam A = {1, 2, 3} e B = {4, 5}. O conjunto de pares que define uma função de A em B é",
      alternativas: [
        "{(1, 4), (2, 4), (3, 5)}",
        "{(1, 4), (1, 5), (2, 4), (3, 5)}",
        "{(1, 4), (2, 5)}",
        "{(1, 4), (2, 4), (3, 6)}",
        "{(4, 1), (5, 2), (4, 3)}",
      ],
      correta: 0,
      explicacao:
        "Nesse conjunto, 1, 2 e 3 têm uma imagem cada, e todas as imagens estão em B. Duas imagens iguais não impedem a função.",
      explicacaoErradas:
        "“{(1, 4), (1, 5), (2, 4), (3, 5)}” dá duas imagens ao 1. “{(1, 4), (2, 5)}” deixa o 3 sem imagem. “{(1, 4), (2, 4), (3, 6)}” usa o 6, que não está em B. “{(4, 1), (5, 2), (4, 3)}” sai de B para A.",
      pegadinha:
        "Achar que dois elementos de A não podem ter a mesma imagem. Isso é permitido; a função só deixa de ser injetora.",
      conhecimento: "Função: todo elemento do domínio tem uma, e só uma, imagem.",
    },
    {
      topico: "Domínio",
      subassunto: "Raiz e denominador na mesma função",
      dificuldade: 4,
      raciocinio: "Juntar as duas restrições.",
      enunciado: "O domínio da função real f(x) = √(x − 2) ÷ (x − 5) é dado por",
      alternativas: ["x > 2 e x ≠ 5", "x ≥ 2", "x ≠ 5", "x ≥ 5", "x ≥ 2 e x ≠ 5"],
      correta: 4,
      explicacao:
        "Na raiz, x − 2 ≥ 0, ou seja, x ≥ 2. No denominador, x − 5 ≠ 0, ou seja, x ≠ 5. As duas condições valem juntas.",
      explicacaoErradas:
        "“x > 2 e x ≠ 5” tira o 2, mas √0 existe. “x ≥ 2” esquece o denominador, e “x ≠ 5” esquece a raiz. “x ≥ 5” aceita o 5 e tira valores válidos.",
      pegadinha:
        "Excluir o 2. A raiz de zero existe; o que não pode é o radicando negativo.",
      conhecimento: "Raiz no numerador aceita radicando zero. Raiz no denominador, não.",
    },
    {
      topico: "Valor da função",
      subassunto: "Função dada por uma expressão interna",
      dificuldade: 5,
      raciocinio: "Achar o x que faz a parte de dentro valer 7.",
      enunciado: "Se f(2x + 1) = 6x − 1 para todo x real, o valor de f(7) é",
      alternativas: ["3", "17", "23", "35", "41"],
      correta: 1,
      explicacao: "Para 2x + 1 = 7, x = 3. Logo, f(7) = 6 · 3 − 1 = 17.",
      explicacaoErradas:
        "“41” troca x por 7 em 6x − 1. “3” para no valor de x. “23” usa x = 4, somando 1 em vez de subtrair. “35” usa x = 6, sem dividir por 2.",
      pegadinha:
        "Colocar 7 no lugar de x. O 7 é o valor da expressão 2x + 1, e não de x.",
      conhecimento: "Em f(expressão), iguale a expressão ao valor pedido.",
    },
    {
      topico: "Função composta",
      subassunto: "A ordem da composição",
      dificuldade: 5,
      raciocinio: "Fazer de dentro para fora nas duas ordens.",
      enunciado: "Sendo f(x) = 2x + 1 e g(x) = x² − 3, o valor de g(f(2)) − f(g(2)) é",
      alternativas: ["19", "0", "−19", "22", "25"],
      correta: 0,
      explicacao:
        "f(2) = 5 e g(5) = 22. g(2) = 1 e f(1) = 3. A diferença é 22 − 3 = 19.",
      explicacaoErradas:
        "“0” supõe que a ordem não importa. “−19” faz a subtração ao contrário. “22” calcula só g(f(2)). “25” soma os dois valores.",
      pegadinha:
        "Achar que f(g(x)) e g(f(x)) são iguais. Em geral, são diferentes.",
      conhecimento: "Na composta, começa-se pela função de dentro.",
    },
    {
      topico: "Função inversa",
      subassunto: "Valor da inversa",
      dificuldade: 5,
      raciocinio: "Trocar x por y e isolar y, ou resolver f(x) = 3.",
      enunciado: "Sendo f(x) = (2x − 3) ÷ 5 uma função bijetora de ℝ em ℝ, o valor de f⁻¹(3) é",
      alternativas: ["0,6", "9", "6", "5/3", "7,5"],
      correta: 1,
      explicacao: "f⁻¹(3) é o x tal que f(x) = 3. Então, 2x − 3 = 15, 2x = 18 e x = 9.",
      explicacaoErradas:
        "“0,6” calcula f(3). “5/3” trata a inversa como 1 ÷ f(3). “6” troca o sinal do 3 ao isolar x. “7,5” esquece o 3.",
      pegadinha:
        "Ler f⁻¹ como 1 sobre f. O −1 aqui indica a função inversa, e não um expoente.",
      conhecimento: "f⁻¹(b) = a equivale a f(a) = b.",
    },
    {
      topico: "Classificação de funções",
      subassunto: "O papel do contradomínio",
      dificuldade: 5,
      raciocinio: "Testar a injeção com x e −x, e a sobrejeção com o contradomínio dado.",
      enunciado: "A função f: ℝ → [0, +∞), dada por f(x) = x², é",
      alternativas: [
        "injetora, mas não sobrejetora",
        "bijetora, pois todo real tem imagem",
        "nem injetora nem sobrejetora",
        "constante em cada metade da reta",
        "sobrejetora, mas não injetora",
      ],
      correta: 4,
      explicacao:
        "Todo número y ≥ 0 é atingido, por exemplo por √y: a função é sobrejetora. Mas f(2) = f(−2) = 4: ela não é injetora.",
      explicacaoErradas:
        "“injetora, mas não sobrejetora” inverte os dois conceitos. “bijetora, pois todo real tem imagem” confunde domínio com injeção. “nem injetora nem sobrejetora” valeria com contradomínio ℝ. “constante em cada metade da reta” não descreve a função, pois x² varia nos dois lados.",
      pegadinha:
        "Classificar sem olhar o contradomínio. A mesma regra pode ser sobrejetora ou não, conforme o conjunto de chegada.",
      conhecimento: "Sobrejetora: imagem igual ao contradomínio.",
    },
  ],
};

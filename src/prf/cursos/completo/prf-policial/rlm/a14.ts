import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-14",
  resumo: {
    ideia:
      "Sequência é uma lista de números em ordem. Na PA, soma-se sempre o mesmo valor. Na PG, multiplica-se sempre pelo mesmo valor. Antes de qualquer fórmula, descubra a regra que liga um termo ao seguinte. São 10 blocos: o que é uma sequência; recorrência e padrões; sequências que se repetem; PA: o que é; termo geral da PA; três termos e interpolação na PA; soma da PA; PG: o que é; termo geral e três termos na PG; soma, soma infinita e produto na PG.",
    itens: [
      {
        parte: "1. O que é uma sequência",
        termo: "Sequência",
        faz: "Lista de números em ordem que segue uma regra. Exemplos: (1, 4, 9, 16, …) e (5, −5, 5, −5, …). As reticências dizem que a lista continua.",
      },
      {
        termo: "Termo e posição",
        faz: "aₙ é o termo que está na posição n. Em (4, 7, 10, 13), a₁ = 4, a₂ = 7 e a₄ = 13.",
        pista: "O número pequeno embaixo do a é a posição, e não o valor.",
      },
      {
        termo: "Fórmula do termo",
        faz: "Uma fórmula dá qualquer termo direto pela posição. aₙ = 5n − 2 gera 3, 8, 13, 18… Para o 10º termo, troque n por 10: a₁₀ = 50 − 2 = 48.",
      },
      {
        termo: "Achar a posição de um valor",
        faz: "Iguale a fórmula ao valor. Em aₙ = 5n − 2, onde está o 98? 5n − 2 = 98 ⇒ n = 20. Ele é o 20º termo.",
        pista: "Se n não sair inteiro, o valor não está na sequência. O 100 não aparece: 5n = 102 dá n = 20,4.",
      },
      {
        termo: "Achar o padrão",
        faz: "Teste nesta ordem: soma fixa? Multiplicação fixa? Diferenças que mudam? Termos que se repetem? A regra tem de valer para todos os termos dados, e não só para os dois primeiros.",
      },
      {
        parte: "2. Recorrência e padrões",
        termo: "Lei de recorrência",
        faz: "Cada termo sai do anterior. a₁ = 3 e aₙ = 2 · aₙ₋₁ + 1 geram 3, 7, 15, 31, 63, 127… Para chegar ao 6º termo, é preciso passar por todos os anteriores.",
      },
      {
        termo: "Recorrência ou fórmula direta",
        faz: "A recorrência depende dos termos anteriores. A fórmula direta usa só a posição. A sequência 3, 7, 15, 31… também se escreve aₙ = 2ⁿ⁺¹ − 1: a₆ = 2⁷ − 1 = 127, sem passar pelos outros.",
        pista: "Uma mesma sequência pode ter mais de uma forma de escrita. Confira trocando n por 1, 2 e 3.",
      },
      {
        termo: "Fibonacci",
        faz: "A partir do 3º termo, cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8.",
        pista: "Seguindo: 13, 21, 34, 55. Existe uma fórmula direta com √5, mas na prova é mais rápido ir somando os dois anteriores.",
      },
      {
        termo: "Diferenças que crescem",
        faz: "Se a diferença entre vizinhos muda, olhe as diferenças. Em 4, 5, 7, 10, 14, 19, as diferenças são 1, 2, 3, 4, 5. O próximo é 19 + 6 = 25.",
      },
      {
        termo: "Termo feito com todos os anteriores",
        faz: "Às vezes cada termo é o produto (ou a soma) de todos os anteriores. Com a₁ = 2 e a₂ = 3: a₃ = 2 · 3 = 6 e a₄ = 2 · 3 · 6 = 36.",
        pista: "Escreva tudo com a₁ e a₂: a₃ = a₁ · a₂, a₄ = (a₁ · a₂)², a₅ = (a₁ · a₂)⁴. Aí a regra aparece.",
      },
      {
        parte: "3. Sequências que se repetem",
        termo: "Sequência em ciclo",
        faz: "Alguns termos se repetem em bloco: 2, 5, −1, 2, 5, −1… Aqui o ciclo tem 3 termos. Ache o tamanho do ciclo antes de qualquer conta.",
      },
      {
        termo: "Posição pelo resto",
        faz: "Divida a posição pelo tamanho do ciclo e olhe o resto. Termo 50: 50 = 3 · 16 + 2, resto 2. É o 2º do ciclo: 5.",
        pista: "Resto 0 é o último termo do ciclo, e não o primeiro.",
      },
      {
        termo: "Soma com ciclo",
        faz: "Some um ciclo, multiplique pelos ciclos completos e some as sobras. 50 termos de 2, 5, −1: 16 ciclos de soma 6 dão 96; sobram 2 e 5; total 103.",
      },
      {
        termo: "Produto com ciclo",
        faz: "No produto, cada ciclo de 2, 5, −1 vale −10. Os 7 primeiros termos: 2 ciclos e sobra 1 termo: (−10)² · 2 = 200.",
      },
      {
        termo: "Ciclo de páginas ou dias",
        faz: "Páginas em blocos de cor: 10 brancas, 8 azuis, 6 verdes, e repete. O ciclo tem 24 páginas. Página 100: 100 = 4 · 24 + 4, resto 4: está nas brancas.",
        pista: "Página 115: 115 − 96 = 19. Passou de 10 + 8 = 18, então é verde.",
      },
      {
        parte: "4. PA: o que é",
        termo: "PA",
        faz: "Cada termo é o anterior mais a razão r. Exemplo: 3, 7, 11, 15.",
      },
      {
        termo: "Razão da PA",
        faz: "r = qualquer termo menos o anterior. Em (40, 33, 26, 19), r = 33 − 40 = −7. Confira em outro par: 26 − 33 = −7.",
      },
      {
        termo: "Crescente, decrescente ou constante",
        faz: "r > 0: a PA cresce. r < 0: a PA decresce. r = 0: a PA é constante, como (6, 6, 6, …).",
      },
      {
        termo: "Outras letras",
        faz: "A letra não importa: bₙ, xₙ e tₙ são sequências como aₙ. As fórmulas valem do mesmo jeito.",
      },
      {
        parte: "5. Termo geral da PA",
        termo: "Termo geral da PA",
        faz: "aₙ = a₁ + (n − 1) · r. Em (6, 10, 14, …), a₃₀ = 6 + 29 · 4 = 122.",
        pista: "Do 1º ao 20º termo são 19 passos, e não 20.",
      },
      {
        termo: "Razão negativa",
        faz: "A conta é a mesma. Em (50, 47, 44, …), r = −3: a₂₁ = 50 + 20 · (−3) = −10.",
      },
      {
        termo: "Razão da PA por dois termos",
        faz: "a₄ = 10 e a₉ = 35. Do 4º ao 9º são 5 passos, que somam 35 − 10 = 25. Então r = 5, e a₁ = 10 − 3 · 5 = −5.",
      },
      {
        termo: "Pular de um termo a outro",
        faz: "aₙ = aₖ + (n − k) · r. Não precisa voltar ao 1º termo. Na PA acima, a₂₀ = a₉ + 11 · 5 = 35 + 55 = 90.",
      },
      {
        termo: "Quantos termos tem a PA",
        faz: "Quantos múltiplos de 6 há de 20 a 200? O 1º é 24 e o último é 198. 198 = 24 + (n − 1) · 6 ⇒ n − 1 = 29 ⇒ n = 30.",
        pista: "Erro comum: dividir (198 − 24) por 6 e esquecer de somar 1.",
      },
      {
        termo: "PA e função do 1º grau",
        faz: "Os pontos (n, aₙ) de uma PA ficam numa reta. Juros simples formam PA: R$ 1.000 a 2% ao mês ganham R$ 20 por mês: 1.020, 1.040, 1.060…",
      },
      {
        parte: "6. Três termos e interpolação na PA",
        termo: "Três termos em PA",
        faz: "Escreva x − r, x, x + r. Na soma, o r some, e x sai na hora.",
        pista: "Soma 27 e produto 693: 3x = 27 ⇒ x = 9. (9 − r) · 9 · (9 + r) = 693 ⇒ 81 − r² = 77 ⇒ r = ±2. Termos: 7, 9, 11.",
      },
      {
        termo: "Termo do meio é a média",
        faz: "Em toda PA, o termo do meio é a média dos vizinhos: b = (a + c) ÷ 2. Em (8, b, 20), b = 28 ÷ 2 = 14.",
      },
      {
        termo: "Achar x na PA",
        faz: "(x, 2x + 1, 4x − 1) está em PA. O dobro do meio é a soma das pontas: 2 · (2x + 1) = x + (4x − 1) ⇒ 4x + 2 = 5x − 1 ⇒ x = 3. Termos: 3, 7, 11.",
      },
      {
        termo: "Interpolar na PA",
        faz: "Interpolar é pôr termos entre dois números. Inserir 4 termos entre 5 e 30: a PA terá 6 termos. 30 = 5 + 5r ⇒ r = 5. Fica 5, 10, 15, 20, 25, 30.",
        pista: "Termos inseridos + 2 pontas = total de termos.",
      },
      {
        termo: "Termos equidistantes",
        faz: "Numa PA finita, termos à mesma distância das pontas têm a mesma soma: a₁ + aₙ = a₂ + aₙ₋₁ = … Em (2, 5, 8, 11, 14): 2 + 14 = 5 + 11 = 16.",
        pista: "Com número ímpar de termos, o do meio vale metade dessa soma: 8 = 16 ÷ 2.",
      },
      {
        parte: "7. Soma da PA",
        termo: "Soma da PA",
        faz: "Sₙ = (a₁ + aₙ) · n ÷ 2. Ex.: 3 + 7 + … + 79 tem 20 termos: (3 + 79) · 20 ÷ 2 = 820.",
      },
      {
        termo: "Por que a soma funciona",
        faz: "Junte o 1º com o último, o 2º com o penúltimo, e assim por diante. Cada par dá a₁ + aₙ, e há n ÷ 2 pares. De 1 a 60: 30 pares de 61 = 1.830.",
      },
      {
        termo: "Soma sem o último termo",
        faz: "Se o último termo não foi dado, ache-o pelo termo geral. Soma dos 15 primeiros de (2, 6, 10, …): a₁₅ = 2 + 14 · 4 = 58. S = (2 + 58) · 15 ÷ 2 = 450.",
      },
      {
        termo: "Soma dada, termos pedidos",
        faz: "Com duas somas, monte duas equações. S₂ = 2a₁ + r e S₆ = 6a₁ + 15r. Se S₂ = 13 e S₆ = 75, sai r = 3 e a₁ = 5.",
      },
      {
        termo: "Total acumulado",
        faz: "Quando o dado é o total até cada momento, subtraia para achar cada parte. Totais 15, 40, 75, 120 dão parcelas 15, 25, 35, 45: uma PA de razão 10.",
        pista: "Não confunda “até a 3ª hora” (total) com “na 3ª hora” (parcela).",
      },
      {
        termo: "Aumento fixo por dia",
        faz: "Lê 12 páginas no 1º dia e 3 a mais a cada dia. No 10º dia: 12 + 9 · 3 = 39. Em 10 dias: (12 + 39) · 10 ÷ 2 = 255 páginas.",
      },
      {
        parte: "8. PG: o que é",
        termo: "PG",
        faz: "Cada termo é o anterior vezes a razão q. Exemplo: 3, 6, 12, 24.",
      },
      {
        termo: "Razão da PG",
        faz: "q = qualquer termo dividido pelo anterior. Em (96, 48, 24, 12), q = 48 ÷ 96 = 1/2. Confira em outro par: 24 ÷ 48 = 1/2.",
      },
      {
        termo: "PG crescente ou decrescente",
        faz: "Não basta olhar q: olhe também o 1º termo. Com q > 1: a₁ positivo cresce (2, 6, 18…); a₁ negativo decresce (−2, −6, −18…). Com q entre 0 e 1: a₁ positivo decresce (80, 40, 20…); a₁ negativo cresce (−80, −40, −20…).",
      },
      {
        termo: "PG alternada",
        faz: "q negativo troca o sinal a cada termo: 3, −6, 12, −24… Ela não é crescente nem decrescente.",
      },
      {
        termo: "PG constante",
        faz: "q = 1 repete o termo: (9, 9, 9, …).",
        pista: "Uma sequência constante sem zero é PA de razão 0 e PG de razão 1 ao mesmo tempo.",
      },
      {
        parte: "9. Termo geral e três termos na PG",
        termo: "Termo geral da PG",
        faz: "aₙ = a₁ · qⁿ⁻¹. Em (5, 10, 20, …), a₈ = 5 · 2⁷ = 640.",
      },
      {
        termo: "Razão da PG por dois termos",
        faz: "a₂ = 6 e a₅ = 162. Do 2º ao 5º são 3 passos: q³ = 162 ÷ 6 = 27 ⇒ q = 3. Voltando 1 passo: a₁ = 6 ÷ 3 = 2.",
      },
      {
        termo: "Três termos em PG",
        faz: "O termo do meio ao quadrado é igual ao produto dos vizinhos.",
        pista: "Em (4, x, 25): x² = 4 · 25 = 100 ⇒ x = 10 ou x = −10.",
      },
      {
        termo: "Três termos com x e q",
        faz: "Com o produto dado, escreva x ÷ q, x, x · q. O q some no produto, que vira x³. Produto 216 ⇒ x³ = 216 ⇒ x = 6.",
      },
      {
        termo: "Interpolar na PG",
        faz: "Inserir 3 termos entre 2 e 162: a PG terá 5 termos. 162 = 2 · q⁴ ⇒ q⁴ = 81 ⇒ q = 3 ou q = −3. Com q = 3: 2, 6, 18, 54, 162.",
        pista: "Com q = −3: 2, −6, 18, −54, 162. Expoente par na razão dá duas respostas.",
      },
      {
        termo: "PG e exponencial",
        faz: "aₙ = a₁ · qⁿ⁻¹ é uma exponencial em n. Juros compostos formam PG: R$ 1.000 a 10% ao mês viram 1.100, 1.210, 1.331…",
      },
      {
        termo: "Dobra a cada período",
        faz: "Uma célula que se divide em 2 a cada minuto: 1, 2, 4, 8… Depois de 10 minutos, são 2¹⁰ = 1.024 células.",
        pista: "No minuto 0 já existe 1 célula. No minuto t, são 2ᵗ.",
      },
      {
        parte: "10. Soma, soma infinita e produto na PG",
        termo: "Soma da PG",
        faz: "Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1). Ex.: 3 + 6 + 12 + … com 8 termos = 3 · (2⁸ − 1) ÷ 1 = 765.",
      },
      {
        termo: "Soma com q menor que 1",
        faz: "Com q entre 0 e 1, use a mesma fórmula virada: Sₙ = a₁ · (1 − qⁿ) ÷ (1 − q). 64 + 32 + 16 + 8 + 4 = 64 · (1 − 1/32) ÷ (1/2) = 124.",
      },
      {
        termo: "PG infinita",
        faz: "Se q está entre −1 e 1, os termos encolhem e a soma chega perto de um valor fixo: S = a₁ ÷ (1 − q). 6 + 3 + 1,5 + … = 6 ÷ (1/2) = 12.",
        pista: "Com q ≤ −1 ou q ≥ 1, a soma infinita não tem valor fixo.",
      },
      {
        termo: "Soma que não passa do teto",
        faz: "1 + 1/3 + 1/9 + … chega perto de 1 ÷ (2/3) = 1,5, mas nunca passa. Somando só uma parte dos termos, o total fica abaixo de 1,5.",
      },
      {
        termo: "Dízima como PG",
        faz: "0,444… = 0,4 + 0,04 + 0,004 + … É PG com a₁ = 0,4 e q = 0,1: S = 0,4 ÷ 0,9 = 4/9.",
      },
      {
        termo: "Somatório",
        faz: "O símbolo Σ resume uma soma. Embaixo vem onde o índice começa; em cima, onde termina. Σ de i = 1 até 4 de (2i + 1) = 3 + 5 + 7 + 9 = 24.",
      },
      {
        termo: "Somatório que é PA ou PG",
        faz: "Escreva os primeiros termos para achar a₁ e a razão; depois use a fórmula. Σ de i = 1 até 6 de 3 · 2ⁱ = 6 + 12 + 24 + …: PG com a₁ = 6 e q = 2. S = 6 · (2⁶ − 1) = 378.",
      },
      {
        termo: "Produto da PG",
        faz: "Pₙ = a₁ⁿ · q^(n · (n − 1) ÷ 2). Em (2, 6, 18, 54): P = 2⁴ · 3⁶ = 16 · 729 = 11.664.",
        pista: "Outra forma: |Pₙ| = √((a₁ · aₙ)ⁿ). Aqui, (2 · 54)⁴ = 108⁴, e a raiz dá 108² = 11.664.",
      },
    ],
    cuidado:
      "Antes de usar uma fórmula, veja se a sequência soma ou multiplica. Na PA a diferença é fixa. Na PG é a divisão que dá sempre o mesmo valor. Conte passos, e não termos: do 3º ao 10º termo são 7 passos. A soma infinita só existe com q entre −1 e 1.",
  },
  questoes: [
    {
      topico: "Progressão aritmética",
      subassunto: "Termo geral",
      dificuldade: 4,
      raciocinio: "Do 1º ao 20º posto há 19 intervalos.",
      enunciado:
        "Em uma rodovia, postos de apoio foram instalados nos km 18, 45, 72 e assim por diante, sempre com o mesmo intervalo. O 20º posto fica no km",
      alternativas: ["513", "558", "531", "540", "504"],
      correta: 2,
      explicacao: "A razão é 27. a₂₀ = 18 + 19 · 27 = 531.",
      explicacaoErradas:
        "“558” usa 20 intervalos, em vez de 19. “513” esquece o primeiro termo. “540” multiplica 20 por 27 e esquece o 18. “504” usa 18 intervalos.",
      pegadinha: "Multiplicar a razão por 20. O primeiro posto já está no lugar, e faltam 19 passos.",
      conhecimento: "aₙ = a₁ + (n − 1) · r.",
    },
    {
      topico: "Progressão aritmética",
      subassunto: "Soma dos múltiplos em um intervalo",
      dificuldade: 5,
      raciocinio: "Achar o primeiro e o último múltiplo, contar os termos e usar a soma da PA.",
      enunciado: "A soma de todos os múltiplos de 7 compreendidos entre 100 e 200 é",
      alternativas: ["2.100", "1.956,5", "4.214", "2.107", "2.257,5"],
      correta: 3,
      explicacao:
        "O primeiro múltiplo é 105, e o último, 196. São (196 − 105) ÷ 7 + 1 = 14 termos. A soma é (105 + 196) · 14 ÷ 2 = 2.107.",
      explicacaoErradas:
        "“1.956,5” conta 13 termos, esquecendo o +1. “2.257,5” conta 15 termos. “4.214” não divide por 2. “2.100” usa 100 e 200 como extremos, que não são múltiplos de 7.",
      pegadinha: "Usar 100 e 200 na fórmula. Os extremos da PA são o 105 e o 196.",
      conhecimento: "Número de termos = (último − primeiro) ÷ razão + 1.",
    },
    {
      topico: "Progressão geométrica",
      subassunto: "Soma dos termos",
      dificuldade: 5,
      raciocinio: "Identificar a razão 2 e usar a soma da PG.",
      enunciado:
        "Um alerta foi enviado a 3 postos no 1º dia. Em cada dia seguinte, o número de postos que receberam o alerta foi o dobro do dia anterior. O total de envios nos 8 primeiros dias foi",
      alternativas: ["381", "384", "765", "768", "108"],
      correta: 2,
      explicacao: "S₈ = 3 · (2⁸ − 1) ÷ (2 − 1) = 3 · 255 = 765.",
      explicacaoErradas:
        "“384” é só o 8º dia. “768” esquece o −1 da fórmula. “381” soma apenas 7 dias. “108” trata a sequência como PA de razão 3.",
      pegadinha: "Responder com o termo do 8º dia. A pergunta é sobre o total.",
      conhecimento: "Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1).",
    },
    {
      topico: "Progressão aritmética",
      subassunto: "Três termos com soma e produto",
      dificuldade: 5,
      raciocinio: "Escrever x − r, x, x + r e usar a soma para achar x.",
      enunciado:
        "Três números em PA crescente têm soma 21 e produto 231. O maior desses números é",
      alternativas: ["7", "4", "3", "11", "15"],
      correta: 3,
      explicacao:
        "3x = 21 dá x = 7. Então, (7 − r) · 7 · (7 + r) = 231, 49 − r² = 33 e r = 4. Os números são 3, 7 e 11.",
      explicacaoErradas:
        "“7” é o termo do meio, “4” é a razão e “3” é o menor número. “15” anda dois passos a partir do 7.",
      pegadinha: "Parar no x. O x é o termo do meio, e não o maior.",
      conhecimento: "Em três termos de PA, o do meio é a média dos outros dois.",
    },
    {
      topico: "Progressão geométrica",
      subassunto: "Termo geral a partir de dois termos",
      dificuldade: 5,
      raciocinio: "Do 2º ao 5º termo há 3 passos: a razão ao cubo vale 162 ÷ 6.",
      enunciado: "Em uma PG de termos positivos, a₂ = 6 e a₅ = 162. O valor de a₇ é",
      alternativas: ["486", "4.374", "729", "1.458", "266"],
      correta: 3,
      explicacao: "q³ = 162 ÷ 6 = 27, então q = 3 e a₁ = 2. a₇ = 2 · 3⁶ = 1.458.",
      explicacaoErradas:
        "“486” é o 6º termo. “4.374” usa 6 como primeiro termo. “729” esquece o a₁. “266” trata a sequência como PA.",
      pegadinha: "Tomar o 6 como a₁. Ele é o segundo termo.",
      conhecimento: "aₙ = aₖ · qⁿ⁻ᵏ: dá para andar a partir de qualquer termo.",
    },
    {
      topico: "Progressão geométrica",
      subassunto: "Condição de PG",
      dificuldade: 5,
      raciocinio: "O quadrado do termo do meio é igual ao produto dos vizinhos.",
      enunciado:
        "Os números x + 1, x + 4 e x + 10 formam, nessa ordem, uma PG. O quarto termo dessa PG é",
      alternativas: ["18", "21", "24", "15", "36"],
      correta: 2,
      explicacao:
        "(x + 4)² = (x + 1)(x + 10) dá 8x + 16 = 11x + 10 e x = 2. A PG é 3, 6, 12, 24.",
      explicacaoErradas:
        "“18” soma a última diferença, 6. “21” continua as diferenças 3, 6, 9. “15” soma a primeira diferença, 3. “36” multiplica o 1º pelo 3º termo.",
      pegadinha: "Continuar pelas diferenças. Na PG, o que se repete é a multiplicação.",
      conhecimento: "Se a, b, c estão em PG, então b² = a · c.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-08",
  resumo: {
    ideia:
      "Equação é uma igualdade com um valor desconhecido, a incógnita. Resolver é achar esse valor sem quebrar a igualdade: o que se faz de um lado se faz do outro. Sistema é um grupo de equações que precisam valer ao mesmo tempo. São 8 blocos: equação do 1º grau; montar a equação; sistemas; equação do 2º grau; delta e forma fatorada; soma e produto; equação biquadrada; problemas do 2º grau.",
    itens: [
      {
        parte: "1. Equação do 1º grau",
        termo: "Equação do 1º grau",
        faz: "O maior expoente da incógnita é 1. 3x + 5 = 2x − 1 é do 1º grau; x² + 2 = x não é (tem x²). O que se faz de um lado da igualdade se faz do outro.",
      },
      {
        termo: "A balança",
        faz: "A equação é uma balança equilibrada. Somar, subtrair, multiplicar ou dividir os dois lados pelo mesmo número (dividir, só por número diferente de zero) mantém o equilíbrio.",
      },
      {
        termo: "Passar para o outro lado",
        faz: "Quem está somando passa subtraindo, e vice-versa; quem está multiplicando passa dividindo. 50 − 3x = 26 + x ⇒ 50 − 26 = x + 3x ⇒ 24 = 4x ⇒ x = 6.",
        pista: "Se sobrar −2x = −16, multiplique os dois lados por −1: 2x = 16, x = 8.",
      },
      {
        termo: "Conferir a resposta",
        faz: "Troque x pelo valor achado na equação original: os dois lados têm de dar o mesmo número. Com x = 6: 50 − 18 = 32 e 26 + 6 = 32. Confere.",
      },
      {
        parte: "2. Montar a equação",
        termo: "Montar a equação",
        faz: "Dê nome ao que é desconhecido e traduza cada frase do problema em uma conta. “O dobro de um número mais 12 é igual ao seu triplo menos 7”: 2x + 12 = 3x − 7, então x = 19.",
      },
      {
        termo: "Dicionário da tradução",
        faz: "Dobro: 2x. Triplo: 3x. Metade: x/2. Terça parte: x/3. Consecutivos: x e x + 1. “A excede B em 5”: A = B + 5. “É igual a”, “resulta em”, “dá”: sinal de =.",
      },
      {
        termo: "Partes de um grupo",
        faz: "Some as partes e iguale ao total. Um terço faz A, um quarto faz B e os outros 10 fazem C: x − x/3 − x/4 = 10 ⇒ 5x/12 = 10 ⇒ x = 24.",
      },
      {
        termo: "Antes e depois de alguém",
        faz: "Não esqueça a própria pessoa. Numa fila de 101 pessoas, os que estão à frente de [nome] são um terço dos que estão atrás: x + 1 + 3x = 101 ⇒ x = 25. [nome] é o 26º da fila.",
      },
      {
        termo: "De trás para frente",
        faz: "Se em cada etapa sai uma fração do que se tem, use o que sobra. Gastou 1/4 do que tinha em cada loja e saiu da 2ª com R$ 90: x × 3/4 × 3/4 = 90 ⇒ x = 160.",
        pista: "Confira: 160 − 40 = 120; 120 − 30 = 90.",
      },
      {
        termo: "Idades",
        faz: "A diferença de idade entre duas pessoas nunca muda, e a cada ano todo mundo ganha 1 ano. Pai 30 anos mais velho que o filho; daqui a 5 anos, as idades somam 60: (x + 5) + (x + 35) = 60 ⇒ x = 10.",
      },
      {
        parte: "3. Sistemas",
        termo: "Sistema",
        faz: "Duas incógnitas pedem duas equações; três pedem três. Na substituição, isola-se uma incógnita e ela entra na outra equação. x + y = 12 e x = 2y: 2y + y = 12 ⇒ y = 4 e x = 8.",
      },
      {
        termo: "Somar ou subtrair as equações",
        faz: "Quando os números se espelham, some e subtraia as equações. 5a + 3b = 30 e 3a + 5b = 34. Somando: 8a + 8b = 64, então a + b = 8. Subtraindo: 2b − 2a = 4, então b − a = 2. Logo, b = 5 e a = 3.",
      },
      {
        termo: "Carros e motos",
        faz: "30 vagas ocupadas e 100 rodas: c + m = 30 e 4c + 2m = 100. Trocando m = 30 − c: 4c + 60 − 2c = 100 ⇒ c = 20 carros e m = 10 motos.",
      },
      {
        termo: "Sistema com três incógnitas",
        faz: "Escreva todas em função de uma só. Três preços: B custa o dobro de A, e C o dobro de B. Se A + B + C = 70: A + 2A + 4A = 7A = 70, então A = 10, B = 20 e C = 40.",
      },
      {
        termo: "Porcentagem no sistema",
        faz: "40 pessoas, entre homens e mulheres. Vieram 25% das mulheres e 10% dos homens, 7 no total: M + H = 40 e 0,25M + 0,1H = 7. Trocando H = 40 − M: 0,15M + 4 = 7 ⇒ M = 20.",
      },
      {
        termo: "Classificar o sistema",
        faz: "Uma solução: retas que se cruzam (possível e determinado). Nenhuma: paralelas (impossível), como x + y = 3 e x + y = 5. Infinitas: uma equação é múltipla da outra (possível e indeterminado), como x + y = 3 e 2x + 2y = 6.",
      },
      {
        parte: "4. Equação do 2º grau",
        termo: "Equação do 2º grau",
        faz: "ax² + bx + c = 0, com a diferente de zero. x = (−b ± √Δ) ÷ 2a, com Δ = b² − 4ac.",
      },
      {
        termo: "Coeficientes",
        faz: "a acompanha o x², b acompanha o x e c é o número sozinho. b e c podem ser zero; a, nunca. Em 3x² − 12 = 0: a = 3, b = 0, c = −12.",
        pista: "Antes, passe tudo para um lado só: 2x² + 5 = 3x vira 2x² − 3x + 5 = 0 (a = 2, b = −3, c = 5).",
      },
      {
        termo: "Disfarçada em produto",
        faz: "(x − 2)(x + 5) = 0 também é do 2º grau: fazendo a distributiva, vira x² + 3x − 10 = 0.",
      },
      {
        termo: "Raízes",
        faz: "São os valores de x que tornam a igualdade verdadeira. O grau diz quantas raízes a equação tem: 1º grau, uma; 2º grau, duas (podem ser iguais).",
      },
      {
        termo: "Bhaskara passo a passo",
        faz: "x² − 7x + 10 = 0: a = 1, b = −7, c = 10. Δ = 49 − 40 = 9. x = (7 ± 3) ÷ 2, então x₁ = 5 e x₂ = 2.",
        pista: "Cuidado com o sinal: −b com b = −7 dá +7. E (−7)² = 49, positivo.",
      },
      {
        termo: "Sem b ou sem c",
        faz: "Sem b: isole o x². x² − 9 = 0 ⇒ x² = 9 ⇒ x = 3 ou −3. Sem c: ponha x em evidência. x² − 5x = 0 ⇒ x(x − 5) = 0 ⇒ x = 0 ou x = 5.",
      },
      {
        termo: "Completar quadrado",
        faz: "É de onde vem a fórmula. Lembre que (x + 3)² = x² + 6x + 9. Então x² + 6x = 7 ⇒ x² + 6x + 9 = 16 ⇒ (x + 3)² = 16 ⇒ x + 3 = 4 ou −4 ⇒ x = 1 ou −7.",
      },
      {
        parte: "5. Delta e forma fatorada",
        termo: "Delta",
        faz: "Δ > 0: duas raízes reais diferentes. Δ = 0: duas raízes iguais (raiz dupla), x = −b ÷ 2a. Δ < 0: nenhuma raiz real (não existe raiz quadrada real de número negativo).",
      },
      {
        termo: "Delta com letra",
        faz: "Se a equação tem uma letra, a resposta depende do Δ. x² + 6x + k = 0: Δ = 36 − 4k. Raiz dupla se k = 9; duas raízes se k < 9; nenhuma raiz real se k > 9.",
        pista: "Se a letra estiver no a, ela não pode zerar o a: em (k − 2)x² + ..., k ≠ 2.",
      },
      {
        termo: "Produto igual a zero",
        faz: "Se um produto dá zero, algum fator é zero. (x − 4)(x + 2) = 0 ⇒ x = 4 ou x = −2. Bem mais rápido que Bhaskara.",
      },
      {
        termo: "Forma fatorada",
        faz: "Com raízes x₁ e x₂, a equação é a(x − x₁)(x − x₂) = 0. 2x² − 2x − 12 = 0 tem raízes 3 e −2, então fica 2(x − 3)(x + 2) = 0.",
        pista: "Não esqueça o a na frente.",
      },
      {
        parte: "6. Soma e produto",
        termo: "Soma e produto",
        faz: "Soma das raízes = −b/a. Produto das raízes = c/a. Dá para saber os dois sem achar as raízes.",
        pista: "x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.",
      },
      {
        termo: "Raízes de cabeça",
        faz: "Com a = 1, procure dois números com a soma e o produto pedidos. x² − 7x + 10 = 0: soma 7 e produto 10, então 2 e 5.",
      },
      {
        termo: "Montar a equação pelas raízes",
        faz: "Com a = 1: x² − (soma)x + (produto) = 0. Raízes 2 e −5: soma −3 e produto −10, então x² + 3x − 10 = 0.",
      },
      {
        termo: "Raízes deslocadas",
        faz: "Se at² + bt + c = 0 tem raízes 1 e 4, então a(x + 2)² + b(x + 2) + c = 0 tem x + 2 = 1 ou x + 2 = 4, ou seja, x = −1 ou x = 2.",
      },
      {
        parte: "7. Equação biquadrada",
        termo: "Equação biquadrada",
        faz: "ax⁴ + bx² + c = 0: é do 4º grau, só com x⁴, x² e número. Tem até 4 raízes.",
      },
      {
        termo: "Trocar x² por y",
        faz: "Faça y = x², resolva a do 2º grau e volte. x⁴ − 13x² + 36 = 0 ⇒ y² − 13y + 36 = 0 ⇒ y = 4 ou 9 ⇒ x = ±2 ou ±3.",
        pista: "Os valores de y não são a resposta: falta tirar a raiz. Se y der negativo, ele não gera raiz real.",
      },
      {
        parte: "8. Problemas do 2º grau",
        termo: "Problema que vira 2º grau",
        faz: "R$ 1.200 seriam divididos igualmente entre n pessoas; 2 saíram e cada um recebeu R$ 50 a mais: 1.200/(n − 2) = 1.200/n + 50. Multiplicando tudo por n(n − 2): n² − 2n − 48 = 0, então n = 8.",
        pista: "Confira: 1.200 ÷ 8 = 150 e 1.200 ÷ 6 = 200; diferença de 50.",
      },
      {
        termo: "Descartar raiz",
        faz: "Em problema real, jogue fora a raiz que não faz sentido: quantidade de pessoas negativa (n = −6 no exemplo acima), medida negativa ou valor que zera um denominador.",
      },
      {
        termo: "Equação com x no denominador",
        faz: "Multiplique tudo pelo denominador e anote o valor proibido. x + 6/x = 5, com x ≠ 0 ⇒ x² − 5x + 6 = 0 ⇒ x = 2 ou 3. Já (x² − 4)/(x − 2) = 0 só tem x = −2, porque x = 2 zera o denominador.",
      },
      {
        termo: "Máximo e mínimo",
        faz: "Em ax² + bx + c, o valor de x que dá o maior resultado (a < 0) ou o menor (a > 0) é x = −b ÷ 2a. Arrecadação R = −2x² + 120x: máximo em x = 120 ÷ 4 = 30, com R = 1.800.",
        pista: "O assunto volta com mais detalhes na aula de função do 2º grau.",
      },
      {
        termo: "Preço sobe, venda cai",
        faz: "Vende 200 unidades a R$ 10; cada R$ 1 de aumento tira 5 vendas. Faturamento = (10 + x)(200 − 5x) = 2.000 + 150x − 5x². Máximo em x = 150 ÷ 10 = 15: preço R$ 25, 125 unidades, R$ 3.125.",
      },
    ],
    cuidado:
      "Depois de resolver, veja se o valor achado zera um denominador. Se zerar, ele não é solução. Na biquadrada, não pare no y: volte para x e procure até 4 raízes. E na forma fatorada não esqueça o a.",
  },
  questoes: [
    {
      topico: "Equação do 1º grau",
      subassunto: "Partes de um total",
      dificuldade: 4,
      raciocinio: "Somar as frações percorridas e ver qual fração os 42 km representam.",
      enunciado:
        "Uma equipe percorreu 1/4 de um trecho de manhã e 2/5 à tarde. Ainda faltam 42 km. O comprimento total do trecho, em km, é",
      alternativas: ["56", "120", "70", "105", "168"],
      correta: 1,
      explicacao:
        "1/4 + 2/5 = 13/20. Faltam 7/20 do trecho, que valem 42 km. Logo, 1/20 vale 6 km e o total é 120 km.",
      explicacaoErradas:
        "“56” ignora a tarde, e “70” ignora a manhã. “105” divide 42 por 2/5. “168” multiplica 42 por 4.",
      pegadinha:
        "Usar só uma das frações. Os 42 km são o que sobra depois das duas etapas.",
      conhecimento: "Equação com x no total: x − x/4 − 2x/5 = 42.",
    },
    {
      topico: "Sistemas lineares",
      subassunto: "Duas quantidades com valores diferentes",
      dificuldade: 5,
      raciocinio: "Escrever uma equação para a quantidade e outra para o valor.",
      enunciado:
        "Em uma operação, foram aplicadas 26 multas, umas de R$ 195,00 e outras de R$ 130,00, somando R$ 4.160,00. O número de multas de R$ 195,00 foi",
      alternativas: ["12", "6", "4", "13", "14"],
      correta: 0,
      explicacao:
        "Com g multas de R$ 195,00: 195g + 130(26 − g) = 4.160. Logo, 65g = 780 e g = 12.",
      explicacaoErradas:
        "“14” é o número de multas de R$ 130,00. “13” divide as 26 ao meio. “6” divide a sobra de R$ 780,00 por 130, e “4” divide por 195, em vez de dividir pela diferença de 65.",
      pegadinha:
        "Dividir a sobra pelo valor de uma das multas. Cada troca de multa muda o total só em R$ 65,00.",
      conhecimento: "Sistema: g + m = 26 e 195g + 130m = 4.160.",
    },
    {
      topico: "Equação do 2º grau",
      subassunto: "Soma dos quadrados das raízes",
      dificuldade: 5,
      raciocinio: "Usar soma e produto sem calcular as raízes.",
      enunciado: "Sendo x₁ e x₂ as raízes da equação x² − 5x + 3 = 0, o valor de x₁² + x₂² é",
      alternativas: ["13", "19", "22", "25", "31"],
      correta: 1,
      explicacao: "Soma = 5 e produto = 3. x₁² + x₂² = 5² − 2 · 3 = 19.",
      explicacaoErradas:
        "“25” eleva a soma ao quadrado e para. “22” subtrai o produto uma vez só. “31” soma 2 · 3 em vez de subtrair. “13” é o delta da equação.",
      pegadinha:
        "Achar que o quadrado da soma é a soma dos quadrados. Falta tirar o termo do meio.",
      conhecimento: "(x₁ + x₂)² = x₁² + 2x₁x₂ + x₂².",
    },
    {
      topico: "Equação do 2º grau",
      subassunto: "Problema de área",
      dificuldade: 4,
      raciocinio: "Chamar a largura de x, montar a equação e descartar a raiz negativa.",
      enunciado:
        "Um terreno retangular para um posto de fiscalização tem 84 m² de área, e o comprimento supera a largura em 5 m. O perímetro do terreno, em metros, é",
      alternativas: ["19", "28", "48", "84", "38"],
      correta: 4,
      explicacao:
        "x(x + 5) = 84 dá x² + 5x − 84 = 0, com x = 7 e x = −12. A largura é 7 m e o comprimento, 12 m. Perímetro: 2 · (7 + 12) = 38 m.",
      explicacaoErradas:
        "“19” soma só um comprimento e uma largura. “28” e “48” calculam o perímetro de quadrados de lado 7 e 12. “84” repete a área.",
      pegadinha:
        "Parar em 7 + 12. O perímetro soma os quatro lados.",
      conhecimento: "Medida de comprimento não pode ser negativa: a raiz −12 é descartada.",
    },
    {
      topico: "Equação do 2º grau",
      subassunto: "Raiz que zera o denominador",
      dificuldade: 5,
      raciocinio: "Simplificar a fração sem esquecer que x não pode zerar o denominador.",
      enunciado:
        "Sobre a equação (x² − 4) ÷ (x − 2) = 4, nos números reais, é correto afirmar:",
      alternativas: ["não há solução", "x = 2", "x = −2", "x = 2 ou x = −2", "x = 4"],
      correta: 0,
      explicacao:
        "Para x ≠ 2, a fração simplifica para x + 2. Então, x + 2 = 4 e x = 2. Esse valor zera o denominador e não pode ser aceito.",
      explicacaoErradas:
        "“x = 2” ignora que o denominador seria zero. “x = −2” dá 0 no lado esquerdo, e não 4. “x = 2 ou x = −2” são as raízes do numerador. “x = 4” confunde o resultado da conta com o valor de x.",
      pegadinha:
        "Simplificar e esquecer a condição inicial. O valor que zera o denominador fica fora desde o começo.",
      conhecimento: "Antes de resolver, anote o que não pode zerar o denominador.",
    },
    {
      topico: "Sistemas lineares",
      subassunto: "Sistema com infinitas soluções",
      dificuldade: 5,
      raciocinio: "Fazer a segunda equação ser múltipla da primeira.",
      enunciado:
        "O sistema formado por x + 2y = 3 e 2x + ay = b tem infinitas soluções. O valor de a + b é",
      alternativas: ["5", "10", "7", "8", "24"],
      correta: 1,
      explicacao:
        "Para haver infinitas soluções, a segunda equação tem de ser múltipla da primeira. Multiplicando a primeira por 2: 2x + 4y = 6. Logo, a = 4, b = 6 e a + b = 10.",
      explicacaoErradas:
        "“5” repete os coeficientes da primeira equação. “7” dobra só o 2, e “8” dobra só o 3. “24” multiplica a por b.",
      pegadinha:
        "Dobrar só os coeficientes. Se o 3 não dobrar também, as retas ficam paralelas e o sistema não tem solução.",
      conhecimento: "Coeficientes e termo independente proporcionais: infinitas soluções.",
    },
  ],
};

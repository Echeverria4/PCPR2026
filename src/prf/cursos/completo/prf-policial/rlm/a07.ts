import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-07",
  resumo: {
    ideia:
      "Porcentagem é uma fração com denominador 100. Quase toda questão daqui se resolve com fatores: aumento multiplica por (1 + taxa) e desconto por (1 − taxa). Taxas seguidas se multiplicam, nunca se somam. São 7 blocos: o que é porcentagem; calcular porcentagem; fração em porcentagem; aumentos e descontos; aumentos e descontos seguidos; variação percentual; situações de prova.",
    itens: [
      {
        parte: "1. O que é porcentagem",
        termo: "Porcentagem",
        faz: "“Por cento” quer dizer “por cem”: 15% são 15 partes de um todo dividido em 100 partes iguais.",
      },
      {
        termo: "k%",
        faz: "É k/100. A palavra “de” indica multiplicação: 20% de 50 = 0,2 × 50 = 10.",
      },
      {
        termo: "Três formas de escrever",
        faz: "Percentual (15%), fracionária (15/100) e unitária (0,15). Para passar de percentual para unitária, ande a vírgula duas casas para a esquerda: 4% = 0,04; 13,5% = 0,135.",
      },
      {
        termo: "Mais de 100%",
        faz: "Porcentagem pode passar de 100%: 235% = 2,35, mais que o dobro. 330% de 20 = 3,3 × 20 = 66.",
      },
      {
        parte: "2. Calcular porcentagem",
        termo: "Porcentagem de um número",
        faz: "Multiplique a forma unitária pelo número: 18% de 250 = 0,18 × 250 = 45. Simplifique quando der: 25% de 360 = 360 ÷ 4 = 90.",
        pista: "Atalhos: 50% é a metade; 25%, um quarto; 20%, um quinto; 10%, divide por 10; 1%, divide por 100. E x% de y = y% de x: 18% de 50 = 50% de 18 = 9.",
      },
      {
        termo: "Porcentagem de porcentagem",
        faz: "Multiplique as duas. Se 40% das casas têm internet e 70% delas têm TV paga, as que têm as duas são 0,7 × 0,4 = 0,28 = 28% do total.",
      },
      {
        termo: "Grupos com taxas diferentes",
        faz: "Ache a parte de cada grupo e some. 500 alunos: 40% de manhã (200) e 60% à tarde (300). Se 10% da manhã e 5% da tarde se inscrevem, são 20 + 15 = 35 alunos, ou 35/500 = 7% do total.",
      },
      {
        parte: "3. Fração em porcentagem",
        termo: "Fração em porcentagem",
        faz: "Multiplique a fração por 100: 3/8 = 300/8 = 37,5%; 7/25 = 28%; 9/12 = 75%.",
      },
      {
        termo: "Quanto por cento",
        faz: "Parte ÷ todo × 100. 12 kg de gordura num peso de 80 kg: 12/80 = 0,15 = 15%.",
      },
      {
        termo: "Somar frações em porcentagem",
        faz: "Passe cada fração para porcentagem e some: 1/4 + 1/5 = 25% + 20% = 45%.",
      },
      {
        termo: "Comparar com uma referência",
        faz: "A porcentagem depende da base. Entre 15 e 20, o valor 18 é 20% maior que 15 (3/15) e 10% menor que 20 (2/20).",
      },
      {
        parte: "4. Aumentos e descontos",
        termo: "Fator de aumento",
        faz: "Aumento de i%: multiplique por (1 + i). Aumento de 15%: × 1,15. R$ 80 com aumento de 15% = 80 × 1,15 = R$ 92.",
        pista: "“A é 40% maior que B” quer dizer A = 1,4 × B. “A é 40% menor que B” quer dizer A = 0,6 × B.",
      },
      {
        termo: "Fator de desconto",
        faz: "Desconto de i%: multiplique por (1 − i). Desconto de 15%: × 0,85. R$ 80 com desconto de 15% = 80 × 0,85 = R$ 68.",
      },
      {
        termo: "Voltar ao valor antigo",
        faz: "Para desfazer um aumento, divida pelo fator. Salário que subiu 25% e ficou R$ 4.000 era 4.000 ÷ 1,25 = R$ 3.200. Tirar a mesma taxa não devolve o valor.",
        pista: "Vale para todo “x% maior”: se o painel marca 10% a mais que o real e mostra 88, o real é 88 ÷ 1,1 = 80. Se R$ 9.000 são 120% de uma dívida, ela é 9.000 ÷ 1,2 = R$ 7.500.",
      },
      {
        termo: "Sobrou depois de gastar",
        faz: "Gastou 30% e sobraram R$ 2.100: esses 70% valem 2.100, então o total era 2.100 ÷ 0,7 = R$ 3.000.",
      },
      {
        parte: "5. Aumentos e descontos seguidos",
        termo: "Aumentos seguidos",
        faz: "Multiplique os fatores: 1,1 × 1,2 = 1,32, ou seja, aumento acumulado de 32%, e não de 30%. O segundo aumento vale sobre o preço já aumentado.",
      },
      {
        termo: "Descontos seguidos",
        faz: "Também se multiplicam: 20% e depois 25% = 0,8 × 0,75 = 0,6. Sobram 60%, desconto total de 40%, e não de 45%.",
      },
      {
        termo: "Aumento e desconto iguais",
        faz: "Não voltam ao valor inicial: aumento de 10% e desconto de 10% = 1,1 × 0,9 = 0,99, perda de 1%. Trocar a ordem não muda nada: o resultado é o mesmo.",
      },
      {
        termo: "Variação acumulada",
        faz: "Fator acumulado = produto dos fatores; variação = fator − 1. +10%, +10% e −5%: 1,1 × 1,1 × 0,95 = 1,1495, ou seja, +14,95%.",
        pista: "Atalho: comece com 100 e aplique tudo. O que passar de 100 (ou faltar) é a variação em %.",
      },
      {
        parte: "6. Variação percentual",
        termo: "Variação percentual",
        faz: "(valor final − valor inicial) ÷ valor inicial × 100. De R$ 250 para R$ 300: 50/250 = 20% de aumento. De 300 para 250: 50/300 ≈ 16,7% de queda.",
        pista: "A base é sempre o valor inicial. Por isso a ida e a volta dão porcentagens diferentes.",
      },
      {
        termo: "Variação negativa",
        faz: "Se o valor final é menor, a variação é negativa: é uma redução. De 60 para 45: (45 − 60)/60 = −25%.",
      },
      {
        termo: "Pontos percentuais",
        faz: "Diferença entre duas taxas. De 8% para 10% são 2 pontos percentuais, mas o aumento é de 25% (2/8).",
      },
      {
        termo: "Aumento em só uma parte",
        faz: "Se só uma parte do total muda, calcule o total novo. Salário de R$ 2.000 + R$ 500 de auxílio = R$ 2.500. Se só o salário sobe 10% (R$ 200), o total sobe 200/2.500 = 8%.",
      },
      {
        termo: "Produtos com aumentos diferentes",
        faz: "Cada um sobe sobre o próprio preço; o conjunto varia pelo total novo ÷ total antigo. A de R$ 100 sobe 10% (110) e B de R$ 300 sobe 20% (360): de 400 para 470, aumento de 17,5%.",
      },
      {
        parte: "7. Situações de prova",
        termo: "Imposto por faixas",
        faz: "No imposto progressivo, cada alíquota vale só para a parte da renda dentro da sua faixa. Isento até R$ 1.000; 10% de 1.000 a 3.000; 20% acima. Renda de R$ 4.000: 10% de 2.000 + 20% de 1.000 = 200 + 200 = R$ 400.",
      },
      {
        termo: "Lucro",
        faz: "Lucro = venda − todos os custos. Comprou por R$ 50.000, gastou R$ 10.000 e vendeu por R$ 80.000 com comissão de 5% da venda (R$ 4.000): lucro = 80.000 − 50.000 − 10.000 − 4.000 = R$ 16.000. Imposto de 15% sobre o lucro: R$ 2.400.",
      },
      {
        termo: "Desconto em reais",
        faz: "Para saber a porcentagem, some os descontos e divida pelo total antes do desconto: R$ 300 de desconto numa compra de R$ 2.400 = 12,5%.",
      },
      {
        termo: "Fórmula com porcentagem",
        faz: "Algumas questões dão uma fórmula com k%, como multa = k% de P × t. Troque k% pela forma unitária e aplique: k = 0,5, P = 200.000 e t = 3 meses dão 0,005 × 200.000 × 3 = R$ 3.000.",
      },
    ],
    cuidado:
      "A base muda a cada etapa: um aumento de 25% é desfeito por um desconto de 20%, e não de 25%. Porcentagens seguidas se multiplicam, nunca se somam.",
  },
  questoes: [
    {
      topico: "Aumentos e descontos",
      subassunto: "Desconto que desfaz um aumento",
      dificuldade: 4,
      raciocinio: "Multiplicar os fatores e igualar a 1.",
      enunciado:
        "O valor de uma taxa subiu 25%. Para voltar ao valor anterior, o novo valor deve receber um desconto de",
      alternativas: ["15%", "25%", "20%", "80%", "33%"],
      correta: 2,
      explicacao: "1,25 · f = 1, logo f = 0,8. O fator 0,8 representa um desconto de 20%.",
      explicacaoErradas:
        "“25%” aplica a mesma taxa sobre uma base maior e tira demais. “33%” é o aumento que desfaz um desconto de 25%. “80%” lê o fator 0,8 como desconto. “15%” deixa o valor acima do inicial.",
      pegadinha:
        "Repetir a taxa. O desconto incide sobre um valor maior que o inicial.",
      conhecimento: "Para desfazer um aumento, divida 1 pelo fator do aumento.",
    },
    {
      topico: "Variação acumulada",
      subassunto: "Três variações sucessivas",
      dificuldade: 5,
      raciocinio: "Transformar cada variação em fator e multiplicar.",
      enunciado:
        "O número de acidentes em um trecho caiu 10% em um ano, subiu 20% no ano seguinte e caiu 25% no terceiro ano. Ao fim dos três anos, em relação ao início, houve",
      alternativas: ["queda de 15%", "queda de 25%", "aumento de 8%", "queda de 81%", "queda de 19%"],
      correta: 4,
      explicacao: "0,9 · 1,2 · 0,75 = 0,81. O valor final é 81% do inicial, o que dá uma queda de 19%.",
      explicacaoErradas:
        "“queda de 15%” soma as taxas: −10 + 20 − 25. “queda de 81%” confunde o que restou com o que caiu. “aumento de 8%” para no segundo ano, e “queda de 25%” olha só o último.",
      pegadinha:
        "Somar as taxas. Cada uma incide sobre o resultado da anterior.",
      conhecimento: "Variação acumulada = produto dos fatores − 1.",
    },
    {
      topico: "Cálculo de porcentagem",
      subassunto: "Porcentagem de partes de um grupo",
      dificuldade: 4,
      raciocinio: "Calcular a porcentagem de cada grupo em relação ao total e somar.",
      enunciado:
        "Em um lote vistoriado, 60% dos veículos são carros e 40% são motocicletas. Estão irregulares 5% dos carros e 20% das motocicletas. A porcentagem de veículos irregulares no lote é de",
      alternativas: ["8%", "11%", "12,5%", "14%", "25%"],
      correta: 1,
      explicacao: "0,6 · 5% = 3% do lote e 0,4 · 20% = 8% do lote. Somando: 11%.",
      explicacaoErradas:
        "“12,5%” é a média simples de 5% e 20%, sem pesos. “25%” soma as taxas. “8%” conta só as motocicletas. “14%” troca os pesos: 0,4 · 5% + 0,6 · 20%.",
      pegadinha:
        "Fazer a média de 5% e 20%. Os grupos têm tamanhos diferentes e precisam de peso.",
      conhecimento: "Média com grupos diferentes é média ponderada.",
    },
    {
      topico: "Aumentos e descontos",
      subassunto: "Valor anterior a um aumento",
      dificuldade: 4,
      raciocinio: "Dividir pelo fator de aumento.",
      enunciado:
        "Depois de um aumento de 15%, o litro do diesel passou a custar R$ 6,90. O preço antes do aumento era de",
      alternativas: ["R$ 5,75", "R$ 5,87", "R$ 6,75", "R$ 6,00", "R$ 7,94"],
      correta: 3,
      explicacao: "6,90 ÷ 1,15 = 6,00.",
      explicacaoErradas:
        "“R$ 5,87” tira 15% de 6,90, usando o preço novo como base. “R$ 7,94” aumenta 15% de novo. “R$ 5,75” subtrai 1,15, e “R$ 6,75” subtrai 0,15, em vez de dividir pelo fator.",
      pegadinha:
        "Calcular 15% sobre o preço final. A taxa foi aplicada sobre o preço antigo.",
      conhecimento: "Valor antigo = valor novo ÷ fator.",
    },
    {
      topico: "Variação percentual",
      subassunto: "Porcentagem e pontos percentuais",
      dificuldade: 5,
      raciocinio: "Separar a diferença entre as taxas da variação da própria taxa.",
      enunciado:
        "A taxa de veículos autuados em uma rodovia passou de 8% para 10%. Sobre essa mudança, é correto afirmar que a taxa",
      alternativas: [
        "subiu 2%, pois a diferença entre as duas taxas é de dois pontos",
        "subiu 25%, e a diferença é de dois pontos percentuais",
        "subiu 20%, e a diferença é de dois pontos percentuais",
        "subiu 2,5%, e a diferença é de vinte pontos percentuais",
        "subiu 80%, pois a taxa nova é 80% maior que a anterior",
      ],
      correta: 1,
      explicacao: "A diferença é de 10 − 8 = 2 pontos percentuais. A variação é (10 − 8) ÷ 8 = 25%.",
      explicacaoErradas:
        "“subiu 2%” confunde pontos com porcentagem. “subiu 20%” divide por 10, a taxa nova, em vez da antiga. “subiu 2,5%” move a vírgula. “80%” é 8 dividido por 10.",
      pegadinha:
        "Tratar pontos percentuais como porcentagem. A variação sempre se calcula sobre o valor inicial.",
      conhecimento: "Pontos percentuais: subtração das taxas. Variação percentual: divisão pela taxa inicial.",
    },
    {
      topico: "Cálculo de porcentagem",
      subassunto: "Mistura com alteração do total",
      dificuldade: 5,
      raciocinio: "O etanol aumenta, mas o total também. Montar a equação com x nos dois lugares.",
      enunciado:
        "Um tanque tem 200 litros de uma mistura com 25% de etanol. Para que o etanol chegue a 40% da mistura, a quantidade de etanol puro a acrescentar, em litros, é de",
      alternativas: ["50", "30", "133,3", "75", "80"],
      correta: 0,
      explicacao: "(50 + x) ÷ (200 + x) = 0,4. Logo, 50 + x = 80 + 0,4x, 0,6x = 30 e x = 50.",
      explicacaoErradas:
        "“30” usa 40% de 200 menos 50, sem lembrar que o total cresce. “80” é o etanol desejado com o total antigo. “133,3” esquece os 50 litros que já existem. “75” divide 30 por 0,4.",
      pegadinha:
        "Calcular 40% de 200. Ao acrescentar etanol, o total deixa de ser 200.",
      conhecimento: "Em mistura, confira se a substância acrescentada altera também o total.",
    },
  ],
};

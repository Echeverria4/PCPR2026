import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-17",
  resumo: {
    ideia:
      "Aqui a questão mostra alguns termos e pede o seguinte, ou um termo bem distante. O segredo é achar a regra que liga um termo ao próximo. Vale para números, figuras, letras e palavras. São 7 blocos: como achar o padrão; recorrência e Fibonacci; PA e PG nas sequências; sequências de figuras; ciclos e repetições; letras e palavras; tabelas, símbolos e quadros.",
    itens: [
      {
        parte: "1. Como achar o padrão",
        termo: "Sequência e índice",
        faz: "a₁ é o 1º termo, a₂ é o 2º, e aₙ é um termo qualquer. Em (3, 6, 9, 12, ...), a₄ = 12.",
      },
      {
        termo: "Lei de formação",
        faz: "Regra que dá o termo pela posição. Exemplo: aₙ = 3n.",
        pista: "Teste com n = 1, 2 e 3. Se bater com os primeiros termos, a regra serve.",
      },
      {
        termo: "Diferenças",
        faz: "Subtraia termos vizinhos. Se as diferenças formam um padrão, a regra apareceu.",
        pista: "4, 5, 7, 10, 14, 19: as diferenças são 1, 2, 3, 4, 5. Próximo: 19 + 6 = 25.",
      },
      {
        termo: "Roteiro do padrão",
        faz: "Teste nesta ordem: soma sempre o mesmo (PA)? Multiplica sempre pelo mesmo (PG)? Diferenças que crescem? Soma dos anteriores? Duas sequências misturadas? Ciclo?",
      },
      {
        termo: "Duas sequências intercaladas",
        faz: "Os termos de posição ímpar seguem uma regra, e os de posição par, outra. 1, 10, 2, 20, 3, 30: ímpares 1, 2, 3; pares 10, 20, 30.",
      },
      {
        termo: "Achar a posição de um número",
        faz: "aₙ = 3n − 5. Em que posição está o 82? 3n − 5 = 82 ⇒ n = 29. Se n não sair inteiro, o número não está na sequência.",
      },
      {
        parte: "2. Recorrência e Fibonacci",
        termo: "Regra por recorrência",
        faz: "Cada termo depende do anterior. Calcule um por um.",
        pista: "a₁ = 2 e aₙ₊₁ = aₙ + 2n: 2, 4, 8, 14, 22...",
      },
      {
        termo: "Fibonacci",
        faz: "A partir do 3º termo, cada termo é a soma dos dois anteriores.",
        pista: "1, 1, 2, 3, 5, 8, 13, 21, 34...",
      },
      {
        termo: "Fórmula direta de Fibonacci",
        faz: "Existe uma fórmula com √5 que dá qualquer termo pela posição. A prova pode dizer que ela existe. Para achar os termos, é mais rápido somar os dois anteriores.",
      },
      {
        termo: "Raiz do anterior",
        faz: "Cada termo é a raiz quadrada do anterior: 6.561, 81, 9, 3, √3. Em potências de 3, os expoentes são 8, 4, 2, 1, 1/2: uma PG de razão 1/2.",
      },
      {
        termo: "Produto dos anteriores",
        faz: "a₁ = 2 e a₂ = 3; daí em diante, cada termo é o produto de todos os anteriores: a₃ = 6, a₄ = 36, a₅ = 1.296.",
        pista: "A partir do 4º termo, cada termo é o anterior ao quadrado.",
      },
      {
        parte: "3. PA e PG nas sequências",
        termo: "PA na sequência",
        faz: "Soma sempre o mesmo valor (razão r). aₙ = a₁ + (n − 1) · r. Começa em 2, de 3 em 3: a₂₀ = 2 + 19 · 3 = 59.",
      },
      {
        termo: "Soma da PA na sequência",
        faz: "Sₙ = (a₁ + aₙ) · n ÷ 2. De 1 a 100: (1 + 100) · 100 ÷ 2 = 5.050.",
      },
      {
        termo: "PG na sequência",
        faz: "Multiplica sempre pelo mesmo valor (razão q). aₙ = a₁ · qⁿ⁻¹. Em 3, 6, 12...: a₈ = 3 · 2⁷ = 384.",
      },
      {
        termo: "Soma da PG na sequência",
        faz: "Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1). Caixas com 1, 2, 4... grãos, 10 caixas: 2¹⁰ − 1 = 1.023 grãos.",
      },
      {
        termo: "Problemas do dia a dia",
        faz: "Faltas que crescem de 2 em 2, doses a mais por dia, vendas que mudam por semana: monte a PA e use as fórmulas. 3 faltas no 1º dia, 5 no 2º...: no 20º dia, 3 + 19 · 2 = 41.",
        pista: "Se a regra muda por semana, some os 7 dias antes de montar a PA.",
      },
      {
        parte: "4. Sequências de figuras",
        termo: "Figuras",
        faz: "Conte a primeira figura e quanto entra a cada nova figura.",
        pista: "Monte uma tabela: número da figura × quantidade de peças. Fica mais fácil ver a regra.",
      },
      {
        termo: "Figura que cresce de forma fixa",
        faz: "Se cada figura ganha sempre o mesmo número de peças, é PA. Quadrados 1, 3, 5...: a figura 100 tem 1 + 99 · 2 = 199.",
      },
      {
        termo: "Figura que cresce cada vez mais",
        faz: "Se o acréscimo aumenta (4, 6, 8...), procure uma fórmula pela posição. 2, 6, 12, 20...: a figura n tem n · (n + 1) peças; a figura 15 tem 240.",
      },
      {
        termo: "Total de peças em várias figuras",
        faz: "Use a soma da PA. Triângulos 4, 8, 12... nas 10 primeiras figuras: (4 + 40) · 10 ÷ 2 = 220.",
      },
      {
        termo: "Dois tipos de peça",
        faz: "Conte cada tipo de peça separado. Cada um tem a sua própria regra.",
      },
      {
        parte: "5. Ciclos e repetições",
        termo: "Ciclos",
        faz: "Se o padrão se repete a cada k termos, divida a posição por k. O resto indica o lugar no ciclo.",
        pista: "Resto zero é o último elemento do ciclo.",
      },
      {
        termo: "Palavra repetida",
        faz: "PATRULHAPATRULHA... (8 letras). Qual é a 500ª letra? 500 ÷ 8 = 62, resto 4: a 4ª letra, R.",
        pista: "O quociente diz quantas vezes a palavra saiu inteira. O resto diz em que letra parou.",
      },
      {
        termo: "Contar uma letra",
        faz: "Quantos A há nas 500 primeiras letras de PATRULHAPATRULHA...? 62 palavras inteiras com 2 A cada: 124. As 4 letras que sobram (P, A, T, R) têm mais 1. Total: 125.",
      },
      {
        termo: "Padrão de peças",
        faz: "Fileira que repete azul, azul, branco (grupo de 3). Em 40 peças: 13 grupos inteiros (39) e mais 1 azul. São 27 azuis e 13 brancas.",
      },
      {
        termo: "Dias da semana",
        faz: "Ciclo de 7. Hoje é segunda. Daqui a 100 dias: 100 ÷ 7 = 14, resto 2. Ande 2 dias: quarta.",
      },
      {
        termo: "Dois ciclos juntos",
        faz: "Dois eventos que se repetem a cada 15 s e a cada 25 s voltam a acontecer juntos no MMC: 75 s.",
      },
      {
        termo: "Ponteiro que gira",
        faz: "Gira 1/4 de volta a cada 20 s. Em 5 min (300 s): 15 giros = 3 voltas e 3/4. Ele para a 3/4 de volta da posição inicial.",
      },
      {
        termo: "Distribuição em rodadas",
        faz: "Itens de 3 tipos entregues em ordem fixa, um por rodada: a cada 3 rodadas, cada pessoa recebeu um de cada tipo. Em rodada múltipla de 3, todos estão iguais.",
      },
      {
        parte: "6. Letras e palavras",
        termo: "Letras",
        faz: "Troque cada letra pela sua posição no alfabeto e procure a regra nos números.",
        pista: "O alfabeto tem 26 letras, com K, W e Y. Veja se a questão conta essas três.",
      },
      {
        termo: "Saltos no alfabeto",
        faz: "A, C, F, J, O: pula 1, 2, 3, 4 letras (posições 1, 3, 6, 10, 15). Próxima: posição 21, a letra U.",
      },
      {
        termo: "Letras de trás para a frente",
        faz: "Z, X, V, T: volta de 2 em 2. Próxima: R.",
      },
      {
        termo: "Iniciais",
        faz: "U, D, T, Q, C, S: iniciais de um, dois, três... Próxima: S, de sete. Meses e dias da semana também aparecem assim.",
      },
      {
        termo: "Palavra que desliza",
        faz: "Tabela em que cada linha repete a palavra deslocada uma casa para a esquerda; a letra que sai entra no fim. Ache o deslocamento e conte as colunas.",
      },
      {
        parte: "7. Tabelas, símbolos e quadros",
        termo: "Tabela sem repetir",
        faz: "Cada número de 1 a 6 aparece uma vez em cada linha e em cada coluna (às vezes, também em cada bloco menor). Comece pela linha ou coluna com mais casas preenchidas.",
      },
      {
        termo: "Símbolos que valem números",
        faz: "Comece pelas contas mais simples. Símbolo + ele mesmo = ele mesmo: vale 0. Símbolo × ele mesmo = ele mesmo (sem ser 0): vale 1. Com eles, ache os outros.",
      },
      {
        termo: "Tabela com regra",
        faz: "Leia linha por linha e coluna por coluna: soma, produto, deslocamento ou repetição. A regra tem de valer em todas as linhas.",
      },
    ],
    cuidado:
      "Dias da semana: se o primeiro dia já conta, o 100º dia está 99 dias depois dele. Na divisão do ciclo, resto 0 é o último elemento, e não o primeiro. Teste a regra em todos os termos dados, e não só nos dois primeiros.",
  },
  questoes: [
    {
      topico: "Sequências numéricas",
      subassunto: "Diferenças que crescem",
      dificuldade: 4,
      raciocinio: "As diferenças são 1, 2, 3, 4, 5.",
      enunciado: "Na sequência 2, 3, 5, 8, 12, 17, ..., o 8º termo é",
      alternativas: ["23", "27", "30", "55", "29"],
      correta: 2,
      explicacao: "As diferenças crescem de 1 em 1. O 7º termo é 17 + 6 = 23, e o 8º é 23 + 7 = 30.",
      explicacaoErradas:
        "“23” é o 7º termo. “27” repete a diferença 5 duas vezes. “29” soma os dois últimos termos dados. “55” é o 8º termo pela regra de Fibonacci, que só vale até o 8.",
      pegadinha: "Ver Fibonacci no início. A regra falha em 12, pois 5 + 8 = 13.",
      conhecimento: "Confira a regra em todos os termos dados, e não só nos primeiros.",
    },
    {
      topico: "Sequências cíclicas",
      subassunto: "Dias da semana",
      dificuldade: 5,
      raciocinio: "O 100º dia está 99 dias depois do 1º. Dividir 99 por 7.",
      enunciado:
        "Uma operação começou em uma terça-feira, que foi seu 1º dia, e não parou mais. O 100º dia da operação caiu em",
      alternativas: ["uma segunda-feira", "uma terça-feira", "um domingo", "uma quarta-feira", "uma quinta-feira"],
      correta: 3,
      explicacao: "99 ÷ 7 dá resto 1. Logo, é um dia depois de terça: quarta-feira.",
      explicacaoErradas:
        "“uma quinta-feira” usa o resto de 100 ÷ 7. “uma terça-feira” ignora o resto. “uma segunda-feira” recua 1 dia, e “um domingo” recua 2.",
      pegadinha: "Dividir 100 por 7. Do 1º ao 100º dia há 99 passos.",
      conhecimento: "Em ciclos, o que importa é o resto da divisão.",
    },
    {
      topico: "Sequências de figuras",
      subassunto: "Quadrados em fileira",
      dificuldade: 4,
      raciocinio: "O primeiro quadrado usa 4 palitos, e cada novo usa mais 3.",
      enunciado:
        "Com palitos, formam-se quadrados em fileira, com um lado comum entre vizinhos: 1 quadrado usa 4 palitos, 2 usam 7 e 3 usam 10. Com exatamente 100 palitos, formam-se quantos quadrados?",
      alternativas: ["25", "34", "301", "33", "32"],
      correta: 3,
      explicacao: "A regra é 3n + 1 = 100. Logo, n = 33.",
      explicacaoErradas:
        "“25” divide 100 por 4, sem lado comum. “34” divide 100 por 3 e arredonda para cima. “301” é o número de palitos para 100 quadrados. “32” usa 3n + 4.",
      pegadinha: "Dividir por 4. Cada novo quadrado aproveita um lado do anterior.",
      conhecimento: "Em figuras, busque o valor inicial e o acréscimo por figura.",
    },
    {
      topico: "Sequências de letras",
      subassunto: "Saltos que crescem",
      dificuldade: 4,
      raciocinio: "Trocar as letras por posições no alfabeto de 26 letras.",
      enunciado: "Na sequência de letras A, D, H, M, ..., em um alfabeto de 26 letras, a próxima letra é",
      alternativas: ["P", "Q", "S", "R", "T"],
      correta: 2,
      explicacao: "As posições são 1, 4, 8, 13. Os saltos são 3, 4, 5. O próximo salto é 6: 19, que é S.",
      explicacaoErradas:
        "“R” repete o salto 5. “Q” usa o salto 4, e “P”, o salto 3. “T” usa o salto 7.",
      pegadinha: "Repetir o último salto. Os saltos crescem de 1 em 1.",
      conhecimento: "Transformar letras em números revela a regra.",
    },
    {
      topico: "Sequências numéricas",
      subassunto: "Soma alternada",
      dificuldade: 4,
      raciocinio: "Agrupar em pares que valem −1.",
      enunciado: "O valor de 1 − 2 + 3 − 4 + 5 − 6 + ... + 99 − 100 é",
      alternativas: ["50", "−50", "0", "5.050", "−100"],
      correta: 1,
      explicacao: "Cada par (1 − 2), (3 − 4), ... vale −1. São 50 pares. Total: −50.",
      explicacaoErradas:
        "“50” erra o sinal. “0” supõe que tudo se cancela. “5.050” soma tudo sem os sinais. “−100” fica só com o último termo.",
      pegadinha: "Achar que os termos se anulam. Cada par deixa −1.",
      conhecimento: "Agrupar termos evita somar um por um.",
    },
    {
      topico: "Lei de formação",
      subassunto: "Regra por recorrência",
      dificuldade: 5,
      raciocinio: "Calcular termo a termo.",
      enunciado: "Uma sequência tem a₁ = 2, e cada termo seguinte é o triplo do anterior menos 1. O valor de a₅ é",
      alternativas: ["41", "365", "162", "158", "122"],
      correta: 4,
      explicacao: "Os termos são 2, 5, 14, 41, 122.",
      explicacaoErradas:
        "“41” é o 4º termo, e “365” é o 6º. “162” ignora o −1 e trata a sequência como PG. “158” tira 1 só no fim, quatro vezes.",
      pegadinha: "Usar a fórmula da PG. O −1 muda todos os termos seguintes.",
      conhecimento: "Em recorrência, o erro de um termo passa para os próximos.",
    },
  ],
};

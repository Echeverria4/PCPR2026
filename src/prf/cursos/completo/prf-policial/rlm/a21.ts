import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-21",
  resumo: {
    ideia:
      "Mediana é o valor do meio, com os dados em ordem. Metade fica abaixo dela, e metade fica acima. São 10 blocos: separatrizes; o que é a mediana; mediana de dados soltos; mediana × média; mediana em tabela sem classes; mediana em classes; propriedades da mediana; calcular quartis, decis e percentis; boxplot; leituras rápidas em prova.",
    itens: [
      {
        parte: "1. Separatrizes",
        termo: "Separatrizes",
        faz: "Quartis dividem em 4 partes, decis em 10 e percentis em 100.",
        pista: "Q₂ = D₅ = P₅₀ = mediana.",
      },
      {
        termo: "O que separam",
        faz: "Separatrizes dividem o rol (dados em ordem) em partes com a mesma quantidade de elementos. O nome depende de quantas partes.",
      },
      {
        termo: "Mediana como separatriz",
        faz: "Divide o rol em 2 partes, cada uma com 50% dos dados.",
      },
      {
        termo: "Quartis",
        faz: "Q₁ deixa 25% dos dados abaixo dele. Q₂ deixa 50% (é a mediana). Q₃ deixa 75% abaixo e 25% acima.",
      },
      {
        termo: "Decis",
        faz: "Dividem em 10 partes de 10%. D₁ deixa 10% abaixo, D₅ é a mediana e D₉ deixa 90% abaixo.",
      },
      {
        termo: "Percentis",
        faz: "Dividem em 100 partes de 1%. P₁ deixa 1% abaixo, P₅₀ é a mediana e P₉₉ deixa 99% abaixo.",
      },
      {
        termo: "Equivalências",
        faz: "Q₁ = P₂₅. Q₃ = P₇₅. D₁ = P₁₀. D₅ = Q₂ = P₅₀ = mediana.",
      },
      {
        parte: "2. O que é a mediana",
        termo: "Mediana",
        faz: "É ao mesmo tempo medida de posição, de tendência central e separatriz. Ocupa o centro do rol e o divide em duas partes com o mesmo número de elementos.",
        pista: "Símbolo mais comum: Md.",
      },
      {
        termo: "Partes iguais em quantidade",
        faz: "As duas metades têm a mesma quantidade de dados, não os mesmos valores. Dizer que a mediana divide em “partes desiguais” está errado.",
      },
      {
        termo: "Primeiro passo",
        faz: "Coloque os dados em ordem. Sem isso, a mediana sai errada.",
      },
      {
        termo: "Ordem crescente ou decrescente",
        faz: "Tanto faz: o valor do meio é o mesmo nas duas ordens.",
      },
      {
        parte: "3. Mediana de dados soltos",
        termo: "n ímpar",
        faz: "A mediana é o valor central.",
        pista: "Posição (n + 1) ÷ 2.",
      },
      {
        termo: "n par",
        faz: "A mediana é a média dos dois valores centrais.",
        pista: "Posições n ÷ 2 e n ÷ 2 + 1.",
      },
      {
        termo: "Exemplo com n ímpar",
        faz: "3, 9, 4, 7, 1 → rol 1, 3, 4, 7, 9. n = 5, posição (5 + 1) ÷ 2 = 3ª → Md = 4.",
      },
      {
        termo: "Exemplo com n par",
        faz: "2, 5, 6, 8, 11, 12 → n = 6, posições 3ª e 4ª: (6 + 8) ÷ 2 = 7.",
      },
      {
        termo: "Séries grandes",
        faz: "Com n = 301, a mediana é o 151º termo. Com n = 300, é a média do 150º com o 151º.",
      },
      {
        termo: "Nem sempre é um dado",
        faz: "Com n par, a mediana pode não ser nenhum dos valores. No exemplo 2, 5, 6, 8, 11, 12, o 7 não aparece nos dados.",
      },
      {
        termo: "Qualquer valor entre os centrais",
        faz: "Com n par, qualquer valor entre os dois centrais divide os dados ao meio. Por convenção, usa-se a média deles. Com n ímpar, a mediana é única.",
      },
      {
        termo: "Valores repetidos",
        faz: "Repetidos contam um por um. Em 1, 2, 2, 2, 3, 5, 5 (n = 7), a 4ª posição é 2 → Md = 2.",
      },
      {
        termo: "Dados fora de ordem",
        faz: "Dados por mês ou por pessoa vêm na ordem do calendário ou da lista, não do tamanho. Ordene antes de achar o meio.",
      },
      {
        parte: "4. Mediana × média",
        termo: "Valores extremos",
        faz: "A mediana quase não reage a eles. A média reage.",
        pista: "Por isso, a média é mais sensível a valores atípicos (outliers) que a mediana.",
      },
      {
        termo: "Exemplo de extremo",
        faz: "2, 4, 6, 8, 10: média 6 e mediana 6. Trocando 10 por 1.000: a média vai para 204, e a mediana continua 6.",
      },
      {
        termo: "Depende só da posição",
        faz: "Só importa quem está no meio. Mudar os valores das pontas sem mudar a ordem não muda a mediana.",
      },
      {
        termo: "Em geral são diferentes",
        faz: "Média e mediana costumam dar valores diferentes. Com 1, 2, 3 e 10: média 4 e mediana 2,5.",
      },
      {
        termo: "Somar ou subtrair as duas",
        faz: "Questões pedem média + mediana ou média − mediana. Calcule cada uma separada. Com 3, 4, 8, 9, 11: média 7, mediana 8, diferença −1.",
      },
      {
        parte: "5. Mediana em tabela sem classes",
        termo: "Dados sem classes",
        faz: "Use a frequência acumulada para achar a posição central.",
      },
      {
        termo: "Acumulada passo a passo",
        faz: "Repita a primeira frequência e vá somando as seguintes. Frequências 4, 6, 9, 5 e 3 → acumuladas 4, 10, 19, 24 e 27.",
      },
      {
        termo: "Tabela com n ímpar",
        faz: "Valores 0 a 4 com frequências 4, 6, 9, 5 e 3 (n = 27). Posição 14ª. A primeira acumulada ≥ 14 é 19, do valor 2 → Md = 2.",
      },
      {
        termo: "Tabela com n par",
        faz: "Valores 1 a 4 com frequências 5, 7, 8 e 4 (n = 24). Posições 12ª e 13ª. Acumuladas 5, 12, 20, 24: a 12ª é 2 e a 13ª é 3 → Md = 2,5.",
        pista: "Quando a acumulada bate exatamente em n ÷ 2, a mediana é a média desse valor com o próximo.",
      },
      {
        termo: "Com frequência relativa",
        faz: "Procure o primeiro valor em que a acumulada passa de 50%. Valores 0, 1, 2, 3 com 30%, 15%, 40%, 15%: acumuladas 30%, 45%, 85% → Md = 2.",
      },
      {
        termo: "Acumulada em 50% exatos",
        faz: "Se a acumulada dá exatamente 50% em um valor, a mediana é a média dele com o próximo. Valores 0, 1, 2 com 20%, 30%, 50%: 50% no 1 → Md = 1,5.",
      },
      {
        termo: "Distribuição de probabilidade",
        faz: "Mesmo raciocínio: a mediana é o primeiro valor em que a probabilidade acumulada atinge ou passa de 50%.",
      },
      {
        termo: "Tabela de categorias",
        faz: "Se a tabela lista tipos (ex.: modelos de peça) com medidas fora de ordem, reordene pelas medidas, levando as frequências junto. Só depois acumule.",
      },
      {
        parte: "6. Mediana em classes",
        termo: "Dados com classes",
        faz: "Md = l + (n/2 − F) ÷ f · h.",
        pista: "l é o limite inferior, F é a acumulada antes da classe, f é a frequência da classe e h é a amplitude.",
      },
      {
        termo: "Classe mediana",
        faz: "Calcule n ÷ 2 (sem somar 1, seja n par ou ímpar). A classe mediana é a primeira cuja acumulada é igual ou maior que n ÷ 2.",
      },
      {
        termo: "Exemplo em classes",
        faz: "10 ├ 20 (f = 6), 20 ├ 30 (10), 30 ├ 40 (14), 40 ├ 50 (10); n = 40, n ÷ 2 = 20. Acumuladas 6, 16, 30 → classe 30 ├ 40. Md = 30 + (20 − 16) ÷ 14 · 10 ≈ 32,86.",
      },
      {
        termo: "Classes em porcentagem",
        faz: "Use 50% no lugar de n ÷ 2. 0 ├ 10 (20%), 10 ├ 20 (40%), 20 ├ 30 (40%): acumuladas 20%, 60% → Md = 10 + (50 − 20) ÷ 40 · 10 = 17,5.",
      },
      {
        termo: "Interpolação linear",
        faz: "A fórmula supõe os dados espalhados por igual dentro da classe e liga, por uma reta, o início e o fim da classe na acumulada. Vem da semelhança de triângulos.",
      },
      {
        termo: "Leitura do resultado",
        faz: "Metade dos dados fica abaixo de Md e metade acima. No exemplo, 50% dos valores estão entre 10 e 32,86, e 50% entre 32,86 e 50.",
      },
      {
        termo: "Mínimo e máximo não bastam",
        faz: "Saber só o menor e o maior valor não permite achar a mediana. É preciso saber como os dados se distribuem.",
      },
      {
        termo: "Frequências por fórmula",
        faz: "Se o enunciado dá as frequências por uma regra (ex.: fᵢ = 2i + 1), calcule cada uma, monte a acumulada e siga normalmente.",
      },
      {
        parte: "7. Propriedades da mediana",
        termo: "Constantes",
        faz: "Somar ou multiplicar todos os valores faz o mesmo com a mediana.",
      },
      {
        termo: "Somar constante na mediana",
        faz: "1, 4, 6 (Md = 4). Somando 10 a todos: 11, 14, 16 (Md = 14). Subtrair também tira da mediana.",
      },
      {
        termo: "Multiplicar constante na mediana",
        faz: "1, 4, 6 vezes 3: 3, 12, 18 (Md = 12). Dividir também divide a mediana.",
      },
      {
        termo: "Desvios absolutos mínimos",
        faz: "A soma das distâncias |xᵢ − a| é a menor possível quando a é a mediana. Com 1, 4, 6: em a = 4 dá 3 + 0 + 2 = 5; em a = 3 dá 2 + 1 + 3 = 6.",
        pista: "Na média, o mínimo é da soma dos quadrados dos desvios. Na mediana, da soma das distâncias sem sinal.",
      },
      {
        termo: "n par e desvios",
        faz: "Com n par, a soma das distâncias é mínima para qualquer valor entre os dois centrais. Com 1, 3, 7, 9: em a = 4, 5 ou 6 dá 12; em a = 8 já dá 14.",
      },
      {
        parte: "8. Calcular quartis, decis e percentis",
        termo: "Posição em tabelas e classes",
        faz: "Quartil k: posição k · n ÷ 4. Decil k: k · n ÷ 10. Percentil k: k · n ÷ 100. Depois, ache a posição na acumulada, como na mediana.",
      },
      {
        termo: "Fórmula em classes",
        faz: "É a fórmula da mediana trocando n ÷ 2 pela posição: Q₁ = l + (n/4 − F) ÷ f · h. Decis e percentis seguem o mesmo molde.",
      },
      {
        termo: "Exemplo de Q₁",
        faz: "Na tabela 10 ├ 20 (6), 20 ├ 30 (10), 30 ├ 40 (14), 40 ├ 50 (10): n ÷ 4 = 10. Acumuladas 6, 16 → classe 20 ├ 30. Q₁ = 20 + (10 − 6) ÷ 10 · 10 = 24.",
      },
      {
        termo: "Exemplo de Q₃",
        faz: "Mesma tabela: 3n ÷ 4 = 30. A acumulada 30 já alcança a posição na classe 30 ├ 40. Q₃ = 30 + (30 − 16) ÷ 14 · 10 = 40.",
      },
      {
        termo: "Exemplo de D₉",
        faz: "Mesma tabela: 9n ÷ 10 = 36 → classe 40 ├ 50. D₉ = 40 + (36 − 30) ÷ 10 · 10 = 46.",
      },
      {
        termo: "Separatriz em rol simples",
        faz: "No rol, há mais de uma convenção para a posição. Uma comum é k(n + 1) ÷ 4 para quartis, ficando com a posição mais próxima. Siga o que o enunciado indicar.",
      },
      {
        parte: "9. Boxplot",
        termo: "Cinco números",
        faz: "O resumo dos cinco números é: mínimo, Q₁, mediana, Q₃ e máximo.",
      },
      {
        termo: "Boxplot",
        faz: "Gráfico de caixa: a caixa vai de Q₁ a Q₃, com um traço na mediana. As hastes vão até os extremos, e pontos soltos marcam valores discrepantes (outliers).",
      },
      {
        termo: "Metade central",
        faz: "Entre Q₁ e Q₃ ficam os 50% centrais dos dados. Q₃ − Q₁ é a amplitude interquartil.",
      },
      {
        termo: "Valor discrepante",
        faz: "Um critério comum marca como discrepante o valor abaixo de Q₁ − 1,5 · (Q₃ − Q₁) ou acima de Q₃ + 1,5 · (Q₃ − Q₁).",
      },
      {
        termo: "Q₂ na tabela",
        faz: "Se a tabela de resumo traz Q₂ = 2, a mediana é 2. Não é preciso calcular mais nada.",
      },
      {
        termo: "Ler o formato",
        faz: "Mediana mais perto de Q₁ e haste longa para cima indicam cauda nos valores altos (assimetria à direita). Mediana no meio da caixa e hastes parecidas sugerem simetria.",
      },
      {
        parte: "10. Leituras rápidas em prova",
        termo: "Metade dos dados",
        faz: "Com 800 observações e mediana 12, pelo menos 400 são maiores ou iguais a 12, e pelo menos 400 são menores ou iguais a 12.",
      },
      {
        termo: "Valor com mais da metade",
        faz: "Se um valor sozinho reúne mais de 50% dos dados, ele é a mediana. Se X vale só 1 ou 6 e 70% valem 6, a mediana é 6.",
      },
      {
        termo: "Classe mediana × classe modal",
        faz: "A classe modal é a de maior frequência. A classe mediana pode ser a mesma ou não: confira pela acumulada.",
      },
      {
        termo: "Média igual à mediana",
        faz: "Não garante simetria. Com 0, 3, 3, 4, 5, média e mediana valem 3, mas os dados não são espelhados em volta do centro.",
        pista: "Simetria exige frequências espelhadas dos dois lados do centro.",
      },
      {
        termo: "Ordem na assimetria",
        faz: "Em geral, na assimetria à direita (cauda nos valores altos): moda < mediana < média. À esquerda: média < mediana < moda. Na simétrica, as três são iguais.",
      },
      {
        termo: "Diferença média − mediana",
        faz: "Positiva sugere assimetria à direita. Negativa, à esquerda. Zero combina com simetria, mas não a prova sozinha.",
      },
    ],
    cuidado:
      "Em dados com classes, F é a acumulada da classe anterior, e não a da classe da mediana. Ordene os dados antes de tudo. Em classes, use n ÷ 2 sem somar 1. Quando a acumulada bate exatamente na metade, a mediana é a média desse valor com o próximo.",
  },
  questoes: [
    {
      topico: "Mediana de dados brutos",
      subassunto: "Quantidade par de valores",
      dificuldade: 4,
      raciocinio: "Ordenar e fazer a média dos dois centrais.",
      enunciado:
        "Seis velocidades, em km/h, foram medidas: 72, 95, 80, 110, 64 e 88. A mediana dessas velocidades é",
      alternativas: ["80", "88", "84", "95", "84,8"],
      correta: 2,
      explicacao: "Em ordem: 64, 72, 80, 88, 95, 110. A mediana é (80 + 88) ÷ 2 = 84.",
      explicacaoErradas:
        "“80” e “88” usam só um dos valores centrais. “95” pega 80 e 110, centrais da lista sem ordenar. “84,8” é a média, arredondada.",
      pegadinha: "Calcular sem ordenar. A posição só vale com os dados em ordem.",
      conhecimento: "Com n par, há dois valores centrais.",
    },
    {
      topico: "Mediana e média",
      subassunto: "Efeito de um valor extremo",
      dificuldade: 4,
      raciocinio: "Mudar o maior valor mexe na soma, e não na posição central.",
      enunciado:
        "Em um conjunto de 9 medições, o maior valor foi corrigido de 120 para 180. Sobre a média e a mediana, após a correção,",
      alternativas: [
        "a média aumenta, e a mediana não muda",
        "a média e a mediana aumentam na mesma proporção",
        "a média não muda, e a mediana aumenta",
        "a média e a mediana permanecem iguais",
        "a média e a mediana diminuem",
      ],
      correta: 0,
      explicacao: "A soma sobe, e a média sobe junto. O 5º valor em ordem continua o mesmo, e a mediana não muda.",
      explicacaoErradas:
        "“aumentam na mesma proporção” ignora que a mediana depende só da posição. “a média não muda” ignora que a soma aumentou. “permanecem iguais” erra pelo mesmo motivo. “diminuem” contraria a correção para cima.",
      pegadinha: "Achar que toda medida reage. A mediana resiste a valores extremos.",
      conhecimento: "Mediana é medida resistente. Média não é.",
    },
    {
      topico: "Mediana de dados agrupados",
      subassunto: "Dados sem classes",
      dificuldade: 5,
      raciocinio: "Com 30 dados, os centrais são o 15º e o 16º. Usar a acumulada.",
      enunciado:
        "Em 30 veículos, o número de infrações foi: 0 em 14 veículos, 1 em 6, 2 em 4, 3 em 3 e 4 em 3. A mediana do número de infrações é",
      alternativas: ["2", "1,17", "0", "4", "1"],
      correta: 4,
      explicacao: "Acumulada: 14, 20, 24, 27, 30. O 15º e o 16º valores estão na linha do 1. A mediana é 1.",
      explicacaoErradas:
        "“2” é o meio da lista 0, 1, 2, 3, 4, sem as frequências. “1,17” é a média. “0” é a moda. “4” é a mediana das frequências.",
      pegadinha: "Olhar só os valores da tabela. Cada um se repete conforme a frequência.",
      conhecimento: "Em tabela, a acumulada localiza a posição central.",
    },
    {
      topico: "Mediana de dados agrupados",
      subassunto: "Dados com classes",
      dificuldade: 5,
      raciocinio: "n/2 = 20 cai na terceira classe. Aplicar a fórmula.",
      enunciado:
        "Em uma tabela de velocidades, em km/h, as classes são 40 ⊢ 60 (6 veículos), 60 ⊢ 80 (10), 80 ⊢ 100 (16) e 100 ⊢ 120 (8). A mediana, por interpolação, em km/h, é",
      alternativas: ["90", "80", "84", "85", "97,5"],
      correta: 3,
      explicacao: "n/2 = 20, e a acumulada antes da classe é 16. Md = 80 + (20 − 16) ÷ 16 · 20 = 85.",
      explicacaoErradas:
        "“90” é o ponto médio da classe. “80” é o limite inferior. “84” soma só o 4, sem a fração da amplitude. “97,5” usa 6 como acumulada anterior.",
      pegadinha: "Parar na classe. Ela dá uma faixa, e a fórmula dá o valor.",
      conhecimento: "Md = l + (n/2 − F) ÷ f · h.",
    },
    {
      topico: "Separatrizes",
      subassunto: "Quartis, decis e percentis",
      dificuldade: 4,
      raciocinio: "Traduzir cada separatriz para a porcentagem de dados abaixo dela.",
      enunciado: "Sobre as separatrizes de um conjunto de dados, a igualdade verdadeira é",
      alternativas: [
        "P₂₅ = Q₂ = D₂",
        "P₅₀ = Q₂ = D₅",
        "P₇₅ = Q₃ = D₇",
        "P₄₀ = Q₂ = D₄",
        "P₅₀ = Q₃ = D₅",
      ],
      correta: 1,
      explicacao: "Os três valores deixam 50% dos dados abaixo. Todos são a mediana.",
      explicacaoErradas:
        "“P₂₅ = Q₂ = D₂” erra, pois P₂₅ é Q₁, e D₂ é P₂₀. “P₇₅ = Q₃ = D₇” erra, pois D₇ é P₇₀. “P₄₀ = Q₂ = D₄” erra, pois Q₂ é P₅₀. “P₅₀ = Q₃ = D₅” erra, pois Q₃ é P₇₅.",
      pegadinha: "Usar o mesmo número em todas. Cada separatriz divide em um total de partes diferente.",
      conhecimento: "Quartil: 25% cada. Decil: 10% cada. Percentil: 1% cada.",
    },
    {
      topico: "Propriedades da mediana",
      subassunto: "Aumento seguido de abono",
      dificuldade: 5,
      raciocinio: "A mediana acompanha as duas operações, na ordem dada.",
      enunciado:
        "A mediana dos salários de 9 servidores é R$ 5.000. Todos recebem aumento de 10% e, depois, abono de R$ 200. A nova mediana, em reais, é",
      alternativas: ["5.500", "5.200", "5.700", "5.720", "5.000"],
      correta: 2,
      explicacao: "5.000 · 1,1 = 5.500. Com o abono: 5.700.",
      explicacaoErradas:
        "“5.500” esquece o abono. “5.200” esquece o aumento. “5.720” soma o abono antes do aumento. “5.000” supõe que a mediana não muda.",
      pegadinha: "Inverter a ordem. O abono vem depois do aumento e não recebe os 10%.",
      conhecimento: "Operações iguais em todos os valores mantêm a ordem dos dados.",
    },
  ],
};

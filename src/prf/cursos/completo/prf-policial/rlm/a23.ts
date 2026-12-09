import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-23",
  resumo: {
    ideia:
      "Medidas de dispersão dizem o quanto os dados se espalham. Duas turmas podem ter a mesma média e dados bem diferentes. São 14 blocos: o que é dispersão; amplitude total; medidas com quartis; desvios em relação à média e à mediana; desvio médio; variância: ideia e fórmulas; variância em dados soltos; variância em tabela e em classes; desvio-padrão; constantes e mudança de unidade; incluir, retirar e juntar dados; coeficiente de variação; variância relativa; leituras de prova.",
    itens: [
      {
        parte: "1. O que é dispersão",
        termo: "Medidas de dispersão",
        faz: "Mostram o quanto os dados se afastam uns dos outros ou da média. Também se chamam medidas de variabilidade.",
        pista: "Média e mediana dizem onde fica o centro. Dispersão diz se os dados estão juntos ou espalhados.",
      },
      {
        termo: "Mesma média, dados diferentes",
        faz: "Dois conjuntos podem ter a mesma média e espalhamentos bem diferentes. Por isso a média sozinha não descreve os dados.",
        pista: "{9, 10, 11} e {0, 10, 20} têm média 10. O primeiro é bem junto; o segundo, bem espalhado.",
      },
      {
        termo: "Dispersão absoluta",
        faz: "Fica na unidade dos dados (ou na unidade ao quadrado). Exemplos: amplitude, desvio médio, variância e desvio-padrão.",
      },
      {
        termo: "Dispersão relativa",
        faz: "Compara o espalhamento com a média e não tem unidade. Exemplos: coeficiente de variação e variância relativa.",
      },
      {
        termo: "Dispersão zero",
        faz: "Se todos os valores são iguais, não há espalhamento: amplitude, desvio médio, variância e desvio-padrão valem zero.",
        pista: "{7, 7, 7, 7}: todos os desvios são zero, então a variância é zero.",
      },
      {
        termo: "Nunca negativa",
        faz: "Amplitude, desvio médio, variância e desvio-padrão são sempre maiores ou iguais a zero.",
      },
      {
        termo: "Quais usam todos os dados",
        faz: "Desvio médio, variância, desvio-padrão e coeficiente de variação usam todos os valores. Amplitude total e amplitude interquartílica não.",
        pista: "A amplitude total olha só o maior e o menor valor.",
      },
      {
        parte: "2. Amplitude total",
        termo: "Amplitude total",
        faz: "Maior valor − menor valor.",
        pista: "Também aparece com a letra H ou como AT.",
      },
      {
        termo: "Exemplo de amplitude",
        faz: "Em {14, 9, 21, 6, 17}, o maior é 21 e o menor é 6. Amplitude total = 21 − 6 = 15.",
        pista: "Não precisa pôr em ordem; basta achar o maior e o menor.",
      },
      {
        termo: "Só olha os extremos",
        faz: "É a medida mais simples, mas ignora tudo o que fica entre o maior e o menor valor.",
      },
      {
        termo: "Sensível a valor extremo",
        faz: "Um único valor muito fora do padrão muda muito a amplitude.",
        pista: "Em {5, 6, 6, 7, 40}, quase tudo está perto de 6, mas a amplitude é 40 − 5 = 35.",
      },
      {
        termo: "Amplitude com classes",
        faz: "Com dados em classes, é o limite superior da última classe menos o limite inferior da primeira.",
        pista: "Classes de 20 ⊢ 30 até 60 ⊢ 70: amplitude total = 70 − 20 = 50.",
      },
      {
        termo: "Amplitude e constantes",
        faz: "Somar uma constante a todos os dados não muda a amplitude. Multiplicar por c multiplica a amplitude por c.",
      },
      {
        parte: "3. Medidas com quartis",
        termo: "Amplitude interquartílica",
        faz: "Q₃ − Q₁. O desvio quartílico é a metade disso.",
        pista: "Também se chama intervalo interquartil ou distância interquartílica.",
      },
      {
        termo: "Desvio quartílico",
        faz: "(Q₃ − Q₁) ÷ 2. Também se chama amplitude semi-interquartílica.",
      },
      {
        termo: "Exemplo com quartis",
        faz: "Em {2, 3, 5, 5, 6, 7, 7, 8, 9, 12, 15}: Q₁ = 5, Q₂ = 7 e Q₃ = 9. Amplitude interquartílica = 4. Desvio quartílico = 2.",
        pista: "Com 11 dados em ordem, Q₁ é o 3º, Q₂ é o 6º e Q₃ é o 9º.",
      },
      {
        termo: "Coeficiente de variação quartílico",
        faz: "(Q₃ − Q₁) ÷ (Q₃ + Q₁). É uma dispersão relativa feita com quartis.",
        pista: "No exemplo: (9 − 5) ÷ (9 + 5) = 4 ÷ 14 ≈ 0,286, ou seja, cerca de 28,6%.",
      },
      {
        termo: "Metade central",
        faz: "Entre Q₁ e Q₃ ficam os 50% centrais dos dados. A amplitude interquartílica mede a largura desse miolo.",
      },
      {
        termo: "Resistente a extremos",
        faz: "Como deixa de fora os 25% de baixo e os 25% de cima, um valor extremo quase não muda a amplitude interquartílica.",
      },
      {
        termo: "Caixa do box plot",
        faz: "No box plot, o comprimento da caixa é Q₃ − Q₁. Os bigodes mostram até onde vão os demais dados.",
      },
      {
        termo: "Nunca maior que a amplitude",
        faz: "A amplitude interquartílica é sempre menor ou igual à amplitude total.",
        pista: "Se a questão disser que o intervalo interquartil supera a amplitude, está errado.",
      },
      {
        parte: "4. Desvios em relação à média e à mediana",
        termo: "Desvio",
        faz: "É a diferença entre cada valor e a média: valor − média. Pode ser positivo, negativo ou zero.",
      },
      {
        termo: "Soma dos desvios é zero",
        faz: "Somando os desvios em relação à média, o resultado é sempre zero. Os positivos cancelam os negativos.",
        pista: "Em {2, 4, 5, 13}, a média é 6. Desvios: −4, −2, −1 e 7. Soma: 0.",
      },
      {
        termo: "Por que não usar a média dos desvios",
        faz: "Como a soma dá sempre zero, a média dos desvios também dá zero e não mede nada.",
      },
      {
        termo: "Módulo ou quadrado",
        faz: "Para o sinal não atrapalhar, há dois caminhos: usar o módulo (desvio médio) ou elevar ao quadrado (variância).",
      },
      {
        termo: "Mediana e módulos",
        faz: "A soma dos módulos dos desvios fica no menor valor possível quando os desvios são medidos em relação à mediana.",
        pista: "Em {2, 4, 5, 13}, a mediana é 4,5. Soma dos módulos em torno de 4,5: 12. Em torno da média 6: 14.",
      },
      {
        termo: "Média e quadrados",
        faz: "A soma dos quadrados dos desvios fica no menor valor possível quando os desvios são medidos em relação à média.",
        pista: "Em {2, 4, 5, 13}: em torno da média 6, a soma dos quadrados é 70; em torno da mediana 4,5, é 79.",
      },
      {
        parte: "5. Desvio médio",
        termo: "Desvio médio",
        faz: "É a média dos módulos dos desvios: some |valor − média| e divida pelo número de dados. Também se chama desvio absoluto médio.",
      },
      {
        termo: "Exemplo de desvio médio",
        faz: "Em {2, 4, 5, 13}, a média é 6. Módulos dos desvios: 4, 2, 1 e 7. Soma 14. Desvio médio = 14 ÷ 4 = 3,5.",
      },
      {
        termo: "Desvio médio em tabela",
        faz: "Multiplique cada |valor − média| pela frequência, some tudo e divida pelo total de dados.",
        pista: "Valores 1, 4 e 7 com frequências 3, 4 e 3: média 4. Soma: 3·3 + 4·0 + 3·3 = 18. Desvio médio = 18 ÷ 10 = 1,8.",
      },
      {
        termo: "Desvio médio em classes",
        faz: "Use o ponto médio de cada classe como valor e siga o mesmo caminho da tabela.",
      },
      {
        termo: "Unidade do desvio médio",
        faz: "Fica na mesma unidade dos dados, como o desvio-padrão.",
      },
      {
        termo: "Desvio médio e desvio-padrão",
        faz: "Para os mesmos dados, o desvio médio nunca passa do desvio-padrão (populacional).",
        pista: "Em {2, 4, 5, 13}: desvio médio 3,5 e desvio-padrão ≈ 4,18.",
      },
      {
        termo: "Ponto fraco do módulo",
        faz: "O módulo é trabalhoso nas contas. Por isso a variância, que usa o quadrado, é a medida mais usada.",
      },
      {
        parte: "6. Variância: ideia e fórmulas",
        termo: "Variância",
        faz: "É a média dos quadrados dos desvios em relação à média. Quanto maior a variância, mais espalhados estão os dados.",
      },
      {
        termo: "Variância populacional",
        faz: "Soma dos quadrados dos desvios ÷ n.",
        pista: "Símbolo: σ² (sigma ao quadrado). Usa a média da população, μ.",
      },
      {
        termo: "Variância amostral",
        faz: "Soma dos quadrados dos desvios ÷ (n − 1).",
        pista: "Símbolo: s². Usa a média da amostra, x̄.",
      },
      {
        termo: "Por que n − 1",
        faz: "Dividir por n − 1 dá uma estimativa melhor da variância da população. Como a soma dos desvios é zero, só n − 1 desvios são livres: o último fica decidido pelos outros.",
        pista: "Esse n − 1 se chama graus de liberdade.",
      },
      {
        termo: "Amostra grande",
        faz: "Com amostras grandes (mais de 30 dados), dividir por n ou por n − 1 dá quase o mesmo resultado.",
      },
      {
        termo: "Parâmetro e estimador",
        faz: "A variância da população é um parâmetro. A variância da amostra é um estimador desse parâmetro.",
      },
      {
        termo: "População ou amostra",
        faz: "Se o texto fala em todos os elementos (pesquisa com a população inteira), divida por n. Se fala em amostra, divida por n − 1.",
      },
      {
        termo: "Atalho da variância",
        faz: "Média dos quadrados − quadrado da média.",
        pista: "Dá a variância populacional. Ajuda muito quando a média não é um número inteiro.",
      },
      {
        termo: "Atalho para amostra",
        faz: "Faça o atalho e multiplique por n ÷ (n − 1).",
      },
      {
        termo: "Converter uma na outra",
        faz: "s² = σ² × n ÷ (n − 1). E σ² = s² × (n − 1) ÷ n.",
        pista: "Para os mesmos dados, a amostral é sempre um pouco maior que a populacional.",
      },
      {
        termo: "Unidade ao quadrado",
        faz: "A variância fica na unidade dos dados ao quadrado. Dados em kg dão variância em kg². Por isso ela não se compara direto com os dados.",
      },
      {
        termo: "Medida estável",
        faz: "A variância usa todos os valores, e não só os extremos. Por isso é mais completa que a amplitude.",
      },
      {
        parte: "7. Variância em dados soltos",
        termo: "Passo a passo",
        faz: "1) Ache a média. 2) Subtraia a média de cada valor. 3) Eleve cada desvio ao quadrado. 4) Some. 5) Divida por n (população) ou por n − 1 (amostra).",
      },
      {
        termo: "Exemplo pela definição",
        faz: "{3, 5, 6, 8, 13}: média 7. Desvios: −4, −2, −1, 1 e 6. Quadrados: 16, 4, 1, 1 e 36. Soma: 58.",
        pista: "Populacional: 58 ÷ 5 = 11,6. Amostral: 58 ÷ 4 = 14,5.",
      },
      {
        termo: "Exemplo pelo atalho",
        faz: "Mesmos dados: quadrados 9, 25, 36, 64 e 169. Soma 303. Média dos quadrados 60,6. Menos 7² = 49: variância populacional 11,6.",
        pista: "Para a amostral: 11,6 × 5 ÷ 4 = 14,5.",
      },
      {
        termo: "Média quebrada",
        faz: "{1, 2, 4}: a média é 7/3. Pelo atalho: média dos quadrados = 21 ÷ 3 = 7. Variância = 7 − 49/9 = 14/9 ≈ 1,56.",
      },
      {
        termo: "Só dois valores",
        faz: "Com dois valores a e b, a variância populacional é ((a − b) ÷ 2)² e a amostral é (a − b)² ÷ 2.",
        pista: "4 e 10: populacional 9; amostral 18.",
      },
      {
        termo: "Números grandes",
        faz: "Se os dados são números grandes, subtraia o mesmo valor de todos antes de calcular. A variância não muda.",
        pista: "{1002, 1004, 1009} tem a mesma variância que {2, 4, 9}.",
      },
      {
        parte: "8. Variância em tabela e em classes",
        termo: "Tabela por valor",
        faz: "Multiplique cada (valor − média)² pela frequência, some tudo e divida por n (ou por n − 1).",
      },
      {
        termo: "Exemplo em tabela",
        faz: "Valores 1, 3 e 5 com frequências 2, 5 e 3 (n = 10): média 3,2. Soma: 2·4,84 + 5·0,04 + 3·3,24 = 19,6.",
        pista: "Populacional: 19,6 ÷ 10 = 1,96. Amostral: 19,6 ÷ 9 ≈ 2,18.",
      },
      {
        termo: "Atalho em tabela",
        faz: "Variância populacional = (Σ f·x²) ÷ n − média².",
        pista: "No exemplo: Σ f·x² = 2 + 45 + 75 = 122. Então 12,2 − 3,2² = 12,2 − 10,24 = 1,96.",
      },
      {
        termo: "Tabela em porcentagem",
        faz: "Com frequências relativas, cada porcentagem vira peso: variância = Σ p·x² − média².",
        pista: "Valores 0, 1 e 2 com 20%, 50% e 30%: média 1,1; Σ p·x² = 1,7; variância 1,7 − 1,21 = 0,49.",
      },
      {
        termo: "Porcentagem e amostra",
        faz: "Só com porcentagens sai a variância populacional. A amostral é essa × n ÷ (n − 1), sempre um pouco maior.",
        pista: "Se a populacional deu 0,49, a amostral nunca fica abaixo de 0,49.",
      },
      {
        termo: "Frequência acumulada",
        faz: "Se a tabela traz a acumulada, desfaça primeiro: cada frequência simples é a acumulada menos a anterior.",
        pista: "Acumuladas 4, 10, 18 e 20 → simples 4, 6, 8 e 2.",
      },
      {
        termo: "Classes e ponto médio",
        faz: "Com classes, cada classe é representada pelo seu ponto médio. Depois, é igual à tabela por valor.",
      },
      {
        termo: "Exemplo em classes",
        faz: "0 ⊢ 4 (3), 4 ⊢ 8 (4), 8 ⊢ 12 (3): pontos médios 2, 6 e 10; média 6. Soma: 3·16 + 4·0 + 3·16 = 96.",
        pista: "Populacional: 96 ÷ 10 = 9,6. Amostral: 96 ÷ 9 ≈ 10,67.",
      },
      {
        termo: "Resultado aproximado",
        faz: "Em classes, a variância é aproximada, porque o ponto médio toma o lugar dos valores reais.",
      },
      {
        termo: "Classe que mais pesa",
        faz: "A parcela de cada classe na variância é f·(ponto médio − média)². Pesa mais a classe que junta frequência alta e distância grande da média.",
        pista: "Pontos médios 5, 15 e 25 com frequências 1, 8 e 1 (média 15): a classe do meio, a mais frequente, contribui com zero.",
      },
      {
        parte: "9. Desvio-padrão",
        termo: "Desvio-padrão",
        faz: "Raiz quadrada da variância. Fica na mesma unidade dos dados.",
        pista: "Símbolos: σ (população) e s (amostra). Também se escreve DP.",
      },
      {
        termo: "Para que serve",
        faz: "É a medida de dispersão mais usada. Dados perto da média dão desvio pequeno; dados espalhados dão desvio grande.",
      },
      {
        termo: "Exemplo de desvio-padrão",
        faz: "Em {3, 5, 6, 8, 13}: desvio populacional = √11,6 ≈ 3,41. Desvio amostral = √14,5 ≈ 3,81.",
      },
      {
        termo: "Em tabela e em classes",
        faz: "Calcule a variância do jeito da tabela (ou com pontos médios) e tire a raiz.",
        pista: "No exemplo em classes: √9,6 ≈ 3,10.",
      },
      {
        termo: "Ida e volta",
        faz: "Dada a variância, o desvio é a raiz. Dado o desvio, a variância é o quadrado.",
        pista: "Variância 0,09 → desvio 0,3 (e não 0,03). Desvio 1,5 → variância 2,25.",
      },
      {
        termo: "Variância maior que o desvio?",
        faz: "Só quando o desvio passa de 1. Se o desvio é menor que 1, a variância fica menor que ele.",
        pista: "Desvio 0,5 → variância 0,25. Desvio 3 → variância 9.",
      },
      {
        termo: "Limite pela amplitude",
        faz: "O desvio-padrão populacional nunca passa da metade da amplitude total. O amostral pode passar um pouco em amostras pequenas.",
        pista: "Em {3, 5, 6, 8, 13}: amplitude 10, metade 5; desvio populacional 3,41.",
      },
      {
        termo: "Desvio pelo box plot",
        faz: "Sem os dados, use o limite: se o box plot vai de 20 a 100, a amplitude é 80 e o desvio não passa de 40. Dizer que ele vale 45 está errado.",
      },
      {
        termo: "Comparar com o desvio",
        faz: "O desvio-padrão compara bem conjuntos com médias parecidas e mesma unidade. Com médias ou unidades diferentes, use o CV.",
      },
      {
        termo: "Leitura de histograma",
        faz: "Dados que se espalham por uma faixa mais larga, de forma parecida, têm desvio maior. Dados juntos no centro têm desvio menor.",
      },
      {
        parte: "10. Constantes e mudança de unidade",
        termo: "Constantes",
        faz: "Somar não muda a dispersão. Multiplicar por c multiplica o desvio por c e a variância por c².",
      },
      {
        termo: "Somar ou subtrair",
        faz: "Somar ou subtrair k de todos os dados muda a média em k, mas não muda a variância nem o desvio-padrão.",
        pista: "{2, 4, 6} e {12, 14, 16} têm a mesma variância populacional: 8/3.",
      },
      {
        termo: "Multiplicar ou dividir",
        faz: "Multiplicar todos por c: desvio × c e variância × c². Dividir por c: desvio ÷ c e variância ÷ c².",
        pista: "{2, 4, 6} × 3 = {6, 12, 18}: variância 8/3 × 9 = 24.",
      },
      {
        termo: "Fórmula Y = aX + b",
        faz: "Média de Y = a·(média de X) + b. Var(Y) = a²·Var(X). DP(Y) = |a|·DP(X). O b não mexe na dispersão.",
        pista: "Y = 3X − 5 e DP(X) = 2: DP(Y) = 6 e Var(Y) = 36.",
      },
      {
        termo: "Constante negativa",
        faz: "Multiplicando por número negativo, o desvio usa o módulo e nunca fica negativo. Y = −2X tem desvio 2 vezes o de X.",
      },
      {
        termo: "Celsius e Fahrenheit",
        faz: "F = 32 + 1,8·C. O 32 não muda a dispersão; o 1,8 multiplica o desvio. Variância em °F = 3,24 × variância em °C.",
        pista: "Variância 5 em °C vira 16,2 em °F. Desvio de 2 °C vira 3,6 °F.",
      },
      {
        termo: "Mudar de unidade",
        faz: "De metros para centímetros (× 100): desvio × 100 e variância × 10 000.",
      },
      {
        termo: "Escore padronizado",
        faz: "z = (valor − média) ÷ desvio-padrão. Diz quantos desvios o valor está acima ou abaixo da média. Os escores têm média 0 e desvio 1.",
        pista: "Média 50 e desvio 8: o valor 66 tem z = 2.",
      },
      {
        parte: "11. Incluir, retirar e juntar dados",
        termo: "Refazer as somas",
        faz: "Para mexer no conjunto, recupere as somas: Σx = n × média. Na população, Σx² = n × (variância + média²).",
        pista: "Na amostra, a soma dos quadrados dos desvios é (n − 1) × s².",
      },
      {
        termo: "Incluir um valor",
        faz: "Some o valor novo em Σx e o quadrado dele em Σx². Depois calcule a média e a variância de novo, com n + 1.",
      },
      {
        termo: "Exemplo de inclusão",
        faz: "4 dados com média 6 e variância amostral 4: soma dos quadrados dos desvios = 3 × 4 = 12; Σx = 24; Σx² = 12 + 4 × 36 = 156. Entra o 16: Σx = 40, média 8, Σx² = 412.",
        pista: "Nova soma dos quadrados dos desvios: 412 − 5 × 64 = 92. Variância amostral: 92 ÷ 4 = 23.",
      },
      {
        termo: "Incluir a própria média",
        faz: "Se o valor novo é igual à média, a média não muda e a soma dos quadrados dos desvios também não. Só o divisor cresce, e a variância cai.",
        pista: "Amostra: s² novo = s² × (n − 1) ÷ n. População: σ² novo = σ² × n ÷ (n + 1).",
      },
      {
        termo: "Exemplo com a média",
        faz: "10 dados com variância amostral 6: entrando um valor igual à média, a nova variância amostral é 6 × 9 ÷ 10 = 5,4.",
      },
      {
        termo: "Retirar valores",
        faz: "Tire os valores de Σx e os quadrados deles de Σx². Depois use o novo n.",
      },
      {
        termo: "Exemplo de retirada",
        faz: "População de 10 dados com média 8 e variância 4: Σx = 80 e Σx² = 10 × (4 + 64) = 680. Saem dois valores iguais a 8: Σx = 64, Σx² = 552 e n = 8.",
        pista: "Média 8; média dos quadrados 69; variância 69 − 64 = 5. Tirar valores iguais à média aumenta a variância.",
      },
      {
        termo: "Juntar amostras de mesma média",
        faz: "Some as somas dos quadrados dos desvios dos grupos e divida pelo novo divisor (total − 1).",
        pista: "Amostras de 6 (s² = 3) e de 9 (s² = 2): 5·3 + 8·2 = 31. Nova s² = 31 ÷ 14 ≈ 2,21.",
      },
      {
        termo: "Juntar populações de mesma média",
        faz: "A variância do todo é a média das variâncias, pesada pelos tamanhos.",
        pista: "6 dados com σ² = 3 e 9 dados com σ² = 2: (18 + 18) ÷ 15 = 2,4.",
      },
      {
        termo: "Juntar grupos de médias diferentes",
        faz: "Variância do todo = média das variâncias + variância das médias. A distância entre as médias aumenta a dispersão.",
        pista: "Dois grupos de 10, médias 4 e 8, variância 1 cada: média geral 6; variância total = 1 + 4 = 5.",
      },
      {
        parte: "12. Coeficiente de variação",
        termo: "Coeficiente de variação",
        faz: "CV = desvio-padrão ÷ média. Serve para comparar conjuntos.",
        pista: "Também se chama dispersão relativa ou coeficiente de variação de Pearson.",
      },
      {
        termo: "CV em porcentagem",
        faz: "Costuma vir em porcentagem: multiplique por 100.",
        pista: "Desvio 3 e média 12: CV = 0,25 = 25%.",
      },
      {
        termo: "CV sem unidade",
        faz: "Desvio e média têm a mesma unidade e ela se cancela. Por isso o CV compara kg com cm, reais com horas etc.",
      },
      {
        termo: "Quando usar o CV",
        faz: "Quando as médias ou as unidades são diferentes. Ele mede o espalhamento em relação ao tamanho da média.",
      },
      {
        termo: "Exemplo de comparação",
        faz: "Grupo A: média 80 e desvio 8 → CV 10%. Grupo B: média 20 e desvio 5 → CV 25%. A tem o desvio maior, mas B é relativamente mais disperso.",
      },
      {
        termo: "Regras práticas do CV",
        faz: "CV abaixo de 15%: dispersão baixa. Entre 15% e 30%: dispersão média. Acima de 30%: dispersão alta.",
      },
      {
        termo: "Homogêneo ou heterogêneo",
        faz: "CV abaixo de 30% (dispersão baixa ou média): dados homogêneos. Acima de 30%: heterogêneos.",
        pista: "Quanto menor o CV, mais os dados se juntam em torno da média.",
      },
      {
        termo: "CV da população e da amostra",
        faz: "População: CV = σ ÷ μ. Amostra: CV = s ÷ x̄.",
      },
      {
        termo: "CV acima de 100%",
        faz: "O CV passa de 1 (100%) quando o desvio é maior que a média.",
        pista: "{0, 0, 0, 4}: média 1 e desvio populacional √3 ≈ 1,73 → CV ≈ 173%.",
      },
      {
        termo: "CV e soma de constante",
        faz: "Somar k a todos muda a média, mas não o desvio. Logo, o CV muda.",
        pista: "{2, 4, 6} tem CV ≈ 41%; {12, 14, 16} tem CV ≈ 12% (desvio populacional ≈ 1,63 nos dois).",
      },
      {
        termo: "CV e multiplicação",
        faz: "Multiplicar todos por c positivo multiplica desvio e média por c. O CV não muda.",
        pista: "Por isso trocar metros por centímetros não altera o CV.",
      },
      {
        termo: "CV e constante negativa",
        faz: "Multiplicar por c negativo troca o sinal da média, mas não o do desvio. O CV troca de sinal.",
      },
      {
        termo: "Achar a média pelo CV",
        faz: "Média = desvio ÷ CV. E desvio = CV × média.",
        pista: "Desvio 4,5 e CV 15%: média = 4,5 ÷ 0,15 = 30.",
      },
      {
        termo: "CV com soma dos quadrados",
        faz: "Se a questão dá CV, n e Σx², use Σx² = n × (σ² + média²), com σ = CV × média.",
        pista: "n = 50, CV 20% e Σx² = 1.300: 1.300 = 50 × (0,04m² + m²) = 52m² → m = 5 e σ = 1.",
      },
      {
        termo: "CV de uma distribuição",
        faz: "Em distribuições de probabilidade vale a mesma conta: CV = desvio ÷ média.",
        pista: "Média 9 e variância 4: desvio 2 e CV = 2 ÷ 9 ≈ 22%.",
      },
      {
        parte: "13. Variância relativa",
        termo: "Variância relativa",
        faz: "Variância ÷ quadrado da média. É igual a CV².",
      },
      {
        termo: "Variância relativa sem unidade",
        faz: "A variância e o quadrado da média têm a mesma unidade ao quadrado, que se cancela.",
      },
      {
        termo: "Exemplo de variância relativa",
        faz: "Média 20 e variância 16: variância relativa = 16 ÷ 400 = 0,04. Confira: CV = 4 ÷ 20 = 0,2 e 0,2² = 0,04.",
      },
      {
        termo: "Relativa da população e da amostra",
        faz: "População: σ² ÷ μ². Amostra: s² ÷ x̄².",
      },
      {
        termo: "CV dobra",
        faz: "Se o CV dobra, a variância relativa fica 4 vezes maior.",
      },
      {
        termo: "Mesma média e CV dobro",
        faz: "Com médias iguais, CV dobro quer dizer desvio dobro e variância 4 vezes maior, e não 2 vezes.",
        pista: "CV de A = 2 × CV de B, mesma média: Var(A) = 4 × Var(B).",
      },
      {
        termo: "Mesma ordem do CV",
        faz: "Com médias positivas, quem tem CV maior tem também variância relativa maior.",
      },
      {
        termo: "Relativa depois de mexer",
        faz: "Depois de incluir ou retirar dados, ache a nova média e a nova variância e só então divida.",
        pista: "No exemplo da retirada (média 8, variância 5): variância relativa = 5 ÷ 64 ≈ 0,078.",
      },
      {
        parte: "14. Leituras de prova",
        termo: "Precisão",
        faz: "Desvio-padrão pequeno nas medições quer dizer medidas precisas: repetidas e próximas umas das outras.",
      },
      {
        termo: "Exatidão",
        faz: "Exatidão é a média ficar perto do valor verdadeiro (o padrão de referência). Desvio pequeno não garante exatidão.",
      },
      {
        termo: "Exemplo de aparelhos",
        faz: "Referência 50. Aparelho A mede 46, 47 e 46: preciso, mas pouco exato. Aparelho B mede 48, 52 e 50: média 50, exato, mas menos preciso.",
      },
      {
        termo: "Erro-padrão da média",
        faz: "O desvio-padrão da média amostral é σ ÷ √n. Também se chama erro-padrão.",
        pista: "σ = 6 e n = 9: erro-padrão = 6 ÷ 3 = 2.",
      },
      {
        termo: "Fórmula com outro nome",
        faz: "Uma fórmula do tipo √(Σ(z − z̄)² ÷ n) é um desvio-padrão, mesmo que o texto dê outro nome à medida.",
      },
      {
        termo: "Pegadinhas comuns",
        faz: "A variância não se compara direto com os dados (unidade ao quadrado). A variância nem sempre é maior que o desvio. O intervalo interquartil nunca supera a amplitude.",
      },
      {
        termo: "Qual medida escolher",
        faz: "Mesma média e mesma unidade: desvio-padrão. Médias ou unidades diferentes: CV. Muitos valores extremos: amplitude interquartílica.",
      },
      {
        termo: "Decidir sem conta longa",
        faz: "Antes de calcular, tente decidir por estimativa: limite da metade da amplitude, ordem de grandeza, divisor n ou n − 1.",
      },
      {
        termo: "Conferir o pedido",
        faz: "Veja se pedem variância ou desvio, populacional ou amostral, valor absoluto ou em porcentagem.",
      },
    ],
    cuidado:
      "Veja se a questão fala em população ou amostra. O divisor muda de n para n − 1. Confira também se pedem a variância (unidade ao quadrado) ou o desvio-padrão (a raiz). Somar uma constante não muda a dispersão, mas muda o CV.",
  },
  questoes: [
    {
      topico: "Variância",
      subassunto: "Cálculo populacional",
      dificuldade: 4,
      raciocinio: "Achar a média, somar os quadrados dos desvios e dividir por n.",
      enunciado: "A variância populacional do conjunto 3, 5, 7, 9, 11 é",
      alternativas: ["10", "2√2", "8", "40", "0"],
      correta: 2,
      explicacao: "Média: 7. Quadrados dos desvios: 16, 4, 0, 4, 16. Soma: 40. Variância: 40 ÷ 5 = 8.",
      explicacaoErradas:
        "“10” divide por n − 1, que é a variância amostral. “2√2” é o desvio-padrão. “40” não divide. “0” é a soma dos desvios, sem elevar ao quadrado.",
      pegadinha: "Usar n − 1 sem que a questão fale em amostra.",
      conhecimento: "Sem o quadrado, os desvios sempre se anulam.",
    },
    {
      topico: "Coeficiente de variação",
      subassunto: "Comparar dois conjuntos",
      dificuldade: 5,
      raciocinio: "Dividir cada desvio pela média do próprio conjunto.",
      enunciado:
        "Dois radares foram avaliados. No trecho A, a média foi de 80 km/h, com desvio-padrão de 8 km/h. No trecho B, a média foi de 50 km/h, com desvio-padrão de 6 km/h. Tem maior dispersão relativa o trecho",
      alternativas: [
        "A, pois tem o maior desvio-padrão",
        "A, pois tem a maior média",
        "as duas, pois os desvios são próximos",
        "B, com CV de 12%, contra 10% de A",
        "B, pois tem o menor desvio-padrão",
      ],
      correta: 3,
      explicacao: "CV de A: 8 ÷ 80 = 10%. CV de B: 6 ÷ 50 = 12%. B varia mais em relação à própria média.",
      explicacaoErradas:
        "“A, pois tem o maior desvio-padrão” compara valores absolutos. “A, pois tem a maior média” usa uma medida de posição. “as duas” não calcula o CV. “B, pois tem o menor desvio-padrão” acerta o trecho com um motivo sem sentido.",
      pegadinha: "Comparar desvios diretamente. Dispersão relativa pede a divisão pela média.",
      conhecimento: "CV não tem unidade e permite comparar conjuntos diferentes.",
    },
    {
      topico: "Propriedades da variância",
      subassunto: "Multiplicar e somar uma constante",
      dificuldade: 5,
      raciocinio: "O 2 entra ao quadrado. O 5 não muda nada.",
      enunciado:
        "Um conjunto de dados tem variância 9. Cada valor é multiplicado por 2 e, depois, somado a 5. A nova variância é",
      alternativas: ["36", "18", "23", "41", "6"],
      correta: 0,
      explicacao: "Multiplicar por 2 multiplica a variância por 4: 36. Somar 5 não muda a dispersão.",
      explicacaoErradas:
        "“18” multiplica por 2, e não por 4. “23” faz 18 + 5. “41” faz 36 + 5. “6” é o novo desvio-padrão.",
      pegadinha: "Somar o 5. Mover todos os dados igualmente não os espalha.",
      conhecimento: "Variância: multiplicar por c multiplica por c².",
    },
    {
      topico: "Variância",
      subassunto: "Média dos quadrados",
      dificuldade: 5,
      raciocinio: "Variância = média dos quadrados − quadrado da média.",
      enunciado:
        "Em um conjunto de dados, a média é 10, e a média dos quadrados dos valores é 116. O desvio-padrão populacional é",
      alternativas: ["16", "4", "10,8", "106", "6"],
      correta: 1,
      explicacao: "Variância: 116 − 10² = 16. Desvio-padrão: √16 = 4.",
      explicacaoErradas:
        "“16” é a variância. “10,8” é √116, arredondada. “106” faz 116 − 10. “6” faz 16 − 10.",
      pegadinha: "Parar na variância. A pergunta é sobre o desvio-padrão.",
      conhecimento: "Var = média dos quadrados − quadrado da média.",
    },
    {
      topico: "Variância relativa",
      subassunto: "Relação com o CV",
      dificuldade: 5,
      raciocinio: "Dividir a variância pelo quadrado da média.",
      enunciado: "Um conjunto tem média 40 e desvio-padrão 10. A variância relativa desse conjunto é",
      alternativas: ["0,25", "2,5", "4", "0,5", "0,0625"],
      correta: 4,
      explicacao: "Variância: 100. Quadrado da média: 1.600. 100 ÷ 1.600 = 0,0625, que é 0,25².",
      explicacaoErradas:
        "“0,25” é o CV. “2,5” divide a variância pela média. “4” divide a média pelo desvio. “0,5” é a raiz do CV.",
      pegadinha: "Parar no CV. A variância relativa é o CV ao quadrado.",
      conhecimento: "Variância relativa = CV².",
    },
    {
      topico: "Amplitudes",
      subassunto: "Amplitude interquartílica",
      dificuldade: 4,
      raciocinio: "Localizar Q₁ e Q₃ e subtrair.",
      enunciado:
        "Onze medições, em ordem, foram: 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 20. Considere Q₁ como o 3º valor e Q₃ como o 9º. A amplitude interquartílica é",
      alternativas: ["18", "4,5", "14", "9", "5"],
      correta: 3,
      explicacao: "Q₁ = 5, e Q₃ = 14. Amplitude interquartílica: 14 − 5 = 9.",
      explicacaoErradas:
        "“18” é a amplitude total. “4,5” é o desvio quartílico. “14” é o próprio Q₃, e “5”, o próprio Q₁.",
      pegadinha: "Dividir por 2. Essa conta dá o desvio quartílico.",
      conhecimento: "A amplitude interquartílica ignora os extremos.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-20",
  resumo: {
    ideia:
      "Média é um valor que representa o conjunto. Cada situação pede um tipo: aritmética, ponderada, geométrica ou harmônica. São 14 blocos: medidas de posição; somatório; propriedades do somatório; média aritmética simples; problemas com a soma; propriedades da média; média ponderada; proporções e misturas; dados agrupados por valor; dados agrupados por classe; média móvel; média geométrica; média harmônica; desigualdade das médias.",
    itens: [
      {
        parte: "1. Medidas de posição",
        termo: "Medidas de posição",
        faz: "Resumem o conjunto em um só valor, que mostra onde os dados estão. Dividem-se em medidas de tendência central e separatrizes.",
      },
      {
        termo: "Tendência central",
        faz: "Mostram o ponto em torno do qual a maioria dos dados se junta: média, mediana e moda.",
      },
      {
        termo: "Separatrizes",
        faz: "Dividem o rol em partes com a mesma quantidade de dados: mediana (2 partes), quartis (4 partes), decis (10 partes) e percentis (100 partes).",
        pista: "A mediana é as duas coisas ao mesmo tempo: tendência central e separatriz.",
      },
      {
        termo: "Tipos de média",
        faz: "Aritmética (simples ou ponderada), geométrica e harmônica. Cada uma preserva uma coisa: a aritmética preserva a soma, a geométrica o produto e a harmônica a soma dos inversos.",
      },
      {
        parte: "2. Somatório",
        termo: "Somatório",
        faz: "O símbolo Σ manda somar todos os termos.",
        pista: "Σ é a letra grega sigma maiúscula, o “S” de soma.",
      },
      {
        termo: "Partes do somatório",
        faz: "Embaixo fica o índice com o limite inferior (onde a soma começa, ex.: i = 1). Em cima, o limite superior ou condição de parada (onde termina, ex.: n). Ao lado, o termo geral (ex.: xᵢ).",
      },
      {
        termo: "Ler um somatório",
        faz: "Σ de i = 1 até 4 de xᵢ = x₁ + x₂ + x₃ + x₄. Já Σ de i = 2 até 5 de i² = 4 + 9 + 16 + 25 = 54.",
      },
      {
        termo: "Quantidade de termos",
        faz: "De i = a até i = b há b − a + 1 termos. De i = 3 até i = 10 são 8 termos.",
      },
      {
        termo: "Soma dos quadrados × quadrado da soma",
        faz: "Σxᵢ² eleva cada valor e depois soma. (Σxᵢ)² soma tudo e depois eleva. Com 1, 2 e 3: Σxᵢ² = 1 + 4 + 9 = 14, mas (Σxᵢ)² = 6² = 36.",
      },
      {
        termo: "Soma dos produtos × produto das somas",
        faz: "Σxᵢyᵢ multiplica par a par e depois soma. (Σxᵢ)(Σyᵢ) soma cada lista e depois multiplica. Com x = 1, 2 e y = 3, 4: Σxᵢyᵢ = 3 + 8 = 11, mas (Σxᵢ)(Σyᵢ) = 3 · 7 = 21.",
      },
      {
        parte: "3. Propriedades do somatório",
        termo: "Somatório de constante",
        faz: "Somar a mesma constante n vezes dá n · c. Σ de i = 1 até 6 de 5 = 6 · 5 = 30.",
      },
      {
        termo: "Constante multiplicando",
        faz: "A constante sai para fora do somatório: Σ(c · xᵢ) = c · Σxᵢ. Se Σxᵢ = 12, então Σ3xᵢ = 36.",
      },
      {
        termo: "Soma ou diferença",
        faz: "O somatório se distribui: Σ(xᵢ ± yᵢ) = Σxᵢ ± Σyᵢ.",
      },
      {
        termo: "Constante somada",
        faz: "Σ(xᵢ + c) = Σxᵢ + n · c. Com 4 termos, Σxᵢ = 20 e c = 3: Σ(xᵢ + 3) = 20 + 12 = 32.",
        pista: "Erro comum: somar a constante uma vez só, em vez de n vezes.",
      },
      {
        termo: "O que não vale",
        faz: "Não há regra de distribuir para produto nem para quadrado: Σ(xᵢ · yᵢ) ≠ Σxᵢ · Σyᵢ e Σxᵢ² ≠ (Σxᵢ)².",
      },
      {
        termo: "Somas combinadas",
        faz: "Com 10 pares, Σ(xᵢ + yᵢ) = 90 e Σ(xᵢ − yᵢ) = 30. Somando as duas: 2 · Σxᵢ = 120 → Σxᵢ = 60, e a média de x é 6.",
        pista: "Separe os somatórios pela propriedade da soma e resolva como um sistema.",
      },
      {
        parte: "4. Média aritmética simples",
        termo: "Média aritmética",
        faz: "Soma dos valores ÷ quantidade de valores.",
        pista: "Soma = média · quantidade. Essa volta resolve muitas questões.",
      },
      {
        termo: "Exemplo de média",
        faz: "Notas 5, 7, 8 e 10: soma 30, 4 notas, média 30 ÷ 4 = 7,5.",
      },
      {
        termo: "Preserva a soma",
        faz: "Trocar todos os valores pela média não muda a soma: quatro notas 7,5 também somam 30. Essa é a propriedade principal da média aritmética.",
      },
      {
        termo: "Média com incógnita",
        faz: "Se a média de x, x + 2 e 2x + 4 é 10: (4x + 6) ÷ 3 = 10 → 4x + 6 = 30 → x = 6. Os valores ficam 6, 8 e 16.",
      },
      {
        termo: "Média com letras",
        faz: "Com 7a, a e a, a soma é 9a e a média é 3a. O valor que mais aparece (a) é a moda, não a média.",
      },
      {
        parte: "5. Problemas com a soma",
        termo: "Total pela média",
        faz: "Total = média × quantidade. 12 meses com média de 40 multas dão 480 multas no ano.",
      },
      {
        termo: "Média de uma parte",
        faz: "Ache o total de cada parte e subtraia. Ex.: 9 meses com média 200 e o ano com média 5% maior (210). Ano: 210 · 12 = 2.520. Nove meses: 1.800. Últimos 3 meses: 720, média 240.",
      },
      {
        termo: "Retirar um valor",
        faz: "8 pessoas com média de 30 anos somam 240. Sai uma, e a média das 7 vira 28 (soma 196). Quem saiu tinha 240 − 196 = 44 anos.",
      },
      {
        termo: "Incluir um valor",
        faz: "5 pessoas com média de 70 kg somam 350 kg. Entra uma, e a média das 6 vira 72 kg (soma 432 kg). Quem entrou pesa 82 kg.",
      },
      {
        termo: "Juntar grupos",
        faz: "Some os totais e divida pelo total de pessoas. 6 pessoas com média 20 e 4 com média 30: (120 + 120) ÷ 10 = 24.",
        pista: "Não é (20 + 30) ÷ 2 = 25. A média simples das médias só serve quando os grupos têm o mesmo tamanho.",
      },
      {
        termo: "Somas de pares",
        faz: "Se a + b = 10, b + c = 14 e a + c = 12, somando tudo: 2(a + b + c) = 36 → a + b + c = 18. Daí a = 4, b = 6 e c = 8.",
      },
      {
        termo: "Média por pessoa",
        faz: "Valor total ÷ número de pessoas (per capita). R$ 900 mil para 300 moradores dão R$ 3 mil por pessoa.",
      },
      {
        termo: "Somar médias de partes",
        faz: "Se três ruas têm média de 12, 8 e 5 acidentes por mês e as outras não têm nenhum, a cidade tem 25 por mês e 300 em um ano.",
      },
      {
        parte: "6. Propriedades da média",
        termo: "Propriedades",
        faz: "A média fica entre o mínimo e o máximo. Somar uma constante soma à média. Multiplicar multiplica a média.",
      },
      {
        termo: "Existe e é única",
        faz: "Todo conjunto com pelo menos um número tem uma média, e só uma.",
      },
      {
        termo: "Entre o menor e o maior",
        faz: "Mínimo ≤ média ≤ máximo. A média só é igual ao mínimo ou ao máximo quando todos os valores são iguais.",
      },
      {
        termo: "Somar ou subtrair constante",
        faz: "Somar 5 a todos os valores soma 5 à média: média 12 vira 17. Subtrair 5 de todos tira 5 da média.",
      },
      {
        termo: "Multiplicar ou dividir",
        faz: "Multiplicar todos os valores por 3 multiplica a média por 3. Dividir todos por 2 divide a média por 2.",
        pista: "Trocar a unidade (metro para centímetro) multiplica a média pelo mesmo fator (100).",
      },
      {
        termo: "Transformação completa",
        faz: "Se y = 2x + 3 e a média de x é 10, a média de y é 2 · 10 + 3 = 23.",
      },
      {
        termo: "Desvios",
        faz: "A soma dos desvios em relação à média é zero. A soma dos quadrados dos desvios é mínima na média.",
      },
      {
        termo: "Desvio",
        faz: "É a distância com sinal até a média: dᵢ = xᵢ − média. Com 2, 5 e 8 (média 5), os desvios são −3, 0 e +3, e a soma dá zero.",
      },
      {
        termo: "Quadrados mínimos",
        faz: "Σ(xᵢ − a)² fica menor quando a é a média. Com 2, 5 e 8: em a = 5 dá 9 + 0 + 9 = 18; em a = 4 dá 4 + 1 + 16 = 21.",
      },
      {
        termo: "Sensível a extremos",
        faz: "Um valor muito grande ou muito pequeno puxa a média. Com 2, 3, 4 e 31, a média é 10, longe da maioria dos dados.",
      },
      {
        parte: "7. Média ponderada",
        termo: "Média ponderada",
        faz: "Cada valor é multiplicado pelo seu peso. Depois, divide-se pela soma dos pesos.",
      },
      {
        termo: "Fórmula da ponderada",
        faz: "Média = Σ(xᵢ · pᵢ) ÷ Σpᵢ. Em cima, cada valor vezes o seu peso. Embaixo, a soma dos pesos.",
      },
      {
        termo: "Exemplo ponderado",
        faz: "Notas 6, 8 e 9 com pesos 1, 2 e 3: (6 + 16 + 27) ÷ 6 = 49 ÷ 6 ≈ 8,17.",
      },
      {
        termo: "Pesos iguais",
        faz: "Se todos os pesos são iguais, a média ponderada vira a média simples.",
      },
      {
        termo: "Peso maior puxa",
        faz: "A média ponderada fica mais perto dos valores que têm peso maior.",
      },
      {
        termo: "Pesos proporcionais",
        faz: "Pesos 2, 4 e 6 dão o mesmo resultado que 1, 2 e 3. Só importa a proporção entre os pesos.",
      },
      {
        termo: "Salário médio por categoria",
        faz: "10 pessoas ganham R$ 2.000, 6 ganham R$ 3.500 e 4 ganham R$ 5.000: (20.000 + 21.000 + 20.000) ÷ 20 = R$ 3.050.",
        pista: "A quantidade de pessoas é o peso de cada salário.",
      },
      {
        termo: "Índice com pesos",
        faz: "Quando cada tipo de ocorrência tem um peso (pela gravidade), o índice multiplica cada quantidade pelo seu peso e soma. Siga a fórmula que o enunciado der.",
      },
      {
        parte: "8. Proporções e misturas",
        termo: "Variável 0 ou 1",
        faz: "Quando a variável vale 1 (sim) ou 0 (não), a média é a proporção de “sim”. 3 uns em 12 dados: média 0,25 = 25%.",
      },
      {
        termo: "Comparar subgrupos",
        faz: "Para comparar quem tem 1 com quem tem 0 (ex.: aderiu ou não a um plano), separe os dois grupos e calcule a média de cada um.",
      },
      {
        termo: "Dois valores possíveis",
        faz: "Se X vale só 2 ou 7 e a média é 4, chame de p a proporção do 7: 7p + 2(1 − p) = 4 → 5p = 2 → p = 0,4. Logo, 40% valem 7 e 60% valem 2.",
      },
      {
        termo: "Mistura",
        faz: "O teor da mistura é a média ponderada dos teores, com os volumes como pesos. 30 L com 10% de álcool + 70 L com 20%: (3 + 14) ÷ 100 = 17%.",
      },
      {
        termo: "Achar a quantidade na mistura",
        faz: "Um tanque tem 15% de álcool e outro 35%. Para 100 L com 20%, seja x o volume do primeiro: 0,15x + 0,35(100 − x) = 20 → 35 − 0,2x = 20 → x = 75 L.",
        pista: "O teor final fica mais perto do teor que entra com mais volume: 20% está mais perto de 15%.",
      },
      {
        parte: "9. Dados agrupados por valor",
        termo: "Dados agrupados",
        faz: "Sem classes, a frequência é o peso. Com classes, use o ponto médio de cada classe.",
      },
      {
        termo: "Frequência como peso",
        faz: "Filhos por família: 0 (4 famílias), 1 (8), 2 (6) e 3 (2). Média = (0 + 8 + 12 + 6) ÷ 20 = 26 ÷ 20 = 1,3 filho.",
      },
      {
        termo: "Coluna x · f",
        faz: "Monte uma coluna com valor × frequência, some essa coluna e divida pelo total das frequências.",
      },
      {
        termo: "Média com frequência relativa",
        faz: "Com porcentagens, a média é Σ(xᵢ · frᵢ), sem dividir de novo, porque as frequências já somam 1. Valores 1, 2 e 3 com 20%, 50% e 30%: 0,2 + 1 + 0,9 = 2,1.",
      },
      {
        termo: "Frequências proporcionais",
        faz: "Se as frequências são do tipo 2k, k, k, o k se cancela. Valores −1, 0 e 2 com frequências 2k, k e k: (−2k + 0 + 2k) ÷ 4k = 0.",
        pista: "Dá para achar a média sem saber quanto vale k.",
      },
      {
        termo: "Valor apagado na tabela",
        faz: "Valores 3 (f = 4), 5 (f = 5) e P (f = 1), com média 4,4: (12 + 25 + P) ÷ 10 = 4,4 → 37 + P = 44 → P = 7.",
        pista: "Depois compare P com a média: aqui, 7 é maior que 4,4.",
      },
      {
        parte: "10. Dados agrupados por classe",
        termo: "Ponto médio da classe",
        faz: "Com classes, cada classe é representada pelo seu ponto médio: (limite inferior + limite superior) ÷ 2. Ele faz o papel do valor xᵢ.",
      },
      {
        termo: "Exemplo por classe",
        faz: "0 ├ 10 (f = 3), 10 ├ 20 (f = 5) e 20 ├ 30 (f = 2). Pontos médios 5, 15 e 25. Média = (15 + 75 + 50) ÷ 10 = 14.",
      },
      {
        termo: "Média aproximada",
        faz: "O ponto médio supõe os dados espalhados por igual dentro da classe. Por isso, a média por classes pode ser diferente da média dos dados brutos.",
      },
      {
        termo: "Média pelo histograma",
        faz: "No histograma, o meio da base de cada retângulo dá o ponto médio, e a altura (ou a área) dá a frequência. Depois, o cálculo é o mesmo.",
      },
      {
        termo: "Mudança de variável",
        faz: "Pontos médios 105, 115 e 125 com f = 2, 5 e 3. Faça y = (x − 115) ÷ 10: y = −1, 0 e 1. Média de y = (−2 + 0 + 3) ÷ 10 = 0,1. Volta: média de x = 115 + 10 · 0,1 = 116.",
        pista: "Usa as propriedades da média: o que se subtrai e divide nos dados, se desfaz na média.",
      },
      {
        parte: "11. Média móvel",
        termo: "Média móvel",
        faz: "É a média dos últimos k dias, recalculada a cada dia. A janela anda: entra o dia novo e sai o mais antigo.",
      },
      {
        termo: "Janela de 3 dias",
        faz: "Casos 4, 6, 8, 2 e 10. Dia 3: (4 + 6 + 8) ÷ 3 = 6. Dia 4: (6 + 8 + 2) ÷ 3 ≈ 5,33. Dia 5: (8 + 2 + 10) ÷ 3 ≈ 6,67.",
        pista: "A primeira média só existe quando a janela fica completa (no dia k).",
      },
      {
        termo: "Atalho da janela",
        faz: "De um dia para o outro, a média muda (valor que entra − valor que sai) ÷ k. Do dia 4 para o 5: entra 10, sai 6 → (10 − 6) ÷ 3 ≈ +1,33.",
      },
      {
        termo: "Para que serve",
        faz: "Suaviza os altos e baixos do dia a dia e mostra a tendência da série.",
      },
      {
        termo: "Comparar duas médias móveis",
        faz: "Para achar o dia de menor diferença entre dois lugares, calcule a média de cada um em cada dia e subtraia. Como as duas dividem pelo mesmo k, basta comparar a diferença das somas.",
      },
      {
        parte: "12. Média geométrica",
        termo: "Média geométrica",
        faz: "Raiz n-ésima do produto de n valores. Serve para taxas que se acumulam.",
      },
      {
        termo: "Preserva o produto",
        faz: "Trocar todos os valores pela média geométrica não muda o produto. Só se define para números não negativos.",
      },
      {
        termo: "Geométrica de dois números",
        faz: "G = √(a · b). Entre 2 e 18: √36 = 6.",
      },
      {
        termo: "Geométrica de três números",
        faz: "G = ∛(a · b · c). Entre 1, 6 e 36: ∛216 = 6.",
      },
      {
        termo: "Por fatoração",
        faz: "Fatore o produto e divida cada expoente por n. Com 2, 8 e 32: 2¹ · 2³ · 2⁵ = 2⁹, e ∛(2⁹) = 2³ = 8.",
      },
      {
        termo: "Taxas acumuladas",
        faz: "Para a taxa média de crescimento, use os fatores (1 + taxa). Queda de 10% e alta de 60%: 0,9 · 1,6 = 1,44; √1,44 = 1,2 → 20% ao ano em média.",
        pista: "A média aritmética das taxas daria 25% e erraria o valor final.",
      },
      {
        termo: "Alta e queda que se anulam",
        faz: "Alta de 25% e depois queda de 20%: 1,25 · 0,8 = 1. O preço volta ao início, e a taxa média é 0%, não +2,5%.",
      },
      {
        termo: "Descobrir uma taxa",
        faz: "Média de 20% ao ano em 2 anos, com 28% no segundo: 1,2² = (1 + x) · 1,28 → 1,44 ÷ 1,28 = 1,125 → x = 12,5% no primeiro ano.",
      },
      {
        termo: "Quando o enunciado manda",
        faz: "Se a questão mandar reajustar pela média aritmética das taxas, obedeça. Taxas 2%, 4% e 6%: média 4%, e R$ 500 viram R$ 520.",
      },
      {
        termo: "Cubo e quadrado equivalentes",
        faz: "O cubo com o mesmo volume de uma caixa a × b × c tem aresta ∛(abc): caixa 2 × 4 × 8 → aresta 4. O quadrado com a mesma área de um retângulo a × b tem lado √(ab): retângulo 3 × 12 → lado 6.",
      },
      {
        termo: "Valor zero na geométrica",
        faz: "Se um dos valores é zero, o produto é zero e a média geométrica também é zero.",
      },
      {
        parte: "13. Média harmônica",
        termo: "Média harmônica",
        faz: "Quantidade de valores ÷ soma dos inversos. Serve para velocidades em trechos iguais.",
      },
      {
        termo: "Inverso da média dos inversos",
        faz: "Tire o inverso de cada valor, faça a média aritmética desses inversos e inverta o resultado. A harmônica preserva a soma dos inversos.",
      },
      {
        termo: "Harmônica de dois números",
        faz: "H = 2ab ÷ (a + b). Entre 3 e 6: 36 ÷ 9 = 4.",
      },
      {
        termo: "Harmônica de três números",
        faz: "Entre 2, 3 e 6: 1/2 + 1/3 + 1/6 = 1. H = 3 ÷ 1 = 3.",
      },
      {
        termo: "Velocidade em trechos iguais",
        faz: "Metade do caminho a 40 km/h e metade a 60 km/h: H = 2 · 40 · 60 ÷ 100 = 48 km/h, não 50. Em 240 km: 3 h + 2 h = 5 h → 240 ÷ 5 = 48.",
      },
      {
        termo: "Tempos iguais",
        faz: "Se os tempos são iguais (1 h a 40 km/h e 1 h a 60 km/h), aí sim a média é a aritmética: 50 km/h.",
      },
      {
        termo: "Torneiras e trabalho",
        faz: "Uma torneira enche em 3 h e outra em 6 h. Juntas: 1/3 + 1/6 = 1/2 do tanque por hora → 2 h. É ab ÷ (a + b), ou a harmônica dividida por 2 (4 ÷ 2).",
      },
      {
        termo: "Preço médio com gasto igual",
        faz: "R$ 60 a R$ 3 o kg (20 kg) e R$ 60 a R$ 6 o kg (10 kg): 30 kg por R$ 120 → R$ 4 o kg. É a harmônica de 3 e 6.",
        pista: "Use a harmônica para grandezas inversamente proporcionais ao que se soma.",
      },
      {
        termo: "Quando não existe",
        faz: "Não se define se algum valor é zero (não há inverso de zero), nem quando a soma dos inversos dá zero.",
      },
      {
        parte: "14. Desigualdade das médias",
        termo: "Ordem das médias",
        faz: "Para valores positivos: harmônica ≤ geométrica ≤ aritmética.",
      },
      {
        termo: "Quando são iguais",
        faz: "As três só são iguais quando todos os valores são iguais. Se pelo menos um é diferente, vale aritmética > geométrica > harmônica.",
      },
      {
        termo: "As três com 3 e 12",
        faz: "Aritmética 7,5; geométrica √36 = 6; harmônica 72 ÷ 15 = 4,8. A ordem se confirma: 4,8 < 6 < 7,5.",
      },
      {
        termo: "Atalho em prova",
        faz: "Para julgar se G ou H passa de um valor, calcule só a aritmética. Se a aritmética é 4 e os valores não são todos iguais, G e H ficam abaixo de 4.",
        pista: "Evita fazer raiz de 10 números ou somar 10 inversos.",
      },
      {
        termo: "Aritmética ≥ geométrica com letras",
        faz: "Para a e b positivos: (a + b) ÷ 2 ≥ √(ab). Vem de (√a − √b)² ≥ 0.",
      },
      {
        termo: "Dois números: G² = A · H",
        faz: "Para dois números, a geométrica ao quadrado é igual à aritmética vezes a harmônica. Com 3 e 12: 6² = 36 = 7,5 · 4,8.",
      },
      {
        termo: "Valores espalhados",
        faz: "Quanto mais espalhados os valores, maior a distância entre a aritmética e a harmônica. Valores próximos deixam as três médias próximas.",
      },
    ],
    cuidado:
      "Velocidade média em trechos iguais não é a média aritmética. O tempo gasto no trecho mais lento é maior. Média de grupos de tamanhos diferentes não é a média das médias: some os totais. Taxa média de crescimento usa os fatores (1 + taxa) e a média geométrica, a não ser que o enunciado mande outra coisa. Com classes, a média usa pontos médios e é aproximada. Σxᵢ² não é (Σxᵢ)².",
  },
  questoes: [
    {
      topico: "Média aritmética",
      subassunto: "Retirada de um valor",
      dificuldade: 4,
      raciocinio: "Voltar à soma total, tirar o valor e dividir por 11.",
      enunciado:
        "Uma frota de 12 viaturas tem média de 65.000 km rodados. Uma viatura com 43.000 km sai da frota. A nova média, em km, é",
      alternativas: ["67.000", "65.000", "61.416,67", "54.000", "22.000"],
      correta: 0,
      explicacao: "Soma: 12 · 65.000 = 780.000. Sem a viatura: 737.000. Nova média: 737.000 ÷ 11 = 67.000.",
      explicacaoErradas:
        "“65.000” supõe que a média não muda. “61.416,67” divide por 12, e não por 11. “54.000” faz a média entre 65.000 e 43.000. “22.000” é a diferença entre esses dois valores.",
      pegadinha: "Esquecer de trocar o divisor. Sobram 11 viaturas.",
      conhecimento: "Soma dos valores = média · quantidade.",
    },
    {
      topico: "Média ponderada",
      subassunto: "Achar o valor que falta",
      dificuldade: 5,
      raciocinio: "Montar a média ponderada e isolar x.",
      enunciado:
        "Em um curso, as provas têm pesos 2, 3 e 5. Um aluno tirou 7 e 6 nas duas primeiras. Para fechar com média 7, a nota na terceira prova deve ser",
      alternativas: ["8", "7", "7,6", "38", "6,4"],
      correta: 2,
      explicacao: "(2 · 7 + 3 · 6 + 5x) ÷ 10 = 7. Então, 32 + 5x = 70 e x = 7,6.",
      explicacaoErradas:
        "“8” usa média simples, sem pesos. “7” repete a média desejada. “38” é o valor de 5x, sem dividir por 5. “6,4” divide 32 por 5.",
      pegadinha: "Ignorar os pesos. A terceira prova vale metade da nota.",
      conhecimento: "Média ponderada = soma de valor · peso ÷ soma dos pesos.",
    },
    {
      topico: "Propriedades da média",
      subassunto: "Multiplicar e somar uma constante",
      dificuldade: 4,
      raciocinio: "A média acompanha as duas operações, na mesma ordem.",
      enunciado:
        "A média de um conjunto de valores é 30. Cada valor é multiplicado por 2 e, depois, somado a 5. A nova média é",
      alternativas: ["60", "35", "70", "30", "65"],
      correta: 4,
      explicacao: "A média segue as mesmas operações: 30 · 2 + 5 = 65.",
      explicacaoErradas:
        "“60” só multiplica. “35” só soma. “70” soma antes de multiplicar. “30” supõe que a média não muda.",
      pegadinha: "Trocar a ordem das operações. Primeiro multiplica, depois soma.",
      conhecimento: "A média muda junto com qualquer soma ou multiplicação por constante.",
    },
    {
      topico: "Média harmônica",
      subassunto: "Velocidade em trechos iguais",
      dificuldade: 5,
      raciocinio: "Mesma distância em velocidades diferentes pede a média harmônica.",
      enunciado:
        "Uma viatura vai de um posto a outro a 60 km/h e volta pelo mesmo trecho a 90 km/h. A velocidade média no percurso completo, em km/h, é",
      alternativas: ["75", "73,5", "150", "72", "30"],
      correta: 3,
      explicacao: "2 ÷ (1/60 + 1/90) = 2 · 60 · 90 ÷ 150 = 72 km/h.",
      explicacaoErradas:
        "“75” é a média aritmética. “73,5” é a média geométrica, arredondada. “150” soma as velocidades, e “30” é a diferença entre elas.",
      pegadinha: "Fazer a média aritmética. A viatura passa mais tempo no trecho lento.",
      conhecimento: "Harmônica de dois valores: 2ab ÷ (a + b).",
    },
    {
      topico: "Média geométrica",
      subassunto: "Taxa média de crescimento",
      dificuldade: 5,
      raciocinio: "Multiplicar os fatores e tirar a raiz quadrada.",
      enunciado:
        "O número de autuações cresceu 25% em um ano e 80% no ano seguinte. A taxa média anual de crescimento, que daria o mesmo resultado nos dois anos, é",
      alternativas: ["52,5%", "50%", "125%", "105%", "55%"],
      correta: 1,
      explicacao: "Fatores: 1,25 · 1,8 = 2,25. Raiz quadrada: 1,5. A taxa média é de 50% ao ano.",
      explicacaoErradas:
        "“52,5%” é a média aritmética das taxas. “125%” é o aumento total dos dois anos. “105%” soma as taxas. “55%” é a diferença entre elas.",
      pegadinha: "Fazer a média das taxas. Taxas se acumulam por multiplicação.",
      conhecimento: "Em crescimentos sucessivos, use a média geométrica dos fatores.",
    },
    {
      topico: "Média de dados agrupados",
      subassunto: "Ponto médio de cada classe",
      dificuldade: 5,
      raciocinio: "Multiplicar cada ponto médio pela frequência e dividir pelo total.",
      enunciado:
        "Em uma tabela de tempos de atendimento, em minutos, as classes são 0 ⊢ 10 (4 casos), 10 ⊢ 20 (6), 20 ⊢ 30 (8) e 30 ⊢ 40 (2). A média dos tempos, usando os pontos médios, é",
      alternativas: ["19", "20", "14", "24", "5"],
      correta: 0,
      explicacao: "(5 · 4 + 15 · 6 + 25 · 8 + 35 · 2) ÷ 20 = 380 ÷ 20 = 19 minutos.",
      explicacaoErradas:
        "“20” faz a média dos pontos médios, sem as frequências. “14” usa os limites inferiores, e “24”, os limites superiores. “5” é a média das frequências.",
      pegadinha: "Ignorar as frequências. Cada classe pesa pelo número de casos.",
      conhecimento: "Em dados agrupados, a frequência é o peso.",
    },
  ],
};

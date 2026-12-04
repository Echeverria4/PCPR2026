import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-05",
  resumo: {
    ideia:
      "Esta aula ensina a fazer contas com frações e a comparar quantidades: razão, proporção e divisão proporcional. Quase toda questão daqui se resolve com duas ferramentas: o MMC, para juntar frações, e a multiplicação cruzada, para achar o termo que falta. São 14 blocos: mínimo múltiplo comum; o que é fração; operações com frações; comparar frações; problemas com frações; dízima periódica; razão; proporção; escala; velocidade; vazão; grandezas diretamente proporcionais; grandezas inversamente proporcionais; divisão proporcional.",
    itens: [
      {
        parte: "1. Mínimo múltiplo comum",
        termo: "Múltiplos",
        faz: "Os múltiplos de um número são os resultados da tabuada dele: múltiplos de 6 são 0, 6, 12, 18, 24... Um número é múltiplo de outro quando a divisão é exata: 42 é múltiplo de 7.",
      },
      {
        termo: "Números primos",
        faz: "Só têm dois divisores: o 1 e ele mesmo. Os primeiros: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. O 1 não é primo, e o 2 é o único primo par.",
      },
      {
        termo: "Fatores primos",
        faz: "Decompor é escrever o número como produto de primos: divida pelo menor primo possível até chegar a 1. 120 ÷ 2 ÷ 2 ÷ 2 ÷ 3 ÷ 5 = 1, então 120 = 2³ × 3 × 5.",
      },
      {
        termo: "MMC",
        faz: "O mínimo múltiplo comum é o menor número (diferente de zero) que é múltiplo de todos ao mesmo tempo. Decomponha cada um e pegue todos os primos, cada um com o maior expoente. 12 = 2² × 3 e 18 = 2 × 3²: MMC = 2² × 3² = 36.",
        pista: "Outro jeito: divida todos juntos pelos primos até todos virarem 1; o MMC é o produto dos primos usados. MMC(4, 6, 10): 2 × 2 × 3 × 5 = 60.",
      },
      {
        termo: "Atalhos do MMC",
        faz: "Se um número divide outro da lista, pode tirá-lo: MMC(3, 6, 8) = MMC(6, 8) = 24. Se um dos números é múltiplo de todos os outros, ele já é o MMC: MMC(4, 5, 20) = 20.",
      },
      {
        parte: "2. O que é fração",
        termo: "Fração",
        faz: "a/b, com b ≠ 0: o todo foi dividido em b partes iguais e pegamos a delas. O número de cima é o numerador; o de baixo, o denominador. 3/8 de uma pizza: dividida em 8 pedaços, foram comidos 3.",
      },
      {
        termo: "Leitura das frações",
        faz: "Denominador de 2 a 9: meio, terço, quarto, quinto, sexto, sétimo, oitavo, nono (2/3 = dois terços). Denominador 10, 100, 1.000: décimo, centésimo, milésimo (7/10 = sete décimos). Os outros usam “avos”: 5/12 = cinco doze avos.",
      },
      {
        termo: "Frações equivalentes",
        faz: "Representam a mesma quantidade. Multiplique ou divida o numerador e o denominador pelo mesmo número (diferente de zero): 2/5 = 4/10 = 6/15.",
      },
      {
        termo: "Simplificar",
        faz: "Divida em cima e embaixo pelo mesmo número até não dar mais: 18/24 = 3/4 (dividindo por 6). Quando o único divisor comum é 1 (números primos entre si), a fração é irredutível: 3/4 e 7/9 já estão no fim.",
      },
      {
        termo: "Fração e decimal",
        faz: "Para virar decimal, divida o numerador pelo denominador: 3/8 = 0,375. Para virar fração, ponha 10, 100 ou 1.000 embaixo e simplifique: 0,35 = 35/100 = 7/20.",
      },
      {
        parte: "3. Operações com frações",
        termo: "Somar e subtrair frações",
        faz: "Mesmo denominador: some ou subtraia só os numeradores: 2/9 + 5/9 = 7/9. Denominadores diferentes: troque por equivalentes com o MMC dos denominadores. 1/4 + 5/6: MMC(4, 6) = 12, então 3/12 + 10/12 = 13/12.",
        pista: "Número inteiro vira fração com denominador 1: 2 − 3/5 = 10/5 − 3/5 = 7/5.",
      },
      {
        termo: "Multiplicar e dividir frações",
        faz: "Multiplicação: numerador vezes numerador e denominador vezes denominador: 2/3 × 5/7 = 10/21. Divisão: mantenha a primeira e multiplique pelo inverso da segunda: 3/4 ÷ 9/8 = 3/4 × 8/9 = 24/36 = 2/3.",
        pista: "Corte antes de multiplicar para os números ficarem pequenos: 4/15 × 5/8 = 1/3 × 1/2 = 1/6.",
      },
      {
        termo: "Fração sobre fração",
        faz: "Uma fração em cima da outra é uma divisão: (2/5)/(4/15) = 2/5 × 15/4 = 30/20 = 3/2.",
        pista: "Regra rápida: os números de fora (2 e 15) vão para cima, os de dentro (5 e 4) vão para baixo: (2 × 15)/(5 × 4).",
      },
      {
        parte: "4. Comparar frações",
        termo: "Comparar frações",
        faz: "Mesmo denominador: a maior é a de maior numerador (5/9 > 4/9). Denominadores diferentes: passe para o mesmo denominador. 3/5 ou 5/8? MMC = 40: 24/40 e 25/40, então 5/8 é maior.",
        pista: "Atalho: passe para decimal. 3/5 = 0,6 e 5/8 = 0,625.",
      },
      {
        termo: "Mesmo numerador",
        faz: "Com o mesmo numerador, a maior é a de menor denominador: 3/4 > 3/7. Dividir o todo em menos partes deixa cada parte maior.",
      },
      {
        parte: "5. Problemas com frações",
        termo: "A palavra “de”",
        faz: "“De” vira multiplicação. 2/5 de 350 = 2 × 350 ÷ 5 = 140. Fração de fração também: 1/2 de 3/4 = 3/8.",
      },
      {
        termo: "Da parte para o todo",
        faz: "Se você sabe quanto vale uma fração do todo, inverta a fração e multiplique pelo valor. 3/7 do salário são R$ 1.200: o salário é 1.200 × 7/3 = R$ 2.800.",
      },
      {
        termo: "Fração complementar",
        faz: "Se as partes gastas somam a fração f, o que falta é 1 − f. Gastou 1/3 com aluguel e 1/4 com comida: 1/3 + 1/4 = 7/12, então sobram 5/12.",
        pista: "Com o valor do que sobrou, ache o todo: se esses 5/12 são R$ 1.000, o total é 1.000 × 12/5 = R$ 2.400.",
      },
      {
        termo: "Do restante",
        faz: "Quando a fração é “do restante”, ela vale sobre o que sobrou, não sobre o todo. Gastou 1/4 do salário e depois 2/3 do restante: sobraram 3/4; gastou 2/3 de 3/4 = 1/2; no fim sobra 3/4 − 1/2 = 1/4 do salário.",
        pista: "Atalho: multiplique as sobras. Sobra 3/4 e depois sobra 1/3 desse resto: 3/4 × 1/3 = 1/4.",
      },
      {
        termo: "Chamar de x",
        faz: "Quando a conta não sai direto, chame o valor desconhecido de x e monte a equação: o total menos as partes é igual ao que sobrou. x − x/3 − x/5 = 140 ⇒ (15x − 5x − 3x)/15 = 140 ⇒ 7x = 2.100 ⇒ x = 300.",
        pista: "Confira no fim: 300 − 100 − 60 = 140.",
      },
      {
        parte: "6. Dízima periódica",
        termo: "Dízima periódica",
        faz: "É um decimal com casas infinitas que se repetem: 0,777... ou 2,151515... A parte que se repete é o período (7 e 15). Aparece quando a divisão da fração nunca termina: 1/3 = 0,333...",
      },
      {
        termo: "Dízima simples em fração",
        faz: "O período começa logo depois da vírgula. Ponha o período em cima e, embaixo, um 9 para cada algarismo dele: 0,777... = 7/9; 0,151515... = 15/99 = 5/33; 0,123123... = 123/999 = 41/333.",
        pista: "Com parte inteira, separe: 2,151515... = 2 + 15/99 = 2 + 5/33 = 71/33.",
      },
      {
        termo: "Dízima composta",
        faz: "Há algarismos antes do período, que não se repetem. Ande a vírgula até o período ficar colado nela e depois divida por 10, 100... 0,2555... = 2,555... ÷ 10 = (2 + 5/9) ÷ 10 = 23/9 ÷ 10 = 23/90.",
        pista: "Regra pronta: em cima, (o número até o fim do 1º período − a parte que não repete); embaixo, um 9 para cada algarismo do período e um 0 para cada algarismo que não repete. 0,2555... = (25 − 2)/90 = 23/90.",
      },
      {
        termo: "0,999... = 1",
        faz: "Pela regra, 0,999... = 9/9 = 1. Não é aproximação: é igual. Por isso 1/3 + 2/3 = 0,333... + 0,666... = 0,999... = 1.",
        pista: "Conta com dízimas pode dar número inteiro: 0,1666... = (16 − 1)/90 = 1/6, e 1/6 × 6 = 1.",
      },
      {
        parte: "7. Razão",
        termo: "Razão",
        faz: "Razão entre A e B é A ÷ B (com B ≠ 0), escrita A/B ou A : B. Lê-se “A está para B”. A é o antecedente; B, o consequente. 12 homens e 8 mulheres: razão de homens para mulheres = 12/8 = 3/2.",
      },
      {
        termo: "Quantas vezes",
        faz: "A razão diz quantas vezes um cabe no outro. Razão 3/2: há 1,5 homem para cada mulher. Razão 4: o primeiro é 4 vezes o segundo.",
      },
      {
        termo: "Parte por parte ou parte do total",
        faz: "Leia o que está sendo comparado. Homens para mulheres = 12/8 = 3/2. Homens para o total = 12/20 = 3/5. Se a razão é de 3 para 2, o grupo tem 3 + 2 = 5 partes, e 3/5 são homens.",
      },
      {
        termo: "Razão com letras",
        faz: "Use a razão para trocar uma letra pela outra. Se A/B = 4, então A = 4B. Assim, (A + B)/(A − B) = 5B/3B = 5/3.",
      },
      {
        termo: "Grupo que muda",
        faz: "Se entram ou saem pessoas, ache os valores antes e monte a razão nova. Turma de 30 alunos com 3 meninos para 2 meninas: 30 ÷ 5 = 6, então 18 meninos e 12 meninas. Entram 6 meninas: 18/18 = 1, ficou 1 para 1.",
      },
      {
        termo: "Misturas",
        faz: "Separe cada componente e some cada um com o que entrar. 10 L de suco e água na razão 2 : 3 têm 4 L de suco e 6 L de água. Somando 5 L de suco puro: 9 L de suco e 6 L de água, razão 3 : 2.",
      },
      {
        parte: "8. Proporção",
        termo: "Proporção",
        faz: "É a igualdade de duas razões: A/B = C/D (lê-se “A está para B assim como C está para D”). A e D são os extremos; B e C, os meios. 2/5 = 6/15 é uma proporção.",
      },
      {
        termo: "Multiplicação cruzada",
        faz: "Numa proporção, o produto dos meios é igual ao produto dos extremos: A × D = B × C. Serve para achar o termo que falta: x/12 = 5/4 ⇒ 4x = 60 ⇒ x = 15.",
        pista: "Com parênteses, multiplique o bloco inteiro: (x + 2)/3 = 8/6 ⇒ 6(x + 2) = 24 ⇒ x + 2 = 4 ⇒ x = 2.",
      },
      {
        termo: "Trocar os termos de lugar",
        faz: "A proporção continua valendo se trocar os meios entre si, ou os extremos entre si, ou inverter as duas razões: 2/5 = 6/15 vira 2/6 = 5/15 (as duas valem 1/3) ou 5/2 = 15/6.",
      },
      {
        termo: "Propriedade da soma",
        faz: "Se A/B = C/D, então (A + C)/(B + D) dá a mesma razão. É o atalho quando a questão dá a soma: x/3 = y/5 e x + y = 40 ⇒ (x + y)/(3 + 5) = 40/8 = 5, então x = 15 e y = 25.",
        pista: "Não precisa usar todas as razões. Em x/2 = y/3 = z/7 com x + z = 36, use só x e z: 36 ÷ (2 + 7) = 4, então x = 8, y = 12 e z = 28.",
      },
      {
        termo: "Propriedade da diferença",
        faz: "Vale também com subtração: (A − C)/(B − D) dá a mesma razão. x/7 = y/4 e x − y = 15 ⇒ 15 ÷ (7 − 4) = 5, então x = 35 e y = 20.",
      },
      {
        termo: "Soma e diferença juntas",
        faz: "Dá para somar e subtrair na mesma conta, desde que faça igual em cima e embaixo. a/4 = b/3 = c/2 com a + b − c = 25: 25 ÷ (4 + 3 − 2) = 5, então a = 20, b = 15 e c = 10.",
      },
      {
        termo: "Somar com o consequente",
        faz: "Se A/B = C/D, também vale (A + B)/A = (C + D)/C e (A + B)/B = (C + D)/D. x/y = 3/5 e x + y = 64: (x + y)/x = 8/3 ⇒ 64/x = 8/3 ⇒ x = 24 e y = 40.",
      },
      {
        parte: "9. Escala",
        termo: "Razões com nome",
        faz: "Algumas razões têm nome próprio: escala (desenho ÷ real), velocidade média (distância ÷ tempo), vazão (volume ÷ tempo), densidade (massa ÷ volume) e densidade demográfica (habitantes ÷ área).",
      },
      {
        termo: "Escala",
        faz: "Escala = medida no desenho ÷ medida real, as duas na mesma unidade. 1 : 50.000 quer dizer que 1 cm no mapa vale 50.000 cm = 500 m no real. 6 cm no mapa: 6 × 500 = 3.000 m = 3 km.",
        pista: "Para achar a escala, converta antes: 4 cm no mapa para 2 km reais = 200.000 cm; 4/200.000 = 1/50.000.",
      },
      {
        parte: "10. Velocidade",
        termo: "Velocidade média",
        faz: "v = distância ÷ tempo. 150 km em 2 h: 75 km/h. Daí saem as outras: distância = v × tempo e tempo = distância ÷ v. Se a velocidade é constante, ela é igual à média.",
      },
      {
        termo: "km/h e m/s",
        faz: "De km/h para m/s, divida por 3,6; de m/s para km/h, multiplique por 3,6. 72 km/h = 20 m/s; 15 m/s = 54 km/h.",
        pista: "O 3,6 vem de 1 km/h = 1.000 m em 3.600 s.",
      },
      {
        termo: "Trem no túnel",
        faz: "Para atravessar o túnel inteiro, o trem anda o túnel mais o próprio comprimento. Trem de 200 m, túnel de 400 m, a 20 m/s: 600 ÷ 20 = 30 s.",
      },
      {
        termo: "Perseguição",
        faz: "No mesmo sentido, a distância entre os dois diminui pela diferença das velocidades. Carro a 90 km/h, 30 km atrás de um caminhão a 60 km/h: alcança em 30 ÷ (90 − 60) = 1 h.",
        pista: "Em sentidos opostos, um indo ao encontro do outro, some as velocidades: 300 km entre eles, a 70 e 80 km/h, encontram-se em 300 ÷ 150 = 2 h.",
      },
      {
        termo: "Voltas na pista",
        faz: "No mesmo tempo, a distância é proporcional à velocidade. Se um corredor é 25% mais rápido, quando ele der 5 voltas o outro terá dado 4.",
      },
      {
        termo: "Média em trechos iguais",
        faz: "Não tire a média das velocidades: divida a distância total pelo tempo total. Ida e volta de 120 km cada, a 60 km/h e a 40 km/h: ida 2 h, volta 3 h; média = 240 ÷ 5 = 48 km/h, e não 50.",
      },
      {
        parte: "11. Vazão",
        termo: "Vazão",
        faz: "Vazão = volume ÷ tempo. Uma torneira que enche 600 L em 4 h tem vazão de 150 L/h.",
      },
      {
        termo: "Torneiras juntas",
        faz: "Some as vazões. Uma torneira enche o tanque em 3 h (1/3 do tanque por hora) e outra em 6 h (1/6 por hora). Juntas: 1/3 + 1/6 = 1/2 do tanque por hora, então enchem em 2 h.",
        pista: "Atalho para duas: tempo = produto ÷ soma = (3 × 6) ÷ (3 + 6) = 2 h.",
      },
      {
        termo: "Ralo aberto",
        faz: "O que esvazia entra com sinal de menos. Torneira enche em 3 h (1/3 por hora) e ralo esvazia em 12 h (1/12 por hora): 1/3 − 1/12 = 3/12 = 1/4 por hora; o tanque enche em 4 h.",
      },
      {
        termo: "Trabalho em equipe",
        faz: "É a mesma conta das torneiras: some o que cada um faz por hora. Um pintor faz o muro em 10 h e outro em 15 h: 1/10 + 1/15 = 5/30 = 1/6 por hora; juntos, 6 h.",
      },
      {
        parte: "12. Grandezas diretamente proporcionais",
        termo: "Diretamente proporcionais",
        faz: "A e B são diretamente proporcionais quando A/B é sempre o mesmo número k (a constante). Dobra um, dobra o outro. 3 kg por R$ 12 e 5 kg por R$ 20: 12/3 = 20/5 = 4.",
        pista: "Se a questão diz só “proporcionais”, entenda diretamente proporcionais.",
      },
      {
        termo: "Mais de duas grandezas",
        faz: "A é diretamente proporcional a B e a C quando A/(B × C) é constante. Peças proporcionais a máquinas e horas: 4 máquinas em 5 h fazem 200 peças (200 ÷ 20 = 10); então 6 máquinas em 3 h fazem 10 × 18 = 180.",
      },
      {
        termo: "Sequências diretamente proporcionais",
        faz: "(a, b, c) e (x, y, z) são diretamente proporcionais quando a/x = b/y = c/z. (6, 9, 15) e (2, 3, 5): todas as razões valem 3.",
      },
      {
        termo: "Gráfico da proporção direta",
        faz: "É uma reta que passa pela origem (0, 0): y = k × x. Reta que não passa pela origem não é proporção.",
      },
      {
        termo: "Crescer junto não basta",
        faz: "Se y = 5 + 2x, y cresce quando x cresce, mas y/x muda: com x = 1, y/x = 7; com x = 2, y/x = 9/2 = 4,5. Não é proporcional.",
        pista: "Na prova, teste dois valores: se dobrar x não dobra y, não é proporcional.",
      },
      {
        termo: "Proporcional a uma potência",
        faz: "Uma grandeza pode ser proporcional ao quadrado ou ao cubo de outra: A = k × B². Se B dobra, A fica 4 vezes maior; se B triplica, A fica 9 vezes maior.",
        pista: "Vale com potências dos dois lados: se A² é proporcional a B³, então A²/B³ é constante.",
      },
      {
        parte: "13. Grandezas inversamente proporcionais",
        termo: "Inversamente proporcionais",
        faz: "Quando uma dobra, a outra cai pela metade: A × B é sempre o mesmo número. Velocidade e tempo num percurso fixo: 60 km/h em 4 h ou 80 km/h em 3 h (60 × 4 = 80 × 3 = 240).",
        pista: "A inversamente proporcional a B é o mesmo que A diretamente proporcional a 1/B.",
      },
      {
        termo: "Sequências inversamente proporcionais",
        faz: "(a, b, c) e (x, y, z) são inversamente proporcionais quando a × x = b × y = c × z. (2, 3, 6) e (15, 10, 5): todos os produtos dão 30.",
      },
      {
        termo: "Gráfico da proporção inversa",
        faz: "É uma curva chamada hipérbole: y = k/x. Ela desce sem nunca tocar os eixos.",
      },
      {
        termo: "Direta e inversa ao mesmo tempo",
        faz: "A diretamente proporcional a B e inversamente a C: A = k × B/C, ou seja, A × C/B é constante. Com mais grandezas, as diretas ficam em cima e as inversas embaixo: A = k × B × C/(D × E).",
      },
      {
        parte: "14. Divisão proporcional",
        termo: "Divisão proporcional",
        faz: "Dividir um total em partes diretamente proporcionais a números dados: cada parte = k × o seu número, e as partes somam o total. R$ 900 proporcionais a 2, 3 e 4: k = 900 ÷ (2 + 3 + 4) = 100; partes de 200, 300 e 400.",
      },
      {
        termo: "Divisão inversamente proporcional",
        faz: "Divida de forma proporcional aos inversos. 120 inversamente proporcional a 2, 3 e 6: inversos 1/2, 1/3 e 1/6; com denominador 6, ficam 3, 2 e 1. k = 120 ÷ 6 = 20; partes de 60, 40 e 20.",
        pista: "Quem tem o número maior recebe a parte menor. Confira: 60 × 2 = 40 × 3 = 20 × 6 = 120.",
      },
      {
        termo: "Divisão direta e inversa",
        faz: "Cada parte é proporcional a (número direto ÷ número inverso). 330 diretamente proporcional a 2 e 3 e inversamente a 4 e 5: 2/4 = 5/10 e 3/5 = 6/10, ou seja, 5 e 6. k = 330 ÷ 11 = 30; partes de 150 e 180.",
      },
      {
        termo: "Regra de sociedade",
        faz: "O lucro (ou prejuízo) se divide de forma proporcional ao capital × tempo de cada sócio. Um sócio pôs R$ 4.000 por 6 meses e o outro R$ 3.000 por 12 meses: 24.000 e 36.000, ou 2 : 3. Lucro de R$ 10.000: R$ 4.000 e R$ 6.000.",
        pista: "Capitais iguais e tempos diferentes: divida só pelo tempo. Tempos iguais e capitais diferentes: só pelo capital. Tudo igual: partes iguais.",
      },
    ],
    cuidado:
      "A média das velocidades em trechos iguais não é a média simples: divida a distância total pelo tempo total (60 e 40 km/h dão 48 km/h, não 50). Fração “do restante” vale sobre o que sobrou, não sobre o todo. E crescer junto não é ser proporcional: confira se a razão é sempre a mesma.",
  },
  questoes: [
    {
      topico: "Frações",
      subassunto: "Fração do que sobrou",
      dificuldade: 5,
      raciocinio: "Sobrou 2/3; desse resto, sobrou 3/4. Multiplicar as sobras e usar o valor final.",
      enunciado:
        "Uma viatura gastou 1/3 do combustível do tanque na ida e 1/4 do que restou na patrulha. Sobraram 30 litros. A quantidade de combustível que havia no início, em litros, era de",
      alternativas: ["40", "45", "72", "60", "120"],
      correta: 3,
      explicacao:
        "Depois da ida, sobraram 2/3. Depois da patrulha, sobraram 3/4 de 2/3, isto é, 1/2 do tanque. Se 1/2 vale 30 litros, o tanque tinha 60 litros.",
      explicacaoErradas:
        "“72” trata 1/4 como fração do total, e não do que sobrou. “45” ignora a patrulha, e “40” ignora a ida. “120” divide 30 por 1/4.",
      pegadinha:
        "Somar 1/3 + 1/4 como frações do mesmo todo. A segunda fração incide só sobre o que restou.",
      conhecimento: "Fração do restante: multiplique as frações do que sobra em cada etapa.",
    },
    {
      topico: "Razão e proporção",
      subassunto: "Razão entre partes e total",
      dificuldade: 4,
      raciocinio: "Representar as partes por 2k e 7k e somar para achar o total.",
      enunciado:
        "Em uma operação, foram vistoriados 126 veículos. A razão entre os veículos autuados e os não autuados foi de 2 para 7. O número de veículos autuados foi",
      alternativas: ["14", "18", "28", "36", "98"],
      correta: 2,
      explicacao: "Autuados = 2k e não autuados = 7k. Então, 9k = 126, k = 14 e os autuados são 28.",
      explicacaoErradas:
        "“36” calcula 2/7 de 126, como se 7 fosse o total. “98” é o número de não autuados. “14” é o valor de k. “18” divide 126 por 7.",
      pegadinha:
        "Tratar o 7 como o total. A razão compara autuados com não autuados, e o total tem 9 partes.",
      conhecimento: "Parte para parte: some os termos da razão para achar o total de partes.",
    },
    {
      topico: "Razões especiais",
      subassunto: "Escala e área",
      dificuldade: 5,
      raciocinio: "Converter cada lado para a medida real e só depois multiplicar.",
      enunciado:
        "Em um mapa com escala 1:50.000, uma área retangular de interdição mede 4 cm por 3 cm. Sua área real, em km², é",
      alternativas: ["3", "0,3", "1,5", "6", "12"],
      correta: 0,
      explicacao:
        "1 cm no mapa vale 50.000 cm = 0,5 km. Os lados reais medem 2 km e 1,5 km. A área é 2 · 1,5 = 3 km².",
      explicacaoErradas:
        "“1,5” é só um dos lados. “6” converte apenas um lado, e “12” repete a área do mapa com outra unidade. “0,3” erra uma casa na conversão.",
      pegadinha:
        "Multiplicar a área do mapa pela escala. A razão entre áreas é o quadrado da escala linear.",
      conhecimento: "A escala vale para comprimentos. Para áreas, o fator é elevado ao quadrado.",
    },
    {
      topico: "Razões especiais",
      subassunto: "Velocidade média em trechos iguais",
      dificuldade: 5,
      raciocinio: "Escolher um trecho fácil, somar os tempos e dividir a distância total pelo tempo total.",
      enunciado:
        "Uma viatura percorreu metade de um trecho a 60 km/h e a outra metade a 120 km/h. A velocidade média no trecho inteiro, em km/h, foi de",
      alternativas: ["40", "85", "90", "100", "80"],
      correta: 4,
      explicacao:
        "Com um trecho de 240 km, a primeira metade leva 2 h e a segunda, 1 h. Velocidade média: 240 ÷ 3 = 80 km/h.",
      explicacaoErradas:
        "“90” é a média simples das velocidades. “100” pondera ao contrário, dando mais peso a 120. “85” é a média geométrica arredondada. “40” esquece o 2 da fórmula: 60 · 120 ÷ 180.",
      pegadinha:
        "Fazer a média de 60 e 120. A viatura fica mais tempo no trecho lento, e esse trecho pesa mais.",
      conhecimento: "Trechos de mesma distância: média harmônica, 2 · v₁ · v₂ ÷ (v₁ + v₂).",
    },
    {
      topico: "Razões especiais",
      subassunto: "Conversão entre km/h e m/s",
      dificuldade: 4,
      raciocinio: "Passar 72 km/h para m/s e multiplicar pelo tempo.",
      enunciado:
        "A 72 km/h, um motorista desvia os olhos da pista por 3 segundos. A distância percorrida nesse tempo, em metros, é de",
      alternativas: ["20", "24", "60", "216", "777,6"],
      correta: 2,
      explicacao: "72 km/h ÷ 3,6 = 20 m/s. Em 3 s, são 20 · 3 = 60 m.",
      explicacaoErradas:
        "“20” é a velocidade em m/s, sem contar o tempo. “216” multiplica 72 por 3 sem converter. “24” divide 72 por 3. “777,6” multiplica por 3,6 em vez de dividir.",
      pegadinha:
        "Multiplicar por 3,6 para passar para m/s. O valor em m/s é sempre menor que em km/h.",
      conhecimento: "km/h ÷ 3,6 = m/s; m/s × 3,6 = km/h.",
    },
    {
      topico: "Razões especiais",
      subassunto: "Vazões que se opõem",
      dificuldade: 5,
      raciocinio: "Escrever quanto cada uma faz por hora e subtrair.",
      enunciado:
        "Uma bomba enche um tanque em 4 horas, e um dreno esvazia o tanque cheio em 6 horas. Com o tanque vazio e os dois funcionando juntos, o tempo para encher o tanque é de",
      alternativas: ["2 h 24 min", "5 h", "10 h", "12 h", "24 h"],
      correta: 3,
      explicacao: "Por hora: 1/4 − 1/6 = 1/12 do tanque. Logo, o tanque enche em 12 horas.",
      explicacaoErradas:
        "“2 h 24 min” soma as duas vazões, como se o dreno ajudasse. “5 h” é a média de 4 e 6, e “10 h” é a soma dos tempos. “24 h” é o produto dos dois tempos.",
      pegadinha:
        "Somar ou subtrair os tempos. Quem se soma ou subtrai são as vazões.",
      conhecimento: "Quem faz o serviço em t horas faz 1/t do serviço por hora.",
    },
    {
      topico: "Divisão proporcional",
      subassunto: "Partes inversamente proporcionais",
      dificuldade: 5,
      raciocinio: "Trocar os pesos pelos inversos e igualar os denominadores.",
      enunciado:
        "Uma gratificação de R$ 9.000,00 será dividida entre três equipes, em partes inversamente proporcionais ao número de falhas de cada uma: 2, 3 e 6. A maior parte recebida será de",
      alternativas: ["R$ 1.500,00", "R$ 3.000,00", "R$ 3.600,00", "R$ 4.500,00", "R$ 4.909,09"],
      correta: 3,
      explicacao:
        "Os pesos são 1/2, 1/3 e 1/6, ou seja, 3, 2 e 1 sextos. São 6 partes de R$ 1.500,00, e a maior tem 3 partes: R$ 4.500,00.",
      explicacaoErradas:
        "“R$ 4.909,09” faz a divisão direta e dá a maior parte a quem tem 6 falhas. “R$ 1.500,00” e “R$ 3.000,00” são a menor parte e a do meio. “R$ 3.600,00” é o que caberia se os pesos fossem 2 e 3.",
      pegadinha:
        "Dividir diretamente por 2, 3 e 6. Na divisão inversa, quem tem o menor número recebe mais.",
      conhecimento: "Inversamente proporcional a a, b, c é o mesmo que diretamente proporcional a 1/a, 1/b, 1/c.",
    },
  ],
};

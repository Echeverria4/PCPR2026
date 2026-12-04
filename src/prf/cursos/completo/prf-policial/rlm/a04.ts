import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-04",
  resumo: {
    ideia:
      "Esta aula ensina a escrever números muito grandes ou muito pequenos com potências de 10 e a trocar de unidade sem errar a vírgula: comprimento, massa, capacidade, área, volume e tempo. Quase toda questão pede a mesma coisa: deixar tudo na mesma unidade antes da conta. São 11 blocos: potências de 10; notação científica; metro e grama; litro; prefixos como potências; área; volume; massa e volume; tempo; vazão e ano-luz; problemas com unidades.",
    itens: [
      {
        parte: "1. Potências de 10",
        termo: "Potência de 10",
        faz: "Expoente positivo conta os zeros: 10⁴ = 10.000. Expoente negativo conta as casas depois da vírgula: 10⁻⁴ = 0,0001. E 10⁰ = 1.",
        pista: "Em 10⁻⁴ há quatro casas depois da vírgula: três zeros e o 1.",
      },
      {
        termo: "Escrever com potência de 10",
        faz: "Número grande: conte os zeros do fim. 37.000.000 = 37 × 10⁶. Número pequeno: conte todas as casas depois da vírgula, inclusive as dos algarismos. 0,00052 tem 5 casas, então 0,00052 = 52 × 10⁻⁵.",
      },
      {
        termo: "Multiplicar e dividir",
        faz: "Passe os números para potência de 10, faça a conta com os números e cuide dos expoentes: na multiplicação, some; na divisão, subtraia. 4.000.000 × 0,0002 = (4 × 10⁶) × (2 × 10⁻⁴) = 8 × 10² = 800.",
        pista: "Na divisão, cuidado com o expoente negativo: 12.000.000 ÷ 0,004 = (12 × 10⁶) ÷ (4 × 10⁻³) = 3 × 10⁶⁺³ = 3 × 10⁹.",
      },
      {
        parte: "2. Notação científica",
        termo: "Notação científica",
        faz: "É escrever o número como A × 10ⁿ, com 1 ≤ A < 10 (o A pode ser 1, mas nunca 10) e n inteiro: positivo, zero ou negativo. 4.500 = 4,5 × 10³.",
        pista: "25 × 10⁴ não está em notação científica, porque 25 passa de 10. O certo é 2,5 × 10⁵.",
      },
      {
        termo: "Andar com a vírgula",
        faz: "Leve a vírgula até sobrar um só algarismo (diferente de zero) antes dela e conte as casas. Andou para a esquerda: expoente positivo (820.000.000 = 8,2 × 10⁸). Andou para a direita: expoente negativo (0,00067 = 6,7 × 10⁻⁴).",
        pista: "Se o número já tem potência, o expoente compensa: 46 × 10⁵ = 4,6 × 10⁶; 0,048 × 10⁻³ = 4,8 × 10⁻⁵.",
      },
      {
        termo: "Ordem de grandeza",
        faz: "É a potência de 10 mais próxima do número. Escreva em notação científica (A × 10ⁿ) e compare A com √10 ≈ 3,16. A maior que 3,16: a ordem é 10ⁿ⁺¹. A menor: a ordem é 10ⁿ. 7,2 × 10⁵ tem ordem 10⁶; 2,8 × 10⁵ tem ordem 10⁵.",
        pista: "Vale com expoente negativo: 4,5 × 10⁻³ tem ordem 10⁻²; 1,9 × 10⁻³ tem ordem 10⁻³.",
      },
      {
        parte: "3. Metro e grama",
        termo: "Tabela dos prefixos",
        faz: "Quilo (k) = 1.000; hecto (h) = 100; deca (da) = 10; depois a unidade; deci (d) = 0,1; centi (c) = 0,01; mili (m) = 0,001. Servem para o metro (m), o grama (g) e o litro (L): 1 km = 1.000 m; 1 mg = 0,001 g.",
        pista: "Na ordem: km, hm, dam, m, dm, cm, mm.",
      },
      {
        termo: "Comprimento e massa",
        faz: "Na tabela km, hm, dam, m, dm, cm, mm (ou kg, hg, dag, g, dg, cg, mg), cada casa vale 10. Para a direita, multiplique por 10 a cada casa; para a esquerda, divida por 10. 3,7 km = 3.700 m; 45 cm = 0,45 m.",
      },
      {
        termo: "Contar as casas",
        faz: "Conte quantas casas separam as duas unidades e ande a vírgula esse número de vezes. 6,25 dag para mg: 4 casas para a direita, 62.500 mg. 18.400 cg para kg: 5 casas para a esquerda, 0,184 kg.",
      },
      {
        termo: "Tonelada e arroba",
        faz: "1 tonelada (t) = 1.000 kg, então 3,2 t = 3.200 kg. A arroba (@), usada para pesar gado, vale cerca de 15 kg.",
      },
      {
        parte: "4. Litro",
        termo: "Litro e seus múltiplos",
        faz: "O litro (L) usa a mesma tabela, com fator 10: kL, hL, daL, L, dL, cL, mL. 2,4 L = 2.400 mL; 350 mL = 0,35 L; 7 hL = 700 L.",
      },
      {
        parte: "5. Prefixos como potências",
        termo: "Prefixo é potência de 10",
        faz: "Troque o prefixo pela potência: k = 10³, h = 10², da = 10¹, d = 10⁻¹, c = 10⁻², m = 10⁻³. 47 hg = 47 × 10² g = 4.700 g; 380 cm = 380 × 10⁻² m = 3,8 m.",
      },
      {
        termo: "Prefixos raros",
        faz: "Tera (T) = 10¹²; giga (G) = 10⁹; mega (M) = 10⁶; micro (µ) = 10⁻⁶; nano (n) = 10⁻⁹; pico (p) = 10⁻¹². 2,5 Gm = 2,5 × 10⁹ m; 3 µg = 3 × 10⁻⁶ g.",
        pista: "Para chegar a um prefixo pequeno, divida pela potência dele. 0,006 m em nm: (6 × 10⁻³) ÷ 10⁻⁹ = 6 × 10⁶ nm.",
      },
      {
        termo: "Prefixo dado na questão",
        faz: "Prefixos muito raros, como o femto (f = 10⁻¹⁵), costumam vir explicados no enunciado. Use só a informação dada e as potências. Se 1 nm é 10⁶ vezes menor que 1 mm: 1 nm = 10⁻³ ÷ 10⁶ = 10⁻⁹ m, logo 1 m = 10⁹ nm.",
      },
      {
        parte: "6. Área",
        termo: "Área",
        faz: "Unidades: km², hm², dam², m², dm², cm², mm². Cada casa vale 100. Para a direita, multiplique por 100 a cada casa; para a esquerda, divida por 100. 3 m² = 300 dm² = 30.000 cm²; 2,5 km² = 2.500.000 m².",
        pista: "Contou as casas? Dobre: 2 casas de área = 10⁴; 3 casas = 10⁶.",
      },
      {
        termo: "Hectare e are",
        faz: "1 hectare (ha) = 1 hm² = 10.000 m². 1 are (a) = 1 dam² = 100 m². 1 km² = 100 ha. Assim, 0,35 km² = 35 ha = 350.000 m².",
        pista: "No sentido contrário: 1 ha = 0,01 km².",
      },
      {
        termo: "Quantas peças cabem",
        faz: "Divida a área total pela área de uma peça, na mesma unidade, e arredonde para cima: o pedaço que sobra também precisa ser coberto. Sala de 6 m × 8 m = 48 m², placas de 70 cm × 70 cm = 0,49 m²: 48 ÷ 0,49 ≈ 97,96, então 98 placas.",
      },
      {
        parte: "7. Volume",
        termo: "Volume",
        faz: "Unidades: km³, hm³, dam³, m³, dm³, cm³, mm³. Cada casa vale 1.000. 4 m³ = 4.000 dm³; 2.500 cm³ = 2,5 dm³.",
        pista: "Contou as casas? Triplique: 2 casas de volume = 10⁶. Por isso, 1 m³ = 1.000.000 cm³.",
      },
      {
        termo: "Capacidade",
        faz: "Liga volume e litro: 1 dm³ = 1 L e 1 cm³ = 1 mL. Por isso, 1 m³ = 1.000 L. 18.000 cm³ = 18 dm³ = 18 L; 2,3 m³ = 2.300 L.",
        pista: "Repartir: 6.000 L para 24 casas dá 250 L = 0,25 m³ para cada uma.",
      },
      {
        termo: "Volume da caixa",
        faz: "Caixa retangular (paralelepípedo): comprimento × largura × altura, tudo na mesma unidade. 2 m × 1,5 m × 0,8 m = 2,4 m³ = 2.400 L. Com as medidas em dm, o volume já sai em litros: 5 dm × 4 dm × 3 dm = 60 dm³ = 60 L.",
      },
      {
        parte: "8. Massa e volume",
        termo: "Água",
        faz: "Para a água, 1 L pesa 1 kg e 1 mL pesa 1 g. Um galão com 20 L de água tem 20 kg de água.",
      },
      {
        termo: "Densidade",
        faz: "Para outros materiais, use a densidade: d = massa ÷ volume. Daí, massa = d × volume. Óleo com d = 0,9 kg/L: 5 L pesam 0,9 × 5 = 4,5 kg.",
        pista: "Volume = massa ÷ densidade: 18 kg desse óleo ocupam 18 ÷ 0,9 = 20 L.",
      },
      {
        parte: "9. Tempo",
        termo: "Unidades de tempo",
        faz: "1 min = 60 s; 1 h = 60 min = 3.600 s; 1 dia = 24 h = 1.440 min = 86.400 s; 1 semana = 7 dias; 1 ano = 365 dias, e o ano bissexto tem 366.",
        pista: "Ano comum: 365 × 24 = 8.760 horas. Bissexto: 366 × 24 = 8.784 horas.",
      },
      {
        termo: "Subtrair horários",
        faz: "Se os minutos de cima forem menores, pegue 1 hora emprestada e transforme em 60 minutos. 9 h 15 min − 6 h 50 min = 8 h 75 min − 6 h 50 min = 2 h 25 min.",
        pista: "Com segundos é igual: 1 minuto vira 60 segundos. 4 min 10 s − 1 min 35 s = 3 min 70 s − 1 min 35 s = 2 min 35 s.",
      },
      {
        termo: "Minutos em horas",
        faz: "Divida por 60: o quociente são as horas e o resto, os minutos. 275 min = 4 h 35 min (60 × 4 = 240; sobram 35). Com segundos, o mesmo: 430 s = 7 min 10 s.",
        pista: "Para somar tempos, some cada parte e converta o que passar de 60: 1 h 40 min + 2 h 35 min = 3 h 75 min = 4 h 15 min.",
      },
      {
        termo: "Hora com vírgula",
        faz: "O número depois da vírgula não é minuto: multiplique a parte decimal por 60. 2,3 h = 2 h + 0,3 × 60 min = 2 h 18 min. 12,45 min = 12 min + 0,45 × 60 s = 12 min 27 s.",
        pista: "0,25 h = 15 min; 0,2 h = 12 min; 1,5 h = 1 h 30 min, e não 1 h 50 min.",
      },
      {
        termo: "Dividir tempo",
        faz: "Passe para a unidade menor antes de dividir. 25 min em 6 voltas iguais: 25 × 60 = 1.500 s; 1.500 ÷ 6 = 250 s = 4 min 10 s por volta.",
      },
      {
        parte: "10. Vazão e ano-luz",
        termo: "Vazão",
        faz: "É quanto passa por unidade de tempo (L/min, L/h). Volume = vazão × tempo, com o tempo na mesma unidade da vazão. 12 L por minuto durante 2 h 15 min = 135 min: 12 × 135 = 1.620 L = 1,62 m³.",
        pista: "20 gotas de 0,05 mL por minuto = 1 mL por minuto = 60 mL por hora.",
      },
      {
        termo: "Ano-luz",
        faz: "É uma distância, não um tempo: o que a luz percorre em 1 ano. A luz anda cerca de 300.000 km por segundo, e 1 ano tem 365 × 86.400 = 31.536.000 s. Logo, 1 ano-luz ≈ 3 × 10⁵ × 3,15 × 10⁷ ≈ 9,46 × 10¹² km.",
      },
      {
        parte: "11. Problemas com unidades",
        termo: "Mesma unidade antes",
        faz: "Some, compare ou multiplique só depois de converter tudo para a mesma unidade. 0,42 km + 85 m + 0,006 km = 420 m + 85 m + 6 m = 511 m.",
      },
      {
        termo: "Medidas misturadas",
        faz: "Passe tudo para a menor unidade da conta. 5 dam² − 5 m² + 5 cm², em dm²: 50.000 − 500 + 0,05 = 49.500,05 dm².",
      },
      {
        termo: "Valor por medida",
        faz: "Preço ou taxa “a cada tantos metros”: converta a medida total e divida pelo tamanho do bloco. R$ 80 a cada 20 m², numa área de 0,05 km² = 50.000 m²: 50.000 ÷ 20 = 2.500 blocos; 2.500 × 80 = R$ 200.000.",
      },
    ],
    cuidado:
      "Antes de somar, comparar ou multiplicar, deixe tudo na mesma unidade: um lado em metros e outro em centímetros é o erro que a prova costuma plantar. Lembre o fator de cada tabela: 10 em comprimento, massa e litro; 100 em área; 1.000 em volume. No tempo, o fator é 60: 1,5 h é 1 h 30 min.",
  },
  questoes: [
    {
      topico: "Potências de 10",
      subassunto: "Expressão com números muito pequenos e grandes",
      dificuldade: 4,
      raciocinio: "Escrever cada fator como número simples vezes potência de 10 e operar os expoentes.",
      enunciado: "O valor de (0,0004 × 30.000) ÷ (0,002 × 600) é",
      alternativas: ["0,1", "1", "100", "1.000", "10"],
      correta: 4,
      explicacao:
        "Em cima: 4 × 10⁻⁴ × 3 × 10⁴ = 12. Embaixo: 2 × 10⁻³ × 6 × 10² = 1,2. Logo, 12 ÷ 1,2 = 10.",
      explicacaoErradas:
        "“0,1”, “1”, “100” e “1.000” têm a parte numérica certa e erram só o expoente, depois de uma casa contada a mais ou a menos.",
      pegadinha:
        "Ignorar os expoentes negativos ao subtrair na divisão. Subtrair um número negativo aumenta o expoente.",
      conhecimento: "Produto: somam-se os expoentes. Divisão: subtraem-se.",
    },
    {
      topico: "Notação científica",
      subassunto: "Forma correta do número",
      dificuldade: 5,
      raciocinio: "Deixar o número antes da potência entre 1 e 10 e corrigir o expoente.",
      enunciado: "O número 4.300 × 10⁻⁷, escrito em notação científica, é",
      alternativas: ["4,3 × 10⁻⁴", "43 × 10⁻⁵", "0,43 × 10⁻³", "4,3 × 10⁻³", "4,3 × 10⁻¹⁰"],
      correta: 0,
      explicacao: "4.300 = 4,3 × 10³. Logo, 4,3 × 10³ × 10⁻⁷ = 4,3 × 10⁻⁴.",
      explicacaoErradas:
        "“43 × 10⁻⁵” e “0,43 × 10⁻³” têm o mesmo valor, mas o número antes da potência não fica entre 1 e 10. “4,3 × 10⁻³” erra uma casa. “4,3 × 10⁻¹⁰” subtrai o 3 em vez de somar.",
      pegadinha:
        "Aceitar qualquer forma de valor igual. A notação científica exige 1 ≤ A < 10.",
      conhecimento: "Notação científica: A × 10ⁿ, com 1 ≤ A < 10.",
    },
    {
      topico: "Unidades de medida",
      subassunto: "Área em hectares",
      dificuldade: 4,
      raciocinio: "Calcular em m² e dividir por 10.000.",
      enunciado:
        "Um pátio de veículos apreendidos é retangular e mede 250 m por 120 m. Sua área, em hectares, é",
      alternativas: ["0,3", "30", "3", "300", "3.000"],
      correta: 2,
      explicacao: "250 · 120 = 30.000 m². Como 1 hectare tem 10.000 m², a área é de 3 hectares.",
      explicacaoErradas:
        "“300” divide por 100, “30” divide por 1.000, “3.000” divide por 10 e “0,3” divide por 100.000.",
      pegadinha:
        "Dividir por 100 porque “hecto” lembra cem. O hectare é um quadrado de 100 m de lado: 10.000 m².",
      conhecimento: "1 ha = 10.000 m²; 1 km² = 100 ha.",
    },
    {
      topico: "Unidades de medida",
      subassunto: "Volume e capacidade com unidades misturadas",
      dificuldade: 5,
      raciocinio: "Passar 80 cm para metros, achar o volume e converter para litros.",
      enunciado:
        "Um reservatório de combustível tem a forma de um paralelepípedo, com 2 m de comprimento, 1,5 m de largura e 80 cm de altura. Sua capacidade, em litros, é",
      alternativas: ["24", "240", "24.000", "2.400", "240.000"],
      correta: 3,
      explicacao: "2 · 1,5 · 0,8 = 2,4 m³. Como 1 m³ = 1.000 litros, são 2.400 litros.",
      explicacaoErradas:
        "“240” multiplica 2 · 1,5 · 80 sem converter a altura. “240.000” faz o mesmo e ainda multiplica por 1.000. “24” e “24.000” erram a conversão em uma ou duas casas.",
      pegadinha:
        "Multiplicar as três medidas como estão. Elas precisam estar na mesma unidade.",
      conhecimento: "1 m³ = 1.000 L e 1 dm³ = 1 L.",
    },
    {
      topico: "Unidades de medida",
      subassunto: "Massa em toneladas e quilogramas",
      dificuldade: 4,
      raciocinio: "Passar a carga para toneladas antes de somar ao peso do caminhão.",
      enunciado:
        "Um caminhão vazio pesa 8,4 t e transporta 1.250 sacas de 12 kg cada. O peso total do conjunto, em toneladas, é",
      alternativas: ["9,9", "15", "23,4", "15,84", "158,4"],
      correta: 2,
      explicacao: "1.250 · 12 = 15.000 kg = 15 t. Somando com o caminhão: 8,4 + 15 = 23,4 t.",
      explicacaoErradas:
        "“15” é só a carga. “9,9” toma a carga como 1,5 t, e “158,4” toma a carga como 150 t. “15,84” lê as 8,4 t do caminhão como 840 kg.",
      pegadinha:
        "Dividir 15.000 por 100 ou por 10.000. De quilograma para tonelada, divide-se por 1.000.",
      conhecimento: "1 t = 1.000 kg.",
    },
    {
      topico: "Unidades de medida",
      subassunto: "Comprimento e contagem de intervalos",
      dificuldade: 5,
      raciocinio: "Converter tudo para metros e lembrar que há um cone a mais que o número de intervalos.",
      enunciado:
        "Em uma barreira, cones são colocados em linha reta a cada 25 dm, ao longo de 0,8 km, com um cone em cada extremidade. O número de cones usados é",
      alternativas: ["32", "33", "320", "3.201", "321"],
      correta: 4,
      explicacao:
        "25 dm = 2,5 m e 0,8 km = 800 m. São 800 ÷ 2,5 = 320 intervalos e, com um cone em cada ponta, 321 cones.",
      explicacaoErradas:
        "“320” conta os intervalos, e não os cones. “32” e “33” erram a conversão de decímetros, tomando 25 m. “3.201” toma 25 cm.",
      pegadinha:
        "Parar na divisão. Em uma linha com as duas pontas ocupadas, o total é o número de intervalos mais um.",
      conhecimento:
        "Linha aberta com as duas pontas ocupadas: intervalos + 1. Percurso fechado: número de pontos igual ao de intervalos.",
    },
  ],
};

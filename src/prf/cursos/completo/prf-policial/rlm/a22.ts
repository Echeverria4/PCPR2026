import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-22",
  resumo: {
    ideia:
      "Moda é o valor que mais aparece. Em dados com classes, ela depende do método que a questão pedir. São 12 blocos: o que é a moda; quantas modas; moda e tipos de variável; moda em dados soltos; moda em tabela por valor; moda, mediana e média na mesma tabela; classe modal e moda bruta; moda de Pearson; moda de Czuber; moda de King; classes com amplitudes diferentes; propriedades e leituras rápidas.",
    itens: [
      {
        parte: "1. O que é a moda",
        termo: "Moda",
        faz: "É o valor que aparece mais vezes no conjunto, ou seja, o valor de maior frequência.",
        pista: "Em {2, 5, 5, 8}, a moda é 5, porque aparece duas vezes.",
      },
      {
        termo: "Medida de posição",
        faz: "A moda é medida de posição e de tendência central, junto com a média e a mediana. Ela mostra onde os dados mais se concentram.",
      },
      {
        termo: "De onde vem o nome",
        faz: "Moda lembra “o que está em evidência”, o que mais se vê. Na estatística, é o valor mais comum.",
      },
      {
        termo: "Valor, não frequência",
        faz: "A moda é sempre um valor da variável. A frequência só serve para achar esse valor.",
        pista: "Se a idade 30 aparece 12 vezes, a moda é 30 anos, e não 12.",
      },
      {
        termo: "O que a moda não é",
        faz: "Não é a média dos valores mais repetidos. Não é a diferença entre o maior e o menor valor (isso é a amplitude). Não é o valor menos frequente.",
      },
      {
        termo: "Para que serve",
        faz: "Mostra o caso mais comum: o tamanho mais vendido, a nota mais tirada, a cor mais escolhida, a resposta mais dada.",
      },
      {
        parte: "2. Quantas modas",
        termo: "Quantas modas",
        faz: "Amodal não tem moda. Unimodal tem uma. Bimodal tem duas. Multimodal tem mais de duas.",
      },
      {
        termo: "Amodal",
        faz: "Todos os valores aparecem o mesmo número de vezes. Então nenhum se destaca, e não há moda.",
        pista: "{1, 4, 6, 9}: cada um aparece 1 vez. {3, 3, 7, 7}: cada um aparece 2 vezes. Os dois são amodais.",
      },
      {
        termo: "Unimodal",
        faz: "Um único valor tem a maior frequência.",
        pista: "{1, 2, 2, 2, 4, 4}: moda 2.",
      },
      {
        termo: "Bimodal",
        faz: "Dois valores empatam na maior frequência, e os demais aparecem menos.",
        pista: "{1, 1, 1, 5, 6, 6, 6}: modas 1 e 6.",
      },
      {
        termo: "Trimodal e multimodal",
        faz: "Três valores empatados no topo: trimodal. Três ou mais: multimodal, também chamado plurimodal.",
        pista: "{2, 2, 4, 4, 7, 7, 9}: modas 2, 4 e 7.",
      },
      {
        termo: "Nem sempre existe",
        faz: "Média e mediana sempre existem em dados numéricos. A moda pode não existir (amodal) ou pode não ser única.",
      },
      {
        termo: "Achar o valor que falta",
        faz: "Às vezes é preciso descobrir um dado antes de contar as modas.",
        pista: "Notas 2, 2, 5, 6 e x, com média 4: a soma é 5 · 4 = 20, então x = 20 − 15 = 5. O conjunto {2, 2, 5, 5, 6} é bimodal (2 e 5).",
      },
      {
        parte: "3. Moda e tipos de variável",
        termo: "Variável nominal",
        faz: "A moda é a única das três medidas que serve. Não há média nem mediana de tipos de veículo.",
      },
      {
        termo: "Variável ordinal",
        faz: "Tem ordem natural (ruim, regular, bom, ótimo). Servem a moda e a mediana, porque dá para pôr em ordem. A média não serve.",
        pista: "Em prova: “na escala ordinal, a moda serve, mas a mediana não” está ERRADO. As duas servem.",
      },
      {
        termo: "Variável quantitativa",
        faz: "Números de verdade (idade, peso, multas). Servem as três medidas: moda, mediana e média.",
      },
      {
        termo: "Categorias e nomes",
        faz: "A moda vale para qualquer categoria: cor, marca, cidade, prenome. Basta contar qual aparece mais.",
        pista: "Prenomes [nome], [nome], [nome] e outro igual ao primeiro: a moda é o prenome que se repete.",
      },
      {
        parte: "4. Moda em dados soltos",
        termo: "Como achar",
        faz: "Conte quantas vezes cada valor aparece. A moda é o que tem a maior contagem.",
        pista: "3, 7, 7, 2, 9, 7, 2. Em ordem: 2, 2, 3, 7, 7, 7, 9. O 7 aparece 3 vezes: moda 7.",
      },
      {
        termo: "Pôr em ordem ajuda",
        faz: "Não é obrigatório ordenar para achar a moda. Mas, em ordem, os repetidos ficam juntos e a contagem fica fácil.",
      },
      {
        termo: "Sempre um dos dados",
        faz: "Em dados soltos, a moda é sempre um valor que de fato aparece. A média e a mediana podem não ser nenhum dos dados.",
      },
      {
        termo: "Extremos não mexem",
        faz: "Um valor muito alto ou muito baixo não muda a moda, porque aparece só uma vez.",
        pista: "{2, 3, 3, 4, 100}: moda 3, mediana 3 e média 112 ÷ 5 = 22,4. Só a média foi puxada.",
      },
      {
        termo: "Tirar um dado",
        faz: "Se a moda aparece bem mais que os outros, tirar um dado qualquer não a muda.",
        pista: "{4, 4, 5, 5, 5, 5, 7, 8}: o 5 aparece 4 vezes. Tirando qualquer dado, ele fica com pelo menos 3, e o 4 com no máximo 2. A moda segue 5.",
      },
      {
        termo: "Quando tirar muda",
        faz: "Se a vantagem é de só uma vez, tirar um dado pode criar empate.",
        pista: "{2, 2, 3, 7, 7, 7, 9}: tirando um 7, sobram dois 2 e dois 7. Vira bimodal (2 e 7).",
      },
      {
        termo: "Gráfico de linha no tempo",
        faz: "A moda é o valor que mais se repete ao longo do tempo, e não o ponto mais alto da linha.",
        pista: "Valores por mês: 12, 15, 14, 15, 18, 11. O pico é 18, mas a moda é 15.",
      },
      {
        termo: "Diagrama de pontos",
        faz: "Cada ponto é um dado. A moda é o valor com a pilha de pontos mais alta.",
      },
      {
        parte: "5. Moda em tabela por valor",
        termo: "Maior frequência",
        faz: "Na tabela com valores e frequências, procure o maior número na coluna das frequências. A moda é o valor da mesma linha.",
        pista: "X = 0, 1, 2, 3, 4 com frequências 4, 9, 15, 7, 5. A maior é 15, na linha do 2. Moda 2.",
      },
      {
        termo: "Armadilha da frequência",
        faz: "Dizer “a moda é 15” nesse exemplo está ERRADO. 15 é a frequência. A moda é o valor 2.",
      },
      {
        termo: "Tabela em porcentagem",
        faz: "Com frequência relativa ou porcentagem, vale a mesma regra: a linha com a maior porcentagem dá a moda.",
        pista: "Pessoas por carro: 1 (40%), 2 (25%), 3 (20%), 4 (15%). Moda 1 pessoa, e não 40%.",
      },
      {
        termo: "Não é o maior valor",
        faz: "A moda não é o maior valor possível da variável. É o valor mais frequente, esteja onde estiver.",
        pista: "“A moda é 4 porque 4 é a maior quantidade possível” está ERRADO.",
      },
      {
        termo: "Empate na tabela",
        faz: "Se duas linhas empatam na maior frequência, a distribuição é bimodal.",
        pista: "X = 0, 1, 2, 3, 4 com 0,25; 0,15; 0,20; 0,15; 0,25. Modas 0 e 4. “Moda 2” está ERRADO.",
      },
      {
        termo: "Tabela acumulada",
        faz: "Se a tabela traz a frequência acumulada, primeiro desfaça: subtraia cada acumulada da anterior. Só então procure a maior.",
        pista: "Acumuladas 0,1; 0,4; 0,8; 1,0 (X = 1 a 4) viram 0,1; 0,3; 0,4; 0,2. Moda 3.",
      },
      {
        termo: "Gráfico de barras",
        faz: "Cada barra é um valor. A moda é o valor da barra mais alta.",
      },
      {
        termo: "Distribuição de probabilidade",
        faz: "A moda é o valor com a maior probabilidade.",
        pista: "P(−1) = 3k, P(0) = 2k, P(1) = 4k, P(2) = k. A soma dá 10k = 1, então k = 0,1. Moda 1 (probabilidade 0,4), e não 0.",
      },
      {
        termo: "Valor apagado",
        faz: "Quando um valor já tem mais da metade dos dados, um dado desconhecido não muda a moda nem a mediana.",
        pista: "12 lojas: 5,90 em 7 lojas, 6,10 em 2, 5,70 em 1, 6,30 em 1 e um preço apagado. Seja qual for o apagado, moda = mediana = 5,90.",
      },
      {
        termo: "O que a moda informa",
        faz: "Se a moda (única) é 9, nenhum outro valor aparece tantas vezes quanto o 9.",
        pista: "Com moda 9, “há mais dados iguais a 10 do que iguais a 9” está ERRADO.",
      },
      {
        parte: "6. Moda, mediana e média na mesma tabela",
        termo: "As três de uma vez",
        faz: "Moda: maior frequência. Mediana: posição do meio pela acumulada. Média: soma de valor × frequência, dividida por n.",
        pista: "X = 1, 2, 3, 4 com 3, 5, 8, 4 (n = 20). Moda 3. Acumuladas 3, 8, 16: a 10ª e a 11ª posições são 3, então mediana 3. Média: (3 + 10 + 24 + 16) ÷ 20 = 2,65.",
      },
      {
        termo: "Soma ou produto das três",
        faz: "Algumas questões pedem a soma ou o produto. Ache cada medida com calma e só depois faça a conta.",
        pista: "No exemplo: 3 + 3 + 2,65 = 8,65. E 3 · 3 · 2,65 = 23,85.",
      },
      {
        termo: "Moda e mediana diferentes",
        faz: "Não espere que moda e mediana coincidam. Calcule as duas.",
        pista: "Dado de 4 faces lançado 15 vezes: 1 (3 vezes), 2 (3), 3 (2), 4 (7). Moda 4. A 8ª posição cai no 3 (acumuladas 3, 6, 8). Mediana 3.",
      },
      {
        termo: "Tabela simétrica",
        faz: "Com frequências em espelho em volta do centro e um só pico, moda, mediana e média coincidem.",
        pista: "X = 1, 2, 3 com 2, 5, 2: moda 2, mediana 2 e média 18 ÷ 9 = 2.",
      },
      {
        termo: "Cauda à direita",
        faz: "Muitos valores baixos e poucos altos: moda < mediana < média.",
        pista: "X = 0, 1, 2, 10 com 10, 6, 3, 1 (n = 20). Moda 0. Mediana (0 + 1) ÷ 2 = 0,5. Média 22 ÷ 20 = 1,1.",
      },
      {
        termo: "Cauda à esquerda",
        faz: "Muitos valores altos e poucos baixos: média < mediana < moda. A média vai sempre para o lado da cauda.",
      },
      {
        parte: "7. Classe modal e moda bruta",
        termo: "Classe modal",
        faz: "Com amplitudes iguais, é a classe de maior frequência.",
      },
      {
        termo: "Moda bruta",
        faz: "É o ponto médio da classe modal.",
        pista: "Moda bruta = (limite inferior + limite superior) ÷ 2.",
      },
      {
        termo: "Tabela de exemplo",
        faz: "Classes de 10 em 10: 10–20 (6), 20–30 (12), 30–40 (20), 40–50 (18), 50–60 (4). Total 60. Este exemplo segue nos próximos blocos.",
      },
      {
        termo: "Moda bruta no exemplo",
        faz: "A maior frequência é 20, na classe 30–40. Moda bruta = (30 + 40) ÷ 2 = 35.",
      },
      {
        termo: "Histograma",
        faz: "Com amplitudes iguais, o retângulo mais alto é a classe modal.",
      },
      {
        termo: "Ponto médio como representante",
        faz: "Se o enunciado diz que cada classe é representada pelo seu ponto médio, a moda é o ponto médio da classe com mais dados.",
        pista: "Classes 0–20 (10%), 20–40 (35%), 40–60 (30%), 60–80 (25%): moda 30.",
      },
      {
        termo: "Dentro da classe modal",
        faz: "Pelos métodos de classe (bruta, Czuber, King), a moda sempre fica dentro da classe modal.",
      },
      {
        termo: "Método não informado",
        faz: "Se a questão não diz qual método usar, teste os possíveis (bruta, Czuber, King). Uma afirmação como “a moda é igual a X” só está certa se valer pelo método cabível.",
        pista: "No exemplo, “a moda é 35” só vale pela moda bruta. Pelos outros métodos dá outro número.",
      },
      {
        parte: "8. Moda de Pearson",
        termo: "Pearson",
        faz: "Moda = 3 · mediana − 2 · média.",
      },
      {
        termo: "Quando usar Pearson",
        faz: "Quando a questão dá (ou manda calcular) a média e a mediana, em distribuição pouco ou moderadamente assimétrica. É uma relação aproximada.",
      },
      {
        termo: "Exemplo de Pearson",
        faz: "Média 20 e mediana 22: moda = 3 · 22 − 2 · 20 = 66 − 40 = 26.",
      },
      {
        termo: "Outra forma",
        faz: "Média − moda = 3 · (média − mediana). É a mesma relação escrita de outro jeito.",
        pista: "No exemplo: 20 − 26 = −6, e 3 · (20 − 22) = −6.",
      },
      {
        termo: "Pearson na tabela de classes",
        faz: "Ache a média pelos pontos médios e a mediana pela interpolação. Depois aplique a fórmula.",
        pista: "Na tabela de exemplo: média = (15·6 + 25·12 + 35·20 + 45·18 + 55·4) ÷ 60 = 2120 ÷ 60 ≈ 35,33. Mediana = 30 + (30 − 18) ÷ 20 · 10 = 36. Moda ≈ 3 · 36 − 2 · 35,33 ≈ 37,33.",
      },
      {
        termo: "Achar a mediana",
        faz: "Sabendo moda e média, isole a mediana: mediana = (moda + 2 · média) ÷ 3.",
        pista: "Moda 10 e média 16: mediana = (10 + 32) ÷ 3 = 14. Confira: 3 · 14 − 2 · 16 = 10.",
      },
      {
        termo: "Pearson na simetria",
        faz: "Se média = mediana, a fórmula dá moda igual às duas.",
      },
      {
        termo: "Frequência com letra",
        faz: "Se a tabela traz frequências com k, primeiro ache k pelo total. Só depois calcule média, mediana e moda.",
        pista: "Frequências 2k, 10 e 3k com total 35: 5k + 10 = 35, então k = 5.",
      },
      {
        parte: "9. Moda de Czuber",
        termo: "Czuber",
        faz: "Moda = l + d₁ ÷ (d₁ + d₂) · h.",
        pista: "d₁ é a frequência da classe modal menos a anterior. d₂ é a frequência da classe modal menos a posterior.",
      },
      {
        termo: "Letras de Czuber",
        faz: "l é o limite inferior da classe modal. h é a amplitude da classe modal. Anterior e posterior são as classes vizinhas.",
      },
      {
        termo: "Czuber no exemplo",
        faz: "Classe modal 30–40 (20), anterior 12, posterior 18. d₁ = 20 − 12 = 8 e d₂ = 20 − 18 = 2. Moda = 30 + 8 ÷ 10 · 10 = 38.",
      },
      {
        termo: "Outra escrita de Czuber",
        faz: "Moda = l + (modal − anterior) ÷ (2 · modal − anterior − posterior) · h. Dá o mesmo resultado.",
        pista: "No exemplo: (20 − 12) ÷ (40 − 12 − 18) = 8 ÷ 10.",
      },
      {
        termo: "Três frequências",
        faz: "Czuber usa a frequência da própria classe modal e as das duas vizinhas.",
      },
      {
        termo: "Ideia de Czuber",
        faz: "A moda divide a classe modal em dois pedaços na razão d₁ : d₂.",
        pista: "No exemplo: de 30 a 38 são 8, e de 38 a 40 são 2. Razão 8 : 2.",
      },
      {
        termo: "Puxada pela vizinha maior",
        faz: "A moda fica mais perto do lado da vizinha com mais dados.",
        pista: "No exemplo, a posterior (18) é maior que a anterior (12). Por isso a moda (38) passou do ponto médio (35).",
      },
      {
        termo: "Vizinhas iguais",
        faz: "Se a anterior e a posterior têm a mesma frequência, d₁ = d₂, e a moda é o ponto médio da classe modal.",
        pista: "0–4 (5), 4–8 (9), 8–12 (5): moda 6.",
      },
      {
        termo: "Classe modal na ponta",
        faz: "Se a classe modal é a primeira, a anterior vale 0. Se é a última, a posterior vale 0.",
        pista: "0–5 (12), 5–10 (8), …: d₁ = 12 − 0 = 12 e d₂ = 12 − 8 = 4. Moda = 0 + 12 ÷ 16 · 5 = 3,75.",
      },
      {
        parte: "10. Moda de King",
        termo: "King",
        faz: "Moda = l + posterior ÷ (anterior + posterior) · h.",
        pista: "Usa só as frequências vizinhas da classe modal.",
      },
      {
        termo: "King no exemplo",
        faz: "Moda = 30 + 18 ÷ (12 + 18) · 10 = 30 + 0,6 · 10 = 36.",
      },
      {
        termo: "Ideia de King",
        faz: "As distâncias da moda aos limites da classe modal são inversamente proporcionais às vizinhas. A vizinha maior puxa a moda para o seu lado.",
        pista: "No exemplo: de 30 a 36 são 6, e de 36 a 40 são 4. A razão 6 : 4 é a mesma de 18 : 12 (posterior : anterior).",
      },
      {
        termo: "Ignora a classe modal",
        faz: "King não usa a frequência da própria classe modal. Se ela mudar (e seguir a maior), a moda de King não muda.",
      },
      {
        termo: "Vizinhas iguais em King",
        faz: "Com anterior = posterior, a fração vira 1 ÷ 2, e a moda é o ponto médio. Igual a Czuber nesse caso.",
      },
      {
        termo: "Comparar os métodos",
        faz: "Na tabela de exemplo: moda bruta 35, King 36, Pearson ≈ 37,33 e Czuber 38. Cada método dá um número. Use o que a questão pedir.",
      },
      {
        termo: "Czuber × King",
        faz: "Czuber usa diferenças (modal menos vizinhas). King usa só as vizinhas, na fórmula posterior ÷ (anterior + posterior). Os dois exigem amplitudes iguais.",
      },
      {
        parte: "11. Classes com amplitudes diferentes",
        termo: "Amplitudes diferentes",
        faz: "Czuber e King exigem amplitudes iguais. Com amplitudes diferentes, compare as densidades.",
      },
      {
        termo: "Densidade de frequência",
        faz: "Densidade = frequência ÷ amplitude da classe. Mostra quantos dados há por unidade de largura.",
      },
      {
        termo: "Por que a densidade",
        faz: "Uma classe larga junta muitos dados só por ser larga. A densidade corrige isso, e a classe modal passa a ser a de maior densidade.",
        pista: "0–10 (15), 10–15 (15), 15–20 (10), 20–40 (30). A maior frequência é 30, mas as densidades são 1,5; 3; 2; 1,5. Classe modal: 10–15.",
      },
      {
        termo: "Czuber com densidades",
        faz: "Troque as frequências pelas densidades na fórmula.",
        pista: "No exemplo: d₁ = 3 − 1,5 = 1,5 e d₂ = 3 − 2 = 1. Moda = 10 + 1,5 ÷ 2,5 · 5 = 13.",
      },
      {
        termo: "King com densidades",
        faz: "Também com as densidades no lugar das frequências.",
        pista: "No exemplo: moda = 10 + 2 ÷ (1,5 + 2) · 5 ≈ 12,86.",
      },
      {
        termo: "Histograma com larguras diferentes",
        faz: "A altura de cada retângulo é a densidade. A área (altura × largura) é a frequência. O retângulo mais alto é a classe modal.",
      },
      {
        termo: "Porcentagem e largura",
        faz: "Com porcentagens em classes de larguras diferentes, divida cada porcentagem pela largura antes de escolher.",
        pista: "0–100 (40%), 100–150 (30%), 150–300 (20%), 300–500 (10%). Densidades 0,4; 0,6; 0,13; 0,05. Classe modal: 100–150, e não 0–100.",
      },
      {
        termo: "Quartis viram classes",
        faz: "Mínimo, Q₁, mediana, Q₃ e máximo formam 4 classes com 25% dos dados cada. Com frequências iguais, a classe modal é a mais estreita.",
      },
      {
        termo: "Exemplo com quartis",
        faz: "Mínimo 10, Q₁ 16, mediana 18, Q₃ 24, máximo 40. A classe mais estreita é 16–18 (densidade 12,5). As vizinhas têm largura 6 e a mesma densidade, então a moda é o meio: 17.",
      },
      {
        parte: "12. Propriedades e leituras rápidas",
        termo: "Constantes",
        faz: "Somar ou multiplicar todos os valores faz o mesmo com a moda.",
      },
      {
        termo: "Somar ou subtrair",
        faz: "Somando (ou subtraindo) uma constante de todos os valores, a moda aumenta (ou diminui) essa constante.",
        pista: "{2, 4, 4, 6}: moda 4. Somando 3: {5, 7, 7, 9}, moda 7.",
      },
      {
        termo: "Multiplicar ou dividir",
        faz: "Multiplicando (ou dividindo) todos os valores por uma constante, a moda fica multiplicada (ou dividida) por ela.",
        pista: "{2, 4, 4, 6} · 10 = {20, 40, 40, 60}: moda 40.",
      },
      {
        termo: "As duas juntas",
        faz: "Se cada valor vira 2x + 1, a moda também vira 2 · moda + 1.",
        pista: "Moda 4 passa a ser 2 · 4 + 1 = 9.",
      },
      {
        termo: "Mudar a unidade",
        faz: "Trocar de unidade é multiplicar por uma constante, então a moda acompanha.",
        pista: "Moda 1,75 m vira 175 cm.",
      },
      {
        termo: "Quadro dos métodos",
        faz: "Bruta: ponto médio da classe modal. Pearson: 3 · mediana − 2 · média. Czuber: l + d₁ ÷ (d₁ + d₂) · h. King: l + posterior ÷ (anterior + posterior) · h.",
      },
      {
        termo: "Média exata com classes",
        faz: "Sem os dados soltos, a média exata fica entre a média feita com os limites inferiores e a feita com os superiores.",
        pista: "0–10 (40), 10–20 (30), 20–30 (30): menor possível (0·40 + 10·30 + 20·30) ÷ 100 = 9. Maior (10·40 + 20·30 + 30·30) ÷ 100 = 19. Pelos pontos médios, 14.",
      },
      {
        termo: "Moda exata com classes",
        faz: "Sem os dados soltos, não dá para garantir onde está o valor que mais se repete. Ele pode até ficar fora da classe modal.",
        pista: "No mesmo exemplo, se os 40 dados de 0–10 forem todos diferentes e os 30 de 20–30 forem todos 25, a moda exata é 25.",
      },
      {
        termo: "Mediana exata com classes",
        faz: "A classe da mediana é garantida pelas acumuladas. Dentro dela, o valor exato não é conhecido.",
        pista: "No exemplo, as posições 50 e 51 caem em 10–20 (acumuladas 40 e 70). A mediana exata fica entre 10 e 20.",
      },
      {
        termo: "Histograma bimodal",
        faz: "Mostra dois picos separados. Em geral, indica dois grupos diferentes misturados nos dados.",
      },
    ],
    cuidado:
      "Moda é um valor da variável, e não a sua frequência. Se o 7 aparece 5 vezes, a moda é 7. Com amplitudes diferentes, a classe modal é a de maior densidade (frequência ÷ amplitude), e não a de maior frequência. Em Czuber, d₁ e d₂ são a modal menos as vizinhas; em King, no numerador vai a vizinha posterior.",
  },
  questoes: [
    {
      topico: "Moda de dados brutos",
      subassunto: "Conjunto bimodal",
      dificuldade: 4,
      raciocinio: "Contar quantas vezes cada valor aparece.",
      enunciado: "O conjunto 3, 5, 5, 7, 7, 9 é",
      alternativas: [
        "amodal, pois 5 e 7 se repetem igualmente",
        "unimodal, com moda 6",
        "unimodal, com moda 9",
        "bimodal, com modas 3 e 9",
        "bimodal, com modas 5 e 7",
      ],
      correta: 4,
      explicacao: "O 5 e o 7 aparecem duas vezes, mais que os demais. As duas são modas.",
      explicacaoErradas:
        "“amodal” seria o caso de todos terem a mesma frequência, e o 3 e o 9 aparecem menos. “moda 6” faz a média das modas. “moda 9” pega o maior valor. “modas 3 e 9” pega os extremos.",
      pegadinha: "Fazer a média das duas modas. Elas ficam separadas.",
      conhecimento: "Empate na maior frequência gera mais de uma moda.",
    },
    {
      topico: "Moda de dados com classes",
      subassunto: "Método de Czuber",
      dificuldade: 5,
      raciocinio: "Calcular d₁ e d₂ e aplicar a fórmula.",
      enunciado:
        "Em uma tabela, as classes são 20 ⊢ 30 (9 casos), 30 ⊢ 40 (15) e 40 ⊢ 50 (11). A moda, pelo método de Czuber, é",
      alternativas: ["35", "35,5", "34", "36", "15"],
      correta: 3,
      explicacao: "d₁ = 15 − 9 = 6, e d₂ = 15 − 11 = 4. Moda = 30 + 6 ÷ 10 · 10 = 36.",
      explicacaoErradas:
        "“35” é a moda bruta. “35,5” usa o método de King. “34” inverte d₁ e d₂. “15” é a frequência da classe modal.",
      pegadinha: "Inverter d₁ e d₂. O d₁ vem da classe anterior.",
      conhecimento: "A moda se aproxima do vizinho de maior frequência.",
    },
    {
      topico: "Moda de dados com classes",
      subassunto: "Fórmula de Pearson",
      dificuldade: 5,
      raciocinio: "Três vezes a mediana menos duas vezes a média.",
      enunciado:
        "Em um conjunto de dados, a mediana é 40, e a média é 43. A moda, pela fórmula de Pearson, é",
      alternativas: ["34", "49", "37", "46", "41,5"],
      correta: 0,
      explicacao: "Moda = 3 · 40 − 2 · 43 = 120 − 86 = 34.",
      explicacaoErradas:
        "“49” troca mediana e média na fórmula. “37” faz 2 · 40 − 43, e “46” faz 2 · 43 − 40. “41,5” é a média das duas medidas.",
      pegadinha: "Trocar os papéis. O 3 acompanha a mediana, e o 2 acompanha a média.",
      conhecimento: "Pearson: moda = 3 · mediana − 2 · média.",
    },
    {
      topico: "Moda de variável nominal",
      subassunto: "Medida que se aplica",
      dificuldade: 4,
      raciocinio: "Tipo de veículo não tem ordem nem valor numérico.",
      enunciado:
        "Em uma fiscalização, foram contados 12 motos, 30 carros e 8 caminhões. Sobre as medidas de posição da variável tipo de veículo,",
      alternativas: [
        "a média é 16,67, e a moda é carro",
        "a mediana é moto, e a moda é carro",
        "só a moda se aplica, e ela é carro",
        "a moda é 30, pois é a maior frequência",
        "não há moda, pois a variável não é numérica",
      ],
      correta: 2,
      explicacao: "A variável é nominal. Não há média nem mediana. A moda é a categoria mais frequente: carro.",
      explicacaoErradas:
        "“a média é 16,67” faz a média das frequências. “a mediana é moto” ordena as frequências, e não os dados. “a moda é 30” dá a frequência, e não o valor. “não há moda” erra, pois a moda serve para categorias.",
      pegadinha: "Calcular com as contagens. Os dados são os tipos, e não os números.",
      conhecimento: "Variável nominal aceita moda, e só ela.",
    },
    {
      topico: "Propriedades da moda",
      subassunto: "Multiplicar e subtrair",
      dificuldade: 5,
      raciocinio: "A moda segue as operações, na ordem dada.",
      enunciado:
        "A moda de um conjunto é 12. Cada valor é multiplicado por 3 e, depois, diminuído de 4. A nova moda é",
      alternativas: ["36", "8", "24", "12", "32"],
      correta: 4,
      explicacao: "12 · 3 − 4 = 32.",
      explicacaoErradas:
        "“36” só multiplica. “8” só subtrai. “24” subtrai antes de multiplicar. “12” supõe que a moda não muda.",
      pegadinha: "Trocar a ordem. Primeiro multiplica, depois subtrai.",
      conhecimento: "Média, mediana e moda seguem somas e multiplicações por constante.",
    },
    {
      topico: "Moda de dados com classes",
      subassunto: "Amplitudes diferentes",
      dificuldade: 5,
      raciocinio: "Com amplitudes diferentes, comparar frequência ÷ amplitude.",
      enunciado:
        "Em uma tabela, as classes são 0 ⊢ 10 (20 casos), 10 ⊢ 30 (30) e 30 ⊢ 40 (18). A classe modal é",
      alternativas: ["0 ⊢ 10", "10 ⊢ 30", "30 ⊢ 40", "0 ⊢ 40", "0 ⊢ 30"],
      correta: 0,
      explicacao: "Densidades: 20 ÷ 10 = 2; 30 ÷ 20 = 1,5; 18 ÷ 10 = 1,8. A maior é a de 0 ⊢ 10.",
      explicacaoErradas:
        "“10 ⊢ 30” olha a maior frequência, sem dividir pela amplitude. “30 ⊢ 40” tem a segunda maior densidade. “0 ⊢ 40” é a tabela inteira, e “0 ⊢ 30” junta duas classes.",
      pegadinha: "Olhar só a frequência. A classe de 10 a 30 é a mais larga.",
      conhecimento: "Densidade = frequência ÷ amplitude.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-25",
  resumo: {
    ideia:
      "Probabilidade mede a chance de algo acontecer. Na forma mais simples: casos favoráveis ÷ casos possíveis. São 17 blocos: experimento, espaço amostral e evento; tipos de evento; definição clássica; probabilidade com combinatória; casos de contagem em prova; frequência relativa e distribuição; união e eventos excludentes; união de três eventos; complementar e Leis de De Morgan; axiomas e propriedades; probabilidade condicional; teorema da multiplicação; independência; pelo menos um e repetições; probabilidade total; teorema de Bayes; leituras de prova.",
    itens: [
      {
        parte: "1. Experimento, espaço amostral e evento",
        termo: "Experimento aleatório",
        faz: "Situação em que sabemos quais resultados podem sair, mas não qual vai sair. Pode ser repetida muitas vezes nas mesmas condições.",
        pista: "Lançar um dado, sortear um nome, tirar uma carta. Se a repetição não pode ser feita nas mesmas condições, não é o experimento da teoria.",
      },
      {
        termo: "Espaço amostral",
        faz: "Conjunto de TODOS os resultados possíveis do experimento. Costuma ser chamado de U (universo) ou Ω.",
        pista: "Moeda: {cara, coroa}. Dado comum: {1, 2, 3, 4, 5, 6}.",
      },
      {
        termo: "Ponto amostral",
        faz: "Cada resultado do espaço amostral. O número de pontos é n(U).",
      },
      {
        termo: "Tamanho do espaço amostral",
        faz: "Quando o experimento tem etapas, conte os resultados com o princípio multiplicativo: multiplique as opções de cada etapa.",
        pista: "3 lances de moeda: 2 · 2 · 2 = 8 resultados. Dois dados: 6 · 6 = 36 resultados.",
      },
      {
        termo: "Resultados em ordem",
        faz: "Em lances repetidos, a sequência importa: (cara, coroa) e (coroa, cara) são resultados diferentes.",
        pista: "Duas moedas têm 4 resultados, e não 3: CC, CK, KC, KK (C = cara, K = coroa).",
      },
      {
        termo: "Evento",
        faz: "Qualquer parte (subconjunto) do espaço amostral: o grupo de resultados que interessa à pergunta. n(A) é o número de resultados do evento A.",
        pista: "No dado, “sair número par” é o evento A = {2, 4, 6}, com n(A) = 3.",
      },
      {
        termo: "Quantos eventos existem",
        faz: "Um espaço com n resultados tem 2ⁿ eventos (subconjuntos), contando o vazio (evento impossível) e o próprio espaço (evento certo).",
        pista: "Espaço com 3 resultados: 2³ = 8 eventos. Se o item falar só em eventos “possíveis”, leia com atenção: há discussão sobre tirar o vazio.",
      },
      {
        parte: "2. Tipos de evento",
        termo: "Evento simples",
        faz: "Também chamado elementar: tem um só resultado, n = 1.",
        pista: "Dois dados com soma 2: só (1, 1).",
      },
      {
        termo: "Evento impossível",
        faz: "Não tem nenhum resultado (conjunto vazio). Probabilidade 0.",
        pista: "Tirar 7 em um dado comum.",
      },
      {
        termo: "Evento certo",
        faz: "É o próprio espaço amostral: acontece sempre. Probabilidade 1.",
        pista: "Tirar número menor que 10 em um dado comum.",
      },
      {
        termo: "Faixa de valores",
        faz: "Fica entre 0 (impossível) e 1 (certo).",
        pista: "Em porcentagem: de 0% a 100%. Conta que deu negativa ou maior que 1 está errada.",
      },
      {
        termo: "Probabilidade zero",
        faz: "Evento impossível tem probabilidade 0, mas o contrário não vale sempre: em experimentos infinitos, algo possível pode ter probabilidade 0.",
        pista: "Lançar uma moeda infinitas vezes e sair cara em todas: pode acontecer, mas a chance é 0. “P = 0, logo é impossível” = errado.",
      },
      {
        termo: "Certo por garantia",
        faz: "Se a própria situação garante que algo acontece, a probabilidade é 1, mesmo sem fazer conta.",
        pista: "13 pessoas: pelo menos duas nasceram no mesmo mês (casa dos pombos). Chance = 1.",
      },
      {
        termo: "Evento complementar",
        faz: "Ā (não A) reúne tudo do espaço que não está em A.",
        pista: "No dado, A = {1, 2} ⇒ Ā = {3, 4, 5, 6}.",
      },
      {
        termo: "Eventos exaustivos",
        faz: "Juntos cobrem todo o espaço amostral: A ∪ B = U. Um deles sempre acontece.",
        pista: "No dado, “menor que 4” e “maior que 2” são exaustivos (e têm o 3 em comum).",
      },
      {
        parte: "3. Definição clássica",
        termo: "Definição clássica",
        faz: "Probabilidade = casos favoráveis ÷ casos possíveis, quando todos os resultados têm a mesma chance. Vai de 0 (impossível) a 1 (certo).",
        pista: "P(A) = n(A) ÷ n(U).",
      },
      {
        termo: "Resultados equiprováveis",
        faz: "A divisão favoráveis ÷ possíveis só vale se todo resultado tem a mesma chance. Moeda ou dado viciado não servem: aí se usa a frequência.",
        pista: "“Escolhido ao acaso” na questão quer dizer: todos com a mesma chance.",
      },
      {
        termo: "Soma de dois dados",
        faz: "As somas NÃO têm a mesma chance. Conte os 36 pares ordenados e veja quantos dão cada soma.",
        pista: "Soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) ⇒ 6/36 = 1/6. Soma 2: só (1,1) ⇒ 1/36.",
      },
      {
        termo: "Total somando grupos",
        faz: "Quando a questão dá grupos separados, o total de casos possíveis é a soma de todos os grupos.",
        pista: "Urna com 4 azuis, 7 verdes e 9 brancas: total 20. P(verde) = 7/20 = 35%.",
      },
      {
        termo: "Probabilidade com tabela",
        faz: "Em tabela de dupla entrada, o favorável é a casa (ou soma de casas) pedida; o possível é o total geral, se não houver condição.",
        pista: "Some as casas que atendem ao pedido. Não some a mesma pessoa duas vezes.",
      },
      {
        termo: "Contar múltiplos",
        faz: "Quantos múltiplos de k há de 1 até N: a parte inteira de N ÷ k.",
        pista: "Números de 1 a 50, múltiplos de 7: 50 ÷ 7 = 7,1 ⇒ 7 números. P = 7/50 = 14%.",
      },
      {
        termo: "Fração, decimal e porcentagem",
        faz: "A mesma probabilidade pode vir em fração, decimal ou porcentagem. Transforme tudo para a mesma forma antes de comparar com o item.",
        pista: "3/8 = 0,375 = 37,5%. Para comparar frações de mesmo numerador: denominador menor ⇒ fração maior.",
      },
      {
        parte: "4. Probabilidade com combinatória",
        termo: "Com análise combinatória",
        faz: "Conte favoráveis e possíveis com combinação. Tirar 2 bolas azuis de uma urna com 5 azuis e 3 vermelhas: C(5,2) ÷ C(8,2) = 10 ÷ 28 = 5/14.",
        pista: "“Tirar de uma vez”, “simultaneamente”, “escolher um grupo” ⇒ combinação.",
      },
      {
        termo: "Mesmo critério em cima e embaixo",
        faz: "Se usar combinação no favorável, use combinação no total; se usar arranjo, arranjo nos dois. Com o mesmo critério, o resultado é igual.",
        pista: "Na urna acima, com ordem: (5 · 4) ÷ (8 · 7) = 20/56 = 5/14. Mesmo valor.",
      },
      {
        termo: "Exatamente k de um tipo",
        faz: "Escolha k do tipo pedido e o resto dos outros; divida pelo total de grupos: C(tipo, k) · C(outros, resto) ÷ C(total, tamanho do grupo).",
        pista: "5 homens e 4 mulheres, sortear 3, exatamente 2 mulheres: C(4,2) · C(5,1) ÷ C(9,3) = 6 · 5 ÷ 84 = 30/84 = 5/14.",
      },
      {
        termo: "Pessoa certa no grupo",
        faz: "Chance de uma pessoa específica entrar num grupo de p sorteado entre n: p ÷ n.",
        pista: "Grupo de 4 entre 10: C(9,3) ÷ C(10,4) = 84/210 = 2/5 = 4/10.",
      },
      {
        termo: "Duas pessoas certas no grupo",
        faz: "As duas já estão dentro; escolha o resto entre os outros: C(n − 2, p − 2) ÷ C(n, p).",
        pista: "Grupo de 3 entre 8, com [nome] e [nome] juntos: C(6,1) ÷ C(8,3) = 6/56 = 3/28.",
      },
      {
        termo: "Dupla que não pode ficar junta",
        faz: "Calcule a chance de as duas caírem juntas e tire de 1.",
        pista: "9 pessoas, grupo de 4, dois que não podem ir juntos: juntos = C(7,2) ÷ C(9,4) = 21/126 = 1/6. Separados = 5/6.",
      },
      {
        termo: "O que sobra",
        faz: "Retirar quase tudo de uma vez é o mesmo que escolher o que fica. Conte os grupos que sobram.",
        pista: "5 brancas e 3 pretas; tiram-se 6 de uma vez, sobram 2. Sobrar uma de cada: 5 · 3 ÷ C(8,2) = 15/28.",
      },
      {
        parte: "5. Casos de contagem em prova",
        termo: "Primeiros de uma ordem sorteada",
        faz: "Numa fila ou pilha sorteada, a chance de o primeiro ser do tipo X é k ÷ n (k = quantos são do tipo X). Os dois primeiros: (k/n) · ((k − 1)/(n − 1)).",
        pista: "12 fichas, 3 vermelhas: primeira vermelha = 3/12 = 1/4; duas primeiras vermelhas = 3/12 · 2/11 = 1/22.",
      },
      {
        termo: "Tentativas sem repetir",
        faz: "Quem tenta opções diferentes, sem repetir, até k vezes entre n opções, acerta com chance k ÷ n.",
        pista: "Esqueceu um dígito da senha (10 opções) e tem 3 tentativas antes do bloqueio: 3/10.",
      },
      {
        termo: "Sorteio de números",
        faz: "Uma aposta simples acerta com chance 1 ÷ C(N, k), em que k números são sorteados entre N. Apostar m números (m > k) vale C(m, k) apostas simples.",
        pista: "Sorteio de 5 entre 30: chance 1 ÷ C(30,5). Apostar 7 números = C(7,5) = 21 apostas ⇒ 21 vezes mais chance.",
      },
      {
        termo: "Universo já reduzido",
        faz: "Se o enunciado já fixou alguns elementos, conte só entre os que sobraram.",
        pista: "De 40 itens, 2 já estão garantidos fora do sorteio: o total passa a ser 38.",
      },
      {
        termo: "Lógica com probabilidade",
        faz: "Em questões de quem mente ou quem é culpado, primeiro descubra pela lógica os casos que funcionam; depois divida pelo total de casos.",
        pista: "Se a lógica deixa 3 duplas possíveis entre 10 duplas: chance 3/10.",
      },
      {
        parte: "6. Frequência relativa e distribuição",
        termo: "Frequência relativa",
        faz: "Quando não dá para contar casos, a probabilidade é estimada pelo que aconteceu: vezes em que o evento ocorreu ÷ total de repetições. Quanto mais repetições, mais perto da probabilidade real.",
        pista: "Também chamada probabilidade empírica ou frequentista.",
      },
      {
        termo: "Aproxima, não é igual",
        faz: "A frequência chega cada vez mais perto da probabilidade quando as repetições crescem. Só seria igual com infinitas repetições.",
        pista: "Moeda honesta: em 50 lances pode dar 46% de caras; em 5.000 lances, algo bem perto de 50%.",
      },
      {
        termo: "Moeda ou dado viciado",
        faz: "Sem chances iguais, use a frequência observada como probabilidade.",
        pista: "Dado viciado em que o 6 sai 3 vezes a cada 10 lances: P(6) = 3/10.",
      },
      {
        termo: "Taxa de defeito",
        faz: "Chance de defeito ou falha = quantidade com defeito ÷ total observado.",
        pista: "Em média 30 peças com defeito em 1.200: 30/1.200 = 0,025 = 2,5%.",
      },
      {
        termo: "Tabela de resultados",
        faz: "Se a questão mostra quantas vezes cada resultado saiu, a probabilidade de um resultado é a quantidade dele ÷ total de repetições.",
        pista: "Leia com cuidado “pelo menos 2 e no máximo 4”: some as linhas 2, 3 e 4.",
      },
      {
        termo: "Distribuição de probabilidade",
        faz: "Tabela com todos os resultados possíveis e a chance de cada um. A soma de todas as chances é 1.",
        pista: "Chances 0,1; 2p; 3p; p ⇒ 0,1 + 6p = 1 ⇒ p = 0,15. Então P(2p ou 3p) = 5p = 0,75.",
      },
      {
        parte: "7. União e eventos excludentes",
        termo: "Interseção e união",
        faz: "Interseção (A ∩ B) = os dois acontecem: é o “E”. União (A ∪ B) = pelo menos um acontece: é o “OU”.",
        pista: "No “OU” entra quem tem só A, só B ou os dois.",
      },
      {
        termo: "União",
        faz: "P(A ou B) = P(A) + P(B) − P(A e B).",
        pista: "Em símbolos: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      },
      {
        termo: "Por que tirar a interseção",
        faz: "Quem está nos dois eventos foi contado duas vezes na soma P(A) + P(B). Tira-se uma vez para não contar em dobro.",
        pista: "Dado: par = {2, 4, 6}; maior que 3 = {4, 5, 6}; os dois = {4, 6}. P = 3/6 + 3/6 − 2/6 = 4/6 = 2/3.",
      },
      {
        termo: "Mutuamente excludentes",
        faz: "Não acontecem juntos: P(A e B) = 0.",
        pista: "Não confunda com independentes.",
      },
      {
        termo: "União de excludentes",
        faz: "Se A e B não acontecem juntos, a união é só a soma: P(A ∪ B) = P(A) + P(B).",
        pista: "Dado: sair 1 ou 6 = 1/6 + 1/6 = 1/3.",
      },
      {
        termo: "Excludentes e exaustivos",
        faz: "Se não acontecem juntos e cobrem tudo, as chances somam exatamente 1. É o caso de A e “não A”.",
        pista: "No dado, “par” e “ímpar”: 1/2 + 1/2 = 1.",
      },
      {
        termo: "Interseção pela união",
        faz: "Isolando na fórmula: P(A ∩ B) = P(A) + P(B) − P(A ∪ B).",
        pista: "50% leem jornal, 35% ouvem rádio e 60% fazem pelo menos um dos dois ⇒ os dois = 50 + 35 − 60 = 25%.",
      },
      {
        termo: "Limite da união",
        faz: "A união nunca passa de 1. Se A e B são excludentes, P(A) + P(B) ≤ 1.",
        pista: "Excludentes com P(B) = 0,7 ⇒ P(A) só pode ir até 0,3.",
      },
      {
        termo: "Soma 1 não é complementar",
        faz: "P(A) + P(B) = 1 não garante que B seja o complementar de A. Eles podem ter resultados em comum e deixar outros de fora.",
        pista: "Dado: A = {1, 2, 3} e B = {3, 4, 5}. 1/2 + 1/2 = 1, mas os dois têm o 3 e nenhum tem o 6.",
      },
      {
        termo: "Valores de uma mesma medida",
        faz: "Resultados diferentes de uma mesma observação são excludentes: um dado não sai 2 e 5 no mesmo lance; uma pessoa não nasce em dois meses.",
        pista: "Por isso “sair 2 ou 5” = 1/6 + 1/6 = 1/3.",
      },
      {
        termo: "Só A",
        faz: "Acontece A, mas não B: P(A) − P(A ∩ B). Também chamado diferença A − B.",
        pista: "40% têm carro, 30% têm moto e 15% têm os dois ⇒ só carro = 40 − 15 = 25%.",
      },
      {
        termo: "Decompor a união",
        faz: "P(A ∪ B) = P(só A) + P(A ∩ B) + P(só B). As três partes não se cruzam, então se somam.",
        pista: "No exemplo acima: 25 + 15 + 15 = 55% = 40 + 30 − 15.",
      },
      {
        parte: "8. União de três eventos",
        termo: "União de três eventos",
        faz: "P(A ∪ B ∪ C) = P(A) + P(B) + P(C) − P(A ∩ B) − P(A ∩ C) − P(B ∩ C) + P(A ∩ B ∩ C).",
        pista: "Complementar da união = interseção dos complementares; complementar da interseção = união dos complementares.",
      },
      {
        termo: "Por que o centro volta",
        faz: "Na soma dos três eventos, quem está nos três entra 3 vezes. Ao tirar as três interseções duplas, sai 3 vezes. Então o centro é somado de volta uma vez.",
      },
      {
        termo: "Diagrama de dentro para fora",
        faz: "Preencha o diagrama de Venn começando pelo centro (os três), depois as partes de dois (interseção dupla − centro) e, por fim, as partes de um só (evento − o que já está dentro dele).",
        pista: "Começar de fora conta gente em dobro.",
      },
      {
        termo: "Achar o centro",
        faz: "Se todos estão em pelo menos um evento, a união é 100%. Coloque os dados na fórmula e isole o centro.",
        pista: "A = 45%, B = 40%, C = 35%; A∩B = 10%, A∩C = 8%, B∩C = 7%: 45 + 40 + 35 − 10 − 8 − 7 + x = 100 ⇒ x = 5%.",
      },
      {
        termo: "Exatamente um",
        faz: "Soma das partes “só A”, “só B” e “só C”.",
        pista: "No exemplo: só A = 45 − 10 − 8 + 5 = 32; só B = 40 − 10 − 7 + 5 = 28; só C = 35 − 8 − 7 + 5 = 25 ⇒ 85%.",
      },
      {
        termo: "Exatamente dois",
        faz: "Soma das interseções duplas, cada uma menos o centro.",
        pista: "(10 − 5) + (8 − 5) + (7 − 5) = 10%. Confere: 85 + 10 + 5 = 100.",
      },
      {
        termo: "Pelo menos dois",
        faz: "Exatamente dois + os três juntos.",
        pista: "10 + 5 = 15%.",
      },
      {
        termo: "Nenhum dos três",
        faz: "1 − P(A ∪ B ∪ C).",
        pista: "Se a união deu 80%, nenhum = 20%.",
      },
      {
        parte: "9. Complementar e Leis de De Morgan",
        termo: "Complementar",
        faz: "P(não A) = 1 − P(A).",
        pista: "“Pelo menos um” costuma sair por 1 − P(nenhum).",
      },
      {
        termo: "Contagem do complementar",
        faz: "n(A) + n(Ā) = n(U). Às vezes é mais rápido contar o que não serve e tirar do total.",
        pista: "Urna com 6 vermelhas, 9 verdes e 5 azuis: não verde = 1 − 9/20 = 11/20.",
      },
      {
        termo: "Quando usar o complementar",
        faz: "“Pelo menos um”, “no mínimo um”, “algum” e “não” costumam indicar o caminho do contrário: o lado oposto tem menos casos para contar.",
      },
      {
        termo: "Nem A nem B",
        faz: "Nenhum dos dois = complementar da união: 1 − P(A ∪ B).",
        pista: "P(A) = 0,5, P(B) = 0,3 e P(A ∩ B) = 0,2 ⇒ união = 0,6 ⇒ nem um nem outro = 0,4.",
      },
      {
        termo: "Não ambos",
        faz: "Os dois não acontecem juntos = complementar da interseção: 1 − P(A ∩ B). Inclui “só A”, “só B” e “nenhum”.",
        pista: "Os dois juntos com 0,15 ⇒ não ambos = 0,85.",
      },
      {
        termo: "Leis de De Morgan",
        faz: "Não (A ou B) = (não A) e (não B). Não (A e B) = (não A) ou (não B).",
        pista: "Em símbolos: complementar de A ∪ B = Ā ∩ B̄; complementar de A ∩ B = Ā ∪ B̄.",
      },
      {
        termo: "De Morgan com três eventos",
        faz: "Nenhum dos três = (não A) e (não B) e (não C) = 1 − P(A ∪ B ∪ C). Nem todos os três = 1 − P(A ∩ B ∩ C).",
      },
      {
        termo: "Negação de “todos”",
        faz: "O contrário de “todos acontecem” é “pelo menos um não acontece”. O contrário de “nenhum acontece” é “pelo menos um acontece”.",
        pista: "Mesma regra da negação na lógica.",
      },
      {
        termo: "Complementar no condicional",
        faz: "Dentro da mesma condição, os contrários somam 1: P(não A | B) = 1 − P(A | B).",
        pista: "Se 80% dos que estudaram passam, 20% dos que estudaram não passam. Trocar a condição é outra conta: P(A | não B) não sai daí.",
      },
      {
        termo: "Partição do espaço",
        faz: "Eventos que não se cruzam e juntos cobrem tudo. As chances somam 1, então a que falta sai pela diferença.",
        pista: "Três tipos A, B e C formam partição: P(A) = 0,5 e P(B) = 0,3 ⇒ P(C) = 0,2.",
      },
      {
        parte: "10. Axiomas e propriedades",
        termo: "Axiomas da probabilidade",
        faz: "Três regras de base: 1) P(A) ≥ 0; 2) P(U) = 1; 3) se A e B são excludentes, P(A ∪ B) = P(A) + P(B).",
        pista: "Tudo o mais (complementar, união, faixa de 0 a 1) sai dessas três.",
      },
      {
        termo: "Probabilidade do vazio",
        faz: "P(∅) = 0. O vazio é o complementar do espaço todo: 1 − 1 = 0.",
      },
      {
        termo: "Evento contido em outro",
        faz: "Se A ⊂ B (todo resultado de A está em B), então P(A) ≤ P(B), A ∪ B = B e A ∩ B = A.",
        pista: "“Sair 6” está contido em “sair par”: 1/6 ≤ 1/2.",
      },
      {
        termo: "Diferença com evento contido",
        faz: "Se A ⊂ B: P(B − A) = P(B) − P(A).",
        pista: "P(A) = 0,25 e P(B) = 0,6, com A dentro de B ⇒ B sem A = 0,35.",
      },
      {
        termo: "Interseção máxima",
        faz: "P(A ∩ B) nunca passa da menor das duas chances.",
        pista: "P(A) = 0,3 e P(B) = 0,8 ⇒ P(A ∩ B) ≤ 0,3.",
      },
      {
        termo: "Interseção mínima",
        faz: "Se P(A) + P(B) passa de 1, os eventos com certeza têm parte em comum: P(A ∩ B) ≥ P(A) + P(B) − 1.",
        pista: "P(A) = 0,7 e P(B) = 0,5 ⇒ os dois juntos têm pelo menos 0,2.",
      },
      {
        termo: "União maior que cada um",
        faz: "P(A ∪ B) é maior ou igual a P(A) e a P(B). A interseção é menor ou igual a cada um.",
      },
      {
        termo: "Soma só para excludentes",
        faz: "Somar P(A) + P(B) direto só vale quando não há interseção. Em eventos quaisquer, a soma conta em dobro quem está nos dois.",
        pista: "Pegadinha comum: item que soma chances de eventos que podem ocorrer juntos.",
      },
      {
        parte: "11. Probabilidade condicional",
        termo: "Condicional",
        faz: "P(B dado A) = P(A e B) ÷ P(A). O “dado que” reduz o universo.",
        pista: "Notação: P(B | A), lida “probabilidade de B dado A”.",
      },
      {
        termo: "Condicional por contagem",
        faz: "Com resultados de mesma chance: P(A | B) = n(A ∩ B) ÷ n(B). O total passa a ser só quem está em B.",
      },
      {
        termo: "Ordem da condição",
        faz: "P(A | B) e P(B | A) têm o mesmo numerador e denominadores diferentes.",
        pista: "Homens: 5 fumantes e 7 não; mulheres: 17 fumantes e 16 não. P(homem | fumante) = 5/22; P(fumante | homem) = 5/12.",
      },
      {
        termo: "Sabendo que não é X",
        faz: "Tire X do total e conte só o que sobrou.",
        pista: "Urna com 4 azuis, 3 verdes e 5 brancas. Sabendo que não saiu branca: P(azul) = 4/7.",
      },
      {
        termo: "Condicional no dado",
        faz: "Sabendo que saiu par ({2, 4, 6}), a chance de ser maior que 3 é 2/3: dos três pares, só 4 e 6 servem.",
        pista: "Sem a informação, seria 3/6 = 1/2. A informação mudou a chance.",
      },
      {
        termo: "Tabela com 100 pessoas",
        faz: "Se a questão dá porcentagens, imagine 100 (ou 1.000) pessoas e monte a tabela com quantidades.",
        pista: "60% são mulheres e 25% do total são mulheres acima de 40 anos. Sorteada uma mulher: 25/60 = 5/12 de ter mais de 40.",
      },
      {
        termo: "A priori e a posteriori",
        faz: "A priori: chance antes da informação. A posteriori: chance depois de saber que algo aconteceu (é a condicional).",
        pista: "Dado: “sair 6” tem 1/6 a priori; sabendo que saiu par, passa a 1/3.",
      },
      {
        termo: "Pedido dentro da condição",
        faz: "Se o evento pedido está todo dentro do conhecido (X ⊂ H): P(X | H) = P(X) ÷ P(H) = n(X) ÷ n(H).",
        pista: "Sair 6 sabendo que saiu par: 1 ÷ 3 = 1/3.",
      },
      {
        termo: "Condição dentro do pedido",
        faz: "Se o conhecido está todo dentro do pedido (H ⊂ X), a condicional é 1.",
        pista: "Sabendo que saiu 4, a chance de ter saído par é 1.",
      },
      {
        termo: "Condicional de excludentes",
        faz: "Se A e B não acontecem juntos, saber de um zera o outro: P(A | B) = P(B | A) = 0.",
      },
      {
        termo: "Razão das condicionais",
        faz: "As duas condicionais têm o mesmo numerador P(A ∩ B). Por isso P(A | B) ÷ P(B | A) = P(A) ÷ P(B).",
        pista: "P(A) = 0,4 e P(B) = 0,2 ⇒ P(A | B) é o dobro de P(B | A).",
      },
      {
        termo: "Etapas eliminatórias",
        faz: "Em seleção por etapas, a chance de passar numa etapa, sabendo que passou na anterior, usa como total só quem chegou a ela.",
        pista: "De 1.000 candidatos, 400 passam na 1ª fase e 100 na 2ª. Sabendo que passou na 1ª: 100/400 = 1/4 de passar na 2ª.",
      },
      {
        parte: "12. Teorema da multiplicação",
        termo: "Multiplicação",
        faz: "P(A e B) = P(A) · P(B dado A).",
        pista: "Vem da condicional: é só passar P(A) para o outro lado.",
      },
      {
        termo: "Começar por qualquer um",
        faz: "Vale também ao contrário: P(A ∩ B) = P(B) · P(A | B). Use o lado que a questão deu.",
      },
      {
        termo: "Multiplicação com três eventos",
        faz: "P(A ∩ B ∩ C) = P(A) · P(B | A) · P(C | A ∩ B). Cada fator já sabe o que aconteceu antes.",
      },
      {
        termo: "Sem reposição",
        faz: "O que foi tirado não volta: o total e a quantidade do tipo mudam a cada retirada.",
        pista: "4 vermelhas e 8 brancas, duas vermelhas seguidas: 4/12 · 3/11 = 1/11.",
      },
      {
        termo: "Com reposição",
        faz: "O que foi tirado volta: as chances se repetem iguais a cada retirada.",
        pista: "Mesma urna: 4/12 · 4/12 = 1/9.",
      },
      {
        termo: "Qualquer ordem",
        faz: "Se a ordem não importa, calcule cada ordem possível e some.",
        pista: "5 brancas e 3 pretas, tirar 2, uma de cada cor: BP = 5/8 · 3/7 = 15/56; PB = 3/8 · 5/7 = 15/56 ⇒ 30/56 = 15/28.",
      },
      {
        termo: "Multiplicação com a união",
        faz: "Ache P(A ∩ B) pela multiplicação e use na fórmula da união.",
        pista: "P(A) = 0,5, P(B | A) = 0,5 e P(B) = 0,5 ⇒ P(A ∩ B) = 0,25 ⇒ P(A ∪ B) = 0,5 + 0,5 − 0,25 = 0,75.",
      },
      {
        termo: "Máquina reserva",
        faz: "Se o principal falha, o reserva entra: P(funcionar) = P(principal ok) + P(principal falha) · P(reserva ok).",
        pista: "Cada um funciona com 90%: 0,9 + 0,1 · 0,9 = 0,99 = 99%.",
      },
      {
        termo: "Acertar por acaso",
        faz: "Acerto no chute = não saber × acertar o chute.",
        pista: "Sabe 60% das questões e chuta entre 5 opções no resto: 0,4 · 1/5 = 0,08.",
      },
      {
        termo: "Árvore de probabilidades",
        faz: "Cada galho leva a chance daquele passo. Multiplique ao longo do caminho; some os caminhos que levam ao pedido.",
      },
      {
        termo: "Urnas em cadeia",
        faz: "Uma bola passa de uma urna para outra e depois se tira da segunda. Abra os caminhos da primeira tirada.",
        pista: "Urna 1: 2 brancas e 3 pretas; urna 2: 4 brancas e 1 preta. Passa uma da 1 para a 2: branca na 2 = 2/5 · 5/6 + 3/5 · 4/6 = 22/30 = 11/15.",
      },
      {
        termo: "Itens certos nas primeiras posições",
        faz: "Chance de dois itens específicos ocuparem as duas primeiras posições de uma ordem sorteada: 2/n · 1/(n − 1).",
        pista: "6 fichas: 2/6 · 1/5 = 1/15.",
      },
      {
        parte: "13. Independência",
        termo: "Independentes",
        faz: "Um não muda a chance do outro: P(A e B) = P(A) · P(B).",
        pista: "Casos típicos: lances de moeda ou dado e sorteios com reposição.",
      },
      {
        termo: "Definição de independência",
        faz: "A é independente de B quando P(A | B) = P(A): saber de B não muda a chance de A.",
      },
      {
        termo: "Teste pelo produto",
        faz: "Para checar, calcule P(A) · P(B) e compare com P(A ∩ B). Igual ⇒ independentes; diferente ⇒ dependentes.",
        pista: "Dado: A = par (1/2) e B = {1, 2} (1/3). A ∩ B = {2} = 1/6 = 1/2 · 1/3 ⇒ independentes.",
      },
      {
        termo: "Vale nos dois sentidos",
        faz: "Se A é independente de B, B também é independente de A.",
      },
      {
        termo: "Complementares de independentes",
        faz: "Se A e B são independentes, também são: A e não B; não A e B; não A e não B.",
      },
      {
        termo: "Independência não passa adiante",
        faz: "A independente de B e B independente de C não garante que A seja independente de C.",
        pista: "Se C for o próprio A, A e C são totalmente ligados.",
      },
      {
        termo: "Três eventos independentes",
        faz: "Precisa valer par a par (A e B, A e C, B e C) e também P(A ∩ B ∩ C) = P(A) · P(B) · P(C). Só o produto dos três não basta; só par a par também não.",
      },
      {
        termo: "Repetições independentes",
        faz: "Lances repetidos de moeda ou dado e sorteios com reposição são independentes. Sem reposição, as retiradas dependem umas das outras.",
      },
      {
        termo: "Excludentes não são independentes",
        faz: "Se A e B têm chance maior que 0 e não acontecem juntos, saber de um zera o outro: são dependentes.",
        pista: "P(A ∩ B) = 0, mas P(A) · P(B) > 0.",
      },
      {
        termo: "Contido não é independente",
        faz: "Se A está dentro de B, com P(A) > 0 e P(B) < 1, saber de B aumenta a chance de A: são dependentes.",
      },
      {
        termo: "Evento certo ou impossível",
        faz: "Evento com chance 0 ou 1 é independente de qualquer outro.",
      },
      {
        termo: "Produto de independentes",
        faz: "Os dois acontecem = multiplicar as chances.",
        pista: "Um atirador acerta com 0,3 e outro com 0,6, sem um influenciar o outro: os dois acertam = 0,3 · 0,6 = 0,18.",
      },
      {
        parte: "14. Pelo menos um e repetições",
        termo: "Pelo menos um",
        faz: "P(pelo menos um) = 1 − P(nenhum). Calcule a chance de todos falharem e tire de 1.",
        pista: "Atiradores acima: nenhum acerta = 0,7 · 0,4 = 0,28 ⇒ pelo menos um = 0,72.",
      },
      {
        termo: "Repetir n vezes",
        faz: "Com chance p em cada tentativa independente: todas dão certo = pⁿ; nenhuma dá certo = (1 − p)ⁿ; pelo menos uma dá certo = 1 − (1 − p)ⁿ.",
        pista: "Moeda 4 vezes, pelo menos uma cara: 1 − (1/2)⁴ = 15/16.",
      },
      {
        termo: "Chutar todas",
        faz: "Acertar todas no chute = (1 ÷ número de opções) elevado ao número de questões.",
        pista: "3 questões de 5 opções: (1/5)³ = 1/125.",
      },
      {
        termo: "Primeiro sucesso na tentativa k",
        faz: "Falha nas k − 1 primeiras e acerta na k-ésima: (1 − p)^(k − 1) · p.",
        pista: "p = 0,3, sucesso só na 3ª: 0,7 · 0,7 · 0,3 = 0,147.",
      },
      {
        termo: "Doses sucessivas",
        faz: "Se cada etapa resolve uma fração do que ainda falta, o que sobra vai sendo multiplicado.",
        pista: "Cada dose cura 1/3 dos que ainda estão doentes. Depois de 2 doses: doentes = (2/3)² = 4/9 ⇒ curados = 5/9.",
      },
      {
        termo: "Menor número de tentativas",
        faz: "Para passar de uma chance mínima, teste n = 1, 2, 3… em 1 − (1 − p)ⁿ até passar.",
        pista: "p = 0,5 e meta acima de 90%: n = 3 dá 87,5%; n = 4 dá 93,75% ⇒ mínimo 4.",
      },
      {
        termo: "Dois tentam resolver",
        faz: "Problema resolvido = pelo menos um resolve = 1 − (os dois falham).",
        pista: "Um resolve com 1/2, outro com 2/5: 1 − 1/2 · 3/5 = 7/10.",
      },
      {
        termo: "Mais de um no mesmo dia",
        faz: "Calcule todos em dias diferentes e tire de 1.",
        pista: "3 pessoas, dias da semana: diferentes = 7 · 6 · 5 ÷ 7³ = 30/49 ⇒ pelo menos duas no mesmo dia = 19/49.",
      },
      {
        termo: "Exatamente k sucessos",
        faz: "Em n tentativas independentes com chance p: C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. O C(n, k) conta em quais tentativas os sucessos caem.",
        pista: "Moeda 3 vezes, exatamente 2 caras: C(3,2) · (1/2)² · (1/2) = 3/8.",
      },
      {
        termo: "Pelo menos dois sucessos",
        faz: "1 − P(nenhum) − P(exatamente um).",
        pista: "Moeda 3 vezes: 1 − 1/8 − 3/8 = 4/8 = 1/2.",
      },
      {
        parte: "15. Probabilidade total",
        termo: "Caminhos de um evento",
        faz: "Quando o resultado pode vir de vários grupos (máquinas, urnas, turmas), a chance total é a soma das chances de cada caminho.",
      },
      {
        termo: "Fórmula da probabilidade total",
        faz: "P(B) = P(G₁) · P(B | G₁) + P(G₂) · P(B | G₂) + … Os grupos G formam uma partição: não se cruzam e cobrem tudo.",
      },
      {
        termo: "Dois grupos",
        faz: "P(B) = P(A) · P(B | A) + P(não A) · P(B | não A).",
      },
      {
        termo: "Máquinas e defeitos",
        faz: "Cada máquina é um caminho: (fatia da produção) × (taxa de defeito dela). Some tudo.",
        pista: "Máquinas fazem 60%, 25% e 15% das peças, com defeito em 1%, 4% e 6%: 0,006 + 0,010 + 0,009 = 0,025 = 2,5%.",
      },
      {
        termo: "Árvore da probabilidade total",
        faz: "1º galho: o grupo. 2º galho: o resultado dentro do grupo. Multiplique no galho e some os galhos do resultado pedido.",
      },
      {
        termo: "Grupo escolhido ao acaso",
        faz: "Se k grupos são escolhidos com a mesma chance, cada um vale 1/k.",
        pista: "Escolhe-se uma de 2 urnas: 1ª com 3 brancas e 2 pretas; 2ª com 1 branca e 4 pretas. P(branca) = 1/2 · 3/5 + 1/2 · 1/5 = 2/5.",
      },
      {
        termo: "Complemento dentro do grupo",
        faz: "Se a questão dá a taxa de defeito de um grupo, a de peça boa no mesmo grupo é 1 menos ela.",
        pista: "Defeito de 4% na máquina ⇒ peça boa em 96% nessa máquina.",
      },
      {
        termo: "Etapas dentro do grupo",
        faz: "Se dentro do grupo há mais de uma retirada, multiplique as etapas antes de somar os grupos.",
        pista: "Urna escolhida ao acaso e duas bolas tiradas dela: cada caminho = 1/2 · (1ª tirada) · (2ª tirada).",
      },
      {
        termo: "Casos hipotéticos",
        faz: "Troque porcentagens por 100 ou 1.000 casos: as contas viram quantidades e ficam mais fáceis.",
        pista: "1.000 peças: 600 da 1ª máquina ⇒ 6 com defeito; 250 da 2ª ⇒ 10; 150 da 3ª ⇒ 9. Total: 25 em 1.000 = 2,5%.",
      },
      {
        parte: "16. Teorema de Bayes",
        termo: "Teorema de Bayes",
        faz: "Inverte a condição: parte do resultado e volta à causa.",
        pista: "Calcule cada caminho. Depois, divida o caminho pedido pela soma de todos.",
      },
      {
        termo: "Fórmula de Bayes",
        faz: "P(Gᵢ | B) = P(Gᵢ) · P(B | Gᵢ) ÷ P(B). O P(B) de baixo é a probabilidade total.",
      },
      {
        termo: "Como reconhecer Bayes",
        faz: "A questão dá a chance do efeito em cada grupo e pergunta de qual grupo veio, já sabendo do efeito.",
        pista: "“Sorteada uma peça com defeito, qual a chance de ter vindo da máquina 2?”",
      },
      {
        termo: "Máquina de origem",
        faz: "Caminho pedido ÷ total dos caminhos que dão o efeito.",
        pista: "Com os dados das máquinas: 0,010 ÷ 0,025 = 40% de ter vindo da 2ª.",
      },
      {
        termo: "Teste de doença",
        faz: "Positivo pode ser verdadeiro (doente) ou falso (sadio). Doente dado positivo = positivos verdadeiros ÷ todos os positivos.",
        pista: "10% doentes; teste positivo em 90% dos doentes e em 20% dos sadios: 0,09 ÷ (0,09 + 0,18) = 1/3.",
      },
      {
        termo: "Peso do falso positivo",
        faz: "Quando a doença é rara, os sadios são muitos, e até uma taxa pequena de falso positivo gera muitos positivos. Por isso um positivo pode ter chance baixa de ser doença.",
      },
      {
        termo: "Previsão do tempo",
        faz: "Mesma lógica: chuva dada a previsão de chuva = dias chuvosos com essa previsão ÷ todos os dias com essa previsão.",
        pista: "Chove em 40% dos dias; a previsão diz chuva em 90% dos dias chuvosos e em 30% dos secos: 0,36 ÷ (0,36 + 0,18) = 2/3.",
      },
      {
        termo: "Caminho com zero",
        faz: "Se um grupo nunca produz o efeito, ele sai da soma, e a chance de o efeito ter vindo dele é 0.",
        pista: "A urna 3 só tem bolas pretas; saiu branca ⇒ não veio da urna 3.",
      },
      {
        termo: "Chance atualizada",
        faz: "Bayes troca a chance a priori do grupo pela chance a posteriori, depois da informação.",
        pista: "Máquina 2: 25% antes; sabendo que a peça tem defeito, 40%.",
      },
      {
        parte: "17. Leituras de prova",
        termo: "Palavras-chave",
        faz: "“E” = interseção (multiplica, se independentes). “OU” = união (soma e tira a interseção). “Dado que”, “sabendo que”, “se” = condicional. “Pelo menos um” = 1 − nenhum. “Nem… nem” = complementar da união. “Não ambos” = complementar da interseção.",
      },
      {
        termo: "Exatamente, pelo menos, no máximo",
        faz: "“Exatamente 2” = só 2. “Pelo menos 2” = 2 ou mais. “No máximo 2” = 0, 1 ou 2. “Até 2” = no máximo 2, e não “exatamente 2”.",
      },
      {
        termo: "Retirada simultânea",
        faz: "Tirar “ao mesmo tempo” ou “de uma vez” equivale a tirar sem reposição. Conte com combinação ou multiplique sem repor.",
      },
      {
        termo: "Com ou sem reposição",
        faz: "Com reposição: chances iguais em toda retirada (independentes). Sem reposição: o total diminui e as chances mudam (dependentes).",
      },
      {
        termo: "Ao acaso",
        faz: "“Ao acaso”, “aleatoriamente” e “sorteado” ⇒ todos com a mesma chance, salvo se a questão disser outra coisa.",
      },
      {
        termo: "Comparar chances",
        faz: "Para comparar, passe para decimal ou para o mesmo denominador.",
        pista: "3/8 = 0,375 e 2/5 = 0,4 ⇒ 2/5 é maior.",
      },
      {
        termo: "Conferência do resultado",
        faz: "Probabilidade negativa ou acima de 1 = conta errada. As chances de uma partição somam 1.",
      },
      {
        termo: "Independentes × excludentes",
        faz: "Independentes: podem ocorrer juntos e P(A ∩ B) = P(A) · P(B). Excludentes: não ocorrem juntos e P(A ∩ B) = 0. Com chances maiores que 0, nunca são as duas coisas ao mesmo tempo.",
      },
      {
        termo: "Vezes mais provável",
        faz: "“A é x vezes mais provável que B” ⇒ P(A) ÷ P(B) = x.",
        pista: "3/10 contra 1/5: 0,3 ÷ 0,2 = 1,5 vez.",
      },
      {
        termo: "Desenhar antes de contar",
        faz: "Diagrama de Venn para união e interseção; árvore para etapas, urnas e Bayes; tabela para dois critérios ao mesmo tempo.",
      },
    ],
    cuidado:
      "P(A dado B) e P(B dado A) são diferentes. Veja qual informação a questão já deu como certa. Também não confunda excludentes (não ocorrem juntos) com independentes (um não muda a chance do outro), e só some chances direto quando os eventos forem excludentes.",
  },
  questoes: [
    {
      topico: "Probabilidade clássica",
      subassunto: "Soma de dois dados",
      dificuldade: 4,
      raciocinio: "Contar os pares entre os 36 possíveis.",
      enunciado: "Dois dados comuns são lançados. A probabilidade de a soma ser 7 ou 11 é",
      alternativas: ["1/6", "1/18", "2/11", "1/108", "2/9"],
      correta: 4,
      explicacao: "Soma 7: 6 pares. Soma 11: 2 pares. Total: 8 ÷ 36 = 2/9.",
      explicacaoErradas:
        "“1/6” conta só a soma 7, e “1/18”, só a soma 11. “2/11” trata as 11 somas como igualmente prováveis. “1/108” multiplica as duas chances, em vez de somar.",
      pegadinha: "Achar que as somas têm a mesma chance. Há 36 pares, e não 11 resultados.",
      conhecimento: "Eventos que não ocorrem juntos: some as probabilidades.",
    },
    {
      topico: "União de eventos",
      subassunto: "Nenhum dos dois",
      dificuldade: 5,
      raciocinio: "Achar a união e tirar do total.",
      enunciado:
        "Em 200 veículos, 60 têm a infração A, 50 têm a infração B e 20 têm as duas. Sorteado um veículo, a probabilidade de ele não ter nenhuma das duas é",
      alternativas: ["45%", "35%", "55%", "10%", "90%"],
      correta: 2,
      explicacao: "União: 60 + 50 − 20 = 90. Sem nenhuma: 110. 110 ÷ 200 = 55%.",
      explicacaoErradas:
        "“45%” é ter pelo menos uma. “35%” é ter exatamente uma. “10%” é ter as duas. “90%” é não ter as duas ao mesmo tempo.",
      pegadinha: "Somar 60 e 50 sem tirar os 20. Eles foram contados duas vezes.",
      conhecimento: "P(nenhum) = 1 − P(A ou B).",
    },
    {
      topico: "Probabilidade condicional",
      subassunto: "Universo reduzido",
      dificuldade: 5,
      raciocinio: "O sorteio é só entre os testes positivos.",
      enunciado:
        "Em uma blitz, 400 condutores de carro e 100 de moto fizeram o teste. Deram positivo 60 de carro e 10 de moto. Sorteado um teste positivo, a probabilidade de ser de condutor de carro é",
      alternativas: ["3/20", "6/7", "3/25", "4/5", "7/50"],
      correta: 1,
      explicacao: "Há 70 testes positivos, e 60 são de carro. 60 ÷ 70 = 6/7.",
      explicacaoErradas:
        "“3/20” inverte a condição: 60 ÷ 400. “3/25” divide 60 pelo total de 500. “4/5” é a proporção de condutores de carro. “7/50” é a chance de um teste ser positivo.",
      pegadinha: "Dividir pelo total. O “dado que” reduz o universo a 70.",
      conhecimento: "P(B dado A) = P(A e B) ÷ P(A).",
    },
    {
      topico: "Eventos independentes",
      subassunto: "Pelo menos um",
      dificuldade: 5,
      raciocinio: "Calcular a chance de nenhum detectar e tirar de 1.",
      enunciado:
        "Três radares independentes detectam um veículo com probabilidades de 90%, 80% e 50%. A probabilidade de pelo menos um detectar é",
      alternativas: ["0,36", "0,73", "0,01", "0,99", "0,14"],
      correta: 3,
      explicacao: "Nenhum detecta: 0,1 · 0,2 · 0,5 = 0,01. Pelo menos um: 1 − 0,01 = 0,99.",
      explicacaoErradas:
        "“0,36” é os três detectarem. “0,73” é a média das chances. “0,01” é nenhum detectar. “0,14” é exatamente um detectar.",
      pegadinha: "Multiplicar as chances de detectar. Isso dá os três juntos.",
      conhecimento: "P(pelo menos um) = 1 − P(nenhum).",
    },
    {
      topico: "Probabilidade sem reposição",
      subassunto: "Um de cada tipo",
      dificuldade: 5,
      raciocinio: "Contar os pares com um bom e um defeituoso entre todos os pares.",
      enunciado:
        "Uma caixa tem 5 etilômetros bons e 3 defeituosos. Retiram-se 2, sem reposição. A probabilidade de sair um de cada tipo é",
      alternativas: ["15/28", "15/56", "15/32", "3/28", "5/14"],
      correta: 0,
      explicacao: "Pares possíveis: C(8, 2) = 28. Pares com um de cada: 5 · 3 = 15. Resposta: 15/28.",
      explicacaoErradas:
        "“15/56” considera só uma ordem. “15/32” supõe reposição. “3/28” é sair dois defeituosos, e “5/14”, dois bons.",
      pegadinha: "Considerar só uma ordem. O bom pode sair primeiro ou depois.",
      conhecimento: "Sem reposição, o total diminui a cada retirada.",
    },
    {
      topico: "Teorema de Bayes",
      subassunto: "Da consequência à causa",
      dificuldade: 5,
      raciocinio: "Calcular os dois caminhos até o erro e dividir o de B pela soma.",
      enunciado:
        "O posto A faz 60% dos registros, com 2% de erro. O posto B faz 40%, com 5% de erro. Sorteado um registro com erro, a probabilidade de ele ser do posto B é",
      alternativas: ["40%", "3,2%", "5%", "37,5%", "62,5%"],
      correta: 4,
      explicacao: "Caminho A: 0,6 · 0,02 = 0,012. Caminho B: 0,4 · 0,05 = 0,02. 0,02 ÷ 0,032 = 62,5%.",
      explicacaoErradas:
        "“40%” é a chance antes de saber do erro. “3,2%” é a chance total de erro. “5%” é a taxa de erro de B. “37,5%” é a chance de o erro ser do posto A.",
      pegadinha: "Usar os 40%. A informação do erro muda a chance.",
      conhecimento: "Bayes = caminho pedido ÷ soma dos caminhos.",
    },
  ],
};

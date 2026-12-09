import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-24",
  resumo: {
    ideia:
      "Análise combinatória conta possibilidades sem listar uma por uma. A pergunta chave é: a ordem muda o resultado? São 17 blocos: princípio multiplicativo (E); princípio aditivo (OU); casa dos pombos e torneios; fatorial; permutação simples; permutação com restrições; permutação com repetição; permutação circular; ordem fixa e permutação caótica; arranjo; combinação simples; combinação em casos de prova; números binomiais e Triângulo de Pascal; combinação completa e soluções inteiras; partições em grupos; lemas de Kaplansky; leituras de prova.",
    itens: [
      {
        parte: "1. Princípio multiplicativo (E)",
        termo: "Contar sem listar",
        faz: "Análise combinatória descobre de quantas maneiras algo pode acontecer sem escrever todas as maneiras. Ela usa dois princípios (E e OU) e algumas fórmulas.",
        pista: "Perguntas de toda questão: uso todos os elementos ou só parte? A ordem muda o resultado? Pode repetir?",
      },
      {
        termo: "Princípio multiplicativo",
        faz: "Etapas que acontecem juntas (E): multiplique.",
        pista: "Uma roupa com 4 camisas E 3 calças: 4 · 3 = 12 combinações.",
      },
      {
        termo: "Etapas em sequência",
        faz: "Se a tarefa tem várias etapas e cada etapa tem certo número de opções, o total é o produto das opções de todas as etapas. Vale para 2, 3 ou mais etapas.",
        pista: "Placa com 2 letras e 3 algarismos, tudo podendo repetir: 26 · 26 · 10 · 10 · 10 = 676.000.",
      },
      {
        termo: "Opções que diminuem",
        faz: "Quando não pode repetir, cada etapa tem uma opção a menos do que a anterior, porque um elemento já foi usado.",
        pista: "Senha de 3 letras distintas escolhidas entre A, B, C, D e E: 5 · 4 · 3 = 60.",
      },
      {
        termo: "Começar pela restrição",
        faz: "Preencha primeiro a etapa que tem regra especial (não começa com zero, tem de ser par, vogal no início). Depois preencha as etapas livres. Se a regra cria dúvida, separe em casos.",
        pista: "Números de 3 algarismos distintos e pares. Terminados em 0: 9 · 8 = 72. Terminados em 2, 4, 6 ou 8: 4 · 8 · 8 = 256 (o primeiro não pode ser 0 nem o último). Total: 328.",
      },
      {
        termo: "Somar dentro, multiplicar entre",
        faz: "Dentro de uma mesma categoria, as opções se somam. Entre categorias diferentes, que acontecem juntas, as opções se multiplicam.",
        pista: "Lanche = 1 comida E 1 bebida. Comidas: 3 salgados + 2 doces = 5. Bebidas: 4 sucos. Lanches: 5 · 4 = 20.",
      },
      {
        termo: "Ida e volta",
        faz: "Multiplique as opções da ida pelas da volta. Se a volta não pode repetir a estrada usada na ida, cada trecho da volta perde uma opção.",
        pista: "De A até B: 3 estradas; de B até C: 2. Ida: 3 · 2 = 6. Volta sem repetir estrada: 1 · 2 = 2. Ida e volta: 6 · 2 = 12.",
      },
      {
        termo: "Comparar dois formatos",
        faz: "Para saber quanto um formato aumenta o total, divida um total pelo outro. Os fatores iguais se cancelam e sobra só o que mudou.",
        pista: "Trocar 2 algarismos (10 opções cada) por 2 letras (26 opções cada) multiplica o total por (26 ÷ 10)² = 6,76: aumento de 576%.",
      },
      {
        termo: "Cores com vizinhos diferentes",
        faz: "Ao pintar partes vizinhas com cores diferentes, comece pela parte que tem mais vizinhos. Cada parte seguinte perde as cores dos vizinhos já pintados.",
        pista: "Faixa com 4 listras em fila, 5 cores, listras vizinhas diferentes: 5 · 4 · 4 · 4 = 320.",
      },
      {
        parte: "2. Princípio aditivo (OU)",
        termo: "Princípio aditivo",
        faz: "Casos separados (OU): some.",
        pista: "Ir de A até C por 3 caminhos diretos OU passando por B (2 · 4 = 8 caminhos): 3 + 8 = 11.",
      },
      {
        termo: "Casos que não se misturam",
        faz: "Só se soma quando os casos não têm nada em comum (são excludentes). Se um mesmo resultado cabe em dois casos, a soma conta ele duas vezes.",
      },
      {
        termo: "Casos com multiplicação dentro",
        faz: "É comum separar em casos (OU) e, dentro de cada caso, multiplicar as etapas (E). No fim, some os casos.",
        pista: "Pares de livros de matérias diferentes, com 3 de física, 4 de química e 2 de biologia: 3 · 4 + 3 · 2 + 4 · 2 = 12 + 6 + 8 = 26.",
      },
      {
        termo: "Um ou outro, não ambos",
        faz: "Se só um de dois elementos pode estar presente, conte o caso com o primeiro sem o segundo e some com o caso com o segundo sem o primeiro.",
        pista: "Comissão de 3 entre 7 pessoas com [nome 1] ou [nome 2], mas não os dois. [nome 1] entra e [nome 2] fica fora: C(5, 2) = 10. O contrário: mais 10. Total: 20.",
      },
      {
        termo: "Casos com parte em comum",
        faz: "Se os casos se sobrepõem, some e tire o que foi contado duas vezes: n(A ou B) = n(A) + n(B) − n(A e B).",
        pista: "De 1 a 30, múltiplos de 2 ou de 3: 15 + 10 − 5 = 20 (os 5 múltiplos de 6 estavam nos dois).",
      },
      {
        termo: "Palavras E e OU",
        faz: "“E”, “e depois”, “ao mesmo tempo”, “cada um” pedem multiplicação. “Ou”, “ou então”, “um dos casos” pedem soma.",
      },
      {
        parte: "3. Casa dos pombos e torneios",
        termo: "Princípio da casa dos pombos",
        faz: "Pense no pior caso e some 1.",
        pista: "Também chamado princípio das gavetas.",
      },
      {
        termo: "Mais objetos que gavetas",
        faz: "Se há n objetos e m gavetas, com n > m, pelo menos uma gaveta recebe 2 ou mais objetos. Não se sabe qual, mas é certo que existe.",
        pista: "8 pessoas e 7 dias da semana: pelo menos 2 fazem aniversário no mesmo dia da semana neste ano.",
      },
      {
        termo: "Garantir k na mesma gaveta",
        faz: "Para ter certeza de k objetos numa mesma gaveta: m · (k − 1) + 1. É o pior caso (todas as gavetas com k − 1) mais um.",
        pista: "Para garantir 4 pessoas nascidas no mesmo mês: 12 · 3 + 1 = 37 pessoas.",
      },
      {
        termo: "Retirar sem olhar",
        faz: "Em retiradas de bolas, meias ou cartas, imagine o azar máximo: tire o máximo possível sem cumprir o pedido. A retirada seguinte garante.",
        pista: "Caixa com 6 azuis, 5 verdes e 1 branca. Para garantir 3 da mesma cor: no pior caso saem 2 azuis, 2 verdes e a branca (5 bolas). A 6ª garante.",
      },
      {
        termo: "Cor com poucas bolas",
        faz: "Se uma cor tem menos bolas do que o pedido, no pior caso todas as bolas dela saem. Conte todas as cores, até as que têm uma bola só.",
      },
      {
        termo: "Cor certa garantida",
        faz: "Se pedem uma cor específica, o pior caso tira antes todas as bolas das outras cores.",
        pista: "Mesma caixa: para garantir 2 verdes, saem antes 6 azuis e 1 branca (7). Com mais 2 verdes: 9 retiradas.",
      },
      {
        termo: "Jogos em torneio eliminatório",
        faz: "Cada jogo elimina exatamente um time. Para sobrar 1 campeão entre n times, são n − 1 jogos, com ou sem folgas nas rodadas.",
        pista: "Torneio mata-mata com 40 times: 39 jogos.",
      },
      {
        parte: "4. Fatorial",
        termo: "Fatorial",
        faz: "n! = n · (n − 1) · ... · 1. E 0! = 1.",
        pista: "5! = 5 · 4 · 3 · 2 · 1 = 120.",
      },
      {
        termo: "Primeiros fatoriais",
        faz: "0! = 1; 1! = 1; 2! = 2; 3! = 6; 4! = 24; 5! = 120; 6! = 720; 7! = 5.040; 8! = 40.320.",
      },
      {
        termo: "Abrir até onde precisar",
        faz: "n! = n · (n − 1)!. Dá para parar em qualquer ponto e escrever o resto como fatorial.",
        pista: "9! = 9 · 8 · 7!.",
      },
      {
        termo: "Simplificar fatoriais",
        faz: "Numa fração, abra o fatorial maior até chegar ao menor e corte os dois.",
        pista: "10! ÷ 8! = 10 · 9 · 8! ÷ 8! = 90. Em geral, n! ÷ (n − 2)! = n · (n − 1).",
      },
      {
        termo: "Por que 0! = 1",
        faz: "Da regra n! = (n + 1)! ÷ (n + 1): 1! = 2! ÷ 2 = 1 e 0! = 1! ÷ 1 = 1. Por isso 0! = 1! = 1.",
      },
      {
        termo: "Fatorial não se distribui",
        faz: "O fatorial vale só para o número colado nele. Não dá para multiplicar, dividir, somar ou subtrair antes de fazer o fatorial.",
        pista: "3 · 4! = 72, mas (3 · 4)! = 12! = 479.001.600. 8! ÷ 4! = 1.680, mas (8 ÷ 4)! = 2. 5 + 2! = 7, mas (5 + 2)! = 5.040.",
      },
      {
        termo: "Equação com fatorial",
        faz: "Para achar n, abra os fatoriais e simplifique até sobrar uma conta simples.",
        pista: "(n + 1)! ÷ (n − 1)! = 30 vira (n + 1) · n = 30. Então n = 5.",
      },
      {
        parte: "5. Permutação simples",
        termo: "Permutação",
        faz: "Ordenar todos os elementos: n!. Com repetição, divida pelo fatorial de cada repetição.",
        pista: "Anagramas de LIVRO (5 letras diferentes): 5! = 120.",
      },
      {
        termo: "Permutação simples",
        faz: "Usa todos os n elementos, todos diferentes, e só muda a ordem: Pn = n!.",
      },
      {
        termo: "Anagrama",
        faz: "É qualquer ordem das letras de uma palavra, com sentido ou não. A própria palavra também conta como anagrama.",
      },
      {
        termo: "Fila e estante",
        faz: "Organizar n pessoas numa fila, n livros numa estante ou n carros em n vagas numeradas: n!.",
        pista: "6 pessoas numa fila: 6! = 720 maneiras.",
      },
      {
        termo: "Pontas com regra",
        faz: "Fixar letras nas pontas tira essas letras da conta: preencha as pontas e permute o resto.",
        pista: "LIVRO começando com L: 4! = 24. Começando com vogal (I ou O): 2 · 4! = 48. Começando com vogal e terminando com consoante: 2 · 3 · 3! = 36.",
      },
      {
        parte: "6. Permutação com restrições",
        termo: "Restrições",
        faz: "Juntos: trate o grupo como um bloco e multiplique pelas trocas dentro dele. Separados: total − juntos. Posição fixa: preencha primeiro a casa com restrição.",
        pista: "Anagramas de AMOR com A e M juntos: bloco AM + O + R = 3! = 6, vezes 2! do bloco = 12.",
      },
      {
        termo: "Elementos fixos",
        faz: "Se p elementos ficam parados em lugares já definidos, só os outros se movem: (n − p)!.",
        pista: "7 pessoas em fila, [nome 1] na primeira ponta e [nome 2] na última: 5! = 120.",
      },
      {
        termo: "Fixos que trocam entre si",
        faz: "Se p elementos ocupam p lugares reservados, mas podem trocar entre eles: (n − p)! · p!.",
        pista: "Mesma fila, [nome 1] e [nome 2] nas pontas em qualquer ordem: 5! · 2! = 240.",
      },
      {
        termo: "Juntos em ordem fixa",
        faz: "j elementos colados numa ordem só viram 1 bloco que não se mexe por dentro: (n − j + 1)!.",
        pista: "Anagramas de CADERNO com “ER” junto e nessa ordem: 6! = 720.",
      },
      {
        termo: "Juntos em qualquer ordem",
        faz: "O bloco anda e, dentro dele, os elementos trocam: (n − j + 1)! · j!.",
        pista: "CADERNO com E e R juntos, em qualquer ordem: 6! · 2! = 1.440.",
      },
      {
        termo: "Imediatamente após",
        faz: "“B logo depois de A” quer dizer bloco AB, colado e em ordem fixa. Não multiplique pelas trocas do bloco.",
      },
      {
        termo: "Separados",
        faz: "Nunca juntos = total − juntos. É mais rápido do que contar os separados direto.",
        pista: "CADERNO com E e R separados: 7! − 1.440 = 5.040 − 1.440 = 3.600.",
      },
      {
        termo: "Vários blocos",
        faz: "Cada grupo que deve ficar junto vira um bloco. Permute os blocos e multiplique pelas trocas dentro de cada bloco.",
        pista: "3 livros de física e 4 de química, cada matéria junta: 2! · 3! · 4! = 2 · 6 · 24 = 288.",
      },
      {
        termo: "Casais juntos",
        faz: "k casais lado a lado: k! para a ordem dos casais e 2 trocas para cada casal: k! · 2^k.",
        pista: "4 casais numa fila de 8 cadeiras: 4! · 2⁴ = 24 · 16 = 384.",
      },
      {
        termo: "Alternados",
        faz: "Grupos intercalados (A B A B...). Com um a mais, o grupo maior começa e termina: a! · b!. Com quantidades iguais, há 2 jeitos de começar: 2 · a! · b!.",
        pista: "4 rapazes e 3 moças alternados: 4! · 3! = 144. 3 e 3 alternados: 2 · 3! · 3! = 72.",
      },
      {
        termo: "Grupo inteiro antes",
        faz: "Se todos de um grupo vêm antes de todos do outro, cada grupo só se mexe na sua parte: a! · b!. Se qualquer grupo pode vir primeiro, multiplique por 2.",
        pista: "3 homens antes de 2 mulheres numa fila: 3! · 2! = 12.",
      },
      {
        parte: "7. Permutação com repetição",
        termo: "Permutação com repetição",
        faz: "Se há elementos repetidos, trocar dois iguais não cria ordem nova. Divida n! pelo fatorial de cada repetição: n! ÷ (a! · b! · ...).",
        pista: "PATETA: 6 letras, A 2 vezes e T 2 vezes: 720 ÷ (2 · 2) = 180.",
      },
      {
        termo: "Por que dividir",
        faz: "Cada palavra com letras repetidas foi contada a! vezes na conta n!, uma para cada troca das letras iguais entre si. A divisão tira essas cópias.",
      },
      {
        termo: "Repetição com restrição",
        faz: "Primeiro aplique a restrição. Depois divida só pelas repetições que sobraram na parte que ainda se mexe.",
        pista: "PATETA começando com P: sobram A, T, E, T, A: 5! ÷ (2! · 2!) = 30.",
      },
      {
        termo: "Números com algarismos repetidos",
        faz: "Formar números com algarismos dados, alguns repetidos, é a mesma conta dos anagramas com repetição.",
        pista: "Números de 6 algarismos com três 1, dois 2 e um 5: 6! ÷ (3! · 2!) = 60.",
      },
      {
        termo: "Sequências com quantidades fixas",
        faz: "Sequências de resultados com quantidades já fixadas (caras e coroas, acertos e erros) também são anagramas.",
        pista: "5 lances de moeda com exatamente 3 caras e 2 coroas: 5! ÷ (3! · 2!) = 10.",
      },
      {
        termo: "Caminhos em malha",
        faz: "Andar numa grade só para a direita (D) e só para cima (C): cada caminho é um anagrama de Ds e Cs. Com d passos para a direita e c para cima: (d + c)! ÷ (d! · c!).",
        pista: "3 quarteirões para a direita e 2 para cima: 5! ÷ (3! · 2!) = 10 caminhos.",
      },
      {
        termo: "Caminho passando por um ponto",
        faz: "Multiplique os caminhos até o ponto pelos caminhos do ponto até o fim. Para evitar um ponto, faça total − caminhos que passam por ele.",
        pista: "Da esquina (0, 0) até (3, 2) passando por (1, 1): 2 caminhos até lá e 3 depois (2 D e 1 C): 2 · 3 = 6. Evitando (1, 1): 10 − 6 = 4.",
      },
      {
        parte: "8. Permutação circular",
        termo: "Permutação circular",
        faz: "Em volta de uma mesa: (n − 1)!.",
        pista: "5 pessoas em volta de uma mesa redonda: 4! = 24.",
      },
      {
        termo: "Por que (n − 1)!",
        faz: "Na roda, girar todos juntos não muda quem está ao lado de quem. Fixe uma pessoa como referência e permute só as outras.",
      },
      {
        termo: "Roda ou fila",
        faz: "Mesa redonda, ciranda e roda: (n − 1)!. Fila, banco reto ou lugares numerados: n!.",
      },
      {
        termo: "Juntos na roda",
        faz: "O grupo que fica junto vira 1 bloco. Conte a roda dos blocos, (blocos − 1)!, e multiplique pelas trocas dentro do bloco.",
        pista: "6 pessoas na roda, com [nome 1] e [nome 2] lado a lado: 5 blocos, 4! · 2! = 48.",
      },
      {
        termo: "Separados na roda",
        faz: "Total da roda − casos juntos na roda.",
        pista: "6 pessoas na roda, [nome 1] e [nome 2] sem ficar lado a lado: 5! − 48 = 72.",
      },
      {
        termo: "Casais na roda",
        faz: "k casais na roda, cada casal junto: (k − 1)! · 2^k.",
        pista: "4 casais: 3! · 2⁴ = 6 · 16 = 96.",
      },
      {
        termo: "Grupos em blocos na roda",
        faz: "Vários grupos, cada um junto: (número de blocos − 1)! vezes as trocas dentro de cada bloco.",
        pista: "3 famílias de 2, 3 e 2 pessoas, cada família junta: 2! · (2! · 3! · 2!) = 2 · 24 = 48.",
      },
      {
        termo: "Alternados na roda",
        faz: "Sente primeiro um grupo na roda: (a − 1)!. Os lugares entre eles ficam marcados, e o outro grupo entra em fila: b!.",
        pista: "4 homens e 4 mulheres alternados na roda: 3! · 4! = 144.",
      },
      {
        parte: "9. Ordem fixa e permutação caótica",
        termo: "Elementos em ordem fixa",
        faz: "Se k elementos devem aparecer numa ordem já definida, sem precisar ficar colados: n! ÷ k!.",
        pista: "Anagramas de CADERNO com as vogais na ordem A, E, O (pode haver letras no meio): 7! ÷ 3! = 840.",
      },
      {
        termo: "Por que dividir por k!",
        faz: "Esses k elementos podem sair em k! ordens, e só uma serve. Então vale 1 em cada k! ordens do total.",
      },
      {
        termo: "Um antes do outro",
        faz: "Com 2 elementos, A vem antes de B em exatamente metade das ordens: n! ÷ 2.",
        pista: "6 candidatos numa fila, [nome 1] antes de [nome 2]: 720 ÷ 2 = 360.",
      },
      {
        termo: "Vários grupos em ordem fixa",
        faz: "Dois grupos, cada um com sua ordem fixa: n! ÷ (k1! · k2!). É a mesma conta da permutação com repetição.",
        pista: "CADERNO com vogais na ordem A, E, O e consoantes na ordem C, D, R, N: 7! ÷ (3! · 4!) = 35.",
      },
      {
        termo: "Permutação caótica",
        faz: "Reordenar de modo que nenhum elemento fique no seu lugar original (também chamada desarranjo). Dn = n! · (1/2! − 1/3! + 1/4! − ... ± 1/n!), com os sinais alternando.",
        pista: "4 provas devolvidas e nenhum aluno recebe a própria: D4 = 24 · (1/2 − 1/6 + 1/24) = 12 − 4 + 1 = 9.",
      },
      {
        termo: "Valores da caótica",
        faz: "D1 = 0; D2 = 1; D3 = 2; D4 = 9; D5 = 44; D6 = 265.",
      },
      {
        termo: "Atalho da caótica",
        faz: "Dn = (n − 1) · [D(n − 1) + D(n − 2)]. Também dá certo arredondar n! ÷ 2,718 para o inteiro mais perto.",
        pista: "D5 = 4 · (9 + 2) = 44. Conferindo: 120 ÷ 2,718 ≈ 44,1.",
      },
      {
        termo: "Exatamente k no lugar certo",
        faz: "Escolha quais ficam no lugar certo (combinação) e desarrume todo o resto: C(n, k) · D(n − k).",
        pista: "5 alunos, exatamente 2 recebem a própria prova: C(5, 2) · D3 = 10 · 2 = 20.",
      },
      {
        parte: "10. Arranjo",
        termo: "Arranjo",
        faz: "Escolher parte dos elementos, e a ordem importa: n! ÷ (n − p)!.",
        pista: "Presidente e vice entre 8 pessoas: 8 · 7 = 56.",
      },
      {
        termo: "Quando a ordem importa",
        faz: "Os escolhidos recebem destinos diferentes: cargos, prêmios, colocações, funções, posições de algarismos. Trocar dois escolhidos de lugar gera outro resultado.",
      },
      {
        termo: "Arranjo como multiplicação",
        faz: "A(n, p) = n · (n − 1) · (n − 2) · ..., com p fatores. É o princípio multiplicativo sem repetição.",
        pista: "A(10, 3) = 10 · 9 · 8 = 720.",
      },
      {
        termo: "Quem sobra não conta",
        faz: "Só se contam as vagas que serão preenchidas. Quem fica de fora não entra na conta.",
        pista: "Entre 9 servidores, escolher chefe e substituto: 9 · 8 = 72. Os outros 7 não mudam nada.",
      },
      {
        termo: "Pódio",
        faz: "1º, 2º e 3º lugares entre n competidores é arranjo de n tomados 3 a 3.",
        pista: "12 atletas: 12 · 11 · 10 = 1.320 pódios.",
      },
      {
        termo: "Arranjo com repetição",
        faz: "Cada posição pode repetir o mesmo elemento: n^p (n opções em cada uma das p posições).",
        pista: "Senhas de 4 dígitos de 0 a 9 podendo repetir: 10⁴ = 10.000.",
      },
      {
        termo: "Números são arranjo",
        faz: "Formar números é arranjo, porque 12 e 21 são números diferentes. Cuide do zero na primeira casa.",
        pista: "Números de 3 algarismos distintos com 1, 2, 3, 4 e 5: 5 · 4 · 3 = 60.",
      },
      {
        termo: "Arranjo e combinação ligados",
        faz: "A(n, p) = C(n, p) · p!: primeiro escolhe-se o grupo, depois ordena-se o grupo.",
        pista: "A(6, 2) = 30 = C(6, 2) · 2! = 15 · 2.",
      },
      {
        parte: "11. Combinação simples",
        termo: "Combinação",
        faz: "Escolher parte dos elementos, e a ordem não importa: n! ÷ [p! · (n − p)!].",
        pista: "Comissão de 3 entre 7 pessoas: 7 · 6 · 5 ÷ 3! = 35.",
      },
      {
        termo: "Quando a ordem não importa",
        faz: "Os escolhidos têm a mesma função: comissão, equipe, grupo, amostra, vagas iguais, mão de cartas. Trocar a ordem dá o mesmo grupo.",
      },
      {
        termo: "Teste da troca",
        faz: "Troque dois escolhidos de posição. Mudou o resultado? É arranjo. Não mudou? É combinação.",
        pista: "Presidente e vice: trocar muda (arranjo). Dois representantes iguais: trocar não muda (combinação).",
      },
      {
        termo: "Conta rápida da combinação",
        faz: "C(n, p) = A(n, p) ÷ p!: multiplique p fatores descendo a partir de n e divida por p!.",
        pista: "C(10, 3) = 10 · 9 · 8 ÷ 6 = 120.",
      },
      {
        termo: "Vagas iguais",
        faz: "Vagas idênticas, mesmo cargo para todos: combinação, não arranjo.",
        pista: "3 vagas iguais de motorista entre 6 candidatos: C(6, 3) = 20.",
      },
      {
        termo: "Equipe de dois grupos",
        faz: "Equipe com x pessoas de um grupo E y de outro: C(grupo 1, x) · C(grupo 2, y).",
        pista: "2 de 6 agentes e 1 de 4 delegados: C(6, 2) · C(4, 1) = 15 · 4 = 60.",
      },
      {
        termo: "Pessoa garantida",
        faz: "Se alguém tem de estar no grupo, ele entra de 1 maneira só. Escolha apenas as vagas que sobram entre os que sobram.",
        pista: "Comissão de 4 entre 9, com [nome] garantido: C(8, 3) = 56.",
      },
      {
        termo: "Pessoa proibida",
        faz: "Se alguém não pode entrar, tire essa pessoa do total e escolha entre os outros.",
        pista: "Comissão de 4 entre 9, sem [nome]: C(8, 4) = 70.",
      },
      {
        parte: "12. Combinação em casos de prova",
        termo: "Pelo menos um",
        faz: "Pelo menos um = total − nenhum.",
        pista: "Comissão de 3 entre 5 homens e 4 mulheres com pelo menos uma mulher: C(9, 3) − C(5, 3) = 84 − 10 = 74.",
      },
      {
        termo: "Exatamente k",
        faz: "Exatamente k de um tipo: C(do tipo, k) · C(dos outros, vagas que sobram).",
        pista: "Mesmo grupo, exatamente 2 mulheres: C(4, 2) · C(5, 1) = 6 · 5 = 30.",
      },
      {
        termo: "No máximo k",
        faz: "Some os casos com 0, 1, ..., k, ou faça total − casos acima de k (o que for mais curto).",
      },
      {
        termo: "Dois que não ficam juntos",
        faz: "Total − grupos em que os dois aparecem juntos.",
        pista: "Comissão de 3 entre 7, sem [nome 1] e [nome 2] juntos: C(7, 3) − C(5, 1) = 35 − 5 = 30.",
      },
      {
        termo: "Apertos de mão",
        faz: "Cada par conta uma vez: C(n, 2) = n · (n − 1) ÷ 2. Vale também para jogos de todos contra todos em turno único.",
        pista: "10 pessoas, todas se cumprimentam: 10 · 9 ÷ 2 = 45 apertos.",
      },
      {
        termo: "Ida e volta entre pares",
        faz: "Quando A para B é diferente de B para A (acenos que não precisam ser devolvidos, jogos em casa e fora): n · (n − 1), o dobro dos apertos.",
        pista: "Turno e returno com 10 times: 10 · 9 = 90 jogos.",
      },
      {
        termo: "Diagonais de polígono",
        faz: "Pares de vértices menos os lados: C(n, 2) − n = n · (n − 3) ÷ 2.",
        pista: "Hexágono: 15 − 6 = 9 diagonais.",
      },
      {
        termo: "Triângulos com pontos alinhados",
        faz: "Triângulos com vértices em pontos dados: C(total, 3) − C(alinhados, 3), porque 3 pontos na mesma reta não formam triângulo.",
        pista: "8 pontos, 4 deles na mesma reta: C(8, 3) − C(4, 3) = 56 − 4 = 52.",
      },
      {
        termo: "Pontos em duas retas paralelas",
        faz: "Cada triângulo tem 2 pontos numa reta e 1 na outra: C(a, 2) · b + a · C(b, 2).",
        pista: "5 pontos numa reta e 3 na outra: 10 · 3 + 5 · 3 = 45.",
      },
      {
        termo: "Dois destinos com todos usados",
        faz: "Dividir n itens em dois destinos diferentes, p para o primeiro e o resto para o segundo: escolher o primeiro grupo já define o segundo, então é C(n, p).",
        pista: "8 processos, 4 para a vara A e 4 para a vara B: C(8, 4) = 70.",
      },
      {
        termo: "Números grandes",
        faz: "Com n grande, simplifique antes de multiplicar e faça a conta aos poucos.",
        pista: "C(50, 3) = 50 · 49 · 48 ÷ 6 = 50 · 49 · 8 = 19.600.",
      },
      {
        parte: "13. Números binomiais e Triângulo de Pascal",
        termo: "Combinações especiais",
        faz: "C(n, 0) = C(n, n) = 1 (só um jeito de não escolher ninguém ou de escolher todos). C(n, 1) = C(n, n − 1) = n.",
      },
      {
        termo: "Combinações complementares",
        faz: "C(n, p) = C(n, n − p): escolher quem entra é o mesmo que escolher quem fica de fora.",
        pista: "C(12, 10) = C(12, 2) = 12 · 11 ÷ 2 = 66.",
      },
      {
        termo: "Equação com combinações",
        faz: "Se C(n, a) = C(n, b), então a = b ou a + b = n.",
        pista: "C(9, x) = C(9, 3): x = 3 ou x = 6.",
      },
      {
        termo: "Número binomial",
        faz: "É outro nome para C(n, p). Escreve-se n em cima e p embaixo, dentro de parênteses, e lê-se “n sobre p”.",
      },
      {
        termo: "Triângulo de Pascal",
        faz: "Tabela dos números binomiais: a linha n traz C(n, 0), C(n, 1), ..., C(n, n). Toda linha começa e termina com 1, e cada número de dentro é a soma dos dois acima dele.",
        pista: "Linhas 0 a 5: 1 | 1 1 | 1 2 1 | 1 3 3 1 | 1 4 6 4 1 | 1 5 10 10 5 1.",
      },
      {
        termo: "Linhas simétricas",
        faz: "Cada linha se lê igual de trás para frente. É a regra das combinações complementares vista na tabela.",
      },
      {
        termo: "Relação de Stifel",
        faz: "Somando dois vizinhos da mesma linha, sai o número da linha de baixo que fica sob o da direita: C(n, p) + C(n, p + 1) = C(n + 1, p + 1).",
        pista: "C(5, 2) + C(5, 3) = 10 + 10 = 20 = C(6, 3).",
      },
      {
        termo: "Teorema das linhas",
        faz: "A soma de uma linha inteira dá 2^n: C(n, 0) + C(n, 1) + ... + C(n, n) = 2^n.",
        pista: "Linha 4: 1 + 4 + 6 + 4 + 1 = 16 = 2⁴.",
      },
      {
        termo: "Subconjuntos",
        faz: "Um conjunto com n elementos tem 2^n subconjuntos, porque cada elemento entra ou não entra. Sem o vazio: 2^n − 1.",
        pista: "5 ingredientes, com pelo menos 1 na receita: 2⁵ − 1 = 31.",
      },
      {
        termo: "Duas caixas sem caixa vazia",
        faz: "n objetos diferentes em 2 caixas diferentes, cada caixa com pelo menos 1: 2^n − 2 (tira os dois casos com uma caixa vazia).",
        pista: "6 fichas diferentes: 2⁶ − 2 = 64 − 2 = 62.",
      },
      {
        termo: "Teorema das colunas",
        faz: "Somando uma coluna do começo até certa linha, o resultado está na linha seguinte, uma coluna à direita: C(p, p) + C(p + 1, p) + ... + C(n, p) = C(n + 1, p + 1).",
        pista: "Coluna 1 até a linha 4: 1 + 2 + 3 + 4 = 10 = C(5, 2).",
      },
      {
        termo: "Pascal em forma de grade",
        faz: "Às vezes a tabela vem como grade: linha 1 e coluna 1 só com 1, e cada casa é a soma da casa de cima com a da esquerda. A casa da linha l e coluna c vale C(l + c − 2, l − 1).",
        pista: "Linhas 1 a 3: 1 1 1 1 | 1 2 3 4 | 1 3 6 10. Linha 3, coluna 3: C(4, 2) = 6.",
      },
      {
        parte: "14. Combinação completa e soluções inteiras",
        termo: "Combinação completa",
        faz: "Escolher p itens entre n tipos, podendo repetir o tipo e sem importar a ordem: CR(n, p) = C(n − 1 + p, p).",
        pista: "Comprar 4 sorvetes entre 3 sabores, podendo repetir sabor: C(6, 4) = 15.",
      },
      {
        termo: "Bolinhas e barras",
        faz: "Os p itens viram bolinhas, e as divisões entre os n tipos viram n − 1 barras. Cada ordem de bolinhas e barras é uma escolha: (p + n − 1)! ÷ [p! · (n − 1)!].",
        pista: "●●|●|● = 2 do sabor 1, 1 do sabor 2 e 1 do sabor 3. ●●●●|| = 4 do sabor 1 e nada dos outros.",
      },
      {
        termo: "Objetos iguais para pessoas diferentes",
        faz: "Distribuir p objetos idênticos entre n pessoas, podendo alguém ficar sem nada: C(n − 1 + p, p).",
        pista: "7 balas iguais para 3 crianças: C(9, 7) = C(9, 2) = 36.",
      },
      {
        termo: "Mínimo obrigatório",
        faz: "Se cada um deve receber pelo menos certa quantidade, entregue o mínimo primeiro e distribua só o que sobrou.",
        pista: "7 balas, 3 crianças, cada uma com pelo menos 1: sobram 4 balas livres; C(6, 4) = 15.",
      },
      {
        termo: "Partições",
        faz: "x + y + z = n. Com todos positivos: C(n − 1, k − 1). Aceitando zero: C(n + k − 1, k − 1).",
        pista: "k é o número de partes.",
      },
      {
        termo: "Soluções não negativas",
        faz: "Equação x1 + x2 + ... + xn = p com inteiros maiores ou iguais a zero: C(n − 1 + p, p) soluções. É a mesma conta da combinação completa.",
        pista: "x + y + z = 6, todos ≥ 0: C(8, 6) = C(8, 2) = 28.",
      },
      {
        termo: "Soluções positivas",
        faz: "Se cada incógnita é pelo menos 1, tire 1 de cada e reparta o resto livremente. Resultado: C(p − 1, n − 1).",
        pista: "x + y + z = 10, todos ≥ 1: C(9, 2) = 36.",
      },
      {
        termo: "Mínimos diferentes",
        faz: "Se cada incógnita tem um mínimo próprio, subtraia os mínimos da soma. As novas incógnitas passam a aceitar zero.",
        pista: "x + y + z = 9 com x ≥ 2, y ≥ 1 e z ≥ 0: sobra a + b + z = 6, então C(8, 2) = 28.",
      },
      {
        termo: "Soma no máximo p",
        faz: "x + y + z ≤ p vira igualdade com uma folga f ≥ 0: x + y + z + f = p.",
        pista: "x + y + z ≤ 4, todos ≥ 0: x + y + z + f = 4, com 4 incógnitas: C(7, 3) = 35.",
      },
      {
        termo: "Incógnita com teto",
        faz: "Se alguma incógnita tem valor máximo, conte todas as soluções e tire as que passam do teto.",
        pista: "x + y = 6, ambos ≥ 0 e x ≤ 3: são 7 soluções ao todo; tirando x = 4, 5 e 6, sobram 4.",
      },
      {
        termo: "Só inteiros com piso",
        faz: "Essas contas só valem para inteiros com valor mínimo (zero ou outro piso). Se aceitar negativos ou frações, as soluções são infinitas.",
      },
      {
        parte: "15. Partições em grupos",
        termo: "Partição ordenada",
        faz: "Dividir n objetos diferentes em grupos com nomes ou destinos diferentes (equipe A, equipe B...), com tamanhos n1, n2, ...: n! ÷ (n1! · n2! · ...).",
        pista: "9 agentes em 3 equipes de 3 para 3 rodovias diferentes: 9! ÷ (3! · 3! · 3!) = 1.680.",
      },
      {
        termo: "Combinações em sequência",
        faz: "A partição ordenada dá o mesmo valor fazendo uma combinação depois da outra, sempre com quem sobrou.",
        pista: "C(9, 3) · C(6, 3) · C(3, 3) = 84 · 20 · 1 = 1.680.",
      },
      {
        termo: "Ordem dentro do grupo",
        faz: "Dentro de cada grupo a ordem não importa. O que importa é qual grupo cada pessoa recebeu.",
      },
      {
        termo: "Tamanhos diferentes",
        faz: "Grupos de tamanhos diferentes já se distinguem pelo tamanho. Não se divide por nada além dos fatoriais dos tamanhos.",
        pista: "10 pessoas em grupos de 5, 3 e 2: 10! ÷ (5! · 3! · 2!) = 2.520.",
      },
      {
        termo: "Níveis diferentes",
        faz: "Escolher grupos para níveis ou cargos diferentes, um depois do outro, também é partição ordenada.",
        pista: "Entre 8 pessoas, 2 diretores, 3 gerentes e 3 assistentes: 8! ÷ (2! · 3! · 3!) = 560.",
      },
      {
        termo: "Partição não ordenada",
        faz: "Grupos do mesmo tamanho e sem nome (só “separar em grupos”). Divida também pelas trocas entre os grupos: (m · p)! ÷ [m! · (p!)^m], com m grupos de p pessoas.",
        pista: "6 pessoas em 3 duplas sem nome: 6! ÷ (3! · 2³) = 720 ÷ 48 = 15.",
      },
      {
        termo: "Dois grupos iguais",
        faz: "Separar 2k pessoas em 2 grupos de k, sem nome: C(2k, k) ÷ 2. Escolher um grupo já define o outro, e cada divisão sai duas vezes.",
        pista: "8 pessoas em 2 grupos de 4: 70 ÷ 2 = 35.",
      },
      {
        termo: "Só alguns grupos iguais",
        faz: "Se só alguns grupos têm o mesmo tamanho e não têm nome, divida só pelo fatorial da quantidade desses grupos iguais.",
        pista: "7 pessoas em grupos de 3, 2 e 2, sem nome: 7! ÷ (3! · 2! · 2!) = 210; os 2 grupos de 2 trocam: 210 ÷ 2! = 105.",
      },
      {
        termo: "Com nome ou sem nome",
        faz: "Equipes para tarefas, lugares ou dias diferentes: ordenada. Só “formar grupos” do mesmo tamanho, sem destino: não ordenada.",
      },
      {
        parte: "16. Lemas de Kaplansky",
        termo: "Lema de Kaplansky",
        faz: "Escolher p entre n em linha, sem vizinhos: C(n − p + 1, p).",
        pista: "Escolher 3 de 8 lugares numa fila sem dois vizinhos: C(6, 3) = 20.",
      },
      {
        termo: "1º lema de Kaplansky",
        faz: "Vale para elementos em linha (fila, números de 1 a n): escolher p sem pegar dois seguidos dá C(n − p + 1, p) maneiras.",
        pista: "De 1 a 10, escolher 4 números sem dois consecutivos: C(7, 4) = 35.",
      },
      {
        termo: "Método dos espaços",
        faz: "Coloque os n − p não escolhidos (N) e veja os espaços entre eles e nas pontas: _N_N_N_. São n − p + 1 espaços; escolha p deles.",
        pista: "8 cadeiras, 3 pessoas sem vizinho: as 5 cadeiras vazias criam 6 espaços; C(6, 3) = 20.",
      },
      {
        termo: "Somar todas as quantidades",
        faz: "Quando a quantidade escolhida não é fixa, some os casos com 0, 1, 2... até o máximo possível.",
        pista: "Fila de 5 lâmpadas, sem duas vizinhas acesas: 1 + 5 + C(4, 2) + C(3, 3) = 1 + 5 + 6 + 1 = 13.",
      },
      {
        termo: "Máximo sem vizinhos",
        faz: "Numa fila de n, cabem no máximo n ÷ 2 escolhidos sem vizinhos, arredondando para cima. Acima disso, C dá zero.",
        pista: "Fila de 5: no máximo 3 (1º, 3º e 5º).",
      },
      {
        termo: "2º lema de Kaplansky",
        faz: "Vale para elementos em círculo, em que o último é vizinho do primeiro: n ÷ (n − p) · C(n − p, p).",
        pista: "Escolher 2 dias da semana sem dois seguidos (sábado e domingo são vizinhos): 7 ÷ 5 · C(5, 2) = 7 ÷ 5 · 10 = 14.",
      },
      {
        termo: "Círculo pelo primeiro elemento",
        faz: "Outra saída para o círculo: separe em casos. Se o elemento 1 é escolhido, seus dois vizinhos saem e o resto vira fila. Se não é escolhido, o resto vira fila.",
        pista: "7 dias, 2 sem seguidos. Com o dia 1: dias 3 a 6 em fila, escolher 1: 4. Sem o dia 1: dias 2 a 7 em fila: C(5, 2) = 10. Total: 14.",
      },
      {
        termo: "Fila ou círculo",
        faz: "Fila tem pontas livres. No círculo não há pontas: mesa redonda, dias da semana, meses do ano e horas do relógio são círculos.",
      },
      {
        parte: "17. Leituras de prova",
        termo: "Mapa de decisão",
        faz: "Usa todos? Permutação. Escolhe parte e a ordem importa? Arranjo. Escolhe parte e a ordem não importa? Combinação. Pode repetir? Potência (arranjo com repetição) ou combinação completa.",
      },
      {
        termo: "Palavras que pedem ordem",
        faz: "Cargos diferentes, pódio, fila, senha, placa, número, sequência, 1º e 2º: a ordem importa.",
      },
      {
        termo: "Palavras sem ordem",
        faz: "Comissão, grupo, equipe, amostra, conjunto, mão de cartas, aperto de mão, vagas iguais: a ordem não importa.",
      },
      {
        termo: "Contar o contrário",
        faz: "“Pelo menos um”, “não juntos”, “nem todos”: quase sempre é mais rápido fazer total menos o que não serve.",
      },
      {
        termo: "Contagem dobrada",
        faz: "Erro comum: escolher “primeiro um que cumpre a regra e depois o resto” conta o mesmo grupo duas ou mais vezes quando a ordem não importa.",
        pista: "Duplas com pelo menos 1 mulher, entre 3 mulheres e 4 homens: 3 · 6 = 18 está errado (as duplas de 2 mulheres saem duas vezes). Certo: C(7, 2) − C(4, 2) = 21 − 6 = 15.",
      },
      {
        termo: "Garantido não troca",
        faz: "Quem já está garantido no grupo entra de 1 maneira. Não multiplique por k! sem motivo, só se houver posições diferentes para eles.",
      },
      {
        termo: "Testar com caso pequeno",
        faz: "Na dúvida sobre a fórmula, teste com números pequenos que dá para listar à mão e veja se bate.",
        pista: "Roda com 3 pessoas: (3 − 1)! = 2. Listando: A-B-C e A-C-B. Bate.",
      },
    ],
    cuidado:
      "“Pelo menos um” costuma sair mais fácil pelo total menos o caso com nenhum. Antes de usar fórmula, pergunte: uso todos ou parte? A ordem importa? Pode repetir? É fila ou roda? Os grupos têm nome?",
  },
  questoes: [
    {
      topico: "Princípio multiplicativo",
      subassunto: "Restrição na primeira posição",
      dificuldade: 4,
      raciocinio: "Começar pela posição com restrição.",
      enunciado:
        "Uma senha tem 4 algarismos distintos e não pode começar com zero. O número de senhas possíveis é",
      alternativas: ["5.040", "9.000", "3.024", "4.536", "10.000"],
      correta: 3,
      explicacao: "9 opções para a primeira posição, depois 9, 8 e 7. Total: 9 · 9 · 8 · 7 = 4.536.",
      explicacaoErradas:
        "“5.040” aceita o zero no início. “9.000” deixa repetir algarismos. “3.024” tira o zero de todas as posições. “10.000” não usa nenhuma restrição.",
      pegadinha: "Proibir o zero em todas as posições. Ele só não pode vir primeiro.",
      conhecimento: "Comece sempre pela etapa mais restrita.",
    },
    {
      topico: "Permutação",
      subassunto: "Anagramas com letras juntas",
      dificuldade: 5,
      raciocinio: "Tratar OO como um bloco. As letras iguais não trocam entre si.",
      enunciado: "O número de anagramas da palavra RODOVIA com as duas letras O juntas é",
      alternativas: ["720", "1.440", "2.520", "5.040", "120"],
      correta: 0,
      explicacao: "O bloco OO e as letras R, D, V, I, A formam 6 elementos. Total: 6! = 720.",
      explicacaoErradas:
        "“1.440” troca as letras O de lugar, mas elas são iguais. “2.520” é o total de anagramas, sem exigir que fiquem juntas. “5.040” é 7!. “120” é 5!, esquecendo o bloco.",
      pegadinha: "Multiplicar por 2. Trocar dois O iguais não gera palavra nova.",
      conhecimento: "Elementos juntos viram um bloco.",
    },
    {
      topico: "Combinação",
      subassunto: "Pelo menos um",
      dificuldade: 5,
      raciocinio: "Total de comissões menos as que não têm inspetor.",
      enunciado:
        "Uma comissão de 4 pessoas será formada com 6 agentes e 4 inspetores. Se ela deve ter pelo menos 1 inspetor, o número de comissões possíveis é",
      alternativas: ["210", "15", "336", "225", "195"],
      correta: 4,
      explicacao: "Total: C(10, 4) = 210. Sem inspetor: C(6, 4) = 15. Resposta: 210 − 15 = 195.",
      explicacaoErradas:
        "“210” ignora a condição. “15” é o caso sem inspetor. “336” fixa um inspetor e escolhe 3 dos outros 9, contando a mesma comissão mais de uma vez. “225” soma, em vez de subtrair.",
      pegadinha: "Fixar um inspetor e completar. Isso repete comissões.",
      conhecimento: "Pelo menos um = total − nenhum.",
    },
    {
      topico: "Arranjo",
      subassunto: "Ordem importa",
      dificuldade: 4,
      raciocinio: "Rotas diferentes fazem a ordem importar.",
      enunciado:
        "Entre 7 viaturas, serão escolhidas 3, uma para cada rota: norte, centro e sul. O número de formas de fazer isso é",
      alternativas: ["35", "343", "210", "6", "5.040"],
      correta: 2,
      explicacao: "A ordem importa, pois as rotas são diferentes: 7 · 6 · 5 = 210.",
      explicacaoErradas:
        "“35” é combinação, sem considerar as rotas. “343” repete a mesma viatura em rotas diferentes. “6” só troca as 3 viaturas entre si. “5.040” é 7!.",
      pegadinha: "Usar combinação. Trocar duas viaturas de rota dá outro resultado.",
      conhecimento: "Funções diferentes tornam a ordem importante.",
    },
    {
      topico: "Permutação circular",
      subassunto: "Duas pessoas juntas",
      dificuldade: 5,
      raciocinio: "Juntar as duas em um bloco, usar (n − 1)! e permutar o bloco.",
      enunciado:
        "Seis agentes vão sentar em volta de uma mesa redonda, e dois deles querem ficar lado a lado. Sem contar rotações como diferentes, o número de formas é",
      alternativas: ["240", "48", "120", "24", "720"],
      correta: 1,
      explicacao: "Bloco e outros 4: 5 elementos em círculo, (5 − 1)! = 24. O bloco troca de 2 formas: 48.",
      explicacaoErradas:
        "“240” trata a mesa como fila. “120” é (6 − 1)!, sem a condição. “24” não troca as duas pessoas do bloco. “720” é 6!.",
      pegadinha: "Esquecer da troca interna. As duas pessoas são diferentes.",
      conhecimento: "Em círculo, fixa-se uma posição: (n − 1)!.",
    },
    {
      topico: "Partições",
      subassunto: "Soluções inteiras positivas",
      dificuldade: 5,
      raciocinio: "x + y + z = 10 com todos positivos: C(9, 2).",
      enunciado:
        "Dez viaturas iguais serão distribuídas entre 3 postos, e cada posto deve receber pelo menos 1. O número de distribuições é",
      alternativas: ["66", "120", "36", "1.000", "59.049"],
      correta: 2,
      explicacao: "São 9 espaços entre as 10 viaturas. Escolhem-se 2 para dividir: C(9, 2) = 36.",
      explicacaoErradas:
        "“66” aceita posto com zero viaturas. “120” é C(10, 3). “1.000” é 10³. “59.049” é 3¹⁰, que trataria as viaturas como diferentes.",
      pegadinha: "Tratar as viaturas como diferentes. Elas são iguais.",
      conhecimento: "Positivas: C(n − 1, k − 1). Com zero: C(n + k − 1, k − 1).",
    },
    {
      topico: "Lema de Kaplansky",
      subassunto: "Escolha sem vizinhos",
      dificuldade: 5,
      raciocinio: "Aplicar C(n − p + 1, p) com n = 8 e p = 3.",
      enunciado:
        "Uma rodovia tem 8 postos em linha. Serão escolhidos 3 para reforço, sem que dois escolhidos sejam vizinhos. O número de escolhas é",
      alternativas: ["56", "36", "6", "10", "20"],
      correta: 4,
      explicacao: "C(8 − 3 + 1, 3) = C(6, 3) = 20.",
      explicacaoErradas:
        "“56” é C(8, 3), sem a condição. “36” é o número de escolhas com algum vizinho. “6” é 8 − 3 + 1, sem a combinação. “10” é C(5, 3).",
      pegadinha: "Parar no 6. Ele é só a primeira entrada de C(6, 3).",
      conhecimento: "Lema de Kaplansky em linha: C(n − p + 1, p).",
    },
    {
      topico: "Princípio da casa dos pombos",
      subassunto: "Garantir três iguais",
      dificuldade: 5,
      raciocinio: "No pior caso, cada unidade dá 2 agentes. O próximo garante o trio.",
      enunciado:
        "Um curso reúne agentes das 27 unidades da federação. O menor número de agentes a sortear para garantir 3 da mesma unidade é",
      alternativas: ["55", "28", "54", "81", "82"],
      correta: 0,
      explicacao: "Pior caso: 2 de cada unidade, 54 agentes. O próximo forma o trio: 55.",
      explicacaoErradas:
        "“28” garante só 2 da mesma unidade. “54” é o pior caso, sem o agente que resolve. “81” e “82” partem de 3 por unidade, e o trio já estaria formado bem antes.",
      pegadinha: "Parar no pior caso. Falta o agente que quebra o empate.",
      conhecimento: "Garantia = pior caso + 1.",
    },
  ],
};

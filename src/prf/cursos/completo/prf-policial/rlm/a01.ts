import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-01",
  resumo: {
    ideia:
      "Conjunto é uma coleção de elementos. A prova cobra três coisas: não confundir elemento com subconjunto, operar com união, interseção, diferença e complementar, e contar quem está em cada região do diagrama, começando sempre pelo centro. Também cobra o menor e o maior valor possível de uma interseção. São 11 blocos: o que é conjunto e como se escreve; pertinência e inclusão; subconjuntos; conjunto das partes; união e interseção; diferença e complementar; leis de De Morgan; contar com dois conjuntos; contar com três conjuntos; diagrama e leitura das regiões; mínimo e máximo.",
    itens: [
      {
        parte: "1. O que é conjunto e como se escreve",
        termo: "Conjunto",
        faz: "Grupo, coleção ou classe de objetos. Cada objeto do grupo é um elemento.",
      },
      {
        termo: "Notação",
        faz: "O conjunto leva letra maiúscula, e os elementos vão entre chaves, separados por vírgula: A = {a, b, c}.",
      },
      {
        termo: "Por enumeração",
        faz: "Também chamada de representação por extensão: os elementos aparecem listados um a um. Exemplo: V = {a, e, i, o, u}.",
      },
      {
        termo: "Por compreensão",
        faz: "Em vez de listar, dá-se uma propriedade que só os elementos têm. Exemplo: V = {x | x é vogal}. A barra “|” se lê “tal que”.",
      },
      {
        termo: "Diagrama de Venn",
        faz: "Desenho com uma figura fechada (círculo ou oval); os elementos ficam dentro dela.",
      },
      {
        termo: "Repetidos e ordem",
        faz: "Elemento repetido conta uma vez só: {1, 1, 2} = {1, 2}. A ordem também não importa: {1, 2, 3} = {3, 2, 1}.",
      },
      {
        termo: "Igualdade",
        faz: "Dois conjuntos são iguais quando têm exatamente os mesmos elementos. Ou seja: A ⊂ B e B ⊂ A ao mesmo tempo.",
      },
      {
        parte: "2. Pertinência e inclusão",
        termo: "Pertence (∈)",
        faz: "Liga elemento a conjunto: 1 ∈ {1, 2}. Se não faz parte, usa-se ∉: 5 ∉ {1, 2}.",
        pista: "Olhe o que está escrito dentro das chaves, sem abrir nada.",
      },
      {
        termo: "Contido (⊂)",
        faz: "Liga conjunto a conjunto: {1} ⊂ {1, 2}, porque cada elemento do primeiro está no segundo. Se algum elemento fica de fora, usa-se ⊄: {1, 5} ⊄ {1, 2}.",
      },
      {
        termo: "Contém (⊃)",
        faz: "É o mesmo ⊂ lido ao contrário: {1, 2} ⊃ {1} (“contém”). A negação é ⊅ (“não contém”).",
        pista: "A “boca” do símbolo fica virada para o conjunto maior.",
      },
      {
        termo: "Erro de símbolo",
        faz: "“1 ⊂ A” está errado, porque 1 é elemento, não conjunto. O certo é “1 ∈ A” ou “{1} ⊂ A”.",
        pista: "Com ∈, à esquerda vem um elemento. Com ⊂, à esquerda vem um conjunto.",
      },
      {
        parte: "3. Subconjuntos",
        termo: "Subconjunto",
        faz: "B é subconjunto de A quando todos os elementos de B também estão em A. Escreve-se B ⊂ A.",
      },
      {
        termo: "Vazio e o próprio conjunto",
        faz: "São subconjuntos de qualquer conjunto. O vazio não tem elementos e se escreve ∅ ou { }.",
      },
      {
        termo: "{∅} não é vazio",
        faz: "O conjunto {∅} tem um elemento: o próprio vazio. Conjunto com um só elemento se chama unitário.",
      },
      {
        termo: "Próprio × impróprio",
        faz: "Subconjunto próprio é qualquer um diferente do conjunto inteiro. O impróprio é o próprio conjunto.",
        pista: "Subconjuntos próprios: 2ⁿ − 1 (tira-se só o próprio conjunto).",
      },
      {
        termo: "Como listar",
        faz: "Siga a ordem: 1) o vazio; 2) os de um elemento; 3) os de dois; e assim por diante, até 4) o próprio conjunto. De {a, b}: ∅, {a}, {b}, {a, b}.",
      },
      {
        parte: "4. Conjunto das partes",
        termo: "Conjunto das partes",
        faz: "Reúne todos os subconjuntos de A e se escreve P(A). Com n elementos, são 2ⁿ subconjuntos. Exemplo: P({a, b}) = {∅, {a}, {b}, {a, b}}, com 2² = 4 elementos.",
        pista: "Cada elemento novo dobra o total.",
      },
      {
        termo: "Conjunto como elemento",
        faz: "Os elementos de P(A) são conjuntos. Por isso {a} ∈ P(A) (é um elemento dele) e {{a}} ⊂ P(A) (é um subconjunto dele).",
      },
      {
        termo: "Chaves dentro de chaves",
        faz: "{3, 5, 7, 9} tem quatro elementos. {3, 5, {7, 9}} tem três: 3, 5 e o conjunto {7, 9}. Por isso, não são iguais.",
        pista: "Em A = {1, {2}}: {2} ∈ A (certo); {2} ⊂ A (errado, 2 não está solto em A); {{2}} ⊂ A (certo).",
      },
      {
        termo: "Vazio como elemento",
        faz: "∅ ⊂ C vale sempre. Já ∅ ∈ C só vale se o ∅ estiver escrito dentro das chaves de C. Em C = {∅, a}, as duas são verdadeiras.",
      },
      {
        parte: "5. União e interseção",
        termo: "União (A ∪ B)",
        faz: "Tudo o que está em A, em B ou nos dois. O que é comum aparece uma vez só. {1, 2, 3} ∪ {3, 4, 5} = {1, 2, 3, 4, 5}.",
      },
      {
        termo: "Interseção (A ∩ B)",
        faz: "Só o que está nos dois ao mesmo tempo. {1, 2, 3} ∩ {3, 4, 5} = {3}. Com três conjuntos, A ∩ B ∩ C é o que está nos três.",
      },
      {
        termo: "Disjuntos",
        faz: "Conjuntos sem nenhum elemento em comum: A ∩ B = ∅. No diagrama, os círculos ficam separados.",
      },
      {
        termo: "“Ou” e “e”",
        faz: "No enunciado, “ou” (em um ou no outro) indica união; “e” (nos dois ao mesmo tempo) indica interseção.",
      },
      {
        parte: "6. Diferença e complementar",
        termo: "Diferença (A − B)",
        faz: "O que está em A e não está em B: os elementos “só de A”. A ordem importa: A − B é diferente de B − A. {1, 2, 3, 4} − {1, 3} = {2, 4}.",
      },
      {
        termo: "Casos especiais da diferença",
        faz: "Se A e B são disjuntos, nada sai: A − B = A e B − A = B. Se A ⊂ B, tudo sai: A − B = ∅.",
      },
      {
        termo: "Conjunto universo",
        faz: "O conjunto maior que contém tudo o que importa no problema. Se o conjunto é o das vogais, o universo pode ser o de todas as letras. Símbolo: U.",
      },
      {
        termo: "Complementar (A')",
        faz: "O que falta para A chegar ao conjunto universo: Aᶜ = U − A. Das vogais, o complementar são as consoantes.",
        pista: "Também se escreve Aᶜ, A' ou A com uma barra em cima.",
      },
      {
        termo: "Complementar de X em Y",
        faz: "O que está em Y e não está em X, ou seja, Y − X. Costuma ser escrito C_Y(X) e é usado quando X ⊂ Y.",
      },
      {
        parte: "7. Leis de De Morgan",
        termo: "De Morgan",
        faz: "(A ∪ B)' = A' ∩ B' e (A ∩ B)' = A' ∪ B'. Fora da união é o mesmo que fora de A e fora de B.",
      },
      {
        termo: "Como aplicar",
        faz: "Para tirar o complementar de fora dos parênteses: complemente cada conjunto e troque o sinal (∪ vira ∩, e ∩ vira ∪).",
        pista: "A mesma ideia volta na lógica: negar “e” dá “ou”, e negar “ou” dá “e”.",
      },
      {
        parte: "8. Contar com dois conjuntos",
        termo: "Dois conjuntos",
        faz: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B). O símbolo n( ) quer dizer “número de elementos”.",
      },
      {
        termo: "Por que subtrair",
        faz: "Quem está nos dois foi contado duas vezes: uma em A e outra em B. Tira-se a interseção uma vez para que cada um seja contado só uma vez.",
        pista: "Se A e B são disjuntos, não há o que tirar: n(A ∪ B) = n(A) + n(B).",
      },
      {
        termo: "Total e “nenhum”",
        faz: "Total = união + quem não está em nenhum. Exemplo: 50 pessoas, 30 em A, 25 em B e 10 nas duas. União = 30 + 25 − 10 = 45. Nenhum = 50 − 45 = 5.",
      },
      {
        parte: "9. Contar com três conjuntos",
        termo: "Três conjuntos",
        faz: "Some os três, tire as interseções de dois em dois e devolva a interseção tripla: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).",
      },
      {
        termo: "Por que devolver a tripla",
        faz: "Quem está nos três entra três vezes na soma e sai três vezes nas subtrações. Ficaria de fora da conta; por isso volta somando uma vez.",
      },
      {
        termo: "“Todos fazem algum”",
        faz: "Se o enunciado diz que todos estão em pelo menos um conjunto, ninguém fica fora: a união é igual ao total. Com isso, a fórmula acha o número que falta, como a interseção tripla.",
      },
      {
        parte: "10. Diagrama e leitura das regiões",
        termo: "Diagrama",
        faz: "Preencha do centro para fora: primeiro a tripla, depois as duplas e, por fim, o “só um”.",
        pista: "Em cada região de duas, desconte o centro; em cada “só um”, desconte tudo o que já foi escrito no círculo.",
      },
      {
        termo: "Só A",
        faz: "Quem está em A e em mais nenhum: A − (B ∪ C). Em número: n(A) − n(A ∩ B) − n(A ∩ C) + n(A ∩ B ∩ C).",
      },
      {
        termo: "Exatamente dois",
        faz: "Some as três interseções duplas e tire 3 vezes a tripla, porque cada dupla também inclui o centro.",
        pista: "(A ∪ B ∪ C) − (A ∩ B ∩ C) não é “só um”: ainda inclui quem está em exatamente dois.",
      },
      {
        termo: "Pelo menos, no máximo",
        faz: "“Pelo menos um” é a união (total − nenhum). “Pelo menos dois” é exatamente dois + os três. “No máximo um” é nenhum + só um.",
      },
      {
        termo: "Região em símbolos",
        faz: "Para descrever uma parte pintada, monte por etapas. Exemplo: o que está em B e em D, mas fora de C, é (B − C) ∩ D, ou (B ∩ D) − C.",
      },
      {
        termo: "Porcentagem",
        faz: "Se os dados vêm em %, trate o total como 100% e use as mesmas contas. Para passar de número para %: parte ÷ total × 100.",
      },
      {
        parte: "11. Mínimo e máximo",
        termo: "Mínimo da interseção",
        faz: "A união não pode passar do total. Então n(A ∩ B) é, no mínimo, n(A) + n(B) − total. Se der negativo, o mínimo é 0. Exemplo: total 100, A = 70, B = 60: pelo menos 30 nos dois.",
      },
      {
        termo: "Máximo da interseção",
        faz: "A interseção não pode ser maior que o menor conjunto. No exemplo (A = 70, B = 60), no máximo 60 estão nos dois: todo o B dentro do A.",
      },
      {
        termo: "Máximo de “nenhum”",
        faz: "“Nenhum” é o maior possível quando a união é a menor possível, ou seja, quando o menor conjunto está todo dentro do maior. No exemplo: 100 − 70 = 30.",
        pista: "Mínimo de “nenhum”: total − n(A) − n(B), ou 0 se der negativo. No exemplo: 0.",
      },
    ],
    cuidado:
      "Em “exatamente dois” e “só um”, a interseção tripla entra na conta: retire-a antes de preencher as regiões. Leia as palavras do enunciado: “e” é interseção; “ou” é união; “só” ou “apenas” é região exclusiva; “nenhum” é fora de tudo. E não troque os símbolos: ∈ liga elemento a conjunto; ⊂ liga conjunto a conjunto.",
  },
  questoes: [
    {
      topico: "Pertinência e inclusão",
      subassunto: "Elemento que também é conjunto",
      dificuldade: 5,
      raciocinio: "Listar os três elementos de C e só depois testar cada símbolo.",
      enunciado: "Seja C = {1, {2}, {1, 2}}. Assinale a afirmação verdadeira.",
      alternativas: ["2 ∈ C", "{1} ∈ C", "{2} ⊂ C", "{1} ⊂ C", "{1, 2} ⊂ C"],
      correta: 3,
      explicacao:
        "Os elementos de C são 1, {2} e {1, 2}. Como 1 é elemento de C, o conjunto {1} está contido em C.",
      explicacaoErradas:
        "2 sozinho não é elemento: o que existe é {2}. {1} não aparece como elemento. {2} ⊂ C exigiria que 2 fosse elemento. {1, 2} é elemento, e o certo seria “{1, 2} ∈ C”.",
      pegadinha:
        "Olhar para “{1, 2}” dentro de C e marcar que ele está contido. Ele pertence a C, pois é um elemento inteiro.",
      conhecimento:
        "“∈” compara elemento com conjunto. “⊂” compara conjunto com conjunto, e cada elemento do primeiro precisa estar no segundo.",
    },
    {
      topico: "Conjunto das partes",
      subassunto: "Crescimento do número de subconjuntos",
      dificuldade: 4,
      raciocinio: "Escrever a diferença como 2ⁿ⁺² − 2ⁿ e colocar 2ⁿ em evidência.",
      enunciado:
        "Um conjunto tem n elementos. Ao acrescentar dois novos elementos a ele, o número de subconjuntos aumenta em 96. O valor de n é",
      alternativas: ["3", "4", "6", "7", "5"],
      correta: 4,
      explicacao:
        "Cada elemento novo dobra o total, e dois multiplicam por 4. Logo, 4 · 2ⁿ − 2ⁿ = 3 · 2ⁿ = 96, então 2ⁿ = 32 e n = 5.",
      explicacaoErradas:
        "Com 3, 4, 6 e 7 elementos, o aumento seria de 24, 48, 192 e 384 subconjuntos, nessa ordem.",
      pegadinha:
        "Fazer 96 ÷ 2 = 48 e procurar uma potência próxima. O total é multiplicado por 4, mas o aumento é 3 vezes o valor antigo.",
      conhecimento: "Número de subconjuntos: 2ⁿ. Cada novo elemento dobra esse número.",
    },
    {
      topico: "Inclusão-exclusão",
      subassunto: "Fora dos três conjuntos",
      dificuldade: 5,
      raciocinio: "Calcular a união dos três e tirar do total.",
      enunciado:
        "Em uma fiscalização, 120 veículos foram vistoriados. Foram achadas falhas de documentação em 58, de pneus em 47 e de iluminação em 39. Havia falhas de documentação e pneus em 17, de documentação e iluminação em 14, de pneus e iluminação em 12, e dos três tipos em 6. O número de veículos sem nenhuma dessas falhas é",
      alternativas: ["7", "13", "19", "25", "76"],
      correta: 1,
      explicacao:
        "União = 58 + 47 + 39 − 17 − 14 − 12 + 6 = 107. Sem falhas: 120 − 107 = 13.",
      explicacaoErradas:
        "“7” soma os 6 duas vezes, e “19” esquece de devolver os 6. “25” é quem tem exatamente duas falhas, e “76” é quem tem exatamente uma.",
      pegadinha:
        "Parar depois de tirar as duplas. Ao subtrair as três duplas, a tripla sai três vezes e precisa voltar uma vez.",
      conhecimento:
        "n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).",
    },
    {
      topico: "Inclusão-exclusão",
      subassunto: "Exatamente um dos três",
      dificuldade: 5,
      raciocinio: "Preencher o diagrama do centro para fora e somar só as regiões externas.",
      enunciado:
        "Em um grupo de 90 agentes, 45 fizeram o curso de direção defensiva, 38 o de primeiros socorros e 30 o de abordagem. Direção defensiva e primeiros socorros foram feitos por 15, direção defensiva e abordagem por 12, primeiros socorros e abordagem por 10, e os três por 5. O número de agentes que fizeram exatamente um dos cursos é",
      alternativas: ["22", "39", "54", "76", "81"],
      correta: 2,
      explicacao:
        "Só direção defensiva: 45 − 10 − 7 − 5 = 23. Só primeiros socorros: 38 − 10 − 5 − 5 = 18. Só abordagem: 30 − 7 − 5 − 5 = 13. Total: 54.",
      explicacaoErradas:
        "“22” é quem fez exatamente dois cursos. “76” soma exatamente um e exatamente dois. “81” é a união, que inclui os 5 dos três cursos. “39” tira as duas duplas de cada curso e não devolve os 5, que saem duas vezes.",
      pegadinha:
        "Usar 15, 12 e 10 como se fossem regiões do diagrama. Esses números já contêm os 5 que fizeram os três cursos.",
      conhecimento:
        "Exatamente dois: cada dupla menos a tripla. Exatamente um: o conjunto menos as duas duplas puras e a tripla.",
    },
    {
      topico: "Operações com conjuntos",
      subassunto: "Complementar e De Morgan",
      dificuldade: 4,
      raciocinio: "Passar A' e B' para A e B, achar a união e usar A' ∩ B' = (A ∪ B)'.",
      enunciado:
        "No universo U, com 200 elementos, n(A') = 120, n(B') = 90 e n(A ∩ B) = 30. O valor de n(A' ∩ B') é",
      alternativas: ["40", "30", "50", "80", "90"],
      correta: 0,
      explicacao:
        "n(A) = 80 e n(B) = 110. A união tem 80 + 110 − 30 = 160. Como A' ∩ B' é o que fica fora da união, são 200 − 160 = 40.",
      explicacaoErradas:
        "“30” repete a interseção de A com B. “50” é só A, “80” é só B ou o próprio n(A), e “90” é o que está fora de B.",
      pegadinha:
        "Achar que A' ∩ B' é o complementar da interseção. Pela regra de De Morgan, ele é o complementar da união.",
      conhecimento: "(A ∪ B)' = A' ∩ B'. Fora da união significa fora de A e fora de B.",
    },
    {
      topico: "Operações com conjuntos",
      subassunto: "Interseção mínima e máxima",
      dificuldade: 4,
      raciocinio: "O máximo é o menor dos conjuntos. O mínimo aparece quando a união ocupa todo o total.",
      enunciado:
        "Em uma frota de 100 veículos, 70 têm tacógrafo e 60 têm rastreador. Sobre o número de veículos que têm os dois equipamentos, é correto afirmar que",
      alternativas: [
        "há exatamente 30 veículos com os dois equipamentos",
        "há no mínimo 10 e no máximo 60 veículos com os dois",
        "há no mínimo 30 e no máximo 60 veículos com os dois",
        "há no mínimo 30 e no máximo 70 veículos com os dois",
        "há no mínimo 60 e no máximo 70 veículos com os dois",
      ],
      correta: 2,
      explicacao:
        "A interseção não passa do menor conjunto: 60. A união não passa de 100, então a interseção é, no mínimo, 70 + 60 − 100 = 30.",
      explicacaoErradas:
        "“exatamente 30” só vale se todo veículo tiver ao menos um equipamento, e o enunciado não diz isso. “mínimo de 10” ignora o limite da frota. “máximo de 70” é impossível, pois só 60 têm rastreador.",
      pegadinha:
        "Fazer 70 + 60 − 100 = 30 e tratar o resultado como valor exato. Sem saber a união, 30 é só o piso.",
      conhecimento: "max(0, n(A) + n(B) − total) ≤ n(A ∩ B) ≤ menor entre n(A) e n(B).",
    },
  ],
};

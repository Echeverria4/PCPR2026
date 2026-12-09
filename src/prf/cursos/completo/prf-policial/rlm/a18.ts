import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-18",
  resumo: {
    ideia:
      "Orientação espacial é saber onde as coisas estão. A aula cobra duas ideias: pontos cardeais e vistas de um sólido. As questões ainda trazem mapas, giros, cubos, tabuleiros e caminhos. São 8 blocos: pontos cardeais e colaterais; deslocamentos no mapa; andar por ruas; giros, esquerda e direita; vistas de um sólido; cubo pintado e cortado; tabuleiros e posições; fronteiras e caminhos.",
    itens: [
      {
        parte: "1. Pontos cardeais e colaterais",
        termo: "Pontos cardeais",
        faz: "Norte para cima, sul para baixo, leste à direita e oeste à esquerda.",
      },
      {
        termo: "Leste ou Este",
        faz: "Leste também aparece como Este, com a letra E. É a mesma direção: à direita no mapa.",
      },
      {
        termo: "Pontos colaterais",
        faz: "Ficam entre os cardeais: nordeste, sudeste, sudoeste e noroeste.",
      },
      {
        termo: "Ângulos",
        faz: "Entre dois cardeais vizinhos há 90°. Entre um cardeal e o colateral vizinho há 45°.",
      },
      {
        termo: "Rosa dos ventos",
        faz: "Com os 8 pontos em volta de um círculo, cada passo para o vizinho vale 45°. Do norte, girando para a direita: NE (45°), L (90°), SE (135°), S (180°).",
        pista: "Quem olha para o norte e gira 135° para a direita passa a olhar para o sudeste.",
      },
      {
        termo: "Direções opostas",
        faz: "Norte e sul, leste e oeste, nordeste e sudoeste, sudeste e noroeste ficam na mesma linha, em lados opostos: 180° entre eles.",
        pista: "Meia-volta troca a direção pela oposta: quem olhava para o NE passa a olhar para o SO.",
      },
      {
        parte: "2. Deslocamentos no mapa",
        termo: "Deslocamento líquido",
        faz: "Some o que foi para o norte e tire o que foi para o sul. Faça o mesmo com leste e oeste.",
      },
      {
        termo: "Saldo na prática",
        faz: "5 km N, 2 km L, 8 km S e 6 km L. Norte-sul: 5 − 8 = −3, ou seja, 3 km para o sul. Leste-oeste: 2 + 6 = 8 km para o leste.",
      },
      {
        termo: "Distância em linha reta",
        faz: "Com os dois saldos, use Pitágoras.",
        pista: "Saldos de 6 km e 8 km: 6² + 8² = 100, então a distância é 10 km.",
      },
      {
        termo: "Caminho mais curto",
        faz: "Para chegar ao mesmo destino andando menos, ande só os saldos, em qualquer ordem, ou siga a reta que liga o início ao fim.",
        pista: "Se a questão propõe outro trajeto, confira se os saldos dele são iguais aos do trajeto original.",
      },
      {
        termo: "Andar na diagonal",
        faz: "Andar d para um colateral (NE, SE, SO ou NO) é andar d ÷ √2 em cada um dos dois cardeais. 4 km para o SE dão cerca de 2,83 km para o sul e 2,83 km para o leste.",
        pista: "Por Pitágoras: x² + x² = d², então x = d ÷ √2, cerca de 0,71 × d.",
      },
      {
        termo: "Diagonal não é a soma dos lados",
        faz: "Ir 3 km para o leste e 3 km para o sul equivale a cerca de 4,24 km para o sudeste (3 × √2), e não a 3 km nem a 6 km.",
      },
      {
        termo: "Diagonal e cardeal juntos",
        faz: "Quebre cada trecho diagonal em suas duas partes e some os saldos. 2 km N e depois 4 km SE: norte-sul = 2 − 2,83 = −0,83, ou seja, 0,83 km para o sul; e 2,83 km para o leste.",
      },
      {
        parte: "3. Andar por ruas",
        termo: "Mapa em grade",
        faz: "As ruas formam uma grade de quarteirões. Quem anda pelas ruas não corta o quarteirão: a distância andada é a soma dos trechos, sem Pitágoras.",
      },
      {
        termo: "Quarteirões diferentes",
        faz: "Cada direção tem sua medida. Com quarteirões de 100 m (leste-oeste) e 80 m (norte-sul), andar 4 quarteirões para o leste e 3 para o norte dá 400 + 240 = 640 m.",
      },
      {
        termo: "Só dois sentidos",
        faz: "Se a regra só deixa andar para o leste e para o norte, ninguém volta: todo trajeto entre os mesmos dois pontos tem o mesmo tamanho. Muda só a ordem dos trechos.",
        pista: "Por isso costuma haver vários trajetos possíveis entre dois pontos.",
      },
      {
        parte: "4. Giros, esquerda e direita",
        termo: "Giros",
        faz: "Acompanhe a frente da pessoa, um giro por vez. Esquerda e direita dependem de para onde ela olha.",
      },
      {
        termo: "Somar giros",
        faz: "Some os giros para um lado e tire os do outro. 50° à esquerda, 20° à esquerda e 35° à direita: 70 − 35 = 35° à esquerda.",
      },
      {
        termo: "Meia-volta e volta inteira",
        faz: "Meia-volta = 180°: a pessoa passa a olhar para o lado oposto. Volta inteira = 360°: volta a olhar para onde olhava. Quatro giros de 90° para o mesmo lado = volta inteira.",
      },
      {
        termo: "Horário e anti-horário",
        faz: "Visto de cima, girar no sentido horário é girar para a direita. Anti-horário é para a esquerda.",
        pista: "Do norte, 90° no sentido horário leva ao leste; no anti-horário, ao oeste.",
      },
      {
        termo: "Direita de quem olha",
        faz: "Olhando para o norte, a direita é o leste. Para o sul, é o oeste. Para o leste, é o sul. Para o oeste, é o norte. A esquerda é sempre a oposta.",
      },
      {
        termo: "Ponto à esquerda de quem anda",
        faz: "Andando para o leste, o que está ao norte fica à esquerda e o que está ao sul fica à direita. Andando para o norte, o que está a oeste fica à esquerda.",
        pista: "Para um ponto ficar sempre à esquerda, a pessoa não pode passar para o outro lado dele.",
      },
      {
        parte: "5. Vistas de um sólido",
        termo: "Vistas de um sólido",
        faz: "É o que se vê de um lado só: de frente, de cima ou de lado.",
        pista: "Cilindro em pé: retângulo de frente e círculo de cima.",
      },
      {
        termo: "Projeção num plano",
        faz: "Cada vista é a projeção do sólido num plano, como uma foto reta de um lado só: frontal (de frente), superior (de cima) e lateral (da direita ou da esquerda).",
      },
      {
        termo: "Uma vista não basta",
        faz: "Sólidos diferentes podem ter a mesma vista de frente. Só cruzando duas ou três vistas dá para saber o que é possível.",
      },
      {
        termo: "Cubos empilhados",
        faz: "Pense em andares (altura), filas de frente e filas laterais, como num cubo de 3 × 3 × 3 = 27 lugares. Cada lugar tem cubo ou não.",
      },
      {
        termo: "Vista de cima com cubos",
        faz: "Mostra cada casa do chão que tem pelo menos um cubo. Não mostra a altura.",
      },
      {
        termo: "Vista de frente com cubos",
        faz: "Em cada fila que vai da frente para o fundo, aparece só a coluna mais alta. As mais baixas ficam escondidas atrás dela.",
      },
      {
        termo: "Vista lateral com cubos",
        faz: "Mesma ideia, olhando de lado: em cada fila vista de lado, aparece só a coluna mais alta.",
      },
      {
        termo: "Conferir uma vista",
        faz: "Parta da vista de cima, marque as alturas que a vista lateral exige e veja se a vista de frente bate. Se alguma fila não fecha, o sólido é impossível.",
        pista: "Basta achar um sólido que sirva para a vista ser possível.",
      },
      {
        parte: "6. Cubo pintado e cortado",
        termo: "Cortes no cubo",
        faz: "2 cortes em cada uma das 3 direções dividem cada aresta em 3 partes: 3 × 3 × 3 = 27 cubinhos. Com k cortes por direção, saem (k + 1)³.",
      },
      {
        termo: "Três faces pintadas",
        faz: "São os cubinhos dos cantos (vértices): sempre 8, qualquer que seja o tamanho do cubo.",
      },
      {
        termo: "Duas faces pintadas",
        faz: "Ficam no meio das arestas: 12 × (n − 2), em que n é o número de partes em cada aresta. No 3 × 3 × 3: 12.",
      },
      {
        termo: "Uma face pintada",
        faz: "Ficam no miolo de cada face: 6 × (n − 2)². No 3 × 3 × 3: 6, um no centro de cada face.",
      },
      {
        termo: "Sem tinta",
        faz: "Ficam no núcleo, sem contato com o lado de fora: (n − 2)³. No 3 × 3 × 3: só 1, o do centro.",
      },
      {
        termo: "Conferir a soma dos cubinhos",
        faz: "No 4 × 4 × 4: 8 + 24 + 24 + 8 = 64 cubinhos. A soma dos quatro grupos sempre dá n³.",
      },
      {
        parte: "7. Tabuleiros e posições",
        termo: "Casas vizinhas",
        faz: "No tabuleiro, vizinhas são as casas com um lado em comum: acima, abaixo, à esquerda e à direita. Casa na diagonal só conta se a questão disser.",
      },
      {
        termo: "Preencher sem repetir",
        faz: "Comece pela casa mais presa, a que já tem mais vizinhas preenchidas. Com 3 letras e 2 vizinhas de letras diferentes, só sobra uma letra para ela.",
      },
      {
        termo: "Casa com letra fixa ou não",
        faz: "A casa só tem letra fixa se toda forma válida de preencher der a mesma letra nela. Se duas formas válidas dão letras diferentes, ela aceita mais de uma.",
      },
      {
        termo: "Posição de antes",
        faz: "Posição inicial = posição atual + avanços, ou posição atual − perdas. Hoje em 4º e avançou 3: começou em 7º. Hoje em 6º e perdeu 2: começou em 4º.",
      },
      {
        termo: "Conferir as posições",
        faz: "Somando todos os ganhos (+) e perdas (−) da tabela, o resultado é zero: cada posição que um ganhou, outro perdeu.",
      },
      {
        parte: "8. Fronteiras e caminhos",
        termo: "Esquema de fronteiras",
        faz: "Cada região vira um ponto. Duas regiões com fronteira em comum ganham um traço entre elas.",
      },
      {
        termo: "Eliminar esquemas",
        faz: "Comece pela região com mais vizinhas: liste com quem ela faz fronteira e descarte os esquemas em que falta ou sobra um traço.",
      },
      {
        termo: "Caminhos com setas",
        faz: "Siga sempre o sentido da seta. Liste os caminhos em ordem, separando pelo primeiro ponto depois da saída, para não pular nenhum.",
      },
      {
        termo: "Caminhos diferentes",
        faz: "Dois caminhos são diferentes se um usa pelo menos uma via que o outro não usa. Ida e volta entre dois pontos (setas nos dois sentidos) gera caminho novo, se a questão não proibir.",
      },
      {
        termo: "Somar as chegadas",
        faz: "Sem idas e voltas no mapa, os caminhos até um ponto são a soma dos caminhos até os pontos que apontam para ele. Saída → A, saída → B, A → B, A → C, B → C, C → fim. A: 1; B: 1 + 1 = 2; C: 1 + 2 = 3; fim: 3.",
        pista: "Com ida e volta no mapa, prefira listar os caminhos um a um.",
      },
    ],
    cuidado:
      "Quem olha para o sul tem o leste à esquerda. Não use o mapa fixo em giros: acompanhe a frente da pessoa. Andar 6 km para o sudeste não é andar 6 km para o leste e 6 km para o sul: na diagonal, cada parte é menor. Uma vista sozinha não mostra o sólido: cruze as vistas antes de julgar.",
  },
  questoes: [
    {
      topico: "Deslocamento",
      subassunto: "Saldo em cada direção",
      dificuldade: 5,
      raciocinio: "Tirar o saldo norte–sul e o saldo leste–oeste e aplicar Pitágoras.",
      enunciado:
        "Uma viatura sai de um posto e anda 9 km para o norte, 5 km para o leste, 3 km para o sul e mais 3 km para o leste. A distância em linha reta até o posto, em km, é",
      alternativas: ["20", "14", "10", "48", "√145"],
      correta: 2,
      explicacao: "Saldo: 6 km ao norte e 8 km ao leste. √(36 + 64) = 10 km.",
      explicacaoErradas:
        "“20” soma todos os trechos. “14” soma os dois saldos. “48” multiplica os saldos. “√145” ignora os 3 km para o sul.",
      pegadinha: "Somar os saldos. Eles são catetos, e a distância é a hipotenusa.",
      conhecimento: "Deslocamento considera só o ponto de saída e o de chegada.",
    },
    {
      topico: "Pontos cardeais",
      subassunto: "Giros em sequência",
      dificuldade: 4,
      raciocinio: "Acompanhar a frente da pessoa em cada giro.",
      enunciado:
        "Um agente está de frente para o norte. Ele gira 90° para a direita, depois 180° e, por fim, 45° para a esquerda. Ele fica de frente para o",
      alternativas: ["noroeste", "sudoeste", "sudeste", "nordeste", "sul"],
      correta: 1,
      explicacao:
        "Norte, 90° à direita: leste. Mais 180°: oeste. De frente para o oeste, a esquerda é o sul. 45° para esse lado: sudoeste.",
      explicacaoErradas:
        "“noroeste” gira para a direita no fim. “nordeste” ignora o giro de 180°, e “sudeste” ignora esse giro e ainda troca o lado. “sul” gira 90° no fim, em vez de 45°.",
      pegadinha: "Usar a esquerda do mapa. Para quem olha para o oeste, a esquerda é o sul.",
      conhecimento: "Giro à direita segue o sentido dos ponteiros do relógio.",
    },
    {
      topico: "Pontos colaterais",
      subassunto: "Ângulo entre direções",
      dificuldade: 4,
      raciocinio: "Do nordeste ao leste são 45°. Do leste ao sul são 90°.",
      enunciado: "O menor ângulo entre as direções nordeste e sul é de",
      alternativas: ["45°", "90°", "225°", "135°", "180°"],
      correta: 3,
      explicacao: "Do nordeste ao leste há 45°, e do leste ao sul, 90°. Total: 135°.",
      explicacaoErradas:
        "“225°” é o maior ângulo, dando a volta pelo outro lado. “180°” seria a direção oposta, sudoeste. “90°” seria entre nordeste e sudeste. “45°” seria entre nordeste e norte.",
      pegadinha: "Medir pelo lado mais longo. A questão pede o menor ângulo.",
      conhecimento: "A rosa dos ventos divide 360° em oito partes de 45°.",
    },
    {
      topico: "Vistas de sólidos",
      subassunto: "Identificar o sólido",
      dificuldade: 4,
      raciocinio: "De cima, círculo. De frente e de lado, triângulo.",
      enunciado:
        "Um sólido apoiado em uma mesa tem vista frontal e vista lateral triangulares, e sua vista superior é um círculo. Esse sólido é",
      alternativas: ["um cone", "uma pirâmide de base quadrada", "um cilindro", "uma esfera", "um prisma triangular"],
      correta: 0,
      explicacao: "O cone em pé mostra um triângulo de frente e de lado, e um círculo de cima.",
      explicacaoErradas:
        "“uma pirâmide de base quadrada” mostraria um quadrado de cima. “um cilindro” mostraria um retângulo de frente. “uma esfera” mostraria um círculo em todas as vistas. “um prisma triangular” mostraria um retângulo de cima.",
      pegadinha: "Confundir cone com pirâmide. A vista de cima desfaz a dúvida.",
      conhecimento: "Vista é a projeção do sólido em um plano.",
    },
    {
      topico: "Deslocamento",
      subassunto: "Caminho de volta",
      dificuldade: 5,
      raciocinio: "Achar onde o drone parou. A volta é a direção oposta.",
      enunciado:
        "Um drone sai do ponto A e voa 4 km para o sul, 6 km para o oeste, 2 km para o norte e 4 km para o leste. Para voltar a A em linha reta, ele deve voar",
      alternativas: [
        "2√2 km para o sudoeste",
        "4 km para o nordeste",
        "16 km para o nordeste",
        "2√2 km para o noroeste",
        "2√2 km para o nordeste",
      ],
      correta: 4,
      explicacao:
        "Saldo: 2 km ao sul e 2 km a oeste. O drone está a sudoeste de A, a √8 = 2√2 km. A volta é para o nordeste.",
      explicacaoErradas:
        "“2√2 km para o sudoeste” indica onde o drone está, e não a volta. “4 km para o nordeste” soma os saldos. “16 km para o nordeste” soma os trechos. “2√2 km para o noroeste” troca leste por oeste.",
      pegadinha: "Responder a posição do drone. A volta é o sentido contrário.",
      conhecimento: "Direção de volta = direção oposta à posição final.",
    },
    {
      topico: "Vistas de sólidos",
      subassunto: "Cubos empilhados",
      dificuldade: 5,
      raciocinio: "De frente, o cubo de cima aparece. De cima, ele cobre o cubo do meio.",
      enunciado:
        "Três cubos iguais estão em fila sobre uma mesa, da esquerda para a direita de quem olha de frente. Um quarto cubo está sobre o cubo do meio. O número de quadrados na vista frontal e na vista superior é, respectivamente,",
      alternativas: ["3 e 4", "4 e 4", "3 e 3", "4 e 3", "4 e 1"],
      correta: 3,
      explicacao:
        "De frente, veem-se os 3 cubos da fila e o de cima: 4 quadrados. De cima, o quarto cubo cobre o do meio: 3 quadrados.",
      explicacaoErradas:
        "“4 e 4” conta o cubo de cima como uma casa a mais na vista superior. “3 e 3” ignora o cubo de cima. “3 e 4” troca as vistas. “4 e 1” conta só o cubo de cima na vista superior.",
      pegadinha: "Contar cubos em vez de quadrados. Na vista de cima, os cubos empilhados viram um só.",
      conhecimento: "Na vista superior, cada coluna aparece como um só quadrado.",
    },
  ],
};

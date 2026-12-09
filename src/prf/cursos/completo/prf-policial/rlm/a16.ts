import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-16",
  resumo: {
    ideia:
      "Geometria espacial trata de sólidos. Quase toda conta usa duas ideias: a área da superfície e o volume, que é o espaço ocupado. Volume de prisma e cilindro: base · altura. De pirâmide e cone: base · altura ÷ 3. São 12 blocos: poliedros e corpos redondos; relação de Euler e poliedros de Platão; prisma: elementos e tipos; prisma: área e volume; paralelepípedo e cubo; litros e problemas de volume; pirâmide; tronco e sólidos semelhantes; cilindro; cone; esfera; inscrição e circunscrição de sólidos.",
    itens: [
      {
        parte: "1. Poliedros e corpos redondos",
        termo: "Poliedro",
        faz: "Sólido fechado formado só por polígonos, que são as faces. Aresta é o encontro de duas faces. Vértice é a ponta onde as arestas se encontram. Cubo: 6 faces, 12 arestas e 8 vértices.",
      },
      {
        termo: "Poliedro convexo ou não",
        faz: "Convexo: o segmento que liga dois pontos quaisquer do sólido fica todo dentro dele. Não convexo (côncavo) tem uma parte “afundada”. As provas usam quase sempre os convexos.",
      },
      {
        termo: "Corpos redondos",
        faz: "Cilindro, cone e esfera têm partes curvas. Não são poliedros: neles não se fala em faces, arestas ou vértices.",
      },
      {
        termo: "Área e volume",
        faz: "Área da superfície: soma das áreas de tudo o que cobre o sólido (m², cm²). Volume: espaço ocupado dentro dele (m³, cm³).",
        pista: "Planificar é abrir o sólido no papel. A área total é a área dessa figura aberta.",
      },
      {
        parte: "2. Relação de Euler e poliedros de Platão",
        termo: "Relação de Euler",
        faz: "Em todo poliedro convexo: V − A + F = 2 (vértices menos arestas mais faces). Cubo: 8 − 12 + 6 = 2.",
      },
      {
        termo: "Contar arestas pelas faces",
        faz: "Some os lados de todas as faces e divida por 2, porque cada aresta fica entre duas faces. 6 quadrados e 8 triângulos: (24 + 24) ÷ 2 = 24 arestas. Euler: V = 2 + 24 − 14 = 12 vértices.",
      },
      {
        termo: "Poliedros de Platão",
        faz: "Três condições: todas as faces têm o mesmo número de arestas; de cada vértice sai o mesmo número de arestas; vale a relação de Euler. Só existem 5 tipos.",
      },
      {
        termo: "Poliedros regulares",
        faz: "Convexos, com faces que são polígonos regulares iguais e com o mesmo número de arestas saindo de cada vértice. Também são 5.",
        pista: "Todo poliedro regular é de Platão, mas nem todo poliedro de Platão é regular.",
      },
      {
        termo: "Os cinco regulares",
        faz: "Tetraedro: 4 faces triangulares. Hexaedro (cubo): 6 faces quadradas. Octaedro: 8 triangulares. Dodecaedro: 12 pentagonais. Icosaedro: 20 triangulares.",
        pista: "Arestas e vértices: tetraedro 6 e 4; cubo 12 e 8; octaedro 12 e 6; dodecaedro 30 e 20; icosaedro 30 e 12.",
      },
      {
        parte: "3. Prisma: elementos e tipos",
        termo: "Prisma",
        faz: "Poliedro com duas bases iguais e paralelas. As faces laterais são paralelogramos que ligam uma base à outra.",
      },
      {
        termo: "Elementos do prisma",
        faz: "Bases; arestas da base (os lados das bases); faces laterais; arestas laterais (ligam uma base à outra); altura: distância entre os planos das duas bases.",
      },
      {
        termo: "Nome pela base",
        faz: "Base triângulo: prisma triangular. Quadrilátero: quadrangular. Pentágono: pentagonal. Hexágono: hexagonal.",
      },
      {
        termo: "Prisma reto ou oblíquo",
        faz: "Reto: as arestas laterais formam 90° com as bases, e as faces laterais são retângulos. Oblíquo: as arestas laterais são inclinadas, e a altura fica menor que elas.",
      },
      {
        termo: "Prisma regular",
        faz: "Prisma reto cuja base é um polígono regular. Ex.: prisma hexagonal regular.",
      },
      {
        parte: "4. Prisma: área e volume",
        termo: "Área do prisma",
        faz: "Área total = área lateral + 2 · área da base. A lateral é a soma das faces laterais.",
        pista: "No prisma reto, área lateral = perímetro da base · altura.",
      },
      {
        termo: "Prisma e cilindro",
        faz: "Volume = área da base · altura.",
        pista: "Vale para qualquer base: triângulo, trapézio, hexágono ou círculo.",
      },
      {
        termo: "Prisma triangular",
        faz: "Base: triângulo retângulo de catetos 3 e 4 (hipotenusa 5). Altura 10. Lateral = (3 + 4 + 5) · 10 = 120. Bases = 2 · 6 = 12. Total = 132. Volume = 6 · 10 = 60.",
      },
      {
        termo: "Prisma de base trapézio",
        faz: "Base: trapézio de bases 10 e 6 e altura 4, área 32. Se o prisma tem 20 de comprimento, volume = 32 · 20 = 640.",
      },
      {
        termo: "Prisma hexagonal",
        faz: "Base: hexágono regular de lado 2, área = 6 · 2²√3 ÷ 4 = 6√3. Com altura 5, volume = 30√3.",
        pista: "Um tampo hexagonal com espessura é um prisma: a espessura é a altura.",
      },
      {
        termo: "Princípio de Cavalieri",
        faz: "Dois sólidos com a mesma altura, cortados por planos paralelos à base, que dão sempre seções de mesma área, têm o mesmo volume. Por isso o prisma oblíquo tem o volume do reto de mesma base e altura.",
        pista: "Vale para qualquer sólido, não só para prismas.",
      },
      {
        parte: "5. Paralelepípedo e cubo",
        termo: "Paralelepípedo",
        faz: "Prisma de base paralelogramo. O mais cobrado é o bloco retangular (forma de caixa), de dimensões a, b e c. Volume = a · b · c.",
      },
      {
        termo: "Área do paralelepípedo",
        faz: "São 6 retângulos, iguais dois a dois: área = 2(ab + ac + bc). Caixa 3 × 4 × 12: 2 · (12 + 36 + 48) = 192.",
      },
      {
        termo: "Diagonal do paralelepípedo",
        faz: "Liga dois cantos opostos, passando por dentro: D = √(a² + b² + c²). Caixa 3 × 4 × 12: √(9 + 16 + 144) = √169 = 13.",
      },
      {
        termo: "Cubo",
        faz: "Todas as arestas iguais a a. Volume = a³. Área = 6a². Diagonal da face = a√2. Diagonal do cubo = a√3.",
      },
      {
        termo: "Volume menor que a área",
        faz: "No cubo, o número do volume (a³) é menor que o da área (6a²) quando a < 6. Com a = 6, os dois dão 216.",
      },
      {
        termo: "Dobrar as arestas",
        faz: "Caixa com todas as arestas dobradas: área × 4 (2²) e volume × 8 (2³). Triplicadas: área × 9 e volume × 27.",
      },
      {
        parte: "6. Litros e problemas de volume",
        termo: "Litros",
        faz: "1 m³ = 1.000 litros. 1 dm³ = 1 litro.",
        pista: "1 cm³ = 1 mL.",
      },
      {
        termo: "Converter volume",
        faz: "Cada degrau (m³ → dm³ → cm³) multiplica por 1.000. 2,5 m³ = 2.500 dm³ = 2.500 L. 40.000 mL = 40 L = 0,04 m³.",
      },
      {
        termo: "Caixa em litros",
        faz: "Caixa de 120 cm × 50 cm × 60 cm. Em decímetros: 12 × 5 × 6 = 360 dm³ = 360 L.",
        pista: "Passe as medidas para decímetro antes: o resultado já sai em litros.",
      },
      {
        termo: "Quantos cabem",
        faz: "Divida os volumes, mas veja se as medidas encaixam. Caixa 30 × 20 × 10 e peças 5 × 4 × 2: 6 · 5 · 5 = 150 peças (6.000 ÷ 40 = 150).",
      },
      {
        termo: "Altura do líquido",
        faz: "Altura = volume ÷ área da base. Tanque de base 2 m × 1 m (2 m²): tirar 600 L (0,6 m³) baixa o nível 0,6 ÷ 2 = 0,3 m, ou 30 cm.",
      },
      {
        termo: "Vazão",
        faz: "Vazão = volume ÷ tempo. Tempo = volume ÷ vazão. Tanque de 12 m³ (12.000 L) a 20 L por segundo: 600 s, ou 10 min.",
      },
      {
        termo: "Mistura no recipiente",
        faz: "60 L de combustível com 25% de álcool: 15 L de álcool e 45 L de gasolina. Tirar 20 L da mistura tira 5 L de álcool e 15 L de gasolina: a proporção não muda.",
      },
      {
        parte: "7. Pirâmide",
        termo: "Pirâmide",
        faz: "Poliedro com uma só base. As faces laterais são triângulos que se encontram num ponto: o vértice. Nome pela base: triangular, quadrangular, hexagonal.",
      },
      {
        termo: "Pirâmide regular",
        faz: "A base é um polígono regular, e o vértice fica bem acima do centro da base. As faces laterais são triângulos isósceles iguais.",
      },
      {
        termo: "Pirâmide e cone",
        faz: "Volume = área da base · altura ÷ 3.",
        pista: "Com a mesma base e a mesma altura, o cone tem 1/3 do volume do cilindro.",
      },
      {
        termo: "Apótema da pirâmide",
        faz: "É a altura de cada face lateral. Vem de Pitágoras com a altura e a metade do lado da base.",
        pista: "Base quadrada de lado 6 e altura 4: √(4² + 3²) = 5.",
      },
      {
        termo: "Aresta lateral",
        faz: "Liga o vértice da pirâmide a um canto da base. Na face lateral: aresta² = apótema² + (lado ÷ 2)². Lado 6 e apótema 5: √(25 + 9) = √34.",
      },
      {
        termo: "Área da pirâmide",
        faz: "Área total = base + área lateral (só uma base). Base de lado 6 e apótema 5: 36 + 4 · (6 · 5 ÷ 2) = 36 + 60 = 96. Volume com altura 4: 36 · 4 ÷ 3 = 48.",
      },
      {
        termo: "Todas as arestas iguais",
        faz: "Pirâmide quadrangular com todas as arestas 4: base 16 e 4 faces equiláteras de área 4√3 cada. Área total = 16 + 16√3.",
      },
      {
        termo: "Tetraedro regular",
        faz: "Pirâmide de 4 faces, todas triângulos equiláteros. Área total = 4 · L²√3 ÷ 4 = L²√3. Aresta 2: área 4√3.",
      },
      {
        parte: "8. Tronco e sólidos semelhantes",
        termo: "Tronco de pirâmide",
        faz: "Um corte paralelo à base divide a pirâmide em duas partes: uma pirâmide menor em cima e o tronco embaixo. O tronco tem duas bases (B, a maior, e b, a menor) e altura h.",
      },
      {
        termo: "Volume do tronco",
        faz: "Jeito 1: pirâmide inteira − pirâmide de cima. Jeito 2: V = h ÷ 3 · (B + √(B · b) + b).",
        pista: "Base 6 × 6 (B = 36), altura 4, corte no meio: b = 9 e h = 2. 48 − 6 = 42, e 2 ÷ 3 · (36 + 18 + 9) = 42.",
      },
      {
        termo: "Corte no meio da altura",
        faz: "A pirâmide de cima é semelhante à inteira, com razão 1/2. Ela tem (1/2)³ = 1/8 do volume. O tronco fica com 7/8.",
      },
      {
        termo: "Tronco de cone",
        faz: "Mesmo raciocínio: cone inteiro − cone de cima. As duas bases são círculos.",
      },
      {
        termo: "Sólidos semelhantes",
        faz: "Se as medidas estão na razão k, as áreas ficam na razão k² e os volumes na razão k³. Medidas 3 vezes menores: volume 27 vezes menor.",
      },
      {
        parte: "9. Cilindro",
        termo: "Elementos do cilindro",
        faz: "Duas bases que são círculos iguais e paralelos. Raio da base (r), altura (h), eixo (liga os centros das bases) e geratriz (segmento da lateral, paralelo ao eixo).",
      },
      {
        termo: "Cilindro reto ou oblíquo",
        faz: "Reto: a geratriz forma 90° com as bases, e geratriz = altura. Oblíquo: a geratriz é inclinada.",
      },
      {
        termo: "Cilindro",
        faz: "Área lateral = 2πrh.",
        pista: "Aberta, a lateral vira um retângulo: um lado é o contorno da base (2πr), e o outro é a altura.",
      },
      {
        termo: "Área total do cilindro",
        faz: "2 bases + lateral = 2πr² + 2πrh. Raio 3 e altura 5: 18π + 30π = 48π.",
      },
      {
        termo: "Volume do cilindro",
        faz: "V = πr² · h. Raio 3 e altura 5: 45π. Tanque de raio 0,5 m e 6 m de comprimento: π · 0,25 · 6 = 1,5π ≈ 4,71 m³ = 4.710 L (com π = 3,14).",
      },
      {
        termo: "Cilindro equilátero",
        faz: "Altura igual ao diâmetro: h = 2r. O corte pelo eixo é um quadrado.",
      },
      {
        termo: "Passar líquido de um cilindro a outro",
        faz: "O volume não muda. Cilindro de raio 1 e altura 6 (6π) despejado em outro de raio 2 (base 4π): altura = 6π ÷ 4π = 1,5.",
      },
      {
        termo: "Cilindro cortado inclinado",
        faz: "Com o topo cortado na diagonal, volume = πr² · média das duas alturas. Raio 3, alturas 10 e 6: π · 9 · 8 = 72π.",
      },
      {
        parte: "10. Cone",
        termo: "Elementos do cone",
        faz: "Base circular e um vértice. Raio (r), altura (h, do vértice ao centro da base) e geratriz (g, do vértice à borda da base). Reto: o eixo forma 90° com a base. Oblíquo: não forma.",
      },
      {
        termo: "Geratriz do cone",
        faz: "g² = r² + h². Área lateral = πrg.",
      },
      {
        termo: "Área total do cone",
        faz: "Base + lateral = πr² + πrg. Raio 3 e altura 4: g = 5; 9π + 15π = 24π.",
      },
      {
        termo: "Volume do cone",
        faz: "V = πr² · h ÷ 3. Raio 3 e altura 4: 9π · 4 ÷ 3 = 12π.",
      },
      {
        termo: "Achar o raio pelo volume",
        faz: "Cone de volume 32π e altura 6: πr² · 6 ÷ 3 = 32π ⇒ 2r² = 32 ⇒ r² = 16 ⇒ r = 4.",
      },
      {
        termo: "Cone aberto",
        faz: "A lateral aberta é um setor circular de raio g. Ângulo = 360° · r ÷ g. Raio 3 e g = 5: 216°.",
      },
      {
        termo: "Cone equilátero",
        faz: "Geratriz igual ao diâmetro: g = 2r. O corte pelo eixo é um triângulo equilátero.",
      },
      {
        parte: "11. Esfera",
        termo: "Esfera",
        faz: "Volume = 4πr³ ÷ 3. Área = 4πr².",
        pista: "Raio 3: volume 36π e área 36π.",
      },
      {
        termo: "Esfera pelo diâmetro",
        faz: "Diâmetro 10: raio 5. Área = 4π · 25 = 100π. Volume = 4π · 125 ÷ 3 = 500π ÷ 3.",
        pista: "Se a questão der o diâmetro, divida por 2 antes de usar a fórmula.",
      },
      {
        termo: "Raio pela metade",
        faz: "O volume vai com r³, e a área com r². Raio pela metade: volume ÷ 8 (e não ÷ 2) e área ÷ 4.",
      },
      {
        termo: "Meia esfera",
        faz: "Volume = 2πr³ ÷ 3. Parte curva = 2πr². Se for fechada embaixo, some o círculo da base (πr²).",
      },
      {
        parte: "12. Inscrição e circunscrição de sólidos",
        termo: "Esfera no cubo",
        faz: "Esfera inscrita em cubo: o diâmetro é igual à aresta.",
        pista: "Cubo de aresta 6: esfera de raio 3.",
      },
      {
        termo: "Cubo dentro da esfera",
        faz: "Cubo inscrito na esfera: os cantos tocam a esfera, e o diâmetro é a diagonal do cubo (a√3). Raio 3√3: diâmetro 6√3, aresta 6 e volume 216.",
      },
      {
        termo: "Esfera no cilindro equilátero",
        faz: "A esfera toca a lateral e as duas bases: raio da esfera = raio da base, e h = 2r. O volume da esfera é 2/3 do volume do cilindro.",
      },
      {
        termo: "Cilindro dentro da esfera",
        faz: "Corte pelo eixo: R² = r² + (h ÷ 2)². Cilindro de raio 3 e altura 8: R = √(9 + 16) = 5.",
      },
      {
        termo: "Esfera dentro do cone ou da pirâmide",
        faz: "No corte pelo vértice, a esfera vira o círculo inscrito no triângulo. Raio = área do triângulo ÷ metade do perímetro. Cone de raio 3 e altura 4: triângulo 5, 5 e 6; área 12; raio = 12 ÷ 8 = 1,5.",
        pista: "Na pirâmide quadrangular regular de base 6 e altura 4, o corte pelos apótemas dá o mesmo triângulo.",
      },
      {
        termo: "Corte que mais ajuda",
        faz: "Escolha o corte que passa pelo centro e pelos pontos de contato. Depois use Pitágoras ou semelhança de triângulos.",
      },
    ],
    cuidado:
      "O raio entra ao quadrado no volume do cilindro e do cone: dobrar o raio multiplica o volume por 4. Na pirâmide e no cone, não esqueça o ÷ 3. Diâmetro não é raio: divida por 2 antes. Para achar litros, passe tudo para dm³ (1 dm³ = 1 L).",
  },
  questoes: [
    {
      topico: "Prismas",
      subassunto: "Nível de água em um tanque",
      dificuldade: 4,
      raciocinio: "Passar litros para m³ e dividir pela área da base.",
      enunciado:
        "Um tanque tem a forma de um paralelepípedo, com base de 2 m por 1,5 m. Ao receber 300 litros, seu nível sobe quantos centímetros?",
      alternativas: ["10", "1", "30", "90", "100"],
      correta: 0,
      explicacao: "300 L = 0,3 m³. A base tem 3 m². Altura: 0,3 ÷ 3 = 0,1 m = 10 cm.",
      explicacaoErradas:
        "“100” usa 1 m³ = 100 L, e “1” usa 1 m³ = 10.000 L. “30” não divide pela base. “90” multiplica por 3, em vez de dividir.",
      pegadinha: "Errar a conversão de litros. 1 m³ tem 1.000 litros.",
      conhecimento: "Volume = área da base · altura.",
    },
    {
      topico: "Cilindro",
      subassunto: "Efeito de mudar raio e altura",
      dificuldade: 5,
      raciocinio: "Comparar π(2r)²(h/2) com πr²h.",
      enunciado:
        "Se o raio de um cilindro dobrar e a altura cair à metade, o volume do cilindro",
      alternativas: ["não muda", "quadruplica", "cai à metade", "dobra", "fica oito vezes maior"],
      correta: 3,
      explicacao: "π(2r)² · (h ÷ 2) = 4πr² · h ÷ 2 = 2πr²h. O volume dobra.",
      explicacaoErradas:
        "“não muda” trata o raio como se entrasse sem o quadrado. “quadruplica” olha só para o raio, e “cai à metade”, só para a altura. “fica oito vezes maior” eleva o 2 ao cubo.",
      pegadinha: "Achar que dobrar e cortar ao meio se anulam. O raio está ao quadrado.",
      conhecimento: "V = πr²h.",
    },
    {
      topico: "Esfera",
      subassunto: "Igualdade de volumes",
      dificuldade: 5,
      raciocinio: "Igualar o volume da esfera ao do cilindro.",
      enunciado:
        "Uma esfera maciça de raio 3 cm é derretida e moldada em um cilindro de raio 3 cm. A altura do cilindro, em cm, é",
      alternativas: ["3", "6", "4", "12", "4/3"],
      correta: 2,
      explicacao: "Esfera: 4π · 27 ÷ 3 = 36π. Cilindro: 9πh. Então, 9h = 36 e h = 4 cm.",
      explicacaoErradas:
        "“3” repete o raio, e “6” usa o diâmetro. “12” esquece de dividir por 3 o volume da esfera. “4/3” usa r² no lugar de r³.",
      pegadinha: "Achar que a altura é o diâmetro. O volume é que se conserva.",
      conhecimento: "Ao derreter e moldar, o volume se mantém.",
    },
    {
      topico: "Pirâmide",
      subassunto: "Área total",
      dificuldade: 5,
      raciocinio: "Achar o apótema com Pitágoras, depois somar faces e base.",
      enunciado:
        "Uma pirâmide regular de base quadrada tem aresta da base de 12 m e altura de 8 m. A área total da pirâmide, em m², é",
      alternativas: ["336", "240", "624", "384", "1.152"],
      correta: 3,
      explicacao:
        "Apótema: √(8² + 6²) = 10. Faces: 4 · 12 · 10 ÷ 2 = 240. Base: 144. Total: 384 m².",
      explicacaoErradas:
        "“336” usa a altura no lugar do apótema. “240” esquece a base. “624” não divide as faces por 2. “1.152” multiplica a base pela altura.",
      pegadinha: "Usar a altura da pirâmide na área da face. A altura da face é o apótema.",
      conhecimento: "Área total = área lateral + área da base.",
    },
    {
      topico: "Cone",
      subassunto: "Área lateral pela geratriz",
      dificuldade: 4,
      raciocinio: "Achar g com Pitágoras e aplicar πrg.",
      enunciado: "Um cone reto tem raio 6 cm e altura 8 cm. A área lateral do cone, em cm², é",
      alternativas: ["48π", "96π", "60π", "80π", "100π"],
      correta: 2,
      explicacao: "g = √(36 + 64) = 10. Área lateral: π · 6 · 10 = 60π.",
      explicacaoErradas:
        "“48π” usa a altura no lugar da geratriz. “96π” é a área total, com a base. “80π” usa g e h. “100π” eleva g ao quadrado.",
      pegadinha: "Usar h em πrg. A fórmula pede a geratriz.",
      conhecimento: "g² = r² + h².",
    },
    {
      topico: "Inscrição de sólidos",
      subassunto: "Esfera dentro do cubo",
      dificuldade: 5,
      raciocinio: "A aresta é o diâmetro. Subtrair o volume da esfera do volume do cubo.",
      enunciado:
        "Uma esfera está inscrita em um cubo de aresta 12 cm. O volume da parte do cubo que fica fora da esfera, em cm³, é",
      alternativas: ["1.728 − 144π", "1.728 − 288π", "1.728 − 2.304π", "1.728 − 216π", "864 − 288π"],
      correta: 1,
      explicacao: "Raio: 6 cm. Esfera: 4π · 216 ÷ 3 = 288π. Cubo: 12³ = 1.728.",
      explicacaoErradas:
        "“1.728 − 144π” usa a área da esfera. “1.728 − 2.304π” usa raio 12. “1.728 − 216π” esquece o fator 4/3. “864 − 288π” usa a área do cubo, e não o volume.",
      pegadinha: "Tomar a aresta como raio. Ela é o diâmetro da esfera.",
      conhecimento: "Esfera inscrita em cubo: 2r = aresta.",
    },
  ],
};

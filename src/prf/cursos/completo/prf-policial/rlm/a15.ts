import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-15",
  resumo: {
    ideia:
      "Geometria plana trata de figuras em um plano: ângulos, triângulos, quadriláteros, polígonos e círculos. As provas cobram mais áreas, Pitágoras e semelhança. Desenhe sempre a figura e marque os dados nela. São 12 blocos: ponto, reta e ângulos; medidas e retas cortadas; circunferência e círculo; triângulo: tipos e ângulos; congruência, semelhança e Tales; área do triângulo; triângulo retângulo; lei dos senos e lei dos cossenos; pontos notáveis do triângulo; quadriláteros; polígonos; inscrição e circunscrição.",
    itens: [
      {
        parte: "1. Ponto, reta e ângulos",
        termo: "Ponto, reta e plano",
        faz: "São noções básicas, sem definição formal. Ponto não tem tamanho (letra maiúscula: A). Reta não tem fim nos dois sentidos (letra minúscula: r). Por dois pontos passa uma única reta.",
      },
      {
        termo: "Semirreta e segmento",
        faz: "Semirreta tem um início e segue sem fim para um lado. Segmento AB tem as duas pontas e tem medida.",
      },
      {
        termo: "Retas paralelas e concorrentes",
        faz: "Paralelas nunca se encontram. Concorrentes se cruzam em um só ponto. Duas retas com dois pontos em comum são a mesma reta.",
      },
      {
        termo: "Ângulos",
        faz: "Complementares somam 90°. Suplementares somam 180°.",
        pista: "Replementares somam 360°: 300° e 60°, por exemplo.",
      },
      {
        termo: "Tipos de ângulo",
        faz: "Agudo: entre 0° e 90°. Reto: 90°. Obtuso: entre 90° e 180°. Raso: 180°.",
      },
      {
        termo: "Graus e radianos",
        faz: "180° = π rad. Converta por regra de três: 45° = π/4 rad; 2π/3 rad = 2 · 180° ÷ 3 = 120°.",
        pista: "Tabela útil: 30° = π/6, 60° = π/3, 90° = π/2, 360° = 2π.",
      },
      {
        parte: "2. Medidas e retas cortadas",
        termo: "Graus, minutos e segundos",
        faz: "1° = 60′ e 1′ = 60″. Complemento de 51°20′45″: escreva 90° como 89°59′60″ e subtraia. Resultado: 38°39′15″.",
      },
      {
        termo: "Opostos pelo vértice",
        faz: "Duas retas que se cruzam formam ângulos opostos iguais, e os vizinhos somam 180°. Se um vale 3x + 10 e o oposto vale 5x − 30: 3x + 10 = 5x − 30 ⇒ x = 20. Cada um mede 70°.",
      },
      {
        termo: "Paralelas cortadas por transversal",
        faz: "Formam 8 ângulos com só dois valores: um agudo e o seu suplemento. Alternos internos são iguais; alternos externos também; correspondentes também.",
        pista: "Colaterais (do mesmo lado da transversal) somam 180°.",
      },
      {
        termo: "Ponteiros do relógio",
        faz: "O ponteiro dos minutos anda 6° por minuto. O das horas anda 0,5° por minuto (30° por hora). Às 3h20: horas em 90° + 10° = 100°; minutos em 120°. Ângulo entre eles: 20°.",
      },
      {
        parte: "3. Circunferência e círculo",
        termo: "Raio, corda e diâmetro",
        faz: "Raio vai do centro até a borda. Corda liga dois pontos da borda. Diâmetro é a corda que passa pelo centro: D = 2R, a maior corda.",
      },
      {
        termo: "Círculo",
        faz: "Comprimento: 2πr. Área: πr².",
        pista: "Circunferência é só a linha da borda. Círculo é a borda com toda a parte de dentro.",
      },
      {
        termo: "Setor circular",
        faz: "É a fatia. Com ângulo central α em graus: área = (α ÷ 360°) · πr². Fatia de 60° num raio 6: (1/6) · 36π = 6π.",
        pista: "Fatias iguais: cada uma tem ângulo de 360° ÷ número de fatias. 8 fatias: 45° cada.",
      },
      {
        termo: "Comprimento do arco",
        faz: "L = (α ÷ 360°) · 2πr. Raio 12 e 30°: (1/12) · 24π = 2π. Em radianos é mais simples: L = α · r. Arco de 2 rad num raio 5 mede 10.",
      },
      {
        termo: "Coroa circular",
        faz: "Área entre dois círculos com o mesmo centro: π(R² − r²).",
        pista: "R = 10 e r = 6: π(100 − 36) = 64π. Se vierem diâmetros, divida por 2 antes.",
      },
      {
        termo: "Unidades de área",
        faz: "1 km² = 1.000.000 m² e 1 hectare = 10.000 m². Círculo de diâmetro 600 m: r = 300 m; área ≈ 3,14 · 90.000 = 282.600 m² ≈ 0,28 km².",
      },
      {
        parte: "4. Triângulo: tipos e ângulos",
        termo: "Triângulo",
        faz: "Os ângulos internos somam 180°. Área = base · altura ÷ 2.",
      },
      {
        termo: "Pelos lados",
        faz: "Equilátero: 3 lados iguais e ângulos de 60°. Isósceles: 2 lados iguais, e os ângulos da base também são iguais. Escaleno: 3 lados diferentes.",
      },
      {
        termo: "Pelos ângulos",
        faz: "Retângulo: tem um ângulo de 90°. Acutângulo: os três ângulos menores que 90°. Obtusângulo: um ângulo maior que 90°.",
      },
      {
        termo: "Ângulo externo",
        faz: "Cada ângulo externo é a soma dos dois internos que não estão colados nele. Internos de 50° e 70°: o externo do terceiro vértice mede 120°.",
        pista: "Os três ângulos externos somam 360°.",
      },
      {
        termo: "Desigualdade triangular",
        faz: "Cada lado é menor que a soma dos outros dois. 3, 4 e 8 não formam triângulo: 3 + 4 = 7, menor que 8.",
      },
      {
        parte: "5. Congruência, semelhança e Tales",
        termo: "Congruência",
        faz: "Triângulos congruentes são iguais: mesmos lados e mesmos ângulos, mesmo que um esteja girado. Basta conferir um caso: LLL, LAL, ALA ou LAAo.",
        pista: "LAL: dois lados e o ângulo entre eles. ALA: dois ângulos e o lado entre eles. LAAo: um lado, um ângulo vizinho e o ângulo oposto a esse lado.",
      },
      {
        termo: "Semelhança",
        faz: "Triângulos com os mesmos ângulos têm lados proporcionais.",
        pista: "Dois ângulos iguais já bastam: o terceiro fecha 180°.",
      },
      {
        termo: "Razão de semelhança",
        faz: "Lados 3, 4, 5 e 9, 12, 15: razão k = 3. Monte a proporção sempre entre lados opostos ao mesmo ângulo.",
      },
      {
        termo: "Área na semelhança",
        faz: "Se os lados estão na razão k, as áreas estão na razão k². Razão 3 ⇒ área 9 vezes maior: 6 vira 54.",
      },
      {
        termo: "Teorema de Tales",
        faz: "Retas paralelas cortadas por duas transversais formam trechos proporcionais. Numa transversal, 4 e 6; na outra, o primeiro é 10. O segundo é 15, pois 4/6 = 10/15.",
      },
      {
        termo: "Sombra e altura",
        faz: "Poste de 6 m faz sombra de 4 m. Na mesma hora, um prédio faz sombra de 18 m. 6/4 = h/18 ⇒ h = 27 m.",
      },
      {
        parte: "6. Área do triângulo",
        termo: "Altura do triângulo",
        faz: "A altura sai de um vértice e cai em 90° no lado oposto (ou no prolongamento dele). Base 10 e altura 7: área 35.",
        pista: "O lado inclinado não é a altura.",
      },
      {
        termo: "Área do triângulo retângulo",
        faz: "Os catetos fazem o papel de base e altura. Catetos 6 e 8: área = 6 · 8 ÷ 2 = 24.",
      },
      {
        termo: "Triângulo equilátero",
        faz: "Altura = L√3 ÷ 2. Área = L²√3 ÷ 4. Lado 6: altura 3√3; área 9√3.",
      },
      {
        termo: "Dois lados e o ângulo",
        faz: "Área = a · b · sen θ ÷ 2, com θ entre os dois lados. Lados 8 e 5 com 30° entre eles: 8 · 5 · 0,5 ÷ 2 = 10.",
      },
      {
        termo: "Fórmula de Heron",
        faz: "Com os três lados: p = metade do perímetro; área = √(p · (p − a) · (p − b) · (p − c)). Lados 5, 5 e 6: p = 8; área = √(8 · 3 · 3 · 2) = √144 = 12.",
      },
      {
        parte: "7. Triângulo retângulo",
        termo: "Hipotenusa e catetos",
        faz: "Hipotenusa é o maior lado, oposto ao ângulo de 90°. Os outros dois são catetos. Olhando um ângulo agudo, um cateto é o oposto e o outro é o adjacente.",
      },
      {
        termo: "Pitágoras",
        faz: "No triângulo retângulo, a² = b² + c², em que a é a hipotenusa.",
        pista: "Triplas comuns: 3-4-5, 6-8-10 e 5-12-13.",
      },
      {
        termo: "Escada na parede",
        faz: "Escada de 10 m com o pé a 6 m da parede: altura = √(100 − 36) = 8 m. A escada é a hipotenusa.",
      },
      {
        termo: "Seno, cosseno e tangente",
        faz: "sen = cateto oposto ÷ hipotenusa. cos = cateto adjacente ÷ hipotenusa. tg = cateto oposto ÷ cateto adjacente.",
      },
      {
        termo: "Ângulos notáveis",
        faz: "sen 30° = 1/2, sen 45° = √2/2, sen 60° = √3/2. O cosseno vem na ordem inversa: cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2. tg 30° = √3/3, tg 45° = 1, tg 60° = √3.",
      },
      {
        termo: "Rampa com ângulo",
        faz: "Rampa de 12 m com 30° de inclinação sobe 12 · sen 30° = 6 m. A distância no chão é 12 · cos 30° = 6√3 m.",
      },
      {
        termo: "Relações métricas",
        faz: "Trace a altura h até a hipotenusa a; ela divide a em m e n. Vale: h² = m · n; a · h = b · c; b² = a · m; c² = a · n. Catetos 6 e 8, hipotenusa 10: h = 6 · 8 ÷ 10 = 4,8.",
        pista: "Aqui, m = 36 ÷ 10 = 3,6 e n = 64 ÷ 10 = 6,4. Confira: 3,6 · 6,4 = 23,04 = 4,8².",
      },
      {
        parte: "8. Lei dos senos e lei dos cossenos",
        termo: "Lei dos senos",
        faz: "a ÷ sen A = b ÷ sen B = c ÷ sen C: cada lado dividido pelo seno do ângulo oposto dá o mesmo valor. Lado 10 oposto a 30°; lado x oposto a 45°: 10 ÷ (1/2) = x ÷ (√2/2) ⇒ x = 10√2.",
        pista: "Esse valor comum é o diâmetro do círculo que passa pelos três vértices: 2R.",
      },
      {
        termo: "Lei dos cossenos",
        faz: "a² = b² + c² − 2bc · cos A, em que A é o ângulo oposto ao lado a. Lados 3 e 5 com 60° entre eles: a² = 9 + 25 − 15 = 19 ⇒ a = √19.",
      },
      {
        termo: "Achar o ângulo pelos lados",
        faz: "Lados 3, 8 e 7. O ângulo A fica oposto ao 7: 49 = 9 + 64 − 48 · cos A ⇒ cos A = 1/2 ⇒ A = 60°.",
        pista: "Cosseno negativo indica ângulo obtuso: cos 120° = −1/2.",
      },
      {
        termo: "Tipo do triângulo pelos lados",
        faz: "Compare o quadrado do maior lado com a soma dos quadrados dos outros dois. Igual: retângulo. Menor: acutângulo. Maior: obtusângulo. Lados 4, 5, 7: 49 > 16 + 25 = 41, obtusângulo.",
      },
      {
        parte: "9. Pontos notáveis do triângulo",
        termo: "Mediana e baricentro",
        faz: "Mediana liga um vértice ao meio do lado oposto. As três medianas se cruzam no baricentro (G), o centro de gravidade do triângulo.",
      },
      {
        termo: "Baricentro divide 2 por 1",
        faz: "G divide cada mediana em duas partes, e a parte do lado do vértice é o dobro da outra. Mediana de 12: 8 até o vértice e 4 até o lado.",
      },
      {
        termo: "Bissetriz e incentro",
        faz: "Bissetriz divide um ângulo ao meio. As três se cruzam no incentro (I), que é o centro do círculo inscrito: o círculo que toca os três lados por dentro.",
      },
      {
        termo: "Altura e ortocentro",
        faz: "As três alturas (ou os seus prolongamentos) se cruzam no ortocentro. No triângulo obtusângulo, ele fica fora do triângulo. No retângulo, fica no vértice do ângulo de 90°.",
      },
      {
        termo: "Mediatriz e circuncentro",
        faz: "Mediatriz é a reta que corta um lado ao meio, formando 90° com ele. As três se cruzam no circuncentro, centro do círculo que passa pelos três vértices.",
        pista: "No triângulo retângulo, o circuncentro é o meio da hipotenusa. No equilátero, os quatro pontos são o mesmo.",
      },
      {
        termo: "Não confunda os quatro",
        faz: "Mediana: meio do lado (baricentro). Bissetriz: meio do ângulo (incentro). Altura: 90° com o lado (ortocentro). Mediatriz: meio do lado e 90° ao mesmo tempo (circuncentro).",
      },
      {
        parte: "10. Quadriláteros",
        termo: "Quadriláteros",
        faz: "Retângulo: base · altura. Losango: D · d ÷ 2. Trapézio: (B + b) · h ÷ 2.",
        pista: "Os ângulos internos de qualquer quadrilátero convexo somam 360°.",
      },
      {
        termo: "Retângulo e quadrado",
        faz: "Retângulo: 4 ângulos de 90° e lados opostos iguais; diagonal = √(b² + h²). Quadrado: 4 lados iguais; área L²; diagonal L√2.",
      },
      {
        termo: "Paralelogramo",
        faz: "Lados opostos paralelos e iguais; ângulos opostos iguais. Área = base · altura, e a altura não é o lado inclinado.",
        pista: "Com dois lados e o ângulo entre eles: área = a · b · sen θ. Lados 10 e 4 com 30°: 10 · 4 · 0,5 = 20.",
      },
      {
        termo: "Losango",
        faz: "Paralelogramo com os 4 lados iguais. As diagonais se cortam ao meio, em 90°. Diagonais 16 e 12: área = 96; lado = √(8² + 6²) = 10.",
      },
      {
        termo: "Trapézio",
        faz: "Tem um só par de lados paralelos: as bases. Isósceles: os lados não paralelos são iguais. Retângulo: um lado faz 90° com as bases. Bases 9 e 5, altura 4: área = (9 + 5) · 4 ÷ 2 = 28.",
      },
      {
        termo: "Área com porcentagem",
        faz: "Lado 10% menor: a área fica × 0,9² = 0,81. Perde 19%, e não 10%. Lado 20% maior: área × 1,44, ou seja, 44% a mais.",
      },
      {
        termo: "Pisos e peças",
        faz: "Sala de 6 m × 4 m = 24 m². Peça de 40 cm × 40 cm = 0,16 m². 24 ÷ 0,16 = 150 peças, sem contar as perdas.",
        pista: "Passe tudo para a mesma unidade antes de dividir.",
      },
      {
        termo: "Mesma área, outro formato",
        faz: "Retângulo de 60 × 40 tem área 2.400. Outro, com a mesma área e comprimento 80, tem largura 2.400 ÷ 80 = 30.",
      },
      {
        parte: "11. Polígonos",
        termo: "Polígonos",
        faz: "Soma dos ângulos internos: (n − 2) · 180°. Número de diagonais: n(n − 3) ÷ 2.",
      },
      {
        termo: "Convexo ou não convexo",
        faz: "Convexo: qualquer reta corta a borda em no máximo 2 pontos. Não convexo tem uma parte “afundada”, e alguma reta corta a borda em mais de 2 pontos.",
      },
      {
        termo: "Nomes dos polígonos",
        faz: "5 lados: pentágono. 6: hexágono. 7: heptágono. 8: octógono. 9: eneágono. 10: decágono. 11: undecágono. 12: dodecágono. 15: pentadecágono. 20: icoságono.",
      },
      {
        termo: "Polígono regular",
        faz: "Todos os lados iguais e todos os ângulos iguais. Cada ângulo interno = (n − 2) · 180° ÷ n. Hexágono: 720° ÷ 6 = 120°.",
      },
      {
        termo: "Ângulos externos do polígono",
        faz: "Em qualquer polígono convexo, os externos somam 360°. No regular, cada externo vale 360° ÷ n. Octógono: 45° de externo e 135° de interno.",
      },
      {
        termo: "Contar diagonais",
        faz: "Diagonal liga dois vértices que não são vizinhos. Decágono: 10 · 7 ÷ 2 = 35 diagonais. Triângulo: 3 · 0 ÷ 2 = 0.",
        pista: "De cada vértice saem n − 3 diagonais.",
      },
      {
        parte: "12. Inscrição e circunscrição",
        termo: "Inscrito e circunscrito",
        faz: "Polígono inscrito: os vértices ficam sobre a circunferência, e o círculo fica por fora. Polígono circunscrito: os lados tocam a circunferência, e o círculo fica por dentro.",
        pista: "Leia com calma: “círculo inscrito no quadrado” é o mesmo que “quadrado circunscrito ao círculo”.",
      },
      {
        termo: "Apótema",
        faz: "Segmento que vai do centro do polígono regular ao meio de um lado, em 90°. É o raio do círculo inscrito.",
      },
      {
        termo: "Quadrado no círculo",
        faz: "Quadrado inscrito: a diagonal é o diâmetro. Lado = r√2.",
        pista: "Raio 5: lado 5√2 e área 50, que é 2r².",
      },
      {
        termo: "Quadrado em volta do círculo",
        faz: "Quadrado circunscrito: o lado é o diâmetro (L = 2r), e o apótema é o raio. Raio 5: lado 10 e área 100.",
      },
      {
        termo: "Triângulo equilátero e círculo",
        faz: "Inscrito num círculo de raio R: lado = R√3, apótema = R ÷ 2 e altura = 3R ÷ 2. Circunscrito a um círculo de raio r: lado = 2r√3 e altura = 3r.",
        pista: "O centro fica a 2/3 da altura, contando do vértice: é o baricentro.",
      },
      {
        termo: "Hexágono regular",
        faz: "São 6 triângulos equiláteros. Inscrito: lado = raio. Apótema = L√3 ÷ 2. Área = 6 · L²√3 ÷ 4. Lado 4: apótema 2√3 e área 24√3.",
        pista: "Distância entre lados paralelos = 2 · apótema = L√3. Entre vértices opostos = 2L.",
      },
      {
        termo: "Hexágono em volta do círculo",
        faz: "Hexágono circunscrito: o raio do círculo é o apótema. r = L√3 ÷ 2 ⇒ L = 2r ÷ √3. Raio 3√3: lado 6.",
      },
    ],
    cuidado:
      "As diagonais do losango se cortam ao meio. Em Pitágoras, use as metades delas. Se a questão der o diâmetro, divida por 2 antes de usar πr². Na semelhança, a área muda pelo quadrado da razão. A altura forma 90° com a base; o lado inclinado não é altura.",
  },
  questoes: [
    {
      topico: "Ângulos",
      subassunto: "Complemento e suplemento",
      dificuldade: 4,
      raciocinio: "Escrever o suplemento e o complemento em função de x.",
      enunciado:
        "O suplemento de um ângulo é igual ao quádruplo do seu complemento. A medida desse ângulo é",
      alternativas: ["30°", "120°", "72°", "60°", "36°"],
      correta: 3,
      explicacao: "180 − x = 4(90 − x) dá 180 − x = 360 − 4x. Logo, 3x = 180 e x = 60°.",
      explicacaoErradas:
        "“30°” é o complemento, e “120°” é o suplemento. “72°” iguala o próprio ângulo ao quádruplo do complemento. “36°” iguala o suplemento ao quádruplo do ângulo.",
      pegadinha: "Parar em um dos valores auxiliares. A pergunta é sobre o ângulo.",
      conhecimento: "Complemento de x: 90° − x. Suplemento de x: 180° − x.",
    },
    {
      topico: "Polígonos",
      subassunto: "Diagonais e soma dos ângulos",
      dificuldade: 5,
      raciocinio: "Achar n pelas diagonais e usar a soma dos ângulos internos.",
      enunciado:
        "Um polígono convexo tem 20 diagonais. A soma dos seus ângulos internos, em graus, é",
      alternativas: ["1.440", "135", "1.080", "1.260", "900"],
      correta: 2,
      explicacao: "n(n − 3) ÷ 2 = 20 dá n² − 3n − 40 = 0 e n = 8. Soma: 6 · 180° = 1.080°.",
      explicacaoErradas:
        "“1.440” faz n · 180°. “1.260” faz (n − 1) · 180°, e “900” faz (n − 3) · 180°, misturando com a fórmula das diagonais. “135” é cada ângulo do octógono regular.",
      pegadinha: "Trocar o n − 2 da soma pelo n − 3 das diagonais.",
      conhecimento: "Soma dos ângulos internos: (n − 2) · 180°.",
    },
    {
      topico: "Triângulos",
      subassunto: "Semelhança com sombras",
      dificuldade: 4,
      raciocinio: "No mesmo instante, altura e sombra são proporcionais.",
      enunciado:
        "No mesmo instante, um poste de 4 m projeta sombra de 2,5 m, e uma torre projeta sombra de 15 m. A altura da torre, em metros, é",
      alternativas: ["9,375", "16,5", "37,5", "24", "60"],
      correta: 3,
      explicacao: "4 ÷ 2,5 = x ÷ 15. Logo, x = 24 m.",
      explicacaoErradas:
        "“9,375” inverte a proporção. “16,5” soma a diferença de 1,5 m. “37,5” multiplica 15 por 2,5, e “60” multiplica 15 por 4.",
      pegadinha: "Somar a diferença. Na semelhança, a relação é de multiplicação.",
      conhecimento: "Triângulos semelhantes têm lados correspondentes proporcionais.",
    },
    {
      topico: "Quadriláteros",
      subassunto: "Perímetro do losango",
      dificuldade: 5,
      raciocinio: "As diagonais se cortam ao meio e formam quatro triângulos retângulos.",
      enunciado: "As diagonais de um losango medem 16 m e 12 m. O perímetro desse losango, em metros, é",
      alternativas: ["80", "40", "96", "56", "192"],
      correta: 1,
      explicacao: "As metades medem 8 e 6. O lado é √(64 + 36) = 10. Perímetro: 4 · 10 = 40 m.",
      explicacaoErradas:
        "“80” usa as diagonais inteiras em Pitágoras. “96” é a área. “192” é a área sem dividir por 2. “56” soma as diagonais como se fossem lados de um retângulo.",
      pegadinha: "Usar as diagonais inteiras. O triângulo retângulo é feito com as metades.",
      conhecimento: "No losango, as diagonais são perpendiculares e se cortam ao meio.",
    },
    {
      topico: "Inscrição e circunscrição",
      subassunto: "Quadrado inscrito no círculo",
      dificuldade: 5,
      raciocinio: "A diagonal do quadrado é o diâmetro do círculo.",
      enunciado:
        "Um quadrado está inscrito em uma circunferência de raio 6 cm. A área do quadrado, em cm², é",
      alternativas: ["36", "24√2", "144", "36π", "72"],
      correta: 4,
      explicacao: "A diagonal vale 12 cm. Como d = L√2, L = 6√2 e a área é L² = 72 cm².",
      explicacaoErradas:
        "“36” toma o raio como lado. “144” toma o diâmetro como lado, o que seria o quadrado circunscrito. “24√2” é o perímetro. “36π” é a área do círculo.",
      pegadinha: "Tomar o diâmetro como lado. No quadrado inscrito, ele é a diagonal.",
      conhecimento: "Área do quadrado pela diagonal: d² ÷ 2.",
    },
    {
      topico: "Círculo",
      subassunto: "Coroa circular",
      dificuldade: 4,
      raciocinio: "Subtrair a área do círculo menor da área do maior.",
      enunciado:
        "A pista de uma rotatória é a região entre dois círculos com o mesmo centro, de raios 14 m e 10 m. A área da pista, em m², é",
      alternativas: ["16π", "296π", "96π", "8π", "48π"],
      correta: 2,
      explicacao: "π · 14² − π · 10² = 196π − 100π = 96π.",
      explicacaoErradas:
        "“16π” eleva ao quadrado a diferença dos raios. “296π” soma as áreas. “8π” é 2π vezes a diferença dos raios. “48π” soma os dois comprimentos.",
      pegadinha: "Fazer (14 − 10)². A subtração é das áreas, e não dos raios.",
      conhecimento: "Coroa circular: π(R² − r²).",
    },
  ],
};

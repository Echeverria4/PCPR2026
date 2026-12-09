import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-04",
  resumo: {
    ideia:
      "Sem a resistência do ar, todo corpo sofre a mesma aceleração da gravidade. Nos lançamentos, a vertical e a horizontal são tratadas em separado. São 13 blocos: movimento vertical no vácuo; queda livre; distâncias a cada segundo; lançamento vertical para cima; simetria entre subida e descida; lançamento vertical para baixo; lançamento horizontal; perícia e tiro; lançamento oblíquo; fórmulas do oblíquo; quando a fórmula pronta falha; referencial e composição; leituras de prova.",
    itens: [
      {
        parte: "1. Movimento vertical no vácuo",
        termo: "Vácuo",
        faz: "Situação sem ar. A única aceleração sobre o corpo é a da gravidade (g).",
      },
      {
        termo: "Aceleração da gravidade",
        faz: "Perto da superfície da Terra, g vale cerca de 9,8 m/s² e é constante. Em prova, quase sempre se usa g = 10 m/s².",
      },
      {
        termo: "Todo movimento vertical no vácuo é MRUV",
        faz: "Trajetória reta (vertical) e aceleração constante (g). Por isso valem todas as equações do MRUV: posição, velocidade e Torricelli.",
      },
      {
        termo: "Mesma aceleração para todos",
        faz: "No vácuo, pedra, pena, gato ou elefante soltos da mesma altura chegam juntos ao chão.",
      },
      {
        termo: "Com ar",
        faz: "No ar, corpos leves ou de grande área (folha, pena) caem mais devagar por causa da resistência do ar. As fórmulas desta aula desprezam esse efeito.",
      },
      {
        termo: "Sinal de g",
        faz: "Escolha um sentido positivo. Com o eixo para cima, g entra negativa (−g). Com o eixo para baixo, g entra positiva.",
      },
      {
        parte: "2. Queda livre",
        termo: "Queda livre",
        faz: "h = g·t²/2 e v = g·t. Parte do repouso.",
        pista: "“Um corpo é abandonado”, “cai a partir do repouso”, “é solto”: v0 = 0.",
      },
      {
        termo: "Condições da queda livre",
        faz: "Velocidade inicial zero e altura inicial diferente de zero. O movimento é acelerado: a velocidade cresce a cada segundo.",
      },
      {
        termo: "Massa",
        faz: "No vácuo, não muda o tempo de queda.",
        pista: "Também não muda a velocidade de chegada: corpos de 1 kg e de 80 kg chegam juntos e com a mesma velocidade.",
      },
      {
        termo: "Tempo de queda",
        faz: "t = √(2·H ÷ g). Depende só da altura e da gravidade.",
        pista: "H = 45 m e g = 10: t = √9 = 3 s.",
      },
      {
        termo: "Velocidade de chegada ao chão",
        faz: "v = √(2·g·H), por Torricelli com v0 = 0. Depende só da altura e da gravidade.",
        pista: "H = 45 m: v = √900 = 30 m/s (108 km/h).",
      },
      {
        termo: "Velocidade em cada instante da queda",
        faz: "v = g·t: a velocidade cresce 10 m/s a cada segundo (com g = 10).",
        pista: "Depois de 4 s de queda: 40 m/s; caiu 80 m.",
      },
      {
        parte: "3. Distâncias a cada segundo",
        termo: "Primeiro segundo de queda",
        faz: "Com g = 10, no primeiro segundo o corpo cai 5 m (h = 10·1²/2).",
      },
      {
        termo: "Distância total pelos quadrados",
        faz: "Do repouso, a distância total cresce com o quadrado do tempo: 5 m em 1 s, 20 m em 2 s, 45 m em 3 s, 80 m em 4 s.",
        pista: "Dobrou o tempo de queda, a altura fica 4 vezes maior.",
      },
      {
        termo: "Distância em cada segundo (números ímpares)",
        faz: "Em segundos seguidos, o corpo cai 5, 15, 25, 35 m… Essas distâncias seguem a proporção 1 : 3 : 5 : 7 (regra dos números ímpares de Galileu).",
      },
      {
        termo: "Altura pelo dobro",
        faz: "Para chegar com o dobro da velocidade, a altura de queda precisa ser 4 vezes maior (v depende da raiz de H).",
      },
      {
        parte: "4. Lançamento vertical para cima",
        termo: "O que é lançar para cima",
        faz: "O corpo sai com velocidade inicial diferente de zero, para cima. Pode sair do chão ou de certa altura.",
      },
      {
        termo: "Retardado e depois acelerado",
        faz: "Na subida, v (para cima) e g (para baixo) têm sentidos opostos: retardado. Na descida, têm o mesmo sentido: acelerado.",
      },
      {
        termo: "Lançamento para cima",
        faz: "Tempo de subida: v0 ÷ g. Altura máxima: v0² ÷ 2g.",
        pista: "v0 = 30 m/s: sobe por 3 s e chega a 45 m.",
      },
      {
        termo: "De onde vem o tempo de subida",
        faz: "No topo, v = 0. Em v = v0 − g·t: 0 = v0 − g·t ⇒ t = v0 ÷ g.",
      },
      {
        termo: "De onde vem a altura máxima",
        faz: "Torricelli com v final zero: 0 = v0² − 2·g·Hmáx ⇒ Hmáx = v0² ÷ 2g.",
      },
      {
        termo: "Tempo total no ar",
        faz: "Saindo e voltando ao mesmo nível: tempo total = 2·v0 ÷ g (subida + descida).",
        pista: "v0 = 30 m/s: 6 s no ar.",
      },
      {
        termo: "Velocidade mínima para chegar a uma altura",
        faz: "Para um objeto subir até a altura h e chegar lá parado: v0 = √(2·g·h).",
        pista: "Jogar um equipamento até 3,2 m acima: v0 = √64 = 8 m/s.",
      },
      {
        termo: "Ponto mais alto",
        faz: "A velocidade vertical é zero, mas a aceleração continua igual a g.",
        pista: "Parado por um instante não quer dizer força nula: o peso continua agindo.",
      },
      {
        parte: "5. Simetria entre subida e descida",
        termo: "Tempo de descida igual ao de subida",
        faz: "Saindo e voltando ao mesmo nível, o corpo leva para descer o mesmo tempo que levou para subir.",
      },
      {
        termo: "Mesma altura, mesma rapidez",
        faz: "Num mesmo ponto, a velocidade na subida e na descida tem o mesmo valor e sentidos opostos.",
        pista: "Lançado a 20 m/s: a 15 m de altura passa subindo a 10 m/s e, depois, descendo a 10 m/s.",
      },
      {
        termo: "Volta com a velocidade de saída",
        faz: "Ao voltar ao ponto de lançamento, o corpo tem a mesma velocidade inicial, só que para baixo.",
      },
      {
        termo: "Último segundo de subida",
        faz: "O último segundo de subida espelha o primeiro segundo de queda: com g = 10, o corpo sobe 5 m nesse último segundo, seja qual for v0.",
      },
      {
        parte: "6. Lançamento vertical para baixo",
        termo: "Lançar para baixo",
        faz: "O corpo sai de certa altura com velocidade inicial para baixo (v0 ≠ 0). O movimento é acelerado desde o início.",
      },
      {
        termo: "Sem fórmula pronta",
        faz: "Use as equações do MRUV com o eixo para baixo: H = v0·t + g·t²/2; v = v0 + g·t; v² = v0² + 2·g·H.",
      },
      {
        termo: "Exemplo de lançamento para baixo",
        faz: "De 40 m de altura, lançado a 10 m/s para baixo: v² = 100 + 800 = 900 ⇒ chega a 30 m/s; tempo: 30 = 10 + 10·t ⇒ t = 2 s.",
      },
      {
        termo: "Diferença para a queda livre",
        faz: "Na queda livre v0 = 0. No lançamento para baixo v0 ≠ 0, então ele chega antes e mais rápido que um corpo apenas solto da mesma altura.",
      },
      {
        parte: "7. Lançamento horizontal",
        termo: "Lançamento horizontal",
        faz: "Na vertical, é queda livre. Na horizontal, é velocidade constante.",
        pista: "Objeto que sai da borda de uma mesa, carro que sai de um barranco, projétil disparado na horizontal.",
      },
      {
        termo: "Precisa de altura",
        faz: "No lançamento horizontal, a velocidade inicial é só horizontal e o corpo sai necessariamente de certa altura.",
      },
      {
        termo: "Eixo horizontal: MU",
        faz: "Não há aceleração na horizontal. A velocidade horizontal fica igual a v0 durante toda a queda.",
      },
      {
        termo: "Eixo vertical: MUV",
        faz: "Na vertical age g: a velocidade vertical começa em zero e cresce. É uma queda livre.",
      },
      {
        termo: "Trajetória parabólica",
        faz: "Somando o MU horizontal com a queda livre vertical, o caminho é um arco de parábola.",
      },
      {
        termo: "Tempo de queda no lançamento horizontal",
        faz: "É o mesmo de uma queda livre da mesma altura: t = √(2·H ÷ g). A velocidade horizontal não muda esse tempo.",
      },
      {
        termo: "Independência dos movimentos",
        faz: "O movimento horizontal e o vertical acontecem ao mesmo tempo, sem um interferir no outro (princípio de Galileu).",
        pista: "Lápis empurrado da borda da mesa e borracha solta da mesma mesa, no mesmo instante: chegam juntos ao chão.",
      },
      {
        termo: "Alcance horizontal",
        faz: "Distância horizontal até tocar o chão: A = v0 × tempo de queda = v0·√(2·H ÷ g).",
        pista: "Mesa de 0,8 m (t = 0,4 s) e v0 = 3 m/s: A = 1,2 m.",
      },
      {
        termo: "Velocidade ao chegar ao chão",
        faz: "Some as componentes como vetores: v = √(vx² + vy²), com vx = v0 e vy = g·t.",
        pista: "v0 = 15 m/s caindo 20 m (vy = 20 m/s): v = 25 m/s.",
      },
      {
        termo: "O que muda e o que fica",
        faz: "Velocidade horizontal: constante. Aceleração (vertical, g): constante. Velocidade vertical: variável (cresce para baixo).",
      },
      {
        parte: "8. Perícia e tiro",
        termo: "Carro que sai de um barranco",
        faz: "Pela altura do barranco acha-se o tempo de queda; pela distância horizontal até onde o carro caiu, a velocidade com que saiu: v0 = A ÷ t.",
        pista: "Barranco de 7,2 m (t = 1,2 s) e carro a 24 m: v0 = 20 m/s = 72 km/h. Numa via de 60 km/h, estava acima do limite.",
      },
      {
        termo: "Disparo na horizontal",
        faz: "Enquanto o projétil voa até o alvo, ele cai como em queda livre. Tempo de voo = distância ÷ velocidade; queda = g·t²/2.",
        pista: "Alvo a 80 m com projétil a 400 m/s: t = 0,2 s e queda de 20 cm.",
      },
      {
        termo: "Acerta ou não acerta o alvo",
        faz: "Compare a queda do projétil com o raio do alvo (metade do diâmetro). Se a queda for maior que o raio, o tiro passa abaixo do alvo.",
      },
      {
        termo: "Velocidade mínima para acertar",
        faz: "A queda máxima permitida é o raio do alvo. Ache o tempo máximo de voo por t = √(2·raio ÷ g) e depois v mínima = distância ÷ tempo.",
        pista: "Alvo com raio de 5 cm a 60 m: t máximo = 0,1 s; v mínima = 600 m/s (2.160 km/h).",
      },
      {
        termo: "Projétil e fruta caindo juntos",
        faz: "Se o tiro é horizontal e o alvo começa a cair no mesmo instante do disparo, os dois caem a mesma altura no mesmo tempo. O projétil acerta.",
      },
      {
        termo: "Altura de queda efetiva",
        faz: "Use só a altura que o corpo realmente desce: altura de onde sai menos a altura onde chega.",
        pista: "Bola lançada de 2,2 m para um cesto a 0,4 m do chão: desce 1,8 m.",
      },
      {
        parte: "9. Lançamento oblíquo",
        termo: "Lançamento oblíquo",
        faz: "Decomponha v0 em vx = v0·cos θ e vy = v0·sen θ.",
        pista: "θ é o ângulo da velocidade inicial com a horizontal.",
      },
      {
        termo: "Velocidade inclinada",
        faz: "No oblíquo, a velocidade inicial forma um ângulo com a horizontal. Exemplos: chute de futebol, jato de mangueira, projétil disparado para cima e para a frente.",
      },
      {
        termo: "Horizontal: MU",
        faz: "Na horizontal não há aceleração: vx fica constante do começo ao fim.",
      },
      {
        termo: "Vertical: como lançar para cima",
        faz: "Na vertical, o corpo se comporta como num lançamento vertical para cima, com v0y: sobe freando, para (na vertical) e desce acelerando.",
      },
      {
        termo: "Velocidade no topo",
        faz: "No ponto mais alto, só a componente vertical é zero. A velocidade não é zero: vale vx, e é a menor velocidade do trajeto.",
      },
      {
        termo: "Aceleração no oblíquo",
        faz: "Durante todo o movimento, a aceleração é g: constante, vertical e para baixo. Não é nula no topo.",
      },
      {
        termo: "Única força",
        faz: "Sem ar, a única força sobre o projétil é o peso. Logo, a força resultante nunca é nula, nem no topo.",
      },
      {
        termo: "Massa não influi",
        faz: "Como a aceleração é g para qualquer corpo, a massa não muda alcance, altura máxima nem tempo de voo.",
      },
      {
        termo: "Por que é parábola",
        faz: "A curva se deve só à gravidade: MU na horizontal somado a MUV na vertical.",
      },
      {
        parte: "10. Fórmulas do oblíquo",
        termo: "Tempo de subida no oblíquo",
        faz: "t subida = v0·sen θ ÷ g (vy chega a zero). O tempo de descida é igual.",
      },
      {
        termo: "Tempo total de voo",
        faz: "t total = 2·v0·sen θ ÷ g, saindo e chegando ao mesmo nível.",
      },
      {
        termo: "Altura máxima no oblíquo",
        faz: "Hmáx = (v0·sen θ)² ÷ 2g. Só a componente vertical importa.",
      },
      {
        termo: "Fórmula base do alcance",
        faz: "A = vx × tempo total = 2·vx·vy ÷ g.",
      },
      {
        termo: "Alcance com o ângulo",
        faz: "A = v0²·sen(2θ) ÷ g. Vem de 2·sen θ·cos θ = sen(2θ).",
      },
      {
        termo: "Exemplo completo do oblíquo",
        faz: "v0 = 50 m/s, sen θ = 0,6 e cos θ = 0,8: vx = 40 e vy = 30 m/s; sobe 3 s; fica 6 s no ar; Hmáx = 45 m; A = 40 × 6 = 240 m.",
      },
      {
        termo: "Alcance",
        faz: "É máximo a 45°. Ângulos que somam 90° dão o mesmo alcance.",
        pista: "30° e 60°, 15° e 75°: mesmo alcance com a mesma v0.",
      },
      {
        termo: "Alcance máximo",
        faz: "Com sen(2θ) = 1 (θ = 45°): Amáx = v0² ÷ g.",
        pista: "v0 = 30 m/s: Amáx = 900 ÷ 10 = 90 m.",
      },
      {
        termo: "Alcance máximo ao contrário",
        faz: "Sabendo o alcance a 45°, ache v0 = √(A·g) e depois vx = v0·cos 45° ≈ 0,7·v0.",
        pista: "A = 40 m a 45°: v0 = 20 m/s e vx ≈ 14 m/s.",
      },
      {
        parte: "11. Quando a fórmula pronta falha",
        termo: "Só vale no mesmo nível",
        faz: "As fórmulas prontas de tempo total, alcance e 45° só valem se o corpo sai e chega à mesma altura.",
      },
      {
        termo: "Lançamento de cima de uma altura",
        faz: "Monte x = vx·t e y = y0 + vy·t − g·t²/2. Faça y = 0 (chão), ache t pela equação do 2º grau e leve esse t para x.",
      },
      {
        termo: "45° deixa de ser o melhor",
        faz: "Se o corpo sai acima do chão onde cai (arremesso feito da altura do ombro, motociclista arremessado), o maior alcance vem com ângulo menor que 45°.",
      },
      {
        termo: "Deslocamento × alcance",
        faz: "Saindo do ponto (0, 0) e voltando ao chão em (A, 0), o módulo do deslocamento é igual ao alcance A.",
      },
      {
        termo: "O que é preciso conhecer",
        faz: "Para a altura máxima: vy e g. Para o alcance: vx e o tempo total (ou v0, o ângulo e g).",
      },
      {
        parte: "12. Referencial e composição",
        termo: "Bola jogada de um carrinho",
        faz: "Carrinho em velocidade constante e bola lançada para cima: quem está no carrinho vê a bola subir e descer na vertical e voltar à mão; quem está no chão vê uma parábola.",
      },
      {
        termo: "Composição depende do referencial",
        faz: "Em relação ao chão, o oblíquo é MU + MUV. Em outro referencial (por exemplo, um em queda livre), a descrição muda.",
      },
      {
        termo: "Independência em qualquer eixo",
        faz: "A independência dos movimentos vale em qualquer sistema de eixos, mesmo inclinado. Só a descrição de cada eixo muda.",
      },
      {
        termo: "Posição vertical com eixo para cima",
        faz: "y = y0 + v0y·t − g·t²/2. O sinal de menos vem de g apontar para baixo.",
      },
      {
        termo: "Equação da trajetória",
        faz: "Tirando t de x = vx·t e levando para y: y = (vy ÷ vx)·x − g·x² ÷ (2·vx²). É uma parábola com a boca para baixo.",
      },
      {
        termo: "Cada eixo com sua regra",
        faz: "Se a aceleração for só horizontal (e não vertical), inverte-se o papel: MU na vertical e MUV na horizontal. Sempre trate cada eixo em separado.",
      },
      {
        parte: "13. Leituras de prova",
        termo: "Gravidade de outro planeta pelo gráfico",
        faz: "No gráfico altura × tempo, leia a altura máxima e o tempo de subida: g = 2·Hmáx ÷ t².",
        pista: "Sobe 9 m em 2 s: g = 18 ÷ 4 = 4,5 m/s².",
      },
      {
        termo: "Rede de salvamento",
        faz: "Velocidade ao tocar a rede: √(2·g·H). Desaceleração média até parar: v² ÷ (2·d), com d = quanto a rede cede.",
        pista: "Queda de 20 m (chega a 20 m/s) e rede que cede 2 m: 400 ÷ 4 = 100 m/s² em média.",
      },
      {
        termo: "No instante do toque",
        faz: "Bem no instante em que toca a rede ou a mola, a força elástica ainda é zero: a aceleração ainda é só g.",
      },
      {
        termo: "Itens clássicos de C/E",
        faz: "No oblíquo: aceleração vetorial constante (certo); força resultante nula no topo (errado); velocidade nula no topo (errado); deslocamento horizontal como função do 2º grau do tempo (errado, é do 1º grau).",
      },
      {
        termo: "Três perguntas da aula",
        faz: "Elefante e gato no vácuo: chegam juntos. Lápis lançado da mesa e borracha solta da mesma mesa: chegam juntos. Maior alcance no mesmo nível: 45°.",
      },
    ],
    cuidado:
      "Velocidade zero não significa aceleração zero. No topo do lançamento, a gravidade continua agindo. No oblíquo, o topo nem tem velocidade zero: sobra a horizontal. E 45° só dá o maior alcance quando o corpo sai e chega ao mesmo nível.",
  },
  questoes: [
    {
      topico: "Queda livre",
      subassunto: "Tempo e velocidade",
      dificuldade: 4,
      raciocinio: "Use h = g·t²/2 e depois v = g·t, com g = 10 m/s².",
      enunciado:
        "Uma pedra cai, a partir do repouso, de um viaduto de 20 m. Sem resistência do ar e com g = 10 m/s², o tempo de queda e a velocidade final são",
      alternativas: ["1,4 s e 14 m/s", "4 s e 40 m/s", "2 s e 10 m/s", "2 s e 20 m/s", "2 s e 200 m/s"],
      correta: 3,
      explicacao: "20 = 5t², então t = 2 s. Logo, v = 10 · 2 = 20 m/s.",
      explicacaoErradas:
        "“1,4 s e 14 m/s” esquece o 2 da fórmula. “4 s e 40 m/s” não tira a raiz. “2 s e 10 m/s” usa g como velocidade. “2 s e 200 m/s” multiplica g pela altura.",
      pegadinha: "Esquecer a raiz quadrada.",
      conhecimento: "Em queda livre, a velocidade cresce 10 m/s a cada segundo.",
    },
    {
      topico: "Queda livre",
      subassunto: "Massa e tempo de queda",
      dificuldade: 5,
      raciocinio: "No vácuo, a aceleração é a mesma para qualquer massa.",
      enunciado: "Duas esferas, de 1 kg e de 5 kg, são soltas juntas da mesma altura, no vácuo. Nesse caso,",
      alternativas: [
        "as duas chegam juntas, pois a aceleração não depende da massa",
        "a esfera de 5 kg chega antes, pois o peso dela é maior que o da outra",
        "a esfera de 1 kg chega antes, pois ela tem menos inércia",
        "a esfera de 5 kg chega cinco vezes mais rápido que a outra",
        "nenhuma cai, pois no vácuo não há força agindo sobre elas",
      ],
      correta: 0,
      explicacao: "O peso maior é compensado pela inércia maior. A aceleração é g para as duas.",
      explicacaoErradas:
        "“chega antes” e “cinco vezes mais rápido” ligam o tempo à massa. “nenhuma cai” confunde vácuo com falta de gravidade.",
      pegadinha: "Trazer a experiência do ar para o vácuo.",
      conhecimento: "No ar, a diferença vem da resistência do ar.",
    },
    {
      topico: "Lançamento vertical",
      subassunto: "Subida e altura máxima",
      dificuldade: 5,
      raciocinio: "A subida termina quando a velocidade zera.",
      enunciado:
        "Um objeto é lançado para cima a 30 m/s, com g = 10 m/s² e sem resistência do ar. O tempo de subida e a altura máxima são",
      alternativas: ["3 s e 90 m", "6 s e 45 m", "3 s e 45 m", "3 s e 30 m", "1,5 s e 45 m"],
      correta: 2,
      explicacao: "Subida: 30 ÷ 10 = 3 s. Altura: 900 ÷ 20 = 45 m.",
      explicacaoErradas:
        "“3 s e 90 m” esquece o 2 da fórmula. “6 s e 45 m” dá o tempo total. “3 s e 30 m” repete a velocidade. “1,5 s e 45 m” divide o tempo de subida ao meio.",
      pegadinha: "Trocar tempo de subida por tempo total.",
      conhecimento: "O tempo de subida é igual ao de descida.",
    },
    {
      topico: "Lançamento vertical",
      subassunto: "Ponto mais alto",
      dificuldade: 5,
      raciocinio: "Parar por um instante não desliga a gravidade.",
      enunciado: "No ponto mais alto de um lançamento vertical, sem resistência do ar, o objeto tem",
      alternativas: [
        "velocidade nula e aceleração também nula, pois ele para",
        "velocidade máxima e aceleração nula naquele ponto",
        "velocidade igual à inicial e aceleração igual à da gravidade",
        "velocidade nula e aceleração igual à da gravidade",
        "velocidade nula e aceleração menor que a da gravidade",
      ],
      correta: 3,
      explicacao: "A velocidade zera por um instante, mas a gravidade continua agindo.",
      explicacaoErradas:
        "“aceleração também nula” faria o objeto ficar parado no ar. “velocidade máxima” descreve o oposto. “igual à inicial” vale no retorno ao ponto de partida. “menor que a da gravidade” inventa uma variação.",
      pegadinha: "Achar que velocidade zero exige aceleração zero.",
      conhecimento: "A aceleração da gravidade é a mesma em toda a trajetória.",
    },
    {
      topico: "Lançamento horizontal",
      subassunto: "Velocidade de saída",
      dificuldade: 5,
      raciocinio: "A altura dá o tempo. O alcance e o tempo dão a velocidade.",
      enunciado:
        "Um carro sai na horizontal de uma ribanceira de 5 m e toca o solo 20 m à frente. Com g = 10 m/s² e sem resistência do ar, a velocidade de saída era de",
      alternativas: ["20 km/h", "72 km/h", "5,6 km/h", "102 km/h", "36 km/h"],
      correta: 1,
      explicacao: "5 = 5t², então t = 1 s. Logo, 20 m ÷ 1 s = 20 m/s, que são 72 km/h.",
      explicacaoErradas:
        "“20 km/h” não converte. “5,6 km/h” divide por 3,6. “102 km/h” esquece o 2 da fórmula do tempo. “36 km/h” usa t = 2 s.",
      pegadinha: "Parar em 20 e esquecer a unidade pedida.",
      conhecimento: "O tempo de queda depende só da altura.",
    },
    {
      topico: "Lançamento oblíquo",
      subassunto: "Ângulos complementares",
      dificuldade: 5,
      raciocinio: "Ângulos que somam 90° dão o mesmo alcance.",
      enunciado:
        "Sem resistência do ar, um objeto lançado a 30° do solo tem certo alcance. Com a mesma velocidade inicial, o mesmo alcance será obtido com o ângulo de",
      alternativas: ["45°", "90°", "15°", "120°", "60°"],
      correta: 4,
      explicacao: "30° e 60° somam 90°. O alcance depende de sen 2θ, igual nos dois casos.",
      explicacaoErradas:
        "“45°” dá o alcance máximo. “90°” é lançamento vertical, sem alcance. “15°” é a metade de 30°. “120°” é apontar para trás.",
      pegadinha: "Marcar 45° por lembrar do alcance máximo.",
      conhecimento: "Com ângulos complementares, o maior sobe mais e dura mais no ar.",
    },
  ],
};

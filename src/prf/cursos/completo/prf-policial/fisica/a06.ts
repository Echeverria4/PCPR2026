import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-06",
  resumo: {
    ideia:
      "Dinâmica explica a causa do movimento. A força resultante muda a velocidade, e cada força sempre tem um par em outro corpo. São 16 blocos: Força e dinâmica; 1ª Lei: inércia; Equilíbrio; 2ª Lei: força e aceleração; 3ª Lei: ação e reação; Soma de forças; Peso, massa e kgf; Normal, balança e elevador; Tração e polias; Blocos ligados; Mola e dinamômetro; Atrito; Frenagem e marcas de pneu; Plano inclinado; Curvas e resultante centrípeta; Pêndulo no veículo e leituras de prova.",
    itens: [
      {
        parte: "1. Força e dinâmica",
        termo: "Dinâmica",
        faz: "Parte da mecânica que estuda o movimento junto com a sua causa: as forças.",
        pista: "Cinemática descreve o movimento; dinâmica explica por que ele acontece ou muda.",
      },
      {
        termo: "Força",
        faz: "Agente que pode mudar a velocidade de um corpo (gerar aceleração) ou deformá-lo.",
      },
      {
        termo: "Força é vetor",
        faz: "Tem valor (módulo), direção e sentido. Duas forças de 10 N podem somar 20 N, 0 N ou qualquer valor entre eles.",
      },
      {
        termo: "Unidade de força",
        faz: "Newton (N), no SI. 1 N é a força que dá 1 m/s² de aceleração a 1 kg.",
        pista: "1 N = 1 kg·m/s².",
      },
      {
        termo: "Força resultante",
        faz: "Uma única força que produz o mesmo efeito de todas as forças que agem no corpo juntas.",
      },
      {
        termo: "Isolar o corpo",
        faz: "Desenhar só o corpo estudado e todas as forças que agem nele (peso, normal, tração, atrito...). É o primeiro passo de toda conta de dinâmica.",
      },
      {
        parte: "2. 1ª Lei: inércia",
        termo: "1ª Lei (inércia)",
        faz: "Sem força resultante, o corpo mantém repouso ou velocidade constante.",
      },
      {
        termo: "Inércia de repouso",
        faz: "O corpo parado tende a continuar parado até que um agente externo o tire do lugar.",
      },
      {
        termo: "Inércia de movimento",
        faz: "O corpo em movimento tende a manter valor, direção e sentido da velocidade (MRU) até que uma força mude isso.",
      },
      {
        termo: "Massa mede a inércia",
        faz: "Quanto maior a massa, maior a resistência a mudar a velocidade. Caminhão carregado custa mais a arrancar e a parar.",
      },
      {
        termo: "Freada do ônibus",
        faz: "O ônibus para, mas o passageiro tende a seguir em frente. Ele é lançado para a frente até que algo (corrimão, banco, chão) o segure.",
      },
      {
        termo: "Colisão de trânsito",
        faz: "Na batida, o veículo para de repente e os ocupantes continuam indo para a frente por inércia.",
      },
      {
        termo: "Martelo no cabo",
        faz: "Bater o cabo no chão para encaixar a cabeça do martelo: o cabo para, a parte de ferro continua descendo e se encaixa.",
      },
      {
        termo: "Cinto de segurança",
        faz: "Funciona pela 1ª Lei: é o agente externo que segura o corpo que tende a seguir em frente na freada brusca.",
        pista: "Dizer que a função do cinto vem da 2ª Lei está errado.",
      },
      {
        termo: "Air-bag",
        faz: "Bolsa que infla em cerca de 1/20 s na batida. Faz o ocupante parar numa distância (e num tempo) maior, com desaceleração menor.",
        pista: "Sem cinto e sem air-bag, o corpo para em milímetros, contra o painel ou o para-brisa.",
      },
      {
        termo: "Curva do ônibus",
        faz: "Na curva para a direita, o passageiro se sente jogado para a esquerda: ele tende a seguir reto, e o ônibus vira.",
      },
      {
        termo: "Pedra no barbante e centrífuga",
        faz: "Se o barbante arrebenta, a pedra sai pela tangente, em linha reta. A água sai do cesto da máquina de lavar do mesmo jeito: é inércia (1ª Lei), não ação e reação.",
      },
      {
        parte: "3. Equilíbrio",
        termo: "Equilíbrio",
        faz: "Situação em que a força resultante é zero (FR = 0). Há dois tipos: estático e dinâmico.",
      },
      {
        termo: "Equilíbrio estático",
        faz: "FR = 0 e o corpo está em repouso.",
      },
      {
        termo: "Equilíbrio dinâmico",
        faz: "FR = 0 e o corpo está em MRU (velocidade constante em linha reta).",
        pista: "Existe corpo em movimento sem força resultante: carro a 80 km/h constantes, em reta, está em equilíbrio.",
      },
      {
        termo: "Repouso não quer dizer sem forças",
        faz: "Quem está sentado na cadeira recebe peso e normal. O que falta é resultante, não força.",
      },
      {
        termo: "Corpo livre de forças",
        faz: "Pode estar em repouso ou em MRU. Afirmar que ele está “certamente em repouso” está errado.",
      },
      {
        termo: "MRU e aceleração",
        faz: "No MRU a aceleração é zero e a velocidade não varia. O MRU pode ser progressivo (v > 0) ou retrógrado (v < 0).",
        pista: "Aceleração constante e diferente de zero é MRUV, não MRU.",
      },
      {
        termo: "1ª Lei não é sobra da 2ª",
        faz: "FR = 0 dá a = 0 pela 2ª Lei, mas a 1ª Lei continua sendo uma lei própria: define a inércia e explica muitos fatos do dia a dia.",
      },
      {
        termo: "Repouso ou MRU depende do referencial",
        faz: "O passageiro está em repouso em relação ao carro e em MRU em relação à estrada, ao mesmo tempo.",
      },
      {
        parte: "4. 2ª Lei: força e aceleração",
        termo: "2ª Lei",
        faz: "FR = m·a. A força resultante é a massa vezes a aceleração.",
      },
      {
        termo: "Princípio fundamental da dinâmica",
        faz: "Outro nome da 2ª Lei: a aceleração é proporcional à força resultante, e a massa é a constante dessa proporção.",
      },
      {
        termo: "Mesma direção e sentido",
        faz: "A aceleração sempre tem a direção e o sentido da força resultante.",
      },
      {
        termo: "Unidades na 2ª Lei",
        faz: "Massa em kg e aceleração em m/s² dão força em N. Grama e km/h precisam ser convertidos antes.",
      },
      {
        termo: "Mesma força, mais massa",
        faz: "Com força constante, quanto maior a massa, menor a aceleração. Empurrar carro pesado ou carrinho de compras cheio exige mais força.",
      },
      {
        termo: "Força não dá a direção do movimento",
        faz: "A força define a direção da aceleração, não a da velocidade. Na bola chutada, a força (peso) é vertical e a trajetória é uma parábola.",
        pista: "Força constante dá aceleração constante, mas a trajetória não precisa ser reta.",
      },
      {
        termo: "Força resultante média",
        faz: "Primeiro a aceleração média (a = Δv ÷ Δt), depois F = m·a.",
        pista: "Carro de 1.200 kg vai de 0 a 72 km/h (20 m/s) em 8 s: a = 2,5 m/s² e F = 3.000 N.",
      },
      {
        termo: "Força num impacto",
        faz: "Parar em tempo muito curto exige desaceleração enorme e força enorme. Comparar com o peso: força ÷ g dá a massa equivalente.",
        pista: "O mesmo carro a 20 m/s para em 0,05 s: a = 400 m/s², F = 480.000 N, o peso de um corpo de 48 toneladas (g = 10).",
      },
      {
        parte: "5. 3ª Lei: ação e reação",
        termo: "3ª Lei (ação e reação)",
        faz: "Forças de mesmo valor e sentidos opostos, em corpos diferentes.",
        pista: "Por estarem em corpos diferentes, elas não se anulam.",
      },
      {
        termo: "As 5 marcas do par ação-reação",
        faz: "Mesma direção, mesma natureza (contato com contato, gravidade com gravidade), mesmo valor, sentidos opostos e corpos diferentes. Faltou uma, não é par.",
      },
      {
        termo: "Forças nascem de interação",
        faz: "Toda força sobre um corpo vem de outro corpo. Não existe ação sem a reação no outro corpo: isso é a 3ª Lei.",
      },
      {
        termo: "Caminhar",
        faz: "O pé empurra o chão para trás; o chão empurra a pessoa para a frente. A ação está no chão; a reação, na pessoa.",
      },
      {
        termo: "Carro andando",
        faz: "O pneu empurra o asfalto para trás e o asfalto empurra o pneu para a frente. Só funciona porque há atrito.",
      },
      {
        termo: "Empurrar o carro",
        faz: "A pessoa empurra o carro para a frente e o carro empurra a pessoa para trás, com a mesma força.",
      },
      {
        termo: "Martelo e prego",
        faz: "A força do martelo no prego e a do prego no martelo têm o mesmo valor e a mesma direção, em sentidos opostos. Não se anulam: uma está no prego, a outra no martelo.",
      },
      {
        termo: "Colisão entre carro e caminhonete",
        faz: "Os dois recebem forças de mesmo valor, mesmo que um esteja parado. O de menor massa sofre desaceleração maior e por isso se estraga mais.",
        pista: "Dizer que o veículo maior bate com mais força está errado.",
      },
      {
        termo: "Par do peso",
        faz: "O par do peso do corpo é a força com que o corpo puxa a Terra, aplicada no centro da Terra.",
      },
      {
        termo: "Par da normal",
        faz: "O par da normal que o apoio faz no corpo é a força do corpo sobre o apoio, para baixo. É essa força que a balança mede.",
      },
      {
        parte: "6. Soma de forças",
        termo: "Resultante máxima e mínima",
        faz: "Com duas forças, a resultante fica entre a diferença e a soma: |F1 − F2| ≤ R ≤ F1 + F2.",
        pista: "9 N e 4 N: a resultante vai de 5 N (sentidos opostos) a 13 N (mesmo sentido). Nunca passa de 13 N.",
      },
      {
        termo: "Forças perpendiculares",
        faz: "Formam 90°: a resultante sai por Pitágoras. 5 N e 12 N perpendiculares dão 13 N.",
      },
      {
        termo: "Resultante nula com duas forças",
        faz: "Basta terem o mesmo valor, a mesma direção e sentidos opostos, aplicadas no mesmo corpo.",
      },
      {
        termo: "Três forças iguais com soma zero",
        faz: "Três forças de mesmo valor se anulam quando formam 120° entre si (fecham um triângulo). Se duas forem opostas, a terceira sobra.",
      },
      {
        termo: "Componente nula não é força nula",
        faz: "Uma força vertical tem componente horizontal zero, e mesmo assim existe.",
      },
      {
        termo: "Nem todo vetor é força",
        faz: "Velocidade, aceleração, impulso, quantidade de movimento e campo gravitacional também são vetores.",
      },
      {
        termo: "Pipa e avião",
        faz: "Sobem pela componente vertical (sustentação) da força do ar, não pela horizontal. No carro de corrida, o aerofólio faz o contrário: empurra o carro para baixo.",
      },
      {
        parte: "7. Peso, massa e kgf",
        termo: "Peso",
        faz: "P = m·g. É a atração da Terra sobre o corpo.",
      },
      {
        termo: "Características do peso",
        faz: "Vetor, vertical, para baixo, medido em newton (N). Existe para todo corpo com massa perto da Terra.",
      },
      {
        termo: "Massa",
        faz: "Quantidade de matéria do corpo, grandeza escalar, medida em kg. É a mesma em qualquer lugar.",
      },
      {
        termo: "Peso muda com o lugar",
        faz: "Depende de g: na Lua é menor, e também diminui um pouco com a altitude. A massa não muda.",
        pista: "Astronauta que pesa 1.200 N na Terra (g = 10) tem 120 kg na Terra, na Lua ou em qualquer lugar.",
      },
      {
        termo: "Peso não é propriedade do corpo",
        faz: "Massa é do corpo; peso nasce da interação com a Terra (ou outro astro). Dizer que “massa e peso são propriedades do corpo” está errado.",
      },
      {
        termo: "Massa e peso têm valores diferentes",
        faz: "São grandezas diferentes, com unidades diferentes. Só teriam o mesmo número se g fosse 1 m/s².",
      },
      {
        termo: "Razão entre pesos",
        faz: "No mesmo local, PA ÷ PB = mA ÷ mB. A razão entre pesos não depende do lugar da medida.",
      },
      {
        termo: "Quilograma-força (kgf)",
        faz: "Unidade prática de força, fora do SI: 1 kgf é o peso de 1 kg. De kgf para N, multiplique por 10 (9,8 exato); de N para kgf, divida.",
        pista: "35 N ≈ 3,5 kgf. Multiplicar newtons por 10 para achar kgf é erro clássico.",
      },
      {
        parte: "8. Normal, balança e elevador",
        termo: "Normal",
        faz: "Força de apoio, perpendicular à superfície.",
      },
      {
        termo: "Sentido e valor da normal",
        faz: "Vai da superfície para o corpo. Não tem fórmula fixa: sai do equilíbrio (ou da 2ª Lei) na direção perpendicular ao apoio.",
      },
      {
        termo: "Força de contato",
        faz: "A força total do apoio tem duas partes: a normal (perpendicular) e o atrito (ao longo da superfície).",
      },
      {
        termo: "Quando N = P",
        faz: "Só em piso horizontal, sem aceleração vertical e sem outras forças verticais. Em rampa, N = P·cos θ.",
      },
      {
        termo: "Puxar inclinado diminui a normal",
        faz: "Força F puxando para cima com ângulo θ: N = P − F·sen θ. A parte horizontal (F·cos θ) é que acelera.",
        pista: "Bloco de 200 N (20 kg), sem atrito, puxado com 100 N a 30°: N = 200 − 50 = 150 N e a = 86,6 ÷ 20 ≈ 4,3 m/s².",
      },
      {
        termo: "O que a balança marca",
        faz: "Marca a normal (a força que o corpo faz no prato), não o peso. Esse valor é o “peso aparente”.",
      },
      {
        termo: "Elevador: peso aparente maior",
        faz: "Aceleração para cima (subindo e acelerando, ou descendo e freando): N = m·(g + a).",
        pista: "Pessoa de 70 kg com a = 2 m/s²: a balança marca 840 N (peso real 700 N).",
      },
      {
        termo: "Elevador: peso aparente menor",
        faz: "Aceleração para baixo (descendo e acelerando, ou subindo e freando): N = m·(g − a). Mesma pessoa: 560 N.",
      },
      {
        termo: "Elevador com velocidade constante",
        faz: "Subindo ou descendo, sem aceleração: N = P. A balança marca o peso real, igual ao do elevador parado.",
      },
      {
        termo: "Elevador em queda livre",
        faz: "a = g, então N = 0: a balança marca zero (sensação de flutuar).",
      },
      {
        parte: "9. Tração e polias",
        termo: "Tração",
        faz: "Força transmitida por cabos e cordas.",
      },
      {
        termo: "Características da tração",
        faz: "Direção do fio, sentido de puxar (o fio só puxa, nunca empurra). Não tem fórmula fixa: sai do equilíbrio ou da 2ª Lei.",
      },
      {
        termo: "Fio ideal",
        faz: "Fio de massa desprezível e que não estica: a tração é a mesma em todos os pontos dele.",
      },
      {
        termo: "Fio com massa",
        faz: "Se o fio tem massa e o conjunto acelera, a tração muda ao longo dele: a ponta que puxa mais coisa tem tração maior.",
        pista: "Isolando o fio: T maior − T menor = m do fio · a.",
      },
      {
        termo: "Cabo de guerra",
        faz: "Cada lado puxa com T: a tração no cabo é T, não 2T. Um dinamômetro no meio marcaria T.",
        pista: "Um lado funciona como uma parede que segura o cabo.",
      },
      {
        termo: "Polia fixa",
        faz: "Só muda a direção da força; a tração continua a mesma. Não diminui o esforço.",
      },
      {
        termo: "Polia móvel",
        faz: "Sobe junto com a carga e é segurada por 2 trechos do fio: cada trecho faz metade do peso (T = P ÷ 2).",
        pista: "Contar só os trechos que seguram a polia móvel. Fio com 3 trechos no desenho, mas 2 na polia móvel: força = P ÷ 2, não P ÷ 3.",
      },
      {
        termo: "Várias polias móveis em sequência",
        faz: "Cada polia móvel divide a força por 2: F = P ÷ 2ⁿ (n = número de polias móveis).",
        pista: "Carga de 1.600 N com 4 polias móveis: F = 1.600 ÷ 16 = 100 N.",
      },
      {
        termo: "Pessoa que se ergue sentada",
        faz: "Se a pessoa puxa a corda que sustenta o próprio assento, ela e o assento são segurados por 2 trechos: F = (P pessoa + P assento) ÷ 2.",
      },
      {
        termo: "Velocidade constante na polia",
        faz: "Içar devagar e com velocidade constante é equilíbrio: a resultante é zero e vale a mesma conta do repouso.",
      },
      {
        parte: "10. Blocos ligados",
        termo: "Método dos blocos",
        faz: "Isolar cada bloco, escrever FR = m·a para cada um e somar as equações: as trações internas se cancelam.",
      },
      {
        termo: "Mesma aceleração",
        faz: "Blocos ligados por fio esticado (ou empurrados juntos, um apoiado no outro) andam juntos: todos têm a mesma aceleração.",
        pista: "Atalho: a = força que move ÷ massa total.",
      },
      {
        termo: "Reboque com corda",
        faz: "Força F puxa A, que puxa B por uma corda: a = F ÷ (mA + mB), e a tração na corda só acelera B: T = mB·a.",
      },
      {
        termo: "Bloco na mesa e bloco pendurado",
        faz: "Sem atrito: a = m2·g ÷ (m1 + m2), sendo m2 o pendurado. A tração é menor que o peso do pendurado, porque ele acelera para baixo.",
      },
      {
        termo: "Mesma montagem com atrito",
        faz: "a = (m2·g − μ·m1·g) ÷ (m1 + m2).",
        pista: "m1 = 5 kg na mesa (μ = 0,2) e m2 = 5 kg pendurado: a = (50 − 10) ÷ 10 = 4 m/s² e T = 5·(10 − 4) = 30 N.",
      },
      {
        termo: "Máquina de Atwood",
        faz: "Dois blocos pendurados num fio que passa por uma polia fixa: a = (M − m)·g ÷ (M + m).",
        pista: "Se M = 3m: a = 2m·g ÷ 4m = g ÷ 2.",
      },
      {
        termo: "Bloco na rampa e bloco pendurado",
        faz: "Sem atrito, o equilíbrio pede peso do pendurado = P da rampa · sen θ. Como sen θ < 1, o bloco da rampa precisa ter massa maior.",
        pista: "Rampa de 30° e bloco pendurado de 6 kg: o da rampa precisa de 12 kg.",
      },
      {
        parte: "11. Mola e dinamômetro",
        termo: "Força elástica",
        faz: "F = k·x. Cresce com a deformação da mola.",
      },
      {
        termo: "Lei de Hooke",
        faz: "A força da mola é proporcional à deformação e sempre restauradora: aponta para devolver a mola ao comprimento natural.",
      },
      {
        termo: "Deformação (x)",
        faz: "Diferença entre o comprimento final e o natural (x = L − L0), seja a mola esticada ou comprimida.",
      },
      {
        termo: "Constante elástica (k)",
        faz: "Mede a dureza da mola, em N/m. Depende só do material e da forma da mola.",
        pista: "60 N esticam a mola 3 cm (0,03 m): k = 60 ÷ 0,03 = 2.000 N/m. Converter cm em m antes de dividir.",
      },
      {
        termo: "Gráfico F × x",
        faz: "Reta que passa pela origem (função linear). A inclinação da reta é o k.",
      },
      {
        termo: "Mola ideal",
        faz: "Mola de massa desprezível.",
      },
      {
        termo: "Massa pendurada em equilíbrio",
        faz: "k·x = m·g. Daí x = m·g ÷ k, ou g = k·x ÷ m.",
        pista: "200 g numa mola de 50 N/m: x = 2 ÷ 50 = 0,04 m = 4 cm.",
      },
      {
        termo: "Dinamômetro",
        faz: "Aparelho que mede força pela deformação de uma mola. A balança de mola é um dinamômetro.",
      },
      {
        termo: "Balança de mola e gravidade",
        faz: "Mede o peso, que depende de g: o valor muda com a altitude. Sem gravidade, a mola não deforma e a balança não serve para comparar massas.",
      },
      {
        termo: "Mola cortada ao meio",
        faz: "Cada metade fica mais dura: a constante dobra (2k).",
      },
      {
        termo: "Molas em série",
        faz: "Uma depois da outra, com a mesma força nas duas: 1/ks = 1/k1 + 1/k2, ou ks = k1·k2 ÷ (k1 + k2). Fica mais mole que cada uma.",
      },
      {
        termo: "Molas em paralelo",
        faz: "Lado a lado, com a mesma deformação: kp = k1 + k2. Fica mais dura.",
      },
      {
        parte: "12. Atrito",
        termo: "Atrito",
        faz: "Fat = μ·N. Opõe-se ao deslizamento.",
      },
      {
        termo: "Direção e sentido do atrito",
        faz: "Sempre ao longo da superfície, contra o deslizamento ou contra a tendência de deslizar.",
      },
      {
        termo: "Atrito estático",
        faz: "Age quando não há deslizamento. É variável: vai de zero até o máximo e, com o corpo parado, é igual à força que tenta movê-lo.",
        pista: "Empurrar um armário com 50 N sem que ele saia do lugar: o atrito também vale 50 N.",
      },
      {
        termo: "Atrito estático máximo",
        faz: "Fat máx = μe·N. É o maior valor antes de o corpo começar a deslizar.",
      },
      {
        termo: "Atrito dinâmico (cinético)",
        faz: "Age quando há deslizamento: Fat = μd·N, valor constante, seja qual for a força que empurra.",
      },
      {
        termo: "μd < μe",
        faz: "O coeficiente dinâmico é menor que o estático: é mais difícil tirar do lugar do que manter deslizando.",
      },
      {
        termo: "Gráfico atrito × força aplicada",
        faz: "Sobe em linha reta (estático, igual à força) até o máximo, cai um pouco e fica constante (dinâmico).",
      },
      {
        termo: "Coeficiente de atrito (μ)",
        faz: "Número sem unidade que depende só do par de superfícies (pneu e asfalto seco, pneu e asfalto molhado...).",
      },
      {
        termo: "Atrito depende da normal",
        faz: "Dobrar a massa dobra a normal e o atrito. Já o atrito não muda a normal: a normal sai do equilíbrio perpendicular à superfície.",
      },
      {
        termo: "Bloco apertado na parede",
        faz: "A mão empurra contra a parede (normal horizontal) e o atrito estático fica vertical e para cima, segurando o peso.",
      },
      {
        parte: "13. Frenagem e marcas de pneu",
        termo: "Como o freio age",
        faz: "O pedal empurra um óleo que faz as pastilhas apertarem o disco; a roda gira menos e o carro perde velocidade. Quem para o carro, no fim, é o atrito do pneu com a pista.",
      },
      {
        termo: "Roda girando na freada",
        faz: "Sem travar, o pneu rola sem deslizar no asfalto: o atrito entre eles é estático.",
      },
      {
        termo: "Roda travada",
        faz: "O pneu desliza no asfalto: o atrito passa a ser dinâmico, constante, e deixa marcas na pista.",
      },
      {
        termo: "Desaceleração na freada travada",
        faz: "Em pista plana, N = P e o atrito é a resultante: μ·m·g = m·a, então a = μ·g. Não depende da massa e é constante (vale MRUV).",
        pista: "μ = 0,6 e g = 10: a = 6 m/s².",
      },
      {
        termo: "Distância de frenagem",
        faz: "Torricelli com v final zero: d = v0² ÷ (2·μ·g).",
        pista: "30 m/s com μ = 0,75: d = 900 ÷ 15 = 60 m.",
      },
      {
        termo: "Velocidade pelas marcas",
        faz: "v0 = √(2·μ·g·d). É a conta da perícia para estimar a velocidade no início da freada.",
        pista: "Marcas de 40 m com μ = 0,5: v0² = 400, v0 = 20 m/s = 72 km/h.",
      },
      {
        termo: "Pista molhada",
        faz: "O coeficiente de atrito cai, a desaceleração cai e a distância de frenagem aumenta.",
        pista: "Se μ cai pela metade, a distância de frenagem dobra.",
      },
      {
        termo: "Marcas em dois pisos",
        faz: "Somar as duas freadas: v0² = 2·g·(μ1·d1 + μ2·d2). A velocidade final no primeiro piso é a inicial no segundo.",
        pista: "50 m com μ = 0,7 e depois 20 m com μ = 0,5: v0² = 20·(35 + 10) = 900, v0 = 30 m/s = 108 km/h.",
      },
      {
        termo: "Vai bater ou não?",
        faz: "Calcular a distância que o carro precisa para parar e comparar com a distância até o obstáculo. Se precisa de mais, bate.",
      },
      {
        termo: "Velocidade no impacto",
        faz: "Se bate antes de parar: v² = v0² − 2·μ·g·d, com d = comprimento das marcas até o choque.",
        pista: "Começou a frear a 20 m/s, μ = 0,4, bateu após 32 m: v² = 400 − 256 = 144, v = 12 m/s.",
      },
      {
        termo: "Freio ABS",
        faz: "Impede o travamento das rodas. O atrito fica estático (maior que o dinâmico), a freada fica mais curta e o motorista ainda consegue desviar.",
        pista: "No gráfico, o ABS elimina o trecho de atrito constante (dinâmico).",
      },
      {
        parte: "14. Plano inclinado",
        termo: "Plano inclinado",
        faz: "Rampa que forma um ângulo θ com a horizontal. O segredo é trocar o peso pelas suas duas componentes.",
      },
      {
        termo: "Componentes do peso na rampa",
        faz: "Paralela à rampa: P·sen θ (puxa rampa abaixo). Perpendicular: P·cos θ (aperta contra a rampa). O ângulo entre o peso e a perpendicular é o próprio θ.",
      },
      {
        termo: "Normal na rampa",
        faz: "N = P·cos θ = m·g·cos θ, se nada mais empurra o bloco contra a rampa. Escrever N = m·g·sen θ está errado.",
      },
      {
        termo: "Descida sem atrito",
        faz: "a = g·sen θ, sem depender da massa. Rampa de 30°: a = 5 m/s².",
      },
      {
        termo: "Atrito na rampa",
        faz: "Fat = μ·m·g·cos θ. Depende da massa: bloco com o dobro da massa tem o dobro do atrito.",
      },
      {
        termo: "Descida com atrito",
        faz: "a = g·(sen θ − μ·cos θ).",
        pista: "sen θ = 0,6, cos θ = 0,8 e μ = 0,5: a = 10·(0,6 − 0,4) = 2 m/s².",
      },
      {
        termo: "Bloco parado na rampa",
        faz: "O atrito estático segura a componente do peso: Fat = P·sen θ. Se o bloco ganha velocidade descendo, a resultante não é nula.",
      },
      {
        parte: "15. Curvas e resultante centrípeta",
        termo: "Resultante centrípeta",
        faz: "Fcp = m·v² ÷ R. Na curva plana, quem faz esse papel é o atrito.",
      },
      {
        termo: "Não é uma força a mais",
        faz: "É o nome da resultante que aponta para o centro. Quem faz esse papel pode ser atrito, tração, normal ou peso.",
      },
      {
        termo: "Centrípeta com velocidade angular",
        faz: "Fcp = m·ω²·R, usando ac = ω²·R.",
      },
      {
        termo: "Direção da centrípeta",
        faz: "Radial, para o centro, perpendicular à velocidade e na mesma direção da aceleração centrípeta.",
      },
      {
        termo: "Movimento circular uniforme tem aceleração",
        faz: "“Uniforme” fala do valor da velocidade, que não muda. A direção muda sempre, por isso há aceleração centrípeta. Dizer que o MCU não tem aceleração está errado.",
      },
      {
        termo: "Atrito na curva é estático",
        faz: "Enquanto o carro não derrapa para fora, o pneu não desliza de lado: o atrito que segura a curva é estático.",
      },
      {
        termo: "Atrito cresce com a velocidade",
        faz: "O atrito exigido na curva é m·v² ÷ R: quanto mais rápido, maior. No limite, atinge o atrito estático máximo.",
      },
      {
        termo: "Velocidade máxima na curva plana",
        faz: "μ·m·g = m·v² ÷ R, então v máx = √(μ·g·R).",
        pista: "R = 100 m e μ = 0,4: v máx = √400 = 20 m/s = 72 km/h.",
      },
      {
        termo: "Velocidade máxima e massa",
        faz: "A massa se cancela: carro leve e caminhão pesado têm a mesma velocidade máxima na mesma curva, com o mesmo μ.",
      },
      {
        termo: "Raiz de μ e de R",
        faz: "v máx cresce com a raiz. Na chuva, μ pela metade divide v máx por √2 (fica ≈ 71%), não pela metade. Raio 4 vezes maior dobra v máx.",
      },
      {
        termo: "Teste rápido de derrapagem",
        faz: "Calcular ac = v² ÷ R e comparar com μ·g. Se ac ≤ μ·g, faz a curva sem derrapar.",
        pista: "20 m/s em curva de 100 m: ac = 4 m/s². Com μ = 0,6, o limite é 6 m/s² (5,88 com g = 9,8): segura.",
      },
      {
        termo: "Curva sobrelevada",
        faz: "Pista inclinada para dentro da curva. A normal inclina e ajuda a fazer a centrípeta, que na curva plana dependia só do atrito.",
      },
      {
        termo: "Sobrelevada sem atrito",
        faz: "tg θ = v² ÷ (R·g), ou v = √(R·g·tg θ).",
        pista: "R = 160 m e v = 20 m/s: tg θ = 400 ÷ 1.600 = 0,25.",
      },
      {
        parte: "16. Pêndulo no veículo e leituras de prova",
        termo: "Pêndulo em veículo em MRU",
        faz: "Fica na vertical: a tração equilibra o peso e não há resultante.",
      },
      {
        termo: "Pêndulo na arrancada e na freada",
        faz: "Inclina para o lado oposto ao da aceleração: na arrancada, para trás; na freada, para a frente (inércia).",
      },
      {
        termo: "Pêndulo na curva",
        faz: "Pende para fora da curva: curva para a direita, pêndulo para a esquerda.",
      },
      {
        termo: "Pêndulo na subida com velocidade constante",
        faz: "Sem aceleração, fica na vertical (na direção do peso). Por isso fica inclinado em relação à perpendicular do piso, que está inclinado.",
      },
      {
        termo: "“Força centrífuga”",
        faz: "A sensação de ser jogado para fora da curva é a inércia vista de dentro do veículo. Não é a reação da centrípeta.",
      },
      {
        termo: "Afirmações erradas comuns",
        faz: "“Resultante zero só em repouso”; “o corpo anda na direção da força”; “peso e normal são par”; “quem bate parado recebe força menor”; “bloco acelerando na rampa tem resultante nula”.",
      },
      {
        termo: "Afirmações certas comuns",
        faz: "“MRU tem resultante nula”; “com a mesma força, mais massa dá menos aceleração”; “ação e reação agem em corpos diferentes”; “o peso medido pela balança de mola varia com a altitude”.",
      },
    ],
    cuidado:
      "Peso e normal não são par de ação e reação: os dois agem no mesmo corpo. Com velocidade constante, subindo ou descendo, a balança marca o peso real. Na curva plana, a velocidade máxima não depende da massa e cresce com a raiz de μ e de R.",
  },
  questoes: [
    {
      topico: "Leis de Newton",
      subassunto: "Inércia",
      dificuldade: 4,
      raciocinio: "O corpo tende a manter a velocidade que tinha.",
      enunciado: "Em uma freada brusca, o passageiro sem cinto é projetado para a frente. Isso ocorre porque",
      alternativas: [
        "o carro aplica nele uma força para a frente durante a freada",
        "o corpo tende a manter a velocidade que tinha antes da freada",
        "a reação da freada empurra o passageiro para a frente",
        "o peso do passageiro aumenta enquanto o carro desacelera",
        "a força do motor continua agindo sobre o passageiro por inércia",
      ],
      correta: 1,
      explicacao: "Sem força que o freie, o passageiro segue com a velocidade anterior. O carro é que para.",
      explicacaoErradas:
        "“aplica nele uma força para a frente” inventa uma força. “a reação da freada” confunde o par de forças, que age entre pneu e pista. “o peso do passageiro aumenta” não tem relação com a freada. “força do motor” trata inércia como força.",
      pegadinha: "Tratar a inércia como uma força.",
      conhecimento: "O cinto aplica a força que faltava para frear o passageiro.",
    },
    {
      topico: "Leis de Newton",
      subassunto: "Ação e reação",
      dificuldade: 5,
      raciocinio: "Mesma força, massas diferentes, acelerações diferentes.",
      enunciado: "Um carro leve colide com um caminhão pesado. Durante a colisão,",
      alternativas: [
        "o caminhão aplica força maior, pois tem massa maior que a do carro",
        "o carro aplica força maior, pois está mais rápido que o caminhão",
        "as forças têm mesmo valor, mas as acelerações são diferentes",
        "as forças têm mesmo valor e, por isso, as acelerações são iguais",
        "as forças se anulam, pois têm mesmo valor e sentidos opostos",
      ],
      correta: 2,
      explicacao: "Pela 3ª Lei, as forças são iguais. Pela 2ª Lei, a menor massa sofre a maior aceleração.",
      explicacaoErradas:
        "“o caminhão aplica força maior” e “o carro aplica força maior” contrariam a 3ª Lei. “as acelerações são iguais” ignora a diferença de massa. “as forças se anulam” esquece que elas agem em corpos diferentes.",
      pegadinha: "Achar que o corpo maior faz mais força.",
      conhecimento: "Forças de um par nunca se anulam, porque agem em corpos diferentes.",
    },
    {
      topico: "Leis de Newton",
      subassunto: "Força resultante",
      dificuldade: 4,
      raciocinio: "Calcule a resultante antes de dividir pela massa.",
      enunciado:
        "Um carro de 1.200 kg recebe 4.000 N do motor e sofre 1.000 N de resistências, na mesma direção. A aceleração é de",
      alternativas: ["3,3 m/s²", "4,2 m/s²", "0,4 m/s²", "0,25 m/s²", "2,5 m/s²"],
      correta: 4,
      explicacao: "Resultante: 4.000 − 1.000 = 3.000 N. Logo, 3.000 ÷ 1.200 = 2,5 m/s².",
      explicacaoErradas:
        "“3,3 m/s²” ignora as resistências. “4,2 m/s²” soma as forças. “0,4 m/s²” inverte a divisão. “0,25 m/s²” erra a casa decimal.",
      pegadinha: "Usar uma força isolada no lugar da resultante.",
      conhecimento: "A 2ª Lei usa sempre a força resultante.",
    },
    {
      topico: "Atrito",
      subassunto: "Frenagem",
      dificuldade: 5,
      raciocinio: "O atrito dá a desaceleração μ·g, e a massa se cancela.",
      enunciado:
        "Um carro a 72 km/h trava as rodas em pista plana com μ = 0,8 e g = 10 m/s². A distância até parar é de",
      alternativas: ["50 m", "20 m", "25 m", "324 m", "16 m"],
      correta: 2,
      explicacao: "a = 0,8 · 10 = 8 m/s². Com 20 m/s, ΔS = 400 ÷ 16 = 25 m.",
      explicacaoErradas:
        "“50 m” esquece o 2 de Torricelli. “20 m” usa a = 10 m/s², sem μ. “324 m” usa 72 sem converter. “16 m” multiplica μ pela velocidade.",
      pegadinha: "Procurar a massa, que não é dada porque se cancela.",
      conhecimento: "A distância de frenagem no atrito não depende da massa.",
    },
    {
      topico: "Resultante centrípeta",
      subassunto: "Curva plana",
      dificuldade: 5,
      raciocinio: "No limite, o atrito é a força centrípeta: v² = μ·g·R.",
      enunciado:
        "Em uma curva plana de raio 100 m, com μ = 0,4 e g = 10 m/s², a maior velocidade sem derrapar é de",
      alternativas: ["20 km/h", "114 km/h", "72 km/h", "144 km/h", "40 km/h"],
      correta: 2,
      explicacao: "v² = 0,4 · 10 · 100 = 400. Logo, v = 20 m/s, que são 72 km/h.",
      explicacaoErradas:
        "“20 km/h” não converte. “114 km/h” ignora μ. “144 km/h” usa v = μ·R. “40 km/h” usa μ·R sem converter.",
      pegadinha: "Parar em 20 e esquecer de converter.",
      conhecimento: "A massa também se cancela na curva.",
    },
    {
      topico: "Tração",
      subassunto: "Sistema de corpos",
      dificuldade: 5,
      raciocinio: "Ache a aceleração do conjunto e isole o reboque.",
      enunciado:
        "Uma viatura de 1.500 kg puxa um reboque de 500 kg com força total de 4.000 N, sem resistências. A tração no engate é de",
      alternativas: ["4.000 N", "3.000 N", "2.000 N", "1.000 N", "500 N"],
      correta: 3,
      explicacao: "a = 4.000 ÷ 2.000 = 2 m/s². No reboque: T = 500 · 2 = 1.000 N.",
      explicacaoErradas:
        "“4.000 N” usa a força total. “3.000 N” usa a massa da viatura. “2.000 N” repete a massa total. “500 N” repete a massa do reboque.",
      pegadinha: "Achar que o engate transmite toda a força.",
      conhecimento: "O engate só precisa acelerar o que vem atrás dele.",
    },
  ],
};

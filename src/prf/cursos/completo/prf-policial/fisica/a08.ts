import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-08",
  resumo: {
    ideia:
      "Quantidade de movimento mede o “embalo” de um corpo. Em sistema isolado, ela se conserva, mesmo que a energia se perca. São 18 blocos: impulso; impulso pelo gráfico F × t; quantidade de movimento; teorema do impulso; força média no impacto; air-bag, cinto e tempo de parada; sistema isolado; corpos que partem do repouso; colisões: conceito e fases; velocidade relativa e coeficiente de restituição; colisão elástica; colisão parcialmente elástica; colisão inelástica; pêndulo balístico; colisão em cruzamento e perícia; centro de massa; revisão de trabalho nas questões; leituras de prova.",
    itens: [
      {
        parte: "1. Impulso",
        termo: "Impulso",
        faz: "I = F·Δt. É uma grandeza vetorial.",
        pista: "Tem a mesma direção e o mesmo sentido da força, porque Δt é sempre positivo.",
      },
      {
        termo: "Ideia de impulso",
        faz: "Aparece sempre que uma força age durante um tempo sobre um corpo e muda a velocidade dele (valor, direção ou sentido).",
        pista: "Exemplos: taco batendo na bola, raquete, colisão entre veículos.",
      },
      {
        termo: "Unidade do impulso",
        faz: "N·s (newton vezes segundo). É equivalente a kg·m/s.",
      },
      {
        termo: "Exemplo de impulso",
        faz: "Força de 200 N agindo por 0,3 s: I = 200 · 0,3 = 60 N·s.",
      },
      {
        termo: "Queda livre tem impulso",
        faz: "O peso age durante a queda e muda a velocidade: I = m·g·t. Ex.: 2 kg caindo 1,5 s: I = 2 · 10 · 1,5 = 30 N·s.",
        pista: "“Na queda livre não ocorre impulso” é afirmação errada.",
      },
      {
        termo: "Impulso em curva",
        faz: "Num carro fazendo curva circular com velocidade constante em valor, a força resultante aponta para o centro; o impulso aponta para dentro da curva. Não é tangente à pista.",
      },
      {
        parte: "2. Impulso pelo gráfico F × t",
        termo: "Força variável",
        faz: "Quando a força muda com o tempo, o impulso é a área entre a linha e o eixo do tempo no gráfico força × tempo.",
      },
      {
        termo: "Área abaixo do eixo",
        faz: "Trecho com força negativa dá impulso no sentido contrário: subtrai-se da área de cima.",
      },
      {
        termo: "Exemplo de impacto",
        faz: "Força que sobe e desce como um triângulo, com pico de 400 N e duração de 0,05 s: I = 0,05 · 400 ÷ 2 = 10 N·s.",
      },
      {
        termo: "Área, não derivada",
        faz: "O impulso é a ÁREA do gráfico F × t. Dizer que é a “inclinação” ou a “derivada” da força é errado.",
      },
      {
        termo: "Força média",
        faz: "Num impacto rápido, a força muda muito; trabalha-se com a força média: a constante que daria o mesmo impulso no mesmo tempo.",
      },
      {
        parte: "3. Quantidade de movimento",
        termo: "Quantidade de movimento",
        faz: "Q = m·v. Também é vetorial.",
        pista: "Tem a mesma direção e o mesmo sentido da velocidade.",
      },
      {
        termo: "Momento linear",
        faz: "É outro nome para quantidade de movimento. Em prova aparecem os dois.",
        pista: "“Linear” não quer dizer escalar: Q continua sendo vetor.",
      },
      {
        termo: "Unidade de Q",
        faz: "kg·m/s (massa vezes velocidade). É igual à unidade do impulso: N·s = kg·m/s.",
      },
      {
        termo: "Exemplo de Q",
        faz: "Carro de 1.000 kg a 20 m/s: Q = 20.000 kg·m/s. Moto de 200 kg a 30 m/s: Q = 6.000 kg·m/s.",
      },
      {
        termo: "Q é vetor: some com sinal",
        faz: "Corpos em sentidos opostos: um Q positivo e o outro negativo. Dois carros iguais, de frente, com a mesma velocidade: Q total = 0 (e não 2·m·v).",
      },
      {
        termo: "Q e energia cinética",
        faz: "Ec = Q² ÷ (2·m). Ex.: Q = 20 kg·m/s e m = 4 kg: Ec = 400 ÷ 8 = 50 J.",
        pista: "Q dobrado: Ec 4 vezes maior.",
      },
      {
        termo: "Curva com velocidade constante",
        faz: "A Ec não muda (valor da velocidade igual), mas Q muda, porque a direção da velocidade muda.",
      },
      {
        parte: "4. Teorema do impulso",
        termo: "Teorema do impulso",
        faz: "O impulso da resultante é igual à variação de Q.",
        pista: "I = Q final − Q inicial (conta de vetores).",
      },
      {
        termo: "Ligação com a 2ª Lei",
        faz: "Sai de F = m·a: F·Δt = m·Δv. É uma forma mais geral da 2ª Lei de Newton (F = ΔQ ÷ Δt).",
      },
      {
        termo: "Impulso mede a variação",
        faz: "O impulso mede a VARIAÇÃO da quantidade de movimento, não a quantidade de movimento do corpo.",
      },
      {
        termo: "Bola rebatida",
        faz: "Quando a bola volta, as velocidades se somam na conta: 0,15 kg chegando a 20 m/s e voltando a 30 m/s: |ΔQ| = 0,15 · (20 + 30) = 7,5 N·s.",
      },
      {
        termo: "Mudança de direção a 90°",
        faz: "Velocidade que passa a ser perpendicular: ΔQ por Pitágoras. Ex.: 10 kg, de 3 m/s para 4 m/s a 90°: Q1 = 30, Q2 = 40, I = √(30² + 40²) = 50 N·s.",
      },
      {
        termo: "Impulso não multiplica pela massa",
        faz: "O impulso sobre o carro é igual à variação de Q do carro. Multiplicar essa variação pela massa de novo é erro.",
      },
      {
        parte: "5. Força média no impacto",
        termo: "Fórmula da força média",
        faz: "F média = ΔQ ÷ Δt = m·Δv ÷ Δt.",
      },
      {
        termo: "Exemplo do chute",
        faz: "Bola de 0,5 kg parada sai a 20 m/s após 0,04 s de contato: F = 0,5 · 20 ÷ 0,04 = 250 N.",
      },
      {
        termo: "Carro contra muro",
        faz: "1.200 kg a 20 m/s parando em 0,15 s: F = 24.000 ÷ 0,15 = 160.000 N.",
      },
      {
        termo: "Atropelamento",
        faz: "Pedestre de 75 kg parado é lançado a 8 m/s numa colisão de 0,02 s: ΔQ = 600 N·s; F = 600 ÷ 0,02 = 30.000 N.",
      },
      {
        termo: "Forças iguais, danos diferentes",
        faz: "Na colisão, as forças entre os dois corpos são ação e reação: mesmo valor. Os danos diferem por causa das massas e das estruturas, não por forças diferentes.",
        pista: "“O carro em movimento faz mais força que o bloco parado” é errado.",
      },
      {
        parte: "6. Air-bag, cinto e tempo de parada",
        termo: "Mesma variação de Q",
        faz: "Com ou sem air-bag, o motorista vai da mesma velocidade até zero: a variação de Q e o impulso são os mesmos.",
      },
      {
        termo: "Por que o air-bag protege",
        faz: "Aumenta o tempo de parada. Como F = ΔQ ÷ Δt, mais tempo dá força média menor.",
        pista: "“Mesmo impulso, então mesma força” é errado: o tempo muda.",
      },
      {
        termo: "Exemplo do air-bag",
        faz: "Pessoa de 70 kg a 15 m/s: ΔQ = 1.050 N·s. Parando em 0,01 s: 105.000 N. Parando em 0,1 s: 10.500 N, dez vezes menos.",
      },
      {
        termo: "Pela distância de parada",
        faz: "a = v² ÷ (2·d) e t = v ÷ a. Ex.: 15 m/s parando em 0,75 m: a = 225 ÷ 1,5 = 150 m/s² e t = 15 ÷ 150 = 0,1 s.",
      },
      {
        termo: "Motorista × veículo",
        faz: "A variação de Q do motorista não é igual à do veículo: massas, forças e tempos são diferentes.",
      },
      {
        termo: "Lataria que amassa",
        faz: "A estrutura do veículo que se deforma absorve energia e alonga o tempo do choque, diminuindo a força sobre os ocupantes.",
      },
      {
        parte: "7. Sistema isolado",
        termo: "Sistema isolado",
        faz: "Sem resultante externa, a soma de Q antes é igual à soma depois.",
        pista: "Isolado = sem forças externas ou com forças externas que se anulam.",
      },
      {
        termo: "Forças internas e externas",
        faz: "Internas: uma parte do sistema age na outra (empurrão, mola, choque). Externas: vêm de fora (peso, normal, atrito com o chão).",
      },
      {
        termo: "Peso anulado pela normal",
        faz: "No piso horizontal, o peso e a normal se cancelam: a resultante externa é zero e o sistema continua isolado.",
      },
      {
        termo: "Forças internas não mudam Q total",
        faz: "Elas trocam Q entre as partes (uma ganha o que a outra perde), mas a soma não muda.",
      },
      {
        termo: "Isolado em um eixo",
        faz: "Se a resultante externa é zero só ao longo de um eixo, a componente de Q nesse eixo se conserva.",
      },
      {
        termo: "Conservação",
        faz: "Q inicial = Q final (soma vetorial de todos os corpos do sistema), não a Q de um corpo só.",
      },
      {
        parte: "8. Corpos que partem do repouso",
        termo: "Começo parado",
        faz: "Se tudo começa parado, Q total = 0 antes e depois: os pedaços saem em sentidos opostos e m_A·v_A = m_B·v_B.",
        pista: "Velocidades inversamente proporcionais às massas. Vale para dois corpos que começam parados.",
      },
      {
        termo: "Patinadores se empurrando",
        faz: "60 kg e 40 kg parados se empurram; o de 40 kg sai a 3 m/s. O de 60 kg sai a 40 · 3 ÷ 60 = 2 m/s, no sentido oposto.",
      },
      {
        termo: "Recuo da arma",
        faz: "Arma de 4 kg dispara projétil de 20 g a 400 m/s: recuo = 0,02 · 400 ÷ 4 = 2 m/s, para trás.",
      },
      {
        termo: "Mola entre blocos",
        faz: "Dois blocos presos por um fio com mola comprimida entre eles: cortado o fio, saem em sentidos opostos com m1·v1 = m2·v2.",
      },
      {
        termo: "Explosão em três partes",
        faz: "Corpo parado que explode em três e uma parte fica parada: as outras duas saem na mesma direção, em sentidos opostos.",
      },
      {
        termo: "Pessoa andando no barco",
        faz: "Pessoa e barco parados num lago sem atrito: quando a pessoa anda para a frente, o barco vai para trás.",
        pista: "“O barco anda no mesmo sentido da pessoa” é errado.",
      },
      {
        termo: "Quanto o barco anda",
        faz: "d barco = L · m pessoa ÷ (m pessoa + m barco). Ex.: pessoa de 80 kg, barco de 120 kg e 5 m: o barco recua 5 · 80 ÷ 200 = 2 m; a pessoa anda 3 m em relação à água.",
      },
      {
        termo: "Barco sem atrito",
        faz: "Sem atrito com a água, conservam-se a quantidade de movimento e a energia mecânica.",
      },
      {
        parte: "9. Colisões: conceito e fases",
        termo: "Colisão mecânica",
        faz: "Contato entre dois corpos que dura um tempo muito curto.",
      },
      {
        termo: "Fase de deformação",
        faz: "Os corpos se amassam: energia cinética vira energia potencial (de deformação).",
      },
      {
        termo: "Fase de restituição",
        faz: "Os corpos voltam (total ou parcialmente) à forma: a energia potencial volta a ser cinética.",
        pista: "Bola de basquete no chão: duas fases claras. Carro contra muro: quase não há restituição.",
      },
      {
        termo: "Colisão é sistema isolado",
        faz: "O choque é tão rápido que as forças externas não chegam a mudar Q; só agem as forças internas (enormes). Por isso Q se conserva em toda colisão.",
      },
      {
        termo: "Energia total sempre se conserva",
        faz: "Em qualquer colisão, a energia TOTAL se conserva (vira calor, som, deformação). O que pode se perder é a energia mecânica (cinética).",
        pista: "“Nada se conserva num choque forte” é errado: Q e a energia total se conservam.",
      },
      {
        parte: "10. Velocidade relativa e coeficiente de restituição",
        termo: "Velocidade relativa, sentidos opostos",
        faz: "Somam-se os módulos. Ex.: 20 m/s e 15 m/s, um contra o outro: 35 m/s.",
        pista: "Na colisão frontal, a velocidade relativa NÃO é a diferença.",
      },
      {
        termo: "Velocidade relativa, mesmo sentido",
        faz: "Subtrai-se a menor da maior. Ex.: 25 m/s alcançando 15 m/s: 10 m/s.",
      },
      {
        termo: "Coeficiente de restituição",
        faz: "e = velocidade relativa depois ÷ velocidade relativa antes.",
        pista: "Depois = de afastamento; antes = de aproximação. Usam-se os módulos.",
      },
      {
        termo: "e não tem unidade",
        faz: "É uma razão entre velocidades: número puro, entre 0 e 1.",
      },
      {
        termo: "Exemplo de e",
        faz: "Aproximam-se a 12 m/s relativos e se afastam a 3 m/s: e = 3 ÷ 12 = 0,25.",
      },
      {
        termo: "Bola quicando no chão",
        faz: "e = v depois ÷ v antes = √(altura depois ÷ altura antes). Ex.: cai de 2 m e sobe 0,5 m: e = √0,25 = 0,5.",
        pista: "Como há raiz, subir uma altura 50% maior não exige e 50% maior.",
      },
      {
        parte: "11. Colisão elástica",
        termo: "Elástica",
        faz: "e = 1. A energia cinética se conserva.",
        pista: "Velocidade relativa de afastamento = de aproximação.",
      },
      {
        termo: "O que se conserva na elástica",
        faz: "Quantidade de movimento (como em toda colisão) e energia cinética.",
      },
      {
        termo: "Só na teoria",
        faz: "Colisão perfeitamente elástica não existe na prática: sempre se perde alguma energia (atrito, som, calor).",
        pista: "Desprezar só o som não torna elástica a batida de um carro no muro.",
      },
      {
        termo: "Massas iguais trocam velocidades",
        faz: "Choque elástico e frontal entre massas iguais, uma parada: a que vinha para, e a parada sai com a velocidade da outra.",
      },
      {
        termo: "Esfera, bloco e mola",
        faz: "Esfera desce rampa sem atrito (v = √(2gh)), bate elástica num bloco igual parado e para; o bloco comprime a mola tanto quanto a esfera comprimiria. Sem perdas, tudo volta e a esfera sobe à altura inicial.",
      },
      {
        termo: "Mola na compressão máxima",
        faz: "Força da mola = k·x (Lei de Hooke) e energia guardada = k·x²/2.",
      },
      {
        parte: "12. Colisão parcialmente elástica",
        termo: "Parcialmente elástica",
        faz: "e entre 0 e 1. Parte da energia cinética se perde.",
      },
      {
        termo: "O que se conserva na parcial",
        faz: "Só a quantidade de movimento. A Ec final é menor que a inicial.",
      },
      {
        termo: "Afastamento menor",
        faz: "Os corpos se separam, mas a velocidade relativa de afastamento é menor que a de aproximação.",
      },
      {
        termo: "Exemplo de colisão parcial",
        faz: "A (4 kg) a 9 m/s alcança B (5 kg) a 3 m/s; depois A vai a 4 m/s e B a 7 m/s. Q: 36 + 15 = 16 + 35 = 51. e = (7 − 4) ÷ (9 − 3) = 0,5. Ec cai de 184,5 J para 154,5 J.",
      },
      {
        termo: "Onde vai a energia perdida",
        faz: "Calor, som, deformação dos corpos e atrito.",
      },
      {
        termo: "Existe na prática",
        faz: "É o caso comum de corpos que batem e se separam (bola, para-choque que volta um pouco).",
      },
      {
        parte: "13. Colisão inelástica",
        termo: "Inelástica",
        faz: "e = 0. Os corpos seguem juntos, com a maior perda de energia.",
        pista: "Também chamada de perfeitamente (ou totalmente) inelástica: “bate e gruda”.",
      },
      {
        termo: "O que se conserva na inelástica",
        faz: "Só a quantidade de movimento. A energia cinética não se conserva.",
        pista: "“Na inelástica, nem Ec nem Q se conservam” é errado: Q se conserva.",
      },
      {
        termo: "Velocidade comum",
        faz: "m1·v1 + m2·v2 = (m1 + m2)·v. Depois do choque os dois têm a mesma velocidade.",
      },
      {
        termo: "Batida traseira",
        faz: "Carro de 1.500 kg a 25 m/s bate num de 1.000 kg parado e seguem juntos: v = 37.500 ÷ 2.500 = 15 m/s = 54 km/h.",
        pista: "A Ec cai de 468.750 J para 281.250 J: perda de 40%.",
      },
      {
        termo: "Massas iguais, uma parada",
        faz: "Se grudam: a velocidade cai pela metade e metade da Ec se perde.",
      },
      {
        termo: "Batida de frente",
        faz: "Usar sinais: 3 kg a 6 m/s para a direita e 1 kg a 2 m/s para a esquerda grudam: Q = 18 − 2 = 16, v = 16 ÷ 4 = 4 m/s. Ec final = 32 J (antes, 56 J).",
      },
      {
        termo: "Dois carros iguais de frente",
        faz: "Mesma massa e mesma velocidade, um contra o outro: Q total = 0, então param juntos e toda a Ec (m·v², somando os dois) é dissipada.",
      },
      {
        termo: "Frontal em que os dois param",
        faz: "Q total era zero: m_A·v_A = m_B·v_B. Ex.: 800 kg a 45 km/h e 1.200 kg: o segundo vinha a 800 · 45 ÷ 1.200 = 30 km/h.",
      },
      {
        termo: "Energia que não volta",
        faz: "Na inelástica, a energia dissipada (calor, som, deformação) não volta a ser movimento.",
      },
      {
        termo: "Mais comum entre veículos",
        faz: "Batidas em que os veículos ficam presos e seguem juntos são o caso típico de colisão inelástica.",
      },
      {
        parte: "14. Pêndulo balístico",
        termo: "O que é o pêndulo balístico",
        faz: "Bloco pendurado por fio que recebe um projétil, que fica preso nele. Pela altura que o bloco sobe, calcula-se a velocidade do projétil.",
      },
      {
        termo: "Duas etapas",
        faz: "1) Choque: conserva Q (colisão inelástica). 2) Subida: conserva a energia mecânica do conjunto (sem atrito).",
      },
      {
        termo: "Fórmulas do pêndulo",
        faz: "V conjunto = √(2·g·h) e v projétil = (m + M) ÷ m × √(2·g·h).",
        pista: "A velocidade do projétil cresce com a RAIZ da altura, não em linha reta com h.",
      },
      {
        termo: "Exemplo do pêndulo",
        faz: "Projétil de 20 g, bloco de 3,98 kg (total 4 kg), sobe 45 cm: V = √(2 · 10 · 0,45) = 3 m/s; v = 4 ÷ 0,02 · 3 = 600 m/s.",
      },
      {
        termo: "Energia que sobra",
        faz: "Só a fração m ÷ (m + M) da Ec do projétil vai para o pêndulo. No exemplo, 0,02 ÷ 4 = 0,5%; o resto vira calor e deformação.",
      },
      {
        termo: "Q só no choque",
        faz: "Depois do choque, peso e tração agem no conjunto: Q não se conserva na subida; quem se conserva é a energia mecânica.",
      },
      {
        termo: "No ponto mais alto",
        faz: "O conjunto para por um instante: energia mecânica = só energia potencial gravitacional.",
      },
      {
        termo: "Período não depende da massa",
        faz: "O período de oscilação de um pêndulo simples depende só do comprimento do fio e da gravidade.",
      },
      {
        termo: "Projétil, bloco e mola",
        faz: "Projétil se aloja num bloco preso a uma mola, sem atrito: a energia elástica máxima é igual à Ec do conjunto logo após o choque, menor que a Ec do projétil antes.",
      },
      {
        termo: "Problema em etapas",
        faz: "Rampa (conservação de energia) → choque (conservação de Q) → trecho com atrito (Torricelli ou trabalho do atrito). Resolva uma etapa por vez.",
      },
      {
        parte: "15. Colisão em cruzamento e perícia",
        termo: "Colisão em duas direções",
        faz: "Veículos em ruas perpendiculares: Q se conserva em cada eixo separado (leste-oeste e norte-sul).",
      },
      {
        termo: "Somando por Pitágoras",
        faz: "Q total depois = √(Qx² + Qy²) = (m1 + m2) · v conjunto.",
      },
      {
        termo: "Exemplo de cruzamento",
        faz: "1.000 kg a 20 m/s para leste e 2.000 kg a 10 m/s para norte grudam: Qx = Qy = 20.000; Q ≈ 28.300; v ≈ 28.300 ÷ 3.000 ≈ 9,4 m/s, a 45° (nordeste).",
      },
      {
        termo: "Caminho inverso da perícia",
        faz: "Conhecendo a velocidade e o ângulo do conjunto depois do choque: Qx = M·v·cos θ e Qy = M·v·sen θ. Daí sai a velocidade de cada veículo antes.",
      },
      {
        termo: "Conferir a versão do motorista",
        faz: "Se a conta der velocidade acima do limite da via, a afirmação de que andava dentro do limite é falsa.",
      },
      {
        termo: "Soma vetorial constante",
        faz: "Num choque entre veículos, a soma VETORIAL das quantidades de movimento antes é igual à soma depois.",
      },
      {
        parte: "16. Centro de massa",
        termo: "Centro de massa",
        faz: "É a média das posições, com peso dado pelas massas.",
        pista: "Ponto onde se pode imaginar toda a massa do sistema concentrada.",
      },
      {
        termo: "Fórmula do centro de massa",
        faz: "X cm = (m1·x1 + m2·x2) ÷ (m1 + m2).",
      },
      {
        termo: "Perto da massa maior",
        faz: "O centro de massa fica mais perto do corpo mais pesado. Ex.: 3 kg em x = 0 e 1 kg em x = 4 m: X cm = 4 ÷ 4 = 1 m.",
      },
      {
        termo: "Massas iguais",
        faz: "Vira média simples das posições. Ex.: três pessoas iguais em 0, 3 m e 6 m: X cm = 3 m.",
      },
      {
        termo: "Velocidade do centro de massa",
        faz: "V cm = (m1·v1 + m2·v2) ÷ (m1 + m2). Logo, Q total = massa total × V cm.",
      },
      {
        termo: "CM em sistema isolado",
        faz: "Sem força externa, V cm é constante. Se o sistema começa parado, o centro de massa continua parado.",
        pista: "Só uma força externa muda o movimento do centro de massa.",
      },
      {
        termo: "CM numa colisão",
        faz: "O centro de massa só fica parado se a Q total for zero. Se não, segue com velocidade constante.",
        pista: "“Na colisão o CM sempre fica em repouso” é errado.",
      },
      {
        termo: "CM numa explosão",
        faz: "Corpo de 5M parado explode em 2M e 3M. O de 3M para a 4 km: o de 2M está a 3M · 4 ÷ 2M = 6 km do outro lado; separados 10 km.",
      },
      {
        termo: "Centro de gravidade",
        faz: "Ponto onde age o peso. Com gravidade uniforme (igual em todo o corpo), coincide com o centro de massa.",
      },
      {
        parte: "17. Revisão de trabalho nas questões",
        termo: "Estrada em zigue-zague na serra",
        faz: "Subir pela rampa suave ou em linha reta dá o mesmo trabalho do peso (mesmo desnível). A rampa suave pede menos força, num caminho mais longo.",
      },
      {
        termo: "Cabo de guerra parado",
        faz: "Se ninguém se desloca, nenhum grupo realiza trabalho naquele instante.",
      },
      {
        termo: "Esteira de caixas",
        faz: "Potência = número de caixas × peso × altura ÷ tempo. Ex.: 20 caixas de 150 N subindo 4 m por minuto: 20 · 150 · 4 ÷ 60 = 200 W.",
      },
      {
        termo: "Calor não é energia mecânica",
        faz: "Trabalho pode virar calor (pelo atrito), mas calor é energia térmica, não energia mecânica.",
      },
      {
        termo: "Equivalente mecânico do calor",
        faz: "Taxa de troca entre caloria e joule: 1 cal ≈ 4,2 J.",
      },
      {
        termo: "Torque e trabalho",
        faz: "Têm a mesma unidade, N·m, mas são grandezas diferentes: torque é vetor; trabalho é escalar (e se dá em joule).",
      },
      {
        termo: "Caminho fechado",
        faz: "Força conservativa (peso, elástica, elétrica) num caminho que volta ao ponto de partida: trabalho zero.",
      },
      {
        termo: "Mesma força, mesma distância",
        faz: "Massas diferentes partindo do repouso: mesmo trabalho e mesma Ec final. A de massa maior fica mais lenta, mas com Q maior (Q = √(2·m·Ec)).",
      },
      {
        termo: "Mesma força, mesmo tempo",
        faz: "Mesmo impulso, logo mesma Q final. A de massa maior fica com Ec menor.",
      },
      {
        termo: "Pedra freada pelo ar",
        faz: "Lançada e voltando ao mesmo ponto mais lenta: energia dissipada = perda de Ec. Ex.: 0,4 kg sai a 15 m/s e volta a 10 m/s: 0,2 · (225 − 100) = 25 J.",
      },
      {
        termo: "Giro com atrito na mesa",
        faz: "Corpo preso a uma haste girando sobre mesa com atrito: a velocidade cai, a aceleração centrípeta (v² ÷ R) não é constante e o movimento é circular retardado.",
      },
      {
        parte: "18. Leituras de prova",
        termo: "Afirmações erradas comuns",
        faz: "“Na queda livre não há impulso”; “Q é escalar”; “o impulso mede a Q do corpo”; “o air-bag diminui a variação de Q”; “na inelástica, Q não se conserva”; “com deformação há conservação de energia mecânica”; “a velocidade da bala varia linearmente com h”.",
      },
      {
        termo: "Afirmações certas comuns",
        faz: "“Q se conserva em toda colisão”; “a energia total sempre se conserva”; “o air-bag aumenta o tempo e reduz a força média”; “a pessoa anda para a frente e o barco para trás”; “a soma das Q antes e depois do choque é a mesma”.",
      },
      {
        termo: "Energia mecânica só na elástica",
        faz: "Energia mecânica (cinética) só se conserva no choque perfeitamente elástico. Energia total: sempre.",
      },
      {
        termo: "Velocidade frontal",
        faz: "Na batida de frente, a velocidade relativa antes do choque é a SOMA dos módulos.",
      },
    ],
    cuidado:
      "Colisão conserva a quantidade de movimento, mas não necessariamente a energia cinética. Q é vetor: sentidos opostos se subtraem. O air-bag não muda o impulso nem a variação de Q; aumenta o tempo e, por isso, reduz a força média.",
  },
  questoes: [
    {
      topico: "Impulso",
      subassunto: "Airbag",
      dificuldade: 5,
      raciocinio: "Mesma variação de Q com mais tempo: força menor.",
      enunciado: "O airbag reduz lesões porque, durante a parada do corpo,",
      alternativas: [
        "aumenta o tempo de parada e, assim, reduz a força média sobre o corpo",
        "reduz a variação da quantidade de movimento sofrida pelo corpo na batida",
        "reduz a massa do corpo que está em contato com a bolsa inflada",
        "elimina o impulso, pois a bolsa absorve toda a força da colisão",
        "aumenta a velocidade final do corpo depois do fim da colisão",
      ],
      correta: 0,
      explicacao: "A variação de Q é a mesma. Como F·Δt é fixo, mais tempo significa menos força.",
      explicacaoErradas:
        "“reduz a variação” erra: o corpo para do mesmo jeito. “reduz a massa” não tem sentido físico. “elimina o impulso” é impossível, pois o corpo para. “aumenta a velocidade final” contraria a parada.",
      pegadinha: "Achar que o airbag muda a variação de Q.",
      conhecimento: "A zona de deformação do carro funciona pelo mesmo princípio.",
    },
    {
      topico: "Impulso",
      subassunto: "Força média",
      dificuldade: 4,
      raciocinio: "F = ΔQ ÷ Δt.",
      enunciado: "Um carro de 1.000 kg a 20 m/s para em 0,1 s ao bater em um muro. A força média sobre ele é de",
      alternativas: ["200.000 N", "2.000 N", "2.000.000 N", "100.000 N", "20.000 N"],
      correta: 0,
      explicacao: "ΔQ = 1.000 · 20 = 20.000 kg·m/s. Logo, 20.000 ÷ 0,1 = 200.000 N.",
      explicacaoErradas:
        "“20.000 N” não divide pelo tempo. “2.000 N” multiplica por 0,1. “2.000.000 N” divide a energia cinética pelo tempo. “100.000 N” usa metade do resultado.",
      pegadinha: "Multiplicar por 0,1 em vez de dividir.",
      conhecimento: "Dividir por 0,1 é multiplicar por 10.",
    },
    {
      topico: "Colisões",
      subassunto: "Corpos unidos",
      dificuldade: 5,
      raciocinio: "Conserve Q e depois compare a energia cinética.",
      enunciado:
        "Um carro de 1.000 kg a 20 m/s bate em um veículo de 3.000 kg parado, e eles seguem unidos. A velocidade depois da colisão e a energia cinética perdida são",
      alternativas: ["5 m/s e 0 kJ", "6,7 m/s e 150 kJ", "10 m/s e 50 kJ", "5 m/s e 150 kJ", "20 m/s e 0 kJ"],
      correta: 3,
      explicacao:
        "Q: 20.000 ÷ 4.000 = 5 m/s. Energia antes: 200 kJ. Depois: 4.000 · 25 ÷ 2 = 50 kJ. Perda: 150 kJ.",
      explicacaoErradas:
        "“5 m/s e 0 kJ” supõe colisão elástica. “6,7 m/s e 150 kJ” divide por 3.000. “10 m/s e 50 kJ” divide por 2.000. “20 m/s e 0 kJ” ignora a massa parada.",
      pegadinha: "Achar que a energia cinética também se conserva.",
      conhecimento: "A energia perdida vai para deformação e calor.",
    },
    {
      topico: "Colisões",
      subassunto: "Coeficiente de restituição",
      dificuldade: 5,
      raciocinio: "Velocidade relativa depois dividida pela de antes.",
      enunciado:
        "Em uma colisão frontal, a velocidade relativa entre dois corpos é de 10 m/s antes e 4 m/s depois. A colisão é",
      alternativas: [
        "elástica, com e = 0,4",
        "inelástica, com e = 0,4",
        "parcialmente elástica, com e = 2,5",
        "parcialmente elástica, com e = 0,4",
        "elástica, com e = 1, pois nada se perdeu no choque",
      ],
      correta: 3,
      explicacao: "e = 4 ÷ 10 = 0,4, que fica entre 0 e 1.",
      explicacaoErradas:
        "“elástica, com e = 0,4” erra a classificação, pois elástica é e = 1. “inelástica” exige e = 0. “com e = 2,5” inverte a divisão. “elástica, com e = 1” ignora a perda de velocidade relativa.",
      pegadinha: "Inverter a razão e obter e maior que 1.",
      conhecimento: "Em colisão comum, e fica entre 0 e 1.",
    },
    {
      topico: "Sistema isolado",
      subassunto: "Recuo",
      dificuldade: 5,
      raciocinio: "Q começa em zero. Converta a massa do projétil para kg.",
      enunciado: "Um fuzil de 4 kg dispara um projétil de 10 g a 800 m/s. A velocidade de recuo do fuzil é de",
      alternativas: ["8 m/s", "2 m/s", "200 m/s", "2.000 m/s", "0,5 m/s"],
      correta: 1,
      explicacao: "Q do projétil: 0,01 · 800 = 8 kg·m/s. Logo, v = 8 ÷ 4 = 2 m/s.",
      explicacaoErradas:
        "“8 m/s” para na quantidade de movimento. “200 m/s” divide 800 por 4. “2.000 m/s” usa 10 no lugar de 0,01 kg. “0,5 m/s” inverte a divisão.",
      pegadinha: "Usar a massa em gramas.",
      conhecimento: "O conjunto parte do repouso, então a soma de Q é zero.",
    },
    {
      topico: "Centro de massa",
      subassunto: "Posição",
      dificuldade: 4,
      raciocinio: "Faça a média com peso das massas.",
      enunciado: "Duas massas, de 2 kg em x = 0 e de 6 kg em x = 8 m, estão em uma reta. O centro de massa está em",
      alternativas: ["x = 4 m", "x = 2 m", "x = 6 m", "x = 8 m", "x = 24 m"],
      correta: 2,
      explicacao: "(2 · 0 + 6 · 8) ÷ 8 = 48 ÷ 8 = 6 m.",
      explicacaoErradas:
        "“x = 4 m” é o ponto médio. “x = 2 m” mede a partir da outra massa. “x = 8 m” repete a posição da massa maior. “x = 24 m” divide 48 por 2.",
      pegadinha: "Usar o ponto médio com massas diferentes.",
      conhecimento: "O centro de massa fica mais perto da massa maior.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-07",
  resumo: {
    ideia:
      "Trabalho é a energia transferida por uma força. Potência mede a rapidez dessa transferência. Sem atrito, a energia mecânica se conserva. São 18 blocos: trabalho: o que é e unidades; sinal do trabalho e ângulo; quando o trabalho é nulo; força variável: gráfico F × d; trabalho do peso; trabalho da mola e do atrito; teorema da energia cinética; frenagem, cinto e perícia; potência média e unidades; potência instantânea e força nas rodas; rendimento; energia cinética; energia potencial; conservação e forças conservativas; usando a conservação; sistema dissipativo e descidas longas; looping, pêndulo e movimento circular vertical; leituras de prova.",
    itens: [
      {
        parte: "1. Trabalho: o que é e unidades",
        termo: "Trabalho",
        faz: "τ = F·d·cos θ. Força perpendicular ao deslocamento não realiza trabalho.",
        pista: "θ é o ângulo entre a força e o deslocamento. Só a parte da força que aponta na direção do movimento trabalha.",
      },
      {
        termo: "Ideia de trabalho",
        faz: "Medida da energia que uma força passa para um corpo (ou tira dele) enquanto o corpo se desloca.",
        pista: "Sem deslocamento não há trabalho, por maior que seja a força.",
      },
      {
        termo: "Trabalho é escalar",
        faz: "Tem só valor e sinal (+ ou −). Não tem direção nem sentido.",
      },
      {
        termo: "Joule",
        faz: "Unidade de trabalho e de energia no SI: 1 J = 1 N·m (força de 1 N empurrando por 1 m).",
      },
      {
        termo: "Erg",
        faz: "Unidade do sistema CGS (dina × centímetro). 1 J = 10⁷ erg.",
        pista: "Se a questão der massa em gramas e distância em centímetros, o resultado sai em erg.",
      },
      {
        termo: "Exemplo de cálculo",
        faz: "Força de 50 N puxando a 60° do chão por 4 m: τ = 50 · 4 · cos 60° = 50 · 4 · 0,5 = 100 J.",
      },
      {
        termo: "Componente que trabalha",
        faz: "Força inclinada: só a parte paralela ao deslocamento (F·cos θ) realiza trabalho. A parte vertical, num movimento horizontal, não trabalha.",
      },
      {
        termo: "Origem nas leis de Newton",
        faz: "Trabalho e energia saem das leis de Newton: são outra forma de olhar para a ação das forças.",
        pista: "Dizer que trabalho e energia “não podem ser tirados das leis de Newton” é errado.",
      },
      {
        parte: "2. Sinal do trabalho e ângulo",
        termo: "θ = 0°",
        faz: "Força no mesmo sentido do movimento: cos 0° = 1, τ = F·d (máximo e positivo).",
      },
      {
        termo: "θ = 180°",
        faz: "Força contra o movimento: cos 180° = −1, τ = −F·d.",
        pista: "É o caso típico do atrito e da força de freio.",
      },
      {
        termo: "θ = 90°",
        faz: "Força perpendicular ao movimento: cos 90° = 0, τ = 0.",
      },
      {
        termo: "Trabalho motor",
        faz: "Positivo (ângulo agudo, de 0° até menos de 90°). A força ajuda o movimento e dá energia ao corpo.",
      },
      {
        termo: "Trabalho resistente",
        faz: "Negativo (ângulo obtuso, de mais de 90° até 180°). A força atrapalha o movimento e tira energia do corpo.",
      },
      {
        termo: "Sinal não é direção",
        faz: "O sinal do trabalho diz se a força dá ou tira energia; não diz para onde a força aponta.",
      },
      {
        parte: "3. Quando o trabalho é nulo",
        termo: "Três casos de trabalho nulo",
        faz: "1) a força é zero; 2) o corpo não se desloca; 3) a força é perpendicular ao deslocamento.",
      },
      {
        termo: "Segurar sem mover",
        faz: "Segurar uma caixa parada no alto cansa, mas não realiza trabalho mecânico: não há deslocamento.",
        pista: "“Sempre que se faz força há trabalho” é afirmação errada.",
      },
      {
        termo: "Carregar na horizontal",
        faz: "Levar um peso andando em linha reta e horizontal: o peso é vertical e o movimento é horizontal, então o trabalho do peso é zero.",
      },
      {
        termo: "Normal",
        faz: "Num piso parado, a normal é perpendicular ao deslocamento e não realiza trabalho.",
      },
      {
        termo: "Força centrípeta",
        faz: "Aponta para o centro da curva, sempre perpendicular à velocidade: trabalho zero. Numa volta completa também dá zero.",
      },
      {
        termo: "Órbita circular",
        faz: "A gravidade sobre um satélite em órbita circular é perpendicular ao movimento: não realiza trabalho, por mais números que a questão dê.",
      },
      {
        termo: "Mesma altura",
        faz: "Corpo que se desloca sem mudar de altura (ex.: balão andando na horizontal): o peso não realiza trabalho.",
      },
      {
        termo: "Resultante nula",
        faz: "Se a força resultante é zero, o trabalho total também é zero, mesmo que cada força, sozinha, trabalhe.",
      },
      {
        parte: "4. Força variável: gráfico F × d",
        termo: "Área do gráfico",
        faz: "Quando a força muda ao longo do caminho, o trabalho é a área entre a linha e o eixo da posição no gráfico força × deslocamento.",
      },
      {
        termo: "Área abaixo do eixo",
        faz: "Trecho com força negativa (abaixo do eixo) dá trabalho negativo. Somam-se as áreas com o sinal.",
      },
      {
        termo: "Exemplo com triângulo",
        faz: "Força que cresce em linha reta de 0 a 30 N ao longo de 6 m: área = 6 · 30 ÷ 2 = 90 J.",
      },
      {
        termo: "Exemplo com trapézio",
        faz: "Força que vai de 10 N a 30 N em 4 m: área = (10 + 30) · 4 ÷ 2 = 80 J.",
      },
      {
        termo: "F·d só com força constante",
        faz: "A fórmula τ = F·d·cos θ só vale para força constante. Força variável pede a área (ou a fórmula própria, como a da mola).",
      },
      {
        parte: "5. Trabalho do peso",
        termo: "Fórmula do trabalho do peso",
        faz: "τ = ± m·g·H, em que H é o desnível (diferença de altura) entre o começo e o fim.",
      },
      {
        termo: "Descendo",
        faz: "Corpo que desce: o peso ajuda, trabalho positivo (+ m·g·H).",
      },
      {
        termo: "Subindo",
        faz: "Corpo que sobe: o peso atrapalha, trabalho negativo (− m·g·H).",
      },
      {
        termo: "Não depende da trajetória",
        faz: "Escada, rampa, zigue-zague ou queda reta: o trabalho do peso só depende do desnível H.",
        pista: "Por isso o peso é uma força conservativa.",
      },
      {
        termo: "Na rampa",
        faz: "Descendo d metros numa rampa de inclinação θ, o desnível é H = d·sen θ. Logo τ = m·g·d·sen θ.",
      },
      {
        termo: "Exemplo do peso",
        faz: "Caixa de 3 kg erguida 2 m (g = 10): τ do peso = − 3 · 10 · 2 = − 60 J. Quem ergue faz pelo menos + 60 J.",
      },
      {
        termo: "Massas diferentes",
        faz: "Mesmo desnível, massa dobrada: trabalho do peso dobrado. A razão entre os trabalhos é a razão entre as massas.",
      },
      {
        termo: "Corpo pequeno, conta pequena",
        faz: "Massa em gramas vira quilograma antes da conta: projétil de 8 g que cai 2 m recebe do peso τ = 0,008 · 10 · 2 = 0,16 J.",
      },
      {
        parte: "6. Trabalho da mola e do atrito",
        termo: "Trabalho da força elástica",
        faz: "τ = k·x²/2, em que x é a deformação da mola (quanto ela foi esticada ou comprimida).",
        pista: "Sai da área do triângulo no gráfico F × x. Não usar F·d: a força da mola muda a cada ponto.",
      },
      {
        termo: "Sinal do trabalho da mola",
        faz: "Mola voltando ao tamanho natural: trabalho positivo (dá energia ao corpo). Mola sendo deformada: trabalho da força elástica negativo.",
      },
      {
        termo: "Exemplo da mola",
        faz: "k = 400 N/m comprimida 10 cm (0,1 m): τ = 400 · 0,1² ÷ 2 = 400 · 0,01 ÷ 2 = 2 J.",
        pista: "Sempre passar cm para metro antes de elevar ao quadrado.",
      },
      {
        termo: "Trabalho do atrito no plano",
        faz: "No piso horizontal: τ = − μ·m·g·d. É negativo enquanto o atrito freia o corpo.",
      },
      {
        termo: "Exemplo do atrito",
        faz: "Caixa de 50 kg arrastada 10 m com μ = 0,3: τ = − 0,3 · 50 · 10 · 10 = − 1.500 J.",
      },
      {
        termo: "Atrito depende da trajetória",
        faz: "Caminho mais longo, mais trabalho do atrito. Por isso o atrito não é conservativo.",
      },
      {
        termo: "Atrito na rampa",
        faz: "Na rampa, a normal é m·g·cos θ e o atrito é μ·m·g·cos θ. Dobrar a massa dobra o atrito.",
      },
      {
        parte: "7. Teorema da energia cinética",
        termo: "Teorema da energia cinética",
        faz: "O trabalho da resultante é igual à variação da energia cinética.",
        pista: "τ total = Ec final − Ec inicial.",
      },
      {
        termo: "Trabalho total",
        faz: "É a soma dos trabalhos de todas as forças (peso, normal, atrito, motor…), cada um com o seu sinal.",
      },
      {
        termo: "Trabalho total positivo",
        faz: "A energia cinética aumenta: o corpo ganha velocidade.",
      },
      {
        termo: "Trabalho total negativo",
        faz: "A energia cinética diminui: o corpo perde velocidade.",
      },
      {
        termo: "Velocidade constante",
        faz: "A Ec não muda, então o trabalho total é zero. O que umas forças dão de energia, outras tiram.",
      },
      {
        termo: "Elevador de oficina",
        faz: "Carro descendo num elevador automotivo com velocidade constante: o peso faz trabalho positivo, a normal faz negativo, de mesmo valor; total zero.",
      },
      {
        termo: "Carro na rampa com freio",
        faz: "Carro de 800 kg desce 6 m de altura com velocidade constante: τ do peso = + 48.000 J, então o atrito do freio faz − 48.000 J (a normal não trabalha).",
      },
      {
        termo: "Corpos ligados acelerando",
        faz: "Bloco puxado por fio sobre piso com atrito e ganhando velocidade: o trabalho da tração é maior que o do atrito; a diferença vira energia cinética.",
      },
      {
        termo: "Salto vertical",
        faz: "Na impulsão, o trabalho dos músculos é igual ao ganho de energia cinética mais a energia gasta para subir o centro de massa. Depois, no ar, só o peso trabalha.",
      },
      {
        parte: "8. Frenagem, cinto e perícia",
        termo: "Frenagem até parar",
        faz: "Para o veículo parar, o trabalho do atrito (em módulo) é igual à energia cinética que ele tinha.",
      },
      {
        termo: "Fórmula da frenagem",
        faz: "μ·m·g·d = m·v²/2, logo d = v² ÷ (2·μ·g). A massa se cancela.",
      },
      {
        termo: "Distância e velocidade",
        faz: "Velocidade 2 vezes maior: distância de frenagem 4 vezes maior.",
      },
      {
        termo: "Exemplo de marca de pneu",
        faz: "Marca de 30 m com μ = 0,6: v₀² = 2 · 0,6 · 10 · 30 = 360, v₀ ≈ 19 m/s ≈ 68 km/h.",
      },
      {
        termo: "Perícia com impacto",
        faz: "Se o veículo ainda bate a uma velocidade v, a velocidade antes de frear sai de v₀² = v² + 2·μ·g·d.",
        pista: "Ex.: bate a 10 m/s depois de 15 m de marca com μ = 0,5: v₀² = 100 + 150 = 250, v₀ ≈ 15,8 m/s ≈ 57 km/h.",
      },
      {
        termo: "Força média do cinto",
        faz: "F = m·v² ÷ (2·d), em que d é a distância em que o corpo para. Mais distância de parada (cinto que estica, air-bag) dá menos força.",
      },
      {
        termo: "Exemplo do cinto",
        faz: "Pessoa de 60 kg a 15 m/s parando em 0,5 m: F = 60 · 225 ÷ 1 = 13.500 N, mais de 20 vezes o peso dela.",
      },
      {
        termo: "Para onde vai a energia",
        faz: "Na freada, a energia cinética vira principalmente calor (pneus, pastilhas, asfalto) e um pouco de som.",
      },
      {
        parte: "9. Potência média e unidades",
        termo: "Potência",
        faz: "P = τ ÷ Δt = F·v. A unidade é o watt.",
        pista: "Potência é a rapidez com que o trabalho é feito (ou a energia é transferida).",
      },
      {
        termo: "Potência média",
        faz: "Pm = τ ÷ Δt. Mesmo trabalho em menos tempo: mais potência.",
      },
      {
        termo: "Watt",
        faz: "1 W = 1 J/s. Múltiplos: 1 kW = 1.000 W; 1 MW = 1.000.000 W.",
      },
      {
        termo: "Cavalo-vapor (CV)",
        faz: "1 CV ≈ 735,5 W (as questões costumam arredondar para 736 W). É a unidade usada para motor de carro.",
      },
      {
        termo: "Horse-power (HP)",
        faz: "1 HP ≈ 745,7 W. É um pouco maior que o CV.",
      },
      {
        termo: "Exemplo de potência média",
        faz: "Erguer 40 kg a 5 m em 10 s: τ = 40 · 10 · 5 = 2.000 J; P = 2.000 ÷ 10 = 200 W.",
      },
      {
        termo: "Mesmo trabalho, tempos diferentes",
        faz: "Duas pessoas sobem a mesma carga à mesma altura: fazem o mesmo trabalho; quem faz mais rápido tem mais potência.",
      },
      {
        termo: "Motor que ergue carga",
        faz: "Potência mínima = m·g·h ÷ Δt. Ex.: 600 kg erguidos 30 m em 15 s: 600 · 10 · 30 ÷ 15 = 12.000 W = 12 kW.",
        pista: "Se o peso vier em kgf, 1 kgf ≈ 10 N.",
      },
      {
        termo: "Quilowatt-hora (kWh)",
        faz: "É unidade de ENERGIA, não de potência: 1 kWh = 1.000 W · 3.600 s = 3,6 × 10⁶ J.",
        pista: "Ex.: 5 kWh = 18 × 10⁶ J = 18.000 kJ.",
      },
      {
        termo: "Energia = potência × tempo",
        faz: "E = P·Δt, com o tempo em segundos para dar joule. Aparelho de 100 W ligado 1 hora: 100 · 3.600 = 360.000 J.",
        pista: "Vale para o gasto de energia do corpo humano (taxa metabólica, em W) e para painéis solares.",
      },
      {
        termo: "Tempo para juntar energia",
        faz: "Δt = E ÷ P. Painel de 250 W que precisa fornecer 150.000 J: 150.000 ÷ 250 = 600 s = 10 min.",
      },
      {
        parte: "10. Potência instantânea e força nas rodas",
        termo: "Potência instantânea",
        faz: "P = F·v·cos θ. Com a força na direção do movimento: P = F·v.",
      },
      {
        termo: "Exemplo de F·v",
        faz: "Força de 1.500 N mantendo o carro a 20 m/s: P = 1.500 · 20 = 30.000 W = 30 kW.",
      },
      {
        termo: "Força com potência fixa",
        faz: "F = P ÷ v. Com a mesma potência, mais velocidade significa menos força disponível (por isso se reduz a marcha na subida).",
      },
      {
        termo: "Força nas rodas",
        faz: "Passo a passo: 1) potência do motor em W; 2) multiplicar pelo rendimento (a parte que chega às rodas); 3) F = P útil ÷ v.",
      },
      {
        termo: "Exemplo das rodas",
        faz: "Motor de 80 CV (≈ 58.880 W) e só 20% chega às rodas: 11.776 W. A 16 m/s: F = 11.776 ÷ 16 = 736 N.",
      },
      {
        termo: "Gráfico potência × tempo",
        faz: "A área sob a linha é o trabalho (a energia transferida) no intervalo.",
      },
      {
        termo: "Potência e energia cinética",
        faz: "A potência da resultante é a rapidez com que a energia cinética muda (ΔEc ÷ Δt).",
      },
      {
        parte: "11. Rendimento",
        termo: "Rendimento",
        faz: "η = potência útil ÷ potência total. O resto é perda.",
        pista: "Também pode ser feito com energias: η = energia útil ÷ energia total.",
      },
      {
        termo: "Potência total",
        faz: "P total = P útil + P dissipada (perdida, em geral como calor).",
      },
      {
        termo: "Faixa do rendimento",
        faz: "Fica entre 0 e 1 (ou entre 0% e 100%). Nenhuma máquina real chega a 100%.",
      },
      {
        termo: "Exemplo do motor",
        faz: "Motor que recebe 200 kW e entrega 50 kW: η = 50 ÷ 200 = 0,25 = 25%. Perde 150 kW.",
        pista: "Motor de carro perde a maior parte da energia do combustível como calor.",
      },
      {
        termo: "Rendimento em cadeia",
        faz: "Duas etapas seguidas: multiplicar os rendimentos. Ex.: painel de 25% alimentando motor de 80%: 0,25 · 0,8 = 0,20 = 20%.",
      },
      {
        termo: "Calor reaproveitado",
        faz: "A energia perdida como calor pode ser usada de novo em parte (numa máquina térmica), mas nunca toda: sempre sobra perda.",
      },
      {
        parte: "12. Energia cinética",
        termo: "Energia cinética",
        faz: "Ec = m·v²/2. Velocidade 2 vezes maior dá energia 4 vezes maior.",
        pista: "Energia de quem está em movimento. Parado: Ec = 0.",
      },
      {
        termo: "Velocidade 3 vezes maior",
        faz: "Energia 9 vezes maior. Velocidade pela metade: energia dividida por 4.",
      },
      {
        termo: "Massa dobrada",
        faz: "Com a mesma velocidade, energia dobrada (Ec é proporcional à massa).",
      },
      {
        termo: "Exemplo de veículo",
        faz: "1.200 kg a 90 km/h (25 m/s): Ec = 1.200 · 625 ÷ 2 = 375.000 J.",
        pista: "Sempre passar km/h para m/s (dividir por 3,6) antes da conta.",
      },
      {
        termo: "Gráfico Ec × v",
        faz: "É uma parábola (curva), porque a velocidade está ao quadrado.",
      },
      {
        termo: "Nunca negativa",
        faz: "Massa é positiva e v² é positivo: a energia cinética nunca é negativa.",
      },
      {
        termo: "Depende do referencial",
        faz: "Passageiro sentado num ônibus tem Ec zero para o motorista e Ec positiva para quem está na calçada.",
      },
      {
        termo: "Queda livre",
        faz: "Solto do repouso, v = g·t, logo Ec = m·g²·t²/2: cresce com o quadrado do tempo.",
      },
      {
        parte: "13. Energia potencial",
        termo: "Energia potencial gravitacional",
        faz: "Ep = m·g·h.",
        pista: "Energia guardada por causa da altura. h é medido a partir de um nível de referência escolhido.",
      },
      {
        termo: "Nível de referência",
        faz: "A Ep depende do nível escolhido como zero. Acima dele, Ep positiva; abaixo, negativa.",
        pista: "A variação de Ep entre dois pontos é a mesma, qualquer que seja o nível escolhido.",
      },
      {
        termo: "Exemplo de Ep gravitacional",
        faz: "2 kg a 15 m do chão (g = 10): Ep = 2 · 10 · 15 = 300 J.",
      },
      {
        termo: "Ep gravitacional pode ser negativa",
        faz: "É a única forma de energia mecânica que pode ser negativa (corpo abaixo do nível de referência).",
      },
      {
        termo: "Variação não depende do caminho",
        faz: "ΔEp = m·g·Δh, por escada, rampa ou zigue-zague.",
      },
      {
        termo: "Ep e aceleração",
        faz: "Corpo acelerando também tem Ep: ela depende só da massa, da gravidade e da altura, não do tipo de movimento.",
      },
      {
        termo: "Energia potencial elástica",
        faz: "Ep el = k·x²/2. Energia guardada numa mola (ou elástico) esticada ou comprimida.",
      },
      {
        termo: "Esticar ou comprimir",
        faz: "x vai ao quadrado: esticar ou comprimir a mesma medida guarda a mesma energia. Ep elástica nunca é negativa.",
      },
      {
        termo: "Exemplo de Ep elástica",
        faz: "k = 500 N/m comprimida 4 cm (0,04 m): Ep = 500 · 0,0016 ÷ 2 = 0,4 J.",
      },
      {
        termo: "Achar a deformação",
        faz: "x = √(2·E ÷ k). Para guardar 1 J numa mola de 200 N/m: x² = 2 ÷ 200 = 0,01, x = 0,1 m = 10 cm.",
      },
      {
        termo: "Unidades de energia",
        faz: "Joule (SI), caloria e erg. 1 cal ≈ 4,2 J; 1 kcal = 1.000 cal.",
      },
      {
        termo: "Energia de alimento",
        faz: "100 kcal ≈ 420.000 J. Toda essa energia daria para erguer uma pessoa de 70 kg a h = 420.000 ÷ 700 = 600 m.",
      },
      {
        parte: "14. Conservação e forças conservativas",
        termo: "Energia mecânica",
        faz: "Emec = Ec + Ep (gravitacional + elástica).",
      },
      {
        termo: "Conservação",
        faz: "Sem atrito, Ec + Ep é constante.",
        pista: "Uma forma cresce e a outra diminui na mesma medida.",
      },
      {
        termo: "Princípio geral",
        faz: "Energia não se cria nem se destrói: só muda de forma (cinética, potencial, térmica, sonora…).",
      },
      {
        termo: "Forças conservativas",
        faz: "Peso, força elástica e força elétrica. O trabalho delas não depende da trajetória, e cada uma tem uma energia potencial ligada a ela.",
      },
      {
        termo: "Forças não conservativas",
        faz: "Atrito e resistência do ar: transformam energia mecânica em calor; o trabalho delas depende do caminho.",
      },
      {
        termo: "Sinais na questão",
        faz: "“Desprezando atritos”, “sem resistência do ar”, “sem perdas”: use a conservação da energia mecânica.",
      },
      {
        termo: "Conserva a mecânica, não a cinética",
        faz: "Só com forças conservativas, a energia MECÂNICA fica constante; a cinética sozinha pode subir e descer.",
      },
      {
        termo: "Ganho e perda",
        faz: "Sem atrito: ΔEc = − ΔEp. Tudo o que o corpo perde de altura vira velocidade, e vice-versa.",
      },
      {
        termo: "Massa-mola",
        faz: "Sem atrito, Ec + Ep elástica é constante em qualquer ponto da oscilação.",
      },
      {
        termo: "Pontos extremos da mola",
        faz: "Na compressão máxima e no alongamento máximo, o corpo para: Ec = 0 e Ep elástica máxima.",
      },
      {
        termo: "Posição natural da mola",
        faz: "Quando a mola volta ao tamanho natural, Ep elástica = 0 e a Ec é máxima: toda a energia guardada virou movimento.",
      },
      {
        parte: "15. Usando a conservação",
        termo: "Velocidade após queda",
        faz: "m·g·h = m·v²/2, logo v = √(2·g·h). A massa se cancela.",
      },
      {
        termo: "Exemplo de queda",
        faz: "Queda de 20 m: v = √(2 · 10 · 20) = √400 = 20 m/s. Escorregador sem atrito de 5 m: v = √100 = 10 m/s.",
      },
      {
        termo: "Altura máxima",
        faz: "Lançado para cima: h = Ec ÷ (m·g). Bola de 0,5 kg lançada com 40 J: h = 40 ÷ 5 = 8 m.",
      },
      {
        termo: "Rampas diferentes, mesma altura",
        faz: "Sem atrito, corpos soltos da mesma altura chegam embaixo com a mesma velocidade √(2gH), seja qual for a forma da rampa.",
        pista: "As velocidades no meio do caminho e o tempo de descida podem ser diferentes. Com atrito, não chegam iguais.",
      },
      {
        termo: "Massa não importa",
        faz: "Na conservação, a velocidade final não depende da massa: um vagão sozinho ou o trem inteiro chegam com a mesma velocidade.",
      },
      {
        termo: "Mola lançando corpo",
        faz: "k·x²/2 = m·v²/2. Ex.: k = 800 N/m, x = 0,1 m, m = 2 kg: v² = 800 · 0,01 ÷ 2 = 4, v = 2 m/s.",
      },
      {
        termo: "Estilingue",
        faz: "A energia potencial elástica do elástico vira energia cinética da pedra.",
      },
      {
        termo: "Salto com vara",
        faz: "Corrida (cinética) → vara dobrada (elástica) → altura (gravitacional).",
      },
      {
        termo: "Montanha-russa",
        faz: "No alto: muita Ep. Descendo: a Ep vira Ec. Mais baixo, mais rápido.",
      },
      {
        termo: "Erguer devagar",
        faz: "Erguer uma caixa de 150 N a 4 m, lenta e constante: a Ep aumenta 600 J; a Ec não muda.",
      },
      {
        parte: "16. Sistema dissipativo e descidas longas",
        termo: "Sistema dissipativo",
        faz: "Parte da energia mecânica vira calor, por exemplo.",
        pista: "Tem atrito ou resistência do ar.",
      },
      {
        termo: "Balanço com perda",
        faz: "Emec inicial = Emec final + energia dissipada.",
      },
      {
        termo: "Energia dissipada",
        faz: "É igual, em módulo, ao trabalho do atrito (e da resistência do ar).",
      },
      {
        termo: "Sinais da perda",
        faz: "Pneus e pastilhas de freio esquentam; a borracha de um corpo que rola aquece; há ruído.",
      },
      {
        termo: "Colisão",
        faz: "A energia cinética vira calor, som, deformação da lataria e lesões nas pessoas.",
      },
      {
        termo: "Perda percentual",
        faz: "Bola que sobe de volta a uma altura menor: a perda de Ep tem o mesmo percentual que a perda de altura. Ex.: de 2 m para 1,2 m perde 40%.",
      },
      {
        termo: "Descida com velocidade constante",
        faz: "A Ec não muda, então toda a Ep perdida vira calor nos freios. A perda de energia mecânica por segundo é igual à perda de Ep por segundo.",
      },
      {
        termo: "Potência dissipada no freio",
        faz: "P = m·g × (altura perdida por segundo). Caminhão de 20.000 kg descendo 2 m de altura a cada segundo: 20.000 · 10 · 2 = 400.000 W = 400 kW.",
        pista: "É proporcional ao peso. Veículo pesado em serra: controlar a velocidade (e usar o freio motor) para o freio não receber mais calor do que consegue soltar.",
      },
      {
        termo: "Freio superaquecido",
        faz: "Se o freio recebe calor mais rápido do que consegue soltar para o ar, esquenta demais e perde eficiência.",
      },
      {
        termo: "Descida com motor ajudando",
        faz: "Na descida, ganho de Ec = trabalho do peso + energia dada pelo motor (ou painel) − perdas.",
      },
      {
        parte: "17. Looping, pêndulo e movimento circular vertical",
        termo: "Topo do looping",
        faz: "Velocidade mínima para não perder contato: normal zero no topo e só o peso faz a curva: v mín = √(g·R).",
      },
      {
        termo: "Exemplo do looping",
        faz: "Raio de 2,5 m: v mín = √(10 · 2,5) = √25 = 5 m/s.",
      },
      {
        termo: "Altura mínima de partida",
        faz: "Sem atrito, para completar o looping o corpo precisa partir de pelo menos 2,5 vezes o raio. Abaixo disso, não completa a volta.",
      },
      {
        termo: "Embaixo do looping",
        faz: "No ponto mais baixo a velocidade é máxima, e a Ec ali é igual a m·g·h (h = altura de partida).",
      },
      {
        termo: "Altura e velocidades",
        faz: "As velocidades no topo e embaixo dependem da altura de partida; a razão entre elas também.",
      },
      {
        termo: "Meia altura",
        faz: "Na metade da altura do círculo, a Ep é metade da Ep do topo (com o nível de referência embaixo).",
      },
      {
        termo: "Pêndulo",
        faz: "Solto do repouso: no ponto mais baixo, v² = 2·g·(altura que desceu). Tração embaixo: T = m·(g + v²/L).",
      },
      {
        termo: "Pêndulo solto na horizontal",
        faz: "Fio de comprimento L solto na horizontal desce L: v² = 2gL e T = m·(g + 2g) = 3mg.",
      },
      {
        termo: "Tração no círculo vertical",
        faz: "Num corpo girando preso a um fio, a tração é maior embaixo que no topo.",
      },
      {
        termo: "Espiral descendente",
        faz: "Descendo em espiral de raio fixo, a velocidade cresce e a resultante centrípeta (m·v²/R) cresce junto.",
      },
      {
        parte: "18. Leituras de prova",
        termo: "Energia mecânica do carro na pista",
        faz: "Carro em pista plana, com o nível de referência na pista: Ep = 0, então Emec = Ec. Ex.: 1.200 kg a 25 m/s: 375.000 J.",
      },
      {
        termo: "Frear até parar",
        faz: "“O trabalho do atrito e a Ec têm o mesmo módulo”: certo.",
      },
      {
        termo: "Área do gráfico v × t",
        faz: "Dá o deslocamento ao longo da rampa. A altura é d·sen θ (em 30°, metade do deslocamento).",
      },
      {
        termo: "Mesmo ângulo e mesmo trabalho",
        faz: "Mesmo deslocamento, mesmo ângulo e mesmo trabalho: as forças têm o mesmo módulo.",
      },
      {
        termo: "Conferir as contas",
        faz: "Antes de marcar, refaça a conta: potências de 10 e conversões (cm → m, g → kg, km/h → m/s, h → s) são onde mais se erra.",
      },
      {
        termo: "Afirmações erradas comuns",
        faz: "“Sempre que se faz força há trabalho”; “a gravidade realiza trabalho no satélite em órbita circular”; “a Ep tem o mesmo valor em qualquer nível de referência”; “erguer devagar aumenta a Ec”; “Ec ou Ep elástica podem ser negativas”; “na compressão máxima a Ec é máxima”.",
      },
      {
        termo: "Afirmações certas comuns",
        faz: "“Normal e centrípeta não realizam trabalho”; “velocidade constante: trabalho total zero”; “o atrito não é conservativo, pois gera calor”; “com forças conservativas, a energia mecânica se conserva”.",
      },
    ],
    cuidado:
      "Energia cinética depende do quadrado da velocidade. Comparar velocidades sem elevar ao quadrado é o erro mais comum. O trabalho do peso só depende do desnível; o do atrito depende do caminho. kWh é energia, não potência: 1 kWh = 3,6 × 10⁶ J.",
  },
  questoes: [
    {
      topico: "Trabalho",
      subassunto: "Força perpendicular",
      dificuldade: 4,
      raciocinio: "Com ângulo de 90°, cos θ = 0.",
      enunciado: "Uma viatura anda em pista plana e reta. Durante esse percurso, o trabalho da força peso sobre ela é",
      alternativas: [
        "positivo, pois o peso ajuda a manter a viatura no chão",
        "negativo, pois o peso se opõe ao avanço da viatura",
        "igual ao peso multiplicado pela distância percorrida",
        "igual ao trabalho do motor, com o sinal trocado",
        "nulo, pois o peso é perpendicular ao deslocamento",
      ],
      correta: 4,
      explicacao: "O peso é vertical, e o deslocamento é horizontal. Logo, cos 90° = 0.",
      explicacaoErradas:
        "“positivo” e “negativo” exigiriam componente na direção do movimento. “igual ao peso multiplicado” esquece o ângulo. “igual ao trabalho do motor” confunde o peso com as resistências.",
      pegadinha: "Multiplicar força por distância sem olhar a direção.",
      conhecimento: "A normal também tem trabalho nulo nesse caso.",
    },
    {
      topico: "Energia cinética",
      subassunto: "Comparação de velocidades",
      dificuldade: 5,
      raciocinio: "Razão das velocidades ao quadrado.",
      enunciado: "Um veículo passa de 40 km/h para 120 km/h. A energia cinética dele fica",
      alternativas: ["3 vezes maior", "6 vezes maior", "9 vezes maior", "27 vezes maior", "igual"],
      correta: 2,
      explicacao: "A velocidade fica 3 vezes maior. Logo, a energia fica 3² = 9 vezes maior.",
      explicacaoErradas:
        "“3 vezes maior” esquece o quadrado. “6 vezes maior” multiplica por 2. “27 vezes maior” usa o cubo. “igual” supõe que a energia não depende da velocidade.",
      pegadinha: "Aplicar a razão direta das velocidades.",
      conhecimento: "É por isso que batidas em alta velocidade são tão graves.",
    },
    {
      topico: "Teorema da energia cinética",
      subassunto: "Força média de frenagem",
      dificuldade: 5,
      raciocinio: "O trabalho da frenagem é igual à energia cinética perdida.",
      enunciado: "Um carro de 1.000 kg a 20 m/s para em 40 m. A força média de frenagem é de",
      alternativas: ["5.000 N", "500 N", "10.000 N", "200.000 N", "250 N"],
      correta: 0,
      explicacao: "Ec = 1.000 · 400 ÷ 2 = 200.000 J. Logo, F = 200.000 ÷ 40 = 5.000 N.",
      explicacaoErradas:
        "“10.000 N” esquece a metade da fórmula. “500 N” erra uma casa decimal. “200.000 N” não divide pela distância. “250 N” esquece o quadrado.",
      pegadinha: "Esquecer o 2 da energia cinética.",
      conhecimento: "O trabalho da força de frenagem é negativo.",
    },
    {
      topico: "Potência",
      subassunto: "Força e velocidade",
      dificuldade: 5,
      raciocinio: "P = F·v, com v em m/s.",
      enunciado: "Para manter 108 km/h constantes, um veículo precisa vencer 2.000 N de resistências. A potência necessária é de",
      alternativas: ["216 kW", "66,7 W", "60 W", "60 kW", "2 kW"],
      correta: 3,
      explicacao: "108 km/h são 30 m/s. Logo, 2.000 · 30 = 60.000 W, ou 60 kW.",
      explicacaoErradas:
        "“216 kW” usa 108 sem converter. “66,7 W” divide a força pela velocidade. “60 W” erra o prefixo. “2 kW” repete o valor da força.",
      pegadinha: "Multiplicar por km/h.",
      conhecimento: "Quilo vale mil. Logo, 60.000 W são 60 kW.",
    },
    {
      topico: "Rendimento",
      subassunto: "Potência útil e perdas",
      dificuldade: 4,
      raciocinio: "Rendimento é útil dividido por total. Perda é a diferença.",
      enunciado: "Um motor consome 80 kW e entrega 60 kW às rodas. O rendimento e a potência perdida são",
      alternativas: ["80% e 20 kW", "133% e 20 kW", "75% e 60 kW", "25% e 20 kW", "75% e 20 kW"],
      correta: 4,
      explicacao: "60 ÷ 80 = 75%. A perda é 80 − 60 = 20 kW.",
      explicacaoErradas:
        "“80% e 20 kW” repete a potência total. “133% e 20 kW” inverte a divisão. “75% e 60 kW” confunde perda com útil. “25% e 20 kW” dá a parte perdida.",
      pegadinha: "Inverter a razão e passar de 100%.",
      conhecimento: "O rendimento nunca passa de 100%.",
    },
    {
      topico: "Conservação da energia",
      subassunto: "Rampa de escape",
      dificuldade: 5,
      raciocinio: "Iguale a energia cinética à potencial. A massa se cancela.",
      enunciado:
        "Um caminhão desgovernado entra a 72 km/h em uma rampa de escape. Sem atrito e com g = 10 m/s², a altura máxima alcançada é de",
      alternativas: ["40 m", "20 m", "10 m", "2 m", "259 m"],
      correta: 1,
      explicacao: "72 km/h são 20 m/s. Logo, h = v² ÷ 2g = 400 ÷ 20 = 20 m.",
      explicacaoErradas:
        "“40 m” esquece o 2. “10 m” divide por 4g, e não por 2g. “2 m” usa v ÷ g, que dá um tempo. “259 m” usa 72 sem converter.",
      pegadinha: "Procurar a massa do caminhão.",
      conhecimento: "A altura não depende da massa nem da inclinação.",
    },
  ],
};

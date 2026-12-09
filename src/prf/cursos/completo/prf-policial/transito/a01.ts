import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-01",
  resumo: {
    ideia:
      "O CTB rege todo trânsito nas vias terrestres abertas à circulação. Esta aula mostra o que é trânsito, quais vias entram na lei e quais velocidades valem quando não há placa. São 22 blocos: de onde vem o CTB; onde o CTB vale; o que é trânsito; parar, estacionar, carregar; trânsito seguro; prioridade à vida; responsabilidade objetiva; vias terrestres (art. 2º); a quem o CTB se aplica; as partes da via; urbana ou rural; vias rurais; interseção e lote lindeiro; as quatro vias urbanas; velocidade máxima: a regra; velocidade nas vias urbanas; velocidade nas vias rurais; os veículos da tabela; pesos do veículo; velocidade mínima; ligações com outras aulas; leituras de prova.",
    itens: [
      {
        parte: "1. De onde vem o CTB",
        termo: "Competência para legislar",
        faz: "Só a União pode fazer lei sobre trânsito e transporte (Constituição, art. 22, XI). É competência privativa.",
        pista: "Privativa da União: estado e município não criam regras gerais de trânsito por conta própria.",
      },
      {
        termo: "Lei 9.503/97",
        faz: "É o Código de Trânsito (CTB), de 1997. É lei federal, mas vale no país inteiro, para todos os entes.",
      },
      {
        termo: "Código estadual ou municipal",
        faz: "Não existe. Estado ou município não pode editar o próprio código de trânsito.",
        pista: "O município regula o uso das suas vias (placas, mão, estacionamento), mas sempre dentro do CTB.",
      },
      {
        termo: "Lei complementar e estados",
        faz: "A Constituição permite que lei complementar autorize os estados a legislar sobre pontos específicos das matérias privativas da União.",
      },
      {
        termo: "Anexos do CTB",
        faz: "O Anexo I traz os conceitos e definições. O Anexo II trata da sinalização.",
      },
      {
        termo: "Art. 4º",
        faz: "Manda usar os conceitos e definições do Anexo I para aplicar o Código.",
        pista: "Quando a questão pergunta o que é via, pista, rodovia ou camioneta, a resposta está no Anexo I.",
      },
      {
        parte: "2. Onde o CTB vale",
        termo: "Art. 1º, caput",
        faz: "O trânsito de qualquer natureza nas vias terrestres do território nacional, abertas à circulação, rege-se pelo CTB.",
      },
      {
        termo: "Três filtros do art. 1º",
        faz: "Via terrestre + território nacional + aberta à circulação. Faltou um, o CTB não se aplica.",
      },
      {
        termo: "Mar, rio e ar",
        faz: "Ficam fora do CTB. O Código não trata de transporte marítimo, fluvial nem aéreo.",
        pista: "O nome “Código de Trânsito” engana: só cobre vias terrestres.",
      },
      {
        termo: "Área particular fechada",
        faz: "Em regra o CTB não vale ali, porque o dono pode fechar o local ao público.",
        pista: "Fazenda, sítio, pátio interno de empresa sem acesso do público.",
      },
      {
        termo: "Máquina em terra particular",
        faz: "Trator usado só dentro de terra particular, sem passar por via aberta, não exige habilitação pelo CTB.",
        pista: "Se a mesma máquina sair para a via pública, passa a valer o CTB.",
      },
      {
        termo: "Parte penal",
        faz: "A regra de “onde vale” desta aula é a da parte administrativa (onde se aplica multa). Os crimes de trânsito têm regra própria, vista na aula de crimes.",
      },
      {
        parte: "3. O que é trânsito",
        termo: "Trânsito",
        faz: "Uso das vias por pessoas, veículos e animais para circular, parar, estacionar e fazer carga ou descarga.",
        pista: "Art. 1º, § 1º. Vale isolados ou em grupos, conduzidos ou não.",
      },
      {
        termo: "Quem faz trânsito",
        faz: "Pessoas, veículos e animais. Não é só carro: pedestre e animal na via também são trânsito.",
      },
      {
        termo: "Isolados ou em grupos",
        faz: "Uma pessoa sozinha ou uma passeata, um animal ou uma boiada: tudo é trânsito.",
      },
      {
        termo: "Conduzidos ou não",
        faz: "Animal solto na via e animal guiado por alguém são, os dois, trânsito.",
      },
      {
        termo: "Quatro finalidades",
        faz: "Circulação, parada, estacionamento e operação de carga ou descarga.",
        pista: "Veículo parado também está em trânsito. Questão que exclui parada, estacionamento ou carga e descarga está errada.",
      },
      {
        parte: "4. Parar, estacionar, carregar",
        termo: "Parada",
        faz: "Imobilizar o veículo só pelo tempo necessário para embarque ou desembarque de passageiros.",
      },
      {
        termo: "Estacionamento",
        faz: "Imobilizar o veículo por tempo maior que o necessário para embarque ou desembarque.",
      },
      {
        termo: "Parada × estacionamento",
        faz: "O que separa os dois é o tempo e a finalidade. Passou do tempo de embarcar ou desembarcar, virou estacionamento.",
      },
      {
        termo: "Operação de carga e descarga",
        faz: "Imobilizar o veículo pelo tempo necessário para carregar ou descarregar animais ou carga, na forma regulada pelo órgão com circunscrição sobre a via.",
      },
      {
        termo: "Carga e descarga é estacionamento",
        faz: "O CTB considera a operação de carga e descarga como estacionamento (art. 47, parágrafo único).",
        pista: "Onde é proibido estacionar, em regra também não se faz carga e descarga, salvo regra do órgão local.",
      },
      {
        parte: "5. Trânsito seguro",
        termo: "Trânsito seguro",
        faz: "Direito de todos e dever dos órgãos do Sistema Nacional de Trânsito.",
        pista: "Art. 1º, § 2º.",
      },
      {
        termo: "Cada órgão na sua área",
        faz: "Cada órgão do sistema deve adotar medidas para garantir esse direito no âmbito da sua própria competência.",
      },
      {
        termo: "Sistema Nacional de Trânsito",
        faz: "Conjunto de órgãos e entidades que cuidam do trânsito no país: CONTRAN, DETRANs, órgãos rodoviários, PRF, polícias militares, órgãos municipais e outros.",
        pista: "Tem aula própria. Aqui basta saber que todos têm o dever do trânsito seguro.",
      },
      {
        termo: "Não é só do condutor",
        faz: "Questão que diz que a segurança no trânsito é dever exclusivo dos condutores está errada: o CTB impõe o dever aos órgãos do sistema.",
      },
      {
        parte: "6. Prioridade à vida",
        termo: "Art. 1º, § 5º",
        faz: "Os órgãos do sistema dão prioridade, em suas ações, à defesa da vida, nela incluída a preservação da saúde e do meio ambiente.",
      },
      {
        termo: "Ordem das palavras",
        faz: "A prioridade é a VIDA. Saúde e meio ambiente estão DENTRO da defesa da vida.",
        pista: "Erro comum: inverter (“defesa da saúde, incluída a vida”) ou dizer “não incluídos” saúde e meio ambiente.",
      },
      {
        termo: "Prioridade, não preferência",
        faz: "A lei usa a palavra prioridade. Também não inclui “segurança” nem “circulação” nessa lista.",
      },
      {
        parte: "7. Responsabilidade objetiva",
        termo: "Responsabilidade objetiva",
        faz: "O órgão responde por dano de ação, omissão ou erro, sem discussão de culpa.",
        pista: "Art. 1º, § 3º. A palavra da lei é “objetivamente”.",
      },
      {
        termo: "Texto do § 3º",
        faz: "Os órgãos do sistema respondem, objetivamente, por danos aos cidadãos causados por ação, omissão ou erro na execução e manutenção de programas, projetos e serviços que garantam o trânsito seguro.",
      },
      {
        termo: "Ação, omissão ou erro",
        faz: "As três formas geram dever de indenizar: fazer algo errado, deixar de fazer ou executar mal (obra, sinalização, manutenção).",
      },
      {
        termo: "Sem prova de culpa",
        faz: "A vítima não precisa provar dolo nem culpa do servidor. Questão que exige “comprovação de culpa” está errada.",
        pista: "Responsabilidade subjetiva é a que depende de culpa. No trânsito, a lei escolheu a objetiva.",
      },
      {
        termo: "O que a vítima prova",
        faz: "Três coisas: a conduta do órgão (ação, omissão ou erro), o dano sofrido e o nexo (ligação) entre a conduta e o dano.",
      },
      {
        termo: "Nexo de causalidade",
        faz: "É a ligação entre o serviço mal prestado e o dano. Sem essa ligação, não há indenização.",
      },
      {
        termo: "Caso fortuito e força maior",
        faz: "Dano causado só por fenômeno da natureza fora de controle (um raio, por exemplo) rompe o nexo e, em regra, não é indenizado.",
      },
      {
        termo: "Exemplos de dano indenizável",
        faz: "Placa coberta pelo mato que causa batida em cruzamento; buraco conhecido e não tapado; semáforo com defeito sem aviso.",
      },
      {
        termo: "Sem condição extra",
        faz: "A lei não condiciona a indenização a nada (multas pagas, prontuário limpo). Alternativa com condição inventada está errada.",
      },
      {
        termo: "Base na Constituição",
        faz: "O § 3º aplica ao trânsito a responsabilidade objetiva do Estado prevista na Constituição (art. 37, § 6º).",
        pista: "O Estado paga a vítima e depois pode cobrar do servidor se este agiu com dolo ou culpa (ação de regresso).",
      },
      {
        parte: "8. Vias terrestres (art. 2º)",
        termo: "Art. 2º, caput",
        faz: "São vias terrestres urbanas e rurais as ruas, avenidas, logradouros, caminhos, passagens, estradas e rodovias.",
      },
      {
        termo: "Quem regula o uso da via",
        faz: "O órgão ou entidade com circunscrição sobre ela, de acordo com as peculiaridades locais e as circunstâncias especiais.",
        pista: "Não é sempre o DETRAN. Depende de quem tem a circunscrição: município, estado ou União.",
      },
      {
        termo: "Circunscrição",
        faz: "É a área onde o órgão tem poder. Rua da cidade: órgão municipal. Rodovia federal: órgão rodoviário da União.",
      },
      {
        termo: "Vias equiparadas",
        faz: "Praias abertas à circulação, vias internas de condomínio e estacionamento de estabelecimento privado de uso coletivo.",
        pista: "Art. 2º, parágrafo único: “para os efeitos deste Código, são consideradas vias terrestres”.",
      },
      {
        termo: "Praia aberta × praia fechada",
        faz: "Praia aberta à circulação pública é via terrestre. Praia fechada à circulação não é.",
      },
      {
        termo: "Condomínio de unidades autônomas",
        faz: "As vias internas seguem o CTB, e não só o regimento do condomínio.",
        pista: "Questão que diz que o trânsito no condomínio é regido só pelas normas internas está errada.",
      },
      {
        termo: "Estacionamento de uso coletivo",
        faz: "Pátio de shopping, supermercado ou posto de combustível aberto ao público: o CTB vale, e a polícia pode agir ali.",
        pista: "Entrou no CTB em 2016 (redação da Lei 13.146/2015). Questões antigas diziam o contrário.",
      },
      {
        termo: "Mantidas pelo poder público",
        faz: "Ruas, avenidas, logradouros, caminhos, passagens, estradas, rodovias e praias abertas.",
      },
      {
        termo: "Mantidas por particulares",
        faz: "Só dois casos entram no CTB: vias internas de condomínio e vias e áreas de estacionamento de estabelecimento privado de uso coletivo.",
      },
      {
        parte: "9. A quem o CTB se aplica",
        termo: "Art. 3º",
        faz: "O CTB vale para qualquer veículo e para proprietários e condutores de veículos nacionais ou estrangeiros, além das pessoas nele citadas.",
      },
      {
        termo: "Qualquer veículo",
        faz: "Não só veículo automotor: bicicleta, carroça e veículo elétrico também seguem o Código.",
        pista: "Alternativa com “somente aos veículos automotores” está errada.",
      },
      {
        termo: "Condutor estrangeiro",
        faz: "Quem dirige no país, mesmo estrangeiro ou turista, deve cumprir o CTB e pode ser autuado.",
      },
      {
        termo: "Veículo diplomático",
        faz: "Carro de representação diplomática que comete infração (ex.: farol apagado à noite) pode ser autuado. O art. 3º não cria exceção.",
      },
      {
        termo: "Habilitação de outro país",
        faz: "O reconhecimento da carteira estrangeira segue convenções internacionais e normas do CONTRAN (art. 142).",
      },
      {
        parte: "10. As partes da via",
        termo: "Via",
        faz: "Superfície por onde transitam veículos, pessoas e animais. Inclui pista, calçada, acostamento, ilha e canteiro central.",
        pista: "Via é o todo; pista é só uma parte dela.",
      },
      {
        termo: "Via × pista",
        faz: "Não são sinônimos. Questão que diz que via e pista “se equivalem” está errada.",
      },
      {
        termo: "Pista",
        faz: "Parte da via usada normalmente para a circulação de veículos, marcada por separadores ou por diferença de nível em relação a calçadas, ilhas ou canteiros.",
      },
      {
        termo: "Calçada",
        faz: "Parte da via, em geral separada e em nível diferente, não destinada a veículos. É dos pedestres e, quando possível, de mobiliário urbano, sinalização e vegetação.",
      },
      {
        termo: "Veículo cruzando a calçada",
        faz: "O veículo pode atravessar a calçada para entrar ou sair de um imóvel ou garagem. O que não pode é circular sobre ela.",
      },
      {
        termo: "Passeio",
        faz: "Parte da calçada (ou da pista, separada por pintura ou elemento físico), livre de obstáculos, só para pedestres e, às vezes, ciclistas.",
        pista: "Calçada é a parte maior; passeio é a faixa livre para andar.",
      },
      {
        termo: "Acostamento",
        faz: "Parte da via, fora da pista de rolamento, para parada ou estacionamento em emergência e para pedestres e bicicletas quando não houver local próprio.",
      },
      {
        termo: "Ilha",
        faz: "Obstáculo físico colocado na pista para organizar os fluxos de trânsito numa interseção.",
      },
      {
        termo: "Canteiro central",
        faz: "Obstáculo físico construído para separar duas pistas de rolamento.",
      },
      {
        termo: "Canteiro fictício",
        faz: "Quando o canteiro central é substituído por marcas pintadas no chão (marcas viárias).",
      },
      {
        termo: "Faixa de trânsito",
        faz: "Cada uma das áreas no sentido do comprimento em que a pista pode ser dividida, com largura para um veículo automotor passar. Pode ser pintada ou não.",
      },
      {
        termo: "Bordo da pista",
        faz: "A margem da pista. Pode ser marcada por linhas longitudinais de bordo.",
      },
      {
        termo: "Logradouro público",
        faz: "Espaço livre destinado pelo município à circulação, parada ou estacionamento de veículos ou à circulação de pedestres (calçadão, parque, área de lazer).",
      },
      {
        parte: "11. Urbana ou rural",
        termo: "Art. 60",
        faz: "Classifica as vias abertas à circulação, conforme o uso, em urbanas (trânsito rápido, arterial, coletora e local) e rurais (rodovias e estradas).",
      },
      {
        termo: "Via urbana",
        faz: "Ruas, avenidas, vielas, caminhos e similares abertos ao público, na área urbana, marcados por imóveis construídos ao longo da via.",
      },
      {
        termo: "Via rural",
        faz: "São as estradas e as rodovias.",
      },
      {
        termo: "Perímetro urbano",
        faz: "É o limite entre a área urbana e a área rural.",
      },
      {
        termo: "Rodovia dentro da cidade",
        faz: "Rodovia que corta o perímetro urbano continua sendo rodovia, ou seja, via rural. Ela não vira via urbana.",
        pista: "A definição do Anexo I é “via rural pavimentada”, sem olhar se passa por dentro da cidade.",
      },
      {
        termo: "Seis tipos ao todo",
        faz: "Quatro urbanas (trânsito rápido, arterial, coletora e local) e duas rurais (rodovia e estrada).",
        pista: "“Preferencial”, “expressa”, “conectora” ou “de bairro” não são tipos do art. 60.",
      },
      {
        parte: "12. Vias rurais",
        termo: "Rodovia e estrada",
        faz: "As duas são vias rurais. Rodovia é pavimentada. Estrada não é.",
      },
      {
        termo: "Rodovia",
        faz: "Via rural pavimentada (asfalto, concreto ou outro pavimento).",
      },
      {
        termo: "Estrada",
        faz: "Via rural não pavimentada (de terra, cascalho).",
        pista: "Na linguagem comum “estrada” é qualquer via; no CTB é só a rural de terra.",
      },
      {
        termo: "Pista dupla",
        faz: "Rodovia com duas pistas separadas, em geral por canteiro central, uma para cada sentido.",
      },
      {
        termo: "Pista simples",
        faz: "Rodovia com uma única pista para os dois sentidos, sem separação física entre eles.",
      },
      {
        termo: "Faixas não mudam a pista",
        faz: "Rodovia de uma faixa por sentido é pista simples. O que faz a pista ser dupla é ter duas pistas separadas, não o número de faixas.",
      },
      {
        parte: "13. Interseção e lote lindeiro",
        termo: "Interseção",
        faz: "Todo cruzamento em nível, entroncamento ou bifurcação, incluindo as áreas formadas por eles.",
      },
      {
        termo: "Em nível × em desnível",
        faz: "Em nível: as vias se cruzam no mesmo plano. Em desnível: uma passa por cima ou por baixo da outra (viaduto, túnel).",
      },
      {
        termo: "Lote lindeiro",
        faz: "Terreno situado ao longo da via urbana ou rural e que faz divisa com ela.",
        pista: "As casas e lojas de frente para a rua estão em lotes lindeiros.",
      },
      {
        termo: "Acesso aos lotes",
        faz: "Ter ou não entrada direta para os lotes lindeiros ajuda a classificar a via urbana.",
      },
      {
        parte: "14. As quatro vias urbanas",
        termo: "Via de trânsito rápido",
        faz: "Acessos especiais com trânsito livre, sem interseção em nível, sem acesso direto aos lotes lindeiros e sem travessia de pedestres em nível.",
        pista: "Sem cruzamento no mesmo plano e sem semáforo. Pedestre cruza por passarela ou túnel.",
      },
      {
        termo: "Via arterial",
        faz: "Interseções em nível, em geral com semáforo, acesso aos lotes lindeiros e às vias secundárias e locais. Liga as regiões da cidade.",
      },
      {
        termo: "Via coletora",
        faz: "Coleta e distribui o trânsito que entra ou sai das vias de trânsito rápido ou arteriais. Serve ao trânsito dentro das regiões da cidade.",
      },
      {
        termo: "Via local",
        faz: "Interseções em nível sem semáforo, só para acesso local ou a áreas restritas.",
        pista: "Rua pequena de bairro residencial.",
      },
      {
        termo: "Como separar as quatro",
        faz: "Sem cruzamento e sem semáforo: trânsito rápido. Cruzamento sem semáforo: local. Cruzamento com semáforo: arterial ou coletora.",
      },
      {
        termo: "Arterial × coletora",
        faz: "As duas têm cruzamento e semáforo. Arterial liga ENTRE regiões (bairros). Coletora circula DENTRO de uma região.",
      },
      {
        termo: "Da mais rápida à mais lenta",
        faz: "Trânsito rápido, arterial, coletora e local. A velocidade sem placa cai nessa mesma ordem.",
      },
      {
        parte: "15. Velocidade máxima: a regra",
        termo: "Art. 61, caput",
        faz: "A velocidade máxima da via é indicada por sinalização, obedecidas as características técnicas da via e as condições de trânsito.",
      },
      {
        termo: "Placa vem primeiro",
        faz: "Havendo placa de velocidade, vale a placa. A tabela do CTB só se usa onde não existir sinalização regulamentadora.",
      },
      {
        termo: "Art. 61, § 2º",
        faz: "O órgão de trânsito ou rodoviário com circunscrição sobre a via pode fixar, por sinalização, velocidades maiores ou menores que as da tabela.",
        pista: "Via local com placa de 20 km/h ou rodovia com placa de 120 km/h: as duas são possíveis.",
      },
      {
        termo: "Quem fixa o limite",
        faz: "O órgão com circunscrição sobre a via. Na rodovia federal, o órgão rodoviário da União; na rua da cidade, o órgão municipal.",
      },
      {
        termo: "Mudança de 2016",
        faz: "A Lei 13.281/2016 separou as rodovias em pista dupla e pista simples e mudou os limites dos demais veículos para 90 km/h.",
        pista: "Antes era 110 para carro e moto, 90 para ônibus e 80 para os demais. Questão antiga com esses números está desatualizada.",
      },
      {
        termo: "Mudança de 2022",
        faz: "A Lei 14.440/2022 colocou as caminhonetes no grupo de 110 e 100 km/h, junto com automóveis, camionetas e motocicletas.",
      },
      {
        parte: "16. Velocidade nas vias urbanas",
        termo: "Via urbana sem placa",
        faz: "Trânsito rápido 80, arterial 60, coletora 40 e local 30 km/h.",
        pista: "Cada degrau desce 20 km/h, menos o último, que desce 10.",
      },
      {
        termo: "Urbana não olha o veículo",
        faz: "Na via urbana o limite depende só do tipo de via. Carro, moto, ônibus e caminhão têm o mesmo limite.",
      },
      {
        termo: "Exemplos urbanos",
        faz: "Ônibus numa via de trânsito rápido sem placa: 80. Moto numa via arterial sem placa: 60. Caminhão numa via local sem placa: 30.",
      },
      {
        parte: "17. Velocidade nas vias rurais",
        termo: "Via rural sem placa",
        faz: "Pista dupla 110 e demais 90. Pista simples 100 e demais 90. Estrada 60 km/h.",
      },
      {
        termo: "Rodovia de pista dupla",
        faz: "110 km/h para automóveis, camionetas, caminhonetes e motocicletas; 90 km/h para os demais veículos.",
      },
      {
        termo: "Rodovia de pista simples",
        faz: "100 km/h para automóveis, camionetas, caminhonetes e motocicletas; 90 km/h para os demais veículos.",
      },
      {
        termo: "Estrada sem placa",
        faz: "60 km/h para qualquer veículo, seja carro, moto ou caminhão.",
      },
      {
        termo: "Só a rodovia olha o veículo",
        faz: "A rodovia é a única via em que o limite sem placa muda conforme o tipo de veículo. Na via urbana e na estrada, não muda.",
      },
      {
        termo: "Demais veículos: sempre 90",
        faz: "Caminhão, ônibus e micro-ônibus têm 90 km/h na rodovia sem placa, seja pista dupla ou simples.",
      },
      {
        parte: "18. Os veículos da tabela",
        termo: "Grupo dos mais rápidos",
        faz: "Automóvel, camioneta, caminhonete e motocicleta. Só eles chegam a 110 (pista dupla) ou 100 (pista simples).",
        pista: "Se a questão tirar um deles da lista (ex.: esquecer a motocicleta), está errada.",
      },
      {
        termo: "Automóvel",
        faz: "Veículo automotor para transporte de passageiros, com capacidade para até oito pessoas, sem contar o condutor.",
      },
      {
        termo: "Camioneta",
        faz: "Veículo misto: leva passageiros e carga no mesmo compartimento.",
      },
      {
        termo: "Caminhonete",
        faz: "Veículo de carga com peso bruto total de até 3.500 kg.",
      },
      {
        termo: "Camioneta × caminhonete",
        faz: "Camioneta é mista (pessoas e carga juntas). Caminhonete é de carga, até 3.500 kg. Hoje as duas estão no grupo de 110 e 100 km/h.",
      },
      {
        termo: "Motocicleta",
        faz: "Veículo automotor de duas rodas, com ou sem side-car, dirigido em posição montada.",
      },
      {
        termo: "Motoneta e ciclomotor",
        faz: "Não aparecem na lista do art. 61. Pela letra da lei, ficam nos “demais veículos”.",
        pista: "Motoneta é dirigida em posição sentada; motocicleta, em posição montada.",
      },
      {
        termo: "Ônibus",
        faz: "Veículo automotor de transporte coletivo para mais de 20 passageiros, mesmo que adaptado para levar menos.",
      },
      {
        termo: "Micro-ônibus",
        faz: "Veículo automotor de transporte coletivo para até 20 passageiros.",
      },
      {
        termo: "Trólebus",
        faz: "Ônibus movido a energia elétrica vinda de rede aérea. Na via urbana segue o limite da via, como qualquer veículo.",
      },
      {
        parte: "19. Pesos do veículo",
        termo: "Tara",
        faz: "Peso próprio do veículo, somando carroceria, equipamentos, combustível, ferramentas, estepe, extintor e fluido de arrefecimento, em quilos.",
      },
      {
        termo: "Lotação",
        faz: "Carga útil máxima, incluindo condutor e passageiros. Em quilos nos veículos de carga; em número de pessoas nos de passageiros.",
      },
      {
        termo: "Peso bruto total (PBT)",
        faz: "Peso máximo que o veículo transmite ao pavimento. É a soma da tara com a lotação.",
        pista: "Conta própria: tara de 1.900 kg + lotação de 1.100 kg = PBT de 3.000 kg.",
      },
      {
        termo: "Peso bruto total combinado",
        faz: "Peso máximo que a combinação (caminhão-trator com semirreboque, ou caminhão com reboque) transmite ao pavimento.",
      },
      {
        parte: "20. Velocidade mínima",
        termo: "Velocidade mínima",
        faz: "Não pode ser inferior à metade da máxima, respeitadas as condições da via e do trânsito.",
        pista: "Art. 62. É metade (50%), não 30% nem um terço.",
      },
      {
        termo: "Duas ressalvas",
        faz: "As condições operacionais do trânsito (ex.: congestionamento) e as da via (ex.: muitos buracos) permitem andar abaixo da metade.",
      },
      {
        termo: "Exemplos de mínima",
        faz: "Placa de 70: mínima 35. Placa de 120: mínima 60. Carro em pista dupla sem placa (110): mínima 55. Caminhão em rodovia sem placa (90): mínima 45.",
      },
      {
        termo: "Art. 219",
        faz: "Andar abaixo da metade da máxima, retardando ou obstruindo o trânsito, é infração média, punida com multa.",
      },
      {
        termo: "Quando não há infração",
        faz: "Se as condições de tráfego e meteorológicas não permitem ir mais rápido, ou se o veículo está na faixa da direita.",
      },
      {
        termo: "Caso do caminhão lento",
        faz: "Caminhão abaixo da mínima por excesso de carga, com tempo bom e via livre, atrapalhando o trânsito: infração. O carro preso atrás dele, sem poder ultrapassar: não comete infração.",
      },
      {
        parte: "21. Ligações com outras aulas",
        termo: "Excesso de velocidade (art. 218)",
        faz: "Até 20% acima do limite: média. De 20% a 50%: grave. Mais de 50%: gravíssima, com multa vezes três e suspensão do direito de dirigir.",
        pista: "Detalhes na aula de infrações.",
      },
      {
        termo: "Farol de dia na rodovia",
        faz: "Em rodovia de pista simples fora do perímetro urbano, veículo sem luz de rodagem diurna deve andar com farol baixo aceso também de dia (art. 40).",
      },
      {
        parte: "22. Leituras de prova",
        termo: "Afirmações erradas comuns",
        faz: "“O CTB vale para o transporte aéreo”; “responsabilidade subjetiva”; “praia aberta não é via terrestre”; “condomínio segue só o regimento”; “via e pista são a mesma coisa”; “rodovia na cidade vira via urbana”.",
      },
      {
        termo: "Afirmações certas comuns",
        faz: "“Parar é trânsito”; “estrada sem placa: 60 para todos”; “arterial sem placa: 60”; “moto em pista dupla sem placa: 110”; “placa pode fixar limite maior ou menor que o da tabela”.",
      },
      {
        termo: "“Em nenhuma situação”",
        faz: "Questão que proíbe andar abaixo da metade “em nenhuma situação” está errada: o art. 62 ressalva as condições do trânsito e da via.",
      },
      {
        termo: "Quem regula não é sempre o DETRAN",
        faz: "O uso da via e o limite de velocidade ficam com o órgão que tem circunscrição sobre a via. Alternativa que dá tudo ao DETRAN costuma ser a errada.",
      },
      {
        termo: "Contas de velocidade",
        faz: "Primeiro ache o tipo de via; se for rodovia, veja pista dupla ou simples e o tipo de veículo; depois, se pedir a mínima, divida por dois.",
      },
    ],
    cuidado:
      "Camioneta, caminhonete e motocicleta ficam no grupo do automóvel. Caminhão e ônibus ficam nos 90 km/h. A placa sempre vale mais que a tabela. Na estrada (rural de terra) o limite sem placa é 60 km/h para todos. A mínima é a metade da máxima, salvo condições do trânsito ou da via.",
  },
  questoes: [
    {
      topico: "Disposições preliminares",
      subassunto: "Responsabilidade dos órgãos",
      dificuldade: 4,
      raciocinio: "O art. 1º, § 3º, fala em ação, omissão ou erro.",
      enunciado:
        "Um buraco conhecido e não reparado em rodovia causa dano a um veículo. Pelo art. 1º do CTB, o órgão do Sistema Nacional de Trânsito responsável pela manutenção responde",
      alternativas: [
        "só se a vítima provar a culpa do servidor que se omitiu",
        "objetivamente, pois o dano decorre de omissão na manutenção",
        "apenas se houver condenação penal do agente público do trecho",
        "de forma subsidiária, depois de esgotado o patrimônio do servidor",
        "somente por ação, pois omissão não gera dever de reparar o dano",
      ],
      correta: 1,
      explicacao:
        "O art. 1º, § 3º, diz que os órgãos respondem objetivamente por danos causados por ação, omissão ou erro na execução e manutenção de programas, projetos e serviços.",
      explicacaoErradas:
        "“provar a culpa” contraria a responsabilidade objetiva. “condenação penal” não é requisito. “subsidiária” inventa uma ordem. “somente por ação” ignora a palavra omissão da lei.",
      pegadinha: "Exigir culpa quando a lei diz objetivamente.",
      conhecimento: "O § 5º manda priorizar a defesa da vida, incluída a preservação da saúde e do meio ambiente.",
    },
    {
      topico: "Disposições preliminares",
      subassunto: "Vias equiparadas",
      dificuldade: 4,
      raciocinio: "O uso coletivo faz o local entrar no CTB.",
      enunciado: "Sobre o pátio de estacionamento de um supermercado aberto ao público, é correto afirmar que",
      alternativas: [
        "é via terrestre, por ser área de estabelecimento privado de uso coletivo",
        "fica fora do CTB, por ser propriedade particular, ainda que o público entre",
        "só é via terrestre se o órgão municipal autorizar a sinalização do local",
        "só entra no CTB se houver acordo entre o dono e o órgão de trânsito local",
        "equivale a via pública apenas durante o horário de abertura do comércio",
      ],
      correta: 0,
      explicacao:
        "O parágrafo único do art. 2º considera vias terrestres as vias e áreas de estacionamento de estabelecimentos privados de uso coletivo.",
      explicacaoErradas:
        "“propriedade particular” não afasta o CTB nesse caso. “autorizar a sinalização”, “acordo” e “horário de abertura” criam condições que a lei não traz.",
      pegadinha: "Pensar que área privada nunca segue o CTB.",
      conhecimento: "O mesmo parágrafo inclui praias abertas à circulação e vias internas de condomínios de unidades autônomas.",
    },
    {
      topico: "Velocidades",
      subassunto: "Rodovia de pista dupla",
      dificuldade: 4,
      raciocinio: "Separe o grupo do automóvel dos demais veículos.",
      enunciado:
        "Em rodovia de pista dupla sem sinalização regulamentadora, os limites máximos de uma motocicleta, de uma caminhonete e de um ônibus são, em km/h e nessa ordem,",
      alternativas: ["110, 90 e 90", "100, 100 e 90", "110, 100 e 90", "110, 110 e 90", "90, 110 e 90"],
      correta: 3,
      explicacao:
        "Na pista dupla, automóveis, camionetas, caminhonetes e motocicletas têm 110 km/h. Os demais veículos, como o ônibus, têm 90 km/h.",
      explicacaoErradas:
        "“110, 90 e 90” tira a caminhonete do grupo do automóvel. “100, 100 e 90” usa a pista simples. “110, 100 e 90” mistura as duas pistas. “90, 110 e 90” tira a motocicleta do grupo.",
      pegadinha: "Colocar a caminhonete com os veículos pesados.",
      conhecimento: "O órgão com circunscrição pode fixar velocidades maiores ou menores por sinalização.",
    },
    {
      topico: "Velocidades",
      subassunto: "Velocidade mínima",
      dificuldade: 5,
      raciocinio: "Ache a máxima e divida por dois.",
      enunciado:
        "A patrulha mede 52 km/h de um automóvel em rodovia de pista dupla sem placa de velocidade, com tráfego livre e tempo bom. Conclui-se que",
      alternativas: [
        "o condutor respeita a lei, pois só existe limite máximo de velocidade",
        "a mínima é 45 km/h, metade dos 90 km/h que valem para todos na rodovia",
        "ele está abaixo da mínima de 55 km/h, metade dos 110 km/h da via",
        "a mínima é 50 km/h, metade dos 100 km/h do automóvel em qualquer rodovia",
        "a mínima só existe quando uma placa específica indica esse valor",
      ],
      correta: 2,
      explicacao:
        "O automóvel tem 110 km/h em pista dupla sem placa, e o art. 62 fixa a mínima na metade da máxima: 55 km/h. Como não há motivo de trânsito ou da via, 52 km/h fica abaixo.",
      explicacaoErradas:
        "“só existe limite máximo” ignora o art. 62. “45 km/h” usa os 90 dos demais veículos. “50 km/h” usa a pista simples. “placa específica” contraria a regra geral do art. 62.",
      pegadinha: "Usar o limite de outro tipo de pista.",
      conhecimento: "O art. 62 ressalva as condições operacionais de trânsito e da via.",
    },
    {
      topico: "Classificação das vias",
      subassunto: "Via de trânsito rápido",
      dificuldade: 4,
      raciocinio: "Sem interseção em nível e sem acesso direto aos lotes.",
      enunciado:
        "Uma via urbana tem acessos especiais, trânsito livre, nenhuma interseção em nível, nenhum acesso direto aos lotes lindeiros e nenhuma travessia de pedestres em nível. Sem placa de velocidade, trata-se de",
      alternativas: [
        "via arterial, com limite de 60 km/h",
        "via coletora, com limite de 40 km/h",
        "rodovia de pista dupla, com limite de 110 km/h",
        "via de trânsito rápido, com limite de 80 km/h",
        "via local, com limite de 30 km/h",
      ],
      correta: 3,
      explicacao: "Essas características definem a via de trânsito rápido no Anexo I, e o art. 61 fixa 80 km/h para ela.",
      explicacaoErradas:
        "“via arterial” tem interseções em nível e acesso aos lotes. “via coletora” distribui o trânsito. “rodovia” é via rural. “via local” serve ao acesso local.",
      pegadinha: "Confundir via de trânsito rápido com rodovia.",
      conhecimento: "Lote lindeiro é o que fica ao longo da via.",
    },
    {
      topico: "Classificação das vias",
      subassunto: "Rodovia e estrada",
      dificuldade: 5,
      raciocinio: "Pavimento separa rodovia de estrada.",
      enunciado:
        "Uma via rural de terra, sem pavimento e sem sinalização de velocidade, liga duas fazendas a uma rodovia. Quanto à classificação e aos limites, ela é",
      alternativas: [
        "rodovia, com máxima de 90 km/h e mínima de 45 km/h",
        "via local, com máxima de 30 km/h e mínima de 15 km/h",
        "rodovia de pista simples, com máxima de 100 km/h e mínima de 50 km/h",
        "estrada, com máxima de 80 km/h e sem velocidade mínima definida em lei",
        "estrada, com máxima de 60 km/h e mínima de 30 km/h",
      ],
      correta: 4,
      explicacao: "Pelo Anexo I, estrada é via rural não pavimentada. O art. 61 dá 60 km/h, e o art. 62 dá a metade como mínima.",
      explicacaoErradas:
        "“rodovia” exige pavimento. “via local” é via urbana. “máxima de 80 km/h” erra o valor, e a mínima decorre do art. 62.",
      pegadinha: "Chamar de rodovia qualquer via fora da cidade.",
      conhecimento: "Via rural é gênero, e rodovia e estrada são as suas espécies.",
    },
    {
      topico: "Disposições preliminares",
      subassunto: "Conceito de trânsito",
      dificuldade: 4,
      raciocinio: "O conceito cobre pessoas, veículos e animais.",
      enunciado:
        "Em um trecho, há um rebanho conduzido por um guia, um pedestre parado em uma travessia e um caminhão em operação de descarga. Pelo art. 1º, § 1º, do CTB, há trânsito",
      alternativas: [
        "apenas no caso do caminhão, porque o CTB trata só de veículos",
        "nos três casos, pois a lei abrange pessoas, veículos e animais",
        "apenas nos casos com movimento, o que exclui a operação de descarga",
        "só nos casos do rebanho e do caminhão, pois o pedestre não usa a via",
        "só quando há condutor habilitado, o que exclui o rebanho e o pedestre",
      ],
      correta: 1,
      explicacao:
        "Trânsito é o uso das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para circulação, parada, estacionamento e carga ou descarga.",
      explicacaoErradas:
        "“só de veículos” esquece pessoas e animais. “com movimento” esquece parada e carga ou descarga. “o pedestre não usa a via” contraria a lei. “condutor habilitado” não faz parte do conceito.",
      pegadinha: "Reduzir trânsito a veículo em movimento.",
      conhecimento: "O art. 3º alcança veículos nacionais e estrangeiros.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Vias terrestres (art. 2º)",
      dificuldade: 5,
      raciocinio: "Comparar o item com a letra do art. 2º, palavra por palavra.",
      enunciado:
        "Item no estilo Cebraspe: “Para os efeitos do CTB, são consideradas vias terrestres as praias abertas à circulação pública, as vias internas pertencentes aos condomínios constituídos por unidades autônomas e as vias e áreas de estacionamento de estabelecimentos privados de uso exclusivo.” Esse item está",
      alternativas: [
        "certo, pois reproduz o parágrafo único do art. 2º, sem nenhuma troca",
        "errado, pois as praias só entram no CTB quando forem pavimentadas",
        "errado, pois a lei fala em estabelecimentos privados de uso coletivo",
        "errado, pois as vias internas de condomínio ficam fora do Código",
        "errado, pois só as ruas e rodovias públicas contam como vias terrestres",
      ],
      correta: 2,
      explicacao:
        "O parágrafo único do art. 2º fala em estabelecimentos privados de uso coletivo. O item trocou só essa palavra por “exclusivo”, e isso basta para deixá-lo errado.",
      explicacaoErradas:
        "“sem nenhuma troca” ignora a palavra trocada. “pavimentadas” não está na lei: basta a praia estar aberta à circulação pública. As vias internas de condomínio e as áreas de estacionamento estão no próprio artigo, ao lado das ruas e rodovias.",
      pegadinha: "Palavra trocada: “uso coletivo” virou “uso exclusivo”, no fim da frase.",
      conhecimento: "No Cebraspe, leia o item até a última palavra. Todo o resto da frase estava igual à lei.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Velocidade sem placa (art. 61)",
      dificuldade: 5,
      raciocinio: "Conferir cada número do item com o art. 61, § 1º, II.",
      enunciado:
        "Item no estilo Cebraspe: “Em rodovia de pista simples sem sinalização regulamentadora, a velocidade máxima é de 100 km/h para automóveis, camionetas, caminhonetes e motocicletas e de 90 km/h para os demais veículos, ao passo que, nas estradas, o limite é de 80 km/h.” Esse item está",
      alternativas: [
        "errado, pois nas estradas o limite sem placa é de 60 km/h",
        "certo, pois todos os limites citados constam do art. 61 do CTB",
        "errado, pois na pista simples os automóveis vão até 110 km/h",
        "errado, pois as caminhonetes seguem o limite de 90 km/h",
        "errado, pois as motocicletas têm limite de 90 km/h nas rodovias",
      ],
      correta: 0,
      explicacao:
        "O começo do item está certo: na rodovia de pista simples, 100 km/h para automóveis, camionetas, caminhonetes e motocicletas e 90 km/h para os demais. O erro está no fim: nas estradas, o art. 61, § 1º, II, c, fixa 60 km/h.",
      explicacaoErradas:
        "“todos os limites” não confere, por causa das estradas. 110 km/h é o limite da pista dupla. Caminhonetes e motocicletas ficam no grupo do automóvel, com 100 km/h na pista simples.",
      pegadinha: "Começo certo, final errado: os dois primeiros números batem com a lei, o último não.",
      conhecimento: "Rodovia é via rural pavimentada. Estrada é via rural não pavimentada, com 60 km/h sem placa.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Velocidade mínima (art. 62)",
      dificuldade: 4,
      raciocinio: "Nem todo item tem pegadinha: comparar com o art. 62 antes de marcar errado.",
      enunciado:
        "Item no estilo Cebraspe: “A velocidade mínima não poderá ser inferior à metade da velocidade máxima estabelecida, respeitadas as condições operacionais de trânsito e da via.” Esse item está",
      alternativas: [
        "errado, pois o mínimo é de um terço da velocidade máxima da via",
        "errado, pois a velocidade mínima vale apenas nas vias rurais",
        "errado, pois o mínimo é fixado só por placa, e nunca pela lei",
        "errado, pois o mínimo vale sem olhar as condições do trânsito",
        "certo, pois reproduz o art. 62 do CTB, palavra por palavra",
      ],
      correta: 4,
      explicacao:
        "O item copia o art. 62 sem trocar nada: a velocidade mínima não pode ser inferior à metade da máxima, respeitadas as condições operacionais de trânsito e da via.",
      explicacaoErradas:
        "“um terço” troca a metade. “só nas vias rurais” e “só por placa” criam limites que o artigo não tem. “sem olhar as condições” contraria o final do próprio artigo.",
      pegadinha: "Achar que todo item longo tem uma palavra trocada. Este está certo.",
      conhecimento: "Exemplo: em via com máxima de 80 km/h, a mínima é 40 km/h, se o trânsito e a via permitirem.",
    },
  ],
};

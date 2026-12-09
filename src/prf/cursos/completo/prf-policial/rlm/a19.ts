import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-19",
  resumo: {
    ideia:
      "Estatística organiza dados para mostrar o que eles dizem. Esta aula é a base: tipos de variável, tabelas, frequências e gráficos. São 12 blocos: ramos da estatística; população, amostra e censo; método e dados; variáveis qualitativas; variáveis quantitativas; tabelas, gráficos e séries; distribuição de frequências e classes; tipos de frequência; hastes e histograma; polígono, curva e ogiva; linhas, barras, colunas e setores; outros gráficos.",
    itens: [
      {
        parte: "1. Ramos da estatística",
        termo: "Estatística",
        faz: "É a ciência que coleta, organiza, analisa e interpreta dados de qualquer fenômeno, para ajudar a tomar decisões.",
      },
      {
        termo: "Ramos",
        faz: "A descritiva resume os dados. A inferencial tira conclusões sobre o todo a partir de uma parte.",
        pista: "São três ramos ao todo: descritiva, probabilística e inferencial.",
      },
      {
        termo: "Descritiva ou dedutiva",
        faz: "Coleta, organiza, descreve e resume os dados: monta tabelas e gráficos e calcula medidas como média, valor mínimo, valor máximo e desvio padrão.",
      },
      {
        termo: "Probabilística",
        faz: "Cria o modelo matemático para fenômenos aleatórios, cujo resultado muda de uma observação para outra. Mede a chance de cada evento acontecer.",
      },
      {
        termo: "Inferencial ou indutiva",
        faz: "Analisa e interpreta. Parte da amostra e tira conclusões e previsões sobre a população, conferindo se a amostra representa bem o todo e se o resultado é confiável.",
        pista: "Indutiva vai da parte para o todo. A descritiva só descreve o que foi observado.",
      },
      {
        parte: "2. População, amostra e censo",
        termo: "População e amostra",
        faz: "População é o grupo todo. Amostra é a parte observada. Censo mede todos, e amostragem mede só uma parte.",
        pista: "Ex.: todos os carros que passam num posto da rodovia num mês formam a população; 300 deles, escolhidos ao acaso, formam a amostra.",
      },
      {
        termo: "População finita ou infinita",
        faz: "Finita: tem um número limitado de elementos. Infinita: tem um número muito grande ou sem limite de observações.",
      },
      {
        termo: "Censo",
        faz: "Também chamado recenseamento: estuda todos os elementos da população. Costuma ser caro e demorado; por isso, muitas vezes se estuda só uma amostra.",
      },
      {
        termo: "Censo tem mais entrevistas",
        faz: "O censo ouve todos; a amostra ouve só uma parte. Logo, quem exige mais entrevistas é o censo, nunca a amostra.",
      },
      {
        termo: "Amostragem",
        faz: "É a escolha cuidadosa de quem entra na amostra. A amostra tem de representar a população; um erro na escolha deixa o resultado tendencioso.",
      },
      {
        termo: "Enviar para todos não é censo",
        faz: "Mandar o questionário a todos e receber resposta de só uma parte gera dados de uma amostra, não de um censo. E quem responde por vontade própria pode não representar o grupo.",
      },
      {
        termo: "População-alvo e população referenciada",
        faz: "Alvo: o grupo que se quer estudar (ex.: todos os servidores de um órgão). Referenciada: o grupo que o cadastro alcança (ex.: só quem tem e-mail no cadastro). Cadastro velho ou incompleto deixa as duas diferentes.",
      },
      {
        termo: "Parâmetro e estatística",
        faz: "Parâmetro descreve a população. Estatística, ou estimador, é calculada na amostra.",
        pista: "Ex.: a velocidade média de todos os carros do trecho é parâmetro, quase nunca conhecido. A média dos 300 carros medidos é estatística e serve para estimar o parâmetro.",
      },
      {
        termo: "Parâmetro é fixo",
        faz: "Para a mesma população, o parâmetro é um valor constante. A estatística muda de uma amostra para outra.",
      },
      {
        parte: "3. Método e dados",
        termo: "Método experimental × estatístico",
        faz: "Experimental: mantém fixos todos os fatores e muda um só, para ver o efeito dele (comum na física e na química). Estatístico: quando não dá para controlar os fatores, registra todos e usa os cálculos para medir a influência de cada um (comum nas ciências sociais).",
        pista: "Ex.: para saber por que caiu o número de multas num trecho, não dá para congelar chuva, movimento e fiscalização ao mesmo tempo. Então se registram todos esses fatores e se mede o peso de cada um: método estatístico.",
      },
      {
        termo: "Dados estatísticos",
        faz: "São os valores obtidos na coleta. Organizam-se em variáveis (o que se mede) e observações (o valor medido em cada elemento).",
      },
      {
        termo: "Variável e observação",
        faz: "Variável é o atributo que muda de um elemento para outro (ex.: idade do condutor). Observação é o valor dela num elemento (ex.: 34 anos).",
      },
      {
        termo: "Univariados, bivariados e multivariados",
        faz: "Uni: uma observação por elemento (só o peso). Bi: duas (peso e altura). Multi: mais de duas (peso, altura, idade e sexo).",
      },
      {
        termo: "Dados brutos e rol",
        faz: "Dados brutos estão como foram coletados. Rol é a lista em ordem.",
        pista: "Ex.: 7, 3, 9, 3 são dados brutos; 3, 3, 7, 9 é o rol (ordem crescente). Também vale rol em ordem decrescente.",
      },
      {
        termo: "Tabela primitiva",
        faz: "É a tabela com os dados brutos, fora de ordem. Informa pouco; por isso se monta o rol.",
      },
      {
        termo: "O que o rol mostra",
        faz: "No rol se vê na hora o menor e o maior valor e quais valores se repetem mais.",
      },
      {
        parte: "4. Variáveis qualitativas",
        termo: "Variável estatística",
        faz: "É a característica que se quer pesquisar. Divide-se em qualitativa e quantitativa.",
      },
      {
        termo: "Variável qualitativa",
        faz: "Nominal não tem ordem: tipo de veículo. Ordinal tem ordem: leve, moderada, grave.",
        pista: "Também chamada categórica: descreve uma qualidade (atributo), não uma quantidade.",
      },
      {
        termo: "Qualitativa nominal",
        faz: "As categorias não têm ordem. Ex.: cor do carro, estado civil, sexo, tipo de infração.",
      },
      {
        termo: "Qualitativa ordinal",
        faz: "As categorias têm uma ordem. Ex.: escolaridade (fundamental, médio, superior), risco baixo, médio ou alto, hotel de 1 a 5 estrelas.",
      },
      {
        termo: "Estado civil e sexo",
        faz: "São qualitativas nominais. Sexo tem só duas categorias, mas na classificação básica entra como nominal.",
      },
      {
        termo: "Número que é rótulo",
        faz: "CEP, placa, telefone e número de rodovia têm dígitos, mas não medem quantidade: são qualitativos. Não faz sentido somar dois CEPs.",
      },
      {
        parte: "5. Variáveis quantitativas",
        termo: "Variável quantitativa",
        faz: "Discreta vem de contagem: número de feridos. Contínua vem de medida: velocidade.",
        pista: "Responde à pergunta “quanto?”, com números obtidos por contagem ou por medida.",
      },
      {
        termo: "Quantitativa discreta",
        faz: "Os valores formam um conjunto finito ou que se pode enumerar; em geral vêm de contagem. Ex.: número de multas, de eixos, de passageiros.",
      },
      {
        termo: "Quantitativa contínua",
        faz: "Os valores formam um intervalo de números reais; vêm de medida. Ex.: peso, altura, tempo, distância. Valores quebrados fazem sentido.",
      },
      {
        termo: "Salário e idade",
        faz: "Em prova, salário (que anda de centavo em centavo) e idade (em anos completos) já foram tratados como quantitativos discretos.",
      },
      {
        termo: "Variável com poucos valores",
        faz: "Se só pode valer 0 ou 130 (ex.: pagar ou não uma multa de R$ 130), é quantitativa discreta.",
      },
      {
        termo: "Faixas continuam quantitativas",
        faz: "Renda dividida em faixas (1 a 3, 3 a 5 salários mínimos…) continua quantitativa: as faixas são classes de números, não categorias.",
      },
      {
        parte: "6. Tabelas, gráficos e séries",
        termo: "Série estatística",
        faz: "É um conjunto de dados da mesma variável, mostrado em tabela ou em gráfico para ficar fácil de entender.",
      },
      {
        termo: "Partes da tabela",
        faz: "Título (o que é a tabela), cabeçalho (o que há em cada coluna), coluna indicadora (o que há em cada linha), corpo (linhas e colunas com os dados), linhas (traços que guiam a leitura), célula (cada espaço com um dado) e fonte (de onde vieram os dados, no rodapé).",
      },
      {
        termo: "Qualidades do gráfico",
        faz: "Ser simples (sem detalhe inútil), claro (permite ler os valores certos) e verdadeiro, ou verossímil (mostra o fenômeno como ele é).",
      },
      {
        termo: "Séries",
        faz: "Temporal: o tempo varia. Geográfica: o local varia. Específica: o fato varia. Mista: combina essas ideias.",
        pista: "Toda série tem três elementos: tempo, local e fato (espécie). Pergunte: qual deles muda na tabela?",
      },
      {
        termo: "Série temporal",
        faz: "Também chamada cronológica, histórica ou evolutiva. O tempo varia; fato e local ficam fixos. Ex.: acidentes numa rodovia, ano a ano, de 2019 a 2024.",
      },
      {
        termo: "Série geográfica",
        faz: "Também chamada territorial, espacial ou de localização. O local varia; fato e tempo ficam fixos. Ex.: acidentes de 2024 em cada região do país.",
      },
      {
        termo: "Série específica",
        faz: "Também chamada categórica. O fato (a espécie) varia; tempo e local ficam fixos. Ex.: acidentes de 2024 por tipo: colisão, saída de pista, atropelamento.",
      },
      {
        termo: "Série mista",
        faz: "Também chamada composta: junta duas ou mais séries numa tabela de dupla entrada. O nome junta o que varia: fato e tempo dão série específico-temporal; local e tempo dão série geográfico-temporal.",
      },
      {
        termo: "Três ou mais entradas",
        faz: "Séries com três ou mais entradas existem, mas são raras, porque ficam difíceis de mostrar.",
      },
      {
        parte: "7. Distribuição de frequências e classes",
        termo: "Distribuição de frequências",
        faz: "Tabela com cada valor (ou faixa de valores) e quantas vezes ele aparece. É uma série em que fato, local e época ficam fixos.",
      },
      {
        termo: "Distribuição pontual",
        faz: "Também chamada discreta: lista cada valor com a sua frequência. Não perde informação, mas ocupa muito espaço quando há muitos valores.",
      },
      {
        termo: "Distribuição intervalar",
        faz: "Também chamada contínua: agrupa os valores em classes (faixas). Perde o detalhe de cada valor, mas fica mais prática. É a mais usada com variável contínua.",
      },
      {
        termo: "Classes",
        faz: "São faixas de valores. Amplitude = limite superior − limite inferior. O ponto médio é o meio da faixa.",
      },
      {
        termo: "Notação dos intervalos",
        faz: "10 ├ 20: inclui o 10 e não inclui o 20 (fechado à esquerda). 10 ┤ 20: não inclui o 10 e inclui o 20. 10 ├┤ 20: inclui os dois. 10 — 20: não inclui nenhum dos dois.",
        pista: "O tracinho em pé fica do lado do número que entra na classe.",
      },
      {
        termo: "Número de classes",
        faz: "Regra de Sturges: k = 1 + 3,3 × log n (n = número de dados). Com até 50 dados, também se usa k = √n.",
        pista: "Ex.: n = 36 dá √36 = 6 classes. Com n = 32: log 32 ≈ 1,505; 1 + 3,3 × 1,505 ≈ 5,97 → 6 classes.",
      },
      {
        termo: "Limites de classe",
        faz: "Limite inferior: o menor valor que pode entrar na classe. Limite superior: o maior valor da classe. Em 20 ├ 30, os limites são 20 e 30.",
      },
      {
        termo: "Amplitude da classe",
        faz: "h = limite superior − limite inferior. Também é a distância entre os limites inferiores de duas classes seguidas. Nem sempre é igual em todas as classes.",
      },
      {
        termo: "Amplitude total",
        faz: "AT = limite superior da última classe − limite inferior da primeira. Se todas as classes têm a mesma amplitude: AT = h × k.",
        pista: "Ex.: 4 classes de amplitude 10, de 0 a 40: AT = 40 − 0 = 40 = 10 × 4.",
      },
      {
        termo: "Montar as classes",
        faz: "Divida a distância entre o menor e o maior dado pelo número de classes. Se os limites têm de ser inteiros, arredonde para cima.",
        pista: "Ex.: dados de 42 a 79 em 5 classes: 79 − 42 = 37; 37 ÷ 5 = 7,4 → amplitude 8. Classes: 42 ├ 50, 50 ├ 58, 58 ├ 66, 66 ├ 74 e 74 ├ 82.",
      },
      {
        termo: "Ponto médio",
        faz: "Também chamado marca ou representante da classe: (limite inferior + limite superior) ÷ 2. Ex.: em 20 ├ 30, o ponto médio é 25.",
      },
      {
        parte: "8. Tipos de frequência",
        termo: "Frequências",
        faz: "Absoluta é a contagem. Relativa é a contagem ÷ total. Acumulada soma até aquela linha.",
        pista: "Tabela-exemplo deste bloco, tempo de espera em minutos: 0 ├ 10: 3 pessoas; 10 ├ 20: 7; 20 ├ 30: 6; 30 ├ 40: 4. Total: 20.",
      },
      {
        termo: "Frequência absoluta simples",
        faz: "fi é quantos dados caem na classe ou no valor. A soma de todas as fi é o total n. No exemplo: 3 + 7 + 6 + 4 = 20.",
      },
      {
        termo: "Acumulada crescente",
        faz: "Soma as frequências da primeira classe até aquela. Diz quantos dados ficam abaixo do limite superior da classe. No exemplo: 3, 10, 16 e 20.",
      },
      {
        termo: "Acumulada decrescente",
        faz: "Soma daquela classe até a última. Diz quantos dados ficam do limite inferior para cima. No exemplo: 20, 17, 10 e 4.",
      },
      {
        termo: "Frequência relativa simples",
        faz: "fr = fi ÷ n: a parte dividida pelo todo. A soma de todas dá 1, ou 100%. No exemplo: 15%, 35%, 30% e 20%.",
      },
      {
        termo: "Relativa acumulada",
        faz: "Soma das relativas até aquela classe. No exemplo: 15%, 50%, 80% e 100%. Leitura: 80% esperaram menos de 30 minutos.",
      },
      {
        termo: "Densidade de frequência",
        faz: "Frequência da classe (absoluta ou relativa) ÷ amplitude da classe. No exemplo, 1ª classe: 3 ÷ 10 = 0,3 pessoa por minuto.",
      },
      {
        termo: "Relativa × densidade",
        faz: "A relativa divide pelo total n. A densidade divide pela amplitude h. Dividir a frequência absoluta pela amplitude NÃO dá a relativa.",
      },
      {
        termo: "Achar o total pela relativa",
        faz: "Se 27 dados valem 15%, o total é 27 ÷ 0,15 = 180. Daí sai qualquer outra classe: 20% de 180 = 36.",
      },
      {
        termo: "Contar direto nos dados",
        faz: "Para saber quantos são “menores que” um valor, basta contar nos dados, sem montar tabela. Depois divida por n para ter a relativa.",
        pista: "Ex.: em 5, 9, 2, 12, 7, 15, 4, 8, os menores que 8 são 5, 2, 7 e 4: 4 de 8 = 50%. O 8 não entra, porque não é menor que 8.",
      },
      {
        termo: "Total mínimo e máximo",
        faz: "Quando só se conhecem as classes, o menor total possível usa o limite inferior de cada classe; o maior usa o limite superior.",
        pista: "Ex.: 5 dívidas em 0 ├ 10 mil e 3 em 10 ├ 20 mil: no mínimo 5 × 0 + 3 × 10 = 30 mil; sempre abaixo de 5 × 10 + 3 × 20 = 110 mil.",
      },
      {
        parte: "9. Hastes e histograma",
        termo: "Gráfico de hastes",
        faz: "Também chamado de bastões: um traço em pé para cada valor, com altura igual à frequência. Serve para dados não agrupados em classes, em geral discretos. Não perde informação.",
        pista: "Do gráfico se monta a tabela, e da tabela se monta o gráfico.",
      },
      {
        termo: "Histograma",
        faz: "Barras coladas. Com amplitudes diferentes, a altura é a densidade: frequência ÷ amplitude.",
        pista: "Serve para dados agrupados em classes de números (variável quantitativa).",
      },
      {
        termo: "Retângulos do histograma",
        faz: "Um retângulo por classe. A base fica sobre o eixo x, de um limite ao outro da classe; a largura é a amplitude; a altura acompanha a frequência.",
        pista: "A base vem da faixa de valores da classe; não tem nada a ver com curtose.",
      },
      {
        termo: "Área do histograma",
        faz: "A área total é proporcional à soma das frequências. Com amplitudes iguais, basta comparar as alturas.",
      },
      {
        termo: "Total pelo histograma",
        faz: "Com frequências absolutas, o número de observações é a soma das frequências de todas as classes. Ex.: barras de 120, 90, 60 e 30 dão 300 dados.",
      },
      {
        termo: "Ler porcentagens no histograma",
        faz: "Some as classes pedidas. Ex.: se as classes até 25 anos somam 55%, só 45% têm mais de 25 anos, ou seja, menos da metade.",
      },
      {
        termo: "Histograma × colunas",
        faz: "Histograma: barras coladas e classes de números. Gráfico de colunas: barras separadas e categorias (ou valores soltos). Barras com espaço entre si não formam histograma.",
      },
      {
        termo: "Poligonal característica",
        faz: "É o gráfico feito só com o contorno do histograma.",
      },
      {
        termo: "Perda no histograma",
        faz: "Como mostra classes, e não cada dado, o histograma perde parte da informação.",
      },
      {
        parte: "10. Polígono, curva e ogiva",
        termo: "Polígono de frequências",
        faz: "Linha que liga os pontos médios do topo de cada retângulo do histograma. Inclui uma classe antes da primeira e outra depois da última, ambas com frequência zero, para a linha tocar o eixo.",
        pista: "Ex.: classes 10 ├ 20 e 20 ├ 30 com 3 e 7: pontos em (15; 3) e (25; 7). A linha começa em (5; 0) e termina em (35; 0).",
      },
      {
        termo: "Área do polígono",
        faz: "Também é proporcional à soma das frequências, como a do histograma.",
      },
      {
        termo: "Curva de frequências",
        faz: "É o polígono “polido”: tiram-se os cantos e a linha fica suave. O polígono mostra o que foi visto; a curva mostra a tendência, como seria com muitos dados.",
      },
      {
        termo: "Frequência polida",
        faz: "fc = (f da classe anterior + 2 × f da classe + f da classe seguinte) ÷ 4.",
        pista: "Ex.: frequências 4, 8 e 6 em classes seguidas: a do meio fica (4 + 2 × 8 + 6) ÷ 4 = 26 ÷ 4 = 6,5.",
      },
      {
        termo: "Curva em sino",
        faz: "Os dados se juntam no meio. Pode ser simétrica ou assimétrica: cauda mais longa à direita (assimetria à direita) ou à esquerda (assimetria à esquerda).",
      },
      {
        termo: "Curva em J",
        faz: "O ponto mais alto fica numa das pontas: distribuição muito assimétrica. Pode aparecer como J ou como J invertido.",
      },
      {
        termo: "Curva em U",
        faz: "Os pontos mais altos ficam nas duas pontas, e o meio é baixo.",
      },
      {
        termo: "Ogiva",
        faz: "É o polígono das frequências acumuladas (crescentes ou decrescentes). Usa os extremos das classes, e não os pontos médios, e começa com frequência zero.",
        pista: "Com a tabela do bloco 8: (0; 0), (10; 3), (20; 10), (30; 16) e (40; 20).",
      },
      {
        parte: "11. Linhas, barras, colunas e setores",
        termo: "Gráfico de linhas",
        faz: "Mostra como um valor muda no tempo (séries temporais): tempo no eixo x, quantidade no eixo y. Com várias linhas, compara grupos ao longo do tempo.",
      },
      {
        termo: "Gráfico de barras",
        faz: "Retângulos deitados, um por categoria, todos com a mesma altura e comprimento proporcional ao dado. Usado para dados qualitativos.",
      },
      {
        termo: "Barras para ordem e contagem",
        faz: "O gráfico de barras também serve para qualitativas ordinais e quantitativas discretas; com as categorias em ordem, dá para ver se há tendência.",
      },
      {
        termo: "Barras ou colunas justapostas",
        faz: "Várias barras lado a lado em cada grupo. Ex.: cada região em anos diferentes. Mostram mais informação num espaço menor.",
      },
      {
        termo: "Gráfico de colunas",
        faz: "Igual ao de barras, mas em pé: retângulos com a mesma largura e altura proporcional ao dado.",
      },
      {
        termo: "Colunas empilhadas",
        faz: "Também chamadas sobrepostas: cada coluna se divide em partes, uma sobre a outra, para mostrar uma segunda variável categórica.",
      },
      {
        termo: "Gráfico de setores",
        faz: "Cada fatia é parte de 360°. Ângulo ÷ 360° dá a fração do total.",
        pista: "Também chamado de pizza: um círculo dividido em fatias, para as frequências relativas de uma variável categórica.",
      },
      {
        termo: "Ângulo do setor",
        faz: "Regra de três: ângulo = fr × 360°. Ex.: 25% → 90°; 40% → 144°. Ao contrário: 72° ÷ 360° = 0,2 = 20%.",
        pista: "Com contagens, divida a parte pelo total antes: 150 de 600 ocorrências = 25% → 90°.",
      },
      {
        termo: "Dados nominais e a moda",
        faz: "Barras, linhas e pizza costumam mostrar dados nominais (categorias). Com categorias, a única medida de centro que faz sentido é a moda: a categoria que mais aparece.",
      },
      {
        parte: "12. Outros gráficos",
        termo: "Gráfico polar",
        faz: "Eixos saindo do centro com ângulos iguais, um para cada valor; uma linha liga os pontos. Serve para séries que se repetem em ciclo, como a chuva de cada mês do ano.",
      },
      {
        termo: "Cartograma",
        faz: "Mapa com dados ligados às áreas. As áreas são preenchidas com pontos, hachuras ou cores, explicadas numa legenda.",
      },
      {
        termo: "Pictograma",
        faz: "Troca números por figuras, com uma legenda dizendo quanto vale cada uma. As figuras têm o mesmo tamanho; um pedaço de figura mostra uma fração.",
        pista: "Ex.: se cada carro desenhado vale 100 veículos, 3 carros e meio valem 350.",
      },
      {
        termo: "Gráfico de dispersão",
        faz: "Pontos num plano: o valor de uma variável dá a posição no eixo x, e o da outra, no eixo y. Serve para ver a relação entre duas variáveis.",
      },
      {
        termo: "Ramos e folhas",
        faz: "Separa cada número em duas partes: o ramo (dezenas e centenas) à esquerda e a folha (a unidade) à direita. Mostra a forma dos dados sem perder nenhum valor.",
        pista: "Ex.: “4 | 1 3 3 8” quer dizer 41, 43, 43 e 48.",
      },
      {
        termo: "Ramos divididos",
        faz: "Cada ramo pode aparecer duas vezes: uma para as folhas de 0 a 4 e outra para as de 5 a 9.",
      },
      {
        termo: "Chave do diagrama",
        faz: "Não há regra única: a chave diz como ler o diagrama. Conforme a chave, o número pode ser partido em mais de duas partes.",
      },
    ],
    cuidado:
      "Número nem sempre é variável quantitativa. Um código, como o de uma rodovia, é só um rótulo. Frequência relativa divide pelo total; densidade divide pela amplitude. Histograma tem barras coladas e classes de números; barras separadas formam gráfico de colunas. O censo ouve todos e por isso exige mais entrevistas que a amostra.",
  },
  questoes: [
    {
      topico: "Tipos de variável",
      subassunto: "Nominal, ordinal, discreta e contínua",
      dificuldade: 4,
      raciocinio: "Gravidade tem ordem, mas não é número. Feridos é contagem.",
      enunciado:
        "Em um levantamento de sinistros, anotam-se a gravidade (leve, moderada ou grave) e o número de feridos de cada ocorrência. Essas variáveis são, respectivamente,",
      alternativas: [
        "qualitativa nominal e quantitativa discreta",
        "qualitativa ordinal e quantitativa contínua",
        "quantitativa contínua e quantitativa discreta",
        "qualitativa nominal e quantitativa contínua",
        "qualitativa ordinal e quantitativa discreta",
      ],
      correta: 4,
      explicacao:
        "Leve, moderada e grave são categorias com ordem: qualitativa ordinal. Número de feridos vem de contagem: quantitativa discreta.",
      explicacaoErradas:
        "“qualitativa nominal e quantitativa discreta” ignora a ordem da gravidade. “qualitativa ordinal e quantitativa contínua” trata contagem como medida. “quantitativa contínua e quantitativa discreta” trata a gravidade como medida numérica. “qualitativa nominal e quantitativa contínua” erra as duas.",
      pegadinha: "Achar que toda categoria é nominal. Se há ordem natural, ela é ordinal.",
      conhecimento: "Contagem gera variável discreta. Medida gera variável contínua.",
    },
    {
      topico: "Distribuição de frequências",
      subassunto: "Frequência relativa acumulada",
      dificuldade: 5,
      raciocinio: "Somar as contagens até 1 infração e dividir pelo total.",
      enunciado:
        "Em 40 abordagens, o número de infrações por veículo foi: 0 em 12 veículos, 1 em 15, 2 em 8 e 3 em 5. A frequência relativa acumulada até 1 infração é",
      alternativas: ["67,5%", "37,5%", "30%", "87,5%", "27%"],
      correta: 0,
      explicacao: "Até 1 infração há 12 + 15 = 27 veículos. 27 ÷ 40 = 67,5%.",
      explicacaoErradas:
        "“37,5%” usa só os 15 veículos com 1 infração. “30%” usa só os 12 sem infração. “87,5%” acumula até 2 infrações. “27%” lê a acumulada absoluta como percentual.",
      pegadinha: "Usar só a linha pedida. Acumulada soma todas as linhas até ela.",
      conhecimento: "Frequência relativa = frequência absoluta ÷ total.",
    },
    {
      topico: "População e amostra",
      subassunto: "Parâmetro e estatística",
      dificuldade: 4,
      raciocinio: "O 88 veio de uma parte dos veículos, e não de todos.",
      enunciado:
        "Para conhecer a velocidade média de todos os veículos de uma rodovia, foram medidos 500 deles, com média de 88 km/h. Esse valor de 88 km/h é",
      alternativas: [
        "um parâmetro, pois descreve toda a população de veículos da rodovia",
        "o resultado de um censo, pois todos os 500 veículos foram medidos",
        "uma estatística, medida na amostra, que estima o parâmetro da população",
        "um parâmetro da amostra, que será igual ao da população se ela for grande",
        "uma variável qualitativa, pois a média resume a velocidade dos veículos",
      ],
      correta: 2,
      explicacao:
        "Os 500 veículos são uma amostra. O que se calcula nela é uma estatística, usada para estimar o parâmetro, que é a média de todos.",
      explicacaoErradas:
        "“um parâmetro, pois descreve toda a população” ignora que só parte foi medida. “o resultado de um censo” exigiria medir todos os veículos da rodovia. “um parâmetro da amostra” mistura os termos e promete igualdade que não existe. “uma variável qualitativa” erra, pois velocidade é quantitativa.",
      pegadinha: "Trocar os termos. Parâmetro é da população, e estatística é da amostra.",
      conhecimento: "Amostra grande melhora a estimativa, mas não garante valor igual ao da população.",
    },
    {
      topico: "Séries estatísticas",
      subassunto: "Identificar o que varia",
      dificuldade: 4,
      raciocinio: "O fato e o ano estão fixos. Só o local muda.",
      enunciado:
        "Uma tabela mostra, para cada unidade da federação, o número de colisões traseiras registradas no ano de 2025. Quanto ao elemento que varia, essa tabela é uma",
      alternativas: [
        "série temporal",
        "série específica",
        "série mista",
        "distribuição de frequências",
        "série geográfica",
      ],
      correta: 4,
      explicacao: "O fato (colisões traseiras) e a época (2025) estão fixos. Só o local varia: série geográfica.",
      explicacaoErradas:
        "“série temporal” exigiria variar o tempo. “série específica” exigiria variar o fato. “série mista” exigiria combinar elementos variando. “distribuição de frequências” agruparia valores de uma variável em faixas.",
      pegadinha: "Olhar para o ano e pensar em temporal. Um ano só não varia.",
      conhecimento: "Uma série tem três elementos: tempo, espaço e espécie.",
    },
    {
      topico: "Histograma",
      subassunto: "Densidade de frequência",
      dificuldade: 5,
      raciocinio: "Com amplitudes diferentes, compare frequência ÷ amplitude.",
      enunciado:
        "Em um histograma de velocidades, cuja área de cada barra é proporcional à frequência, a classe 60 ⊢ 70 km/h tem 18 veículos, e a classe 70 ⊢ 100 km/h tem 36. A altura da barra da segunda classe, em relação à da primeira, é",
      alternativas: ["o dobro", "a metade", "o triplo", "2/3", "3/2"],
      correta: 3,
      explicacao:
        "A altura é a densidade. Primeira: 18 ÷ 10 = 1,8. Segunda: 36 ÷ 30 = 1,2. Razão: 1,2 ÷ 1,8 = 2/3.",
      explicacaoErradas:
        "“o dobro” compara só as frequências, e “a metade” inverte essa comparação. “o triplo” compara só as amplitudes. “3/2” inverte a razão entre as densidades.",
      pegadinha: "Comparar frequências. Uma classe mais larga tem mais veículos e pode ter barra mais baixa.",
      conhecimento: "Densidade = frequência ÷ amplitude da classe.",
    },
    {
      topico: "Gráfico de setores",
      subassunto: "Do ângulo à quantidade",
      dificuldade: 5,
      raciocinio: "O setor é a fração 54 ÷ 360 do total.",
      enunciado:
        "Em um gráfico de setores com 240 ocorrências, o setor de um tipo de infração tem ângulo de 54°. O número de ocorrências desse tipo é",
      alternativas: ["54", "72", "129,6", "36", "15"],
      correta: 3,
      explicacao: "54 ÷ 360 = 0,15. E 0,15 · 240 = 36 ocorrências.",
      explicacaoErradas:
        "“54” toma o ângulo como quantidade. “72” usa 180° como volta completa. “129,6” lê 54° como 54%. “15” é o percentual do setor.",
      pegadinha: "Ler o ângulo como percentual. A volta completa tem 360°.",
      conhecimento: "Ângulo do setor = fração do total · 360°.",
    },
  ],
};

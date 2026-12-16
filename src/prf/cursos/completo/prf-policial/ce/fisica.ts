// Arquivo gerado: não editar à mão (gerar_ce.py, fila do Gemini).
// Itens Certo/Errado no estilo Cebraspe, nível 5, feitos a partir das questões de múltipla escolha do banco.

import type { QuestaoCurso } from "../../tipos";

export const CE_FISICA: QuestaoCurso[] = [
 {
  "id": "ce-pol-fisica-01-01-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Corpo extenso",
  "subassunto": "Travessia completa de ponte",
  "dificuldade": 5,
  "raciocinio": "Somar os comprimentos, converter as duas velocidades e comparar os tempos.",
  "enunciado": "Um bitrem de 25 m de comprimento atravessa uma ponte de 200 m, com velocidade constante de 54 km/h. Se a mesma travessia fosse feita a 90 km/h, o tempo entre o início da entrada e o fim da saída do veículo seria 6 s menor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em uma fila de pessoas passando por uma porta. A fila só terminou de passar quando a última pessoa sai. Com o bitrem é igual: ele só sai da ponte quando a traseira sai.\nFórmula: tempo = distância ÷ velocidade, com distância em metros e velocidade em m/s. A distância é a ponte mais o comprimento do veículo.\nPasso 1: somar a ponte e o veículo. 200 + 25 = 225 m.\nPasso 2: passar as velocidades para m/s, dividindo por 3,6. 54 ÷ 3,6 = 15 m/s e 90 ÷ 3,6 = 25 m/s.\nPasso 3: achar o tempo em cada caso. 225 ÷ 15 = 15 s e 225 ÷ 25 = 9 s.\nPasso 4: comparar. 15 − 9 = 6 s.\nConclusão: a diferença é mesmo de 6 s, como diz o item. Quem esquece os 25 m do veículo acha 13,3 s e 8 s, diferença de 5,3 s, e erra.\nRegra rápida: veículo comprido em ponte ou túnel, some o comprimento dele à distância.",
  "pegadinha": "Usar só os 200 m da ponte e esquecer o comprimento do bitrem.",
  "conhecimento": "Na travessia completa de um corpo extenso, a distância é o comprimento da ponte mais o do corpo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-02-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Referencial",
  "subassunto": "Trajetória e tempo de queda",
  "dificuldade": 5,
  "raciocinio": "Conferir cada parte: trajetória para um, trajetória para outro e, por último, o tempo.",
  "enunciado": "Em uma viatura em movimento retilíneo uniforme, uma lanterna escapa da mão do passageiro. Desprezada a resistência do ar, a trajetória da lanterna é vertical para esse passageiro e parabólica para um agente parado no acostamento, sendo o tempo de queda menor para o agente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine que você deixa cair uma moeda dentro de um ônibus que anda liso. Para você, ela cai reta no pé. Para quem está na calçada, ela cai e anda para a frente ao mesmo tempo.\nRegra: a trajetória depende de quem observa, pois cada observador é um referencial. O tempo não depende: a queda é a mesma para os dois, porque só conta a altura e a gravidade.\nPasso 1: para o passageiro, a lanterna só desce, pois os dois andam juntos para a frente. Trajetória vertical.\nPasso 2: para o agente parado, ela desce e avança com a velocidade da viatura. A soma dos dois movimentos desenha uma curva, a parábola.\nPasso 3: a altura da queda é igual para os dois observadores. Logo, o tempo também é igual.\nConclusão: a parte das trajetórias está perfeita, mas o final falha. O tempo de queda é o mesmo para os dois.\nRegra rápida: mudou o observador, muda a trajetória, mas o relógio marca o mesmo tempo.",
  "pegadinha": "Aceitar o final por causa das duas primeiras partes verdadeiras.",
  "conhecimento": "Trajetória e velocidade dependem do referencial. O intervalo de tempo, na Física clássica, não depende.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-02-2",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Referencial",
  "subassunto": "Repouso e movimento relativos",
  "dificuldade": 5,
  "raciocinio": "Ligar os corpos dois a dois e ver se a posição muda.",
  "enunciado": "Se uma viatura está em repouso em relação ao reboque que a transporta e o reboque está em movimento em relação ao posto de fiscalização, então a viatura está, necessariamente, em movimento em relação ao posto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em uma sacola presa no carrinho do mercado. Ela não se mexe dentro do carrinho, mas anda pelo corredor junto com ele.\nRegra: um corpo está em movimento quando a posição dele muda em relação ao referencial escolhido. Está em repouso quando a posição não muda.\nPasso 1: viatura e reboque. A distância entre eles não muda, então há repouso entre os dois.\nPasso 2: reboque e posto. A posição muda, então há movimento.\nPasso 3: viatura e posto. A viatura vai junto com o reboque, então a posição dela em relação ao posto também muda.\nConclusão: a viatura se move em relação ao posto, e a palavra “necessariamente” está certa, pois não existe outra saída.\nRegra rápida: quem está parado dentro de algo que anda também anda para quem está fora.",
  "pegadinha": "Desconfiar do “necessariamente” e achar que o repouso vale para todos os referenciais.",
  "conhecimento": "Repouso e movimento são conceitos relativos e dependem sempre do referencial.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-03-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Deslocamento",
  "subassunto": "Deslocamento e distância percorrida",
  "dificuldade": 5,
  "raciocinio": "Calcular fim menos começo, somar ida e volta e só então dividir.",
  "enunciado": "Uma viatura parte do km 212 de uma rodovia, segue até o km 260, retorna e para no km 188. Nesse percurso, o módulo do deslocamento escalar corresponde a um quinto da distância percorrida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: se você vai da sala até a cozinha e volta, andou bastante, mas terminou no mesmo lugar. Deslocamento olha só o começo e o fim. Distância percorrida soma cada passo.\nFórmula: deslocamento = posição final − posição inicial. Distância percorrida = soma de todos os trechos, sem sinal. As duas em km.\nPasso 1: deslocamento. 188 − 212 = −24 km. O módulo, que é o valor sem sinal, é 24 km.\nPasso 2: trecho de ida. 260 − 212 = 48 km.\nPasso 3: trecho de volta. 260 − 188 = 72 km.\nPasso 4: distância percorrida. 48 + 72 = 120 km.\nPasso 5: comparar. 24 ÷ 120 = 0,2, que é 1/5.\nConclusão: o módulo do deslocamento é mesmo um quinto da distância. Quem soma 48 + 48 na volta, parando no km 212, erra o trecho de retorno.\nRegra rápida: deslocamento usa só o fim e o começo. Distância percorrida soma tudo.",
  "pegadinha": "Esquecer que a volta passa do ponto de partida e vai até o km 188.",
  "conhecimento": "O deslocamento pode ser negativo e nunca supera, em módulo, a distância percorrida.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-04-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Velocidade média",
  "subassunto": "Metade da distância e metade do tempo",
  "dificuldade": 5,
  "raciocinio": "Inventar uma distância total, achar os tempos e dividir.",
  "enunciado": "Na ida, uma viatura percorreu metade da distância a 60 km/h e a outra metade a 90 km/h. Na volta, pelo mesmo caminho, rodou metade do tempo a 60 km/h e a outra metade a 90 km/h. Nessa situação, a velocidade média foi a mesma na ida e na volta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: se metade do caminho é lenta, você passa mais tempo no trecho lento. Por isso a média cai para perto da velocidade menor.\nFórmula: velocidade média = distância total ÷ tempo total, em km e horas. Não é a média das velocidades.\nPasso 1: escolher uma distância fácil para a ida, como 180 km. São 90 km a cada velocidade.\nPasso 2: achar os tempos da ida. 90 ÷ 60 = 1,5 h e 90 ÷ 90 = 1 h. Total: 2,5 h.\nPasso 3: média da ida. 180 ÷ 2,5 = 72 km/h.\nPasso 4: na volta, os tempos são iguais. Aí sim vale a média simples: (60 + 90) ÷ 2 = 75 km/h.\nConclusão: 72 km/h na ida e 75 km/h na volta. Não são iguais. O descuido é usar a média simples nos dois casos.\nRegra rápida: tempos iguais, média simples. Distâncias iguais, calcule o tempo de cada parte.",
  "pegadinha": "Fazer (60 + 90) ÷ 2 = 75 km/h também para as metades de distância.",
  "conhecimento": "Para duas metades de distância, vm = 2 × v₁ × v₂ ÷ (v₁ + v₂).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-05-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Unidades",
  "subassunto": "Distância percorrida sem atenção à pista",
  "dificuldade": 5,
  "raciocinio": "Converter, achar as duas distâncias e subtrair.",
  "enunciado": "A 126 km/h, um condutor desvia o olhar para o celular durante 2 s. Se ele trafegasse a 90 km/h, a distância percorrida sem atenção à pista, nesse mesmo intervalo, seria 10 m menor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: olhar o celular é como andar de olhos fechados. Quanto mais rápido, mais longe você vai até abrir os olhos.\nFórmula: distância = velocidade × tempo, com velocidade em m/s e tempo em segundos. Para passar de km/h para m/s, divida por 3,6.\nPasso 1: converter as velocidades. 126 ÷ 3,6 = 35 m/s e 90 ÷ 3,6 = 25 m/s.\nPasso 2: distância a 126 km/h. 35 × 2 = 70 m.\nPasso 3: distância a 90 km/h. 25 × 2 = 50 m.\nPasso 4: comparar. 70 − 50 = 20 m.\nConclusão: a redução é de 20 m, e não de 10 m. O 10 vem de parar na diferença das velocidades, 35 − 25 = 10 m/s, e esquecer que foram 2 segundos.\nRegra rápida: 10 m/s são 10 metros em cada segundo. Multiplique sempre pelo tempo.",
  "pegadinha": "Parar em 35 − 25 = 10 e tratar m/s como se fosse metro.",
  "conhecimento": "Para converter km/h em m/s, divide-se por 3,6. No caminho contrário, multiplica-se.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-01-06-1",
  "materia": "fisica",
  "aula": "fisica-01",
  "topico": "Velocidade média",
  "subassunto": "Velocidade média e excesso de velocidade",
  "dificuldade": 5,
  "raciocinio": "Calcular a média, comparar com o limite e ver o que os dados não informam.",
  "enunciado": "Um veículo percorreu 42 km em 20 min, em trecho com limite de 110 km/h, e passou a 100 km/h pelos dois radares fixos do local. Esses dados permitem afirmar que ele excedeu o limite em algum instante, mas não permitem determinar a maior velocidade que atingiu.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: se a média da sua turma foi 8, alguém tirou 8 ou mais, mesmo que você só tenha visto duas notas 6. Com a velocidade é igual: a média conta o que os radares não viram.\nFórmula: velocidade média = distância ÷ tempo, em km e horas.\nPasso 1: passar 20 min para hora. 20 ÷ 60 = 1/3 de hora.\nPasso 2: calcular a média. 42 ÷ 1/3 = 42 × 3 = 126 km/h.\nPasso 3: comparar com o limite. 126 é maior que 110.\nPasso 4: se a média foi 126 km/h, em algum instante a velocidade foi de 126 km/h ou mais. Mas o valor exato do pico não aparece nos dados.\nConclusão: houve excesso em algum momento, e a velocidade máxima fica desconhecida. As duas partes do item estão certas.\nRegra rápida: a velocidade máxima é sempre igual ou maior que a média.",
  "pegadinha": "Confiar só nos radares, que marcaram 100 km/h, ou achar que a máxima foi exatamente 126 km/h.",
  "conhecimento": "A velocidade média de um trecho nunca é maior que a maior velocidade instantânea nele.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-01-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Encontro",
  "subassunto": "Partidas em horários diferentes",
  "dificuldade": 5,
  "raciocinio": "Atualizar a posição da viatura às 14 h 15 min e só então somar as velocidades.",
  "enunciado": "Às 14 h, uma viatura parte do km 30 de uma rodovia, a 80 km/h, no sentido crescente. Às 14 h 15 min, um caminhão parte do km 170, a 70 km/h, no sentido decrescente. Mantidas as velocidades, os dois se cruzarão no km 114, às 15 h 3 min.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: duas pessoas andam uma em direção à outra em um corredor, mas uma sai antes. Primeiro veja onde ela já está quando a outra começa a andar.\nFórmula: distância = velocidade × tempo. Quando os dois vêm de frente, as velocidades se somam, pois os dois “comem” a distância ao mesmo tempo.\nPasso 1: quanto a viatura anda sozinha em 15 min, que é 0,25 h. 80 × 0,25 = 20 km. Às 14 h 15 min ela está no km 50.\nPasso 2: distância que falta entre os dois. 170 − 50 = 120 km.\nPasso 3: velocidade de aproximação. 80 + 70 = 150 km/h.\nPasso 4: tempo até o encontro. 120 ÷ 150 = 0,8 h. Em minutos: 0,8 × 60 = 48 min.\nPasso 5: horário e local. 14 h 15 min + 48 min = 15 h 3 min. Local: 50 + 80 × 0,8 = 50 + 64 = km 114.\nConclusão: hora e local batem com o item. Quem esquece os 15 min de vantagem acha um ponto diferente.\nRegra rápida: coloque os dois no mesmo relógio antes de calcular o encontro.",
  "pegadinha": "Começar a conta às 14 h para os dois, com 140 km de distância.",
  "conhecimento": "Em sentidos opostos, soma-se a velocidade. No mesmo sentido, subtrai-se.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-02-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Encontro",
  "subassunto": "Perseguição com atraso na partida",
  "dificuldade": 5,
  "raciocinio": "Achar a vantagem, dividir pela diferença e calcular a distância de quem partiu do posto.",
  "enunciado": "Um veículo em fuga passa por um posto de fiscalização a 120 km/h. Uma viatura parte do posto 1 min depois e o persegue a 150 km/h. Mantidas essas velocidades e desprezado o tempo de aceleração da viatura, o alcance ocorrerá a 8 km do posto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: um colega sai correndo 1 minuto antes de você. Primeiro veja quanto ele já abriu de vantagem. Depois veja quanto você tira dessa vantagem por minuto.\nFórmula: tempo de alcance = vantagem ÷ diferença das velocidades. A diferença serve porque os dois vão no mesmo sentido.\nPasso 1: vantagem em 1 min. 120 km/h são 120 ÷ 60 = 2 km por minuto. Vantagem: 2 km.\nPasso 2: diferença das velocidades. 150 − 120 = 30 km/h.\nPasso 3: tempo da viatura até o alcance. 2 ÷ 30 = 1/15 de hora, que são 4 min.\nPasso 4: distância da viatura em 4 min. 150 ÷ 60 = 2,5 km por minuto. 2,5 × 4 = 10 km.\nConclusão: o alcance acontece a 10 km do posto, e não a 8 km. O 8 aparece quando se faz 2 km/min × 4 min com o veículo em fuga e se esquece o minuto que ele já tinha andado.\nRegra rápida: no alcance, use o tempo da viatura com a velocidade da viatura.",
  "pegadinha": "Usar os 4 min com a velocidade do fugitivo e achar 8 km.",
  "conhecimento": "No alcance, os dois estão na mesma posição, mas rodaram por tempos diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-03-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Equação horária",
  "subassunto": "Leitura da função da posição",
  "dificuldade": 5,
  "raciocinio": "Separar o que é posição e o que é velocidade na função.",
  "enunciado": "Um móvel obedece à função horária S = −12 + 3t, no SI. Esse movimento é progressivo, e o móvel passa pela origem das posições em t = 4 s, instante em que sua velocidade é nula.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em uma régua no chão. O móvel começa 12 metros antes do zero e anda 3 metros por segundo para a frente.\nFórmula: S = S₀ + v × t. S é a posição em metros, S₀ é a posição inicial, v é a velocidade em m/s e t é o tempo em segundos. O número que acompanha o t é a velocidade.\nPasso 1: ler a velocidade. v = 3 m/s. É positiva, então o movimento é progressivo.\nPasso 2: achar quando passa pela origem, ou seja, S = 0. 0 = −12 + 3t, logo 3t = 12 e t = 4 s.\nPasso 3: ver a velocidade nesse instante. Ela é constante: continua 3 m/s.\nConclusão: o começo está certo, mas o final falha. O que vale zero em t = 4 s é a posição, e não a velocidade. O móvel passa direto pelo marco zero.\nRegra rápida: posição zero é só um lugar. Velocidade zero é estar parado.",
  "pegadinha": "Confundir S = 0 com v = 0.",
  "conhecimento": "No movimento uniforme, a velocidade é a mesma em todos os instantes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-04-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Gráficos",
  "subassunto": "Velocidade média a partir do gráfico v × t",
  "dificuldade": 5,
  "raciocinio": "Calcular as três áreas com sinal, somar e dividir por todo o tempo.",
  "enunciado": "O gráfico velocidade × tempo de um veículo, em trajetória retilínea, indica 15 m/s de 0 a 20 s, zero de 20 s a 30 s e −5 m/s de 30 s a 50 s. No intervalo de 0 a 50 s, a velocidade escalar média desse veículo foi de 4 m/s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: é como uma ida ao mercado. Você anda para a frente, para na fila e volta um pouco. A média conta o quanto você saiu do lugar e todo o tempo gasto, até o tempo parado.\nFórmula: no gráfico v × t, a área de cada trecho é o deslocamento, em metros. Velocidade média = deslocamento total ÷ tempo total.\nPasso 1: primeiro trecho. 15 × 20 = 300 m para a frente.\nPasso 2: segundo trecho. 0 × 10 = 0 m, pois está parado.\nPasso 3: terceiro trecho. −5 × 20 = −100 m, pois está voltando.\nPasso 4: deslocamento total. 300 + 0 − 100 = 200 m.\nPasso 5: média. 200 ÷ 50 = 4 m/s.\nConclusão: o valor do item está certo. Quem soma a volta como se fosse ida acha 400 ÷ 50 = 8 m/s. Quem tira os 10 s parados acha 5 m/s.\nRegra rápida: área abaixo do eixo é volta e entra com sinal de menos.",
  "pegadinha": "Esquecer o sinal negativo da volta ou descontar o tempo parado.",
  "conhecimento": "A velocidade escalar média usa o deslocamento, e não a distância percorrida.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-04-2",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Gráficos",
  "subassunto": "Segmento horizontal em S × t e em v × t",
  "dificuldade": 5,
  "raciocinio": "Perguntar o que fica constante em cada gráfico.",
  "enunciado": "Um segmento paralelo ao eixo dos tempos indica repouso em um gráfico posição × tempo, ao passo que, em um gráfico velocidade × tempo, quando situado acima desse eixo, indica movimento uniforme e progressivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: a mesma linha reta deitada pode contar duas histórias. Tudo depende do que está escrito no eixo em pé.\nRegra: linha deitada significa que a grandeza do eixo vertical não muda com o tempo.\nPasso 1: gráfico posição × tempo. Se a posição não muda, o móvel está parado. É repouso.\nPasso 2: gráfico velocidade × tempo. Se a velocidade não muda, o móvel anda sempre no mesmo ritmo. É movimento uniforme.\nPasso 3: acima do eixo, a velocidade é positiva. Movimento com velocidade positiva é progressivo, ou seja, a favor do sentido da trajetória.\nConclusão: as duas leituras estão certas. O erro comum é olhar só o desenho e dar a mesma resposta para os dois gráficos.\nRegra rápida: antes de ler a linha, leia o nome do eixo vertical.",
  "pegadinha": "Tratar os dois gráficos como iguais por terem o mesmo desenho.",
  "conhecimento": "No gráfico S × t, a inclinação da reta é a velocidade. No gráfico v × t, a área é o deslocamento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-05-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Gráficos",
  "subassunto": "Função horária obtida de dois pontos",
  "dificuldade": 5,
  "raciocinio": "Achar a velocidade e testar a função com um dos pontos: em t = 2 s, 40 − 3 × 2 = 34, e não 40.",
  "enunciado": "Em um gráfico posição × tempo, a reta que representa o movimento de um veículo passa pelos pontos (2 s; 40 m) e (10 s; 16 m). Nesse caso, a função horária do movimento, no SI, é S = 40 − 3t.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: é como ver uma caixa d'água esvaziando. Você olhou o nível no minuto 2, não no começo. Para saber com quanto ela começou, precisa voltar no tempo.\nFórmula: S = S₀ + v × t. A velocidade é v = variação da posição ÷ variação do tempo, em m/s. S₀ é a posição quando t = 0.\nPasso 1: variação da posição. 16 − 40 = −24 m.\nPasso 2: variação do tempo. 10 − 2 = 8 s.\nPasso 3: velocidade. −24 ÷ 8 = −3 m/s.\nPasso 4: achar S₀ com o ponto (2 s; 40 m). 40 = S₀ − 3 × 2, então S₀ = 40 + 6 = 46 m.\nConclusão: a função é S = 46 − 3t. A velocidade do item está certa, mas 40 m é a posição em t = 2 s, e não em t = 0.\nRegra rápida: S₀ só se lê direto quando o ponto tem t = 0.",
  "pegadinha": "Usar a posição do primeiro ponto dado como se fosse a posição inicial.",
  "conhecimento": "S₀ é o valor em que a reta corta o eixo das posições.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-02-06-1",
  "materia": "fisica",
  "aula": "fisica-02",
  "topico": "Velocidade constante",
  "subassunto": "Excesso medido entre dois sensores",
  "dificuldade": 5,
  "raciocinio": "Achar o tempo, a velocidade em km/h e comparar com o limite.",
  "enunciado": "Dois sensores instalados a 1,2 km um do outro registraram a passagem de um veículo às 10 h 15 min 20 s e às 10 h 16 min 8 s. Se o limite do trecho é de 80 km/h, a velocidade média do veículo entre os sensores superou esse limite em 12,5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: é como marcar no relógio quanto tempo alguém leva de um poste a outro. Sabendo a distância e o tempo, você sabe o ritmo.\nFórmula: velocidade = distância ÷ tempo, em m e s. Para passar de m/s a km/h, multiplique por 3,6.\nPasso 1: tempo entre os registros. De 15 min 20 s até 16 min 8 s são 48 s.\nPasso 2: distância em metros. 1,2 km = 1.200 m.\nPasso 3: velocidade. 1.200 ÷ 48 = 25 m/s.\nPasso 4: converter. 25 × 3,6 = 90 km/h.\nPasso 5: excesso em relação ao limite. 90 − 80 = 10 km/h. 10 ÷ 80 = 0,125, que é 12,5%.\nConclusão: o excesso é de 12,5%, como diz o item. Quem divide por 90 no lugar de 80 acha 11,1% e erra.\nRegra rápida: porcentagem de excesso se calcula sobre o limite, e não sobre a velocidade medida.",
  "pegadinha": "Contar o tempo errado na virada do minuto ou dividir o excesso por 90.",
  "conhecimento": "O excesso percentual é a diferença dividida pelo valor de referência, que é o limite.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-01-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Torricelli",
  "subassunto": "Distância de frenagem e obstáculo",
  "dificuldade": 5,
  "raciocinio": "Converter, aplicar Torricelli e subtrair dos 80 m.",
  "enunciado": "Um condutor a 108 km/h aciona os freios quando está a 80 m de um obstáculo, e o veículo passa a desacelerar a 6 m/s², de modo constante, desde o acionamento. Nessa situação, o veículo para a 5 m do obstáculo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: frear é como gastar o saldo do celular. Cada metro consome um pouco da velocidade, até zerar. Queremos saber quantos metros são gastos.\nFórmula: v² = v₀² + 2 × a × d. Aqui v é a velocidade final, v₀ a inicial, em m/s, a é a aceleração em m/s² e d é a distância em metros. Ela serve porque o item não fala em tempo.\nPasso 1: converter. 108 ÷ 3,6 = 30 m/s.\nPasso 2: colocar os números. O veículo para, então v = 0. Como freia, a = −6. Fica 0 = 30² − 2 × 6 × d.\nPasso 3: resolver. 900 = 12 × d, então d = 900 ÷ 12 = 75 m.\nPasso 4: quanto sobra até o obstáculo. 80 − 75 = 5 m.\nConclusão: o veículo para com 5 m de sobra, como diz o item. Quem não eleva a velocidade ao quadrado ou esquece o 2 da fórmula erra a distância.\nRegra rápida: distância de frenagem = velocidade ao quadrado ÷ (2 × desaceleração).",
  "pegadinha": "Esquecer o 2 e achar 900 ÷ 6 = 150 m, concluindo que bateria.",
  "conhecimento": "A equação de Torricelli liga velocidade, aceleração e distância sem usar o tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-02-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Torricelli",
  "subassunto": "Distância de frenagem e quadrado da velocidade",
  "dificuldade": 5,
  "raciocinio": "Achar a razão das velocidades, elevar ao quadrado e multiplicar.",
  "enunciado": "Em determinada pista, um veículo a 80 km/h precisa de 32 m para parar depois de acionados os freios. Mantida a mesma desaceleração, a distância de frenagem desse veículo a 120 km/h será de 48 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um piso quadrado. Se o lado cresce 1,5 vez, a área cresce mais do que isso, porque os dois lados aumentam. A frenagem também cresce com o quadrado.\nFórmula: d = v² ÷ (2 × a). d é a distância, v é a velocidade e a é a desaceleração. Como a é a mesma, só o v² muda.\nPasso 1: quantas vezes a velocidade aumentou. 120 ÷ 80 = 1,5.\nPasso 2: elevar ao quadrado. 1,5² = 2,25.\nPasso 3: multiplicar a distância antiga. 32 × 2,25 = 72 m.\nConclusão: a distância será de 72 m, e não de 48 m. O 48 vem de multiplicar 32 por 1,5, sem elevar ao quadrado.\nRegra rápida: velocidade 1,5 vez maior, frenagem 2,25 vezes maior. Dobrou a velocidade, quadruplicou a frenagem.",
  "pegadinha": "Aumentar a distância na mesma proporção da velocidade, 32 × 1,5 = 48.",
  "conhecimento": "Com a mesma desaceleração, a distância de frenagem é proporcional ao quadrado da velocidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-03-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Classificação",
  "subassunto": "Progressivo, retrógrado, acelerado e retardado",
  "dificuldade": 5,
  "raciocinio": "Calcular v em cada instante e comparar o sinal com o da aceleração.",
  "enunciado": "A velocidade de um móvel obedece à função v = −20 + 4t, no SI. O movimento desse móvel é retrógrado e retardado em t = 3 s e progressivo e acelerado em t = 7 s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um carro dando ré e freando. Ele anda para trás cada vez mais devagar, para e depois segue para a frente ganhando velocidade.\nFórmula: v = v₀ + a × t. v₀ é a velocidade inicial em m/s, a é a aceleração em m/s² e t é o tempo em s. Aqui, v₀ = −20 e a = +4.\nRegra: v positiva é progressivo e v negativa é retrógrado. Sinais iguais de v e a: acelerado. Sinais diferentes: retardado.\nPasso 1: em t = 3 s. v = −20 + 4 × 3 = −8 m/s. Negativa: retrógrado.\nPasso 2: comparar os sinais. v é negativa e a é positiva: retardado.\nPasso 3: em t = 7 s. v = −20 + 4 × 7 = 8 m/s. Positiva: progressivo.\nPasso 4: v e a são positivas: acelerado.\nConclusão: as quatro classificações estão certas. O erro comum é achar que aceleração positiva sempre quer dizer acelerado.\nRegra rápida: compare os sinais de v e a. Iguais, acelera. Diferentes, freia.",
  "pegadinha": "Pensar que a = +4 torna o movimento acelerado também em t = 3 s.",
  "conhecimento": "Aceleração negativa não significa, por si só, movimento retardado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-04-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Gráficos",
  "subassunto": "Distância pela área do gráfico v × t",
  "dificuldade": 5,
  "raciocinio": "Converter, dividir a figura em duas partes e somar as áreas.",
  "enunciado": "No gráfico velocidade × tempo de uma viatura, a velocidade cresce em linha reta de 54 km/h para 90 km/h em 5 s e, nos 10 s seguintes, permanece constante. Nesses 15 s, a viatura percorre 350 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: o gráfico é como um terreno visto de lado. A área dele mostra quantos metros a viatura andou.\nFórmula: área do trapézio = (base menor + base maior) × altura ÷ 2, para o trecho em que a velocidade sobe. Área do retângulo = base × altura, para o trecho constante. Velocidades em m/s e tempo em s.\nPasso 1: converter. 54 ÷ 3,6 = 15 m/s e 90 ÷ 3,6 = 25 m/s.\nPasso 2: primeiro trecho. (15 + 25) × 5 ÷ 2 = 40 × 5 ÷ 2 = 100 m.\nPasso 3: segundo trecho. 25 × 10 = 250 m.\nPasso 4: somar. 100 + 250 = 350 m.\nConclusão: o total é 350 m, como diz o item. Quem usa 15 m/s nos 5 s iniciais acha 325 m, e quem esquece de converter acha um número bem maior.\nRegra rápida: velocidade que sobe em linha reta, use a média das duas pontas vezes o tempo.",
  "pegadinha": "Usar a velocidade inicial em todo o primeiro trecho.",
  "conhecimento": "No gráfico v × t, a área até o eixo do tempo é numericamente igual ao deslocamento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-05-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Parada total",
  "subassunto": "Reação mais frenagem",
  "dificuldade": 5,
  "raciocinio": "Somar as duas distâncias e comparar com os 50 m.",
  "enunciado": "A 72 km/h, um condutor avista um animal parado na pista, 50 m à frente. Ele leva 1,5 s para acionar os freios e, a partir daí, o veículo desacelera a 8 m/s². Nessas condições, o veículo para antes de atingir o animal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: entre ver o perigo e pisar no freio passa um tempo. Nesse tempo, o carro continua na mesma velocidade, como se nada tivesse acontecido.\nFórmula: distância total = reação + frenagem. Reação: d = v × t. Frenagem: d = v² ÷ (2 × a). Velocidade em m/s, tempo em s e desaceleração em m/s².\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s.\nPasso 2: distância na reação. 20 × 1,5 = 30 m.\nPasso 3: distância na frenagem. 20² ÷ (2 × 8) = 400 ÷ 16 = 25 m.\nPasso 4: somar. 30 + 25 = 55 m.\nConclusão: são necessários 55 m, e só há 50 m. O veículo atinge o animal. Quem conta apenas a frenagem acha 25 m e pensa que sobra espaço.\nRegra rápida: distância de parada é reação mais frenagem. Nunca esqueça a primeira.",
  "pegadinha": "Calcular só os 25 m da frenagem e esquecer os 30 m da reação.",
  "conhecimento": "Na reação o movimento é uniforme. Na frenagem é uniformemente variado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-06-1",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Função horária",
  "subassunto": "Aceleração e instante da inversão",
  "dificuldade": 5,
  "raciocinio": "Comparar com a fórmula, dobrar o número do t² e testar v = 0.",
  "enunciado": "Um móvel se desloca segundo a função S = 8 − 12t + 3t², no SI. Esse móvel inverte o sentido do movimento em t = 2 s e tem aceleração constante de 3 m/s².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a função é como uma receita pronta. Cada número tem um lugar certo, e o número do t² vem dividido por 2.\nFórmula: S = S₀ + v₀ × t + (a ÷ 2) × t². S₀ é a posição inicial em m, v₀ é a velocidade inicial em m/s e a é a aceleração em m/s². E a velocidade é v = v₀ + a × t.\nPasso 1: ler a velocidade inicial. v₀ = −12 m/s.\nPasso 2: ler a aceleração. a ÷ 2 = 3, então a = 6 m/s².\nPasso 3: achar a inversão, que acontece quando v = 0. 0 = −12 + 6t, então t = 2 s.\nConclusão: o instante da inversão está certo, mas a aceleração é 6 m/s², e não 3 m/s². O descuido é copiar o número do t² sem multiplicar por 2.\nRegra rápida: a aceleração é o dobro do número que acompanha o t².",
  "pegadinha": "Copiar o 3 do t² como aceleração.",
  "conhecimento": "Há inversão de sentido no instante em que a velocidade se anula e troca de sinal.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-03-06-2",
  "materia": "fisica",
  "aula": "fisica-03",
  "topico": "Função horária",
  "subassunto": "Volta à posição inicial",
  "dificuldade": 5,
  "raciocinio": "Substituir t = 6 na posição e na velocidade.",
  "enunciado": "Um móvel obedece à função S = 4 + 6t − t², no SI. Em t = 6 s, ele volta a passar pela posição inicial, com velocidade de mesmo módulo que a velocidade inicial, mas de sentido contrário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em uma bola que sobe uma rampa lisa e desce de volta. Ela passa pelo ponto de partida com a mesma rapidez com que saiu, só que voltando.\nFórmula: S = S₀ + v₀ × t + (a ÷ 2) × t² e v = v₀ + a × t. Posição em m, velocidade em m/s e aceleração em m/s².\nPasso 1: ler os dados. S₀ = 4 m, v₀ = 6 m/s e a ÷ 2 = −1, então a = −2 m/s².\nPasso 2: posição em t = 6 s. 4 + 6 × 6 − 6² = 4 + 36 − 36 = 4 m. É a posição inicial.\nPasso 3: velocidade em t = 6 s. 6 − 2 × 6 = −6 m/s.\nPasso 4: comparar. 6 e −6 têm o mesmo tamanho e sinais opostos.\nConclusão: o item está de acordo com a conta nas duas partes. Quem usa a = −1 acha v = 0 e erra.\nRegra rápida: com aceleração constante, o móvel volta ao mesmo ponto com a mesma rapidez, em sentido contrário.",
  "pegadinha": "Usar a = −1 m/s² e achar velocidade zero em t = 6 s.",
  "conhecimento": "O sinal da velocidade indica o sentido. O módulo indica a rapidez.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-01-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Queda livre",
  "subassunto": "Distância no último segundo",
  "dificuldade": 5,
  "raciocinio": "Calcular a queda em 3 s e em 2 s e subtrair.",
  "enunciado": "Uma pedra, solta do repouso do alto de um viaduto, leva 3 s para atingir o solo. Desprezada a resistência do ar e considerado g = 10 m/s², a pedra percorre 15 m no último segundo de queda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: quem cai vai ficando mais rápido. Então cada segundo rende mais metros que o anterior, como uma bicicleta que desce a ladeira sem freio.\nFórmula: d = g × t² ÷ 2. d é a distância em metros, g é a gravidade em m/s² e t é o tempo em s. Serve porque a pedra parte do repouso.\nPasso 1: distância em 3 s. 10 × 3² ÷ 2 = 90 ÷ 2 = 45 m.\nPasso 2: distância nos 2 primeiros segundos. 10 × 2² ÷ 2 = 40 ÷ 2 = 20 m.\nPasso 3: o último segundo é a diferença. 45 − 20 = 25 m.\nConclusão: no último segundo a pedra percorre 25 m, e não 15 m. O 15 vem de dividir 45 m por 3 s, como se cada segundo tivesse a mesma distância.\nRegra rápida: na queda livre com g = 10, cada segundo rende 5 m, 15 m, 25 m, 35 m, e assim por diante.",
  "pegadinha": "Dividir a queda total em três partes iguais.",
  "conhecimento": "Na queda livre, o movimento é uniformemente acelerado, e as distâncias em tempos iguais crescem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-02-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Queda livre",
  "subassunto": "Queda no vácuo e energia",
  "dificuldade": 5,
  "raciocinio": "Ver em quais fórmulas a massa aparece.",
  "enunciado": "Duas esferas de mesmo raio, uma maciça e outra oca, esta com menor massa, são soltas ao mesmo tempo e da mesma altura em uma câmara de vácuo. As duas atingem o piso no mesmo instante e com a mesma velocidade, mas com energias cinéticas diferentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: sem ar, uma pena e um martelo caem juntos. Mas levar uma martelada dói mais. Chegar junto não é o mesmo que chegar com a mesma energia.\nFórmula: v = g × t, para a velocidade, e Ec = m × v² ÷ 2, para a energia cinética em joules. m é a massa em kg e v é a velocidade em m/s.\nPasso 1: tempo de queda. Depende da altura e da gravidade. A massa não entra, então o tempo é igual.\nPasso 2: velocidade final. v = g × t, com g e t iguais. Velocidades iguais.\nPasso 3: energia cinética. Aqui a massa entra. A esfera maciça tem mais massa, então tem mais energia.\nConclusão: tempo e velocidade iguais, energias diferentes. O item está certo do começo ao fim. O erro comum é achar que, por caírem juntas, tudo é igual.\nRegra rápida: no vácuo, a massa não muda a queda, mas muda a energia.",
  "pegadinha": "Achar que a esfera mais pesada chega primeiro ou que as energias também se igualam.",
  "conhecimento": "A aceleração da queda livre é g para qualquer massa, pois peso e inércia crescem juntos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-03-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Lançamento vertical",
  "subassunto": "Duas passagens pela mesma altura",
  "dificuldade": 5,
  "raciocinio": "Montar a equação da altura, achar os dois tempos e subtrair.",
  "enunciado": "Um objeto é lançado do solo, verticalmente para cima, a 72 km/h. Desprezada a resistência do ar e considerado g = 10 m/s², ele passa duas vezes pela altura de 15 m, com intervalo de 2 s entre uma passagem e outra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: quem joga uma chave para o alto vê a chave passar pela janela duas vezes: uma subindo e outra descendo.\nFórmula: h = v₀ × t − g × t² ÷ 2. h é a altura em m, v₀ é a velocidade de lançamento em m/s, g é a gravidade em m/s² e t é o tempo em s. O menos aparece porque a gravidade puxa para baixo.\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s.\nPasso 2: colocar a altura de 15 m. 15 = 20t − 5t².\nPasso 3: dividir tudo por 5 e arrumar. t² − 4t + 3 = 0.\nPasso 4: achar dois números que somam 4 e multiplicam 3. São 1 e 3. Logo, t = 1 s na subida e t = 3 s na descida.\nPasso 5: intervalo. 3 − 1 = 2 s.\nConclusão: o intervalo é de 2 s, como diz o item. Quem para na primeira resposta da conta perde a passagem da descida.\nRegra rápida: a mesma altura aparece duas vezes, e a soma dos dois tempos é o tempo total de voo.",
  "pegadinha": "Considerar apenas a passagem da subida ou responder 3 s.",
  "conhecimento": "Na mesma altura, a velocidade tem o mesmo módulo na subida e na descida.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-04-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Lançamento vertical",
  "subassunto": "Ponto mais alto e equilíbrio",
  "dificuldade": 5,
  "raciocinio": "Aceitar a primeira parte e testar o equilíbrio pelas forças.",
  "enunciado": "No ponto mais alto de um lançamento vertical, desprezada a resistência do ar, o objeto tem velocidade nula e, por essa razão, encontra-se em equilíbrio nesse instante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: no alto do pulo, por um instante, você não sobe nem desce. Mas ninguém fica flutuando ali. A gravidade continua puxando o tempo todo.\nRegra: um corpo está em equilíbrio quando a soma das forças sobre ele é zero. Ter velocidade zero por um instante não é a mesma coisa.\nPasso 1: velocidade no ponto mais alto. Ela é zero, pois o objeto vai deixar de subir e começar a descer.\nPasso 2: forças no ponto mais alto. O peso continua agindo para baixo, e nada o equilibra.\nPasso 3: aceleração. Se há força, há aceleração. Ela vale g, cerca de 10 m/s², para baixo.\nConclusão: a velocidade é nula, mas o objeto não está em equilíbrio. Se estivesse, ficaria parado no ar.\nRegra rápida: parado por um instante não é equilíbrio. Olhe as forças, não a velocidade.",
  "pegadinha": "Ligar velocidade nula a equilíbrio.",
  "conhecimento": "Em todo o lançamento vertical no vácuo, a aceleração é g, na subida, no topo e na descida.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-05-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Lançamento horizontal",
  "subassunto": "Cálculo da velocidade em perícia",
  "dificuldade": 5,
  "raciocinio": "Separar os dois movimentos e ligá-los pelo tempo.",
  "enunciado": "Em via com limite de 80 km/h, um veículo saiu da pista na horizontal, do alto de um barranco de 7,2 m, e tocou o solo a 30 m da base. Desprezada a resistência do ar e considerado g = 10 m/s², conclui-se, independentemente da massa do veículo, que ele trafegava acima do limite.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: empurre uma moeda para fora da mesa. Ela avança e cai ao mesmo tempo. O tempo da queda manda em tudo: é nele que a moeda consegue avançar.\nFórmula: queda: h = g × t² ÷ 2. Avanço: d = v × t. h e d em metros, g em m/s², t em s e v em m/s. A massa não aparece em nenhuma das duas.\nPasso 1: tempo de queda. 7,2 = 10 × t² ÷ 2, então t² = 7,2 ÷ 5 = 1,44 e t = 1,2 s.\nPasso 2: velocidade na horizontal. 30 = v × 1,2, então v = 30 ÷ 1,2 = 25 m/s.\nPasso 3: converter. 25 × 3,6 = 90 km/h.\nPasso 4: comparar. 90 é maior que 80.\nConclusão: o veículo estava a 90 km/h, acima do limite, e a massa não fez falta. O item está certo. Quem deixa a resposta em 25 e compara com 80 sem converter erra.\nRegra rápida: primeiro ache o tempo pela queda, depois a velocidade pelo avanço.",
  "pegadinha": "Pensar que falta a massa do veículo ou esquecer de converter 25 m/s.",
  "conhecimento": "No lançamento horizontal, o movimento na horizontal é uniforme e o da vertical é queda livre.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-06-1",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Lançamento oblíquo",
  "subassunto": "Ângulos complementares",
  "dificuldade": 5,
  "raciocinio": "Confirmar a soma de 90° e depois comparar quem sobe mais.",
  "enunciado": "Dois projéteis são lançados do solo plano com a mesma velocidade inicial, sob ângulos de 25° e 65° com a horizontal. Desprezada a resistência do ar, os dois têm o mesmo alcance horizontal e permanecem no ar pelo mesmo tempo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dois chutes que caem no mesmo lugar. Um é rasteiro e rápido. O outro sobe muito e demora a cair.\nRegra: ângulos que somam 90° dão o mesmo alcance, se a velocidade inicial for igual. Já o tempo no ar depende só da velocidade na vertical, que é v₀ × seno do ângulo.\nPasso 1: somar os ângulos. 25 + 65 = 90°. Os alcances são iguais.\nPasso 2: comparar a velocidade vertical. O seno de 65° (cerca de 0,91) é maior que o seno de 25° (cerca de 0,42).\nPasso 3: quem sobe mais rápido vai mais alto e demora mais. O projétil de 65° fica mais tempo no ar.\nConclusão: o alcance é mesmo igual, mas o tempo de voo não é. O de 65° fica mais que o dobro do tempo no ar.\nRegra rápida: ângulos que somam 90° empatam no alcance. Na altura e no tempo, ganha o ângulo maior.",
  "pegadinha": "Estender a igualdade do alcance para o tempo de voo.",
  "conhecimento": "O alcance depende do seno do dobro do ângulo. O tempo depende do seno do próprio ângulo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-04-06-2",
  "materia": "fisica",
  "aula": "fisica-04",
  "topico": "Lançamento oblíquo",
  "subassunto": "Velocidade no ponto mais alto",
  "dificuldade": 5,
  "raciocinio": "Separar as duas velocidades e ver qual delas zera.",
  "enunciado": "Um objeto é lançado do solo a 20 m/s, sob ângulo de 60° com a horizontal. Desprezada a resistência do ar e dado cos 60° = 0,5, no ponto mais alto da trajetória a velocidade do objeto é de 10 m/s, e a aceleração continua igual à da gravidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: uma bola chutada para o alto e para a frente para de subir lá em cima, mas não para de avançar. Se parasse, cairia reta.\nFórmula: velocidade horizontal = v₀ × cosseno do ângulo, em m/s. Ela não muda durante o voo, porque nenhuma força age na horizontal.\nPasso 1: velocidade horizontal. 20 × 0,5 = 10 m/s.\nPasso 2: velocidade vertical no ponto mais alto. É zero, pois o objeto deixou de subir.\nPasso 3: velocidade total ali. Sobra só a horizontal: 10 m/s.\nPasso 4: aceleração. A gravidade age o tempo todo, então continua valendo g.\nConclusão: os dois dados do item estão certos. O erro comum é dizer que a velocidade é zero no topo. Isso só vale no lançamento vertical.\nRegra rápida: no topo do lançamento oblíquo, zera só a velocidade vertical.",
  "pegadinha": "Achar que no ponto mais alto a velocidade é nula, como no lançamento vertical.",
  "conhecimento": "O lançamento oblíquo é a soma de um movimento uniforme na horizontal com um variado na vertical.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-01-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Velocidade relativa",
  "subassunto": "Distância da ultrapassagem em relação ao solo",
  "dificuldade": 5,
  "raciocinio": "Achar o tempo com os 25 m e multiplicar por 30 m/s.",
  "enunciado": "Uma viatura de 5 m de comprimento, a 108 km/h, ultrapassa uma carreta de 20 m, que segue no mesmo sentido a 90 km/h. Do início ao fim da ultrapassagem, a viatura percorre 25 m em relação ao solo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: passar por alguém na esteira do aeroporto parece rápido, mas o chão anda também. Enquanto a viatura passa, a carreta continua avançando.\nFórmula: tempo = soma dos comprimentos ÷ diferença das velocidades. Depois, distância no solo = velocidade da viatura × tempo. Metros, m/s e segundos.\nPasso 1: converter. 108 ÷ 3,6 = 30 m/s e 90 ÷ 3,6 = 25 m/s.\nPasso 2: somar os comprimentos. 5 + 20 = 25 m. É quanto a viatura avança em relação à carreta.\nPasso 3: diferença das velocidades. 30 − 25 = 5 m/s.\nPasso 4: tempo da ultrapassagem. 25 ÷ 5 = 5 s.\nPasso 5: distância no solo. 30 × 5 = 150 m.\nConclusão: a viatura percorre 150 m de pista, e não 25 m. Os 25 m valem só em relação à carreta.\nRegra rápida: o tempo sai da velocidade relativa. A distância na pista sai da velocidade real da viatura.",
  "pegadinha": "Confundir o avanço sobre a carreta com a distância na pista.",
  "conhecimento": "No mesmo sentido, a velocidade relativa é a diferença das velocidades.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-02-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Velocidade relativa",
  "subassunto": "Direções perpendiculares",
  "dificuldade": 5,
  "raciocinio": "Reconhecer o ângulo de 90° e aplicar Pitágoras. A unidade pode ficar em km/h.",
  "enunciado": "Dois veículos se aproximam de um cruzamento por vias perpendiculares, um a 54 km/h e o outro a 72 km/h. Nessa situação, a velocidade de um em relação ao outro tem módulo de 90 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: cortar a praça na diagonal é mais curto que dar a volta, mas é mais longo que cada lado. A velocidade relativa aqui é a diagonal.\nFórmula: Pitágoras: v² = v₁² + v₂². v é a velocidade relativa e v₁ e v₂ são as velocidades, todas na mesma unidade. Serve porque as vias formam 90°.\nPasso 1: elevar ao quadrado. 54² = 2.916 e 72² = 5.184.\nPasso 2: somar. 2.916 + 5.184 = 8.100.\nPasso 3: tirar a raiz. √8.100 = 90 km/h.\nConclusão: o módulo é 90 km/h, como diz o item. Quem soma direto acha 126 km/h. Quem subtrai acha 18 km/h. Essas contas só valem quando os veículos estão na mesma reta.\nRegra rápida: mesma reta, some ou subtraia. Em 90°, use Pitágoras.",
  "pegadinha": "Somar 54 + 72 = 126 ou subtrair e achar 18.",
  "conhecimento": "Os números 54, 72 e 90 são 18 vezes o triângulo 3, 4, 5.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-03-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Movimento circular",
  "subassunto": "Velocidade angular e período",
  "dificuldade": 5,
  "raciocinio": "Passar rpm para hertz e calcular as duas grandezas.",
  "enunciado": "Uma roda gira a 900 rotações por minuto. Considerado π = 3, a velocidade angular dessa roda é de 90 rad/s, e seu período é superior a 0,1 s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: frequência é quantas voltas por segundo. Período é quanto tempo leva uma volta só. Quanto mais voltas por segundo, menor o tempo de cada uma.\nFórmula: f = rpm ÷ 60, em hertz. Período: T = 1 ÷ f, em segundos. Velocidade angular: ω = 2 × π × f, em rad/s.\nPasso 1: frequência. 900 ÷ 60 = 15 Hz, ou seja, 15 voltas por segundo.\nPasso 2: velocidade angular. 2 × 3 × 15 = 90 rad/s. Essa parte está certa.\nPasso 3: período. 1 ÷ 15 ≈ 0,067 s.\nPasso 4: comparar. 0,067 é menor que 0,1.\nConclusão: a velocidade angular confere, mas o período é de cerca de 0,067 s, abaixo de 0,1 s. O item falha no final.\nRegra rápida: acima de 10 voltas por segundo, cada volta dura menos de 0,1 s.",
  "pegadinha": "Conferir só a velocidade angular e aceitar o período sem calcular.",
  "conhecimento": "Frequência e período são inversos: f × T = 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-04-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Movimento circular",
  "subassunto": "Pneu sem deslizamento",
  "dificuldade": 5,
  "raciocinio": "Trocar diâmetro por raio e rpm por hertz antes da conta.",
  "enunciado": "Um pneu de 60 cm de diâmetro gira a 600 rotações por minuto, sem deslizar sobre a pista. Considerado π = 3, a velocidade do veículo é de 129,6 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: enrole um barbante em volta do pneu e estique no chão. Esse é o quanto o carro anda em cada volta.\nFórmula: v = 2 × π × R × f. R é o raio em metros e f é a frequência em hertz. O resultado sai em m/s. Serve porque o pneu não desliza.\nPasso 1: achar o raio. O diâmetro é 60 cm, então o raio é a metade: 30 cm = 0,30 m.\nPasso 2: achar a frequência. 600 ÷ 60 = 10 Hz.\nPasso 3: calcular a velocidade. 2 × 3 × 0,30 × 10 = 18 m/s.\nPasso 4: converter. 18 × 3,6 = 64,8 km/h.\nConclusão: a velocidade é de 64,8 km/h. O valor do item, 129,6 km/h, é o dobro e vem de usar o diâmetro no lugar do raio.\nRegra rápida: a fórmula pede raio. Se o item deu diâmetro, divida por 2 antes de tudo.",
  "pegadinha": "Usar 0,60 m como se fosse o raio.",
  "conhecimento": "Sem deslizamento, a velocidade do veículo é igual à velocidade da borda do pneu.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-05-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Movimento circular",
  "subassunto": "Aceleração centrípeta e velocidade",
  "dificuldade": 5,
  "raciocinio": "Escrever o aumento como 1,2, elevar ao quadrado e ver quanto passou de 1.",
  "enunciado": "Se um veículo passar a fazer a mesma curva com velocidade 20% maior, a aceleração centrípeta necessária para mantê-lo na trajetória aumentará 44%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: gire um balde preso a uma corda. Se você gira um pouco mais rápido, a corda puxa bem mais forte do que esse pouco.\nFórmula: a = v² ÷ R. a é a aceleração centrípeta, em m/s², v é a velocidade e R é o raio da curva. Na mesma curva, o R não muda. Só o v² muda.\nPasso 1: transformar 20% a mais em número. 100% + 20% = 120% = 1,2.\nPasso 2: elevar ao quadrado. 1,2² = 1,44.\nPasso 3: transformar em aumento. 1,44 − 1 = 0,44, ou seja, 44% a mais.\nConclusão: o aumento é de 44%, como diz o item. O erro comum é achar que 20% de velocidade dá 20% de aceleração, ou dobrar e dizer 40%.\nRegra rápida: a curva cobra ao quadrado. Um pouco mais de velocidade pede bem mais aderência.",
  "pegadinha": "Esperar 20% ou 40% e desconfiar do 44%.",
  "conhecimento": "A aceleração centrípeta é proporcional ao quadrado da velocidade e inversamente proporcional ao raio.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-06-1",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Transmissão",
  "subassunto": "Polias ligadas por correia",
  "dificuldade": 5,
  "raciocinio": "Multiplicar rotação por raio de um lado e dividir pelo outro raio.",
  "enunciado": "Duas polias, de raios 12 cm e 30 cm, são ligadas por uma correia que não desliza. Se a menor gira a 450 rpm, a maior gira a 180 rpm, e os pontos da borda das duas têm a mesma velocidade linear.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: na bicicleta, a corrente anda igual nas duas coroas. A menor precisa dar mais voltas para acompanhar a maior.\nFórmula: f₁ × R₁ = f₂ × R₂. f é a rotação, em rpm, e R é o raio, em cm. Serve porque a correia leva a mesma velocidade para as duas bordas.\nPasso 1: colocar os números. 450 × 12 = f₂ × 30.\nPasso 2: multiplicar. 450 × 12 = 5.400.\nPasso 3: dividir. 5.400 ÷ 30 = 180 rpm.\nPasso 4: velocidade linear da borda. É a velocidade da correia, igual nas duas.\nConclusão: as duas partes estão certas. Quem inverte a conta faz 450 × 30 ÷ 12 = 1.125 rpm, como se a maior girasse mais rápido.\nRegra rápida: com correia, a velocidade da borda é igual, e a polia maior gira mais devagar.",
  "pegadinha": "Inverter os raios ou achar que as rotações também são iguais.",
  "conhecimento": "Na ligação por correia, a velocidade linear é a mesma e a velocidade angular é diferente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-05-06-2",
  "materia": "fisica",
  "aula": "fisica-05",
  "topico": "Transmissão",
  "subassunto": "Peças presas ao mesmo eixo",
  "dificuldade": 5,
  "raciocinio": "Ver qual grandeza a ligação iguala e aplicar v = ω × R.",
  "enunciado": "Duas engrenagens de raios diferentes, presas ao mesmo eixo, giram com a mesma velocidade angular e, por isso, os pontos da borda de ambas têm a mesma velocidade linear.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um carrossel. Quem está na beirada e quem está perto do centro dão a volta juntos. Mas o da beirada percorre um círculo maior no mesmo tempo, então anda mais rápido.\nFórmula: v = ω × R. v é a velocidade linear em m/s, ω é a velocidade angular em rad/s e R é o raio em m.\nPasso 1: no mesmo eixo, as duas peças dão cada volta juntas. Então ω é igual.\nPasso 2: os raios são diferentes. Na conta v = ω × R, o raio maior dá velocidade maior.\nPasso 3: um exemplo. Com ω = 10 rad/s, raio de 0,1 m dá 1 m/s, e raio de 0,2 m dá 2 m/s.\nConclusão: a velocidade angular é mesmo igual, mas a linear não é. O item troca o caso do eixo pelo caso da correia.\nRegra rápida: mesmo eixo, mesma velocidade angular. Mesma correia, mesma velocidade linear.",
  "pegadinha": "Misturar a ligação por eixo com a ligação por correia.",
  "conhecimento": "Na ligação por eixo, a velocidade linear cresce com o raio.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-01-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Leis de Newton",
  "subassunto": "Inércia na freada",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem faria essa força sobre o passageiro. Ninguém faz.",
  "enunciado": "Em uma freada brusca, o passageiro sem cinto é lançado para a frente porque passa a agir sobre ele uma força de mesmo módulo e de sentido contrário à que freia o veículo, em conformidade com a terceira lei de Newton.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: puxe rápido a toalha debaixo de um copo. O copo não é empurrado, ele só fica para trás, pois tende a continuar como estava. Na freada acontece o mesmo.\nRegra: a primeira lei de Newton, a da inércia, diz que um corpo mantém a velocidade que tinha enquanto nenhuma força a mudar.\nPasso 1: antes da freada, o passageiro e o carro andam juntos, na mesma velocidade.\nPasso 2: o freio age sobre o carro. O passageiro sem cinto quase não recebe força para parar.\nPasso 3: o carro perde velocidade, e o passageiro segue adiante com a velocidade antiga.\nConclusão: ninguém empurra o passageiro para a frente. É inércia, a primeira lei. A terceira lei fala de pares de forças em corpos diferentes: a reação à força do chão sobre os pneus age no chão, e não no passageiro.\nRegra rápida: foi para a frente na freada, é inércia. Não procure força empurrando.",
  "pegadinha": "Aceitar a terceira lei porque a frase “mesmo módulo e sentido contrário” está bem escrita.",
  "conhecimento": "Ação e reação têm o mesmo módulo, sentidos opostos e agem em corpos diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-02-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Leis de Newton",
  "subassunto": "Forças e acelerações na colisão",
  "dificuldade": 5,
  "raciocinio": "Usar a terceira lei para as forças e a segunda para as acelerações.",
  "enunciado": "Na colisão frontal entre um carro de 1.000 kg e um caminhão de 12.000 kg, desprezadas as demais forças, os dois veículos exercem um sobre o outro forças de mesmo módulo, mas a aceleração média do carro é 12 vezes a do caminhão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: se um adulto e uma criança de patins se empurram, a força é a mesma nas duas mãos. Mas a criança sai muito mais rápido, porque é mais leve.\nFórmula: terceira lei: as forças de ação e reação têm o mesmo valor. Segunda lei: a = F ÷ m. a é a aceleração em m/s², F é a força em N e m é a massa em kg.\nPasso 1: pela terceira lei, a força no carro é igual à força no caminhão. Chame de F.\nPasso 2: aceleração do carro. F ÷ 1.000.\nPasso 3: aceleração do caminhão. F ÷ 12.000.\nPasso 4: comparar. 12.000 ÷ 1.000 = 12. A do carro é 12 vezes maior.\nConclusão: forças iguais e acelerações diferentes, como diz o item. O erro comum é achar que o caminhão bate mais forte. Ele só sofre menos o efeito.\nRegra rápida: na batida, a força é igual para os dois. Quem tem menos massa sofre mais.",
  "pegadinha": "Achar que o caminhão faz uma força 12 vezes maior.",
  "conhecimento": "Para a mesma força, a aceleração é inversamente proporcional à massa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-03-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Leis de Newton",
  "subassunto": "Resultante e velocidade final",
  "dificuldade": 5,
  "raciocinio": "Subtrair, dividir pela massa, multiplicar pelo tempo e converter.",
  "enunciado": "Um veículo de 1.500 kg, inicialmente em repouso em pista horizontal, recebe das rodas motrizes uma força constante de 5.400 N e sofre resistências que somam 900 N. Mantidas essas forças, o veículo atinge 108 km/h em 10 s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: empurrar um carrinho com a roda emperrada rende menos, porque parte da sua força é gasta na roda. Só o que sobra acelera o carrinho.\nFórmula: força resultante = massa × aceleração, ou a = F ÷ m. F em newtons, m em kg e a em m/s². Depois, v = a × t, pois ele parte do repouso.\nPasso 1: força que sobra. 5.400 − 900 = 4.500 N.\nPasso 2: aceleração. 4.500 ÷ 1.500 = 3 m/s².\nPasso 3: velocidade depois de 10 s. 3 × 10 = 30 m/s.\nPasso 4: converter. 30 × 3,6 = 108 km/h.\nConclusão: o veículo chega a 108 km/h em 10 s, como diz o item. Quem esquece as resistências usa 5.400 N, acha 3,6 m/s² e chega a quase 130 km/h.\nRegra rápida: antes de dividir pela massa, desconte tudo o que segura o veículo.",
  "pegadinha": "Usar os 5.400 N inteiros, sem tirar as resistências.",
  "conhecimento": "A segunda lei usa a força resultante, e não só a força do motor.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-04-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Atrito",
  "subassunto": "Velocidade pelas marcas de frenagem",
  "dificuldade": 5,
  "raciocinio": "Achar a desaceleração, aplicar Torricelli, tirar a raiz e converter.",
  "enunciado": "Em pista plana com limite de 80 km/h, um veículo com as rodas travadas deixou marcas de frenagem de 36 m até parar. Considerados g = 10 m/s² e coeficiente de atrito cinético de 0,8, conclui-se que, no início das marcas, ele trafegava abaixo do limite da via.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a marca no asfalto é como o rastro de quem escorregou no piso. Quanto mais longo o rastro, mais rápido a pessoa vinha.\nFórmula: desaceleração: a = μ × g. Velocidade inicial: v² = 2 × a × d. μ é o atrito, sem unidade, g em m/s², d em metros e v em m/s.\nPasso 1: desaceleração. 0,8 × 10 = 8 m/s².\nPasso 2: velocidade ao quadrado. 2 × 8 × 36 = 576.\nPasso 3: tirar a raiz. √576 = 24 m/s.\nPasso 4: converter. 24 × 3,6 = 86,4 km/h.\nPasso 5: comparar. 86,4 é maior que 80.\nConclusão: o veículo vinha a 86,4 km/h, acima do limite. Quem esquece de converter compara 24 com 80 e acha que estava tudo bem.\nRegra rápida: resposta em m/s não se compara com placa em km/h. Multiplique por 3,6.",
  "pegadinha": "Parar em 24 m/s e comparar direto com 80 km/h.",
  "conhecimento": "Na perícia, o comprimento das marcas e o atrito permitem estimar a velocidade mínima do veículo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-04-2",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Atrito",
  "subassunto": "Massa e distância de frenagem",
  "dificuldade": 5,
  "raciocinio": "Montar a desaceleração e ver que a massa se cancela.",
  "enunciado": "Em pista plana e com o mesmo coeficiente de atrito cinético, a distância percorrida por um veículo com as rodas travadas, até parar, independe da massa do veículo, mas é proporcional ao quadrado da velocidade inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: um veículo mais pesado é mais difícil de parar, mas também aperta mais o chão, e o atrito cresce junto. As duas coisas se compensam.\nFórmula: d = v² ÷ (2 × μ × g). d é a distância em metros, v é a velocidade em m/s, μ é o atrito e g é a gravidade. Repare: não há massa na fórmula.\nPasso 1: força de atrito em pista plana. μ × m × g.\nPasso 2: desaceleração. É a força dividida pela massa: μ × m × g ÷ m = μ × g. A massa some.\nPasso 3: colocar em Torricelli. d = v² ÷ (2 × μ × g).\nPasso 4: testar com números. Com μ = 0,8, a 20 m/s são 400 ÷ 16 = 25 m. A 40 m/s são 1.600 ÷ 16 = 100 m, quatro vezes mais.\nConclusão: a massa não altera a distância, e a velocidade pesa ao quadrado. O item está certo. Quem pensa só no peso acha que o mais pesado sempre para mais longe.\nRegra rápida: roda travada em pista plana, a massa corta.",
  "pegadinha": "Desconfiar do “independe da massa” por pensar em caminhão carregado.",
  "conhecimento": "Na prática, caminhões podem precisar de mais distância por causa do sistema de freios, e não desta fórmula.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-05-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Resultante centrípeta",
  "subassunto": "Atrito necessário na curva",
  "dificuldade": 5,
  "raciocinio": "Calcular as duas forças e ver qual é maior.",
  "enunciado": "Um veículo de 1.000 kg percorre, a 72 km/h, uma curva plana de raio 80 m, em pista com coeficiente de atrito estático de 0,45. Considerado g = 10 m/s², o atrito é suficiente para mantê-lo na trajetória.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: na curva, o chão segura o carro pelos pneus, como uma mão segurando pela corda. Se a curva pede mais força do que a mão aguenta, o carro escapa.\nFórmula: força que a curva pede: F = m × v² ÷ R. Força que o atrito aguenta: F = μ × m × g. Massa em kg, v em m/s, R em metros e força em N.\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s.\nPasso 2: força pedida. 1.000 × 20² ÷ 80 = 400.000 ÷ 80 = 5.000 N.\nPasso 3: força máxima do atrito. 0,45 × 1.000 × 10 = 4.500 N.\nPasso 4: comparar. A curva pede 5.000 N, e o chão só oferece 4.500 N.\nConclusão: faltam 500 N, então o veículo derrapa. O atrito não é suficiente. Nessa pista, a velocidade máxima seria de cerca de 19 m/s, ou 68 km/h.\nRegra rápida: compare o que a curva pede com o que o atrito aguenta.",
  "pegadinha": "Aceitar o item porque a diferença é pequena e os 72 km/h parecem seguros.",
  "conhecimento": "A velocidade máxima na curva plana é dada por v² = μ × g × R, sem a massa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-06-06-1",
  "materia": "fisica",
  "aula": "fisica-06",
  "topico": "Tração",
  "subassunto": "Força no engate do reboque",
  "dificuldade": 5,
  "raciocinio": "Achar a aceleração do conjunto e depois isolar o reboque.",
  "enunciado": "Em pista horizontal, uma viatura de 2.000 kg puxa um reboque de 1.000 kg. A força motriz é de 7.500 N, e as resistências são de 900 N na viatura e de 600 N no reboque. Nessa situação, a força de tração no engate é de 2.000 N.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: quem puxa um carrinho de feira precisa vencer o peso que acelera e também a roda que arrasta. O engate faz os dois serviços.\nFórmula: força resultante = massa × aceleração. Primeiro se usa no conjunto, para achar a aceleração. Depois se usa só no reboque, para achar a tração T. Forças em N, massas em kg.\nPasso 1: força que sobra no conjunto. 7.500 − 900 − 600 = 6.000 N.\nPasso 2: aceleração do conjunto. 6.000 ÷ (2.000 + 1.000) = 2 m/s².\nPasso 3: olhar só o reboque. O engate puxa com T, e a resistência segura 600 N. T − 600 = 1.000 × 2.\nPasso 4: resolver. T = 2.000 + 600 = 2.600 N.\nConclusão: a tração é de 2.600 N, e não de 2.000 N. Os 2.000 N aparecem quando se calcula só massa × aceleração e se esquece a resistência do reboque.\nRegra rápida: o engate acelera o reboque e ainda vence a resistência dele. Some as duas partes.",
  "pegadinha": "Parar em 1.000 × 2 = 2.000 N e esquecer os 600 N.",
  "conhecimento": "Em corpos ligados, a aceleração é a mesma para todos, e a tração se acha isolando um deles.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-01-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Trabalho",
  "subassunto": "Força perpendicular ao movimento",
  "dificuldade": 5,
  "raciocinio": "Ver o ângulo entre a força e o movimento e separar módulo de direção.",
  "enunciado": "Em uma curva plana percorrida com velocidade de módulo constante, a força de atrito que mantém o veículo na trajetória não realiza trabalho, embora altere o vetor velocidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: segurar uma sacola e andar no plano não gasta energia da sacola, porque você puxa para cima e ela anda para o lado. Força de lado só muda o rumo.\nFórmula: trabalho = F × d × cosseno do ângulo entre a força e o movimento. F em newtons, d em metros e trabalho em joules.\nPasso 1: na curva, o atrito aponta para o centro.\nPasso 2: o carro anda pela beirada do círculo. A força para o centro e o movimento formam 90°.\nPasso 3: o cosseno de 90° é zero. Trabalho = F × d × 0 = 0.\nPasso 4: mesmo sem trabalho, a força muda a direção do carro. A velocidade é um vetor: tem valor e direção. Mudou a direção, mudou o vetor.\nConclusão: trabalho nulo e vetor velocidade alterado. As duas partes estão certas. O erro comum é achar que, se há força e movimento, sempre há trabalho.\nRegra rápida: força em 90° com o movimento muda o rumo, não a energia.",
  "pegadinha": "Achar que força que muda a velocidade precisa realizar trabalho.",
  "conhecimento": "Trabalho nulo significa energia cinética constante, e não vetor velocidade constante.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-02-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Energia cinética",
  "subassunto": "Aumento percentual com a velocidade",
  "dificuldade": 5,
  "raciocinio": "Dividir as velocidades, elevar ao quadrado e tirar 1.",
  "enunciado": "Um veículo que eleva sua velocidade de 80 km/h para 120 km/h tem a energia cinética aumentada em 50%, mantida a massa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: uma pizza com diâmetro 50% maior tem bem mais que 50% a mais de pizza. Quando a conta é ao quadrado, o aumento dispara.\nFórmula: Ec = m × v² ÷ 2. Ec é a energia em joules, m é a massa em kg e v é a velocidade. Com a massa igual, só o v² muda.\nPasso 1: quantas vezes a velocidade cresceu. 120 ÷ 80 = 1,5.\nPasso 2: elevar ao quadrado. 1,5² = 2,25. A energia fica 2,25 vezes a antiga.\nPasso 3: transformar em aumento. 2,25 − 1 = 1,25, que é 125% a mais.\nConclusão: a energia cinética aumenta 125%, e não 50%. Os 50% são o aumento da velocidade, e o descuido é repetir esse número na energia.\nRegra rápida: energia cinética cresce com o quadrado da velocidade. Dobrou a velocidade, quadruplicou a energia.",
  "pegadinha": "Usar na energia o mesmo percentual da velocidade.",
  "conhecimento": "Ficar 2,25 vezes maior é o mesmo que aumentar 125%.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-03-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Teorema da energia cinética",
  "subassunto": "Força média na redução de velocidade",
  "dificuldade": 5,
  "raciocinio": "Achar as duas energias, subtrair e dividir pela distância.",
  "enunciado": "Um veículo de 1.200 kg reduz sua velocidade de 108 km/h para 72 km/h ao longo de 50 m de pista plana. Nesse trecho, a força resultante média que freou o veículo teve intensidade de 6.000 N.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: a velocidade é um saldo de energia. Frear é gastar parte desse saldo ao longo do caminho. A força diz quanto se gasta por metro.\nFórmula: trabalho da força resultante = energia cinética final − inicial. Energia: m × v² ÷ 2, em joules. Trabalho: F × d, com F em newtons e d em metros.\nPasso 1: converter. 108 ÷ 3,6 = 30 m/s e 72 ÷ 3,6 = 20 m/s.\nPasso 2: energia inicial. 1.200 × 30² ÷ 2 = 540.000 J.\nPasso 3: energia final. 1.200 × 20² ÷ 2 = 240.000 J.\nPasso 4: energia gasta. 540.000 − 240.000 = 300.000 J.\nPasso 5: força média. 300.000 ÷ 50 = 6.000 N.\nConclusão: a força é mesmo de 6.000 N. Quem usa só a diferença das velocidades, 10 m/s, faz 1.200 × 10² ÷ 2 = 60.000 J e acha 1.200 N.\nRegra rápida: calcule cada energia separada e só depois subtraia. Nunca subtraia as velocidades antes do quadrado.",
  "pegadinha": "Elevar ao quadrado a diferença das velocidades.",
  "conhecimento": "A diferença dos quadrados é diferente do quadrado da diferença.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-04-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Potência",
  "subassunto": "Potência, força e velocidade",
  "dificuldade": 5,
  "raciocinio": "Achar a força, aumentá-la e multiplicar pela nova velocidade.",
  "enunciado": "Em pista plana, um veículo desenvolve 16 kW nas rodas para manter 72 km/h constantes. Se, a 108 km/h, a força total de resistência for 2,25 vezes maior, a potência necessária para manter essa velocidade será de 36 kW.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pedalar contra o vento cansa por dois motivos: o vento empurra mais e você ainda quer ir mais rápido. A potência paga os dois.\nFórmula: potência = força × velocidade. Potência em watts, força em newtons e velocidade em m/s. Serve porque, com velocidade constante, a força do motor é igual à resistência.\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s e 108 ÷ 3,6 = 30 m/s.\nPasso 2: força a 72 km/h. 16.000 ÷ 20 = 800 N.\nPasso 3: força a 108 km/h. 800 × 2,25 = 1.800 N.\nPasso 4: nova potência. 1.800 × 30 = 54.000 W = 54 kW.\nConclusão: são necessários 54 kW, e não 36 kW. Os 36 vêm de 16 × 2,25, conta que aumenta a força, mas esquece que a velocidade também aumentou.\nRegra rápida: na potência, multiplique o aumento da força pelo aumento da velocidade. Aqui, 2,25 × 1,5 = 3,375.",
  "pegadinha": "Multiplicar os 16 kW só por 2,25.",
  "conhecimento": "Com velocidade constante, a força motriz é igual à soma das resistências.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-05-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Rendimento",
  "subassunto": "Potência dissipada",
  "dificuldade": 5,
  "raciocinio": "Dividir a útil pelo rendimento e subtrair.",
  "enunciado": "Um motor com rendimento de 30% entrega 45 kW às rodas de um veículo. Nessa condição, a potência dissipada pelo motor é de 105 kW.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: de cada R$ 100 de combustível, só R$ 30 viram movimento. Os outros R$ 70 viram calor e barulho. O que chega às rodas é a parte pequena.\nFórmula: rendimento = potência útil ÷ potência total. Potência dissipada = total − útil. Tudo em kW, e o rendimento em decimal.\nPasso 1: escrever o rendimento em decimal. 30% = 0,30.\nPasso 2: achar a potência total. 0,30 = 45 ÷ total, então total = 45 ÷ 0,30 = 150 kW.\nPasso 3: achar a parte perdida. 150 − 45 = 105 kW.\nConclusão: a perda é de 105 kW, como diz o item. O descuido é tirar 70% de 45 e achar 31,5 kW. Os 45 kW já são a parte útil, e não o total.\nRegra rápida: rendimento divide pelo total. Para achar o total, divida a parte útil pelo rendimento.",
  "pegadinha": "Calcular 70% de 45 kW, como se 45 fosse a potência total.",
  "conhecimento": "O rendimento é sempre menor que 1, porque parte da energia se perde em calor.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-07-06-1",
  "materia": "fisica",
  "aula": "fisica-07",
  "topico": "Conservação da energia",
  "subassunto": "Altura e distância na rampa",
  "dificuldade": 5,
  "raciocinio": "Achar a altura pela energia e depois usar o seno de 30°.",
  "enunciado": "Um caminhão sem freios entra a 108 km/h em uma rampa de escape com inclinação de 30°. Desprezados os atritos e considerados g = 10 m/s² e sen 30° = 0,5, o caminhão percorrerá 45 m ao longo da rampa até parar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: subir uma rampa troca velocidade por altura, como um skate na pista. Mas o caminho andado na rampa é mais comprido que a altura ganha.\nFórmula: m × v² ÷ 2 = m × g × h, então h = v² ÷ (2 × g). h é a altura em m e v é a velocidade em m/s. Na rampa: seno do ângulo = altura ÷ distância na rampa.\nPasso 1: converter. 108 ÷ 3,6 = 30 m/s.\nPasso 2: altura alcançada. 30² ÷ (2 × 10) = 900 ÷ 20 = 45 m.\nPasso 3: distância ao longo da rampa. 0,5 = 45 ÷ distância, então distância = 45 ÷ 0,5 = 90 m.\nConclusão: o caminhão percorre 90 m na rampa. Os 45 m são a altura, e o item trocou uma coisa pela outra.\nRegra rápida: a energia dá a altura. Para achar o caminho na rampa, divida pelo seno.",
  "pegadinha": "Parar na altura de 45 m e tratá-la como distância na rampa.",
  "conhecimento": "Sem atrito, a massa do caminhão não interfere na altura alcançada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-01-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Impulso",
  "subassunto": "O que o airbag muda na colisão",
  "dificuldade": 5,
  "raciocinio": "Separar o que é igual (variação) do que muda (tempo).",
  "enunciado": "Em uma colisão, o airbag diminui a força média sobre o ocupante porque reduz a variação da quantidade de movimento do corpo dele.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pegar um ovo no ar puxando a mão para trás não quebra o ovo. Com a mão parada, quebra. O ovo para nos dois casos. A diferença é o tempo da parada.\nFórmula: força média = variação da quantidade de movimento ÷ tempo. Quantidade de movimento é massa × velocidade, em kg·m/s. Tempo em segundos e força em newtons.\nPasso 1: a variação. O corpo sai da velocidade do carro e chega a zero, com ou sem airbag. Ela é igual nos dois casos.\nPasso 2: o tempo. Batendo no painel, o corpo para quase na hora. No airbag, demora mais.\nPasso 3: a conta. Mesma variação dividida por tempo maior dá força menor.\nConclusão: a força cai, mas o motivo é outro: o airbag aumenta o tempo de parada. A variação da quantidade de movimento não muda.\nRegra rápida: airbag, cinto e capacete não mudam quanto você freia. Mudam em quanto tempo.",
  "pegadinha": "Aceitar o motivo trocado porque a primeira parte é verdadeira.",
  "conhecimento": "O impulso é igual à variação da quantidade de movimento e é o mesmo com ou sem airbag.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-02-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Impulso",
  "subassunto": "Força do cinto em relação ao peso",
  "dificuldade": 5,
  "raciocinio": "Converter, achar a força, achar o peso e dividir um pelo outro.",
  "enunciado": "Em uma colisão a 72 km/h, o cinto de segurança leva ao repouso, em 0,14 s, um ocupante de 70 kg. Considerado g = 10 m/s², a força média exercida pelo cinto supera 14 vezes o peso desse ocupante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: parar aos poucos é descer uma escada. Parar de repente é pular do telhado. Quanto menor o tempo, maior a pancada.\nFórmula: força média = massa × variação da velocidade ÷ tempo. Massa em kg, velocidade em m/s, tempo em s e força em N. Peso = massa × g.\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s.\nPasso 2: variação da quantidade de movimento. 70 × 20 = 1.400 kg·m/s.\nPasso 3: força média. 1.400 ÷ 0,14 = 10.000 N.\nPasso 4: peso do ocupante. 70 × 10 = 700 N.\nPasso 5: comparar. 10.000 ÷ 700 ≈ 14,3 vezes.\nConclusão: a força é cerca de 14,3 vezes o peso, então supera 14. O item está certo. Quem não converte a velocidade faz 70 × 72 e acha uma força muito maior.\nRegra rápida: força média na batida é massa × velocidade ÷ tempo de parada.",
  "pegadinha": "Errar a divisão por 0,14 ou comparar a força com a massa no lugar do peso.",
  "conhecimento": "Dividir por um número pequeno, menor que 1, aumenta o resultado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-03-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Colisões",
  "subassunto": "Energia dissipada na colisão inelástica",
  "dificuldade": 5,
  "raciocinio": "Achar a velocidade final, as duas energias e a diferença.",
  "enunciado": "Um carro de 1.000 kg, a 72 km/h, atinge a traseira de outro, de 1.500 kg, que estava parado, e os dois passam a se mover unidos. Desprezadas as forças externas, a colisão dissipa 40% da energia cinética inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: se um carrinho de mercado bate em outro e os dois engancham, seguem juntos e mais devagar. O amasso e o barulho ficaram com parte da energia.\nFórmula: antes = depois, para a quantidade de movimento (massa × velocidade). Energia cinética: m × v² ÷ 2, em joules, com v em m/s.\nPasso 1: converter. 72 ÷ 3,6 = 20 m/s.\nPasso 2: velocidade depois da batida. 1.000 × 20 = (1.000 + 1.500) × v, então v = 20.000 ÷ 2.500 = 8 m/s.\nPasso 3: energia antes. 1.000 × 20² ÷ 2 = 200.000 J.\nPasso 4: energia depois. 2.500 × 8² ÷ 2 = 80.000 J.\nPasso 5: energia perdida. 200.000 − 80.000 = 120.000 J. 120.000 ÷ 200.000 = 60%.\nConclusão: a colisão dissipa 60% da energia. Os 40% do item são a parte que restou, e não a que se perdeu.\nRegra rápida: depois da conta, releia a pergunta: quer o que sobrou ou o que se perdeu?",
  "pegadinha": "Calcular 80.000 ÷ 200.000 = 40% e parar aí.",
  "conhecimento": "Na colisão em que os corpos seguem unidos, a quantidade de movimento se conserva e a energia cinética não.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-03-2",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Colisões",
  "subassunto": "Conservação na colisão perfeitamente inelástica",
  "dificuldade": 5,
  "raciocinio": "Tratar as duas grandezas em separado.",
  "enunciado": "Em uma colisão na qual os veículos seguem unidos, desprezadas as forças externas, a quantidade de movimento do sistema é conservada e a perda de energia cinética é a maior possível para as condições iniciais dadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: duas bolinhas de massa de modelar batem e grudam. Parte da energia foi usada para amassar. Duas bolas de bilhar batem e saltam quase sem perda.\nRegra: sem força externa, a quantidade de movimento total (massa × velocidade) é igual antes e depois, em qualquer colisão. Já a energia cinética só se conserva na colisão elástica.\nPasso 1: os corpos seguem unidos. Essa é a colisão perfeitamente inelástica.\nPasso 2: a quantidade de movimento. Conserva-se, pois as forças da batida são internas ao sistema.\nPasso 3: a energia cinética. Esse é o caso em que mais se perde, porque não há nenhum afastamento depois da batida.\nConclusão: as duas partes estão certas. O erro comum é achar que, se a energia cinética cai, a quantidade de movimento também cai.\nRegra rápida: grudou, perdeu o máximo de energia cinética, mas a quantidade de movimento continua a mesma.",
  "pegadinha": "Pensar que nada se conserva quando há deformação.",
  "conhecimento": "Na colisão perfeitamente inelástica, o coeficiente de restituição é zero.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-04-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Colisões",
  "subassunto": "Coeficiente de restituição no mesmo sentido",
  "dificuldade": 5,
  "raciocinio": "Achar as duas velocidades relativas, dividir e classificar.",
  "enunciado": "Em pista reta, um veículo a 25 m/s atinge a traseira de outro, que seguia no mesmo sentido a 15 m/s. Logo depois da colisão, o de trás passa a 17 m/s e o da frente, a 21 m/s. Essa colisão é parcialmente elástica, com coeficiente de restituição igual a 0,4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: o coeficiente mede quanto os corpos se afastam depois, comparado com quanto se aproximavam antes. Bola que quica alto tem valor perto de 1. Massa de pão que gruda tem valor 0.\nFórmula: e = velocidade de afastamento ÷ velocidade de aproximação. As duas em m/s, e o resultado não tem unidade.\nPasso 1: aproximação. Os dois vão no mesmo sentido, então se subtrai. 25 − 15 = 10 m/s.\nPasso 2: afastamento. 21 − 17 = 4 m/s.\nPasso 3: dividir. 4 ÷ 10 = 0,4.\nPasso 4: classificar. Entre 0 e 1, a colisão é parcialmente elástica.\nConclusão: valor e classificação estão certos. Quem soma as velocidades, como se fosse batida de frente, acha 38 ÷ 40 = 0,95 e erra.\nRegra rápida: e = 1 é elástica, e = 0 é perfeitamente inelástica e, entre os dois, é parcialmente elástica.",
  "pegadinha": "Somar as velocidades em vez de subtrair.",
  "conhecimento": "No mesmo sentido, aproximação e afastamento são diferenças de velocidade. Em sentidos opostos, são somas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-05-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Sistema isolado",
  "subassunto": "Recuo da arma e energia",
  "dificuldade": 5,
  "raciocinio": "Calcular o recuo e depois as duas energias.",
  "enunciado": "Um fuzil de 4 kg, livre para recuar, dispara um projétil de 8 g a 750 m/s. Como as quantidades de movimento do fuzil e do projétil têm o mesmo módulo, as energias cinéticas dos dois também são iguais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: ao pular de um barquinho, você vai para um lado e o barco vai para o outro. O mais leve sai muito mais rápido. E na energia a velocidade conta em dobro, pois está ao quadrado.\nFórmula: massa do fuzil × velocidade do fuzil = massa do projétil × velocidade do projétil. Energia cinética: m × v² ÷ 2. Massa em kg, v em m/s e energia em joules.\nPasso 1: converter. 8 g = 0,008 kg.\nPasso 2: quantidade de movimento do projétil. 0,008 × 750 = 6 kg·m/s.\nPasso 3: recuo do fuzil. 6 ÷ 4 = 1,5 m/s.\nPasso 4: energia do projétil. 0,008 × 750² ÷ 2 = 2.250 J.\nPasso 5: energia do fuzil. 4 × 1,5² ÷ 2 = 4,5 J.\nConclusão: as quantidades de movimento são mesmo iguais em módulo, mas as energias são muito diferentes: 2.250 J contra 4,5 J. O projétil leva 500 vezes mais.\nRegra rápida: mesma quantidade de movimento, mais energia para o corpo mais leve.",
  "pegadinha": "Passar a igualdade da quantidade de movimento para a energia.",
  "conhecimento": "Como o sistema estava parado, a soma das quantidades de movimento continua sendo zero depois do disparo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-08-06-1",
  "materia": "fisica",
  "aula": "fisica-08",
  "topico": "Centro de massa",
  "subassunto": "Posição em relação ao corpo mais leve",
  "dificuldade": 5,
  "raciocinio": "Colocar o zero em um dos corpos e conferir de qual deles a distância é pedida.",
  "enunciado": "Nas extremidades de uma barra de 6 m, de massa desprezível, estão presos dois corpos, um de 2 kg e outro de 4 kg. O centro de massa desse conjunto fica a 2 m do corpo de menor massa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: em uma gangorra com um adulto e uma criança, o apoio precisa ficar mais perto do adulto para equilibrar. O centro de massa é esse ponto de apoio.\nFórmula: posição = (m₁ × x₁ + m₂ × x₂) ÷ (m₁ + m₂). As massas em kg e as posições em metros, contadas a partir de um ponto escolhido.\nPasso 1: escolher o zero no corpo de 2 kg. Então ele está em 0 m e o de 4 kg está em 6 m.\nPasso 2: multiplicar e somar. 2 × 0 + 4 × 6 = 24.\nPasso 3: dividir pela massa total. 24 ÷ (2 + 4) = 24 ÷ 6 = 4 m.\nPasso 4: interpretar. O ponto está a 4 m do corpo de 2 kg e a 2 m do corpo de 4 kg.\nConclusão: os 2 m existem, mas são contados a partir do corpo de maior massa. O item trocou o corpo.\nRegra rápida: o centro de massa fica sempre mais perto do corpo mais pesado.",
  "pegadinha": "Achar os 2 m e ligar ao corpo errado.",
  "conhecimento": "As distâncias até o centro de massa são inversas às massas: 2 kg a 4 m e 4 kg a 2 m.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-01-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Grandezas",
  "subassunto": "Trabalho escalar e impulso vetorial",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a grandeza precisa de direção para ficar completa.",
  "enunciado": "Embora ambos decorram da ação de uma força, o trabalho, obtido a partir do deslocamento, é grandeza escalar, ao passo que o impulso, obtido a partir do intervalo de tempo, é grandeza vetorial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: “gastei R$ 50” fica completo só com o número. “Ande 50 metros” não: falta dizer para onde. O trabalho é do primeiro tipo, e o impulso é do segundo.\nRegra: grandeza escalar precisa só de número e unidade. Grandeza vetorial precisa também de direção e sentido.\nPasso 1: trabalho = força × deslocamento × cosseno do ângulo. O resultado é um número em joules, sem direção. É escalar.\nPasso 2: impulso = força × intervalo de tempo. O tempo é escalar, então o impulso fica com a direção da força. É vetorial.\nConclusão: o item separa certo as duas grandezas. A confusão comum é pensar que, se entrou força na conta, o resultado é sempre vetor.\nRegra rápida: energia, trabalho, potência, massa e tempo são escalares. Força, velocidade, aceleração, impulso e quantidade de movimento são vetores.",
  "pegadinha": "Achar que o trabalho é vetor porque usa força e deslocamento, que são vetores.",
  "conhecimento": "O trabalho pode ser negativo, mas esse sinal não indica direção. Indica que a força se opõe ao movimento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-02-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Soma de vetores",
  "subassunto": "Limites da resultante",
  "dificuldade": 5,
  "raciocinio": "Achar os dois extremos e testar o ângulo reto com Pitágoras.",
  "enunciado": "Sobre um corpo agem apenas duas forças, de 5 N e de 12 N. Conforme o ângulo entre elas, a resultante pode assumir qualquer valor de 7 N a 17 N, e será de 13 N quando as forças forem perpendiculares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: duas pessoas puxam uma caixa. Para o mesmo lado, as forças se somam. Para lados contrários, uma desconta a outra. No meio do caminho, dá um valor entre esses dois.\nFórmula: maior resultante = soma das forças. Menor = diferença. Em 90°, vale Pitágoras: R² = F₁² + F₂². Tudo em newtons.\nPasso 1: maior valor, no mesmo sentido. 12 + 5 = 17 N.\nPasso 2: menor valor, em sentidos opostos. 12 − 5 = 7 N.\nPasso 3: em 90°. 12² + 5² = 144 + 25 = 169.\nPasso 4: tirar a raiz. √169 = 13 N.\nConclusão: os limites e o valor de 13 N estão certos. Quem pensa que força sempre se soma como número só aceita 17 N.\nRegra rápida: a resultante de duas forças fica entre a diferença e a soma delas.",
  "pegadinha": "Desconfiar do “qualquer valor” e achar que só existem a soma e a diferença.",
  "conhecimento": "Ao variar o ângulo de 0° a 180°, a resultante diminui sem saltos, da soma até a diferença.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-03-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Soma de vetores",
  "subassunto": "Forças iguais com ângulo de 60°",
  "dificuldade": 5,
  "raciocinio": "Aplicar a fórmula com o cosseno de 60°, que é 0,5.",
  "enunciado": "Para remover um veículo da pista, dois cabos o puxam com forças de 300 N cada um, e o ângulo entre os cabos é de 60°. Nesse caso, a resultante das duas forças tem intensidade de 300 N.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: dois amigos puxam a mesma caixa, meio abertos. Quanto mais fechado o ângulo, mais um ajuda o outro. Com 60°, eles ajudam bastante.\nFórmula: R² = F₁² + F₂² + 2 × F₁ × F₂ × cosseno do ângulo. Forças em newtons. O cosseno de 60° é 0,5.\nPasso 1: quadrados das forças. 300² + 300² = 90.000 + 90.000 = 180.000.\nPasso 2: terceira parte. 2 × 300 × 300 × 0,5 = 90.000.\nPasso 3: somar. 180.000 + 90.000 = 270.000.\nPasso 4: tirar a raiz. √270.000 ≈ 519 N.\nConclusão: a resultante é de cerca de 519 N. Os 300 N só aparecem quando o ângulo é de 120°. O item usa 60° porque lembra o triângulo de lados iguais.\nRegra rápida: forças iguais em 120° dão resultante igual a cada uma. Em 60°, a resultante é F × √3.",
  "pegadinha": "Lembrar do triângulo equilátero e trocar o caso de 60° pelo de 120°.",
  "conhecimento": "Quanto menor o ângulo entre duas forças, maior a resultante.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-04-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Decomposição",
  "subassunto": "Força inclinada e força normal",
  "dificuldade": 5,
  "raciocinio": "Decompor a força, montar o equilíbrio na vertical e isolar a normal.",
  "enunciado": "Em piso horizontal, uma caixa de 40 kg é puxada por um cabo com força de 200 N, inclinada 30° acima da horizontal, e não perde contato com o piso. Considerados g = 10 m/s² e sen 30° = 0,5, a força normal sobre a caixa é de 400 N.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: quando você puxa uma mala de rodinhas pela alça, parte da força leva para a frente e parte alivia o peso no chão.\nFórmula: parte vertical da força = F × seno do ângulo. Equilíbrio na vertical: normal + parte vertical = peso. Forças em newtons. Peso = massa × g.\nPasso 1: peso da caixa. 40 × 10 = 400 N, para baixo.\nPasso 2: parte vertical do cabo. 200 × 0,5 = 100 N, para cima.\nPasso 3: equilíbrio na vertical. Normal + 100 = 400.\nPasso 4: resolver. Normal = 400 − 100 = 300 N.\nConclusão: a normal é de 300 N, e não de 400 N. O descuido é repetir o hábito de dizer que a normal é igual ao peso. Isso só vale quando nada mais age na vertical.\nRegra rápida: cabo puxando para cima alivia o chão. Cabo empurrando para baixo aperta o chão.",
  "pegadinha": "Igualar a normal ao peso sem olhar a parte vertical do cabo.",
  "conhecimento": "Com a normal menor, o atrito com o piso também diminui.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-05-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Análise dimensional",
  "subassunto": "Newton e watt em unidades de base",
  "dificuldade": 5,
  "raciocinio": "Montar a unidade pela fórmula, uma grandeza de cada vez.",
  "enunciado": "Expressos em unidades de base do Sistema Internacional, o newton equivale a kg·m/s² e o watt equivale a kg·m²/s².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: as unidades derivadas são como receitas. Para ver os ingredientes, você abre a fórmula da grandeza e troca cada parte pela unidade dela.\nRegra: as unidades de base usadas aqui são quilograma (kg), metro (m) e segundo (s). As outras saem das fórmulas.\nPasso 1: newton. Força = massa × aceleração, então kg × m/s² = kg·m/s². Essa parte está certa.\nPasso 2: joule. Trabalho = força × distância, então kg·m/s² × m = kg·m²/s².\nPasso 3: watt. Potência = trabalho ÷ tempo, então kg·m²/s² ÷ s = kg·m²/s³.\nConclusão: o watt é kg·m²/s³. O item deu ao watt a unidade do joule, que é a energia. Faltou dividir pelo segundo.\nRegra rápida: watt é joule por segundo. O segundo a mais sobe o expoente de 2 para 3.",
  "pegadinha": "Trocar a unidade de potência pela de energia.",
  "conhecimento": "Se a unidade não bate nos dois lados de uma fórmula, a fórmula está errada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-05-2",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Análise dimensional",
  "subassunto": "Grandezas diferentes com a mesma unidade",
  "dificuldade": 5,
  "raciocinio": "Reduzir as duas unidades a kg, m e s e comparar.",
  "enunciado": "No Sistema Internacional, o impulso de uma força e a quantidade de movimento de um corpo podem ser expressos na mesma unidade, pois newton × segundo equivale a kg·m/s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: “uma dúzia” e “12 unidades” parecem coisas diferentes, mas valem o mesmo. Com N·s e kg·m/s acontece isso.\nRegra: impulso = força × tempo, em N·s. Quantidade de movimento = massa × velocidade, em kg·m/s. Para comparar, abra o newton em unidades de base.\nPasso 1: abrir o newton. 1 N = 1 kg·m/s².\nPasso 2: multiplicar pelo segundo. kg·m/s² × s = kg·m/s, pois um dos segundos se cancela.\nPasso 3: comparar com a outra. A quantidade de movimento também é kg·m/s.\nConclusão: as unidades são equivalentes, como diz o item. Isso combina com a teoria: o impulso é igual à variação da quantidade de movimento, então as unidades têm de ser iguais.\nRegra rápida: N·s e kg·m/s são a mesma unidade com roupas diferentes.",
  "pegadinha": "Achar que unidades escritas de modo diferente não podem ser iguais.",
  "conhecimento": "O teorema do impulso diz que impulso = variação da quantidade de movimento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-fisica-09-06-1",
  "materia": "fisica",
  "aula": "fisica-09",
  "topico": "Sistema Internacional",
  "subassunto": "Unidades de base e derivadas",
  "dificuldade": 5,
  "raciocinio": "Comparar cada unidade com a lista das sete.",
  "enunciado": "No Sistema Internacional, o kelvin, o ampere e o mol são unidades de base, ao passo que o joule, o pascal e o hertz são unidades derivadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: as unidades de base são como as letras do alfabeto. As derivadas são as palavras montadas com elas.\nRegra: o SI tem sete unidades de base: metro, quilograma, segundo, ampere, kelvin, mol e candela. Todas as outras são derivadas.\nPasso 1: primeiro grupo. Kelvin (temperatura), ampere (corrente elétrica) e mol (quantidade de matéria) estão na lista das sete.\nPasso 2: segundo grupo. Joule = kg·m²/s², pascal = kg/(m·s²) e hertz = 1/s. Todas são montadas a partir das de base.\nConclusão: os dois grupos estão certos. Muita gente erra por achar o ampere e o mol “complicados demais” para serem de base.\nRegra rápida: decore as sete: metro, quilograma, segundo, ampere, kelvin, mol e candela. Fora dessa lista, é derivada.",
  "pegadinha": "Achar que o hertz é de base por ser simples ou que o ampere é derivado.",
  "conhecimento": "O quilograma é a única unidade de base que já traz um prefixo no nome, o “quilo”.",
  "origem": "inedita"
 }
];

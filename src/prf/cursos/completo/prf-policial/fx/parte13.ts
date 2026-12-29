// Arquivo gerado: não editar à mão (gerar_fx.py, fila do Gemini).
import type { QuestaoCurso } from "../../tipos";

export const FX_13: QuestaoCurso[] = [
 {
  "id": "mn-rlm-17-1-20",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos: pertinência, inclusão e partes",
  "subassunto": "Conjunto das partes aplicado duas vezes",
  "dificuldade": 5,
  "raciocinio": "Liste os subconjuntos antes de passar à segunda aplicação.",
  "enunciado": "Se A = {∅} e P indica o conjunto das partes, então P(P(A)) possui exatamente quatro elementos, entre os quais figuram o próprio A e o conjunto {A}.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Uma pasta vazia ainda conta como um objeto na gaveta. Ao fazer uma lista de escolhas, levar essa pasta é diferente de sair sem nada.\nFórmula: P(X) reúne todos os subconjuntos de X. Com n elementos distintos, há 2ⁿ escolhas, pois cada elemento pode entrar ou ficar fora. Aqui n é uma contagem sem unidade.\nPasso 1: A tem um elemento, o vazio. Há 2¹ = 2 escolhas. Assim, P(A) = {∅, A}.\nPasso 2: Agora há dois elementos disponíveis. O total passa a 2² = 2 × 2 = 4.\nPasso 3: Liste as escolhas de P(A). São ∅, {∅}, {A} e {∅, A}. Como {∅} = A, aparecem A e {A}.\nConclusão: Os quatro elementos incluem os dois conjuntos indicados. A afirmação procede.\nRegra rápida: A cada aplicação de P, use como ponto de partida a coleção obtida na etapa anterior.",
  "pegadinha": "Confundir A com o vazio reduz a contagem desde o início.",
  "conhecimento": "O conjunto das partes de uma coleção unitária tem dois elementos e o das partes desse resultado tem quatro.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-17-1-21",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos: pertinência, inclusão e partes",
  "subassunto": "Subconjuntos com inclusão e exclusão obrigatórias",
  "dificuldade": 5,
  "raciocinio": "Retire das escolhas livres os equipamentos com destino fixado.",
  "enunciado": "Entre oito equipamentos distintos, um kit deve incluir os dois rádios, excluir a única câmera e conter ao menos um equipamento além dos rádios. Nessas condições, há exatamente 31 kits possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao arrumar uma mala, deixe dentro o uniforme obrigatório e guarde em casa o objeto proibido. Só as demais peças geram escolhas.\nFórmula: Para n objetos livres, existem 2ⁿ subconjuntos. Cada objeto entra ou fica fora. A letra n conta objetos, sem unidade de medida. As escolhas já impostas não duplicam as possibilidades.\nPasso 1: Separe os dois rádios e a câmera. Sobram 8 − 2 − 1 = 5 equipamentos livres.\nPasso 2: Conte as seleções desses cinco. São 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.\nPasso 3: Exclua a seleção vazia dos extras, que deixaria só os rádios. Restam 32 − 1 = 31 kits.\nConclusão: O total de 31 kits corresponde ao indicado.\nRegra rápida: Conte as decisões livres e desconte as seleções proibidas.",
  "pegadinha": "O kit com os dois rádios é não vazio, mas ainda viola a exigência de um extra.",
  "conhecimento": "Fixar a presença ou a ausência de um elemento elimina uma escolha binária.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-17-1-22",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos: pertinência, inclusão e partes",
  "subassunto": "Recuperação de elementos pela lista de subconjuntos",
  "dificuldade": 5,
  "raciocinio": "Verifique se a lista inclui subconjuntos formados por combinações dos elementos exigidos.",
  "enunciado": "Um conjunto A tem exatamente oito subconjuntos. Se {3, 6} e {6, 9} pertencem ao conjunto das partes de A, então, entre os subconjuntos próprios de A, exatamente dois contêm o elemento 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma gaveta com divisórias. Duas fotografias podem mostrar parte do conteúdo e ainda deixar de fora uma forma de separá-lo.\nFórmula: Um conjunto com n elementos tem 2ⁿ subconjuntos. A letra n conta elementos, sem unidade. Um subconjunto próprio exclui o conjunto inteiro. O total dado permite recuperar n.\nPasso 1: Como 8 = 2 × 2 × 2 = 2³, A tem três elementos.\nPasso 2: Os dois subconjuntos informados exigem 3, 6 e 9. As três vagas ficam preenchidas. Logo, A = {3, 6, 9}.\nPasso 3: Mantendo 6, as escolhas são {6}, {3, 6}, {6, 9} e {3, 6, 9}. Retire o próprio A. Sobram 4 − 1 = 3.\nConclusão: Há três subconjuntos próprios com 6. O total dois deixa de fora o conjunto unitário {6}.\nRegra rápida: Ao listar subconjuntos que contêm certo elemento, comece por ele sozinho.",
  "pegadinha": "Os dois pares citados parecem esgotar os subconjuntos próprios que contêm 6.",
  "conhecimento": "Todo elemento de um conjunto com mais de um elemento forma sozinho um subconjunto próprio.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-17-1-23",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação, radiciação e expressões",
  "subassunto": "Racionalização e cancelamento",
  "dificuldade": 5,
  "raciocinio": "Multiplique cada fração pelo conjugado adequado e compare os termos restantes.",
  "enunciado": "Ao se efetuar a diferença 6 ÷ (√7 − 1) − 6 ÷ (√7 + 1), obtém-se o mesmo resultado que ao se calcular a raiz cúbica de 8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas compras com um produto em comum. Ao comparar os totais, o preço desse produto desaparece da diferença.\nFórmula: A identidade (a − b) × (a + b) = a² − b² elimina a raiz do denominador. Aqui a = √7 e b = 1 são números sem unidade. Multiplicar em cima e embaixo pelo mesmo fator preserva a fração.\nPasso 1: Calcule o produto dos denominadores. (√7 − 1) × (√7 + 1) = 7 − 1 = 6.\nPasso 2: Na primeira fração, use √7 + 1. O resultado é 6 × (√7 + 1) ÷ 6 = √7 + 1.\nPasso 3: Na segunda, use √7 − 1. O resultado é 6 × (√7 − 1) ÷ 6 = √7 − 1.\nPasso 4: Subtraia os blocos. (√7 + 1) − (√7 − 1) = √7 + 1 − √7 + 1 = 2.\nConclusão: Como 2³ = 2 × 2 × 2 = 8, temos ∛8 = 2. Os resultados coincidem.\nRegra rápida: Ao subtrair um bloco, inverta o sinal de cada termo dele.",
  "pegadinha": "O sinal de menos também atinge o termo −1 da segunda fração.",
  "conhecimento": "O produto de duas expressões conjugadas é uma diferença de quadrados.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-17-1-24",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação, radiciação e expressões",
  "subassunto": "Raízes sucessivas de uma fração",
  "dificuldade": 5,
  "raciocinio": "Determine o índice da raiz composta antes de aplicar o expoente negativo.",
  "enunciado": "Ao atribuir a x o valor 1/1024, o resultado da expressão (√(∛x))⁻³ é igual a 64, considerando-se as raízes reais positivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine desmanchar duas etapas de embalagem. Se cada caixa tem dois pacotes e cada pacote tem três peças, uma caixa reúne seis peças.\nFórmula: A raiz quadrada da raiz cúbica equivale à raiz de índice 2 × 3 = 6. O expoente −3 inverte a base e eleva ao cubo. Aqui x é uma fração sem unidade.\nPasso 1: Escreva a raiz composta como potência. √(∛x) = x elevado a 1/6.\nPasso 2: Multiplique os expoentes. (1/6) × (−3) = −3/6 = −1/2. O resultado é 1 ÷ √x.\nPasso 3: Substitua x. A raiz de 1/1024 é 1/32, pois 32² = 32 × 32 = 1024. Assim, 1 ÷ (1/32) = 32.\nConclusão: O resultado é 32. O valor 64 surge ao somar os índices, obtendo 2 + 3 = 5. Nesse caso, a quinta raiz de 1/1024 seria 1/4 e (1/4)⁻³ = 4³ = 64.\nRegra rápida: Em raízes encaixadas, multiplique os índices.",
  "pegadinha": "Somar os índices produz uma raiz quinta no lugar da sexta.",
  "conhecimento": "Uma raiz de outra raiz positiva tem índice igual ao produto dos índices.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-17-1-25",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação, radiciação e expressões",
  "subassunto": "Reagrupamento de potências de base dois",
  "dificuldade": 5,
  "raciocinio": "Junte parcelas de mesmo valor até que todos os expoentes sejam distintos.",
  "enunciado": "Um arquivo ocupa 2⁹ + 3 × 2⁸ + 2⁷ + 2⁷ unidades de memória. Na decomposição desse total em soma de potências de 2 com expoentes inteiros não negativos distintos, a menor parcela é 2⁹.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao trocar duas moedas de mesmo valor por uma que vale o dobro, o saldo se conserva. As parcelas iguais podem ser agrupadas do mesmo jeito.\nFórmula: Para um expoente inteiro n, somar duas parcelas 2ⁿ produz 2 × 2ⁿ, a potência seguinte. O expoente n não tem unidade. Cada parcela mede unidades de memória.\nPasso 1: Agrupe as duas últimas parcelas. 2⁷ + 2⁷ = 2 × 128 = 256 = 2⁸.\nPasso 2: Junte essa parcela às três de mesmo valor. 3 × 2⁸ + 2⁸ = 4 × 2⁸ = 2² × 2⁸ = 2¹⁰.\nPasso 3: Recupere a parcela inicial. O total é 2⁹ + 2¹⁰ = 512 + 1.024 = 1.536 unidades de memória.\nConclusão: Os expoentes distintos são 9 e 10. A menor parcela é mesmo 2⁹, equivalente a 512 unidades.\nRegra rápida: Agrupe parcelas iguais até que cada potência apareça uma única vez.",
  "pegadinha": "A menor potência da escrita inicial desaparece quando as parcelas iguais são reunidas.",
  "conhecimento": "Cada inteiro positivo tem uma única decomposição em potências distintas de 2 com expoentes inteiros não negativos.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-01",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média",
  "subassunto": "Reconstrução de dois dias pela média móvel",
  "dificuldade": 5,
  "raciocinio": "Identifique os dois dias que saíram da janela e os dois que entraram.",
  "enunciado": "A média diária de abordagens de segunda a sexta-feira foi 36 e a de quarta-feira a domingo da mesma semana foi 39. Se houve 46 abordagens no sábado, 42 no domingo e 35 na terça-feira, então houve 38 abordagens na segunda-feira.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um quadro com cinco espaços para os totais diários. Ao avançar dois dias, você apaga duas anotações e escreve duas novas.\nFórmula: S = 5 × M. S é a soma das abordagens e M é a média em abordagens por dia. Cada quadro cobre cinco dias.\nPasso 1: De segunda a sexta, houve 5 × 36 = 180 abordagens. De quarta a domingo, 5 × 39 = 195.\nPasso 2: Os três dias comuns se compensam. A soma aumentou em 195 − 180 = 15 abordagens.\nPasso 3: Entraram 46 + 42 = 88 abordagens. Saíram, portanto, 88 − 15 = 73.\nPasso 4: Desconte a terça-feira do total que saiu. Na segunda houve 73 − 35 = 38 abordagens.\nConclusão: As 38 abordagens de segunda-feira confirmam a afirmação.\nRegra rápida: Compare as somas das janelas e descarte os dias comuns.",
  "pegadinha": "A variação de três unidades ocorre na média diária.",
  "conhecimento": "A mudança na soma é igual ao total que entra menos o total que sai.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-02",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Correção mínima para inverter a moda",
  "dificuldade": 5,
  "raciocinio": "Acompanhe a perda de uma ocorrência e o ganho de outra a cada correção.",
  "enunciado": "Em 40 fichas de socorro, a causa registrada foi pane elétrica em 19, pneu furado em 13 e falta de combustível nas demais. Para que pneu furado passe a ser a única moda, o mínimo de fichas a reclassificar de pane elétrica para pneu furado é três.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao transferir uma bola de uma caixa para outra, a mais cheia perde uma e a mais vazia ganha uma. A distância entre as duas contagens cai de dois em dois.\nFórmula: Após k trocas, as contagens são 19 − k e 13 + k. A letra k indica o número de fichas corrigidas. A moda única exige liderança sem empate.\nPasso 1: A terceira causa tem 40 − 19 − 13 = 8 fichas e fica inalterada.\nPasso 2: Com três trocas, as contagens ficam em 19 − 3 = 16 e 13 + 3 = 16. Antes disso, pane elétrica ainda lidera.\nPasso 3: Com quatro, ficam em 19 − 4 = 15 e 13 + 4 = 17. A terceira causa segue com 8.\nConclusão: O mínimo é quatro. O valor três encerra a vantagem inicial, mas produz duas modas.\nRegra rápida: Para obter moda única, ultrapasse a maior contagem rival.",
  "pegadinha": "O empate já inclui a nova categoria entre as modas.",
  "conhecimento": "Uma distribuição tem moda única quando um valor supera todos os demais em frequência.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-03",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Moda na reunião de dois levantamentos",
  "dificuldade": 5,
  "raciocinio": "Some as frequências de cada tipo de carga nos dois turnos.",
  "enunciado": "Pela manhã, registraram-se 18 cargas de grãos, 15 de frutas e 6 de madeira. À tarde, foram 7 de grãos, 14 de frutas e 17 de madeira. A moda do tipo de carga no dia, restrito a esses dois turnos, foi uma categoria que não liderou em nenhum deles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Um atleta que termina duas etapas em segundo lugar pode somar mais pontos que os vencedores de cada etapa.\nFórmula: A frequência diária de cada tipo é a soma das suas contagens de cargas nos dois turnos. A maior soma indica a moda do dia.\nPasso 1: De manhã, 18 supera 15 e 6. Lideram os grãos. À tarde, 17 supera 14 e 7. Lidera a madeira.\nPasso 2: Some por tipo. Grãos têm 18 + 7 = 25 cargas. Frutas têm 15 + 14 = 29. Madeira tem 6 + 17 = 23.\nPasso 3: Compare os totais. As 29 cargas de frutas superam as 25 de grãos e as 23 de madeira.\nConclusão: “Frutas” é a categoria modal do dia, embora tenha ficado em segundo lugar nos dois turnos, como afirma o enunciado.\nRegra rápida: Reúna as contagens antes de escolher a moda do conjunto.",
  "pegadinha": "Os líderes parciais podem perder a liderança no total.",
  "conhecimento": "A moda conjunta depende das frequências de todas as categorias nos grupos reunidos.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-04",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Frequência desconhecida e três modas",
  "dificuldade": 5,
  "raciocinio": "Verifique quantos valores podem atingir a maior frequência com as fichas restantes.",
  "enunciado": "Dos 31 veículos de uma amostra, 8 tinham um ocupante, 8 tinham dois e 3 tinham cinco. Os demais tinham três ou quatro ocupantes. Se a distribuição do número de ocupantes é trimodal, um dos dois últimos grupos mencionados contém exatamente 4 veículos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um pódio com três campeões empatados. Se dois já marcaram oito pontos, falta descobrir quanto sobra para quem fica fora do pódio.\nFórmula: Três modas exigem três números de ocupantes com a mesma contagem máxima de veículos. O total da amostra limita as contagens em aberto.\nPasso 1: Já se conhecem 8 + 8 + 3 = 19 veículos. Restam 31 − 19 = 12.\nPasso 2: Só dois grupos estão em aberto. Se algum superar 8, haverá no máximo dois líderes. Logo, o empate triplo tem de ocorrer em 8.\nPasso 3: Um dos grupos recebe 8 veículos para completar o trio. O outro recebe 12 − 8 = 4.\nConclusão: O grupo de 4 veículos existe em ambas as distribuições possíveis, como afirmado.\nRegra rápida: Conte quantos grupos ainda podem alcançar o topo.",
  "pegadinha": "A condição determina o tamanho do grupo sem identificar seu número de ocupantes.",
  "conhecimento": "Uma distribuição trimodal tem exatamente três valores empatados na frequência máxima.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-05",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Moda por frequências acumuladas",
  "dificuldade": 5,
  "raciocinio": "Recupere as contagens individuais antes de comparar os tempos.",
  "enunciado": "Entre 60 atendimentos com duração de 1, 2, 3, 4 ou 5 minutos, 8 duraram até 1 minuto, 25 até 2 minutos, 41 até 3 minutos e 54 até 4 minutos. Nesse levantamento, a duração modal foi de 3 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: O contador de uma catraca mostra todos os que já passaram. Para saber quantos passaram no último intervalo, desconte a leitura anterior.\nFórmula: A frequência de cada duração, em atendimentos, é o acumulado até ela menos o acumulado anterior. A expressão “até” inclui as durações menores.\nPasso 1: Com 1 minuto há 8 atendimentos. Com 2 minutos há 25 − 8 = 17.\nPasso 2: Com 3 minutos há 41 − 25 = 16. Com 4 minutos há 54 − 41 = 13.\nPasso 3: Com 5 minutos restam 60 − 54 = 6. A maior contagem entre 8, 17, 16, 13 e 6 é 17.\nConclusão: A moda é 2 minutos. O valor 3 surge ao escolher a duração em que o acumulado ultrapassa metade dos 60 casos. Esse critério não mede a frequência individual.\nRegra rápida: Desconte integralmente o acumulado anterior.",
  "pegadinha": "A passagem pela metade do total não identifica o valor mais repetido.",
  "conhecimento": "A moda é o valor de maior frequência individual.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-06",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Efeito do agrupamento sobre a moda",
  "dificuldade": 5,
  "raciocinio": "Compare o valor mais repetido com o centro da faixa mais populosa.",
  "enunciado": "Uma oficina registrou 9 reparos de 12 min, 6 de 21 min, 5 de 27 min e 8 de 35 min. Ao agrupar as durações nas classes [10, 20), [20, 30) e [30, 40), em minutos, a moda bruta supera em 9 min a moda dos dados originais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Uma rua pode ter a casa com mais moradores e, ainda assim, perder para outra rua na soma dos moradores de todas as casas.\nFórmula: A moda original é a duração mais frequente. Para faixas de mesma largura, a moda bruta é (limite inferior + limite superior) ÷ 2 na faixa mais cheia, em minutos.\nPasso 1: A maior contagem individual é 9. Ela corresponde a 12 min.\nPasso 2: As faixas reúnem 9, 6 + 5 = 11 e 8 reparos. Vence a faixa de 20 a menos de 30 min.\nPasso 3: O centro vale (20 + 30) ÷ 2 = 50 ÷ 2 = 25 min. O aumento é 25 − 12 = 13 min.\nConclusão: O aumento é de 13 min. Os 9 min vêm de usar a duração mais frequente dentro da faixa vencedora, fazendo 21 − 12 = 9.\nRegra rápida: Na moda bruta, use o centro da classe modal.",
  "pegadinha": "A duração mais comum dentro da faixa pode estar fora do centro.",
  "conhecimento": "A moda bruta representa a classe modal pelo ponto médio.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-07",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Efeito da alteração da frequência central em King",
  "dificuldade": 5,
  "raciocinio": "Verifique se a classe modal muda e quais frequências entram na fração.",
  "enunciado": "Nas faixas [0, 15), [15, 30) e [30, 45), em km, registraram-se, respectivamente, 12, 24 e 18 reboques. Se forem excluídos cinco registros da segunda faixa, a estimativa da moda pelo método de King permanecerá em 24 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma placa entre dois ímãs. Se só os ímãs laterais determinam a posição da placa, reforçar o suporte central não a desloca.\nFórmula: Pelo método de King, moda = L + h × p ÷ (a + p). L é o início da classe modal e h é sua largura, em km. As letras a e p indicam os registros nas classes anterior e posterior. As larguras são iguais.\nPasso 1: A segunda faixa lidera com 24 registros. Após a exclusão, tem 24 − 5 = 19, ainda acima de 18 e 12.\nPasso 2: Nos dois casos, a soma das vizinhas é 12 + 18 = 30 registros.\nPasso 3: O avanço na faixa é 15 × 18 ÷ 30 = 270 ÷ 30 = 9 km. Some 15 + 9 = 24 km.\nConclusão: A estimativa permanece em 24 km, conforme afirmado.\nRegra rápida: Em King, confira a liderança antes de usar as vizinhas.",
  "pegadinha": "A redução da frequência central pode preservar a estimativa.",
  "conhecimento": "Mantida a classe modal, King depende das frequências laterais e dos limites da classe.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-08",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Czuber na última classe",
  "dificuldade": 5,
  "raciocinio": "Determine em qual lado da classe modal falta uma vizinha.",
  "enunciado": "Os tempos de espera de uma fila distribuíram-se pelas faixas [0, 12), [12, 24) e [24, 36), em minutos, com 7, 16 e 24 observações, respectivamente. Pelo método de Czuber, a moda estimada para esses tempos é de 33 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no último degrau de uma escada desenhada num gráfico. Depois desse degrau, a altura cai até o chão.\nFórmula: Em Czuber, moda = L + h × d₁ ÷ (d₁ + d₂). L e h são início e largura da faixa modal em minutos. d₁ e d₂ são as diferenças entre sua contagem e as das vizinhas anterior e posterior. Na ponta, a vizinha ausente tem contagem zero.\nPasso 1: A última faixa lidera com 24 casos. Seu início é 24 min e sua largura é 36 − 24 = 12 min.\nPasso 2: As diferenças são d₁ = 24 − 16 = 8 e d₂ = 24 − 0 = 24 casos.\nPasso 3: O avanço é 12 × 8 ÷ (8 + 24) = 96 ÷ 32 = 3 min. A moda é 24 + 3 = 27 min.\nConclusão: A estimativa é 27 min. Usar a diferença posterior no numerador dá 24 + 12 × 24 ÷ 32 = 33 min.\nRegra rápida: A partir do limite inferior, use a diferença com a classe anterior no numerador.",
  "pegadinha": "A ausência da classe seguinte não zera a diferença posterior.",
  "conhecimento": "Em Czuber, cada diferença é calculada subtraindo da frequência modal a frequência vizinha.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-09",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Recuperação da frequência anterior em Czuber",
  "dificuldade": 5,
  "raciocinio": "Reconstitua a razão entre as diferenças pelas distâncias aos limites.",
  "enunciado": "Os percursos de uma frota foram agrupados em [0, 20), [20, 40) e [40, 60), em km. A segunda faixa, modal, reuniu 32 percursos, e a terceira, 26. Se a moda de Czuber foi exatamente 35 km, então a primeira faixa reuniu 14 percursos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Uma marca divide uma fita em dois pedaços. Pelo tamanho de um pedaço em relação ao outro, dá para recuperar a proporção usada para marcar a fita.\nFórmula: Em Czuber, d₁ ÷ d₂ = (M − L) ÷ (U − M). M é a moda, L e U são os limites da faixa modal, em km. d₁ e d₂ medem a vantagem em percursos sobre a faixa anterior e a posterior. A posição conhecida permite inverter a conta.\nPasso 1: A moda fica a 35 − 20 = 15 km do início e a 40 − 35 = 5 km do fim.\nPasso 2: A razão é 15 ÷ 5 = 3. A vantagem sobre a terceira faixa é d₂ = 32 − 26 = 6 percursos.\nPasso 3: A vantagem sobre a primeira é d₁ = 3 × 6 = 18 percursos. A primeira tem 32 − 18 = 14 percursos.\nConclusão: Os 14 percursos indicados produzem exatamente a posição informada.\nRegra rápida: Em Czuber, as distâncias aos limites reproduzem a razão das diferenças.",
  "pegadinha": "A razão entre os segmentos se aplica às vantagens da classe modal.",
  "conhecimento": "A frequência anterior é a frequência modal menos a primeira diferença.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-10",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Interpolação de King com densidades",
  "dificuldade": 5,
  "raciocinio": "Calcule as alturas das três faixas antes de interpolar.",
  "enunciado": "Em um pátio, as permanências nas faixas [0, 4), [4, 10) e [10, 20), em horas, tiveram frequências de 8, 30 e 40 veículos, respectivamente. Aplicado às densidades de frequência, o método de King fornece moda de 8 horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine três estacionamentos de tamanhos diferentes. Para comparar a lotação, vale observar quantos carros cabem em cada trecho de mesmo tamanho.\nFórmula: Densidade = veículos ÷ largura em horas. Em King, moda = L + h × p ÷ (a + p). L e h são início e largura da classe modal, em horas. Como as larguras variam, a e p são densidades anterior e posterior, em veículos por hora.\nPasso 1: As larguras são 4 − 0 = 4, 10 − 4 = 6 e 20 − 10 = 10 horas.\nPasso 2: As densidades são 8 ÷ 4 = 2, 30 ÷ 6 = 5 e 40 ÷ 10 = 4. A segunda classe lidera.\nPasso 3: O avanço é 6 × 4 ÷ (2 + 4) = 24 ÷ 6 = 4 horas. A estimativa é 4 + 4 = 8 horas.\nConclusão: O resultado de 8 horas confirma a afirmação, embora a última faixa reúna mais veículos.\nRegra rápida: Com larguras diferentes, use densidades também na fração de King.",
  "pegadinha": "Escolher a faixa por densidade e interpolar por contagem mistura critérios.",
  "conhecimento": "A altura de cada classe no histograma de densidades é a frequência dividida pela largura.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-11",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Coincidência de King e Czuber",
  "dificuldade": 5,
  "raciocinio": "Teste se as diferenças podem reproduzir as frequências vizinhas em ordem inversa.",
  "enunciado": "Em uma tabela com três classes de mesma largura, a classe central é a única modal e sua frequência é a soma das frequências positivas das outras duas. Nessas condições, as modas de King e de Czuber só coincidem se as classes extremas tiverem frequências iguais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma carteira com moedas claras e escuras. Tirar do total a quantidade de moedas claras devolve a quantidade de escuras, mesmo que os dois grupos sejam desiguais.\nRegra: King usa a frequência posterior sobre a soma das vizinhas. Czuber usa a vantagem sobre a anterior dividida pela soma das duas vantagens. Se a frequência central é a soma das vizinhas, descontar a anterior deixa a posterior e descontar a posterior deixa a anterior. As frações ficam idênticas e se aplicam à mesma largura a partir do mesmo limite.\nConclusão: Os métodos coincidem mesmo com vizinhas desiguais nessa situação. O erro é exigir a igualdade que faria ambas as estimativas caírem no centro da classe.\nRegra rápida: Diferencie a coincidência entre dois métodos da coincidência de ambos com o ponto médio.",
  "pegadinha": "Uma condição suficiente para a igualdade foi tratada como necessária.",
  "conhecimento": "Quando a frequência modal é a soma das vizinhas, as frações de King e de Czuber coincidem.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-12",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Perda da moda após fusão de categorias",
  "dificuldade": 5,
  "raciocinio": "Reúna as categorias indicadas e verifique se alguma se destaca.",
  "enunciado": "Nos 48 chamados de um plantão, houve 16 pedidos de guincho, 10 de auxílio por pane elétrica, 6 por pane mecânica e os demais por falta de combustível. Se as duas panes forem reunidas sob um único rótulo, a distribuição passará de bimodal a amodal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma votação em que dois candidatos menores formem uma chapa. Juntos, podem alcançar os dois líderes e deixar todas as opções empatadas.\nFórmula: Duas categorias empatadas acima das demais dão duas modas. Se todas as categorias observadas têm a mesma contagem de chamados, a distribuição é amodal. A fusão soma as contagens das panes.\nPasso 1: Os três tipos com contagens conhecidas somam 16 + 10 + 6 = 32 chamados.\nPasso 2: Falta de combustível responde por 48 − 32 = 16. Há dois líderes com 16, acima de 10 e 6.\nPasso 3: As panes reunidas somam 10 + 6 = 16 chamados. Restam três categorias, todas com 16.\nConclusão: A classificação muda de bimodal para amodal, como indicado.\nRegra rápida: Verifique se o empate no topo abrange todas as categorias.",
  "pegadinha": "Um empate geral pode parecer um caso de três modas.",
  "conhecimento": "Na convenção adotada, frequências todas iguais caracterizam uma distribuição amodal.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-13",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Consolidação de tempos em unidades diferentes",
  "dificuldade": 5,
  "raciocinio": "Converta as frações de minuto antes de reunir tempos equivalentes.",
  "enunciado": "Um painel registrou 11 paradas de 90 s e 8 de 75 s. Outro registrou 6 paradas de 1,25 min e 4 de 1,5 min. Reunidos os registros dos dois painéis, referentes a paradas distintas, a diferença entre as frequências da duração modal e da outra duração é de três paradas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: É como reunir vendas anotadas em gramas e em quilos. Duas etiquetas diferentes podem indicar a mesma quantidade.\nFórmula: Tempo em segundos = tempo em minutos × 60. As duas listas medem duração, então os registros de tempos equivalentes contam juntos para a moda.\nPasso 1: Converta os tempos do segundo painel. Temos 1,25 × 60 = 75 s e 1,5 × 60 = 90 s.\nPasso 2: Para 90 s, a contagem é 11 + 4 = 15 paradas. Para 75 s, é 8 + 6 = 14 paradas.\nPasso 3: A duração modal é 90 s. Sua vantagem é de 15 − 14 = 1 ocorrência.\nConclusão: A diferença é de uma ocorrência. As três ocorrências vêm de comparar 11 − 8 = 3 no primeiro painel sem agregar as durações equivalentes.\nRegra rápida: Uniformize as unidades antes de contar as repetições.",
  "pegadinha": "Escritas diferentes podem ocultar tempos iguais.",
  "conhecimento": "A frequência de uma duração inclui todos os registros equivalentes após a conversão.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-14",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutações",
  "subassunto": "Ordens relativas em duas equipes",
  "dificuldade": 5,
  "raciocinio": "Separe as ordens internas obrigatórias das posições livres na fila.",
  "enunciado": "Oito viaturas distintas formarão uma fila. Três pertencem a uma equipe e quatro a outra, cada equipe com ordem interna previamente fixada, admitida a intercalação. A oitava viatura é independente. Nessas condições, há 35 filas possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine intercalar páginas de dois relatórios sem mudar a sequência de cada um. Uma folha avulsa ainda pode entrar em vários pontos.\nFórmula: Total = 8! ÷ (3! × 4!). O símbolo ! indica o produto dos inteiros de 1 até o número dado. Contamos filas e retiramos as trocas internas proibidas em cada equipe.\nPasso 1: Sem restrições, há 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40.320 filas.\nPasso 2: As três viaturas admitem 3 × 2 × 1 = 6 ordens e as quatro admitem 4 × 3 × 2 × 1 = 24. Só uma ordem de cada equipe serve.\nPasso 3: Divida pelas 6 × 24 = 144 ordens internas. O total é 40.320 ÷ 144 = 280 filas.\nConclusão: Há 280 filas. O valor 35 equivale a 280 ÷ 8 e deixa a viatura independente presa a uma posição.\nRegra rápida: Ordem interna fixa permite intercalar elementos de fora.",
  "pegadinha": "A viatura sem equipe continua livre para ocupar qualquer posição.",
  "conhecimento": "Para grupos disjuntos em ordem relativa fixa, divide-se o fatorial total pelos fatoriais dos tamanhos dos grupos.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-15",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutações",
  "subassunto": "Permutação caótica com um posto previamente fixado",
  "dificuldade": 5,
  "raciocinio": "Retire o posto mantido e impeça todos os demais retornos.",
  "enunciado": "Seis agentes ocupam seis postos distintos, um por posto. Em uma redistribuição, o agente da portaria permanecerá ali e todos os demais deverão mudar de posto. Há exatamente 44 maneiras de realizar essa redistribuição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine devolver cinco malas a cinco viajantes, uma por pessoa, sem entregar a ninguém a própria mala. A mala de um sexto viajante já foi devolvida corretamente.\nFórmula: D(n) = (n − 1) × [D(n − 1) + D(n − 2)]. D(n) conta redistribuições de n agentes sem retorno ao posto original. A regra vale para os agentes que precisam mudar.\nPasso 1: Retire a portaria. Sobram 6 − 1 = 5 agentes. Com um só, D(1) = 0. Com dois, só há a troca entre eles, então D(2) = 1.\nPasso 2: Para três agentes, D(3) = 2 × (1 + 0) = 2.\nPasso 3: Para quatro, D(4) = 3 × (2 + 1) = 3 × 3 = 9.\nPasso 4: Para cinco, D(5) = 4 × (9 + 2) = 4 × 11 = 44.\nConclusão: Há 44 redistribuições, como afirmado. O agente que permanece já foi identificado.\nRegra rápida: Retire os postos fixados antes de contar as trocas sem retorno.",
  "pegadinha": "Não há escolha de quem permanece na portaria.",
  "conhecimento": "Uma permutação caótica desloca todos os elementos considerados.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-16",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutações",
  "subassunto": "Alternância em assentos numerados",
  "dificuldade": 5,
  "raciocinio": "Confira se girar todos os ocupantes preserva a atribuição dos assentos.",
  "enunciado": "Em torno de uma mesa circular há oito cadeiras numeradas de 1 a 8 em sentido horário. Quatro fiscais e quatro motoristas, todos distintos, ocuparão as cadeiras alternadamente. Há 144 distribuições possíveis de pessoas pelos números das cadeiras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Em uma roda de brinquedo, mudar todos de lugar pode preservar os vizinhos. Se cada pessoa recebe um bilhete com o número do assento, a mudança exige novos bilhetes.\nFórmula: Total = 2 × 4! × 4!. Há dois padrões de alternância nas cadeiras identificadas. Cada 4! conta as ordens de quatro pessoas, multiplicando os inteiros de 1 a 4.\nPasso 1: Os fiscais podem ficar nas cadeiras 1, 3, 5 e 7 ou nas cadeiras 2, 4, 6 e 8. São dois padrões.\nPasso 2: Em cada padrão, os fiscais têm 4 × 3 × 2 × 1 = 24 ordens. Os motoristas também têm 24.\nPasso 3: Combine as escolhas. São 2 × 24 × 24 = 2 × 576 = 1.152 distribuições.\nConclusão: Há 1.152 distribuições. Dividir por oito dá 1.152 ÷ 8 = 144 e trata como iguais as rotações que mudam os números ocupados.\nRegra rápida: Assentos numerados distinguem posições mesmo em uma roda.",
  "pegadinha": "O formato circular da mesa sugere descontar rotações.",
  "conhecimento": "Em lugares identificados, cada mudança de pessoa por assento produz uma distribuição distinta.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-17",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutações",
  "subassunto": "Permutação com repetição e simetria",
  "dificuldade": 5,
  "raciocinio": "Determine quais símbolos precisam aparecer na primeira metade.",
  "enunciado": "Uma fileira de sinalização terá quatro luzes vermelhas, quatro amarelas e duas verdes, indistinguíveis dentro de cada cor. Exigindo-se a mesma sequência de cores nos dois sentidos de leitura, podem ser formadas 60 fileiras distintas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao dobrar uma tira de papel ao meio, cada marca deve coincidir com outra da mesma cor. Escolher as marcas de uma metade determina a outra.\nFórmula: Total = 5! ÷ (2! × 2!). O sinal ! indica a multiplicação dos inteiros de 1 até o valor indicado. Permutamos cinco posições e descontamos as trocas invisíveis de cada cor repetida.\nPasso 1: Cada metade tem 4 ÷ 2 = 2 vermelhas, 4 ÷ 2 = 2 amarelas e 2 ÷ 2 = 1 verde.\nPasso 2: Se as cinco luzes fossem distintas, teríamos 5 × 4 × 3 × 2 × 1 = 120 ordens.\nPasso 3: As duas vermelhas admitem 2 × 1 = 2 ordens e as amarelas também. Restam 120 ÷ (2 × 2) = 120 ÷ 4 = 30 sequências.\nConclusão: Há 30 fileiras. O total 60 vem de dividir 120 por 2 uma só vez, esquecendo a segunda cor repetida.\nRegra rápida: Em uma sequência simétrica de comprimento par, permute uma metade e espelhe a outra.",
  "pegadinha": "Há dois pares de cores repetidas na metade livre.",
  "conhecimento": "Cada grupo de elementos iguais exige seu próprio divisor fatorial na permutação.",
  "origem": "inedita"
 },
 {
  "id": "mn-rlm-21-1-18",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutações",
  "subassunto": "Bloco com restrição parcial de ordem",
  "dificuldade": 5,
  "raciocinio": "Conte as posições do bloco e as ordens internas que respeitam a precedência.",
  "enunciado": "Sete veículos distintos formarão um comboio. Os três veículos de apoio deverão seguir em posições consecutivas, com o guincho em posição anterior à da ambulância, ambos integrantes desse trio. Nessas condições, existem 360 ordens possíveis para o comboio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em três livros presos por uma cinta. O pacote muda de lugar na estante e ainda é possível escolher a ordem dos livros antes de apertar a cinta.\nFórmula: Total = 5! × (3! ÷ 2). O sinal ! indica o produto dos inteiros de 1 até o número dado. O trio ocupa um bloco, e a precedência entre dois de seus veículos mantém metade das ordens internas.\nPasso 1: Fora do trio há 7 − 3 = 4 veículos. Com o bloco, são 4 + 1 = 5 unidades.\nPasso 2: Ordene as unidades de 5 × 4 × 3 × 2 × 1 = 120 formas.\nPasso 3: O trio admite 3 × 2 × 1 = 6 ordens. Trocar guincho e ambulância liga cada ordem válida a uma inválida. Sobram 6 ÷ 2 = 3.\nPasso 4: Combine as escolhas. São 120 × 3 = 360 ordens.\nConclusão: O total de 360 está correto. O terceiro veículo de apoio pode inclusive ficar entre os outros dois.\nRegra rápida: Conte separadamente a posição do bloco e a ordem permitida dentro dele.",
  "pegadinha": "Exigir precedência entre dois veículos não fixa a posição do terceiro.",
  "conhecimento": "Um grupo consecutivo funciona como uma unidade externa com permutações internas próprias.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-01",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "critério de classificação",
  "dificuldade": 5,
  "enunciado": "A transferência de uma rodovia do patrimônio da União para o de um município, mantidas a pavimentação e a utilização da via, não altera a sua classificação para os fins do CTB.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 60 classifica as vias de acordo com a utilização. Quem administra a via não entra na conta. A mudança de administração altera apenas o órgão com circunscrição sobre ela.",
  "pegadinha": "Achar que via do município é sempre via urbana.",
  "conhecimento": "Vias são classificadas pela utilização, não por quem as administra (art. 60).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-02",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "via de trânsito rápido",
  "dificuldade": 5,
  "enunciado": "A via urbana de trânsito rápido caracteriza-se por acessos especiais com trânsito livre, sem acesso direto aos lotes lindeiros, admitidas interseções em nível desde que controladas por semáforo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A via de trânsito rápido não tem nenhuma interseção em nível, com semáforo ou sem ele. Cruzamento em nível com semáforo é marca da via arterial. O resto da definição está de acordo com o Anexo I.",
  "pegadinha": "O começo é a definição legal; o erro entra só no final.",
  "conhecimento": "Trânsito rápido: sem interseção em nível, sem acesso direto aos lotes e sem travessia de pedestres em nível.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-03",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "travessia de pedestres em nível",
  "dificuldade": 5,
  "enunciado": "Uma via urbana com acessos especiais e sem cruzamentos em nível, mas dotada de faixa para travessia de pedestres no mesmo plano da pista, não atende ao conceito legal de via de trânsito rápido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São três ausências obrigatórias: interseção em nível, acesso direto aos lotes lindeiros e travessia de pedestres em nível. Se existe faixa de pedestres no chão da pista, uma delas falhou e a via não é de trânsito rápido.",
  "pegadinha": "Olhar só o cruzamento e esquecer a travessia de pedestres.",
  "conhecimento": "Basta faltar uma das três ausências do Anexo I para a via não ser de trânsito rápido.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-04",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "via coletora",
  "dificuldade": 5,
  "enunciado": "A via coletora é aquela destinada a coletar e distribuir o trânsito que tenha necessidade de entrar ou sair das rodovias e estradas, possibilitando o trânsito dentro das regiões da cidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A coletora recebe e distribui o trânsito das vias de trânsito rápido e das arteriais, que são urbanas. O item trocou essas vias por rodovias e estradas, que são rurais.",
  "pegadinha": "Só as vias de origem foram trocadas; o final está certo.",
  "conhecimento": "Coletora: coleta e distribui o trânsito das vias de trânsito rápido ou arteriais.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-05",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "arterial e coletora",
  "dificuldade": 5,
  "enunciado": "Pela definição legal, a via arterial possibilita o trânsito entre as regiões da cidade, ao passo que a via coletora possibilita o trânsito dentro dessas regiões.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Essa é a diferença que o Anexo I traz entre as duas. A arterial liga uma região à outra. A coletora serve a circulação interna de cada região.",
  "pegadinha": "A troca de “entre” por “dentro” é a cobrança mais comum.",
  "conhecimento": "Arterial: entre regiões. Coletora: dentro das regiões.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-06",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "via local",
  "dificuldade": 5,
  "enunciado": "Considera-se via local aquela caracterizada por interseções em nível semaforizadas, destinada apenas ao acesso local ou a áreas restritas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na via local, as interseções em nível são não semaforizadas. O semáforo aparece na definição da via arterial, e não na da local.",
  "pegadinha": "Uma única palavra muda a resposta: “semaforizadas”.",
  "conhecimento": "Via local: interseções em nível não semaforizadas, só para acesso local ou áreas restritas.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-07",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "rodovia e estrada",
  "dificuldade": 5,
  "enunciado": "Uma estrada que receba pavimentação em toda a sua extensão passa a se enquadrar no conceito de rodovia, ainda que conserve o mesmo traçado, a mesma largura e o mesmo órgão responsável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No CTB, rodovia é a via rural pavimentada e estrada é a via rural não pavimentada. O pavimento é o que separa as duas. Traçado, largura e órgão não entram na definição.",
  "pegadinha": "Achar que é preciso um ato do órgão ou mais faixas para virar rodovia.",
  "conhecimento": "Rodovia é via rural pavimentada; estrada é via rural não pavimentada.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-08",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "rodovia de pista simples",
  "dificuldade": 5,
  "enunciado": "Entre as vias rurais pavimentadas, classifica-se como rodovia a que possui pista dupla e como estrada a que possui pista simples.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Toda via rural pavimentada é rodovia, seja de pista dupla, seja de pista simples. A estrada é a via rural sem pavimento. O número de pistas só muda a velocidade máxima.",
  "pegadinha": "Misturar a classificação da via com a regra de velocidade.",
  "conhecimento": "Pista dupla ou simples não altera o tipo da via; o pavimento, sim.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-09",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "acesso aos lotes na arterial",
  "dificuldade": 5,
  "enunciado": "Por possibilitar o trânsito entre as regiões da cidade, a via arterial não oferece acessibilidade direta aos lotes lindeiros, reservada às vias coletoras e locais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A definição da arterial inclui acessibilidade aos lotes lindeiros e às vias secundárias e locais. Quem não dá acesso direto aos lotes é a via de trânsito rápido.",
  "pegadinha": "A finalidade descrita é verdadeira, mas a característica é de outra via.",
  "conhecimento": "A via arterial tem acesso aos lotes lindeiros; a de trânsito rápido, não.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-10",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "conceito de via urbana",
  "dificuldade": 5,
  "enunciado": "O conceito legal de via urbana alcança vielas e caminhos abertos à circulação pública, situados na área urbana e caracterizados principalmente por possuírem imóveis edificados ao longo de sua extensão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Anexo I fala em ruas, avenidas, vielas, ou caminhos e similares abertos à circulação pública, na área urbana. O que marca a via urbana são os imóveis ao longo dela, e não a largura.",
  "pegadinha": "Pensar que viela e caminho ficam fora por serem estreitos.",
  "conhecimento": "Via urbana: ruas, avenidas, vielas, caminhos e similares, com imóveis edificados ao longo da extensão.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-11",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "caso de via local",
  "dificuldade": 5,
  "enunciado": "Uma rua urbana com cruzamentos em nível sem semáforo, usada apenas pelos moradores para chegar às suas casas, classifica-se como via coletora.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Cruzamento em nível sem semáforo e uso apenas para acesso local são as marcas da via local. A coletora recolhe e distribui o trânsito que entra ou sai das vias de trânsito rápido e arteriais.",
  "pegadinha": "O caso descreve uma via e dá o nome de outra.",
  "conhecimento": "Só acesso local, com interseções não semaforizadas: via local.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-12",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "avenida com canteiro central",
  "dificuldade": 5,
  "enunciado": "A existência de canteiro central e de três faixas de rolamento por sentido não é suficiente para enquadrar como via de trânsito rápido uma avenida que possua cruzamentos em nível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Número de faixas e canteiro central não fazem parte da definição. O que decide é não ter interseção em nível, acesso direto aos lotes nem travessia de pedestres em nível. Com cruzamento em nível, não é de trânsito rápido.",
  "pegadinha": "Aparência de via expressa não é critério legal.",
  "conhecimento": "Largura, faixas e canteiro não definem a via de trânsito rápido.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-13",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "passarela de pedestres",
  "dificuldade": 5,
  "enunciado": "A existência de passarela elevada para a travessia de pedestres é compatível com a classificação de uma via urbana como via de trânsito rápido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei afasta apenas a travessia de pedestres em nível, no mesmo plano da pista. Passarela fica acima da via, em desnível, e não impede a classificação.",
  "pegadinha": "Entender que pedestre não pode cruzar a via de nenhum modo.",
  "conhecimento": "Na via de trânsito rápido é vedada a travessia em nível, não a travessia em desnível.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-14",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "espécies de via urbana",
  "dificuldade": 5,
  "enunciado": "O caminho sem pavimentação, aberto à circulação pública, situado na área urbana e com imóveis edificados ao longo de sua extensão, enquadra-se no conceito de estrada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Estrada é a via rural não pavimentada. O caminho descrito está na área urbana e tem imóveis edificados ao longo da extensão, o que corresponde ao conceito de via urbana. A falta de pavimento não muda isso.",
  "pegadinha": "Ver “sem pavimentação” e concluir logo que é estrada.",
  "conhecimento": "Pavimentação separa rodovia de estrada, que são vias rurais. Não define a via urbana.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-15",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Classificação das vias",
  "subassunto": "via urbana pavimentada",
  "dificuldade": 5,
  "enunciado": "Uma avenida de pista dupla e pavimentada, situada em área urbana e margeada por imóveis edificados, não se enquadra no conceito de rodovia, ainda que ligue dois bairros distantes entre si.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Rodovia é via rural pavimentada. A avenida descrita tem as marcas da via urbana: área urbana e imóveis ao longo dela. Pavimento e pista dupla, sozinhos, não a transformam em rodovia.",
  "pegadinha": "Lembrar só do pavimento e esquecer que a via precisa ser rural.",
  "conhecimento": "Rodovia é sempre via rural; pavimento sozinho não basta.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-16",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "mínima da via de trânsito rápido",
  "dificuldade": 5,
  "enunciado": "Na ausência de sinalização e em condições normais de trânsito, a velocidade mínima em uma via de trânsito rápido coincide com a velocidade máxima de uma via coletora.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sem placa, a via de trânsito rápido tem máxima de 80 km/h. A mínima é a metade: 40 km/h. Esse é o limite máximo da via coletora sem placa.",
  "pegadinha": "É preciso lembrar os dois limites e ainda fazer a metade.",
  "conhecimento": "Mínima = metade da máxima; trânsito rápido 80 km/h, coletora 40 km/h.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-17",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "base de cálculo da mínima",
  "dificuldade": 5,
  "enunciado": "Em trecho de rodovia de pista simples com placa de máxima de 80 km/h, tempo bom e pista livre, o automóvel que segue a 45 km/h transita abaixo da velocidade mínima, calculada sobre o limite legal de 100 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A metade é calculada sobre a máxima estabelecida para a via. Havendo placa de 80 km/h, a mínima é 40 km/h. A 45 km/h, o automóvel está acima da mínima.",
  "pegadinha": "Calcular a metade sobre a tabela do Código, e não sobre a placa.",
  "conhecimento": "A mínima é a metade da máxima que vale no local, inclusive a da placa.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-18",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "limite nas estradas",
  "dificuldade": 5,
  "enunciado": "Nas estradas sem sinalização regulamentadora, o limite máximo de velocidade é o mesmo para uma motocicleta, um automóvel e um caminhão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na estrada, que é via rural sem pavimento, o limite é de 60 km/h para todos. A diferença por tipo de veículo só existe nas rodovias.",
  "pegadinha": "Levar para a estrada a divisão por veículos das rodovias.",
  "conhecimento": "Estrada sem placa: 60 km/h para qualquer veículo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-19",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "limite de ônibus nas rodovias",
  "dificuldade": 5,
  "enunciado": "Sem sinalização regulamentadora, a velocidade máxima de um ônibus é de 100 km/h nas rodovias de pista dupla e de 90 km/h nas rodovias de pista simples.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O ônibus está entre os “demais veículos”, com limite de 90 km/h nas rodovias, tanto de pista dupla quanto de pista simples. O limite de 100 km/h é o dos veículos leves na pista simples.",
  "pegadinha": "A mudança de pista só altera o limite dos veículos leves.",
  "conhecimento": "Demais veículos: 90 km/h nas rodovias, com pista dupla ou simples.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-20",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "limite maior por sinalização",
  "dificuldade": 5,
  "enunciado": "É lícito ao órgão com circunscrição sobre uma rodovia de pista dupla regulamentar, por meio de sinalização, velocidade máxima de 120 km/h para automóveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 61, § 2º, permite ao órgão fixar, por sinalização, velocidades superiores ou inferiores às do Código. Os 110 km/h valem só onde não há placa.",
  "pegadinha": "Achar que o órgão só pode reduzir a velocidade.",
  "conhecimento": "A sinalização pode fixar limite maior ou menor que o da tabela (art. 61, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-21",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "quem regulamenta a velocidade",
  "dificuldade": 5,
  "enunciado": "A fixação, por sinalização, de velocidade máxima superior à prevista no CTB para a ausência de placas depende de autorização do Contran, enquanto a fixação de velocidade inferior cabe ao órgão com circunscrição sobre a via.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O mesmo órgão, aquele com circunscrição sobre a via, pode fixar limites superiores ou inferiores. O CTB não exige autorização do Contran em nenhum dos casos.",
  "pegadinha": "A segunda parte é verdadeira e dá confiança à primeira.",
  "conhecimento": "O órgão com circunscrição sobre a via regulamenta velocidades superiores ou inferiores.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-22",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "mudança de pista dupla para simples",
  "dificuldade": 5,
  "enunciado": "Em rodovia sem placas de velocidade, a passagem de um trecho de pista dupla para um de pista simples reduz o limite máximo do automóvel em 10 km/h, mas não altera o do caminhão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O automóvel passa de 110 para 100 km/h. O caminhão continua com 90 km/h, porque esse limite é igual nos dois tipos de pista.",
  "pegadinha": "Pensar que todos os veículos têm o limite reduzido.",
  "conhecimento": "Leves: 110 (dupla) e 100 (simples). Demais: 90 nas duas.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-1-23",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Velocidades máximas e mínimas",
  "subassunto": "mínima do caminhão",
  "dificuldade": 5,
  "enunciado": "Em rodovia de pista dupla sem sinalização, com tempo bom e trânsito livre, a velocidade mínima para um caminhão é de 55 km/h, metade do limite previsto para a via.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o caminhão, a máxima nessa rodovia é de 90 km/h. A metade é 45 km/h. O valor de 55 km/h é a mínima do automóvel, cujo limite é de 110 km/h.",
  "pegadinha": "Usar a máxima do automóvel para calcular a mínima do caminhão.",
  "conhecimento": "Mínima do caminhão em rodovia sem placa: 45 km/h.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-01",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "prioridade das ações dos órgãos",
  "dificuldade": 5,
  "enunciado": "Os órgãos e entidades do Sistema Nacional de Trânsito darão prioridade, em suas ações, à preservação da saúde e do meio ambiente, nela incluída a defesa da vida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ordem está invertida. O art. 1º, § 5º, dá prioridade à defesa da vida, e é dentro dela que entram a preservação da saúde e a do meio ambiente.",
  "pegadinha": "As palavras são as da lei, mas trocadas de lugar.",
  "conhecimento": "Prioridade à defesa da vida, nela incluídas a saúde e o meio ambiente (art. 1º, § 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-02",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "a quem o Código se aplica",
  "dificuldade": 5,
  "enunciado": "As disposições do CTB aplicam-se aos condutores de veículos estrangeiros em circulação no País e alcançam também veículos sem motor, como as bicicletas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 3º manda aplicar o Código a qualquer veículo e aos proprietários e condutores de veículos nacionais ou estrangeiros. “Qualquer veículo” inclui os que não têm motor.",
  "pegadinha": "Pensar que só veículo automotor segue o Código.",
  "conhecimento": "O CTB vale para qualquer veículo e para veículos nacionais ou estrangeiros (art. 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-03",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "regulamentação do uso das vias",
  "dificuldade": 5,
  "enunciado": "Compete ao órgão ou entidade com circunscrição sobre a via regulamentar o seu uso, podendo considerar as peculiaridades locais e as circunstâncias especiais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É o que diz o art. 2º. Circunscrição é a área em que o órgão tem poder. Por isso uma rua pode ter regra de uso diferente da de outra cidade, sempre dentro do CTB.",
  "pegadinha": "Atribuir essa tarefa sempre ao Detran.",
  "conhecimento": "O uso da via é regulamentado por quem tem circunscrição sobre ela (art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-04",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "dever de garantir o trânsito seguro",
  "dificuldade": 5,
  "enunciado": "O trânsito em condições seguras é direito de todos e dever dos condutores e dos pedestres, cabendo aos órgãos do Sistema Nacional de Trânsito atuação apenas subsidiária.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 1º, § 2º, diz que o trânsito seguro é direito de todos e dever dos órgãos e entidades do Sistema Nacional de Trânsito. O dever é direto, e não subsidiário, ou seja, não fica só para quando os outros falham.",
  "pegadinha": "Condutores também têm deveres, mas não é isso que diz o § 2º.",
  "conhecimento": "Trânsito seguro: direito de todos e dever dos órgãos do SNT (art. 1º, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-05",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "competência para legislar",
  "dificuldade": 5,
  "enunciado": "Nas rodovias mantidas pelo estado, a criação de infrações de trânsito diversas das previstas no CTB cabe à lei estadual, independentemente de autorização em lei complementar federal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Legislar sobre trânsito é competência privativa da União (Constituição, art. 22, XI). O estado só pode tratar de questões específicas se uma lei complementar federal autorizar. Cuidar da rodovia não dá poder de criar infração.",
  "pegadinha": "Confundir administrar a via com legislar sobre trânsito.",
  "conhecimento": "Só a União legisla sobre trânsito; o estado depende de lei complementar (art. 22, XI e parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-06",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "prova do nexo",
  "dificuldade": 5,
  "enunciado": "Embora respondam objetivamente pelos danos, os órgãos do Sistema Nacional de Trânsito não são obrigados a indenizar quando ausente o nexo entre o serviço prestado e o dano sofrido pelo cidadão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Responsabilidade objetiva dispensa a prova de culpa, mas não dispensa a ligação entre a conduta do órgão e o dano. Essa ligação se chama nexo. Sem nexo, não há indenização.",
  "pegadinha": "Achar que “objetiva” significa pagar em qualquer caso.",
  "conhecimento": "Responsabilidade objetiva: dispensa culpa, exige conduta, dano e nexo (art. 1º, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-07",
  "materia": "transito",
  "aula": "transito-01",
  "topico": "Disposições preliminares e vias terrestres",
  "subassunto": "área particular fechada",
  "dificuldade": 5,
  "enunciado": "As normas administrativas do CTB não regem o deslocamento de um trator dentro de uma fazenda fechada à circulação pública, ainda que o condutor não possua habilitação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 1º alcança as vias terrestres abertas à circulação. Uma área particular fechada ao público não é via aberta. Se o trator sair para a via pública, o Código passa a valer.",
  "pegadinha": "A falta de habilitação desvia a atenção do ponto principal: o lugar.",
  "conhecimento": "O CTB rege o trânsito nas vias terrestres abertas à circulação (art. 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-08",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "cruzamento de duas rodovias",
  "dificuldade": 5,
  "enunciado": "Em local não sinalizado em que se cruzam duas rodovias, a preferência de passagem é do veículo que vier pela direita do condutor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A preferência da rodovia só vale quando apenas um dos fluxos vem de rodovia. Se os dois vêm de rodovia, sobra a regra geral: passa quem vem pela direita (art. 29, III, c).",
  "pegadinha": "Parar na ideia de que rodovia sempre tem preferência.",
  "conhecimento": "Dois fluxos de rodovia: vale a regra da direita.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-09",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "serviço de utilidade pública",
  "dificuldade": 5,
  "enunciado": "Os veículos prestadores de serviços de utilidade pública, quando em atendimento na via e devidamente sinalizados, gozam de livre parada e estacionamento e de prioridade de passagem nos cruzamentos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 29, VIII, dá a esses veículos só a livre parada e o livre estacionamento no local do serviço. A prioridade de passagem é dos veículos de emergência, como ambulância e viatura em urgência.",
  "pegadinha": "Um benefício verdadeiro é somado a outro, que é de veículos diferentes.",
  "conhecimento": "Utilidade pública: livre parada e estacionamento. Emergência: também prioridade de passagem.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-10",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "prudência especial",
  "dificuldade": 5,
  "enunciado": "Ao aproximar-se de qualquer tipo de cruzamento, inclusive o sinalizado a seu favor, o condutor deve transitar em velocidade moderada, de forma que possa deter o veículo com segurança.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 44 fala em qualquer tipo de cruzamento. O dever de prudência especial vale também para quem tem a preferência, pois pode ser preciso parar para pedestre ou veículo.",
  "pegadinha": "A palavra “qualquer” leva a marcar Errado, mas está na lei.",
  "conhecimento": "Prudência especial e velocidade moderada em qualquer tipo de cruzamento (art. 44).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-11",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "saída de lote lindeiro",
  "dificuldade": 5,
  "enunciado": "João sai da garagem de casa e ingressa na rua no momento em que um automóvel se aproxima pela esquerda dele. Como João vem pela direita do outro condutor, a preferência de passagem é de João.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem entra na via vindo de um lote lindeiro deve dar preferência aos veículos e pedestres que já transitam por ela (art. 36). A regra da direita vale para o cruzamento de vias, e não para a saída de garagem.",
  "pegadinha": "Aplicar a regra da direita a quem nem estava na via.",
  "conhecimento": "Quem sai de lote lindeiro dá preferência a quem já está na via (art. 36).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-12",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "infração por não dar preferência",
  "dificuldade": 5,
  "enunciado": "Deixar de dar preferência ao veículo que vem da direita, em interseção não sinalizada, é infração da mesma natureza que a cometida por quem desrespeita a placa “dê a preferência”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 215 reúne as duas situações e prevê, para ambas, infração grave e multa. Não é preciso haver placa para existir a infração.",
  "pegadinha": "Achar que sem placa a falta é mais leve.",
  "conhecimento": "Deixar de dar preferência (art. 215): infração grave, com ou sem placa.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-13",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "mudança de direção",
  "dificuldade": 5,
  "enunciado": "Durante a conversão, o condutor deve ceder passagem aos pedestres e ciclistas e aos veículos que transitem em sentido contrário pela pista da via da qual vai sair.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a regra do art. 38, parágrafo único. Quem muda de direção corta o caminho dos outros. Por isso espera os que seguem em sentido contrário, os pedestres e os ciclistas.",
  "pegadinha": "Esquecer que o ciclista também está na regra.",
  "conhecimento": "Quem converte cede passagem a pedestres, ciclistas e veículos em sentido contrário (art. 38, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-14",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "conversão à direita com sinal vermelho",
  "dificuldade": 5,
  "enunciado": "Diante do semáforo vermelho, a conversão à direita é permitida somente onde houver sinalização indicativa que a autorize, mantidos os deveres de prudência e de respeito à travessia de pedestres.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 44-A criou essa permissão, mas só onde uma placa autoriza. Mesmo assim, o condutor continua obrigado a cumprir os arts. 44, 45 e 70, que tratam de prudência, de não bloquear o cruzamento e de pedestres.",
  "pegadinha": "Entender que a permissão vale em todo semáforo.",
  "conhecimento": "Direita livre no vermelho só com sinalização que permita (art. 44-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-15",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "semáforo apagado",
  "dificuldade": 5,
  "enunciado": "No cruzamento de duas vias arteriais com o semáforo apagado por falta de energia e sem outra sinalização, comete infração média o condutor que não dá passagem ao veículo que vem pela direita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com o semáforo apagado, a interseção fica não sinalizada e vale a preferência de quem vem pela direita. Não respeitá-la é infração grave, e não média (art. 215, I, b).",
  "pegadinha": "A conduta está certa; o erro está só na natureza da infração.",
  "conhecimento": "Não dar preferência a quem vem da direita em local não sinalizado: infração grave.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-16",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "veículos sobre trilhos",
  "dificuldade": 5,
  "enunciado": "A preferência de passagem dos veículos que se deslocam sobre trilhos é absoluta e prescinde da observância das normas de circulação por parte de seus condutores.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 29, XII, dá preferência aos veículos sobre trilhos, mas respeitadas as normas de circulação. A preferência existe; o caráter absoluto, não.",
  "pegadinha": "Só a palavra “absoluta” e o seu complemento tornam o item errado.",
  "conhecimento": "Veículo sobre trilhos: preferência, respeitadas as normas de circulação (art. 29, XII).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-17",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "placa contra a regra da direita",
  "dificuldade": 5,
  "enunciado": "Na aproximação de um cruzamento, João encontra uma placa “dê a preferência” voltada para a sua via. Se o outro veículo vier pela sua esquerda, a preferência será de João.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A placa manda João ceder a passagem a quem circula pela outra via, venha da direita ou da esquerda. A regra da direita só vale em local não sinalizado.",
  "pegadinha": "Continuar aplicando a regra da direita onde já existe placa.",
  "conhecimento": "Havendo placa, ela prevalece sobre a regra da direita.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-18",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "alcance das regras legais de preferência",
  "dificuldade": 5,
  "enunciado": "As regras de preferência fundadas na circulação por rodovia, na circulação em rotatória e na aproximação pela direita aplicam-se somente aos locais não sinalizados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 29, III, começa exatamente assim: “se aproximarem de local não sinalizado”. Se há semáforo ou placa, é a sinalização que diz quem passa.",
  "pegadinha": "Desconfiar do “somente”, que aqui é fiel à lei.",
  "conhecimento": "Art. 29, III: regras para local não sinalizado.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-19",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "parada na área do cruzamento",
  "dificuldade": 5,
  "enunciado": "O condutor que para o veículo na área do cruzamento de vias, prejudicando a circulação de veículos e pedestres, comete infração grave, sujeita a multa e remoção do veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Parar na área de cruzamento, prejudicando a circulação, é infração média, punida com multa (art. 182, VII). Não há previsão de remoção para essa parada.",
  "pegadinha": "Trocar a parada (média) pelo estacionamento, que tem regra mais severa.",
  "conhecimento": "Parar na área de cruzamento: infração média e multa (art. 182, VII).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-01-2-20",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "cruzamento de estradas",
  "dificuldade": 5,
  "enunciado": "No cruzamento não sinalizado de duas estradas, tem preferência o veículo que vem pela direita, ainda que o outro circule pela via mais larga e de maior movimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Estrada não é rodovia, e não há rotatória no caso. Resta a regra da direita. Largura e movimento da via não contam para a preferência.",
  "pegadinha": "Dar preferência à via que “parece” principal.",
  "conhecimento": "Sem rodovia e sem rotatória, a preferência é de quem vem pela direita.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-01",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "lote lindeiro",
  "dificuldade": 5,
  "raciocinio": "Posto à margem da pista é lote lindeiro; quem vem dele entra numa via onde outros já circulam, logo cede a vez a todos eles.",
  "enunciado": "O condutor que deixa um posto de combustível à margem da rodovia para entrar na pista deve dar preferência aos veículos e também aos pedestres que já circulam por ela, mesmo que não haja placa nem semáforo no acesso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 36 do CTB manda quem entra na via vindo de lote lindeiro dar preferência aos veículos e pedestres que já transitam nela; a regra vale sem depender de sinalização.",
  "pegadinha": "A ausência de sinal não muda nada; e a preferência alcança os pedestres, não só os veículos.",
  "conhecimento": "Quem sai de imóvel ou área à beira da via espera: veículos e pedestres que já estão na via passam primeiro (art. 36).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-02",
  "materia": "transito",
  "aula": "transito-02",
  "topico": "Preferência de passagem e cruzamentos",
  "subassunto": "emergência no cruzamento",
  "dificuldade": 5,
  "raciocinio": "O CTB dá a vez à viatura, mas exige dela velocidade reduzida e respeito às demais normas exatamente no cruzamento.",
  "enunciado": "Com sirene e luz intermitente acionadas em serviço de urgência, a viatura policial passa a ter prioridade no cruzamento e, por essa prerrogativa, fica liberada de reduzir a velocidade e das demais normas de circulação ao atravessá-lo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 29, VII, d, determina que a prioridade de passagem na via e no cruzamento se dê com velocidade reduzida, com os devidos cuidados de segurança e obedecidas as demais normas do CTB; prioridade não é dispensa de cautela.",
  "pegadinha": "A primeira parte está certa; o erro está em transformar prioridade em licença para passar sem reduzir.",
  "conhecimento": "Emergência em serviço de urgência tem prioridade, mas atravessa o cruzamento devagar e com cuidado (art. 29, VII, d).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-03",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "entregar a direção a suspenso",
  "dificuldade": 5,
  "raciocinio": "Condutor suspenso cai no 162, II (três vezes); o art. 163 copia essa natureza e essa multa para quem entregou o carro.",
  "enunciado": "O proprietário que entrega a direção de seu carro a pessoa com o direito de dirigir suspenso comete infração gravíssima e fica sujeito à mesma multa aplicada a quem dirige nessa condição, ou seja, três vezes o valor básico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 163 manda aplicar a quem entrega a direção as mesmas infração e penalidade do inciso do art. 162 em que o condutor se encaixa; dirigir com o direito suspenso (162, II) é gravíssima com multa de três vezes.",
  "pegadinha": "Não há multa própria e menor para quem entrega; o fator acompanha a situação de quem recebe o volante.",
  "conhecimento": "Quem entrega a direção leva a pena do inciso do art. 162 em que o condutor se encaixa (art. 163).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-04",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "art. 166 sem fator",
  "dificuldade": 5,
  "raciocinio": "O condutor é habilitado, então o caso sai do art. 162 e cai no 166, que traz só multa simples.",
  "enunciado": "Entregar a direção a pessoa habilitada que, por exaustão, não tem condições de dirigir com segurança sujeita quem entregou à multa de três vezes e à retenção do veículo, como na entrega a pessoa não habilitada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 166 prevê infração gravíssima com multa simples, sem fator multiplicador e sem medida administrativa; o regime da entrega a não habilitado (art. 163 com o 162) não se aplica a quem tem habilitação.",
  "pegadinha": "A natureza gravíssima confunde; o que difere do art. 163 é o valor (sem fator) e a falta de retenção.",
  "conhecimento": "Entregar a direção a habilitado sem condições físicas ou psíquicas: gravíssima, multa simples e nenhuma medida (art. 166).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-05",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "penalidades cumulativas",
  "dificuldade": 5,
  "raciocinio": "Há duas condutas distintas (art. 167 e art. 162, V), cada uma com sua multa, e o art. 266 manda somá-las.",
  "enunciado": "Se, numa mesma abordagem, o condutor é flagrado dirigindo sem o cinto de segurança e com a habilitação vencida há mais de trinta dias, cada infração gera sua própria penalidade, e ambas são aplicadas cumulativamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 266 do CTB determina que, cometidas duas ou mais infrações simultaneamente, as respectivas penalidades sejam aplicadas de forma cumulativa; uma não absorve a outra.",
  "pegadinha": "Não vale a ideia de aplicar só a mais grave; o CTB não adota absorção entre infrações simultâneas.",
  "conhecimento": "Infrações cometidas ao mesmo tempo: as penalidades se somam (art. 266).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-02-1-06",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "documento de porte sem pontos",
  "dificuldade": 5,
  "raciocinio": "Pontuação segue a natureza, salvo as exceções do § 4º; o art. 232 está na lista de exceções.",
  "enunciado": "Conduzir o veículo sem o documento de porte obrigatório gera multa e retenção do veículo e, por ser infração de natureza leve, acrescenta três pontos ao prontuário do condutor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 259, § 4º, II, exclui da pontuação a infração do art. 232 (sem documento de porte obrigatório), mantidas a multa e a retenção; natureza e penalidade continuam, só os pontos não entram.",
  "pegadinha": "A natureza leve e a retenção estão certas; o erro é ligar automaticamente a natureza aos pontos.",
  "conhecimento": "Infrações de papel (arts. 221, 230 VII e XXI, 232, 233, 233-A, 240 e 241) não somam pontos ao condutor.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-01",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "recurso contra inaptidão permanente",
  "dificuldade": 5,
  "enunciado": "Compete ao Cetran julgar o recurso contra decisão do órgão executivo estadual que reconhece a inaptidão permanente do candidato, constatada em exame de aptidão física, mental ou psicológica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 14, V, dá ao Cetran dois grupos de recursos: os contra decisões das Jari e os contra decisões do órgão executivo estadual nos casos de inaptidão permanente. Este segundo não passa pela Jari.",
  "pegadinha": "Pensar que todo recurso começa na Jari.",
  "conhecimento": "Inaptidão permanente: o recurso vai ao Cetran (CTB, art. 14, V, b).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-02",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "conflito de circunscrição entre municípios",
  "dificuldade": 5,
  "enunciado": "Cabe ao Contran, e não ao Cetran, dirimir conflitos sobre circunscrição e competência de trânsito surgidos entre dois municípios do mesmo estado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No âmbito dos municípios, quem resolve esse conflito é o Cetran (art. 14, IX). O Contran cuida dos conflitos no âmbito da União, dos estados e do ente distrital.",
  "pegadinha": "O nome do Contran parece mais importante e atrai o erro.",
  "conhecimento": "Conflito entre municípios: Cetran (art. 14, IX).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-03",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "apoio da Jari",
  "dificuldade": 5,
  "enunciado": "A Jari possui regimento próprio, mas recebe apoio administrativo e financeiro do órgão ou entidade de trânsito junto ao qual funciona.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É o que prevê o art. 16, parágrafo único. Ela julga com regras próprias, embora use a estrutura e o dinheiro do órgão em que está instalada.",
  "pegadinha": "Supor que ter apoio do órgão tira da Jari o regimento próprio.",
  "conhecimento": "Jari: regimento próprio e apoio do órgão junto ao qual funciona (art. 16, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-04",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "onde se apresenta o recurso",
  "dificuldade": 5,
  "enunciado": "O recurso contra a penalidade é interposto diretamente perante a Jari, que deve comunicar a autoridade de trânsito no prazo de dez dias para que se manifeste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O recurso é apresentado à autoridade que aplicou a penalidade. É ela que remete o recurso tempestivo à Jari, em dez dias contados da interposição (art. 285, caput e § 2º).",
  "pegadinha": "O prazo está certo; o caminho foi invertido.",
  "conhecimento": "Recurso: entregue à autoridade que puniu, que o envia à Jari em 10 dias (art. 285).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-05",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "efeito suspensivo",
  "dificuldade": 5,
  "enunciado": "O recurso apresentado à Jari fora do prazo legal é arquivado e não possui efeito suspensivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O recurso no prazo suspende os efeitos da penalidade. O intempestivo, isto é, fora do prazo, não tem esse efeito e deve ser arquivado (art. 285, §§ 1º e 5º).",
  "pegadinha": "Achar que todo recurso suspende a multa.",
  "conhecimento": "Recurso intempestivo: sem efeito suspensivo e arquivado (art. 285, §§ 1º e 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-06",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "prazo para julgar o recurso",
  "dificuldade": 5,
  "enunciado": "A Jari dispõe de doze meses, contados do recebimento do recurso, para julgá-lo, sob pena de prescrição da pretensão punitiva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo é de 24 meses, contado do recebimento do recurso pelo órgão julgador (art. 285, § 6º). A consequência está certa: passar do prazo leva à prescrição da pretensão punitiva (art. 289-A).",
  "pegadinha": "A consequência verdadeira faz aceitar o prazo errado.",
  "conhecimento": "Jari: 24 meses para julgar; depois, prescrição (arts. 285, § 6º, e 289-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-07",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "recurso pela autoridade",
  "dificuldade": 5,
  "enunciado": "Provido pela Jari o recurso do condutor, a autoridade que impôs a penalidade pode recorrer dessa decisão no prazo de trinta dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 288, § 1º, permite recurso dos dois lados. Se a Jari nega, recorre o responsável pela infração. Se a Jari aceita o recurso, quem pode recorrer é a autoridade que aplicou a penalidade.",
  "pegadinha": "Pensar que só o condutor recorre.",
  "conhecimento": "Decisão da Jari a favor do condutor: a autoridade pode recorrer em 30 dias (art. 288, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-08",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "segunda instância de multa da União",
  "dificuldade": 5,
  "enunciado": "O recurso contra decisão da Jari em multa aplicada por órgão da União é julgado pelo Cetran do estado em que a infração foi cometida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando a penalidade é de órgão da União, quem julga é um colegiado especial, formado pelo Coordenador-Geral da Jari, pelo Presidente da Junta que apreciou o recurso e por mais um Presidente de Junta (art. 289, I). O Cetran julga as penalidades de órgãos estaduais e municipais.",
  "pegadinha": "Aplicar a regra dos órgãos estaduais à multa federal.",
  "conhecimento": "Multa de órgão da União: colegiado especial; de estado ou município: Cetran (art. 289).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-09",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "quem nomeia os membros do Cetran",
  "dificuldade": 5,
  "enunciado": "Os membros do Cetran são nomeados pelo Governador do estado, devem ter reconhecida experiência em trânsito e cumprem mandato de dois anos, admitida a recondução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 15 traz essas três regras. Presidente e membros são nomeados pelo Governador, e a lei admite que sejam reconduzidos.",
  "pegadinha": "Trocar a recondução admitida por recondução vedada.",
  "conhecimento": "Cetran: nomeação pelo Governador, mandato de 2 anos, com recondução (art. 15).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-10",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "recurso sem pagamento da multa",
  "dificuldade": 5,
  "enunciado": "O recurso do infrator à Jari prescinde do pagamento prévio da multa, exigência que o CTB mantém para o recurso em segunda instância.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nenhum dos dois recursos depende do pagamento da multa. A exigência para a segunda instância já existiu no art. 288, mas foi revogada.",
  "pegadinha": "A exigência aparece em materiais antigos, anteriores à revogação.",
  "conhecimento": "Recorrer, nas duas instâncias, independe do pagamento da multa.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-11",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "recurso apresentado no domicílio",
  "dificuldade": 5,
  "enunciado": "Se a infração for cometida em localidade diversa daquela do licenciamento do veículo, o recurso poderá ser apresentado ao órgão de trânsito da residência do infrator, que o remeterá à autoridade que impôs a penalidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 287 facilita a defesa de quem mora longe do lugar da infração. O órgão da residência só recebe e encaminha. Quem puniu continua sendo o responsável pelo processo.",
  "pegadinha": "Achar que o órgão do domicílio passa a julgar o recurso.",
  "conhecimento": "Infração em outra localidade: o recurso pode ser entregue no órgão do domicílio (art. 287).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-12",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "informações pedidas pela Jari",
  "dificuldade": 5,
  "enunciado": "Entre as competências da Jari está a de anular de ofício as autuações em que observar problemas que se repitam sistematicamente, ainda que não tenha havido recurso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Jari julga recursos. Quando percebe problemas que se repetem nas autuações, ela encaminha a informação aos órgãos de trânsito (art. 17, III). Não há previsão de anular autuação sem recurso.",
  "pegadinha": "O começo lembra o texto da lei, mas a providência é outra.",
  "conhecimento": "Jari: julga recursos, pede informações e comunica problemas repetidos (art. 17).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-13",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Jari e Cetran: recursos e competências",
  "subassunto": "encerramento da instância administrativa",
  "dificuldade": 5,
  "enunciado": "A falta de interposição de recurso no prazo legal encerra a instância administrativa de julgamento da penalidade, assim como a encerra o julgamento do recurso contra a decisão da Jari.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 290 lista os casos de encerramento. Entre eles estão o julgamento do recurso contra a decisão da Jari e a falta de recurso no prazo. Também encerra o pagamento com reconhecimento da infração, sem defesa nem recurso.",
  "pegadinha": "Supor que só o julgamento final encerra o processo.",
  "conhecimento": "Encerram a via administrativa: julgamento em 2ª instância, falta de recurso no prazo ou pagamento com reconhecimento (art. 290).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-14",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "credenciamento de escolta",
  "dificuldade": 5,
  "enunciado": "No âmbito das rodovias e estradas federais, compete à PRF credenciar os serviços de escolta, bem como fiscalizar e adotar medidas de segurança relativas à remoção de veículos, à escolta e ao transporte de carga indivisível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a competência do art. 20, V. Além de fiscalizar, a PRF credencia quem presta o serviço de escolta de cargas.",
  "pegadinha": "Atribuir o credenciamento ao órgão rodoviário.",
  "conhecimento": "A PRF credencia os serviços de escolta (CTB, art. 20, V).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-15",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "suspensão e comunicação",
  "dificuldade": 5,
  "enunciado": "Aplicada pela PRF a suspensão do direito de dirigir prevista de forma específica para a infração, a penalidade deve ser comunicada ao Contran.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A PRF pode aplicar essa suspensão, mas a comunicação é feita ao órgão máximo executivo de trânsito da União (art. 20, XII), e não ao Contran, que é o órgão normativo.",
  "pegadinha": "Só o destinatário da comunicação foi trocado.",
  "conhecimento": "Suspensão aplicada pela PRF: comunicar ao órgão máximo executivo de trânsito da União (art. 20, XII).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-16",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "patrimônio protegido pelo patrulhamento",
  "dificuldade": 5,
  "enunciado": "O patrulhamento ostensivo realizado pela PRF tem por objetivo preservar a ordem, a incolumidade das pessoas, o patrimônio da União e o de terceiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 20, II, inclui os dois patrimônios, o da União e o de terceiros. Terceiros são as outras pessoas, físicas ou jurídicas.",
  "pegadinha": "Achar que a PRF protege só o patrimônio da União.",
  "conhecimento": "Patrulhamento: ordem, incolumidade das pessoas, patrimônio da União e de terceiros (art. 20, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-17",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "estudos sobre sinistros",
  "dificuldade": 5,
  "enunciado": "Compete à PRF coletar dados estatísticos e elaborar estudos sobre sinistros de trânsito e suas causas, cabendo ao órgão rodoviário federal, com exclusividade, adotar medidas operacionais preventivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A própria PRF adota ou indica as medidas operacionais preventivas e depois as encaminha ao órgão rodoviário federal (art. 20, VII). Não existe a exclusividade citada.",
  "pegadinha": "A primeira parte é cópia da lei; o erro vem na divisão de tarefas.",
  "conhecimento": "A PRF coleta dados, faz estudos e adota ou indica medidas preventivas (art. 20, VII).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-18",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "poluentes e ruído",
  "dificuldade": 5,
  "enunciado": "Compete à PRF fiscalizar o nível de emissão de poluentes e ruído produzidos pelos veículos automotores ou pela sua carga e prestar apoio, quando solicitado, às ações específicas dos órgãos ambientais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É o art. 20, XI. A fiscalização de poluentes e ruído nas rodovias federais é da PRF. Já o apoio às ações próprias dos órgãos ambientais depende de pedido.",
  "pegadinha": "Pensar que o tema é só dos órgãos ambientais.",
  "conhecimento": "Poluentes e ruído: fiscalização da PRF, com apoio aos órgãos ambientais quando solicitado (art. 20, XI).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-19",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "arrecadação de estadia e remoção",
  "dificuldade": 5,
  "enunciado": "Nas rodovias federais, a PRF arrecada as multas que aplica, mas os valores de estadia e remoção de veículos são arrecadados pelo órgão executivo rodoviário da União.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 20, III, dá à PRF a arrecadação das multas e também dos valores de estadia e remoção de veículos, objetos e animais, além dos de escolta de cargas superdimensionadas ou perigosas.",
  "pegadinha": "Reconhecer a multa e duvidar do resto.",
  "conhecimento": "A PRF arrecada multas e valores de estadia, remoção e escolta (art. 20, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-20",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "educação para o trânsito",
  "dificuldade": 5,
  "enunciado": "A participação da PRF em projetos e programas de educação e segurança deve seguir as diretrizes estabelecidas pelo Contran.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 20, IX, manda a PRF promover e participar desses projetos e programas de acordo com as diretrizes do Contran, que é o órgão normativo do sistema.",
  "pegadinha": "Trocar o Contran pelo órgão máximo executivo.",
  "conhecimento": "Programas de educação da PRF seguem as diretrizes do Contran (art. 20, IX).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-21",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "direito de vizinhança",
  "dificuldade": 5,
  "enunciado": "Constatada construção não autorizada na faixa da rodovia federal, cabe à PRF comunicar o fato ao órgão rodoviário, único competente para promover a interdição da obra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A PRF deve zelar pelas normas do direito de vizinhança e promover ela mesma a interdição de construções e instalações não autorizadas (art. 20, VI). O que ela pede ao órgão rodoviário são medidas emergenciais.",
  "pegadinha": "Confundir a interdição com o pedido de medidas emergenciais.",
  "conhecimento": "A PRF promove a interdição de construções não autorizadas (art. 20, VI).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-22",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "integração para compensação de multas",
  "dificuldade": 5,
  "enunciado": "A integração da PRF a outros órgãos do Sistema Nacional de Trânsito, para arrecadação e compensação das multas que impõe, visa, entre outros fins, à unificação do licenciamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 20, X, aponta como finalidades a unificação do licenciamento e a simplificação e a rapidez das transferências de veículos e de prontuários entre as unidades da Federação.",
  "pegadinha": "Achar que licenciamento não tem relação com a PRF.",
  "conhecimento": "Integração da PRF: arrecadar e compensar multas, com vistas à unificação do licenciamento (art. 20, X).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-23",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "âmbito de atuação",
  "dificuldade": 5,
  "enunciado": "As competências atribuídas à PRF pelo CTB são exercidas nas rodovias federais, ao passo que nas estradas federais, por não serem pavimentadas, a fiscalização cabe à polícia militar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 20 fala em rodovias e estradas federais. O pavimento diferencia uma da outra, mas não muda a competência da PRF.",
  "pegadinha": "A diferença entre estrada e rodovia é verdadeira, mas não serve para isso.",
  "conhecimento": "A PRF atua nas rodovias e nas estradas federais (art. 20, caput).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-04-1-24",
  "materia": "transito",
  "aula": "transito-04",
  "topico": "Competências da PRF no CTB",
  "subassunto": "suspensão por pontos",
  "dificuldade": 5,
  "enunciado": "Não se inclui entre as competências da PRF a aplicação da suspensão do direito de dirigir decorrente da soma de pontos do condutor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A PRF só aplica a suspensão prevista de forma específica para a infração, como nas infrações autossuspensivas (art. 20, XII). A suspensão por pontos é do órgão executivo de trânsito que mantém o registro da habilitação.",
  "pegadinha": "Saber que a PRF suspende e esquecer em que casos.",
  "conhecimento": "PRF: suspensão específica da infração, não a decorrente de pontos (art. 20, XII).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-01",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "parada obrigatória à frente",
  "dificuldade": 5,
  "enunciado": "A placa que avisa “parada obrigatória à frente” classifica-se como de advertência e, por si só, não obriga o condutor a parar no ponto em que ela está instalada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Essa placa avisa que adiante existe uma parada obrigatória. Quem manda parar é a outra, a octogonal com a palavra “PARE”, que é de regulamentação e vale no local onde está.",
  "pegadinha": "O nome “parada obrigatória” leva a pensar em placa de regulamentação.",
  "conhecimento": "Advertência avisa do que vem à frente; regulamentação manda.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-02",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "placas sobre ciclistas",
  "dificuldade": 5,
  "enunciado": "As placas “passagem sinalizada de ciclistas” e “circulação exclusiva de ciclistas” classificam-se, ambas, como placas de advertência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira avisa que há ciclistas atravessando e é de advertência. A segunda impõe quem pode circular ali e, por isso, é de regulamentação.",
  "pegadinha": "O mesmo assunto, ciclistas, aparece em dois tipos de placa.",
  "conhecimento": "Passagem sinalizada: advertência. Circulação exclusiva: regulamentação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-03",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "duplo sentido de circulação",
  "dificuldade": 5,
  "enunciado": "As placas que informam o sentido de circulação da via e o duplo sentido de circulação são de regulamentação, ainda que pareçam ter caráter apenas informativo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Elas dizem em que sentido se pode circular. Quem anda no sentido contrário descumpre uma ordem. Por isso são de regulamentação, e não de indicação.",
  "pegadinha": "Confundir informar a regra com apenas orientar o caminho.",
  "conhecimento": "Placas de sentido de circulação são de regulamentação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-04",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "cores das placas de indicação",
  "dificuldade": 5,
  "enunciado": "Nas placas de indicação, o fundo marrom identifica os serviços auxiliares, como posto de abastecimento e hospital, e o fundo azul identifica os atrativos turísticos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As cores foram trocadas. O azul é dos serviços auxiliares, e o marrom é dos atrativos turísticos. O verde costuma ser usado na orientação de destino nas rodovias.",
  "pegadinha": "As duas cores existem; só mudaram de lugar.",
  "conhecimento": "Azul: serviços auxiliares. Marrom: atrativos turísticos. Verde: destino.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-05",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "Cruz de Santo André",
  "dificuldade": 5,
  "enunciado": "A Cruz de Santo André, utilizada em passagem de nível, é sinal de advertência que não segue a forma padrão desse tipo de placa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A forma padrão da advertência é a quadrada, com uma diagonal na vertical. A Cruz de Santo André tem forma de X e, mesmo assim, é de advertência.",
  "pegadinha": "Excluir a cruz da advertência por não ter a forma de losango.",
  "conhecimento": "Cruz de Santo André: advertência com forma própria, em X.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-06",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "placas educativas",
  "dificuldade": 5,
  "enunciado": "As placas que indicam atrativos turísticos e as placas educativas classificam-se como de indicação, ao passo que as de identificação de rodovia classificam-se como de regulamentação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As três são placas de indicação. Identificar a rodovia é orientar o usuário, e não impor uma ordem. A regulamentação traz obrigações, proibições e restrições.",
  "pegadinha": "Duas das três classificações estão certas; o erro está na última.",
  "conhecimento": "Identificação de rodovia, atrativos turísticos e educativas: todas de indicação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-07",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "advertência em obras",
  "dificuldade": 5,
  "enunciado": "Na sinalização temporária de obras, as placas de advertência utilizam fundo laranja, em lugar do amarelo da sinalização permanente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A cor laranja avisa que a situação é temporária. A advertência comum, permanente, continua com fundo amarelo e símbolo preto.",
  "pegadinha": "Lembrar só do amarelo como cor da advertência.",
  "conhecimento": "Advertência temporária de obras: fundo laranja.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-08",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "tarja vermelha",
  "dificuldade": 5,
  "enunciado": "Excetuadas as placas de parada obrigatória e de dê a preferência, as placas de regulamentação têm forma circular, fundo branco, orla vermelha e tarja vermelha na diagonal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A forma circular, o fundo branco e a orla vermelha são a regra. A tarja na diagonal aparece só nas placas que proíbem. As de obrigação, como a de sentido obrigatório, não têm tarja.",
  "pegadinha": "Três características corretas escondem a quarta, que não é geral.",
  "conhecimento": "Tarja vermelha: só nas placas de proibição.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-09",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Sinalização vertical",
  "subassunto": "mensagens variáveis",
  "dificuldade": 5,
  "enunciado": "Um painel eletrônico que informa ao condutor, por mensagens que se alteram conforme as condições do trânsito, pode integrar a sinalização vertical.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A sinalização vertical transmite mensagens de caráter permanente e, eventualmente, variável. O que a define é a posição vertical, ao lado da pista ou suspenso sobre ela, e não a placa fixa.",
  "pegadinha": "Achar que painel eletrônico é sempre sinalização luminosa.",
  "conhecimento": "Sinalização vertical: mensagem permanente e, eventualmente, variável.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-10",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "estacionamento de uso coletivo",
  "dificuldade": 5,
  "enunciado": "A instalação da sinalização de trânsito no estacionamento de um supermercado aberto ao público cabe ao órgão municipal de trânsito, por se tratar de via terrestre para os efeitos do CTB.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O estacionamento de uso coletivo é mesmo tratado como via terrestre. Porém a responsabilidade pela instalação da sinalização ali é do proprietário (art. 80, § 3º).",
  "pegadinha": "O motivo apresentado é verdadeiro, mas não muda o responsável.",
  "conhecimento": "Estacionamento privado de uso coletivo e condomínio: sinaliza o proprietário (art. 80, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-11",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "publicidade ao longo da via",
  "dificuldade": 5,
  "enunciado": "A instalação de painel publicitário ao longo da via, sem contato com a sinalização, depende de prévia aprovação do órgão com circunscrição sobre a via.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 83 não proíbe a publicidade ao longo da via. Ele exige aprovação prévia. O que é proibido é colocar publicidade sobre o sinal ou junto dele (art. 82).",
  "pegadinha": "Confundir com a proibição total de publicidade na própria placa.",
  "conhecimento": "Publicidade ao longo da via: permitida com aprovação prévia (art. 83).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-12",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "quem autoriza a sinalização experimental",
  "dificuldade": 5,
  "enunciado": "Cabe ao Contran autorizar, em caráter experimental e por período prefixado, a utilização de sinalização não prevista no CTB.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem autoriza é o órgão máximo executivo de trânsito da União (art. 80, § 2º). O caráter experimental e o período prefixado estão de acordo com a lei.",
  "pegadinha": "O texto antigo da lei citava o Contran, e muitos materiais ainda repetem isso.",
  "conhecimento": "Sinalização experimental: autoriza o órgão máximo executivo de trânsito da União.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-13",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "sinalização de vagas reservadas",
  "dificuldade": 5,
  "enunciado": "As vagas de estacionamento regulamentado devem ter, além da placa que indica a sua destinação, placa com os dados sobre a infração por estacionamento indevido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a exigência do art. 86-A, que vale, por exemplo, para vagas de pessoa idosa e de pessoa com deficiência. São duas informações: para quem é a vaga e qual a infração de quem a usa sem direito.",
  "pegadinha": "Achar que basta a placa com o símbolo da vaga.",
  "conhecimento": "Vaga regulamentada: placa da destinação e placa com os dados da infração (art. 86-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-14",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "efeito da sinalização insuficiente",
  "dificuldade": 5,
  "enunciado": "Constatada a insuficiência da sinalização no local da infração, a multa aplicada deve ser convertida em advertência por escrito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com sinalização insuficiente ou incorreta, nenhuma sanção é aplicada (art. 90). A advertência por escrito também é penalidade e, por isso, não pode substituir a multa nesse caso.",
  "pegadinha": "A conversão parece uma solução justa, mas não existe na lei.",
  "conhecimento": "Sinalização insuficiente ou incorreta: não se aplica sanção alguma (art. 90).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-15",
  "materia": "transito",
  "aula": "transito-05",
  "topico": "Implantação da sinalização e sinalização experimental",
  "subassunto": "decisão sobre o pedido experimental",
  "dificuldade": 5,
  "enunciado": "Diante do pedido de uso de sinalização experimental, o órgão máximo executivo de trânsito da União pode autorizar o uso, autorizar somente testes ou proibir a sinalização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regulamentação dá essas três saídas. Autorizar testes é um passo menor do que autorizar o uso na via pelo prazo pedido.",
  "pegadinha": "Pensar que a resposta só pode ser sim ou não.",
  "conhecimento": "Pedido experimental: autorizar o uso, autorizar testes ou proibir.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-16",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "obstáculo na calçada",
  "dificuldade": 5,
  "enunciado": "O obstáculo à livre circulação que não possa ser retirado deve ser devida e imediatamente sinalizado, ainda que esteja na calçada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 94 trata da via e também da calçada. Primeiro se retira o obstáculo. Se isso não for possível, ele precisa ser sinalizado na hora.",
  "pegadinha": "Achar que a regra só protege os veículos.",
  "conhecimento": "Obstáculo na via ou na calçada: retirar ou, se impossível, sinalizar de imediato (art. 94).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-17",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "multa e responsabilidade civil e penal",
  "dificuldade": 5,
  "enunciado": "A multa aplicada a quem inicia evento na via sem a permissão prévia exclui a responsabilização civil pelos mesmos fatos, mas não a penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A multa é aplicada independentemente das cominações cíveis e penais (art. 95, § 3º). Assim, o responsável pode pagar a multa, indenizar os danos e ainda responder pelo crime, se houver.",
  "pegadinha": "Só metade da afirmação é verdadeira.",
  "conhecimento": "Multa do art. 95 não afasta responsabilidade civil nem penal.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-18",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "multa diária até regularizar",
  "dificuldade": 5,
  "enunciado": "Além da multa pelo descumprimento das regras sobre obras na via, incide multa diária no mesmo valor, contada a partir do prazo final concedido pela autoridade de trânsito, até a regularização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 95, § 3º, prevê as duas. A multa diária não corre desde o primeiro dia da obra. Ela começa quando termina o prazo dado pela autoridade para regularizar.",
  "pegadinha": "Contar a multa diária desde o início da obra.",
  "conhecimento": "Multa diária: começa após o prazo final concedido pela autoridade (art. 95, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-19",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "projeto de polo atrativo de trânsito",
  "dificuldade": 5,
  "enunciado": "O projeto de edificação que possa transformar-se em polo atrativo de trânsito pode ser aprovado sem previsão de área para estacionamento, desde que indique as vias de acesso e conte com a anuência do órgão de trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 93 exige três coisas juntas: anuência prévia do órgão com circunscrição sobre a via, área para estacionamento e indicação das vias de acesso adequadas. Uma não substitui a outra.",
  "pegadinha": "Dois requisitos verdadeiros são usados para dispensar o terceiro.",
  "conhecimento": "Polo atrativo: anuência prévia, estacionamento e vias de acesso (art. 93).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-20",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "normas de engenharia de tráfego",
  "dificuldade": 5,
  "enunciado": "As normas e os regulamentos adotados em todo o território nacional na implementação das soluções de Engenharia de Tráfego são estabelecidos pelo Contran.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a regra do art. 91. O órgão local escolhe e executa a solução na sua via, mas segue os padrões fixados pelo Contran.",
  "pegadinha": "Atribuir a norma ao órgão rodoviário, que só a executa.",
  "conhecimento": "Padrões nacionais de Engenharia de Tráfego: Contran (art. 91).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-21",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "multa ao servidor",
  "dificuldade": 5,
  "enunciado": "O servidor público responsável pela aprovação de projeto de polo atrativo de trânsito em desacordo com o CTB não se sujeita à multa diária, prevista apenas para as irregularidades em obras e eventos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 95, § 4º, alcança quem descumpre o próprio art. 95 e também os arts. 93 e 94. Como o polo atrativo está no art. 93, o servidor responsável paga multa diária de 50% do dia de vencimento ou remuneração.",
  "pegadinha": "A multa fica no artigo das obras, mas alcança os dois anteriores.",
  "conhecimento": "Servidor: multa diária de 50% do dia de remuneração, nos casos dos arts. 93, 94 e 95.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-22",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "fixação do valor da multa",
  "dificuldade": 5,
  "enunciado": "Na fixação da multa pelo descumprimento das regras sobre obras e eventos na via, consideram-se a dimensão da obra ou do evento e o prejuízo causado ao trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O CTB dá um valor mínimo e um máximo. Para escolher o valor, a autoridade olha o tamanho da obra ou do evento e quanto o trânsito foi prejudicado (art. 95, § 3º).",
  "pegadinha": "Procurar critérios como reincidência ou renda, que não estão na regra.",
  "conhecimento": "Critérios da multa: dimensão da obra ou evento e prejuízo ao trânsito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-23",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "quem avisa a comunidade",
  "dificuldade": 5,
  "enunciado": "Em caso de interdição programada da via, cabe ao responsável pela obra avisar a comunidade, pelos meios de comunicação social, com quarenta e oito horas de antecedência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo e o meio estão certos, mas o aviso é dever da autoridade de trânsito com circunscrição sobre a via (art. 95, § 2º). O responsável pela obra tem o dever de sinalizar.",
  "pegadinha": "Passar ao executor da obra uma tarefa da autoridade.",
  "conhecimento": "Sinaliza: o responsável pela obra. Avisa a comunidade: a autoridade de trânsito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-24",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "evento em rodovia federal",
  "dificuldade": 5,
  "enunciado": "A permissão prévia para evento que possa interromper a circulação em uma rodovia federal deve ser dada pelo órgão com circunscrição sobre a rodovia, não bastando a autorização do município em que o trecho se localiza.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 95 exige permissão de quem tem circunscrição sobre a via. Na rodovia federal, esse órgão é da União. O município não decide sobre ela, mesmo que o trecho passe pelo seu território.",
  "pegadinha": "Confundir o lugar do evento com quem responde pela via.",
  "conhecimento": "A permissão é do órgão com circunscrição sobre a via (art. 95).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-05-1-25",
  "materia": "transito",
  "aula": "transito-06",
  "topico": "Obras, eventos e engenharia de tráfego",
  "subassunto": "natureza da punição",
  "dificuldade": 5,
  "enunciado": "Iniciar obra que perturbe a circulação sem permissão prévia é infração gravíssima, com registro de sete pontos na habilitação do responsável pela execução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 95, § 3º, prevê uma multa própria, entre R$ 81,35 e R$ 488,10, além da multa diária. Não há classificação em leve, média, grave ou gravíssima nem pontos na habilitação.",
  "pegadinha": "Usar a tabela de infrações dos condutores para quem executa obra.",
  "conhecimento": "Obra sem permissão: multa própria de R$ 81,35 a R$ 488,10, sem pontos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-01",
  "materia": "transito",
  "aula": "transito-07",
  "topico": "Processo de habilitação e exames",
  "subassunto": "quem pode aplicar os exames",
  "dificuldade": 5,
  "enunciado": "Os exames de habilitação, inclusive o de direção veicular, podem ser aplicados por entidades privadas credenciadas pelo órgão executivo de trânsito, conforme as normas do Contran.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O credenciamento de entidades públicas ou privadas é possível para os exames de habilitação, mas o art. 148 deixa de fora justamente o de direção veicular.",
  "pegadinha": "A palavra “inclusive” ocupa o lugar de “exceto”.",
  "conhecimento": "Exames podem ser credenciados, exceto o de direção veicular (art. 148).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-02",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "retenção de transporte coletivo",
  "dificuldade": 5,
  "enunciado": "A critério do agente, pode deixar de ser retido de imediato o ônibus que transporta passageiros, desde que ofereça condições de segurança para circular em via pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 270, § 5º, evita que os passageiros fiquem parados na via. A mesma regra vale para produto perigoso ou perecível. Sem segurança para circular, o veículo fica retido.",
  "pegadinha": "Achar que a retenção é sempre automática.",
  "conhecimento": "Coletivo com passageiros, carga perigosa ou perecível: retenção imediata pode ser dispensada, se houver segurança.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-03",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "falta de condutor habilitado",
  "dificuldade": 5,
  "enunciado": "Se nenhum condutor habilitado se apresentar no local, o veículo em condições de segurança permanecerá retido na via, sob a guarda do agente, até o prazo de trinta dias para a regularização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sem condutor habilitado no local, a retenção se transforma em remoção ao depósito (art. 270, § 4º). Os trinta dias são para regularizar a falha de veículo já liberado a pessoa habilitada.",
  "pegadinha": "O prazo de trinta dias existe, mas para outra situação.",
  "conhecimento": "Sem condutor habilitado no local: remoção ao depósito (art. 270, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-04",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "limite da cobrança da estada",
  "dificuldade": 5,
  "enunciado": "Um veículo que ficou nove meses no depósito só pode ter a estada cobrada, no máximo, pelo período correspondente a seis meses.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A cobrança é feita pelos dias em que o veículo ficou no depósito, mas tem teto de seis meses (art. 271, § 10). Os três meses restantes não podem ser cobrados.",
  "pegadinha": "Aplicar só a primeira parte da regra, a do período integral.",
  "conhecimento": "Despesas de remoção e estada: período integral em dias, até o limite de seis meses.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-05",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "notificação do proprietário ausente",
  "dificuldade": 5,
  "enunciado": "Não estando presente o proprietário no momento da remoção do veículo, a notificação sobre as providências para a restituição será feita diretamente por edital, no prazo de dez dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo de dez dias está certo, mas a notificação vai primeiro por remessa postal ou meio tecnológico que garanta a ciência. O edital só é usado se essa tentativa falhar (art. 271, § 6º).",
  "pegadinha": "O edital direto é a regra para o veículo licenciado no exterior.",
  "conhecimento": "Proprietário ausente: notificação em dez dias, por via postal ou tecnológica; edital só depois.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-06",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "documento digital",
  "dificuldade": 5,
  "enunciado": "A apresentação da CNH apenas em meio digital não impede a medida administrativa de recolhimento do documento, que se efetiva por registro no Renach.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Não há papel para o agente guardar, mas a medida existe. Ela é feita no Renach para os documentos de habilitação e no Renavam para os documentos do veículo (art. 269, § 5º).",
  "pegadinha": "Pensar que o documento digital impede a medida administrativa.",
  "conhecimento": "Documento digital: recolhimento por registro no Renach ou no Renavam.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-07",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "transbordo da carga",
  "dificuldade": 5,
  "enunciado": "O transbordo da carga com peso excedente é feito à custa do embarcador e, uma vez realizado, afasta a multa por excesso de peso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem paga o transbordo é o proprietário do veículo, e a multa continua aplicável (art. 275). O transbordo serve apenas para que o veículo possa seguir viagem.",
  "pegadinha": "Corrigir a irregularidade não apaga a infração já cometida.",
  "conhecimento": "Transbordo: à custa do proprietário do veículo e sem prejuízo da multa (art. 275).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-08",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "veículo sinistrado sem responsável",
  "dificuldade": 5,
  "enunciado": "O veículo sinistrado, quando não houver responsável por ele no local, poderá ser removido para o depósito mesmo que não se constate infração de trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 279-A autoriza a remoção do veículo abandonado ou sinistrado sem exigir infração. No caso do sinistrado, é preciso que não haja no local quem responda por ele.",
  "pegadinha": "Ligar toda remoção a uma infração cometida.",
  "conhecimento": "Veículo abandonado ou sinistrado: remoção independe de infração (art. 279-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-09",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "disco do registrador de velocidade",
  "dificuldade": 5,
  "enunciado": "Em sinistro com vítima, o policial que primeiro chegar ao local deve retirar o disco do registrador instantâneo de velocidade e tempo, para preservar a prova.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nessa situação, somente o perito oficial encarregado do levantamento pode retirar o disco ou a unidade armazenadora (art. 279). Ao policial cabe preservar o local e o equipamento.",
  "pegadinha": "A finalidade de preservar a prova parece justificar a retirada.",
  "conhecimento": "Sinistro com vítima: só o perito oficial retira o disco do registrador (art. 279).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-10",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "reparo fora do depósito",
  "dificuldade": 5,
  "enunciado": "Se o reparo exigido para a liberação não puder ser feito no depósito, o veículo removido será liberado para conserto na forma transportada, mediante autorização e com prazo para reapresentação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O veículo sai para ser consertado, mas não sai rodando. A autoridade autoriza o transporte e marca o prazo para que ele seja reapresentado (art. 271, § 3º).",
  "pegadinha": "Supor que o veículo só sai depois de consertado.",
  "conhecimento": "Reparo impossível no depósito: sai transportado, com autorização e prazo de reapresentação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-11",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Medidas administrativas",
  "subassunto": "venda sem transferência",
  "dificuldade": 5,
  "enunciado": "Vendido o veículo e não transferida a propriedade em trinta dias, a medida administrativa prevista é o recolhimento do Certificado de Licenciamento Anual.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nesse caso, recolhe-se o Certificado de Registro (art. 273, II). O de Licenciamento Anual é recolhido, por exemplo, quando o prazo de licenciamento está vencido (art. 274, II).",
  "pegadinha": "Trocar os dois certificados do veículo.",
  "conhecimento": "Propriedade não transferida em trinta dias: recolhe-se o Certificado de Registro.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-12",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "excesso de peso nos eixos",
  "dificuldade": 5,
  "enunciado": "A infração é de responsabilidade do transportador se a carga de um único remetente, com peso corretamente declarado e dentro do limite total, causar excesso em um dos eixos por má distribuição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O transportador responde pelo excesso nos eixos (art. 257, § 5º). O embarcador só responderia se, além de único remetente, tivesse declarado peso menor que o aferido, o que não ocorreu.",
  "pegadinha": "Ver “único remetente” e apontar logo o embarcador.",
  "conhecimento": "Excesso nos eixos sem declaração a menor: responde o transportador.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-13",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "responsabilidade solidária",
  "dificuldade": 5,
  "enunciado": "Havendo responsabilidade solidária entre o proprietário e o condutor, é imposta uma só penalidade, cujo valor pode ser cobrado integralmente de qualquer um dos dois.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No CTB, a regra é outra. As penalidades são impostas aos dois ao mesmo tempo, e cada um responde, de per si, pela falta em comum (art. 257, § 1º).",
  "pegadinha": "A frase descreve a solidariedade das dívidas, não a do CTB.",
  "conhecimento": "Solidariedade no CTB: penalidades concomitantes, cada um responde por si.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-14",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "indicação do principal condutor",
  "dificuldade": 5,
  "enunciado": "A indicação do principal condutor pelo proprietário só produz a inscrição do nome no Renavam depois de aceita pela pessoa indicada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O proprietário pode indicar, mas ninguém vira principal condutor sem concordar. Depois da aceitação, o nome entra em campo próprio do cadastro do veículo (art. 257, § 10).",
  "pegadinha": "Tratar a indicação como ato só do proprietário.",
  "conhecimento": "Principal condutor: indicação do proprietário e aceitação do indicado.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-15",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "exclusão do principal condutor",
  "dificuldade": 5,
  "enunciado": "Uma vez inscrito no Renavam, o principal condutor só pode ser excluído do cadastro a pedido do proprietário do veículo ou em razão da transferência da propriedade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O próprio principal condutor também pode pedir a exclusão. Ela ocorre ainda quando outro principal condutor é indicado (art. 257, § 11).",
  "pegadinha": "As duas hipóteses citadas são verdadeiras, mas não são as únicas.",
  "conhecimento": "Exclusão: venda do veículo, pedido do condutor ou do proprietário e nova indicação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-16",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "condutor sem categoria compatível",
  "dificuldade": 5,
  "enunciado": "Cabe ao proprietário a responsabilidade pela infração referente à falta de habilitação compatível daquele que conduz o seu veículo, quando ela for exigida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 257, § 2º, coloca a habilitação legal e compatível dos condutores entre os deveres do proprietário. Antes de entregar o veículo, ele deve conferir se a categoria do documento serve.",
  "pegadinha": "Achar que tudo o que envolve a CNH é só do condutor.",
  "conhecimento": "Habilitação compatível de quem conduz: dever do proprietário (art. 257, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-17",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "início do prazo de indicação",
  "dificuldade": 5,
  "enunciado": "Quando a identificação do infrator não é imediata, o proprietário tem trinta dias, contados da data da infração, para apresentá-lo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "São trinta dias, mas contados da notificação da autuação (art. 257, § 7º). Se a contagem começasse na data da infração, o prazo poderia acabar antes de o proprietário saber da autuação.",
  "pegadinha": "O número está certo; o início da contagem, não.",
  "conhecimento": "Indicação do condutor: trinta dias da notificação da autuação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-18",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "condutor identificado na abordagem",
  "dificuldade": 5,
  "enunciado": "Se o condutor for identificado na abordagem, a empresa proprietária do veículo não se sujeita à nova multa por falta de identificação do infrator.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A nova multa pune a pessoa jurídica que deixa de apresentar o infrator desconhecido (art. 257, § 8º). Se o agente já identificou o condutor no local, não há nada a indicar.",
  "pegadinha": "Aplicar a nova multa a toda infração com veículo de empresa.",
  "conhecimento": "Multa por não indicar condutor: só quando o infrator não foi identificado.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-19",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Responsabilidade pelas infrações",
  "subassunto": "licenciamento atrasado",
  "dificuldade": 5,
  "enunciado": "Se o veículo sem licenciamento for conduzido por pessoa que não seja a sua proprietária, a infração caberá ao condutor, por ter sido praticada na direção do veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O licenciamento é condição prévia para o veículo circular, e cuidar dela é dever do proprietário (art. 257, § 2º). Ao condutor cabem os atos de direção, como avançar o sinal.",
  "pegadinha": "O veículo estava em movimento, mas a falha é anterior à direção.",
  "conhecimento": "Regularização prévia do veículo: responde o proprietário.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-20",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "avaliação psicológica do suspenso",
  "dificuldade": 5,
  "enunciado": "O condutor suspenso do direito de dirigir deve, só por esse motivo, submeter-se tanto ao curso de reciclagem quanto à avaliação psicológica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A suspensão obriga ao curso, mas não à avaliação psicológica. Esta é exigida de quem contribuiu para sinistro grave, foi condenado por delito de trânsito ou põe em risco a segurança do trânsito.",
  "pegadinha": "Estender a avaliação a todos os casos de reciclagem.",
  "conhecimento": "Avaliação psicológica: incisos III, IV e V do art. 268; a suspensão fica de fora.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-21",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "condutor que põe em risco o trânsito",
  "dificuldade": 5,
  "enunciado": "A submissão ao curso de reciclagem do condutor que esteja colocando em risco a segurança do trânsito prescinde de suspensão do direito de dirigir e é acompanhada de avaliação psicológica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 268, V, permite o curso a qualquer tempo nessa hipótese, sem suspensão, pontos ou condenação. O parágrafo único acrescenta a avaliação psicológica.",
  "pegadinha": "Exigir suspensão anterior para impor o curso.",
  "conhecimento": "Risco à segurança do trânsito: reciclagem a qualquer tempo, com avaliação psicológica.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-22",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "sinistro grave e processo judicial",
  "dificuldade": 5,
  "enunciado": "O condutor que tenha contribuído para sinistro grave só pode ser submetido ao curso de reciclagem depois de concluído o processo judicial sobre o fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 268, III, manda aplicar o curso independentemente de processo judicial. O que importa é ter contribuído para o sinistro grave.",
  "pegadinha": "Misturar com a hipótese da condenação por delito de trânsito.",
  "conhecimento": "Sinistro grave com contribuição do condutor: reciclagem sem esperar a Justiça.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-23",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "nova opção pelo curso preventivo",
  "dificuldade": 5,
  "enunciado": "O motorista profissional que optar pelo curso preventivo de reciclagem não poderá fazer nova opção por ele no período de doze meses.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O curso preventivo elimina os pontos e evita a suspensão. Para que não seja usado sem limite, o CTB impede nova opção dentro de doze meses (art. 261, § 7º).",
  "pegadinha": "Pensar que o curso pode ser refeito sempre que os pontos voltarem.",
  "conhecimento": "Curso preventivo: uma opção a cada período de doze meses.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-24",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "pontos na advertência",
  "dificuldade": 5,
  "enunciado": "A penalidade de advertência por escrito dispensa o infrator do pagamento da multa, mas mantém o registro dos pontos da infração no prontuário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A advertência entra no lugar da multa e não gera pontos. Ela é registrada apenas para que se saiba que o infrator já recebeu o benefício.",
  "pegadinha": "Achar que o benefício alcança só o valor da multa.",
  "conhecimento": "Advertência por escrito: sem multa e sem pontos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-07-1-25",
  "materia": "transito",
  "aula": "transito-08",
  "topico": "Curso de reciclagem e advertência por escrito",
  "subassunto": "devolução da CNH",
  "dificuldade": 5,
  "enunciado": "Cumprido o prazo da suspensão, a CNH só é devolvida ao condutor depois de realizado também o curso de reciclagem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O CTB exige as duas coisas: cumprir a penalidade e fazer o curso (art. 261, § 2º). Terminado só o prazo, o condutor continua sem poder dirigir.",
  "pegadinha": "Considerar que o fim do prazo, sozinho, encerra a restrição.",
  "conhecimento": "Devolução da CNH: prazo cumprido e curso de reciclagem feito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-01",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "passageiro de ônibus sem cinto",
  "dificuldade": 5,
  "enunciado": "Em linha regular interestadual de ônibus, a infração praticada pelo passageiro que viaja sem o cinto de segurança não gera pontos para o condutor do veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 259, § 4º, I, retira do condutor os pontos das infrações praticadas por passageiros do transporte rodoviário de longa distância. A infração existe, mas a pontuação não recai sobre ele.",
  "pegadinha": "No carro particular, a falta do cinto do passageiro gera pontos ao condutor.",
  "conhecimento": "Infração do passageiro de ônibus de longa distância: sem pontos para o condutor.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-02",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "pontos e multa agravada",
  "dificuldade": 5,
  "enunciado": "A infração gravíssima punida com multa multiplicada por três gera vinte e um pontos no prontuário do condutor, pois o fator multiplicador também se aplica à pontuação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O fator multiplicador atinge só o valor da multa. A infração gravíssima vale sete pontos, qualquer que seja o agravamento da multa (arts. 258, § 2º, e 259).",
  "pegadinha": "Multiplicar os pontos junto com o dinheiro.",
  "conhecimento": "Fator multiplicador altera o valor da multa, nunca os pontos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-03",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "quando a multa é agravada",
  "dificuldade": 5,
  "enunciado": "O enquadramento de uma infração como gravíssima não basta, por si só, para que a multa seja multiplicada, pois o fator precisa estar previsto no CTB para aquela infração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Há infrações gravíssimas com multa simples, como transportar criança sem as normas de segurança. O fator multiplicador só vale onde o próprio artigo o prevê (art. 258, § 2º).",
  "pegadinha": "Associar toda gravíssima à multa multiplicada.",
  "conhecimento": "Multa agravada depende de previsão expressa no artigo da infração.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-04",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "objeto atirado do veículo",
  "dificuldade": 5,
  "enunciado": "O condutor que atira uma lata vazia pela janela do carro comete infração leve, desde que nenhum outro usuário da via seja atingido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Atirar do veículo ou abandonar na via objetos ou substâncias é infração média (art. 172). A lei não exige que alguém seja atingido nem reduz a natureza quando não há dano.",
  "pegadinha": "A condição sobre o dano foi inventada e parece razoável.",
  "conhecimento": "Atirar ou abandonar objetos na via: infração média (art. 172).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-05",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "soma de pontos",
  "dificuldade": 5,
  "enunciado": "Um condutor identificado que cometeu uma infração grave, uma infração média e, em outra data, disputou corrida na via soma nove pontos no prontuário em razão dessas três infrações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A grave vale cinco pontos e a média vale quatro, o que dá nove. Disputar corrida é gravíssima, mas já é punida de forma específica com a suspensão e, por isso, não soma pontos (art. 259, § 4º, III).",
  "pegadinha": "Somar os sete pontos da gravíssima e chegar a dezesseis.",
  "conhecimento": "Infração punida de forma específica com suspensão não gera pontos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-06",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "quem arrecada a multa",
  "dificuldade": 5,
  "enunciado": "A multa por infração cometida em rodovia federal, com veículo registrado em outra unidade da Federação, é imposta e arrecadada pelo órgão executivo de trânsito do local de registro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem impõe e arrecada é o órgão com circunscrição sobre a via onde a infração ocorreu (art. 260). O órgão de registro do veículo pode ser comunicado e notificar o proprietário.",
  "pegadinha": "Dar importância ao registro do veículo, e não ao local da infração.",
  "conhecimento": "Multa: impõe e arrecada quem tem circunscrição sobre a via da infração.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-07",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "veículo licenciado no exterior",
  "dificuldade": 5,
  "enunciado": "A multa por infração cometida com veículo licenciado no exterior, em trânsito no território nacional, deve ser paga antes da saída do País, respeitado o princípio da reciprocidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É a regra do art. 260, § 4º. Depois que o veículo cruza a fronteira, a cobrança ficaria muito difícil, e por isso o pagamento vem antes.",
  "pegadinha": "Supor que a multa é enviada ao país de origem.",
  "conhecimento": "Veículo do exterior: multa paga antes de sair do País, com reciprocidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-08",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "conceito de infração de trânsito",
  "dificuldade": 5,
  "enunciado": "Constitui infração de trânsito somente a inobservância de preceito do próprio CTB, não alcançando o descumprimento da legislação complementar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 161 inclui as duas coisas: os preceitos do Código e os da legislação complementar. O infrator fica sujeito às penalidades e às medidas indicadas em cada artigo.",
  "pegadinha": "A palavra “somente” restringe o que a lei ampliou.",
  "conhecimento": "Infração: descumprir preceito do CTB ou da legislação complementar (art. 161).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-09",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "reincidência em manobra perigosa",
  "dificuldade": 5,
  "enunciado": "Na utilização do veículo para exibir manobra perigosa, com derrapagem, a multa de dez vezes é aplicada em dobro se houver reincidência no período de doze meses.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 175, parágrafo único, dobra a multa do reincidente. A infração é gravíssima e traz também a suspensão do direito de dirigir.",
  "pegadinha": "Achar que a reincidência só dobra a multa na embriaguez.",
  "conhecimento": "Manobra perigosa: gravíssima, dez vezes, em dobro na reincidência em doze meses.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-10",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "ameaça a pedestres",
  "dificuldade": 5,
  "enunciado": "Dirigir ameaçando pedestres que atravessam a via pública é infração gravíssima punida com multa multiplicada por dez e suspensão do direito de dirigir.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A infração é gravíssima e suspende o direito de dirigir, mas a multa é simples, sem fator multiplicador (art. 170). A multa de dez vezes é de outras condutas, como disputar corrida.",
  "pegadinha": "Só o fator multiplicador está errado.",
  "conhecimento": "Ameaçar pedestres ou veículos: multa simples e suspensão (art. 170).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-11",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "cadastro desatualizado",
  "dificuldade": 5,
  "enunciado": "Deixar de atualizar o cadastro de registro do veículo é infração leve, punida com multa, mas não gera pontos para o condutor identificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 241 prevê a infração leve e a multa. O art. 259, § 4º, II, retira essa infração da contagem de pontos.",
  "pegadinha": "Aplicar os três pontos da infração leve sem olhar a exceção.",
  "conhecimento": "Cadastro desatualizado: infração leve, com multa e sem pontos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-12",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "criança e adulto sem proteção",
  "dificuldade": 5,
  "enunciado": "Transportar criança sem observar as normas de segurança e permitir que passageiro adulto viaje sem cinto em carro particular são infrações de mesma natureza.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A falta do cinto é infração grave (art. 167). O transporte irregular de criança é gravíssima (art. 168). A lei trata com mais rigor quem não protege a criança.",
  "pegadinha": "As duas condutas são parecidas, e a retenção existe nas duas.",
  "conhecimento": "Sem cinto: grave. Criança sem as normas de segurança: gravíssima.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-13",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações: natureza, pontuação e multas",
  "subassunto": "falta de cuidado ao dirigir",
  "dificuldade": 5,
  "enunciado": "Dirigir sem os cuidados indispensáveis à segurança é infração de natureza menos grave que atirar do veículo objetos na via.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A falta de cuidado é infração leve (art. 169). Atirar do veículo ou abandonar na via objetos ou substâncias é infração média (art. 172).",
  "pegadinha": "O senso comum coloca a falta de cuidado como a conduta mais grave.",
  "conhecimento": "Falta de atenção ou de cuidado: leve. Atirar objetos na via: média.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-14",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "direito de dirigir suspenso",
  "dificuldade": 5,
  "enunciado": "Dirigir com o direito de dirigir suspenso é infração gravíssima, com multa de três vezes, recolhimento do documento de habilitação e retenção do veículo até que se apresente condutor habilitado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 162, II, trata igual a habilitação cassada e a suspensa. São duas medidas administrativas: uma sobre o documento, outra sobre o veículo.",
  "pegadinha": "Esquecer uma das duas medidas administrativas.",
  "conhecimento": "CNH cassada ou suspensa: gravíssima, três vezes, recolhimento e retenção.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-15",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "categoria diferente da exigida",
  "dificuldade": 5,
  "enunciado": "Dirigir veículo de categoria diferente da indicada na CNH sujeita o condutor à multa de três vezes, a mesma aplicada a quem dirige sem possuir habilitação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas infrações são gravíssimas, mas a multa não é igual. Para categoria diferente, são duas vezes; para quem não possui habilitação, três vezes (art. 162, I e III).",
  "pegadinha": "A mesma natureza não significa a mesma multa.",
  "conhecimento": "Sem habilitação: três vezes. Categoria diferente: duas vezes.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-16",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "condutor habilitado sem condições",
  "dificuldade": 5,
  "enunciado": "Quem confia a direção a pessoa habilitada, mas visivelmente exausta, comete infração gravíssima punida com multa de valor inferior à aplicada a quem a entrega a pessoa não habilitada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As duas infrações são gravíssimas. Confiar o veículo a quem não está em condições gera multa simples (art. 166). Entregar a direção a pessoa não habilitada gera multa de três vezes (arts. 163 e 162, I).",
  "pegadinha": "A mesma natureza não significa o mesmo valor de multa.",
  "conhecimento": "Exausto, mas habilitado: multa simples. Não habilitado: três vezes.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-17",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "entrega a condutor suspenso",
  "dificuldade": 5,
  "enunciado": "O proprietário que entrega o carro a pessoa com o direito de dirigir suspenso comete infração grave, e só o condutor responde pela gravíssima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 163 manda aplicar a quem entrega a direção as mesmas infrações e penalidades do art. 162. Assim, o proprietário também comete infração gravíssima, com multa de três vezes.",
  "pegadinha": "Dar ao proprietário uma punição menor por não estar dirigindo.",
  "conhecimento": "Entregar a direção: mesma infração e mesma penalidade do condutor irregular.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-18",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "exame toxicológico periódico",
  "dificuldade": 5,
  "enunciado": "O condutor da categoria D que deixa passar mais de trinta dias do vencimento do exame toxicológico periódico comete infração, ainda que não seja flagrado dirigindo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 165-D pune a própria falta do exame periódico. Se, além disso, ele for flagrado dirigindo, responderá pela infração do art. 165-B.",
  "pegadinha": "Exigir o flagrante ao volante em qualquer caso.",
  "conhecimento": "Toxicológico periódico vencido há mais de trinta dias: infração mesmo sem dirigir.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-19",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "toxicológico e suspensão imediata",
  "dificuldade": 5,
  "enunciado": "Dirigir sem ter feito o exame toxicológico exigido é infração gravíssima punida, já na primeira vez, com multa de cinco vezes e suspensão do direito de dirigir.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na primeira vez, a penalidade é só a multa de cinco vezes. A reincidência em até doze meses leva à multa de dez vezes e à suspensão do direito de dirigir (art. 165-B).",
  "pegadinha": "Antecipar para a primeira infração a punição do reincidente.",
  "conhecimento": "Sem toxicológico: cinco vezes; na reincidência, dez vezes e suspensão.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-20",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "perigo no local do sinistro",
  "dificuldade": 5,
  "enunciado": "O condutor envolvido em sinistro com vítima que presta socorro, mas, podendo, não adota providências para evitar perigo ao trânsito no local, comete infração gravíssima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 176 traz cinco deveres separados. Cumprir um deles não afasta a infração pelo descumprimento de outro. A multa é de cinco vezes, com suspensão do direito de dirigir.",
  "pegadinha": "Considerar que o socorro prestado cobre os outros deveres.",
  "conhecimento": "Sinistro com vítima: socorrer, evitar perigo, preservar, remover e identificar-se.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-21",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "falsa declaração de domicílio",
  "dificuldade": 5,
  "enunciado": "Fazer falsa declaração de domicílio para fins de habilitação é infração leve, a mesma natureza atribuída a quem deixa de atualizar o cadastro de habilitação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Deixar de atualizar o cadastro é infração leve (art. 241). Mentir sobre o domicílio é infração gravíssima (art. 242), porque há informação falsa, e não simples falta de atualização.",
  "pegadinha": "Tratar a mentira como simples descuido.",
  "conhecimento": "Cadastro desatualizado: leve. Declaração falsa de domicílio: gravíssima.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-22",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "calçado do condutor",
  "dificuldade": 5,
  "enunciado": "Comete infração média o condutor que dirige com chinelo que não se firma nos pés, conduta que o CTB trata de forma diversa do ato de dirigir descalço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 252, IV, pune o calçado que não se firma nos pés ou que compromete o uso dos pedais. Não há infração prevista para quem dirige sem calçado.",
  "pegadinha": "A crença popular de que dirigir descalço é proibido.",
  "conhecimento": "Calçado solto nos pés: infração média. Descalço: sem infração prevista.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-23",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "uma das mãos ao volante",
  "dificuldade": 5,
  "enunciado": "Comete infração média o condutor que dirige com apenas uma das mãos, ainda que o faça para acionar equipamento do veículo ou para realizar sinal regulamentar de braço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Dirigir com uma só mão é infração média, mas o art. 252, V, ressalva justamente os sinais de braço, a mudança de marcha e o acionamento de equipamentos e acessórios.",
  "pegadinha": "A regra é verdadeira; as situações citadas são as exceções.",
  "conhecimento": "Uma só mão é permitida para sinal de braço, marcha e equipamentos do veículo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-1-24",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de habilitação e de condutor",
  "subassunto": "duas infrações no mesmo fato",
  "dificuldade": 5,
  "enunciado": "Se o proprietário entrega o automóvel a pessoa não habilitada e ela passa a conduzi-lo na via, há uma infração praticada pelo condutor e outra praticada pelo proprietário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O condutor infringe o art. 162, I, por dirigir sem habilitação. O proprietário infringe o art. 163, por entregar a direção. São condutas diferentes, cada uma com o seu autor.",
  "pegadinha": "Pensar que a punição de um exclui a do outro.",
  "conhecimento": "Dirigir sem habilitação e entregar a direção: duas infrações distintas.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-01",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "medição indispensável",
  "dificuldade": 5,
  "enunciado": "O policial que segue um automóvel e lê, no velocímetro da viatura, velocidade superior à máxima da via não pode autuar o condutor por excesso de velocidade com base nessa leitura, ainda que descreva o fato em detalhes no auto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A infração de excesso de velocidade só se caracteriza com medição feita por medidor de velocidade. Esse equipamento precisa de aprovação metrológica e deve registrar a imagem do veículo. O velocímetro da viatura não atende a isso, e a palavra do agente não supre a falta.",
  "pegadinha": "A fé pública do agente vale para muitas infrações, mas não substitui o medidor nesta.",
  "conhecimento": "A medição por medidor de velocidade é indispensável para caracterizar o excesso de velocidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-02",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "velocidade considerada",
  "dificuldade": 5,
  "enunciado": "Para definir se o excesso de velocidade é infração média, grave ou gravíssima, usa-se a velocidade medida pelo equipamento, reservando-se o desconto do erro máximo admitido para o cálculo do valor da multa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O desconto vem antes do enquadramento. Primeiro se subtrai o erro máximo admitido da velocidade medida. O resultado é a velocidade considerada, e é ela que se compara com o limite da via para saber a natureza da infração.",
  "pegadinha": "O item começa certo ao citar o desconto, mas o coloca no momento errado.",
  "conhecimento": "Velocidade considerada = velocidade medida menos o erro máximo admitido; é ela que define a infração.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-03",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "enquadramento pelo valor considerado",
  "dificuldade": 5,
  "enunciado": "Em rodovia com máxima de 100 km/h, o medidor registrou 127 km/h, e a velocidade considerada, após o desconto metrológico, foi de 118 km/h. A infração é média, embora a velocidade medida supere o limite em mais de 20%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que conta é a velocidade considerada: 118 km/h. Ela passa do limite em 18 km/h, ou seja, 18%. Excesso de até 20% é infração média. A medida bruta, de 127 km/h, não serve para enquadrar.",
  "pegadinha": "Quem usa os 127 km/h chega a 27% e marca infração grave.",
  "conhecimento": "Excesso de até 20% sobre o limite é infração média, calculado sobre a velocidade considerada.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-04",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "verificação metrológica",
  "dificuldade": 5,
  "enunciado": "É regular a autuação por excesso de velocidade feita com medidor cuja última verificação metrológica ocorreu há quatorze meses, desde que a data dessa verificação conste do auto de infração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O medidor deve passar por verificação ao menos a cada doze meses. Com quatorze meses, o equipamento está irregular. Informar a data no auto é outra exigência, que não corrige o atraso.",
  "pegadinha": "São duas exigências somadas: verificação em dia e data informada.",
  "conhecimento": "O medidor de velocidade deve ser verificado no mínimo a cada doze meses, e a data da última verificação consta do auto.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-05",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "medidor portátil em rodovia",
  "dificuldade": 5,
  "enunciado": "Em trecho rural de rodovia, sem características urbanas e com máxima de 70 km/h, admite-se o medidor portátil, uma vez que o limite mínimo de 60 km/h para o uso desse equipamento alcança todas as vias rurais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nas vias rurais, a norma separa rodovia e estrada. Em rodovia, o portátil só pode ser usado se a máxima for de 80 km/h ou mais. O patamar de 60 km/h vale para estrada e para vias urbanas ou rurais com características urbanas.",
  "pegadinha": "O número 60 existe na norma, mas não para rodovia rural comum.",
  "conhecimento": "Medidor portátil: rodovia a partir de 80 km/h; estrada e via urbana a partir de 60 km/h.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-06",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "controlador × redutor",
  "dificuldade": 5,
  "enunciado": "O medidor fixo do tipo redutor deve ter display e apoiar-se em estudo técnico anual, ao passo que o controlador, voltado ao limite máximo da via ou de ponto específico, sujeita-se a levantamento técnico bienal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O redutor fiscaliza uma redução pontual de velocidade em trecho crítico, por isso mostra a velocidade em painel e exige estudo todo ano. O controlador fiscaliza o limite da via, e seu levantamento técnico é feito a cada dois anos.",
  "pegadinha": "As bancas costumam trocar os prazos de um pelo outro.",
  "conhecimento": "Redutor: display obrigatório e estudo anual. Controlador: levantamento bienal.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-07",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "placa móvel",
  "dificuldade": 5,
  "enunciado": "Durante obra temporária em rodovia, a autoridade pode autuar o excesso de velocidade com base em placa de velocidade máxima instalada em suporte móvel, se ela estiver posicionada antes do medidor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para fiscalizar excesso de velocidade, é vedado usar placa de velocidade máxima que não seja fixa. A posição antes do medidor não resolve o problema, porque a proibição é do suporte móvel.",
  "pegadinha": "O item oferece uma condição razoável para tentar validar o que a norma proíbe.",
  "conhecimento": "É vedada a fiscalização de velocidade com base em placa R-19 que não seja fixa.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-08",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "presença do agente",
  "dificuldade": 5,
  "enunciado": "A autuação registrada por medidor fixo independe da presença de agente no local, mas o medidor portátil somente pode ser operado pela autoridade de trânsito ou por seu agente, uniformizados e em ação de fiscalização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O fixo trabalha sozinho: a norma dispensa a autoridade e seus agentes no local. O portátil depende de quem o opera, que deve ser a autoridade ou o agente, com uniforme e de forma visível.",
  "pegadinha": "O termo somente está certo aqui, porque a norma restringe mesmo quem opera o portátil.",
  "conhecimento": "Fixo dispensa agente no local; portátil exige autoridade ou agente uniformizado.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-09",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "velocidade muito baixa",
  "dificuldade": 5,
  "enunciado": "Em rodovia com máxima de 110 km/h, com tempo bom e trânsito livre, o condutor que segue a 50 km/h pela faixa da direita comete infração média, por transitar abaixo da metade da velocidade máxima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A regra pune quem anda a menos da metade da máxima e atrapalha o trânsito. A própria lei, porém, ressalva quem está na faixa da direita. Como o condutor estava nela, não há essa infração.",
  "pegadinha": "A conta está certa, pois 50 é menos que 55; o erro está na faixa usada.",
  "conhecimento": "Andar abaixo da metade da máxima, atrapalhando o trânsito, é infração média, salvo na faixa da direita.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-10",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "limites sem sinalização",
  "dificuldade": 5,
  "raciocinio": "Ache o limite de cada veículo e só depois calcule a porcentagem de excesso.",
  "enunciado": "Em rodovia de pista simples sem placa que regulamente a velocidade, um automóvel e um ônibus com velocidade considerada de 115 km/h cometem infrações de natureza distinta: média, no primeiro caso, e grave, no segundo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sem placa, a máxima na pista simples é de 100 km/h para automóvel e de 90 km/h para ônibus. O automóvel passou 15%, o que é infração média. O ônibus passou cerca de 28%, e o excesso acima de 20% até 50% é infração grave.",
  "pegadinha": "A mesma velocidade gera infrações diferentes porque o limite de cada veículo é diferente.",
  "conhecimento": "Pista simples sem placa: 100 km/h para automóvel, caminhonete, camioneta e moto; 90 km/h para os demais.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-11",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Fiscalização de velocidade",
  "subassunto": "local do medidor fixo",
  "dificuldade": 5,
  "enunciado": "O medidor fixo pode ser afixado em passarela ou em poste de energia elétrica de modo não ostensivo, se houver placa com a velocidade máxima junto ao equipamento, pois a sinalização supre a falta de visibilidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A norma proíbe afixar o medidor fixo em árvore, marquise, passarela, poste de energia ou outra obra de engenharia de modo escondido ou não ostensivo. A placa junto ao equipamento é obrigatória, mas não autoriza esconder o medidor.",
  "pegadinha": "Placa e visibilidade são exigências somadas, uma não compensa a outra.",
  "conhecimento": "Medidor fixo não pode ficar velado, e a placa de velocidade não supre a ostensividade.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-12",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "parada em local que proíbe estacionar",
  "dificuldade": 5,
  "enunciado": "Em trecho com placa que proíbe estacionar, mas não parar, o taxista encosta, embarca o passageiro que já o aguardava e segue viagem. Não há infração, visto que a imobilização durou apenas o necessário ao embarque.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Parada é a imobilização pelo tempo estritamente necessário ao embarque ou desembarque. A placa do local proíbe só o estacionamento. Como o taxista apenas parou, sua conduta é regular.",
  "pegadinha": "Há outra placa que proíbe parar e estacionar; nela, a resposta mudaria.",
  "conhecimento": "Onde só o estacionamento é proibido, a parada para embarque ou desembarque é permitida.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-13",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "espera ao volante",
  "dificuldade": 5,
  "enunciado": "Em local sinalizado com proibição de parar e estacionar, o condutor aguarda um amigo por dez minutos, ao volante e com o motor ligado. Como não deixou o veículo, responde por parada proibida, infração média, sem remoção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ficar mais do que o tempo de embarque ou desembarque é estacionar, mesmo com o condutor ao volante. Estacionar onde a placa proíbe parar e estacionar é infração grave, com remoção do veículo.",
  "pegadinha": "Motor ligado e motorista no banco não transformam estacionamento em parada.",
  "conhecimento": "O que separa parada de estacionamento é o tempo do embarque, e não a presença do condutor.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-14",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "pista de rolamento de rodovia",
  "dificuldade": 5,
  "enunciado": "Na pista de rolamento de rodovia, a imobilização pelo tempo do desembarque é infração grave, punida com multa, ao passo que o estacionamento é infração gravíssima, com previsão de remoção do veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As duas condutas são proibidas, com pesos diferentes. Parar na pista da rodovia é grave e gera multa. Estacionar ali é gravíssima, e a lei prevê também a remoção.",
  "pegadinha": "O local é o mesmo; o que muda a natureza é o tempo de imobilização.",
  "conhecimento": "Pista de rodovia: parar é grave; estacionar é gravíssima, com remoção.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-15",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "contramão e remoção",
  "dificuldade": 5,
  "enunciado": "O veículo estacionado na contramão de direção, com o condutor ausente, sujeita-se à multa por infração média e à remoção, medida administrativa prevista para todas as hipóteses de estacionamento irregular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Estacionar na contramão é mesmo infração média, mas a lei prevê só a multa. Nas outras hipóteses do mesmo artigo há previsão de remoção. Por isso, é falso dizer que a medida vale para todas.",
  "pegadinha": "É a única hipótese do artigo do estacionamento sem previsão de remoção.",
  "conhecimento": "Estacionar na contramão é infração média punida só com multa.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-16",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "guia rebaixada × fila dupla",
  "dificuldade": 5,
  "enunciado": "Estacionar diante de guia rebaixada destinada à entrada de veículos e estacionar em fila dupla são infrações de natureza distinta, média a primeira e grave a segunda, ambas com previsão de remoção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Bloquear a guia rebaixada é infração média. Estacionar ao lado de outro veículo, em fila dupla, é grave, porque ocupa a pista. Nos dois casos a lei prevê a remoção.",
  "pegadinha": "A medida administrativa é igual, e isso leva a pensar que a natureza também seja.",
  "conhecimento": "Guia rebaixada: média. Fila dupla: grave. Remoção nas duas.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-17",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "distância da guia",
  "dificuldade": 5,
  "enunciado": "O automóvel estacionado a 80 centímetros da guia da calçada comete infração leve; se a distância for superior a um metro, a infração passa a média, mantida a previsão de remoção nos dois casos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: de 50 centímetros a um metro, a infração é leve. Acima de um metro, porém, ela é grave, e não média. A remoção está prevista nas duas.",
  "pegadinha": "A lei pula de leve para grave, sem passar por média.",
  "conhecimento": "Afastado da guia de 50 cm a 1 m: leve. Mais de 1 m: grave.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-18",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "posição da motocicleta",
  "dificuldade": 5,
  "enunciado": "A motocicleta deve ser estacionada em posição perpendicular à guia da calçada e junto a ela, salvo sinalização que determine outra condição, enquanto o automóvel, em regra, fica paralelo ao bordo da pista.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O veículo motorizado de duas rodas estaciona de frente ou de ré para a guia, formando um ângulo reto com ela. Os demais ficam paralelos ao bordo da pista. Nos dois casos, a sinalização pode prever posição diferente.",
  "pegadinha": "Perpendicular é a regra das motos, e não uma exceção que dependa de placa.",
  "conhecimento": "Duas rodas: perpendicular à guia. Demais veículos: paralelo ao bordo da pista. A sinalização pode mudar a regra.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-19",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "abertura da porta",
  "dificuldade": 5,
  "enunciado": "O dever de certificar-se de que a abertura da porta não põe em perigo os usuários da via é imposto ao condutor, que responde também pela conduta dos passageiros, dispensados pela lei desse cuidado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei dirige esse dever ao condutor e aos passageiros. Nenhum deles pode abrir a porta, deixá-la aberta ou descer sem antes verificar se há perigo. O passageiro não foi dispensado.",
  "pegadinha": "O início é verdadeiro; o erro é excluir os passageiros no final.",
  "conhecimento": "Condutor e passageiros devem verificar o perigo antes de abrir a porta ou descer.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-20",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "ponto de ônibus sem pintura",
  "dificuldade": 5,
  "enunciado": "Comete infração média, com previsão de remoção, quem estaciona oito metros depois do marco do ponto de ônibus, ainda que não haja sinalização horizontal que delimite o espaço de embarque e desembarque.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Se não há pintura no chão, a lei mesma define o espaço: dez metros antes e dez metros depois do marco do ponto. Oito metros estão dentro desse intervalo. A infração é média, e a remoção está prevista.",
  "pegadinha": "A falta da pintura não libera a vaga, porque a lei já fixa a distância.",
  "conhecimento": "Ponto de ônibus sem sinalização horizontal: proibido estacionar dez metros antes e depois do marco.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-21",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Parada, estacionamento e desembarque",
  "subassunto": "acostamento",
  "dificuldade": 5,
  "enunciado": "O condutor que, sem motivo de força maior, estaciona no acostamento da rodovia para almoçar comete infração média, ainda que o veículo fique totalmente fora da pista de rolamento, sujeitando-se à remoção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Estacionar no acostamento sem força maior é proibido, e a remoção está prevista. A natureza, porém, é leve. O item só erra nesse ponto.",
  "pegadinha": "Compare: no acostamento é leve; na pista de rolamento da rodovia é gravíssima.",
  "conhecimento": "Estacionar no acostamento, salvo força maior, é infração leve, com remoção.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-22",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de veículo, equipamentos e fiscalização",
  "subassunto": "transporte remunerado",
  "dificuldade": 5,
  "enunciado": "O condutor que cobra por viagens em automóvel não licenciado para o transporte remunerado de pessoas comete infração gravíssima, com remoção do veículo, salvo força maior ou permissão da autoridade competente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cobrar pelo transporte de pessoas ou bens sem licença para esse fim é infração gravíssima, com multa e remoção. A lei ressalva a força maior e a permissão da autoridade competente.",
  "pegadinha": "A natureza já foi média no passado; hoje é gravíssima, e a banca explora essa mudança.",
  "conhecimento": "Transporte remunerado sem licença é infração gravíssima, com remoção do veículo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-23",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de veículo, equipamentos e fiscalização",
  "subassunto": "característica alterada",
  "dificuldade": 5,
  "enunciado": "O condutor flagrado em automóvel com a suspensão rebaixada sem regularização, o que altera característica do veículo, comete infração gravíssima, sujeita à remoção do veículo como medida administrativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Conduzir veículo com a cor ou característica alterada é infração grave. A medida prevista é a retenção do veículo para regularização. Gravíssima com remoção é, por exemplo, a placa ilegível ou o veículo sem licenciamento.",
  "pegadinha": "A retenção permite regularizar; a remoção leva o veículo ao depósito.",
  "conhecimento": "Característica alterada: infração grave, com retenção para regularização.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-24",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de veículo, equipamentos e fiscalização",
  "subassunto": "antirradar × equipamento proibido",
  "dificuldade": 5,
  "enunciado": "Conduzir veículo com dispositivo antirradar é infração gravíssima, com previsão de remoção, enquanto conduzir veículo com equipamento ou acessório proibido, de modo geral, é infração grave, com retenção para regularização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O antirradar tem regra própria e mais severa, por servir para fugir da fiscalização. Os demais equipamentos proibidos ficam na regra geral, que é grave e permite regularizar o veículo.",
  "pegadinha": "O antirradar também é um equipamento proibido, mas a regra especial prevalece.",
  "conhecimento": "Antirradar: gravíssima e remoção. Equipamento proibido em geral: grave e retenção.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-25",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de veículo, equipamentos e fiscalização",
  "subassunto": "excesso de peso",
  "dificuldade": 5,
  "enunciado": "Constatado o excesso de peso, o pagamento imediato da multa, acrescida conforme a quantidade excedente, autoriza o caminhão a prosseguir viagem, dispensado o transbordo da carga que ultrapassou o limite.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O transbordo da carga excedente é condição para seguir viagem. Ele é feito por conta do proprietário e não afasta a multa. Pagar não troca uma coisa pela outra.",
  "pegadinha": "A multa pune o passado; o transbordo tira o risco da via.",
  "conhecimento": "Sem transbordo do excesso, o caminhão não prossegue, mesmo com a multa paga.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-2-26",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de veículo, equipamentos e fiscalização",
  "subassunto": "pessoas fora do lugar",
  "dificuldade": 5,
  "enunciado": "Transportar passageiro em compartimento de carga, sem permissão nem força maior, é infração gravíssima, ao passo que conduzir pessoa na parte externa do veículo, sem autorização, é infração grave.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São duas condutas próximas, com pesos diferentes. Levar passageiro no compartimento de carga é gravíssima. Levar pessoa, animal ou carga na parte externa é grave, com retenção para transbordo.",
  "pegadinha": "A parte externa parece mais perigosa, mas a lei a trata como grave.",
  "conhecimento": "Passageiro no compartimento de carga: gravíssima. Pessoa na parte externa: grave.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-01",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de circulação e direção",
  "subassunto": "distância do ciclista",
  "dificuldade": 5,
  "enunciado": "O condutor que ultrapassa um ciclista a um metro de distância lateral comete infração média, ainda que reduza a velocidade e conclua a manobra sem causar perigo, pois a lei exige um metro e cinquenta centímetros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ao passar ou ultrapassar bicicleta, o condutor deve guardar 1,5 metro de distância lateral. Quem fica abaixo disso comete infração média. Reduzir a velocidade é outro dever e não compensa a distância menor.",
  "pegadinha": "A lei não pede perigo concreto, só o descumprimento da distância.",
  "conhecimento": "Distância lateral mínima ao ultrapassar bicicleta: 1,5 metro; descumprir é infração média.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-02",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de circulação e direção",
  "subassunto": "posição antes da conversão",
  "dificuldade": 5,
  "enunciado": "O condutor que sinaliza com antecedência, mas não desloca o veículo para a faixa mais à esquerda antes de entrar à esquerda, comete infração grave, a mesma prevista para quem muda de direção sem sinalizar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "São dois deveres com infrações diferentes. Não sinalizar a manobra é grave. Não deslocar o veículo com antecedência para a faixa do lado em que vai entrar é média. O condutor do caso sinalizou e só falhou no deslocamento.",
  "pegadinha": "O item iguala duas condutas vizinhas que a lei pune com pesos diferentes.",
  "conhecimento": "Deixar de sinalizar: grave. Deixar de se posicionar na faixa: média.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-03",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de circulação e direção",
  "subassunto": "forçar passagem × linha contínua",
  "dificuldade": 5,
  "enunciado": "Forçar passagem entre veículos que, em sentidos opostos, estejam na iminência de se cruzar sujeita o condutor à multa multiplicada por dez e à suspensão, ao passo que ultrapassar pela contramão em linha contínua amarela prevê multa multiplicada por cinco.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Forçar passagem é a conduta mais grave: multa de dez vezes e suspensão do direito de dirigir. Ultrapassar pela contramão onde há linha contínua amarela prevê multa de cinco vezes. As duas são gravíssimas.",
  "pegadinha": "A natureza é igual nas duas; o que muda é o multiplicador e a suspensão.",
  "conhecimento": "Forçar passagem: dez vezes e suspensão. Ultrapassar em linha contínua: cinco vezes.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-04",
  "materia": "transito",
  "aula": "transito-09",
  "topico": "Infrações de circulação e direção",
  "subassunto": "passagem pela esquerda",
  "dificuldade": 5,
  "enunciado": "O condutor que circula pela faixa da esquerda na velocidade máxima da via e recebe pedido de passagem não é obrigado a liberar a faixa, pois quem vem atrás teria de cometer infração para ultrapassá-lo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei manda dar passagem pela esquerda quando solicitado, sem ressalvar quem já está na velocidade máxima. Deixar de fazê-lo é infração média. A eventual infração do outro condutor é apurada à parte.",
  "pegadinha": "O motivo parece justo, mas a lei não criou essa exceção.",
  "conhecimento": "Deixar de dar passagem pela esquerda, quando solicitado, é infração média.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-05",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "concentração sem sinais",
  "dificuldade": 5,
  "enunciado": "O condutor que dirige de modo regular e não apresenta sinais de alteração comete o crime de embriaguez ao volante se o teste de etilômetro indicar valor considerado de 0,33 miligrama de álcool por litro de ar alveolar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei prevê duas formas separadas de constatar o crime: a concentração de álcool ou os sinais de alteração. No ar alveolar, basta 0,3 miligrama por litro. Como o valor foi de 0,33, os sinais são dispensáveis.",
  "pegadinha": "A lei diz concentração ou sinais, e não as duas coisas juntas.",
  "conhecimento": "Concentração de 0,3 mg/L de ar ou mais basta para o crime, mesmo sem sinais visíveis.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-06",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "sangue × ar alveolar",
  "dificuldade": 5,
  "enunciado": "Dois condutores sem sinais de alteração fizeram testes: o primeiro tinha 5 decigramas de álcool por litro de sangue, e o segundo, 0,3 miligrama por litro de ar alveolar. Nessa situação, somente o primeiro cometeu crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No sangue, o crime exige 6 decigramas por litro ou mais, e o primeiro tinha 5. No ar alveolar, exige 0,3 miligrama ou mais, e o segundo atingiu o limite. Foi o segundo, portanto, quem cometeu o crime.",
  "pegadinha": "O número 5 parece maior que 0,3, mas as medidas são diferentes.",
  "conhecimento": "Crime: 6 decigramas por litro de sangue ou 0,3 miligrama por litro de ar, incluído o próprio limite.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-07",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "infração sem crime",
  "dificuldade": 5,
  "enunciado": "O condutor sem sinais de alteração da capacidade psicomotora e com valor considerado de 0,2 miligrama de álcool por litro de ar alveolar responde pela infração gravíssima de dirigir sob influência de álcool, mas não pelo crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A infração administrativa se satisfaz com qualquer concentração, respeitada a margem do aparelho. O crime exige 0,3 miligrama por litro ou sinais de alteração. Com 0,2 e sem sinais, só existe a infração.",
  "pegadinha": "Multa e suspensão podem ocorrer mesmo quando não há crime.",
  "conhecimento": "Abaixo de 0,3 mg/L e sem sinais: infração administrativa, sem crime.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-08",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "via pública",
  "dificuldade": 5,
  "enunciado": "Diferentemente do crime de dirigir sem habilitação, cuja descrição legal menciona a via pública, o crime de embriaguez ao volante não traz em seu texto a exigência de que a condução ocorra nesse tipo de local.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A descrição do crime de dirigir sem habilitação diz em via pública. A do crime de embriaguez ao volante fala só em conduzir veículo automotor com a capacidade psicomotora alterada. A expressão saiu do texto quando a lei foi alterada.",
  "pegadinha": "Muita gente lembra da redação antiga, que trazia a expressão.",
  "conhecimento": "O texto atual do crime de embriaguez ao volante não menciona via pública.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-09",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "outras substâncias",
  "dificuldade": 5,
  "enunciado": "O motorista que dirige com fala arrastada e sem equilíbrio após usar cocaína responde pela infração administrativa, mas não pelo crime de embriaguez ao volante, pois a lei não fixa concentração mínima para essa substância.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime alcança o álcool e qualquer outra substância psicoativa que determine dependência. Para outras substâncias, a prova vem dos sinais de alteração ou de exames. A falta de um número mínimo não afasta o crime.",
  "pegadinha": "É verdade que não há número mínimo para drogas, mas a conclusão é falsa.",
  "conhecimento": "O crime abrange outra substância psicoativa que cause dependência, provada por sinais ou exames.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-10",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "penas do crime",
  "dificuldade": 5,
  "enunciado": "No crime de embriaguez ao volante, a multa é aplicada junto com a detenção, ao passo que a suspensão da habilitação só pode ser imposta quando o condenado for reincidente em crime de trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei prevê três penas juntas para esse crime: detenção, multa e suspensão ou proibição da habilitação. A suspensão já cabe na primeira condenação. A regra da reincidência serve para crimes que não trazem essa pena no próprio texto.",
  "pegadinha": "A regra do reincidente existe, mas não limita as penas deste crime.",
  "conhecimento": "Embriaguez ao volante: detenção de seis meses a três anos, multa e suspensão ou proibição da habilitação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-11",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "recusa ao teste",
  "dificuldade": 5,
  "enunciado": "A recusa do condutor ao etilômetro não configura, por si só, o crime de embriaguez ao volante, mas o sujeita à mesma multa e ao mesmo prazo de suspensão previstos para quem dirige sob influência de álcool.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A recusa é infração administrativa própria: gravíssima, multa de dez vezes e suspensão por doze meses, como na infração de dirigir sob influência de álcool. Para haver crime, é preciso provar a alteração por outro meio.",
  "pegadinha": "As consequências administrativas são iguais, mas a recusa não prova o crime.",
  "conhecimento": "Recusar o teste: infração gravíssima, dez vezes e doze meses de suspensão; crime só com outra prova.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-12",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "concurso com a falta de habilitação",
  "dificuldade": 5,
  "enunciado": "O condutor embriagado e sem habilitação que quase atinge pedestres responde apenas pelo crime de embriaguez ao volante, que absorve o de dirigir sem habilitação, segundo entendimento sumulado do STJ.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A súmula do STJ diz o contrário: não se aplica a absorção entre esses dois crimes. Cada um tem conduta própria e protege a segurança de modo independente. O condutor responde pelos dois.",
  "pegadinha": "A súmula existe, mas o item inverteu o que ela afirma.",
  "conhecimento": "Embriaguez ao volante não absorve o crime de dirigir sem habilitação (Súmula 664 do STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-13",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "teste inválido",
  "dificuldade": 5,
  "enunciado": "Se o teste do etilômetro for considerado imprestável como prova, ainda será possível a condenação por embriaguez ao volante, desde que vídeos, testemunhas ou outro meio lícito demonstrem a alteração da capacidade psicomotora.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei aceita vários meios de prova: teste, exame clínico, perícia, vídeo, testemunhas e outros admitidos em direito. Perdido o teste, sobram os demais. O acusado mantém o direito à contraprova.",
  "pegadinha": "Sem o teste, deixa de valer o critério do número, e a prova passa a ser dos sinais.",
  "conhecimento": "O crime pode ser provado por qualquer meio lícito, e não só pelo etilômetro.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-14",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "critérios dos sinais",
  "dificuldade": 5,
  "enunciado": "Na falta de teste de alcoolemia, a alteração da capacidade psicomotora pode ser constatada por sinais avaliados segundo critérios próprios de cada agente, pois a lei dispensou essa hipótese de regulamentação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei permite a constatação por sinais, mas na forma disciplinada pelo Contran. O agente segue os critérios da regulamentação, que pede um conjunto de sinais, e não um critério pessoal.",
  "pegadinha": "A primeira parte é verdadeira; o erro está em dizer que não há regulamentação.",
  "conhecimento": "Os sinais de alteração são constatados na forma disciplinada pelo Contran.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-15",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "margem do aparelho",
  "dificuldade": 5,
  "enunciado": "O etilômetro registrou 0,30 miligrama por litro de ar alveolar, e o valor considerado, após o desconto do erro admitido, foi de 0,26. Sem sinais de alteração, há crime, pois prevalece o valor registrado pelo aparelho.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Vale o número obtido depois do desconto do erro máximo admitido. Com 0,26, o limite de 0,3 não foi atingido. Sem sinais de alteração, resta só a infração administrativa.",
  "pegadinha": "O visor marcou o limite exato do crime, mas não é ele que decide.",
  "conhecimento": "Para o crime, compara-se com 0,3 mg/L o valor considerado, já descontado o erro do aparelho.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-16",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "veículo não automotor",
  "dificuldade": 5,
  "enunciado": "Quem conduz bicicleta sem motor em estado de embriaguez, ainda que ponha em risco a segurança de pedestres, não comete o crime de embriaguez ao volante, que pressupõe a condução de veículo automotor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O texto do crime fala em conduzir veículo automotor. A bicicleta comum é movida pela força da pessoa e não se enquadra. O caso pode ter outras consequências, mas não esse crime.",
  "pegadinha": "O risco aos pedestres não amplia o alcance da lei penal.",
  "conhecimento": "Só há embriaguez ao volante na condução de veículo automotor.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-17",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "punição administrativa e penal",
  "dificuldade": 5,
  "enunciado": "Aplicadas a multa e a suspensão administrativas por dirigir sob influência de álcool, fica afastada a responsabilidade criminal pelo mesmo fato, uma vez que a lei veda a dupla punição do condutor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As esferas administrativa e penal são independentes. O mesmo fato pode gerar multa e suspensão pelo órgão de trânsito e, se preenchidos os requisitos, condenação pelo crime.",
  "pegadinha": "A proibição de dupla punição vale dentro da mesma esfera.",
  "conhecimento": "Punição administrativa não impede a punição criminal pelo mesmo fato.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-09-3-18",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Embriaguez ao volante (crime)",
  "subassunto": "medicamento receitado",
  "dificuldade": 5,
  "enunciado": "O motorista que dirige com a capacidade psicomotora alterada por medicamento receitado, cuja substância seja psicoativa e determine dependência, pode responder por embriaguez ao volante, a despeito do uso lícito do produto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei não pergunta se a substância é proibida ou permitida. Basta que seja psicoativa, possa causar dependência e altere a capacidade de dirigir. A receita autoriza o tratamento, não a condução nesse estado.",
  "pegadinha": "O álcool também é lícito, e mesmo assim gera o crime.",
  "conhecimento": "A origem lícita da substância não afasta o crime, se houver alteração da capacidade psicomotora.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-01",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "veículo de carga",
  "dificuldade": 5,
  "enunciado": "O caminhoneiro que, no exercício da profissão, mata alguém por culpa ao volante não se sujeita ao aumento de pena ligado ao transporte de passageiros, mas pode ter a pena agravada em razão dos cuidados especiais que a atividade exige.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O aumento de um terço à metade só alcança quem conduz veículo de transporte de passageiros. Para a carga, a lei tem outra regra: uma agravante para quem exerce profissão que exige cuidados especiais com passageiros ou carga.",
  "pegadinha": "São dois institutos próximos, e a palavra carga só aparece na agravante.",
  "conhecimento": "Aumento de pena: só transporte de passageiros. Agravante: passageiros ou carga.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-02",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "habilitação vencida",
  "dificuldade": 5,
  "enunciado": "O motorista com habilitação vencida há três meses que causa morte por culpa na direção de veículo tem a pena aumentada, uma vez que essa situação equivale, para fins penais, à de quem não possui habilitação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O aumento alcança quem não possui permissão ou habilitação. Segundo o STJ, ter o documento vencido é situação diferente, e a lei penal não pode ser ampliada contra o réu.",
  "pegadinha": "Dirigir com o documento vencido é infração, mas não muda a pena do homicídio culposo.",
  "conhecimento": "Habilitação vencida não gera o aumento previsto para quem não possui habilitação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-03",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "fora da faixa",
  "dificuldade": 5,
  "enunciado": "Não incide o aumento de pena referente à faixa de pedestres se o homicídio culposo na direção de veículo ocorre na pista de rolamento, a poucos metros da faixa, ainda que a vítima estivesse a caminho dela.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei aumenta a pena quando o crime é praticado na faixa de pedestres ou na calçada. Perto da faixa não é na faixa. A regra que aumenta pena se interpreta de modo estrito.",
  "pegadinha": "A proximidade sensibiliza, mas não cumpre o requisito da lei.",
  "conhecimento": "O aumento exige que o fato ocorra na faixa de pedestres ou na calçada.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-04",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "perdão judicial",
  "dificuldade": 5,
  "enunciado": "O pai que, por imprudência ao volante, causa a morte do próprio filho pode receber perdão judicial, ainda que o CTB não contenha dispositivo específico em vigor sobre esse benefício.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O artigo do CTB sobre o tema foi vetado. Mesmo assim, aplicam-se as normas gerais do Código Penal, que permite ao juiz deixar de aplicar a pena quando as consequências do crime já atingem o autor de modo muito grave.",
  "pegadinha": "O silêncio do CTB não proíbe o benefício, porque as normas gerais completam a lei.",
  "conhecimento": "Cabe perdão judicial no homicídio culposo de trânsito, pela aplicação das regras do Código Penal.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-05",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "lesão qualificada e suspensão",
  "dificuldade": 5,
  "enunciado": "A lesão corporal culposa de natureza gravíssima causada por condutor embriagado é punida com reclusão de dois a cinco anos, pena que substitui a suspensão da habilitação prevista para a forma simples.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A pena de reclusão está certa. O erro é a substituição: a lei aplica a reclusão sem prejuízo das outras penas do artigo. A suspensão ou a proibição da habilitação continua cabível.",
  "pegadinha": "O número correto da pena distrai do erro no fim.",
  "conhecimento": "Lesão grave ou gravíssima por condutor embriagado: reclusão de dois a cinco anos mais suspensão da habilitação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-06",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "dolo eventual",
  "dificuldade": 5,
  "enunciado": "Se o condutor sob influência de álcool causa a morte de alguém, o homicídio é doloso, pois a embriaguez basta para demonstrar que ele assumiu o risco, e a forma culposa do CTB fica reservada ao condutor sóbrio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O CTB tem uma forma qualificada de homicídio culposo justamente para quem dirige sob influência de álcool, com reclusão de cinco a oito anos. A embriaguez, sozinha, não prova que a pessoa aceitou matar. O dolo depende de outras circunstâncias do caso.",
  "pegadinha": "O homicídio doloso é possível no trânsito, mas não é consequência automática da embriaguez.",
  "conhecimento": "Álcool e morte, em regra: homicídio culposo qualificado, com reclusão de cinco a oito anos.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-07",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "socorro com risco pessoal",
  "dificuldade": 5,
  "enunciado": "Ameaçado de agressão por populares, o condutor que feriu um pedestre por culpa deixa o local e, na primeira base policial, pede socorro à vítima. Nessa situação, não incide o aumento de pena por falta de socorro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O aumento só cabe quando era possível socorrer sem risco pessoal. A ameaça de agressão representa esse risco. Além disso, o condutor buscou ajuda assim que pôde.",
  "pegadinha": "Sair do local não é, sozinho, o que a lei pune com o aumento.",
  "conhecimento": "O aumento por falta de socorro pressupõe que fosse possível ajudar sem risco pessoal.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-08",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "veículo sem motor",
  "dificuldade": 5,
  "enunciado": "O ciclista que, em alta velocidade na calçada, atropela e mata um idoso responde pelo homicídio culposo previsto no CTB, com o aumento de pena referente ao local do fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O homicídio culposo do CTB exige a direção de veículo automotor. A bicicleta não tem essa característica. O ciclista responde pelo homicídio culposo do Código Penal, sem o aumento próprio do CTB.",
  "pegadinha": "O detalhe da calçada é verdadeiro no CTB, mas só depois de preenchido o crime.",
  "conhecimento": "O homicídio culposo do CTB só existe na direção de veículo automotor.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-09",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "ônibus vazio",
  "dificuldade": 5,
  "enunciado": "O motorista de ônibus que, em serviço, retorna à garagem sem passageiros e mata um pedestre por culpa sujeita-se ao aumento de pena ligado à condução de veículo de transporte de passageiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei pede duas coisas: estar no exercício da profissão e conduzir veículo de transporte de passageiros. Não exige que haja passageiros a bordo. O STJ decide nesse sentido.",
  "pegadinha": "A lei olha para o tipo de veículo e para o serviço, não para a lotação do momento.",
  "conhecimento": "O aumento alcança o motorista profissional mesmo com o veículo de passageiros vazio.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-10",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Homicídio e lesão culposos no trânsito",
  "subassunto": "motorista profissional e suspensão",
  "dificuldade": 5,
  "enunciado": "A pena de suspensão da habilitação não pode ser aplicada ao motorista profissional condenado por homicídio culposo na direção de veículo, segundo o STF, pois impediria o exercício do trabalho.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF decidiu o contrário: a suspensão aplicada ao motorista profissional é constitucional. O direito ao trabalho não é absoluto, e a própria lei prevê a pena sem distinguir a profissão do condenado.",
  "pegadinha": "O argumento do trabalho é conhecido, mas foi rejeitado pelo tribunal.",
  "conhecimento": "É constitucional suspender a habilitação do motorista profissional condenado por homicídio culposo no trânsito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-11",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "recurso da suspensão cautelar",
  "dificuldade": 5,
  "enunciado": "Decretada pelo juiz, antes da sentença, a suspensão cautelar da habilitação do investigado, cabe recurso em sentido estrito, sem efeito suspensivo, de modo que a medida produz efeitos enquanto o recurso tramita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O juiz pode suspender a habilitação durante a investigação ou o processo, para garantir a ordem pública. Contra essa decisão cabe recurso em sentido estrito. Como ele não tem efeito suspensivo, a pessoa segue sem poder dirigir.",
  "pegadinha": "Sem efeito suspensivo significa que a decisão vale desde já.",
  "conhecimento": "Suspensão cautelar da habilitação: recurso em sentido estrito, sem efeito suspensivo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-12",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "limite da multa reparatória",
  "dificuldade": 5,
  "enunciado": "A multa reparatória, calculada em dias-multa e destinada à vítima ou a seus sucessores, pode superar o prejuízo demonstrado no processo quando a capacidade econômica do condenado assim o justificar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A base de cálculo e o destino estão certos. O erro está no teto: a multa reparatória nunca passa do prejuízo material demonstrado no processo, qualquer que seja a renda do condenado.",
  "pegadinha": "Na multa penal comum a riqueza do réu pesa; aqui o limite é o dano provado.",
  "conhecimento": "A multa reparatória não pode ser superior ao prejuízo demonstrado no processo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-13",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "reincidente específico",
  "dificuldade": 5,
  "enunciado": "Ao reincidente em crime previsto no CTB o juiz aplicará a suspensão da habilitação mesmo que o novo crime, como o de omissão de socorro, não traga essa pena em seu próprio texto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime de omissão de socorro prevê só detenção ou multa. Para o reincidente em crime do CTB, porém, há regra geral que manda aplicar a suspensão, sem prejuízo das outras penas.",
  "pegadinha": "A reincidência aqui é em crime do próprio CTB, não em qualquer crime.",
  "conhecimento": "Reincidente em crime do CTB recebe suspensão da habilitação além das demais penas.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-14",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "substituição da pena",
  "dificuldade": 5,
  "enunciado": "Ao substituir a prisão por pena restritiva de direitos em crime do CTB, o juiz pode escolher, de forma motivada, a prestação pecuniária em favor da vítima no lugar da prestação de serviços.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nos crimes do CTB, a lei tirou a liberdade de escolha. A pena restritiva deve ser de prestação de serviços em atividades ligadas ao socorro, ao atendimento e à recuperação de vítimas de trânsito.",
  "pegadinha": "A prestação pecuniária existe no Código Penal, mas o CTB tem regra própria.",
  "conhecimento": "Nos crimes do CTB, a pena substitutiva é a prestação de serviços ligada a vítimas de trânsito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-15",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "agravante das placas",
  "dificuldade": 5,
  "enunciado": "Quem pratica crime de trânsito ao volante de veículo sem placas tem a pena agravada, ainda que a falta de identificação não tenha contribuído para o resultado, pois a lei não exige essa relação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O CTB lista circunstâncias que sempre agravam a pena. Usar veículo sem placas, ou com placas falsas ou adulteradas, é uma delas. A lei não pede que a falta da placa tenha causado o dano.",
  "pegadinha": "O termo sempre está no próprio texto da lei.",
  "conhecimento": "Veículo sem placas ou com placas falsas sempre agrava a pena dos crimes de trânsito.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-16",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "vontade da vítima",
  "dificuldade": 5,
  "enunciado": "A lesão corporal culposa causada por condutor sóbrio, fora de disputa e a 20 km/h acima da máxima da via, é apurada independentemente de representação da vítima, por se tratar de crime de trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Em regra, a lesão culposa no trânsito depende de representação da vítima. Isso só é afastado em três casos: álcool ou outra substância, disputa não autorizada ou velocidade superior à máxima em 50 km/h. Vinte acima não chega a tanto.",
  "pegadinha": "Havia excesso de velocidade, mas não o bastante para mudar a regra.",
  "conhecimento": "Lesão culposa no trânsito depende de representação, salvo álcool, racha ou 50 km/h acima da máxima.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-17",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "lesão sob influência de álcool",
  "dificuldade": 5,
  "enunciado": "Se o condutor estava sob influência de álcool, a lesão corporal culposa, ainda que leve, será investigada em inquérito policial e não dependerá de representação da vítima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A influência de álcool afasta os benefícios da Lei nº 9.099/1995: composição civil, transação penal e necessidade de representação. Nesse caso, a lei também manda instaurar inquérito policial.",
  "pegadinha": "O fato de a lesão ser leve muda a pena, mas não devolve o benefício.",
  "conhecimento": "Com álcool, a lesão culposa no trânsito exige inquérito e dispensa representação.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-18",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Crimes de trânsito: disposições gerais e penas",
  "subassunto": "suspensão isolada",
  "dificuldade": 5,
  "enunciado": "A suspensão da habilitação prevista para os crimes de trânsito tem caráter acessório, razão pela qual o juiz somente pode impô-la em conjunto com a pena privativa de liberdade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O CTB permite impor a suspensão ou a proibição da habilitação de forma isolada ou junto com outras penas. Ela não depende da prisão para existir.",
  "pegadinha": "Em muitos crimes ela aparece ao lado da detenção, e isso sugere que seja acessória.",
  "conhecimento": "Suspensão ou proibição da habilitação pode ser imposta isolada ou cumulativamente.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-19",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Outros crimes de trânsito em espécie",
  "subassunto": "velocidade perto de escola",
  "dificuldade": 5,
  "enunciado": "Trafegar em velocidade incompatível com a segurança perto de escola só configura crime se gerar perigo de dano, de modo que o fato praticado em local deserto, sem risco a ninguém, limita-se à esfera administrativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei descreve o crime e exige, no fim, que a conduta gere perigo de dano. Sem esse perigo, falta um requisito do crime. Continua possível punir a infração administrativa de velocidade.",
  "pegadinha": "Na embriaguez ao volante, ao contrário, o perigo não precisa ser provado.",
  "conhecimento": "Velocidade incompatível perto de escola, hospital ou aglomeração é crime só com perigo de dano.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-20",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Outros crimes de trânsito em espécie",
  "subassunto": "suspensão administrativa violada",
  "dificuldade": 5,
  "enunciado": "O motorista flagrado ao volante durante a suspensão aplicada pelo órgão de trânsito por excesso de pontos comete o crime de violação da suspensão, pois a origem da penalidade é irrelevante para o CTB.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STJ, o crime só existe quando se viola suspensão imposta por decisão judicial. Descumprir a suspensão administrativa tem outra consequência: infração e cassação da habilitação.",
  "pegadinha": "A cassação é a resposta administrativa, e ela não se confunde com o crime.",
  "conhecimento": "Violar suspensão da habilitação só é crime quando ela foi imposta pelo juiz.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-21",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Outros crimes de trânsito em espécie",
  "subassunto": "exibição de manobras",
  "dificuldade": 5,
  "enunciado": "Comete crime quem, sem autorização e em via pública, faz sozinho demonstração de perícia em manobras com veículo automotor, se gerar situação de risco, mesmo que não haja disputa com outro condutor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime não se limita ao racha. Ele abrange também a exibição ou demonstração de perícia em manobra sem autorização. A conduta de um só condutor basta, desde que haja risco à segurança.",
  "pegadinha": "O nome popular racha faz pensar que sejam precisos dois condutores.",
  "conhecimento": "Exibição de manobras não autorizada, com risco, é crime mesmo sem competição.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-22",
  "materia": "transito",
  "aula": "transito-10",
  "topico": "Outros crimes de trânsito em espécie",
  "subassunto": "justa causa no socorro",
  "dificuldade": 5,
  "enunciado": "Sem condições de socorrer diretamente a vítima, o motorista envolvido no sinistro segue viagem e não avisa ninguém. Não há omissão de socorro, pois a justa causa para não ajudar diretamente afasta o crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A justa causa dispensa só o socorro direto. Nesse caso, a lei manda pedir auxílio à autoridade pública. Como o motorista não avisou ninguém, o crime existe, se não houver delito mais grave.",
  "pegadinha": "O item usa uma ressalva verdadeira e a estica além do que a lei permite.",
  "conhecimento": "Quem não pode socorrer diretamente deve pedir auxílio à autoridade pública.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-23",
  "materia": "transito",
  "aula": "transito-13",
  "topico": "Equipamentos obrigatórios e proibidos",
  "subassunto": "cinto e tacógrafo no ônibus",
  "dificuldade": 5,
  "enunciado": "Pelo CTB, o ônibus de passageiros com mais de dez lugares, em percurso no qual se permite viajar em pé, é ressalvado da exigência do cinto de segurança, mas não da exigência do registrador de velocidade e tempo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O CTB excetua do cinto os veículos de passageiros em percursos em que se pode viajar em pé. Já o registrador instantâneo é exigido do transporte de passageiros com mais de dez lugares, sem essa ressalva.",
  "pegadinha": "A exceção é de um equipamento só; o item testa se ela se estende ao outro.",
  "conhecimento": "Viajar em pé afasta a exigência do cinto, não a do registrador de velocidade e tempo.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-10-1-24",
  "materia": "transito",
  "aula": "transito-13",
  "topico": "Equipamentos obrigatórios e proibidos",
  "subassunto": "limite de peso do registrador",
  "dificuldade": 5,
  "enunciado": "O registrador instantâneo e inalterável de velocidade e tempo é equipamento obrigatório do caminhão com peso bruto total de 4.000 kg, já que a exigência alcança os veículos de carga acima de 3.500 kg.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para veículos de carga, o CTB exige o registrador quando o peso bruto total passa de 4.536 kg. O caminhão de 4.000 kg fica abaixo disso. O número 3.500 kg aparece em outras regras, como a da categoria de habilitação.",
  "pegadinha": "O item troca o limite por outro número famoso do trânsito.",
  "conhecimento": "Veículo de carga: registrador obrigatório acima de 4.536 kg de peso bruto total.",
  "origem": "inedita"
 },
 {
  "id": "mn-transito-20-1-01",
  "materia": "transito",
  "aula": "transito-20",
  "topico": "Vidros e películas",
  "subassunto": "Exclusões da área indispensável à dirigibilidade no para-brisa",
  "dificuldade": 5,
  "raciocinio": "Verificar se o caminhão supera 3.500 kg de PBT para aplicar a exclusão da faixa inferior de 20 cm do para-brisa.",
  "enunciado": "Em caminhão com peso bruto total de 4.000 kg, embora a faixa periférica de serigrafia e a banda degradê, quando existente, não integrem a área envidraçada indispensável à dirigibilidade, a faixa de 20 cm na parte inferior do para-brisa compõe essa área.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pelo art. 4º, § 1º, I, da Resolução CONTRAN nº 960/2022, a faixa periférica de serigrafia e a banda degradê, quando existente, ficam fora da área envidraçada indispensável à dirigibilidade. Nos ônibus, nos micro-ônibus e nos veículos de carga com peso bruto total acima de 3.500 kg, a faixa de 20 cm na parte inferior do para-brisa também é excluída dessa área. Como o caminhão citado tem peso bruto total de 4.000 kg, acima do limite de 3.500 kg, esses 20 cm inferiores não compõem a área indispensável à dirigibilidade.",
  "pegadinha": "Trazer duas exclusões verdadeiras no início para fazer parecer que a faixa inferior de 20 cm do para-brisa seria área indispensável mesmo em veículo de carga acima de 3.500 kg.",
  "conhecimento": "A faixa de 20 cm na parte inferior do para-brisa de ônibus, micro-ônibus e veículos de carga com PBT superior a 3.500 kg é excluída da área indispensável à dirigibilidade.",
  "origem": "inedita"
 }
];

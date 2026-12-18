// Arquivo gerado: não editar à mão (gerar_fx.py, fila do Gemini).
import type { QuestaoCurso } from "../../tipos";

export const FX_07: QuestaoCurso[] = [
 {
  "id": "fx-rlm-02-03",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Princípio da Regressão",
  "subassunto": "Metades sucessivas intercaladas com gastos fixos",
  "dificuldade": 5,
  "raciocinio": "Devolva cada gasto fixo antes de dobrar o valor, sempre caminhando da última parada para a primeira.",
  "enunciado": "Um agente levou certa quantia em dinheiro para uma viagem de serviço. Na primeira parada, gastou metade do que possuía e, em seguida, pagou R$ 35,00 por uma refeição; na segunda parada, gastou metade do que ainda lhe restava e pagou R$ 25,00 de pedágio, encerrando a viagem com exatamente R$ 40,00. Nessas condições, a quantia levada inicialmente pelo agente era inferior a R$ 300,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Começando pelos R$ 40,00 finais, devolvemos primeiro os R$ 25,00 do pedágio e obtemos R$ 65,00. Como esse valor era a metade que sobrou na segunda parada, multiplicamos por 2 e chegamos a R$ 130,00. Devolvendo os R$ 35,00 da refeição, temos R$ 165,00, e multiplicando novamente por 2 encontramos R$ 330,00, valor superior a R$ 300,00.",
  "pegadinha": "Quem dobra antes de somar o gasto fixo em cada parada encontra R$ 245,00 e julga a afirmação como verdadeira.",
  "conhecimento": "Em etapas mistas, a última subtração fixa deve ser desfeita antes da multiplicação que recompõe a metade gasta.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-04",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Princípio da Regressão",
  "subassunto": "Frações unitárias do restante com retiradas fixas",
  "dificuldade": 5,
  "raciocinio": "Após devolver cada retirada fixa, associe o saldo à fração que sobrou (3/4 e depois 2/3), e não à fração gasta.",
  "enunciado": "Um posto de fiscalização iniciou o mês com certo estoque de formulários. Na primeira semana, consumiu um terço do estoque inicial e encaminhou mais 12 formulários a uma equipe de apoio; na segunda semana, consumiu um quarto do que havia sobrado e separou outros 9 formulários para arquivo, restando exatamente 36 formulários no estoque. Com base nesses dados, o estoque inicial contava com 108 formulários.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Partindo dos 36 formulários finais, somamos os 9 separados para arquivo e obtemos 45, que representam os 3/4 que sobraram após o consumo de 1/4 na segunda semana. Dividindo 45 por 3 e multiplicando por 4, chegamos a 60 formulários antes da segunda semana. Somando os 12 encaminhados à equipe de apoio, temos 72, que equivalem a 2/3 do estoque inicial; dividindo 72 por 2 e multiplicando por 3, obtemos exatamente 108 formulários.",
  "pegadinha": "Induz a multiplicar o saldo diretamente por 4 e por 3, esquecendo que o restante corresponde a 3/4 e a 2/3.",
  "conhecimento": "Quando se retira 1/n de uma quantia, o que resta equivale a (n − 1)/n, de modo que a volta divide por (n − 1) e multiplica por n.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-05",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Princípio da Regressão",
  "subassunto": "Regressão a partir do valor final zero com acréscimo intermediário",
  "dificuldade": 5,
  "raciocinio": "Parta de zero, devolva 28, recomponha os 2/3, subtraia os 6 cones recolhidos e dobre o resultado.",
  "enunciado": "Uma viatura saiu da base transportando certa quantidade de cones de sinalização. No primeiro trecho, descarregou metade dos cones e, logo depois, recolheu 6 cones extras em um posto avançado; no segundo trecho, descarregou um terço da quantidade que carregava naquele momento; no terceiro trecho, descarregou os últimos 28 cones, ficando sem nenhum cone na carroceria. Nessa situação, a viatura partiu inicialmente com 72 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Mesmo com valor final igual a zero, a regressão começa somando os 28 cones descarregados no terceiro trecho, o que dá 28. Esse total equivale aos 2/3 que restaram após descarregar 1/3 no segundo trecho, logo antes havia 28 ÷ 2 × 3 = 42 cones. Como 6 cones haviam sido recolhidos no posto avançado, a operação inversa é subtrair 6, chegando a 36, e dobrando essa metade obtemos os 72 cones iniciais.",
  "pegadinha": "Mistura valor final nulo com uma adição intermediária que precisa virar subtração na volta, punindo quem soma todos os valores fixos no automático.",
  "conhecimento": "O valor final zero serve perfeitamente como ponto de partida da regressão, e cada acréscimo na ida torna-se subtração no retorno.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-06",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Princípio da Regressão",
  "subassunto": "Contraste entre fração do valor inicial e fração do restante",
  "dificuldade": 5,
  "raciocinio": "No primeiro servidor, some 1/4 + 1/3 sobre o inicial; no segundo, faça a reversão passo a passo sobre o restante.",
  "enunciado": "Dois servidores encerraram uma viagem de serviço com exatamente R$ 100,00 restantes cada um. O primeiro gastou um quarto da quantia inicial e, depois, um terço dessa mesma quantia inicial; o segundo gastou um quarto da quantia inicial e, depois, um terço do valor que havia sobrado. Nessas condições, o segundo servidor partiu com R$ 40,00 a mais do que o primeiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No primeiro caso, as duas frações incidem sobre o valor inicial, somando 1/4 + 1/3 = 7/12 gastos, logo os R$ 100,00 finais equivalem a 5/12 e a quantia inicial era 100 ÷ 5 × 12 = R$ 240,00. No segundo caso, aplicamos a regressão passo a passo: R$ 100,00 correspondem a 2/3 do que sobrou da primeira despesa, dando R$ 150,00, que por sua vez equivalem a 3/4 do início, totalizando R$ 200,00. Portanto, foi o primeiro servidor quem partiu com R$ 40,00 a mais, e não o segundo.",
  "pegadinha": "Inverte qual dos dois servidores começou com a maior quantia, mantendo exata a diferença numérica de R$ 40,00.",
  "conhecimento": "Frações aplicadas sobre o valor inicial somam-se diretamente antes da inversão, enquanto frações sucessivas sobre o restante são revertidas uma a uma.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-07",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Princípio da Regressão",
  "subassunto": "Frações sucessivas sobre o restante com numerador maior que um",
  "dificuldade": 5,
  "raciocinio": "Se 3/7 foram revisados à tarde, sobraram 4/7 = 48; se 2/5 foram revisados de manhã, sobraram 3/5.",
  "enunciado": "Durante a conferência de um lote de autos de infração, uma equipe revisou dois quintos do lote pela manhã e três sétimos do que restou à tarde, permanecendo 48 autos sem revisão ao término do expediente. A partir desses dados, conclui-se que o lote original continha mais de 150 autos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ao revisar 3/7 do restante à tarde, sobraram 4/7 sem revisão, que correspondem aos 48 autos finais. Dividindo 48 por 4 e multiplicando por 7, descobrimos que havia 84 autos ao fim da manhã. Como pela manhã foram revisados 2/5 do lote original, esses 84 autos equivalem a 3/5, o que dá 84 ÷ 3 × 5 = 140 autos inicialmente, quantidade inferior a 150.",
  "pegadinha": "Quem soma 2/5 + 3/7 como se fossem sobre o lote inteiro encontra 280 autos e marca o item como verdadeiro.",
  "conhecimento": "Com numerador maior que 1, a fração restante é obtida subtraindo o numerador do denominador antes de inverter a operação.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-08",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Princípio da Regressão",
  "subassunto": "Três etapas combinando frações do restante e retiradas fixas",
  "dificuldade": 5,
  "raciocinio": "Volte da terceira para a primeira equipe: recomponha 4/5, devolva 6, recomponha 2/3, devolva 6 e recomponha 3/4.",
  "enunciado": "Um inspetor distribuiu um pacote de lacres entre três equipes de vistoria. À primeira equipe entregou um quarto do total inicial e descartou 6 lacres danificados; à segunda entregou um terço do que havia sobrado e mais 6 lacres; à terceira entregou um quinto do que ainda restava, permanecendo ao final com 24 lacres. Nesse caso, o pacote continha inicialmente exatamente 80 lacres.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Partindo dos 24 lacres finais, que equivalem aos 4/5 restantes após a terceira equipe, obtemos 24 ÷ 4 × 5 = 30 lacres antes da última entrega. Devolvendo os 6 lacres extras entregues à segunda equipe, temos 36, valor correspondente aos 2/3 que sobraram após o terço entregue a ela, o que resulta em 36 ÷ 2 × 3 = 54 lacres. Por fim, somando os 6 lacres descartados, chegamos a 60, que representam 3/4 do pacote inicial, totalizando 60 ÷ 3 × 4 = 80 lacres.",
  "pegadinha": "Exige controlar três etapas sucessivas sem trocar a ordem entre devolver a parcela fixa e recompor a fração complementar.",
  "conhecimento": "Em cada etapa com fração seguida de retirada fixa, a volta sempre devolve primeiro a retirada fixa e depois recompõe o inteiro pela fração restante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-09",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Princípio da Regressão",
  "subassunto": "Cálculo de quantidades intermediárias após três frações sucessivas",
  "dificuldade": 5,
  "raciocinio": "Regrida até o início (48 → 72 → 120) e calcule separadamente quanto foi feito de manhã (48) e no início da tarde (24).",
  "enunciado": "Em um mutirão de conferência de processos, um servidor analisou dois quintos do total pela manhã, um terço do que restou no início da tarde e um quarto do que ainda faltava no fim da tarde, encerrando o dia com 36 processos pendentes. Nessa situação, a quantidade de processos analisados pela manhã superou em exatamente 24 unidades a quantidade analisada no início da tarde.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os 36 processos pendentes equivalem aos 3/4 que sobraram no fim da tarde, indicando que havia 36 ÷ 3 × 4 = 48 processos antes desse período. Esses 48 processos correspondem aos 2/3 restantes após o início da tarde, logo havia 48 ÷ 2 × 3 = 72 processos após a manhã, o que significa que 72 − 48 = 24 foram analisados no início da tarde. Por fim, 72 equivalem a 3/5 do total inicial de 120 processos, de modo que 120 − 72 = 48 foram analisados pela manhã, exatamente 24 unidades a mais do que os 24 do início da tarde.",
  "pegadinha": "Cobra a diferença entre duas etapas intermediárias em vez do total inicial, exigindo atenção ao que cada passo da regressão representa.",
  "conhecimento": "A regressão fornece não apenas o valor inicial, mas também o saldo exato em cada transição entre etapas do problema.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-10",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Princípio da Regressão",
  "subassunto": "Multiplicação e subtração repetidas em rodadas sucessivas",
  "dificuldade": 5,
  "raciocinio": "Desfaça rodada por rodada (soma 16 e divide por 2) três vezes; não junte os descontos em um único bloco.",
  "enunciado": "Em uma simulação composta por três rodadas consecutivas, a pontuação de um participante sempre dobra no início de cada rodada e, ao final dela, sofre o desconto fixo de 16 pontos. Se o participante concluiu a terceira rodada com exatamente 32 pontos, então sua pontuação antes de iniciar a primeira rodada era igual a 10 pontos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Desfazendo a terceira rodada de trás para frente, somamos 16 a 32 e dividimos 48 por 2, chegando a 24 pontos ao fim da segunda rodada. Repetindo o processo na segunda rodada, somamos 16 a 24 e dividimos 40 por 2, obtendo 20 pontos ao fim da primeira rodada. Por último, na primeira rodada, somamos 16 a 20 e dividimos 36 por 2, encontrando 18 pontos iniciais, e não 10.",
  "pegadinha": "Tenta induzir o erro de somar os três descontos de 16 ao final (32 + 48 = 80) e dividir por 8, o que gera exatamente 10.",
  "conhecimento": "Quando uma subtração ocorre antes de novas multiplicações, cada etapa precisa ser revertida individualmente porque os descontos também deixam de ser multiplicados nas rodadas seguintes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-11",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Princípio da Regressão",
  "subassunto": "Equivalência com a equação do 1º grau e condição de uso direto",
  "dificuldade": 5,
  "raciocinio": "Verifique se estão presentes os três sinais da regressão (sem inicial, operações sucessivas sobre o resultado anterior, com final) e a equivalência com a equação do 1º grau.",
  "enunciado": "Em problemas modeláveis por equação do 1º grau que omitem o valor inicial, informam o valor final e aplicam operações aritméticas sucessivas sempre sobre o resultado imediatamente anterior, o Princípio da Regressão determina o valor inicial mediante a aplicação das operações inversas em ordem reversa, conduzindo exatamente ao mesmo resultado da resolução algébrica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Princípio da Regressão é uma forma prática de resolver de trás para frente problemas clássicos de equação do 1º grau em que não se conhece o valor inicial, mas se conhecem as operações realizadas e o resultado final. Como cada operação incide sobre o resultado imediatamente anterior, desfazer a última operação e recuar até a primeira isola a incógnita exatamente como ocorre na resolução algébrica tradicional. Assim, ambos os métodos conduzem necessariamente ao mesmo valor inicial.",
  "pegadinha": "A precisão na condição de cada operação agir sobre o resultado imediatamente anterior pode fazer o candidato duvidar de uma regra verdadeira.",
  "conhecimento": "A regressão direta resolve problemas de equação do 1º grau sempre que as operações formam uma cadeia contínua do valor inicial até o valor final.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-02-12",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Princípio da Regressão",
  "subassunto": "Combinação de frações do valor inicial, fração do restante e retirada fixa",
  "dificuldade": 5,
  "raciocinio": "Regrida o segundo dia (75 + 15 = 90 → 120) e só então use 5/12 = 120, pois as duas frações do primeiro dia incidem sobre o total inicial.",
  "enunciado": "De um depósito de suprimentos, foram retirados um quarto do total inicial pela manhã e um terço desse mesmo total inicial à tarde; no dia seguinte, retirou-se um quarto do que havia sobrado e descartaram-se 15 unidades avariadas, restando exatamente 75 unidades no depósito. Diante desses dados, o depósito continha inicialmente 240 unidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Voltando pelo segundo dia, somamos as 15 unidades descartadas às 75 restantes e obtemos 90, que representam 3/4 do que sobrou do primeiro dia, indicando 90 ÷ 3 × 4 = 120 unidades ao fim do primeiro dia. No primeiro dia, tanto 1/4 quanto 1/3 incidiram sobre o total inicial, somando 1/4 + 1/3 = 7/12 retirados e deixando 5/12 do estoque original. Como 5/12 equivalem a 120 unidades, o depósito tinha inicialmente 120 ÷ 5 × 12 = 288 unidades, e não 240.",
  "pegadinha": "Apresenta 240, exatamente o valor obtido por quem aplica a regressão cega tratando o terço da tarde como fração do restante em vez de fração do total inicial.",
  "conhecimento": "Quando um mesmo problema mistura frações do total inicial com frações do restante, a reversão etapa a etapa para no bloco de mesma base inicial, que é somado antes da etapa final.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-01",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Forma geral ax + b = 0 e condição de existência da raiz única",
  "dificuldade": 5,
  "raciocinio": "Reescreva a equação na forma ax + b = 0 e exija a ≠ 0 para haver raiz única.",
  "enunciado": "Na equação real (2m − 6)x + 15 = 3x + 3, na incógnita x, existe solução real única somente quando o parâmetro real m é diferente de 4,5; além disso, para m = 6, a raiz da equação é igual a −4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa balança de dois pratos em que o parâmetro m controla quantos pesos x ficam no prato esquerdo. Se o total de x dos dois lados empatar, o x desaparece e não dá para achar um valor único.\nFórmula: ax + b = 0, em que a é o número que multiplica x e b é o termo fixo. Só existe raiz única x = −b ÷ a quando a ≠ 0.\nPasso 1: juntar x à esquerda e números à direita. (2m − 6)x − 3x = 3 − 15 → (2m − 9)x = −12.\nPasso 2: exigir coeficiente de x diferente de zero. 2m − 9 ≠ 0 → 2m ≠ 9 → m ≠ 4,5. Se m = 4,5, fica 0 × x = −12, impossível.\nPasso 3: substituir m = 6. (2 × 6 − 9)x = −12 → 3x = −12 → x = −12 ÷ 3 = −4.\nConclusão: a solução única só existe para m ≠ 4,5 e, com m = 6, a raiz vale −4, exatamente como afirma o item.\nRegra rápida: agrupe todos os termos com x primeiro; equação de 1º grau exige coeficiente de x diferente de zero.",
  "pegadinha": "A palavra somente leva quem desconfia de termos restritivos a marcar Errado, e quem não passa 3x para o lado esquerdo acha m ≠ 3.",
  "conhecimento": "Na equação ax + b = 0, a solução única x = −b/a exige primeiro agrupar os termos em x e garantir a ≠ 0.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-02",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Propriedade distributiva com sinal negativo fora dos parênteses",
  "dificuldade": 5,
  "raciocinio": "Aplique a distributiva levando o sinal negativo de −4 para os dois termos dentro dos parênteses.",
  "enunciado": "Ao resolver a equação do 1º grau 5(2x − 3) − 4(x − 6) = 3(x + 7) − 18 no conjunto dos números reais, obtém-se como raiz única um número inteiro positivo igual a 14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine abrir caixas lacradas onde um sinal negativo na frente inverte o sinal de tudo o que está lá dentro, como cancelar uma dívida que vira crédito.\nFórmula: propriedade distributiva c(u − v) = c × u − c × v, multiplicando o número externo (com seu sinal) por cada termo interno.\nPasso 1: abrir todos os parênteses com cuidado no sinal. 10x − 15 − 4x + 24 = 3x + 21 − 18.\nPasso 2: reduzir os termos semelhantes de cada lado. 6x + 9 = 3x + 3.\nPasso 3: isolar x e resolver. 6x − 3x = 3 − 9 → 3x = −6 → x = −6 ÷ 3 = −2.\nConclusão: a raiz real é −2, número negativo, e não 14. O valor 14 surge de quem esquece de inverter o sinal em −4 × (−6) e escreve −24 no lugar de +24, obtendo 6x − 39 = 3x + 3.\nRegra rápida: menos com menos dá mais; ao distribuir fator negativo, inverta o sinal de todos os termos dos parênteses.",
  "pegadinha": "Quem distribui −4 em (x − 6) sem inverter o segundo sinal obtém −4x − 24 e chega exatamente ao valor falso x = 14.",
  "conhecimento": "Na propriedade distributiva, o sinal negativo antes dos parênteses multiplica e inverte o sinal de cada termo interno.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-03",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Equação com frações, MMC e sinal negativo antes de numerador composto",
  "dificuldade": 5,
  "raciocinio": "Multiplique todos os termos pelo MMC, mantenha parênteses no numerador após o sinal de menos e depois calcule 3x − 4.",
  "enunciado": "O valor real de x que satisfaz a equação (2x + 1)/3 − (x − 5)/4 = 2, quando substituído na expressão 3x − 4, resulta em 17.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: para somar ou subtrair pedaços de pizzas cortadas em 3 e em 4 fatias, primeiro cortamos tudo em 12 fatias iguais; o sinal de menos antes da segunda pizza vale para o pedaço inteiro dela.\nFórmula: multiplicar todos os termos pelo MMC dos denominadores elimina as frações sem alterar a igualdade.\nPasso 1: usar MMC(3, 4) = 12 em todos os termos, inclusive no 2. 4(2x + 1) − 3(x − 5) = 24.\nPasso 2: aplicar a distributiva nos parênteses. 8x + 4 − 3x + 15 = 24 → 5x + 19 = 24.\nPasso 3: isolar x. 5x = 24 − 19 → 5x = 5 → x = 1.\nPasso 4: substituir x = 1 em 3x − 4. 3 × 1 − 4 = 3 − 4 = −1.\nConclusão: a expressão vale −1, não 17. O resultado 17 vem do descuido de escrever −3x − 15 em vez de −3x + 15, achando x = 7 e 3 × 7 − 4 = 17.\nRegra rápida: sempre coloque parênteses no numerador quando houver sinal de menos antes da fração.",
  "pegadinha": "O sinal negativo antes de (x − 5)/4 vale para todo o numerador; quem esquece de inverter −5 acha x = 7 e obtém exatamente 17.",
  "conhecimento": "Ao eliminar denominadores pelo MMC, todo termo da equação é multiplicado e numeradores precedidos de menos exigem parênteses.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-04",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Equação na forma de proporção e multiplicação cruzada",
  "dificuldade": 5,
  "raciocinio": "Multiplique em cruz mantendo parênteses nos numeradores, isole x e confira o valor dos dois lados.",
  "enunciado": "A única raiz real da equação (3x − 5)/4 = (5x + 1)/6 é x = −17, valor para o qual cada um dos dois membros da igualdade resulta exatamente em −14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: uma proporção funciona como duas receitas de cozinha na mesma medida; se o resultado das duas panelas é igual, multiplicar o numerador de uma pelo denominador da outra mantém o equilíbrio.\nFórmula: se A ÷ B = C ÷ D (com B e D diferentes de zero), então A × D = B × C.\nPasso 1: multiplicar em cruz com parênteses. 6(3x − 5) = 4(5x + 1).\nPasso 2: aplicar a distributiva. 18x − 30 = 20x + 4.\nPasso 3: isolar x. −30 − 4 = 20x − 18x → −34 = 2x → x = −34 ÷ 2 = −17.\nPasso 4: conferir os dois lados com x = −17. Esquerdo: (3 × (−17) − 5) ÷ 4 = −56 ÷ 4 = −14. Direito: (5 × (−17) + 1) ÷ 6 = −84 ÷ 6 = −14.\nConclusão: tanto a raiz x = −17 quanto o valor comum −14 nos dois membros coincidem com o que o item afirma.\nRegra rápida: na multiplicação cruzada, cada denominador multiplica o numerador inteiro do outro lado.",
  "pegadinha": "A raiz negativa grande (−17) leva candidatos a desconfiarem da conta e presumirem erro de sinal, além de exigir a verificação dos dois membros.",
  "conhecimento": "Na igualdade de frações, a multiplicação cruzada transforma a proporção em equação linear e a substituição confirma os dois lados.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-05",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Frações com termos inteiros e equações equivalentes",
  "dificuldade": 5,
  "raciocinio": "Multiplique todos os termos da primeira equação por 10 para achar x e substitua esse x na segunda para encontrar k.",
  "enunciado": "Para que as equações 3x/5 − 4 = x/2 − 1 e 4(x − 25) − 3k = −1 admitam a mesma raiz real x, o parâmetro real k deve ser obrigatoriamente igual a 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em duas fechaduras que precisam abrir com a mesma chave. Primeiro descobrimos qual chave (valor de x) abre a primeira fechadura e depois ajustamos o pino k da segunda para ela aceitar essa mesma chave.\nFórmula: equações equivalentes têm o mesmo valor de x; para tirar frações, multiplicam-se todos os termos pelo MMC dos denominadores.\nPasso 1: usar MMC(5, 2) = 10 em toda a primeira equação. 6x − 40 = 5x − 10.\nPasso 2: isolar x. 6x − 5x = −10 + 40 → x = 30.\nPasso 3: substituir x = 30 na segunda equação. 4(30 − 25) − 3k = −1 → 4 × 5 − 3k = −1 → 20 − 3k = −1.\nPasso 4: isolar k. 20 + 1 = 3k → 21 = 3k → k = 21 ÷ 3 = 7.\nConclusão: a raiz comum é x = 30 e exige k = 7, confirmando integralmente a afirmação.\nRegra rápida: ao aplicar o MMC, nunca deixe os números inteiros sem fração de fora da multiplicação.",
  "pegadinha": "O advérbio obrigatoriamente tenta induzir marcação de Errado, e quem esquece de multiplicar −4 e −1 por 10 encontra x = 3 e k = −29.",
  "conhecimento": "Duas equações são equivalentes quando compartilham a mesma raiz; ao eliminar denominadores, todo termo inteiro também é multiplicado pelo MMC.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-06",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas de 1º grau",
  "subassunto": "Fração de um total com acréscimo ou desconto e restante conhecido",
  "dificuldade": 5,
  "raciocinio": "Monte a equação somando a parte da equipe A (3/8 de x menos 10) com os 60 da equipe B e igualando ao total x.",
  "enunciado": "Na conferência de um lote de autos de infração, a equipe A analisou 10 autos a menos que 3/8 do total do lote, e a equipe B analisou os 60 autos restantes. Nessa situação, o lote possuía exatamente 112 autos de infração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um tanque dividido entre duas pessoas. Se a primeira pega 10 litros a menos que sua cota, esses 10 litros sobram dentro da parte da segunda pessoa; logo a cota da segunda vale menos que o que ela recebeu.\nFórmula: parte A + parte B = total x, traduzindo “10 a menos que 3/8 do total” como (3 ÷ 8) × x − 10.\nPasso 1: montar a equação. (3x ÷ 8) − 10 + 60 = x → (3x ÷ 8) + 50 = x.\nPasso 2: agrupar os termos com x. 50 = x − (3x ÷ 8) → 50 = 5x ÷ 8.\nPasso 3: resolver para x. 5x = 50 × 8 = 400 → x = 400 ÷ 5 = 80 autos.\nConclusão: o lote tinha 80 autos (20 na equipe A e 60 na B), não 112. O valor 112 vem de quem soma 10 a 60 em vez de subtrair, calculando 5x ÷ 8 = 70.\nRegra rápida: nunca chute se soma ou subtrai o ajuste; escreva a soma das partes igual ao total x.",
  "pegadinha": "A frase 10 autos a menos faz o aluno somar 10 aos 60 restantes e igualar 5/8 a 70, chegando exatamente ao distrator inteiro 112.",
  "conhecimento": "Em problemas de fração com acréscimo ou desconto, somar todas as expressões das partes e igualar a x evita inverter o sinal do ajuste.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-07",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas de 1º grau",
  "subassunto": "Frações sucessivas sobre o restante",
  "dificuldade": 5,
  "raciocinio": "Multiplique as frações que sobram em cada etapa para igualar ao resto final de 36 cones e depois calcule o segundo bloqueio.",
  "enunciado": "Uma viatura saiu com um estoque de cones e empregou 1/4 do total no primeiro bloqueio, 2/5 do restante no segundo e 1/3 do que ainda sobrou no terceiro, restando 36 cones. Logo, o estoque inicial era de 120 cones, tendo sido usados exatamente 36 cones no segundo bloqueio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em fazer três compras na viagem usando sempre uma fração do dinheiro que ainda está na carteira. Cada etapa reduz o que sobrou antes, e não o valor inicial.\nFórmula: sobra final = total x × (fração restante 1) × (fração restante 2) × (fração restante 3).\nPasso 1: achar o que sobra em cada etapa. Gastou 1/4, sobram 3/4; gastou 2/5 do resto, sobram 3/5; gastou 1/3 do novo resto, sobram 2/3.\nPasso 2: multiplicar as frações que sobram. (3 ÷ 4) × (3 ÷ 5) × (2 ÷ 3) = 18 ÷ 60 = 3 ÷ 10.\nPasso 3: igualar à sobra de 36 cones. (3 ÷ 10) × x = 36 → 3x = 360 → x = 120 cones.\nPasso 4: conferir o segundo bloqueio. Após usar 1/4 de 120 (30), restaram 90; no segundo usou 2/5 de 90 = 36 cones.\nConclusão: o estoque inicial era 120 e o segundo bloqueio usou 36 cones, exatamente como afirmado.\nRegra rápida: em frações do restante, multiplique as frações complementares (o que sobra) em sequência.",
  "pegadinha": "Somar as frações 1/4 + 2/5 + 1/3 diretamente sobre o total, sem aplicar sobre o restante, leva a erro imediato na montagem da equação.",
  "conhecimento": "Quando cada fração incide sobre o restante da etapa anterior, a sobra final corresponde ao produto sucessivo das frações complementares.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-08",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas de 1º grau",
  "subassunto": "Problemas de idades no passado e no futuro",
  "dificuldade": 5,
  "raciocinio": "Escreva a idade atual de Bruno como x e a de Carlos como x + 12, ajuste os tempos (+5 e −3) e use parênteses no dobro.",
  "enunciado": "Atualmente, Carlos é 12 anos mais velho que Bruno, e a idade que Carlos terá daqui a 5 anos corresponde ao dobro da idade que Bruno tinha há 3 anos. Com base nessas informações, a idade atual de Carlos é igual a 32 anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine duas marcas num calendário separadas por 12 anos. Daqui a 5 anos você avança 5 casas na idade de Carlos; há 3 anos você volta 3 casas na de Bruno, e o dobro vale para a idade inteira dele naquele passado.\nFórmula: se Bruno tem x hoje, Carlos tem x + 12; daqui a t anos soma-se t e há t anos subtrai-se t.\nPasso 1: escrever as idades nos tempos pedidos. Carlos daqui a 5 anos = (x + 12) + 5 = x + 17. Bruno há 3 anos = x − 3.\nPasso 2: montar a equação com parênteses no dobro. x + 17 = 2(x − 3).\nPasso 3: distribuir e resolver. x + 17 = 2x − 6 → 17 + 6 = 2x − x → x = 23 anos (Bruno).\nPasso 4: achar Carlos hoje. 23 + 12 = 35 anos.\nConclusão: Carlos tem 35 anos hoje, não 32. O número 32 sai de quem escreve 2x − 3 sem parênteses, achando x = 20 e Carlos = 32.\nRegra rápida: em problemas de idade, sempre coloque entre parênteses a expressão do passado ou futuro antes de multiplicar.",
  "pegadinha": "Esquecer os parênteses ao dobrar (x − 3) gera 2x − 3 em vez de 2x − 6, produzindo x = 20 e a idade falsa de 32 anos para Carlos.",
  "conhecimento": "Em problemas de idades, o fator multiplicativo (dobro, triplo) incide sobre toda a expressão temporal entre parênteses.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-09",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas de 1º grau",
  "subassunto": "Distribuição em grupos iguais com relação proporcional",
  "dificuldade": 5,
  "raciocinio": "Subtraia os 8 agentes da central, multiplique o número de equipes g por 3g igualando a 147 e depois calcule 3g.",
  "enunciado": "De um efetivo de 155 agentes, 8 permaneceram na central de comando e os demais foram distribuídos igualmente em equipes de patrulhamento, de modo que cada equipe ficou com o triplo do número total de equipes formadas. Nessa distribuição, cada equipe contou com exatamente 21 agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine arrumar cadeiras em fileiras iguais num auditório depois de separar 8 cadeiras para a mesa principal. O total de cadeiras nas fileiras é o número de fileiras vezes quantas cadeiras cabem em cada uma.\nFórmula: total nas equipes = (número de equipes g) × (agentes por equipe), com agentes por equipe = 3g.\nPasso 1: descontar os 8 agentes da central. 155 − 8 = 147 agentes nas equipes.\nPasso 2: montar a equação com g equipes e 3g agentes em cada. g × 3g = 147 → 3g² = 147.\nPasso 3: dividir por 3 e extrair a raiz positiva. g² = 147 ÷ 3 = 49 → g = 7 equipes.\nPasso 4: calcular agentes por equipe. 3 × 7 = 21 agentes.\nConclusão: foram 7 equipes com 21 agentes cada (7 × 21 + 8 = 155), exatamente como o item descreve.\nRegra rápida: após achar g, releia o pedido para não confundir número de grupos com quantidade em cada grupo.",
  "pegadinha": "O enunciado exige separar primeiro os 8 agentes da central e lembrar ao final que o valor pedido é 3g (21), e não g (7).",
  "conhecimento": "Na distribuição em grupos iguais com relação de proporcionalidade, o produto do número de grupos pelo tamanho de cada grupo iguala o efetivo distribuído.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-10",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas de 1º grau",
  "subassunto": "Tradução algébrica de relações encadeadas entre três partes",
  "dificuldade": 5,
  "raciocinio": "Expresse os três turnos em função da manhã x, dividindo toda a expressão da tarde por 2 ao montar o turno da noite.",
  "enunciado": "Em três turnos, uma unidade registrou 142 autuações, de modo que a tarde teve 8 autuações a menos que o dobro da manhã e a noite teve 10 autuações a mais que a metade da tarde. Nessa operação, o turno da manhã registrou exatamente 37 autuações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dividir uma conta de 142 reais entre três amigos escrevendo o valor de todos a partir do primeiro. Ao calcular metade da parte do segundo amigo, a divisão por 2 vale para tudo o que compõe o valor dele.\nFórmula: manhã + tarde + noite = 142, chamando a manhã de x.\nPasso 1: traduzir cada turno. Manhã = x; tarde = 2x − 8; noite = (2x − 8) ÷ 2 + 10.\nPasso 2: simplificar a noite dividindo os dois termos por 2. (2x − 8) ÷ 2 = x − 4; somando 10, noite = x + 6.\nPasso 3: somar os três turnos. x + (2x − 8) + (x + 6) = 142 → 4x − 2 = 142.\nPasso 4: isolar x. 4x = 144 → x = 144 ÷ 4 = 36 autuações.\nConclusão: a manhã teve 36 autuações (tarde 64 e noite 42), não 37. O valor 37 surge de dividir só 2x por 2 e esquecer de dividir −8 por 2, montando 4x − 6 = 142.\nRegra rápida: metade de uma soma ou diferença divide cada termo dela por 2.",
  "pegadinha": "Ao calcular metade de (2x − 8), dividir apenas 2x por 2 e manter −8 sem dividir produz a equação falsa 4x − 6 = 142 e x = 37.",
  "conhecimento": "Na tradução algébrica, dividir uma expressão composta por 2 exige dividir todos os seus termos, nunca apenas o termo com incógnita.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-11",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Equação fracionária com múltiplos denominadores e raiz racional não inteira",
  "dificuldade": 5,
  "raciocinio": "Multiplique toda a equação pelo MMC de 4, 6 e 3 (12), aplique distributiva cuidando do sinal negativo e simplifique.",
  "enunciado": "A única solução real da equação (3x − 2)/4 − (x + 4)/6 = (x − 1)/3 é uma fração irredutível igual a 10/3, situada estritamente entre os inteiros 3 e 4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: somar medidas vindas de réguas diferentes fica simples quando convertemos tudo para a mesma unidade. Aqui o 12 serve de régua comum para quartos, sextos e terços.\nFórmula: multiplicar ambos os lados pelo MMC dos denominadores conserva a raiz da equação.\nPasso 1: multiplicar todos os termos por MMC(4, 6, 3) = 12. 3(3x − 2) − 2(x + 4) = 4(x − 1).\nPasso 2: abrir os parênteses com atenção ao sinal de −2. 9x − 6 − 2x − 8 = 4x − 4.\nPasso 3: reduzir e isolar x. 7x − 14 = 4x − 4 → 7x − 4x = −4 + 14 → 3x = 10 → x = 10 ÷ 3.\nPasso 4: conferir o intervalo. 10 ÷ 3 = 3,33..., entre 3 e 4, e 10 e 3 não têm divisor comum além de 1 (fração irredutível).\nConclusão: a raiz é mesmo 10/3, entre 3 e 4. Quem erra o sinal em −2 × (+4) acha o inteiro falso −2 e rejeita 10/3.\nRegra rápida: raiz em fração não indica erro; revise o sinal antes dos parênteses.",
  "pegadinha": "Quem erra o sinal em −2(x + 4) escrevendo −2x + 8 encontra a solução inteira x = −2 e julga erroneamente que a fração 10/3 está incorreta.",
  "conhecimento": "Uma equação do 1º grau com coeficientes inteiros pode ter raiz racional não inteira, e o sinal negativo antes da fração afeta todo o numerador.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-03-12",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Conceitos de aritmética e álgebra e restrição a ≠ 0 em ax + b = 0",
  "dificuldade": 5,
  "raciocinio": "Verifique se a fórmula x = −b/a funciona para todo a real, testando o caso limite a = 0.",
  "enunciado": "Enquanto a aritmética trata das operações entre números, a álgebra ocupa-se da manipulação formal de equações e estruturas algébricas; nesse contexto, toda expressão da forma ax + b = 0, com a e b reais quaisquer, constitui equação do 1º grau com raiz real única dada por x = −b/a.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a aritmética é como somar suas compras no caixa com valores conhecidos, enquanto a álgebra cria uma regra com letras para qualquer valor. Mas nenhuma regra permite dividir uma conta por zero pessoas.\nRegra: a forma geral ax + b = 0 só define equação do 1º grau e só admite a fórmula x = −b ÷ a quando o coeficiente a é diferente de zero (a ≠ 0). A primeira parte sobre aritmética e álgebra está correta, mas a segunda falha ao permitir a = 0. Com a = 0 e b ≠ 0 (ex.: 0x + 5 = 0), não existe solução; com a = 0 e b = 0 (0x + 0 = 0), qualquer número real é solução.\nConclusão: nem toda expressão ax + b = 0 com a e b reais quaisquer é equação do 1º grau com raiz única, pois falta a exigência a ≠ 0. O erro comum é memorizar x = −b ÷ a sem conferir se o denominador pode zerar.\nRegra rápida: em ax + b = 0, o coeficiente b pode ser zero, mas o coeficiente a nunca pode ser zero.",
  "pegadinha": "A primeira metade correta sobre aritmética e álgebra disfarça a generalização indevida de permitir a = 0 em ax + b = 0.",
  "conhecimento": "Para que ax + b = 0 seja equação do 1º grau com raiz única x = −b/a, é indispensável que a ≠ 0, pois não existe divisão por zero.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-01",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Coeficientes da equação do 2º grau",
  "subassunto": "Forma reduzida fora de ordem e condição a ≠ 0",
  "dificuldade": 5,
  "raciocinio": "Juntar todos os termos de um lado só antes de olhar o coeficiente de x².",
  "enunciado": "Na equação real (k − 3)x² + 2k = 2x² + 4x − 1, o valor k = 3 é o único número real que impede a expressão de ser uma equação do 2º grau.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa balança de dois pratos com pesos espalhados dos dois lados; só dá para saber o peso real de cada item depois de juntar tudo no mesmo prato.\nFórmula: Forma reduzida ax² + bx + c = 0, em que a é o número que multiplica x², b multiplica x e c é o termo livre. Para ser do 2º grau, a precisa ser diferente de zero (a ≠ 0).\nPasso 1: Passar todos os termos da direita para a esquerda, trocando os sinais. (k − 3)x² − 2x² − 4x + 2k + 1 = 0.\nPasso 2: Juntar os termos com x². (k − 3 − 2)x² = (k − 5)x², logo a = k − 5.\nPasso 3: Igualar a a zero para achar o valor proibido. k − 5 = 0 dá k = 5.\nConclusão: Quando k = 3, temos a = 3 − 5 = −2, então a equação continua sendo do 2º grau. O item afirma k = 3 porque olhou apenas para (k − 3)x² e esqueceu de subtrair o 2x² do outro lado.\nRegra rápida: Antes de identificar a, b e c, jogue tudo para um lado só e iguale a zero.",
  "pegadinha": "Olhar só para o parêntese (k − 3)x² e esquecer o 2x² do lado direito da igualdade.",
  "conhecimento": "Uma expressão só é equação do 2º grau quando o coeficiente de x² na forma reduzida é diferente de zero.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-02",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau completa",
  "subassunto": "Fórmula resolutiva com a ≠ 1 e diferença entre raízes de sinais opostos",
  "dificuldade": 5,
  "raciocinio": "Reduzir a equação a zero, achar as duas raízes e cuidar do sinal ao subtrair a raiz negativa.",
  "enunciado": "Considere a equação do 2º grau 6x² − 22x = 8 no conjunto dos números reais. A diferença entre a maior e a menor de suas raízes é igual a 13/3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Medir a diferença entre um valor positivo e um negativo é como medir a distância entre 4 °C acima de zero e 1/3 °C abaixo de zero no termômetro: os dois trechos se somam.\nFórmula: Δ = b² − 4 × a × c e x = (−b ± √Δ) ÷ (2 × a), em que a, b e c são os coeficientes da forma ax² + bx + c = 0. Ela entrega as duas raízes da equação completa.\nPasso 1: Passar o 8 para a esquerda e simplificar dividindo tudo por 2. 6x² − 22x − 8 = 0 vira 3x² − 11x − 4 = 0 (a = 3, b = −11, c = −4).\nPasso 2: Calcular o discriminante. Δ = (−11)² − 4 × 3 × (−4) = 121 + 48 = 169, e √169 = 13.\nPasso 3: Achar as raízes. x₁ = (11 + 13) ÷ 6 = 4 e x₂ = (11 − 13) ÷ 6 = −2/6 = −1/3.\nPasso 4: Subtrair a menor da maior. 4 − (−1/3) = 4 + 1/3 = 12/3 + 1/3 = 13/3.\nConclusão: A diferença entre a maior e a menor raiz é exatamente 13/3, confirmando a afirmação.\nRegra rápida: Ao subtrair uma raiz negativa, menos com menos vira mais e os valores se somam.",
  "pegadinha": "Fazer 4 − 1/3 = 11/3 esquecendo que a segunda raiz é negativa, ou dividir por 2 em vez de 2a.",
  "conhecimento": "Na equação completa ax² + bx + c = 0, as raízes vêm de x = (−b ± √Δ) ÷ (2a), e a diferença entre elas considera seus sinais.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-03",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Discriminante",
  "subassunto": "Duas raízes reais e iguais (Δ = 0) com parâmetro no coeficiente b",
  "dificuldade": 5,
  "raciocinio": "Igualar Δ a zero e lembrar que k² = 144 gera duas soluções reais, uma positiva e uma negativa.",
  "enunciado": "Para que a equação 4x² + kx + 9 = 0 admita duas raízes reais e iguais, o coeficiente real k deve assumir um único valor possível, igual a 12.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Dois caminhos opostos a partir do mesmo marco, 12 km ao norte ou 12 km ao sul, têm exatamente a mesma distância ao quadrado.\nFórmula: Δ = b² − 4 × a × c, em que a é o coeficiente de x², b o de x e c o termo livre. Para duas raízes reais e iguais, o discriminante precisa ser zero (Δ = 0).\nPasso 1: Identificar os coeficientes em 4x² + kx + 9 = 0. Temos a = 4, b = k e c = 9.\nPasso 2: Igualar o discriminante a zero. Δ = k² − 4 × 4 × 9 = k² − 144 = 0.\nPasso 3: Isolar k². k² = 144, o que dá dois resultados reais: k = 12 ou k = −12.\nConclusão: Existem dois valores possíveis para k (12 e −12), não um único valor. O erro do item vem do descuido de tirar √144 e lembrar apenas do número positivo.\nRegra rápida: Quando a incógnita está ao quadrado (k² = número positivo), sempre há duas soluções, uma positiva e outra negativa.",
  "pegadinha": "Extrair √144 = 12 e esquecer que (−12)² também resulta em 144.",
  "conhecimento": "A condição Δ = 0 com o parâmetro em b produz equação do tipo k² = constante, admitindo valores opostos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-04",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Discriminante",
  "subassunto": "Duas raízes reais e distintas (Δ > 0) com parâmetro no termo independente",
  "dificuldade": 5,
  "raciocinio": "Impor Δ > 0 estritamente (sem o igual) e distribuir o sinal de −4 sobre todo o termo c = m + 2.",
  "enunciado": "Na equação x² − 6x + (m + 2) = 0, em que m é um número inteiro, o maior valor de m para que existam duas raízes reais e distintas é igual a 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa ponte com limite estritamente abaixo de 7 toneladas: um caminhão de 7 toneladas exatas já não passa, então o maior peso inteiro permitido é 6.\nFórmula: Δ = b² − 4 × a × c, com a = 1, b = −6 e c = m + 2. Para duas raízes reais e distintas, é obrigatório ter Δ > 0 (estritamente maior que zero).\nPasso 1: Substituir os coeficientes na fórmula do discriminante. Δ = (−6)² − 4 × 1 × (m + 2).\nPasso 2: Aplicar a multiplicação nos dois termos dentro dos parênteses. Δ = 36 − 4m − 8 = 28 − 4m.\nPasso 3: Impor Δ > 0. 28 − 4m > 0 dá 28 > 4m, logo m < 7.\nPasso 4: Como m é inteiro e precisa ser menor que 7, o maior valor possível é m = 6.\nConclusão: Para m = 6, Δ = 4 > 0 (raízes 2 e 4); já para m = 7, Δ = 0 e as raízes ficam iguais. A afirmação confere.\nRegra rápida: Raízes distintas exigem Δ > 0 sem incluir o zero; quando m < 7, o maior inteiro é 6.",
  "pegadinha": "Usar Δ ≥ 0 e aceitar m = 7, caso em que Δ zera e as raízes deixam de ser distintas.",
  "conhecimento": "Duas raízes reais e distintas exigem Δ > 0 estritamente, excluindo o valor que anula o discriminante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-05",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Discriminante",
  "subassunto": "Ausência de raízes reais (Δ < 0) com coeficientes negativos",
  "dificuldade": 5,
  "raciocinio": "Controlar os três sinais negativos em −4ac para não inverter o sinal de 8k na desigualdade Δ < 0.",
  "enunciado": "A equação −2x² + 6x − k = 0 não possui nenhuma raiz real somente quando o parâmetro real k é estritamente maior que 4,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma conta bancária que começa com R$ 36 e perde R$ 8 por tarifa; ela só fica no vermelho quando o total de tarifas passa de 36.\nFórmula: Δ = b² − 4 × a × c, em que a = −2, b = 6 e c = −k. Uma equação do 2º grau não possui raízes reais quando Δ < 0.\nPasso 1: Calcular o produto 4 × a × c com cuidado nos sinais. 4 × (−2) × (−k) = +8k.\nPasso 2: Montar o discriminante subtraindo esse valor de b². Δ = 6² − (+8k) = 36 − 8k.\nPasso 3: Impor Δ < 0. 36 − 8k < 0 dá 36 < 8k, logo k > 36 ÷ 8, ou seja, k > 4,5.\nConclusão: Para k = 4,5, Δ = 0 e existe raiz real; para k < 4,5, Δ > 0 e existem duas raízes reais. Logo, não há raiz real somente quando k > 4,5.\nRegra rápida: Com três sinais de menos em −4ac, o resultado continua negativo; confira cada sinal passo a passo.",
  "pegadinha": "Errar o jogo de sinais em −4 × (−2) × (−k) e trocar −8k por +8k, além de desconfiar da palavra “somente”.",
  "conhecimento": "A equação não admite raiz real se, e somente se, Δ < 0, respeitando os sinais de a e c no cálculo de −4ac.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-06",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Raiz e coeficiente desconhecido",
  "subassunto": "Substituição da raiz conhecida e determinação da segunda raiz",
  "dificuldade": 5,
  "raciocinio": "Substituir x = −2 para descobrir p e, depois, manter o sinal negativo ao calcular a segunda raiz pelo produto.",
  "enunciado": "Se −2 é uma das raízes reais da equação 2x² − px + 6 = 0, então o coeficiente real p vale −7 e a outra raiz da equação é igual a 1,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Saber uma raiz é ter uma chave que abre a fechadura: ao colocá-la no lugar de x, a equação zera e revela o coeficiente escondido.\nFórmula: Na equação ax² + bx + c = 0, a raiz zera a expressão e o produto das raízes vale x₁ × x₂ = c ÷ a.\nPasso 1: Trocar x por −2 em 2x² − px + 6 = 0. 2 × (−2)² − p × (−2) + 6 = 0.\nPasso 2: Resolver os sinais e achar p. 2 × 4 + 2p + 6 = 0 vira 14 + 2p = 0, logo p = −7.\nPasso 3: Reescrever a equação com p = −7. 2x² − (−7)x + 6 = 0 vira 2x² + 7x + 6 = 0.\nPasso 4: Usar o produto das raízes para achar x₂. (−2) × x₂ = 6 ÷ 2 = 3, logo x₂ = 3 ÷ (−2) = −1,5.\nConclusão: A primeira parte (p = −7) bate, mas a outra raiz é −1,5, e não 1,5. O número 1,5 surge ao dividir 3 por 2 esquecendo o sinal negativo de −2.\nRegra rápida: Quando o produto das raízes é positivo e uma raiz é negativa, a outra raiz também é negativa.",
  "pegadinha": "Confirmar corretamente que p = −7 e baixar a guarda no sinal da segunda raiz, aceitando 1,5 em vez de −1,5.",
  "conhecimento": "Substituir uma raiz conhecida determina o coeficiente faltante, e o produto c ÷ a preserva o sinal da segunda raiz.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-07",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau incompleta",
  "subassunto": "Equação sem termo independente (c = 0) e perda da raiz nula",
  "dificuldade": 5,
  "raciocinio": "Expandir, passar tudo para o mesmo lado e colocar x em evidência, sem dividir os dois lados por x.",
  "enunciado": "No conjunto dos números reais, a equação 3x(x − 2) = 9x admite como solução exclusivamente o valor x = 5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Cortar x dos dois lados de uma equação é como fechar uma porta sem conferir se havia alguém atrás dela: você joga fora a resposta x = 0.\nFórmula: Equação incompleta sem termo independente (ax² + bx = 0) se resolve colocando x em evidência: x(ax + b) = 0, dando x = 0 ou x = −b ÷ a.\nPasso 1: Multiplicar o parêntese. 3x(x − 2) = 9x vira 3x² − 6x = 9x.\nPasso 2: Trazer tudo para o lado esquerdo. 3x² − 6x − 9x = 0 vira 3x² − 15x = 0.\nPasso 3: Colocar 3x em evidência. 3x(x − 5) = 0.\nPasso 4: Igualar cada fator a zero. 3x = 0 dá x = 0; x − 5 = 0 dá x = 5.\nConclusão: O conjunto solução real é {0, 5}, não apenas 5. O erro do item ocorre ao dividir os dois lados por x logo no início, apagando a raiz nula.\nRegra rápida: Nunca corte a incógnita x dos dois lados; passe tudo para um lado e fatore.",
  "pegadinha": "Cancelar o x dos dois lados de 3x(x − 2) = 9x, perdendo a raiz x = 0.",
  "conhecimento": "Toda equação do 2º grau incompleta com c = 0 possui obrigatoriamente zero como uma de suas raízes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-08",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau incompleta",
  "subassunto": "Equação sem termo em x (b = 0) e simetria das raízes",
  "dificuldade": 5,
  "raciocinio": "Verificar que a e c com sinais contrários tornam −c ÷ a sempre positivo, gerando raízes opostas.",
  "enunciado": "Toda equação do 2º grau incompleta da forma ax² + c = 0, com a e c reais não nulos e de sinais contrários, possui sempre duas raízes reais opostas cuja soma é nula.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa gangorra equilibrada bem no centro: dois pesos iguais em lados opostos ficam à mesma distância do meio e, juntos, têm soma zero.\nRegra: Na equação incompleta ax² + c = 0 (onde b = 0), isolar x² resulta em x² = −c ÷ a. Quando a e c são não nulos e têm sinais contrários, a divisão c ÷ a é negativa, então −c ÷ a fica sempre positivo. Ao extrair a raiz quadrada de um número positivo, obtemos exatamente dois valores reais opostos, +√(−c ÷ a) e −√(−c ÷ a), cuja soma é nula.\nConclusão: Como a e c não podem ser zero e têm sinais opostos, não há exceção: as duas raízes reais sempre existem, são simétricas e somam zero.\nRegra rápida: Em ax² + c = 0, a e c com sinais contrários garantem duas raízes opostas; com sinais iguais, não há raiz real.",
  "pegadinha": "Confundir a condição de sinais contrários com sinais iguais ou desconfiar dos termos “Toda” e “sempre”.",
  "conhecimento": "Em ax² + c = 0 com a e c não nulos de sinais opostos, x² = −c ÷ a > 0 produz duas raízes simétricas de soma zero.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-09",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau incompleta",
  "subassunto": "Equação sem termo em x (b = 0) sem solução real",
  "dificuldade": 5,
  "raciocinio": "Isolar x² respeitando a troca de sinais ao mudar de lado e observar que x² negativo não tem raiz real.",
  "enunciado": "A equação incompleta 5x² + 12 = x² − 4 admite, no conjunto dos números reais, duas raízes simétricas, iguais a −2 e 2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine tentar montar um piso quadrado com área negativa: no mundo real, multiplicar qualquer número por ele mesmo nunca gera resultado negativo.\nFórmula: Na equação incompleta ax² + c = 0, isolamos x² = −c ÷ a. Só existem raízes reais quando −c ÷ a ≥ 0.\nPasso 1: Juntar os termos com x² à esquerda e os números à direita, trocando o sinal de quem muda de lado. 5x² − x² = −4 − 12.\nPasso 2: Simplificar os dois lados. 4x² = −16.\nPasso 3: Dividir por 4. x² = −16 ÷ 4 = −4.\nConclusão: Nenhum número real ao quadrado vale −4, logo não existe raiz real. As raízes −2 e 2 só aparecem para quem erra o sinal ao passar o 12 ou o −4 de lado e chega em 4x² = 16.\nRegra rápida: Depois de isolar x², olhe o sinal do outro lado: se for negativo, pare, pois não há raiz real.",
  "pegadinha": "Trocar o sinal de −4 ou esquecer de trocar o de +12 ao isolar x², obtendo x² = 4 em vez de x² = −4.",
  "conhecimento": "Na equação incompleta ax² + c = 0, se o isolamento resulta em x² < 0, o conjunto solução nos reais é vazio.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-10",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Soma e produto das raízes",
  "subassunto": "Soma dos inversos das raízes em equação fora de ordem",
  "dificuldade": 5,
  "raciocinio": "Organizar na forma reduzida, confirmar Δ > 0 e usar S ÷ P para achar 1/x₁ + 1/x₂ sem calcular as raízes.",
  "enunciado": "Na equação 2x² + 5 = 9x, cujas raízes reais são x₁ e x₂, o valor da soma dos inversos 1/x₁ + 1/x₂ é igual a 1,8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Somar os inversos de dois valores desconhecidos é como somar duas frações sem abrir o pacote de cada número: o atalho junta a soma em cima e o produto embaixo.\nFórmula: Em ax² + bx + c = 0, a soma é S = −b ÷ a, o produto é P = c ÷ a, e 1/x₁ + 1/x₂ = (x₁ + x₂) ÷ (x₁ × x₂) = S ÷ P.\nPasso 1: Colocar 2x² + 5 = 9x na forma reduzida. 2x² − 9x + 5 = 0 (a = 2, b = −9, c = 5).\nPasso 2: Conferir que as raízes são reais e não nulas. Δ = (−9)² − 4 × 2 × 5 = 41 > 0 e c = 5 ≠ 0.\nPasso 3: Achar soma e produto. S = −(−9) ÷ 2 = 9/2 e P = 5 ÷ 2 = 5/2.\nPasso 4: Dividir S por P. (9/2) ÷ (5/2) = 9/5 = 1,8.\nConclusão: A soma dos inversos resulta exatamente em 1,8, confirmando o enunciado.\nRegra rápida: Para 1/x₁ + 1/x₂, não precisa achar cada raiz: faça S ÷ P, que equivale a −b ÷ c.",
  "pegadinha": "Usar b = +9 sem passar 9x para o lado esquerdo, chegando ao resultado negativo −1,8.",
  "conhecimento": "A soma dos inversos das raízes não nulas de ax² + bx + c = 0 vale S ÷ P = −b ÷ c.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-11",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Montagem da equação do 2º grau",
  "subassunto": "Construção de equação com coeficientes inteiros a partir de raízes fracionárias",
  "dificuldade": 5,
  "raciocinio": "Calcular S e P das frações, montar x² − Sx + P = 0 sem esquecer o sinal negativo em S, e multiplicar pelo denominador.",
  "enunciado": "A equação do 2º grau com coeficientes inteiros que tem os números 2/3 e −1/2 como raízes pode ser escrita na forma reduzida 6x² + x − 2 = 0.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Montar a equação a partir das raízes é seguir uma receita de trás para frente: o cuidado está no sinal do termo do meio, que entra invertido.\nFórmula: Conhecendo a soma S = x₁ + x₂ e o produto P = x₁ × x₂, a equação fica x² − Sx + P = 0. Podemos multiplicar tudo pelo mesmo número para tirar frações.\nPasso 1: Somar as raízes 2/3 e −1/2. S = 2/3 − 1/2 = 4/6 − 3/6 = 1/6.\nPasso 2: Multiplicar as raízes. P = (2/3) × (−1/2) = −2/6 = −1/3.\nPasso 3: Montar x² − Sx + P = 0. x² − (1/6)x − 1/3 = 0.\nPasso 4: Multiplicar todos os termos por 6. 6x² − x − 2 = 0.\nConclusão: A equação correta é 6x² − x − 2 = 0, e não 6x² + x − 2 = 0. O sinal de + antes do x surge quando se esquece o sinal de menos da fórmula x² − Sx + P = 0.\nRegra rápida: Na hora de montar a equação pelas raízes, troque o sinal da soma e mantenha o sinal do produto.",
  "pegadinha": "Escrever x² + Sx + P = 0 em vez de x² − Sx + P = 0, invertendo o sinal do coeficiente b.",
  "conhecimento": "A equação do 2º grau de raízes conhecidas segue x² − Sx + P = 0, podendo ser multiplicada por constante não nula.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-04-12",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Problemas com equação do 2º grau",
  "subassunto": "Modelagem de repartição e interpretação da raiz positiva",
  "dificuldade": 5,
  "raciocinio": "Equacionar a diferença de cones por posto, resolver a equação do 2º grau e calcular 120 ÷ n ao final.",
  "enunciado": "Em uma operação rodoviária, 120 cones foram repartidos igualmente entre n postos de fiscalização. Se houvesse 2 postos a mais, cada posto receberia 3 cones a menos. Nessa situação, cada posto recebeu inicialmente 15 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Repartir 120 cones entre postos é como dividir uma pizza: se chegam 2 pessoas a mais, cada uma ganha menos fatias, e essa diferença monta a equação.\nFórmula: No início, cada posto recebe 120 ÷ n cones; com n + 2 postos, recebe 120 ÷ (n + 2). A equação final usa Δ = b² − 4ac e n = (−b ± √Δ) ÷ (2a).\nPasso 1: Escrever a diferença de 3 cones. 120 ÷ n − 120 ÷ (n + 2) = 3.\nPasso 2: Multiplicar tudo por n(n + 2). 120(n + 2) − 120n = 3n(n + 2), logo 3n² + 6n − 240 = 0.\nPasso 3: Dividir por 3. n² + 2n − 80 = 0.\nPasso 4: Achar n. Δ = 4 + 320 = 324 (√324 = 18); n₁ = (−2 + 18) ÷ 2 = 8 e n₂ = −10 (descartado).\nPasso 5: Achar os cones iniciais por posto. 120 ÷ 8 = 15 cones.\nConclusão: Com 8 postos são 15 cones cada e, com 10 postos, 12 cones (3 a menos), confirmando o enunciado.\nRegra rápida: Após achar a raiz positiva, confira se o item pede x ou uma conta feita com x.",
  "pegadinha": "Parar na raiz n = 8 e achar que o item errou ao dizer 15, ou confundir os 15 cones iniciais com os 12 da hipótese.",
  "conhecimento": "Problemas modelados por equação do 2º grau exigem descartar raízes incompatíveis com o contexto e retornar à grandeza pedida.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-01",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão diretamente proporcional com frações",
  "subassunto": "Redução ao mesmo denominador para repartição proporcional a três frações",
  "dificuldade": 5,
  "raciocinio": "Igualar os denominadores pelo MMC antes de somar os pesos, sem usar apenas os numeradores.",
  "enunciado": "Um lote de 138 cones de sinalização será distribuído entre três postos rodoviários em partes diretamente proporcionais a 1/2, 2/3 e 3/4. Nessa repartição, o posto correspondente à maior fração receberá exatamente 69 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Somar frações com denominadores diferentes é como juntar fatias de pizzas cortadas em tamanhos distintos; primeiro precisamos cortar tudo em fatias iguais.\nFórmula: Na divisão diretamente proporcional a frações, igualamos os denominadores pelo MMC e usamos a parte de cima como peso: k = Total ÷ soma dos pesos, e cada cota = peso × k.\nPasso 1: igualar os denominadores de 1/2, 2/3 e 3/4 usando o MMC de 2, 3 e 4, que é 12. Obtemos 6/12, 8/12 e 9/12.\nPasso 2: somar os pesos de cima e achar o valor de uma parte. 6 + 8 + 9 = 23; k = 138 ÷ 23 = 6 cones por peso.\nPasso 3: multiplicar o maior peso (9, referente a 3/4) por k. 9 × 6 = 54 cones.\nConclusão: O posto da maior fração recebe 54 cones, e não 69. O número 69 vem do erro de ignorar os denominadores e dividir 138 apenas pelos numeradores 1, 2 e 3 (138 ÷ 6 = 23; 3 × 23 = 69).\nRegra rápida: Frações diferentes na divisão proporcional exigem denominador comum antes de somar os pesos.",
  "pegadinha": "Usar apenas os numeradores 1, 2 e 3 como pesos leva exatamente a 69 cones.",
  "conhecimento": "Na divisão diretamente proporcional a frações, os pesos reais surgem após reduzir todas ao mesmo denominador.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-02",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão diretamente proporcional com frações",
  "subassunto": "Repartição com número inteiro e frações combinada com diferença entre cotas",
  "dificuldade": 5,
  "raciocinio": "Converter o inteiro para o mesmo denominador das frações, achar as três cotas e comparar a maior com a soma das demais.",
  "enunciado": "Um total de 390 horas de patrulhamento será repartido entre três equipes em partes diretamente proporcionais a 2, 3/4 e 1/2. Nesse caso, a equipe de maior cota receberá 90 horas a mais que a soma das horas atribuídas às outras duas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Dividir horas usando um número inteiro e frações é como medir ingredientes com xícara inteira, três quartos e meia xícara; tudo fica claro ao passar para a menor medida.\nFórmula: Transformamos todos os índices em frações de mesmo denominador pelo MMC e aplicamos k = Total ÷ soma dos pesos, sendo cada cota = peso × k (em horas).\nPasso 1: escrever 2, 3/4 e 1/2 com denominador 4. Ficam 8/4, 3/4 e 2/4, gerando pesos 8, 3 e 2.\nPasso 2: somar os pesos e calcular k. 8 + 3 + 2 = 13; k = 390 ÷ 13 = 30 horas por peso.\nPasso 3: achar a cota de cada equipe. Maior: 8 × 30 = 240 h; segunda: 3 × 30 = 90 h; menor: 2 × 30 = 60 h.\nPasso 4: comparar a maior cota com a soma das outras duas. 90 + 60 = 150 h; 240 − 150 = 90 h.\nConclusão: A maior cota realmente supera a soma das outras duas em exatamente 90 horas, confirmando a afirmação.\nRegra rápida: Converta inteiros para o mesmo denominador das frações e depois divida o total pela soma dos numeradores.",
  "pegadinha": "Tratar o inteiro 2 como peso 2 sem convertê-lo para 8/4 distorce completamente todas as cotas.",
  "conhecimento": "Um número inteiro deve ser escrito sobre o mesmo denominador das frações para manter a proporção correta.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-03",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão em duas partes inversamente proporcionais",
  "subassunto": "Troca de índices e diferença entre as duas cotas",
  "dificuldade": 5,
  "raciocinio": "Inverter os dois índices entre os participantes, achar cada cota e calcular a diferença entre elas.",
  "enunciado": "Uma remessa de 260 processos administrativos será distribuída entre Ana e Bruno em partes inversamente proporcionais às pendências de cada um, que são 5 e 8, respectivamente. Assim, Ana receberá 60 processos a mais que Bruno.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Dividir serviço de forma inversa às pendências é como distribuir caixas entre dois carregadores: quem já carrega mais peso recebe menos caixas novas.\nFórmula: Para duas partes inversamente proporcionais a a e b, trocamos os índices de lugar e dividimos diretamente proporcional a b e a. Assim, k = Total ÷ (a + b).\nPasso 1: trocar os índices 5 (Ana) e 8 (Bruno). Ana fica com peso 8 e Bruno fica com peso 5.\nPasso 2: somar os pesos e achar k. 8 + 5 = 13; k = 260 ÷ 13 = 20 processos por peso.\nPasso 3: calcular cada cota. Ana = 8 × 20 = 160 processos; Bruno = 5 × 20 = 100 processos.\nPasso 4: calcular a diferença entre as duas cotas. 160 − 100 = 60 processos.\nConclusão: Ana recebe 160 processos e Bruno recebe 100, ou seja, Ana fica com exatamente 60 processos a mais que Bruno.\nRegra rápida: Na divisão inversa entre apenas duas pessoas, inverta os dois índices e faça uma divisão direta comum.",
  "pegadinha": "Atribuir o maior peso a quem tem o maior índice (8) inverte quem recebe mais processos.",
  "conhecimento": "Em divisão inversamente proporcional a dois valores, a menor referência sempre recebe a maior parcela.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-04",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão em duas partes inversamente proporcionais",
  "subassunto": "Conversão de horas e minutos antes da divisão inversa",
  "dificuldade": 5,
  "raciocinio": "Converter 1 h 30 min para 90 minutos (nunca 1,3 h nem 130) antes de inverter os índices.",
  "enunciado": "Uma verba de R$ 22.100,00 será dividida entre dois postos em partes inversamente proporcionais aos seus tempos médios de atendimento: 1 h 30 min no posto A e 40 min no posto B. Nessa divisão, caberá ao posto B o valor de R$ 16.900,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Comparar 1 h 30 min com 40 min sem converter é como somar reais com centavos sem ajustar a vírgula; é preciso colocar ambos na mesma unidade de tempo.\nFórmula: Convertemos os tempos para minutos e, como a divisão é inversa entre dois postos, trocamos os valores de posição: k = Total ÷ (peso A + peso B).\nPasso 1: converter 1 h 30 min para minutos. 60 + 30 = 90 min (posto A), contra 40 min (posto B). Simplificando por 10, os índices são 9 e 4.\nPasso 2: trocar os índices por ser divisão inversa. Posto A fica com peso 4 e posto B fica com peso 9.\nPasso 3: somar os pesos e achar k. 4 + 9 = 13; k = 22.100 ÷ 13 = R$ 1.700,00 por peso.\nPasso 4: achar a parte do posto B. 9 × 1.700 = R$ 15.300,00.\nConclusão: O posto B recebe R$ 15.300,00, e não R$ 16.900,00. O erro de R$ 16.900,00 surge ao ler 1 h 30 min como 130 (ou 1,3 h), somando 13 + 4 = 17 e fazendo 13 × 1.300.\nRegra rápida: Converta horas em minutos (1 h = 60 min) antes de montar qualquer proporção.",
  "pegadinha": "Ler 1 h 30 min como 130 min (ou 1,3 h) leva exatamente a R$ 16.900,00 para o posto B.",
  "conhecimento": "Grandezas em unidades mistas precisam ser convertidas para a mesma unidade antes de calcular a divisão proporcional.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-05",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão simultaneamente proporcional",
  "subassunto": "Partes diretamente proporcionais a um critério e inversamente a outro com inteiros",
  "dificuldade": 5,
  "raciocinio": "Dividir cada índice direto pelo respectivo índice inverso, igualar denominadores e subtrair a menor cota da maior.",
  "enunciado": "Uma verba de R$ 33.000,00 será dividida entre três delegacias em partes diretamente proporcionais às extensões de seus trechos (30 km, 40 km e 50 km) e inversamente proporcionais às falhas registradas (2, 3 e 6, respectivamente). A maior parcela superará a menor em R$ 6.000,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Repartir verba por dois critérios é como premiar vendas descontando atrasos: o critério direto sobe a cota e o inverso reduz.\nFórmula: Na divisão simultânea, cada grupo recebe o peso (índice direto ÷ índice inverso). Igualamos denominadores e fazemos k = Total ÷ soma dos pesos.\nPasso 1: dividir extensão por falhas. Grupo 1: 30 ÷ 2 = 15; Grupo 2: 40 ÷ 3; Grupo 3: 50 ÷ 6 = 25/3.\nPasso 2: igualar o denominador para 3 e simplificar por 5. 45/3, 40/3 e 25/3 viram pesos 9, 8 e 5.\nPasso 3: somar os pesos e calcular k. 9 + 8 + 5 = 22; k = 33.000 ÷ 22 = R$ 1.500,00.\nPasso 4: achar maior e menor cota e subtrair. 9 × 1.500 = 13.500; 5 × 1.500 = 7.500; 13.500 − 7.500 = R$ 6.000,00.\nConclusão: A maior parcela supera a menor em exatamente R$ 6.000,00, confirmando a afirmação.\nRegra rápida: Em divisão simultânea, divida o índice direto pelo inverso e simplifique os pesos.",
  "pegadinha": "Supor que o maior trecho (50 km) garante a maior verba ignora o peso penalizador das 6 falhas.",
  "conhecimento": "Na divisão composta (direta e inversa), o peso final de cada parte resulta do quociente entre o índice direto e o inverso.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-06",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão simultaneamente proporcional",
  "subassunto": "Divisão direta por inteiros e inversa por frações",
  "dificuldade": 5,
  "raciocinio": "Dividir cada inteiro pela fração inversa correspondente (multiplicando pelo inverso dela), sem multiplicar direto pela fração.",
  "enunciado": "Ao repartir 209 relatórios entre três equipes em partes diretamente proporcionais a 2, 3 e 6 e, simultaneamente, inversamente proporcionais a 1/3, 3/5 e 3/4, nessa ordem, a segunda equipe receberá exatamente 54 relatórios.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando o segundo critério é inverso, ele atua como divisor; se esse divisor for uma fração menor que 1, dividir por ela faz a cota crescer em vez de encolher.\nFórmula: Na divisão simultânea, peso = índice direto ÷ índice inverso. Dividir por uma fração equivale a multiplicar pela fração invertida. Depois, k = Total ÷ soma dos pesos.\nPasso 1: calcular cada peso invertendo as frações. Equipe 1: 2 × 3/1 = 6; Equipe 2: 3 × 5/3 = 5; Equipe 3: 6 × 4/3 = 8.\nPasso 2: somar os pesos e achar k. 6 + 5 + 8 = 19; k = 209 ÷ 19 = 11 relatórios por peso.\nPasso 3: calcular a cota da segunda equipe. 5 × 11 = 55 relatórios.\nConclusão: A segunda equipe recebe 55 relatórios, e não 54. O valor 54 surge do descuido de multiplicar os índices pelas frações (2/3, 9/5 e 9/2, que dão pesos 20, 54 e 135).\nRegra rápida: Inversamente proporcional a uma fração significa multiplicar o valor direto pela fração virada de ponta-cabeça.",
  "pegadinha": "Multiplicar diretamente pelos valores fracionários em vez de dividir por eles produz o número enganoso 54.",
  "conhecimento": "Na divisão simultânea com frações na parte inversa, deve-se multiplicar cada índice direto pelo inverso da fração correspondente.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-07",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Trabalho conjunto e torneiras",
  "subassunto": "Três vazões simultâneas com sinais opostos e conversão em horas e minutos",
  "dificuldade": 5,
  "raciocinio": "Somar os inversos das duas bombas, subtrair o inverso do dreno, inverter o resultado e converter os décimos de hora em minutos.",
  "enunciado": "Um reservatório vazio dispõe de duas bombas, que o enchem isoladamente em 6 horas e 8 horas, e de um dreno, que o esvazia em 12 horas. Acionados os três simultaneamente, o reservatório ficará cheio em exatamente 4 horas e 48 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Encher um reservatório com duas bombas ligadas e um dreno aberto é como depositar água com dois baldes enquanto um furo no fundo deixa parte dela escorrer.\nFórmula: Somamos o que cada bomba enche em 1 hora e subtraímos o que o dreno retira: 1/T = 1/t1 + 1/t2 − 1/t3, onde T é o tempo total em horas.\nPasso 1: montar a fração preenchida por hora com MMC de 6, 8 e 12, que é 24. 1/6 + 1/8 − 1/12 = (4 + 3 − 2) ÷ 24 = 5/24 por hora.\nPasso 2: inverter a fração para achar o tempo total T em horas. T = 24 ÷ 5 = 4,8 horas.\nPasso 3: transformar a parte decimal (0,8 hora) em minutos multiplicando por 60. 0,8 × 60 = 48 minutos.\nConclusão: O reservatório enche em 4 horas e 48 minutos, exatamente como afirma o enunciado.\nRegra rápida: Em torneiras simultâneas, some as frações de quem enche, subtraia quem esvazia e inverta o resultado.",
  "pegadinha": "Confundir 4,8 horas com 4 horas e 80 minutos (ou 4 horas e 8 minutos) ou somar o dreno em vez de subtrair.",
  "conhecimento": "Vazões que enchem somam taxas positivas e vazões que esvaziam entram com sinal negativo na fórmula dos inversos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-08",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Trabalho conjunto e torneiras",
  "subassunto": "Três agentes trabalhando juntos e conversão de fração decimal de hora",
  "dificuldade": 5,
  "raciocinio": "Somar as três taxas por hora, inverter para achar 2,4 horas e converter 0,4 hora em 24 minutos (não 40).",
  "enunciado": "Três servidores conferem um lote de documentos em 4 horas, 10 horas e 15 horas, respectivamente, quando atuam sozinhos. Trabalhando juntos e mantendo seus ritmos constantes, os três concluirão a conferência desse lote em 2 horas e 40 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando três pessoas fazem o mesmo serviço juntas, cada uma conclui uma fatia em 1 hora; somamos essas fatias para descobrir quanto tempo leva para completar o todo.\nFórmula: Para três agentes trabalhando juntos, 1/T = 1/t1 + 1/t2 + 1/t3, onde t1, t2 e t3 são os tempos individuais em horas e T é o tempo conjunto em horas.\nPasso 1: somar o trabalho feito em 1 hora usando MMC de 4, 10 e 15, que é 60. 1/4 + 1/10 + 1/15 = (15 + 6 + 4) ÷ 60 = 25/60 = 5/12 por hora.\nPasso 2: inverter o resultado para achar o tempo total em horas. T = 12 ÷ 5 = 2,4 horas.\nPasso 3: converter 0,4 hora em minutos multiplicando por 60. 0,4 × 60 = 24 minutos.\nConclusão: O tempo real é 2 horas e 24 minutos, e não 2 horas e 40 minutos. O erro de 2 h 40 min acontece quando se lê 0,4 hora como 40 minutos sem multiplicar por 60.\nRegra rápida: Fração decimal de hora sempre se multiplica por 60 para virar minutos (0,4 h = 24 min, nunca 40 min).",
  "pegadinha": "Converter 2,4 horas direto para 2 h 40 min em vez de multiplicar 0,4 por 60 minutos.",
  "conhecimento": "No sistema sexagesimal de tempo, a parte decimal da hora deve ser multiplicada por 60 para obter os minutos exatos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-09",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Trabalho conjunto e torneiras",
  "subassunto": "Serviço executado em etapas (início individual seguido de trabalho conjunto)",
  "dificuldade": 5,
  "raciocinio": "Calcular a fração feita nas 2 horas iniciais, dividir o restante pela soma das taxas e somar as 2 horas ao tempo em dupla.",
  "enunciado": "Sozinho, Lucas revisa um arquivo de ocorrências em 12 horas, enquanto Marta realiza o mesmo serviço em 18 horas. Se Lucas trabalhar sozinho por 2 horas e, em seguida, Marta se juntar a ele até o término, toda a revisão será concluída em 8 horas contadas do início.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando uma pessoa adianta parte de uma limpeza sozinha e outra entra depois, primeiro descontamos o pedaço já limpo e só então calculamos o tempo em dupla para o que faltou.\nFórmula: Trabalho feito = taxa por hora × tempo. Em conjunto, a taxa é 1/t1 + 1/t2, e o tempo restante é fração restante ÷ taxa conjunta (em horas).\nPasso 1: calcular a fração feita por Lucas em 2 horas. 2 × 1/12 = 2/12 = 1/6 do serviço; faltam 1 − 1/6 = 5/6.\nPasso 2: somar as taxas por hora dos dois juntos usando MMC de 12 e 18, que é 36. 1/12 + 1/18 = (3 + 2) ÷ 36 = 5/36 por hora.\nPasso 3: dividir o que falta pela taxa conjunta. (5/6) ÷ (5/36) = (5/6) × (36/5) = 6 horas trabalhando juntos.\nPasso 4: somar as 2 horas iniciais às 6 horas em dupla. 2 + 6 = 8 horas no total.\nConclusão: Toda a revisão termina exatamente em 8 horas contadas do início, confirmando o item.\nRegra rápida: Em trabalho por etapas, subtraia a fração já pronta, calcule o tempo do resto e some o tempo inicial.",
  "pegadinha": "Parar nas 6 horas do trabalho em dupla e esquecer de somar as 2 horas iniciais trabalhadas por Lucas.",
  "conhecimento": "O método do tempo padrão permite descontar frações já concluídas antes de aplicar a taxa conjunta ao serviço remanescente.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-10",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Trabalho conjunto e torneiras",
  "subassunto": "Vazões opostas com reservatório parcialmente preenchido",
  "dificuldade": 5,
  "raciocinio": "Achar a taxa líquida (1/6 − 1/8 = 1/24) e aplicá-la sobre os 2/3 vazios do tanque, não sobre o 1/3 já cheio.",
  "enunciado": "Um reservatório encontra-se com um terço de sua capacidade preenchida. Uma bomba enche o reservatório vazio em 6 horas, e um dreno o esvazia completamente em 8 horas. Acionados juntos a partir desse nível, o reservatório ficará cheio em 8 horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Completar uma caixa-d'água que já tem um terço cheio enquanto um ralo drena água significa encher apenas os dois terços vazios usando o saldo líquido entre entrada e saída.\nFórmula: A taxa líquida por hora é 1/t1 − 1/t2 (t1 enche e t2 esvazia, em horas). O tempo necessário é igual à fração vazia dividida pela taxa líquida.\nPasso 1: achar a fração que entra por hora descontando o dreno (MMC de 6 e 8 é 24). 1/6 − 1/8 = (4 − 3) ÷ 24 = 1/24 do tanque por hora.\nPasso 2: calcular quanto falta encher. Se já há 1/3 cheio, falta 1 − 1/3 = 2/3 do tanque.\nPasso 3: dividir a fração vazia pela taxa líquida (ou multiplicar 2/3 pelo tempo cheio de 24 h). (2/3) ÷ (1/24) = (2/3) × 24 = 16 horas.\nConclusão: O reservatório leva 16 horas para completar, e não 8 horas. O número 8 sai do erro de multiplicar 24 horas pela fração já cheia (1/3 × 24 = 8) em vez da parte vazia.\nRegra rápida: Quando o tanque já tem água, aplique o tempo total sobre a fração que ainda está vazia.",
  "pegadinha": "Multiplicar o tempo de enchimento total (24 h) pela fração já cheia (1/3) gera 8 horas, valor que parece plausível.",
  "conhecimento": "Com volume inicial já presente, o tempo para completar o reservatório corresponde à razão entre a fração vazia e a vazão líquida.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-11",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Conceito de divisão proporcional",
  "subassunto": "Produto constante na divisão inversamente proporcional e equivalência aos inversos",
  "dificuldade": 5,
  "raciocinio": "Verificar que parte × índice = k é sempre constante na divisão inversa e equivale a dividir diretamente pelos inversos.",
  "enunciado": "Na repartição de uma grandeza positiva em partes inversamente proporcionais a números reais positivos distintos, o produto de cada parcela pelo respectivo índice de referência é sempre constante e equivale a dividir a grandeza em partes diretamente proporcionais aos inversos desses índices.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa gangorra em equilíbrio: quanto maior o peso em um lado, menor precisa ser a distância dele até o centro, de modo que peso × distância permanece sempre igual.\nRegra: Na divisão inversamente proporcional a índices positivos a, b e c, as parcelas x, y e z satisfazem x × a = y × b = z × c = k (produto constante). Dividir cada parcela pelo inverso do índice (x ÷ 1/a) gera exatamente esse mesmo produto x × a.\nConclusão: As duas formas descrevem a mesma relação matemática e valem sempre para quaisquer índices reais positivos, sejam inteiros ou frações, confirmando integralmente a afirmação.\nRegra rápida: Divisão inversa significa produto constante (parte × índice = k) e equivale à divisão direta pelos inversos.",
  "pegadinha": "A palavra “sempre” e a menção a “produto” levam muitos candidatos a suspeitar erroneamente de uma afirmação restritiva falsa.",
  "conhecimento": "Dividir em partes inversamente proporcionais a índices positivos é matematicamente idêntico a dividir em partes diretamente proporcionais aos seus inversos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-05-12",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Trabalho conjunto e torneiras",
  "subassunto": "Limitação do atalho produto dividido pela soma para dois tempos",
  "dificuldade": 5,
  "raciocinio": "Conferir que a soma dos inversos vale para qualquer número de agentes, mas o atalho produto ÷ soma vale apenas para dois tempos.",
  "enunciado": "Quando três agentes executam a mesma tarefa com ritmos constantes e tempos individuais distintos, o inverso do tempo conjunto equivale à soma dos inversos dos tempos individuais, podendo esse tempo conjunto ser calculado diretamente dividindo o produto dos três tempos pela soma deles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se três caixas de supermercado atendem a mesma fila juntos, somamos quantos clientes cada caixa atende por hora; um atalho criado para apenas dois caixas quebra ao tentar usá-lo com três.\nRegra: A fórmula geral 1/T = 1/t1 + 1/t2 + 1/t3 vale para qualquer quantidade de agentes. Já o atalho (produto ÷ soma) resulta da simplificação de 1/t1 + 1/t2 e só funciona para exatamente dois tempos.\nConclusão: A primeira parte está correta, mas a segunda falha ao estender o atalho para três agentes. Exemplo: com 2 h, 3 h e 6 h, a soma dos inversos dá 1 hora, enquanto (2 × 3 × 6) ÷ (2 + 3 + 6) dá 36 ÷ 11, mais de 3 horas.\nRegra rápida: Use produto ÷ soma somente para dois tempos; com três ou mais, some sempre os inversos.",
  "pegadinha": "A primeira metade é verdadeira e técnica, escondendo no final a generalização indevida do atalho de dois tempos para três.",
  "conhecimento": "O atalho produto dos tempos dividido pela soma dos tempos aplica-se exclusivamente a dois tempos, ainda que com sinais contrários.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-01",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Conceito de razão e alteração ao somar constante igual aos termos",
  "dificuldade": 5,
  "raciocinio": "Testar a soma de constante igual com um exemplo concreto da razão 3/5 e conferir se o quociente se mantém.",
  "enunciado": "Em um turno de fiscalização, a razão entre caminhões e automóveis abordados foi 3/5. Se, no turno seguinte, cada uma dessas duas quantidades aumentar em exatamente 10 unidades, a nova razão entre caminhões e automóveis permanecerá igual a 3/5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma jarra com 3 copos de suco e 5 de água. Jogar 10 copos de suco e 10 de água deixa a mistura mais forte, pois soma partes iguais ao que era desigual.\nFórmula: Razão é A ÷ B, e duas razões são iguais quando A × D = B × C. Serve para testar se a fração nova equivale à antiga.\nPasso 1: escolher um caso com razão 3/5, como 30 caminhões e 50 automóveis (30 ÷ 50 = 3/5).\nPasso 2: somar 10 em cada quantidade. Caminhões = 30 + 10 = 40; automóveis = 50 + 10 = 60.\nPasso 3: simplificar a nova razão. 40 ÷ 60 = 2/3, diferente de 3/5.\nConclusão: A razão mudou para 2/3, logo o enunciado está equivocado. O erro comum é confundir somar um valor igual com multiplicar pelo mesmo fator.\nRegra rápida: Somar o mesmo número positivo aos dois termos sempre muda a razão quando ela não é 1.",
  "pegadinha": "Induzir o candidato a achar que somar o mesmo valor aos dois termos mantém a proporção intacta.",
  "conhecimento": "Uma razão A/B diferente de 1 só se preserva ao multiplicar ou dividir ambos os termos pelo mesmo fator não nulo, nunca ao somar a mesma constante positiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-02",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Propriedade fundamental da proporção com expressões algébricas",
  "dificuldade": 5,
  "raciocinio": "Montar (x + 8) ÷ (2x − 4) = 5 ÷ 6, multiplicar em cruz usando distributiva e somar os valores dos dois setores.",
  "enunciado": "Dois setores têm, respectivamente, (x + 8) e (2x − 4) processos pendentes, em uma razão de 5 para 6, nessa ordem. Nessas condições, os dois setores somam exatamente 55 processos pendentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma balança de dois pratos com caixas de peso desconhecido x e pesos soltos. Multiplicar em cruz nivela tudo na mesma linha e revela quanto pesa cada caixa.\nFórmula: Na proporção A ÷ B = C ÷ D, vale A × D = B × C, em que A e B seguem a ordem do texto. Serve para transformar a igualdade de frações em equação simples.\nPasso 1: montar a proporção na ordem dada. (x + 8) ÷ (2x − 4) = 5 ÷ 6.\nPasso 2: multiplicar em cruz com distributiva. 6 × (x + 8) = 5 × (2x − 4), logo 6x + 48 = 10x − 20.\nPasso 3: isolar x. 48 + 20 = 10x − 6x, logo 68 = 4x e x = 68 ÷ 4 = 17.\nPasso 4: substituir x em cada setor e somar. Primeiro = 17 + 8 = 25; segundo = 2 × 17 − 4 = 30; total = 25 + 30 = 55.\nConclusão: A soma real é 55 processos, confirmando exatamente o que foi afirmado.\nRegra rápida: Multiplique em cruz distribuindo o fator por toda a soma ou subtração, e sempre cheque o que a questão pediu no fim.",
  "pegadinha": "Esquecer de aplicar a distributiva ao multiplicar em cruz ou parar no valor de x = 17 sem somar os dois setores.",
  "conhecimento": "Pela propriedade fundamental das proporções, o produto dos extremos é igual ao produto dos meios, mantendo-se a ordem dos termos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-03",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Cálculo de uma parte a partir da outra parte conhecida e comparação ponderada",
  "dificuldade": 5,
  "raciocinio": "Usar 84 como a parte correspondente ao peso 7 (não como total), achar os 60 autos graves e comparar os totais de pontos.",
  "enunciado": "Em uma fiscalização, a razão entre autos graves e leves lavrados foi de 5 para 7, nessa ordem, sendo 84 o total de autos leves. Se cada auto grave equivale a 5 pontos e cada leve a 3 pontos, a soma de pontos dos autos leves superou a dos graves.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas pilhas de moedas, uma de R$ 5 e outra de R$ 3. Mesmo com menos moedas na pilha de R$ 5, ela pode somar mais dinheiro no total.\nFórmula: Na proporção G ÷ L = 5 ÷ 7, G é a quantidade de autos graves e L a de leves. Serve para achar uma parte usando a outra parte conhecida.\nPasso 1: substituir L = 84 na razão, respeitando a ordem. G ÷ 84 = 5 ÷ 7.\nPasso 2: multiplicar em cruz para achar G. 7 × G = 5 × 84 = 420, logo G = 420 ÷ 7 = 60 autos graves.\nPasso 3: calcular os pontos de cada grupo. Graves = 60 × 5 = 300 pontos; leves = 84 × 3 = 252 pontos.\nConclusão: Os autos graves somaram 300 pontos e superaram os 252 dos leves, contradizendo o texto. O descuido comum é somar 5 + 7 = 12 e dividir 84 por 12, tratando 84 como o total em vez de só os leves.\nRegra rápida: Antes de somar as partes da razão, confirme se o número dado no enunciado é o total ou apenas uma das partes.",
  "pegadinha": "Tratar o número 84 como total geral e dividir por 5 + 7 = 12, achando 35 autos graves (175 pontos) em vez de 60 (300 pontos).",
  "conhecimento": "Quando o enunciado fornece o valor de uma das partes da razão, iguala-se esse valor ao termo correspondente na proporção, e não à soma dos termos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-04",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Conversão de razão parte/total em razão parte/parte e cálculo do total",
  "dificuldade": 5,
  "raciocinio": "Achar que os irregulares correspondem a 3/8 do total, descobrir 1 parte = 15 e confirmar razão 3/5 e total 120.",
  "enunciado": "Em uma blitz, 45 veículos estavam irregulares e os demais regulares, sendo de 5/8 a razão entre regulares e o total abordado. Nesse caso, a razão entre irregulares e regulares foi de 3/5, e o total de veículos abordados foi de 120.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma barra de chocolate com 8 quadradinhos iguais. Se 5 são de chocolate ao leite, os outros 3 só podem ser amargos, dando 3 amargos para cada 5 ao leite.\nFórmula: Razão parte/total = parte ÷ total; a outra parte é o complemento (total − parte). Serve para achar cada fatia e comparar uma parte com a outra.\nPasso 1: achar a fração dos irregulares sobre o total. 8 − 5 = 3 partes de 8, ou seja, 3/8 do total.\nPasso 2: achar quanto vale 1 parte (k). Como 3 partes equivalem a 45 veículos, 1 parte = 45 ÷ 3 = 15 veículos.\nPasso 3: calcular regulares e o total. Regulares = 5 × 15 = 75; total = 8 × 15 = 120 veículos.\nPasso 4: montar a razão entre irregulares e regulares. 45 ÷ 75 = 3/5.\nConclusão: A razão é 3/5 e o total é 120, confirmando integralmente a afirmação.\nRegra rápida: Se uma parte vale a/b do total, a outra vale (b − a)/b, e a razão entre elas é (b − a)/a.",
  "pegadinha": "Usar os 45 veículos irregulares diretamente sobre 5/8 ou inverter a ordem para 5/3 ao montar a razão entre irregulares e regulares.",
  "conhecimento": "A razão entre uma parte e o todo define a fração complementar da outra parte e permite obter diretamente a razão parte/parte e o total.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-05",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Alteração da razão após acréscimo em uma única parte",
  "dificuldade": 5,
  "raciocinio": "Montar 4k ÷ (3k + 18) = 2 ÷ 3 para achar k = 6 e somar os 18 utilitários novos ao total inicial de 42.",
  "enunciado": "Em um pátio, a razão entre caminhonetes e utilitários era de 4 para 3, nessa ordem. Com a entrada de 18 novos utilitários, sem mudança nas caminhonetes, a razão passou a 2 para 3. Nessas condições, o pátio passou a abrigar 42 veículos ao todo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma caixa com 4 canetas azuis para cada 3 pretas. Se você só acrescenta canetas pretas, a proporção muda e o total final precisa incluir as canetas novas.\nFórmula: Escrevemos C = 4k e U = 3k, em que k é o tamanho de cada parte, e montamos C ÷ (U + 18) = 2 ÷ 3. Serve para ligar a situação antiga à nova.\nPasso 1: substituir C e U na nova razão. 4k ÷ (3k + 18) = 2 ÷ 3.\nPasso 2: multiplicar em cruz. 3 × 4k = 2 × (3k + 18), logo 12k = 6k + 36, 6k = 36 e k = 6.\nPasso 3: achar as quantidades iniciais. Caminhonetes = 4 × 6 = 24; utilitários antes = 3 × 6 = 18.\nPasso 4: somar os 18 utilitários que entraram. Utilitários depois = 18 + 18 = 36; total final = 24 + 36 = 60.\nConclusão: O total final é 60, e não 42. O número 42 vem do descuido de somar 24 + 18 e esquecer os 18 novos utilitários.\nRegra rápida: Quando entram itens novos, confira se o enunciado pede o total inicial ou o total após o acréscimo.",
  "pegadinha": "Apresentar 42 (o total inicial antes da entrada dos 18 utilitários) como se fosse o total final do pátio.",
  "conhecimento": "Ao acrescentar elementos a apenas uma das partes de uma razão, resolve-se a nova proporção pela constante k e atualiza-se o total com o acréscimo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-06",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Alteração da razão por transferência entre duas partes com total constante",
  "dificuldade": 5,
  "raciocinio": "Subtrair 12 de Alfa e somar 12 em Beta na proporção (5k − 12) ÷ (3k + 12) = 7 ÷ 9 para achar k = 8 e total 8k = 64.",
  "enunciado": "A razão entre os efetivos dos postos Alfa e Beta era de 5 para 3, nessa ordem. Após a transferência de 12 agentes de Alfa para Beta, sem outras alterações, a razão entre os efetivos de Alfa e Beta passou a 7 para 9. Assim, os dois postos somam exatamente 64 agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em tirar 12 moedas do bolso esquerdo e pôr no bolso direito. A quantia total não muda, mas um bolso perde 12 e o outro ganha 12 ao mesmo tempo.\nFórmula: Com Alfa = 5k e Beta = 3k, a transferência gera (5k − 12) ÷ (3k + 12) = 7 ÷ 9. Serve para achar o valor de cada parte k quando há troca entre grupos.\nPasso 1: multiplicar em cruz. 9 × (5k − 12) = 7 × (3k + 12), logo 45k − 108 = 21k + 84.\nPasso 2: juntar termos com k e números. 45k − 21k = 84 + 108, logo 24k = 192 e k = 192 ÷ 24 = 8.\nPasso 3: achar os efetivos iniciais e a soma. Alfa = 5 × 8 = 40; Beta = 3 × 8 = 24; total = 40 + 24 = 64.\nPasso 4: conferir depois da troca. (40 − 12) ÷ (24 + 12) = 28 ÷ 36 = 7/9.\nConclusão: A soma dos dois efetivos é exatamente 64 agentes, confirmando a afirmação.\nRegra rápida: Em transferência entre dois grupos, subtraia o valor de quem envia e some o mesmo valor em quem recebe.",
  "pegadinha": "Alterar apenas um dos termos da razão na transferência, esquecendo que a saída de um grupo é entrada no outro.",
  "conhecimento": "Em transferências internas entre dois grupos, a soma total permanece constante enquanto um termo diminui e o outro aumenta na mesma quantidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-07",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Aplicação de razão sobre subconjunto restante após exclusão de parcela do total",
  "dificuldade": 5,
  "raciocinio": "Descontar os 34 veículos fora da carga dos 210, dividir 176 por 11 partes (k = 16) e achar a diferença (7 − 4) × 16 = 48.",
  "enunciado": "Em uma operação com 210 veículos abordados, 34 não pertenciam ao transporte de carga, e os demais dividiam-se entre carga seca e tanque na razão de 7 para 4, nessa ordem. Nessas condições, o número de veículos de carga seca superou o de tanque em exatamente 48 unidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na conta de um lanche em que uma pessoa paga separado o próprio item e duas amigas dividem o resto. Primeiro você desconta a parte avulsa, só depois divide o que sobrou.\nFórmula: Restante = total − excluídos; cada parte k = restante ÷ (a + b), onde a e b são os termos da razão. Serve para aplicar a proporção apenas ao grupo certo.\nPasso 1: descontar os veículos que não são de carga. 210 − 34 = 176 veículos.\nPasso 2: dividir o restante pela soma das partes da razão (7 + 4 = 11). k = 176 ÷ 11 = 16.\nPasso 3: calcular cada tipo. Carga seca = 7 × 16 = 112; tanque = 4 × 16 = 64.\nPasso 4: achar a diferença entre os dois. 112 − 64 = 48 unidades.\nConclusão: A diferença é de 48 veículos, exatamente como afirma o enunciado.\nRegra rápida: Sempre retire do total o grupo que está fora da razão antes de dividir pela soma das partes.",
  "pegadinha": "Aplicar a razão 7 para 4 diretamente sobre o total de 210 sem antes subtrair os 34 veículos excluídos.",
  "conhecimento": "Quando uma razão refere-se apenas ao restante de um conjunto, deve-se subtrair previamente a parcela excluída antes de dividir pela soma das partes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-08",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Proporção múltipla diretamente proporcional com condição de diferença e ordem da citação",
  "dificuldade": 5,
  "raciocinio": "Montar A/3 = B/5 = C/8 = k, usar C − A = 5k = 45 para achar k = 9 e calcular B = 5 × 9 = 45.",
  "enunciado": "As unidades A, B e C receberam cones em quantidades diretamente proporcionais a 3, 5 e 8, nessa ordem. Se a unidade C recebeu 45 cones a mais que a unidade A, então a unidade B recebeu exatamente 75 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em três tábuas medindo 3, 5 e 8 palmos. Se você sabe quantos centímetros a maior supera a menor, divide essa diferença pela diferença de palmos para achar o tamanho de 1 palmo.\nFórmula: Na proporção A ÷ 3 = B ÷ 5 = C ÷ 8 = k, cada letra vale seu peso vezes k. Serve para ligar qualquer diferença entre partes ao valor de k.\nPasso 1: escrever a diferença entre C e A em função de k. C − A = 8k − 3k = 5k.\nPasso 2: igualar a 45 e achar k. 5k = 45, logo k = 45 ÷ 5 = 9.\nPasso 3: calcular os cones da unidade B. B = 5 × 9 = 45 cones.\nConclusão: A unidade B recebeu 45 cones, e não 75. O número 75 surge do descuido de dividir 45 por 3 (usando C − B = 3k ou o peso 3 de A), achando k = 15 e fazendo 5 × 15 = 75.\nRegra rápida: Respeite a ordem dos nomes e divida a diferença dada exatamente pela diferença dos pesos correspondentes.",
  "pegadinha": "Dividir 45 por 3 (diferença entre C e B ou peso de A) em vez de 5 (diferença entre 8 e 3), obtendo k = 15 e B = 75.",
  "conhecimento": "Em proporções múltiplas A/a = B/b = C/c = k, a diferença entre dois termos equivale ao produto de k pela diferença de seus respectivos pesos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-09",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Proporção múltipla diretamente proporcional com soma parcial dada",
  "dificuldade": 5,
  "raciocinio": "Dividir 390 pela soma apenas dos pesos de Alfa e Gama (4 + 9 = 13) para achar k = 30, depois calcular Beta (210) e o total (600).",
  "enunciado": "As abordagens feitas pelas equipes Alfa, Beta e Gama foram proporcionais a 4, 7 e 9, respectivamente. Se Alfa e Gama somaram 390 abordagens, então a equipe Beta realizou 210 abordagens e o total das três equipes foi de 600.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em três amigos que compraram 4, 7 e 9 rifas iguais. Se você sabe quanto pagaram juntos o primeiro e o terceiro, divide esse valor pelas 13 rifas deles para descobrir o preço de cada rifa.\nFórmula: Alfa ÷ 4 = Beta ÷ 7 = Gama ÷ 9 = k, onde k é o valor de uma parte. Serve para achar k usando a soma apenas das partes informadas.\nPasso 1: somar as partes de Alfa e Gama. 4k + 9k = 13k.\nPasso 2: igualar a 390 e achar k. 13k = 390, logo k = 390 ÷ 13 = 30.\nPasso 3: calcular Beta. Beta = 7 × 30 = 210 abordagens.\nPasso 4: calcular o total das três equipes. (4 + 7 + 9) × 30 = 20 × 30 = 600 abordagens.\nConclusão: Beta fez 210 abordagens e o total foi 600, confirmando os dois valores do enunciado.\nRegra rápida: Divida uma soma parcial apenas pela soma dos pesos das partes que entraram nessa soma, nunca pelo total de pesos.",
  "pegadinha": "Dividir 390 pela soma dos três pesos (20) em vez de somar apenas os pesos de Alfa e Gama (4 + 9 = 13).",
  "conhecimento": "Na proporção múltipla, a constante k é obtida dividindo a soma de quaisquer parcelas pela soma dos respectivos coeficientes proporcionais.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-06-10",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Retirada de elementos de uma parte para atingir nova razão-alvo",
  "dificuldade": 5,
  "raciocinio": "Achar 100 cones e 40 cavaletes no início, calcular que devem restar 60 cones para a razão 3/2 e subtrair 100 − 60 = 40 retirados.",
  "enunciado": "Um depósito guarda 140 itens entre cones e cavaletes, na razão de 5 para 2, nessa ordem. Sem alterar a quantidade de cavaletes, para que a razão entre cones e cavaletes passe a 3 para 2, deverão ser retirados exatamente 60 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma estante com 5 livros de capa azul para cada 2 de capa verde. Para reduzir os azuis até ficar 3 para 2 sem mexer nos verdes, você acha quantos devem ficar e subtrai do que havia.\nFórmula: Primeiro, k = total ÷ (5 + 2) acha as quantidades iniciais; depois, cones finais ÷ cavaletes = 3 ÷ 2 acha quantos cones restam. Serve para ligar o antes e o depois mantendo os cavaletes fixos.\nPasso 1: achar a situação inicial. k = 140 ÷ 7 = 20; cones = 5 × 20 = 100; cavaletes = 2 × 20 = 40.\nPasso 2: calcular quantos cones devem ficar para a razão ser 3/2 com 40 cavaletes. Cones finais ÷ 40 = 3 ÷ 2, logo cones finais = (40 × 3) ÷ 2 = 60.\nPasso 3: calcular quantos cones saem. Retirados = 100 − 60 = 40 cones.\nConclusão: Devem sair 40 cones, e não 60. O erro comum é responder 60, que é a quantidade que fica no depósito, esquecendo a subtração final.\nRegra rápida: Quando a questão pedir quantos itens retirar ou acrescentar, faça a diferença entre a quantidade final e a inicial.",
  "pegadinha": "Trocar o número de cones retirados (40) pelo número de cones que permanecem no depósito (60).",
  "conhecimento": "Para atingir uma nova razão alterando apenas uma das partes, calcula-se a nova quantidade proporcional à parte fixa e determina-se a diferença em relação à quantidade inicial.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-01",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas diretamente proporcionais",
  "subassunto": "Razão constante versus crescimento simultâneo",
  "dificuldade": 5,
  "raciocinio": "Verificar se o aumento simultâneo garante por si só razão constante entre valores correspondentes.",
  "enunciado": "Duas grandezas positivas são diretamente proporcionais somente quando a razão entre seus valores correspondentes permanece constante, de modo que o mero aumento simultâneo de ambas não assegura proporcionalidade direta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine comprar maçãs por quilo na feira: se você dobra o peso, o valor dobra. Já numa corrida com taxa fixa de partida mais valor por quilômetro, a distância e o preço sobem juntos, mas dobrar a distância não dobra a conta.\nRegra: Duas grandezas positivas A e B são diretamente proporcionais apenas quando a divisão A ÷ B resulta sempre no mesmo número (razão constante). Crescer juntas ocorre em muitas relações que não mantêm essa razão.\nConclusão: A afirmação coincide com a definição matemática: apenas subir junto não garante proporcionalidade direta, sendo indispensável a razão constante.\nRegra rápida: Para ser diretamente proporcional, dobrar uma grandeza precisa dobrar a outra, mantendo A ÷ B constante.",
  "pegadinha": "Desconfiar da palavra “somente” ou achar que duas grandezas que crescem juntas são sempre diretamente proporcionais.",
  "conhecimento": "Grandezas diretamente proporcionais exigem razão constante entre pares correspondentes, não apenas variação no mesmo sentido.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-02",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas inversamente proporcionais",
  "subassunto": "Soma constante versus produto constante",
  "dificuldade": 5,
  "raciocinio": "Testar se dobrar o volume consumido reduz o volume restante à metade.",
  "enunciado": "Em um reservatório com capacidade fixa de 100 litros, totalmente cheio, o volume de combustível já consumido e o volume ainda restante constituem grandezas inversamente proporcionais, pois o aumento de uma acarreta a diminuição da outra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa pizza de 8 fatias: quanto mais fatias você come, menos fatias sobram na caixa. Se você dobra o que come de 2 para 4 fatias, o que sobra cai de 6 para 4, e não para a metade de 6 (que seria 3).\nRegra: Duas grandezas são inversamente proporcionais quando o produto entre elas permanece constante (dobrar uma reduz a outra à metade). No reservatório de 100 litros, o que fica fixo é a soma: consumido + restante = 100. Com 20 L consumidos restam 80 L (20 × 80 = 1.600); dobrando para 40 L restam 60 L (40 × 60 = 2.400).\nConclusão: O volume consumido e o restante não são inversamente proporcionais. O erro do enunciado nasce de confundir “uma sobe e a outra desce” com proporcionalidade inversa.\nRegra rápida: Na proporção inversa o produto é constante; quando a soma é fixa, as grandezas não são inversamente proporcionais.",
  "pegadinha": "Aceitar o motivo verdadeiro no fim da frase (“uma aumenta e a outra diminui”) como suficiente para proporcionalidade inversa.",
  "conhecimento": "Grandezas inversamente proporcionais mantêm produto constante; quando a soma é constante, não há proporcionalidade inversa.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-03",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples direta",
  "subassunto": "Conversão de horas e minutos na proporção direta",
  "dificuldade": 5,
  "raciocinio": "Converter ambos os tempos para minutos antes de montar a regra de três direta.",
  "enunciado": "Em um posto de fiscalização, uma equipe lavra 24 autos de infração em 1 h 20 min. Mantido o mesmo ritmo constante, em 3 h 20 min essa equipe lavrará exatamente 64 autos de infração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa torneira enchendo garrafas sempre no mesmo ritmo: quanto mais minutos ela fica aberta, mais garrafas se enchem na mesma proporção. Antes de comparar tempos com horas e minutos, é preciso colocar tudo em minutos.\nFórmula: A1 ÷ T1 = A2 ÷ T2, em que A é o total de autos (unidade) e T é o tempo (em minutos). Serve porque, em ritmo constante, autos e tempo são diretamente proporcionais.\nPasso 1: converter os tempos para minutos. 1 h 20 min = 60 + 20 = 80 min; 3 h 20 min = 3 × 60 + 20 = 200 min.\nPasso 2: montar a proporção direta e multiplicar cruzado. 24 ÷ 80 = x ÷ 200 → 80 × x = 24 × 200 → 80 × x = 4.800.\nPasso 3: isolar x dividindo por 80. x = 4.800 ÷ 80 = 60 autos.\nConclusão: A equipe lavrará 60 autos, e não 64. O número 64 surge do erro de escrever 1 h 20 min como 1,2 e 3 h 20 min como 3,2 (24 × 3,2 ÷ 1,2 = 64), ignorando que a hora tem 60 minutos.\nRegra rápida: Nunca troque horas e minutos por vírgula direto; converta tudo para minutos antes da regra de três.",
  "pegadinha": "Escrever 1 h 20 min como 1,2 h e 3 h 20 min como 3,2 h, o que produz exatamente o valor falso 64.",
  "conhecimento": "Tempos em horas e minutos devem ser convertidos para a mesma unidade (1 h = 60 min) antes da regra de três.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-04",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples direta",
  "subassunto": "Grandeza constante e cálculo de acréscimo",
  "dificuldade": 5,
  "raciocinio": "Ignorar o prazo fixo de 15 dias, calcular o novo total de viaturas e subtrair as 16 iniciais.",
  "enunciado": "Um estoque de 2.400 litros de combustível abastece 16 viaturas por 15 dias, em consumo diário igual e constante. Elevando-se o estoque para 6.000 litros, para manter os mesmos 15 dias no idêntico padrão de consumo, poderão operar 24 viaturas a mais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Num acampamento de duração fixa, aumentar o estoque de marmitas permite atender mais pessoas na mesma proporção. Como os 15 dias não mudam, o prazo não entra no cálculo.\nFórmula: C1 ÷ V1 = C2 ÷ V2, onde C é o combustível (litros) e V é o número de viaturas. Combustível e viaturas são diretamente proporcionais com prazo e consumo diário fixos.\nPasso 1: montar a proporção direta, mantendo os 15 dias fora da conta. 2.400 ÷ 16 = 6.000 ÷ x.\nPasso 2: multiplicar cruzado. 2.400 × x = 16 × 6.000 → 2.400 × x = 96.000.\nPasso 3: isolar x. x = 96.000 ÷ 2.400 = 40 viaturas no total.\nPasso 4: subtrair a frota inicial para obter o acréscimo. 40 − 16 = 24 viaturas a mais.\nConclusão: Com 6.000 litros operam 40 viaturas ao todo, ou seja, 24 a mais do que antes, confirmando o item.\nRegra rápida: Grandeza constante não entra na regra de três, e “a mais” pede a diferença no último passo.",
  "pegadinha": "Parar no total de 40 viaturas e achar que 24 está errado por esquecer a expressão “a mais”.",
  "conhecimento": "Grandeza mantida constante não interfere na proporção simples, e o pedido “a mais” exige subtrair o efetivo original.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-05",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples direta",
  "subassunto": "Amostra proporcional e complemento",
  "dificuldade": 5,
  "raciocinio": "Obter primeiro o número de caminhões sem falha no lote inicial antes de aplicar a proporção à amostra.",
  "enunciado": "Em uma operação de fiscalização, entre 450 caminhões vistoriados, 135 apresentaram falha no sistema de freios. Mantida a mesma proporção em uma amostra de 60 caminhões, o número esperado de veículos sem essa falha será igual a 18.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um pote grande com balas de dois sabores: se você pega um punhado menor na mesma proporção, a fração de cada sabor se repete. Para achar o sabor que falta, é preciso usar o complemento do total, não o outro grupo.\nFórmula: R1 ÷ T1 = R2 ÷ T2, em que R é o número de caminhões sem falha (regulares) e T é o total vistoriado. Como a proporção se mantém, parte e todo são diretamente proporcionais.\nPasso 1: calcular quantos caminhões não tinham falha no grupo inicial. 450 − 135 = 315 caminhões regulares.\nPasso 2: montar a proporção direta com a nova amostra de 60 caminhões. 315 ÷ 450 = x ÷ 60.\nPasso 3: multiplicar cruzado e dividir. 450 × x = 315 × 60 = 18.900 → x = 18.900 ÷ 450 = 42 caminhões.\nConclusão: O esperado sem falha é 42, não 18. O número 18 é o de caminhões COM falha (135 × 60 ÷ 450 = 18), erro de quem esqueceu de pegar o complemento.\nRegra rápida: Antes de armar a regra de três, confira se o enunciado pede o grupo citado ou o que sobra dele.",
  "pegadinha": "Aplicar a proporção diretamente sobre os 135 caminhões com falha e aceitar 18 como se fosse o total sem falha.",
  "conhecimento": "Em amostras proporcionais, a regra de três deve usar o complemento do total quando o item pergunta sobre o grupo oposto.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-06",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas inversamente proporcionais",
  "subassunto": "Sequências inversamente proporcionais com duas incógnitas",
  "dificuldade": 5,
  "raciocinio": "Determinar o produto constante pelo par completo e achar x e y antes de somá-los.",
  "enunciado": "Considere que a sequência numérica (18, x, 45) seja inversamente proporcional à sequência (20, 24, y), nessa ordem. Nessas condições, a soma x + y é igual a 23.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa conta fixa de restaurante dividida entre amigos: quanto mais pessoas racham a despesa, menor a parte de cada um, mas o número de pessoas multiplicado pelo valor individual dá sempre o mesmo total.\nFórmula: A × B = k, em que A e B são os termos correspondentes das sequências (números puros) e k é a constante de proporcionalidade. Serve porque, em sequências inversamente proporcionais, o produto de cada par é igual.\nPasso 1: achar a constante k com o par completo (18 e 20). k = 18 × 20 = 360.\nPasso 2: calcular x usando o segundo par. x × 24 = 360 → x = 360 ÷ 24 = 15.\nPasso 3: calcular y usando o terceiro par. 45 × y = 360 → y = 360 ÷ 45 = 8.\nPasso 4: somar os dois valores achados. x + y = 15 + 8 = 23.\nConclusão: A soma x + y vale exatamente 23, confirmando a afirmação.\nRegra rápida: Em sequências inversamente proporcionais, multiplique o par completo e use esse produto igual em todos os outros pares.",
  "pegadinha": "Montar divisão constante em vez de produto constante entre termos correspondentes das duas sequências.",
  "conhecimento": "Duas sequências são inversamente proporcionais quando o produto de cada par de termos na mesma posição é constante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-07",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas diretamente proporcionais",
  "subassunto": "Sequências diretamente proporcionais versus diferença constante",
  "dificuldade": 5,
  "raciocinio": "Usar a razão constante 12 ÷ 18 = 2 ÷ 3 para calcular x e y, evitando somar ou subtrair uma diferença fixa.",
  "enunciado": "Sabendo-se que os números da sequência (12, x, 24) são diretamente proporcionais aos da sequência (18, 27, y), respectivamente, conclui-se que a soma x + y é igual a 51.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa receita de bolo ampliada: se a farinha dobra, o açúcar também dobra, mantendo a divisão entre eles sempre igual. Você nunca soma um valor fixo aos ingredientes; você mantém a mesma razão.\nFórmula: A ÷ B = k, onde A e B são termos correspondentes das sequências e k é a razão constante. Essa igualdade vale sempre que duas sequências são diretamente proporcionais.\nPasso 1: achar a razão constante com o par completo (12 e 18). 12 ÷ 18 = 2 ÷ 3 (simplificando por 6).\nPasso 2: calcular x no segundo par. x ÷ 27 = 2 ÷ 3 → 3 × x = 54 → x = 54 ÷ 3 = 18.\nPasso 3: calcular y no terceiro par. 24 ÷ y = 2 ÷ 3 → 2 × y = 72 → y = 72 ÷ 2 = 36.\nPasso 4: somar x e y. 18 + 36 = 54.\nConclusão: A soma correta é 54, e não 51. O valor 51 vem do erro de manter a diferença fixa de 6 entre os termos (27 − 6 = 21 e 24 + 6 = 30; 21 + 30 = 51) em vez da razão constante.\nRegra rápida: Em sequências diretamente proporcionais, o que se mantém igual é a divisão entre os pares, nunca a diferença.",
  "pegadinha": "Usar a diferença fixa 18 − 12 = 6 para obter x = 21 e y = 30, chegando exatamente ao valor falso 51.",
  "conhecimento": "Em sequências diretamente proporcionais, a razão entre termos correspondentes é constante, e não a diferença entre eles.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-08",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples inversa",
  "subassunto": "Mudança de prazo no meio do serviço e reforço de equipe",
  "dificuldade": 5,
  "raciocinio": "Descontar os 5 dias já trabalhados, calcular os agentes necessários para o saldo em 10 dias e subtrair os 12 iniciais.",
  "enunciado": "Doze agentes concluem um inventário em 20 dias. Após 5 dias no ritmo previsto, exigiu-se finalizar o trabalho restante em apenas 10 dias. Mantido o ritmo individual, será preciso incorporar exatamente 6 agentes a mais à equipe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine pintar um muro grande: depois de cinco dias trabalhando, uma parte já está pronta. Para acelerar o que falta e terminar em menos dias, é preciso chamar mais pintores considerando apenas o serviço restante.\nFórmula: N1 × D1 = N2 × D2, onde N é o número de agentes e D é o prazo em dias para o serviço restante. Como mais agentes terminam em menos dias, a proporção é inversa (produto constante).\nPasso 1: calcular quantos dias faltariam para a equipe original. 20 − 5 = 15 dias restantes para 12 agentes.\nPasso 2: igualar o produto para o novo prazo de 10 dias. 12 × 15 = x × 10 → 180 = 10 × x.\nPasso 3: isolar o total necessário de agentes. x = 180 ÷ 10 = 18 agentes.\nPasso 4: descontar os 12 agentes que já estão na equipe. 18 − 12 = 6 agentes a mais.\nConclusão: São necessários 18 agentes no total, ou seja, 6 agentes a mais, exatamente o que o enunciado afirma.\nRegra rápida: Quando o prazo muda no meio da tarefa, desconte os dias já trabalhados antes de montar a regra de três inversa.",
  "pegadinha": "Esquecer de descontar os 5 dias já trabalhados ou parar no total de 18 agentes sem subtrair os 12 iniciais.",
  "conhecimento": "Na alteração de prazo durante a execução de um serviço, a regra de três inversa aplica-se somente ao tempo restante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-09",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples inversa",
  "subassunto": "Rendimento de combustível e consumo no mesmo trajeto",
  "dificuldade": 5,
  "raciocinio": "Usar o produto constante rendimento × litros para a distância fixa, evitando reduzir o consumo na mesma fração do aumento.",
  "enunciado": "Para cumprir determinado percurso, uma viatura com rendimento constante de 12 km/L consome 48 litros de combustível. Outra viatura com rendimento constante de 16 km/L, percorrendo o mesmo trajeto, consumirá exatamente 32 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine atravessar uma sala dando passadas maiores: quanto mais longa a passada, menos passos você dá, mas o comprimento da passada multiplicado pelo número de passos dá sempre a mesma distância.\nFórmula: R1 × L1 = R2 × L2, onde R é o rendimento (em km/L) e L é o consumo (em litros). Serve porque, num trajeto fixo, rendimento maior exige menos combustível na proporção inversa.\nPasso 1: calcular a distância fixa do percurso pelo produto inicial. 12 × 48 = 576 km.\nPasso 2: igualar o produto para a segunda viatura. 16 × x = 576.\nPasso 3: dividir para encontrar o consumo. x = 576 ÷ 16 = 36 litros.\nConclusão: A segunda viatura consumirá 36 litros, e não 32. O número 32 nasce da armadilha de notar que 16 é um terço maior que 12 e descontar um terço de 48 (48 − 16 = 32), esquecendo que a proporção inversa usa o produto constante.\nRegra rápida: Na proporção inversa, aumentar uma grandeza em 1/3 não reduz a outra em 1/3; calcule sempre pelo produto constante.",
  "pegadinha": "Notar que 16 é 1/3 maior que 12 e descontar 1/3 de 48 litros, achando 32 em vez de aplicar o produto constante.",
  "conhecimento": "Para distância fixa, rendimento (km/L) e consumo (L) são inversamente proporcionais, mantendo constante o produto entre eles.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-10",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples direta",
  "subassunto": "Velocidade e distância com tempo constante",
  "dificuldade": 5,
  "raciocinio": "Reconhecer que, com tempo fixo, velocidade e distância são diretamente proporcionais e depois calcular a diferença.",
  "enunciado": "Em certo intervalo de tempo, uma viatura a velocidade constante de 75 km/h percorre 30 km. Mantido exatamente o mesmo tempo de deslocamento, outra viatura a velocidade constante de 105 km/h percorrerá 12 km a mais do que a primeira.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine dois corredores largando juntos e parando no mesmo apito: quem corre mais rápido percorre uma distância maior na mesma proporção. Velocidade só é inversamente proporcional ao tempo; com tempo fixo, ela é diretamente proporcional à distância.\nFórmula: V1 ÷ D1 = V2 ÷ D2, onde V é a velocidade (em km/h) e D é a distância (em km). Serve porque, mantendo o tempo constante, velocidade e distância crescem na mesma razão.\nPasso 1: montar a proporção direta entre velocidade e distância. 75 ÷ 30 = 105 ÷ x.\nPasso 2: multiplicar cruzado. 75 × x = 30 × 105 → 75 × x = 3.150.\nPasso 3: dividir por 75 para achar a distância da segunda viatura. x = 3.150 ÷ 75 = 42 km.\nPasso 4: subtrair a distância da primeira para achar o excedente. 42 − 30 = 12 km a mais.\nConclusão: A segunda viatura percorre 42 km, isto é, 12 km a mais do que a primeira, confirmando o item.\nRegra rápida: Não decore “velocidade é sempre inversa”; com tempo fixo, velocidade e distância são diretamente proporcionais.",
  "pegadinha": "Associar automaticamente a palavra “velocidade” à proporção inversa ou esquecer de subtrair os 30 km iniciais.",
  "conhecimento": "Com tempo de deslocamento constante, velocidade média e distância percorrida são grandezas diretamente proporcionais.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-11",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas proporcionais",
  "subassunto": "Transitividade entre proporcionalidade direta e inversa",
  "dificuldade": 5,
  "raciocinio": "Testar o efeito de dobrar C sobre B e, em seguida, sobre A para verificar se A × C permanece constante.",
  "enunciado": "Se três grandezas positivas A, B e C são tais que A é diretamente proporcional a B e B é inversamente proporcional a C, então A e C são necessariamente inversamente proporcionais, mantendo constante o produto A × C.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine que o pagamento A dobra quando o número de viagens B dobra (direta), e o número de viagens B cai pela metade quando a capacidade C do caminhão dobra (inversa). Logo, ao dobrar a capacidade C, tanto B quanto A caem pela metade.\nRegra: Se A é diretamente proporcional a B, temos A ÷ B = k1 (constante). Se B é inversamente proporcional a C, temos B × C = k2 (constante). Como A acompanha exatamente o sentido de B, dobrar C reduz B à metade e, por consequência, reduz A à metade, mantendo fixo o produto A × C = k1 × k2.\nConclusão: As grandezas positivas A e C variam sempre na razão inversa uma da outra, com produto A × C constante, o que confirma integralmente o item.\nRegra rápida: Direta com inversa resulta em inversa; só inversa com inversa volta a ser direta.",
  "pegadinha": "Desconfiar da palavra “necessariamente” ou confundir a composição de direta com inversa com o caso de duas inversas.",
  "conhecimento": "A composição de uma relação diretamente proporcional com uma inversamente proporcional produz proporcionalidade inversa.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-07-12",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples direta",
  "subassunto": "Conversão de comprimento e desconto de estoque inicial",
  "dificuldade": 5,
  "raciocinio": "Converter 1,2 km para 1.200 m, achar o consumo total por regra de três direta e descontar os 14 litros em estoque.",
  "enunciado": "Para demarcar 360 metros de faixa viária, uma equipe consome 15 litros de tinta. Mantida essa proporção, para demarcar 1,2 km de faixa, dispondo já de 14 litros em estoque, a equipe precisará adquirir exatamente 50 litros adicionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em comprar tecido para cortinas maiores sabendo quanto gasta numa pequena: primeiro você iguala a unidade de medida, calcula o total necessário e depois desconta o que já está no armário.\nFórmula: M1 ÷ L1 = M2 ÷ L2, onde M é o comprimento (em metros) e L é a tinta (em litros). Comprimento e tinta são diretamente proporcionais.\nPasso 1: converter quilômetros para metros. 1,2 km × 1.000 = 1.200 m.\nPasso 2: montar a proporção direta. 360 ÷ 15 = 1.200 ÷ x → 360 × x = 15 × 1.200 = 18.000.\nPasso 3: dividir para achar o total necessário. x = 18.000 ÷ 360 = 50 litros.\nPasso 4: descontar os 14 litros em estoque. 50 − 14 = 36 litros adicionais.\nConclusão: Faltam 36 litros, e não 50. O número 50 é o total da faixa, erro de quem esquece de subtrair o estoque existente.\nRegra rápida: Com estoque inicial, iguale as unidades, calcule o total e subtraia o que já há disponível.",
  "pegadinha": "Encontrar o consumo total de 50 litros na regra de três e marcar certo sem descontar os 14 litros em estoque.",
  "conhecimento": "Antes da regra de três, convertem-se comprimentos para a mesma unidade e, ao final, abate-se o estoque já disponível.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-01",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Serviço constante e diferença entre efetivo total e acréscimo",
  "dificuldade": 5,
  "raciocinio": "Igualar o esforço total (agentes × horas/dia × dias) e subtrair a equipe inicial para achar o acréscimo.",
  "enunciado": "Em um posto rodoviário, 12 agentes, em jornadas de 6 horas diárias, concluem a triagem de um lote de autos em 15 dias. Mantido o ritmo individual, concluir o mesmo lote em 9 dias, trabalhando 8 horas por dia, exige acrescentar exatamente 15 agentes à equipe inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa mudança com um monte fixo de caixas. Diminuir os dias exige mais carregadores, mas aumentar as horas por dia alivia a equipe.\nFórmula: E = A × h × d, onde E é o esforço total (horas-agente), A são os agentes, h são as horas por dia e d são os dias. Serve porque o lote de autos é o mesmo nos dois casos.\nPasso 1: calcular o esforço total inicial. 12 × 6 × 15 = 1.080 horas-agente.\nPasso 2: calcular quantas horas cada agente faz no novo prazo. 8 × 9 = 72 horas.\nPasso 3: dividir o esforço total pelas horas de cada agente. 1.080 ÷ 72 = 15 agentes no total.\nPasso 4: subtrair a equipe inicial para achar o acréscimo. 15 − 12 = 3 agentes adicionais.\nConclusão: Serão acrescentados 3 agentes, e não 15. O número 15 vem do descuido de responder o total da nova equipe em vez da diferença.\nRegra rápida: Com o serviço fixo, iguale (agentes × horas/dia × dias) e confira se o item pede o total ou o acréscimo.",
  "pegadinha": "Apresentar o tamanho total da nova equipe (15) como se fosse o número de agentes a acrescentar (3).",
  "conhecimento": "Em serviço constante, o produto das grandezas inversas (efetivo × jornada × dias) se conserva, exigindo atenção ao que o comando pede.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-02",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cálculo da jornada diária com conversão de horas decimais em minutos",
  "dificuldade": 5,
  "raciocinio": "Achar a jornada em horas decimais pela proporção composta e multiplicar a parte decimal por 60 minutos.",
  "enunciado": "Se 6 técnicos, atuando 4 horas por dia durante 10 dias, revisam 300 laudos, então, mantida a mesma produtividade individual, 8 técnicos deverão cumprir jornada de exatamente 7 horas e 30 minutos por dia para revisar 450 laudos em 6 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine lavar pratos depois de um almoço. Mais pratos exigem mais trabalho total; mais gente ajudando reduz a carga de cada um, e menos dias obriga a trabalhar mais horas por dia.\nFórmula: P ÷ (T × h × d) = r, onde P são os laudos, T os técnicos, h as horas/dia, d os dias e r o ritmo (laudos por hora-técnico). Serve porque o ritmo individual é constante.\nPasso 1: achar o esforço inicial. 6 × 4 × 10 = 240 horas-técnico para 300 laudos.\nPasso 2: achar o ritmo por hora-técnico. 300 ÷ 240 = 1,25 laudo por hora.\nPasso 3: achar o esforço para 450 laudos. 450 ÷ 1,25 = 360 horas-técnico.\nPasso 4: dividir pelos técnicos e dias novos. 360 ÷ (8 × 6) = 360 ÷ 48 = 7,5 horas por dia.\nPasso 5: converter a parte decimal em minutos. 0,5 × 60 = 30 minutos, dando 7 h 30 min.\nConclusão: A jornada necessária é exatamente 7 horas e 30 minutos por dia, confirmando a afirmação.\nRegra rápida: Divida o serviço pelo esforço (pessoas × horas/dia × dias) e multiplique a parte decimal da hora por 60.",
  "pegadinha": "Confundir 7,5 horas com 7 horas e 50 minutos ou errar o sentido inverso de técnicos e dias em relação à jornada.",
  "conhecimento": "A jornada diária é diretamente proporcional à produção e inversamente proporcional ao número de técnicos e de dias, convertendo-se 0,5 h em 30 min.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-03",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Produto constante com grandeza desconhecida em termos relativos",
  "dificuldade": 5,
  "raciocinio": "Usar uma letra para a grandeza omitida e igualar o total de caracteres (páginas × linhas × caracteres).",
  "enunciado": "Um manual ocupa 24 páginas quando formatado com certo número de linhas por página e 80 caracteres por linha. Mantido o mesmo texto, se o número de linhas por página dobrar e cada linha passar a comportar 60 caracteres, o documento passará a ocupar exatamente 9 páginas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em dividir um volume fixo de sorvete em potes. Dobrar a altura do pote reduz a quantidade de potes, mas estreitar o pote aumenta a quantidade necessária.\nFórmula: T = P × L × C, onde T é o total de caracteres, P as páginas, L as linhas por página e C os caracteres por linha. Serve porque o texto não muda.\nPasso 1: calcular o total inicial de caracteres. T = 24 × L × 80 = 1.920 × L.\nPasso 2: montar o total novo com 2 × L linhas e 60 caracteres. T = P × 2 × L × 60 = 120 × L × P.\nPasso 3: igualar os totais e cancelar L. 120 × P = 1.920.\nPasso 4: dividir para achar P. P = 1.920 ÷ 120 = 16 páginas.\nConclusão: O manual ocupará 16 páginas, e não 9. O valor 9 surge do erro de tratar caracteres por linha como grandeza direta (12 × 60 ÷ 80 = 9), quando na verdade menos caracteres por linha gera mais páginas.\nRegra rápida: Em um mesmo texto, o produto (páginas × linhas/página × caracteres/linha) é sempre constante.",
  "pegadinha": "Tratar a redução de caracteres por linha como se diminuísse o número de páginas, obtendo 9 em vez de 16.",
  "conhecimento": "Quando o total do texto é fixo, tanto linhas por página quanto caracteres por linha são inversamente proporcionais ao número de páginas.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-04",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Mudança de equipe, jornada e carga no meio da execução",
  "dificuldade": 5,
  "raciocinio": "Descontar os autos já analisados nos 4 primeiros dias, somar os 80 novos e calcular os dias restantes com a nova equipe.",
  "enunciado": "Dez agentes, trabalhando 6 horas diárias, analisam 600 autos em 12 dias. Após 4 dias, dois agentes saem, a jornada sobe para 8 horas diárias e são acrescidos 80 autos ao saldo restante. Mantido o ritmo individual, o trabalho total levará exatamente 13 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine pintar um muro em duas fases. Primeiro você calcula o trecho já pintado, soma um trecho extra e descobre quantos dias a nova equipe leva no restante.\nFórmula: E = A × h × d (horas-agente = agentes × horas/dia × dias). Serve porque o tempo gasto por auto continua o mesmo nas duas fases.\nPasso 1: achar o tempo por auto. 10 × 6 × 12 = 720 horas-agente para 600 autos; logo, 720 ÷ 600 = 1,2 hora-agente por auto.\nPasso 2: calcular o que foi feito em 4 dias. Como 4 é um terço de 12, fizeram 600 ÷ 3 = 200 autos.\nPasso 3: atualizar o saldo restante. (600 − 200) + 80 = 480 autos.\nPasso 4: achar o esforço para o restante. 480 × 1,2 = 576 horas-agente.\nPasso 5: dividir pela nova produção diária (8 × 8 = 64 horas-agente/dia). 576 ÷ 64 = 9 dias.\nPasso 6: somar as duas fases. 4 + 9 = 13 dias.\nConclusão: O trabalho total levará exatamente 13 dias, confirmando a afirmação.\nRegra rápida: Quando a equipe muda no meio, calcule o saldo restante e lembre de somar os dias já trabalhados.",
  "pegadinha": "Esquecer de somar os 4 dias iniciais (achando 9) ou aplicar a nova equipe sobre o total de 680 autos sem descontar os 200 já feitos.",
  "conhecimento": "Em problemas de duas etapas com mudança de efetivo, jornada e carga, aplica-se a regra de três composta ao saldo restante e soma-se o prazo decorrido.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-05",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cinco grandezas com produção bidimensional (extensão e largura)",
  "dificuldade": 5,
  "raciocinio": "Tratar a área recapeada (extensão × largura) como produção total e relacioná-la com máquinas, horas/dia e dias.",
  "enunciado": "Seis máquinas, operando 8 horas por dia durante 10 dias, recapeiam 4 km de uma pista com 6 m de largura. Mantido o mesmo rendimento, 8 máquinas iguais, operando 6 horas diárias, recapeiam 6 km de pista com 8 m de largura em exatamente 15 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em cobrir um chão com tapetes. Se a pista fica mais comprida e mais larga, a área cresce pelos dois lados, exigindo muito mais serviço.\nFórmula: A ÷ (M × h × d) = r, onde A é a área (extensão × largura), M as máquinas, h as horas/dia, d os dias e r o rendimento. Serve porque o serviço depende da área total.\nPasso 1: converter e achar a área inicial (4 km = 4.000 m). 4.000 × 6 = 24.000 m².\nPasso 2: achar o rendimento por hora-máquina. Esforço = 6 × 8 × 10 = 480; 24.000 ÷ 480 = 50 m²/h.\nPasso 3: converter e achar a nova área (6 km = 6.000 m). 6.000 × 8 = 48.000 m².\nPasso 4: achar o esforço novo e dividir pela capacidade diária (8 × 6 = 48 h/dia). 48.000 ÷ 50 = 960; 960 ÷ 48 = 20 dias.\nConclusão: O recapeamento levará 20 dias, não 15. O valor 15 vem do descuido de olhar só a extensão (10 × 6 ÷ 4 = 15) e esquecer o aumento da largura de 6 m para 8 m.\nRegra rápida: Em obras de pista ou terreno, inclua comprimento e largura como duas grandezas ligadas à produção.",
  "pegadinha": "Cancelar máquinas com horas por dia (6 × 8 = 8 × 6) e aplicar apenas a razão da extensão (6 ÷ 4), esquecendo a largura.",
  "conhecimento": "Quando o serviço envolve duas dimensões (extensão e largura), ambas são diretamente proporcionais ao tempo necessário para a execução.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-06",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Variações proporcionais simultâneas sem valores numéricos iniciais",
  "dificuldade": 5,
  "raciocinio": "Multiplicar o fator da produção pelo inverso dos fatores de jornada e de prazo em dias.",
  "enunciado": "Mantida a produtividade individual, para dobrar a quantidade de veículos fiscalizados em uma operação, reduzindo-se à metade a jornada diária e à terça parte o número de dias disponíveis, será necessário multiplicar por doze o efetivo inicial de agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine fazer marmitas para uma festa. Dobrar os pedidos enquanto cada cozinheiro trabalha metade do turno e tem só um terço dos dias obriga a multiplicar muito a equipe.\nFórmula: A = V ÷ (r × h × d), com A agentes, V veículos, h horas/dia, d dias e r ritmo fixo. Serve porque V é direta com A, enquanto h e d são inversas.\nPasso 1: aplicar o dobro de veículos (direta). O efetivo multiplica por 2.\nPasso 2: aplicar a metade da jornada diária (inversa: menos horas por dia exige o dobro de gente). Multiplica por 2.\nPasso 3: aplicar a terça parte dos dias (inversa: um terço do prazo exige o triplo de gente). Multiplica por 3.\nPasso 4: multiplicar os três fatores. 2 × 2 × 3 = 12 vezes o efetivo inicial.\nConclusão: Será necessário multiplicar por doze o efetivo inicial, confirmando o enunciado.\nRegra rápida: Sem valores absolutos, multiplique os fatores de variação e inverta toda grandeza de tempo reduzida.",
  "pegadinha": "Somar os fatores (2 + 2 + 3 = 7) ou deixar de inverter a redução do prazo e da jornada, achando que 12 é alto demais.",
  "conhecimento": "Na regra de três composta sem dados numéricos, o fator resultante sobre o efetivo é o produto dos fatores diretos pelos inversos dos fatores inversos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-07",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cinco grandezas com variação de velocidade ou rendimento dos equipamentos",
  "dificuldade": 5,
  "raciocinio": "Incluir a velocidade dobrada como grandeza inversamente proporcional aos dias junto com máquinas e horas diárias.",
  "enunciado": "Em uma unidade administrativa, 6 impressoras antigas, operando 6 horas diárias durante 12 dias, emitem 4.320 guias. Quatro impressoras novas, cada uma com o dobro da velocidade das antigas, operando 8 horas por dia, emitirão 5.760 guias em exatamente 16 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em cortar grama com máquinas que têm o dobro da potência. Cada máquina nova equivale a duas antigas trabalhando ao mesmo tempo.\nFórmula: G = I × v × h × d × r, com G guias, I impressoras, v velocidade relativa, h horas/dia, d dias e r produção base por hora. Serve porque a velocidade multiplica o rendimento de cada máquina.\nPasso 1: achar a taxa de 1 impressora antiga. Esforço = 6 × 6 × 12 = 432 horas; 4.320 ÷ 432 = 10 guias por hora.\nPasso 2: dobrar a taxa para 1 impressora nova. 10 × 2 = 20 guias por hora.\nPasso 3: achar a produção diária das 4 novas em 8 horas. 4 × 8 × 20 = 640 guias por dia.\nPasso 4: dividir o lote novo pela produção diária. 5.760 ÷ 640 = 9 dias.\nConclusão: Serão gastos 9 dias, não 16. O erro 16 nasce de tratar horas por dia como grandeza direta (usando 8 ÷ 6 em vez de 6 ÷ 8 na proporção).\nRegra rápida: Converta a velocidade maior em produção por hora e confira se mais horas por dia reduzem os dias.",
  "pegadinha": "Inverter a relação das horas diárias com os dias (multiplicar por 8 ÷ 6 em vez de 6 ÷ 8), chegando a 16 dias no lugar de 9.",
  "conhecimento": "A velocidade de cada equipamento entra como quinta grandeza, inversamente proporcional ao prazo necessário para cumprir a mesma produção.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-08",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Compensação entre grandezas diretas e inversas e independência dos valores iniciais",
  "dificuldade": 5,
  "raciocinio": "Verificar se o produto dos fatores diretos e inversos que atuam sobre o efetivo resulta exatamente em 1.",
  "enunciado": "Em uma rotina com rendimento individual constante, se o volume de processos a analisar dobrar, o prazo em dias cair à metade e a jornada diária quadruplicar, o efetivo de servidores necessário para concluir a tarefa independe das quantidades iniciais e permanecerá inalterado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine encher uma caixa d'água. Dobrar o volume e cortar os dias à metade exige 4 vezes mais trabalho diário, mas quadruplicar as horas por dia compensa esse aumento.\nFórmula: S = P ÷ (r × d × h), onde S são os servidores, P os processos, d os dias, h a jornada diária e r o ritmo fixo. Serve porque P é direta com S, enquanto d e h são inversas.\nPasso 1: dobrar os processos (direta). O efetivo multiplica por 2.\nPasso 2: cortar os dias à metade (inversa: metade do prazo exige o dobro de gente). Multiplica por 2.\nPasso 3: quadruplicar a jornada diária (inversa: jornada 4 vezes maior divide o efetivo por 4). Divide por 4.\nPasso 4: combinar os fatores. 2 × 2 ÷ 4 = 4 ÷ 4 = 1, logo o efetivo não muda.\nConclusão: Como o fator final é 1, o efetivo permanece igual independentemente dos números iniciais, confirmando o enunciado.\nRegra rápida: Quando o produto dos fatores diretos e inversos resulta em 1, a grandeza procurada fica inalterada.",
  "pegadinha": "Tratar a redução do prazo como fator 0,5 em vez de 2, concluindo erroneamente que o efetivo cairia para um quarto.",
  "conhecimento": "Na regra de três composta, variações simultâneas em sentidos opostos podem se cancelar totalmente, mantendo a incógnita inalterada para quaisquer dados iniciais.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-09",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cálculo da produção com conversão de horas e minutos",
  "dificuldade": 5,
  "raciocinio": "Converter 2 h 30 min para 2,5 horas (nunca 2,3) antes de calcular o esforço total e as abordagens.",
  "enunciado": "Quatro equipes de fiscalização, atuando 2 horas por dia durante 15 dias, realizam 600 abordagens. Mantido o mesmo ritmo individual, 6 equipes atuando 2 horas e 30 minutos por dia durante 9 dias realizarão exatamente 621 abordagens.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em contar horas de um turno no relógio. Como 1 hora tem 60 minutos, 30 minutos valem metade de uma hora (0,5), e nunca 0,30 como se fosse dinheiro em reais e centavos.\nFórmula: A = E × h × d × r, onde A são as abordagens, E as equipes, h as horas por dia, d os dias e r o ritmo (abordagens por hora-equipe). Serve porque todas as grandezas de tempo e equipe aumentam diretamente a produção.\nPasso 1: achar o ritmo por hora-equipe na situação inicial. Esforço = 4 × 2 × 15 = 120 horas-equipe; 600 ÷ 120 = 5 abordagens por hora-equipe.\nPasso 2: converter 2 horas e 30 minutos para horas decimais. 30 ÷ 60 = 0,5, logo 2 h 30 min = 2,5 horas.\nPasso 3: calcular o novo esforço total. 6 × 2,5 × 9 = 135 horas-equipe.\nPasso 4: multiplicar pelo ritmo individual. 135 × 5 = 675 abordagens.\nConclusão: As equipes realizarão 675 abordagens, não 621. O valor 621 vem do descuido de escrever 2 h 30 min como 2,3 horas na conta (6 × 2,3 × 9 × 5 = 621).\nRegra rápida: Sempre divida os minutos por 60 antes de multiplicar na regra de três composta.",
  "pegadinha": "Converter 2 horas e 30 minutos como 2,3 horas no sistema decimal em vez de 2,5 horas, obtendo 621 em vez de 675.",
  "conhecimento": "Antes de multiplicar grandezas de tempo na regra de três composta, é obrigatório converter minutos em fração de hora dividindo por 60.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-08-10",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cálculo de autonomia máxima em dias com quatro grandezas",
  "dificuldade": 5,
  "raciocinio": "Relacionar os dias diretamente ao estoque de combustível e inversamente ao número de viaturas e à distância diária.",
  "enunciado": "Cinco viaturas idênticas, rodando 120 km diários cada uma durante 6 dias, consomem juntas 450 litros de combustível. Mantido o mesmo rendimento por quilômetro, 8 dessas viaturas rodando 150 km diários cada uma terão autonomia para operar por, no máximo, 8 dias com 1.200 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em levar um galão de água numa trilha. Quanto mais caminhantes e quanto mais água cada um bebe por dia, menos dias o galão dura; se o galão for maior, dura mais dias.\nFórmula: d = (L × r) ÷ (V × k), onde d são os dias, L o combustível (litros), r o rendimento (km por litro), V as viaturas e k os km diários de cada uma. Serve porque o combustível total limita a quilometragem total da frota.\nPasso 1: achar a distância total inicial. 5 × 120 × 6 = 3.600 km.\nPasso 2: calcular o rendimento por litro. 3.600 ÷ 450 = 8 km por litro.\nPasso 3: achar a autonomia total de 1.200 litros. 1.200 × 8 = 9.600 km.\nPasso 4: achar quanto a nova frota roda por dia. 8 × 150 = 1.200 km por dia.\nPasso 5: dividir a autonomia total pela distância diária. 9.600 ÷ 1.200 = 8 dias.\nConclusão: O estoque de 1.200 litros sustenta exatamente 8 dias de operação, portanto permite operar por no máximo 8 dias, confirmando o enunciado.\nRegra rápida: Transforme combustível em distância total e divida pela quilometragem diária de toda a frota.",
  "pegadinha": "Desconfiar da expressão “no máximo” achando que denuncia erro, ou errar a relação inversa da quilometragem diária.",
  "conhecimento": "A autonomia em dias é diretamente proporcional ao volume disponível de combustível e inversamente proporcional ao número de veículos e à distância diária percorrida.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-01",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Definição de porcentagem e frações",
  "subassunto": "Equivalência fração-porcentagem e fração do restante",
  "dificuldade": 5,
  "raciocinio": "Converter 1/8 e 1/5 em fatores sobre o que resta, sem somar as taxas diretamente.",
  "enunciado": "Em uma operação de fiscalização, 1/8 dos 480 veículos abordados apresentava irregularidade documental e, dentre os regulares, 1/5 recebeu orientação preventiva; logo, exatamente 70% do total abordado foi liberado sem autuação nem orientação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em fatiar um bolo: primeiro sai uma fatia do todo e depois corta-se um pedaço só do que sobrou na bandeja.\nFórmula: Porcentagem = (Parte ÷ Total) × 100. Com taxas sobre o que resta, multiplicamos o que permanece: F = (1 − i₁) × (1 − i₂), com i₁ e i₂ em decimal. Serve porque a orientação recai só nos regulares.\nPasso 1: achar os irregulares (1/8 = 12,5%). 480 ÷ 8 = 60 veículos.\nPasso 2: achar os regulares. 480 − 60 = 420 veículos.\nPasso 3: achar 1/5 (20%) dos regulares. 420 ÷ 5 = 84 veículos.\nPasso 4: achar os liberados sem nada. 420 − 84 = 336 veículos.\nPasso 5: dividir pelo total. 336 ÷ 480 = 0,70 = 70%.\nConclusão: Exatamente 70% foram liberados, confirmando a afirmação. Somar 12,5% + 20% daria o erro de 67,5%.\nRegra rápida: Em retiradas sobre o restante, multiplique o que fica: 7/8 × 4/5 = 7/10 = 70%.",
  "pegadinha": "Somar 12,5% + 20% = 32,5% sobre o total e achar que sobraram 67,5%, marcando o item como errado.",
  "conhecimento": "A fração 1/8 equivale a 12,5% e 1/5 a 20%; quando a segunda fração incide sobre o restante, multiplicam-se os fatores remanescentes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-02",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Taxa unitária e fator de capitalização",
  "subassunto": "Conversão de taxa percentual decimal para taxa unitária",
  "dificuldade": 5,
  "raciocinio": "Dividir 4,5 por 100 para obter 0,045 (fator 1,045) antes de aplicar os reajustes sucessivos.",
  "enunciado": "Um equipamento de radiocomunicação cujo preço inicial era de R$ 2.000,00 sofreu acréscimo de 4,5% no primeiro reajuste e novo acréscimo de 10% sobre o valor atualizado, passando a custar R$ 3.190,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa etiqueta de preço: 4,5% significa R$ 4,50 a mais a cada R$ 100,00, e não R$ 45,00 a cada R$ 100,00.\nFórmula: Valor final = V₀ × (1 + i₁) × (1 + i₂), em que V₀ é o preço inicial em reais e i₁, i₂ são as taxas unitárias (taxa dividida por 100). Serve para aplicar aumentos em sequência.\nPasso 1: achar a taxa unitária de 4,5%. 4,5 ÷ 100 = 0,045; fator = 1 + 0,045 = 1,045.\nPasso 2: aplicar o primeiro aumento. 2.000 × 1,045 = R$ 2.090,00.\nPasso 3: achar o fator de 10%. 10 ÷ 100 = 0,10; fator = 1 + 0,10 = 1,10.\nPasso 4: aplicar o segundo aumento. 2.090 × 1,10 = R$ 2.299,00.\nConclusão: O preço correto é R$ 2.299,00, bem abaixo de R$ 3.190,00. O valor errado surge ao trocar 4,5% por 0,45 (45%), fazendo 2.000 × 1,45 × 1,10 = 3.190.\nRegra rápida: Taxa abaixo de 10% sempre ganha um zero depois da vírgula no fator: 4,5% vira 1,045.",
  "pegadinha": "Escrever a taxa unitária de 4,5% como 0,45 (fator 1,45), o que representa aumento de 45% e gera R$ 3.190,00.",
  "conhecimento": "A taxa unitária resulta da divisão da porcentagem por 100, de modo que 4,5% corresponde a 0,045 e fator de capitalização 1,045.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-03",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Fator de capitalização",
  "subassunto": "Acréscimo superior a 100% seguido de redução",
  "dificuldade": 5,
  "raciocinio": "Somar 1 à taxa unitária 2,40 para formar o fator 3,40 antes de multiplicar pelo fator 0,50.",
  "enunciado": "Se o número mensal de autuações por excesso de velocidade em determinado trecho rodoviário aumentou 240% no período de férias e, no mês seguinte, reduziu 50% sobre o pico atingido, o volume final equivale a 120% do patamar inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma planta no vaso que cresce 240%: além da altura que já tinha (100%), ela ganha mais 240%, chegando a 340% do tamanho inicial.\nFórmula: Fator de aumento = 1 + i e fator de redução = 1 − d, com i e d em taxa unitária (dividida por 100). Multiplicamos os fatores para achar o patamar final em relação ao início.\nPasso 1: converter 240% em taxa unitária. 240 ÷ 100 = 2,40.\nPasso 2: montar o fator de capitalização. 1 + 2,40 = 3,40 (340% do inicial).\nPasso 3: montar o fator de redução de 50%. 1 − 0,50 = 0,50.\nPasso 4: multiplicar os fatores. 3,40 × 0,50 = 1,70 = 170%.\nConclusão: O volume final equivale a 170% do inicial, e não 120%. O erro de 120% vem de esquecer de somar 1 no fator de aumento, fazendo 2,40 × 0,50 = 1,20.\nRegra rápida: Todo fator de aumento soma 1 à taxa unitária, mesmo quando ela passa de 100%.",
  "pegadinha": "Usar 2,40 como fator para um aumento de 240%, esquecendo os 100% iniciais, e obter 2,40 × 0,50 = 120%.",
  "conhecimento": "Um acréscimo de 240% eleva a grandeza para 340% (fator 3,40), pois o fator de capitalização é sempre 1 mais a taxa unitária.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-04",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculos rápidos de porcentagem",
  "subassunto": "Decomposição em 10%, 5% e 1% aplicada em etapas sucessivas",
  "dificuldade": 5,
  "raciocinio": "Decompor 16% em 10% + 5% + 1% sobre o bruto e aplicar 5% (metade de 10%) sobre o valor já descontado.",
  "enunciado": "Em um pregão para 40 coletes balísticos cotados a R$ 850,00 cada, a aplicação de desconto de 16% seguida de incidência de frete equivalente a 5% do valor já descontado resulta em custo total de R$ 29.988,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em pagar um valor usando notas trocadas: em vez de fazer uma conta difícil de 16%, separamos em pedaços fáceis de 10%, 5% e 1%.\nFórmula: Desconto de d% usa fator (1 − d) e acréscimo de i% usa fator (1 + i), com taxas em decimal; 10% move a vírgula uma casa à esquerda, 5% é a metade de 10% e 1% move duas casas. Serve para calcular etapas sem erro.\nPasso 1: achar o valor bruto dos coletes. 40 × 850 = R$ 34.000,00.\nPasso 2: calcular 16% (10% + 5% + 1%). 3.400 + 1.700 + 340 = R$ 5.440,00.\nPasso 3: subtrair o desconto. 34.000 − 5.440 = R$ 28.560,00.\nPasso 4: calcular o frete de 5% (metade de 10%). 2.856 ÷ 2 = R$ 1.428,00.\nPasso 5: somar o frete. 28.560 + 1.428 = R$ 29.988,00.\nConclusão: O custo total fecha em R$ 29.988,00, exatamente como afirmado. Subtrair 16% − 5% = 11% sobre o bruto daria o valor falso de R$ 30.260,00.\nRegra rápida: Quebre percentuais em 10%, 5% e 1%, e aplique cada etapa sobre o valor atualizado.",
  "pegadinha": "Compensar as taxas diretamente (−16% + 5% = −11%) sobre R$ 34.000,00, obtendo R$ 30.260,00 e marcando errado.",
  "conhecimento": "Os cálculos rápidos de 10%, 5% e 1% permitem decompor qualquer taxa, respeitando a base atualizada em cada operação sucessiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-05",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Complemento percentual e valor total",
  "subassunto": "Descoberta do total a partir do restante após duas retiradas",
  "dificuldade": 5,
  "raciocinio": "Multiplicar os fatores remanescentes (0,80 × 0,70 = 0,56) e dividir os 42 litros por 0,56.",
  "enunciado": "Uma viatura consumiu 20% do combustível de seu tanque cheio no primeiro deslocamento e 30% do volume remanescente no segundo; restando exatamente 42 litros no reservatório, a capacidade total do tanque é de 84 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma caixa-d’água esvaziando em duas etapas: na segunda abertura da torneira, sai água apenas do nível que ainda restava, e não da caixa cheia.\nFórmula: Resto = T × (1 − d₁) × (1 − d₂), em que T é a capacidade total em litros e d₁, d₂ são as taxas gastas em decimal. Serve porque o segundo consumo incide sobre o volume remanescente.\nPasso 1: achar o fator que sobra após gastar 20%. 1 − 0,20 = 0,80.\nPasso 2: achar o fator que sobra após gastar 30% do resto. 1 − 0,30 = 0,70.\nPasso 3: multiplicar os fatores restantes. 0,80 × 0,70 = 0,56 (sobram 56% do tanque).\nPasso 4: descobrir a capacidade total T. 42 ÷ 0,56 = 75 litros.\nConclusão: O tanque comporta 75 litros, e não 84 litros. O número 84 aparece ao somar 20% + 30% = 50% de gasto e dobrar os 42 litros (42 ÷ 0,50 = 84).\nRegra rápida: Consumo sobre o restante exige multiplicar os fatores que sobram, nunca somar os percentuais gastos.",
  "pegadinha": "Somar 20% + 30% = 50% de consumo total e concluir que os 42 litros restantes são metade do tanque (84 litros).",
  "conhecimento": "Quando uma retirada incide sobre o volume remanescente, o percentual que sobra do total é o produto dos fatores de descapitalização.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-06",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Fator de descapitalização",
  "subassunto": "Recuperação do valor original antes de descontos sucessivos",
  "dificuldade": 5,
  "raciocinio": "Dividir o valor final pelo produto dos fatores de descapitalização (0,80 × 0,75 = 0,60), nunca multiplicar por 1,40.",
  "enunciado": "Um lote de rádios comunicadores recebeu dois descontos sucessivos, de 20% e de 25%, sendo faturado ao final por R$ 18.000,00; nessas condições, o valor original do lote antes dos descontos era de R$ 25.200,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa roupa que passou por duas etiquetas de liquidação: para descobrir o preço antigo, dividimos o preço final pelo fator que sobrou, sem aplicar o percentual de volta para frente.\nFórmula: V_f = V₀ × (1 − d₁) × (1 − d₂), logo V₀ = V_f ÷ [(1 − d₁) × (1 − d₂)], em que V₀ é o preço inicial e V_f é o faturado, em reais. Serve para voltar ao valor antes de descontos sucessivos.\nPasso 1: achar os fatores de descapitalização. Para 20%: 1 − 0,20 = 0,80; para 25%: 1 − 0,25 = 0,75.\nPasso 2: multiplicar os fatores. 0,80 × 0,75 = 0,60 (desconto acumulado de 40%).\nPasso 3: dividir o valor faturado pelo fator total. 18.000 ÷ 0,60 = R$ 30.000,00.\nConclusão: O preço original era R$ 30.000,00, e não R$ 25.200,00. Esse valor errado surge ao multiplicar 18.000 por 1,40, achando que somar 40% desfaz um desconto de 40%.\nRegra rápida: Para achar o valor antes do desconto, divida pelo fator de descapitalização, nunca some a taxa ao preço final.",
  "pegadinha": "Acertar que o desconto acumulado é de 40%, mas multiplicar R$ 18.000,00 por 1,40 em vez de dividir por 0,60.",
  "conhecimento": "O valor anterior a descontos sucessivos é obtido dividindo o preço final pelo produto dos fatores de descapitalização.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-07",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Aumentos e descontos sucessivos",
  "subassunto": "Comutatividade dos fatores e retorno exato ao valor inicial",
  "dificuldade": 5,
  "raciocinio": "Verificar que 1,25 × 0,80 = 0,80 × 1,25 = 1,00 independentemente da ordem de aplicação.",
  "enunciado": "Sobre um mesmo valor inicial positivo, o resultado financeiro final de um acréscimo de 25% e de um desconto de 20% aplicados sucessivamente independe da ordem em que incidem, resultando sempre no retorno exato ao valor de origem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine passar um valor por dois portões multiplicadores no caixa: tanto faz passar primeiro pelo portão × 1,25 e depois pelo × 0,80 ou na ordem inversa, pois a ordem dos fatores não altera o produto.\nFórmula: V_f = V₀ × (1 + i) × (1 − d), com V₀ > 0, i = 0,25 (acréscimo) e d = 0,20 (desconto). Como a multiplicação é comutativa, (1 + i) × (1 − d) = (1 − d) × (1 + i).\nPasso 1: calcular o fator de capitalização de 25%. 1 + 0,25 = 1,25.\nPasso 2: calcular o fator de descapitalização de 20%. 1 − 0,20 = 0,80.\nPasso 3: multiplicar na primeira ordem. 1,25 × 0,80 = 1,00 (100% de V₀).\nPasso 4: multiplicar na ordem inversa. 0,80 × 1,25 = 1,00 (100% de V₀).\nConclusão: Nas duas ordens o fator final é 1,00, devolvendo sempre o valor de origem, o que confirma a afirmação.\nRegra rápida: Aumentos e descontos sucessivos são multiplicações de fatores, por isso a ordem não muda o resultado final.",
  "pegadinha": "Desconfiar dos termos “independe” e “sempre”, ou achar que a ordem muda o resultado porque o valor intermediário em reais muda.",
  "conhecimento": "A multiplicação de fatores de capitalização e descapitalização é comutativa, e o produto 1,25 × 0,80 igual a 1 devolve exatamente o valor original.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-08",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Aumentos e descontos sucessivos",
  "subassunto": "Redução constante repetida por três períodos",
  "dificuldade": 5,
  "raciocinio": "Elevar o fator de descapitalização 0,80 ao cubo (0,512) e subtrair de 1 para obter 48,8%.",
  "enunciado": "Se o número anual de sinistros graves em uma rodovia federal sofrer redução constante de 20% ao ano em relação ao ano imediatamente anterior durante três anos consecutivos, a redução acumulada no triênio será inferior a 50%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma bola quicando que perde 20% da altura a cada salto: como ela sobe menos a cada vez, os 20% perdidos no segundo e no terceiro saltos são cada vez menores.\nFórmula: F_total = (1 − d)³, em que d é a taxa anual de redução em decimal e o expoente 3 representa os três anos seguidos. A redução acumulada é 1 − F_total.\nPasso 1: achar o fator anual de descapitalização. 1 − 0,20 = 0,80.\nPasso 2: multiplicar o fator pelos três anos. 0,80 × 0,80 = 0,64; depois 0,64 × 0,80 = 0,512.\nPasso 3: transformar o restante em porcentagem. 0,512 × 100 = 51,2% ainda permanecem.\nPasso 4: calcular a redução acumulada. 100% − 51,2% = 48,8%.\nConclusão: A queda real no triênio é de 48,8%, portanto inferior a 50%, como afirma o item. Quem soma 20% + 20% + 20% acha 60% e erra.\nRegra rápida: Quedas repetidas à mesma taxa sempre acumulam menos que a soma simples dos percentuais.",
  "pegadinha": "Somar 20% três vezes (60%) e acreditar que a redução acumulada supera 50%, marcando o item como errado.",
  "conhecimento": "Reduções percentuais sucessivas de 20% durante três anos geram fator 0,80³ = 0,512, correspondendo a queda acumulada de 48,8%.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-09",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Fator de descapitalização",
  "subassunto": "Comparação entre descontos sucessivos e desconto único decimal",
  "dificuldade": 5,
  "raciocinio": "Comparar o fator composto 0,85 × 0,90 = 0,765 com o fator único 1 − 0,245 = 0,755.",
  "enunciado": "Para uma compra de R$ 4.000,00, a proposta de um fornecedor que concede dois descontos sucessivos de 15% e 10% gera economia de R$ 20,00 em relação à proposta concorrente que oferece desconto único de 24,5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em usar dois cupons na mesma compra: o segundo só vale sobre o preço já reduzido pelo primeiro, rendendo menos que a soma direta.\nFórmula: V_f = V₀ × (1 − d), com V₀ em reais e d em taxa unitária. Em descontos sucessivos, multiplicamos os fatores: V_f = V₀ × (1 − d₁) × (1 − d₂).\nPasso 1: fator dos descontos de 15% e 10%. 0,85 × 0,90 = 0,765 (desconto real de 23,5%).\nPasso 2: preço final na primeira proposta. 4.000 × 0,765 = R$ 3.060,00.\nPasso 3: fator do desconto único de 24,5%. 1 − 0,245 = 0,755.\nPasso 4: preço final na segunda proposta. 4.000 × 0,755 = R$ 3.020,00.\nPasso 5: comparar os preços. 3.060 − 3.020 = R$ 40,00 mais caro nos descontos sucessivos.\nConclusão: A proposta única é R$ 40,00 mais barata. A falsa economia de R$ 20,00 vem de somar 15% + 10% = 25% e calcular 0,5% de 4.000 = 20.\nRegra rápida: Descontos sucessivos sempre rendem menos que a soma direta das taxas.",
  "pegadinha": "Somar 15% + 10% = 25%, concluir que supera 24,5% em 0,5% e calcular 0,5% de R$ 4.000,00 = R$ 20,00.",
  "conhecimento": "Descontos sucessivos de 15% e 10% equivalem a desconto único de 23,5% (fator 0,765), inferior ao desconto único de 24,5% (fator 0,755).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-09-10",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Lucro sobre o custo e desconto limite",
  "subassunto": "Preço de custo via fator de capitalização e desconto máximo sobre a venda",
  "dificuldade": 5,
  "raciocinio": "Dividir a venda por 1,60 para achar o custo (R$ 400,00) e calcular o abatimento sobre o preço de venda (240 ÷ 640).",
  "enunciado": "Um equipamento vendido por R$ 640,00 embute lucro de 60% sobre o preço de custo; nessa situação, o desconto máximo que pode ser concedido sobre o preço de venda sem gerar prejuízo é de 37,5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em subir uma escada e voltar ao térreo: o mesmo valor em reais pesa mais sobre o degrau baixo (custo) do que sobre o topo (venda).\nFórmula: V = C × (1 + L), com V (venda) e C (custo) em reais e L (lucro sobre o custo) em decimal; desconto máximo sem prejuízo é d = (V − C) ÷ V. Serve porque o desconto incide sobre a venda.\nPasso 1: montar o fator de lucro de 60%. 1 + 0,60 = 1,60.\nPasso 2: descobrir o preço de custo C. 640 ÷ 1,60 = R$ 400,00.\nPasso 3: achar o lucro em reais (limite do desconto). 640 − 400 = R$ 240,00.\nPasso 4: dividir o abatimento pela venda. 240 ÷ 640 = 3/8 = 0,375 = 37,5%.\nConclusão: O desconto máximo sem prejuízo é 37,5%, confirmando o item. Achar que o limite é 60% troca a base do custo pela base da venda.\nRegra rápida: Lucro sobre o custo usa C na base; desconto sobre a venda usa V na base, gerando percentual menor.",
  "pegadinha": "Acreditar que um lucro de 60% sobre o custo permite desconto de até 60% sobre o preço de venda sem prejuízo.",
  "conhecimento": "Com lucro de 60% sobre o custo (V = 1,60 × C), o desconto máximo sobre a venda sem prejuízo é 0,60 ÷ 1,60 = 3/8 = 37,5%.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-01",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Séries e sequências",
  "subassunto": "Sequências numéricas intercaladas",
  "dificuldade": 5,
  "raciocinio": "Separar as posições ímpares e as posições pares em duas progressões independentes antes de localizar o 11º e o 12º termos.",
  "enunciado": "Na sequência numérica (4, 30, 9, 26, 14, 22, ...), mantida a lei de formação, a soma do 11º termo com o 12º termo é igual a 38.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine duas filas andando lado a lado na mesma pista: enquanto a fila da esquerda avança sempre 5 passos, a da direita recua sempre 4 passos, e os números aparecem alternando uma fila e outra.\nFórmula: separe as posições ímpares e as posições pares. Em cada fila vale o termo geral da PA, an = a1 + (k − 1) × r, onde k é a posição dentro daquela fila e r é a variação fixa.\nPasso 1: na fila das posições ímpares (1º, 3º, 5º, 7º, 9º, 11º), começa em 4 e soma 5. O 11º termo é o 6º dessa fila: 4 + 5 × 5 = 4 + 25 = 29.\nPasso 2: na fila das posições pares (2º, 4º, 6º, 8º, 10º, 12º), começa em 30 e tira 4. O 12º termo é o 6º dessa fila: 30 − 5 × 4 = 30 − 20 = 10.\nPasso 3: somar os dois termos encontrados. 29 + 10 = 39.\nConclusão: a soma correta é 39, e não 38. O número 38 aparece quando se para um passo antes, somando o 9º termo (24) com o 10º termo (14).\nRegra rápida: quando os números sobem e descem sem padrão único, divida em posições ímpares e pares e conte a posição em cada fila.",
  "pegadinha": "Apresenta 38, que é a soma do 9º com o 10º termo, capturando quem erra a contagem das posições ao estender as duas sub-sequências.",
  "conhecimento": "Sequências intercaladas combinam duas leis de formação independentes nas posições ímpares e pares.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-02",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Séries e sequências",
  "subassunto": "Lei de formação com operações alternadas",
  "dificuldade": 5,
  "raciocinio": "Identificar o ciclo alternado (+2 e ×2) entre termos consecutivos e avançar até o 8º e o 10º termos sem trocar a ordem das operações.",
  "enunciado": "Na sucessão numérica (1, 3, 6, 8, 16, 18, ...), que obedece a uma lei de formação fixa, o 10º termo supera o 8º termo em exatamente 40 unidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num caixa que alterna dois comandos fixos na mesma ordem: primeiro soma 2 reais ao saldo e, na jogada seguinte, dobra tudo o que está lá, repetindo esse par de ações sem parar.\nFórmula: não há uma única fórmula de PA ou PG; aplica-se a regra de recorrência alternada: da posição ímpar para a par soma-se 2, e da posição par para a ímpar multiplica-se por 2.\nPasso 1: conferir a regra nos termos dados. 1 + 2 = 3; 3 × 2 = 6; 6 + 2 = 8; 8 × 2 = 16; 16 + 2 = 18.\nPasso 2: calcular do 7º ao 10º termo mantendo a alternância. 7º = 18 × 2 = 36; 8º = 36 + 2 = 38; 9º = 38 × 2 = 76; 10º = 76 + 2 = 78.\nPasso 3: calcular a diferença entre o 10º e o 8º termo. 78 − 38 = 40.\nConclusão: o 10º termo (78) supera o 8º termo (38) em exatamente 40 unidades, confirmando a afirmação.\nRegra rápida: teste a passagem de cada termo para o seguinte; se a conta alterna entre duas operações, anote a posição de cada termo para não inverter o ciclo.",
  "pegadinha": "Quem inverte a operação após o 6º termo (somando 2 em vez de multiplicar por 2) ou erra a posição do 8º termo obtém diferença diferente de 40.",
  "conhecimento": "Uma lei de formação pode alternar operações distintas a cada passo entre posições ímpares e pares.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-03",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "PA decrescente e quantidade de termos a partir de termo intermediário",
  "dificuldade": 5,
  "raciocinio": "Aplicar o termo geral genérico an = ap + (n − p) × r com p = 8 e r = −3, somando 8 ao número de intervalos.",
  "enunciado": "Em uma progressão aritmética decrescente de razão −3, o 8º termo é igual a 94 e o último termo é igual a 40. Nessas condições, essa progressão possui exatamente 19 termos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine descer uma escada de 3 em 3 degraus a partir do 8º patamar até chegar ao chão; os degraus descidos mostram quantos passos faltavam depois do 8º patamar, mas os 8 primeiros já existiam antes.\nFórmula: an = ap + (n − p) × r, onde an é o último termo, ap é um termo conhecido de posição p, n é o total de termos e r é a razão. Serve aqui porque conhecemos o 8º termo, e não o 1º.\nPasso 1: substituir an = 40, ap = 94, p = 8 e r = −3. 40 = 94 + (n − 8) × (−3).\nPasso 2: isolar o bloco com n. 40 − 94 = −54, então −54 = −3 × (n − 8).\nPasso 3: dividir por −3 e somar 8. n − 8 = (−54) ÷ (−3) = 18, logo n = 18 + 8 = 26 termos.\nConclusão: a PA tem 26 termos, e não 19. O valor 19 vem do descuido de usar (n − 1) no lugar de (n − 8), tratando o 8º termo como se fosse o 1º.\nRegra rápida: ao partir de um termo intermediário ap, use (n − p) na fórmula; usar (n − 1) só vale quando o ponto de partida é o 1º termo.",
  "pegadinha": "Induz ao erro de substituir a8 no lugar de a1 na fórmula an = a1 + (n − 1) × r, obtendo 18 + 1 = 19 em vez de 18 + 8 = 26.",
  "conhecimento": "Na PA decrescente (r < 0), o termo geral genérico an = ap + (n − p) × r determina a posição final sem precisar calcular a1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-04",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Termo geral genérico sem o primeiro termo",
  "dificuldade": 5,
  "raciocinio": "Obter a razão pela diferença entre o 14º e o 5º termos dividida por 9, e depois recuar 4 passos até a1 e avançar 11 passos até a25.",
  "enunciado": "Em uma progressão aritmética em que o 5º termo vale 23 e o 14º termo vale 59, o 1º termo é 7 e o 25º termo é igual a 103.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense nos marcos de uma rodovia em linha reta igualmente espaçados: se você sabe onde fica o 5º marco e o 14º marco, divide a distância entre eles pelos 9 intervalos que os separam para achar o tamanho de cada passo.\nFórmula: an = ap + (n − p) × r, onde an e ap são dois termos quaisquer, n e p são suas posições e r é a razão. Serve para achar r e qualquer outro termo sem precisar ter o 1º de início.\nPasso 1: achar a razão entre o 5º e o 14º termo. 59 = 23 + (14 − 5) × r, logo 36 = 9 × r e r = 36 ÷ 9 = 4.\nPasso 2: voltar do 5º para o 1º termo (4 passos para trás). a1 = 23 − 4 × 4 = 23 − 16 = 7.\nPasso 3: avançar do 14º para o 25º termo (11 passos à frente). a25 = 59 + 11 × 4 = 59 + 44 = 103.\nConclusão: tanto o 1º termo (7) quanto o 25º termo (103) batem exatamente com o que foi afirmado.\nRegra rápida: em qualquer PA, a razão é a diferença entre os valores dividida pela diferença entre as posições.",
  "pegadinha": "Exige conferir simultaneamente dois valores (a1 e a25); subtrair 5 razões em vez de 4 para voltar de a5 a a1 derruba o candidato.",
  "conhecimento": "A forma genérica an = ap + (n − p) × r relaciona quaisquer dois termos da PA pela diferença de suas posições.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-05",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Termos equidistantes e soma dos n termos",
  "dificuldade": 5,
  "raciocinio": "Verificar que 4 + 17 = 1 + 20 = 21, o que garante a1 + a20 = a4 + a17 = 54 e permite calcular S20 sem conhecer a razão.",
  "enunciado": "Em uma progressão aritmética finita de 20 termos na qual a soma do 4º com o 17º termo é igual a 54, o cálculo da soma de todos os 20 termos prescinde do valor da razão e resulta em 540.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em 20 pesos em ordem crescente numa prateleira, formando 10 duplas das pontas para o centro: enquanto um peso da dupla cresce um passo, seu par diminui o mesmo passo, mantendo o peso de toda dupla igual.\nFórmula: Sn = (a1 + an) × n ÷ 2, onde Sn é a soma dos n termos, a1 é o primeiro e an é o último. Pela propriedade dos termos equidistantes, se p + k = 1 + n, então ap + ak = a1 + an.\nPasso 1: conferir se o 4º e o 17º termo são equidistantes dos extremos em 20 termos. 4 + 17 = 21 e 1 + 20 = 21, então a1 + a20 = a4 + a17 = 54.\nPasso 2: substituir a1 + a20 = 54 e n = 20 na soma. S20 = 54 × 20 ÷ 2 = 54 × 10 = 540.\nConclusão: não é preciso conhecer a razão (prescindir significa dispensar), e a soma vale exatamente 540, confirmando o item.\nRegra rápida: se as posições de dois termos somam n + 1, a soma deles já vale a1 + an e entra direto na fórmula da soma.",
  "pegadinha": "Parece faltar dados por não informar a1 nem r, além de usar o verbo prescinde, que costuma confundir quem o lê como precisa.",
  "conhecimento": "Em toda PA finita, a soma de dois termos equidistantes dos extremos é igual à soma do primeiro com o último termo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-06",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Regra das posições nos termos equidistantes",
  "dificuldade": 5,
  "raciocinio": "Conferir que em 15 termos a soma constante das posições é 1 + 15 = 16, logo o par equidistante de a5 é a11, e não a10.",
  "enunciado": "Em qualquer progressão aritmética crescente de 15 termos cuja soma do primeiro com o último termo seja 60, o 8º termo vale 30 e a soma do 5º com o 10º termo também é igual a 60.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine 15 cadeiras numeradas de 1 a 15 em fila e pares espelhados a partir das pontas: a cadeira 1 faz par com a 15, a 2 com a 14, e assim por diante; repare que os números de cada par sempre somam 16, e não 15.\nFórmula: numa PA finita de n termos, dois termos são equidistantes quando suas posições somam n + 1. O termo central de uma PA com quantidade ímpar de termos é a metade da soma dos extremos.\nPasso 1: achar a soma de posições dos pares equidistantes para n = 15. 1 + 15 = 16.\nPasso 2: testar o 8º termo (termo central). 8 + 8 = 16, logo 2 × a8 = 60 e a8 = 60 ÷ 2 = 30.\nPasso 3: testar o 5º e o 10º termo. 5 + 10 = 15, que é diferente de 16; o par correto do 5º termo é o 11º (5 + 11 = 16). Como a PA é crescente (r > 0), a10 é menor que a11, logo a5 + a10 é menor que 60.\nConclusão: o 8º termo realmente vale 30, mas a5 + a10 não é 60. O erro nasce de igualar a soma das posições a n (15) em vez de n + 1 (16).\nRegra rápida: em uma PA de n termos, a soma das posições equidistantes é sempre n + 1, nunca n.",
  "pegadinha": "Traz o cálculo correto do termo central (a8 = 30) e esconde o erro no fim, trocando a soma das posições n + 1 (16) por n (15).",
  "conhecimento": "Em uma PA finita de n termos, a propriedade ap + ak = a1 + an exige que p + k = n + 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-07",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Classificação da PG decrescente e oscilante",
  "dificuldade": 5,
  "raciocinio": "Lembrar que na PG o crescimento depende do sinal de a1 junto com q: com a1 < 0 e q > 1 os termos ficam mais negativos (decrescente), e com q < 0 e a1 ≠ 0 os sinais alternam (oscilante).",
  "enunciado": "Uma progressão geométrica com razão maior que 1 será decrescente sempre que seu primeiro termo for negativo, enquanto qualquer progressão geométrica de primeiro termo não nulo e razão negativa será oscilante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma dívida no banco que dobra todo mês (razão 2): o saldo vai de −100 para −200, −400 e −800, ficando cada vez menor na reta numérica. Já se cada valor multiplicar por um número negativo, o sinal vive trocando entre positivo e negativo como um pêndulo.\nRegra: a classificação da PG depende do sinal do primeiro termo (a1) e do valor da razão (q). Com a1 < 0 e q > 1, multiplicar por q afasta os valores ainda mais para baixo de zero (a2 < a1), tornando a PG decrescente. Com a1 diferente de zero e q < 0, o sinal inverte a cada multiplicação, gerando uma PG oscilante.\nConclusão: as duas afirmações descrevem com exatidão os tipos de PG, sem nenhuma exceção, porque o texto já excluiu o primeiro termo nulo no segundo caso.\nRegra rápida: na PG, razão maior que 1 só cresce se o primeiro termo for positivo; com primeiro termo negativo ela decresce, e com razão negativa (e a1 diferente de zero) ela oscila.",
  "pegadinha": "Usa termos gerais como sempre e qualquer numa tese contra a intuição (q > 1 gerando PG decrescente), levando quem associa q > 1 apenas a crescimento a marcar errado.",
  "conhecimento": "A classificação da PG (crescente, decrescente, constante ou oscilante) depende simultaneamente da razão q e do sinal do primeiro termo a1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-08",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "PG oscilante e termo geral genérico",
  "dificuldade": 5,
  "raciocinio": "Achar a razão negativa q = −2 por a5 = a2 × q³, verificar o sinal de a1 e aplicar o expoente ímpar (−2)³ ao ir de a5 para a8.",
  "enunciado": "Em uma progressão geométrica cujo 2º termo é −12 e o 5º termo é 96, o 1º termo é positivo e o 8º termo é igual a 768.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa máquina que multiplica o número por −2 a cada etapa: o valor dobra de tamanho, mas o sinal vira positivo e negativo alternadamente a cada passo dado.\nFórmula: an = ap × q elevado a (n − p), onde an e ap são termos das posições n e p e q é a razão da PG. Serve para ir de um termo conhecido a outro sem precisar começar pelo 1º.\nPasso 1: achar a razão usando o 2º e o 5º termo. 96 = (−12) × q³, logo q³ = 96 ÷ (−12) = −8, o que dá q = −2.\nPasso 2: achar o 1º termo dividindo o 2º pela razão. a1 = (−12) ÷ (−2) = 6 (positivo).\nPasso 3: achar o 8º termo a partir do 5º (3 passos). a8 = 96 × (−2)³ = 96 × (−8) = −768.\nConclusão: o 1º termo é mesmo positivo (6), mas o 8º termo vale −768, e não 768. O erro vem de ignorar o sinal negativo na potência ímpar (−2)³ = −8.\nRegra rápida: em PG de razão negativa, expoente ímpar mantém o sinal negativo e inverte o sinal do termo de partida.",
  "pegadinha": "Acerta o sinal de a1 e erra apenas o sinal final de a8, omitindo o menos resultante de (−2)³ = −8.",
  "conhecimento": "Na PG oscilante, a paridade da diferença de posições (n − p) determina se o sinal do termo se mantém ou se inverte.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-09",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Termos equidistantes e termo médio na PG",
  "dificuldade": 5,
  "raciocinio": "Usar a soma de posições 3 + 7 = 1 + 9 = 5 + 5 = 10 para obter a1 × a9 = 144 e a5 = √144 = 12, multiplicando-os sem precisar da razão.",
  "enunciado": "Em uma progressão geométrica finita de 9 termos positivos na qual o produto do 3º pelo 7º termo vale 144, o produto do 1º, do 5º e do 9º termos independe da razão e é igual a 1.728.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma balança de multiplicação com 9 peças ordenadas: ao andar para o meio, uma peça multiplica pela razão e a peça espelhada do outro lado divide pela mesma razão, então o produto das duplas espelhadas nunca muda.\nFórmula: numa PG finita de n termos, pares com soma de posições igual a n + 1 têm o mesmo produto (ap × ak = a1 × an). O termo central satisfaz am² = a1 × an.\nPasso 1: verificar a soma das posições para n = 9. 3 + 7 = 10, 1 + 9 = 10 e 5 + 5 = 10, logo a1 × a9 = a3 × a7 = 144 e a5² = 144.\nPasso 2: calcular o 5º termo sabendo que todos são positivos. a5 = √144 = 12.\nPasso 3: multiplicar o produto dos extremos pelo termo central. a1 × a5 × a9 = (a1 × a9) × a5 = 144 × 12 = 1.728.\nConclusão: o produto realmente independe da razão e resulta em 1.728, validando a afirmação.\nRegra rápida: na PG, pares de posições com soma n + 1 têm sempre o mesmo produto, e esse produto equivale ao quadrado do termo central.",
  "pegadinha": "Parece impossível calcular o produto de três termos sem conhecer a1 nem q, levando o candidato a julgar o item errado por suposta falta de dados.",
  "conhecimento": "Em uma PG finita de n termos positivos, o produto de termos equidistantes é constante e igual ao quadrado do termo médio.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-10",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Soma finita da PG com razão fracionária",
  "dificuldade": 5,
  "raciocinio": "Calcular q = 1/3 e aplicar Sn = a1 × (1 − q elevado a n) ÷ (1 − q) usando expoente n = 4, e não n − 1 = 3.",
  "enunciado": "Na progressão geométrica (2/3, 2/9, 2/27, ...), a razão é igual a 1/3 e a soma dos seus 4 primeiros termos corresponde a 26/27.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma torta fatiada em partes cada vez menores, sempre ficando com um terço do pedaço anterior; somar 4 fatias dá um pouco mais do que somar só 3, e o expoente da fórmula precisa contar todas as 4 fatias.\nFórmula: Sn = a1 × (1 − q elevado a n) ÷ (1 − q), onde a1 é o primeiro termo, q é a razão e n é a quantidade de termos somados. Serve para somar um número finito de termos de PG sem somar fração por fração.\nPasso 1: achar a razão dividindo o 2º termo pelo 1º. q = (2/9) ÷ (2/3) = (2/9) × (3/2) = 1/3.\nPasso 2: substituir a1 = 2/3, q = 1/3 e n = 4 na fórmula. S4 = (2/3) × (1 − (1/3)⁴) ÷ (1 − 1/3).\nPasso 3: simplificar, pois 1 − 1/3 = 2/3 cancela com 2/3, e 3⁴ = 81. S4 = 1 − 1/81 = 80/81.\nConclusão: a razão é 1/3, mas a soma dos 4 termos é 80/81, e não 26/27. O valor 26/27 surge ao usar expoente n − 1 = 3 em vez de n = 4, calculando só S3.\nRegra rápida: na soma finita da PG o expoente é n (e não n − 1 como no termo geral).",
  "pegadinha": "Traz a razão correta (1/3) e apresenta 26/27, resultado exato de quem troca o expoente n por n − 1 na fórmula da soma finita.",
  "conhecimento": "Na soma dos n primeiros termos de uma PG com q diferente de 1, o expoente da razão é o próprio número de termos n.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-11",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Soma dos infinitos termos da PG",
  "dificuldade": 5,
  "raciocinio": "Encontrar a razão q = 72 ÷ 120 = 0,6, confirmar que 0 < q < 1 e aplicar S = a1 ÷ (1 − q).",
  "enunciado": "Em um ensaio de frenagem simulada, os deslocamentos sucessivos formam uma progressão geométrica infinita de primeiro termo 120 m e segundo termo 72 m. Nessas condições, a soma de todos os infinitos deslocamentos converge para 300 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma bola quicando cada vez mais baixo, subindo sempre uma fração da altura anterior: mesmo com infinitos quiques, os saltos ficam tão minúsculos que a distância total nunca passa de um limite fixo.\nFórmula: S = a1 ÷ (1 − q), onde a1 é o primeiro termo (em metros) e q é a razão (sem unidade). Serve para somar infinitos termos de uma PG quando a razão está entre 0 e 1.\nPasso 1: encontrar a razão dividindo o 2º termo pelo 1º. q = 72 ÷ 120 = 0,6 (como 0 < 0,6 < 1, a soma converge).\nPasso 2: calcular o denominador 1 − q. 1 − 0,6 = 0,4.\nPasso 3: dividir o primeiro termo pelo resultado do passo anterior. S = 120 ÷ 0,4 = 1.200 ÷ 4 = 300 m.\nConclusão: a soma infinita converge exatamente para 300 m, confirmando o enunciado.\nRegra rápida: na soma infinita de PG com 0 < q < 1, sempre subtraia a razão de 1 antes de dividir a1.",
  "pegadinha": "Quem esquece de subtrair q de 1 e divide 120 por 0,6 encontra 200 m e marca o item como errado.",
  "conhecimento": "A soma dos infinitos termos de uma PG com 0 < q < 1 converge para S = a1 ÷ (1 − q).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-10-12",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Equação com soma dos infinitos termos da PG",
  "dificuldade": 5,
  "raciocinio": "Identificar a1 = x e q = 3/5, substituir em S = a1 ÷ (1 − q) e resolver 30 = x ÷ (2/5), chegando a x = 12.",
  "enunciado": "Na equação x + (3/5)x + (9/25)x + ... = 30, cujo primeiro membro representa a soma dos infinitos termos de uma progressão geométrica, a razão é igual a 3/5 e a solução real é x = 18.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa caixa d'água que recebe um balde cheio de volume x e depois infinitos baldes cada vez menores, cada um com 3/5 do anterior, até totalizar 30 litros; o primeiro balde precisa ser menor que a metade do total para caber o resto.\nFórmula: S = a1 ÷ (1 − q), onde S é a soma infinita, a1 é o primeiro termo e q é a razão (com 0 < q < 1). Serve para transformar a soma infinita numa equação simples de uma incógnita.\nPasso 1: achar a razão dividindo o 2º termo pelo 1º. q = (3/5)x ÷ x = 3/5.\nPasso 2: calcular 1 − q. 1 − 3/5 = 5/5 − 3/5 = 2/5.\nPasso 3: substituir S = 30 e a1 = x na fórmula e isolar x. 30 = x ÷ (2/5), logo x = 30 × (2/5) = 60 ÷ 5 = 12.\nConclusão: a razão é de fato 3/5, mas a solução correta é x = 12, e não 18. O valor 18 aparece quando se multiplica 30 direto por q (3/5) em vez de multiplicar por 1 − q (2/5).\nRegra rápida: para achar o 1º termo a partir da soma infinita, multiplique a soma por (1 − q), nunca por q.",
  "pegadinha": "Mantém a razão correta (3/5) e oferece x = 18, resultado de quem usa q no denominador da fórmula em vez de 1 − q.",
  "conhecimento": "Em equações com soma infinita de PG convergente, o primeiro termo satisfaz a1 = S × (1 − q).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-01",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Conceito de função",
  "subassunto": "Domínio, contradomínio e imagem",
  "dificuldade": 5,
  "raciocinio": "Verifique se dois valores de x podem ter o mesmo y e se podem sobrar elementos no contradomínio.",
  "enunciado": "Em uma função f de A em B, dois elementos distintos de A podem associar-se ao mesmo elemento de B, e elementos de B podem ficar sem correspondente em A, caso em que a imagem é subconjunto próprio do contradomínio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em convidados escolhendo um sabor de suco numa mesa com várias opções. Cada convidado precisa pegar um único sabor, mas dois podem escolher o mesmo suco e algum sabor pode ficar intocado.\nRegra: em uma função de A em B, todo elemento do domínio A deve ligar-se a apenas um elemento do contradomínio B. Porém, um mesmo elemento de B pode receber mais de uma flecha, e outros elementos de B podem não receber nenhuma. O conjunto imagem reúne só os elementos de B efetivamente atingidos.\nConclusão: se sobram elementos em B sem correspondente, a imagem fica menor que o contradomínio, sendo um subconjunto próprio dele. Quem confunde a regra do domínio com a do contradomínio acha que nada pode repetir nem sobrar em B.\nRegra rápida: no domínio não sobra nem divide flecha; no contradomínio pode repetir e pode sobrar.",
  "pegadinha": "Confundir a regra de unicidade do domínio com a ideia falsa de que no contradomínio nada pode repetir nem sobrar.",
  "conhecimento": "Em f: A → B, elementos distintos de A podem ter a mesma imagem e elementos de B podem ficar fora da imagem, tornando-a subconjunto próprio de B.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-02",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Gráfico de função",
  "subassunto": "Unicidade da imagem no plano cartesiano",
  "dificuldade": 5,
  "raciocinio": "Procure dois pontos com o mesmo x e valores de y diferentes para testar se a curva é função.",
  "enunciado": "Uma curva no plano cartesiano que contém os pontos (−1, 5), (2, 5), (3, −2) e (3, 4) representa o gráfico de uma função real y = f(x), pois admite pares ordenados distintos com a mesma ordenada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine etiquetas de preço em um mercado. Dois produtos diferentes podem custar o mesmo valor, mas um único produto não pode ter dois preços diferentes ao mesmo tempo no caixa.\nRegra: um gráfico só representa uma função y = f(x) se cada valor de x tiver no máximo um valor de y (ordenada). Graficamente, qualquer reta vertical pode cruzar a curva em apenas um ponto; se cruzar em dois ou mais, não é função.\nConclusão: os pontos (−1, 5) e (2, 5) não geram problema, porque têm valores de x diferentes com o mesmo y. O defeito está em (3, −2) e (3, 4), pois o mesmo x = 3 recebe dois valores de y distintos, −2 e 4. A frase desvia a atenção ao citar apenas a repetição de y.\nRegra rápida: mesmo y para dois x diferentes pode; mesmo x para dois y diferentes proíbe ser função.",
  "pegadinha": "A justificativa sobre repetir ordenadas é verdadeira, mas esconde que x = 3 possui duas imagens diferentes.",
  "conhecimento": "Um gráfico só representa função y = f(x) quando nenhum valor de x aparece associado a dois valores distintos de y.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-03",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Coeficientes angular e linear e interseções com os eixos",
  "dificuldade": 5,
  "raciocinio": "Isole y na forma ax + b, verifique o sinal de a e b e calcule a raiz fazendo y = 0.",
  "enunciado": "Considere a função polinomial do 1º grau definida por 3y + 6x − 24 = 0. Seu gráfico no plano cartesiano é uma reta decrescente que intercepta o eixo y no ponto (0, 8) e o eixo x no ponto (−2, 0).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense no tanque de um carro que começa com 8 litros e gasta 2 litros por hora. O 8 é o ponto de partida no eixo vertical; já a hora em que o tanque zera é a raiz, não a taxa de consumo.\nFórmula: em f(x) = ax + b, a é a inclinação (a < 0 indica reta decrescente) e b é onde a reta corta o eixo y. O corte no eixo x é a raiz, achada com f(x) = 0.\nPasso 1: isolar y em 3y + 6x − 24 = 0. 3y = −6x + 24 → y = −2x + 8.\nPasso 2: ler os coeficientes. Com a = −2 < 0, a reta decresce; com b = 8, corta o eixo y em (0, 8).\nPasso 3: fazer y = 0 para o corte no eixo x. −2x + 8 = 0 → 2x = 8 → x = 8 ÷ 2 = 4, ponto (4, 0).\nConclusão: o corte no eixo x ocorre em (4, 0), e não em (−2, 0). Esse número errado nasce de confundir o coeficiente angular a = −2 com a raiz da função.\nRegra rápida: b marca o corte no eixo y; no eixo x o corte é a raiz (−b ÷ a), nunca a.",
  "pegadinha": "Trocar a raiz da reta (4, 0) pelo valor do coeficiente angular a = −2 após acertar o sinal e o corte no eixo y.",
  "conhecimento": "Na função afim f(x) = ax + b, b indica o corte no eixo y, mas o corte no eixo x é a raiz −b ÷ a, não o coeficiente angular a.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-04",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Proporcionalidade entre variações de x e f(x)",
  "dificuldade": 5,
  "raciocinio": "Teste f(2x) contra 2 × f(x) quando b ≠ 0 e calcule a razão das variações Δy ÷ Δx.",
  "enunciado": "Na função do 1º grau f(x) = ax + b, com b ≠ 0, dobrar o valor de x nunca resulta no dobro de f(x), embora a razão entre a variação de f(x) e qualquer variação não nula de x seja sempre igual a a.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa corrida de táxi com bandeirada fixa de R$ 10 e R$ 3 por km. Dobrar a distância não dobra a conta, pois a bandeirada é única, mas cada km extra sempre soma os mesmos R$ 3.\nFórmula: em f(x) = ax + b, a é a taxa de variação e b é o valor fixo. A razão entre variações é Δy ÷ Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁), que mede o ganho de y por unidade de x.\nPasso 1: comparar f(2x) e 2 × f(x). Fica f(2x) = 2ax + b e 2 × f(x) = 2ax + 2b.\nPasso 2: testar igualdade. 2ax + b = 2ax + 2b exige b = 0, impossível porque b ≠ 0.\nPasso 3: dividir as variações. [(ax₂ + b) − (ax₁ + b)] ÷ (x₂ − x₁) = a(x₂ − x₁) ÷ (x₂ − x₁) = a.\nConclusão: b ≠ 0 impede dobrar f(x) ao dobrar x, mas some na subtração, deixando a razão das variações fixa em a.\nRegra rápida: com b ≠ 0, y não dobra com x, mas a variação de y é sempre proporcional à variação de x.",
  "pegadinha": "Achar que toda função do 1º grau dobra y quando x dobra ou desconfiar das palavras “nunca” e “sempre” em item verdadeiro.",
  "conhecimento": "Na função do 1º grau com b ≠ 0, f(x) não é proporcional a x, mas Δf(x) ÷ Δx é sempre constante e igual a a.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-05",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Definição de função do 2º e do 1º grau",
  "subassunto": "Condição de existência a ≠ 0",
  "dificuldade": 5,
  "raciocinio": "Substitua k = 3 em todos os coeficientes da lei e veja se o coeficiente de x permanece diferente de zero.",
  "enunciado": "Considere a função real f(x) = (k² − 9)x² + (k − 3)x + 5. Quando k = 3, a função deixa de ser do 2º grau e passa a ser uma função polinomial do 1º grau.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma receita de bolo com duas etapas: o fermento dá o formato alto (2º grau) e o açúcar dá o sabor doce (1º grau). Se uma troca na receita zera os dois ao mesmo tempo, sobra só massa neutra, parada.\nFórmula: na função do 2º grau ax² + bx + c, exige-se a ≠ 0; na função do 1º grau ax + b, também se exige o coeficiente de x diferente de zero. Sem ele, a função vira constante.\nPasso 1: substituir k = 3 no coeficiente de x². 3² − 9 = 9 − 9 = 0, eliminando o termo x².\nPasso 2: substituir k = 3 no coeficiente de x. 3 − 3 = 0, eliminando também o termo x.\nPasso 3: montar a lei resultante. f(x) = 0 × x² + 0 × x + 5 = 5, que é uma função constante.\nConclusão: para k = 3, a função deixa de ser quadrática, mas não vira função do 1º grau; o erro surge de olhar só o termo x² e esquecer que k = 3 também zera o coeficiente de x (só k = −3 geraria 1º grau).\nRegra rápida: ao zerar o coeficiente de x², confira sempre se o coeficiente de x continuou diferente de zero.",
  "pegadinha": "Verificar apenas que k = 3 anula o termo x² e esquecer que ele também anula (k − 3)x, gerando função constante.",
  "conhecimento": "A função do 1º grau exige coeficiente de x diferente de zero; se os termos de x² e de x zeram juntos, a função torna-se constante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-06",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Função do 2º grau",
  "subassunto": "Discriminante Δ = 0 e ponto de tangência",
  "dificuldade": 5,
  "raciocinio": "Use Δ = 0 para raiz única, lembre dos dois sinais ao extrair a raiz quadrada e confira yv.",
  "enunciado": "A parábola da função f(x) = 2x² − kx + 8 intercepta o eixo das abscissas em exatamente um ponto exclusivamente quando k = 8 ou k = −8, hipótese em que esse ponto coincide com o vértice.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma bola quicando no chão e tocando o piso em um único ponto antes de subir de novo. O ponto mais baixo do movimento é justamente esse toque único no chão.\nFórmula: o discriminante é Δ = b² − 4 × a × c, onde a, b e c são os coeficientes da parábola. Há exatamente uma raiz real só quando Δ = 0; além disso, a altura do vértice é yv = −Δ ÷ (4 × a).\nPasso 1: identificar os coeficientes em f(x) = 2x² − kx + 8. Temos a = 2, b = −k e c = 8.\nPasso 2: montar Δ = 0. (−k)² − 4 × 2 × 8 = 0 → k² − 64 = 0 → k² = 64.\nPasso 3: resolver k² = 64 e achar yv. Existem duas soluções reais, k = 8 e k = −8; com Δ = 0, yv = −0 ÷ 8 = 0, pondo o vértice sobre o eixo x.\nConclusão: apenas k = 8 ou k = −8 fazem a parábola tocar o eixo x num só ponto, que é o próprio vértice. Quem esquece o sinal negativo acha só k = 8.\nRegra rápida: um único ponto no eixo x significa Δ = 0, raiz dupla igual a xv e vértice colado no eixo x.",
  "pegadinha": "Desconfiar de “exclusivamente” ou esquecer que k² = 64 admite tanto o valor positivo quanto o negativo.",
  "conhecimento": "Uma parábola intercepta o eixo x em um único ponto se e somente se Δ = 0, caso em que esse ponto coincide com o vértice.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-07",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Função do 2º grau",
  "subassunto": "Discriminante, soma e produto das raízes",
  "dificuldade": 5,
  "raciocinio": "Verifique Δ > 0 e aplique S = −b ÷ a e P = c ÷ a sem esquecer o sinal negativo na soma.",
  "enunciado": "A função quadrática f(x) = 3x² + 12x + 6 possui duas raízes reais distintas cujo produto é igual a 2 e cuja soma é igual a 4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em comprar 3 caixas iguais por um valor total: antes de saber o peso ou o preço unitário, você divide tudo por 3. Na soma das raízes, ainda há uma inversão de sinal obrigatória.\nFórmula: Δ = b² − 4 × a × c testa se há raízes reais (Δ > 0 indica duas distintas). A soma é S = −b ÷ a e o produto é P = c ÷ a, com a, b e c sendo os coeficientes de ax² + bx + c.\nPasso 1: calcular o discriminante. Δ = 12² − 4 × 3 × 6 = 144 − 72 = 72 > 0, confirmando duas raízes reais distintas.\nPasso 2: calcular o produto. P = c ÷ a = 6 ÷ 3 = 2.\nPasso 3: calcular a soma com o sinal trocado. S = −b ÷ a = −12 ÷ 3 = −4.\nConclusão: a quantidade de raízes e o produto 2 estão corretos, mas a soma vale −4, e não 4. O número 4 aparece quando se divide b por a esquecendo o sinal de menos da fórmula.\nRegra rápida: sempre divida por a na soma e no produto, e lembre de inverter o sinal de b na soma.",
  "pegadinha": "Acertar a divisão por a = 3 no produto (6 ÷ 3 = 2) e esquecer o sinal negativo na fórmula da soma (−12 ÷ 3 = −4).",
  "conhecimento": "Em ax² + bx + c = 0, a soma das raízes é −b ÷ a e o produto é c ÷ a.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-08",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Vértice da parábola",
  "subassunto": "Coordenadas do vértice com parâmetro",
  "dificuldade": 5,
  "raciocinio": "Use xv = −b ÷ (2a) para achar m e depois substitua x = 2 na função para obter o mínimo yv.",
  "enunciado": "Se o vértice da parábola definida por f(x) = 3x² − (2m − 4)x + 11 tem abscissa igual a 2, então m = 8 e o valor mínimo dessa função é igual a −1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma pista em formato de U. Saber em qual metro fica o fundo da curva permite descobrir a regulagem da pista e, em seguida, medir exatamente a altura desse ponto mais baixo.\nFórmula: a abscissa do vértice é xv = −b ÷ (2 × a), onde a multiplica x² e b multiplica x. Como a > 0, o vértice é ponto de mínimo e seu valor mínimo é yv = f(xv).\nPasso 1: achar m usando xv = 2, com a = 3 e −b = 2m − 4. (2m − 4) ÷ (2 × 3) = 2 → (2m − 4) ÷ 6 = 2 → 2m − 4 = 12 → 2m = 16 → m = 8.\nPasso 2: montar a função com m = 8. O coeficiente b vira −(2 × 8 − 4) = −12, dando f(x) = 3x² − 12x + 11.\nPasso 3: calcular o mínimo substituindo x = 2. yv = 3 × 2² − 12 × 2 + 11 = 3 × 4 − 24 + 11 = 12 − 24 + 11 = −1.\nConclusão: obtém-se m = 8 e valor mínimo −1, confirmando a afirmação. Um descuido comum é esquecer o fator 2 no denominador 2a, achando m = 5.\nRegra rápida: encontre o parâmetro com xv = −b ÷ (2a) e substitua xv na função para obter yv.",
  "pegadinha": "Esquecer o fator 2 no denominador de xv = −b ÷ (2a) ou errar o sinal negativo ao isolar b = −(2m − 4).",
  "conhecimento": "A abscissa do vértice é xv = −b ÷ (2a), e o valor mínimo (quando a > 0) é obtido calculando yv = f(xv).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-09",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Função do 2º grau",
  "subassunto": "Simetria da parábola e ponto de máximo",
  "dificuldade": 5,
  "raciocinio": "Ache o eixo de simetria pela média das raízes, analise o sinal de f(0) para a concavidade e use simetria para f(8).",
  "enunciado": "Uma função quadrática tem raízes −3 e 11 e intercepta o eixo y no ponto (0, 15). Nessas condições, essa função atinge valor máximo em x = 4 e satisfaz f(8) = 15.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense no arco de uma ponte sobre um rio. Ele sobe até o ponto mais alto bem no meio e desce igual do outro lado; pontos à mesma distância do centro têm a mesma altura.\nFórmula: o eixo de simetria é a média das raízes, xv = (x₁ + x₂) ÷ 2. Pontos à mesma distância de xv têm a mesma imagem; se f(x) > 0 entre as raízes, a parábola abre para baixo (máximo).\nPasso 1: achar xv. xv = (−3 + 11) ÷ 2 = 8 ÷ 2 = 4.\nPasso 2: ver a concavidade. Como x = 0 está entre −3 e 11 e f(0) = 15 > 0, a curva abre para baixo e tem máximo em x = 4.\nPasso 3: aplicar simetria em x = 4. De 0 a 4 são 4 unidades; somando 4 chega-se a x = 8, logo f(8) = f(0) = 15.\nConclusão: o máximo ocorre em x = 4 e f(8) = 15, tudo confirmado pela simetria sem precisar achar a, b e c.\nRegra rápida: na parábola, xv é a média das raízes e dois valores de x cuja soma dá 2 × xv têm a mesma imagem.",
  "pegadinha": "Achar que faltam dados para descobrir f(8) ou não perceber que f(0) > 0 entre as raízes força concavidade para baixo.",
  "conhecimento": "A parábola é simétrica em relação a xv = (x₁ + x₂) ÷ 2, garantindo f(x) igual para valores equidistantes do vértice.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-10",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Domínio e imagem da função do 2º grau",
  "subassunto": "Conjunto imagem com concavidade para baixo",
  "dificuldade": 5,
  "raciocinio": "Calcule xv e yv e observe que a < 0 transforma yv no teto da imagem, não no piso.",
  "enunciado": "Para a função quadrática f: ℝ → ℝ dada por f(x) = −x² + 6x − 5, o domínio é o conjunto dos números reais, o vértice ocorre em x = 3 e o conjunto imagem é o intervalo [4, +∞).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine o jato de água de um chafariz subindo até 4 metros de altura e depois caindo. Todas as alturas que a água alcança ficam de 4 metros para baixo, nunca acima desse teto.\nFórmula: o domínio de toda função quadrática real é ℝ. O vértice tem xv = −b ÷ (2 × a) e yv = f(xv). Com a < 0 (concavidade para baixo), yv é o máximo e a imagem é (−∞, yv].\nPasso 1: achar xv com a = −1 e b = 6. xv = −6 ÷ (2 × (−1)) = −6 ÷ (−2) = 3.\nPasso 2: calcular yv substituindo x = 3 (o menos fica fora do quadrado). yv = −(3²) + 6 × 3 − 5 = −9 + 18 − 5 = 4.\nPasso 3: montar a imagem olhando o sinal de a. Como a = −1 < 0, os valores de y vão de 4 para baixo: (−∞, 4].\nConclusão: domínio ℝ, xv = 3 e yv = 4 estão certos, mas a imagem é (−∞, 4], não [4, +∞). O intervalo errado surge de tratar o vértice de uma parábola com a < 0 como ponto de mínimo.\nRegra rápida: com a > 0, a imagem é [yv, +∞); com a < 0, a imagem é (−∞, yv].",
  "pegadinha": "Acertar o cálculo de xv = 3 e yv = 4, mas inverter o sentido da imagem ignorando que a = −1 < 0.",
  "conhecimento": "Na função quadrática de ℝ em ℝ com a < 0, o vértice é ponto de máximo e o conjunto imagem é (−∞, yv].",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-11",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Coeficientes da parábola",
  "subassunto": "Coeficiente b = 0 e simetria em relação ao eixo y",
  "dificuldade": 5,
  "raciocinio": "Relacione simetria no eixo y com xv = 0, deduzindo b = 0, vértice em (0, c) e soma das raízes nula.",
  "enunciado": "Sempre que o gráfico da função quadrática f(x) = ax² + bx + c é simétrico em relação ao eixo y, tem-se necessariamente b = 0, vértice em (0, c) e, havendo duas raízes reais distintas, elas são opostas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um espelho em pé exatamente sobre o eixo vertical y. Para a parábola refletir igual dos dois lados desse espelho, sua ponta (vértice) precisa ficar encostada no espelho, e qualquer corte à direita terá um corte idêntico à esquerda.\nRegra: o eixo de simetria da parábola é xv = −b ÷ (2 × a). Se o eixo de simetria é o eixo y (x = 0), então −b ÷ (2 × a) = 0, obrigando b = 0 (pois a ≠ 0). Com b = 0, temos f(x) = ax² + c, o vértice fica em (0, f(0)) = (0, c) e a soma das raízes vale S = −b ÷ a = 0, forçando x₁ = −x₂ quando há duas raízes reais distintas.\nConclusão: todas as três consequências decorrem necessariamente da simetria em relação ao eixo y, mesmo com palavras fortes como “sempre” e “necessariamente”.\nRegra rápida: parábola simétrica no eixo y equivale a b = 0, vértice em (0, c) e raízes reais simétricas (+r e −r).",
  "pegadinha": "Marcar errado por causa de “sempre” e “necessariamente” ou não conectar b = 0 à soma nula das raízes.",
  "conhecimento": "Simetria da parábola em relação ao eixo y implica xv = 0, b = 0, vértice em (0, c) e raízes reais distintas opostas.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-11-12",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Domínio, contradomínio e imagem",
  "subassunto": "Cálculo do conjunto imagem sem repetição de elementos",
  "dificuldade": 5,
  "raciocinio": "Calcule f(x) para cada um dos cinco valores de A e conte apenas os resultados distintos.",
  "enunciado": "Considere a função f: A → B definida por f(x) = x² − 2x + 3, com domínio A = {−1, 0, 1, 2, 3} e contradomínio B = {1, 2, 3, 4, 5, 6}. Nesse caso, o conjunto imagem de f contém exatamente 5 elementos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine pesar 5 caixas numa balança. Se duas empatam em 3 kg e outras duas em 6 kg, a lista de pesos diferentes tem menos números do que o total de caixas.\nFórmula: a imagem reúne os valores distintos de f(x) ao trocar x por cada elemento do domínio A. Em conjuntos, repetições contam uma única vez.\nPasso 1: calcular f(−1), f(0) e f(1). f(−1) = (−1)² − 2 × (−1) + 3 = 1 + 2 + 3 = 6; f(0) = 0² − 2 × 0 + 3 = 3; f(1) = 1² − 2 × 1 + 3 = 2.\nPasso 2: calcular f(2) e f(3). f(2) = 2² − 2 × 2 + 3 = 4 − 4 + 3 = 3; f(3) = 3² − 2 × 3 + 3 = 9 − 6 + 3 = 6.\nPasso 3: listar sem repetir. Im = {2, 3, 6}, subconjunto de B, com exatamente 3 elementos.\nConclusão: a imagem tem 3 elementos, e não 5. O erro nasce de supor que 5 valores no domínio geram 5 resultados distintos na imagem, sem testar as repetições.\nRegra rápida: substitua todos os valores do domínio em f(x) e elimine resultados repetidos para formar a imagem.",
  "pegadinha": "Assumir que um domínio com 5 elementos gera uma imagem com 5 elementos sem verificar valores de x que empatam em f(x).",
  "conhecimento": "O conjunto imagem reúne apenas os valores distintos assumidos por f(x) para x pertencente ao domínio.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-01",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Condição da base na definição e crescimento",
  "dificuldade": 5,
  "raciocinio": "Exigir base maior que 1 para função exponencial crescente, descartando base igual a 1 ou entre 0 e 1.",
  "enunciado": "Para que f(x) = (k² − 3)ˣ defina uma função exponencial real crescente, é condição suficiente que k seja um número real estritamente maior que √3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa receita que multiplica o volume a cada hora; para crescer, o fator precisa ser maior que 1, pois multiplicar por 1 mantém parado e multiplicar por menos de 1 encolhe.\nFórmula: em f(x) = bˣ (b é a base e x é o expoente), a exponencial exige b > 0 e b ≠ 1; para ser crescente, ela exige b > 1.\nPasso 1: impor a condição de crescimento na base b = k² − 3. Fazemos k² − 3 > 1, o que dá k² > 4.\nPasso 2: resolver k² > 4 para valores positivos de k. Obtemos k > 2 (pois 2² = 4).\nPasso 3: testar um número maior que √3 (≈ 1,73), como k = 2. A base fica 2² − 3 = 1, violando b ≠ 1; com k = 1,8, a base fica 0,24, que é decrescente.\nConclusão: k > √3 não garante função exponencial crescente, pois inclui base 1 e base entre 0 e 1; o erro vem de testar só b > 0 e esquecer b > 1.\nRegra rápida: exponencial crescente exige base estritamente maior que 1, nunca apenas maior que 0.",
  "pegadinha": "Confundir a condição de base positiva (b > 0) com a condição de crescimento (b > 1) e esquecer que b = 1 é proibido.",
  "conhecimento": "A função exponencial f(x) = bˣ existe para b > 0 e b ≠ 1, sendo crescente somente quando b > 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-02",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Comparação de gráficos de bases diferentes",
  "dificuldade": 5,
  "raciocinio": "Verificar a interseção em (0, 1) e inverter a desigualdade entre bases maiores que 1 quando x é negativo.",
  "enunciado": "No plano cartesiano, os gráficos de f(x) = 3ˣ e g(x) = 9ˣ se interceptam apenas no ponto (0, 1), e a curva de f(x) permanece acima da curva de g(x) para todo x real negativo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine dois carros que cruzam a linha de largada juntos; depois da linha o mais potente dispara na frente, mas antes da linha ele vinha mais atrás.\nFórmula: para b > 1, o gráfico de bˣ passa por (0, 1); com expoente negativo, b⁻ⁿ = 1 ÷ bⁿ, então base maior gera denominador maior e resultado menor.\nPasso 1: achar onde as curvas se encontram igualando 3ˣ = 9ˣ. Como 9 = 3², temos 3ˣ = 3²ˣ, logo x = 2x, o que só ocorre em x = 0, com y = 3⁰ = 1.\nPasso 2: testar um expoente negativo, como x = −1. Temos f(−1) = 3⁻¹ = 1 ÷ 3 ≈ 0,33 e g(−1) = 9⁻¹ = 1 ÷ 9 ≈ 0,11.\nPasso 3: comparar para qualquer x < 0. Como x < 0, vale 2x < x; com base 3 > 1, resulta 3²ˣ < 3ˣ, ou seja, 9ˣ < 3ˣ.\nConclusão: as curvas se cruzam somente em (0, 1) e 3ˣ fica acima de 9ˣ em todo o semieixo negativo, exatamente como afirmado.\nRegra rápida: com bases maiores que 1, a menor base fica por cima para x < 0 e por baixo para x > 0.",
  "pegadinha": "Achar que, por 9 ser maior que 3, o gráfico de 9ˣ fica sempre acima do gráfico de 3ˣ, inclusive para x negativo.",
  "conhecimento": "Gráficos de exponenciais crescentes cruzam-se em (0, 1) e invertem sua posição relativa quando o expoente muda de sinal.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-03",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Imagem, intercepto e assíntota com translação vertical",
  "dificuldade": 5,
  "raciocinio": "Deslocar a imagem de 2ˣ (y > 0) em −5 unidades e calcular f(0) lembrando que 2⁰ = 1.",
  "enunciado": "A função real f(x) = 2ˣ − 5 tem imagem dada por {y ∈ ℝ | y > −5}, intercepta o eixo das ordenadas no ponto (0, −4) e nunca atinge o valor −5, qualquer que seja o número real x.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num elevador com um batente no andar −5; ele pode descer muito perto desse nível, mas o batente nunca deixa a cabine encostar no −5.\nFórmula: na exponencial pura 2ˣ, o resultado é sempre positivo (2ˣ > 0); somar ou subtrair uma constante desloca toda a imagem e o ponto de corte no eixo y.\nPasso 1: obter a imagem partindo de 2ˣ > 0. Subtraindo 5 dos dois lados, obtemos 2ˣ − 5 > −5, logo y > −5.\nPasso 2: achar onde corta o eixo y substituindo x = 0. Calculamos f(0) = 2⁰ − 5 = 1 − 5 = −4, dando o ponto (0, −4).\nPasso 3: testar se f(x) pode valer −5. Fazendo 2ˣ − 5 = −5, obtemos 2ˣ = 0, que não tem solução real porque potência de base positiva nunca zera.\nConclusão: a imagem é {y ∈ ℝ | y > −5}, o corte no eixo y ocorre em (0, −4) e o valor −5 nunca é atingido.\nRegra rápida: em aˣ + b (com a > 0 e a ≠ 1), a imagem fica acima de b e o corte no eixo y é sempre (0, 1 + b).",
  "pegadinha": "Trocar o corte no eixo y para (0, −5) como se fosse função do 1º grau, esquecendo que 2⁰ vale 1.",
  "conhecimento": "A translação vertical em f(x) = aˣ + b desloca a assíntota para y = b, a imagem para y > b e o intercepto para (0, 1 + b).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-04",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Sinal negativo multiplicando a potência e crescimento",
  "dificuldade": 5,
  "raciocinio": "Verificar que multiplicar uma exponencial decrescente por −1 inverte seu comportamento para crescente.",
  "enunciado": "Por possuir base compreendida entre 0 e 1, a função real f(x) = −(1/2)ˣ é estritamente decrescente em todo o seu domínio e tem conjunto imagem formado apenas por números reais negativos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma dívida no banco que cai pela metade todo mês (de −100 para −50 e depois −25); embora o valor continue negativo, seu saldo está subindo em direção a zero.\nFórmula: uma função é crescente quando, ao aumentar x, o valor de f(x) também aumenta; o sinal de menos fora da potência espelha o gráfico abaixo do eixo x.\nPasso 1: calcular valores crescentes de x em f(x) = −(1/2)ˣ. Para x = 0, f(0) = −1; para x = 1, f(1) = −0,5; para x = 2, f(2) = −0,25.\nPasso 2: observar a ordem dos resultados. Como −1 < −0,5 < −0,25, os valores de f(x) aumentam quando x aumenta, logo a função é estritamente crescente.\nPasso 3: checar a imagem. Como (1/2)ˣ é sempre positivo, −(1/2)ˣ é sempre negativo, então a imagem é mesmo {y ∈ ℝ | y < 0}.\nConclusão: a imagem está correta, mas a função é crescente, não decrescente; o erro nasce de olhar só a base 1/2 e ignorar que o sinal negativo inverte o crescimento.\nRegra rápida: sinal negativo na frente da exponencial troca crescente por decrescente e vice-versa.",
  "pegadinha": "Olhar apenas para a base 1/2 entre 0 e 1 e classificar como decrescente, ignorando o fator −1 externo.",
  "conhecimento": "Multiplicar uma função exponencial por número negativo reflete seu gráfico no eixo x, invertendo a monotonia e o sinal da imagem.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-05",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Constante e e expoente negativo",
  "dificuldade": 5,
  "raciocinio": "Usar e ≈ 2,718 > 1 para identificar decrescimento em e⁻ˣ e aplicar a regra de sinais no cálculo de f(−1).",
  "enunciado": "Considere f(x) = 5 · e⁻ˣ, em que e ≈ 2,718 é a constante matemática de base natural. Essa função é estritamente decrescente em ℝ, corta o eixo das ordenadas em (0, 5) e satisfaz f(−1) < 2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num café esfriando com o tempo; se você avança no relógio ele fica mais frio, mas se voltar no tempo para antes de agora ele estava muito mais quente.\nFórmula: com e ≈ 2,718 > 1, temos e⁻ˣ = (1 ÷ e)ˣ, cuja base 1 ÷ e ≈ 0,368 fica entre 0 e 1, indicando decrescimento; além disso, −(−1) = +1.\nPasso 1: confirmar o comportamento e o corte no eixo y. Como a base efetiva 1 ÷ e está entre 0 e 1, a função decresce; em x = 0, f(0) = 5 × e⁰ = 5 × 1 = 5.\nPasso 2: substituir x = −1 em f(x) = 5 · e⁻ˣ, cuidando do duplo sinal negativo. Fica f(−1) = 5 × e⁻⁽⁻¹⁾ = 5 × e¹.\nPasso 3: multiplicar usando e ≈ 2,718. Obtemos f(−1) ≈ 5 × 2,718 = 13,59.\nConclusão: o valor de f(−1) é cerca de 13,59, bem acima de 2; o número menor que 2 surge quando se esquece o jogo de sinais e se calcula 5 ÷ 2,718 ≈ 1,84.\nRegra rápida: em expoente −x, substituir x negativo deixa o expoente positivo e faz o valor crescer.",
  "pegadinha": "Esquecer o jogo de sinais ao substituir x = −1 em e⁻ˣ e calcular 5 ÷ e ≈ 1,84 em vez de 5 × e ≈ 13,59.",
  "conhecimento": "A constante e ≈ 2,718 é maior que 1, tornando e⁻ˣ decrescente, e o sinal negativo no expoente inverte o sinal da entrada.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-06",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Definição, condição da base e casos especiais",
  "dificuldade": 5,
  "raciocinio": "Usar a definição e b > 0 para achar b = 2, calcular os logaritmos negativos e respeitar o sinal na subtração.",
  "enunciado": "Se o logaritmo de 16 na base b vale 4, então, adotando-se a base 10 quando omitida, o valor de (log de 0,125 na base b) − log 0,01 + (log de 1 na base b) é igual a −1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa escada com térreo e subsolo; o logaritmo conta quantos degraus de potência você subiu ou desceu, dando negativo abaixo de 1 e zero no próprio 1.\nFórmula: log de a na base b vale c quando bᶜ = a (a é o logaritmando, b é a base com b > 0 e b ≠ 1, e c é o expoente); ela serve para achar a base e cada termo.\nPasso 1: achar a base b em b⁴ = 16. Como 2⁴ = 16 e a base não pode ser negativa (descarta-se −2), temos b = 2.\nPasso 2: calcular cada termo. 0,125 = 1 ÷ 8 = 2⁻³, logo log₂ 0,125 = −3; 0,01 = 1 ÷ 100 = 10⁻², logo log 0,01 = −2; e log₂ 1 = 0.\nPasso 3: juntar os termos respeitando os sinais. (−3) − (−2) + 0 = −3 + 2 + 0 = −1.\nConclusão: a expressão vale exatamente −1, confirmando a afirmação; quem esquece de trocar o sinal em −(−2) acha −5.\nRegra rápida: transforme decimais em potências de expoente negativo e redobre a atenção ao subtrair um número negativo.",
  "pegadinha": "Errar o sinal ao subtrair log 0,01 = −2 (fazendo −3 − 2 = −5) ou confundir log₂ 1 com 1.",
  "conhecimento": "Pela definição bᶜ = a (com b > 0 e b ≠ 1), logaritmos de números entre 0 e 1 em base maior que 1 são negativos e log de 1 é 0.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-07",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Estimativa de logaritmos não exatos por intervalos",
  "dificuldade": 5,
  "raciocinio": "Enquadrar cada logaritmo entre potências inteiras consecutivas de sua própria base antes de comparar.",
  "enunciado": "Os números reais a = log₃ 100 e b = log₂ 40 não são inteiros; além disso, a está compreendido entre 4 e 5 e é estritamente maior que b.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em empilhar caixas para atingir uma altura; caixas menores (base 2) precisam de mais unidades empilhadas do que caixas maiores (base 3), mesmo para uma altura menor.\nFórmula: se bⁿ < x < bⁿ⁺¹ (com base b > 1), então o logaritmo de x na base b fica estritamente entre os inteiros n e n + 1.\nPasso 1: enquadrar a = log₃ 100 usando potências de 3. Como 3⁴ = 81 e 3⁵ = 243, e 81 < 100 < 243, concluímos que 4 < a < 5.\nPasso 2: enquadrar b = log₂ 40 usando potências de 2. Como 2⁵ = 32 e 2⁶ = 64, e 32 < 40 < 64, concluímos que 5 < b < 6.\nPasso 3: comparar os dois intervalos. Como a < 5 e b > 5, temos necessariamente a < b.\nConclusão: o valor de a realmente fica entre 4 e 5, mas é menor que b, não maior; o descuido vem de comparar apenas 100 > 40 ignorando que as bases são diferentes.\nRegra rápida: nunca compare logaritmos de bases diferentes só pelo tamanho do logaritmando; enquadre cada um nas potências da própria base.",
  "pegadinha": "Julgar que log₃ 100 > log₂ 40 apenas porque 100 é maior que 40, ignorando a diferença entre as bases 3 e 2.",
  "conhecimento": "Logaritmos não exatos são enquadrados identificando as duas potências consecutivas da base que cercam o logaritmando.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-08",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Propriedade do quociente e expoente fracionário",
  "dificuldade": 5,
  "raciocinio": "Converter a subtração de logaritmos em razão x ÷ y, calcular 27^(2/3) = 9 e resolver o sistema com x − y = 40.",
  "enunciado": "Se dois números reais positivos x e y satisfazem simultaneamente log₂₇ x − log₂₇ y = 2/3 e x − y = 40, então a soma x + y é igual a 50.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine dividir uma verba entre duas equipes em que uma recebe 9 partes e a outra 1 parte; a diferença entre elas equivale a 8 partes iguais.\nFórmula: logₐ x − logₐ y = logₐ(x ÷ y) (a é a base comum, x e y são números positivos); ela serve para juntar dois logaritmos na razão x ÷ y.\nPasso 1: juntar os logaritmos em uma fração. log₂₇(x ÷ y) = 2/3.\nPasso 2: aplicar a definição escrevendo 27 = 3³. Temos x ÷ y = 27 elevado a 2/3 = (3³) elevado a 2/3 = 3² = 9, logo x = 9y.\nPasso 3: substituir x = 9y em x − y = 40. Fica 9y − y = 40, então 8y = 40, dando y = 5 e x = 9 × 5 = 45.\nPasso 4: calcular a soma pedida. x + y = 45 + 5 = 50.\nConclusão: a soma é exatamente 50; quem confunde potência com multiplicação faz 27 × 2 ÷ 3 = 18 e chega a um valor errado.\nRegra rápida: subtração de logaritmos de mesma base vira divisão; em expoente fracionário, fatore a base para cortar o denominador.",
  "pegadinha": "Calcular 27 elevado a 2/3 multiplicando 27 por 2/3 (= 18) em vez de extrair a raiz cúbica e elevar ao quadrado (= 9).",
  "conhecimento": "A diferença de logaritmos de mesma base corresponde ao logaritmo do quociente dos logaritmandos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-09",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Desdobramento log 5 = 1 − log 2 e composição decimal",
  "dificuldade": 5,
  "raciocinio": "Usar log 5 = 1 − log 2 e decompor 250 = 1.000 ÷ 4 (ou 5² × 10) sem esquecer de multiplicar log 2 por 2.",
  "enunciado": "Adotando-se a aproximação log 2 = 0,30 na base decimal, conclui-se que log 5 = 0,70 e que o valor aproximado de log 250 é 2,70.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em trocar uma nota de 10 reais em duas de 5; saber o valor de 2 permite achar o de 5 tirando do 10, mas ao dividir por 4 é preciso descontar o 2 duas vezes.\nFórmula: na base 10, log 10 = 1, log(b ÷ c) = log b − log c e log(bⁿ) = n × log b; daí vem o atalho log 5 = log(10 ÷ 2) = 1 − log 2.\nPasso 1: conferir log 5. Fazemos log 5 = 1 − 0,30 = 0,70 (primeira parte correta).\nPasso 2: reescrever 250 usando potências de 10 e 2. Como 250 = 1.000 ÷ 4 = 10³ ÷ 2², aplicamos quociente e potência: log 250 = log 10³ − log 2² = 3 − 2 × log 2.\nPasso 3: substituir log 2 = 0,30. Obtemos log 250 = 3 − 2 × 0,30 = 3 − 0,60 = 2,40.\nConclusão: o valor aproximado de log 250 é 2,40, e não 2,70; o número 2,70 é o valor de log 500 e aparece quando se subtrai log 2 apenas uma vez em vez de duas.\nRegra rápida: em 250 = 1.000 ÷ 4, lembre que 4 = 2², então subtraia duas vezes o log 2 do número 3.",
  "pegadinha": "Fazer log 250 = 3 − 0,30 = 2,70, esquecendo que 1.000 ÷ 250 = 4 = 2² exige subtrair 2 × log 2.",
  "conhecimento": "Na base 10, log 5 = 1 − log 2 e números compostos por 5 e potências de 10 podem ser escritos em função de log 2.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-10",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Combinação de produto/quociente e erro da soma no logaritmando",
  "dificuldade": 5,
  "raciocinio": "Conferir que a soma/subtração externa vira produto/quociente interno, mas não existe regra para abrir log(a + b).",
  "enunciado": "A expressão log₂ 20 + log₂ 6 − log₂ 15 − log₂ 2 equivale a 2; contudo, pelo mesmo raciocínio aditivo, log₂(12 + 4) pode ser decomposto como log₂ 12 + log₂ 4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em cupons que multiplicam e dividem o valor de uma compra; somar ou tirar cupons combina os fatores por multiplicação e divisão, nunca somando os preços dentro de um só cupom.\nFórmula: logₐ b + logₐ c − logₐ d − logₐ e = logₐ((b × c) ÷ (d × e)); atenção: não existe propriedade para abrir logₐ(b + c).\nPasso 1: calcular a primeira expressão colocando os termos somados no numerador e os subtraídos no denominador. (20 × 6) ÷ (15 × 2) = 120 ÷ 30 = 4.\nPasso 2: achar o logaritmo de 4 na base 2. Como 2² = 4, a primeira parte vale 2 (correta).\nPasso 3: testar a segunda igualdade. De um lado, log₂(12 + 4) = log₂ 16 = 4; do outro, log₂ 12 + log₂ 4 = log₂(12 × 4) = log₂ 48, que fica entre 5 e 6 (pois 2⁵ = 32 e 2⁶ = 64).\nConclusão: 4 é diferente de log₂ 48, tornando falsa a decomposição final; o erro é estender a regra do produto para uma soma dentro dos parênteses.\nRegra rápida: soma fora do logaritmo vira multiplicação dentro; soma dentro do logaritmo não se separa.",
  "pegadinha": "Aceitar a falsa distributiva log(a + b) = log a + log b após confirmar corretamente a primeira conta.",
  "conhecimento": "Logaritmo converte multiplicação em soma e divisão em subtração, mas não se distribui sobre adição no logaritmando.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-11",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Propriedade da potência na base e no logaritmando",
  "dificuldade": 5,
  "raciocinio": "Fatorar base e logaritmando na mesma potência prima e aplicar expoente do logaritmando dividido pelo expoente da base.",
  "enunciado": "Sendo x = log₈(1/32) e y = log₂₅ 125, conclui-se que x é um número racional negativo, y supera 1 e o produto x · y é exatamente igual a −5/2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em duas engrenagens ligadas; quando você mede o giro das duas usando a mesma referência de dentes, a razão entre os giros sai direta.\nFórmula: quando base e logaritmando são potências do mesmo número, log de aⁿ na base aᵐ vale n ÷ m (expoente de cima dividido pelo expoente da base).\nPasso 1: calcular x = log₈(1/32) na base comum 2. Como 8 = 2³ e 1/32 = 2⁻⁵, temos x = (−5) ÷ 3 = −5/3 (racional negativo).\nPasso 2: calcular y = log₂₅ 125 na base comum 5. Como 25 = 5² e 125 = 5³, temos y = 3 ÷ 2 = 1,5 (maior que 1).\nPasso 3: multiplicar x por y. (−5/3) × (3/2) = (−15) ÷ 6 = −5/2 (os fatores 3 se cancelam).\nConclusão: todas as três partes batem com o enunciado; quem inverte a fração e põe o expoente da base em cima acha (−3/5) × (2/3) = −2/5.\nRegra rápida: expoente do logaritmando sobe no numerador; expoente da base desce para o denominador.",
  "pegadinha": "Inverter a razão dos expoentes (colocando o expoente da base no numerador) ou esquecer o sinal negativo de 1/32 = 2⁻⁵.",
  "conhecimento": "Pelo desdobramento da propriedade da potência, o logaritmo de aⁿ na base aᵐ equivale a n ÷ m.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-12-12",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmos",
  "subassunto": "Mudança de base combinada com produto e potência",
  "dificuldade": 5,
  "raciocinio": "Passar log₆ 20 para a base 5, fatorar 20 = 2² × 5 e 6 = 2 × 3 e usar log₅ 5 = 1.",
  "enunciado": "Admitindo-se que log₅ 2 = a e log₅ 3 = b, é correto expressar log₆ 20 em função de a e b por meio da razão (2a + 1) ÷ (a + b).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine medir uma receita numa xícara desconhecida usando uma xícara padrão que você tem em casa; você divide o ingrediente desejado pela capacidade da xícara nova.\nFórmula: log de N na base B = (log de N na base C) ÷ (log de B na base C), em que N é o logaritmando, B a base antiga e C a base nova; ela passa tudo para a base 5.\nPasso 1: trocar log₆ 20 para a base 5 (a mesma dos dados). Fica log₆ 20 = (log₅ 20) ÷ (log₅ 6).\nPasso 2: abrir o numerador fatorando 20 = 2² × 5. Temos log₅ 20 = log₅ 2² + log₅ 5 = 2 × log₅ 2 + 1 = 2a + 1.\nPasso 3: abrir o denominador fatorando 6 = 2 × 3. Temos log₅ 6 = log₅ 2 + log₅ 3 = a + b.\nPasso 4: montar a razão final. log₆ 20 = (2a + 1) ÷ (a + b).\nConclusão: a expressão algébrica está exatamente correta; os erros comuns são inverter a fração ou esquecer o +1 vindo de log₅ 5.\nRegra rápida: na mudança de base, o logaritmando vai em cima, a base antiga vai embaixo e log da base na própria base vale 1.",
  "pegadinha": "Esquecer o termo +1 correspondente a log₅ 5 ao fatorar 20 = 2² × 5 ou inverter numerador e denominador na mudança de base.",
  "conhecimento": "A mudança de base permite reescrever qualquer logaritmo na base fornecida nos dados, combinando-se com fatoração e propriedades operatórias.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-01",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Definição de logaritmo",
  "subassunto": "Logaritmo negativo com logaritmando decimal e expressão algébrica",
  "dificuldade": 5,
  "raciocinio": "Transformar cada decimal em potência de expoente negativo da base e substituir com cuidado nos sinais.",
  "enunciado": "Considere os números reais x = log₅ 0,04 e y = log₂ 0,125. Nessas condições, o valor numérico da expressão x² − y é estritamente igual a 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um termômetro abaixo de zero. Quando você precisa dividir 1 pela base repetidas vezes para chegar a um número decimal pequeno, o expoente desce para o lado negativo.\nFórmula: log de a na base b = c significa b elevado a c = a, em que b é a base, a é o logaritmando e c é o expoente procurado. Ela transforma cada logaritmo em uma potência conhecida.\nPasso 1: transformar os decimais em frações. 0,04 = 4 ÷ 100 = 1 ÷ 25 = 5⁻² e 0,125 = 125 ÷ 1.000 = 1 ÷ 8 = 2⁻³.\nPasso 2: achar x e y pela definição. x = log₅ 5⁻² = −2 e y = log₂ 2⁻³ = −3.\nPasso 3: substituir na expressão x² − y cuidando dos sinais. (−2)² − (−3) = 4 + 3 = 7.\nConclusão: o resultado final é 7, exatamente o que a frase afirmou.\nRegra rápida: decimal menor que 1 em base maior que 1 gera logaritmo negativo; ao substituir, proteja o sinal com parênteses.",
  "pegadinha": "Errar o sinal ao elevar −2 ao quadrado ou ao subtrair o valor negativo −3.",
  "conhecimento": "Pela definição, log de a na base b = c equivale a b elevado a c = a, admitindo expoentes negativos quando 0 < a < 1 e b > 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-02",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Definição e condição de existência",
  "subassunto": "Determinação da base desconhecida com descarte de raiz negativa",
  "dificuldade": 5,
  "raciocinio": "Resolver b² = 16 pela definição e aplicar a condição de existência da base (b > 0 e b ≠ 1).",
  "enunciado": "No conjunto dos números reais, a igualdade log de 16 na base b = 2 admite exatamente dois valores válidos para a base b, cuja soma resulta em zero.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em achar o lado de um piso quadrado de 16 m². A conta do quadrado gera +4 e −4, mas um piso real não pode ter lado negativo; na base do logaritmo existe a mesma trava.\nFórmula: log de a na base b = c equivale a b elevado a c = a, com condição de existência obrigatória: a > 0, b > 0 e b ≠ 1. Ela impede bases negativas ou iguais a 1.\nPasso 1: aplicar a definição na igualdade. b² = 16.\nPasso 2: resolver a equação do segundo grau. b = 4 ou b = −4.\nPasso 3: testar a condição de existência da base (b > 0 e b ≠ 1). O valor b = 4 serve, mas b = −4 é proibido e deve ser descartado.\nConclusão: existe apenas um valor válido para b (o 4), e não dois. Quem afirmou dois valores com soma zero esqueceu a restrição b > 0.\nRegra rápida: achou raiz negativa para a base do logaritmo, descarte na hora pela condição de existência.",
  "pegadinha": "Aceitar b = −4 como solução de b² = 16 e somar 4 + (−4) = 0, esquecendo que a base precisa ser positiva.",
  "conhecimento": "A base de um logaritmo real deve satisfazer simultaneamente b > 0 e b ≠ 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-03",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Casos especiais de logaritmos",
  "subassunto": "Identidades log de b na base b = 1 e log de 1 na base b = 0 com restrição na base",
  "dificuldade": 5,
  "raciocinio": "Confirmar que k > 1 garante a existência da base e substituir os dois casos especiais na expressão.",
  "enunciado": "Para qualquer número real k estritamente maior que 1, o valor da expressão (log de k na base k + log de 1 na base k) × log₁₀ 100 independe de k e é sempre igual a 2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma régua que marca 0 no ponto de partida e 1 no primeiro passo padrão. Qualquer que seja o tamanho do passo escolhido acima de 1, essas duas marcas nunca mudam de lugar.\nFórmula: para qualquer base b > 0 e b ≠ 1, valem os casos especiais log de b na base b = 1 e log de 1 na base b = 0, além da definição 10 elevado a c = 100. Elas resolvem sem precisar saber k.\nPasso 1: conferir a condição de existência da base. Como k > 1, garante-se k > 0 e k ≠ 1, então todos os logaritmos existem.\nPasso 2: aplicar os casos especiais dentro dos parênteses. log de k na base k = 1 e log de 1 na base k = 0; somando, 1 + 0 = 1.\nPasso 3: calcular o logaritmo decimal e multiplicar. Como 10² = 100, log₁₀ 100 = 2; logo, 1 × 2 = 2.\nConclusão: o resultado dá 2 para todo k > 1, confirmando a afirmação.\nRegra rápida: base igual ao logaritmando vale 1 e logaritmo de 1 vale 0, desde que a base seja positiva e diferente de 1.",
  "pegadinha": "Desconfiar das palavras “qualquer” e “sempre”, sem notar que k > 1 já exclui o caso proibido k = 1.",
  "conhecimento": "Para toda base válida (b > 0 e b ≠ 1), tem-se sempre log de b na base b = 1 e log de 1 na base b = 0.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-04",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmo não exato",
  "subassunto": "Enquadramento de dois logaritmos entre inteiros consecutivos e soma de intervalos",
  "dificuldade": 5,
  "raciocinio": "Cercar cada logaritmando entre duas potências consecutivas da respectiva base e somar os extremos.",
  "enunciado": "Sem recorrer a aproximações decimais prontas, conclui-se que o número real M = log₃ 50 + log₄ 20 situa-se estritamente entre os números inteiros 5 e 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine saber apenas entre quais andares duas pessoas moram, sem o número exato. Se uma está entre o 3º e o 4º e a outra entre o 2º e o 3º, a soma fica entre 5 e 7.\nFórmula: se a base b > 1 e b elevado a n < a < b elevado a (n + 1), então n < log de a na base b < n + 1. Essa regra enquadra logaritmos não exatos entre dois inteiros vizinhos.\nPasso 1: enquadrar log₃ 50 usando potências de 3. Como 3³ = 27 e 3⁴ = 81, temos 27 < 50 < 81, logo 3 < log₃ 50 < 4.\nPasso 2: enquadrar log₄ 20 usando potências de 4. Como 4² = 16 e 4³ = 64, temos 16 < 20 < 64, logo 2 < log₄ 20 < 3.\nPasso 3: somar os menores extremos e os maiores extremos. 3 + 2 < M < 4 + 3, resultando em 5 < M < 7.\nConclusão: M está mesmo estritamente entre 5 e 7, validando a afirmação.\nRegra rápida: para logaritmo não exato, cerque o número entre duas potências seguidas da base e opere os extremos.",
  "pegadinha": "Tentar somar as bases ou os logaritmandos diretamente, ou errar as potências de 3 e de 4.",
  "conhecimento": "Quando um logaritmo em base b > 1 não é exato, seu valor fica entre os dois expoentes inteiros consecutivos cujas potências cercam o logaritmando.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-05",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Logaritmo não exato",
  "subassunto": "Enquadramento de logaritmo decimal e comparação com logaritmo exato",
  "dificuldade": 5,
  "raciocinio": "Enquadrar log₁₀ 5.000 entre 3 e 4, calcular log₂ 16 = 4 e verificar o sinal da diferença.",
  "enunciado": "No conjunto dos números reais, a diferença log₁₀ 5.000 − log₂ 16 resulta em um valor estritamente positivo, compreendido entre 0 e 1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em encher um balde de 4 litros usando um galão que tem mais de 3 litros, mas menos de 4 litros. Sempre vai faltar água para completar o balde, deixando a diferença negativa.\nFórmula: na base b > 1, se b elevado a n < a < b elevado a (n + 1), então n < log de a na base b < n + 1; e log₂ a = c significa 2 elevado a c = a. Isso permite comparar os dois termos.\nPasso 1: enquadrar log₁₀ 5.000 entre potências de 10. Como 10³ = 1.000 e 10⁴ = 10.000, temos 3 < log₁₀ 5.000 < 4.\nPasso 2: calcular log₂ 16 pela definição. Como 2⁴ = 16, temos log₂ 16 = 4.\nPasso 3: subtrair 4 dos extremos do intervalo. 3 − 4 < log₁₀ 5.000 − 4 < 4 − 4, ou seja, entre −1 e 0.\nConclusão: a diferença é negativa (entre −1 e 0), não positiva. O erro nasce de contar os 4 algarismos de 5.000 e achar que log₁₀ 5.000 passa de 4.\nRegra rápida: número com 4 algarismos fica abaixo de 10⁴, então seu logaritmo na base 10 está entre 3 e 4.",
  "pegadinha": "Confundir a quantidade de algarismos de 5.000 (quatro) com o inteiro imediatamente inferior ao seu logaritmo decimal.",
  "conhecimento": "Na base 10, qualquer número entre 1.000 e 10.000 possui logaritmo estritamente entre 3 e 4.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-06",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade do quociente e potência",
  "subassunto": "Subtração de logaritmos na mesma base seguida de desdobramento do expoente da base",
  "dificuldade": 5,
  "raciocinio": "Unir a subtração em um quociente único (192 ÷ 6 = 32) e converter base e logaritmando para potências de 2.",
  "enunciado": "Ao simplificar a expressão K = log₁₆ 192 − log₁₆ 6 pelas propriedades operatórias dos logaritmos, obtém-se exatamente o número racional 5/4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em medir duas peças com réguas diferentes. Primeiro você junta a diferença em uma única divisão; depois converte tudo para a mesma unidade (potências de 2) para comparar os expoentes.\nFórmula: log de b − log de c = log de (b ÷ c) na mesma base, e log na base (a elevado a m) de (b elevado a n) = (n ÷ m) × log de b na base a. Elas reduzem a conta a uma fração.\nPasso 1: aplicar a propriedade do quociente na base 16. log₁₆ 192 − log₁₆ 6 = log₁₆ (192 ÷ 6) = log₁₆ 32.\nPasso 2: reescrever 16 e 32 como potências de 2. 16 = 2⁴ e 32 = 2⁵.\nPasso 3: aplicar o desdobramento da potência. log na base 2⁴ de 2⁵ = (5 ÷ 4) × log₂ 2 = (5 ÷ 4) × 1 = 5/4.\nConclusão: o valor da expressão é 5/4, exatamente o que o enunciado afirmou.\nRegra rápida: expoente do logaritmando vai no numerador e expoente da base vai no denominador.",
  "pegadinha": "Inverter os expoentes ao retirar da base e do logaritmando, chegando erroneamente a 4/5.",
  "conhecimento": "A diferença de logaritmos de mesma base vira logaritmo do quociente, e expoentes na base e no logaritmando saem multiplicando como razão n ÷ m.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-07",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade do quociente",
  "subassunto": "Relação algébrica entre variáveis com expoente fracionário",
  "dificuldade": 5,
  "raciocinio": "Aplicar a propriedade do quociente para obter x ÷ y = 27 elevado a 2/3 e calcular a potência fracionária, sem multiplicar 27 por 2/3.",
  "enunciado": "Se x e y são números reais estritamente positivos que satisfazem a equação log₂₇ x − log₂₇ y = 2/3, então se verifica necessariamente a relação x = 18y.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no crescimento por juros compostos em vez de parcelas fixas. O valor do logaritmo funciona como expoente que aplica raízes e potências na base, nunca como um multiplicador simples.\nFórmula: log de x − log de y = log de (x ÷ y) na mesma base, e log de z na base a = c equivale a a elevado a c = z. Elas transformam a subtração em uma potência da base 27.\nPasso 1: juntar os logaritmos pela propriedade do quociente. log₂₇ (x ÷ y) = 2/3.\nPasso 2: aplicar a definição de logaritmo. x ÷ y = 27 elevado a 2/3.\nPasso 3: calcular a potência fracionária escrevendo 27 = 3³. (3³) elevado a 2/3 = 3² = 9; logo x ÷ y = 9 e x = 9y.\nConclusão: a relação verdadeira é x = 9y, não x = 18y. O número 18 vem do erro de multiplicar 27 × (2 ÷ 3) = 18 em vez de elevar 27 a 2/3.\nRegra rápida: ao tirar o logaritmo, a base sempre recebe o resultado como expoente, jamais como fator de multiplicação.",
  "pegadinha": "Multiplicar a base 27 pela fração 2/3 (achando 18) em vez de calcular a potência 27 elevado a 2/3 (= 9).",
  "conhecimento": "Após reunir a diferença em log de (x ÷ y) na base b = c, obtém-se x ÷ y = b elevado a c.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-08",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade do quociente na base 10",
  "subassunto": "Desdobramento envolvendo log 5 = 1 − log 2 aplicado a múltiplos de 5",
  "dificuldade": 5,
  "raciocinio": "Escrever 250 como 1.000 ÷ 4 (ou 10 × 5²) e aplicar quociente e potência na base 10.",
  "enunciado": "Adotando a base 10 e considerando que log 2 = a, conclui-se que o valor de log 250, expresso unicamente em função de a, corresponde a 3 − 2a.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine calcular o preço de 250 gramas quando você só sabe o preço do quilo (1.000 g) e de um quarto dele. Em vez de quebrar em vários pedacinhos difíceis, você divide 1.000 por 4.\nFórmula: na base 10, log (b ÷ c) = log b − log c e log (b elevado a n) = n × log b, ou ainda log 5 = 1 − log 2. Elas permitem escrever 250 usando apenas potências de 10 e de 2.\nPasso 1: reescrever 250 como quociente de potências de 10 e 2. 250 = 1.000 ÷ 4 = 10³ ÷ 2².\nPasso 2: aplicar as propriedades do quociente e da potência. log 250 = log 10³ − log 2² = 3 × log 10 − 2 × log 2.\nPasso 3: substituir log 10 = 1 e log 2 = a. 3 × 1 − 2 × a = 3 − 2a.\nConclusão: o valor de log 250 em função de a é realmente 3 − 2a.\nRegra rápida: sempre que aparecer 5, 25 ou 250 na base 10, troque por frações de potências de 10 divididas por potências de 2.",
  "pegadinha": "Fatorar 250 = 2 × 5³ e travar por não substituir log 5 por 1 − log 2, ou errar o sinal ao distribuir.",
  "conhecimento": "Na base 10, log 5 = log (10 ÷ 2) = 1 − log 2, o que permite expressar logaritmos de potências e múltiplos de 5 em função de log 2.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-09",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedades do produto e do quociente",
  "subassunto": "Combinação de múltiplas somas e subtrações de logaritmos na mesma base",
  "dificuldade": 5,
  "raciocinio": "Colocar todos os logaritmandos dos termos somados no numerador e todos os dos termos subtraídos no denominador.",
  "enunciado": "Aplicando as propriedades operatórias dos logaritmos na mesma base, verifica-se que o valor da expressão log₂ 12 + log₂ 20 − log₂ 15 − log₂ 4 é igual a 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no caixa de um posto com duas entradas e duas retiradas. Cada sinal de menos representa uma saída que divide o resultado; nenhuma retirada pode virar entrada por descuido de sinal.\nFórmula: log b + log c − log d − log e = log [(b × c) ÷ (d × e)] na mesma base. Todos os termos com sinal de mais multiplicam em cima, e todos os termos com sinal de menos multiplicam embaixo.\nPasso 1: agrupar os termos positivos no numerador e os negativos no denominador. (12 × 20) ÷ (15 × 4) = 240 ÷ 60 = 4.\nPasso 2: aplicar a base 2 ao resultado único. log₂ 4.\nPasso 3: achar o expoente pela definição. Como 2² = 4, temos log₂ 4 = 2.\nConclusão: a expressão vale 2, e não 6. O valor 6 surge quando se troca o sinal do último termo (−log₂ 4 virando +log₂ 4), somando 4 + 2 = 6.\nRegra rápida: em uma mistura de somas e subtrações na mesma base, todo termo com sinal de menos vai para o denominador.",
  "pegadinha": "Tratar − log₂ 15 − log₂ 4 como −(log₂ 15 − log₂ 4), invertendo o 4 para o numerador e obtendo log₂ 64 = 6.",
  "conhecimento": "Na combinação de somas e subtrações de logaritmos de mesma base, o produto dos termos positivos divide-se pelo produto de todos os termos negativos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-10",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade do produto",
  "subassunto": "Distinção entre log(a + b) e log a + log b e existência de contraexemplo",
  "dificuldade": 5,
  "raciocinio": "Usar log₁₀ a + log₁₀ b = log₁₀ (a × b) e testar se existe par positivo com a + b = a × b (como a = 2 e b = 2).",
  "enunciado": "Para quaisquer números reais estritamente positivos a e b, o valor de log₁₀ (a + b) nunca coincide com a soma log₁₀ a + log₁₀ b, independentemente dos valores atribuídos a essas variáveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na afirmação de que somar dois números nunca dá o mesmo que multiplicá-los. Quase sempre são resultados distintos, mas 2 + 2 e 2 × 2 dão 4, derrubando qualquer regra com “nunca”.\nFórmula: log₁₀ a + log₁₀ b = log₁₀ (a × b), para a > 0 e b > 0. Logo, log₁₀ (a + b) coincide com log₁₀ a + log₁₀ b sempre que a + b for igual a a × b.\nPasso 1: testar o contraexemplo simples a = 2 e b = 2, ambos positivos.\nPasso 2: calcular o primeiro lado. log₁₀ (2 + 2) = log₁₀ 4.\nPasso 3: calcular o segundo lado pela propriedade do produto. log₁₀ 2 + log₁₀ 2 = log₁₀ (2 × 2) = log₁₀ 4.\nConclusão: os dois lados coincidem para a = b = 2 (e para todo par com a + b = a × b). O item exagera ao afirmar que eles nunca coincidem, confundindo “não vale sempre” com “nunca vale”.\nRegra rápida: log (a + b) não é igual a log a + log b em geral, mas pode coincidir em casos específicos como a = b = 2.",
  "pegadinha": "Decorar que log(a + b) ≠ log a + log b como proibição absoluta e marcar Certo, ignorando o contraexemplo a = b = 2.",
  "conhecimento": "A identidade geral é log a + log b = log (a × b), de modo que a igualdade com log (a + b) não é regra geral, mas ocorre sempre que a + b = a × b.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-11",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade da mudança de base",
  "subassunto": "Mudança de base combinada com decomposição de produto",
  "dificuldade": 5,
  "raciocinio": "Passar log₃ 35 para a base 7 colocando o logaritmando 35 em cima e a base 3 embaixo, depois abrir 35 = 7 × 5.",
  "enunciado": "Sabendo que log₇ 5 = p e log₇ 3 = q, conclui-se, pela propriedade da mudança de base, que o valor de log₃ 35 equivale à razão q ÷ (1 + p).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em comparar o peso de duas caixas usando um peso-padrão único na balança. A caixa que você quer medir fica no topo da divisão, e a nova referência (a base antiga) fica embaixo.\nFórmula: log de b na base a = (log de b na base c) ÷ (log de a na base c) e log de (x × y) = log x + log y. Elas trazem log₃ 35 para a base 7, que é a base dos dados.\nPasso 1: aplicar a mudança para a base 7. log₃ 35 = (log₇ 35) ÷ (log₇ 3).\nPasso 2: decompor 35 = 7 × 5 no numerador. log₇ 35 = log₇ 7 + log₇ 5 = 1 + p.\nPasso 3: substituir log₇ 3 = q no denominador. log₃ 35 = (1 + p) ÷ q.\nConclusão: a razão correta é (1 + p) ÷ q, não q ÷ (1 + p). O resultado errado do item aparece quando se inverte numerador e denominador na mudança de base.\nRegra rápida: na mudança de base, o logaritmando antigo sobe para o numerador e a base antiga desce para o denominador.",
  "pegadinha": "Inverter a fórmula da mudança de base, colocando log₇ 3 no numerador e log₇ 35 no denominador.",
  "conhecimento": "Na mudança de base, log de b na base a é a razão entre o logaritmo do logaritmando b e o logaritmo da base a na nova base escolhida.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-13-12",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedade da mudança de base e potência",
  "subassunto": "Produto de logaritmos com bases trocadas e cancelamento de fatores",
  "dificuldade": 5,
  "raciocinio": "Passar ambos os logaritmos para a base 10, fatorar 8, 9 e 27 em potências de 2 e 3 e cancelar log 2 e log 3.",
  "enunciado": "Mesmo sem conhecer os valores decimais de log 2 e log 3, é possível determinar exatamente o produto log₉ 8 × log₂ 27, cujo resultado é igual a 4,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma receita que converte xícaras para colheres e depois colheres de volta para xícaras. A unidade intermediária entra uma vez em cima e outra embaixo, cancelando-se no final.\nFórmula: log de b na base a = (log b) ÷ (log a) na base 10 e log (x elevado a n) = n × log x. Elas colocam todos os termos na mesma base para cortar os logaritmos desconhecidos.\nPasso 1: mudar os dois fatores para a base 10. (log 8 ÷ log 9) × (log 27 ÷ log 2).\nPasso 2: reescrever 8 = 2³, 9 = 3² e 27 = 3³ usando a propriedade da potência. ((3 × log 2) ÷ (2 × log 3)) × ((3 × log 3) ÷ log 2).\nPasso 3: cancelar log 2 e log 3 e multiplicar os números. (3 ÷ 2) × 3 = 9 ÷ 2 = 4,5.\nConclusão: o produto vale exatamente 4,5, sem depender de tabelas decimais, confirmando a frase.\nRegra rápida: ao multiplicar logaritmos com bases trocadas, passe tudo para a base 10, fatore as potências e corte os fatores repetidos.",
  "pegadinha": "Achar impossível calcular sem valores decimais ou esquecer de baixar o expoente 2 da base 9 (= 3²), encontrando 9 em vez de 4,5.",
  "conhecimento": "A mudança de base combinada com a propriedade da potência permite simplificar produtos de logaritmos cujas bases e logaritmandos compartilham fatores primos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-01",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos",
  "subassunto": "Graus, minutos, segundos e ângulos replementares",
  "dificuldade": 5,
  "raciocinio": "Converter 360° em 359° 59’ 60” antes de subtrair e lembrar que 1° que sobra na divisão vira 60’, não 100’.",
  "enunciado": "Um radar de fiscalização girou exatamente 142° 36’ 40” a partir de sua posição inicial. Nesse caso, a metade da medida do replemento desse ângulo equivale a 109° 12’ 10”.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Medir ângulos em graus, minutos e segundos funciona como um relógio. Cada 1° vale 60’, e cada 1’ vale 60”, nunca 100.\nFórmula: Replemento = 360° − ângulo. Serve porque ângulos replementares completam uma volta inteira de 360°.\nPasso 1: reescrever 360° emprestando 1° e 1’. 360° = 359° 59’ 60”.\nPasso 2: calcular o replemento subtraindo unidade por unidade. 359° − 142° = 217°; 59’ − 36’ = 23’; 60” − 40” = 20”. Replemento = 217° 23’ 20”.\nPasso 3: dividir por 2 trocando o 1° que sobra por 60’ e o 1’ que sobra por 60”. 217° 23’ 20” = 216° 83’ 20” = 216° 82’ 80”. Dividindo por 2: 108° 41’ 40”.\nConclusão: O valor correto é 108° 41’ 40”, diferente de 109° 12’ 10”. O erro do item surge ao fazer 360° − 142° = 218°, 60’ − 36’ = 24’ e 60” − 40” = 20” sem descontar os empréstimos, e depois dividir por 2.\nRegra rápida: Ao subtrair de 360°, transforme sempre em 359° 59’ 60” antes de começar a conta.",
  "pegadinha": "Esquecer de descontar 1° e 1’ no empréstimo ao subtrair de 360° leva exatamente a 218° 24’ 20”, cuja metade é 109° 12’ 10”.",
  "conhecimento": "Ângulos replementares somam 360°, e as operações com graus, minutos e segundos seguem base 60 (1° = 60’ e 1’ = 60”).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-02",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Teorema de Tales",
  "subassunto": "Proporcionalidade entre segmentos de transversais cortadas por paralelas",
  "dificuldade": 5,
  "raciocinio": "Comparar cada segmento (ou a diferença deles) com o comprimento total da transversal usando o Teorema de Tales.",
  "enunciado": "Três vias paralelas são cortadas por duas transversais. Na primeira, os trechos entre as vias medem 12 km e 18 km; na segunda, o percurso total entre as vias externas mede 45 km. Independentemente da inclinação, a diferença entre os dois trechos da segunda via é de 9 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma escada encostada entre andares de alturas fixas. Mesmo que você deite mais a escada, a proporção entre o pedaço de baixo e o de cima continua igual.\nFórmula: a ÷ total₁ = x ÷ total₂, onde a e x são trechos correspondentes nas transversais (em km). Pelo Teorema de Tales, paralelas mantêm a mesma razão entre segmentos correspondentes, sem depender da inclinação.\nPasso 1: somar os trechos da primeira transversal para achar o total. 12 + 18 = 30 km.\nPasso 2: calcular o maior trecho (x) da segunda transversal. x ÷ 45 = 18 ÷ 30 → x = (45 × 18) ÷ 30 = 810 ÷ 30 = 27 km.\nPasso 3: achar o menor trecho da segunda transversal e a diferença entre eles. Menor = 45 − 27 = 18 km. Diferença = 27 − 18 = 9 km.\nConclusão: A diferença entre os dois trechos é realmente 9 km, e a inclinação das transversais não altera a proporção.\nRegra rápida: No Teorema de Tales, você pode relacionar qualquer parte, soma ou diferença de uma transversal com a correspondente da outra.",
  "pegadinha": "Pensar que mudar o ângulo de inclinação das transversais altera a proporção ou esquecer de usar a soma (30 km) para relacionar com o total de 45 km.",
  "conhecimento": "Pelo Teorema de Tales, um feixe de paralelas determina segmentos proporcionais em quaisquer transversais, independentemente da inclinação.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-03",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Polígonos regulares",
  "subassunto": "Ângulo interno, ângulo externo e número de diagonais",
  "dificuldade": 5,
  "raciocinio": "Usar aᵢ + aₑ = 180° com aᵢ − aₑ = 108° para achar aₑ = 36°, n = 10 e então d = n × (n − 3) ÷ 2 = 35.",
  "enunciado": "Em um polígono regular cujo ângulo interno supera o ângulo externo adjacente em 108°, o total de diagonais traçadas por seu interior é igual a 70.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Em cada esquina de uma cerca fechada, o giro para fora (ângulo externo) e o canto de dentro (ângulo interno) completam meia volta (180°). As diagonais são cordas esticadas entre estacas que não são vizinhas.\nFórmula: aᵢ + aₑ = 180°, n = 360° ÷ aₑ e d = n × (n − 3) ÷ 2, onde aᵢ é o ângulo interno, aₑ o externo, n o número de lados e d o de diagonais. Usamos essas relações porque o polígono é regular.\nPasso 1: achar o ângulo externo sabendo que aᵢ + aₑ = 180° e aᵢ − aₑ = 108°. Subtraindo as duas: 2 × aₑ = 72° → aₑ = 36°.\nPasso 2: descobrir o número de lados dividindo 360° pelo ângulo externo. n = 360° ÷ 36° = 10 lados.\nPasso 3: calcular o número de diagonais. d = 10 × (10 − 3) ÷ 2 = 10 × 7 ÷ 2 = 35 diagonais.\nConclusão: O polígono tem 35 diagonais, não 70. O número 70 surge quando se esquece de dividir por 2 na fórmula, contando cada diagonal duas vezes (ida e volta).\nRegra rápida: Na fórmula de diagonais, nunca esqueça de dividir por 2, pois ligar A a B é a mesma diagonal que ligar B a A.",
  "pegadinha": "Calcular corretamente n = 10, mas esquecer de dividir por 2 em n × (n − 3) ÷ 2, chegando a 70 em vez de 35.",
  "conhecimento": "Em polígonos regulares, aᵢ + aₑ = 180°, n = 360° ÷ aₑ e o número de diagonais é d = n × (n − 3) ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-04",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulos",
  "subassunto": "Classificação quanto aos lados e quanto aos ângulos",
  "dificuldade": 5,
  "raciocinio": "Achar o 1º ângulo pelo complemento (90° − 65° = 25°), o 2º pelo dobro (50°) e o 3º por 180° − 75° = 105°.",
  "enunciado": "Se um triângulo possui um ângulo interno cujo complemento mede 65° e um segundo ângulo igual ao dobro do primeiro, esse triângulo classifica-se, simultaneamente, como escaleno e obtusângulo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense nos três ângulos do triângulo como três fatias que precisam preencher exatamente meio prato (180°). Se uma fatia passa da metade desse espaço (90°), o triângulo fica aberto, ou seja, obtusângulo.\nFórmula: Complemento = 90° − ângulo; e a + b + c = 180°, onde a, b e c são os ângulos internos em graus. Isso permite descobrir os três ângulos e classificar o triângulo.\nPasso 1: achar o primeiro ângulo usando o complemento. a = 90° − 65° = 25°.\nPasso 2: calcular o segundo ângulo, que é o dobro do primeiro. b = 2 × 25° = 50°.\nPasso 3: encontrar o terceiro ângulo descontando os dois primeiros de 180°. c = 180° − (25° + 50°) = 180° − 75° = 105°.\nConclusão: Como existe um ângulo maior que 90° (105°), o triângulo é obtusângulo. Como os três ângulos são diferentes (25°, 50° e 105°), os três lados também têm medidas diferentes, logo é escaleno.\nRegra rápida: Três ângulos diferentes garantem triângulo escaleno, e um único ângulo acima de 90° já o torna obtusângulo.",
  "pegadinha": "Trocar o ângulo pelo seu complemento (usando 65° no lugar de 25°) ou achar que um triângulo obtusângulo não pode ser escaleno.",
  "conhecimento": "A soma dos ângulos internos do triângulo é 180°; lados e ângulos diferentes caracterizam o escaleno, e um ângulo maior que 90° define o obtusângulo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-05",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulo equilátero",
  "subassunto": "Relação entre altura, lado, perímetro e área",
  "dificuldade": 5,
  "raciocinio": "Usar h = L × √3 ÷ 2 para achar L = 12 dm, conferir P = 36 dm e calcular A = L² × √3 ÷ 4 = 36√3 dm².",
  "enunciado": "Uma placa de sinalização em formato de triângulo equilátero tem altura igual a 6√3 dm. Nesse caso, o seu perímetro mede 36 dm e a sua área corresponde a 72√3 dm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine a frente triangular de uma barraca com os três lados iguais. O mastro do meio é a altura, o contorno de fora é o perímetro e o tecido da frente é a área.\nFórmula: h = (L × √3) ÷ 2, P = 3 × L e A = (L² × √3) ÷ 4 (ou A = base × altura ÷ 2), onde L é o lado (em dm), h é a altura (em dm), P é o perímetro e A é a área (em dm²).\nPasso 1: achar o lado L igualando a altura dada à fórmula. (L × √3) ÷ 2 = 6√3 → cancelando √3 dos dois lados: L ÷ 2 = 6 → L = 12 dm.\nPasso 2: calcular o perímetro somando os três lados iguais. P = 3 × 12 = 36 dm.\nPasso 3: calcular a área usando base e altura. A = (12 × 6√3) ÷ 2 = 72√3 ÷ 2 = 36√3 dm².\nConclusão: O perímetro de 36 dm está certo, mas a área é 36√3 dm², não 72√3 dm². O valor 72√3 aparece quando se multiplica a base pela altura (12 × 6√3) esquecendo de dividir por 2.\nRegra rápida: Área de qualquer triângulo sempre divide por 2 no final; sem dividir por 2, você acha o dobro da área.",
  "pegadinha": "Acertar o lado (12 dm) e o perímetro (36 dm), mas multiplicar base pela altura sem dividir por 2 na área (chegando a 72√3 dm²).",
  "conhecimento": "No triângulo equilátero de lado L, a altura mede (L × √3) ÷ 2, o perímetro vale 3L e a área vale (L² × √3) ÷ 4.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-06",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Quadriláteros",
  "subassunto": "Propriedades das diagonais e relação entre quadrado, retângulo e losango",
  "dificuldade": 5,
  "raciocinio": "Todo quadrado é retângulo e losango; num retângulo, diagonais perpendiculares forçam os 4 lados a ficarem iguais.",
  "enunciado": "Todo quadrado reúne, simultaneamente, as propriedades do retângulo e do losango; contudo, apenas quando um retângulo apresenta diagonais perpendiculares entre si ele pode ser classificado como quadrado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense nos quadriláteros como caixas de regras encaixadas. O retângulo exige quatro cantos retos; o losango exige quatro lados iguais; o quadrado é o único que cumpre os dois pacotes ao mesmo tempo.\nRegra: No retângulo, os quatro ângulos são retos e as diagonais têm o mesmo tamanho e se cortam no meio. No losango, os quatro lados são iguais e as diagonais se cruzam no meio formando 90° (perpendiculares). No quadrado, valem todas essas características juntas.\nConclusão: Um retângulo comum não tem diagonais perpendiculares porque seus lados vizinhos têm tamanhos diferentes. Quando as diagonais de um retângulo passam a formar 90°, os quatro lados ficam obrigados a ter a mesma medida, transformando-o em quadrado. Portanto, as duas partes do item são verdadeiras.\nRegra rápida: Quadrado = retângulo + losango; se o retângulo ganhar diagonais perpendiculares, vira quadrado.",
  "pegadinha": "Desconfiar da palavra “apenas” ou acreditar que retângulo e losango são figuras que nunca podem coincidir no quadrado.",
  "conhecimento": "O quadrado acumula as propriedades do retângulo e do losango, distinguindo-se do retângulo comum por ter diagonais perpendiculares.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-07",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Paralelogramo",
  "subassunto": "Altura pelo Teorema de Pitágoras, perímetro e área",
  "dificuldade": 5,
  "raciocinio": "Achar a altura perpendicular (h = 8 m) por Pitágoras em vez de multiplicar a base pelo lado inclinado (10 m).",
  "enunciado": "Um terreno em formato de paralelogramo tem bases de 15 m e lados laterais inclinados de 10 m; a projeção de cada lado lateral sobre a reta da base mede 6 m. Nessas condições, o perímetro do terreno é de 50 m e a sua área mede 150 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma pilha de cartas de baralho empurrada de lado. A borda inclinada fica mais comprida, mas a área da frente continua dependendo da altura em pé, nunca do lado torto.\nFórmula: P = 2 × (base + lado), a² = b² + c² (Pitágoras, onde a é a hipotenusa e b, c são os catetos) e A = base × altura, tudo em metros e m². Usamos Pitágoras para achar a altura vertical.\nPasso 1: calcular o perímetro somando os quatro lados. P = 15 + 15 + 10 + 10 = 50 m.\nPasso 2: achar a altura (h) no triângulo retângulo de hipotenusa 10 m e cateto 6 m. 10² = h² + 6² → 100 = h² + 36 → h² = 64 → h = 8 m.\nPasso 3: calcular a área multiplicando a base pela altura vertical. A = 15 × 8 = 120 m².\nConclusão: O perímetro é mesmo 50 m, mas a área correta é 120 m², e não 150 m². O erro de 150 m² vem de multiplicar a base pelo lado inclinado (15 × 10), ignorando a altura.\nRegra rápida: Em paralelogramo, a área usa sempre a altura em ângulo reto com a base, nunca o lado inclinado.",
  "pegadinha": "Acertar o perímetro (50 m) e multiplicar a base pelo lado lateral (15 × 10 = 150 m²) em vez de achar a altura por Pitágoras.",
  "conhecimento": "A área do paralelogramo é base × altura perpendicular, enquanto o perímetro soma os dois pares de lados paralelos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-08",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Hexágono regular",
  "subassunto": "Decomposição em 6 triângulos equiláteros e comparação de áreas com mesmo perímetro",
  "dificuldade": 5,
  "raciocinio": "Achar L = 8 m no hexágono (A = 96√3 m²) e L = 16 m no triângulo equilátero (A = 64√3 m²), depois subtrair.",
  "enunciado": "Um pátio em formato de hexágono regular e outro em formato de triângulo equilátero têm, ambos, 48 m de perímetro. Nessa situação, a área do pátio hexagonal supera a do pátio triangular em exatamente 32√3 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Com o mesmo rolo de 48 m de arame, quanto mais lados iguais você faz no cercado, mais ele se aproxima de um círculo e mais área útil cabe lá dentro.\nFórmula: Área do triângulo equilátero = (L² × √3) ÷ 4; Área do hexágono regular = 6 × (L² × √3) ÷ 4, pois o hexágono regular é formado por 6 triângulos equiláteros colados (L em metros, área em m²).\nPasso 1: achar o lado e a área do hexágono regular. L = 48 ÷ 6 = 8 m. Área = 6 × (8² × √3) ÷ 4 = 6 × (64√3 ÷ 4) = 6 × 16√3 = 96√3 m².\nPasso 2: achar o lado e a área do triângulo equilátero. L = 48 ÷ 3 = 16 m. Área = (16² × √3) ÷ 4 = 256√3 ÷ 4 = 64√3 m².\nPasso 3: subtrair as duas áreas. 96√3 − 64√3 = 32√3 m².\nConclusão: A área do hexágono (96√3 m²) supera a do triângulo (64√3 m²) em exatamente 32√3 m², confirmando a afirmação.\nRegra rápida: Hexágono regular são 6 triângulos equiláteros iguais, mas atenção ao lado de cada figura quando o perímetro é o mesmo.",
  "pegadinha": "Achar que figuras com mesmo perímetro têm a mesma área ou usar o mesmo lado para o triângulo e para o hexágono.",
  "conhecimento": "O hexágono regular decompõe-se em 6 triângulos equiláteros de lado P ÷ 6, gerando área 1,5 vez maior que a do triângulo equilátero de mesmo perímetro.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-09",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Figuras circulares e ângulos",
  "subassunto": "Conversão de radianos para graus (π rad = 180°) com complemento e suplemento",
  "dificuldade": 5,
  "raciocinio": "Trocar π rad por 180° para achar 72°, depois comparar seu suplemento (108°) com seu complemento (18°).",
  "enunciado": "Um ângulo central mede 2π/5 radianos. Nessa condição, a medida do seu suplemento equivale exatamente ao sêxtuplo da medida do seu complemento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Medir ângulos em graus ou em radianos é como expressar o mesmo preço em duas moedas diferentes. A taxa de câmbio fixa é simples: π radiano vale exatamente 180°.\nFórmula: π rad = 180°; Complemento = 90° − ângulo; Suplemento = 180° − ângulo. Primeiro passamos para graus e depois achamos o complemento e o suplemento.\nPasso 1: converter 2π/5 radianos para graus trocando π por 180°. (2 × 180°) ÷ 5 = 360° ÷ 5 = 72°.\nPasso 2: calcular o complemento de 72°. 90° − 72° = 18°.\nPasso 3: calcular o suplemento de 72° e comparar com o complemento. 180° − 72° = 108°. Dividindo: 108° ÷ 18° = 6.\nConclusão: O suplemento (108°) é exatamente 6 vezes (o sêxtuplo) o complemento (18°), exatamente como o item afirmou.\nRegra rápida: Em ângulos, troque π rad por 180° (nunca por 3,14 nem por 360°) para trabalhar em graus sem errar.",
  "pegadinha": "Substituir π rad por 360° (chegando a 144°) ou por 3,14 em vez de usar a equivalência π rad = 180°.",
  "conhecimento": "Na medição angular, π rad corresponde a 180°; ângulos complementares somam 90° e suplementares somam 180°.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-10",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Setor circular",
  "subassunto": "Área e perímetro do setor circular a partir do diâmetro",
  "dificuldade": 5,
  "raciocinio": "Dividir o diâmetro por 2 para achar o raio (10 m), calcular a área do setor (62,8 m²) e somar os dois raios ao arco no perímetro.",
  "enunciado": "Um dispositivo de monitoramento cobre um setor circular de ângulo central igual a 72° em uma região circular de 20 m de diâmetro. Adotando-se π = 3,14, a área coberta é de 62,8 m² e o perímetro desse setor mede 12,56 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Um setor circular é uma fatia de pizza. A área é a massa que você come, mas o contorno completo (perímetro) inclui a borda curva e também os dois cortes retos até o centro.\nFórmula: r = diâmetro ÷ 2; Área do círculo = π × r²; Comprimento da circunferência = 2 × π × r; fração do setor = ângulo ÷ 360° (r em metros, área em m²).\nPasso 1: achar o raio e a fração do círculo. r = 20 ÷ 2 = 10 m. Fração = 72° ÷ 360° = 1 ÷ 5.\nPasso 2: calcular a área do setor. Área total = 3,14 × 10² = 314 m². Área do setor = 314 ÷ 5 = 62,8 m².\nPasso 3: calcular o arco e o perímetro do setor. Circunferência = 2 × 3,14 × 10 = 62,8 m. Arco = 62,8 ÷ 5 = 12,56 m. Perímetro do setor = arco + 2 raios = 12,56 + 10 + 10 = 32,56 m.\nConclusão: A área (62,8 m²) está certa, mas o perímetro é 32,56 m. O valor 12,56 m mede só o arco curvo, esquecendo os dois raios que fecham a fatia.\nRegra rápida: Perímetro de setor circular é sempre arco + 2 raios, nunca só o comprimento do arco.",
  "pegadinha": "Confundir o comprimento do arco (12,56 m) com o perímetro total do setor circular, esquecendo de somar os dois raios (20 m).",
  "conhecimento": "O raio equivale à metade do diâmetro, e o perímetro de um setor circular soma o arco correspondente ao ângulo central com dois raios.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-11",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Área do retângulo",
  "subassunto": "Área de faixa externa uniforme (diferença entre retângulos)",
  "dificuldade": 5,
  "raciocinio": "Somar 2 m em cada extremidade (+4 m no comprimento e +4 m na largura) antes de subtrair a área interna da externa.",
  "enunciado": "Um pátio retangular de 20 m por 14 m receberá, ao redor de toda a sua parte externa, uma calçada de 2 m de largura uniforme, formando um retângulo maior. A área ocupada exclusivamente pela calçada será de 152 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Colocar uma calçada em volta de um pátio é como pôr uma moldura em um quadro. A moldura aumenta o tamanho para a esquerda e para a direita, para cima e para baixo, cobrindo também os quatro cantos.\nFórmula: Área do retângulo = comprimento × largura (em m²). Para achar só a faixa, calculamos a área do retângulo de fora e subtraímos a área do retângulo de dentro.\nPasso 1: calcular a área do pátio interno. 20 × 14 = 280 m².\nPasso 2: achar as medidas do retângulo externo somando 2 m de cada lado (total +4 m em cada dimensão). Comprimento = 20 + 2 + 2 = 24 m. Largura = 14 + 2 + 2 = 18 m.\nPasso 3: calcular a área externa e subtrair a interna. Área externa = 24 × 18 = 432 m². Área da calçada = 432 − 280 = 152 m².\nConclusão: A calçada ocupa exatamente 152 m². Quem multiplica o perímetro pela largura (68 × 2 = 136 m²) esquece os quatro quadradinhos dos cantos (4 × 4 = 16 m²).\nRegra rápida: Faixa uniforme em volta de retângulo sempre soma o dobro da largura em cada dimensão antes de multiplicar.",
  "pegadinha": "Multiplicar o perímetro interno pela largura (68 × 2 = 136 m²) esquecendo os quatro cantos, ou somar 2 m apenas uma vez em cada lado.",
  "conhecimento": "Uma borda externa uniforme de largura d acrescenta 2d a cada dimensão do retângulo; sua área exclusiva é a diferença entre a área externa e a interna.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-14-12",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Área de triângulo e Pitágoras",
  "subassunto": "Altura e área do triângulo isósceles a partir do perímetro",
  "dificuldade": 5,
  "raciocinio": "Achar os lados iguais (13 m), dividir a base ao meio (5 m), achar a altura por Pitágoras (12 m) e fazer 10 × 12 ÷ 2 = 60 m².",
  "enunciado": "Um canteiro em formato de triângulo isósceles possui 36 m de perímetro, sendo sua base o lado de medida diferente, igual a 10 m. Nessas condições, a área desse canteiro é igual a 65 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na frente triangular de um telhado com duas águas iguais. Para saber a área da parede, você precisa da altura do poste vertical no meio, não do tamanho da telha inclinada.\nFórmula: Perímetro = soma dos lados; a² = b² + c² (Pitágoras, onde a é a hipotenusa e b, c os catetos); Área do triângulo = (base × altura) ÷ 2 (medidas em m e m²).\nPasso 1: achar cada lado igual descontando a base do perímetro e dividindo por 2. (36 − 10) ÷ 2 = 26 ÷ 2 = 13 m.\nPasso 2: traçar a altura do topo até o meio da base (10 ÷ 2 = 5 m) e aplicar Pitágoras. 13² = h² + 5² → 169 = h² + 25 → h² = 144 → h = 12 m.\nPasso 3: calcular a área usando a base inteira e a altura vertical. Área = (10 × 12) ÷ 2 = 120 ÷ 2 = 60 m².\nConclusão: A área correta é 60 m², e não 65 m². O valor 65 m² surge ao usar o lado inclinado (13 m) como se fosse a altura: (10 × 13) ÷ 2 = 65 m².\nRegra rápida: No triângulo isósceles, a altura corta a base ao meio e forma um triângulo retângulo para aplicar Pitágoras.",
  "pegadinha": "Achar corretamente o lado de 13 m e colocá-lo no lugar da altura na fórmula da área: (10 × 13) ÷ 2 = 65 m².",
  "conhecimento": "A área de um triângulo é metade do produto da base pela altura perpendicular; no isósceles, a altura relativa à base divide-a ao meio.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-01",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Composição do triângulo retângulo",
  "subassunto": "Ângulos agudos complementares e relação seno-cosseno",
  "dificuldade": 5,
  "raciocinio": "Somar 90° nos dois ângulos agudos e perceber que o cateto oposto a um é o adjacente ao outro.",
  "enunciado": "Em qualquer triângulo retângulo, os dois ângulos internos não retos são necessariamente agudos e complementares, de modo que o seno de um deles coincide invariavelmente com o cosseno do outro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas pessoas repartindo exatamente R$ 90,00: nenhuma pode ficar com R$ 90,00 ou mais sozinha, e o valor de uma é o que falta para a outra. Numa esquina em L, a parede à frente de quem olha de um canto é a parede ao lado de quem olha do outro.\nRegra: Os três ângulos internos de um triângulo somam 180°. Como um já mede 90°, os outros dois somam 90°, sendo ambos menores que 90° (agudos) e complementares. Além disso, o cateto oposto a um ângulo agudo é o cateto adjacente ao outro; como a hipotenusa é a mesma, o seno de um iguala o cosseno do outro.\nConclusão: As duas afirmações valem para todo triângulo retângulo, sem exceção.\nRegra rápida: No triângulo retângulo, os ângulos agudos somam 90° e trocam de papel entre seno e cosseno.",
  "pegadinha": "Usar termos absolutos como “qualquer”, “necessariamente” e “invariavelmente” em uma afirmação verdadeira.",
  "conhecimento": "Em todo triângulo retângulo, os ângulos agudos são complementares e satisfazem sen α = cos β.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-02",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Relações trigonométricas",
  "subassunto": "Limites de seno, cosseno e tangente de ângulos agudos",
  "dificuldade": 5,
  "raciocinio": "Verificar quais razões dividem pela hipotenusa e qual divide cateto por cateto.",
  "enunciado": "Em qualquer triângulo retângulo, as razões seno, cosseno e tangente de um ângulo interno agudo assumem invariavelmente valores positivos e estritamente menores que 1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Compare dois irmãos com o pai mais alto da casa: cada filho é sempre menor que o pai, mas um irmão pode ter a mesma altura ou ser mais alto que o outro.\nRegra: No triângulo retângulo, a hipotenusa é sempre o maior lado. Por isso, seno (cateto oposto ÷ hipotenusa) e cosseno (cateto adjacente ÷ hipotenusa) ficam sempre entre 0 e 1. Já a tangente divide um cateto pelo outro (cateto oposto ÷ cateto adjacente), sem usar a hipotenusa, podendo valer 1 (em 45°) ou superar 1 (em 60°, vale √3 ≈ 1,73).\nConclusão: A limitação abaixo de 1 vale para seno e cosseno, mas falha para a tangente; o descuido comum é estender a regra da hipotenusa às três razões.\nRegra rápida: Seno e cosseno de ângulo agudo são sempre menores que 1; a tangente pode ser menor, igual ou maior que 1.",
  "pegadinha": "Misturar duas razões que realmente ficam abaixo de 1 (seno e cosseno) com a tangente, que não depende da hipotenusa.",
  "conhecimento": "Para ângulo agudo no triângulo retângulo, 0 < sen α < 1 e 0 < cos α < 1, mas tg α pode ser menor, igual ou maior que 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-03",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Teorema de Pitágoras",
  "subassunto": "Cálculo de cateto e conversão de unidade",
  "dificuldade": 5,
  "raciocinio": "Converter 1.500 cm para 15 m, colocar o cabo de 25 m na hipotenusa e subtrair os quadrados.",
  "enunciado": "Um cabo retilíneo de 25 m liga o topo de uma torre vertical de 1.500 cm de altura ao solo horizontal, totalmente esticado. Nessas condições, a distância no solo entre a base da torre e a fixação do cabo é superior a 28 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um fio esticado do alto de um poste até o chão: o fio inclinado é sempre o lado mais comprido do triângulo, então para achar o chão você desconta a parte da parede em vez de somar.\nFórmula: a² = b² + c², em que a é a hipotenusa (cabo, em m) e b e c são os catetos (torre e distância no solo, em m). Serve porque a torre vertical forma 90° com o solo.\nPasso 1: converter a altura da torre de cm para m. 1.500 ÷ 100 = 15 m.\nPasso 2: montar Pitágoras com 25 m na hipotenusa. 25² = 15² + x², logo 625 = 225 + x².\nPasso 3: subtrair e tirar a raiz quadrada. x² = 625 − 225 = 400, então x = √400 = 20 m.\nConclusão: A distância real é 20 m, não superior a 28 m. O valor acima de 28 m vem de somar 625 + 225 = 850 (√850 ≈ 29,15 m), tratando o cabo como cateto.\nRegra rápida: Para achar um cateto em Pitágoras, subtraia os quadrados; nunca some.",
  "pegadinha": "Tratar o cabo inclinado de 25 m como cateto e somar 25² + 15², chegando a cerca de 29,15 m.",
  "conhecimento": "No Teorema de Pitágoras, a hipotenusa fica isolada antes do sinal de igual e todas as medidas precisam estar na mesma unidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-04",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Teorema de Pitágoras",
  "subassunto": "Aplicação sucessiva em triângulos retângulos acoplados",
  "dificuldade": 5,
  "raciocinio": "Unificar as medidas em metros, achar a primeira hipotenusa e usá-la como cateto no segundo triângulo.",
  "enunciado": "Dois triângulos retângulos compartilham um lado: no primeiro, os catetos medem 60 cm e 80 cm; no segundo, a hipotenusa do primeiro atua como cateto e o outro cateto mede 2,4 m. Logo, a hipotenusa do segundo triângulo mede exatamente 2,6 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa fábrica em duas etapas, onde a peça pronta da primeira máquina vira a matéria-prima da segunda, usando sempre a mesma unidade de medida.\nFórmula: a² = b² + c², onde a é a hipotenusa e b e c são os catetos, todos em metros. Serve nos dois triângulos por serem retângulos.\nPasso 1: converter os catetos do primeiro triângulo para metros. 60 ÷ 100 = 0,6 m e 80 ÷ 100 = 0,8 m.\nPasso 2: achar a hipotenusa do primeiro triângulo. h₁² = 0,6² + 0,8² = 0,36 + 0,64 = 1, então h₁ = √1 = 1 m.\nPasso 3: usar 1 m como cateto no segundo triângulo com 2,4 m. h₂² = 1² + 2,4² = 1 + 5,76 = 6,76.\nPasso 4: tirar a raiz quadrada. h₂ = √6,76 = 2,6 m.\nConclusão: A hipotenusa final mede exatamente 2,6 m, confirmando o enunciado.\nRegra rápida: Unifique as unidades primeiro e resolva um triângulo retângulo de cada vez.",
  "pegadinha": "Misturar centímetros com metros ou somar os lados diretamente sem elevar ao quadrado.",
  "conhecimento": "A hipotenusa obtida em um triângulo retângulo pode atuar como cateto de outro triângulo retângulo adjacente, exigindo duas aplicações de Pitágoras.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-05",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Relações trigonométricas",
  "subassunto": "Tangente do ângulo complementar a partir do seno via Pitágoras",
  "dificuldade": 5,
  "raciocinio": "Achar o cateto restante por Pitágoras (5-12-13) e inverter oposto e adjacente para o outro ângulo agudo.",
  "enunciado": "Em um triângulo retângulo, se o seno de um ângulo interno agudo equivale a 5/13, então a tangente do outro ângulo agudo desse mesmo triângulo é igual a 5/12.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Numa sala retangular vista de dois cantos opostos, a parede à frente de quem está num canto é a parede ao lado de quem vai para o outro, invertendo a divisão da tangente.\nFórmula: sen α = cateto oposto ÷ hipotenusa, a² = b² + c² e tg β = cateto oposto a β ÷ cateto adjacente a β (razões sem unidade). Servem para achar o cateto que falta e montar a tangente do outro ângulo.\nPasso 1: usar sen α = 5/13 para adotar cateto oposto a α = 5 e hipotenusa = 13.\nPasso 2: achar o outro cateto por Pitágoras. 13² = 5² + c², logo c² = 169 − 25 = 144 e c = √144 = 12.\nPasso 3: inverter a referência para o outro ângulo agudo β: oposto a β = 12 e adjacente a β = 5, logo tg β = 12 ÷ 5 = 12/5.\nConclusão: A tangente do outro ângulo é 12/5, não 5/12. O valor 5/12 é a tangente do próprio ângulo α, erro de quem esquece de trocar de vértice.\nRegra rápida: Ao mudar para o outro ângulo agudo do triângulo retângulo, a tangente se inverte.",
  "pegadinha": "Calcular corretamente o cateto 12, mas responder a tangente do próprio ângulo inicial (5/12) em vez da do outro ângulo agudo (12/5).",
  "conhecimento": "Conhecendo o seno de um ângulo agudo, Pitágoras determina o outro cateto, e a tangente do ângulo complementar é o inverso da tangente do primeiro.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-06",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos notáveis (30°)",
  "subassunto": "Seno e cosseno de 30° em trajetória inclinada com conversão de unidade",
  "dificuldade": 5,
  "raciocinio": "Converter 1,6 km para 1.600 m, achar altura por sen 30°, avanço por cos 30° e subtrair os resultados.",
  "enunciado": "Um drone de monitoramento sobe em linha reta formando ângulo constante de 30° com o solo plano. Após percorrer 1,6 km nessa trajetória, a diferença entre o avanço horizontal sobre o solo e a altura atingida supera 550 m, adotando √3 = 1,73.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Subir numa escada rolante faz você avançar para frente no piso e subir para o andar acima ao mesmo tempo; a trajetória inclinada é a hipotenusa que se divide nessas duas direções.\nFórmula: sen 30° = altura ÷ hipotenusa = 1/2 e cos 30° = avanço ÷ hipotenusa = √3 ÷ 2, todas as medidas em metros. Servem porque o ângulo de 30° é formado com o solo horizontal.\nPasso 1: converter a trajetória de km para m. 1,6 × 1.000 = 1.600 m.\nPasso 2: calcular a altura com sen 30°. Altura = 1.600 × 1 ÷ 2 = 800 m.\nPasso 3: calcular o avanço horizontal com cos 30°. Avanço = 1.600 × 1,73 ÷ 2 = 800 × 1,73 = 1.384 m.\nPasso 4: achar a diferença entre avanço e altura. 1.384 − 800 = 584 m.\nConclusão: A diferença obtida é 584 m, que supera 550 m, confirmando o enunciado.\nRegra rápida: Com 30° em relação ao chão, a altura vale metade da hipotenusa e o avanço vale metade vezes √3.",
  "pegadinha": "Trocar sen 30° por cos 30° ou errar a conversão de quilômetros para metros antes de comparar com 550 m.",
  "conhecimento": "Em trajetória sob 30° com a horizontal, o deslocamento vertical usa sen 30° = 1/2 e o horizontal usa cos 30° = √3/2.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-07",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos notáveis (60°)",
  "subassunto": "Tangente de 60° somada à altura do instrumento de medição",
  "dificuldade": 5,
  "raciocinio": "Calcular o cateto oposto com tg 60° = √3 e somar os 1,5 m de altura do teodolito ao final.",
  "enunciado": "Um agente posiciona um teodolito a 1,5 m do solo plano e a 40 m da base de uma antena vertical, mirando o topo sob ângulo de elevação de 60°. Adotando √3 = 1,73, a altura total dessa antena em relação ao solo é inferior a 70 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Medir a altura de um muro olhando de cima de um banquinho mostra só quanto o muro passa da altura dos seus olhos; no final, você precisa somar a altura do banquinho para medir desde o chão.\nFórmula: tg 60° = cateto oposto ÷ cateto adjacente = √3, com distâncias em metros. A tangente serve porque conhecemos o chão (adjacente) e buscamos a altura vertical (oposto), sem ter a hipotenusa.\nPasso 1: calcular o trecho da antena acima do aparelho. Trecho = 40 × tg 60° = 40 × 1,73 = 69,2 m.\nPasso 2: somar a altura do teodolito em relação ao solo. Altura total = 69,2 + 1,5 = 70,7 m.\nConclusão: A antena mede 70,7 m, não menos que 70 m. O valor menor que 70 m (69,2 m) nasce de esquecer os 1,5 m do aparelho ou de trocar tangente por seno.\nRegra rápida: Quando o observador ou o aparelho tem altura acima do solo, some essa medida ao resultado da tangente.",
  "pegadinha": "Obter 69,2 m na tangente de 60° e concluir que é menor que 70 m, esquecendo de somar os 1,5 m do aparelho.",
  "conhecimento": "Em problemas de ângulo de elevação, tg α fornece apenas o desnível acima da linha de visão, exigindo somar a altura do observador ou aparelho.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-08",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulo retângulo 30°–60°–90°",
  "subassunto": "Proporção especial entre lados e cálculo do perímetro",
  "dificuldade": 5,
  "raciocinio": "Identificar o maior cateto como o oposto a 60° (x√3), obter x = 12 e 2x = 24 e fatorar a soma.",
  "enunciado": "Em um triângulo retângulo cujos ângulos agudos medem 30° e 60°, se o maior cateto mede 12√3 cm, então o perímetro desse triângulo equivale exatamente a 12(3 + √3) cm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa receita de pão com proporção fixa entre os ingredientes: descobrindo a medida exata de um deles, você acha todos os outros e soma o peso final da massa.\nFórmula: No triângulo 30°–60°–90°, se o menor cateto (frente a 30°) vale x cm, o maior cateto (frente a 60°) vale x√3 cm e a hipotenusa vale 2x cm. Serve porque 60° é maior que 30°, logo seu cateto oposto é o maior cateto.\nPasso 1: igualar o maior cateto ao dado. x√3 = 12√3, então o menor cateto é x = 12 cm.\nPasso 2: achar a hipotenusa dobrando x. Hipotenusa = 2 × 12 = 24 cm.\nPasso 3: somar os três lados para obter o perímetro. 12 + 24 + 12√3 = 36 + 12√3 = 12(3 + √3) cm.\nConclusão: O perímetro equivale exatamente a 12(3 + √3) cm, como afirma o enunciado.\nRegra rápida: No triângulo 30°–60°–90°, os lados seguem sempre a proporção x, x√3 e 2x, do menor para o maior.",
  "pegadinha": "Associar 12√3 cm ao cateto oposto a 30° ou não reconhecer 36 + 12√3 na forma fatorada 12(3 + √3).",
  "conhecimento": "No triângulo retângulo 30°–60°–90°, o cateto oposto a 60° é o maior cateto (x√3), o oposto a 30° é x e a hipotenusa é 2x.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-09",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulo retângulo isósceles",
  "subassunto": "Encadeamento de triângulos 45°–45°–90°",
  "dificuldade": 5,
  "raciocinio": "Multiplicar por √2 a cada triângulo sucessivo, lembrando que √2 × √2 = 2.",
  "enunciado": "Em uma sequência de três triângulos retângulos isósceles, a hipotenusa de cada triângulo serve de cateto para o seguinte. Se cada cateto do primeiro mede 5 cm, então a hipotenusa do terceiro mede exatamente 10√2 cm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine ampliar uma folha na copiadora três vezes seguidas, sempre pelo mesmo fator: cada nova cópia parte do tamanho alcançado na etapa anterior.\nFórmula: No triângulo retângulo isósceles (45°–45°–90°), os catetos são iguais (x cm) e a hipotenusa mede x√2 cm. Serve porque a hipotenusa de um vira o cateto do próximo.\nPasso 1: achar a hipotenusa do primeiro triângulo. h₁ = 5 × √2 = 5√2 cm.\nPasso 2: multiplicar por √2 para o segundo triângulo. h₂ = 5√2 × √2 = 5 × 2 = 10 cm.\nPasso 3: multiplicar por √2 para o terceiro triângulo. h₃ = 10 × √2 = 10√2 cm.\nConclusão: A terceira hipotenusa mede exatamente 10√2 cm, confirmando a afirmação.\nRegra rápida: No triângulo retângulo isósceles, a hipotenusa é sempre o cateto multiplicado por √2.",
  "pegadinha": "Errar a multiplicação sucessiva de √2 ou contar apenas duas etapas em vez de três.",
  "conhecimento": "Em qualquer triângulo retângulo isósceles (45°–45°–90°), a hipotenusa equivale ao cateto multiplicado por √2.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-10",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos notáveis (45° e 30°)",
  "subassunto": "Comparação de alturas em rampa com mudança de inclinação",
  "dificuldade": 5,
  "raciocinio": "Calcular a altura a 45° (10 × √2/2) e a 30° (10 × 1/2) mantendo a hipotenusa de 10 m, depois subtrair.",
  "enunciado": "Uma rampa retilínea de 10 m de comprimento vence um desnível formando ângulo de 45° com o solo plano. Adotando √2 = 1,41, a altura alcançada por essa rampa excede em mais de 3 m a altura que ela alcançaria se o ângulo com o solo fosse reduzido para 30°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa prancha de carga apoiada na carroceria de um caminhão: a prancha mantém os mesmos 10 m, mas quanto menor o ângulo com o chão, mais baixa fica a ponta erguida.\nFórmula: sen α = altura ÷ hipotenusa, com medidas em metros, usando sen 45° = √2 ÷ 2 e sen 30° = 1 ÷ 2. Serve porque a altura está oposta ao ângulo com o chão e a rampa é a hipotenusa.\nPasso 1: calcular a altura com 45°. h₁ = 10 × √2 ÷ 2 = 5 × 1,41 = 7,05 m.\nPasso 2: calcular a altura com 30°. h₂ = 10 × 1 ÷ 2 = 5 m.\nPasso 3: subtrair as duas alturas. 7,05 − 5 = 2,05 m.\nConclusão: A diferença real é 2,05 m, menor que 3 m. Um valor acima de 3 m surge de esquecer a divisão por 2 em sen 45° (10 × 1,41 = 14,1 m) ou usar tangente no lugar do seno.\nRegra rápida: No seno de 45°, não esqueça o denominador 2: multiplique a hipotenusa por √2 ÷ 2.",
  "pegadinha": "Esquecer o denominador 2 de sen 45° = √2/2 ou usar tg 45° = 1, superestimando a altura inicial.",
  "conhecimento": "Mantida a hipotenusa fixa, o desnível vertical varia proporcionalmente ao seno do ângulo com a horizontal.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-11",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Razões trigonométricas de ângulo não notável",
  "subassunto": "Escolha entre seno e cosseno quando o ângulo encosta na vertical",
  "dificuldade": 5,
  "raciocinio": "Reconhecer que o ângulo de 70° está com a parede vertical, logo 6,8 m é o cateto adjacente e usa cosseno.",
  "enunciado": "Uma escada apoiada em uma parede vertical alcança 6,8 m de altura, formando ângulo de 70° com a parede. Adotando sen 70° = 0,94, cos 70° = 0,34 e tg 70° = 2,75, o comprimento dessa escada é inferior a 10 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao encostar uma vassoura na parede, o lado que toca diretamente o ângulo medido é sempre o vizinho dele (adjacente), mesmo que esse lado esteja em pé na vertical.\nFórmula: cos 70° = cateto adjacente ÷ hipotenusa, em metros. Serve porque o ângulo de 70° fica encostado na parede, tornando a altura de 6,8 m o cateto adjacente e a escada a hipotenusa.\nPasso 1: substituir os valores na fórmula do cosseno. 0,34 = 6,8 ÷ L.\nPasso 2: isolar o comprimento L dividindo 6,8 por 0,34. L = 6,8 ÷ 0,34 = 680 ÷ 34 = 20 m.\nConclusão: A escada mede 20 m, não menos que 10 m. O resultado abaixo de 10 m (6,8 ÷ 0,94 ≈ 7,23 m) vem de usar seno no piloto automático só por se tratar de altura.\nRegra rápida: Antes de escolher seno ou cosseno, confira em qual lado o ângulo dado realmente encosta.",
  "pegadinha": "Associar automaticamente altura ao seno e dividir 6,8 por 0,94, obtendo 7,23 m, sem notar que 70° é formado com a parede.",
  "conhecimento": "Cateto oposto e cateto adjacente dependem da posição do ângulo de referência, e não de o lado ser vertical ou horizontal.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-15-12",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Aplicações da tangente",
  "subassunto": "Duas visadas sob ângulos de 30° e 60° para a mesma altura",
  "dificuldade": 5,
  "raciocinio": "Montar tg 60° = h ÷ x e tg 30° = h ÷ (x + 60), eliminar h para achar x = 30 m e obter h = 30√3 m.",
  "enunciado": "De um ponto A no solo plano, vê-se o topo de um mastro vertical sob ângulo de elevação de 30°; avançando 60 m em linha reta até um ponto B rumo à base, o ângulo sobe para 60°. Sem contar a altura do observador, o mastro mede exatamente 30√3 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando você caminha em direção a um poste alto, precisa erguer mais a cabeça para ver a ponta; comparando os dois ângulos e os metros andados, descobre-se a altura sem medir a parede.\nFórmula: tg α = cateto oposto ÷ cateto adjacente, em metros, com tg 60° = √3 e tg 30° = √3 ÷ 3. Serve porque ambos os triângulos compartilham a altura h e têm bases ligadas pelos 60 m.\nPasso 1: chamar de x a distância de B à base e aplicar tg 60°. √3 = h ÷ x, logo h = x√3.\nPasso 2: aplicar tg 30° no triângulo maior, de base x + 60. √3 ÷ 3 = h ÷ (x + 60), logo x + 60 = h√3.\nPasso 3: trocar h por x√3. x + 60 = x√3 × √3 = 3x, então 2x = 60 e x = 30 m.\nPasso 4: substituir x em h = x√3. h = 30√3 m.\nConclusão: A altura do mastro mede exatamente 30√3 m, confirmando o enunciado.\nRegra rápida: Com visadas de 30° e 60° rumo à base, a distância final vale metade do trecho andado e a altura é esse valor vezes √3.",
  "pegadinha": "Usar os 60 m como se fossem a distância total até a base do mastro ou confundir tg 30° com tg 60°.",
  "conhecimento": "Duas observações alinhadas de um objeto vertical formam dois triângulos retângulos com a mesma altura, resolvidos por sistema com tangentes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-01",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Geometria Espacial",
  "subassunto": "Conceitos primitivos e classificação de sólidos",
  "dificuldade": 5,
  "raciocinio": "Verificar se todas as faces do cone são planas (poliedro) ou se há superfície curva (corpo redondo).",
  "enunciado": "Na geometria espacial, edificada sobre os conceitos primitivos de ponto, reta, plano e espaço, o cone de revolução classifica-se como poliedro, pois possui vértice definido e base formada por face plana.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa caixa de sapato e num chapéu de festa. A caixa só tem paredes retinhas e chatas; já o chapéu tem uma volta arredondada que rola na mesa.\nRegra: A geometria espacial parte dos conceitos primitivos ponto, reta, plano e espaço. Os sólidos dividem-se em poliedros, que têm todas as faces planas em forma de polígono, e corpos redondos, que têm superfície curva. Ter base plana e vértice não torna o cone um poliedro, porque sua lateral é curva.\nConclusão: A primeira parte sobre os conceitos primitivos está certa, mas classificar o cone como poliedro está errado, pois ele é corpo redondo junto com cilindro e esfera.\nRegra rápida: Se o sólido tem parte curva que rola, como cone, cilindro ou esfera, é corpo redondo e nunca poliedro.",
  "pegadinha": "Mistura a lista correta dos conceitos primitivos com uma justificativa sedutora (ter base plana e vértice) para classificar o cone como poliedro.",
  "conhecimento": "Poliedros possuem exclusivamente faces poligonais planas; cone, cilindro e esfera são corpos redondos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-02",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cubo (hexaedro regular)",
  "subassunto": "Volume em litros e diagonal do cubo",
  "dificuldade": 5,
  "raciocinio": "Converter litros em dm³, extrair a raiz cúbica para achar a aresta em cm e multiplicar por √3 (não por √2).",
  "enunciado": "Um reservatório interno com formato de hexaedro regular apresenta capacidade máxima de 125 litros; nessas condições, a medida de sua diagonal interna equivale a 50√2 centímetros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um aquário em forma de dado de jogo. A diagonal da face cruza apenas o vidro do fundo; já a diagonal do cubo atravessa o meio da água de um canto de baixo até o canto oposto de cima.\nFórmula: Volume do cubo é V = a³ (a é a aresta; em dm, o volume sai em dm³, e 1 dm³ = 1 litro). Diagonal do cubo é D = a × √3. Usamos V para achar a aresta e depois D para medir de um canto ao oposto.\nPasso 1: transformar capacidade em volume. 125 litros = 125 dm³.\nPasso 2: achar a aresta tirando a raiz cúbica. a³ = 125, então a = 5 dm, pois 5 × 5 × 5 = 125.\nPasso 3: converter a aresta para centímetros. 5 dm × 10 = 50 cm.\nPasso 4: calcular a diagonal do cubo. D = 50 × √3 = 50√3 cm.\nConclusão: A diagonal mede 50√3 cm, e não 50√2 cm. O valor 50√2 cm surge do descuido de calcular a diagonal de uma face (a × √2) em vez da diagonal interna do cubo.\nRegra rápida: No cubo, a diagonal da face usa √2, mas a diagonal do cubo inteiro usa √3.",
  "pegadinha": "Usa o termo técnico hexaedro regular e troca a diagonal do cubo (a√3) pela diagonal da face (a√2).",
  "conhecimento": "No cubo de aresta a, o volume é a³, 1 dm³ equivale a 1 litro e a diagonal interna mede a√3.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-03",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cubo (hexaedro regular)",
  "subassunto": "Diagonal do cubo e área total com conversão de unidade",
  "dificuldade": 5,
  "raciocinio": "Extrair a aresta da diagonal a√3, converter dm para m antes de elevar ao quadrado e multiplicar por 6 faces.",
  "enunciado": "Uma caixa metálica em formato de cubo cuja diagonal interna mede 4√3 decímetros possui área total exatamente igual a 0,96 metro quadrado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em forrar com papel de presente todas as 6 tampas quadradas iguais de uma caixa em forma de dado. Primeiro descobrimos o tamanho da borda e depois somamos a área dos 6 quadrados.\nFórmula: Diagonal do cubo é D = a × √3 e área total é At = 6 × a², em que a é a aresta. A diagonal entrega a aresta, e a área total soma as 6 faces quadradas.\nPasso 1: achar a aresta pela diagonal. 4√3 = a × √3, logo a = 4 dm.\nPasso 2: converter a aresta para metros. 4 dm ÷ 10 = 0,4 m.\nPasso 3: calcular a área de uma face. 0,4 × 0,4 = 0,16 m².\nPasso 4: multiplicar pelas 6 faces do cubo. At = 6 × 0,16 = 0,96 m².\nConclusão: A área total equivale exatamente a 0,96 m², confirmando a afirmação. Quem converte área dividindo por 10 em vez de 100 acha 9,6 m² por engano.\nRegra rápida: Converta a aresta antes de elevar ao quadrado e lembre que 1 m² vale 100 dm².",
  "pegadinha": "A conversão de dm² para m² divide por 100, fazendo o valor correto 0,96 m² parecer pequeno demais para quem divide por 10.",
  "conhecimento": "A área total do cubo é 6a², e cada casa na escala de áreas altera a unidade por fator 100.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-04",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Paralelepípedo reto-retângulo",
  "subassunto": "Volume com unidades mistas e número mínimo de viagens",
  "dificuldade": 5,
  "raciocinio": "Converter cm para m, multiplicar as três dimensões para achar o volume por viagem e arredondar o quociente para cima.",
  "enunciado": "Uma caçamba em forma de paralelepípedo reto-retângulo mede 4 metros de comprimento, 2,5 metros de largura e 80 centímetros de altura; para transportar 122 metros cúbicos de areia, exigem-se, no mínimo, 16 viagens.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine encher um balde de 8 litros várias vezes para levar 122 litros de água até uma caixa. Se sobrar um restinho de água no chão, você precisa fazer mais uma ida só para buscá-lo.\nFórmula: Volume do paralelepípedo é V = c × l × h, com comprimento (c), largura (l) e altura (h) na mesma unidade, em metros, para dar volume em m³.\nPasso 1: converter a altura de centímetros para metros. 80 cm ÷ 100 = 0,8 m.\nPasso 2: calcular o volume de uma viagem. V = 4 × 2,5 × 0,8 = 10 × 0,8 = 8 m³.\nPasso 3: dividir a carga total pelo volume da caçamba. 122 ÷ 8 = 15,25 viagens.\nPasso 4: arredondar para cima. Em 15 viagens cabem 15 × 8 = 120 m³, faltando 2 m³, o que exige a 16ª viagem.\nConclusão: São necessárias no mínimo 16 viagens, exatamente como afirmado. Arredondar 15,25 para 15 deixaria 2 m³ de areia para trás.\nRegra rápida: Em número mínimo de viagens, qualquer sobra depois da vírgula força arredondar para cima.",
  "pegadinha": "O quociente 15,25 induz ao arredondamento comum para 15, quando o transporte integral exige sempre o inteiro imediatamente superior.",
  "conhecimento": "O volume do paralelepípedo reto-retângulo é o produto de suas três dimensões na mesma unidade, e restos positivos demandam uma viagem adicional.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-05",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Prismas",
  "subassunto": "Definição, paralelepípedo e classificação reto ou oblíquo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que retângulos são paralelogramos e que tanto prismas retos quanto oblíquos mantêm bases congruentes paralelas e faces laterais paralelogramos.",
  "enunciado": "Todo paralelepípedo constitui espécie de prisma, podendo ser reto ou oblíquo, e em qualquer prisma as bases são sempre congruentes e paralelas, sendo suas faces laterais invariavelmente paralelogramos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa pilha de folhas retangulares bem alinhada sobre a mesa e depois empurre o topo de leve para o lado. A pilha inclina, mas o teto e o chão continuam iguais e paralelos, e as laterais só viram paralelogramos inclinados.\nRegra: Prisma é o poliedro com duas bases congruentes e paralelas ligadas por faces laterais em forma de paralelogramo. Se as arestas laterais formam 90° com a base, é reto; se inclinam, é oblíquo. Todo paralelepípedo é um prisma de bases paralelogramos, podendo ser reto ou oblíquo.\nConclusão: Mesmo no prisma oblíquo, as faces laterais continuam sendo paralelogramos (pois retângulos também são paralelogramos) e as bases seguem congruentes e paralelas, tornando a afirmação verdadeira.\nRegra rápida: Todo retângulo é paralelogramo; por isso, todo prisma, reto ou oblíquo, sempre tem laterais paralelogramos.",
  "pegadinha": "Termos fortes como sempre e invariavelmente induzem o candidato a marcar errado por confundir paralelogramo com retângulo.",
  "conhecimento": "Todo prisma tem duas bases congruentes paralelas e faces laterais paralelogramos, e o paralelepípedo é o prisma cujas bases são paralelogramos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-06",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Prismas",
  "subassunto": "Planificação e volume de prisma reto triangular",
  "dificuldade": 5,
  "raciocinio": "Reconhecer o triângulo retângulo 6-8-10, calcular a área de uma só base (÷ 2) e multiplicar pela altura do prisma.",
  "enunciado": "A planificação de um prisma reto compõe-se de dois triângulos congruentes de lados 6 cm, 8 cm e 10 cm e de três retângulos de altura 15 cm; logo, o volume desse sólido é igual a 720 cm³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine montar uma embalagem triangular de chocolate a partir do papelão aberto. As duas tampas triangulares fecham as pontas, e o espaço de dentro depende só da área de uma tampa vezes o comprimento.\nFórmula: Volume do prisma é V = Sb × H, em que Sb é a área de uma base (em cm²) e H é a altura (em cm). Para triângulo retângulo, Sb = (cateto × cateto) ÷ 2.\nPasso 1: verificar se o triângulo da base é retângulo. 6² + 8² = 36 + 64 = 100 = 10², então os catetos são 6 cm e 8 cm.\nPasso 2: calcular a área de uma base. Sb = (6 × 8) ÷ 2 = 48 ÷ 2 = 24 cm².\nPasso 3: multiplicar a área de uma base pela altura. V = 24 × 15 = 360 cm³.\nConclusão: O volume correto é 360 cm³, não 720 cm³. O valor 720 cm³ aparece quando se esquece de dividir por 2 a área do triângulo ou quando se usam as duas bases da planificação na conta.\nRegra rápida: No volume do prisma, multiplique a altura pela área de apenas uma base.",
  "pegadinha": "A menção aos dois triângulos na planificação induz a somar as duas bases ou esquecer a divisão por 2 na área do triângulo, dobrando o volume.",
  "conhecimento": "O volume de qualquer prisma é o produto da área de uma única base pela altura do sólido.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-07",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Pirâmides",
  "subassunto": "Apótema da pirâmide, altura e volume",
  "dificuldade": 5,
  "raciocinio": "Usar metade da aresta da base com o apótema da pirâmide para achar a altura e dividir o produto Sb × H por 3 no volume.",
  "enunciado": "Uma pirâmide quadrangular regular com aresta da base de 10 cm e apótema da pirâmide de 13 cm apresenta altura igual a 12 cm e volume correspondente a 1.200 cm³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma barraca de acampamento com chão quadrado e teto em ponta. A lona inclinada da parede é mais comprida que o poste central que fica em pé no meio, e o ar dentro da barraca é só um terço do de uma caixa da mesma altura.\nFórmula: No triângulo interno, Ap² = H² + ap², com Ap = apótema da pirâmide, H = altura e ap = metade da aresta da base (em cm). O volume é V = (Sb × H) ÷ 3, pois a pirâmide afunila até o topo.\nPasso 1: achar o apótema da base quadrada. ap = 10 ÷ 2 = 5 cm.\nPasso 2: achar a altura H. 13² = H² + 5² → 169 = H² + 25 → H² = 144 → H = 12 cm.\nPasso 3: calcular a área da base. Sb = 10 × 10 = 100 cm².\nPasso 4: calcular o volume da pirâmide. V = (100 × 12) ÷ 3 = 1.200 ÷ 3 = 400 cm³.\nConclusão: A altura realmente vale 12 cm, mas o volume é 400 cm³. O número 1.200 cm³ vem do descuido de esquecer de dividir por 3.\nRegra rápida: Sólido com ponta, como pirâmide e cone, sempre divide por 3 no volume.",
  "pegadinha": "Traz a altura correta (12 cm) para ganhar confiança e esconde no final o volume sem o fator de um terço (volume do prisma).",
  "conhecimento": "Na pirâmide regular, Ap² = H² + ap² e o volume equivale a um terço do produto da área da base pela altura.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-08",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Pirâmides",
  "subassunto": "Relação entre aresta lateral, apótema da pirâmide e altura",
  "dificuldade": 5,
  "raciocinio": "Comparar hipotenusas e catetos nos dois triângulos retângulos da pirâmide regular: Al > Ap > H.",
  "enunciado": "Em qualquer pirâmide regular, independentemente do polígono da base, a medida da aresta lateral é sempre maior que a do apótema da pirâmide, o qual supera invariavelmente a altura do sólido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa tenda em forma de pirâmide com um poste central vertical. A distância do topo até o meio da parede já é inclinada e maior que o poste; e a viga que desce até a quina do chão desce ainda mais inclinada e longa.\nRegra: Em qualquer pirâmide regular, a altura H e o apótema da base ap formam os catetos de um triângulo retângulo cuja hipotenusa é o apótema da pirâmide Ap, logo Ap > H. Na face lateral, Ap e metade da aresta da base formam os catetos cuja hipotenusa é a aresta lateral Al, logo Al > Ap.\nConclusão: Como a hipotenusa é sempre o maior lado do triângulo retângulo, a ordem Al > Ap > H vale sem exceção para qualquer pirâmide regular, confirmando a afirmação.\nRegra rápida: Na pirâmide regular, a ordem do maior para o menor é sempre aresta lateral > apótema > altura.",
  "pegadinha": "Emprega palavras absolutas (qualquer, sempre, invariavelmente) em uma desigualdade geométrica que de fato não admite exceção.",
  "conhecimento": "Em toda pirâmide regular, a aresta lateral é hipotenusa frente ao apótema da pirâmide, que é hipotenusa frente à altura.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-09",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cilindro",
  "subassunto": "Cilindro equilátero: área total e volume",
  "dificuldade": 5,
  "raciocinio": "Usar h = 2r no cilindro equilátero para achar r = 5 cm, somar área lateral com duas bases e calcular π × r² × h.",
  "enunciado": "Um cilindro equilátero cuja geratriz mede 10 centímetros apresenta área total igual a 150π centímetros quadrados e volume correspondente a 250π centímetros cúbicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa lata redonda cuja altura é exatamente igual à largura da tampa de ponta a ponta. Para achar a área total, somamos o rótulo em volta com as duas tampas redondas.\nFórmula: No cilindro equilátero, a altura (geratriz h) vale o diâmetro (h = 2 × r). Área total é At = 2 × π × r × h + 2 × π × r² e volume é V = π × r² × h, com r e h em cm.\nPasso 1: achar o raio da base. 10 = 2 × r, logo r = 5 cm.\nPasso 2: calcular a área lateral (rótulo). Al = 2 × π × 5 × 10 = 100π cm².\nPasso 3: somar as duas bases para ter a área total. At = 100π + 2 × π × 5² = 100π + 50π = 150π cm².\nPasso 4: calcular o volume. V = π × 5² × 10 = π × 25 × 10 = 250π cm³.\nConclusão: Ambos os resultados (150π cm² e 250π cm³) batem com a afirmação. O erro comum é confundir raio com altura ou esquecer uma das tampas.\nRegra rápida: Cilindro equilátero significa altura igual ao dobro do raio (h = 2r), não igual ao raio.",
  "pegadinha": "Exige saber que geratriz de cilindro reto equivale à altura, que no equilátero h = 2r e que a área total soma as duas bases.",
  "conhecimento": "No cilindro equilátero, altura e geratriz coincidem com o diâmetro da base (h = g = 2r).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-10",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cilindro",
  "subassunto": "Cilindro de revolução a partir de retângulo",
  "dificuldade": 5,
  "raciocinio": "Identificar o lado do eixo de rotação como a altura (h = 6 cm) e o outro lado como o raio (r = 4 cm).",
  "enunciado": "A rotação completa de um retângulo de lados 4 cm e 6 cm em torno do seu lado maior gera um cilindro de revolução cujo volume equivale a 144π cm³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Segure um cartão de visita em pé pelo lado maior e gire como uma porta giratória. O lado preso no eixo vira a altura do cilindro, e o lado livre que varre o ar vira o raio do círculo.\nFórmula: O volume do cilindro de revolução é V = π × r² × h, com raio (r) e altura (h) em cm. O lado que funciona como eixo de giro é sempre a altura h, e o outro lado é o raio r.\nPasso 1: identificar altura e raio. Giro em torno do lado maior significa h = 6 cm e r = 4 cm.\nPasso 2: elevar o raio ao quadrado. r² = 4² = 16 cm².\nPasso 3: calcular o volume. V = π × 16 × 6 = 96π cm³.\nConclusão: O volume correto é 96π cm³, não 144π cm³. O valor 144π cm³ nasce do descuido de inverter os papéis, usando 6 cm como raio e 4 cm como altura (π × 6² × 4 = 144π).\nRegra rápida: Na rotação do retângulo, o lado fixo no eixo é a altura; o lado livre é o raio.",
  "pegadinha": "Apresenta exatamente o volume obtido ao trocar raio por altura, fazendo girar em torno do lado errado.",
  "conhecimento": "No cilindro de revolução gerado por um retângulo, o lado tomado como eixo é a altura e o lado perpendicular é o raio.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-11",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cone",
  "subassunto": "Volume do cone a partir de diâmetro e geratriz",
  "dificuldade": 5,
  "raciocinio": "Dividir o diâmetro por 2 para obter o raio, achar a altura pela relação g² = h² + r² e só então aplicar o volume do cone.",
  "enunciado": "Um cone de revolução cujo diâmetro da base mede 12 metros e cuja geratriz mede 10 metros tem volume igual a 120π metros cúbicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense num funil de cozinha. A parede inclinada do funil (geratriz) é mais comprida que a altura reta por dentro dele; para saber quanto líquido cabe, precisamos da altura reta, não da parede inclinada.\nFórmula: No cone reto, g² = h² + r² (g = geratriz, h = altura, r = raio, todos em m) e o volume é V = (π × r² × h) ÷ 3. Primeiro achamos h com o triângulo retângulo interno.\nPasso 1: achar o raio dividindo o diâmetro por 2. r = 12 ÷ 2 = 6 m.\nPasso 2: achar a altura h. 10² = h² + 6² → 100 = h² + 36 → h² = 64 → h = 8 m.\nPasso 3: calcular o volume do cone. V = (π × 6² × 8) ÷ 3 = (π × 36 × 8) ÷ 3 = 12 × 8 × π = 96π m³.\nConclusão: O volume mede 96π m³, não 120π m³. O valor 120π m³ surge do erro de jogar a geratriz 10 m direto no lugar da altura: (π × 36 × 10) ÷ 3 = 120π.\nRegra rápida: No volume do cone, nunca use a geratriz no lugar da altura; ache h antes.",
  "pegadinha": "Substitui a altura pela geratriz diretamente na fórmula do volume, mantendo o raio correto e a divisão por 3.",
  "conhecimento": "No cone reto, a geratriz é hipotenusa de um triângulo retângulo com altura e raio, e o volume usa a altura, não a geratriz.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-16-12",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Esfera",
  "subassunto": "Revolução de semicírculo e área da secção plana",
  "dificuldade": 5,
  "raciocinio": "Obter o raio da esfera pela metade do diâmetro, calcular o raio da secção com R² = d² + r² e aplicar a área do círculo π × r².",
  "enunciado": "Uma esfera gerada pela rotação de um semicírculo de 26 cm de diâmetro em torno de seu diâmetro, ao ser seccionada por um plano distante 5 cm do centro, origina secção plana com área de 144π cm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine cortar uma laranja com uma faca reta sem passar pelo miolo. A fatia aberta forma um círculo menor que a metade da laranja, e quanto mais longe do centro você corta, menor fica o raio da fatia.\nFórmula: Girar um semicírculo em torno do diâmetro gera uma esfera de mesmo diâmetro. Na secção plana, R² = d² + r² (R = raio da esfera, d = distância do corte ao centro, r = raio da fatia, em cm) e a área da fatia é A = π × r².\nPasso 1: achar o raio da esfera. R = 26 ÷ 2 = 13 cm.\nPasso 2: achar o raio da secção. 13² = 5² + r² → 169 = 25 + r² → r² = 144 → r = 12 cm.\nPasso 3: calcular a área da secção circular. A = π × 12² = 144π cm².\nConclusão: A área da secção mede exatamente 144π cm², confirmando a afirmação. O erro mais comum é esquecer de dividir o diâmetro por 2.\nRegra rápida: No corte plano da esfera, o raio da esfera é sempre a hipotenusa (R² = d² + r²).",
  "pegadinha": "Combina a definição da esfera de revolução com diâmetro (não raio) e o cálculo do raio da secção plana antes da área.",
  "conhecimento": "Toda secção plana de uma esfera de raio R a distância d do centro é um círculo de raio r tal que R² = d² + r².",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-01",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Representação de conjuntos",
  "subassunto": "Propriedade para enumeração nos inteiros e número de subconjuntos",
  "dificuldade": 5,
  "raciocinio": "Enumerar todos os inteiros no intervalo incluindo o zero e o extremo com ≤, para depois calcular 2ⁿ.",
  "enunciado": "Considere o conjunto P = {x ∈ Z / −2 ≤ x < 4}, expresso por propriedade. Ao escrevê-lo por enumeração, constata-se que P é finito e admite exatamente 32 subconjuntos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense nos andares de um prédio que vai do 2º subsolo (−2) ao 3º andar, passando pelo térreo (0). Se você pular o térreo na contagem, errará quantos andares existem no prédio.\nFórmula: Total de subconjuntos = 2ⁿ, em que n é a quantidade de elementos distintos do conjunto. Ela serve aqui porque cada elemento pode entrar ou ficar fora de um subconjunto.\nPasso 1: listar os inteiros que satisfazem −2 ≤ x < 4 (o sinal ≤ inclui o −2, e o sinal < deixa o 4 de fora). P = {−2, −1, 0, 1, 2, 3}.\nPasso 2: contar os elementos de P. São 6 elementos ao todo, logo n = 6.\nPasso 3: calcular o total de subconjuntos. 2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64.\nConclusão: P é finito, mas possui 64 subconjuntos, e não 32. O número 32 (2⁵) aparece quando se esquece o zero ou se exclui o −2 da contagem.\nRegra rápida: Nos inteiros, sempre conte o zero e confira se os extremos têm sinal de igual antes de aplicar 2ⁿ.",
  "pegadinha": "Esquecer o zero ou excluir o −2 ao enumerar o intervalo, achando 5 elementos e 2⁵ = 32.",
  "conhecimento": "Um conjunto finito com n elementos distintos possui 2ⁿ subconjuntos, e o zero pertence ao conjunto Z.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-02",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Pertinência e inclusão",
  "subassunto": "Relações de pertinência e inclusão nos conjuntos numéricos N, Z, Q e I",
  "dificuldade": 5,
  "raciocinio": "Simplificar a fração para verificar pertinência em Z e conferir a hierarquia N ⊂ Z ⊂ Q com Q e I disjuntos.",
  "enunciado": "Considere os conjuntos numéricos N, Z, Q e I. Embora a fração −12/3 pertença a Z, nenhum elemento de Q pertence a I, de modo que N ⊂ Z ⊂ Q e Q ⊄ I são relações simultaneamente verdadeiras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine caixas encaixadas: os naturais ficam dentro dos inteiros, que ficam dentro dos racionais. Já os irracionais ficam em outra caixa separada, sem dividir nenhum item com os racionais.\nFórmula: Usa-se ∈ entre elemento e conjunto e ⊂ entre dois conjuntos. Simplificar uma fração mostra em qual conjunto o número realmente está.\nPasso 1: efetuar a divisão da fração. −12 ÷ 3 = −4.\nPasso 2: classificar o resultado. Como −4 é um inteiro negativo, temos −12/3 ∈ Z.\nPasso 3: checar as relações entre conjuntos. Vale N ⊂ Z ⊂ Q, e nenhum elemento de Q pertence a I, logo Q ⊄ I.\nConclusão: Todas as relações descritas na frase se confirmam ao simplificar −12/3 e aplicar a hierarquia de N, Z, Q e I.\nRegra rápida: Simplifique frações antes de julgar a pertinência e lembre que Q e I não têm nenhum elemento em comum.",
  "pegadinha": "Achar que toda fração fica fora de Z sem perceber que −12 ÷ 3 resulta no inteiro −4.",
  "conhecimento": "Uma fração com divisão exata representa um número inteiro, vale N ⊂ Z ⊂ Q e racionais não pertencem a I.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-03",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Igualdade de conjuntos",
  "subassunto": "Inclusão recíproca, elementos repetidos na enumeração e número de subconjuntos",
  "dificuldade": 5,
  "raciocinio": "Desconsiderar ordem e repetição em B, verificar se A ⊂ B e B ⊂ A e calcular 2ⁿ com os elementos distintos.",
  "enunciado": "Se A = {x ∈ N / 1 ≤ x ≤ 3} e B = {3, 1, 2, 1}, então A ⊂ B e B ⊂ A ocorrem simultaneamente, de modo que A e B são conjuntos iguais e possuem, cada um, exatamente 8 subconjuntos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Se o nome de uma mesma pessoa aparecer escrito duas vezes na lista de presença, o grupo não ganha um integrante extra. Trocar a ordem dos nomes também não muda quem faz parte da lista.\nFórmula: A = B se, e somente se, A ⊂ B e B ⊂ A. O total de subconjuntos é 2ⁿ, com n sendo a quantidade de elementos distintos do conjunto.\nPasso 1: escrever A por enumeração com os naturais de 1 até 3. A = {1, 2, 3}, logo n = 3.\nPasso 2: limpar repetições e ordenar B. O número 1 repetido conta só uma vez, então B = {1, 2, 3}, também com n = 3.\nPasso 3: comparar inclusão e subconjuntos. Como todo elemento de A está em B e vice-versa, vale A ⊂ B e B ⊂ A (A = B), e cada conjunto tem 2³ = 2 × 2 × 2 = 8 subconjuntos.\nConclusão: As duas inclusões ocorrem juntas, os conjuntos são iguais e ambos possuem 8 subconjuntos, exatamente como afirmado.\nRegra rápida: Elemento repetido em chaves conta uma única vez, e todo conjunto está sempre contido em si mesmo.",
  "pegadinha": "Contar o número 1 duas vezes em B e achar que B tem 4 elementos ou que A ⊂ B e B ⊂ A não podem valer juntos.",
  "conhecimento": "Dois conjuntos são iguais se, e somente se, um está contido no outro, independentemente de ordem ou repetição na listagem.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-04",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Inclusão e pertinência",
  "subassunto": "Transitividade da relação de inclusão versus não transitividade da pertinência",
  "dificuldade": 5,
  "raciocinio": "Separar a transitividade de ⊂ (sempre válida) da relação ∈ (não transitiva em conjuntos de conjuntos).",
  "enunciado": "Considere três conjuntos quaisquer A, B e C. Se A ⊂ B e B ⊂ C, conclui-se necessariamente que A ⊂ C; analogamente, se A ∈ B e B ∈ C, conclui-se necessariamente que A ∈ C.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Coloque uma moeda dentro de um saquinho e o saquinho dentro de uma mochila fechada. Quem abre a mochila enxerga um saquinho, não uma moeda solta lá dentro; por isso, pertencer a um grupo que pertence a outro não garante pertencer ao último.\nRegra: A inclusão (⊂) é transitiva: se A ⊂ B e B ⊂ C, então A ⊂ C sempre vale. Já a pertinência (∈) não é transitiva, pois um conjunto pode ser um único bloco inteiro dentro de outro. Por exemplo, com A = {1}, B = {{1}} e C = {{{1}}}, temos A ∈ B e B ∈ C, mas o único elemento de C é {{1}}, logo A ∉ C.\nConclusão: A primeira parte da frase é verdadeira, mas a segunda falha porque trata a pertinência como se fosse transitiva.\nRegra rápida: Inclusão (⊂) sempre atravessa níveis por transitividade; pertinência (∈) vale apenas de um nível para o imediatamente seguinte.",
  "pegadinha": "Estender por analogia a propriedade transitiva da inclusão para a relação de pertinência.",
  "conhecimento": "A inclusão entre conjuntos é transitiva, mas a relação de pertinência não é necessariamente transitiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-05",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Número de subconjuntos",
  "subassunto": "Exclusão do conjunto vazio e do próprio conjunto na fórmula 2ⁿ",
  "dificuldade": 5,
  "raciocinio": "Calcular 2⁶ e descontar os dois subconjuntos extremos proibidos pelo enunciado (o vazio e o conjunto completo).",
  "enunciado": "Uma chefia dispõe de 6 agentes para formar uma equipe que tenha pelo menos 1 e no máximo 5 integrantes. Nessas condições, o total de equipes distintas possíveis, desconsiderada a ordem de escolha, é igual a 63.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em montar uma salada escolhendo entre 6 ingredientes disponíveis. Se a regra proíbe o prato vazio e também proíbe colocar todos os 6 ingredientes juntos, você precisa descartar essas duas opções extremas do total.\nFórmula: Total de subconjuntos = 2ⁿ, onde n é o número de elementos. Essa contagem inclui sempre o conjunto vazio (0 elementos) e o próprio conjunto inteiro (n elementos).\nPasso 1: calcular todos os subconjuntos possíveis com 6 agentes. 2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64.\nPasso 2: retirar a equipe com 0 integrantes (conjunto vazio), proibida por “pelo menos 1”. 64 − 1 = 63.\nPasso 3: retirar a equipe com todos os 6 agentes (o próprio conjunto), proibida por “no máximo 5”. 63 − 1 = 62.\nConclusão: São possíveis 62 equipes, e não 63. O valor 63 vem do descuido de descontar apenas o conjunto vazio e esquecer que o conjunto completo também faz parte de 2⁶.\nRegra rápida: A fórmula 2ⁿ sempre inclui o vazio e o conjunto completo; se o enunciado vetar ambos, subtraia 2.",
  "pegadinha": "Descontar apenas o conjunto vazio (64 − 1 = 63) e esquecer de excluir também o próprio conjunto com todos os 6 agentes.",
  "conhecimento": "O conjunto vazio e o próprio conjunto são sempre subconjuntos e entram na contagem de 2ⁿ.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-06",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos disjuntos",
  "subassunto": "Ausência de elementos comuns, subconjunto vazio comum e diferença A − B",
  "dificuldade": 5,
  "raciocinio": "Distinguir elemento comum (inexistente em disjuntos) de subconjunto comum (o vazio) e aplicar a definição de A − B.",
  "enunciado": "Se dois conjuntos não vazios A e B são disjuntos, eles não compartilham nenhum elemento, mas ainda assim possuem o conjunto vazio como subconjunto comum, sendo A − B sempre igual a A.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine duas prateleiras de supermercado sem nenhum produto igual entre elas: uma só com frutas e outra só com ferramentas. Se você tentar tirar da prateleira de frutas tudo o que existe na de ferramentas, não tira nada, e as frutas ficam inteiras.\nRegra: Conjuntos disjuntos não têm nenhum elemento em comum. Ainda assim, o conjunto vazio (∅) é subconjunto de todo e qualquer conjunto, logo ∅ ⊂ A e ∅ ⊂ B sempre valem. Na diferença A − B, retiramos de A só o que também está em B; como nada se repete, A − B = A.\nConclusão: Mesmo sem elementos em comum, A e B compartilham o subconjunto vazio e mantêm A − B = A, confirmando a afirmação inteira.\nRegra rápida: Conjuntos disjuntos não têm elemento em comum, mas sempre dividem o subconjunto ∅ e têm A − B = A.",
  "pegadinha": "Achar que conjuntos disjuntos não têm nem subconjunto em comum ou que a diferença A − B resulta em ∅.",
  "conhecimento": "Conjuntos disjuntos não têm elementos comuns, têm ∅ como subconjunto comum e satisfazem A − B = A.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-07",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos disjuntos e subconjuntos",
  "subassunto": "Número de subconjuntos da união de dois conjuntos disjuntos",
  "dificuldade": 5,
  "raciocinio": "Descobrir a quantidade de elementos de A e de B separadamente, somá-las na união e só então aplicar 2ⁿ.",
  "enunciado": "Considere dois conjuntos disjuntos A e B tais que A admita exatamente 16 subconjuntos e B admita exatamente 8 subconjuntos. Nessas condições, a união A ∪ B admite exatamente 24 subconjuntos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se uma lanchonete tem 4 tipos de pão e outra tem 3 tipos de recheio diferentes, juntar tudo no mesmo balcão não apenas soma as opções separadas: permite combinar pães com recheios, multiplicando as escolhas.\nFórmula: Total de subconjuntos = 2ⁿ, onde n é a quantidade de elementos. Para conjuntos disjuntos, n(A ∪ B) = n(A) + n(B), pois nada se repete na união.\nPasso 1: achar quantos elementos tem A. Como 2⁴ = 16, o conjunto A tem 4 elementos.\nPasso 2: achar quantos elementos tem B. Como 2³ = 8, o conjunto B tem 3 elementos.\nPasso 3: somar os elementos na união, pois A e B são disjuntos. n(A ∪ B) = 4 + 3 = 7 elementos.\nPasso 4: calcular os subconjuntos da união. 2⁷ = 2 × 2 × 2 × 2 × 2 × 2 × 2 = 128.\nConclusão: A união admite 128 subconjuntos, e não 24. O número 24 nasce do erro de somar 16 + 8 direto, esquecendo os subconjuntos que misturam elementos de A e de B.\nRegra rápida: Primeiro descubra quantos elementos há na união e só depois aplique 2ⁿ; nunca some quantidades de subconjuntos.",
  "pegadinha": "Somar diretamente os totais de subconjuntos (16 + 8 = 24) em vez de somar os números de elementos (4 + 3 = 7) e calcular 2⁷.",
  "conhecimento": "Na união de conjuntos disjuntos somam-se os elementos, o que multiplica as quantidades de subconjuntos (2⁴ × 2³ = 2⁷).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-08",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjunto complementar",
  "subassunto": "Dependência do conjunto complementar em relação ao conjunto universo U",
  "dificuldade": 5,
  "raciocinio": "Enumerar U₁ e U₂ separadamente, calcular U − A em cada contexto e verificar a inclusão do zero em U₂.",
  "enunciado": "Considere o conjunto A = {2, 4, 6}. Se o conjunto universo mudar de U₁ = {x ∈ N / 1 ≤ x ≤ 8} para U₂ = {x ∈ Z / −2 ≤ x ≤ 8}, o complementar de A passará de 5 para 8 elementos, incluindo o zero.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: O complementar de um conjunto é como a sobra de uma folha de papel depois de recortar uma figura. Se você recorta a mesma figura de uma folha maior, a sobra fica maior e ganha pedaços que antes não existiam.\nFórmula: Complementar de A no universo U é Aᶜ = U − A (todos os elementos de U que não estão em A). O resultado muda sempre que U muda.\nPasso 1: listar U₁ e calcular Aᶜ nele. U₁ = {1, 2, 3, 4, 5, 6, 7, 8} (8 elementos); retirando {2, 4, 6}, sobram {1, 3, 5, 7, 8}, com 5 elementos.\nPasso 2: listar U₂ com os inteiros de −2 até 8. U₂ = {−2, −1, 0, 1, 2, 3, 4, 5, 6, 7, 8}, com 11 elementos.\nPasso 3: calcular Aᶜ em U₂. Retirando {2, 4, 6}, sobram {−2, −1, 0, 1, 3, 5, 7, 8}, com 11 − 3 = 8 elementos, incluindo o 0.\nConclusão: Ao trocar U₁ por U₂, o complementar passa mesmo de 5 para 8 elementos e passa a conter o zero.\nRegra rápida: O complementar Aᶜ depende sempre do universo U; calcule U − A de novo toda vez que o contexto mudar.",
  "pegadinha": "Esquecer o zero ao contar os inteiros de −2 a 8 e achar 10 elementos em U₂ (o que daria 7 elementos em Aᶜ).",
  "conhecimento": "O complementar de um conjunto é sempre relativo ao conjunto universo adotado (Aᶜ = U − A).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-09",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjunto complementar",
  "subassunto": "Inversão da relação de inclusão ao passar para os complementares",
  "dificuldade": 5,
  "raciocinio": "Testar com um exemplo pequeno que, quando A está dentro de B, o que fica fora de A é maior do que o que fica fora de B.",
  "enunciado": "Se A e B são subconjuntos de um mesmo conjunto universo U, com A ⊂ B e A ≠ B, então todo elemento de A pertence também a B, o que implica necessariamente que o complementar Aᶜ esteja contido em Bᶜ.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um terreno grande (U) com um jardim (B) e, dentro do jardim, um pequeno canteiro (A). A área que fica fora do canteiro (Aᶜ) é maior do que a área que fica fora do jardim inteiro (Bᶜ), pois inclui o resto do jardim.\nRegra: O complementar Aᶜ reúne tudo o que está em U fora de A. Quanto menor o conjunto, maior o seu complementar. Por isso, se A ⊂ B, a inclusão se inverte nos complementares: vale Bᶜ ⊂ Aᶜ. Por exemplo, com U = {1, 2, 3}, A = {1} e B = {1, 2}, temos Aᶜ = {2, 3} e Bᶜ = {3}, logo Bᶜ ⊂ Aᶜ, mas Aᶜ ⊄ Bᶜ.\nConclusão: A primeira parte é verdadeira, mas o final erra ao manter a direção da inclusão em vez de invertê-la para Bᶜ ⊂ Aᶜ.\nRegra rápida: Quando um conjunto está contido no outro (A ⊂ B), passar para o complementar inverte o sentido (Bᶜ ⊂ Aᶜ).",
  "pegadinha": "Manter o mesmo sentido da inclusão (Aᶜ ⊂ Bᶜ) sem perceber que o conjunto menor deixa uma sobra maior no universo.",
  "conhecimento": "Em um mesmo conjunto universo, se A ⊂ B, então o complementar de B está contido no complementar de A (Bᶜ ⊂ Aᶜ).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-10",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Complemento relativo (diferença)",
  "subassunto": "Condição para A − B ser vazio e dependência da ordem na diferença",
  "dificuldade": 5,
  "raciocinio": "Lembrar que A − B só zera quando todo elemento de A está em B e que inverter a ordem muda o conjunto resultante.",
  "enunciado": "Dados dois conjuntos A e B, a diferença A − B resulta no conjunto vazio somente quando A ⊂ B; nesse caso, se B possuir algum elemento fora de A, a diferença B − A será não vazia e distinta de A − B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine riscar da sua lista de compras (A) tudo o que já existe na despensa (B). Sua lista só zera completamente se todos os itens dela já estiverem na despensa; porém, na despensa ainda podem sobrar outros produtos que não estavam na lista.\nRegra: A diferença A − B guarda os elementos de A que não pertencem a B. Para não sobrar nada (A − B = ∅), cada elemento de A precisa estar em B, o que significa A ⊂ B. Além disso, a ordem altera a diferença: havendo algum item em B fora de A, esse item entra em B − A, tornando B − A ≠ ∅ e diferente de A − B.\nConclusão: As duas partes da afirmação descrevem com exatidão quando a diferença zera e por que a ordem dos conjuntos muda o resultado.\nRegra rápida: A diferença A − B só dá vazio quando A ⊂ B, e em geral A − B é diferente de B − A.",
  "pegadinha": "Desconfiar da palavra “somente” ou achar que A − B = ∅ exige A = B ou que A e B sejam disjuntos.",
  "conhecimento": "A diferença A − B é vazia se, e somente se, A ⊂ B, e a operação depende da ordem dos conjuntos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-11",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com dois conjuntos",
  "subassunto": "Cálculo da diferença E − D com elementos fora da união",
  "dificuldade": 5,
  "raciocinio": "Descontar primeiro os veículos sem falha para achar a união, descobrir a intersecção e só então calcular E − D.",
  "enunciado": "Em uma fiscalização de 140 veículos, 90 tiveram falha de equipamento (E), 70 tiveram falha documental (D) e 20 não tiveram nenhuma das duas. Nesse caso, o conjunto E − D possui exatamente 70 veículos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Em uma oficina, alguns carros entram só para conserto mecânico, outros só para elétrica, outros para os dois e alguns apenas para revisão sem defeito. Para achar quem teve só o primeiro defeito, primeiro descobrimos quantos tiveram os dois.\nFórmula: n(E ∪ D) = n(E) + n(D) − n(E ∩ D), onde n indica a quantidade, ∪ é a união (pelo menos uma falha) e ∩ é a intersecção (as duas). Já E − D fica só com quem está em E.\nPasso 1: achar quantos veículos tiveram pelo menos uma falha. 140 − 20 = 120.\nPasso 2: somar os dois conjuntos e achar a intersecção (duas falhas). 90 + 70 = 160; excedente = 160 − 120 = 40.\nPasso 3: retirar a intersecção de E para obter E − D. 90 − 40 = 50 veículos.\nConclusão: O conjunto E − D tem 50 veículos, e não 70. O valor 70 surge quando se esquece de descontar os 20 veículos sem falha, achando intersecção errada de 160 − 140 = 20 e fazendo 90 − 20 = 70.\nRegra rápida: Tire primeiro quem está fora dos dois conjuntos; só depois compare a soma com a união para achar a intersecção.",
  "pegadinha": "Usar o total de 140 em vez da união de 120, achando intersecção de 20 e chegando erroneamente a 90 − 20 = 70.",
  "conhecimento": "A diferença E − D corresponde aos elementos exclusivos de E, obtidos após descontar os de fora e achar a intersecção.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-17-12",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com três conjuntos",
  "subassunto": "Descoberta da intersecção dos três conjuntos a partir do total e dos de fora",
  "dificuldade": 5,
  "raciocinio": "Retirar quem não concluiu nenhum módulo para obter a união e aplicar inclusão-exclusão para isolar a intersecção tripla.",
  "enunciado": "Em um curso com 190 agentes, 90 concluíram o módulo A, 80 o B e 60 o C; concluíram A e B 30 agentes, A e C 25, B e C 20, e 20 não concluíram nenhum. Assim, exatamente 15 agentes concluíram os três módulos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine somar as listas de três clubes esportivos de uma escola. Quem está em dois clubes entra duplicado na soma, e quem está nos três entra triplicado; ao descontar as duplas, tiramos demais quem está nos três e precisamos devolver esse grupo no final.\nFórmula: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + g, onde n é a quantidade, ∪ é a união, ∩ são as duplas e g é quem fez os três módulos.\nPasso 1: achar a união (quem concluiu pelo menos um módulo). 190 − 20 = 170.\nPasso 2: somar os três conjuntos e subtrair as três duplas. (90 + 80 + 60) − (30 + 25 + 20) = 230 − 75 = 155.\nPasso 3: encontrar a intersecção tripla comparando com a união. 155 + g = 170, logo g = 170 − 155 = 15.\nConclusão: Exatamente 15 agentes concluíram os três módulos, confirmando a afirmação.\nRegra rápida: Em três conjuntos, tire primeiro os de fora, some os individuais, subtraia as duplas e o que faltar para a união é a intersecção dos três.",
  "pegadinha": "Esquecer de subtrair os 20 que não concluíram nenhum módulo ou inverter o sinal da intersecção tripla na fórmula.",
  "conhecimento": "Na inclusão-exclusão de três conjuntos, soma-se a intersecção tripla após somar os conjuntos individuais e subtrair as duplas.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-01",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Fatorial",
  "subassunto": "Subtração, simplificação de fatoriais e 0! = 1",
  "dificuldade": 5,
  "raciocinio": "Abrir os fatoriais maiores até 5! para simplificar e lembrar que 0! vale 1, não zero.",
  "enunciado": "O resultado da expressão numérica (7! − 6!) ÷ [5! × (1! + 0!)], em que o símbolo ! indica o fatorial de um número natural, é igual a 36.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no fatorial como uma escada que multiplica todos os degraus até o 1, enquanto 0! é o chão firme que vale 1, e não zero.\nFórmula: n! = n × (n − 1) × ... × 1, sendo n um número natural, com os casos especiais 1! = 1 e 0! = 1. Ela permite abrir os fatoriais maiores até aparecer o menor para simplificar a divisão.\nPasso 1: abrir 7! e 6! usando 5! como base. 7! = 7 × 6 × 5! = 42 × 5! e 6! = 6 × 5!.\nPasso 2: subtrair o numerador. 42 × 5! − 6 × 5! = 36 × 5!.\nPasso 3: calcular os parênteses do denominador com 1! = 1 e 0! = 1. 1! + 0! = 2, logo o denominador vale 5! × 2.\nPasso 4: dividir numerador por denominador cancelando 5!. (36 × 5!) ÷ (2 × 5!) = 36 ÷ 2 = 18.\nConclusão: O valor correto é 18, e não 36. O erro 36 aparece quando se troca 0! = 1 por 0! = 0, deixando o denominador igual a 5! × 1.\nRegra rápida: Por definição, 0! vale sempre 1; na soma ou subtração de fatoriais, abra os maiores até o menor para colocar em evidência.",
  "pegadinha": "Assumir que 0! = 0 faz o denominador virar 5! × 1 e conduz exatamente ao valor errado 36.",
  "conhecimento": "Por definição, 0! = 1 e 1! = 1, e fatoriais em soma ou diferença simplificam-se evidenciando o menor fatorial.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-02",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Fatorial",
  "subassunto": "Simplificação algébrica de fatoriais e validade para n = 1",
  "dificuldade": 5,
  "raciocinio": "Colocar n! em evidência no numerador, abrir até (n − 1)! e confirmar que 0! = 1 valida n = 1.",
  "enunciado": "Para qualquer número natural n maior ou igual a 1, o quociente entre a diferença (n + 1)! − n! e o fatorial (n − 1)! é sempre igual a n².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine pilhas de caixas em que cada pilha tem um fator multiplicador a mais que a anterior; ao comparar pilhas vizinhas, a parte comum se corta inteira na divisão.\nFórmula: n! = n × (n − 1)!, sendo n um natural maior ou igual a 1, e 0! = 1. Essa relação serve para reescrever os fatoriais maiores em função de (n − 1)! e cancelar o denominador.\nPasso 1: escrever (n + 1)! em função de n!. (n + 1)! = (n + 1) × n!.\nPasso 2: subtrair n! colocando-o em evidência. (n + 1) × n! − 1 × n! = n × n!.\nPasso 3: abrir n! como n × (n − 1)!. O numerador vira n × n × (n − 1)! = n² × (n − 1)!.\nPasso 4: dividir por (n − 1)!, que nunca zera, pois para n = 1 temos 0! = 1. [n² × (n − 1)!] ÷ (n − 1)! = n².\nConclusão: A igualdade vale para todo natural n ≥ 1 (por exemplo, para n = 1, (2! − 1!) ÷ 0! = 1 ÷ 1 = 1 = 1²), confirmando o enunciado.\nRegra rápida: Quando um fatorial maior aparece com (n − 1)! no denominador, abra todos até (n − 1)! e lembre que 0! = 1 não anula a fração.",
  "pegadinha": "Desconfiar das palavras “qualquer” e “sempre” ou achar que n = 1 zera o denominador por gerar 0!.",
  "conhecimento": "A relação recorrente (n + 1)! = (n + 1) × n! permite fatorar diferenças de fatoriais, e 0! = 1 garante a divisão para n = 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-03",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação simples",
  "subassunto": "Anagramas com restrição de vogais nas duas extremidades",
  "dificuldade": 5,
  "raciocinio": "Preencher primeiro o início e o fim com vogais sem repetição (3 × 2) e depois permutar as 5 letras restantes.",
  "enunciado": "Um sistema gera códigos de acesso utilizando anagramas da palavra GUINCHO. Nessa situação, a quantidade de códigos distintos que começam e terminam por vogal é igual a 360.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em montar uma fila de 7 cadeiras escolhendo primeiro quem senta nas duas pontas e só depois embaralhando quem sobrou no meio.\nFórmula: Princípio multiplicativo nas pontas e Pₙ = n! nas vagas do meio, sendo n o total de letras restantes. Serve para impor regras de posição sem repetir letras.\nPasso 1: listar as 7 letras distintas de GUINCHO: 3 vogais (U, I, O) e 4 consoantes (G, N, C, H).\nPasso 2: escolher as vogais das pontas: 3 opções no início e 2 no fim. 3 × 2 = 6.\nPasso 3: embaralhar as 5 letras que sobraram no meio. 5! = 5 × 4 × 3 × 2 × 1 = 120.\nPasso 4: multiplicar as etapas. 6 × 120 = 720.\nConclusão: O total é 720, não 360. O valor 360 surge ao usar combinação (3) nas pontas, esquecendo que trocar a vogal inicial pela final gera outro código.\nRegra rápida: Preencha primeiro as casas com restrição e depois faça o fatorial das letras restantes.",
  "pegadinha": "Usar combinação C(3, 2) = 3 para as extremidades, ignorando que a ordem entre a primeira e a última vogal altera o anagrama.",
  "conhecimento": "Em permutações com restrição nas extremidades, a ordem entre a primeira e a última posição importa e deve ser contada por arranjo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-04",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação simples",
  "subassunto": "Contagem complementar para três elementos não ficarem todos juntos",
  "dificuldade": 5,
  "raciocinio": "Calcular o total de filas (6!) e descontar o caso em que as três blindadas formam um bloco (4! × 3!).",
  "enunciado": "Em um comboio formado por seis viaturas distintas, das quais três são blindadas, existem exatamente 576 maneiras de organizá-las em fila única sem que as três viaturas blindadas fiquem todas juntas, em posições consecutivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Em vez de contar todas as filas permitidas uma a uma, pense em contar o estacionamento inteiro e tirar apenas os casos em que as três blindadas grudam como um único vagão.\nFórmula: Total permitido = P(total) − [P(blocos) × P(interna)], em que P(n) = n! embaralha todos os elementos. A subtração evita ter de somar separadamente os casos com duas juntas e nenhuma junta.\nPasso 1: calcular todas as filas possíveis com 6 viaturas distintas. 6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.\nPasso 2: colar as 3 blindadas em 1 bloco. Somadas às outras 3 viaturas, formam 4 peças na fila: 4! = 24.\nPasso 3: permutar as 3 blindadas dentro do bloco e multiplicar. 3! = 6; casos proibidos = 24 × 6 = 144.\nPasso 4: subtrair os proibidos do total. 720 − 144 = 576.\nConclusão: Há 576 filas válidas, confirmando a afirmação; esquecer o 3! interno levaria ao erro 696.\nRegra rápida: Para “não ficarem todos juntos”, calcule o total e desconte o bloco multiplicado pela permutação interna.",
  "pegadinha": "Esquecer de permutar as três viaturas dentro do bloco (obtendo 696) ou confundir “não todas juntas” com “nenhuma vizinha”.",
  "conhecimento": "O complementar de “três elementos todos juntos” admite que dois fiquem juntos e o terceiro separado, sendo obtido por total menos bloco.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-05",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação com repetição",
  "subassunto": "Anagramas com duas letras diferentes repetidas",
  "dificuldade": 5,
  "raciocinio": "Dividir 8! pelo produto dos fatoriais de cada letra repetida: 3! dos R e 2! dos A.",
  "enunciado": "Para codificar etiquetas de uma operação viária, utilizam-se todos os anagramas distintos da palavra BARREIRA. Nesse caso, é possível formar exatamente 6.720 etiquetas diferentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine trocar duas notas iguais de 10 reais de bolso: você mexeu nas notas, mas o resultado visual é idêntico, então essas trocas repetidas precisam ser descontadas.\nFórmula: Permutação com repetição = n! ÷ (a! × b!), em que n é o total de letras e a, b são as quantidades de cada letra repetida. Divide-se pelos fatoriais para eliminar ordens idênticas.\nPasso 1: contar as letras de BARREIRA. São 8 letras: R aparece 3 vezes, A aparece 2 vezes, e B, E, I aparecem 1 vez.\nPasso 2: calcular o fatorial do total. 8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40.320.\nPasso 3: calcular os descontos das repetições. 3! = 6 e 2! = 2; multiplicando, 6 × 2 = 12.\nPasso 4: dividir o total pelo desconto. 40.320 ÷ 12 = 3.360.\nConclusão: São 3.360 etiquetas, não 6.720. O erro 6.720 ocorre ao dividir por 6 (esquecendo o 2! dos dois A ou usando 3 × 2 sem fatorial).\nRegra rápida: Em anagramas com repetição, divida o fatorial total pelo produto dos fatoriais de cada letra repetida.",
  "pegadinha": "Dividir por 3 × 2 = 6 sem aplicar o fatorial (ou descontar apenas os três R e esquecer os dois A), chegando a 6.720.",
  "conhecimento": "Na permutação com repetição, cada grupo de elementos idênticos gera um divisor fatorial próprio no denominador.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-06",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação com repetição",
  "subassunto": "Anagramas com repetição e restrição na letra inicial",
  "dificuldade": 5,
  "raciocinio": "Separar em dois casos (iniciar com A e iniciar com E), pois fixar A reduz sua repetição restante.",
  "enunciado": "Considerando todos os anagramas distintos formados com as letras da palavra CARRETA, exatamente 540 deles começam por uma vogal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em tirar uma camisa de uma gaveta antes de arrumar o resto: se você tira uma das duas camisas azuis iguais, sobra só uma azul; se tira a branca, as duas azuis continuam repetidas.\nFórmula: Permutação com repetição = n! ÷ (a! × b!), aplicada separadamente a cada letra distinta que pode iniciar o anagrama, pois fixar uma letra repetida altera o desconto do restante.\nPasso 1: identificar as vogais de CARRETA (7 letras: A repete 2 vezes, R repete 2 vezes, e E aparece 1 vez).\nPasso 2: fixar A no início. Sobram 6 letras (C, A, R, R, E, T), com apenas R repetido 2 vezes: 6! ÷ 2! = 720 ÷ 2 = 360.\nPasso 3: fixar E no início. Sobram 6 letras (C, A, A, R, R, T), com A e R repetidos 2 vezes cada: 6! ÷ (2! × 2!) = 720 ÷ 4 = 180.\nPasso 4: somar os dois casos excludentes. 360 + 180 = 540.\nConclusão: Existem exatamente 540 anagramas começando por vogal, confirmando o enunciado.\nRegra rápida: Se a posição fixa puder receber letra repetida ou letra única, separe em casos antes de descontar as repetições.",
  "pegadinha": "Contar os dois A iniciais como opções distintas (multiplicando 360 por 2) ou aplicar o mesmo divisor nos dois casos.",
  "conhecimento": "Ao fixar um elemento repetido em uma posição, restam menos repetições dele para o cálculo da permutação do restante.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-07",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação com repetição",
  "subassunto": "Ordens cronológicas de eventos com tipos repetidos",
  "dificuldade": 5,
  "raciocinio": "Modelar a sequência de tipos de autuação como anagrama de 9 posições com repetições 5, 2 e 2.",
  "enunciado": "Em um plantão, foram registradas, uma por vez, 9 autuações: 5 por velocidade, 2 por embriaguez e 2 por ultrapassagem. Considerando apenas o tipo de infração em cada momento, existem exatamente 756 ordens cronológicas distintas para esses registros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em registrar cada tipo de infração com uma letra (VVVVVEEUU): contar ordens cronológicas diferentes é exatamente o mesmo que contar quantos anagramas essa palavra forma.\nFórmula: Permutação com repetição = n! ÷ (a! × b! × c!), sendo n o total de eventos e a, b, c as repetições de cada tipo. Serve porque trocar dois registros do mesmo tipo não muda a sequência.\nPasso 1: montar a fração com 9 eventos e repetições 5, 2 e 2. 9! ÷ (5! × 2! × 2!).\nPasso 2: abrir 9! até 5! para cortar 5!. (9 × 8 × 7 × 6 × 5!) ÷ (5! × 2 × 2) = (9 × 8 × 7 × 6) ÷ 4.\nPasso 3: simplificar 8 ÷ 4 = 2 e multiplicar. 9 × 2 × 7 × 6 = 18 × 42 = 756.\nConclusão: São exatamente 756 ordens cronológicas distintas, confirmando a afirmação.\nRegra rápida: Sequência de eventos com tipos repetidos resolve-se como anagrama com repetição: fatorial do total dividido pelos fatoriais de cada grupo.",
  "pegadinha": "Tentar usar arranjo ou combinação em vez de enxergar uma permutação com repetição de três categorias.",
  "conhecimento": "A contagem de sequências temporais distintas entre eventos agrupados por tipo equivale à permutação com repetição.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-08",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação circular",
  "subassunto": "Disposição em círculo com dois elementos que não podem ficar lado a lado",
  "dificuldade": 5,
  "raciocinio": "Subtrair de PC₆ = 5! os casos em que o par fica junto em bloco (PC₅ × 2! = 4! × 2).",
  "enunciado": "Seis policiais devem sentar-se em torno de uma mesa circular, de modo que o chefe da equipe e seu substituto não fiquem lado a lado. Desconsideradas as rotações equivalentes, há exatamente 96 disposições distintas possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Numa roda de cadeiras, girar todo mundo junto não cria uma arrumação nova; para evitar que dois colegas sentem colados, calculamos todas as rodas e tiramos as que têm o par grudado.\nFórmula: PCₙ = (n − 1)!, em que n é o número de elementos no círculo. Usa-se (n − 1)! porque um elemento fica fixo como referência para descontar as rotações repetidas.\nPasso 1: calcular todas as arrumações circulares dos 6 policiais. PC₆ = (6 − 1)! = 5! = 120.\nPasso 2: unir chefe e substituto em 1 bloco, formando 5 peças no círculo. PC₅ = (5 − 1)! = 4! = 24.\nPasso 3: multiplicar pelas 2 trocas entre chefe e substituto dentro do bloco. 24 × 2! = 48.\nPasso 4: descontar do total. 120 − 48 = 72.\nConclusão: Há 72 disposições válidas, e não 96. O valor 96 vem de fazer 120 − 24, esquecendo que chefe e substituto podem inverter os lados entre si.\nRegra rápida: Na roda com bloco junto, faça (blocos − 1)! e multiplique sempre pela permutação interna do bloco.",
  "pegadinha": "Descontar apenas PC₅ = 24 sem multiplicar por 2! pela troca de posição entre o chefe e o substituto, chegando a 96.",
  "conhecimento": "Na permutação circular com bloco, o bloco reduz o número de elementos no ciclo, mas seus integrantes continuam permutando entre si.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-09",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Combinação",
  "subassunto": "Combinação complementar e método prático de cálculo",
  "dificuldade": 5,
  "raciocinio": "Usar C(14, 11) = C(14, 3) pela propriedade complementar e calcular (14 × 13 × 12) ÷ 3!.",
  "enunciado": "Em uma unidade com 14 agentes, a quantidade de maneiras distintas de escalar 11 deles para uma operação, sem distinção de funções, é igual à quantidade de maneiras de escolher 3 deles para permanecer na base e corresponde a 364 possibilidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando você separa frutas de uma cesta em dois montes (as que vão para a sacola e as que ficam), escolher quais 11 saem define automaticamente quais 3 ficam.\nFórmula: C(n, p) = n! ÷ [(n − p)! × p!] e propriedade complementar C(n, p) = C(n, n − p), sendo n o total e p o tamanho do grupo. Serve porque não há cargos e reduz drasticamente a conta.\nPasso 1: trocar C(14, 11) pela complementar C(14, 3), pois 11 + 3 = 14.\nPasso 2: aplicar o método prático descendo 3 fatores a partir de 14 e dividindo por 3!. (14 × 13 × 12) ÷ (3 × 2 × 1).\nPasso 3: simplificar 12 ÷ 6 = 2 e multiplicar. 14 × 13 × 2 = 182 × 2 = 364.\nConclusão: As duas escolhas têm exatamente o mesmo número de formas e resultam em 364 possibilidades, confirmando o enunciado.\nRegra rápida: Quando o grupo escolhido for quase do tamanho do total, troque pela combinação de quem fica de fora: C(n, p) = C(n, n − p).",
  "pegadinha": "Duvidar que escolher 11 gere o mesmo total que escolher 3 ou esquecer de dividir por 3! no cálculo prático.",
  "conhecimento": "Combinações de mesmo total n com quantidades p e n − p são complementares e têm resultados idênticos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-10",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Combinação",
  "subassunto": "Combinações em etapas independentes pelo princípio multiplicativo",
  "dificuldade": 5,
  "raciocinio": "Calcular separadamente C(6, 3), C(5, 2) e C(4, 1), dividindo por p! em cada uma, e multiplicar os resultados.",
  "enunciado": "Para uma fiscalização, serão escolhidos, sem distinção de função, 3 agentes dentre 6 disponíveis, 2 viaturas dentre 5 e 1 radar dentre 4. Nessas condições, existem 1.600 configurações distintas possíveis para a equipe e seus equipamentos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em montar um kit escolar escolhendo 3 cadernos, 2 canetas e 1 estojo: dentro de cada categoria a ordem não muda o kit, mas cada escolha de categoria multiplica as opções das outras.\nFórmula: C(n, p) = n! ÷ [(n − p)! × p!] em cada categoria e princípio multiplicativo entre etapas independentes. Serve porque os escolhidos dentro de cada grupo não têm hierarquia.\nPasso 1: escolher 3 agentes dentre 6. C(6, 3) = (6 × 5 × 4) ÷ (3 × 2 × 1) = 120 ÷ 6 = 20.\nPasso 2: escolher 2 viaturas dentre 5. C(5, 2) = (5 × 4) ÷ (2 × 1) = 20 ÷ 2 = 10.\nPasso 3: escolher 1 radar dentre 4. C(4, 1) = 4.\nPasso 4: multiplicar as três etapas. 20 × 10 × 4 = 800.\nConclusão: O total é 800, e não 1.600. O erro 1.600 nasce ao dividir C(6, 3) por 3 em vez de 3! = 6, achando 40 em vez de 20 (40 × 10 × 4 = 1.600).\nRegra rápida: Calcule uma combinação para cada grupo sem ordem e multiplique os resultados; no denominador sempre entra p!, nunca apenas p.",
  "pegadinha": "Dividir por 3 em vez de 3! = 6 ao calcular C(6, 3), duplicando o resultado de 800 para 1.600.",
  "conhecimento": "Quando uma escolha combina múltiplos subgrupos sem ordem de categorias distintas, multiplicam-se as combinações de cada etapa.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-11",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Princípio fundamental da contagem",
  "subassunto": "Números pares com algarismos distintos e conflito do zero",
  "dificuldade": 5,
  "raciocinio": "Separar o caso que termina em 0 dos que terminam em 2 ou 4, pois o 0 não pode ocupar a primeira casa.",
  "enunciado": "Utilizando apenas os algarismos de 0 a 5, é possível formar exatamente 48 números naturais pares de três algarismos distintos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine montar senhas de 3 dígitos com duas regras que brigam pelo número 0: ele pode ficar no final (para ser par), mas nunca no começo (senão vira número de 2 dígitos).\nFórmula: Princípio multiplicativo separado em casos excludentes (etapa 1 × etapa 2 × etapa 3). Separar o zero no final é indispensável porque ele muda quantas opções sobram para a primeira casa.\nPasso 1: contar os pares que terminam em 0 (1 opção no fim). Restam 5 opções para a 1ª casa e 4 para a 2ª: 5 × 4 × 1 = 20.\nPasso 2: contar os pares que terminam em 2 ou 4 (2 opções no fim). Na 1ª casa não entram o 0 nem o dígito usado (4 opções); na 2ª casa o 0 volta a valer (4 opções): 4 × 4 × 2 = 32.\nPasso 3: somar os dois casos. 20 + 32 = 52.\nConclusão: São 52 números, e não 48. O erro 48 ocorre ao não separar o zero, calculando 4 × 4 × 3 = 48 (ou contando os ímpares por engano).\nRegra rápida: Quando o 0 puder aparecer na última casa e for proibido na primeira, separe sempre em dois casos: termina em 0 e não termina em 0.",
  "pegadinha": "Resolver em conta única sem separar o caso terminado em zero, chegando a 4 × 4 × 3 = 48.",
  "conhecimento": "Quando duas restrições envolvem o mesmo elemento (como o zero), o princípio multiplicativo exige a separação em casos disjuntos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-18-12",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Arranjo e combinação",
  "subassunto": "Formação de equipe mista com cargos distintos e vagas sem hierarquia",
  "dificuldade": 5,
  "raciocinio": "Aplicar arranjo para os 2 cargos distintos (8 × 7) e combinação para os 2 auxiliares dentre os 6 restantes.",
  "enunciado": "A partir de um efetivo de 8 policiais, pretende-se formar uma equipe composta por 1 coordenador, 1 relator e 2 auxiliares sem distinção de função entre si. Nessas condições, há exatamente 840 maneiras distintas de compor essa equipe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa chapa de condomínio com síndico, tesoureiro e dois conselheiros comuns: trocar síndico com tesoureiro muda a diretoria, mas trocar os dois conselheiros entre si dá a mesma dupla.\nFórmula: Arranjo A(n, p) = n! ÷ (n − p)! para cargos distintos e Combinação C(n, p) = n! ÷ [(n − p)! × p!] para vagas iguais, multiplicados pelo princípio da contagem.\nPasso 1: escolher os cargos com ordem (coordenador e relator) dentre 8 policiais. 8 × 7 = 56.\nPasso 2: escolher 2 auxiliares sem ordem dentre os 6 policiais restantes. C(6, 2) = (6 × 5) ÷ (2 × 1) = 30 ÷ 2 = 15.\nPasso 3: multiplicar as duas etapas. 56 × 15 = 840.\nConclusão: Existem 840 equipes distintas, confirmando a afirmação; quem esquece de dividir por 2! nos auxiliares encontra o dobro (1.680).\nRegra rápida: Em equipes mistas, multiplique as vagas com cargo distinto (arranjo) pela combinação das vagas sem distinção escolhidas entre quem sobrou.",
  "pegadinha": "Aplicar arranjo nas quatro vagas (obtendo 1.680) ou combinação nas quatro (obtendo 70), misturando vagas com e sem ordem.",
  "conhecimento": "Quando uma mesma equipe mistura cargos hierarquizados e funções equivalentes, combinam-se arranjo e combinação sobre os elementos remanescentes.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-01",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Conceito básico de probabilidade",
  "subassunto": "Intervalo fechado [0, 1], evento vazio e evento certo",
  "dificuldade": 5,
  "raciocinio": "Verificar se o espaço amostral é finito e equiprovável: só nesse caso P = 0 equivale exclusivamente ao evento vazio e P = 1 ao espaço inteiro.",
  "enunciado": "Em um experimento aleatório com espaço amostral finito e resultados equiprováveis, a probabilidade de qualquer evento pertence sempre ao intervalo fechado de 0 a 1, sendo nula somente para o evento vazio e igual a 1 somente quando o evento coincide com todo o espaço amostral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na probabilidade como uma régua de chances que vai de 0 a 1. Tirar uma bola azul de uma sacola que só tem bolas vermelhas marca 0 na régua; tirar uma bola vermelha dessa mesma sacola marca 1.\nRegra: Em um sorteio com quantidade finita de resultados igualmente prováveis, a probabilidade é a fração entre o número de casos desejados e o total de casos possíveis. Como os casos desejados vão de 0 até o total, o resultado fica sempre entre 0 e 1, valendo 0 somente quando não há nenhum caso favorável (conjunto vazio) e 1 somente quando todos os resultados servem (espaço amostral inteiro).\nConclusão: A afirmação descreve com exatidão os limites e extremos da probabilidade em espaços finitos equiprováveis.\nRegra rápida: Probabilidade nunca é negativa nem passa de 1; em sorteio finito equiprovável, 0 é só o vazio e 1 é só o espaço todo.",
  "pegadinha": "Palavras restritivas como “sempre” e “somente” induzem o candidato a marcar errado mesmo quando a propriedade matemática é exata.",
  "conhecimento": "Em espaço amostral finito e equiprovável, 0 ≤ P(E) ≤ 1 sempre, sendo P(E) = 0 somente para o conjunto vazio e P(E) = 1 somente para todo o espaço amostral.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-02",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade de um evento",
  "subassunto": "Problema inverso com alteração do espaço amostral",
  "dificuldade": 5,
  "raciocinio": "Achar primeiro a quantidade inicial pela porcentagem e depois somar os novos veículos tanto no numerador quanto no denominador.",
  "enunciado": "Em um pátio com 250 veículos apreendidos, a probabilidade de sortear ao acaso um veículo com licenciamento vencido é de 18%. Se mais 50 veículos, todos com licenciamento vencido, derem entrada nesse pátio, a probabilidade de sortear um veículo nessa condição passará a ser superior a 32%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma jarra com água e suco concentrado. Quando você despeja mais concentrado na jarra, aumenta a parte de suco, mas o volume total de líquido também cresce junto.\nFórmula: P = F ÷ T, em que F é a quantidade de casos favoráveis e T é o total de casos possíveis. Ela serve aqui porque a entrada de novos veículos altera tanto F quanto T.\nPasso 1: achar quantos veículos vencidos havia no início. 18% de 250 = 0,18 × 250 = 45 veículos.\nPasso 2: somar os 50 novos veículos tanto aos vencidos quanto ao total. Favoráveis: 45 + 50 = 95. Total: 250 + 50 = 300.\nPasso 3: dividir os novos favoráveis pelo novo total. 95 ÷ 300 = 0,3166..., ou cerca de 31,67%.\nConclusão: A nova probabilidade é de 31,67%, que é menor que 32%. Quem esquece de somar os 50 veículos no total divide 95 por 250 e cai no valor errado de 38%.\nRegra rápida: Quando entram novos elementos no grupo, atualize o numerador e também o denominador.",
  "pegadinha": "Esquecer de acrescentar os 50 novos veículos ao total de 250 e dividir 95 por 250, obtendo 38%.",
  "conhecimento": "A entrada de novos elementos favoráveis aumenta igualmente os casos favoráveis e o tamanho do espaço amostral.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-03",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade de um evento",
  "subassunto": "Distribuição de frequências com dupla fronteira",
  "dificuldade": 5,
  "raciocinio": "Separar exatamente os valores incluídos por “pelo menos 1” e “menos de 3” (apenas 1 e 2) antes de dividir pelo total.",
  "enunciado": "Em 80 veículos vistoriados, registraram-se 0 infrações em 28 deles, 1 infração em 22, 2 em 14, 3 em 10 e 4 em 6. Sorteando-se ao acaso um desses veículos, a probabilidade de ele apresentar pelo menos 1 e menos de 3 infrações é igual a 45%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em gavetas numeradas de 0 a 4 guardando fichas de veículos. Pedir pelo menos 1 e menos de 3 significa abrir apenas as gavetas 1 e 2, deixando fechadas a 0 e a 3.\nFórmula: P = F ÷ T, em que F é a soma dos veículos nas faixas pedidas e T é o total de veículos vistoriados. Serve para transformar contagens de tabela em percentual.\nPasso 1: identificar quais quantidades atendem à condição. Pelo menos 1 inclui o 1; menos de 3 exclui o 3. Logo, servem apenas 1 ou 2 infrações.\nPasso 2: somar os veículos dessas duas faixas. F = 22 + 14 = 36 veículos.\nPasso 3: dividir pelo total de 80 veículos e passar para porcentagem. 36 ÷ 80 = 0,45 = 45%.\nConclusão: A probabilidade exata é de 45%, confirmando o valor afirmado. Incluir o 3 por descuido levaria a 46 ÷ 80 = 57,5%.\nRegra rápida: “Pelo menos” inclui o número citado; “menos de” deixa o número citado de fora.",
  "pegadinha": "Incluir a faixa de 3 infrações em “menos de 3” ou excluir a faixa de 1 infração em “pelo menos 1”.",
  "conhecimento": "Em eventos definidos por desigualdades em tabelas de frequência, “pelo menos k” inclui k e “menos de m” exclui m.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-04",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade de mais de um evento",
  "subassunto": "Retiradas sucessivas sem reposição",
  "dificuldade": 5,
  "raciocinio": "Contar os múltiplos de 4 de 1 a 20 e reduzir em 1 tanto o numerador quanto o denominador na segunda retirada.",
  "enunciado": "Retirando-se sucessivamente e sem reposição dois lacres de uma urna que contém 20 lacres numerados de 1 a 20, a probabilidade de ambos exibirem números múltiplos de 4 é igual a 1/16.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em puxar duas cartas de um baralho sem devolver a primeira ao monte. Na segunda puxada, o monte ficou menor e também sobrou uma carta a menos do tipo que já saiu.\nFórmula: P(A e B) = P(A) × P(B), multiplicando as chances de cada etapa porque os dois eventos precisam ocorrer juntos.\nPasso 1: contar os múltiplos de 4 de 1 a 20. São 4, 8, 12, 16 e 20, ou seja, 5 lacres.\nPasso 2: calcular a chance na 1ª retirada. 5 ÷ 20 = 1/4.\nPasso 3: calcular a chance na 2ª retirada, sem devolver o 1º lacre. Sobram 4 múltiplos em 19 lacres: 4 ÷ 19.\nPasso 4: multiplicar as duas etapas. (1/4) × (4/19) = 4 ÷ 76 = 1/19.\nConclusão: O valor correto é 1/19, e não 1/16. O resultado 1/16 surge quando se calcula (1/4) × (1/4), esquecendo que não houve reposição.\nRegra rápida: Sem reposição, cada retirada reduz em 1 o total e também o grupo de onde o item saiu.",
  "pegadinha": "Calcular (5/20) × (5/20) = 1/16 como se o primeiro lacre fosse devolvido à urna.",
  "conhecimento": "Em retiradas sucessivas sem reposição de elementos do mesmo tipo, diminuem-se 1 caso favorável e 1 caso possível a cada nova retirada.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-05",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade de mais de um evento",
  "subassunto": "Imposição de ordem em três sorteios sem reposição",
  "dificuldade": 5,
  "raciocinio": "Calcular a probabilidade de uma sequência fixa sem reposição e multiplicar pelas 3 posições possíveis do agente não perito.",
  "enunciado": "Em um posto rodoviário com 10 agentes, dos quais 4 são peritos, sorteiam-se ao acaso e sem reposição 3 agentes para uma diligência. Nessa situação, a probabilidade de exatamente 2 dos escolhidos serem peritos é inferior a 15%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine sortear três nomes para três cadeiras em fila. O único agente que não é perito pode cair na 1ª, na 2ª ou na 3ª cadeira, gerando três ordens diferentes que precisam ser somadas.\nFórmula: P = N × (P1 × P2 × P3), multiplicando as frações de cada retirada (sem reposição) e multiplicando por N, o número de ordens possíveis.\nPasso 1: calcular uma ordem fixa, como perito, perito e não perito. (4 ÷ 10) × (3 ÷ 9) × (6 ÷ 8) = 72 ÷ 720 = 0,10 = 10%.\nPasso 2: contar quantas ordens existem para 2 peritos e 1 não perito. São 3 ordens: PPN, PNP e NPP.\nPasso 3: multiplicar a chance de uma ordem pelas 3 ordens. 3 × 10% = 30%.\nConclusão: A probabilidade real é de 30%, muito acima de 15%. O erro de achar menos de 15% vem de calcular só uma ordem (10%) e esquecer de multiplicar por 3.\nRegra rápida: Em sorteio com resultados mistos, calcule uma ordem e multiplique por quantas ordens existem.",
  "pegadinha": "Calcular apenas a sequência (perito, perito, não perito) = 10% e concluir que é inferior a 15%, esquecendo as outras duas ordens equiprováveis.",
  "conhecimento": "Ao impor ordem em múltiplos eventos com elementos de tipos distintos, deve-se somar todas as ordenações equiprováveis possíveis.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-06",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Regra do “OU”",
  "subassunto": "União de eventos com desconto da interseção (múltiplos e primos)",
  "dificuldade": 5,
  "raciocinio": "Somar múltiplos de 3 e números primos de 1 a 20 e descontar o 3, que aparece nos dois grupos, sem contar o 1 como primo.",
  "enunciado": "Ao se sortear ao acaso um número inteiro de 1 a 20, inclusive, a probabilidade de que o número sorteado seja múltiplo de 3 ou número primo é igual a 65%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas listas de convidados. Quem aparece nas duas listas ao mesmo tempo acaba contado duas vezes quando somamos os totais, por isso precisamos descontar essa repetição uma vez.\nFórmula: P(A ou B) = P(A) + P(B) − P(A e B), em que A e B são os dois eventos e (A e B) é o que pertence aos dois juntos.\nPasso 1: contar os múltiplos de 3 de 1 a 20. São 3, 6, 9, 12, 15 e 18: 6 números.\nPasso 2: contar os primos de 1 a 20 (lembrando que 1 não é primo e 2 é primo). São 2, 3, 5, 7, 11, 13, 17 e 19: 8 números.\nPasso 3: achar a interseção (múltiplo de 3 e primo ao mesmo tempo). Só o número 3: 1 número.\nPasso 4: aplicar a fórmula. (6 ÷ 20) + (8 ÷ 20) − (1 ÷ 20) = 13 ÷ 20 = 0,65 = 65%.\nConclusão: A probabilidade exata é 65%, exatamente como afirmado.\nRegra rápida: Na regra do “ou”, some as chances e sempre desconte quem pertence aos dois grupos.",
  "pegadinha": "Esquecer de descontar o número 3 (obtendo 70%), contar o 1 como primo ou deixar o 2 de fora dos primos.",
  "conhecimento": "A probabilidade da união é P(A ou B) = P(A) + P(B) − P(A e B), e 2 é o único número primo par enquanto 1 não é primo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-07",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Regra do “OU”",
  "subassunto": "Cálculo da interseção a partir do complementar da união",
  "dificuldade": 5,
  "raciocinio": "Achar a união fazendo 100% − 38% = 62% e então subtrair 62% da soma 42% + 35% para encontrar a interseção.",
  "enunciado": "Em um lote de veículos fiscalizados, 42% tinham falha nos pneus, 35% tinham falha na iluminação e 38% não apresentavam nenhuma dessas duas falhas. Sorteando-se ao acaso um veículo desse lote, a probabilidade de ele ter ambas as falhas é superior a 20%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine duas toalhas sobre uma mesa deixando 38% dela descoberta. As toalhas cobrem 62% da mesa; tudo o que a soma das duas ultrapassar de 62% é a faixa onde uma sobrepõe a outra.\nFórmula: P(A ou B) = P(A) + P(B) − P(A e B), usada aqui para descobrir a interseção P(A e B) a partir da união.\nPasso 1: achar o percentual de veículos com pelo menos uma falha (união). 100% − 38% = 62%.\nPasso 2: somar os percentuais individuais das duas falhas. 42% + 35% = 77%.\nPasso 3: descontar a união para achar quem tem as duas falhas juntas. 77% − 62% = 15%.\nConclusão: Apenas 15% têm ambas as falhas, e não mais de 20%. Quem faz 100% − 77% acha 23%, e quem usa 38% direto sem tirar de 100% acha 39%, caindo no erro.\nRegra rápida: Primeiro ache a união (100% menos “nenhum”); depois, o excesso da soma é a interseção.",
  "pegadinha": "Subtrair 77% de 100% (achando 23%) ou colocar 38% no lugar da união na fórmula (achando 39%).",
  "conhecimento": "Conhecendo o percentual fora dos dois eventos, a união vale 100% menos esse valor, e a interseção é o excesso de P(A) + P(B) sobre a união.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-08",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Lançamento de dados",
  "subassunto": "Espaço amostral de três dados (6³ = 216) com imposição de ordem",
  "dificuldade": 5,
  "raciocinio": "Usar espaço amostral 6³ = 216 e contar todas as ordens dos dois trios que somam 16: {6,6,4} e {6,5,5}.",
  "enunciado": "No lançamento simultâneo de três dados comuns e honestos, com faces numeradas de 1 a 6, a probabilidade de que a soma dos três resultados obtidos seja exatamente igual a 16 é de 1/36.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um cadeado com três rodinhas numeradas de 1 a 6. Mesmo girando todas juntas, cada rodinha tem posição própria, então 6-6-4 e 4-6-6 são senhas diferentes.\nFórmula: P = F ÷ 6³, em que 6³ = 216 é o total de resultados ordenados de três dados e F é a quantidade de trios ordenados que somam 16.\nPasso 1: calcular o espaço amostral de 3 dados. 6³ = 6 × 6 × 6 = 216 resultados.\nPasso 2: listar os trios com soma 16 usando {6, 6, 4}. São 3 ordens: (6,6,4), (6,4,6) e (4,6,6).\nPasso 3: listar os trios com soma 16 usando {6, 5, 5}. São 3 ordens: (6,5,5), (5,6,5) e (5,5,6).\nPasso 4: somar os casos favoráveis e dividir pelo total. F = 3 + 3 = 6. P = 6 ÷ 216 = 1/36.\nConclusão: A chance exata é 1/36, confirmando a afirmação. Esquecer a ordem levaria a 2 ÷ 216 = 1/108.\nRegra rápida: Em lançamento de vários dados, use 6 elevado ao número de dados no total e trate sempre um dado de cada vez.",
  "pegadinha": "Ignorar a ordem no lançamento simultâneo (contando só 2 casos em 216) ou multiplicar cada trio por 6 ordens mesmo havendo faces repetidas.",
  "conhecimento": "Para n dados honestos, o espaço amostral ordenado tem 6ⁿ resultados e os casos favoráveis devem considerar todas as ordenações distintas.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-09",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Regra do “Pelo Menos Uma Vez”",
  "subassunto": "Complementar em dois lançamentos de dado com desigualdade estrita",
  "dificuldade": 5,
  "raciocinio": "Calcular a chance de não sair face maior que 4 em nenhum dos dois lançamentos (2/3 × 2/3) e descontar de 1.",
  "enunciado": "Em dois lançamentos consecutivos de um dado comum e honesto, a probabilidade de ocorrer uma face com número maior que 4 em pelo menos um dos lançamentos é igual a 2/3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas tentativas de abrir um cofre com senha sorteada. Para achar a chance de acertar pelo menos uma vez, fica mais direto calcular a chance de errar nas duas e descontar de 1.\nFórmula: P(pelo menos uma) = 1 − P(nenhuma). Serve para evitar contar duas vezes o caso em que o resultado desejado sai nos dois lançamentos.\nPasso 1: achar as faces que NÃO são maiores que 4. São 1, 2, 3 e 4 (o 4 entra na negação): 4 ÷ 6 = 2/3.\nPasso 2: calcular a chance de não sair face maior que 4 em nenhum dos dois lançamentos. (2/3) × (2/3) = 4/9.\nPasso 3: descontar de 1 para obter pelo menos uma face maior que 4. 1 − 4/9 = 5/9.\nConclusão: A probabilidade correta é 5/9 (cerca de 55,6%), menor que 2/3 (66,7%). O erro de achar 2/3 vem de somar 1/3 + 1/3 sem descontar a chance de sair maior que 4 nas duas vezes.\nRegra rápida: Em “pelo menos um”, nunca some as chances diretas; faça 1 menos a chance de “nenhum”.",
  "pegadinha": "Somar diretamente 2/6 + 2/6 = 2/3 sem descontar a interseção de sair face maior que 4 nos dois lançamentos.",
  "conhecimento": "A probabilidade de ocorrer um evento ao menos uma vez em repetições independentes é dada por 1 − P(não ocorrer em nenhuma vez).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-19-10",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Regra do “Pelo Menos Uma Vez”",
  "subassunto": "Complementar combinado com retiradas sem reposição",
  "dificuldade": 5,
  "raciocinio": "Usar 1 − P(todos os 3 válidos), atualizando numerador e denominador em cada uma das três retiradas sem reposição.",
  "enunciado": "De um lote com 8 coletes balísticos, dos quais 2 estão fora da validade, retiram-se ao acaso e sem reposição 3 unidades. Nessa situação, a probabilidade de que pelo menos um colete retirado esteja fora da validade é igual a 9/14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine escolher 3 frutas de um cesto com 8 frutas, sendo 2 estragadas. Em vez de somar os casos de pegar 1 ou 2 estragadas, calculamos a chance de as 3 saírem boas e tiramos de 1.\nFórmula: P(pelo menos um) = 1 − P(nenhum), usando multiplicação sem reposição para achar P(nenhum vencido), isto é, todos os 3 válidos.\nPasso 1: contar os coletes válidos no lote. 8 − 2 = 6 coletes válidos.\nPasso 2: calcular a chance de retirar 3 coletes válidos seguidos, sem reposição. (6 ÷ 8) × (5 ÷ 7) × (4 ÷ 6) = 120 ÷ 336 = 5/14.\nPasso 3: descontar de 1 para obter a chance de pelo menos um vencido. 1 − 5/14 = 9/14.\nConclusão: A probabilidade exata é 9/14 (cerca de 64,3%), confirmando a afirmação.\nRegra rápida: Junte “pelo menos um” com “sem reposição” calculando 1 menos a chance de todos serem do grupo oposto.",
  "pegadinha": "Tentar calcular o caso de 1 vencido esquecendo o caso de 2 vencidos, ou manter o denominador fixo em 8 como se houvesse reposição.",
  "conhecimento": "Em sorteios sem reposição, P(pelo menos um do grupo A) = 1 − P(todos fora de A), reduzindo os totais a cada retirada.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-01",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Amplitude total",
  "subassunto": "Dados agrupados em intervalos de classe",
  "dificuldade": 5,
  "raciocinio": "Subtrair o limite inferior da primeira classe do limite superior da última classe, ignorando frequências e pontos médios.",
  "enunciado": "Em um levantamento de velocidades agrupadas em quatro classes — 40 ⊢ 60, 60 ⊢ 80, 80 ⊢ 100 e 100 ⊢ 120 km/h —, com frequências respectivas de 5, 12, 9 e 4 veículos, a amplitude total da distribuição é igual a 60 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em medir a altura total de uma estante de quatro prateleiras: você mede da borda mais baixa da primeira até a borda mais alta da última, e não do meio de cada prateleira.\nFórmula: A = Lsup − Linf, onde A é a amplitude total (km/h), Lsup é o limite superior da última classe e Linf é o limite inferior da primeira. Serve para medir toda a faixa coberta pelos dados agrupados.\nPasso 1: identificar o limite inferior da primeira classe (40 ⊢ 60). Linf = 40 km/h.\nPasso 2: identificar o limite superior da última classe (100 ⊢ 120). Lsup = 120 km/h.\nPasso 3: subtrair os dois extremos, sem usar as frequências. A = 120 − 40 = 80 km/h.\nConclusão: a amplitude total é 80 km/h, e não 60 km/h. O valor 60 km/h vem do erro de subtrair os pontos médios das classes extremas (110 − 50 = 60) ou os limites inferiores (100 − 40 = 60).\nRegra rápida: em tabela com classes, amplitude total é sempre limite superior da última classe menos limite inferior da primeira.",
  "pegadinha": "Subtrair os pontos médios das classes extremas (110 − 50) ou os limites inferiores (100 − 40) para chegar a 60 km/h.",
  "conhecimento": "Em dados agrupados em classes, a amplitude total equivale à diferença entre o limite superior da última classe e o limite inferior da primeira.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-02",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Amplitude total e desvio absoluto",
  "subassunto": "Efeito da alteração de valores intermediários",
  "dificuldade": 5,
  "raciocinio": "Verificar que a amplitude depende só dos extremos, enquanto a média e os desvios absolutos mudam com os termos do meio.",
  "enunciado": "No conjunto de tempos de atendimento 4, 6, 6, 8 e 16 minutos, a substituição dos três termos intermediários por 5, 10 e 15 altera o maior desvio absoluto em relação à média, mas mantém inalterada a amplitude total do conjunto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um elástico preso entre dois pregos fixos. Mesmo movendo nós marcados no meio dele, a distância entre as pontas não muda, mas o ponto de equilíbrio se desloca.\nFórmula: A = Xmáx − Xmín e Di = |xi − média|, onde Xmáx e Xmín são os extremos e Di é a distância sem sinal de cada valor xi até a média (em minutos). Servem para comparar alcance total e afastamento da média.\nPasso 1: calcular a média e o maior desvio iniciais. Média = (4 + 6 + 6 + 8 + 16) ÷ 5 = 40 ÷ 5 = 8 min. Maior desvio = |16 − 8| = 8 min.\nPasso 2: calcular a média e o maior desvio novos. Média = (4 + 5 + 10 + 15 + 16) ÷ 5 = 50 ÷ 5 = 10 min. Maior desvio = |4 − 10| = |16 − 10| = 6 min.\nPasso 3: conferir a amplitude nos dois casos. A = 16 − 4 = 12 min antes e depois.\nConclusão: o maior desvio absoluto cai de 8 para 6 min, enquanto a amplitude fica em 12 min, confirmando a afirmação.\nRegra rápida: a amplitude ignora os termos intermediários, mas a média e os desvios absolutos mudam quando esses termos são alterados.",
  "pegadinha": "Supor que manter os valores mínimo e máximo fixos preserva também o maior desvio em relação à média.",
  "conhecimento": "A amplitude total usa apenas o maior e o menor valor do rol, enquanto o desvio absoluto depende da média de todos os elementos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-03",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Desvio absoluto",
  "subassunto": "Maior desvio absoluto com valor muito abaixo da média",
  "dificuldade": 5,
  "raciocinio": "Calcular a média e aplicar o módulo em todos os desvios, inclusive nos negativos, antes de escolher o maior.",
  "enunciado": "Durante cinco plantões, um posto registrou 2, 11, 13, 14 e 15 ocorrências. Nesse conjunto, o maior desvio absoluto em relação à média aritmética é igual a 4 ocorrências.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense na distância até um marco na estrada: quem está 9 km antes do marco fica mais longe dele do que quem está 4 km depois, pois distância nunca é negativa.\nFórmula: Di = |xi − média|, onde xi é cada registro (ocorrências) e as barras | | tiram o sinal negativo. Serve para medir o afastamento real de cada dado em relação à média.\nPasso 1: calcular a média dos cinco plantões. (2 + 11 + 13 + 14 + 15) ÷ 5 = 55 ÷ 5 = 11 ocorrências.\nPasso 2: calcular os desvios absolutos de cada valor. |2 − 11| = 9; |11 − 11| = 0; |13 − 11| = 2; |14 − 11| = 3; |15 − 11| = 4.\nPasso 3: escolher o maior valor obtido entre 9, 0, 2, 3 e 4, que é 9.\nConclusão: o maior desvio absoluto é 9 ocorrências, e não 4. O erro de marcar 4 surge ao esquecer o módulo e olhar apenas para o maior desvio positivo (15 − 11 = 4), desprezando o desvio −9.\nRegra rápida: no desvio absoluto, sempre transforme resultados negativos em positivos antes de comparar os afastamentos.",
  "pegadinha": "Descartar o desvio negativo (−9) e responder com o maior desvio positivo (15 − 11 = 4).",
  "conhecimento": "O desvio absoluto é o módulo da diferença entre o elemento e a média, sendo sempre maior ou igual a zero.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-04",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Desvio absoluto médio",
  "subassunto": "Dados agrupados sem classes (com frequências)",
  "dificuldade": 5,
  "raciocinio": "Usar as frequências como pesos tanto no cálculo da média quanto na média dos módulos dos desvios.",
  "enunciado": "Em dez veículos fiscalizados, apuraram-se 0 infração em 4 deles, 2 infrações em 2, 3 infrações em 2 e 5 infrações nos outros 2. O desvio absoluto médio do número de infrações por veículo nessa distribuição é igual a 1,6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa turma onde vários alunos tiram a mesma nota: para saber o afastamento médio em relação à média da sala, cada nota precisa entrar na conta tantas vezes quanto ela se repetiu.\nFórmula: DM = soma de (fi × |xi − média|) ÷ n, onde xi é o número de infrações, fi é a frequência (peso) e n é o total de veículos. Serve para achar o afastamento médio em dados agrupados.\nPasso 1: achar a média ponderada. (0 × 4 + 2 × 2 + 3 × 2 + 5 × 2) ÷ 10 = (0 + 4 + 6 + 10) ÷ 10 = 20 ÷ 10 = 2 infrações.\nPasso 2: multiplicar o módulo de cada desvio pela frequência. |0 − 2| × 4 = 8; |2 − 2| × 2 = 0; |3 − 2| × 2 = 2; |5 − 2| × 2 = 6.\nPasso 3: somar os produtos e dividir pelo total de veículos. (8 + 0 + 2 + 6) ÷ 10 = 16 ÷ 10 = 1,6.\nConclusão: o desvio absoluto médio é exatamente 1,6 infração por veículo, confirmando a afirmação.\nRegra rápida: em tabela de frequências, use as frequências como pesos tanto para achar a média quanto para achar o desvio médio.",
  "pegadinha": "Tratar os valores 0, 2, 3 e 5 como se ocorressem uma única vez cada, achando 1,5 em vez de 1,6.",
  "conhecimento": "Para dados agrupados com frequências, o desvio absoluto médio é a média ponderada dos módulos dos desvios em relação à média.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-05",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Desvio absoluto médio",
  "subassunto": "Dados agrupados em intervalos de classe",
  "dificuldade": 5,
  "raciocinio": "Substituir cada classe pelo seu ponto médio e ponderar tanto a média quanto os desvios absolutos pelas frequências.",
  "enunciado": "Os tempos de dez atendimentos, em minutos, foram distribuídos nas classes 0 ⊢ 10 (4 casos), 10 ⊢ 20 (4 casos), 20 ⊢ 30 (1 caso) e 30 ⊢ 40 (1 caso). Adotando-se os pontos médios das classes, o desvio absoluto médio dessa distribuição é igual a 10 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine caixas de frutas separadas por faixa de peso: sem pesar cada fruta, usamos o peso central da faixa, mas multiplicando pela quantidade de frutas de cada caixa.\nFórmula: DM = soma de (fi × |pm − média|) ÷ n, onde pm é o ponto médio da classe (minutos), fi é a frequência e n é o total de casos. Serve para estimar o desvio médio em intervalos.\nPasso 1: achar os pontos médios das classes: 5, 15, 25 e 35 min.\nPasso 2: calcular a média ponderada. (5 × 4 + 15 × 4 + 25 × 1 + 35 × 1) ÷ 10 = 140 ÷ 10 = 14 min.\nPasso 3: ponderar os módulos dos desvios e dividir por 10. (9 × 4 + 1 × 4 + 11 × 1 + 21 × 1) ÷ 10 = 72 ÷ 10 = 7,2 min.\nConclusão: o desvio absoluto médio é 7,2 min, e não 10 min. O valor 10 surge ao ignorar as frequências e tirar o desvio médio simples dos pontos médios 5, 15, 25 e 35.\nRegra rápida: em dados agrupados por classe, represente cada faixa pelo ponto médio, mas nunca dispense o peso da frequência.",
  "pegadinha": "Desprezar as frequências das classes e calcular o desvio médio simples dos quatro pontos médios (5, 15, 25 e 35), obtendo 10.",
  "conhecimento": "Em dados agrupados em classes, o desvio médio utiliza os pontos médios das classes ponderados pelas respectivas frequências.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-06",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância amostral",
  "subassunto": "Divisão por n − 1 em oposição à variância populacional",
  "dificuldade": 5,
  "raciocinio": "Identificar que se trata de amostra e dividir a soma dos quadrados dos desvios por n − 1, não por n.",
  "enunciado": "Em uma amostra aleatória de quatro plantões, registraram-se 7, 9, 9 e 15 retenções de veículos. A variância amostral do número de retenções por plantão é igual a 9.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: provar apenas algumas colheres de uma panela para julgar o tempero inteiro costuma esconder parte da variação real; por isso, na amostra, dividimos por um número menor (n − 1) para corrigir a estimativa.\nFórmula: s² = soma de (xi − média)² ÷ (n − 1), onde xi é cada dado, n é o tamanho da amostra e s² é a variância amostral. Serve para estimar a dispersão da população a partir de uma amostra.\nPasso 1: calcular a média. (7 + 9 + 9 + 15) ÷ 4 = 40 ÷ 4 = 10 retenções.\nPasso 2: elevar cada desvio ao quadrado e somar. (−3)² + (−1)² + (−1)² + 5² = 9 + 1 + 1 + 25 = 36.\nPasso 3: dividir por n − 1 = 3. s² = 36 ÷ 3 = 12.\nConclusão: a variância amostral é 12, e não 9. O número 9 é a variância populacional, obtida pelo descuido de dividir 36 por n = 4 em vez de n − 1 = 3.\nRegra rápida: falou em amostra, o denominador da variância é sempre n − 1, nunca n.",
  "pegadinha": "Dividir a soma dos quadrados dos desvios (36) por n = 4 em vez de n − 1 = 3, confundindo variância amostral com populacional.",
  "conhecimento": "Na variância amostral, a soma dos quadrados dos desvios em relação à média é dividida por n − 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-07",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Desvio padrão amostral",
  "subassunto": "Cálculo em duas etapas com divisor n − 1 e raiz quadrada",
  "dificuldade": 5,
  "raciocinio": "Calcular a variância amostral dividindo por n − 1 e, depois, extrair a raiz quadrada preservando a unidade original.",
  "enunciado": "Em uma amostra aleatória de cinco dias de fiscalização, as massas apreendidas de mercadoria irregular foram 13 kg, 19 kg, 20 kg, 21 kg e 27 kg. O desvio padrão amostral dessas apreensões é igual a 5 kg.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine conferir o peso de cinco sacos de café tirados de um lote grande para medir a variação em torno da média; elevamos os desvios ao quadrado, corrigimos pela amostra e tiramos a raiz para voltar a quilos.\nFórmula: s = √[soma de (xi − média)² ÷ (n − 1)], onde xi é cada massa (kg) e n é o total da amostra. Serve para obter a dispersão amostral na mesma unidade dos dados.\nPasso 1: calcular a média. (13 + 19 + 20 + 21 + 27) ÷ 5 = 100 ÷ 5 = 20 kg.\nPasso 2: somar os quadrados dos desvios. (−7)² + (−1)² + 0² + 1² + 7² = 49 + 1 + 0 + 1 + 49 = 100 kg².\nPasso 3: dividir por n − 1 = 4 para achar a variância amostral. s² = 100 ÷ 4 = 25 kg².\nPasso 4: extrair a raiz quadrada. s = √25 = 5 kg.\nConclusão: o desvio padrão amostral é exatamente 5 kg, confirmando a afirmação (quem divide por 5 acha √20 e erra).\nRegra rápida: desvio padrão amostral é a raiz quadrada da variância dividida por n − 1, mantendo a unidade original.",
  "pegadinha": "Usar o denominador populacional (n = 5) e encontrar √20 kg, rejeitando indevidamente o valor exato 5 kg.",
  "conhecimento": "O desvio padrão amostral resulta da raiz quadrada da variância amostral e tem a mesma unidade de medida das observações.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-08",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância e desvio padrão",
  "subassunto": "Unidade de medida ao quadrado e desvio padrão menor que 1",
  "dificuldade": 5,
  "raciocinio": "Elevar ao quadrado tanto o número quanto a unidade de medida ao passar do desvio padrão para a variância.",
  "enunciado": "Em uma série de tempos de frenagem medidos em segundos, se o desvio padrão populacional for igual a 0,4 s, a variância populacional será numericamente inferior ao desvio padrão, correspondendo a 0,16 s.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num ladrilho quadrado pequeno, com lado de 0,4 metro: ao calcular a área, multiplicamos 0,4 por 0,4 e achamos 0,16 metro quadrado. O número diminui, e a unidade ganha expoente 2.\nFórmula: σ² = (σ)², onde σ é o desvio padrão (em s) e σ² é a variância (em s²). Serve para obter a variância a partir do desvio padrão, lembrando que a unidade também vai ao quadrado.\nPasso 1: elevar o valor numérico ao quadrado. 0,4 × 0,4 = 0,16.\nPasso 2: comparar os números. 0,16 é menor que 0,4, então essa parte confere.\nPasso 3: elevar a unidade de medida ao quadrado. s × s = s².\nConclusão: a variância correta é 0,16 s², e não 0,16 s. O erro está no detalhe final da unidade: quem repete a unidade original confunde variância com desvio padrão.\nRegra rápida: a variância sempre tem unidade ao quadrado (s², m², kg²); só o desvio padrão mantém a unidade original.",
  "pegadinha": "Acertar a conta contra a intuição (0,4² = 0,16 < 0,4) e deixar passar a unidade linear (s) no lugar da unidade quadrática (s²).",
  "conhecimento": "A variância equivale ao quadrado do desvio padrão e sua unidade de medida é o quadrado da unidade original dos dados.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-09",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Parâmetro populacional e estimador amostral",
  "subassunto": "Relação de grandeza entre variância amostral e populacional",
  "dificuldade": 5,
  "raciocinio": "Comparar os denominadores n − 1 e n sobre uma soma de quadrados estritamente positiva quando há variação nos dados.",
  "enunciado": "Em um conjunto finito de observações com pelo menos dois valores distintos, a variância amostral, utilizada como estimador da dispersão, é sempre estritamente maior que a variância populacional calculada sobre os mesmos dados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em repartir a mesma quantia de dinheiro entre menos pessoas: quanto menor o número de pessoas na divisão, maior é a parte que cada uma recebe.\nRegra: a variância populacional (parâmetro) divide a soma dos quadrados dos desvios por n, enquanto a variância amostral (estimador) divide exatamente a mesma soma por n − 1. Havendo pelo menos dois valores distintos no conjunto, essa soma é sempre positiva (maior que zero), o que garante que dividir por n − 1 produza um resultado estritamente maior do que dividir por n.\nConclusão: para qualquer conjunto finito com valores não todos iguais, a variância amostral supera sempre a populacional (só empatam em zero se todos os dados forem idênticos), confirmando a afirmação.\nRegra rápida: com dados variados, o divisor menor (n − 1) faz a variância amostral ser sempre maior que a populacional.",
  "pegadinha": "Desconfiar da palavra “sempre” ou esquecer que a ressalva de pelo menos dois valores distintos exclui o caso de variância nula.",
  "conhecimento": "Para um mesmo conjunto não constante, o estimador amostral (divisor n − 1) excede sempre o parâmetro populacional (divisor n).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-10",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Propriedades da variância e do desvio padrão",
  "subassunto": "Subtração e divisão de todos os dados por constantes",
  "dificuldade": 5,
  "raciocinio": "Ignorar a subtração de constante, dividir a variância pelo quadrado do divisor e extrair a raiz para o desvio padrão.",
  "enunciado": "Um conjunto de medições tem variância populacional igual a 144. Se cada valor do conjunto for diminuído em 10 unidades e, em seguida, dividido por 3, a nova variância será igual a 16 e o novo desvio padrão será igual a 4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine pessoas em fila sobre um degrau: se todas descem juntas o mesmo degrau, a distância entre elas não muda; mas se você reduz a foto dessa fila a um terço, a distância encolhe 3 vezes e a área quadrada encolhe 9 vezes.\nFórmula: Var(X − k) = Var(X), Var(X ÷ k) = Var(X) ÷ k² e σ = √(σ²), onde k é a constante aplicada a todos os dados. Servem para atualizar a dispersão sem refazer os desvios um a um.\nPasso 1: aplicar a subtração de 10 em todos os valores. A variância permanece 144.\nPasso 2: aplicar a divisão por 3 elevando o divisor ao quadrado. 144 ÷ 3² = 144 ÷ 9 = 16.\nPasso 3: extrair a raiz quadrada para obter o novo desvio padrão. σ = √16 = 4.\nConclusão: a nova variância é 16 e o novo desvio padrão é 4, exatamente como afirmado (quem divide 144 por 3 sem elevar ao quadrado acha 48 e erra).\nRegra rápida: somar ou subtrair constante não altera variância nem desvio padrão; dividir por k divide a variância por k² e o desvio padrão por k.",
  "pegadinha": "Subtrair 10 da variância ou dividi-la por 3 em vez de 3² = 9, obtendo 48 em vez de 16.",
  "conhecimento": "Subtrair uma constante não altera a variância, mas dividir todos os dados por k divide a variância por k² e o desvio padrão por k.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-11",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Coeficiente de variação",
  "subassunto": "Efeito da soma de constante sobre o desvio padrão e o CV",
  "dificuldade": 5,
  "raciocinio": "Somar constante preserva o desvio padrão, mas aumenta a média e altera o coeficiente de variação (σ ÷ média).",
  "enunciado": "Um conjunto de registros positivos apresenta média 20 e variância populacional 16. Caso se somem 20 unidades a cada elemento do conjunto, o desvio padrão e o coeficiente de variação permanecerão inalterados, equivalendo, respectivamente, a 4 e a 20%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: uma oscilação de R$ 4 num lanche de R$ 20 pesa muito no bolso, mas os mesmos R$ 4 numa compra de R$ 40 pesam bem menos em proporção. O espalhamento absoluto ficou igual, mas a variação relativa caiu.\nFórmula: σ = √(σ²) e CV = (σ ÷ média) × 100%, onde σ é o desvio padrão e CV é o coeficiente de variação (sem unidade, em %). Serve para comparar o desvio em relação ao tamanho da média.\nPasso 1: achar o desvio padrão inicial. σ = √16 = 4 (e CV inicial = 4 ÷ 20 = 0,20 = 20%).\nPasso 2: somar 20 a todos os elementos. O desvio padrão continua 4, mas a média sobe: 20 + 20 = 40.\nPasso 3: recalcular o coeficiente de variação. CV = (4 ÷ 40) × 100% = 0,10 × 100% = 10%.\nConclusão: o desvio padrão segue em 4, mas o CV cai para 10%, e não 20%. O erro vem de esquecer que somar uma constante aumenta a média e altera a razão σ ÷ média.\nRegra rápida: somar constante positiva não muda o desvio padrão, mas aumenta a média e reduz o coeficiente de variação.",
  "pegadinha": "Estender ao coeficiente de variação a invariância por translação que vale para a variância e para o desvio padrão.",
  "conhecimento": "O coeficiente de variação é a razão adimensional entre desvio padrão e média; ao somar constante positiva, a média cresce e o CV diminui.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-20-12",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância e regularidade",
  "subassunto": "Comparação entre amplitude total e variância em conjuntos de mesma média",
  "dificuldade": 5,
  "raciocinio": "Calcular média, amplitude total e variância populacional de ambos os conjuntos sem presumir que maior amplitude implica maior variância.",
  "enunciado": "Em cinco dias, o posto A registrou 5, 10, 10, 10 e 15 abordagens, e o posto B registrou 6, 6, 10, 14 e 14. Embora apresente maior amplitude total, o posto A possui menor variância populacional, sendo mais regular que o posto B sob esse critério.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dois jogadores de dardos com a mesma média no alvo: um acerta quase sempre no centro e desvia um pouco em dois lances; o outro espalha quase todos os lances longe do centro, mesmo sem ir tão ao extremo.\nFórmula: A = Xmáx − Xmín e σ² = soma de (xi − média)² ÷ n, onde A é a amplitude e σ² é a variância populacional. Servem para comparar alcance extremo e regularidade de todos os dados juntos.\nPasso 1: achar médias e amplitudes. Média A = 50 ÷ 5 = 10 e A = 15 − 5 = 10. Média B = 50 ÷ 5 = 10 e A = 14 − 6 = 8.\nPasso 2: calcular a variância de A. [(−5)² + 0² + 0² + 0² + 5²] ÷ 5 = (25 + 25) ÷ 5 = 50 ÷ 5 = 10.\nPasso 3: calcular a variância de B. [(−4)² + (−4)² + 0² + 4² + 4²] ÷ 5 = (16 + 16 + 16 + 16) ÷ 5 = 64 ÷ 5 = 12,8.\nConclusão: A tem amplitude maior (10 > 8), mas variância menor (10 < 12,8), sendo mais regular por esse critério, confirmando a afirmação.\nRegra rápida: maior amplitude não garante maior variância, pois a amplitude só olha os extremos e a variância considera todos os dados.",
  "pegadinha": "Achar que maior amplitude total obriga o conjunto a ter maior variância, deixando de calcular os desvios de todos os elementos.",
  "conhecimento": "Entre conjuntos de mesma média, o de menor variância é o mais regular, mesmo que apresente maior amplitude total.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-01",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva e inferencial",
  "subassunto": "Censo e campo da estatística descritiva",
  "dificuldade": 5,
  "raciocinio": "Separar o que é coleta, organização e descrição (descritiva) do que é análise e interpretação para generalizar (inferencial).",
  "enunciado": "Ao coletar e organizar registros de sinistros de toda a frota nacional para descrever seus padrões, realiza-se um censo no âmbito da estatística inferencial, prescindindo-se de amostragem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um álbum de fotos de uma viagem: juntar, separar por data e legendar cada foto é apenas descrever o que aconteceu, sem tirar conclusões sobre outras viagens.\nRegra: A estatística descritiva cuida da coleta, organização e descrição dos dados; a estatística inferencial cuida da análise e interpretação para ir além dos dados observados. Já o censo coleta dados de toda a população, dispensando amostra.\nConclusão: A primeira parte acerta ao chamar o levantamento de toda a frota de censo, sem precisar de amostra, mas erra ao classificar a coleta, organização e descrição como estatística inferencial — isso pertence à estatística descritiva.\nRegra rápida: Coletar, organizar e descrever é descritiva; analisar e interpretar para concluir além dos dados é inferencial.",
  "pegadinha": "Misturar uma afirmação correta sobre censo com a troca de estatística descritiva por estatística inferencial.",
  "conhecimento": "Coleta, organização e descrição de dados integram a estatística descritiva, e o levantamento de toda a população caracteriza o censo.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-02",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "População e amostra",
  "subassunto": "Parâmetro populacional e estimador amostral",
  "dificuldade": 5,
  "raciocinio": "Identificar se a medida foi calculada sobre a população inteira (parâmetro) ou sobre uma fração dela (estimador).",
  "enunciado": "Na avaliação do tempo médio de resposta de todas as equipes rodoviárias do País, a média obtida a partir de 120 atendimentos selecionados constitui um estimador que apenas aproxima o parâmetro populacional desconhecido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine provar uma colher de sopa de uma panela grande para julgar o sal: a colher é a amostra, o gosto da colher é uma estimativa, e o tempero real da panela inteira só seria sabido provando tudo.\nRegra: O valor verdadeiro calculado sobre todos os elementos da população chama-se parâmetro populacional. Como quase sempre não se mede a população inteira, calcula-se o valor em uma fração dela (amostra), obtendo-se um estimador.\nConclusão: Os 120 atendimentos formam uma amostra de todas as equipes do País. A média deles é um estimador, que serve para aproximar o parâmetro populacional real, mas não o revela com exatidão absoluta.\nRegra rápida: População gera parâmetro (real e desconhecido); amostra gera estimador (aproximação).",
  "pegadinha": "Usar a palavra “apenas” em um item correto para induzir o candidato a desconfiar da restrição.",
  "conhecimento": "Medidas obtidas em amostra são estimadores que aproximam o parâmetro populacional desconhecido.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-03",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Histograma",
  "subassunto": "Área, altura e densidade de frequência em classes de amplitudes desiguais",
  "dificuldade": 5,
  "raciocinio": "Verificar que no histograma a área acompanha a frequência e a altura acompanha a densidade de frequência.",
  "enunciado": "Em um histograma com classes de amplitudes distintas, a altura de cada retângulo coincide sempre com a frequência absoluta da classe, mantendo-se a área proporcional à densidade de frequência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas prateleiras de larguras diferentes cheias de livros iguais: se uma prateleira tem o dobro da largura e guarda a mesma quantidade de livros, a pilha nela precisa ficar com metade da altura.\nRegra: No histograma, a área de cada retângulo representa a frequência (absoluta ou relativa). A altura é a densidade de frequência (frequência ÷ amplitude). Só quando todas as classes têm a mesma largura é que a altura coincide com a frequência.\nConclusão: O item inverte os papéis ao afirmar que, com amplitudes diferentes, a altura iguala a frequência absoluta e a área segue a densidade. Na verdade, a área acompanha a frequência, e a altura acompanha a densidade.\nRegra rápida: No histograma, área = frequência e altura = densidade; altura só vira frequência quando as bases são iguais.",
  "pegadinha": "Inverter os papéis de área e altura no histograma quando as classes possuem amplitudes diferentes.",
  "conhecimento": "Em histogramas, a área do retângulo é proporcional à frequência da classe, e a altura equivale à frequência apenas quando todas as classes têm a mesma amplitude.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-04",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Propriedades da média aritmética",
  "subassunto": "Soma algébrica nula dos desvios em relação à média",
  "dificuldade": 5,
  "raciocinio": "Somar os desvios conhecidos e encontrar o valor que zera a soma total para aplicá-lo sobre a média.",
  "enunciado": "Em cinco turnos de fiscalização com média de 28 autuações por turno, se os desvios em relação à média nos quatro primeiros turnos foram +6, −4, +3 e −7, o quinto turno registrou exatamente 30 autuações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: A média funciona como uma gangorra em equilíbrio: tudo o que passa da média de um lado precisa faltar do outro na mesma medida para o saldo final dar zero.\nFórmula: Soma dos desvios = 0, sendo cada desvio d = x − M (valor do turno menos a média M, em autuações). Serve aqui porque conhecemos quatro desvios e falta descobrir o quinto.\nPasso 1: somar os quatro desvios já conhecidos. (+6) + (−4) + (+3) + (−7) = −2 autuações.\nPasso 2: achar o quinto desvio para zerar o saldo. −2 + d = 0, logo d = +2 autuações.\nPasso 3: somar esse desvio à média para obter o valor do quinto turno. 28 + 2 = 30 autuações.\nConclusão: O cálculo confirma exatamente 30 autuações no quinto turno, igual ao afirmado no item.\nRegra rápida: A soma dos desvios em relação à média é sempre zero; quem falta no saldo entra com sinal trocado.",
  "pegadinha": "Esquecer de inverter o sinal do saldo dos quatro desvios e subtrair 2 de 28, chegando a 26.",
  "conhecimento": "A soma algébrica dos desvios de todos os valores em relação à média aritmética é sempre igual a zero.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-05",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Medidas de dispersão",
  "subassunto": "Amplitude total em dados agrupados por classes",
  "dificuldade": 5,
  "raciocinio": "Subtrair o limite inferior da primeira classe do limite superior da última classe, sem usar pontos médios.",
  "enunciado": "Em uma tabela de velocidades distribuídas nas classes 60 ⊢ 70 (8 veículos), 70 ⊢ 80 (15 veículos), 80 ⊢ 90 (11 veículos) e 90 ⊢ 100 km/h (6 veículos), a amplitude total dessa distribuição é igual a 30 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa régua que vai do começo da primeira faixa até o fim da última faixa: a distância total entre as pontas não é medida pelo meio das pontas, mas sim de uma extremidade à outra.\nFórmula: A = Lsup − Linf, onde Lsup é o limite superior da última classe e Linf é o limite inferior da primeira classe, ambos em km/h. Serve para medir a extensão total dos dados agrupados em classes.\nPasso 1: identificar o limite inferior da primeira classe (60 ⊢ 70). Linf = 60 km/h.\nPasso 2: identificar o limite superior da última classe (90 ⊢ 100). Lsup = 100 km/h.\nPasso 3: subtrair o menor limite do maior. A = 100 − 60 = 40 km/h.\nConclusão: A amplitude total é 40 km/h, e não 30 km/h. O valor 30 km/h nasce do descuido de subtrair os pontos médios das classes extremas (95 − 65 = 30), método usado na média, mas não na amplitude total.\nRegra rápida: Em dados em classes, a amplitude total vai do limite inferior da 1ª classe ao limite superior da última.",
  "pegadinha": "Subtrair os pontos médios das classes extremas (95 − 65 = 30) em vez de usar os limites extremos (100 − 60 = 40).",
  "conhecimento": "Para dados agrupados em classes, a amplitude total é a diferença entre o limite superior da última classe e o limite inferior da primeira.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-06",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Medidas de dispersão",
  "subassunto": "Maior desvio absoluto e desvio absoluto médio em dados brutos",
  "dificuldade": 5,
  "raciocinio": "Calcular a média, obter o módulo de cada distância até ela, conferir o maior desvio e tirar a média dos módulos.",
  "enunciado": "Considere os tempos de atendimento, em minutos, de cinco ocorrências rodoviárias: 12, 16, 18, 22 e 32. Nessa série, o maior desvio absoluto é de 12 minutos e o desvio absoluto médio equivale a 5,6 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine cinco colegas combinando de chegar às 20h em um posto: para medir o atraso ou adiantamento médio, somamos o tempo de erro de cada um sempre como número positivo, sem deixar atraso anular adiantamento.\nFórmula: Dm = soma de |x − M| ÷ n, onde x é cada tempo, M é a média (em minutos) e n é a quantidade de dados. O módulo | | garante que desvios negativos virem positivos.\nPasso 1: calcular a média dos cinco tempos. (12 + 16 + 18 + 22 + 32) ÷ 5 = 100 ÷ 5 = 20 minutos.\nPasso 2: calcular o desvio absoluto de cada dado em relação a 20. |12 − 20| = 8; |16 − 20| = 4; |18 − 20| = 2; |22 − 20| = 2; |32 − 20| = 12. O maior deles é 12 minutos.\nPasso 3: tirar a média dos cinco desvios absolutos. (8 + 4 + 2 + 2 + 12) ÷ 5 = 28 ÷ 5 = 5,6 minutos.\nConclusão: Tanto o maior desvio absoluto (12 minutos) quanto o desvio absoluto médio (5,6 minutos) coincidem exatamente com os valores do item.\nRegra rápida: No desvio absoluto médio, ache a média, transforme cada distância em positiva e divida a soma pelo total de dados.",
  "pegadinha": "Dividir a soma dos módulos por n − 1 ou somar os desvios com sinal, zerando o numerador.",
  "conhecimento": "O desvio absoluto é |x − M| e o desvio absoluto médio é a média aritmética de todos os desvios absolutos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-07",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Medidas de dispersão",
  "subassunto": "Desvio absoluto médio em dados agrupados por valor",
  "dificuldade": 5,
  "raciocinio": "Calcular a média ponderada pelas frequências e ponderar também cada desvio absoluto pela respectiva frequência.",
  "enunciado": "Em uma operação com 20 veículos autuados, 5 registraram 1 infração, 10 registraram 2 infrações e 5 registraram 5 infrações. Nessa distribuição, o desvio absoluto médio do número de infrações por veículo é igual a 1,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se dez caixas têm pequeno erro de peso e cinco têm erro grande, não dá para dar o mesmo voto a cada tipo de caixa: a quantidade de caixas funciona como peso na média dos erros.\nFórmula: Dm = soma de (|x − M| × f) ÷ n, onde x é o número de infrações, M é a média, f é a frequência de veículos e n é o total de veículos. Serve porque os dados estão agrupados por valor.\nPasso 1: calcular a média ponderada. (1 × 5 + 2 × 10 + 5 × 5) ÷ 20 = (5 + 20 + 25) ÷ 20 = 50 ÷ 20 = 2,5 infrações.\nPasso 2: calcular cada desvio absoluto e multiplicar pela frequência. |1 − 2,5| × 5 = 7,5; |2 − 2,5| × 10 = 5; |5 − 2,5| × 5 = 12,5.\nPasso 3: somar os produtos e dividir pelo total de veículos. (7,5 + 5 + 12,5) ÷ 20 = 25 ÷ 20 = 1,25.\nConclusão: O desvio absoluto médio é 1,25, e não 1,5. O valor 1,5 aparece quando se ignora a frequência e se faz a média simples dos três desvios (1,5 + 0,5 + 2,5) ÷ 3.\nRegra rápida: Em tabela de frequências, o desvio absoluto médio usa cada frequência como peso e divide pelo total de elementos.",
  "pegadinha": "Fazer a média simples dos três desvios distintos (1,5 + 0,5 + 2,5) ÷ 3 = 1,5 em vez de ponderá-los pelas frequências.",
  "conhecimento": "Para dados agrupados por valor, o desvio absoluto médio é a média ponderada dos desvios absolutos usando as frequências como pesos.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-08",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância amostral",
  "subassunto": "Cálculo da variância com divisor n − 1",
  "dificuldade": 5,
  "raciocinio": "Reconhecer que os dados formam uma amostra e dividir a soma dos quadrados dos desvios por n − 1, nunca por n.",
  "enunciado": "De um levantamento maior de patrulhamento, retirou-se uma amostra de cinco trechos com extensões, em quilômetros, iguais a 10, 12, 14, 18 e 26. A variância amostral dessas extensões é igual a 32 km².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em medir a folga de cinco peças sorteadas de um lote enorme: como usamos apenas uma pequena amostra, dividir por um número um pouco menor (n − 1) evita subestimar o espalhamento real do lote.\nFórmula: s² = soma de (x − M)² ÷ (n − 1), onde x é cada extensão em km, M é a média em km e n é o tamanho da amostra. A unidade da variância é km². Serve porque os dados formam uma amostra.\nPasso 1: achar a média. (10 + 12 + 14 + 18 + 26) ÷ 5 = 80 ÷ 5 = 16 km.\nPasso 2: calcular e elevar ao quadrado cada desvio. (−6)² = 36; (−4)² = 16; (−2)² = 4; 2² = 4; 10² = 100.\nPasso 3: somar os quadrados e dividir por n − 1 = 4. (36 + 16 + 4 + 4 + 100) ÷ 4 = 160 ÷ 4 = 40 km².\nConclusão: A variância amostral é 40 km², e não 32 km². O valor 32 km² vem do descuido de dividir 160 por n = 5, aplicando a fórmula populacional em uma amostra.\nRegra rápida: Variância populacional divide por n; variância amostral sempre divide por n − 1.",
  "pegadinha": "Dividir a soma dos quadrados dos desvios por n = 5 em vez de n − 1 = 4, obtendo a variância populacional (32 km²).",
  "conhecimento": "A variância amostral é obtida dividindo a soma dos quadrados dos desvios em relação à média por n − 1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-09",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Desvio-padrão amostral",
  "subassunto": "Unidade de medida da variância e cálculo do desvio-padrão amostral",
  "dificuldade": 5,
  "raciocinio": "Conferir que a variância fica na unidade ao quadrado e extrair a raiz quadrada da variância amostral (divisor n − 1).",
  "enunciado": "Em uma amostra aleatória de cinco apreensões com massas de 15 kg, 17 kg, 21 kg, 22 kg e 25 kg, a variância amostral expressa-se em kg² e o desvio-padrão amostral é igual a 4 kg.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em pesar cinco sacos sorteados de uma carga: ao elevar cada diferença de peso ao quadrado, a unidade vira quilo ao quadrado (kg²); ao tirar a raiz no final, voltamos para quilos (kg).\nFórmula: s² = soma de (x − M)² ÷ (n − 1) e s = √s², onde x é cada massa em kg, M é a média em kg e n = 5 é o tamanho da amostra. Usamos n − 1 por se tratar de amostra.\nPasso 1: calcular a média. (15 + 17 + 21 + 22 + 25) ÷ 5 = 100 ÷ 5 = 20 kg.\nPasso 2: calcular os desvios e elevá-los ao quadrado. (−5)² = 25; (−3)² = 9; 1² = 1; 2² = 4; 5² = 25.\nPasso 3: dividir a soma por n − 1 = 4 para achar a variância amostral. (25 + 9 + 1 + 4 + 25) ÷ 4 = 64 ÷ 4 = 16 kg².\nPasso 4: extrair a raiz quadrada para obter o desvio-padrão amostral. √16 = 4 kg.\nConclusão: A variância amostral fica em kg² (16 kg²) e o desvio-padrão amostral vale exatamente 4 kg, como afirma o item.\nRegra rápida: A variância tem unidade ao quadrado; o desvio-padrão volta à unidade original após a raiz quadrada.",
  "pegadinha": "Usar o divisor populacional n = 5 e achar √12,8 ≈ 3,58 kg, marcando o item como errado.",
  "conhecimento": "A variância tem como unidade o quadrado da unidade das observações, e o desvio-padrão amostral é a raiz quadrada da variância amostral.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-10",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Propriedades da dispersão",
  "subassunto": "Efeito de multiplicação e soma de constante no desvio-padrão e na variância",
  "dificuldade": 5,
  "raciocinio": "Ignorar a constante somada nas medidas de dispersão, multiplicar o desvio-padrão por k e a variância por k².",
  "enunciado": "Em uma série de tarifas cujo desvio-padrão é de R$ 40,00, caso cada valor sofra reajuste de 50% e posterior acréscimo fixo de R$ 20,00, o novo desvio-padrão será de R$ 60,00 e a nova variância passará a 2.400 reais².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em degraus de uma escada: levantar a escada inteira em 20 cm não muda a distância entre um degrau e outro, mas esticar a escada em 50% aumenta o espaço entre os degraus na mesma proporção.\nFórmula: Ao aplicar y = k × x + b, o novo desvio-padrão é DPnovo = k × DP e a nova variância é Vnovo = k² × V (com DP em reais e V em reais²). O termo fixo b não altera nenhuma medida de dispersão.\nPasso 1: achar a variância original elevando o desvio-padrão ao quadrado. 40² = 1.600 reais².\nPasso 2: calcular o novo desvio-padrão multiplicando por 1,5 (reajuste de 50%) e ignorando o +20. 40 × 1,5 = R$ 60,00.\nPasso 3: calcular a nova variância multiplicando por 1,5² = 2,25. 1.600 × 2,25 = 3.600 reais² (ou 60² = 3.600).\nConclusão: O novo desvio-padrão é mesmo R$ 60,00, mas a nova variância é 3.600 reais², e não 2.400 reais². O valor 2.400 surge do descuido de multiplicar a variância por 1,5 em vez de 1,5².\nRegra rápida: Somar constante não muda dispersão; multiplicar por k multiplica o desvio-padrão por k e a variância por k².",
  "pegadinha": "Acertar o novo desvio-padrão (R$ 60,00) e errar a nova variância no final ao multiplicar por k = 1,5 em vez de k² = 2,25.",
  "conhecimento": "Ao transformar todos os dados por k × x + b, o desvio-padrão multiplica-se por k e a variância multiplica-se por k², sem efeito de b.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-11",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Coeficiente de variação",
  "subassunto": "Efeito de reajuste percentual seguido de abono fixo na homogeneidade",
  "dificuldade": 5,
  "raciocinio": "Aplicar reajuste e abono à média, mas só o reajuste ao desvio-padrão, recalculando CV = DP ÷ M.",
  "enunciado": "Se um grupo de servidores tem remuneração média de R$ 5.000,00 e desvio-padrão de R$ 1.000,00, um reajuste geral de 20% seguido de abono fixo de R$ 1.500,00 reduz o coeficiente de variação para 16%, tornando a distribuição mais homogênea.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas pessoas que ganham R$ 100 e R$ 200 (uma ganha o dobro da outra). Se ambas receberem mais R$ 1.000 fixos, passam para R$ 1.100 e R$ 1.200: a diferença relativa entre elas diminui.\nFórmula: CV = DP ÷ M, onde DP é o desvio-padrão e M é a média, ambos em reais. O CV não tem unidade e costuma vir em porcentagem; quanto menor ele é, mais homogêneo é o grupo.\nPasso 1: calcular o CV inicial. 1.000 ÷ 5.000 = 0,20 = 20%.\nPasso 2: calcular a nova média (sofre reajuste e abono). 5.000 × 1,2 + 1.500 = 6.000 + 1.500 = R$ 7.500,00.\nPasso 3: calcular o novo desvio-padrão (só sofre o reajuste, nunca o abono fixo). 1.000 × 1,2 = R$ 1.200,00.\nPasso 4: calcular o novo CV. 1.200 ÷ 7.500 = 0,16 = 16%.\nConclusão: O CV cai de 20% para 16%, o que realmente indica maior homogeneidade, confirmando o item.\nRegra rápida: Somar valor fixo aumenta a média sem mexer no desvio-padrão, reduzindo o CV e aumentando a homogeneidade.",
  "pegadinha": "Supor que um reajuste igual para todos mantém o coeficiente de variação constante, ignorando que o abono fixo altera só a média.",
  "conhecimento": "Um acréscimo fixo positivo eleva a média sem alterar o desvio-padrão, diminuindo o coeficiente de variação e aumentando a homogeneidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-21-12",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda e mediana",
  "subassunto": "Conjunto amodal com repetições iguais e mediana de lista par",
  "dificuldade": 5,
  "raciocinio": "Ordenar o conjunto para achar a mediana e verificar se algum valor tem frequência maior que os demais.",
  "enunciado": "No conjunto formado pelas oito medições 14, 22, 10, 18, 22, 10, 14 e 18, a mediana equivale a 16 e o conjunto não possui moda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Em uma eleição onde todos os quatro candidatos empatam com exatos 2 votos cada, ninguém vence: não existe favorito. Com a moda acontece o mesmo quando todos os valores se repetem igualmente.\nFórmula: Mediana em lista par = média dos dois termos centrais após ordenar (posições n ÷ 2 e n ÷ 2 + 1). Moda = valor com frequência estritamente maior que a dos outros.\nPasso 1: colocar os 8 dados em ordem crescente. 10, 10, 14, 14, 18, 18, 22, 22.\nPasso 2: achar as posições centrais (8 ÷ 2 = 4ª e 5ª) e calcular a média delas. (14 + 18) ÷ 2 = 32 ÷ 2 = 16.\nPasso 3: contar a frequência de cada valor. 10, 14, 18 e 22 aparecem 2 vezes cada, todos empatados; portanto, não existe moda.\nConclusão: A mediana é realmente 16 e o conjunto é amodal, confirmando integralmente o item.\nRegra rápida: Para existir moda, algum valor precisa se destacar dos demais; empate geral significa ausência de moda.",
  "pegadinha": "Achar que o conjunto tem quatro modas porque todos os valores se repetem duas vezes, ou esquecer de ordenar antes da mediana.",
  "conhecimento": "Quando todos os elementos distintos de um conjunto têm exatamente a mesma frequência, o conjunto não possui moda.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-01",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Definição, adimensionalidade e escala de ampliação",
  "dificuldade": 5,
  "raciocinio": "Verificar se desenho e real na mesma unidade anulam a dimensão e se razão maior que 1 caracteriza ampliação.",
  "enunciado": "A escala numérica constitui razão adimensional entre a medida representada e a correspondente medida real; assim, a leitura de uma escala de 25:1 independe da unidade adotada, desde que idêntica nos dois termos, e representa sempre uma ampliação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa receita de suco que pede 25 partes de água para 1 de polpa. A proporção funciona igual usando copo, xícara ou jarra, desde que a mesma medida sirva para os dois lados.\nRegra: Escala = medida no desenho ÷ medida real, sempre na mesma unidade. Como a unidade de cima cancela a de baixo, o resultado é um número puro (sem unidade). Quando essa razão é maior que 1, como 25 ÷ 1 = 25, o desenho é maior que o objeto real, logo há ampliação.\nConclusão: A afirmação acerta nos dois pontos: a leitura de 25:1 vale em qualquer unidade idêntica nos dois termos e indica sempre ampliação.\nRegra rápida: Mesma unidade nos dois termos cancela a unidade; razão maior que 1 é ampliação, menor que 1 é redução.",
  "pegadinha": "Desconfiar do termo “sempre” ou achar que a escala exige obrigatoriamente centímetros.",
  "conhecimento": "A escala é razão adimensional (desenho ÷ real na mesma unidade) e razão maior que 1 representa sempre ampliação.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-02",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Comparação entre escalas e efeito no tamanho desenhado",
  "dificuldade": 5,
  "raciocinio": "Comparar as escalas como frações (1 ÷ N) e lembrar que escala maior produz desenho maior, não menor.",
  "enunciado": "Dois mapas retratam o mesmo trecho de rodovia federal: o primeiro na escala 1:50.000 e o segundo na escala 1:250.000. O primeiro possui escala maior, mas o trecho aparece nele com comprimento cinco vezes menor do que no segundo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no zoom da câmera do celular. Quando você afasta menos a imagem, o número da redução é menor e o objeto aparece bem maior na tela.\nFórmula: Escala = DM ÷ DR, onde DM é a distância no mapa e DR é a distância real, na mesma unidade. Logo, DM = Escala × DR, mostrando que desenho e escala crescem juntos.\nPasso 1: comparar as duas escalas em fração. 1 ÷ 50.000 = 0,00002 e 1 ÷ 250.000 = 0,000004, então 1:50.000 é maior.\nPasso 2: dividir uma escala pela outra. (1 ÷ 50.000) ÷ (1 ÷ 250.000) = 250.000 ÷ 50.000 = 5.\nPasso 3: aplicar ao tamanho no mapa. Como a primeira escala é 5 vezes maior, o trecho aparece 5 vezes maior no primeiro mapa.\nConclusão: O primeiro mapa tem mesmo escala maior, mas o trecho fica 5 vezes maior nele, não menor. O erro surge ao olhar só o denominador grande e achar que o desenho acompanha esse número.\nRegra rápida: Menor denominador significa escala maior e desenho maior.",
  "pegadinha": "Acertar que 1:50.000 é escala maior, mas inverter o efeito no comprimento representado no papel.",
  "conhecimento": "Entre duas escalas de redução, a de menor denominador é a maior escala e gera representações maiores do mesmo objeto.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-03",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Cálculo da medida no desenho com conversão de hm para dm",
  "dificuldade": 5,
  "raciocinio": "Converter hectômetros para decímetros (× 1.000) antes de dividir pelo denominador da escala.",
  "enunciado": "Na planta de um pátio de fiscalização desenhada na escala 1:15.000, uma pista reta cujo comprimento real mede 36 hm deverá ser representada por um segmento exatamente igual a 2,4 dm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine encolher uma pista de caminhada para caber numa folha de papel. Antes de dividir pelo fator de redução, os dois tamanhos precisam falar a mesma língua de medida.\nFórmula: DM = DR ÷ N, onde DM é a medida no desenho, DR é a medida real e N é o número da escala 1:N, mantendo a mesma unidade. Ela serve porque o desenho é N vezes menor que o real.\nPasso 1: converter 36 hm para decímetros. De hm para dm descem 3 casas (hm → dam → m → dm), então 36 × 1.000 = 36.000 dm.\nPasso 2: dividir a medida real pelo fator da escala. 36.000 ÷ 15.000 = 2,4 dm.\nConclusão: A pista real de 36 hm corresponde exatamente a 2,4 dm na planta, confirmando o que o item afirmou.\nRegra rápida: Converta primeiro para a unidade pedida na resposta e depois divida pelo denominador da escala.",
  "pegadinha": "Errar o número de casas entre hm e dm ou confundir 24 cm com 24 dm.",
  "conhecimento": "Para achar a distância na planta, converte-se a medida real para a unidade desejada e divide-se pelo fator de redução.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-04",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Cálculo da medida no mapa com soma de trechos e unidade final em mm",
  "dificuldade": 5,
  "raciocinio": "Somar os trechos na mesma unidade, converter para milímetros e dividir pelo fator da escala.",
  "enunciado": "Uma rodovia federal possui um trecho retilíneo composto por dois segmentos contínuos, um de 42 km e outro de 18.000 m. Em um mapa na escala 1:200.000, a representação integral desse trecho mede 30 mm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Juntar dois pedaços de corda medidos em réguas diferentes exige passar os dois para a mesma unidade antes de encolher o total no papel.\nFórmula: DM = DR ÷ N, onde DM é a distância no mapa, DR é a distância real e N é o fator da escala 1:N, todos na mesma unidade. Serve para descobrir quanto a estrada mede no mapa.\nPasso 1: passar o segundo segmento para quilômetros. 18.000 m ÷ 1.000 = 18 km.\nPasso 2: somar os dois segmentos. 42 km + 18 km = 60 km.\nPasso 3: converter 60 km para milímetros (1 km = 1.000.000 mm). 60 × 1.000.000 = 60.000.000 mm.\nPasso 4: dividir pelo fator da escala. 60.000.000 ÷ 200.000 = 300 mm (ou 30 cm).\nConclusão: O desenho mede 300 mm, não 30 mm. O valor 30 mm aparece quando se acha 30 cm e se confunde a unidade final com milímetros, ou se perde um zero ao converter km.\nRegra rápida: 1 km vale 100.000 cm ou 1.000.000 mm; confira a unidade final antes de julgar.",
  "pegadinha": "Encontrar 30 cm e não notar que o enunciado trocou a unidade para 30 mm.",
  "conhecimento": "A distância no mapa exige unificar as medidas reais e conferir a conversão exata até a unidade indicada no item.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-05",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Cálculo da distância real a partir de segmentos em mm e cm",
  "dificuldade": 5,
  "raciocinio": "Passar 85 mm para cm, somar com 4 cm, multiplicar pelo fator da escala e converter de cm para km.",
  "enunciado": "Em uma carta rodoviária na escala 1:400.000, o segmento que liga o posto A ao posto B mede 85 mm e o segmento que liga o posto B ao posto C mede 4 cm. A distância real total do percurso de A até C, passando por B, é igual a 50 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Somar moedas de centavos com notas de real só dá certo depois de colocar tudo em reais. No mapa acontece o mesmo antes de multiplicar pela escala.\nFórmula: DR = DM × N, onde DR é a distância real, DM é a medida no mapa e N é o denominador da escala 1:N, na mesma unidade. Ela desfaz a redução do mapa para recuperar o tamanho real.\nPasso 1: converter 85 mm para centímetros. 85 ÷ 10 = 8,5 cm.\nPasso 2: somar os dois segmentos no mapa. 8,5 cm + 4 cm = 12,5 cm.\nPasso 3: multiplicar pelo fator da escala. 12,5 × 400.000 = 5.000.000 cm.\nPasso 4: passar de centímetros para quilômetros (dividir por 100.000). 5.000.000 ÷ 100.000 = 50 km.\nConclusão: O percurso total soma 50 km na realidade, confirmando o que afirmou o item.\nRegra rápida: Unifique as medidas do mapa primeiro, multiplique pelo fator da escala e corte 5 zeros para virar km.",
  "pegadinha": "Somar 85 com 4 sem converter milímetros em centímetros ou errar a passagem de cm para km.",
  "conhecimento": "A distância real é obtida multiplicando a medida total no mapa, numa única unidade, pelo denominador da escala.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-06",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Determinação de escala de redução com unidades diferentes",
  "dificuldade": 5,
  "raciocinio": "Converter 1,8 km para centímetros (180.000 cm) e dividir 180.000 por 4,5 sem esquecer a vírgula.",
  "enunciado": "Se uma ponte rodoviária com extensão real de 1,8 km for representada em uma planta técnica por um segmento de 4,5 cm, o projeto terá sido elaborado em uma escala de redução igual a 1:4.000.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Para descobrir quantas vezes uma miniatura é menor que uma ponte de verdade, as duas medidas precisam estar na mesma régua; um zero esquecido muda o tamanho dez vezes.\nFórmula: E = DM ÷ DR, onde E é a escala, DM é a medida na planta e DR é a medida real, ambas em centímetros. Serve para achar a razão exata de redução do desenho.\nPasso 1: converter 1,8 km para centímetros (multiplicar por 100.000). 1,8 × 100.000 = 180.000 cm.\nPasso 2: montar a fração da escala. E = 4,5 ÷ 180.000.\nPasso 3: simplificar dividindo cima e baixo por 4,5. 4,5 ÷ 4,5 = 1 e 180.000 ÷ 4,5 = 40.000, resultando em 1:40.000.\nConclusão: A escala é de redução, mas vale 1:40.000 e não 1:4.000. O valor 1:4.000 surge ao esquecer a vírgula de 4,5 (fazendo 180.000 ÷ 45) ou usar 10.000 cm por km.\nRegra rápida: Para achar 1:N, passe tudo para cm e divida o valor real pelo valor do desenho.",
  "pegadinha": "Desprezar a vírgula de 4,5 ao dividir 180.000 por 45, ou converter 1 km como 10.000 cm.",
  "conhecimento": "Para determinar a escala 1:N, convertem-se desenho e realidade à mesma unidade e divide-se a medida real pela desenhada.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-07",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Determinação de escala de ampliação com conversão de dm para mm",
  "dificuldade": 5,
  "raciocinio": "Converter 1,2 dm para milímetros (120 mm) e calcular desenho ÷ real para verificar se resulta em 30:1.",
  "enunciado": "No manual técnico de um equipamento de fiscalização, um pino metálico de 4 mm de comprimento real é desenhado com 1,2 dm. Essa representação adota uma escala de ampliação igual a 30:1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando se usa uma lupa para observar uma peça minúscula, a imagem aparece várias vezes maior que o objeto real. A escala mede exatamente quantas vezes ela cresceu.\nFórmula: E = DM ÷ DR, onde DM é a medida no desenho e DR é a medida real, na mesma unidade. Quando o numerador supera o denominador, a razão fica na forma N:1 e indica ampliação.\nPasso 1: converter 1,2 dm para milímetros. De dm para mm descem 2 casas (dm → cm → mm), então 1,2 × 100 = 120 mm.\nPasso 2: dividir a medida desenhada pela real. 120 ÷ 4 = 30, o que dá a razão 30:1.\nConclusão: Como 30 é maior que 1, trata-se de escala de ampliação 30:1, confirmando o enunciado.\nRegra rápida: Na escala, o desenho vem sempre primeiro; se o primeiro número for maior, é ampliação.",
  "pegadinha": "Inverter a razão para 1:30 por hábito de mapas ou errar a conversão de decímetro para milímetro.",
  "conhecimento": "Quando a medida no desenho supera a medida real, a razão desenho ÷ real é maior que 1 e define escala de ampliação N:1.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-08",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Cálculo da medida real em escala de ampliação",
  "dificuldade": 5,
  "raciocinio": "Converter 6 cm para milímetros (60 mm) e dividir por 40, pois em escala de ampliação o real é menor que o desenho.",
  "enunciado": "Em um desenho técnico na escala 40:1, uma peça de sensor aparece com 6 cm de comprimento. Essa representação configura ampliação e indica que o comprimento real da peça é igual a 15 mm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se um cartaz mostra a foto de um botão ampliada 40 vezes, para saber o tamanho real do botão você precisa diminuir a medida do cartaz 40 vezes, não aumentar.\nFórmula: E = DM ÷ DR, onde DM é o tamanho no desenho e DR é o tamanho real, na mesma unidade. Em uma ampliação N:1, obtemos o valor real fazendo DR = DM ÷ N.\nPasso 1: converter 6 cm para milímetros (1 cm = 10 mm). 6 × 10 = 60 mm.\nPasso 2: dividir a medida desenhada por 40. 60 ÷ 40 = 1,5 mm.\nConclusão: É mesmo uma ampliação, mas a peça real mede 1,5 mm e não 15 mm. O número 15 mm vem do descuido de achar que 1 cm vale 100 mm em vez de 10 mm (ou errar a vírgula em 0,15 cm).\nRegra rápida: Em ampliação N:1, divida o desenho por N para achar o real e lembre que 1 cm tem só 10 mm.",
  "pegadinha": "Achar 0,15 cm e converter errado para 15 mm, multiplicando por 100 em vez de 10.",
  "conhecimento": "Na escala de ampliação N:1, a medida real é obtida dividindo-se a medida representada pelo fator N.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-09",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Escala aplicada a áreas (do real para o mapa)",
  "dificuldade": 5,
  "raciocinio": "Elevar ao quadrado o equivalente linear de 1 cm (3 km → 9 km²) antes de dividir a área real.",
  "enunciado": "Uma zona de fiscalização ambiental com área real de 180 km² será desenhada em um mapa rodoviário construído na escala 1:300.000. Nessa representação cartográfica, a referida zona ocupará área igual a 60 cm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se você dobra um lenço ao meio na largura e ao meio no comprimento, a área não cai pela metade, mas para um quarto, pois os dois lados encolhem juntos.\nFórmula: Área no mapa = Área real ÷ d², onde d é quantos quilômetros cabem em 1 cm do mapa. Elevamos d ao quadrado porque a área multiplica duas dimensões lineares (largura × comprimento).\nPasso 1: achar a quantos quilômetros equivale 1 cm do mapa. 300.000 cm ÷ 100.000 = 3 km.\nPasso 2: elevar ao quadrado para achar a relação de áreas. 1 cm² no mapa = 3² km² = 9 km² na realidade.\nPasso 3: dividir a área real por 9 km². 180 ÷ 9 = 20 cm².\nConclusão: A zona ocupa 20 cm² no mapa, não 60 cm². O erro de 60 cm² ocorre quando se divide 180 por 3, esquecendo de elevar o fator da escala ao quadrado.\nRegra rápida: Para área, eleve a escala linear ao quadrado antes de multiplicar ou dividir.",
  "pegadinha": "Aplicar a relação linear (180 ÷ 3 = 60) sem elevar a escala ao quadrado para trabalhar com área.",
  "conhecimento": "A razão entre a área no mapa e a área real corresponde ao quadrado da escala linear (E²).",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-10",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Determinação da escala linear a partir da razão entre áreas",
  "dificuldade": 5,
  "raciocinio": "Converter m² para cm² (× 10.000), calcular a razão das áreas e extrair a raiz quadrada para obter a escala linear.",
  "enunciado": "Em determinada planta cadastral, um terreno de 14.400 m² de área real é representado por uma figura com 36 cm² de área. Conclui-se que a escala linear empregada nessa planta é de 1:2.000.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um piso quadrado onde cabem 100 azulejos. Cada lado do piso não mede 100 azulejos, e sim 10 (a raiz quadrada de 100), pois a área multiplica um lado pelo outro.\nFórmula: E² = Área no desenho ÷ Área real, na mesma unidade de área. Depois de achar E², tiramos a raiz quadrada para voltar à escala linear E.\nPasso 1: converter 14.400 m² para cm² (1 m² = 100 cm × 100 cm = 10.000 cm²). 14.400 × 10.000 = 144.000.000 cm².\nPasso 2: montar a razão das áreas. E² = 36 ÷ 144.000.000 = 1 ÷ 4.000.000.\nPasso 3: tirar a raiz quadrada para obter a escala linear. √(1 ÷ 4.000.000) = 1 ÷ 2.000, ou 1:2.000.\nConclusão: A escala linear da planta é exatamente 1:2.000, confirmando o enunciado.\nRegra rápida: Em conversão de área, 1 m² vale 10.000 cm², e a escala linear é sempre a raiz da razão das áreas.",
  "pegadinha": "Esquecer de tirar a raiz quadrada (obtendo 1:4.000.000) ou usar 1 m² = 100 cm² (obtendo 1:200).",
  "conhecimento": "A escala linear é a raiz quadrada da razão entre a área no desenho e a área real expressas na mesma unidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-11",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Mudança de escala entre dois mapas com conversão para mm",
  "dificuldade": 5,
  "raciocinio": "Achar a distância real pelo primeiro mapa, dividir pelo fator da segunda escala e converter cm para mm.",
  "enunciado": "A distância em linha reta entre dois postos rodoviários mede 15 cm em um mapa na escala 1:400.000. Se esse mesmo percurso for transferido para uma carta na escala 1:250.000, passará a medir 240 mm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Tirar duas fotos da mesma árvore, uma de longe e outra mais de perto, muda o tamanho da árvore na tela, mas a altura real da árvore no chão continua exatamente a mesma.\nFórmula: DR = DM₁ × N₁ e DM₂ = DR ÷ N₂, onde DM são as medidas nos mapas e N são os fatores das escalas, na mesma unidade. Serve porque a distância real funciona como ponte entre os dois mapas.\nPasso 1: achar a distância real pelo primeiro mapa. 15 cm × 400.000 = 6.000.000 cm.\nPasso 2: descobrir a medida no segundo mapa. 6.000.000 ÷ 250.000 = 24 cm.\nPasso 3: converter centímetros para milímetros (1 cm = 10 mm). 24 × 10 = 240 mm.\nConclusão: Na carta de escala 1:250.000, o percurso mede 240 mm, exatamente o que o item afirmou.\nRegra rápida: Ao mudar de mapa, calcule primeiro a medida real e depois divida pelo novo fator da escala.",
  "pegadinha": "Aplicar regra de três direta entre a medida desenhada e o denominador, reduzindo o segmento em vez de aumentá-lo.",
  "conhecimento": "Como a distância real é invariável, a medida no mapa varia inversamente ao denominador da escala de redução.",
  "origem": "inedita"
 },
 {
  "id": "fx-rlm-22-12",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Escalas",
  "subassunto": "Distância real e mudança para mapa de escala menor",
  "dificuldade": 5,
  "raciocinio": "Conferir a distância real (36 km) e verificar que triplicar o denominador da escala reduz o segmento à terça parte.",
  "enunciado": "Um segmento de 18 cm em um mapa na escala 1:200.000 representa uma distância real de 36 km; caso esse mesmo trecho seja desenhado em outro mapa na escala 1:600.000, o segmento passará a medir 54 cm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Quando você passa uma planta grande para um cartão de bolso, o fator de redução aumenta e o desenho precisa encolher, nunca crescer.\nFórmula: DR = DM₁ × N₁ e DM₂ = DR ÷ N₂, onde DM é a medida no mapa, DR é a distância real e N é o denominador da escala, todos na mesma unidade. Serve para comparar dois mapas do mesmo lugar.\nPasso 1: calcular a distância real no primeiro mapa. 18 cm × 200.000 = 3.600.000 cm.\nPasso 2: converter para quilômetros. 3.600.000 ÷ 100.000 = 36 km (a primeira parte está correta).\nPasso 3: achar a medida no segundo mapa. 3.600.000 ÷ 600.000 = 6 cm.\nConclusão: A distância real é de fato 36 km, mas no mapa 1:600.000 o segmento mede 6 cm, não 54 cm. O valor 54 cm sai ao fazer regra de três direta com os denominadores (18 × 3 = 54) em vez de dividir por 3.\nRegra rápida: Quanto maior o denominador da escala, menor fica o segmento desenhado no mapa.",
  "pegadinha": "Validar os 36 km iniciais e multiplicar 18 cm por 3 ao ver o denominador triplicar de 200.000 para 600.000.",
  "conhecimento": "Ao aumentar o denominador da escala de redução, a medida representada diminui na mesma proporção.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-01",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "multa: prerrogativa e restrição",
  "dificuldade": 5,
  "raciocinio": "Ver se a regra amplia o poder ou limita o administrador.",
  "enunciado": "Ao impor multa de trânsito sem a concordância do infrator, a administração exerce uma prerrogativa; ao ficar impedida de perdoá-la sem autorização legal, submete-se a uma restrição, e ambas integram o regime jurídico-administrativo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O regime tem dois lados. As prerrogativas dão poderes que o particular não tem e vêm da supremacia do interesse público. As restrições limitam o administrador e vêm da indisponibilidade desse interesse. O mesmo ato pode mostrar os dois lados.",
  "pegadinha": "Achar que o regime é formado só por poderes.",
  "conhecimento": "Regime jurídico-administrativo = prerrogativas (supremacia) + sujeições (indisponibilidade).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-02",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "administração como locatária",
  "dificuldade": 5,
  "raciocinio": "Perguntar se alguma regra pública ainda se aplica.",
  "enunciado": "Ao alugar imóvel de um particular para instalar uma repartição, a administração atua sob normas predominantes de direito privado, o que a libera das sujeições do regime público, como a motivação e o controle externo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A locação é mesmo regida, em grande parte, pelo direito privado. Mas a administração nunca se livra por completo das regras públicas. Ela continua obrigada a motivar a escolha e a prestar contas.",
  "pegadinha": "O início é verdadeiro e faz parecer que as restrições também somem.",
  "conhecimento": "Sob direito privado, a administração perde parte das prerrogativas, mas mantém as sujeições.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-03",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "regime da administração",
  "dificuldade": 5,
  "raciocinio": "Ver qual delas cabe dentro da outra.",
  "enunciado": "A expressão “regime jurídico da administração pública” é mais ampla que “regime jurídico-administrativo”, pois alcança também as relações em que o poder público se sujeita a normas de direito privado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O regime jurídico da administração inclui o regime público e o regime privado. O regime jurídico-administrativo é só a parte de direito público, marcada por prerrogativas e sujeições. Um é o gênero; o outro, a espécie.",
  "pegadinha": "Tratar as duas expressões como sinônimas.",
  "conhecimento": "Regime da administração: público e privado. Regime jurídico-administrativo: só o público.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-04",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "supremacia em todo ato",
  "dificuldade": 5,
  "raciocinio": "Ver se o ato impõe algo ao particular.",
  "enunciado": "A supremacia do interesse público manifesta-se de modo direto em todos os atos administrativos, inclusive nos atos de mero expediente e de gestão interna, por ser fundamento de toda a atividade estatal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A supremacia aparece de forma direta quando a administração impõe algo ao particular, como na multa e na desapropriação. Nos atos internos e de gestão, não há imposição a terceiros, e ela aparece só de forma indireta. Já a indisponibilidade está presente em todos.",
  "pegadinha": "Trocar a supremacia pela indisponibilidade, que é a que está sempre presente.",
  "conhecimento": "Supremacia direta: atos de império. Indisponibilidade: toda a atividade administrativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-05",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "arbitragem e indisponibilidade",
  "dificuldade": 5,
  "raciocinio": "Ver se há lei autorizando.",
  "enunciado": "A indisponibilidade do interesse público não impede que a administração use a arbitragem para resolver conflito sobre direito patrimonial disponível, pois há autorização legal para isso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Indisponível é o interesse público, e não todo direito que a administração tem. A Lei 9.307/1996 permite a arbitragem para direitos patrimoniais disponíveis. Com base em lei, o uso desse meio é válido.",
  "pegadinha": "Concluir que nenhum direito da administração pode ser negociado.",
  "conhecimento": "Administração pode usar arbitragem em direito patrimonial disponível (Lei 9.307/1996, art. 1º, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-06",
  "materia": "adm-a",
  "aula": "adm-a-01",
  "topico": "Regime jurídico-administrativo",
  "subassunto": "poder-dever de agir",
  "dificuldade": 5,
  "raciocinio": "Ver se a lei dá escolha ao agente.",
  "enunciado": "Constatada infração administrativa, a autoridade competente pode deixar de agir, por conveniência do serviço, se a omissão não causar dano ao erário, já que as prerrogativas lhe são conferidas como faculdade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As prerrogativas existem para atender ao interesse público, e não para uso conforme a vontade do agente. Por isso se fala em poder-dever. Diante da infração, agir é obrigatório, mesmo sem dano aos cofres públicos.",
  "pegadinha": "A falta de dano ao erário faz a omissão parecer aceitável.",
  "conhecimento": "Poder administrativo é poder-dever: irrenunciável e de exercício obrigatório.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-07",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "aquisição da personalidade",
  "dificuldade": 5,
  "raciocinio": "Ver se a pessoa é de direito público ou privado.",
  "enunciado": "O consórcio constituído como associação pública adquire personalidade jurídica com a vigência das leis de ratificação do protocolo de intenções, ao passo que o de direito privado depende também do atendimento dos requisitos da legislação civil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A associação pública nasce da lei, como as demais autarquias. O consórcio de direito privado precisa do registro de seus atos, como exige a lei civil. É a mesma lógica que separa a autarquia da empresa pública.",
  "pegadinha": "Exigir registro em cartório também da associação pública.",
  "conhecimento": "Consórcio público: nasce com as leis de ratificação. Consórcio privado: segue a lei civil (Lei 11.107/2005, art. 6º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-08",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "duração do contrato de rateio",
  "dificuldade": 5,
  "raciocinio": "Lembrar que dinheiro público depende do orçamento anual.",
  "enunciado": "O contrato de rateio, pelo qual os entes consorciados entregam recursos ao consórcio, é celebrado uma única vez e vigora, em regra, pelo prazo de duração do próprio consórcio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O contrato de rateio é feito em cada exercício financeiro. O prazo não pode passar da vigência das dotações que o sustentam, salvo projetos incluídos em plano plurianual. Isso liga o repasse ao orçamento de cada ano.",
  "pegadinha": "A definição do contrato está certa, e o prazo foi trocado.",
  "conhecimento": "Contrato de rateio: formalizado a cada exercício financeiro (Lei 11.107/2005, art. 8º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-09",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "alterar e extinguir",
  "dificuldade": 5,
  "raciocinio": "Pensar em qual decisão é mais grave.",
  "enunciado": "A alteração do contrato de consórcio público depende de ratificação por lei da maioria dos entes consorciados, enquanto a extinção exige ratificação por lei de todos eles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos dois casos é preciso instrumento aprovado pela assembleia geral. A diferença está na ratificação. Para alterar, bastam as leis da maioria; para extinguir, são necessárias as leis de todos.",
  "pegadinha": "Aplicar a regra antiga, que exigia todos também para alterar.",
  "conhecimento": "Alteração: maioria dos entes. Extinção: todos os entes (Lei 11.107/2005, arts. 12 e 12-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-10",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "pessoal do consórcio",
  "dificuldade": 5,
  "raciocinio": "Separar a forma de ingresso do regime de trabalho.",
  "enunciado": "Por integrar a administração indireta dos entes consorciados, o consórcio público com personalidade de direito público deve admitir seu pessoal por concurso e submetê-lo ao regime estatutário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O concurso é exigido. Mas a lei manda aplicar ao pessoal a Consolidação das Leis do Trabalho, seja o consórcio de direito público, seja de direito privado. O erro está só no regime.",
  "pegadinha": "A natureza de autarquia faz pensar em regime estatutário.",
  "conhecimento": "Pessoal do consórcio público: regime da CLT, nas duas formas (Lei 11.107/2005, art. 6º, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-11",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "limites de dispensa",
  "dificuldade": 5,
  "raciocinio": "Lembrar os dois beneficiados pela regra.",
  "enunciado": "Nas contratações de pequeno valor, o consórcio público dispõe do dobro do limite fixado em lei para a dispensa de licitação, vantagem que divide com as agências executivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 14.133/2021 duplica os limites de dispensa por valor para dois grupos. O primeiro são os consórcios públicos. O segundo são as autarquias e fundações qualificadas como agências executivas.",
  "pegadinha": "Achar que o benefício é exclusivo das agências executivas.",
  "conhecimento": "Dispensa por valor em dobro: consórcio público e agência executiva (Lei 14.133/2021, art. 75, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-12",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "desapropriação pelo consórcio",
  "dificuldade": 5,
  "raciocinio": "Separar declarar de executar.",
  "enunciado": "Nos termos do contrato, o consórcio público de direito público pode promover desapropriações, cabendo-lhe também declarar a utilidade pública do bem, por ter natureza autárquica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O consórcio pode promover a desapropriação, isto é, executar o procedimento. Mas a declaração de utilidade ou necessidade pública é feita pelo Poder Público. São duas fases, com responsáveis diferentes.",
  "pegadinha": "A primeira fase está certa e leva a aceitar a segunda.",
  "conhecimento": "Consórcio promove a desapropriação; a declaração de utilidade é do Poder Público (Lei 11.107/2005, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-13",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "organização social e OSCIP",
  "dificuldade": 5,
  "raciocinio": "Ver se a entidade está na lista de vedações.",
  "enunciado": "A entidade privada qualificada como organização social não pode obter a qualificação de OSCIP, ainda que não tenha fins lucrativos e atue em uma das finalidades previstas para esta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 9.790/1999 lista entidades que não podem ser OSCIP. As organizações sociais estão na lista, ao lado de sindicatos, partidos e cooperativas. A vedação vale mesmo que os demais requisitos estejam presentes.",
  "pegadinha": "Achar que basta cumprir os requisitos de finalidade.",
  "conhecimento": "Organização social não pode ser qualificada como OSCIP (Lei 9.790/1999, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-14",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "parceria sem repasse",
  "dificuldade": 5,
  "raciocinio": "Perguntar primeiro se há transferência de recursos.",
  "enunciado": "A parceria proposta por organização da sociedade civil para ação de interesse recíproco, sem transferência de recursos financeiros, deve ser formalizada por termo de fomento, em razão da origem da proposta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sem transferência de dinheiro, o instrumento é o acordo de cooperação. O termo de fomento é usado quando a proposta vem da organização e há repasse. No termo de colaboração, há repasse e a proposta é da administração.",
  "pegadinha": "Olhar só quem propôs e esquecer se há dinheiro.",
  "conhecimento": "Sem repasse: acordo de cooperação. Com repasse: colaboração (administração) ou fomento (organização).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-15",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "cessão de servidor",
  "dificuldade": 5,
  "raciocinio": "Ver quem paga e o que se incorpora.",
  "enunciado": "O Poder Executivo pode ceder servidor a uma organização social com ônus para a origem, sem que se incorpore à remuneração do cargo a vantagem que a entidade venha a lhe pagar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 9.637/1998 permite essa cessão especial. O órgão de origem continua pagando o servidor. Se a organização social pagar algum valor a mais, ele não passa a fazer parte da remuneração do cargo.",
  "pegadinha": "Achar que a entidade privada assume o salário do servidor cedido.",
  "conhecimento": "Cessão a organização social: ônus para a origem, sem incorporação de vantagens (Lei 9.637/1998, art. 14).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-16",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "representantes do poder público",
  "dificuldade": 5,
  "raciocinio": "Lembrar qual das duas fica mais próxima do Estado.",
  "enunciado": "Tanto na organização social quanto na OSCIP, a lei exige que o órgão de deliberação superior da entidade tenha representantes do poder público, como condição para a qualificação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A exigência existe para a organização social, cujo conselho de administração precisa de representantes do poder público. A lei da OSCIP não pede isso. É uma das diferenças entre as duas qualificações.",
  "pegadinha": "Estender à OSCIP uma regra que é só da organização social.",
  "conhecimento": "Poder público no conselho: exigido na organização social, não na OSCIP.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-17",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "prerrogativas do Sistema S",
  "dificuldade": 5,
  "raciocinio": "Separar o dever de prestar contas das vantagens processuais.",
  "enunciado": "As entidades do Sistema S, embora recebam contribuições compulsórias e sejam fiscalizadas pelo TCU, não têm as prerrogativas processuais da Fazenda Pública, por serem pessoas jurídicas de direito privado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Elas colaboram com o Estado, mas não integram a administração. O STF entende que não têm direito aos privilégios processuais da Fazenda, como o prazo em dobro. Receber contribuição gera o dever de prestar contas, e só.",
  "pegadinha": "Achar que dinheiro público traz junto as prerrogativas do Estado.",
  "conhecimento": "Sistema S: presta contas ao TCU, mas não tem privilégios processuais da Fazenda.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-1-18",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Consórcios públicos e terceiro setor",
  "subassunto": "perda da qualificação",
  "dificuldade": 5,
  "raciocinio": "Ver se a defesa vem antes ou depois da perda do título.",
  "enunciado": "Constatado o descumprimento do contrato de gestão, o Poder Executivo pode desqualificar a organização social de forma imediata, reservada a ampla defesa à apuração dos danos causados pelos dirigentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A desqualificação depende de processo administrativo anterior, com ampla defesa. Só depois dele a entidade perde o título. Os dirigentes respondem, de forma individual e solidária, pelos danos que causarem.",
  "pegadinha": "O item mantém a ampla defesa, mas a coloca no momento errado.",
  "conhecimento": "Desqualificação da organização social: só após processo administrativo com ampla defesa.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-01",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "recondução do dirigente",
  "dificuldade": 5,
  "raciocinio": "Ver se o dirigente cumpriu um mandato inteiro ou só o resto de outro.",
  "enunciado": "O mandato dos dirigentes das agências reguladoras federais não admite recondução, ressalvado o caso de quem completou o mandato do antecessor por prazo remanescente de até dois anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regra é mandato de cinco anos, sem recondução. A exceção alcança quem entrou em vaga aberta no meio do mandato de outro. Se o tempo que faltava era de dois anos ou menos, a recondução é possível.",
  "pegadinha": "Tratar a vedação como absoluta.",
  "conhecimento": "Mandato de 5 anos, sem recondução, salvo quem completou prazo de até 2 anos (Lei 9.986/2000).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-02",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "consulta e audiência",
  "dificuldade": 5,
  "raciocinio": "Associar o “deve” à consulta e o “pode” à audiência.",
  "enunciado": "Antes de decidir sobre minuta de ato normativo de interesse geral, a agência reguladora federal deve realizar audiência pública, sendo a consulta pública medida facultativa, a juízo do colegiado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei faz o contrário. A consulta pública, em que se recebem contribuições por escrito, é obrigatória para a minuta. A audiência pública é reunião que a agência pode convocar, quando a matéria for relevante.",
  "pegadinha": "Os dois instrumentos existem, mas foram invertidos.",
  "conhecimento": "Minuta de ato normativo: consulta obrigatória e audiência facultativa (Lei 13.848/2019).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-03",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "limite do poder normativo",
  "dificuldade": 5,
  "raciocinio": "Ver se a norma detalha ou se cria algo sem apoio na lei.",
  "enunciado": "A agência reguladora pode detalhar, em norma técnica, obrigações do setor regulado dentro dos parâmetros fixados em lei, mas não criar, sem base legal, infração administrativa e sanção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei delega à agência o poder de editar normas técnicas. Esse poder tem limites: é preciso haver parâmetro prévio em lei. Punição sem previsão legal ofende o princípio da legalidade.",
  "pegadinha": "Achar que a autonomia técnica substitui a lei.",
  "conhecimento": "Poder normativo da agência: técnico e dentro da lei; sanção precisa de base legal.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-04",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "ato de qualificação",
  "dificuldade": 5,
  "raciocinio": "Ver se a entidade está nascendo ou só recebendo um título.",
  "enunciado": "Aprovados o plano estratégico de reestruturação e o contrato de gestão, a autarquia federal só adquire a qualificação de agência executiva com a edição de lei específica de iniciativa do Presidente da República.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os dois requisitos estão certos. O ato que confere a qualificação, porém, é decreto do Presidente da República, e não lei. A lei específica serve para criar a autarquia, que já existe.",
  "pegadinha": "Levar a exigência de lei, própria da criação, para a qualificação.",
  "conhecimento": "Agência executiva: plano + contrato de gestão + decreto presidencial (Lei 9.649/1998, art. 51).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-05",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "duas condições na mesma entidade",
  "dificuldade": 5,
  "raciocinio": "Ver se cada termo fala da função ou do título.",
  "enunciado": "A condição de agência reguladora não impede a entidade de ser qualificada também como agência executiva, pois a primeira diz respeito à função de regular e a segunda é título ligado à melhoria da gestão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A agência reguladora é uma autarquia de regime especial. A agência executiva é uma qualificação que autarquias e fundações podem receber. Como são planos diferentes, uma mesma entidade pode reunir as duas condições.",
  "pegadinha": "Tratar os dois conceitos como categorias que se excluem.",
  "conhecimento": "Reguladora: tipo de atuação. Executiva: qualificação por desempenho. Podem coexistir.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-06",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "perda do mandato",
  "dificuldade": 5,
  "raciocinio": "Desconfiar do “só” e completar a lista.",
  "enunciado": "O dirigente de agência reguladora federal só perde o mandato por renúncia ou por condenação judicial transitada em julgado, garantia que o protege de decisões tomadas na esfera administrativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Faltam duas hipóteses. O mandato também se perde por condenação em processo administrativo disciplinar e por violação das proibições legais do cargo. Logo, uma decisão administrativa pode, sim, levar à perda.",
  "pegadinha": "As duas hipóteses citadas são verdadeiras, mas a lista está incompleta.",
  "conhecimento": "Perda do mandato: renúncia, sentença definitiva, processo disciplinar e violação de vedação legal.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-07",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "revisão pelo ministério",
  "dificuldade": 5,
  "raciocinio": "Ver se a situação é a regra ou a exceção.",
  "enunciado": "Em regra, a decisão da agência reguladora é definitiva na esfera administrativa, admitindo-se, de forma excepcional, recurso hierárquico impróprio quando ela ultrapassa os limites de sua competência legal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A agência não é subordinada ao ministério. Por isso suas decisões não são revistas por ele no dia a dia. O entendimento da advocacia pública federal admite a revisão em casos excepcionais, como o excesso de competência.",
  "pegadinha": "Ler a autonomia como impossibilidade total de revisão.",
  "conhecimento": "Recurso hierárquico impróprio contra agência: só em casos excepcionais.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-08",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "parlamentar licenciado",
  "dificuldade": 5,
  "raciocinio": "Procurar se a lei tratou dos licenciados.",
  "enunciado": "É vedada a indicação de titular de mandato legislativo para a diretoria de agência reguladora federal, impedimento que cessa se ele se licenciar do mandato antes de ser indicado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei proíbe a indicação de quem exerce mandato no Legislativo, de ministros, de secretários e de dirigentes de partido, ainda que licenciados. A licença não resolve o impedimento. O objetivo é afastar a influência política.",
  "pegadinha": "A licença costuma resolver impedimentos, mas aqui a lei disse o contrário.",
  "conhecimento": "Vedação a parlamentar e dirigente de partido vale mesmo com licença (Lei 9.986/2000, art. 8º-A).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-09",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "processo sancionador público",
  "dificuldade": 5,
  "raciocinio": "Partir da publicidade como regra.",
  "enunciado": "O processo sancionador aberto por agência reguladora contra concessionária é público, em regra, antes mesmo da decisão final, ressalvadas as hipóteses legais de sigilo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STF afastou a ideia de que esses processos corram em sigilo até o fim. A publicidade é a regra na administração. O sigilo só cabe quando a lei o prevê, como para proteger dado empresarial.",
  "pegadinha": "Achar que o processo só se torna público depois da punição.",
  "conhecimento": "Processo sancionador das agências: público em todas as fases, salvo sigilo legal.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-10",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "dispensa em dobro",
  "dificuldade": 5,
  "raciocinio": "Conferir quem a lei cita.",
  "enunciado": "O dobro do limite de valor para a dispensa de licitação aplica-se às agências reguladoras, em razão do regime especial, e às autarquias e fundações qualificadas como agências executivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei 14.133/2021 dá esse benefício às agências executivas e aos consórcios públicos. As agências reguladoras não estão na regra. O regime especial delas trata de autonomia e mandato, e não de licitação.",
  "pegadinha": "Confundir agência reguladora com agência executiva.",
  "conhecimento": "Limite em dobro: agência executiva e consórcio público, e não agência reguladora.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-11",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "ajustamento de conduta",
  "dificuldade": 5,
  "raciocinio": "Delimitar a quais fatos a suspensão se refere.",
  "enunciado": "Firmado termo de ajustamento de conduta entre a agência reguladora e a empresa regulada, fica suspensa, enquanto ele vigorar, a aplicação de sanção administrativa pelos fatos que lhe deram causa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 13.848/2019 autoriza as agências a celebrar esse termo. Durante a vigência, a agência não aplica sanção pelos mesmos fatos. A suspensão não alcança fatos novos nem sanções de outros órgãos.",
  "pegadinha": "Achar que o termo apaga a infração ou vale para qualquer fato.",
  "conhecimento": "Termo de ajustamento com a agência: suspende as sanções dela pelos mesmos fatos.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-12",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Agências reguladoras e executivas",
  "subassunto": "base constitucional",
  "dificuldade": 5,
  "raciocinio": "Lembrar que são apenas dois.",
  "enunciado": "A Constituição Federal prevê de forma expressa a existência de órgão regulador para os setores de telecomunicações, de petróleo e de energia elétrica, razão pela qual essas agências não podem ser extintas por lei ordinária.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição cita o órgão regulador só para telecomunicações e petróleo. A agência de energia elétrica tem base apenas na lei que a criou. O item acrescentou um setor à lista constitucional.",
  "pegadinha": "Dois setores estão corretos, e o terceiro foi acrescentado.",
  "conhecimento": "Órgão regulador na Constituição: telecomunicações (art. 21, XI) e petróleo (art. 177, § 2º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-13",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Autarquias e fundações",
  "subassunto": "imóvel alugado de autarquia",
  "dificuldade": 5,
  "raciocinio": "Ver para onde vai o valor do aluguel.",
  "enunciado": "O imóvel de autarquia alugado a particular conserva a imunidade ao imposto predial, desde que o valor do aluguel seja aplicado nas finalidades da entidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A imunidade protege o patrimônio ligado às finalidades da autarquia. O STF a estende ao imóvel alugado, se a renda for usada nessas finalidades. O que importa é o destino do dinheiro, e não quem ocupa o imóvel.",
  "pegadinha": "Achar que o uso por particular afasta sozinho a imunidade.",
  "conhecimento": "Imóvel alugado mantém a imunidade se o aluguel for aplicado nos fins da entidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-14",
  "materia": "adm-a",
  "aula": "adm-a-03",
  "topico": "Autarquias e fundações",
  "subassunto": "dívidas dos conselhos",
  "dificuldade": 5,
  "raciocinio": "Conferir se a prerrogativa foi afastada pelo STF.",
  "enunciado": "Por terem natureza de autarquia, os conselhos de fiscalização profissional submetem-se ao controle do TCU e pagam suas dívidas judiciais pelo regime de precatórios.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O controle pelo TCU está certo. Mas o STF decidiu que os conselhos não pagam suas dívidas por precatório. Eles têm receita própria e não estão no orçamento público, por isso a execução é comum.",
  "pegadinha": "Aplicar aos conselhos todas as prerrogativas das demais autarquias.",
  "conhecimento": "Conselhos profissionais: autarquias fiscalizadas pelo TCU, mas sem precatório (RE 938.837).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-15",
  "materia": "adm-a",
  "aula": "adm-a-06",
  "topico": "Elementos e vícios do ato administrativo",
  "subassunto": "remoção como punição",
  "dificuldade": 5,
  "raciocinio": "Perguntar qual foi o objetivo real da autoridade.",
  "enunciado": "A remoção de servidor usada para puni-lo é nula por desvio de finalidade, ainda que a autoridade seja competente e haja carência de pessoal na unidade de destino.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A remoção serve para organizar o serviço, e não para castigar. Usá-la como punição desvia o ato do fim previsto em lei. A competência da autoridade e a falta de pessoal no destino não corrigem esse vício.",
  "pegadinha": "A carência de pessoal parece justificar o ato.",
  "conhecimento": "Desvio de finalidade: autoridade competente, mas com fim diferente do previsto em lei.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-01-2-16",
  "materia": "adm-a",
  "aula": "adm-a-06",
  "topico": "Elementos e vícios do ato administrativo",
  "subassunto": "autoria do ato delegado",
  "dificuldade": 5,
  "raciocinio": "Ver quem praticou o ato.",
  "enunciado": "No processo administrativo federal, a decisão adotada por delegação considera-se editada pelo delegante, pois a delegação não lhe retira a titularidade da competência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A delegação não transfere a titularidade, e isso está certo. Mas a decisão se considera editada pelo delegado, que foi quem decidiu. Ele deve mencionar essa condição no ato e responde pelo que assinou.",
  "pegadinha": "A justificativa é verdadeira, mas não leva à conclusão do item.",
  "conhecimento": "Ato por delegação: considera-se editado pelo delegado (Lei 9.784/1999, art. 14, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-01",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "motivos determinantes na exoneração",
  "dificuldade": 5,
  "raciocinio": "Ver se a autoridade declarou um motivo.",
  "enunciado": "Na exoneração de ocupante de cargo em comissão, a autoridade fez constar do ato motivo que depois se revelou falso. Nessa situação, o ato pode ser invalidado, embora a exoneração de cargo em comissão dispense motivação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A exoneração de cargo em comissão é livre e não precisa de motivo. Mas, se a autoridade decide declarar um motivo, fica presa a ele. Motivo falso torna o ato inválido, pela teoria dos motivos determinantes.",
  "pegadinha": "A livre exoneração faz pensar que nada pode anulá-la.",
  "conhecimento": "Motivo declarado vincula o ato, mesmo quando a motivação era dispensável.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-02",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "destituição de cargo em comissão",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o ato é punição.",
  "enunciado": "O ocupante exclusivamente de cargo em comissão que pratica infração punível com demissão pode ser destituído a qualquer tempo, sem processo disciplinar, pois a livre exoneração do comissionado dispensa contraditório e ampla defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A exoneração é livre e não é punição. A destituição de cargo em comissão é penalidade, equivalente à demissão. Por isso exige processo disciplinar com contraditório e ampla defesa.",
  "pegadinha": "O item mistura exoneração e destituição.",
  "conhecimento": "Exoneração: livre, sem punição. Destituição: penalidade, exige processo disciplinar.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-03",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "gestante comissionada",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a proteção não depende de aviso.",
  "enunciado": "Servidora ocupante exclusivamente de cargo em comissão, exonerada no terceiro mês de gestação sem ter comunicado a gravidez à Administração, tem direito à indenização correspondente ao que receberia até cinco meses após o parto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A gestante tem estabilidade provisória em qualquer regime, inclusive em cargo em comissão. A proteção vai da confirmação da gravidez até cinco meses após o parto e não depende de aviso prévio. Exonerada sem justa causa, recebe a indenização desse período.",
  "pegadinha": "A falta de comunicação parece afastar o direito.",
  "conhecimento": "Gestante comissionada ou temporária: estabilidade provisória e indenização se exonerada (STF, Tema 542).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-04",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "função de confiança × cargo em comissão",
  "dificuldade": 5,
  "raciocinio": "Ver se há outro cargo ou só atribuições a mais.",
  "enunciado": "O servidor efetivo designado para exercer função de confiança de coordenação deixa de exercer as atribuições de seu cargo de origem enquanto durar a designação, tal como ocorre com o servidor nomeado para cargo em comissão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A função de confiança é só um conjunto de atribuições somado ao cargo efetivo. O servidor continua no cargo dele e ganha a função extra. Quem deixa o cargo de origem enquanto ocupa outro é o nomeado para cargo em comissão.",
  "pegadinha": "A comparação do fim parece reforçar a ideia, mas é o erro.",
  "conhecimento": "Função de confiança: soma atribuições ao cargo efetivo. Cargo em comissão: o servidor passa a ocupar outro cargo.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-05",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "atribuições em regulamento",
  "dificuldade": 5,
  "raciocinio": "Ver onde as atribuições foram definidas.",
  "enunciado": "Lei que cria cargos em comissão de assessoramento pode deixar a descrição das atribuições para regulamento do Poder Executivo, desde que haja relação de confiança entre quem nomeia e o nomeado e número de cargos proporcional ao de efetivos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STF, as atribuições do cargo em comissão devem estar descritas de forma clara e objetiva na própria lei que o cria. Não podem ficar para regulamento ou resolução. Os outros requisitos citados também são exigidos.",
  "pegadinha": "Os requisitos listados no fim são verdadeiros e escondem o erro.",
  "conhecimento": "Cargo em comissão: atribuições descritas na própria lei de criação (STF, Tema 1.010).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-06",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "proporcionalidade",
  "dificuldade": 5,
  "raciocinio": "Conferir todos os requisitos, um por um.",
  "enunciado": "É inconstitucional a lei que cria cargos em comissão de assessoramento em número desproporcional ao de servidores efetivos do ente, ainda que as atribuições estejam descritas de forma clara e objetiva na lei de criação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os requisitos do STF são cumulativos. Além de atribuições de direção, chefia ou assessoramento descritas na lei, o número de cargos em comissão tem de ser proporcional à necessidade e ao número de efetivos. Faltando um requisito, a lei é inválida.",
  "pegadinha": "O cumprimento de um requisito faz pensar que basta.",
  "conhecimento": "Requisitos cumulativos: função de comando, confiança, proporcionalidade e atribuições na lei (STF, Tema 1.010).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-07",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "eleição para diretor de escola",
  "dificuldade": 5,
  "raciocinio": "Lembrar quem escolhe o ocupante de cargo em comissão.",
  "enunciado": "Lei pode prever a escolha, por eleição direta da comunidade escolar, do diretor de escola pública ocupante de cargo em comissão, pois a eleição reforça a impessoalidade e a gestão democrática do ensino.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O cargo em comissão é de livre nomeação pela autoridade. A lei não pode criar outra forma de escolha, como a eleição direta, para cargo comissionado. O STF declarou inconstitucional esse tipo de norma.",
  "pegadinha": "A justificativa democrática parece forte.",
  "conhecimento": "Cargo em comissão: livre nomeação; eleição direta é inconstitucional (STF, ADI 2.997).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-08",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "regime disciplinar do comissionado",
  "dificuldade": 5,
  "raciocinio": "Separar estabilidade de regime jurídico.",
  "enunciado": "O ocupante exclusivamente de cargo em comissão submete-se ao estatuto dos servidores efetivos e, por isso, está sujeito às penalidades disciplinares nele previstas, embora não adquira estabilidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O comissionado é servidor estatutário, regido pelo mesmo estatuto dos efetivos. Responde a processo disciplinar e pode ser punido. O que ele não tem é estabilidade, já que a exoneração é livre.",
  "pegadinha": "A falta de estabilidade faz pensar que ele está fora do estatuto.",
  "conhecimento": "Comissionado: estatutário, sujeito a punições, sem estabilidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-09",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "serviços permanentes",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a necessidade é passageira.",
  "enunciado": "Lei pode autorizar a contratação temporária para atividades ordinárias e permanentes da Administração, desde que o contrato tenha prazo predeterminado e a seleção ocorra por processo seletivo simplificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A contratação temporária é exceção ao concurso e exige necessidade temporária de excepcional interesse público. É vedada para serviços ordinários permanentes e contingências normais da Administração. Prazo e seleção simplificada não suprem esse requisito.",
  "pegadinha": "Os requisitos formais do fim parecem bastar.",
  "conhecimento": "Temporário: necessidade temporária e excepcional; vedado para serviço ordinário permanente (STF, Tema 612).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-10",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "necessidade transitória em serviço permanente",
  "dificuldade": 5,
  "raciocinio": "Separar a atividade da necessidade.",
  "enunciado": "Admite-se a contratação temporária para atividade de natureza permanente, como o atendimento de saúde, quando a necessidade em si for transitória, a exemplo do reforço das equipes durante uma epidemia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que importa é a necessidade, e não a natureza da atividade. A saúde é serviço permanente, mas o reforço durante uma epidemia é necessidade passageira. Nesse caso a contratação temporária é válida.",
  "pegadinha": "A palavra permanente faz pensar que a contratação é proibida.",
  "conhecimento": "Vale a contratação temporária quando a necessidade é transitória, mesmo em atividade permanente.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-11",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "competência e desvirtuamento",
  "dificuldade": 5,
  "raciocinio": "Lembrar a natureza do vínculo.",
  "enunciado": "Comprovado o desvirtuamento da contratação temporária por sucessivas prorrogações, a competência para julgar a ação do contratado passa à Justiça do Trabalho, por se aproximar o vínculo de uma relação de emprego.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O temporário tem vínculo de direito público, em regime especial. Suas causas vão para a Justiça Comum, federal ou estadual. Mesmo se a contratação for desvirtuada, a Justiça do Trabalho não julga o caso.",
  "pegadinha": "O desvirtuamento muda direitos, como 13º e férias, mas não a competência.",
  "conhecimento": "Temporário: Justiça Comum, mesmo com desvirtuamento (STF, RE 573.202).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-12",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "parcelas dos efetivos",
  "dificuldade": 5,
  "raciocinio": "Ver se há lei, contrato ou desvirtuamento.",
  "enunciado": "Decisão judicial não pode estender ao contratado temporário adicional pago por lei aos servidores efetivos que exercem as mesmas atribuições, salvo previsão em lei ou no contrato ou desvirtuamento da contratação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O regime remuneratório do temporário é diferente do dos efetivos. O Judiciário não pode estender a ele parcelas pagas aos efetivos. As exceções são a previsão em lei ou no contrato e o desvirtuamento comprovado.",
  "pegadinha": "A igualdade de atribuições sugere isonomia.",
  "conhecimento": "O Judiciário não estende ao temporário parcelas dos efetivos (STF, Tema 1.344).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-13",
  "materia": "adm-a",
  "aula": "adm-a-11",
  "topico": "Cargos em comissão, funções e temporários",
  "subassunto": "quarentena para nova contratação",
  "dificuldade": 5,
  "raciocinio": "Lembrar o objetivo de evitar o temporário permanente.",
  "enunciado": "É inconstitucional, por violar a isonomia, a lei que exige o intervalo de vinte e quatro meses, contados do fim do contrato, para nova admissão temporária de quem já foi contratado nessa condição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF considerou constitucional essa quarentena. Ela atende à moralidade e evita que a contratação excepcional vire rotina. A isonomia não é violada.",
  "pegadinha": "A restrição parece discriminar quem já trabalhou.",
  "conhecimento": "É constitucional exigir 24 meses do fim do contrato para nova admissão temporária (STF, Tema 403).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-14",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "afastamento do cônjuge",
  "dificuldade": 5,
  "raciocinio": "Ver se o servidor vai trabalhar ou ficar licenciado.",
  "enunciado": "Servidor federal cujo cônjuge, servidor estadual, foi deslocado para outro ponto do País pode obter licença por motivo de afastamento do cônjuge com remuneração, por prazo indeterminado, por serem ambos servidores públicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A licença para acompanhar o cônjuge é por prazo indeterminado e sem remuneração. Se o cônjuge também for servidor, a lei oferece outra saída: o exercício provisório em órgão federal, em atividade compatível. Aí o servidor trabalha e recebe.",
  "pegadinha": "O item junta a licença com o benefício do exercício provisório.",
  "conhecimento": "Licença do cônjuge: sem remuneração; cônjuge servidor permite exercício provisório (Lei 8.112/1990, art. 84).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-15",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "férias parceladas",
  "dificuldade": 5,
  "raciocinio": "Lembrar quando o terço é pago.",
  "enunciado": "Servidor que dividiu as férias em duas etapas, de quinze dias em julho e quinze dias em dezembro, recebe o adicional de um terço integralmente na primeira etapa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nas férias parceladas, o adicional de um terço é pago de uma vez, na primeira etapa. Não há divisão proporcional por etapa. A remuneração das férias é paga até dois dias antes do início do período.",
  "pegadinha": "Parece lógico dividir o terço entre as etapas.",
  "conhecimento": "Férias parceladas: adicional de 1/3 inteiro na primeira etapa (Lei 8.112/1990, art. 78, § 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-16",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "raios X",
  "dificuldade": 5,
  "raciocinio": "Ver se o servidor tem regime especial de férias.",
  "enunciado": "Servidor que opera direta e permanentemente com raios X tem direito a vinte dias consecutivos de férias por semestre de atividade, admitindo-se a acumulação de até dois períodos por necessidade do serviço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os vinte dias por semestre estão certos. Mas, para quem opera com raios X ou substâncias radioativas, a acumulação é proibida em qualquer hipótese. A regra dos dois períodos vale para as férias comuns.",
  "pegadinha": "Aplica-se a regra geral de acumulação a um caso especial.",
  "conhecimento": "Raios X: 20 dias por semestre, proibida a acumulação (Lei 8.112/1990, art. 79).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-17",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "interesses particulares",
  "dificuldade": 5,
  "raciocinio": "Conferir quem pode interromper.",
  "enunciado": "A licença para tratar de interesses particulares não é concedida a servidor em estágio probatório e, uma vez concedida, pode ser interrompida a qualquer tempo, a pedido do servidor ou no interesse do serviço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Essa licença vai até três anos seguidos, sem remuneração, a critério da Administração. Só o efetivo que já passou do estágio probatório pode obtê-la. Ela pode ser interrompida pelo servidor ou pela Administração.",
  "pegadinha": "A interrupção pela Administração parece injusta e faz duvidar.",
  "conhecimento": "Interesses particulares: fora do estágio probatório, até 3 anos, interrompível (Lei 8.112/1990, art. 91).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-18",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "prorrogação de licença",
  "dificuldade": 5,
  "raciocinio": "Comparar o intervalo com os 60 dias.",
  "enunciado": "Licença por motivo de doença em pessoa da família deferida cinquenta dias após o término de outra da mesma espécie é tratada como nova licença, abrindo-se novo período de doze meses para o limite de sessenta dias remunerados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Licença da mesma espécie concedida dentro de sessenta dias do fim da anterior é considerada prorrogação. Cinquenta dias estão dentro desse prazo. Os doze meses contam do deferimento da primeira licença, e não se reiniciam.",
  "pegadinha": "Um intervalo de quase dois meses parece separar as licenças.",
  "conhecimento": "Licença da mesma espécie em até 60 dias do fim da outra: prorrogação (Lei 8.112/1990, art. 82).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-19",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Licenças, afastamentos e férias (Lei 8.112)",
  "subassunto": "organismo internacional",
  "dificuldade": 5,
  "raciocinio": "Separar remuneração de contagem de tempo.",
  "enunciado": "O afastamento para servir em organismo internacional ocorre com perda total da remuneração, mas o período conta como efetivo exercício e pode ser concedido durante o estágio probatório, que fica suspenso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei é clara: o servidor perde toda a remuneração. Mesmo assim, o tempo conta como efetivo exercício. É uma das hipóteses que podem ocorrer no estágio probatório, que fica suspenso enquanto dura o afastamento.",
  "pegadinha": "Perda de remuneração costuma vir junto com tempo que não conta.",
  "conhecimento": "Organismo internacional: sem remuneração, conta como efetivo exercício, suspende o estágio (Lei 8.112/1990, arts. 96, 102 e 20).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-20",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Vencimento, indenizações e adicionais (Lei 8.112)",
  "subassunto": "salário mínimo",
  "dificuldade": 5,
  "raciocinio": "Ver se o item fala do vencimento ou da remuneração.",
  "enunciado": "Nenhum servidor pode receber vencimento básico inferior ao salário mínimo, ainda que sua remuneração total, somadas as vantagens permanentes, supere esse valor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A garantia do salário mínimo vale para a remuneração total, e não para o vencimento-base. Se a soma passa do mínimo, não há violação. Esse é o entendimento da Súmula Vinculante 16.",
  "pegadinha": "A garantia existe, mas incide sobre o total.",
  "conhecimento": "Salário mínimo: referência é a remuneração total (STF, Súmula Vinculante 16).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-21",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Vencimento, indenizações e adicionais (Lei 8.112)",
  "subassunto": "ajuda de custo",
  "dificuldade": 5,
  "raciocinio": "Ver se a mudança foi no interesse do serviço.",
  "enunciado": "Não cabe ajuda de custo ao servidor removido a pedido nem ao que se afasta do cargo para exercer mandato eletivo, mas ela é devida a quem, não sendo servidor da União, é nomeado para cargo em comissão com mudança de domicílio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A ajuda de custo cobre a instalação de quem muda de sede no interesse do serviço. A remoção a pedido e o afastamento para mandato eletivo ficam de fora. Quem não é servidor da União e é nomeado para cargo em comissão com mudança de domicílio recebe.",
  "pegadinha": "O não servidor parece não ter direito a vantagem do estatuto.",
  "conhecimento": "Ajuda de custo: não na remoção a pedido nem no mandato; sim ao não servidor nomeado para comissão (Lei 8.112/1990, arts. 53, 55 e 56).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-22",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Vencimento, indenizações e adicionais (Lei 8.112)",
  "subassunto": "penhora da remuneração",
  "dificuldade": 5,
  "raciocinio": "Contar quantas exceções a lei prevê.",
  "enunciado": "A remuneração do servidor não pode ser objeto de arresto, sequestro ou penhora, salvo para pagamento de débito com a própria Administração ou de pensão alimentícia fixada em decisão judicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A única exceção da lei é a pensão alimentícia fixada judicialmente. O débito com a Administração é cobrado por reposição ao erário e, se for o caso, por inscrição em dívida ativa, e não por penhora da remuneração.",
  "pegadinha": "A exceção acrescentada parece natural.",
  "conhecimento": "Remuneração impenhorável, salvo pensão alimentícia judicial (Lei 8.112/1990, art. 48).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-1-23",
  "materia": "adm-a",
  "aula": "adm-a-13",
  "topico": "Vencimento, indenizações e adicionais (Lei 8.112)",
  "subassunto": "débito de quem sai e reposição",
  "dificuldade": 5,
  "raciocinio": "Ver se o servidor continua no cargo.",
  "enunciado": "O servidor demitido em débito com o erário dispõe de sessenta dias para quitá-lo, sob pena de inscrição em dívida ativa, ao passo que o servidor em atividade, previamente comunicado, tem trinta dias para repor o valor, podendo parcelá-lo a pedido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quem sai do serviço por demissão, exoneração ou cassação tem sessenta dias para pagar. Sem pagamento, o débito vai para a dívida ativa. O servidor ativo é avisado e tem trinta dias, com parcelas de no mínimo 10% da remuneração.",
  "pegadinha": "Os dois prazos juntos fazem pensar que foram trocados.",
  "conhecimento": "Saída do serviço: 60 dias. Ativo: 30 dias, com parcelamento a pedido (Lei 8.112/1990, arts. 46 e 47).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-01",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "incapacidade permanente e reversão",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a incapacidade é reavaliada.",
  "enunciado": "Servidor que permaneceu em licença para tratamento de saúde por vinte e quatro meses e, ao final, não pôde retornar ao cargo nem ser readaptado será aposentado por incapacidade permanente, podendo ser convocado a qualquer tempo para nova avaliação e, cessados os motivos, ter a reversão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Antes da aposentadoria por incapacidade, o servidor fica em licença para tratamento de saúde por até vinte e quatro meses. Se não puder voltar, é aposentado. A junta pode reavaliá-lo, e, se os motivos acabarem, ele retorna por reversão.",
  "pegadinha": "A aposentadoria parece definitiva e sem volta.",
  "conhecimento": "Até 24 meses de licença; depois, aposentadoria por incapacidade, sujeita a reavaliação e reversão (Lei 8.112/1990, art. 188).",
  "origem": "inedita"
 }
];

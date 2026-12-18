// Arquivo gerado: não editar à mão (gerar_fx.py, fila do Gemini).
import type { QuestaoCurso } from "../../tipos";

export const FX_08: QuestaoCurso[] = [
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
 },
 {
  "id": "mn-adm-03-2-02",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "doença grave e provento integral",
  "dificuldade": 5,
  "raciocinio": "Conferir os dois requisitos.",
  "enunciado": "O servidor aposentado com provento proporcional que for acometido de doença grave especificada em lei e, por esse motivo, considerado inválido por junta médica oficial passa a perceber provento integral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei prevê a conversão do provento proporcional em integral nesse caso. São dois requisitos: doença grave da lista legal e invalidez atestada por junta médica oficial. O cálculo segue o fundamento legal da concessão.",
  "pegadinha": "A aposentadoria já concedida parece imutável.",
  "conhecimento": "Aposentado proporcional com doença grave e invalidez atestada: provento integral (Lei 8.112/1990, art. 190).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-03",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "dependente com renda",
  "dificuldade": 5,
  "raciocinio": "Conferir a renda, além da idade.",
  "enunciado": "Considera-se dependente para fins de salário-família o filho estudante de vinte e três anos que recebe pensão em valor igual ao salário mínimo, pois o limite etário para estudantes é de vinte e quatro anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A idade está dentro do limite, mas a renda afasta a dependência. Não é dependente quem tem rendimento, inclusive pensão, igual ou superior ao salário mínimo. O valor igual ao mínimo já exclui.",
  "pegadinha": "A justificativa da idade está certa e desvia a atenção.",
  "conhecimento": "Não é dependente quem recebe renda igual ou superior ao salário mínimo (Lei 8.112/1990, art. 198).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-04",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "salário-família no afastamento",
  "dificuldade": 5,
  "raciocinio": "Lembrar a quem o benefício protege.",
  "enunciado": "O salário-família continua sendo pago ao servidor afastado sem remuneração e não está sujeito a tributo nem serve de base para contribuição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O salário-família protege os dependentes, por isso não acaba quando o servidor fica sem remuneração. Ele também não sofre tributo e não entra na base de qualquer contribuição.",
  "pegadinha": "Afastamento sem remuneração parece cortar todos os pagamentos.",
  "conhecimento": "Salário-família: pago no afastamento sem remuneração; sem tributo e sem contribuição (Lei 8.112/1990, arts. 200 e 201).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-05",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "licença longa e atestado particular",
  "dificuldade": 5,
  "raciocinio": "Contar os dias de licença.",
  "enunciado": "A licença para tratamento de saúde que ultrapassar cento e vinte dias no período de doze meses pode ser concedida com base em atestado de médico particular, quando não houver médico do órgão no local de exercício do servidor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O atestado particular é aceito quando não há médico do órgão no local. Mas, se a licença passar de cento e vinte dias em doze meses, a lei exige avaliação por junta médica oficial. O atestado particular não basta nesse caso.",
  "pegadinha": "A regra do atestado particular existe, mas não para licença longa.",
  "conhecimento": "Mais de 120 dias em 12 meses: junta médica oficial (Lei 8.112/1990, art. 203, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-06",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "aborto e natimorto",
  "dificuldade": 5,
  "raciocinio": "Separar o aborto do natimorto.",
  "enunciado": "Em caso de aborto atestado por médico oficial, a servidora tem direito a trinta dias de repouso remunerado, e, no caso de natimorto, decorridos trinta dias do evento, é submetida a exame médico e, se julgada apta, reassume o exercício.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei trata das duas situações de forma parecida. No aborto atestado, são trinta dias de repouso remunerado. No natimorto, depois de trinta dias a servidora passa por exame e, se estiver apta, volta ao trabalho.",
  "pegadinha": "Os dois prazos iguais fazem pensar que um está trocado.",
  "conhecimento": "Aborto: 30 dias de repouso. Natimorto: exame após 30 dias (Lei 8.112/1990, art. 207).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-07",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "licença à adotante e idade",
  "dificuldade": 5,
  "raciocinio": "Lembrar o entendimento do STF, e não só a letra da lei.",
  "enunciado": "A servidora que adota criança de três anos tem direito a licença menor que a concedida à servidora que adota recém-nascido, porque o STF admite a variação do prazo conforme a idade da criança adotada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STF, a licença à adotante não pode ser menor que a licença à gestante e não pode variar conforme a idade da criança. Assim, gestante e adotante têm o mesmo prazo, com as mesmas prorrogações.",
  "pegadinha": "A letra da Lei 8.112 ainda diferencia pela idade.",
  "conhecimento": "Licença à adotante igual à da gestante, sem variar pela idade (STF, Tema 782).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-08",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "pai solo",
  "dificuldade": 5,
  "raciocinio": "Pensar em quem a licença protege.",
  "enunciado": "A licença-maternidade, pelo mesmo prazo concedido à gestante, é assegurada ao servidor público que seja pai solo, em razão da proteção integral da criança.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STF estendeu a licença-maternidade ao pai que cria o filho sozinho. O fundamento é a proteção integral da criança, que precisa de cuidado nos primeiros meses, qualquer que seja o genitor.",
  "pegadinha": "O nome maternidade faz pensar que só a mãe tem direito.",
  "conhecimento": "Pai solo tem direito à licença-maternidade (STF, Tema 1.182).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-09",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "agressão no exercício do cargo",
  "dificuldade": 5,
  "raciocinio": "Ver se a agressão foi provocada pelo servidor.",
  "enunciado": "Equipara-se a acidente em serviço a agressão sofrida e não provocada pelo servidor no exercício do cargo, assegurando-se ao acidentado licença com remuneração integral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Acidente em serviço é o dano ligado às atribuições do cargo. A lei equipara a ele a agressão sofrida e não provocada pelo servidor no exercício do cargo. A licença por acidente em serviço é com remuneração integral.",
  "pegadinha": "A palavra acidente sugere só evento involuntário.",
  "conhecimento": "Agressão não provocada no exercício do cargo: acidente em serviço (Lei 8.112/1990, art. 212, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-10",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "ordem dos beneficiários",
  "dificuldade": 5,
  "raciocinio": "Ver se os beneficiários estão no mesmo grupo.",
  "enunciado": "Com a morte de servidor que deixou cônjuge e mãe economicamente dependente dele, a pensão é dividida em partes iguais entre ambos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Há ordem entre os beneficiários. Cônjuge, companheiro e filhos excluem os pais. A mãe dependente só recebe se não houver beneficiários do primeiro grupo. A divisão em partes iguais vale entre habilitados do mesmo grupo.",
  "pegadinha": "A regra das partes iguais existe e engana.",
  "conhecimento": "Cônjuge, companheiro e filhos excluem os pais (Lei 8.112/1990, art. 217, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-11",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "auxílio-funeral na acumulação",
  "dificuldade": 5,
  "raciocinio": "Contar quantos auxílios a lei manda pagar.",
  "enunciado": "Na acumulação legal de cargos, o auxílio-funeral é pago em relação a cada um dos cargos acumulados, no valor de um mês da respectiva remuneração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O auxílio-funeral vale um mês de remuneração ou provento. Se o servidor acumulava cargos licitamente, o auxílio é pago só pelo cargo de maior remuneração, e não por cada cargo.",
  "pegadinha": "A acumulação lícita parece dar direito em dobro.",
  "conhecimento": "Acumulação: auxílio-funeral só pelo cargo de maior remuneração (Lei 8.112/1990, art. 226, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-12",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Seguridade social do servidor (Lei 8.112)",
  "subassunto": "auxílio-reclusão",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a prisão cautelar paga mais.",
  "enunciado": "Durante o afastamento por prisão preventiva, a família do servidor ativo recebe auxílio-reclusão de metade da remuneração, percentual que passa a dois terços com a condenação definitiva a pena que não determine a perda do cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os percentuais estão invertidos. Na prisão em flagrante ou preventiva, são dois terços da remuneração. Na condenação definitiva a pena que não cause perda do cargo, é metade. Se o servidor for absolvido, recebe o restante.",
  "pegadinha": "A troca dos percentuais é o único erro.",
  "conhecimento": "Prisão cautelar: 2/3. Condenação sem perda do cargo: 1/2 (Lei 8.112/1990, art. 229).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-13",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "denúncia anônima",
  "dificuldade": 5,
  "raciocinio": "Ver se houve apuração prévia.",
  "enunciado": "Denúncia anônima pode justificar a instauração de processo disciplinar, desde que a instauração seja motivada e amparada em investigação ou sindicância prévia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei pede denúncia identificada e por escrito. Mesmo assim, o STJ admite que a denúncia anônima leve ao processo disciplinar. Para isso, a instauração precisa ser motivada e apoiada em investigação ou sindicância.",
  "pegadinha": "A exigência legal de identificação faz pensar que a anônima é descartada.",
  "conhecimento": "Denúncia anônima pode gerar PAD, com instauração motivada e investigação prévia (STJ, Súmula 611).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-14",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "presidência da comissão",
  "dificuldade": 5,
  "raciocinio": "Procurar quem escolhe o presidente.",
  "enunciado": "A comissão do processo disciplinar é composta por três servidores estáveis, cabendo a presidência, necessariamente, ao servidor mais antigo no serviço público entre os designados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A comissão tem três servidores estáveis, mas o presidente é indicado pela autoridade. Ele deve ocupar cargo efetivo superior ou de mesmo nível do indiciado, ou ter escolaridade igual ou superior. A antiguidade não é o critério.",
  "pegadinha": "A composição está certa; o erro está no critério do fim.",
  "conhecimento": "Presidente indicado pela autoridade: cargo superior ou igual, ou escolaridade igual ou maior (Lei 8.112/1990, art. 149).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-15",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "revelia e defensor dativo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que sempre haverá defesa escrita.",
  "enunciado": "No processo disciplinar, a revelia não importa confissão quanto aos fatos imputados, e a autoridade instauradora designa defensor dativo, ocupante de cargo efetivo superior ou de mesmo nível, ou com escolaridade igual ou superior à do indiciado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No PAD vale a verdade material. Quem não apresenta defesa é revel, mas a Administração continua tendo de provar os fatos. A autoridade nomeia defensor dativo para que sempre haja defesa escrita.",
  "pegadinha": "No processo civil a revelia gera presunção, o que confunde.",
  "conhecimento": "Revelia no PAD não é confissão; designa-se defensor dativo (Lei 8.112/1990, art. 164).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-16",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "prazo de defesa com dois indiciados",
  "dificuldade": 5,
  "raciocinio": "Ver se o prazo é comum ou sucessivo.",
  "enunciado": "Havendo dois indiciados no mesmo processo disciplinar, o prazo para a defesa escrita é de dez dias para cada um, contados sucessivamente, a partir da citação do primeiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com um indiciado, o prazo de defesa é de dez dias. Com dois ou mais, o prazo é comum, de vinte dias. Não há contagem sucessiva. O prazo ainda pode ser prorrogado pelo dobro para diligências indispensáveis.",
  "pegadinha": "Os dez dias por pessoa parecem dar o mesmo total.",
  "conhecimento": "Dois ou mais indiciados: prazo comum de 20 dias (Lei 8.112/1990, art. 161, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-17",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "julgamento fora do prazo",
  "dificuldade": 5,
  "raciocinio": "Separar a validade do processo da responsabilidade da autoridade.",
  "enunciado": "O julgamento do processo disciplinar fora do prazo legal não implica sua nulidade, mas a autoridade julgadora responde se o atraso der causa à prescrição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O prazo de julgamento é de vinte dias, mas o atraso não anula o processo. Se o atraso levar à prescrição, a autoridade que demorou responde por isso.",
  "pegadinha": "Prazo legal descumprido parece gerar nulidade.",
  "conhecimento": "Julgamento fora do prazo: não anula; a autoridade responde se causar prescrição (Lei 8.112/1990, art. 169, §§ 1º e 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-18",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "exoneração durante o PAD",
  "dificuldade": 5,
  "raciocinio": "Lembrar o objetivo de evitar fuga da punição.",
  "enunciado": "O servidor que responde a processo disciplinar pode ser exonerado a pedido antes da conclusão do processo, desde que renuncie expressamente ao direito de apresentar defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem responde a PAD só pode ser exonerado a pedido ou aposentado voluntariamente depois do fim do processo e do cumprimento da pena, se houver. A renúncia à defesa não muda essa regra.",
  "pegadinha": "A renúncia parece resolver o interesse do servidor.",
  "conhecimento": "Exoneração a pedido só após o fim do PAD e o cumprimento da pena (Lei 8.112/1990, art. 172).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-03-2-19",
  "materia": "adm-a",
  "aula": "adm-a-14",
  "topico": "Processo administrativo disciplinar e sindicância",
  "subassunto": "relatório final",
  "dificuldade": 5,
  "raciocinio": "Lembrar em que momento a defesa escrita ocorre.",
  "enunciado": "Concluído o relatório da comissão, é obrigatória a intimação do indiciado para se manifestar sobre ele antes do julgamento, sob pena de nulidade do processo disciplinar por cerceamento de defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Não há obrigação de intimar o servidor sobre o relatório final. A defesa é exercida ao longo do inquérito, com a defesa escrita após a indiciação. O relatório segue direto para a autoridade julgar.",
  "pegadinha": "O cerceamento de defesa parece argumento forte.",
  "conhecimento": "Não é obrigatório intimar o servidor sobre o relatório final da comissão.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-01",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "combinação de modalidades",
  "dificuldade": 5,
  "raciocinio": "Ver se a vedação alcança também a combinação.",
  "enunciado": "A Lei 14.133/2021 veda a criação de novas modalidades de licitação, mas admite, por ato motivado, a combinação das modalidades existentes quando o objeto for complexo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei proíbe as duas coisas: criar outras modalidades e combinar as que existem. São cinco modalidades, e cada licitação usa uma delas. A motivação não abre exceção.",
  "pegadinha": "A primeira parte é verdadeira e faz aceitar a exceção.",
  "conhecimento": "É vedado criar outras modalidades ou combinar as existentes (Lei 14.133/2021, art. 28, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-02",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "critérios por modalidade",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o pregão é para objeto comum.",
  "enunciado": "Os critérios de técnica e preço e de maior retorno econômico são compatíveis com a concorrência, mas não com o pregão, que admite apenas o menor preço e o maior desconto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A concorrência aceita menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço e maior retorno econômico. O pregão serve para bens e serviços comuns. Por isso, julga só por menor preço ou maior desconto.",
  "pegadinha": "O “apenas” parece exagero, mas está certo.",
  "conhecimento": "Pregão: menor preço ou maior desconto. Concorrência: os demais critérios também.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-03",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "leilão e habilitação",
  "dificuldade": 5,
  "raciocinio": "Pensar que quem paga já cumpriu o que importa.",
  "enunciado": "Por envolver a alienação de patrimônio público, o leilão dispensa o registro cadastral prévio dos interessados, mas mantém a fase de habilitação dos arrematantes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O leilão não exige registro cadastral prévio e também não tem fase de habilitação. Ele é homologado depois dos lances, superada a fase recursal e feito o pagamento pelo vencedor. O pagamento substitui a habilitação.",
  "pegadinha": "A primeira dispensa está certa; a segunda parte foi invertida.",
  "conhecimento": "Leilão: sem registro cadastral prévio e sem fase de habilitação (art. 31, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-04",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "direitos do projeto",
  "dificuldade": 5,
  "raciocinio": "Ver quem decide sobre a execução.",
  "enunciado": "No concurso destinado à elaboração de projeto, o vencedor deve ceder à administração os direitos patrimoniais relativos a ele, cuja execução fica sujeita à conveniência e à oportunidade das autoridades competentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O vencedor recebe o prêmio ou a remuneração do edital. Em troca, cede os direitos patrimoniais do projeto. A administração decide depois se e quando vai executá-lo.",
  "pegadinha": "Achar que a administração fica obrigada a executar o projeto premiado.",
  "conhecimento": "Concurso de projeto: cessão dos direitos patrimoniais à administração (art. 30, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-05",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "definição das especificações",
  "dificuldade": 5,
  "raciocinio": "Perguntar para que serve a fase de diálogo.",
  "enunciado": "Admite-se o diálogo competitivo para contratar objeto com inovação tecnológica, desde que a administração consiga definir com precisão suficiente as especificações técnicas da solução antes de publicar o edital.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O diálogo competitivo existe justamente porque a administração não consegue definir a solução sozinha. A lei exige inovação, impossibilidade de usar soluções prontas sem adaptação e impossibilidade de definir as especificações com precisão. O item inverteu o último requisito.",
  "pegadinha": "A inovação tecnológica está certa e esconde a inversão.",
  "conhecimento": "Diálogo competitivo: inovação + adaptação necessária + especificações que não podem ser definidas com precisão (art. 32, I).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-06",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "sigilo no diálogo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a solução proposta é do licitante.",
  "enunciado": "Na fase de diálogo, a administração não pode revelar aos demais licitantes as soluções propostas nem as informações sigilosas de um participante sem o consentimento dele.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei protege as ideias de cada licitante. Revelar soluções de um aos outros quebraria a isonomia e desestimularia a inovação. O consentimento do titular afasta a vedação.",
  "pegadinha": "Achar que tudo no diálogo é público por causa da transparência.",
  "conhecimento": "Diálogo competitivo: vedado revelar soluções e informações sigilosas sem consentimento (art. 32, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-07",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "peso da técnica",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o preço nunca pode ser ignorado.",
  "enunciado": "No critério de técnica e preço, a proposta técnica deve receber peso mínimo de 70% na pontuação final, por ser o fator que justifica a escolha desse critério.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O número está certo, mas o limite é máximo. A técnica pode valer até 70%. O preço precisa ter peso de pelo menos 30%, para não ser desprezado.",
  "pegadinha": "O percentual verdadeiro faz não perceber a troca de máximo por mínimo.",
  "conhecimento": "Técnica e preço: valoração máxima de 70% para a proposta técnica (art. 36, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-08",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "desconto nos aditivos",
  "dificuldade": 5,
  "raciocinio": "Ver se a vantagem da licitação deve continuar no contrato.",
  "enunciado": "No julgamento por maior desconto, o percentual ofertado pelo vencedor incide sobre o preço global de referência do edital e se estende a eventuais termos aditivos do contrato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O edital fixa o preço de referência e os licitantes oferecem descontos sobre ele. Para não haver vantagem perdida depois, o mesmo desconto vale nos aditivos. Isso evita aumentos que anulem o que foi oferecido.",
  "pegadinha": "Achar que o aditivo é negociado do zero.",
  "conhecimento": "Maior desconto: o desconto alcança os termos aditivos (art. 34, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-09",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "banca de avaliação",
  "dificuldade": 5,
  "raciocinio": "Ver de qual órgão colegiado a questão fala.",
  "enunciado": "A banca que atribui notas às propostas técnicas tem, no mínimo, três membros, todos servidores efetivos ou empregados públicos permanentes, vedada a participação de profissionais contratados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O número mínimo está certo. Mas a banca pode ter profissionais contratados pelo conhecimento técnico, experiência ou renome. O trabalho deles é supervisionado pelos agentes responsáveis.",
  "pegadinha": "Confundir com a comissão do diálogo competitivo, que exige servidores efetivos.",
  "conhecimento": "Banca: mínimo de 3 membros; servidores efetivos ou profissionais contratados (art. 37, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-10",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "condução do leilão",
  "dificuldade": 5,
  "raciocinio": "Lembrar as duas formas previstas na lei.",
  "enunciado": "O leilão pode ser conduzido por servidor designado pela autoridade competente, sem a contratação de leiloeiro oficial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei dá duas opções: leiloeiro oficial ou servidor designado. Se usar leiloeiro, a administração deve escolhê-lo por credenciamento ou pregão. Com servidor, essa escolha não é necessária.",
  "pegadinha": "Achar que só o leiloeiro oficial pode conduzir o leilão.",
  "conhecimento": "Leilão: leiloeiro oficial ou servidor designado (art. 31).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-11",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: modalidades e critérios de julgamento",
  "subassunto": "melhor técnica e preço",
  "dificuldade": 5,
  "raciocinio": "Ver se o valor já está no edital.",
  "enunciado": "No critério de melhor técnica ou conteúdo artístico, o julgamento considera as propostas técnicas ou artísticas e também o preço ofertado, cabendo ao vencedor o prêmio ou a remuneração definidos no edital.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nesse critério, o julgamento considera apenas as propostas técnicas ou artísticas. O preço não entra na disputa, porque o valor do prêmio ou da remuneração já vem fixado no edital. Quem soma técnica e preço é outro critério.",
  "pegadinha": "Misturar com o critério de técnica e preço.",
  "conhecimento": "Melhor técnica ou conteúdo artístico: julga só a técnica; prêmio fixado no edital (art. 35).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-12",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "erro induzido pela equipe",
  "dificuldade": 5,
  "raciocinio": "Procurar a ressalva no fim do item.",
  "enunciado": "O agente de contratação, auxiliado pela equipe de apoio, responde individualmente pelos atos que praticar, inclusive quando induzido a erro pela atuação dessa equipe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A responsabilidade do agente é individual, e isso está certo. Mas a lei abre exceção: se ele foi induzido a erro pela equipe de apoio, não responde por esse ato. O erro está na palavra “inclusive”.",
  "pegadinha": "A regra geral está certa, e a exceção foi trocada por “inclusive”.",
  "conhecimento": "Agente de contratação responde individualmente, salvo se induzido a erro pela equipe (art. 8º, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-13",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "objetivos da licitação",
  "dificuldade": 5,
  "raciocinio": "Lembrar que preço inexequível também é problema.",
  "enunciado": "Além de assegurar a proposta mais vantajosa e o tratamento isonômico, a lei inclui entre os objetivos da licitação evitar contratações com sobrepreço ou com preços manifestamente inexequíveis e o superfaturamento na execução dos contratos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 11 traz quatro objetivos. São eles: a proposta mais vantajosa, a isonomia e a justa competição, evitar sobrepreço, preço inexequível e superfaturamento, e incentivar a inovação e o desenvolvimento nacional sustentável. O item cita três deles corretamente.",
  "pegadinha": "Achar que preço baixo demais não preocupa a lei.",
  "conhecimento": "Objetivos (art. 11): vantajosidade, isonomia, evitar distorções de preço, inovação e desenvolvimento sustentável.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-14",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "servidor fora do setor",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a vedação é para todo o órgão.",
  "enunciado": "O agente público do órgão licitante pode participar da licitação como sócio de empresa interessada, desde que não atue no setor de contratações nem tenha acesso a informações privilegiadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei proíbe que agente público do órgão licitante ou contratante participe, direta ou indiretamente, da licitação ou da execução do contrato. A vedação vale mesmo para quem trabalha fora do setor de contratações. As ressalvas do item não existem.",
  "pegadinha": "As condições parecem razoáveis, mas a lei não as prevê.",
  "conhecimento": "Agente público do órgão licitante não participa da licitação, direta ou indiretamente (art. 9º, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-15",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "defesa pela advocacia pública",
  "dificuldade": 5,
  "raciocinio": "Separar a regra da única exceção.",
  "enunciado": "O agente que atuou em estrita observância de parecer jurídico pode ser representado pela advocacia pública mesmo depois de deixar o cargo, salvo se houver nos autos prova de ato ilícito doloso.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei garante essa defesa nas esferas administrativa, controladora e judicial. Ela vale para quem já saiu do cargo, emprego ou função. Só fica afastada quando há prova de dolo nos autos.",
  "pegadinha": "Achar que a saída do cargo encerra a defesa.",
  "conhecimento": "Defesa pela advocacia pública: vale após a saída do cargo; não cabe com prova de ilícito doloso (art. 10).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-16",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "princípio ou objetivo",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas listas antes de excluir.",
  "enunciado": "O desenvolvimento nacional sustentável figura na Lei 14.133/2021 como objetivo da licitação, mas não integra o rol de princípios do art. 5º, que trata da conduta dos agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ele aparece nas duas listas. É princípio no art. 5º e também objetivo no art. 11. A lei antiga já o previa, e a nova o manteve.",
  "pegadinha": "Achar que um mesmo tema não pode estar nas duas listas.",
  "conhecimento": "Desenvolvimento nacional sustentável: princípio (art. 5º) e objetivo (art. 11).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-17",
  "materia": "adm-a",
  "aula": "adm-a-07",
  "topico": "Licitação: princípios, objetivos e agentes",
  "subassunto": "vínculo com licitante habitual",
  "dificuldade": 5,
  "raciocinio": "Ver se há vínculo pessoal com quem contrata.",
  "enunciado": "Não pode desempenhar funções essenciais à licitação o servidor que tenha parentesco colateral, até o terceiro grau, com contratado habitual da administração, ainda que ele seja efetivo e capacitado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os agentes não podem ser cônjuges, companheiros ou parentes, até o terceiro grau, de licitantes ou contratados habituais. Também não podem ter com eles vínculo técnico, comercial ou financeiro. A capacitação do servidor não afasta esse impedimento.",
  "pegadinha": "A qualificação do servidor parece resolver a questão.",
  "conhecimento": "Agente da licitação sem parentesco até o 3º grau com licitante ou contratado habitual (art. 7º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-18",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "veículos e engenharia",
  "dificuldade": 5,
  "raciocinio": "Lembrar em qual inciso a manutenção de veículos aparece.",
  "enunciado": "O conserto de veículos automotores da frota oficial enquadra-se no mesmo limite de valor que a lei fixa para a dispensa em obras e serviços de engenharia, superior ao dos demais serviços e compras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O inciso I do art. 75 junta obras e serviços de engenharia e a manutenção de veículos. O inciso II, com limite menor, vale para os outros serviços e compras. Por isso, o conserto de veículos fica no limite maior.",
  "pegadinha": "Achar que conserto de carro é um serviço comum como os outros.",
  "conhecimento": "Dispensa por valor: engenharia e manutenção de veículos (inciso I) × demais serviços e compras (inciso II).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-19",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "prazo da emergência",
  "dificuldade": 5,
  "raciocinio": "Perguntar de quando se conta o prazo.",
  "enunciado": "Na dispensa por emergência, contratam-se as parcelas de obras e serviços que possam ser concluídas no prazo máximo de um ano, contado da assinatura do contrato, vedada a sua prorrogação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo de um ano e a proibição de prorrogar estão certos. Mas o prazo conta da ocorrência da emergência ou da calamidade, e não da assinatura do contrato. Assim, a demora para contratar diminui o prazo disponível.",
  "pegadinha": "Prazo e vedação verdadeiros; só o marco inicial está errado.",
  "conhecimento": "Emergência: até 1 ano contado da ocorrência, sem prorrogação (art. 75, VIII).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-20",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "recontratação após emergência",
  "dificuldade": 5,
  "raciocinio": "Separar a nova emergência da licitação comum.",
  "enunciado": "A vedação de recontratar a empresa já contratada por emergência não a impede de participar da licitação que substituirá o contrato emergencial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei proíbe recontratar a mesma empresa com base na emergência. O STF confirmou a regra, mas esclareceu o alcance. A empresa pode disputar a licitação que vem depois, e pode ser contratada por outro fundamento.",
  "pegadinha": "Ler a vedação como proibição total de contratar a empresa.",
  "conhecimento": "Vedação de recontratar vale para a emergência; não impede a licitação seguinte (ADI 6.890).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-21",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "emergência por falta de planejamento",
  "dificuldade": 5,
  "raciocinio": "Ver quem sofreria se o serviço parasse.",
  "enunciado": "Se a situação emergencial decorrer da falta de planejamento do próprio órgão, fica afastada a dispensa, devendo-se realizar licitação mesmo com risco à continuidade do serviço público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei considera emergencial a contratação feita para manter a continuidade do serviço. Mesmo quando a emergência nasce da falta de planejamento, a dispensa é possível. O que muda é que se apura a responsabilidade de quem deu causa.",
  "pegadinha": "Parece justo punir o órgão negando a dispensa, mas quem perderia é a população.",
  "conhecimento": "Emergência criada pelo órgão: dispensa possível + apuração da responsabilidade (art. 75, § 6º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-22",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "empresário exclusivo",
  "dificuldade": 5,
  "raciocinio": "Ver se a exclusividade é permanente.",
  "enunciado": "Na contratação de artista consagrado por meio de empresário exclusivo, não serve como prova da exclusividade o documento que restringe a representação à data ou ao local do evento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A exclusividade precisa ser permanente e contínua, no País ou em estado específico. Carta só para o dia do show não basta. A regra fecha a brecha do intermediário que cobrava a mais.",
  "pegadinha": "Achar que qualquer carta de exclusividade basta.",
  "conhecimento": "Empresário exclusivo: representação permanente e contínua, nunca restrita a evento (art. 74, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-23",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Contratação direta: dispensa e inexigibilidade",
  "subassunto": "imóvel por inexigibilidade",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o preço precisa ser conferido.",
  "enunciado": "Na compra de imóvel por inexigibilidade, quando a localização torna necessária a sua escolha, dispensa-se a avaliação prévia, bastando justificar a singularidade do bem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A inexigibilidade do imóvel exige avaliação prévia, certificação de que não há imóvel público vago que sirva e justificativa da singularidade. A avaliação protege contra preço acima do mercado. Nenhum desses requisitos é dispensado.",
  "pegadinha": "A justificativa é exigida, mas não substitui a avaliação.",
  "conhecimento": "Imóvel por inexigibilidade: avaliação prévia + inexistência de imóvel público disponível + justificativa (art. 74, § 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-24",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Licitação: fases e procedimentos auxiliares",
  "subassunto": "validade da pré-qualificação",
  "dificuldade": 5,
  "raciocinio": "Ver qual prazo termina primeiro.",
  "enunciado": "A pré-qualificação vale por, no máximo, um ano, pode ser atualizada a qualquer tempo e não pode ultrapassar o prazo de validade dos documentos apresentados pelos interessados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São três regras juntas. O limite é de um ano, a atualização pode ocorrer a qualquer momento e a validade acompanha a dos documentos. Se um certificado vence antes, a pré-qualificação vence junto.",
  "pegadinha": "Achar que a validade de um ano é sempre integral.",
  "conhecimento": "Pré-qualificação: até 1 ano, atualizável, limitada à validade dos documentos (art. 80, § 8º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-25",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Licitação: fases e procedimentos auxiliares",
  "subassunto": "vigência do contrato da ata",
  "dificuldade": 5,
  "raciocinio": "Separar a ata do contrato que ela gera.",
  "enunciado": "O contrato firmado com base em ata de registro de preços tem a vigência limitada ao prazo de validade da ata, extinguindo-se com ela.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ata vale um ano, prorrogável por igual período. O contrato que nasce dela segue a vigência prevista na própria ata. Ele não termina quando a ata deixa de valer.",
  "pegadinha": "Confundir a validade da ata com a duração do contrato.",
  "conhecimento": "Contrato oriundo da ata: vigência conforme a ata prevê, não limitada à validade dela (art. 84, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-1-26",
  "materia": "adm-a",
  "aula": "adm-a-08",
  "topico": "Licitação: fases e procedimentos auxiliares",
  "subassunto": "limites da adesão",
  "dificuldade": 5,
  "raciocinio": "Conferir o limite do total.",
  "enunciado": "Cada órgão não participante pode aderir à ata de registro de preços até 50% dos quantitativos de cada item, e o conjunto das adesões não pode ultrapassar o triplo dessas quantidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O limite de 50% por órgão está certo. Somadas todas as adesões, o teto é o dobro da quantidade registrada para o gerenciador e os participantes. O triplo não está na lei.",
  "pegadinha": "O primeiro limite verdadeiro dá confiança para aceitar o segundo.",
  "conhecimento": "Adesão: até 50% por órgão; no total, até o dobro (art. 86, §§ 4º e 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-01",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "repactuação × reajustamento",
  "dificuldade": 5,
  "raciocinio": "Ver se o contrato tem mão de obra como custo principal.",
  "enunciado": "Em contrato de fornecimento de bens sem predominância de mão de obra, o equilíbrio econômico-financeiro será mantido por repactuação, com análise da variação dos custos contratuais, em data vinculada à convenção coletiva da categoria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A repactuação é própria dos serviços contínuos com dedicação exclusiva ou com predominância de mão de obra. No fornecimento de bens, o equilíbrio é mantido pelo reajustamento em sentido estrito, com a aplicação do índice de correção previsto no contrato.",
  "pegadinha": "A descrição da repactuação está certa, mas o objeto não comporta esse instituto.",
  "conhecimento": "Repactuação: serviços contínuos com mão de obra. Reajustamento: índice previsto no contrato (Lei 14.133/2021, art. 6º, LVIII e LIX).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-02",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "sobrepreço × superfaturamento",
  "dificuldade": 5,
  "raciocinio": "Separar preço alto de dano já causado.",
  "enunciado": "Em obra contratada por empreitada por preço global, o sobrepreço é aferido pelo valor global do objeto, e a medição de quantidades superiores às efetivamente executadas configura superfaturamento, por representar dano ao patrimônio da Administração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sobrepreço é o preço expressivamente acima do mercado. Na empreitada por preço global, ele é medido no valor global, e não item a item. Superfaturamento é o dano efetivo ao patrimônio, e a medição a maior é um dos exemplos da lei.",
  "pegadinha": "Os dois termos costumam ser trocados um pelo outro.",
  "conhecimento": "Sobrepreço: preço acima do mercado. Superfaturamento: dano, como a medição a maior (Lei 14.133/2021, art. 6º, LVI e LVII).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-03",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "contrato por escopo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que no escopo o objeto vale mais que a data.",
  "enunciado": "Em contrato que preveja a conclusão de escopo predefinido, não concluído o objeto no período firmado, o prazo de vigência é automaticamente prorrogado, sem prejuízo de, havendo culpa do contratado, sua constituição em mora e a aplicação das sanções cabíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No contrato por escopo, o que importa é entregar o objeto. Se o prazo acaba antes, a vigência se prorroga automaticamente. Se o atraso for culpa do contratado, ele fica em mora e pode ser punido, e a Administração pode optar pela extinção.",
  "pegadinha": "O automaticamente parece dispensar a análise de culpa, mas não dispensa.",
  "conhecimento": "Escopo não concluído: prorrogação automática da vigência; culpa do contratado gera mora e sanções (Lei 14.133/2021, art. 111).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-04",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "duração dos serviços contínuos",
  "dificuldade": 5,
  "raciocinio": "Procurar o teto da soma das prorrogações.",
  "enunciado": "Contrato de serviço contínuo de limpeza pode ser celebrado por até cinco anos e prorrogado sucessivamente, desde que, a cada prorrogação, a autoridade competente ateste a vantajosidade das condições e dos preços, sem limite total de vigência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo inicial de até cinco anos e as prorrogações sucessivas com atestado de vantajosidade estão certos. O erro está no fim: a vigência total tem limite de dez anos. Também é preciso que o edital preveja a prorrogação.",
  "pegadinha": "Tudo está certo até a última expressão.",
  "conhecimento": "Serviços contínuos: até 5 anos, prorrogáveis até a vigência máxima decenal (Lei 14.133/2021, arts. 106 e 107).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-05",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "alteração unilateral e cláusulas econômicas",
  "dificuldade": 5,
  "raciocinio": "Ver qual cláusula está sendo mudada.",
  "enunciado": "A prerrogativa de alterar unilateralmente o contrato permite à Administração modificar suas cláusulas econômico-financeiras e monetárias, independentemente da concordância do contratado, desde que para melhor adequação às finalidades de interesse público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Administração pode alterar o contrato sozinha para adequá-lo ao interesse público, mas há um limite. As cláusulas econômico-financeiras e monetárias não podem ser alteradas sem a concordância prévia do contratado. Isso protege o equilíbrio do contrato.",
  "pegadinha": "O interesse público do fim parece justificar qualquer alteração.",
  "conhecimento": "Cláusulas econômico-financeiras e monetárias só mudam com prévia concordância do contratado (Lei 14.133/2021, art. 104, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-06",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "atraso de pagamento",
  "dificuldade": 5,
  "raciocinio": "Contar o prazo a partir da nota fiscal.",
  "enunciado": "Atraso superior a dois meses, contado da emissão da nota fiscal, nos pagamentos devidos pela Administração assegura ao contratado o direito de optar pela suspensão do cumprimento de suas obrigações até a normalização da situação, em vez de pedir a extinção do contrato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O atraso de mais de dois meses dá ao contratado o direito de pedir a extinção. A lei também lhe garante a opção de apenas suspender a execução até a Administração regularizar os pagamentos. Esse direito não vale em calamidade pública, grave perturbação da ordem ou guerra.",
  "pegadinha": "Muitos acham que o contratado nunca pode parar de executar.",
  "conhecimento": "Atraso superior a 2 meses: extinção ou suspensão, à escolha do contratado (Lei 14.133/2021, art. 137, §§ 2º e 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-05-2-07",
  "materia": "adm-b",
  "aula": "adm-b-09",
  "topico": "Contratos administrativos",
  "subassunto": "nulidade e indenização",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem causou a nulidade.",
  "enunciado": "Declarada a nulidade do contrato administrativo, a Administração fica dispensada de indenizar o contratado pelo que ele já executou, pois a declaração opera efeitos retroativos e desconstitui todos os efeitos jurídicos do ajuste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A nulidade retroage, mas não libera a Administração de pagar o que foi executado até a data da declaração e outros prejuízos comprovados. A exceção é quando a nulidade for imputável ao próprio contratado. Assim se evita o enriquecimento sem causa.",
  "pegadinha": "O efeito retroativo é verdadeiro e induz à conclusão errada.",
  "conhecimento": "A nulidade não exonera a Administração de indenizar o executado, salvo culpa do contratado (Lei 14.133/2021, art. 149).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-01",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "representação × reclamação",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o fato atingia o próprio denunciante.",
  "enunciado": "Cidadão que tomou conhecimento de irregularidade praticada em órgão federal, sem que o fato o atingisse pessoalmente, formalizou denúncia à autoridade competente pedindo a apuração. Nessa situação, o instrumento empregado é a representação, e não a reclamação administrativa, cujo uso pressupõe a defesa de direito ou interesse próprio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na representação, qualquer pessoa leva ao conhecimento da autoridade uma irregularidade, mesmo sem ser atingida por ela. Na reclamação, a pessoa se opõe a ato que afeta direito ou interesse dela. Quem não foi atingido denuncia por representação.",
  "pegadinha": "As duas palavras parecem sinônimas no uso comum.",
  "conhecimento": "Representação: denúncia de irregularidade por qualquer pessoa. Reclamação: defesa de interesse próprio.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-02",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "pedido de reconsideração",
  "dificuldade": 5,
  "raciocinio": "Ver a quem o pedido foi dirigido.",
  "enunciado": "Servidor punido com suspensão pelo diretor do órgão dirigiu pedido de reconsideração ao superior hierárquico do diretor, requerendo novo exame da penalidade. Nessa situação, o instrumento foi bem utilizado, porque o pedido de reconsideração é endereçado à autoridade imediatamente superior àquela que praticou o ato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O pedido de reconsideração vai para a mesma autoridade que praticou o ato, para que ela reveja a própria decisão. O que sobe para a autoridade superior é o recurso hierárquico. O servidor trocou os instrumentos.",
  "pegadinha": "O erro está só no destinatário, no fim do item.",
  "conhecimento": "Reconsideração: mesma autoridade. Recurso hierárquico: autoridade superior.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-03",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "recurso hierárquico próprio × impróprio",
  "dificuldade": 5,
  "raciocinio": "Ver se o recurso sai da pessoa jurídica que decidiu.",
  "enunciado": "O recurso contra decisão de dirigente de autarquia federal dirigido ao ministério supervisor só é admitido havendo previsão legal expressa, ao passo que o recurso dirigido à autoridade superior dentro da própria autarquia independe de previsão em lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O recurso dentro da mesma pessoa jurídica é o hierárquico próprio e decorre da própria hierarquia, sem precisar de lei. O recurso para órgão de outra pessoa jurídica, como o ministério que supervisiona a autarquia, é o impróprio. Como não há hierarquia entre eles, só cabe se a lei previr.",
  "pegadinha": "A supervisão ministerial não é hierarquia.",
  "conhecimento": "Próprio: mesma pessoa jurídica, independe de lei. Impróprio: outra pessoa jurídica, depende de lei.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-04",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "revisão e agravamento",
  "dificuldade": 5,
  "raciocinio": "Lembrar a quem a revisão aproveita.",
  "enunciado": "Servidor punido com advertência pediu a revisão do processo disciplinar, alegando fatos novos. Nessa situação, se o exame dos fatos novos revelar conduta mais grave que a apurada, a autoridade poderá converter a advertência em suspensão, porque a revisão devolve o exame integral da matéria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A revisão serve para beneficiar o punido. Da revisão do processo não pode resultar agravamento da sanção. O servidor que pede revisão não corre o risco de sair com pena maior.",
  "pegadinha": "A justificativa do fim parece lógica, mas a lei a proíbe.",
  "conhecimento": "Da revisão não pode resultar agravamento da sanção (Lei 9.784/1999, art. 65, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-05",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "revisão a qualquer tempo",
  "dificuldade": 5,
  "raciocinio": "Separar recurso, que tem prazo, de revisão, que não tem.",
  "enunciado": "Penalidade aplicada a empresa contratada tornou-se definitiva na esfera administrativa há três anos. Surgindo documento novo que demonstra a inadequação da sanção, a Administração pode rever o processo de ofício, ainda que esgotados os prazos recursais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os processos de que resultem sanções podem ser revistos a qualquer tempo, a pedido ou de ofício. Basta surgirem fatos novos ou circunstâncias relevantes que mostrem que a sanção foi inadequada. O fim do prazo de recurso não impede a revisão.",
  "pegadinha": "Os três anos e o prazo esgotado sugerem preclusão.",
  "conhecimento": "Revisão: a qualquer tempo, a pedido ou de ofício, diante de fatos novos (Lei 9.784/1999, art. 65).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-06",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "decadência e interrupção",
  "dificuldade": 5,
  "raciocinio": "Identificar se o prazo é de prescrição ou de decadência.",
  "enunciado": "Vantagem concedida a servidor por erro da Administração e recebida de boa-fé foi questionada internamente quatro anos após o primeiro pagamento. Nessa situação, a abertura de processo administrativo para anulação interrompe o prazo decadencial, que recomeça a contar por inteiro a partir da instauração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo para anular é de decadência, e decadência não se interrompe nem recomeça. A lei considera que qualquer medida da autoridade que impugne a validade do ato já é o exercício do direito de anular. Não existe um novo prazo de cinco anos.",
  "pegadinha": "Interrupção é própria da prescrição, não da decadência.",
  "conhecimento": "Medida de autoridade que impugne a validade do ato é exercício do direito de anular (Lei 9.784/1999, art. 54, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-07",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "decadência, má-fé e efeitos contínuos",
  "dificuldade": 5,
  "raciocinio": "Conferir a ressalva e o termo inicial.",
  "enunciado": "O prazo de cinco anos para a Administração anular atos de que decorram efeitos favoráveis ao destinatário não se aplica quando comprovada a má-fé do beneficiário e, nos atos com efeitos patrimoniais contínuos, conta-se da percepção do primeiro pagamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei protege quem recebeu de boa-fé. Se houver má-fé comprovada, o prazo de cinco anos não se aplica. Quando o ato gera pagamentos mensais, o prazo começa no primeiro pagamento, e não em cada parcela.",
  "pegadinha": "Os dois requisitos juntos fazem duvidar de um deles.",
  "conhecimento": "Cinco anos, salvo má-fé; efeitos patrimoniais contínuos: conta do primeiro pagamento (Lei 9.784/1999, art. 54, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-08",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle administrativo",
  "subassunto": "abrangência do controle administrativo",
  "dificuldade": 5,
  "raciocinio": "Perguntar quem pode revogar por conveniência.",
  "enunciado": "Ao julgar recurso administrativo contra ato discricionário de servidor subordinado, a autoridade superior limita-se a examinar a legalidade do ato, pois o controle de mérito é próprio do Poder Judiciário quando provocado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "É o contrário. O controle administrativo alcança a legalidade e também o mérito, isto é, a conveniência e a oportunidade. O Judiciário é que fica limitado à legalidade e não substitui o juízo de mérito do administrador.",
  "pegadinha": "O item inverte os papéis da Administração e do Judiciário.",
  "conhecimento": "Controle administrativo: legalidade e mérito. Controle judicial: só legalidade.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-09",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle legislativo e Tribunal de Contas",
  "subassunto": "registro de admissões",
  "dificuldade": 5,
  "raciocinio": "Lembrar que cargo em comissão é de livre nomeação.",
  "enunciado": "O ato de nomeação de servidor para cargo em comissão de livre nomeação e exoneração em autarquia federal não foi submetido ao Tribunal de Contas da União para fins de registro. Nessa situação, não há irregularidade, pois a apreciação da legalidade das admissões de pessoal ressalva as nomeações para cargo de provimento em comissão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O Tribunal aprecia, para registro, a legalidade das admissões de pessoal a qualquer título na direta e na indireta. A própria Constituição exclui as nomeações para cargo em comissão. Também ficam fora as melhorias de aposentadoria que não mudam o fundamento legal.",
  "pegadinha": "O a qualquer título faz pensar que nada escapa ao registro.",
  "conhecimento": "Registro de admissões: ressalvadas as nomeações para cargo em comissão (CF, art. 71, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-10",
  "materia": "adm-a",
  "aula": "adm-a-09",
  "topico": "Controle legislativo e Tribunal de Contas",
  "subassunto": "informações pedidas por parlamentar",
  "dificuldade": 5,
  "raciocinio": "Ver quem assinou o pedido.",
  "enunciado": "Deputado federal, isoladamente, requereu ao Tribunal de Contas da União informações sobre os resultados de auditoria realizada em órgão federal. Nessa situação, o Tribunal está obrigado a atender, pois a Constituição assegura a qualquer membro do Congresso Nacional o acesso direto aos resultados das fiscalizações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O dever de prestar informações existe quando o pedido vem do Congresso, de uma de suas Casas ou de uma de suas comissões. O parlamentar sozinho não tem esse poder. Ele precisa levar o pedido a uma comissão ou à Casa.",
  "pegadinha": "O controle externo é do Congresso, o que faz parecer que cada parlamentar o exerce.",
  "conhecimento": "O Tribunal presta informações pedidas pelo Congresso, por suas Casas ou comissões (CF, art. 71, VII).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-11",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "omissão específica",
  "dificuldade": 5,
  "raciocinio": "Perguntar se havia dever concreto e determinado de agir.",
  "enunciado": "Medicamento obteve registro no órgão sanitário federal sem a realização dos testes exigidos em lei e causou danos a consumidores. Nessa situação, por se tratar de conduta omissiva, a responsabilidade do Estado é subjetiva, exigindo-se a prova da culpa do serviço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nem toda omissão gera responsabilidade subjetiva. Quando o Estado tinha um dever específico de agir e não agiu, a omissão é específica, e a responsabilidade é objetiva. Registrar o remédio sem os testes legais é descumprir dever específico.",
  "pegadinha": "O item aplica a regra da omissão genérica a todo caso de omissão.",
  "conhecimento": "Omissão genérica: subjetiva. Omissão específica: objetiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-12",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "fenômenos da natureza",
  "dificuldade": 5,
  "raciocinio": "Procurar a falha do serviço no caso.",
  "enunciado": "Enchente de grande proporção atingiu bairro cujos bueiros estavam limpos e cujo sistema de drenagem funcionava adequadamente. Nessa situação, não há dever de indenizar, pois, nos danos ligados a fenômenos da natureza, a responsabilidade do Estado depende da demonstração de falha do serviço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos danos causados por fenômenos naturais, o Estado só responde se o serviço falhou, como bueiros entupidos ou obra mal conservada. Se tudo funcionava, a enchente é o que causou o dano. Não há falha a ser apontada.",
  "pegadinha": "A dimensão da enchente faz pensar em indenização automática.",
  "conhecimento": "Fenômenos da natureza: responsabilidade subjetiva, exige falha do serviço.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-13",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "omissão genérica e segurança pública",
  "dificuldade": 5,
  "raciocinio": "Ver se houve falha concreta ou aviso ignorado.",
  "enunciado": "Pedestre foi assaltado em via pública por pessoa desconhecida, sem que houvesse aviso prévio à polícia ou qualquer falha concreta do policiamento naquele local. Nessa situação, não cabe responsabilizar o Estado, que não é segurador universal de todos os danos sofridos pelos particulares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O dever geral de segurança é uma omissão genérica, e a responsabilidade depende de falha do serviço. Sem aviso à polícia e sem falha concreta, falta o nexo com a omissão estatal. O Estado não responde por todo crime ocorrido em seu território.",
  "pegadinha": "O dever constitucional de segurança faz parecer que todo crime gera indenização.",
  "conhecimento": "Omissão genérica sem falha do serviço: não há dever de indenizar.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-14",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "fogos de artifício",
  "dificuldade": 5,
  "raciocinio": "Procurar o dever específico violado.",
  "enunciado": "Explosão em loja de fogos de artifício causou danos aos vizinhos. Nessa situação, o Estado responde pelos danos sempre que demonstrada falha genérica de fiscalização da atividade, ainda que a licença tenha sido concedida com todas as cautelas legais e que o poder público desconhecesse irregularidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Estado só responde por danos do comércio de fogos quando viola dever específico de agir. Isso ocorre quando dá a licença sem as cautelas legais ou quando sabe das irregularidades e não age. Falha genérica de fiscalização não basta.",
  "pegadinha": "O início do item é aceitável, e o erro está na ressalva final.",
  "conhecimento": "Fogos: responde só se licenciou sem cautelas ou conhecia a irregularidade (STF, Tema 366).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-15",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "fuga e nexo direto",
  "dificuldade": 5,
  "raciocinio": "Medir a distância entre a fuga e o dano.",
  "enunciado": "Durante a fuga de estabelecimento prisional, detento invadiu residência vizinha e feriu o morador para escapar da perseguição. Nessa situação, o Estado responde objetivamente pelos danos, pois há nexo causal direto entre a fuga e o dano.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regra é que o Estado não responde por crime de foragido sem nexo direto com a fuga. Aqui o dano aconteceu durante a própria fuga, como meio para escapar. O nexo causal direto existe, e por isso há responsabilidade.",
  "pegadinha": "Quem decorou que o Estado não responde por foragido tende a errar.",
  "conhecimento": "Crime de foragido: o Estado responde se houver nexo causal direto com a fuga (STF, Tema 362).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-16",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "reserva do possível",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o dever de custódia é específico.",
  "enunciado": "Detento mantido em cela superlotada e em condições degradantes ajuizou ação de danos morais contra o Estado. Nessa situação, o Estado afasta o dever de indenizar se comprovar a falta de recursos orçamentários para melhorar o sistema prisional, com base na reserva do possível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Estado tem o dever de manter os presos em condições mínimas de humanidade. Se descumpre esse dever, deve indenizar os danos, inclusive morais. A falta de recursos e a reserva do possível não servem de desculpa.",
  "pegadinha": "A tese da falta de verba parece razoável em políticas públicas.",
  "conhecimento": "Condições degradantes de encarceramento geram dano moral; não se aceita a reserva do possível (STF, Tema 365).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-17",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "custódia de adolescente",
  "dificuldade": 5,
  "raciocinio": "Ver se a vítima estava sob guarda do Estado.",
  "enunciado": "Adolescente cumprindo medida de internação em unidade estatal foi agredido por outro interno. Nessa situação, por ter sido o dano causado por terceiro e não por agente público, o Estado só responde se ficar comprovada a culpa dos servidores da unidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Estado está na posição de garante de quem tem sob sua guarda. Nessa posição, responde objetivamente, mesmo que o dano tenha sido causado por outro interno. Ao Estado cabe provar que era impossível evitar o dano.",
  "pegadinha": "O dano causado por terceiro sugere omissão genérica.",
  "conhecimento": "Posição de garante: responsabilidade objetiva, ainda que o dano venha de terceiro.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-06-1-18",
  "materia": "adm-a",
  "aula": "adm-a-10",
  "topico": "Responsabilidade civil por omissão e custódia",
  "subassunto": "suicídio inevitável",
  "dificuldade": 5,
  "raciocinio": "Ver se o Estado provou a impossibilidade de agir.",
  "enunciado": "Preso cometeu suicídio na cela, e o Estado comprovou que não havia como prever nem impedir o ato, pois não havia sinal de risco e todas as medidas de vigilância exigíveis tinham sido tomadas. Nessa situação, afasta-se a responsabilidade do Estado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A custódia gera dever específico de proteção, mas a responsabilidade é por risco administrativo, não integral. Se o Estado prova que não podia evitar a morte, rompe-se o nexo causal. Nesse caso, não há dever de indenizar.",
  "pegadinha": "A custódia faz pensar em risco integral.",
  "conhecimento": "Morte de detento: responde por violar o dever de proteção, salvo se provar que não podia evitá-la (STF, Tema 592).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-01",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "alcance das regras",
  "dificuldade": 5,
  "raciocinio": "Separar as regras gerais das específicas dos altos cargos.",
  "enunciado": "As regras de prevenção do conflito de interesses e a vedação ao uso de informação privilegiada após o desligamento aplicam-se a todos os agentes públicos do Poder Executivo federal, e não apenas aos ocupantes de cargos de alto escalão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei lista os altos cargos sujeitos a todas as suas regras, como ministros e dirigentes de autarquias. Mas a prevenção, as situações vedadas durante o exercício e o uso de informação privilegiada depois do cargo valem para todos os agentes do Executivo federal.",
  "pegadinha": "A lista de altos cargos faz pensar que só eles se sujeitam.",
  "conhecimento": "Prevenção, conflitos no exercício e informação privilegiada após o cargo: todos os agentes do Executivo federal (Lei 12.813/2013, art. 10).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-02",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "quarentena",
  "dificuldade": 5,
  "raciocinio": "Contar o tempo desde o desligamento.",
  "enunciado": "Nos seis meses seguintes à exoneração, o ex-diretor de autarquia federal pode aceitar cargo de administrador em empresa privada que atue na área de competência da entidade, desde que não utilize informação privilegiada obtida no cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nos seis meses após o desligamento, a lei proíbe aceitar cargo de administrador ou conselheiro em empresa que atue na área de competência do cargo ocupado. A proibição existe mesmo sem uso de informação privilegiada. Só a Comissão de Ética Pública ou a CGU podem autorizar.",
  "pegadinha": "A ressalva do fim parece suficiente para afastar o conflito.",
  "conhecimento": "Quarentena de 6 meses, salvo autorização da Comissão de Ética Pública ou da CGU (Lei 12.813/2013, art. 6º, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-03",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "dispensa da quarentena",
  "dificuldade": 5,
  "raciocinio": "Ver quem pode dispensar e em que condição.",
  "enunciado": "O impedimento de seis meses posterior ao desligamento do cargo pode ser dispensado pela Comissão de Ética Pública ou pela CGU, conforme o caso, quando verificada a inexistência de conflito de interesses ou sua irrelevância.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A quarentena não é absoluta. As mesmas autoridades que autorizam atividade privada durante o cargo podem dispensar o impedimento de seis meses. Para isso, o conflito deve inexistir ou ser irrelevante.",
  "pegadinha": "O impedimento legal parece não admitir exceção.",
  "conhecimento": "Comissão de Ética Pública ou CGU podem dispensar a quarentena se o conflito for inexistente ou irrelevante (Lei 12.813/2013, art. 8º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-04",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "Comissão de Ética Pública × CGU",
  "dificuldade": 5,
  "raciocinio": "Ver o nível do cargo envolvido.",
  "enunciado": "Cabe à CGU, e não à Comissão de Ética Pública, avaliar e fiscalizar as situações de conflito de interesses que envolvam ministros de Estado e dirigentes de autarquias e fundações públicas federais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A divisão é a inversa. A Comissão de Ética Pública cuida dos altos cargos, como ministros e dirigentes de autarquias, fundações e estatais. A CGU cuida dos demais agentes do Executivo federal.",
  "pegadinha": "A CGU é o órgão de controle mais conhecido e atrai a resposta.",
  "conhecimento": "Altos cargos: Comissão de Ética Pública. Demais agentes: CGU (Lei 12.813/2013, art. 8º, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-05",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "consequências do conflito",
  "dificuldade": 5,
  "raciocinio": "Lembrar que as esferas são independentes.",
  "enunciado": "A conduta que configura conflito de interesses, quando não enquadrada como enriquecimento ilícito ou lesão ao erário, constitui ato de improbidade que atenta contra os princípios da Administração e sujeita o servidor também à pena de demissão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei de conflito de interesses remete à lei de improbidade. Se a conduta não for enriquecimento ilícito nem dano ao erário, é improbidade contra os princípios. Além disso, o agente pode ser demitido, pela Lei 8.112.",
  "pegadinha": "As duas consequências juntas parecem excesso.",
  "conhecimento": "Conflito de interesses: improbidade contra princípios e sujeição à demissão (Lei 12.813/2013, art. 12).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-06",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "temporário com seleção regular",
  "dificuldade": 5,
  "raciocinio": "Procurar se houve seleção.",
  "enunciado": "É vedada a contratação temporária de excepcional interesse público de familiar da autoridade máxima do órgão federal, ainda que precedida de processo seletivo regular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O decreto proíbe a contratação temporária de familiar, mas ressalva o caso em que houve processo seletivo regular. A seleção afasta o favorecimento. A mesma lógica vale para o estágio com processo seletivo isonômico.",
  "pegadinha": "O ainda que do fim retira a exceção prevista.",
  "conhecimento": "Temporário e estágio: vedados para familiar, salvo processo seletivo regular (Decreto 7.203/2010, art. 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-07",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "cargo de nível mais alto",
  "dificuldade": 5,
  "raciocinio": "Comparar os níveis dos cargos.",
  "enunciado": "Não configura nepotismo, segundo o decreto federal sobre o tema, a nomeação de familiar de agente público, ainda que sem vínculo com a Administração, para cargo em comissão de nível hierárquico mais alto que o ocupado pelo agente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O decreto exclui do nepotismo a nomeação para cargo em comissão de nível mais alto que o do agente. Nesse caso, o familiar não está sob a influência dele. A falta de vínculo com a Administração não muda a conclusão.",
  "pegadinha": "A falta de vínculo faz pensar em favorecimento.",
  "conhecimento": "Nomeação para cargo de nível mais alto que o do agente não é nepotismo (Decreto 7.203/2010, art. 4º, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-08",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "familiares do Presidente",
  "dificuldade": 5,
  "raciocinio": "Ver de quem é o familiar.",
  "enunciado": "A vedação ao nepotismo relativa aos familiares do Presidente da República restringe-se aos órgãos que integram a estrutura da Presidência da República.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para os familiares do Presidente e do Vice-Presidente, a vedação é mais ampla. Ela vale em todo o Poder Executivo federal, e não só nos órgãos da Presidência.",
  "pegadinha": "Para as demais autoridades a vedação é por órgão, o que confunde.",
  "conhecimento": "Familiares do Presidente e do Vice: vedação em todo o Executivo federal (Decreto 7.203/2010, art. 3º, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-09",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "contratação direta de empresa",
  "dificuldade": 5,
  "raciocinio": "Ver se houve licitação.",
  "enunciado": "É vedada a contratação direta, sem licitação, de empresa cujo sócio com poder de direção seja familiar de agente público que atue na área responsável pela contratação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O decreto também combate o nepotismo nas contratações. A empresa que tem administrador ou sócio com poder de direção familiar de quem atua na área da contratação, ou de autoridade superior, não pode ser contratada diretamente.",
  "pegadinha": "Nepotismo parece se limitar a cargos e funções.",
  "conhecimento": "Vedada contratação direta de empresa com dirigente familiar do agente da área (Decreto 7.203/2010, art. 3º, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-10",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Conflito de interesses e nepotismo",
  "subassunto": "autarquia vinculada",
  "dificuldade": 5,
  "raciocinio": "Ver se a entidade é vinculada ao órgão da autoridade.",
  "enunciado": "Para as vedações do decreto federal sobre nepotismo, a autarquia vinculada a um ministério é considerada entidade autônoma, razão pela qual nela se admite nomear familiar do ministro para cargo em comissão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As autarquias e fundações vinculadas a um órgão contam como parte dele para as vedações. Assim, nomear familiar do ministro em autarquia vinculada ao ministério é nepotismo.",
  "pegadinha": "A personalidade própria da autarquia sugere separação.",
  "conhecimento": "Autarquias e fundações vinculadas integram o órgão para as vedações (Decreto 7.203/2010, art. 2º, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-11",
  "materia": "adm-a",
  "aula": "adm-a-15",
  "topico": "Lei de Acesso à Informação e transparência",
  "subassunto": "sanção do servidor",
  "dificuldade": 5,
  "raciocinio": "Lembrar o piso da sanção.",
  "enunciado": "A recusa deliberada de servidor federal em fornecer informação requerida nos termos da LAI configura infração administrativa apenada, no mínimo, com suspensão, segundo os critérios da Lei 8.112.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A LAI considera ilícita a recusa de fornecer informação, entre outras condutas. Para os servidores federais, essas condutas são infrações administrativas punidas no mínimo com suspensão. Também podem configurar improbidade.",
  "pegadinha": "Muitos esperam advertência como pena mínima.",
  "conhecimento": "Ilícitos da LAI pelo servidor federal: no mínimo suspensão (Lei 12.527/2011, art. 32, § 1º, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-12",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "cobrança da multa",
  "dificuldade": 5,
  "raciocinio": "Separar impor a multa de cobrá-la à força.",
  "enunciado": "Aplicada multa por infração administrativa e não paga no prazo, a Administração pode, com base na autoexecutoriedade, reter bens do infrator para satisfazer o crédito, sem necessidade de ação judicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A multa é imperativa: vale mesmo contra a vontade do particular. Mas a cobrança forçada não é autoexecutória. Se o infrator não pagar, a Administração precisa de ação judicial de execução.",
  "pegadinha": "Imperatividade e autoexecutoriedade são confundidas.",
  "conhecimento": "Multa: imperativa, mas a cobrança forçada exige execução judicial.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-13",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "exigibilidade × executoriedade",
  "dificuldade": 5,
  "raciocinio": "Ver quem executa a tarefa.",
  "enunciado": "A notificação para que o proprietário limpe terreno baldio, sob pena de multa, expressa a exigibilidade, meio indireto de coerção, ao passo que a remoção, pela própria Administração, de veículo abandonado em via pública expressa a executoriedade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A autoexecutoriedade se divide em dois meios. Na exigibilidade, a Administração pressiona de forma indireta, com ameaça de sanção. Na executoriedade, ela mesma age, de forma direta e material.",
  "pegadinha": "Os dois exemplos parecem iguais à primeira vista.",
  "conhecimento": "Exigibilidade: meio indireto. Executoriedade: meio direto.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-14",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "controle de ofício",
  "dificuldade": 5,
  "raciocinio": "Lembrar quem tem o ônus de provar o vício.",
  "enunciado": "Em razão da presunção de legitimidade, o juiz deve examinar de ofício a validade do ato administrativo impugnado, ainda que o autor da ação não tenha apontado o vício.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "É o contrário. Uma das consequências da presunção de legitimidade é que o Judiciário não aprecia de ofício a validade do ato. Cabe ao interessado alegar e provar o vício.",
  "pegadinha": "O item inverte uma das consequências da presunção.",
  "conhecimento": "Presunção de legitimidade: o Judiciário não aprecia de ofício a validade do ato.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-15",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "quando há autoexecutoriedade",
  "dificuldade": 5,
  "raciocinio": "Ver se há lei ou urgência no caso.",
  "enunciado": "A autoexecutoriedade não está presente em todos os atos administrativos, existindo quando a lei a prevê expressamente ou quando situação de urgência exige a atuação imediata da Administração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A presunção de legitimidade existe em todos os atos, mas a autoexecutoriedade só em alguns. Ela depende de previsão legal ou de urgência que não permita esperar o Judiciário.",
  "pegadinha": "Por ser atributo, parece existir em todo ato.",
  "conhecimento": "Autoexecutoriedade: previsão legal ou urgência.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-16",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "autoexecutoriedade e controle judicial",
  "dificuldade": 5,
  "raciocinio": "Separar controle prévio de controle posterior.",
  "enunciado": "A autoexecutoriedade dispensa a autorização judicial prévia e também impede que o particular atingido busque o controle judicial do ato enquanto não esgotada a via administrativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A autoexecutoriedade só dispensa a ordem judicial antes do ato. O particular prejudicado pode ir ao Judiciário depois, sem precisar esgotar a via administrativa. O ato continua sujeito a controle posterior.",
  "pegadinha": "A primeira parte é verdadeira e faz aceitar o restante.",
  "conhecimento": "Autoexecutoriedade dispensa só o controle judicial prévio.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-17",
  "materia": "adm-b",
  "aula": "adm-b-04",
  "topico": "Atributos do ato administrativo",
  "subassunto": "tipicidade como garantia",
  "dificuldade": 5,
  "raciocinio": "Pensar no efeito da tipicidade para o particular.",
  "enunciado": "A tipicidade funciona como garantia do administrado, por impedir que a Administração pratique ato imperativo e executório sem previsão legal, e afasta a possibilidade de ato totalmente discricionário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pela tipicidade, o ato deve corresponder a uma figura prevista em lei. Isso protege o particular contra atos inventados pela Administração. Também afasta o ato totalmente livre, porque a lei já define os limites da escolha.",
  "pegadinha": "Muitos ligam a tipicidade só à vedação de atos inominados.",
  "conhecimento": "Tipicidade: garantia do administrado e limite à discricionariedade.",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-18",
  "materia": "adm-b",
  "aula": "adm-b-07",
  "topico": "Remuneração, teto, acumulação e estabilidade",
  "subassunto": "avaliação especial de desempenho",
  "dificuldade": 5,
  "raciocinio": "Ver qual avaliação está em jogo.",
  "enunciado": "Cumpridos três anos de efetivo exercício, o servidor nomeado para cargo efetivo adquire estabilidade independentemente de avaliação especial de desempenho, que a Constituição exige apenas como hipótese de perda do cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição prevê duas avaliações diferentes. A avaliação especial de desempenho, por comissão, é condição obrigatória para adquirir a estabilidade. A avaliação periódica, prevista em lei complementar, é que pode levar à perda do cargo.",
  "pegadinha": "O item confunde a avaliação especial com a periódica.",
  "conhecimento": "Avaliação especial de desempenho é condição para a estabilidade (CF, art. 41, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-19",
  "materia": "adm-b",
  "aula": "adm-b-07",
  "topico": "Remuneração, teto, acumulação e estabilidade",
  "subassunto": "disponibilidade",
  "dificuldade": 5,
  "raciocinio": "Conferir o cálculo da remuneração.",
  "enunciado": "Extinto o cargo ou declarada sua desnecessidade, o servidor estável fica em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O servidor estável não perde o vínculo quando o cargo é extinto. Ele fica em disponibilidade, recebendo de forma proporcional ao tempo de serviço, até ser aproveitado em outro cargo compatível.",
  "pegadinha": "Muitos esperam remuneração integral.",
  "conhecimento": "Cargo extinto ou desnecessário: disponibilidade com remuneração proporcional (CF, art. 41, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-20",
  "materia": "adm-b",
  "aula": "adm-b-07",
  "topico": "Remuneração, teto, acumulação e estabilidade",
  "subassunto": "reintegração e ocupante da vaga",
  "dificuldade": 5,
  "raciocinio": "Ver o destino do ocupante estável.",
  "enunciado": "Invalidada por sentença judicial a demissão do servidor estável, ele será reintegrado, e o eventual ocupante da vaga, se estável, será exonerado sem direito a indenização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O eventual ocupante estável não é exonerado. Ele é reconduzido ao cargo de origem, sem indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional.",
  "pegadinha": "O sem direito a indenização está na lei, mas ligado à recondução.",
  "conhecimento": "Ocupante estável da vaga: recondução, aproveitamento ou disponibilidade (CF, art. 41, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-adm-a-15-1-21",
  "materia": "adm-b",
  "aula": "adm-b-07",
  "topico": "Remuneração, teto, acumulação e estabilidade",
  "subassunto": "mais de uma aposentadoria",
  "dificuldade": 5,
  "raciocinio": "Ver se os cargos eram acumuláveis.",
  "enunciado": "É vedada a percepção de mais de uma aposentadoria pelo regime próprio de previdência dos servidores, ressalvadas as decorrentes de cargos acumuláveis na forma da Constituição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regra é uma aposentadoria só no regime próprio. A exceção acompanha a acumulação lícita: quem acumulou cargos permitidos pode receber as aposentadorias correspondentes.",
  "pegadinha": "A vedação parece absoluta.",
  "conhecimento": "Uma aposentadoria no regime próprio, salvo cargos acumuláveis (CF, art. 40, § 6º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-01",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "atribuições específicas",
  "dificuldade": 5,
  "raciocinio": "Ver quem detalha as atribuições.",
  "enunciado": "A Lei 9.654/1998 descreve apenas as atribuições gerais de cada classe da carreira, cabendo a ato conjunto dos Ministros responsáveis pelo planejamento e pela justiça definir as atribuições específicas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei traz só um quadro geral do que cada classe faz. O detalhamento das atribuições específicas fica para ato conjunto dos dois Ministros. Não é ato isolado do Diretor-Geral nem norma interna.",
  "pegadinha": "Muitos imaginam que a própria PRF define tudo por norma interna.",
  "conhecimento": "Atribuições específicas: ato conjunto dos Ministros do planejamento e da justiça (Lei 9.654/1998, art. 2º-A, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-02",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "intercâmbio internacional",
  "dificuldade": 5,
  "raciocinio": "Ver o alcance do intercâmbio em cada classe.",
  "enunciado": "Cabe aos integrantes da Primeira Classe, além do planejamento e da coordenação de atividades administrativas e operacionais, a articulação e o intercâmbio com organizações policiais em âmbito nacional e internacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Primeira Classe faz articulação e intercâmbio só em âmbito nacional. O intercâmbio internacional aparece apenas nas atribuições da Classe Especial, o topo da carreira.",
  "pegadinha": "O início do item é verdadeiro e esconde o erro no fim.",
  "conhecimento": "Intercâmbio nacional: Primeira Classe. Internacional: só Classe Especial (Lei 9.654/1998, art. 2º-A, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-03",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "Classe Especial",
  "dificuldade": 5,
  "raciocinio": "Lembrar que as atribuições são cumulativas.",
  "enunciado": "A coordenação e a direção das atividades de corregedoria, inteligência e ensino figuram entre as atribuições da Classe Especial, cujos integrantes também exercem as atribuições da Primeira Classe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Classe Especial cuida da direção, da supervisão e da avaliação, incluindo corregedoria, inteligência e ensino. As atribuições se somam de baixo para cima, então ela também exerce as da Primeira Classe.",
  "pegadinha": "A soma das atribuições parece estranha para o topo da carreira.",
  "conhecimento": "Classe Especial: direção, corregedoria, inteligência, ensino e intercâmbio internacional, mais as da Primeira Classe.",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-04",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "atribuições cumulativas",
  "dificuldade": 5,
  "raciocinio": "Ver se as atribuições se somam ou se substituem.",
  "enunciado": "Promovido à Segunda Classe, o policial rodoviário federal passa a exercer atividades de execução e controle administrativo e operacional, deixando de exercer as atividades de fiscalização e patrulhamento próprias da Terceira Classe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As atribuições se acumulam. Quem sobe para a Segunda Classe soma a execução e o controle às atividades da Terceira Classe. Não perde a fiscalização nem o patrulhamento.",
  "pegadinha": "A promoção parece trocar a função operacional pela administrativa.",
  "conhecimento": "Cada classe exerce as próprias atribuições e as das classes anteriores (Lei 9.654/1998, art. 2º-A, § 1º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-05",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "enquadramento de 2013",
  "dificuldade": 5,
  "raciocinio": "Contar os anos completos.",
  "enunciado": "O integrante da antiga classe de Agente que, em 1º de janeiro de 2013, contava dois anos e cinco meses nessa classe foi enquadrado no Padrão III da Terceira Classe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O enquadramento seguiu o tempo na classe de Agente. Menos de 1 ano: Padrão I. De 1 a menos de 2 anos: Padrão II. Com 2 anos completos ou mais: Padrão III. Os meses excedentes contam para o próximo desenvolvimento.",
  "pegadinha": "A faixa de tempo confunde Padrão II com Padrão III.",
  "conhecimento": "Dois anos completos ou mais na classe de Agente: Padrão III da Terceira Classe (Lei 9.654/1998, art. 2º-A, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-06",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "remoção antes de três anos",
  "dificuldade": 5,
  "raciocinio": "Lembrar os três caminhos da remoção.",
  "enunciado": "Durante os três anos mínimos de permanência na primeira lotação, a remoção do policial rodoviário federal pode ocorrer apenas por concurso de remoção, vedadas a permuta e a remoção no interesse da administração.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei prevê três caminhos para a remoção: concurso de remoção, permuta ou interesse da administração. A permanência de três anos é preferencial, e não absoluta.",
  "pegadinha": "O item corta duas das três hipóteses legais.",
  "conhecimento": "Remoção: concurso de remoção, permuta ou interesse da administração (Lei 9.654/1998, art. 3º, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-07",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Lei da carreira (Lei 9.654/1998)",
  "subassunto": "fases do concurso",
  "dificuldade": 5,
  "raciocinio": "Ver em qual fase está cada etapa.",
  "enunciado": "O exame psicotécnico do concurso para policial rodoviário federal integra a primeira fase, ao lado das provas e títulos, e o curso de formação, que constitui a segunda fase, também tem caráter classificatório.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O concurso tem duas fases, ambas eliminatórias e classificatórias. A primeira reúne psicotécnico, provas e títulos. A segunda é o curso de formação.",
  "pegadinha": "Muitos põem o psicotécnico junto do curso de formação.",
  "conhecimento": "Duas fases eliminatórias e classificatórias; psicotécnico na primeira (Lei 9.654/1998, art. 3º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-08",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "dificuldade de fixação",
  "dificuldade": 5,
  "raciocinio": "Lembrar os dois critérios em vigor.",
  "enunciado": "Município em que haja dificuldade de fixação de efetivo pode ser definido como localidade estratégica para fins da Lei 12.855/2013, ainda que não esteja situado em região de fronteira.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei tem dois critérios em vigor para as localidades estratégicas: Município em região de fronteira e Município com dificuldade de fixação de efetivo. Os dois são independentes. A definição é feita por ato do Poder Executivo.",
  "pegadinha": "O nome indenização de fronteira faz pensar que só a fronteira conta.",
  "conhecimento": "Critérios em vigor: região de fronteira ou dificuldade de fixação de efetivo (Lei 12.855/2013, art. 1º, § 2º, I e IV).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-09",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "critério vetado",
  "dificuldade": 5,
  "raciocinio": "Separar os critérios em vigor dos vetados.",
  "enunciado": "Por expressa previsão da Lei 12.855/2013, a existência de aeroporto com movimento internacional de passageiros é critério para que o Município seja considerado localidade estratégica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O inciso que tratava de postos, portos ou aeroportos com movimento internacional foi vetado. Também foi vetado o que tratava de unidades de comando de postos de fronteira. Valem só a fronteira e a dificuldade de fixação de efetivo.",
  "pegadinha": "O critério parece lógico para combater delitos que cruzam a fronteira.",
  "conhecimento": "Incisos II e III do art. 1º, § 2º, da Lei 12.855/2013 foram vetados.",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-10",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "férias",
  "dificuldade": 5,
  "raciocinio": "Separar efetivo exercício de efetivo trabalho.",
  "enunciado": "Embora as férias sejam consideradas efetivo exercício, a indenização de fronteira não é devida ao servidor durante esse período, por falta de trabalho efetivo na localidade estratégica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A indenização é paga por dia de efetivo trabalho na localidade. Nas férias, o servidor não trabalha, então não recebe. A Turma Nacional de Uniformização firmou esse entendimento.",
  "pegadinha": "Efetivo exercício parece garantir todas as vantagens.",
  "conhecimento": "Indenização de fronteira exige dia efetivamente trabalhado (Lei 12.855/2013, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-11",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "serviço do júri",
  "dificuldade": 5,
  "raciocinio": "Ver se houve trabalho efetivo no dia.",
  "enunciado": "O policial rodoviário federal lotado em localidade estratégica que se ausenta para servir como jurado não perde a indenização de fronteira desse dia, por se tratar de serviço obrigatório por lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei afasta o pagamento nos afastamentos do art. 102, II a XI, da Lei 8.112. Entre eles está o júri e outros serviços obrigatórios por lei. Sem trabalho na localidade, não há indenização.",
  "pegadinha": "Ser obrigação legal parece proteger a verba.",
  "conhecimento": "Júri e serviços obrigatórios não geram indenização de fronteira (Lei 12.855/2013, art. 2º, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-12",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "exercício na localidade",
  "dificuldade": 5,
  "raciocinio": "Ver onde fica a unidade de trabalho.",
  "enunciado": "A indenização de fronteira destina-se ao servidor em exercício em unidade situada em localidade estratégica, e não ao que apenas reside nesse Município e trabalha em unidade situada em Município não enquadrado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O que importa é o local de exercício, ou seja, onde fica a unidade em que o servidor trabalha. Morar em localidade estratégica não basta.",
  "pegadinha": "A residência na região parece suficiente.",
  "conhecimento": "Requisito: exercício em unidade situada em localidade estratégica (Lei 12.855/2013, art. 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-13",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "servidor sem vínculo efetivo",
  "dificuldade": 5,
  "raciocinio": "Ver se o cargo é efetivo.",
  "enunciado": "Ocupante de cargo em comissão sem vínculo efetivo com a Administração, regido pela Lei 8.112, faz jus à indenização de fronteira se estiver em exercício em posto da PRF situado em localidade estratégica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei alcança apenas servidores ocupantes de cargos efetivos das carreiras e planos que ela lista. O comissionado sem vínculo não está incluído, ainda que trabalhe no posto.",
  "pegadinha": "Estar regido pela Lei 8.112 parece suficiente.",
  "conhecimento": "Indenização de fronteira: só servidores efetivos das carreiras e planos listados (Lei 12.855/2013, art. 1º, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-14",
  "materia": "carreira",
  "aula": "carreira-01",
  "topico": "Indenização de fronteira (Lei 12.855/2013)",
  "subassunto": "repouso semanal",
  "dificuldade": 5,
  "raciocinio": "Perguntar se houve trabalho no dia.",
  "enunciado": "Por ter natureza indenizatória, a indenização de fronteira é paga também nos dias de repouso semanal remunerado do servidor lotado em localidade estratégica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A verba é devida por dia de efetivo trabalho na localidade. No repouso semanal não há trabalho, então não há pagamento. A natureza indenizatória não muda isso.",
  "pegadinha": "O repouso remunerado parece levar junto todas as verbas.",
  "conhecimento": "Indenização de fronteira: só por dia de efetivo trabalho (Lei 12.855/2013, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-15",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "princípios",
  "dificuldade": 5,
  "raciocinio": "Lembrar a lista de princípios da lei.",
  "enunciado": "O ato que define as condições e os critérios da indenização da Lei 13.712/2018 deve observar, entre outros princípios, a transitoriedade, a excepcionalidade e a supremacia do interesse público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei lista seis princípios para o ato do Ministro: voluntariedade, excepcionalidade, impessoalidade, transitoriedade, eficiência e supremacia do interesse público. Eles mostram que a verba não é permanente.",
  "pegadinha": "A supremacia do interesse público parece contrariar a voluntariedade.",
  "conhecimento": "Seis princípios: voluntariedade, excepcionalidade, impessoalidade, transitoriedade, eficiência e supremacia do interesse público (art. 2º, I).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-16",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "quem regulamenta",
  "dificuldade": 5,
  "raciocinio": "Ver a autoridade indicada pela lei.",
  "enunciado": "As condições e os critérios para o pagamento da indenização da Lei 13.712/2018 são fixados por decreto do Presidente da República, observados os princípios enumerados na lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei entrega essa tarefa a ato do Ministro de Estado responsável pela segurança pública. Hoje é o Ministro da Justiça e Segurança Pública. Não é decreto presidencial.",
  "pegadinha": "Decreto parece o caminho natural para regulamentar lei.",
  "conhecimento": "Condições e critérios: ato do Ministro de Estado (Lei 13.712/2018, art. 2º, I).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-17",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "incorporação",
  "dificuldade": 5,
  "raciocinio": "Lembrar a natureza temporária da indenização.",
  "enunciado": "Ainda que recebida de forma reiterada por vários anos, a indenização da Lei 13.712/2018 não se incorpora ao subsídio do policial rodoviário federal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A verba é temporária e emergencial. Por isso, a lei proíbe a incorporação ao subsídio, por mais que seja paga com frequência.",
  "pegadinha": "A habitualidade costuma gerar direito em outras verbas.",
  "conhecimento": "Indenização da Lei 13.712/2018 não se incorpora ao subsídio (art. 4º, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-18",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "limite de turnos",
  "dificuldade": 5,
  "raciocinio": "Separar o que está na lei do que está no regulamento.",
  "enunciado": "A Lei 13.712/2018 fixa limite máximo mensal de turnos indenizáveis por servidor, a fim de preservar parte do repouso remunerado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei não traz limite numérico de turnos ou de horas por mês. Esse controle fica para os atos que a regulamentam.",
  "pegadinha": "Parece natural que a lei limite o trabalho na folga.",
  "conhecimento": "A lei não fixa limite mensal de turnos; isso fica para a regulamentação.",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-19",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "reajuste do valor",
  "dificuldade": 5,
  "raciocinio": "Lembrar o veto.",
  "enunciado": "A Lei 13.712/2018 autoriza o Poder Executivo a atualizar anualmente, por decreto, os valores de R$ 420,00 e R$ 900,00 fixados para os turnos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O dispositivo que permitia atualizar os valores por decreto foi vetado. Os valores do anexo continuam R$ 420,00 para 6 horas e R$ 900,00 para 12 horas.",
  "pegadinha": "Os valores certos no item dão aparência de verdade.",
  "conhecimento": "Reajuste por decreto: vetado (Lei 13.712/2018, art. 4º, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-20",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "operações planejadas",
  "dificuldade": 5,
  "raciocinio": "Ver se a ação é relevante, complexa ou emergencial.",
  "enunciado": "Não só demandas emergenciais imprevistas, mas também operações previstas nos calendários nacional e regional podem justificar a indenização da Lei 13.712/2018, desde que relevantes ou complexas e exijam grande mobilização.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei fala em ações relevantes, complexas ou emergenciais que exijam grande mobilização. O ato do Ministro considera os calendários nacional e regional de operações e as demandas emergenciais.",
  "pegadinha": "O caráter emergencial parece excluir operações planejadas.",
  "conhecimento": "Ações relevantes, complexas ou emergenciais com grande mobilização (arts. 1º e 2º, II).",
  "origem": "inedita"
 },
 {
  "id": "mn-carreira-01-1-21",
  "materia": "carreira",
  "aula": "carreira-02",
  "topico": "Trabalho voluntário em folga (Lei 13.712/2018)",
  "subassunto": "quem recebe",
  "dificuldade": 5,
  "raciocinio": "Ver qual cargo a lei menciona.",
  "enunciado": "A indenização da Lei 13.712/2018 é devida a todos os servidores em exercício na PRF, inclusive aos do plano especial de cargos, que voluntariamente trabalhem em parte do repouso remunerado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei se dirige apenas aos ocupantes do cargo de policial rodoviário federal. Os servidores administrativos do plano especial de cargos não estão incluídos.",
  "pegadinha": "A indenização de fronteira alcança o plano especial, o que confunde.",
  "conhecimento": "Destinatários: só os ocupantes do cargo de policial rodoviário federal (Lei 13.712/2018, art. 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-01",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "decreto autônomo",
  "dificuldade": 5,
  "raciocinio": "Ver se o decreto se apoia na lei ou na Constituição.",
  "enunciado": "O decreto autônomo, editado pelo Presidente da República com fundamento direto na Constituição, é ato normativo primário e, por isso, pode ser objeto de controle concentrado de constitucionalidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O decreto autônomo retira validade da própria Constituição, sem lei no meio. Por isso é norma primária. Sendo assim, pode ser atacado diretamente por ação de controle concentrado.",
  "pegadinha": "Todo decreto parece norma secundária.",
  "conhecimento": "Decreto autônomo: norma primária, sujeita a controle concentrado (CF, art. 84, VI).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-02",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "leis dos entes",
  "dificuldade": 5,
  "raciocinio": "Perguntar de quem é a competência.",
  "enunciado": "Em caso de conflito entre lei municipal e lei estadual sobre a mesma matéria, prevalece a lei estadual, porque ocupa posição hierárquica superior à da lei municipal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Não há hierarquia entre leis federais, estaduais e municipais. O conflito se resolve pela repartição de competências feita pela Constituição. Vale a lei do ente que tem competência para a matéria.",
  "pegadinha": "A ideia de pirâmide faz pensar em hierarquia entre os entes.",
  "conhecimento": "Leis dos entes federados: sem hierarquia; o critério é a competência.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-03",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "normas originárias",
  "dificuldade": 5,
  "raciocinio": "Ver se a norma é originária ou fruto de emenda.",
  "enunciado": "O STF admite declarar a inconstitucionalidade de norma constitucional originária que contrarie princípio considerado superior no próprio texto constitucional, como uma cláusula pétrea.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF rejeita a tese de normas constitucionais originárias inconstitucionais. Todas as normas feitas pelo poder originário têm o mesmo nível. Não existe hierarquia entre elas.",
  "pegadinha": "A tese existe na doutrina estrangeira e parece sofisticada.",
  "conhecimento": "Norma constitucional originária não se sujeita a controle de constitucionalidade (STF, ADI 815).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-04",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "emendas constitucionais",
  "dificuldade": 5,
  "raciocinio": "Ver a origem da norma.",
  "enunciado": "Uma vez promulgadas, as emendas constitucionais situam-se no mesmo patamar hierárquico das normas constitucionais originárias, embora, ao contrário destas, possam ser declaradas inconstitucionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A emenda vira norma constitucional e fica no topo da pirâmide. Mas ela nasce do poder derivado, que tem limites. Se violar esses limites, pode ser declarada inconstitucional.",
  "pegadinha": "Mesmo patamar parece significar mesma imunidade ao controle.",
  "conhecimento": "Emenda: status constitucional, mas sujeita a controle por ser fruto do poder derivado.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-05",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "tratado comum",
  "dificuldade": 5,
  "raciocinio": "Ver o tema do tratado.",
  "enunciado": "Tratado internacional que não versa sobre direitos humanos, uma vez incorporado ao ordenamento interno, ocupa posição supralegal, acima das leis ordinárias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A posição supralegal é dos tratados de direitos humanos aprovados pelo rito comum. O tratado que trata de outros temas entra com status de lei ordinária.",
  "pegadinha": "O item aplica ao tratado comum a regra dos tratados de direitos humanos.",
  "conhecimento": "Tratado comum: status de lei ordinária. Tratado de direitos humanos pelo rito comum: supralegal.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-06",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "bloco de constitucionalidade",
  "dificuldade": 5,
  "raciocinio": "Lembrar o efeito do rito qualificado.",
  "enunciado": "Tratado de direitos humanos aprovado pelo rito do art. 5º, § 3º, da Constituição integra o bloco de constitucionalidade e pode servir de parâmetro para o controle de constitucionalidade das leis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Aprovado em dois turnos, por três quintos, nas duas Casas, o tratado de direitos humanos equivale a emenda. Assim, passa a valer como norma constitucional e serve de parâmetro para o controle.",
  "pegadinha": "Muitos acham que só o texto da Constituição serve de parâmetro.",
  "conhecimento": "Tratado de direitos humanos pelo rito qualificado: equivale a emenda e serve de parâmetro.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-07",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "decreto regulamentar",
  "dificuldade": 5,
  "raciocinio": "Ver em que norma o decreto se apoia.",
  "enunciado": "Decreto meramente regulamentar que extrapola a lei não se sujeita, em regra, a ação direta de inconstitucionalidade, pois o vício configura crise de legalidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O decreto regulamentar se apoia na lei. Se ele vai além da lei, o problema imediato é de ilegalidade. Só de forma indireta haveria ofensa à Constituição, e isso não abre a ação direta.",
  "pegadinha": "Todo ato que viola a ordem jurídica parece atacável por ação direta.",
  "conhecimento": "Decreto regulamentar que excede a lei: ilegalidade, não inconstitucionalidade direta.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-08",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "lei delegada",
  "dificuldade": 5,
  "raciocinio": "Lembrar a lista do art. 59.",
  "enunciado": "Por ser elaborada pelo Presidente da República com base em delegação do Congresso Nacional, a lei delegada ocupa posição hierárquica inferior à da lei ordinária.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lei delegada é espécie normativa primária, prevista no art. 59 da Constituição. Ela tem o mesmo nível da lei ordinária e pode revogá-la ou ser revogada por ela.",
  "pegadinha": "A delegação parece criar subordinação.",
  "conhecimento": "Lei delegada: mesmo nível da lei ordinária (CF, art. 59, IV).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-09",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "rito qualificado",
  "dificuldade": 5,
  "raciocinio": "Ver a palavra equivalentes no texto constitucional.",
  "enunciado": "Aprovado pelo rito qualificado do art. 5º, § 3º, o tratado de direitos humanos adquire status supraconstitucional e passa a prevalecer sobre as normas constitucionais originárias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O tratado aprovado pelo rito qualificado equivale a emenda constitucional. Ele fica no mesmo patamar da Constituição, e não acima dela.",
  "pegadinha": "A força especial do tratado parece colocá-lo acima de tudo.",
  "conhecimento": "Tratado pelo rito do art. 5º, § 3º: equivalente a emenda, não supraconstitucional.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-10",
  "materia": "con",
  "aula": "con-01",
  "topico": "Hierarquia das normas e teoria da Constituição",
  "subassunto": "normas secundárias",
  "dificuldade": 5,
  "raciocinio": "Perguntar de onde a norma tira validade.",
  "enunciado": "Os decretos regulamentares e as portarias retiram seu fundamento de validade da lei que regulamentam, e não diretamente da Constituição, razão pela qual são classificados como normas secundárias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na pirâmide, as normas secundárias dependem de uma lei anterior. Elas existem para executar ou detalhar a lei. A Constituição só as alcança de forma indireta.",
  "pegadinha": "A Constituição parece ser a fonte direta de todo ato.",
  "conhecimento": "Normas secundárias: fundamento de validade na lei.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-11",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "pluralismo político",
  "dificuldade": 5,
  "raciocinio": "Ver o alcance da palavra político.",
  "enunciado": "O pluralismo político, fundamento da República, não se restringe à pluralidade de partidos, abrangendo também a diversidade de ideias, crenças e convicções na sociedade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O fundamento do art. 1º, V, é o pluralismo político, mais amplo que o pluripartidarismo. Ele protege a convivência de opiniões e grupos diferentes na sociedade.",
  "pegadinha": "Pluralismo político é confundido com pluralismo partidário.",
  "conhecimento": "Pluralismo político: diversidade de ideias e grupos, não só de partidos (CF, art. 1º, V).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-12",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "racismo e terrorismo",
  "dificuldade": 5,
  "raciocinio": "Ver em qual artigo o tema aparece.",
  "enunciado": "O repúdio ao terrorismo e ao racismo foi inserido pelo constituinte entre os princípios que regem a República nas suas relações internacionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O repúdio ao terrorismo e ao racismo está no art. 4º, VIII. Não é objetivo fundamental do art. 3º nem fundamento do art. 1º. A Constituição também trata o racismo como crime inafiançável e imprescritível em outro artigo.",
  "pegadinha": "A gravidade do tema faz pensar em objetivo fundamental.",
  "conhecimento": "Repúdio ao terrorismo e ao racismo: princípio das relações internacionais (CF, art. 4º, VIII).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-13",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "secessão",
  "dificuldade": 5,
  "raciocinio": "Ver o sentido de indissolúvel.",
  "enunciado": "A união indissolúvel dos Estados, dos Municípios e do ente distrital, prevista no art. 1º da Constituição, afasta o direito de secessão dos entes federados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Indissolúvel quer dizer que o vínculo não se desfaz. Nenhum ente pode se separar da Federação por decisão própria. A autonomia dos entes não inclui o direito de sair.",
  "pegadinha": "A autonomia dos entes parece incluir a escolha de sair.",
  "conhecimento": "Federação indissolúvel: não há direito de secessão (CF, art. 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-14",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "Poderes da União",
  "dificuldade": 5,
  "raciocinio": "Lembrar a lista do art. 2º.",
  "enunciado": "São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo, o Judiciário e o Ministério Público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 2º lista só três Poderes: Legislativo, Executivo e Judiciário. O Ministério Público é instituição permanente e essencial à função jurisdicional, com autonomia, mas não é um Poder.",
  "pegadinha": "A autonomia do Ministério Público sugere um quarto Poder.",
  "conhecimento": "Poderes da União: Legislativo, Executivo e Judiciário (CF, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-15",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "dignidade da pessoa humana",
  "dificuldade": 5,
  "raciocinio": "Separar fundamentos do art. 1º e objetivos do art. 3º.",
  "enunciado": "A dignidade da pessoa humana consta do art. 3º da Constituição como objetivo fundamental da República, a ser alcançado de forma progressiva pelos poderes públicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A dignidade da pessoa humana é fundamento da República, no art. 1º, III. O art. 3º traz objetivos, como erradicar a pobreza e reduzir as desigualdades.",
  "pegadinha": "Os objetivos e os fundamentos são facilmente trocados.",
  "conhecimento": "Dignidade da pessoa humana: fundamento (CF, art. 1º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-16",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "exercício do poder",
  "dificuldade": 5,
  "raciocinio": "Lembrar as duas formas de exercício.",
  "enunciado": "Segundo a Constituição, todo o poder emana do povo, que o exerce exclusivamente por meio de representantes eleitos, em respeito ao princípio democrático.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O parágrafo único do art. 1º diz que o poder é exercido por representantes eleitos ou diretamente, nos termos da Constituição. É a democracia semidireta, com plebiscito, referendo e iniciativa popular.",
  "pegadinha": "O exclusivamente apaga a participação direta.",
  "conhecimento": "Poder exercido por representantes eleitos ou diretamente (CF, art. 1º, parágrafo único).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-17",
  "materia": "con",
  "aula": "con-01",
  "topico": "Princípios fundamentais da República",
  "subassunto": "fundamentos × objetivos",
  "dificuldade": 5,
  "raciocinio": "Conferir cada parte na lista certa.",
  "enunciado": "A cidadania e os valores sociais do trabalho e da livre iniciativa são fundamentos da República, ao passo que garantir o desenvolvimento nacional é um de seus objetivos fundamentais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A cidadania e os valores sociais do trabalho e da livre iniciativa estão no art. 1º, entre os fundamentos. Garantir o desenvolvimento nacional está no art. 3º, entre os objetivos.",
  "pegadinha": "A mistura de listas faz suspeitar de erro.",
  "conhecimento": "Fundamentos: art. 1º. Objetivos: art. 3º, como garantir o desenvolvimento nacional.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-18",
  "materia": "con",
  "aula": "con-01",
  "topico": "Poder constituinte",
  "subassunto": "iniciativa das Assembleias",
  "dificuldade": 5,
  "raciocinio": "Conferir o quórum de cada Assembleia.",
  "enunciado": "A Constituição pode ser emendada mediante proposta de mais da metade das Assembleias Legislativas das unidades da Federação, manifestando-se cada uma delas pela maioria absoluta de seus membros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Mais da metade das Assembleias pode propor emenda. Mas cada uma se manifesta pela maioria relativa dos seus membros, e não pela maioria absoluta.",
  "pegadinha": "O erro está só no quórum interno de cada Assembleia.",
  "conhecimento": "Iniciativa das Assembleias: mais da metade delas, cada uma por maioria relativa (CF, art. 60, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-19",
  "materia": "con",
  "aula": "con-01",
  "topico": "Poder constituinte",
  "subassunto": "limite circunstancial",
  "dificuldade": 5,
  "raciocinio": "Ver se a medida está em vigor.",
  "enunciado": "Decretado estado de defesa restrito a locais determinados, fica vedada a promulgação de emenda constitucional enquanto vigorar a medida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Constituição não pode ser emendada na vigência de intervenção federal, estado de defesa ou estado de sítio. A regra vale mesmo quando a medida atinge só uma parte do território.",
  "pegadinha": "A abrangência local parece afastar o limite.",
  "conhecimento": "Sem emenda na vigência de intervenção federal, estado de defesa ou estado de sítio (CF, art. 60, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-20",
  "materia": "con",
  "aula": "con-01",
  "topico": "Poder constituinte",
  "subassunto": "irrepetibilidade",
  "dificuldade": 5,
  "raciocinio": "Ver se é emenda ou projeto de lei.",
  "enunciado": "A matéria de proposta de emenda constitucional rejeitada pode ser objeto de nova proposta na mesma sessão legislativa, desde que apresentada pela maioria absoluta dos membros de qualquer das Casas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para emenda, a vedação é absoluta: a matéria rejeitada ou prejudicada não volta na mesma sessão legislativa. A exceção da maioria absoluta existe para projeto de lei, e não para emenda.",
  "pegadinha": "O item empresta à emenda a exceção dos projetos de lei.",
  "conhecimento": "PEC rejeitada: não volta na mesma sessão legislativa, sem exceção (CF, art. 60, § 5º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-21",
  "materia": "con",
  "aula": "con-01",
  "topico": "Poder constituinte",
  "subassunto": "forma republicana",
  "dificuldade": 5,
  "raciocinio": "Conferir a lista do art. 60, § 4º.",
  "enunciado": "A forma republicana de governo não figura expressamente entre as cláusulas pétreas, diferentemente da forma federativa de Estado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 60, § 4º, protege a forma federativa, o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos e garantias individuais. A república não está escrita nessa lista.",
  "pegadinha": "A república parece tão básica quanto a Federação.",
  "conhecimento": "Cláusulas pétreas expressas não incluem a forma republicana (CF, art. 60, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-22",
  "materia": "con",
  "aula": "con-01",
  "topico": "Poder constituinte",
  "subassunto": "núcleo essencial",
  "dificuldade": 5,
  "raciocinio": "Ver a expressão tendente a abolir.",
  "enunciado": "As cláusulas pétreas impedem qualquer emenda que modifique a disciplina dos institutos por elas protegidos, ainda que preservado o seu núcleo essencial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição veda proposta tendente a abolir as cláusulas pétreas. Para o STF, a emenda pode alterar a disciplina do instituto, desde que não atinja seu núcleo essencial.",
  "pegadinha": "Pétrea parece significar intocável.",
  "conhecimento": "Cláusula pétrea veda abolir ou esvaziar o núcleo essencial, não toda alteração (CF, art. 60, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-23",
  "materia": "con",
  "aula": "con-01",
  "topico": "Aplicabilidade das normas constitucionais",
  "subassunto": "formas de conter",
  "dificuldade": 5,
  "raciocinio": "Lembrar as três formas de conter.",
  "enunciado": "A restrição de norma de eficácia contida pode decorrer não só de lei, mas também de outras normas da própria Constituição e de conceitos jurídicos como ordem pública e segurança nacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A norma de eficácia contida produz efeitos plenos, mas pode ser reduzida. A redução pode vir de lei, da própria Constituição, como no estado de sítio, ou de conceitos jurídicos indeterminados.",
  "pegadinha": "Muitos acham que só a lei pode conter a norma.",
  "conhecimento": "Contenção: lei, outra norma constitucional ou conceito jurídico indeterminado.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-24",
  "materia": "con",
  "aula": "con-01",
  "topico": "Aplicabilidade das normas constitucionais",
  "subassunto": "eficácia exaurida",
  "dificuldade": 5,
  "raciocinio": "Ver se a norma já cumpriu sua função.",
  "enunciado": "A norma de eficácia exaurida, como a que previu a revisão constitucional no ADCT, conserva aptidão para produzir efeitos e pode ser novamente aplicada por decisão do Congresso Nacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A norma de eficácia exaurida já cumpriu seu papel e não produz mais efeitos. A revisão do ADCT foi feita uma só vez, em 1993, e não pode ser repetida.",
  "pegadinha": "A norma continua no texto, o que sugere que ainda vale.",
  "conhecimento": "Eficácia exaurida: norma que já esgotou seus efeitos.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-01-1-25",
  "materia": "con",
  "aula": "con-01",
  "topico": "Aplicabilidade das normas constitucionais",
  "subassunto": "limitada institutiva",
  "dificuldade": 5,
  "raciocinio": "Ver se a norma usa termo de dever ou de permissão.",
  "enunciado": "A norma de eficácia limitada de princípio institutivo pode ser impositiva, quando obriga o legislador a editar a lei, ou facultativa, quando apenas lhe permite fazê-lo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As normas institutivas preveem a criação ou a organização de órgãos e entidades. Algumas impõem ao legislador o dever de agir. Outras só autorizam, deixando a decisão a ele.",
  "pegadinha": "Norma que depende de lei parece sempre obrigar o legislador.",
  "conhecimento": "Limitada institutiva: impositiva ou facultativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-01",
  "materia": "con",
  "aula": "con-02",
  "topico": "Teoria e gerações dos direitos fundamentais",
  "subassunto": "gerações × dimensões",
  "dificuldade": 5,
  "raciocinio": "Pensar na ideia de substituição contida em geração.",
  "enunciado": "Parte da doutrina prefere o termo dimensões ao termo gerações porque os direitos reconhecidos em cada nova etapa histórica não substituem os anteriores, mas se somam a eles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A palavra geração pode dar a ideia de que uma etapa substitui a outra. Isso não acontece com os direitos fundamentais: os novos se juntam aos antigos. Por isso muitos autores falam em dimensões.",
  "pegadinha": "Os dois termos parecem sinônimos sem nenhuma diferença.",
  "conhecimento": "Dimensões: os direitos se acumulam ao longo da história.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-02",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "CPI municipal",
  "dificuldade": 5,
  "raciocinio": "Ver de qual ente é a CPI.",
  "enunciado": "Comissão parlamentar de inquérito instaurada por câmara municipal pode determinar a quebra do sigilo bancário de investigado, por ter poderes de investigação próprios das autoridades judiciais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "CPI federal ou estadual pode quebrar sigilo bancário. A CPI municipal não pode, porque o Município não tem Poder Judiciário. Os poderes das CPIs são espelhados nos do juiz.",
  "pegadinha": "A regra das CPIs federais e estaduais parece valer para todas.",
  "conhecimento": "CPI municipal não quebra sigilo bancário.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-03",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "TCU e recursos públicos",
  "dificuldade": 5,
  "raciocinio": "Ver de onde vem o dinheiro da operação.",
  "enunciado": "Embora não possa decretar a quebra de sigilo bancário, o TCU pode requisitar informações sobre operações de crédito realizadas com recursos públicos por instituição financeira pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O TCU não quebra sigilo bancário. Mas operações feitas com dinheiro público não têm esse sigilo, porque seguem a publicidade e a moralidade. Assim, o TCU pode exigir esses dados.",
  "pegadinha": "A primeira parte faz pensar que todo acesso é vedado.",
  "conhecimento": "TCU não quebra sigilo, mas acessa operações com recursos públicos.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-04",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "autoridade fiscal",
  "dificuldade": 5,
  "raciocinio": "Ver se já havia procedimento aberto.",
  "enunciado": "O STF admite que a autoridade fiscal requisite dados bancários do contribuinte sem ordem judicial mesmo antes da instauração de processo administrativo ou de procedimento fiscal, bastando a suspeita de sonegação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O fisco pode obter os dados sem juiz, mas só com processo administrativo instaurado ou procedimento fiscal em curso. Os dados devem ser indispensáveis. Eles passam do sigilo bancário para o sigilo fiscal.",
  "pegadinha": "O início do item é verdadeiro e o erro fica no momento exigido.",
  "conhecimento": "Fisco: dados bancários sem juiz, com processo ou procedimento fiscal já aberto (LC 105/2001).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-05",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "dados cadastrais",
  "dificuldade": 5,
  "raciocinio": "Ver cada dado da lista.",
  "enunciado": "A polícia e o Ministério Público podem obter, sem ordem judicial, dados cadastrais do investigado, como qualificação pessoal, filiação, endereço e registros das ligações telefônicas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sem ordem judicial, polícia e Ministério Público acessam só qualificação pessoal, filiação e endereço. Os registros de ligações já são quebra de sigilo telefônico e exigem juiz ou CPI.",
  "pegadinha": "Os três primeiros dados estão certos, o que esconde o último.",
  "conhecimento": "Sem ordem judicial: só qualificação pessoal, filiação e endereço (STF, ADI 4906).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-06",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "registros × interceptação",
  "dificuldade": 5,
  "raciocinio": "Separar registro de ligação e conteúdo da conversa.",
  "enunciado": "CPI federal pode determinar a quebra do sigilo dos registros telefônicos do investigado, mas não pode decretar a interceptação de suas conversas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A quebra dos registros mostra só quem ligou, quando e por quanto tempo. A CPI pode fazer isso. A interceptação mostra o conteúdo das conversas e fica reservada ao juiz.",
  "pegadinha": "Os poderes de autoridade judicial parecem incluir a interceptação.",
  "conhecimento": "Interceptação: só juiz. Quebra de registros: juiz ou CPI.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-07",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "celular no flagrante",
  "dificuldade": 5,
  "raciocinio": "Separar apreender o aparelho de ver seu conteúdo.",
  "enunciado": "Na prisão em flagrante, o policial pode acessar, sem ordem judicial, as mensagens de aplicativo armazenadas no celular do preso, por se tratar de aparelho apreendido no local do crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O acesso às mensagens do celular apreendido em flagrante depende de ordem judicial. Sem ela, a prova é ilícita. Só a apreensão do aparelho dispensa a ordem.",
  "pegadinha": "A legalidade da apreensão parece autorizar a leitura das mensagens.",
  "conhecimento": "Mensagens do celular apreendido em flagrante: exigem ordem judicial.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-08",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "gravação pela vítima",
  "dificuldade": 5,
  "raciocinio": "Ver quem gravou a conversa.",
  "enunciado": "A vítima de chantagem que grava, sem ordem judicial e sem o conhecimento do autor, a conversa telefônica em que é ameaçada produz prova lícita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na gravação, um dos interlocutores registra a própria conversa. Não é interceptação, que é feita por terceiro. A gravação feita pela vítima para se defender é prova válida.",
  "pegadinha": "A falta de ordem judicial sugere prova ilícita.",
  "conhecimento": "Gravação por um dos interlocutores, em defesa própria, é prova lícita.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-09",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "crime punido com detenção",
  "dificuldade": 5,
  "raciocinio": "Conferir a pena do crime.",
  "enunciado": "Admite-se interceptação telefônica para investigar crime punido apenas com detenção, desde que a prova não possa ser obtida por outros meios disponíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei 9.296/1996 exige, ao mesmo tempo, indícios razoáveis de autoria, impossibilidade de outro meio de prova e crime punido com reclusão. Crime só com detenção não autoriza a medida.",
  "pegadinha": "Cumprir um dos requisitos parece bastar.",
  "conhecimento": "Interceptação: só para crime punido com reclusão (Lei 9.296/1996, art. 2º).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-10",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "encontro fortuito",
  "dificuldade": 5,
  "raciocinio": "Ver se a interceptação era legal desde o início.",
  "enunciado": "A prova de crime punido com detenção, descoberta por acaso em interceptação regularmente autorizada para apurar crime conexo punido com reclusão, é válida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "É o encontro fortuito de provas, também chamado de crime achado. A interceptação foi legal desde o início. O crime descoberto por acaso pode ser provado, mesmo com pena de detenção, se for conexo.",
  "pegadinha": "A regra da reclusão parece impedir o uso da prova.",
  "conhecimento": "Encontro fortuito em interceptação legal: prova válida, mesmo de crime com detenção, se conexo.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-11",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "renovações sucessivas",
  "dificuldade": 5,
  "raciocinio": "Lembrar a posição do STF sobre renovações.",
  "enunciado": "A interceptação telefônica não pode ultrapassar trinta dias no total, pois a Lei 9.296/1996 admite a renovação do prazo de quinze dias uma única vez.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF admite renovações sucessivas do prazo de quinze dias. Cada renovação precisa de decisão motivada com fatos concretos do caso. Decisões genéricas e padronizadas são ilegais.",
  "pegadinha": "A expressão renovável por igual período sugere uma vez só.",
  "conhecimento": "Renovações sucessivas são válidas se cada uma for motivada (STF, Tema 661).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-12",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "remuneração de servidor",
  "dificuldade": 5,
  "raciocinio": "Ver se o dado tem ligação com a função pública.",
  "enunciado": "É legítima a publicação, pela Administração, do nome de seus servidores e do valor da respectiva remuneração, sem ofensa à intimidade ou à vida privada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o STF, a remuneração do servidor é informação de interesse público. A publicidade e a transparência prevalecem nesse ponto. A intimidade continua protegendo fatos pessoais e familiares.",
  "pegadinha": "O salário parece dado íntimo da pessoa.",
  "conhecimento": "Nome e remuneração de servidor podem ser divulgados (STF, Tema 483).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-13",
  "materia": "con",
  "aula": "con-03",
  "topico": "Sigilo, intimidade e informação",
  "subassunto": "biografias",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o controle é posterior.",
  "enunciado": "A publicação de biografia não autorizada depende do consentimento da pessoa biografada ou, se ela já tiver falecido, de seus familiares, sob pena de violação à intimidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF afastou a exigência de autorização para biografias. Prevaleceu a liberdade de expressão. Se houver abuso contra honra, imagem ou intimidade, cabe indenização depois.",
  "pegadinha": "A proteção da intimidade parece exigir o consentimento.",
  "conhecimento": "Biografia não exige autorização; abusos geram indenização (STF, ADI 4815).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-14",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "reforma agrária",
  "dificuldade": 5,
  "raciocinio": "Separar a terra das benfeitorias.",
  "enunciado": "Na desapropriação para reforma agrária, a terra nua é paga em títulos da dívida agrária resgatáveis em até vinte anos, a partir do segundo ano de emissão, e as benfeitorias úteis e necessárias, em dinheiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na reforma agrária, a regra da indenização em dinheiro tem exceção. A terra é paga em títulos da dívida agrária. Mas as benfeitorias úteis e necessárias são pagas em dinheiro.",
  "pegadinha": "A mistura de títulos e dinheiro parece erro.",
  "conhecimento": "Reforma agrária: terra em títulos; benfeitorias úteis e necessárias em dinheiro (CF, art. 184).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-15",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "imóvel urbano sem função social",
  "dificuldade": 5,
  "raciocinio": "Ver o tipo de imóvel e o ente competente.",
  "enunciado": "A desapropriação de imóvel urbano não edificado, subutilizado ou não utilizado, como sanção pelo descumprimento da função social, é de competência do Município e paga em títulos da dívida pública com emissão aprovada pelo Senado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O imóvel urbano que não cumpre a função social pode ser desapropriado pelo Município como última sanção. A indenização não é em dinheiro: é em títulos da dívida pública, aprovados pelo Senado.",
  "pegadinha": "A aprovação do Senado parece estranha em medida municipal.",
  "conhecimento": "Desapropriação-sanção urbana: Município, títulos aprovados pelo Senado (CF, art. 182, § 4º, III).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-16",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "requisição entre entes",
  "dificuldade": 5,
  "raciocinio": "Ver a quem pertence o bem.",
  "enunciado": "Em caso de iminente perigo público, a União pode requisitar bens e serviços de hospital pertencente a um estado-membro, com indenização posterior se houver dano.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A requisição administrativa do inciso XXV alcança a propriedade particular. Um ente federado não pode requisitar bens, serviços ou pessoal de outro ente.",
  "pegadinha": "A indenização posterior está correta e distrai do erro.",
  "conhecimento": "Requisição administrativa só alcança propriedade privada.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-17",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "trabalho escravo",
  "dificuldade": 5,
  "raciocinio": "Lembrar as duas hipóteses do art. 243.",
  "enunciado": "O imóvel rural ou urbano em que for localizada exploração de trabalho escravo, na forma da lei, será expropriado sem qualquer indenização ao proprietário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 243 prevê a expropriação sem indenização em dois casos: cultura ilegal de plantas psicotrópicas e exploração de trabalho escravo. Vale para imóvel rural ou urbano.",
  "pegadinha": "Muitos lembram só da cultura ilegal de plantas.",
  "conhecimento": "Trabalho escravo ou cultura ilegal de psicotrópicos: expropriação sem indenização (CF, art. 243).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-18",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "vários terrenos",
  "dificuldade": 5,
  "raciocinio": "Somar as áreas e ver a continuidade.",
  "enunciado": "A impenhorabilidade da pequena propriedade rural trabalhada pela família é afastada quando ela é formada por mais de um terreno, ainda que contínuos e com área total inferior a quatro módulos fiscais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STF, a pequena propriedade continua impenhorável mesmo formada por mais de um terreno. Basta que sejam contínuos e que a área total seja menor que quatro módulos fiscais.",
  "pegadinha": "A existência de vários terrenos sugere propriedade maior.",
  "conhecimento": "Vários terrenos contínuos com menos de 4 módulos fiscais: impenhorabilidade mantida.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-19",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "direito autoral",
  "dificuldade": 5,
  "raciocinio": "Lembrar dos herdeiros no inciso XXVII.",
  "enunciado": "O direito exclusivo do autor de utilizar, publicar ou reproduzir sua obra extingue-se com a morte, momento em que a obra passa ao domínio público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O direito autoral é transmissível aos herdeiros pelo tempo que a lei fixar. Enquanto vive, o autor tem controle total. Só depois do prazo legal a obra cai em domínio público.",
  "pegadinha": "A morte parece encerrar direitos pessoais.",
  "conhecimento": "Direito autoral transmissível aos herdeiros pelo tempo da lei (CF, art. 5º, XXVII).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-20",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "propriedade industrial",
  "dificuldade": 5,
  "raciocinio": "Ver o prazo do privilégio.",
  "enunciado": "A Constituição assegura aos autores de inventos industriais privilégio temporário para sua utilização e protege as marcas e os nomes de empresas, tendo em vista o interesse social e o desenvolvimento tecnológico e econômico do País.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O inventor tem privilégio temporário, e não permanente. As marcas e os nomes de empresas também são protegidos. A finalidade é o interesse social e o desenvolvimento do País.",
  "pegadinha": "O privilégio temporário parece pouco para o inventor.",
  "conhecimento": "Inventos: privilégio temporário; marcas e nomes de empresas: proteção (CF, art. 5º, XXIX).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-21",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "isenção por lei estadual",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o direito autoral é garantia constitucional.",
  "enunciado": "É válida lei estadual que isenta do pagamento de direitos autorais a execução de músicas em eventos sem fins lucrativos promovidos por entidades beneficentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF julgou inconstitucional esse tipo de lei estadual. O direito autoral é protegido pela Constituição. A finalidade beneficente do evento não basta para afastar o pagamento.",
  "pegadinha": "A finalidade beneficente parece justificar a isenção.",
  "conhecimento": "Lei estadual não pode isentar de direitos autorais eventos sem fins lucrativos.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-22",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "imagem e voz",
  "dificuldade": 5,
  "raciocinio": "Lembrar o texto do inciso XXVIII.",
  "enunciado": "A Constituição assegura, nos termos da lei, a proteção às participações individuais em obras coletivas e à reprodução da imagem e da voz humanas, inclusive nas atividades desportivas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O inciso XXVIII protege quem participa de obras coletivas. Protege também a imagem e a voz, até nas atividades esportivas. A forma dessa proteção fica para a lei.",
  "pegadinha": "A menção ao esporte parece detalhe inventado.",
  "conhecimento": "Imagem e voz protegidas, inclusive nas atividades desportivas (CF, art. 5º, XXVIII, a).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-23",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "usucapião rural",
  "dificuldade": 5,
  "raciocinio": "Conferir a condição sobre outros imóveis.",
  "enunciado": "Quem possui como sua, por cinco anos ininterruptos e sem oposição, área rural de até cinquenta hectares, tornando-a produtiva e nela morando, adquire-lhe a propriedade, ainda que seja proprietário de imóvel urbano.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição exige que a pessoa não seja proprietária de imóvel rural ou urbano. Os demais requisitos estão certos: cinco anos, até cinquenta hectares, área produtiva e moradia.",
  "pegadinha": "Os números corretos dão aparência de verdade.",
  "conhecimento": "Usucapião rural: quem não é dono de outro imóvel rural ou urbano (CF, art. 191).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-1-24",
  "materia": "con",
  "aula": "con-03",
  "topico": "Propriedade, herança e propriedade intelectual",
  "subassunto": "herança",
  "dificuldade": 5,
  "raciocinio": "Separar a garantia da disciplina do exercício.",
  "enunciado": "Embora o direito de herança esteja garantido no rol de direitos fundamentais da Constituição, o modo de exercê-lo é disciplinado pela legislação civil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Constituição garante o direito de herança no art. 5º, XXX. Mas quem regula como a herança é dividida e transmitida é o direito privado, como o Código Civil.",
  "pegadinha": "Direito fundamental parece dispensar regulação por lei.",
  "conhecimento": "Herança: garantida na Constituição, regulada pela lei civil (CF, art. 5º, XXX).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-01",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "na lei × perante a lei",
  "dificuldade": 5,
  "raciocinio": "Perguntar a quem cada uma se dirige.",
  "enunciado": "A igualdade na lei tem como destinatário o legislador, ao passo que a igualdade perante a lei se dirige aos juízes e às demais autoridades que aplicam a norma.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O legislador não pode criar leis que discriminem sem razoabilidade pessoas na mesma situação. Quem aplica a lei não pode tratar de forma desigual quem a lei tratou igual. São dois destinatários diferentes.",
  "pegadinha": "As duas expressões parecem sinônimas.",
  "conhecimento": "Na lei: legislador. Perante a lei: quem aplica a lei.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-02",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "isonomia e vencimentos",
  "dificuldade": 5,
  "raciocinio": "Ver quem tem a função de legislar.",
  "enunciado": "Constatada a diferença de remuneração entre servidores que exercem funções equivalentes, o Judiciário pode estender a uma categoria o reajuste que a lei concedeu apenas à outra, com fundamento na isonomia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 37 proíbe o Judiciário de aumentar vencimentos de servidores com base na isonomia. Se fizesse isso, estaria legislando e ofenderia a separação dos Poderes.",
  "pegadinha": "A igualdade parece justificar a correção pelo juiz.",
  "conhecimento": "SV 37: o Judiciário não aumenta vencimentos com base na isonomia.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-03",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "anencefalia",
  "dificuldade": 5,
  "raciocinio": "Lembrar a posição do STF na ADPF 54.",
  "enunciado": "Na gravidez de feto anencéfalo, a gestante pode realizar a antecipação terapêutica do parto sem autorização judicial, conduta que não configura o crime de aborto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o STF, o feto anencéfalo é inviável e não é titular do direito à vida. Há só um conflito aparente de direitos. O diagnóstico deve ser feito por profissional habilitado (ADPF 54).",
  "pegadinha": "A falta de autorização do juiz parece tornar a conduta ilícita.",
  "conhecimento": "Anencefalia: antecipação do parto sem autorização judicial e sem crime.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-04",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "células-tronco",
  "dificuldade": 5,
  "raciocinio": "Ver a origem dos embriões.",
  "enunciado": "A pesquisa com células-tronco obtidas de embriões produzidos por fertilização in vitro e não utilizados nesse procedimento é inconstitucional, por violar o direito à vida e a dignidade da pessoa humana.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF julgou legítima essa pesquisa. Os embriões não usados na fertilização podem servir à ciência sem ofender a vida nem a dignidade (ADI 3510).",
  "pegadinha": "A proteção da vida intrauterina sugere a proibição.",
  "conhecimento": "Pesquisa com células-tronco de embriões não usados é constitucional (ADI 3510).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-05",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "reserva relativa",
  "dificuldade": 5,
  "raciocinio": "Ver se a lei fixou as bases.",
  "enunciado": "Há reserva legal relativa quando a lei formal fixa os parâmetros da matéria e admite que ato infralegal da Administração complete sua disciplina.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na reserva absoluta, a matéria inteira precisa de lei formal, como a remuneração de servidor. Na relativa, a lei traça as bases e um ato infralegal completa. Essa divisão olha para o vínculo imposto ao legislador.",
  "pegadinha": "O ato infralegal parece incompatível com qualquer reserva legal.",
  "conhecimento": "Absoluta: tudo por lei formal. Relativa: lei fixa parâmetros, ato infralegal completa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-06",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "lei em sentido formal",
  "dificuldade": 5,
  "raciocinio": "Separar legalidade de reserva legal.",
  "enunciado": "O princípio da legalidade do art. 5º, II, emprega o termo lei em sentido estritamente formal, de modo que só a lei aprovada pelo Poder Legislativo pode criar obrigações ao particular, excluídos os atos infralegais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A legalidade usa lei em sentido amplo, que inclui todo ato normativo, até os infralegais. Quem exige lei formal é a reserva legal, para as matérias que a Constituição entrega só à lei.",
  "pegadinha": "O item troca a legalidade pela reserva legal.",
  "conhecimento": "Legalidade: lei em sentido amplo. Reserva legal: lei formal.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-07",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "algemas",
  "dificuldade": 5,
  "raciocinio": "Ver se alguma hipótese dispensa o registro.",
  "enunciado": "Diante de fundado receio de fuga, o uso de algemas é lícito e dispensa justificativa por escrito, exigida apenas nos casos de resistência à prisão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 11 exige justificativa escrita em todas as hipóteses: resistência, fundado receio de fuga ou perigo à integridade física. Sem ela, há responsabilidade do agente e nulidade do ato.",
  "pegadinha": "As hipóteses estão certas e o erro está na dispensa.",
  "conhecimento": "Algema: sempre com justificativa por escrito (SV 11).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-08",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "legítima defesa da honra",
  "dificuldade": 5,
  "raciocinio": "Lembrar a ADPF 779.",
  "enunciado": "A tese da legítima defesa da honra não pode ser invocada pela defesa em crimes contra a mulher, por ofender a dignidade da pessoa humana, a proteção à vida e a igualdade de gênero.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STF declarou inconstitucional essa tese (ADPF 779). Ela não é legítima defesa de verdade. Seu uso no processo, inclusive no júri, é proibido.",
  "pegadinha": "A palavra legítima defesa faz pensar em excludente válida.",
  "conhecimento": "Legítima defesa da honra: tese inconstitucional (ADPF 779).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-09",
  "materia": "con",
  "aula": "con-03",
  "topico": "Igualdade, vida e legalidade",
  "subassunto": "heteroidentificação",
  "dificuldade": 5,
  "raciocinio": "Lembrar o controle contra fraude.",
  "enunciado": "Nas cotas raciais em concursos públicos, admite-se que, além da autodeclaração do candidato, uma comissão de heteroidentificação confira a declaração para evitar fraudes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STF considera constitucionais as cotas raciais em concursos. A autodeclaração vale, mas pode ser conferida por comissão plural. Isso protege a política contra fraudes.",
  "pegadinha": "A autodeclaração parece suficiente e definitiva.",
  "conhecimento": "Cotas: autodeclaração + heteroidentificação por comissão.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-10",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "boleia do caminhão",
  "dificuldade": 5,
  "raciocinio": "Lembrar o entendimento do STJ.",
  "enunciado": "Para o STJ, a boleia do caminhão equipara-se à casa do motorista, de modo que a arma de fogo nela encontrada caracteriza posse irregular, e não porte ilegal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STJ entende que a boleia não é casa nem local de trabalho para esse fim. Por isso, arma achada ali configura porte ilegal, que é mais grave que a posse.",
  "pegadinha": "O motorista dorme na boleia, o que lembra moradia.",
  "conhecimento": "Boleia do caminhão não é casa: arma ali = porte ilegal (STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-11",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "quarto de hotel",
  "dificuldade": 5,
  "raciocinio": "Ver se o aposento está ocupado.",
  "enunciado": "O quarto de hotel ocupado por hóspede integra o conceito constitucional de casa, e a polícia só pode nele ingressar, sem consentimento, nas hipóteses previstas na Constituição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o STF, casa inclui qualquer aposento ocupado de habitação coletiva. O quarto de hotel ocupado entra nesse conceito. Já o bar e o restaurante, abertos ao público, não entram.",
  "pegadinha": "O hotel é estabelecimento comercial, o que confunde.",
  "conhecimento": "Quarto de hotel ocupado é casa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-12",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "diligência prolongada",
  "dificuldade": 5,
  "raciocinio": "Ver quando a diligência começou.",
  "enunciado": "A polícia que, com ordem judicial, inicia a busca domiciliar durante o dia pode prolongar a diligência pela noite, se necessário para concluí-la.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A ordem judicial só pode ser cumprida de dia. Mas a diligência iniciada de dia pode continuar à noite. O que não se admite é começar o cumprimento do mandado durante a noite.",
  "pegadinha": "A regra do cumprimento diurno parece impedir a continuação.",
  "conhecimento": "Busca iniciada de dia pode se prolongar pela noite.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-13",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "fiscalização tributária",
  "dificuldade": 5,
  "raciocinio": "Ver se o local é casa no conceito constitucional.",
  "enunciado": "Em razão da autoexecutoriedade dos atos administrativos, os auditores fiscais podem ingressar, durante o dia e sem ordem judicial, na parte reservada do escritório de uma empresa para apreender livros contábeis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O escritório, na parte não aberta ao público, é casa. Nem o fisco nem a polícia podem entrar nele sem ordem judicial para apreender objetos, mesmo de dia.",
  "pegadinha": "A autoexecutoriedade e o horário diurno dão aparência de legalidade.",
  "conhecimento": "Fisco não entra em casa ou escritório sem ordem judicial.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-14",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "fuga para dentro de casa",
  "dificuldade": 5,
  "raciocinio": "Conferir se há fundadas razões.",
  "enunciado": "É lícito o ingresso policial sem mandado quando o suspeito, ao avistar a viatura, corre para dentro da residência e há fundadas razões, justificadas posteriormente, de flagrante no interior do imóvel.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A entrada sem mandado exige fundadas razões de flagrante, justificadas depois. A fuga ao ver a viatura, somada a outros elementos concretos, pode formar essas razões (STF, Tema 280).",
  "pegadinha": "A fuga sozinha parece não bastar, e o item exige mais que ela.",
  "conhecimento": "Fundadas razões de flagrante, justificadas depois, permitem entrar sem mandado.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-15",
  "materia": "con",
  "aula": "con-03",
  "topico": "Inviolabilidade do domicílio",
  "subassunto": "horário e abuso de autoridade",
  "dificuldade": 5,
  "raciocinio": "Separar o crime de abuso da validade do ato.",
  "enunciado": "Como a Lei de Abuso de Autoridade fixou o período diurno entre 5h e 21h, o mandado de busca domiciliar cumprido às 20h, já com o céu escuro, é sempre válido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STJ, a lei só tipificou como crime o cumprimento depois das 21h ou antes das 5h. Ela não definiu o que é dia. Cumprir o mandado à noite, mesmo nesse intervalo, não é crime, mas é ilegal e gera nulidade.",
  "pegadinha": "A faixa de horário da lei parece definir o que é dia.",
  "conhecimento": "Mandado cumprido à noite, mesmo entre 5h e 21h: não é crime, mas é nulo (STJ).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-16",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "advogado no PAD",
  "dificuldade": 5,
  "raciocinio": "Lembrar a SV 5.",
  "enunciado": "A ausência de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição, desde que assegurados o contraditório e a ampla defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 5 diz que a falta de advogado no PAD não viola a Constituição. O servidor pode se defender sozinho. O contraditório e a ampla defesa continuam obrigatórios.",
  "pegadinha": "A ampla defesa parece exigir advogado sempre.",
  "conhecimento": "SV 5: PAD sem advogado é válido.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-17",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "sindicância punitiva",
  "dificuldade": 5,
  "raciocinio": "Ver se o procedimento pode punir.",
  "enunciado": "A sindicância que pode resultar em advertência ou em suspensão de até trinta dias dispensa contraditório e ampla defesa, por ser procedimento preparatório.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Só a sindicância que apura fatos, como etapa preparatória, dispensa o contraditório. A sindicância que pode punir exige contraditório e ampla defesa (Lei 8.112/1990, art. 145).",
  "pegadinha": "A sindicância meramente investigativa realmente dispensa a defesa.",
  "conhecimento": "Sindicância punitiva exige contraditório e ampla defesa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-18",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "acesso do defensor",
  "dificuldade": 5,
  "raciocinio": "Separar o documentado do que está em andamento.",
  "enunciado": "O defensor do investigado tem acesso às provas já documentadas no inquérito policial, mas as diligências ainda em andamento podem ser mantidas em sigilo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Súmula Vinculante 14 garante o acesso aos elementos já documentados. Diligências em curso, como uma interceptação, podem ficar sob sigilo para não perderem a eficácia.",
  "pegadinha": "O inquérito inquisitivo parece negar todo acesso.",
  "conhecimento": "SV 14: acesso ao que já está documentado; diligências em curso podem ser sigilosas.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-19",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "interrogatório policial",
  "dificuldade": 5,
  "raciocinio": "Separar direito de exigência.",
  "enunciado": "É nulo o interrogatório realizado no inquérito policial sem a presença de advogado, pois a defesa técnica é obrigatória em toda investigação criminal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O inquérito é inquisitivo. O indiciado tem direito a advogado, mas a presença dele não é obrigatória. O interrogatório policial sem advogado é válido.",
  "pegadinha": "O direito de ter advogado parece obrigação de ter advogado.",
  "conhecimento": "Inquérito: direito a advogado, não obrigação; interrogatório sem advogado é válido.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-20",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "ação privada subsidiária",
  "dificuldade": 5,
  "raciocinio": "Ver se o MP ficou parado.",
  "enunciado": "Se, no prazo legal, o Ministério Público requisita novas diligências em vez de oferecer a denúncia, a vítima não pode propor ação penal privada subsidiária da pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A ação privada subsidiária só cabe na inércia total do Ministério Público. Pedir arquivamento ou requisitar diligências não é inércia.",
  "pegadinha": "O fato de não haver denúncia parece abrir a via da vítima.",
  "conhecimento": "Ação privada subsidiária: só na inércia total do MP.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-21",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "relaxamento",
  "dificuldade": 5,
  "raciocinio": "Ver quem a Constituição indica.",
  "enunciado": "Constatada a ilegalidade da prisão em flagrante, cabe à autoridade policial relaxá-la, antes mesmo da apresentação do preso ao juiz na audiência de custódia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição atribui o relaxamento da prisão ilegal à autoridade judiciária (art. 5º, LXV). A tarefa é do juiz, não da polícia.",
  "pegadinha": "A rapidez da medida parece justificar a ação policial.",
  "conhecimento": "Relaxamento da prisão ilegal: juiz (CF, art. 5º, LXV).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-22",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "concurso e ação penal",
  "dificuldade": 5,
  "raciocinio": "Ver se há lei e decisão definitiva.",
  "enunciado": "Sem previsão legal adequada, a exclusão de candidato de concurso público apenas por responder a ação penal ofende a presunção de inocência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o STF, responder a inquérito ou ação penal não basta, sozinho, para eliminar o candidato. Sem lei que preveja isso de modo adequado, há ofensa à presunção de inocência (Tema 22).",
  "pegadinha": "A vida pregressa parece autorizar a exclusão.",
  "conhecimento": "Responder a ação penal, sem lei adequada, não elimina candidato (Tema 22).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-02-2-23",
  "materia": "con",
  "aula": "con-04",
  "topico": "Garantias processuais constitucionais",
  "subassunto": "falsa identidade",
  "dificuldade": 5,
  "raciocinio": "Separar silêncio de falsa identidade.",
  "enunciado": "O direito de não produzir prova contra si permite ao preso atribuir-se falsa identidade perante a polícia para ocultar maus antecedentes, sem que isso configure crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o STF, dar identidade falsa à polícia é crime, mesmo para se defender (Tema 478). O acusado pode ficar calado ou negar os fatos, mas não pode mentir sobre quem é.",
  "pegadinha": "A garantia contra a autoincriminação parece cobrir a mentira.",
  "conhecimento": "Falsa identidade perante a polícia é crime, mesmo em autodefesa (Tema 478).",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-01",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "unicidade em qualquer grau",
  "dificuldade": 5,
  "raciocinio": "Procurar a expressão em qualquer grau no art. 8º, II.",
  "enunciado": "A vedação de mais de uma organização sindical representativa da mesma categoria na mesma base territorial restringe-se às entidades de primeiro grau, não alcançando federações e confederações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição proíbe mais de uma organização sindical, em qualquer grau, da mesma categoria na mesma base (art. 8º, II). Federações e confederações também estão sujeitas à unicidade.",
  "pegadinha": "A primeira parte repete a regra e o erro está na restrição final.",
  "conhecimento": "Unicidade sindical vale em qualquer grau.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-02",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "anterioridade do registro",
  "dificuldade": 5,
  "raciocinio": "Ver qual critério resolve o choque entre dois sindicatos.",
  "enunciado": "Havendo dois sindicatos da mesma categoria profissional na mesma base territorial, a representação cabe ao que primeiro obteve o registro no órgão competente, ainda que o outro reúna mais filiados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para resolver o conflito entre dois sindicatos, vale a anterioridade do registro, e não o número de filiados. Por isso o registro serve para o Estado controlar a unicidade.",
  "pegadinha": "O número de filiados parece decidir, mas não decide.",
  "conhecimento": "Conflito de unicidade: vence o registro mais antigo.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-03",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "substituição processual",
  "dificuldade": 5,
  "raciocinio": "Ver se o inciso III fala só em direitos coletivos.",
  "enunciado": "O sindicato tem legitimidade para defender em juízo direitos individuais dos integrantes da categoria, e não apenas os coletivos, independentemente de autorização expressa dos substituídos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cabe ao sindicato a defesa dos direitos coletivos ou individuais da categoria, inclusive em juízo (art. 8º, III). O STF reconhece legitimidade ampla, sem autorização de cada trabalhador (Tema 823).",
  "pegadinha": "A exigência de autorização parece razoável, mas foi afastada.",
  "conhecimento": "Sindicato defende direito individual da categoria sem autorização.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-04",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "estabilidade e extinção da empresa",
  "dificuldade": 5,
  "raciocinio": "Ver o que a estabilidade protege: a pessoa ou a representação.",
  "enunciado": "A estabilidade do dirigente sindical subsiste mesmo com a extinção da atividade empresarial na base territorial do sindicato, pois protege a pessoa eleita até um ano após o mandato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A estabilidade protege a representação sindical, não a pessoa. Se a atividade da empresa acaba na base do sindicato, não há mais quem representar, e a garantia deixa de existir.",
  "pegadinha": "O prazo de um ano após o mandato é verdadeiro e distrai.",
  "conhecimento": "Estabilidade sindical cai com a extinção da empresa na base.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-05",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "contribuição sindical",
  "dificuldade": 5,
  "raciocinio": "Lembrar o que o STF decidiu sobre o fim da obrigatoriedade.",
  "enunciado": "Após a reforma trabalhista, o desconto da contribuição sindical depende de autorização prévia e expressa do trabalhador, e o STF entendeu que o fim de sua compulsoriedade não ofende a autonomia sindical.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Desde 2017, a contribuição sindical só é descontada de quem autoriza. O STF julgou a mudança válida: não fere a autonomia sindical nem é retrocesso social (ADI 5794).",
  "pegadinha": "Parece que tirar a receita do sindicato ofenderia a autonomia.",
  "conhecimento": "Contribuição sindical: só com autorização prévia e expressa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-06",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "greve como direito de abstenção",
  "dificuldade": 5,
  "raciocinio": "Ver o que o Estado precisa fazer para a greve acontecer.",
  "enunciado": "Embora a adesão pacífica à greve não constitua, por si só, falta grave, a greve, por ser direito social, impõe ao Estado o dever de prestação positiva para viabilizar seu exercício.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A greve está entre os direitos sociais, mas não pede prestação do Estado. Aqui o Estado deve se abster e deixar os trabalhadores agirem. A primeira parte do item está correta.",
  "pegadinha": "A ideia de que todo direito social exige prestação engana.",
  "conhecimento": "Greve: o Estado se abstém, não presta.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-07",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "atividades essenciais",
  "dificuldade": 5,
  "raciocinio": "Lembrar a lista do art. 10 da Lei de Greve.",
  "enunciado": "A compensação bancária e as atividades portuárias estão entre as atividades essenciais definidas em lei, nas quais deve ser garantida, durante a greve, a prestação dos serviços indispensáveis à comunidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei 7.783/1989 lista as atividades essenciais, e nela estão a compensação bancária e as atividades portuárias. Nessas atividades, sindicatos, empregadores e trabalhadores devem garantir o atendimento das necessidades inadiáveis.",
  "pegadinha": "Atividades portuárias foram incluídas depois e parecem estranhas à lista.",
  "conhecimento": "Atividade essencial: greve com serviço mínimo garantido.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-08",
  "materia": "con",
  "aula": "con-05",
  "topico": "Associação sindical, greve e direitos coletivos",
  "subassunto": "greve do servidor e eficácia",
  "dificuldade": 5,
  "raciocinio": "Ver se a norma precisa de lei para produzir efeitos.",
  "enunciado": "Enquanto não editada lei específica, aplica-se ao servidor público civil, no que couber, a lei de greve do setor privado, o que confere à norma constitucional sobre greve no serviço público eficácia contida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A aplicação da lei do setor privado ao servidor é correta (decisão do STF em mandados de injunção). Mas a norma sobre greve do servidor é de eficácia limitada, pois depende de lei. Contida é a do setor privado.",
  "pegadinha": "A primeira parte é verdadeira e o erro está na classificação final.",
  "conhecimento": "Greve: privada é contida; do servidor é limitada.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-09",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "exclusão do critério territorial",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas condições: pais estrangeiros e um a serviço.",
  "enunciado": "Não adquire a nacionalidade originária pelo critério territorial a criança nascida no País, filha de pai estrangeiro a serviço do próprio Estado e de mãe estrangeira de outra nacionalidade, ainda que esta exerça só atividade privada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O critério do solo é afastado quando os dois pais são estrangeiros e pelo menos um está a serviço do seu país (art. 12, I, a). Não importa que a mãe seja de outra nacionalidade nem que não esteja a serviço.",
  "pegadinha": "Parece que os dois pais precisariam estar a serviço.",
  "conhecimento": "Solo afastado: ambos estrangeiros e um a serviço do seu país.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-10",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "competência para a opção",
  "dificuldade": 5,
  "raciocinio": "Lembrar quem julga as causas de nacionalidade.",
  "enunciado": "A opção pela nacionalidade, prevista para o nascido no estrangeiro de pai ou mãe nacional que venha a residir no País, é processada perante a Justiça estadual do domicílio do optante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A opção de nacionalidade é causa da Justiça Federal (art. 109, X). É um procedimento judicial, mas não corre na Justiça estadual.",
  "pegadinha": "A ideia de domicílio do optante leva à Justiça estadual.",
  "conhecimento": "Opção de nacionalidade: Justiça Federal.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-11",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "opção por representante",
  "dificuldade": 5,
  "raciocinio": "Ver o momento em que a opção pode ser feita.",
  "enunciado": "Residente no País desde os oito anos, o filho de pai nacional nascido no estrangeiro e não registrado em repartição competente pode ter a opção formulada por seus representantes legais antes da maioridade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A opção só pode ser feita depois da maioridade. Ela é ato personalíssimo, que exige capacidade plena; os pais não podem optar pelo filho menor.",
  "pegadinha": "A representação dos pais vale para muitos atos civis, mas não para este.",
  "conhecimento": "Opção: só depois da maioridade e pelo próprio interessado.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-12",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "condição suspensiva",
  "dificuldade": 5,
  "raciocinio": "Ver o que acontece antes e depois dos 18 anos.",
  "enunciado": "O filho de mãe nacional nascido no estrangeiro, sem registro e residente no País desde a infância, é tratado como nato até a maioridade, momento a partir do qual essa condição fica suspensa até a opção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quem vem morar no País ainda menor já é considerado nato. Ao completar 18 anos, essa condição fica suspensa até que faça a opção. A maioridade funciona como condição suspensiva.",
  "pegadinha": "Parece que só seria nato depois da opção.",
  "conhecimento": "Menor residente é nato; na maioridade, suspende até optar.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-13",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "prazo da opção",
  "dificuldade": 5,
  "raciocinio": "Procurar a expressão em qualquer tempo na alínea c.",
  "enunciado": "Para o nascido no estrangeiro de pai nacional que não foi registrado, a residência no País e a opção pela nacionalidade devem ocorrer no prazo de quatro anos contados da maioridade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Constituição permite a opção em qualquer tempo, depois de atingida a maioridade (art. 12, I, c). Não há prazo de quatro anos nem perda do direito pelo tempo.",
  "pegadinha": "O prazo inventado parece dar segurança jurídica.",
  "conhecimento": "Opção: em qualquer tempo, depois da maioridade.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-14",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "registro na transição",
  "dificuldade": 5,
  "raciocinio": "Lembrar o que a EC 54/2007 restabeleceu.",
  "enunciado": "Ao nascido no estrangeiro entre 1994 e 2007, filho de mãe nacional, a Constituição assegura o registro em repartição consular competente, ou em ofício de registro caso venha a residir no País.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 95 do ADCT, incluído pela EC 54/2007, garantiu o registro a quem nasceu no exterior nesse período. Pode ser feito na repartição diplomática ou consular, ou em ofício de registro se a pessoa vier morar no País.",
  "pegadinha": "A regra de transição parece não existir na Constituição.",
  "conhecimento": "ADCT 95: registro garantido aos nascidos entre 1994 e 2007.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-15",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "extradição do nato",
  "dificuldade": 5,
  "raciocinio": "Ver a quem a Constituição dirige a exceção do tráfico.",
  "enunciado": "O nacional nato não pode ser extraditado, ressalvado o caso de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins, na forma da lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O nato nunca é extraditado (art. 5º, LI). A exceção do tráfico vale só para o naturalizado, junto com o crime comum praticado antes da naturalização.",
  "pegadinha": "A exceção existe, mas é do naturalizado.",
  "conhecimento": "Nato: nunca extraditado, sem exceção.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-16",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "cargos privativos",
  "dificuldade": 5,
  "raciocinio": "Conferir cada cargo na lista do § 3º.",
  "enunciado": "Ministro do Superior Tribunal de Justiça e senador podem ser naturalizados, mas o presidente do Senado Federal deve ser nato, assim como o Ministro de Estado da Defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lista de cargos de nato é taxativa (art. 12, § 3º). Nela estão o presidente do Senado e o Ministro da Defesa, mas não o senador nem o ministro do STJ. Do Judiciário, só o ministro do STF precisa ser nato.",
  "pegadinha": "Senador e STJ parecem exigir nato por serem altos cargos.",
  "conhecimento": "Cargos de nato: lista taxativa do § 3º.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-17",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "Conselho da República",
  "dificuldade": 5,
  "raciocinio": "Ver se o naturalizado tem lugar no Conselho.",
  "enunciado": "As seis vagas do Conselho da República destinadas a cidadãos podem ser ocupadas por naturalizados há mais de dez anos, desde que tenham mais de trinta e cinco anos de idade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As seis vagas do Conselho da República são de cidadãos natos com mais de 35 anos (art. 89, VII). O prazo de mais de dez anos de naturalização é da regra da empresa jornalística, não do Conselho.",
  "pegadinha": "A idade está certa e o prazo de dez anos vem de outra regra.",
  "conhecimento": "Conselho da República: seis cidadãos natos com mais de 35 anos.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-03-1-18",
  "materia": "con",
  "aula": "con-06",
  "topico": "Nacionalidade originária",
  "subassunto": "reaquisição após renúncia",
  "dificuldade": 5,
  "raciocinio": "Lembrar o § 5º incluído pela EC 131/2023.",
  "enunciado": "O nato que formula pedido expresso de perda da nacionalidade perante autoridade competente pode, nos termos da lei, readquirir a nacionalidade originária, e não apenas a condição de naturalizado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Desde a EC 131/2023, a renúncia não impede o interessado de readquirir a nacionalidade originária, nos termos da lei (art. 12, § 5º). Ele volta a ser nato, não naturalizado.",
  "pegadinha": "Parece que quem renuncia só poderia se naturalizar depois.",
  "conhecimento": "Renúncia não impede readquirir a nacionalidade originária.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-01",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "interdição e incapacidade",
  "dificuldade": 5,
  "raciocinio": "Ver quem a lei civil considera absolutamente incapaz hoje.",
  "enunciado": "O maior de dezoito anos interditado por enfermidade mental grave é absolutamente incapaz e, por isso, tem os direitos políticos suspensos com base na incapacidade civil absoluta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Desde o Estatuto da Pessoa com Deficiência, só o menor de 16 anos é absolutamente incapaz. O maior interditado pode ser relativamente incapaz, e a incapacidade relativa não suspende direitos políticos.",
  "pegadinha": "A ideia antiga de interdição como incapacidade absoluta engana.",
  "conhecimento": "Só a incapacidade absoluta suspende; hoje ela é só do menor de 16.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-02",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "prisão provisória",
  "dificuldade": 5,
  "raciocinio": "Lembrar a mudança de dezembro de 2026 no art. 15.",
  "enunciado": "Desde a EC 142/2026, a prisão provisória suspende os direitos políticos durante o período de recolhimento, de modo que o preso solto antes da sentença volta a exercê-los.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A EC 142/2026 incluiu o inciso III-A no art. 15: a prisão provisória suspende os direitos políticos só enquanto durar o recolhimento. Solta a pessoa, os direitos voltam, mesmo sem sentença.",
  "pegadinha": "Questões antigas dizem que o preso provisório vota normalmente.",
  "conhecimento": "Prisão provisória: suspensão só durante o recolhimento.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-03",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "vereador condenado",
  "dificuldade": 5,
  "raciocinio": "Ver para quem a Constituição criou a exceção.",
  "enunciado": "O vereador condenado criminalmente com trânsito em julgado só perde o mandato após deliberação da Câmara Municipal por maioria absoluta, regra idêntica à aplicável a deputados e senadores.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A deliberação da Casa por maioria absoluta é exceção prevista só para deputados e senadores (art. 55, § 2º). Para o vereador, a suspensão dos direitos políticos leva à perda do mandato, e a Câmara apenas a declara.",
  "pegadinha": "A regra dos parlamentares federais parece valer para todos.",
  "conhecimento": "Votação da Casa: só para deputado e senador.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-04",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "escusa de consciência",
  "dificuldade": 5,
  "raciocinio": "Ver se a pessoa cumpriu a prestação alternativa.",
  "enunciado": "Quem invoca convicção filosófica para se eximir do serviço militar obrigatório, mas cumpre a prestação alternativa fixada em lei, não sofre perda nem suspensão dos direitos políticos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A privação dos direitos políticos ocorre quando a pessoa recusa a obrigação a todos imposta e também a prestação alternativa (art. 5º, VIII, e art. 15, IV). Cumprida a alternativa, nada se perde.",
  "pegadinha": "A simples recusa do serviço militar parece bastar.",
  "conhecimento": "Recusa só priva se também recusar a prestação alternativa.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-05",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "cancelamento da naturalização",
  "dificuldade": 5,
  "raciocinio": "Ver que tipo de decisão cancela a naturalização.",
  "enunciado": "O cancelamento da naturalização por ato administrativo, em processo que apure fraude, acarreta a perda dos direitos políticos independentemente de decisão judicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 15, I, exige cancelamento da naturalização por sentença transitada em julgado. Ato administrativo não basta, nem mesmo quando há fraude.",
  "pegadinha": "A fraude é motivo real de cancelamento e distrai do erro.",
  "conhecimento": "Cancelamento da naturalização: só por sentença definitiva.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-06",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "restabelecimento",
  "dificuldade": 5,
  "raciocinio": "Ver se a volta depende de novo ato.",
  "enunciado": "Na suspensão dos direitos políticos, cessada a causa, o restabelecimento é automático; na perda, a reaquisição não decorre do simples desaparecimento do motivo que a gerou.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para a doutrina, a suspensão é temporária e os direitos voltam sozinhos quando a causa acaba. A perda é por prazo indeterminado e a volta não é automática.",
  "pegadinha": "As duas palavras parecem sinônimas.",
  "conhecimento": "Suspensão volta sozinha; perda não.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-07",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "cassação vedada",
  "dificuldade": 5,
  "raciocinio": "Ver se o art. 15 abre alguma exceção à vedação.",
  "enunciado": "A Constituição admite, em caráter excepcional, a cassação dos direitos políticos de quem atente contra a ordem constitucional e o Estado Democrático, por decisão do STF.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "É vedada a cassação de direitos políticos (art. 15, caput), sem exceção. O atentado contra a ordem constitucional é causa de cancelamento da naturalização por sentença, não de cassação.",
  "pegadinha": "O atentado à ordem constitucional existe em outra regra e confunde.",
  "conhecimento": "Cassação de direitos políticos é sempre proibida.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-08",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "efeito automático",
  "dificuldade": 5,
  "raciocinio": "Ver se a regra depende de alguma lei ou declaração.",
  "enunciado": "A suspensão dos direitos políticos decorrente de condenação criminal transitada em julgado é efeito automático, que prescinde de menção expressa na sentença e de regulamentação legal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A regra do art. 15, III, é autoaplicável: não depende de lei nem precisa constar da sentença. Com o trânsito em julgado, a suspensão ocorre sozinha.",
  "pegadinha": "Parece que o juiz precisaria declarar a suspensão.",
  "conhecimento": "Condenação definitiva suspende sem precisar de lei nem de menção.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-09",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "sursis",
  "dificuldade": 5,
  "raciocinio": "Ver se a pena já foi cumprida ou extinta.",
  "enunciado": "Durante o período de prova da suspensão condicional da pena, o condenado por sentença transitada em julgado mantém os direitos políticos, pois a restrição só alcança quem está recolhido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A suspensão por condenação criminal dura enquanto durarem os efeitos da condenação, e o sursis não extingue a pena. Estar ou não recolhido só importa para a prisão provisória.",
  "pegadinha": "O critério do recolhimento é da prisão provisória, não da condenação.",
  "conhecimento": "Condenação definitiva suspende até o fim da pena, mesmo solto.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-10",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "rol taxativo",
  "dificuldade": 5,
  "raciocinio": "Procurar a expressão só se dará no art. 15.",
  "enunciado": "As hipóteses de perda e de suspensão dos direitos políticos previstas na Constituição são taxativas, razão pela qual lei ordinária não pode instituir nova causa de suspensão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 15 diz que a perda ou a suspensão só se dará nos casos que ele lista. Por isso a lista é fechada e a lei não pode criar outra causa.",
  "pegadinha": "O somente aqui é verdadeiro e parece exagero.",
  "conhecimento": "Perda e suspensão: só os casos do art. 15.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-11",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "alcance da suspensão",
  "dificuldade": 5,
  "raciocinio": "Ver se a restrição alcança também o voto.",
  "enunciado": "A suspensão dos direitos políticos por improbidade administrativa atinge apenas a capacidade eleitoral passiva, preservado o direito de votar do condenado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem tem os direitos políticos suspensos não vota nem pode ser votado. A suspensão atinge a capacidade ativa e a passiva; só a inelegibilidade atinge apenas a passiva.",
  "pegadinha": "Confunde suspensão com inelegibilidade, que só barra a candidatura.",
  "conhecimento": "Suspensão tira o voto e a candidatura.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-12",
  "materia": "con",
  "aula": "con-07",
  "topico": "Perda e suspensão dos direitos políticos",
  "subassunto": "deputado condenado",
  "dificuldade": 5,
  "raciocinio": "Ver a exceção do art. 55, § 2º.",
  "enunciado": "Segundo o texto constitucional, o deputado federal condenado criminalmente com trânsito em julgado tem os direitos políticos suspensos, mas a perda do mandato depende de decisão da Câmara por maioria absoluta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 55, VI e § 2º, a perda do mandato do deputado condenado é decidida pela própria Casa, por maioria absoluta, com ampla defesa. É exceção à perda automática do mandato.",
  "pegadinha": "A suspensão automática parece levar sempre à perda automática.",
  "conhecimento": "Deputado e senador condenados: a Casa decide a perda do mandato.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-13",
  "materia": "con",
  "aula": "con-07",
  "topico": "Inelegibilidades",
  "subassunto": "vice sem renúncia",
  "dificuldade": 5,
  "raciocinio": "Ver se o vice exerceu o cargo do titular nos seis meses.",
  "enunciado": "O vice-governador que não tenha sucedido nem substituído o titular nos seis meses anteriores ao pleito pode concorrer a deputado federal sem renunciar ao mandato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A renúncia seis meses antes é exigida dos chefes do Executivo (art. 14, § 6º). O vice só precisa sair se tiver sucedido ou substituído o titular nesse período.",
  "pegadinha": "A regra da renúncia parece valer para o vice também.",
  "conhecimento": "Vice concorre a outro cargo sem renunciar, se não assumiu nos 6 meses.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-14",
  "materia": "con",
  "aula": "con-07",
  "topico": "Inelegibilidades",
  "subassunto": "ex-titular como vice",
  "dificuldade": 5,
  "raciocinio": "Ver se seria um terceiro período seguido na chapa.",
  "enunciado": "O governador reeleito pode disputar o cargo de vice-governador no pleito imediatamente seguinte, desde que renuncie ao mandato até seis meses antes da eleição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem já exerceu dois mandatos seguidos como chefe do Executivo não pode ser candidato a vice desse cargo na eleição seguinte. A renúncia não afasta o impedimento.",
  "pegadinha": "A renúncia de seis meses é regra real, mas de outra situação.",
  "conhecimento": "Dois mandatos seguidos: não pode ser vice na eleição seguinte.",
  "origem": "inedita"
 },
 {
  "id": "mn-con-05-1-15",
  "materia": "con",
  "aula": "con-07",
  "topico": "Inelegibilidades",
  "subassunto": "renúncia libera parentes",
  "dificuldade": 5,
  "raciocinio": "Ver se o titular ainda poderia se reeleger.",
  "enunciado": "O prefeito em primeiro mandato que renuncia seis meses antes do pleito permite que seu cônjuge concorra à prefeitura do mesmo município, o que não ocorreria se ele estivesse no segundo mandato consecutivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para o TSE, a renúncia do titular seis meses antes libera o cônjuge e os parentes, desde que o próprio titular pudesse disputar a reeleição. No segundo mandato seguido, isso não é possível.",
  "pegadinha": "Parece que a renúncia sempre afastaria a inelegibilidade reflexa.",
  "conhecimento": "Renúncia libera parentes só se o titular pudesse se reeleger.",
  "origem": "inedita"
 }
];

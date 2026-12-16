// Arquivo gerado: não editar à mão (gerar_ce.py, fila do Gemini).
// Itens Certo/Errado no estilo Cebraspe, nível 5, feitos a partir das questões de múltipla escolha do banco.

import type { QuestaoCurso } from "../../tipos";

export const CE_RLM: QuestaoCurso[] = [
 {
  "id": "ce-pol-rlm-01-01-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Pertinência e inclusão",
  "subassunto": "Elemento que também é conjunto",
  "dificuldade": 5,
  "raciocinio": "Separar os quatro elementos exatos listados em A e conferir se cada componente interno pertence diretamente a A.",
  "enunciado": "Considere o conjunto A = {1, {1}, {2}, {1, 2}}. Nessa situação, os conjuntos {1} e {1, 2} são, simultaneamente, elementos e subconjuntos de A.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os elementos de A são 1, {1}, {2} e {1, 2}. Para {1}, tanto {1} ∈ A quanto {1} ⊂ A valem, porque o número 1 pertence a A. Já {1, 2} pertence a A como um bloco inteiro, mas não é subconjunto de A, pois o número 2 sozinho não é elemento de A — apenas {2} é. Como a afirmação exige as duas propriedades para ambos, ela falha em {1, 2}.",
  "pegadinha": "Acertar que {1} é elemento e subconjunto ao mesmo tempo e estender o raciocínio a {1, 2}, esquecendo que 2 não pertence a A.",
  "conhecimento": "Um conjunto X só está contido em A (X ⊂ A) quando todos os elementos de X pertencem individualmente a A.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-01-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Pertinência e inclusão",
  "subassunto": "Chaves aninhadas em pertinência e inclusão",
  "dificuldade": 5,
  "raciocinio": "Listar os elementos de B sem remover chaves e testar cada uma das três relações separadamente.",
  "enunciado": "Dado o conjunto B = {0, {0}, {1}, {{1}}}, verifica-se que {0, {1}} ⊂ B e que {{1}} ∈ B, ainda que 1 ∉ B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os quatro elementos de B são 0, {0}, {1} e {{1}}. Como 0 e {1} são elementos de B, o conjunto formado por eles, {0, {1}}, é subconjunto de B. Além disso, {{1}} aparece escrito literalmente como elemento de B, o que torna verdadeira a relação {{1}} ∈ B. Por fim, o número 1 sozinho não aparece na lista de elementos, confirmando que 1 ∉ B.",
  "pegadinha": "Desconfiar das chaves duplas em {{1}} ∈ B ou achar que a presença de {1} impede que 1 ∉ B seja verdadeiro.",
  "conhecimento": "Pertinência (∈) verifica se o objeto aparece exatamente como elemento; inclusão (⊂) verifica se os elementos internos pertencem ao conjunto maior.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-02-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjunto das partes",
  "subassunto": "Crescimento exponencial e subconjuntos próprios não vazios",
  "dificuldade": 5,
  "raciocinio": "Montar a equação 2^(n+3) − 2^n = 448 para descobrir 2^n e depois descontar o próprio conjunto e o vazio.",
  "enunciado": "Um conjunto finito A possui n elementos e, ao receber 3 novos elementos distintos, tem sua quantidade de subconjuntos aumentada em 448. Nessas condições, o conjunto original A possui mais de 62 subconjuntos próprios não vazios.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Acrescentar 3 elementos multiplica o total de subconjuntos por 2³ = 8, logo o aumento equivale a 8 · 2ⁿ − 2ⁿ = 7 · 2ⁿ = 448. Dividindo 448 por 7, obtém-se 2ⁿ = 64, o que indica que A tem 6 elementos e 64 subconjuntos no total. Subconjuntos próprios não vazios excluem o próprio conjunto A e o conjunto vazio, restando 64 − 2 = 62. Como a quantidade exata é 62, afirmar que há mais de 62 torna a sentença falsa.",
  "pegadinha": "Parar em 64 (total de subconjuntos) ou em 63 (esquecendo de descontar o conjunto vazio) e marcar que há mais de 62.",
  "conhecimento": "Com n elementos, há 2ⁿ subconjuntos no total, 2ⁿ − 1 próprios e 2ⁿ − 2 próprios não vazios.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-03-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Inclusão-exclusão",
  "subassunto": "Fora dos três conjuntos com comparação percentual",
  "dificuldade": 5,
  "raciocinio": "Calcular a união dos três conjuntos sem esquecer de somar a interseção tripla e comparar os isentos com 15% de 150.",
  "enunciado": "Em uma fiscalização rodoviária com 150 veículos vistoriados, registraram-se falhas de documentação em 72 deles, de pneus em 58 e de iluminação em 46. Verificou-se ainda que 22 apresentavam falhas de documentação e pneus, 18 de documentação e iluminação, 15 de pneus e iluminação, e 7 possuíam os três tipos de falha. Nessa operação, menos de 15% dos veículos vistoriados estavam isentos dessas três irregularidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo princípio da inclusão-exclusão, o número de veículos com ao menos uma falha é 72 + 58 + 46 − 22 − 18 − 15 + 7 = 128. Subtraindo 128 do total de 150 veículos vistoriados, encontram-se 22 veículos sem nenhuma dessas três irregularidades. Como 15% de 150 corresponde a 22,5 veículos, o grupo de 22 isentos representa cerca de 14,67%, valor realmente inferior a 15%.",
  "pegadinha": "Esquecer de devolver os 7 veículos das três falhas, achando 121 na união e 29 isentos, o que ultrapassaria o patamar de 22,5.",
  "conhecimento": "n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-04-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Inclusão-exclusão",
  "subassunto": "Exatamente um versus exatamente dois em três conjuntos",
  "dificuldade": 5,
  "raciocinio": "Descontar a interseção tripla de cada dupla primeiro e só então calcular as regiões exclusivas de um único curso.",
  "enunciado": "Em um grupo de 110 agentes, 54 concluíram o curso de direção defensiva, 46 o de atendimento pré-hospitalar e 38 o de abordagem tática. Sabe-se que 18 concluíram direção defensiva e atendimento pré-hospitalar, 14 direção defensiva e abordagem tática, 12 atendimento pré-hospitalar e abordagem tática, e 6 concluíram os três cursos. Nesse grupo, a quantidade de agentes que concluíram exatamente um desses cursos é inferior ao dobro da quantidade de agentes que concluíram exatamente dois deles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Descontando os 6 agentes dos três cursos de cada interseção dupla, obtêm-se 12, 8 e 6 agentes em cada dupla exclusiva, somando 26 agentes com exatamente dois cursos. Retirando de cada curso suas duas duplas exclusivas e a tripla, encontram-se 28 só em direção defensiva, 22 só em atendimento pré-hospitalar e 18 só em abordagem tática, totalizando 68 agentes com exatamente um curso. O dobro de 26 é 52, e 68 é maior do que 52, não inferior.",
  "pegadinha": "Usar 18, 14 e 12 sem descontar os 6 da interseção tripla, o que infla a soma das duplas e derruba o total de exatamente um curso para 50.",
  "conhecimento": "Para achar as regiões puras de três conjuntos, subtrai-se primeiro a tripla de cada interseção dupla e depois todas as interseções internas de cada conjunto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-05-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com conjuntos",
  "subassunto": "Complementar e leis de De Morgan",
  "dificuldade": 5,
  "raciocinio": "Encontrar n(A) e n(B) a partir dos complementares e aplicar as duas leis de De Morgan sem inverter união e interseção.",
  "enunciado": "Em um conjunto universo U com 240 elementos, sejam A e B subconjuntos de U, com complementares A' e B' em relação a U, tais que n(A') = 135, n(B') = 110 e n(A ∩ B) = 45. Nessas condições, tem-se que n(A' ∩ B') = 50 e n(A' ∪ B') = 195.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Como U tem 240 elementos, tem-se n(A) = 240 − 135 = 105 e n(B) = 240 − 110 = 130. A união possui n(A ∪ B) = 105 + 130 − 45 = 190 elementos. Pelas leis de De Morgan, A' ∩ B' equivale a (A ∪ B)', logo possui 240 − 190 = 50 elementos. Já A' ∪ B' equivale a (A ∩ B)', totalizando 240 − 45 = 195 elementos.",
  "pegadinha": "Achar que os valores estão trocados por confundir A' ∩ B' com o complementar da interseção e A' ∪ B' com o complementar da união.",
  "conhecimento": "Pelas leis de De Morgan, (A ∪ B)' = A' ∩ B' e (A ∩ B)' = A' ∪ B'.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-06-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com conjuntos",
  "subassunto": "Interseção mínima versus valor exato",
  "dificuldade": 5,
  "raciocinio": "Verificar se o enunciado garante que toda viatura tem pelo menos um equipamento antes de cravar a interseção como exata.",
  "enunciado": "Em uma frota de 120 viaturas, 85 possuem rádio digital e 72 possuem câmera embarcada. Com base apenas nessas informações, conclui-se que exatamente 37 viaturas estão equipadas com rádio digital e câmera embarcada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A conta 85 + 72 − 120 = 37 fornece apenas o número mínimo de viaturas com os dois equipamentos, pois a união não pode ultrapassar 120. Como o texto não informa se existem viaturas sem nenhum dos dois equipamentos, a interseção pode ser maior que 37, chegando ao máximo de 72. Afirmar que existem exatamente 37 viaturas com ambos os itens transforma um piso em valor único.",
  "pegadinha": "Aplicar n(A) + n(B) − total como se o total da frota fosse obrigatoriamente igual à união dos dois conjuntos.",
  "conhecimento": "Sem conhecer o tamanho da união ou do complementar, n(A) + n(B) − n(U) determina somente o valor mínimo da interseção.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-01-06-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com conjuntos",
  "subassunto": "Intervalo da interseção e máximo do complementar",
  "dificuldade": 5,
  "raciocinio": "Calcular o piso e o teto da interseção e observar que o máximo fora dos dois conjuntos ocorre quando o menor fica contido no maior.",
  "enunciado": "Em um lote de 140 veículos fiscalizados, 95 contam com sensor de fadiga e 80 contam com limitador de velocidade. Sem dados adicionais, o número de veículos com ambos os dispositivos varia de 35 a 80, de modo que, no máximo, 45 veículos não dispõem de nenhum dos dois dispositivos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O menor valor possível para a interseção ocorre quando todos os 140 veículos têm ao menos um dispositivo: 95 + 80 − 140 = 35. O maior valor possível é o tamanho do menor conjunto, 80, quando todos os veículos com limitador também têm sensor de fadiga. Nesse cenário máximo, a união fica reduzida a 95 veículos, deixando exatamente 140 − 95 = 45 veículos sem nenhum dos dois dispositivos.",
  "pegadinha": "Achar que o máximo sem dispositivos seria 140 − 80 = 60 ou supor que o teto da interseção chegaria a 95.",
  "conhecimento": "A interseção máxima iguala o menor conjunto e minimiza a união, maximizando o número de elementos fora dos dois conjuntos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-025-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Três conjuntos com exatamente duas e as três",
  "dificuldade": 5,
  "raciocinio": "Usar a soma das contagens S1 = x + 2y + 3z em vez de jogar “exatamente duas” direto na fórmula de inclusão-exclusão.",
  "enunciado": "Durante uma operação com 180 veículos fiscalizados, 62 apresentaram irregularidade nos pneus, 49 nos faróis e 37 no licenciamento. Constatou-se ainda que 19 veículos tinham exatamente duas dessas irregularidades e 5 tinham todas as três. Nessa operação, menos de 55 veículos não apresentaram nenhuma dessas três irregularidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A soma 62 + 49 + 37 = 148 conta uma vez quem tem uma irregularidade, duas vezes os 19 com exatamente duas e três vezes os 5 com as três. Assim, 148 = x + 2 · 19 + 3 · 5 = x + 53, resultando em 95 veículos com apenas uma irregularidade. A união tem 95 + 19 + 5 = 119 veículos, e os sem nenhuma irregularidade são 180 − 119 = 61, quantidade superior a 55.",
  "pegadinha": "Colocar 19 no lugar da soma das interseções duas a duas (148 − 19 + 5 = 134), achando 46 isentos e caindo abaixo de 55.",
  "conhecimento": "A soma das três interseções duas a duas equivale a “exatamente duas” mais três vezes a interseção tripla.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-025-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Três conjuntos com pelo menos duas versus exatamente duas",
  "dificuldade": 5,
  "raciocinio": "Subtrair os 6 casos triplos dos 21 de “pelo menos duas” para obter “exatamente duas” antes de montar a equação.",
  "enunciado": "Na triagem de 120 processos administrativos, 50 apresentavam falha formal, 42 apresentavam atraso de prazo e 34 apresentavam ausência de assinatura. Sabe-se que 21 processos reuniam pelo menos duas dessas pendências e 6 reuniam todas as três. Nessa triagem, exatamente 78 processos tinham apenas uma dessas pendências e mais de 20 processos não tinham nenhuma delas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Como “pelo menos duas” inclui quem tem duas e quem tem três pendências, há 21 − 6 = 15 processos com exatamente duas pendências. A soma 50 + 42 + 34 = 126 equivale a x + 2 · 15 + 3 · 6 = x + 48, o que fornece x = 78 processos com apenas uma pendência. A união reúne 78 + 15 + 6 = 99 processos, sobrando 120 − 99 = 21 processos sem pendências, valor superior a 20.",
  "pegadinha": "Tratar o número 21 como “exatamente duas”, o que levaria a 66 processos com uma pendência e alteraria toda a união.",
  "conhecimento": "“Pelo menos duas” em três conjuntos corresponde à soma de “exatamente duas” com “as três”.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-026-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Diferença simétrica e retirada de conjunto definido por propriedade",
  "dificuldade": 5,
  "raciocinio": "Excluir os múltiplos de 6 na diferença simétrica e lembrar que tanto 2 quanto 3 saem ao retirar os primos.",
  "enunciado": "Considere o universo U = {1, 2, 3, …, 20} e os subconjuntos A, dos números pares de U; B, dos múltiplos de 3 em U; e C, dos números primos de U. O conjunto D = [(A − B) ∪ (B − A)] − C possui exatamente 8 elementos, dos quais exatamente 2 são ímpares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em U, tem-se A = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20}, B = {3, 6, 9, 12, 15, 18} e C = {2, 3, 5, 7, 11, 13, 17, 19}. A diferença simétrica (A − B) ∪ (B − A) elimina os elementos comuns 6, 12 e 18, resultando em {2, 3, 4, 8, 9, 10, 14, 15, 16, 20}. Ao retirar os primos pertencentes a C, saem 2 e 3, restando D = {4, 8, 9, 10, 14, 15, 16, 20}. Esse conjunto possui 8 elementos, sendo apenas 9 e 15 ímpares.",
  "pegadinha": "Esquecer que 2 é o único número primo par, ou manter 6, 12 e 18 por confundir diferença simétrica com união.",
  "conhecimento": "A diferença simétrica reúne os elementos exclusivos de cada conjunto, excluindo a interseção entre eles.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-026-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Identidade algébrica da diferença simétrica",
  "dificuldade": 5,
  "raciocinio": "Comparar as duas definições equivalentes de diferença simétrica e checar a condição necessária e suficiente para ser vazia.",
  "enunciado": "Para quaisquer conjuntos A e B, a diferença simétrica (A − B) ∪ (B − A) coincide exatamente com o conjunto (A ∪ B) − (A ∩ B), sendo vazia se, e somente se, A = B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Um elemento está em (A − B) ∪ (B − A) quando pertence a um dos conjuntos, mas não ao outro, o que significa exatamente estar na união A ∪ B e fora da interseção A ∩ B. Essa diferença simétrica só fica vazia quando não sobra nenhum elemento exclusivo de A (A − B = ∅, ou seja, A ⊂ B) nem exclusivo de B (B − A = ∅, ou seja, B ⊂ A). As duas inclusões juntas equivalem exatamente à igualdade A = B.",
  "pegadinha": "Achar que basta um conjunto estar contido no outro para a diferença simétrica zerar, ou desconfiar da expressão “se, e somente se”.",
  "conhecimento": "A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B), e A Δ B = ∅ ocorre exclusivamente quando A = B.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-027-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Conjunto vazio como elemento, subconjunto e conjunto das partes",
  "dificuldade": 5,
  "raciocinio": "Notar que ∅ aparece explicitamente listado em M, o que autoriza também {∅} ⊂ M, e contar os 4 elementos de M.",
  "enunciado": "Considere o conjunto M = {2, {3}, {2, 5}, ∅}. Nesse conjunto, valem simultaneamente as relações ∅ ∈ M, ∅ ⊂ M e {∅} ⊂ M, e o conjunto das partes P(M) possui exatamente 16 elementos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O conjunto M possui quatro elementos distintos: 2, {3}, {2, 5} e ∅. Como ∅ está listado dentro de M, vale ∅ ∈ M, e o conjunto unitário formado por esse elemento, {∅}, é subconjunto de M ({∅} ⊂ M). Além disso, ∅ ⊂ M vale para qualquer conjunto por definição. Com 4 elementos, o conjunto das partes P(M) reúne todos os subconjuntos de M, totalizando 2⁴ = 16 elementos.",
  "pegadinha": "Rejeitar {∅} ⊂ M por achar que ∅ nunca pode formar um subconjunto unitário, ou contar 5 elementos separando 2 e 5 dentro de {2, 5}.",
  "conhecimento": "Quando ∅ ∈ M, valem ∅ ∈ M, ∅ ⊂ M e {∅} ⊂ M; e o número de elementos de P(M) é 2ⁿ.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-027-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Diferença entre ∅ e {∅} em inclusão",
  "dificuldade": 5,
  "raciocinio": "Verificar se ∅ (sem chaves) é elemento de K antes de aceitar {∅} ⊂ K.",
  "enunciado": "Considere o conjunto K = {4, {4, 7}, {∅}}. Embora 4 ∈ K e {∅} ∈ K sejam relações verdadeiras, também é verdadeiro que {∅} ⊂ K e que K possui exatamente 8 subconjuntos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os três elementos de K são 4, {4, 7} e {∅}, o que realmente garante 4 ∈ K, {∅} ∈ K e 2³ = 8 subconjuntos. Contudo, para que {∅} ⊂ K fosse verdadeira, o único elemento de {∅} — que é ∅ sem chaves — precisaria pertencer a K. Como ∅ ∉ K, a relação {∅} ⊂ K é falsa; o subconjunto correto formado a partir desse terceiro elemento seria {{∅}} ⊂ K.",
  "pegadinha": "Misturar três afirmações verdadeiras com a confusão clássica entre {∅} ∈ K e {∅} ⊂ K.",
  "conhecimento": "A relação {x} ⊂ K exige que x ∈ K; ter {∅} como elemento garante {{∅}} ⊂ K, mas não {∅} ⊂ K.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-prf14-q20-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Diferença de conjuntos com propriedade negativa",
  "dificuldade": 5,
  "raciocinio": "Ler a dupla negação em A − B: retirar de A quem não é múltiplo de 3 deixa exatamente quem é múltiplo de 3.",
  "enunciado": "Considere os conjuntos A = {x ∈ ℕ | 10 ≤ x ≤ 50 e x é múltiplo de 4} e B = {x ∈ ℕ | x não é múltiplo de 3}. Nessas condições, o conjunto A − B possui exatamente 6 elementos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os múltiplos de 4 entre 10 e 50 formam o conjunto A = {12, 16, 20, 24, 28, 32, 36, 40, 44, 48}, com 10 elementos. Como B reúne os números naturais que não são múltiplos de 3, retirar B de A elimina esses não múltiplos e mantém apenas os elementos de A que são múltiplos de 3. Os números de A divisíveis por 3 são os múltiplos de 12 nesse intervalo: 12, 24, 36 e 48. Logo, A − B possui 4 elementos, e não 6.",
  "pegadinha": "Trocar A − B por A ∩ B e contar os 6 elementos de A que não são múltiplos de 3.",
  "conhecimento": "A diferença A − B contém os elementos de A que não satisfazem a propriedade definidora de B.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-007-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "União e complementar misturando porcentagens e números absolutos",
  "dificuldade": 5,
  "raciocinio": "Converter 65% e 55% de 160 em quantidades absolutas antes de subtrair os 35 da interseção.",
  "enunciado": "Em uma unidade operacional com 160 servidores, 65% utilizam o sistema de consulta Alfa, 55% utilizam o sistema Beta e 35 servidores utilizam ambos os sistemas. Nessa unidade, menos de 5 servidores não utilizam nenhum dos dois sistemas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Calculando as quantidades em relação aos 160 servidores, 65% correspondem a 104 usuários do sistema Alfa e 55% correspondem a 88 usuários do sistema Beta. Pela fórmula da união, o total de servidores que utilizam ao menos um sistema é 104 + 88 − 35 = 157. Subtraindo 157 de 160, restam apenas 3 servidores que não utilizam nenhum dos dois sistemas, número realmente inferior a 5.",
  "pegadinha": "Confundir 35 servidores com 35% do efetivo, calculando 65% + 55% − 35% = 85% e achando 24 servidores fora da união.",
  "conhecimento": "Antes de aplicar n(A ∪ B) = n(A) + n(B) − n(A ∩ B), todas as parcelas devem estar na mesma unidade (todas em quantidade ou todas em percentual).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-019-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Técnica de preenchimento do diagrama de Venn de três conjuntos",
  "dificuldade": 5,
  "raciocinio": "Conferir se o método descrito desconta a interseção tripla já no preenchimento das interseções duplas.",
  "enunciado": "Ao montar o diagrama de Venn de três conjuntos A, B e C a partir das cardinalidades n(A), n(B), n(C), n(A ∩ B), n(A ∩ C), n(B ∩ C) e n(A ∩ B ∩ C), deve-se preencher primeiro a interseção central n(A ∩ B ∩ C) e, em seguida, lançar nas três regiões de interseção dupla exclusiva os valores integrais de n(A ∩ B), n(A ∩ C) e n(B ∩ C), descontando-se o valor central apenas ao calcular as regiões exclusivas de cada conjunto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O preenchimento de dentro para fora realmente começa pela interseção central n(A ∩ B ∩ C). Porém, cada interseção dupla fornecida no enunciado, como n(A ∩ B), já engloba os elementos da região central. Por isso, ao preencher cada região de interseção dupla exclusiva, é obrigatório subtrair n(A ∩ B ∩ C) logo nessa etapa, evitando contagem repetida do núcleo central.",
  "pegadinha": "Acertar o começo do procedimento (“de dentro para fora”) e deixar passar o erro de alocar os valores integrais nas duplas exclusivas.",
  "conhecimento": "No diagrama de três conjuntos, cada interseção dupla exclusiva recebe n(X ∩ Y) − n(A ∩ B ∩ C) antes do cálculo das regiões de um só conjunto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-020-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "União de dois conjuntos com relação algébrica na interseção",
  "dificuldade": 5,
  "raciocinio": "Traduzir “apenas Y” como 66 − k (e não 66) para achar a interseção k e depois calcular a união.",
  "enunciado": "Em um levantamento interno com servidores de um órgão público, 78 utilizam o aplicativo X, 66 utilizam o aplicativo Y e o número de servidores que utilizam ambos é igual à metade do número de servidores que utilizam apenas o aplicativo Y. Nessas condições, mais de 115 servidores utilizam pelo menos um desses dois aplicativos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Chamando de k o número de servidores que utilizam ambos os aplicativos, quem usa apenas Y corresponde a 66 − k. A condição do enunciado gera k = (66 − k) / 2, de onde vem 3k = 66 e k = 22. Pela fórmula da união, o total de servidores que utilizam pelo menos um dos aplicativos é 78 + 66 − 22 = 122, quantidade realmente superior a 115.",
  "pegadinha": "Tomar a metade de 66 (achando k = 33) em vez da metade de “apenas Y”, o que reduziria a união para 111 e inverteria o julgamento.",
  "conhecimento": "Em dois conjuntos, n(Y) é a soma da região exclusiva n(Y − X) com a interseção n(X ∩ Y).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-01-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "União de dois conjuntos com frações e complementar",
  "dificuldade": 5,
  "raciocinio": "Descontar primeiro o 1/6 fora dos módulos para achar a união real e só então descobrir a interseção e a parte exclusiva.",
  "enunciado": "Em uma turma com 180 alunos de um curso de formação, 2/3 concluíram o módulo de legislação, 5/9 concluíram o módulo de primeiros socorros e 1/6 não concluiu nenhum desses dois módulos. Nessa turma, o número de alunos que concluíram ambos os módulos é inferior ao número de alunos que concluíram apenas o módulo de legislação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No total de 180 alunos, 2/3 correspondem a 120 em legislação, 5/9 correspondem a 100 em primeiros socorros e 1/6 corresponde a 30 alunos sem nenhum módulo. Logo, a união reúne 180 − 30 = 150 alunos, e a interseção é 120 + 100 − 150 = 70 alunos com ambos os módulos. Quem concluiu apenas legislação totaliza 120 − 70 = 50 alunos, portanto 70 é superior a 50, e não inferior.",
  "pegadinha": "Esquecer de subtrair os 30 alunos fora dos módulos, achando interseção igual a 40 e apenas legislação igual a 80, o que inverte a desigualdade.",
  "conhecimento": "A união equivale ao universo menos os elementos externos, e a interseção sai de n(A) + n(B) − n(A ∪ B).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-02-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Três conjuntos com percentual de exatamente uma região",
  "dificuldade": 5,
  "raciocinio": "Achar as três regiões exclusivas de um só conjunto devolvendo a interseção tripla e comparar a soma com 55% de 120.",
  "enunciado": "Em uma equipe de 120 agentes, 52 possuem habilitação em pilotagem de drone, 48 em condução de motocicleta e 40 em inspeção de cargas perigosas. Sabe-se que 18 possuem habilitação em drone e motocicleta, 15 em drone e cargas perigosas, 13 em motocicleta e cargas perigosas, e 7 possuem as três habilitações. Nessa equipe, mais de 55% dos agentes possuem exatamente uma dessas três habilitações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Descontando os 7 agentes com as três habilitações de cada dupla, obtêm-se 11 só em drone e motocicleta, 8 só em drone e cargas e 6 só em motocicleta e cargas. Calculando as regiões de apenas uma habilitação, há 52 − 11 − 8 − 7 = 26 só em drone, 48 − 11 − 6 − 7 = 24 só em motocicleta e 40 − 8 − 6 − 7 = 19 só em cargas, somando 69 agentes. Como 55% de 120 equivale a 66 agentes, os 69 representam 57,5%, superando 55%.",
  "pegadinha": "Subtrair as duplas cheias de cada total sem devolver os 7 da tripla, achando 48 agentes (40%) e julgando a afirmação falsa.",
  "conhecimento": "Cada região exclusiva de um conjunto em três círculos vale n(A) − n(A ∩ B) − n(A ∩ C) + n(A ∩ B ∩ C).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-03-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Mínimo e máximo da interseção de três conjuntos",
  "dificuldade": 5,
  "raciocinio": "Somar os complementares para minimizar a interseção tripla e usar o menor conjunto como limite máximo.",
  "enunciado": "Em uma unidade com 50 servidores, 42 concluíram o curso de abordagem, 38 concluíram o de primeiros socorros e 35 concluíram o de direção defensiva. Sem informações adicionais, o número de servidores que concluíram os três cursos simultaneamente varia de 15 a 35, inclusive.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O teto para a interseção dos três conjuntos é o tamanho do menor deles, ou seja, 35 servidores. Para o mínimo, somam-se os que não fizeram cada curso: 8 não fizeram abordagem, 12 não fizeram primeiros socorros e 15 não fizeram direção defensiva. No pior caso, esses três grupos não se sobrepõem e somam 8 + 12 + 15 = 35 servidores sem ao menos um curso, garantindo no mínimo 50 − 35 = 15 servidores com os três cursos.",
  "pegadinha": "Tentar aplicar a fórmula de dois conjuntos subtraindo 50 uma única vez, ou achar que o mínimo poderia ser zero sem testar os complementares.",
  "conhecimento": "O mínimo da interseção de três conjuntos é max(0, n(A) + n(B) + n(C) − 2 · n(U)), e o máximo é o menor entre n(A), n(B) e n(C).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-05-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Subconjuntos com pelo menos dois elementos e letras repetidas",
  "dificuldade": 5,
  "raciocinio": "Eliminar as letras repetidas de ASSINATURA para achar 2^7 e descontar tanto o vazio quanto os 7 subconjuntos unitários.",
  "enunciado": "Seja L o conjunto formado pelas letras da palavra ASSINATURA. O número de subconjuntos de L que possuem pelo menos dois elementos é superior a 120.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Em um conjunto, elementos repetidos entram uma única vez, então L = {A, I, N, R, S, T, U}, com 7 elementos distintos. O total de subconjuntos de L é 2⁷ = 128. Para ficar apenas com os subconjuntos que têm pelo menos dois elementos, retiram-se o conjunto vazio (1) e os subconjuntos unitários (7), restando 128 − 1 − 7 = 120. Como o resultado exato é 120, afirmar que é superior a 120 é incorreto.",
  "pegadinha": "Esquecer de descontar o conjunto vazio (achando 121) ou contar as 10 letras com repetição (achando 1013).",
  "conhecimento": "Elementos repetidos não aumentam a cardinalidade do conjunto, e subconjuntos com pelo menos dois elementos totalizam 2ⁿ − n − 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-06-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Condição necessária para aditividade da união",
  "dificuldade": 5,
  "raciocinio": "Testar um contraexemplo com dois conjuntos que têm interseção parcial sem que um contenha o outro.",
  "enunciado": "Para quaisquer conjuntos finitos A e B, a igualdade n(A ∪ B) = n(A) + n(B) verifica-se sempre que nenhum dos dois conjuntos estiver contido no outro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Dois conjuntos podem não estar contidos um no outro e, ainda assim, compartilhar elementos. Por exemplo, se A = {1, 2} e B = {2, 3}, nenhum contém o outro, mas n(A ∪ B) = 3, valor diferente de n(A) + n(B) = 4. A soma direta só iguala a união quando A e B são disjuntos, isto é, quando A ∩ B = ∅.",
  "pegadinha": "Usar o termo restritivo “sempre que” com uma condição que afasta apenas a inclusão total, mas não elimina a interseção parcial.",
  "conhecimento": "A igualdade n(A ∪ B) = n(A) + n(B) vale se, e somente se, A e B forem conjuntos disjuntos (n(A ∩ B) = 0).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-06-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Diferença e complementar da união em universo finito",
  "dificuldade": 5,
  "raciocinio": "Determinar explicitamente os elementos de (A ∪ B)ᶜ e de A − B para conferir quantidade e soma.",
  "enunciado": "Considere o universo U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12} e os subconjuntos A = {2, 4, 6, 8, 10, 12} e B = {1, 2, 3, 4, 5, 6}. Nesse contexto, o complementar de A ∪ B em relação a U tem exatamente a mesma quantidade de elementos que A − B, e a soma dos elementos de (A ∪ B)ᶜ é inferior à soma dos elementos de A − B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A união A ∪ B reúne {1, 2, 3, 4, 5, 6, 8, 10, 12}, logo o seu complementar em U é (A ∪ B)ᶜ = {7, 9, 11}, que possui 3 elementos e soma igual a 27. Já a diferença A − B reúne os elementos de A que não pertencem a B, resultando em {8, 10, 12}, também com 3 elementos e soma igual a 30. Portanto, ambos têm a mesma quantidade de elementos e 27 é realmente menor que 30.",
  "pegadinha": "Trocar A − B por B − A ({1, 3, 5}, de soma 9), o que inverteria a comparação entre as somas.",
  "conhecimento": "A − B reúne os elementos exclusivos de A, enquanto (A ∪ B)ᶜ reúne os elementos do universo que não pertencem a A nem a B.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-07-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Tabela de dupla entrada com percentuais condicionados",
  "dificuldade": 5,
  "raciocinio": "Aplicar 35% apenas sobre o número de mulheres (60) e calcular o percentual final sobre os homens (90).",
  "enunciado": "Em uma turma com 150 alunos de um curso de formação, 60% são homens e 84 alunos possuem habilitação na categoria D. Sabendo-se que 35% das mulheres dessa turma possuem habilitação na categoria D, conclui-se que mais de 30% dos homens não possuem essa habilitação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Com 60% de homens entre 150 alunos, há 90 homens e 60 mulheres na turma. As mulheres com categoria D correspondem a 35% de 60, ou seja, 21 mulheres, deixando 84 − 21 = 63 homens com essa habilitação. Assim, os homens sem categoria D são 90 − 63 = 27, o que representa 27 / 90 = 30% exatos dos homens. Como a taxa é exatamente 30%, dizer que ultrapassa 30% está incorreto.",
  "pegadinha": "Confundir o resultado exato de 30% com “mais de 30%”, ou trocar os 27 homens sem habilitação pelas 39 mulheres sem habilitação.",
  "conhecimento": "Em problemas de tabela 2×2, cada percentual deve ser aplicado exatamente ao grupo de referência indicado no enunciado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-09-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Complementar, diferença e leis de De Morgan",
  "dificuldade": 5,
  "raciocinio": "Conferir separadamente n(Mᶜ ∩ T) = n(T − M) e n(Mᶜ ∪ Tᶜ) = n((M ∩ T)ᶜ), sem trocar união por interseção.",
  "enunciado": "Em um efetivo de 80 agentes, 36 são especialistas em trânsito (conjunto M), 42 são instrutores de tiro (conjunto T) e 14 acumulam ambas as funções. Representando por Xᶜ o complementar de um conjunto X nesse efetivo, tem-se que n(Mᶜ ∩ T) = 28 e n(Mᶜ ∪ Tᶜ) = 16.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O conjunto Mᶜ ∩ T representa os instrutores de tiro que não são especialistas em trânsito, totalizando 42 − 14 = 28 agentes, de modo que a primeira igualdade está certa. Contudo, pela lei de De Morgan, Mᶜ ∪ Tᶜ equivale a (M ∩ T)ᶜ, reunindo todos os agentes fora da interseção: 80 − 14 = 66. O número 16 corresponde a n(Mᶜ ∩ Tᶜ), isto é, aos agentes fora da união.",
  "pegadinha": "Acertar a primeira igualdade para baixar a guarda e atribuir a Mᶜ ∪ Tᶜ o valor de Mᶜ ∩ Tᶜ.",
  "conhecimento": "Mᶜ ∩ T = T − M, enquanto Mᶜ ∪ Tᶜ = (M ∩ T)ᶜ e Mᶜ ∩ Tᶜ = (M ∪ T)ᶜ.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-09-2",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Conjuntos",
  "subassunto": "Complementar da diferença de conjuntos",
  "dificuldade": 5,
  "raciocinio": "Reescrever A − B como A ∩ Bᶜ e aplicar a lei de De Morgan sobre o complementar.",
  "enunciado": "Para quaisquer subconjuntos A e B de um conjunto universo U, sendo Aᶜ o complementar de A em relação a U, o complementar da diferença A − B em relação a U coincide com o conjunto Aᶜ ∪ B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A diferença A − B reúne os elementos que estão em A e não estão em B, podendo ser escrita como A ∩ Bᶜ. Ao tomar o complementar dessa interseção pela lei de De Morgan, a interseção vira união e cada termo é complementado: (A ∩ Bᶜ)ᶜ = Aᶜ ∪ (Bᶜ)ᶜ. Como o complementar do complementar de B é o próprio B, chega-se exatamente a Aᶜ ∪ B.",
  "pegadinha": "Imaginar que o complementar de A − B seria B − A ou Aᶜ ∩ B por fazer a negação de forma intuitiva sem aplicar De Morgan.",
  "conhecimento": "Como A − B = A ∩ Bᶜ, vale a identidade (A − B)ᶜ = Aᶜ ∪ B.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q12-1",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Operações com conjuntos",
  "subassunto": "União, interseção e diferença com três conjuntos",
  "dificuldade": 5,
  "raciocinio": "Calcular os dois conjuntos passo a passo e observar o destino do elemento 4, que pertence simultaneamente a X, Y e Z.",
  "enunciado": "Considere os conjuntos X = {1, 2, 3, 4, 5}, Y = {3, 4, 5, 6, 7} e Z = {2, 4, 6, 8}. Nessas condições, os conjuntos (X ∪ Y) − (X ∩ Z) e (X − Z) ∪ Y são idênticos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No primeiro caso, X ∪ Y = {1, 2, 3, 4, 5, 6, 7} e X ∩ Z = {2, 4}, logo a diferença (X ∪ Y) − (X ∩ Z) resulta em {1, 3, 5, 6, 7}. No segundo caso, X − Z = {1, 3, 5}, e sua união com Y = {3, 4, 5, 6, 7} produz {1, 3, 4, 5, 6, 7}. Como o elemento 4 pertence ao segundo conjunto mas foi removido do primeiro, os dois conjuntos não são idênticos.",
  "pegadinha": "Supor algebricamente que retirar X ∩ Z de X ∪ Y equivale a tirar Z apenas de X antes de unir com Y, ignorando os elementos de X ∩ Y ∩ Z.",
  "conhecimento": "A diferença em relação a uma união retira os elementos subtraídos de ambos os termos: (X ∪ Y) − W = (X − W) ∪ (Y − W).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-01-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números irracionais",
  "subassunto": "Operações entre racionais e irracionais",
  "dificuldade": 5,
  "raciocinio": "Testar o caso x = 0 no produto de um racional por um irracional.",
  "enunciado": "Considere que x seja um número racional e y seja um número irracional. Nessa situação, tanto a soma x + y quanto o produto x · y resultam, necessariamente, em números irracionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A soma de um número racional com um irracional é realmente sempre irracional, pois, se fosse racional, a diferença entre ela e x tornaria y racional. Porém, no produto x · y, o enunciado não excluiu o zero como valor possível para x. Quando x = 0, o resultado é 0 · y = 0, que é um número racional. Logo, o produto só é obrigatoriamente irracional quando o fator racional é diferente de zero.",
  "pegadinha": "O enunciado acerta a soma para baixar a guarda e omite a exigência de que o racional x seja não nulo no produto.",
  "conhecimento": "O produto de um número racional por um irracional só é sempre irracional se o racional for diferente de zero.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-01-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números irracionais",
  "subassunto": "Soma e produto simultâneos de irracionais",
  "dificuldade": 5,
  "raciocinio": "Buscar dois irracionais opostos, como √2 e −√2, para testar soma e produto ao mesmo tempo.",
  "enunciado": "Existem pares de números irracionais distintos cuja soma e cujo produto resultam, simultaneamente, em números inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Tomando os números irracionais distintos √2 e −√2, a soma deles vale √2 + (−√2) = 0, que é um número inteiro. O produto desse mesmo par vale √2 · (−√2) = −2, que também é um número inteiro. O mesmo ocorre com pares conjugados como 2 + √3 e 2 − √3, cuja soma é 4 e cujo produto é 1. Assim, a existência desses pares confirma a afirmação.",
  "pegadinha": "A palavra “simultaneamente” faz parecer impossível eliminar a parte irracional nas duas operações ao mesmo tempo.",
  "conhecimento": "O conjunto dos números irracionais não é fechado para a adição nem para a multiplicação, e pares opostos ou conjugados podem gerar inteiros nas duas operações.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-02-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números racionais",
  "subassunto": "Fração geratriz irredutível de dízima composta",
  "dificuldade": 5,
  "raciocinio": "Montar a geratriz com denominador 990, simplificar até ficar irredutível e só então calcular p − q.",
  "enunciado": "Ao escrever a dízima periódica 1,2454545… na forma de fração irredutível p/q, com p e q inteiros positivos, obtém-se que a diferença p − q é igual a 27.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na dízima composta 1,2454545…, a parte que não se repete depois da vírgula é 2 (um algarismo) e o período é 45 (dois algarismos). Fazendo x = 1,2454545…, temos 1000x = 1245,4545… e 10x = 12,4545…, de modo que 990x = 1245 − 12 = 1233. Dividindo numerador e denominador por 9, obtém-se a fração irredutível 137/110, já que 137 não divide por 2, 5 ou 11. Portanto, p = 137, q = 110 e p − q = 137 − 110 = 27.",
  "pegadinha": "Esquecer de simplificar 1233/990 por 9 leva à diferença falsa 243, e tratar o 2 como parte do período erra o denominador.",
  "conhecimento": "Na dízima periódica composta, o denominador inicial tem um 9 para cada algarismo do período seguido de um 0 para cada algarismo do antiperíodo, devendo-se simplificar ao final.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-02-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números racionais",
  "subassunto": "Operação entre dízima composta e dízima simples",
  "dificuldade": 5,
  "raciocinio": "Converter cada dízima separadamente para fração antes de somar e conferir a simplificação.",
  "enunciado": "Ao somar as dízimas periódicas 0,2333… e 0,232323… e escrever o resultado como fração irredutível, o denominador obtido é igual a 99.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira dízima é composta, pois apenas o 3 se repete, logo 0,2333… = (23 − 2)/90 = 21/90 = 7/30. A segunda é simples, com período 23, valendo 0,232323… = 23/99. Somando as frações com o mínimo múltiplo comum 990, obtemos 7/30 + 23/99 = (231 + 230)/990 = 461/990. Como 461 não é divisível por 2, 3, 5 nem 11, a fração já é irredutível e seu denominador é 990, não 99.",
  "pegadinha": "Confundir 0,2333… com uma dízima simples de dois algarismos induz a usar denominador 99 nas duas parcelas.",
  "conhecimento": "Dízimas compostas geram zeros no denominador (como 90), enquanto dízimas simples geram apenas noves (como 99).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-03-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Par e ímpar",
  "subassunto": "Paridade e divisibilidade por fatoração",
  "dificuldade": 5,
  "raciocinio": "Fatorar n³ − n como produto de três inteiros consecutivos e lembrar que zero e negativos mantêm a regra.",
  "enunciado": "Para qualquer número inteiro n, inclusive valores negativos ou zero, o valor da expressão n³ − n é sempre um número par divisível por 3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Fatorando a expressão, obtemos n³ − n = n(n² − 1) = (n − 1) · n · (n + 1), que é o produto de três números inteiros consecutivos. Em qualquer sequência de três inteiros seguidos, pelo menos um é múltiplo de 2 e exatamente um é múltiplo de 3, garantindo que o produto seja sempre múltiplo de 6. A regra vale também para n = 0 ou n = −1, que resultam em 0 (número par e divisível por 3), e para negativos como n = −2, que resulta em −6.",
  "pegadinha": "A menção explícita a valores negativos e ao zero faz o candidato duvidar se zero é par e divisível por 3.",
  "conhecimento": "O produto de três inteiros consecutivos é sempre divisível por 6, e o número zero é par e múltiplo de qualquer inteiro não nulo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-03-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Par e ímpar",
  "subassunto": "Paridade versus primalidade em expressões",
  "dificuldade": 5,
  "raciocinio": "Fatorar n² + n para confirmar a paridade e testar inteiros além de 1, 2 e 3 para checar se é sempre primo.",
  "enunciado": "Para todo número inteiro positivo n, a expressão n² + n + 1 resulta sempre em um número ímpar e primo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como n² + n = n(n + 1) é o produto de dois inteiros consecutivos, ele é sempre par, o que torna n² + n + 1 sempre ímpar. Porém, a segunda parte da afirmação falha porque nem todo valor gerado é primo. Embora n = 1, 2 e 3 gerem os primos 3, 7 e 13, para n = 4 obtemos 4² + 4 + 1 = 21, que é divisível por 3 e por 7.",
  "pegadinha": "Os três primeiros testes (n = 1, 2 e 3) geram apenas números primos, induzindo a generalização apressada antes de testar n = 4.",
  "conhecimento": "Uma afirmação com “para todo” e “sempre” é derrubada por um único contraexemplo numérico.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-04-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Classificação dos números",
  "subassunto": "Simplificação de radicais e dízima de período 9",
  "dificuldade": 5,
  "raciocinio": "Simplificar √3 · √12, converter 4,999… em 5 e calcular a raiz exata de 0,16 antes de classificar.",
  "enunciado": "O número real √3 · √12 − 4,999… pertence ao conjunto dos números naturais, enquanto o número −√0,16 pertence ao conjunto dos números racionais não inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No primeiro número, temos √3 · √12 = √36 = 6, e a dízima 4,999… equivale exatamente a 4 + 9/9 = 5, resultando em 6 − 5 = 1, que é um número natural. No segundo número, 0,16 = 16/100, logo −√0,16 = −4/10 = −0,4. Como −0,4 pode ser escrito como a fração −2/5 e não é um número inteiro, ele pertence ao conjunto dos racionais não inteiros.",
  "pegadinha": "A presença de radicais e de uma dízima periódica leva a supor que o primeiro resultado não é exato ou que a dízima 4,999… é estritamente menor que 5.",
  "conhecimento": "A classificação de um número deve ser feita somente após simplificar a expressão, lembrando que uma dízima de período 9 equivale ao inteiro imediatamente superior.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-04-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Classificação dos números",
  "subassunto": "Raiz quadrada de números decimais",
  "dificuldade": 5,
  "raciocinio": "Reescrever cada decimal como fração de potência de 10 e verificar se tanto o numerador quanto o denominador têm raiz exata.",
  "enunciado": "Os números reais √0,04 e √0,4 pertencem ambos ao conjunto dos números racionais, pois 4 é um quadrado perfeito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para o primeiro número, 0,04 = 4/100, e como tanto 4 quanto 100 têm raiz exata, obtemos √0,04 = 2/10 = 0,2, que é racional. Já no segundo número, 0,4 = 4/10, o que dá √0,4 = 2/√10. Como 10 não é um quadrado perfeito, √10 é irracional, tornando √0,4 um número irracional e invalidando a afirmação.",
  "pegadinha": "Olhar apenas para o algarismo 4 e esquecer que a quantidade de casas decimais precisa ser par para que o denominador seja potência par de 10.",
  "conhecimento": "A raiz quadrada de um decimal exato só é racional quando, na forma de fração irredutível, numerador e denominador são quadrados perfeitos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-05-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Intervalos reais",
  "subassunto": "Contagem de inteiros na diferença simétrica de intervalos",
  "dificuldade": 5,
  "raciocinio": "Conferir os extremos abertos: o valor que falta em um intervalo permanece na diferença feita a partir do outro.",
  "enunciado": "Considerando os intervalos reais A = [−3, 4[ e B = ]0, 6], o conjunto (A − B) ∪ (B − A) contém exatamente cinco números inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os inteiros de A são −3, −2, −1, 0, 1, 2 e 3, enquanto os inteiros de B são 1, 2, 3, 4, 5 e 6. Como 0 está em A mas não está em B (extremo aberto), a diferença A − B = [−3, 0] mantém quatro inteiros: −3, −2, −1 e 0. Da mesma forma, como 4 está em B mas não está em A, a diferença B − A = [4, 6] mantém três inteiros: 4, 5 e 6. Somando as duas partes disjuntas, o conjunto possui 7 números inteiros, e não cinco.",
  "pegadinha": "Descartar os extremos 0 e 4 por vê-los abertos no intervalo oposto reduz falsamente a contagem de 7 para 5.",
  "conhecimento": "Na diferença de intervalos, um extremo aberto no conjunto subtraído não pertence a ele e, por isso, não é retirado do conjunto original.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-05-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Intervalos reais",
  "subassunto": "Diferença de intervalos com extremo fechado",
  "dificuldade": 5,
  "raciocinio": "Verificar que um extremo fechado em N é efetivamente removido de M, tornando-se aberto em M − N.",
  "enunciado": "Sejam os intervalos reais M = [−4, 2] e N = [−1, 5[. Nessas condições, o intervalo M − N é igual a [−4, −1[ e possui exatamente três números inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para obter M − N, retiramos de M todos os números reais que pertencem a N, isto é, todos os valores de −1 (inclusive) até 2. Como −1 é extremo fechado em N, ele é removido de M, deixando a extremidade aberta em −1 e resultando em M − N = [−4, −1[. Os números inteiros contidos nesse intervalo são −4, −3 e −2, totalizando exatamente três inteiros.",
  "pegadinha": "Confundir a inversão de colchetes na diferença e incluir o −1 na contagem levaria a quatro inteiros.",
  "conhecimento": "Quando o extremo pertence ao intervalo subtraído (fechado), ele sai do resultado e passa a ser representado como extremo aberto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-06-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números racionais",
  "subassunto": "Posição de algarismos na dízima de fração",
  "dificuldade": 5,
  "raciocinio": "Encontrar o período de 3/7, dividir as posições por 6 e lembrar que resto zero indica o último algarismo do período.",
  "enunciado": "Na representação decimal da fração 3/7, a soma dos algarismos que ocupam a 2026ª e a 2028ª casas decimais após a vírgula é igual a 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Efetuando a divisão de 3 por 7, encontra-se a dízima periódica 0,428571428571…, cujo período tem 6 algarismos (4, 2, 8, 5, 7 e 1). Dividindo 2026 por 6, obtém-se quociente 337 e resto 4, o que aponta para o 4º algarismo do período: 5. Já 2028 dividido por 6 resulta em 338 com resto 0, indicando o último algarismo do período: 1. Somando os dois valores, tem-se 5 + 1 = 6.",
  "pegadinha": "Interpretar o resto zero de 2028 ÷ 6 como o primeiro algarismo do período (4) em vez do último (1) gera a soma errada 9.",
  "conhecimento": "Em uma dízima periódica simples, o resto da divisão da posição pelo tamanho do período indica o algarismo, e resto zero corresponde sempre ao último termo do ciclo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-02-06-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Números racionais",
  "subassunto": "Posição de algarismo em dízima composta",
  "dificuldade": 5,
  "raciocinio": "Subtrair a quantidade de algarismos do antiperíodo antes de dividir a posição pelo tamanho do período.",
  "enunciado": "Na dízima periódica composta 0,23147147…, o algarismo que ocupa a 100ª casa decimal após a vírgula é igual a 1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nessa dízima, os dois primeiros algarismos após a vírgula (2 e 3) não se repetem, e só a partir da 3ª casa começa o período 147, de tamanho 3. Descontando as 2 casas do antiperíodo, a 100ª casa total corresponde à 98ª posição dentro da parte periódica. Dividindo 98 por 3, temos 98 = 3 · 32 + 2, de modo que o resto 2 aponta para o 2º algarismo do período 147, que é 4, e não 1.",
  "pegadinha": "Dividir 100 diretamente por 3 sem descontar as duas casas do antiperíodo dá resto 1 e aponta falsamente para o algarismo 1.",
  "conhecimento": "Em dízimas compostas, é obrigatório subtrair o número de casas do antiperíodo antes de aplicar a divisão pelo tamanho do período.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q32-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Contagem de múltiplos com exclusão via mmc",
  "dificuldade": 5,
  "raciocinio": "Usar mmc(4, 6) = 12 e mmc(12, 9) = 36, e checar atentamente a palavra “superior”.",
  "enunciado": "Em uma rodovia federal, um posto de fiscalização cadastrou 1.800 equipamentos numerados consecutivamente de 1 a 1.800. Nessa numeração, a quantidade de equipamentos com número múltiplo simultâneo de 4 e de 6, mas não múltiplo de 9, é superior a 100.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Um número múltiplo de 4 e de 6 ao mesmo tempo é múltiplo do mínimo múltiplo comum mmc(4, 6) = 12, havendo 1.800 ÷ 12 = 150 equipamentos nessa condição. Desses, os que também são múltiplos de 9 são os múltiplos de mmc(12, 9) = 36, totalizando 1.800 ÷ 36 = 50 equipamentos. Subtraindo esses casos, restam exatamente 150 − 50 = 100 equipamentos. Como 100 é igual a 100, e não superior a 100, a afirmação falha.",
  "pegadinha": "Multiplicar 12 por 9 em vez de calcular mmc(12, 9) = 36 faz excluir apenas 16 números e obter 134, além da armadilha do limite exato em “superior a 100”.",
  "conhecimento": "Ser múltiplo simultâneo de dois inteiros equivale a ser múltiplo do mmc entre eles, e “superior a k” exige resultado estritamente maior que k.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q32-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Múltiplos em intervalo com início acima de 1",
  "dificuldade": 5,
  "raciocinio": "Descontar os múltiplos até 99 (não até 100) e subtrair a interseção pelos múltiplos de mmc(6, 10) = 30.",
  "enunciado": "Entre os números inteiros de 100 a 500, inclusive ambos os extremos, há exatamente 95 números que são múltiplos de 6 ou de 10.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para contar os múltiplos de 100 a 500, subtraímos os múltiplos até 99 dos múltiplos até 500. Assim, há ⌊500/6⌋ − ⌊99/6⌋ = 83 − 16 = 67 múltiplos de 6 e ⌊500/10⌋ − ⌊99/10⌋ = 50 − 9 = 41 múltiplos de 10. Como os múltiplos simultâneos de 6 e 10 são os múltiplos de mmc(6, 10) = 30, descontamos a repetição: ⌊500/30⌋ − ⌊99/30⌋ = 16 − 3 = 13. Pelo princípio da inclusão-exclusão, o total é 67 + 41 − 13 = 95.",
  "pegadinha": "Usar ⌊100/10⌋ em vez de ⌊99/10⌋ exclui indevidamente o número 100, e usar 60 no lugar de mmc(6, 10) = 30 erra o desconto da interseção.",
  "conhecimento": "Para contar múltiplos de k em [a, b], calcula-se ⌊b/k⌋ − ⌊(a − 1)/k⌋, descontando na união os múltiplos do mmc dos divisores.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q36-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Restos com a mesma falta e restrição de mínimo",
  "dificuldade": 5,
  "raciocinio": "Perceber que faltam 3 cones em todas as divisões, achar N = 60k − 3 e aplicar a condição N > 100.",
  "enunciado": "Em um depósito policial, há mais de 100 cones de sinalização. Se forem agrupados de 4 em 4, sobra 1 cone; de 6 em 6, sobram 3; e de 10 em 10, sobram 7. Nessas condições, a soma dos algarismos da menor quantidade possível de cones nesse depósito é igual a 9.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em todas as divisões, faltam exatamente 3 cones para fechar grupos exatos, pois 4 − 1 = 6 − 3 = 10 − 7 = 3. Isso significa que N + 3 é múltiplo comum de 4, 6 e 10, cujo mínimo múltiplo comum é mmc(4, 6, 10) = 60. Logo, os valores possíveis de N são 60 − 3 = 57, 120 − 3 = 117, 180 − 3 = 177 e assim por diante. Como o depósito tem mais de 100 cones, o menor valor possível é 117, cuja soma dos algarismos vale 1 + 1 + 7 = 9.",
  "pegadinha": "Ignorar a restrição de “mais de 100” leva ao valor 57 (soma 12), e somar 3 em vez de subtrair leva a 123 (soma 6).",
  "conhecimento": "Quando a diferença entre cada divisor e seu resto é constante (igual a f), a quantidade tem a forma N = k · mmc − f.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q36-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Falta constante versus resto constante no mmc",
  "dificuldade": 5,
  "raciocinio": "Verificar que faltam 2 documentos para completar cada divisão exata, logo subtrai-se 2 do mmc(5, 6, 8) = 120.",
  "enunciado": "Considere que um lote de N documentos administrativos, ao ser distribuído igualmente em 5 pastas, deixe 3 documentos de sobra; em 6 pastas, deixe 4 de sobra; e em 8 pastas, deixe 6 de sobra. Nessa situação, o menor valor possível para N é superior a 120.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A diferença entre cada divisor e a sobra correspondente é sempre 2, já que 5 − 3 = 6 − 4 = 8 − 6 = 2. Assim, somar 2 documentos ao lote torna N + 2 divisível simultaneamente por 5, 6 e 8, isto é, múltiplo de mmc(5, 6, 8) = 120. O menor valor positivo para N é, portanto, 120 − 2 = 118, o qual confirma os restos 3, 4 e 6 nas três divisões. Como 118 é inferior a 120, a afirmação não se sustenta.",
  "pegadinha": "Confundir a regra da falta constante (mmc − 2 = 118) com a do resto constante (mmc + 2 = 122) faz marcar o item como certo.",
  "conhecimento": "Quando faltam f unidades para a divisão exata por vários divisores, o menor valor positivo é o mmc menos f, e não mais f.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-08-1",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Interseção e diferença de intervalos reais",
  "dificuldade": 5,
  "raciocinio": "Conferir cada extremo separadamente, notando que 4 não pertence a P e, por isso, permanece em Q − P.",
  "enunciado": "Considerando os intervalos reais P = [−3, 4) e Q = (0, 7], tem-se que P ∩ Q = (0, 4) e Q − P = (4, 7].",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A interseção P ∩ Q reúne os números que pertencem simultaneamente a ambos os intervalos, sendo realmente (0, 4), pois 0 não está em Q e 4 não está em P. Contudo, na diferença Q − P, retiram-se de Q apenas os valores que pertencem a P. Como o número 4 pertence a Q mas está excluído de P, ele não é retirado e continua no resultado. Logo, Q − P = [4, 7], e não (4, 7].",
  "pegadinha": "A primeira igualdade é verdadeira para baixar a guarda, escondendo o erro em um único parêntese aberto no extremo 4 de Q − P.",
  "conhecimento": "Na diferença Q − P, um ponto de fronteira que pertence a Q e está aberto em P entra fechado no intervalo resultante.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a04-08-2",
  "materia": "rlm",
  "aula": "rlm-02",
  "topico": "Conjuntos numéricos",
  "subassunto": "Intervalos infinitos, interseção e diferença",
  "dificuldade": 5,
  "raciocinio": "Identificar que o extremo 2 está fechado em X (logo sai de Y − X) e contar todos os inteiros de −1 a 2 em X ∩ Y.",
  "enunciado": "Dados os intervalos reais X = (−∞, 2] e Y = [−1, 6), a interseção X ∩ Y contém exatamente quatro números inteiros e a diferença Y − X corresponde ao intervalo aberto (2, 6).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A interseção X ∩ Y reúne os números reais que são ao mesmo tempo menores ou iguais a 2 e pertencentes a [−1, 6), resultando no intervalo fechado [−1, 2]. Nesse intervalo há exatamente quatro números inteiros: −1, 0, 1 e 2. Já a diferença Y − X retira de Y todos os números menores ou iguais a 2, inclusive o próprio 2 (que pertence a X), deixando o intervalo aberto (2, 6), já que o 6 também não pertence a Y.",
  "pegadinha": "Esquecer o zero na contagem de inteiros em [−1, 2] ou achar que o extremo 2 continua fechado em Y − X induz a marcar errado.",
  "conhecimento": "Na notação de intervalos, colchete inclui o extremo e parêntese o exclui; ao subtrair X de Y, todo extremo pertencente a X é removido.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-01-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação",
  "subassunto": "Sinal em base negativa e expoente zero",
  "dificuldade": 5,
  "raciocinio": "Separar potências com e sem parênteses, lembrar que a⁰ = 1 e checar se o resultado é estritamente maior que 25.",
  "enunciado": "O valor numérico da expressão −4² + (−2)⁴ − (−3)³ − 7⁰ + (−1)⁵ é superior a 25.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Sem parênteses, o sinal negativo fica fora da potência, então −4² vale −16 e −7⁰ vale −1. Com parênteses, (−2)⁴ resulta em +16, (−3)³ resulta em −27 e (−1)⁵ resulta em −1. Substituindo na expressão, temos −16 + 16 − (−27) − 1 + (−1) = 0 + 27 − 1 − 1 = 25. Como 25 é igual a 25, e não superior a 25, a afirmação não se sustenta.",
  "pegadinha": "Tratar −4² ou −7⁰ como positivos e esquecer que “superior a 25” exige um valor estritamente maior que 25.",
  "conhecimento": "Sem parênteses, o expoente age só sobre o número, nunca sobre o sinal negativo que vem antes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-01-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação",
  "subassunto": "Sinal externo em potência com expoente zero",
  "dificuldade": 5,
  "raciocinio": "Resolver a potência antes de aplicar o sinal de menos externo em −(−3)⁰ e comparar o valor final de A e B.",
  "enunciado": "Considere as expressões A = −3² − (−3)⁰ e B = (−3)³ + (−2)⁴ + 1⁰. Nessas condições, os valores numéricos de A e de B são iguais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na expressão A, calculamos −3² = −9 e (−3)⁰ = 1; aplicando o sinal de menos que vem antes dos parênteses, fica −9 − 1 = −10. Na expressão B, temos (−3)³ = −27, (−2)⁴ = +16 e 1⁰ = 1, o que dá −27 + 16 + 1 = −10. Como ambas as expressões resultam em −10, os dois valores são exatamente iguais.",
  "pegadinha": "Fazer jogo de sinal em −(−3)⁰ antes de elevar a zero, transformando o termo em +1 em vez de −1.",
  "conhecimento": "A potenciação tem prioridade sobre o sinal negativo externo, e qualquer número diferente de zero elevado a zero vale 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-02-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação",
  "subassunto": "Troca de base e soma no expoente",
  "dificuldade": 5,
  "raciocinio": "Reescrever 9 como 3², separar os expoentes somados em produtos e substituir 3ˣ por 4.",
  "enunciado": "Em um estudo de variação de registros em postos de fiscalização rodoviária, determinada variável satisfaz a igualdade 3ˣ = 4. Nessas condições, o valor da expressão 9ˣ⁺¹ − 3ˣ⁺² é superior a 105.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Podemos separar a soma nos expoentes em multiplicações: 9ˣ⁺¹ = 9 · 9ˣ e 3ˣ⁺² = 3² · 3ˣ = 9 · 3ˣ. Como 9 = 3², temos 9ˣ = (3²)ˣ = (3ˣ)² = 4² = 16, o que faz 9ˣ⁺¹ = 9 · 16 = 144. Já 3ˣ⁺² vale 9 · 4 = 36, e a diferença 144 − 36 resulta em 108. Como 108 é maior que 105, a afirmação está de acordo com o cálculo.",
  "pegadinha": "Trocar 9ˣ por 3 · 3ˣ (obtendo 12) em vez de (3ˣ)² (que vale 16), o que derrubaria o resultado para 72.",
  "conhecimento": "Valem as propriedades aᵐ⁺ⁿ = aᵐ · aⁿ e (aᵐ)ⁿ = aᵐⁿ para transformar bases e expoentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-02-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Potenciação",
  "subassunto": "Divisão de potências com bases múltiplas e subtração no expoente",
  "dificuldade": 5,
  "raciocinio": "Passar 8ˣ e 4ˣ⁻¹ para a base 2 multiplicando todo o expoente (x − 1) por 2, sem esquecer os parênteses.",
  "enunciado": "Em um modelo de projeção usado no controle de fluxo rodoviário, determinada grandeza satisfaz a igualdade 2ˣ = 6. Nessas condições, o resultado da divisão de 8ˣ por 4ˣ⁻¹ é igual a 12.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Reescrevendo as potências na base 2, temos 8ˣ = (2³)ˣ = 2³ˣ e 4ˣ⁻¹ = (2²)ˣ⁻¹ = 2²ˣ⁻², multiplicando o 2 tanto por x quanto por −1. Na divisão de mesma base, subtraímos os expoentes: 3x − (2x − 2) = 3x − 2x + 2 = x + 2. Assim, o quociente vale 2ˣ⁺² = 2ˣ · 2² = 6 · 4 = 24, e não 12.",
  "pegadinha": "Escrever 4ˣ⁻¹ como 2²ˣ⁻¹ (esquecendo de multiplicar −1 por 2) e chegar ao falso resultado 2ˣ⁺¹ = 12.",
  "conhecimento": "Ao aplicar (aᵐ)ⁿ = aᵐⁿ com expoente composto, o fator m multiplica todos os termos de n.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-03-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Produtos notáveis",
  "subassunto": "Aplicação sucessiva do quadrado da soma com inverso",
  "dificuldade": 5,
  "raciocinio": "Elevar ao quadrado duas vezes seguidas, lembrando de subtrair 2 em cada etapa por causa do termo do meio.",
  "enunciado": "Considere um número real não nulo x tal que x + 1/x = 3. Nessa situação, o valor da expressão x⁴ + 1/x⁴ é igual a 47.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Elevando os dois lados de x + 1/x = 3 ao quadrado, obtemos x² + 2 · x · (1/x) + 1/x² = 9, ou seja, x² + 2 + 1/x² = 9, de onde sai x² + 1/x² = 7. Elevando essa nova igualdade ao quadrado, temos x⁴ + 2 · x² · (1/x²) + 1/x⁴ = 49, isto é, x⁴ + 2 + 1/x⁴ = 49. Subtraindo 2 dos dois lados, encontramos x⁴ + 1/x⁴ = 47.",
  "pegadinha": "Desconfiar do valor 47 por achar que deveria ficar próximo de 3⁴ = 81 ou esquecer de subtrair 2 na segunda etapa e obter 49.",
  "conhecimento": "No desenvolvimento de (a + 1/a)² = a² + 2 + 1/a², o produto a · (1/a) sempre vale 1 e o termo central vale 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-03-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Produtos notáveis",
  "subassunto": "Quadrado da diferença com inverso",
  "dificuldade": 5,
  "raciocinio": "Desenvolver (x − 1/x)² com o termo central negativo (−2) e passar esse −2 somando para o outro lado.",
  "enunciado": "Se x é um número real não nulo que satisfaz a igualdade x − 1/x = 4, então o valor de x² + 1/x² é inferior a 16.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Elevando os dois lados de x − 1/x = 4 ao quadrado, aplicamos o quadrado da diferença: x² − 2 · x · (1/x) + 1/x² = 16. Como x · (1/x) = 1, a igualdade vira x² − 2 + 1/x² = 16. Passando o −2 para o outro lado somando, obtemos x² + 1/x² = 18, valor superior a 16.",
  "pegadinha": "Aplicar no piloto automático a regra “eleva ao quadrado e tira 2” do quadrado da soma, chegando a 14 e julgando o item verdadeiro.",
  "conhecimento": "Em (a − b)² = a² − 2ab + b², o termo do meio é negativo, então ele passa somando para o outro lado da igualdade.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-04-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Produtos notáveis",
  "subassunto": "Diferença de quadrados versus quadrado da diferença",
  "dificuldade": 5,
  "raciocinio": "Fatorar o numerador como (a + b)(a − b) e dividir por (a − b)², sem cancelar o expoente do denominador por engano.",
  "enunciado": "O resultado da expressão numérica (1.005² − 995²) ÷ (1.005 − 995)² é igual a 2.000.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No numerador, usamos a diferença de quadrados: 1.005² − 995² = (1.005 + 995) · (1.005 − 995) = 2.000 · 10 = 20.000. No denominador, primeiro fazemos a subtração dentro dos parênteses e depois elevamos ao quadrado: (1.005 − 995)² = 10² = 100. Dividindo 20.000 por 100, chegamos a 200, e não a 2.000.",
  "pegadinha": "Simplificar (a² − b²) ÷ (a − b)² como se fosse (a² − b²) ÷ (a − b) = a + b, esquecendo que sobra um fator (a − b) = 10 no denominador.",
  "conhecimento": "A diferença de quadrados a² − b² = (a + b)(a − b) não se confunde com o quadrado da diferença (a − b)².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-04-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Produtos notáveis",
  "subassunto": "Subtração entre duas diferenças de quadrados",
  "dificuldade": 5,
  "raciocinio": "Calcular separadamente cada diferença de quadrados por (a + b)(a − b), sem assumir proporcionalidade falsa entre os dois pares.",
  "enunciado": "O valor da expressão (2.026² − 2.024²) − (1.013² − 1.011²) é superior a 4.050.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Aplicando a² − b² = (a + b)(a − b) ao primeiro bloco, temos (2.026 + 2.024) · (2.026 − 2.024) = 4.050 · 2 = 8.100. No segundo bloco, temos (1.013 + 1.011) · (1.013 − 1.011) = 2.024 · 2 = 4.048. Fazendo a subtração final, 8.100 − 4.048 = 4.052, número que ultrapassa 4.050 por duas unidades.",
  "pegadinha": "Supor que o primeiro bloco é exatamente o dobro do segundo por causa de 2.026 = 2 · 1.013, o que levaria a estimar 4.048 (menor que 4.050).",
  "conhecimento": "Fatorar a² − b² = (a + b)(a − b) permite obter o valor exato com duas multiplicações simples, evitando estimativas enganosas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-05-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Expressões numéricas",
  "subassunto": "Ordem da esquerda para a direita entre divisão e multiplicação",
  "dificuldade": 5,
  "raciocinio": "Resolver 24 ÷ 6 · 2 da esquerda para a direita (igual prioridade) e respeitar parênteses, colchetes e chaves.",
  "enunciado": "Ao calcular a expressão 50 − 2 · {18 − [24 ÷ 6 · 2 + (10 − 3²)]}, obtém-se resultado igual a 20.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nos parênteses, fazemos primeiro a potência: 10 − 3² = 10 − 9 = 1. Nos colchetes, divisão e multiplicação têm a mesma prioridade e devem ser feitas na ordem em que aparecem, da esquerda para a direita: 24 ÷ 6 = 4, depois 4 · 2 = 8 e, somando 1, obtemos 9. Nas chaves, 18 − 9 = 9; por fim, multiplicamos antes de subtrair: 50 − 2 · 9 = 50 − 18 = 32, e não 20.",
  "pegadinha": "Multiplicar 6 · 2 antes de dividir 24 por 6, transformando 24 ÷ 6 · 2 em 24 ÷ 12 = 2 e chegando exatamente a 20.",
  "conhecimento": "Divisão e multiplicação ocupam o mesmo nível de prioridade e devem ser executadas da esquerda para a direita.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-05-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Expressões numéricas",
  "subassunto": "Sinais negativos, prioridades e comparação na reta numérica",
  "dificuldade": 5,
  "raciocinio": "Calcular 3² antes de multiplicar por 2, manter o sinal negativo na divisão e lembrar que −17 é menor que −15.",
  "enunciado": "O resultado da expressão numérica 4 − 3 · [5 − (14 − 2 · 3²) ÷ 2] é um número inteiro negativo menor que −15.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Dentro dos parênteses, fazemos a potência e depois a multiplicação: 3² = 9, 2 · 9 = 18 e 14 − 18 = −4. Nos colchetes, dividimos antes de subtrair: (−4) ÷ 2 = −2, e então 5 − (−2) = 5 + 2 = 7. Por fora, multiplicamos primeiro: 3 · 7 = 21 e 4 − 21 = −17. Na reta numérica, −17 fica à esquerda de −15, logo é realmente menor que −15.",
  "pegadinha": "Fazer (2 · 3)² em vez de 2 · 3², errar o sinal duplo em 5 − (−2) ou confundir a ordem dos negativos achando que −17 é maior que −15.",
  "conhecimento": "A potência precede a multiplicação, subtrair um número negativo equivale a somar seu oposto e, entre negativos, o de maior módulo é o menor.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-06-1",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Radiciação",
  "subassunto": "Simplificação de radicais semelhantes e reagrupamento na raiz",
  "dificuldade": 5,
  "raciocinio": "Fatorar cada radicando para extrair quadrados perfeitos, somar os coeficientes de √3 e reinserir o coeficiente na raiz.",
  "enunciado": "A expressão √108 − √75 + √48 − √12 é equivalente a √27.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Fatorando cada número para tirar os quadrados perfeitos da raiz, obtemos √108 = 6√3, √75 = 5√3, √48 = 4√3 e √12 = 2√3. Como todos ficaram com o mesmo radicando √3, operamos só os coeficientes: 6 − 5 + 4 − 2 = 3, chegando a 3√3. Para voltar o 3 para dentro da raiz quadrada, elevamos ao quadrado: 3√3 = √(9 · 3) = √27.",
  "pegadinha": "Fazer a conta diretamente dentro de uma raiz só (108 − 75 + 48 − 12 = 69) e rejeitar √27 achando que a resposta seria √69.",
  "conhecimento": "Radicais só podem ser somados ou subtraídos quando têm o mesmo índice e o mesmo radicando, e a√b = √(a² · b) para a ≥ 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-03-06-2",
  "materia": "rlm",
  "aula": "rlm-03",
  "topico": "Radiciação",
  "subassunto": "Impossibilidade de somar radicandos distintos",
  "dificuldade": 5,
  "raciocinio": "Simplificar os radicais em √2 e √3 separadamente e verificar que √18 + √3 não pode ser somado dentro de uma mesma raiz.",
  "enunciado": "Ao simplificar e efetuar as operações indicadas na expressão √98 − √32 + √27 − √12, obtém-se valor equivalente a √21.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Simplificando cada radical, temos √98 = 7√2, √32 = 4√2, √27 = 3√3 e √12 = 2√3. Juntando apenas os radicais semelhantes, resulta em (7 − 4)√2 + (3 − 2)√3 = 3√2 + √3, o que equivale a √18 + √3. Não se pode somar 18 com 3 dentro de uma única raiz, pois √18 + √3 vale cerca de 5,97, enquanto √21 é menor que 5.",
  "pegadinha": "Converter 3√2 em √18 e depois somar os radicandos em √18 + √3 como se fosse √(18 + 3) = √21.",
  "conhecimento": "Para números positivos, √a + √b nunca é igual a √(a + b); radicais de radicandos distintos não se fundem na adição.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-01-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Potências de 10",
  "subassunto": "Expressão com números muito pequenos e grandes",
  "dificuldade": 5,
  "raciocinio": "Reescreva cada fator em potência de 10 e lembre-se de que dividir por 10 elevado a expoente negativo soma esse valor ao expoente.",
  "enunciado": "O valor da expressão numérica (0,00045 × 80.000) ÷ (0,00006 × 500) é inferior a 1.000.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No numerador, 0,00045 equivale a 4,5 × 10⁻⁴ e 80.000 equivale a 8 × 10⁴, cujo produto resulta em 36 × 10⁰ = 36. No denominador, 0,00006 equivale a 6 × 10⁻⁵ e 500 equivale a 5 × 10², gerando 30 × 10⁻³ = 3 × 10⁻² = 0,03. Na divisão 36 ÷ (3 × 10⁻²), divide-se 36 por 3 e subtrai-se o expoente negativo, obtendo 12 × 10² = 1.200. Como 1.200 supera 1.000, a afirmação não se sustenta.",
  "pegadinha": "Contar uma casa decimal a menos em 0,00006 (tomando 10⁻⁴ em vez de 10⁻⁵) ou errar o sinal ao subtrair o expoente negativo, o que derruba o resultado para 120 ou 0,12.",
  "conhecimento": "Na multiplicação de potências de 10 somam-se os expoentes e na divisão subtraem-se, de modo que subtrair um expoente negativo aumenta a potência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-01-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Potências de 10",
  "subassunto": "Potenciação e quociente com expoentes negativos",
  "dificuldade": 5,
  "raciocinio": "Eleve tanto o número quanto o expoente da potência de 10 ao quadrado antes de simplificar o numerador com o denominador.",
  "enunciado": "O resultado da expressão [(0,0005)² × 40.000] ÷ (0,000025 × 200) é um número inteiro superior a 1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Primeiro, escreve-se 0,0005 como 5 × 10⁻⁴ e eleva-se tudo ao quadrado, obtendo 25 × 10⁻⁸. Multiplicando esse valor por 40.000 (4 × 10⁴), o numerador vira 100 × 10⁻⁴ = 10⁻². No denominador, 0,000025 (25 × 10⁻⁶) vezes 200 (2 × 10²) dá 50 × 10⁻⁴ = 5 × 10⁻³. Por fim, 10⁻² ÷ (5 × 10⁻³) = 0,2 × 10¹ = 2, que é inteiro e maior que 1.",
  "pegadinha": "Desconfiar de que vários números decimais muito pequenos possam resultar em um inteiro maior que 1, ou somar 2 ao expoente −4 em vez de multiplicá-lo por 2 ao elevar ao quadrado.",
  "conhecimento": "Ao elevar (a × 10ⁿ) ao quadrado, eleva-se o fator a ao quadrado e multiplica-se o expoente n por 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-02-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Notação científica",
  "subassunto": "Requisito da mantissa na notação científica",
  "dificuldade": 5,
  "raciocinio": "Verifique não apenas a igualdade numérica, mas também se o coeficiente antes da potência de 10 é maior ou igual a 1 e estritamente menor que 10.",
  "enunciado": "O produto 0,0025 × (4 × 10⁻³) tem valor equivalente a 10 × 10⁻⁶, sendo esta a sua representação correta em notação científica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Transformando 0,0025 em 2,5 × 10⁻³ e multiplicando por 4 × 10⁻³, chega-se de fato a 10 × 10⁻⁶, mantendo o valor numérico igual a 0,00001. Contudo, a notação científica exige a forma A × 10ⁿ com 1 ≤ A < 10, ou seja, o número antes da potência não pode ser igual a 10. Para cumprir a regra, desloca-se a vírgula uma casa à esquerda e soma-se 1 ao expoente, obtendo 1 × 10⁻⁵.",
  "pegadinha": "Confirmar que 2,5 × 4 = 10 e −3 + (−3) = −6 e aceitar 10 × 10⁻⁶ como notação científica válida, esquecendo que o limite superior 10 é aberto.",
  "conhecimento": "Na notação científica A × 10ⁿ, o fator A pode ser igual a 1, mas precisa ser estritamente menor que 10.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-02-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Notação científica",
  "subassunto": "Ajuste de expoente negativo e soma de potências",
  "dificuldade": 5,
  "raciocinio": "Iguale as potências de 10 antes de somar os coeficientes e ajuste o expoente final ao deslocar a vírgula para deixar o coeficiente entre 1 e 10.",
  "enunciado": "A soma 75.000 × 10⁻⁹ + 2,5 × 10⁻⁵, quando expressa corretamente em notação científica, equivale a 1 × 10⁻⁴.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para somar termos em potências de 10, ambos precisam ter o mesmo expoente. Reescrevendo 75.000 como 7,5 × 10⁴, o primeiro termo torna-se 7,5 × 10⁴ × 10⁻⁹ = 7,5 × 10⁻⁵. Somando 7,5 × 10⁻⁵ com 2,5 × 10⁻⁵, obtém-se 10 × 10⁻⁵. Ajustando a vírgula uma casa para a esquerda, soma-se 1 ao expoente (−5 + 1 = −4), o que resulta em 1 × 10⁻⁴, forma válida pois 1 atende à condição 1 ≤ A < 10.",
  "pegadinha": "Subtrair 4 de −9 em vez de somar ao converter 75.000, ou diminuir o expoente para −6 ao passar de 10 × 10⁻⁵ para 1 × 10ⁿ.",
  "conhecimento": "Deslocar a vírgula para a esquerda soma unidades ao expoente de 10, mesmo quando o expoente é negativo, e na soma mantêm-se potências de mesmo expoente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-03-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Área em hectares e fração útil",
  "dificuldade": 5,
  "raciocinio": "Calcule a área total em metros quadrados, converta para hectares dividindo por 10.000 e aplique o percentual efetivamente disponível (75%).",
  "enunciado": "Um pátio retangular destinado à guarda de veículos apreendidos mede 320 m de comprimento por 175 m de largura. Sabendo-se que 25% dessa área é reservada à circulação interna, a área efetivamente destinada ao estacionamento dos veículos é superior a 4 hectares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A área total do pátio é 320 × 175 = 56.000 m². Como 1 hectare equivale a 10.000 m², a superfície total mede 5,6 hectares. Retirando 25% para circulação, restam 75% para o estacionamento, o que corresponde a 0,75 × 5,6 = 4,2 hectares. Como 4,2 supera 4 hectares, a afirmação está de acordo com os dados.",
  "pegadinha": "Calcular apenas os 25% da circulação (1,4 ha) em vez dos 75% restantes, ou errar a conversão do hectare dividindo por 100 ou por 1.000.",
  "conhecimento": "Cada hectare corresponde a um quadrado de 100 m por 100 m, totalizando 10.000 m².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-03-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Relação entre quilômetro quadrado e hectare",
  "dificuldade": 5,
  "raciocinio": "Converta quilômetros quadrados em hectares multiplicando por 100 (e não por 1.000) antes de descontar a faixa em metros quadrados.",
  "enunciado": "Uma zona de patrulhamento ambiental junto a uma rodovia federal possui 0,035 km². Após a reserva de uma faixa retangular de 400 m por 35 m para obras de alargamento da pista, a área remanescente será superior a 3 hectares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como 1 km² equivale a 100 hectares (1.000.000 m²), a área inicial de 0,035 km² corresponde a 3,5 hectares, ou 35.000 m². A faixa reservada para a obra mede 400 × 35 = 14.000 m², o que equivale a 1,4 hectare. Subtraindo 1,4 de 3,5 hectares, a área remanescente fica em 2,1 hectares, valor inferior a 3 hectares.",
  "pegadinha": "Usar a relação linear do quilômetro (1.000) para achar que 0,035 km² seriam 35 hectares, o que levaria falsamente a 33,6 hectares remanescentes.",
  "conhecimento": "1 km² equivale a 1.000.000 m², ou seja, exatamente 100 hectares.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-04-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Volume e capacidade com unidades misturadas",
  "dificuldade": 5,
  "raciocinio": "Passe comprimento, largura e altura para decímetros (pois 1 dm³ = 1 litro) e considere apenas 80% da altura preenchida.",
  "enunciado": "Um tanque auxiliar em formato de paralelepípedo reto-retângulo possui dimensões internas de 2,4 m de comprimento, 12 dm de largura e 75 cm de altura. Estando preenchido com combustível até 80% de sua altura interna, esse tanque armazena mais de 1.800 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Convertendo todas as medidas para decímetros, obtêm-se 24 dm de comprimento, 12 dm de largura e 7,5 dm de altura. O volume total do tanque é 24 × 12 × 7,5 = 2.160 dm³, que correspondem a 2.160 litros porque 1 dm³ equivale a 1 litro. Como o combustível ocupa 80% da altura, o volume armazenado é 0,8 × 2.160 = 1.728 litros, quantidade menor que 1.800 litros.",
  "pegadinha": "Parar na capacidade total (2.160 L) esquecendo o preenchimento parcial de 80%, ou multiplicar as medidas originais sem convertê-las para a mesma unidade.",
  "conhecimento": "Todas as dimensões devem estar na mesma unidade antes da multiplicação, sendo 1 m³ = 1.000 L e 1 dm³ = 1 L.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-04-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Conversão entre metro cúbico e centímetro cúbico",
  "dificuldade": 5,
  "raciocinio": "Lembre-se de que cada salto em unidades de volume multiplica ou divide por 1.000, fazendo 1 m³ equivaler a 1.000.000 cm³.",
  "enunciado": "Em uma fiscalização rodoviária, apreendeu-se um lote de 0,045 m³ de aditivo líquido irregular, que será totalmente transferido para frascos idênticos de 300 cm³ cada um. Nessas condições, serão necessários exatamente 150 frascos para acondicionar todo o volume apreendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Como 1 m³ equivale a 1.000 dm³ e cada dm³ equivale a 1.000 cm³, tem-se 1 m³ = 1.000.000 cm³. Multiplicando 0,045 por 1.000.000, o lote apreendido corresponde a 45.000 cm³ (ou 45 litros, já que 300 cm³ equivalem a 0,3 litro). Dividindo 45.000 cm³ por 300 cm³ por frasco, obtêm-se exatamente 150 frascos.",
  "pegadinha": "Multiplicar 0,045 por 100 ou por 1.000 ao passar de m³ para cm³, esquecendo que são dois saltos cúbicos (10³ × 10³ = 10⁶).",
  "conhecimento": "Em unidades de volume, cada degrau da escala varia por fator 1.000: 1 m³ = 1.000 L = 1.000.000 cm³.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-05-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Massa em toneladas, quilogramas e gramas",
  "dificuldade": 5,
  "raciocinio": "Passe caminhão, pacotes em gramas e embalagens para quilogramas, some tudo e compare com o limite da balança em quilogramas.",
  "enunciado": "Um caminhão com massa vazia de 9,65 t transporta 840 caixas idênticas, cada uma contendo 16 pacotes de 750 g de mercadoria, além de 250 kg referentes ao peso das embalagens vazias. Ao passar por uma balança rodoviária cujo limite máximo permitido para esse veículo é de 19,5 t, o conjunto apresentará excesso de peso superior a 450 kg.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada caixa contém 16 × 0,75 kg = 12 kg de mercadoria, totalizando 840 × 12 = 10.080 kg nas 840 caixas. Somando os 250 kg das embalagens vazias com os 9.650 kg do caminhão vazio (9,65 t), a massa total do conjunto atinge 19.980 kg. Como o limite permitido de 19,5 t equivale a 19.500 kg, há um excesso de 19.980 − 19.500 = 480 kg, que supera 450 kg.",
  "pegadinha": "Esquecer de somar os 250 kg das embalagens vazias (o que reduziria o excesso para 230 kg) ou errar a conversão de 750 g e de 9,65 t para quilogramas.",
  "conhecimento": "1 tonelada equivale a 1.000 kg e 1 kg equivale a 1.000 g.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-06-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Comprimento e contagem em linha aberta",
  "dificuldade": 5,
  "raciocinio": "Converta km e dm para metros, encontre o número de intervalos e some 1 porque há cone nas duas extremidades da linha aberta.",
  "enunciado": "Para isolar um trecho retilíneo de 1,35 km de uma rodovia federal, agentes instalam cones espaçados regularmente a cada 45 dm, posicionando um cone exatamente no início e outro exatamente no final do trecho. Nessa operação, serão empregados exatamente 300 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Convertendo para metros, o trecho mede 1.350 m (1,35 × 1.000) e o espaçamento entre cones consecutivos mede 4,5 m (45 ÷ 10). Dividindo 1.350 por 4,5, encontram-se 300 intervalos ao longo da via. Como o trecho é uma linha aberta com um cone em cada extremidade, soma-se 1 ao total de intervalos, resultando em 301 cones, e não 300.",
  "pegadinha": "Tomar o resultado exato da divisão (300 intervalos) como sendo a quantidade de cones, ignorando o cone adicional da segunda extremidade.",
  "conhecimento": "Em uma linha aberta com as duas pontas ocupadas, o número de pontos equivale ao número de intervalos mais um.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-04-06-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Comprimento e contagem em percurso fechado",
  "dificuldade": 5,
  "raciocinio": "Converta hm e cm para metros, calcule o perímetro do retângulo e lembre-se de que em circuito fechado o número de postes é igual ao de intervalos.",
  "enunciado": "Ao longo de todo o perímetro de um pátio retangular que mede 1,8 hm de comprimento por 95 m de largura, serão instalados postes de iluminação espaçados regularmente a cada 250 cm, de modo que haja um poste em cada um dos quatro cantos. Nesse caso, serão necessários exatamente 220 postes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em metros, o comprimento mede 180 m (1,8 × 100), a largura mede 95 m e o espaçamento mede 2,5 m (250 ÷ 100), valor que divide exatamente 180 e 95, garantindo postes nos quatro cantos. O perímetro total do pátio é 2 × (180 + 95) = 550 m. Dividindo 550 por 2,5, obtêm-se 220 intervalos. Por se tratar de um contorno fechado, em que o último intervalo reencontra o primeiro poste, não se soma 1, sendo necessários exatamente 220 postes.",
  "pegadinha": "Aplicar mecanicamente a regra de somar 1 (achando 221 postes) em um percurso fechado, ou confundir hectômetro (100 m) com decâmetro (10 m).",
  "conhecimento": "Em percursos fechados, o número de pontos igualmente espaçados coincide com o número de intervalos; 1 hm = 100 m e 1 m = 100 cm.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q40-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Conversão de libras e onças para gramas",
  "dificuldade": 5,
  "raciocinio": "Converta as onças para libras dividindo por 16 (nunca por 100), divida o total de libras por 2,2 para obter quilogramas e multiplique por 1.000.",
  "enunciado": "Em determinado sistema não decimal de medidas de massa, 1 libra equivale a 16 onças e 1 quilograma equivale a 2,2 libras. Nessa conversão, um volume apreendido cuja etiqueta indica massa de 4 libras e 12 onças possui massa inferior a 2.100 gramas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como 1 libra possui 16 onças, 12 onças correspondem a 12/16 = 0,75 libra, de modo que o volume pesa 4,75 libras. Dividindo 4,75 por 2,2 para passar a quilogramas, encontra-se 95/44 ≈ 2,159 kg. Multiplicando por 1.000, a massa equivale a aproximadamente 2.159 gramas, valor superior a 2.100 gramas.",
  "pegadinha": "Tratar 4 libras e 12 onças como 4,12 libras (base decimal), o que gera 4,12 ÷ 2,2 ≈ 1.873 g e induz ao erro de marcar o item como certo.",
  "conhecimento": "Em sistemas não decimais, a subunidade converte-se pela razão própria (12 onças = 12/16 libra) antes de aplicar o fator de mudança para o sistema métrico.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q40-2",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Conversão inversa de gramas para libras e onças",
  "dificuldade": 5,
  "raciocinio": "Passe gramas para quilogramas, multiplique por 2,2 para achar libras e multiplique apenas a parte decimal restante por 16 para obter as onças.",
  "enunciado": "Em determinado sistema não decimal de medidas de massa, 1 libra equivale a 16 onças e 1 quilograma equivale a 2,2 libras. Adotando-se essas equivalências, uma encomenda de 3.125 gramas corresponde exatamente a 6 libras e 14 onças.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Primeiro, 3.125 gramas equivalem a 3,125 quilogramas. Multiplicando 3,125 por 2,2, obtêm-se 6,875 libras, ou seja, 6 libras inteiras mais 0,875 libra. Como 0,875 corresponde a 7/8 e cada libra tem 16 onças, multiplica-se 0,875 × 16 = 14 onças. Assim, a equivalência de 6 libras e 14 onças é exata.",
  "pegadinha": "Desconfiar do termo “exatamente” diante de um número quebrado ou ler 0,875 libra diretamente como cerca de 8 ou 9 onças em vez de multiplicar por 16.",
  "conhecimento": "Para converter quilogramas em libras e onças, multiplica-se por 2,2 e transforma-se a parte fracionária da libra em onças multiplicando-a por 16.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-01-1",
  "materia": "rlm",
  "aula": "rlm-04",
  "topico": "Unidades de medida",
  "subassunto": "Área em hectares com unidades lineares distintas",
  "dificuldade": 5,
  "raciocinio": "Converta quilômetros e decâmetros para a mesma unidade (metros ou hectômetros) antes de multiplicar e lembre-se de que 1 ha = 10.000 m².",
  "enunciado": "Um terreno retangular destinado à construção de uma unidade operacional rodoviária mede 0,65 km de frente por 18 dam de fundo. A área total desse terreno é superior a 12 hectares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Passando ambas as dimensões para metros, a frente mede 650 m (0,65 × 1.000) e o fundo mede 180 m (18 × 10, pois 1 decâmetro equivale a 10 metros). A área retangular é 650 × 180 = 117.000 m². Dividindo 117.000 por 10.000 m² por hectare, obtêm-se 11,7 hectares, valor inferior a 12 hectares.",
  "pegadinha": "Confundir decâmetro (dam = 10 m) com hectômetro (hm = 100 m) ou dividir os metros quadrados por 1.000 em vez de 10.000, chegando a 117 hectares.",
  "conhecimento": "1 km = 1.000 m, 1 dam = 10 m e 1 hectare = 10.000 m² (equivalente a 1 hm²).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-01-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Frações",
  "subassunto": "Fração do restante na determinação do total",
  "dificuldade": 5,
  "raciocinio": "Multiplique as frações que permanecem no tanque em cada etapa antes de igualar aos 28 litros finais.",
  "enunciado": "Durante um plantão em rodovia federal, uma viatura consumiu 2/5 do combustível do tanque no primeiro deslocamento e 1/3 do volume restante na ronda seguinte, encerrando o serviço com exatamente 28 litros no tanque. Nessa situação, o volume de combustível que havia inicialmente no tanque era superior a 75 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Após consumir 2/5 no primeiro deslocamento, restaram 3/5 do volume inicial. Na ronda seguinte, o gasto foi de 1/3 desses 3/5, sobrando 2/3 de 3/5, isto é, 2/5 do total inicial. Como 2/5 correspondem a 28 litros, cada 1/5 vale 14 litros e o volume inicial era de 70 litros, valor inferior a 75 litros.",
  "pegadinha": "Somar 2/5 com 1/3 como se ambos incidissem sobre o total inicial leva a 105 litros e faz marcar o item como certo.",
  "conhecimento": "Em gastos sucessivos sobre o que resta, a fração final que sobra é o produto das frações remanescentes de cada etapa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-01-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Frações",
  "subassunto": "Comparação entre etapas com fração do restante",
  "dificuldade": 5,
  "raciocinio": "Encontre o estoque inicial pelo caminho inverso a partir dos 54 lacres finais e compare os gastos da manhã e da tarde.",
  "enunciado": "Em uma fiscalização de rotina, uma equipe utilizou 1/4 do estoque inicial de lacres no turno da manhã e 2/5 do que restou no turno da tarde, encerrando o dia com 54 lacres intactos. Nessas condições, a quantidade de lacres utilizada no turno da tarde superou em 6 unidades a quantidade utilizada no turno da manhã.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Depois da manhã restaram 3/4 do estoque, e à tarde foram usados 2/5 desse restante, o que equivale a 3/10 do total, sobrando 9/20 do estoque inicial. Como 9/20 valem 54 lacres, o total inicial era de 120 lacres. Assim, a equipe usou 30 lacres pela manhã (1/4 de 120) e 36 à tarde (2/5 de 90), diferença exata de 6 unidades a mais à tarde.",
  "pegadinha": "Subtrair 1/4 de 2/5 diretamente, sem converter a segunda fração para a base do todo inicial, distorce a diferença entre os turnos.",
  "conhecimento": "Para comparar frações de etapas sucessivas, expresse cada gasto como fração do todo inicial ou calcule as quantidades absolutas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-02-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Alteração de razão parte para parte após transferência",
  "dificuldade": 5,
  "raciocinio": "Descubra as quantidades iniciais somando os termos da razão (3 + 7 = 10) e lembre-se de somar 7 a um grupo e subtrair 7 do outro.",
  "enunciado": "Em uma operação rodoviária, foram fiscalizados 210 veículos, registrando-se a razão de 3 para 7 entre o número de veículos autuados e o número de veículos não autuados. Caso 7 veículos inicialmente não autuados passem a ser autuados após conferência documental, a nova razão entre autuados e não autuados será exatamente 1/2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A razão 3 para 7 divide os 210 veículos em 10 partes iguais de 21 veículos cada, resultando em 63 autuados e 147 não autuados. Com a transferência de 7 veículos de um grupo para o outro, os autuados sobem para 70 e os não autuados caem para 140. A nova razão passa a ser 70/140, que simplifica exatamente para 1/2.",
  "pegadinha": "Esquecer de subtrair os 7 veículos do grupo de não autuados gera 70/147 e leva o candidato a rejeitar um resultado exato.",
  "conhecimento": "Quando elementos mudam de grupo em uma razão parte para parte, o total permanece fixo: soma-se em um termo e subtrai-se no outro.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-02-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão e proporção",
  "subassunto": "Distinção entre razão parte-parte e parte-todo",
  "dificuldade": 5,
  "raciocinio": "Some os termos 2 e 9 para dividir o total de 198 em 11 partes, sem tratar o 9 como se fosse o total de abordados.",
  "enunciado": "Em uma fiscalização de alcoolemia, foram abordados 198 motoristas, registrando-se a razão de 2 para 9 entre os motoristas autuados e os motoristas não autuados. Com base nesses dados, mais de 40 motoristas foram autuados nessa operação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como a razão compara autuados com não autuados, o total de 198 motoristas corresponde a 2 + 9 = 11 partes iguais. Cada parte vale 198 dividido por 11, isto é, 18 motoristas. Portanto, os autuados representam 2 partes, totalizando 36 motoristas, quantidade inferior a 40.",
  "pegadinha": "Aplicar 2/9 diretamente sobre 198 resulta em 44 motoristas e induz a marcar a afirmação como certa.",
  "conhecimento": "Na razão a para b entre duas partes complementares, o total de partes é a + b, e não b.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-03-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Cálculo de área real com escala cartográfica",
  "dificuldade": 5,
  "raciocinio": "Converta cada lado do retângulo para quilômetros usando a escala linear antes de multiplicar os dois lados.",
  "enunciado": "Em uma carta topográfica construída na escala 1:25.000, uma zona retangular de isolamento ambiental mede 8 cm de comprimento por 6 cm de largura. Nessa situação, a área real dessa zona é inferior a 2,5 km².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na escala 1:25.000, cada 1 cm no mapa corresponde a 25.000 cm na realidade, o que equivale a 250 metros ou 0,25 km. Convertendo cada dimensão, o comprimento real mede 8 vezes 0,25 km = 2 km, e a largura real mede 6 vezes 0,25 km = 1,5 km. Multiplicando as medidas reais, obtém-se uma área de 3 km², que é superior a 2,5 km².",
  "pegadinha": "Multiplicar a área do mapa (48 cm²) pela escala linear sem elevá-la ao quadrado ou errar uma casa na conversão de unidades leva a um valor menor que 2,5 km².",
  "conhecimento": "A escala cartográfica relaciona comprimentos lineares; para áreas, deve-se converter cada dimensão separadamente ou elevar o fator de escala ao quadrado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-03-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Proporção quadrática de áreas entre escalas diferentes",
  "dificuldade": 5,
  "raciocinio": "Converta a escala linear para área (1 cm² em m²) e lembre que dobrar o denominador da escala reduz a área no mapa a um quarto.",
  "enunciado": "Um terreno plano de 600.000 m² foi representado em um mapa A, na escala 1:20.000, e em um mapa B, na escala 1:40.000. Nessa situação, a área ocupada pelo terreno no mapa A mede 15 cm², o que corresponde ao quádruplo da área que esse mesmo terreno ocupa no mapa B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No mapa A, 1 cm representa 200 metros, de modo que 1 cm² no desenho equivale a 200 vezes 200 = 40.000 m² reais; dividindo 600.000 por 40.000, obtêm-se exatos 15 cm². No mapa B, 1 cm representa 400 metros, logo 1 cm² equivale a 160.000 m² reais, e o terreno ocupa 3,75 cm². Como 15 dividido por 3,75 é igual a 4, a área no mapa A é de fato o quádruplo da área no mapa B.",
  "pegadinha": "Pensar que a relação entre 20.000 e 40.000 gera apenas o dobro da área, esquecendo que a razão de semelhança de áreas é o quadrado da razão linear.",
  "conhecimento": "Quando uma escala linear é o dobro de outra, a área desenhada da mesma superfície será quatro vezes maior na escala de menor denominador.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-04-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Velocidade média em percurso de ida e volta",
  "dificuldade": 5,
  "raciocinio": "Em distâncias iguais, use a média harmônica das velocidades (2 · v₁ · v₂ ÷ (v₁ + v₂)) e compare com o patamar de 74 km/h.",
  "enunciado": "Em um patrulhamento de ida e volta por um mesmo trecho retilíneo de rodovia, uma viatura desenvolveu velocidade média de 90 km/h na ida e de 60 km/h no retorno, sem paradas. Nessas condições, a velocidade média da viatura no percurso completo de ida e volta foi superior a 74 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como a distância percorrida na ida é igual à da volta, a viatura passa mais tempo no trecho mais lento, puxando a média para baixo. Usando um trecho de 180 km em cada sentido (360 km ao todo), a ida leva 2 horas e a volta leva 3 horas, somando 5 horas. A velocidade média total é 360 dividido por 5, igual a 72 km/h, que é inferior a 74 km/h.",
  "pegadinha": "Calcular a média aritmética de 90 e 60 dá 75 km/h e faz o candidato julgar verdadeiro o limite de 74 km/h.",
  "conhecimento": "Quando dois trechos têm a mesma distância, a velocidade média é a média harmônica das velocidades, sempre menor que a média aritmética.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-04-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Velocidade média com frações distintas de distância",
  "dificuldade": 5,
  "raciocinio": "Atribua uma distância total conveniente (como 120 km) para calcular o tempo de cada etapa antes de dividir a distância total pelo tempo total.",
  "enunciado": "Uma viatura percorreu um trecho de rodovia em duas etapas consecutivas sem paradas: no primeiro terço da distância total, manteve velocidade média de 40 km/h e, nos dois terços restantes, manteve velocidade média de 80 km/h. Nessa situação, a velocidade média em todo o percurso foi exatamente igual a 60 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Supondo um percurso total de 120 km, o primeiro terço mede 40 km e é percorrido em 1 hora a 40 km/h. Os dois terços restantes medem 80 km e também são percorridos em 1 hora a 80 km/h. Somando tudo, a viatura percorre 120 km em 2 horas, alcançando velocidade média exata de 60 km/h.",
  "pegadinha": "Descartar 60 km/h automaticamente por ser a média aritmética de 40 e 80 sem notar que, neste caso, os tempos gastos nas duas etapas foram iguais.",
  "conhecimento": "A velocidade média coincide com a média aritmética das velocidades sempre que os tempos gastos em cada etapa são iguais, independentemente de as distâncias serem diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-05-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Conversão entre km/h e m/s em deslocamento simultâneo",
  "dificuldade": 5,
  "raciocinio": "Converta 108 km/h para m/s dividindo por 3,6 e multiplique a diferença de velocidades pelos 12 segundos.",
  "enunciado": "Em uma rodovia de pista dupla, um automóvel trafega a 108 km/h constantes e uma motocicleta desloca-se no mesmo sentido a 25 m/s constantes. Se ambos mantiverem essas velocidades durante 12 segundos, a distância percorrida pelo automóvel nesse intervalo superará em 60 metros a distância percorrida pela motocicleta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para passar 108 km/h para m/s, divide-se por 3,6, obtendo 30 m/s para o automóvel. Em 12 segundos, o automóvel percorre 30 vezes 12 = 360 metros, enquanto a motocicleta percorre 25 vezes 12 = 300 metros. A diferença entre as distâncias percorridas é exatamente 360 menos 300, ou seja, 60 metros.",
  "pegadinha": "Multiplicar por 3,6 em vez de dividir, ou subtrair 25 de 108 sem igualar as unidades, gera valores incoerentes.",
  "conhecimento": "Para converter km/h em m/s divide-se por 3,6; com ambas as velocidades na mesma unidade, a diferença de distância é a velocidade relativa vezes o tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-06-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Vazões opostas com reservatório parcialmente cheio",
  "dificuldade": 5,
  "raciocinio": "Subtraia as vazões por hora para achar a taxa líquida de enchimento e aplique-a somente aos 2/3 que ainda faltam encher.",
  "enunciado": "Um reservatório possui uma bomba capaz de enchê-lo completamente, partindo do vazio, em 6 horas, e um ralo capaz de esvaziá-lo por completo, quando cheio, em 10 horas. Se o reservatório já estiver com 1/3 de sua capacidade preenchida e ambos forem acionados simultaneamente, o tempo necessário para que o reservatório fique totalmente cheio será superior a 12 horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A bomba enche 1/6 do reservatório por hora e o ralo esvazia 1/10 por hora, gerando um ganho líquido de 1/6 menos 1/10 = 1/15 da capacidade a cada hora. Para encher do vazio, seriam necessárias 15 horas, mas já existe 1/3 cheio, faltando preencher apenas 2/3. Dividindo 2/3 por 1/15, o enchimento se completa em exatamente 10 horas, tempo inferior a 12 horas.",
  "pegadinha": "Achar 15 horas para o tanque inteiro e esquecer de descontar o 1/3 que já estava cheio faz o candidato marcar o item como certo.",
  "conhecimento": "Com vazões opostas, a taxa líquida é a diferença entre a vazão de entrada e a de saída, aplicada apenas à fração de volume que falta preencher.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-06-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razões especiais",
  "subassunto": "Combinação de múltiplas vazões de entrada e saída",
  "dificuldade": 5,
  "raciocinio": "Some as vazões das duas bombas (1/3 + 1/6) e subtraia a vazão da válvula de escape (1/4) para obter a fração cheia por hora.",
  "enunciado": "Um tanque de água conta com duas bombas de abastecimento — que, operando isoladamente, enchem o tanque vazio em 3 horas e em 6 horas, respectivamente — e uma válvula de escape que esvazia o tanque cheio em 4 horas. Com o tanque vazio e os três dispositivos funcionando simultaneamente, o reservatório ficará completamente cheio em exatamente 4 horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em cada hora, a primeira bomba contribui com 1/3 do tanque, a segunda com 1/6 e a válvula retira 1/4. Reduzindo ao denominador comum 12, o saldo horário é 4/12 + 2/12 menos 3/12, que resulta em 3/12, ou 1/4 do tanque por hora. Como enche 1/4 a cada hora, o tanque vazio fica totalmente cheio em exatas 4 horas.",
  "pegadinha": "Desconfiar do resultado de 4 horas por ser igual ao tempo da válvula de escape, ou tentar operar diretamente com os tempos 3, 6 e 4 em vez de suas vazões inversas.",
  "conhecimento": "Em problemas de torneiras e ralos simultâneos, somam-se as vazões de entrada (1/t) e subtraem-se as de saída, invertendo o resultado final para achar o tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-07-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão proporcional",
  "subassunto": "Diferença entre partes inversamente proporcionais",
  "dificuldade": 5,
  "raciocinio": "Inverta os números 2, 3 e 4, leve ao MMC (12) para obter pesos 6, 4 e 3, e calcule a diferença entre a maior e a menor parte.",
  "enunciado": "Uma bonificação de R$ 13.000,00 foi rateada entre três equipes em partes inversamente proporcionais ao número de ocorrências com atraso registradas no mês, que foram 2, 3 e 4, respectivamente. Nessa divisão, a diferença entre o maior e o menor valor recebido corresponde a R$ 3.000,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Dividir de modo inversamente proporcional a 2, 3 e 4 equivale a dividir diretamente por 1/2, 1/3 e 1/4, que na base 12 correspondem aos pesos 6, 4 e 3. A soma dos pesos é 13, logo cada unidade de peso vale R$ 13.000,00 divididos por 13, isto é, R$ 1.000,00. Assim, as equipes recebem R$ 6.000,00, R$ 4.000,00 e R$ 3.000,00, sendo a diferença entre a maior e a menor parte exatamente R$ 3.000,00.",
  "pegadinha": "Fazer a divisão diretamente proporcional a 2, 3 e 4 gera partes quebradas e leva a crer que o valor exato de R$ 3.000,00 estaria incorreto.",
  "conhecimento": "Na divisão inversamente proporcional a a, b e c, multiplica-se 1/a, 1/b e 1/c pelo MMC dos denominadores para obter pesos inteiros proporcionais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-05-07-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Divisão proporcional",
  "subassunto": "Divisão composta direta e inversamente proporcional",
  "dificuldade": 5,
  "raciocinio": "Monte o peso de cada equipe dividindo o critério direto (abordagens) pelo critério inverso (erros) antes de repartir os R$ 17.000,00.",
  "enunciado": "Um recurso de R$ 17.000,00 será distribuído entre as equipes A, B e C em partes diretamente proporcionais ao número de abordagens concluídas (60, 45 e 50, respectivamente) e inversamente proporcionais ao número de erros registrados (3, 5 e 10, respectivamente). Nesse rateio, a equipe C receberá mais de R$ 3.000,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Combinando a proporcionalidade direta e inversa, o peso de cada equipe é a razão entre abordagens e erros: 60/3 = 20 para A, 45/5 = 9 para B e 50/10 = 5 para C. A soma dos pesos é 20 + 9 + 5 = 34, de modo que cada unidade de peso vale R$ 17.000,00 divididos por 34, isto é, R$ 500,00. Logo, a equipe C recebe 5 vezes R$ 500,00 = R$ 2.500,00, valor inferior a R$ 3.000,00.",
  "pegadinha": "Considerar apenas o número de abordagens ou multiplicar os dois critérios em vez de dividir o direto pelo inverso infla a parcela da equipe C para além de R$ 3.000,00.",
  "conhecimento": "Na divisão simultaneamente direta a x e inversa a y, o peso proporcional de cada participante é obtido pela razão x/y.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-028-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Frações e porcentagens sucessivas sobre o restante",
  "dificuldade": 5,
  "raciocinio": "Multiplique o que permaneceu com a equipe em cada ponto (4/5, 5/8 e 3/4) e iguale aos 90 cones que voltaram à base.",
  "enunciado": "Uma equipe de apoio saiu da base levando certa quantidade de cones de sinalização. No primeiro posto, deixou 1/5 do total; no segundo, 3/8 do que havia restado; e, no terceiro, 25% do que ainda carregava. Sabendo que a equipe retornou à base com exatamente 90 cones, é correto afirmar que ela saiu da base com mais de 250 cones.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Após deixar 1/5 no primeiro posto, restaram 4/5 do total; após deixar 3/8 do restante, sobraram 5/8 de 4/5, isto é, 1/2 do total. No terceiro posto, deixou 25% (1/4) desse restante, permanecendo com 3/4 de 1/2, que equivale a 3/8 da carga inicial. Como 3/8 correspondem a 90 cones, o total inicial era 90 vezes 8 dividido por 3 = 240 cones, menos de 250.",
  "pegadinha": "Usar 25% como a fração que ficou com a equipe ou somar 1/5 + 3/8 + 1/4 diretamente gera totais muito acima de 250 cones.",
  "conhecimento": "Quando o problema informa o que foi retirado em cada etapa sucessiva, trabalhe com o complemento (o que sobra) e multiplique as frações etapa a etapa.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q33-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Razão entre subgrupo e total com determinada característica",
  "dificuldade": 5,
  "raciocinio": "Escolha números proporcionais a 4 e 5 que deixem as frações inteiras (como 8 e 10) e divida os efetivos habilitados pelo total de habilitados.",
  "enunciado": "Em uma unidade administrativa, a razão entre o número de servidores efetivos e o número de servidores terceirizados é de 4 para 5. Sabe-se que 3/8 dos efetivos e 2/5 dos terceirizados possuem habilitação para condução de veículos de emergência. Nessa unidade, entre todos os servidores habilitados para esse tipo de condução, a razão entre os efetivos e o total de habilitados é igual a 3/7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Atribuindo valores proporcionais que facilitam o cálculo, podemos considerar 8 efetivos e 10 terceirizados, preservando a razão 4 para 5. Nesse grupo, há 3/8 de 8 = 3 efetivos habilitados e 2/5 de 10 = 4 terceirizados habilitados, somando 7 servidores habilitados. Portanto, a razão entre os efetivos habilitados e o total de habilitados é exatamente 3/7.",
  "pegadinha": "Comparar efetivos habilitados apenas com terceirizados habilitados resulta em 3/4 e leva a rejeitar o gabarito correto.",
  "conhecimento": "Em razões com frações aplicadas a grupos proporcionais, atribuir múltiplos convenientes dos denominadores elimina incógnitas sem alterar as razões.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q33-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Troca do universo de referência na razão de subgrupos",
  "dificuldade": 5,
  "raciocinio": "Verifique com atenção qual é o denominador pedido: o enunciado compara os veteranos com curso ao total do efetivo, não ao total com curso.",
  "enunciado": "Em um efetivo de fiscalização, a razão entre agentes veteranos e agentes recém-empossados é de 2 para 3. Sabe-se que 1/2 dos veteranos e 1/3 dos recém-empossados concluíram curso de direção defensiva neste ano. Nessas condições, a razão entre o número de veteranos que concluíram o curso e o número total de agentes do efetivo é igual a 1/2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Supondo 20 veteranos e 30 recém-empossados (razão 2 para 3), o efetivo total tem 50 agentes. Concluíram o curso 1/2 de 20 = 10 veteranos e 1/3 de 30 = 10 recém-empossados, somando 20 agentes capacitados. Assim, a razão entre os veteranos com curso e o total do efetivo é 10/50 = 1/5, enquanto 1/2 representa apenas a razão sobre os 20 que fizeram o curso.",
  "pegadinha": "Trocar o denominador “total de agentes do efetivo” pelo “total de agentes que concluíram o curso” produz exatamente 1/2 e induz ao erro.",
  "conhecimento": "Antes de montar a razão final, confira rigorosamente qual conjunto foi definido no enunciado como termo de comparação (denominador).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-01-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Escala linear combinada com tempo em horas decimais",
  "dificuldade": 5,
  "raciocinio": "Converta os 23,4 cm pela escala (1 cm = 5 km), ache o tempo em horas decimais e multiplique a parte decimal por 60 minutos.",
  "enunciado": "Em um mapa rodoviário construído na escala 1:500.000, o trajeto entre dois postos de fiscalização mede 23,4 cm. Caso uma viatura percorra integralmente esse trajeto à velocidade média constante de 90 km/h, o tempo total de viagem será superior a 1 hora e 25 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na escala 1:500.000, cada 1 cm no mapa equivale a 500.000 cm reais, ou seja, 5 km. Assim, 23,4 cm correspondem a 23,4 vezes 5 = 117 km de percurso real. Dividindo 117 km por 90 km/h, obtém-se 1,3 hora; como 0,3 hora equivale a 0,3 vezes 60 = 18 minutos, o tempo total é de 1 hora e 18 minutos, inferior a 1 hora e 25 minutos.",
  "pegadinha": "Interpretar 1,3 hora como “1 hora e 30 minutos” faz o candidato julgar o tempo superior a 1 hora e 25 minutos.",
  "conhecimento": "O sistema de tempo é sexagesimal: para transformar décimos de hora em minutos, multiplica-se a parte decimal por 60.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-05-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Regra de sociedade composta (capital e tempo)",
  "dificuldade": 5,
  "raciocinio": "Multiplique o capital pelo tempo de cada sócio para achar os pesos proporcionais antes de comparar Ana e Bruno.",
  "enunciado": "Ana, Bruno e Carla constituíram uma sociedade comercial aplicando, respectivamente, R$ 24.000,00 por 15 meses, R$ 40.000,00 por 8 meses e R$ 30.000,00 por 10 meses. Ao apurar um lucro líquido de R$ 49.000,00 a ser dividido proporcionalmente ao capital e ao tempo de aplicação de cada um, Ana receberá R$ 2.000,00 a mais do que Bruno.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Multiplicando capital (em milhares) por tempo, obtêm-se os pesos 24 vezes 15 = 360 para Ana, 40 vezes 8 = 320 para Bruno e 30 vezes 10 = 300 para Carla. A soma dos pesos é 980, e cada unidade de peso corresponde a R$ 49.000,00 divididos por 980, ou R$ 50,00. Logo, Ana recebe R$ 18.000,00 e Bruno recebe R$ 16.000,00, diferença exata de R$ 2.000,00 a favor de Ana.",
  "pegadinha": "Olhar apenas para o valor investido e achar improvável que Ana (R$ 24.000,00) receba mais do que Bruno (R$ 40.000,00).",
  "conhecimento": "Na regra de sociedade composta, a participação no lucro é proporcional ao produto capital × tempo, podendo o prazo maior compensar um aporte menor.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-05-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Regra de sociedade com aporte adicional no decorrer do prazo",
  "dificuldade": 5,
  "raciocinio": "Some os produtos capital × tempo de cada parcela de Pedro: os R$ 30.000,00 ficam os 12 meses inteiros e os R$ 20.000,00 ficam 8 meses.",
  "enunciado": "Pedro e João abriram um empreendimento que durou 12 meses: João manteve R$ 50.000,00 aplicados durante todo o período, enquanto Pedro iniciou com R$ 30.000,00 e, ao completar 4 meses, acrescentou mais R$ 20.000,00 ao seu capital, permanecendo assim até o encerramento. Se o lucro de R$ 56.000,00 for rateado proporcionalmente ao capital e ao tempo de aplicação de cada quantia, caberá a Pedro quantia inferior a R$ 25.000,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Em milhares de reais-mês, João acumula peso 50 vezes 12 = 600. Pedro mantém R$ 30.000,00 nos primeiros 4 meses e R$ 50.000,00 nos 8 meses seguintes, somando 30 vezes 4 + 50 vezes 8 = 520. O total de pesos é 1.120, valendo R$ 50,00 cada unidade (56.000 ÷ 1.120); assim, Pedro recebe 520 vezes 50 = R$ 26.000,00, quantia superior a R$ 25.000,00.",
  "pegadinha": "Multiplicar o novo aporte por 4 meses em vez dos 8 meses restantes, ou esquecer que os R$ 30.000,00 iniciais continuaram aplicados, reduz falsamente a parte de Pedro para menos de R$ 25.000,00.",
  "conhecimento": "Quando há aporte adicional no meio da sociedade, calcula-se o peso somando cada faixa de capital pelo tempo em que ela efetivamente permaneceu aplicada.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-06-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Propriedades das proporções com combinação linear de três termos",
  "dificuldade": 5,
  "raciocinio": "Escreva x = 5k, y = 7k e z = 11k, substitua na relação 2x + y − z = 42 para achar k e calcule a soma 23k.",
  "enunciado": "Três quantidades inteiras positivas, x, y e z, são diretamente proporcionais a 5, 7 e 11, respectivamente. Sabendo-se que a soma do dobro de x com y supera z em 42 unidades, a soma x + y + z é superior a 160.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Representando as grandezas como x = 5k, y = 7k e z = 11k, a condição do enunciado fica 2(5k) + 7k menos 11k = 42, o que simplifica para 6k = 42 e fornece k = 7. A soma das três quantidades é (5 + 7 + 11)k = 23k. Substituindo k = 7, obtém-se 23 vezes 7 = 161, valor superior a 160.",
  "pegadinha": "O patamar muito apertado (161 contra 160) penaliza qualquer erro de sinal ao montar 2x + y − z ou arredondamentos apressados.",
  "conhecimento": "Em proporções múltiplas, toda combinação linear dos termos preserva a mesma constante de proporcionalidade k.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-07-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Comparação de preço unitário e economia acumulada",
  "dificuldade": 5,
  "raciocinio": "Calcule o preço por litro de cada frasco e multiplique a diferença pelos 6 litros da compra.",
  "enunciado": "Um almoxarifado precisa adquirir exatamente 6 litros de um produto de limpeza vendido em dois tamanhos de frasco: o de 400 mL custa R$ 15,60 e o de 750 mL custa R$ 27,75. Caso opte exclusivamente pelos frascos de 750 mL em vez dos de 400 mL, o almoxarifado economizará mais de R$ 15,00 na compra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O litro no frasco de 400 mL (0,4 L) custa R$ 15,60 divididos por 0,4 = R$ 39,00, enquanto no de 750 mL (0,75 L) custa R$ 27,75 divididos por 0,75 = R$ 37,00. A economia é de R$ 2,00 por litro, o que totaliza R$ 12,00 em 6 litros (R$ 222,00 contra R$ 234,00). Portanto, a economia não ultrapassa R$ 15,00.",
  "pegadinha": "Estimar a vantagem da embalagem maior sem calcular o preço exato por litro leva a superestimar a economia acima de R$ 15,00.",
  "conhecimento": "Para comparar embalagens de volumes diferentes, converta ambos os preços para a mesma unidade (1 litro) antes de calcular a economia total.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-07-2",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Razão, proporção e frações",
  "subassunto": "Preço por quilograma em embalagem maior mais cara",
  "dificuldade": 5,
  "raciocinio": "Não presuma que o pacote maior é mais vantajoso; leve ambos os preços para 1 kg e compare o gasto para 3 kg.",
  "enunciado": "Um mesmo tipo de café é vendido em pacotes de 250 g por R$ 11,50 e em pacotes de 600 g por R$ 28,20. Nessas condições, o pacote de 250 g apresenta menor preço por quilograma, permitindo uma economia de R$ 3,00 na compra de 3 kg do produto em comparação com a compra em pacotes de 600 g.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No pacote de 250 g (0,25 kg), o quilograma custa R$ 11,50 vezes 4 = R$ 46,00; no pacote de 600 g (0,6 kg), o quilograma custa R$ 28,20 divididos por 0,6 = R$ 47,00. Assim, o pacote menor é R$ 1,00 mais barato por quilograma. Na compra de 3 kg (12 pacotes de 250 g por R$ 138,00 contra 5 pacotes de 600 g por R$ 141,00), a economia é de exatamente R$ 3,00.",
  "pegadinha": "Confiar no senso comum de que embalagens maiores sempre têm menor preço por quilo faz descartar o item sem fazer a conta.",
  "conhecimento": "A vantagem econômica de uma embalagem só se confirma calculando a razão preço ÷ quantidade na mesma unidade de medida.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q15-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Frações",
  "subassunto": "Acúmulo fracionário mensal e conversão de anos decimais",
  "dificuldade": 5,
  "raciocinio": "Multiplique 5,2 por 15 para achar o total de meses e converta corretamente 6,5 anos em anos e meses.",
  "enunciado": "Em um plano de poupança pessoal sem rendimentos, Lucas reservou a cada mês exatamente 1/15 de seu salário mensal fixo. Ao encerrar o plano, o saldo acumulado equivalia a 5,2 salários mensais. Nessa situação, Lucas contribuiu para esse plano por exatamente 6 anos e 5 meses.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como cada mês acumula 1/15 de salário, 1 salário completo exige 15 meses de contribuição. Para acumular 5,2 salários, foram necessários 5,2 vezes 15 = 78 meses. Dividindo 78 por 12 meses por ano, obtêm-se 6,5 anos, que correspondem a 6 anos e 6 meses (72 + 6 meses), e não a 6 anos e 5 meses.",
  "pegadinha": "Dividir 78 por 12, achar 6,5 anos e ler o dígito “,5” como se fossem 5 meses em vez de meio ano (6 meses).",
  "conhecimento": "Para passar a parte decimal de anos para meses, multiplica-se a fração decimal por 12; meio ano (0,5) equivale a 6 meses.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q13-1",
  "materia": "rlm",
  "aula": "rlm-05",
  "topico": "Frações",
  "subassunto": "Parte que deixou de acontecer em duas intervenções sucessivas",
  "dificuldade": 5,
  "raciocinio": "Atenção à troca de referencial: na primeira etapa 3/10 permaneceram, e na segunda houve redução de 1/3 sobre esses restantes.",
  "enunciado": "Em um trecho crítico de rodovia federal, registravam-se 150 sinistros de trânsito por ano. Após o reforço na sinalização, apenas 3/10 dos sinistros continuaram ocorrendo; em seguida, com a implantação de iluminação noturna, os sinistros restantes sofreram nova redução de 1/3. Nessas condições, em relação ao cenário inicial, o número de sinistros anuais que deixaram de acontecer após as duas intervenções foi igual a 120.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Após a primeira intervenção, continuaram ocorrendo 3/10 de 150, ou seja, 45 sinistros por ano (já deixando de acontecer 105). Na segunda intervenção, esses 45 sinistros caíram em 1/3, reduzindo-se em mais 15 casos e passando para 30 sinistros anuais. Comparando os 30 atuais com os 150 iniciais, deixaram de acontecer exatamente 120 sinistros por ano.",
  "pegadinha": "Confundir “3/10 continuaram ocorrendo” com “redução de 3/10”, ou somar 3/10 + 1/3 diretamente, gera 80 ou 95 casos evitados em vez de 120.",
  "conhecimento": "Em reduções sucessivas, distinga com precisão quando o enunciado informa a fração que permanece daquela que foi eliminada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-01-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples",
  "subassunto": "Mudança da equipe no meio do serviço",
  "dificuldade": 5,
  "raciocinio": "Calcule os dias restantes pela proporção inversa após a saída dos agentes e some os 6 dias iniciais ao resultado.",
  "enunciado": "Considere que 15 agentes, atuando no mesmo ritmo individual, concluiriam uma auditoria operacional em 18 dias. Se, após exatamente 6 dias de trabalho, 5 agentes forem remanejados para outra missão e os demais mantiverem o mesmo rendimento diário, então o prazo total para a conclusão completa da auditoria, contado desde o início, será inferior a 23 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A auditoria completa exige 15 × 18 = 270 agente-dias de trabalho. Nos 6 primeiros dias, os 15 agentes cumpriram 15 × 6 = 90 agente-dias, restando 180 agente-dias de serviço. Com a saída de 5 agentes, sobram 10 agentes, que levam 180 ÷ 10 = 18 dias para finalizar o restante. Somando os 6 dias iniciais aos 18 finais, o prazo total chega a 24 dias, que não é inferior a 23 dias.",
  "pegadinha": "Parar nos 18 dias finais ou somar apenas um terço aos 12 dias restantes (o que daria 22 dias), esquecendo que reduzir a equipe em um terço aumenta o tempo restante em metade.",
  "conhecimento": "Quando a equipe muda no meio da tarefa, aplica-se a proporção inversa apenas ao serviço restante e soma-se o tempo já decorrido.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-01-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples",
  "subassunto": "Reforço de equipe para cumprir prazo restante",
  "dificuldade": 5,
  "raciocinio": "Compare o serviço restante com o já executado e o tempo restante com o já gasto para achar o total de agentes, subtraindo depois os 12 iniciais.",
  "enunciado": "Uma equipe de 12 agentes deveria concluir uma vistoria em 15 dias, mantendo ritmo constante. Se, passados 6 dias de trabalho, apenas dois sétimos da vistoria tiverem sido realizados, então, mantido o rendimento individual observado, o acréscimo necessário para finalizar o serviço exatamente no prazo inicialmente previsto será inferior a 9 novos agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos 6 primeiros dias, os 12 agentes acumularam 12 × 6 = 72 agente-dias para executar dois sétimos da vistoria, o que equivale a 36 agente-dias por sétimo. Para os cinco sétimos restantes, serão necessários 5 × 36 = 180 agente-dias nos 9 dias que ainda faltam do prazo. Dividindo 180 por 9, chega-se a 20 agentes no total. Como 12 já atuam na equipe, bastam 20 − 12 = 8 novos agentes, quantidade inferior a 9.",
  "pegadinha": "Confundir o total de agentes necessários (20) com o acréscimo de novos agentes (8) e descartar a afirmação por achar o patamar de 9 muito baixo.",
  "conhecimento": "Para cumprir um prazo com atraso acumulado, calcula-se a equipe total necessária para o saldo de serviço e desconta-se o efetivo já alocado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-02-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Grandezas com sentidos diferentes e eficiência",
  "dificuldade": 5,
  "raciocinio": "Converta as 4 máquinas mais eficientes em máquinas-padrão (4 × 1,25 = 5) e relacione máquinas e horas de forma inversa aos dias, e quilômetros de forma direta.",
  "enunciado": "Em um serviço de sinalização rodoviária, 6 máquinas idênticas, operando 8 horas por dia, pintam 16 km de faixas em 5 dias. Se forem empregadas 4 máquinas com eficiência 25% superior à das anteriores, operando 6 horas por dia, o tempo necessário para pintar 22 km de faixas será inferior a 12 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No cenário inicial, o serviço consome 6 × 8 × 5 = 240 máquina-horas para 16 km, ou seja, 15 máquina-horas por quilômetro. Para pintar 22 km, serão precisas 22 × 15 = 330 máquina-horas padrão. Como as 4 novas máquinas têm eficiência 25% maior, elas equivalem a 4 × 1,25 = 5 máquinas padrão, entregando 5 × 6 = 30 máquina-horas por dia. Assim, o serviço leva 330 ÷ 30 = 11 dias, tempo inferior a 12 dias.",
  "pegadinha": "Desconsiderar o ganho de 25% na eficiência ou aplicá-lo como grandeza direta aos dias, o que levaria a 13,75 dias ou 17,1875 dias.",
  "conhecimento": "Eficiência maior reduz o tempo necessário, sendo inversamente proporcional aos dias na regra de três composta.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-02-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Cálculo da jornada diária com sentidos mistos",
  "dificuldade": 5,
  "raciocinio": "Isole as horas por dia comparando cada grandeza separadamente: menos máquinas exigem mais horas, mais quilômetros exigem mais horas e mais dias exigem menos horas.",
  "enunciado": "Considere que 10 máquinas iguais, operando 6 horas por dia, pintam 12 km de faixas rodoviárias em 5 dias. Nessas condições, para que 6 dessas máquinas pintem 15 km de faixas em 8 dias, mantendo-se o mesmo ritmo operacional, cada máquina precisará trabalhar mais de 8 horas por dia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As 10 máquinas acumulam 10 × 6 × 5 = 300 máquina-horas para pintar 12 km, resultando em 25 máquina-horas por quilômetro. Para 15 km, serão necessárias 15 × 25 = 375 máquina-horas. Como 6 máquinas operarão por 8 dias (48 máquina-dias), a jornada diária será de 375 ÷ 48 = 7,8125 horas, que corresponde a 7 horas, 48 minutos e 45 segundos. Esse valor fica abaixo de 8 horas por dia.",
  "pegadinha": "Estimar o resultado por aproximação sem fechar a conta exata, já que 7,8125 horas fica muito próximo do limite de 8 horas, ou inverter a razão dos dias.",
  "conhecimento": "Na regra de três composta, a jornada diária é inversamente proporcional ao número de máquinas e de dias, e diretamente proporcional à produção.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-03-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Consumo de frota com redução de veículos",
  "dificuldade": 5,
  "raciocinio": "Subtraia 3 viaturas do total inicial (ficam 12) e multiplique o consumo pelas razões diretas de viaturas, horas diárias e dias.",
  "enunciado": "Uma frota de 15 viaturas, rodando 8 horas por dia durante 6 dias, consome 2.160 litros de combustível. Se a frota operar com 3 viaturas a menos, rodando 10 horas por dia durante 9 dias, mantendo-se o mesmo consumo horário por viatura, o gasto total de combustível será superior a 3.300 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No regime inicial, a frota roda 15 × 8 × 6 = 720 viatura-horas e consome 2.160 ÷ 720 = 3 litros por viatura-hora. Com 3 viaturas a menos, passam a rodar 12 viaturas por 10 horas diárias durante 9 dias, totalizando 12 × 10 × 9 = 1.080 viatura-horas. O gasto total será de 1.080 × 3 = 3.240 litros, valor inferior a 3.300 litros.",
  "pegadinha": "Manter as 15 viaturas no cálculo (obtendo 4.050 litros) ou somar 3 em vez de subtrair, além de subestimar a compensação exata entre menos 20% de viaturas e mais 25% de horas diárias.",
  "conhecimento": "Quando todas as grandezas variam no mesmo sentido da incógnita, o consumo final é proporcional ao produto de viaturas, horas diárias e dias.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-03-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Autonomia de dias conforme cota de combustível",
  "dificuldade": 5,
  "raciocinio": "Encontre o consumo por viatura-hora no cenário inicial, calcule o consumo diário da nova operação e divida a cota disponível por esse consumo diário.",
  "enunciado": "Em patrulhamento rodoviário, 12 viaturas, operando 10 horas por dia, consomem 1.800 litros de combustível em 5 dias. Caso o comando disponha de uma cota máxima de 2.520 litros para manter 14 viaturas em atividade por 6 horas diárias, no mesmo padrão de consumo, o estoque disponível será suficiente para exatamente 10 dias completos de operação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Inicialmente, 12 × 10 × 5 = 600 viatura-horas consomem 1.800 litros, o que dá 3 litros por viatura-hora. Na nova escala, 14 viaturas rodando 6 horas por dia acumulam 84 viatura-horas diárias e consomem 84 × 3 = 252 litros por dia. Dividindo a cota de 2.520 litros por 252 litros diários, obtêm-se exatamente 10 dias completos de operação.",
  "pegadinha": "Desconfiar do advérbio “exatamente” ou tratar horas diárias e viaturas como grandezas diretas aos dias, quando ambas são inversas à autonomia do estoque.",
  "conhecimento": "Os dias de autonomia crescem com a cota de combustível, mas variam de forma inversa ao número de veículos e à carga horária diária.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-04-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas proporcionais",
  "subassunto": "Critério real de proporcionalidade inversa",
  "dificuldade": 5,
  "raciocinio": "Verifique se o produto das duas grandezas permanece constante; soma constante não caracteriza proporcionalidade inversa.",
  "enunciado": "Em um deslocamento rodoviário de extensão fixa, a distância já percorrida por uma viatura e a distância que ainda falta percorrer até o destino são grandezas inversamente proporcionais, pois o aumento de uma acarreta necessariamente a diminuição da outra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Duas grandezas só são inversamente proporcionais quando o produto entre elas permanece constante, de modo que dobrar uma reduz a outra à metade. Em um trajeto de extensão fixa, o que permanece constante é a soma entre a distância percorrida e a distância restante, e não o produto. Por exemplo, em um trecho de 100 km, passar de 20 km para 40 km percorridos altera o restante de 80 km para 60 km, e não para 40 km.",
  "pegadinha": "Acreditar que basta uma grandeza diminuir quando a outra aumenta para haver proporcionalidade inversa.",
  "conhecimento": "Grandezas inversamente proporcionais exigem produto constante (x · y = k), e não apenas sentidos opostos de variação.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-04-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Grandezas proporcionais",
  "subassunto": "Relação quadrática versus proporcionalidade direta e inversa",
  "dificuldade": 5,
  "raciocinio": "Confirme os dois julgamentos: razão área/lado varia conforme o lado (não é direta), enquanto velocidade × tempo é igual à distância fixa (é inversa).",
  "enunciado": "Embora a área de um quadrado cresça sempre que seu lado aumenta, essas grandezas não são diretamente proporcionais, pois a razão entre elas varia; já em um trecho fixo, velocidade média e tempo gasto são inversamente proporcionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No quadrado, a área é igual ao lado multiplicado por ele mesmo, de modo que a razão entre a área e o lado equivale ao próprio lado e muda quando o quadrado cresce. Ao dobrar o lado, a área quadruplica, caracterizando relação quadrática, e não proporcionalidade direta. Já em um percurso fixo, o produto da velocidade média pelo tempo gasto é sempre igual à distância total, confirmando a proporcionalidade inversa.",
  "pegadinha": "Assumir que área e lado são diretamente proporcionais apenas porque crescem juntos, ou desconfiar de afirmação longa que combina dois conceitos distintos.",
  "conhecimento": "Na proporcionalidade direta a razão y/x é constante; na inversa o produto x · y é constante.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-05-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples",
  "subassunto": "Conversão de horas e minutos na proporção inversa",
  "dificuldade": 5,
  "raciocinio": "Passe 3 h 20 min para 200 minutos antes de aplicar a proporção inversa com 75/90 e converta o resultado de volta para horas, minutos e segundos.",
  "enunciado": "Um comboio percorre determinado trecho rodoviário em 3 horas e 20 minutos, mantendo velocidade média de 75 km/h. Se o mesmo trecho for percorrido à velocidade média de 90 km/h, o tempo total de viagem será inferior a 2 horas e 45 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Convertendo 3 horas e 20 minutos para minutos, têm-se 200 minutos. Como velocidade e tempo são inversamente proporcionais no mesmo trecho, o novo tempo é 200 × 75 ÷ 90 = 166,66… minutos, que equivalem a 2 horas, 46 minutos e 40 segundos. Esse resultado supera 2 horas e 45 minutos.",
  "pegadinha": "Tratar 3 h 20 min como 3,2 horas ou descontar 20% do tempo porque a velocidade subiu 20%: ambos os erros levam exatamente a 2 h 40 min, abaixo do limite indicado.",
  "conhecimento": "Em contas de tempo, deve-se converter tudo para minutos ou frações de hora (20 min = 1/3 de hora), nunca para decimais diretos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-05-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três simples",
  "subassunto": "Variação percentual em grandezas inversas",
  "dificuldade": 5,
  "raciocinio": "Divida 1 pelo fator da nova velocidade (0,8) para encontrar o fator do novo tempo (1,25) e identificar o acréscimo percentual exato.",
  "enunciado": "Em um trajeto rodoviário de extensão fixa, se uma viatura reduzir sua velocidade média em 20% em relação ao padrão habitual, o tempo necessário para completar o mesmo percurso aumentará exatamente 25%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Reduzir a velocidade em 20% equivale a multiplicá-la por 0,8, isto é, por quatro quintos. Como velocidade e tempo são inversamente proporcionais em um percurso fixo, o tempo passa a ser multiplicado pelo inverso dessa fração, ou seja, cinco quartos, que é 1,25. Multiplicar por 1,25 significa aumentar exatamente 25%.",
  "pegadinha": "Supor que uma redução de 20% na velocidade provoca aumento simétrico de 20% no tempo e rejeitar o termo “exatamente 25%”.",
  "conhecimento": "Em grandezas inversamente proporcionais, se uma é multiplicada pelo fator f, a outra é multiplicada por 1/f.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-06-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Ritmo individual quando tempo difere da equipe",
  "dificuldade": 5,
  "raciocinio": "Ache o tempo de um agente para um veículo (12 minutos) e verifique quantos veículos 8 agentes conseguem inspecionar em 72 minutos.",
  "enunciado": "Considere que 8 agentes, atuando simultaneamente e no mesmo ritmo individual, inspecionam 8 veículos em 12 minutos. Mantido esse ritmo, essa mesma equipe de 8 agentes será suficiente para inspecionar 72 veículos em 72 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Se 8 agentes trabalham juntos e inspecionam 8 veículos em 12 minutos, cada agente inspeciona 1 veículo a cada 12 minutos. Em 72 minutos, que equivalem a seis ciclos de 12 minutos, cada agente inspeciona 6 veículos. Logo, a equipe de 8 agentes inspeciona apenas 8 × 6 = 48 veículos nesse intervalo, sendo necessários 72 ÷ 6 = 12 agentes para atingir 72 veículos.",
  "pegadinha": "Aplicar mecanicamente o atalho do clássico problema “5 fiscais, 5 autos, 5 minutos”, sem notar que o tempo inicial (12 minutos) não coincide com o número de veículos (8).",
  "conhecimento": "A equipe só permanece inalterada quando a produção e o tempo são multiplicados pela mesma razão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-06-06-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três composta",
  "subassunto": "Ritmo coletivo versus ritmo individual",
  "dificuldade": 5,
  "raciocinio": "Calcule o ritmo de um único fiscal (6 × 18 ÷ 9 = 12 minutos por auto) e confira se multiplicar autos e tempo por 4 preserva a equipe de 6 fiscais.",
  "enunciado": "Considere que 6 fiscais, no mesmo ritmo individual, lavram 9 autos em 18 minutos. Se o tempo disponível e a quantidade de autos forem ambos quadruplicados, a mesma equipe de 6 fiscais cumprirá a meta, mantendo cada fiscal o ritmo de 1 auto a cada 12 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No cenário inicial, os 6 fiscais somam 6 × 18 = 108 fiscal-minutos para lavrar 9 autos, o que dá 108 ÷ 9 = 12 minutos para cada fiscal lavrar 1 auto. Quando o tempo sobe para 72 minutos (4 vezes maior) e a meta sobe para 36 autos (também 4 vezes maior), cada fiscal lavra 72 ÷ 12 = 6 autos. Os 6 fiscais produzem juntos 6 × 6 = 36 autos, cumprindo exatamente o prazo.",
  "pegadinha": "Confundir o ritmo coletivo da equipe (1 auto a cada 2 minutos) com o ritmo individual (1 auto a cada 12 minutos) e julgar o número 12 como erro grosseiro.",
  "conhecimento": "O tempo individual por unidade é o tempo coletivo por unidade multiplicado pelo número de integrantes trabalhando em paralelo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-pcpr26-q26-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Trabalho acumulado em múltiplas etapas com máquinas",
  "dificuldade": 5,
  "raciocinio": "Some o trabalho em servidor-horas de cada etapa sobre o total de 120 servidor-horas e converta o tempo decimal final (15,5 h) para horas e minutos.",
  "enunciado": "Em uma central, 10 servidores idênticos processam um lote de dados em 12 horas, no mesmo ritmo. Se os 10 iniciarem o trabalho juntos, 4 forem desligados após 3 horas e, passadas mais 5 horas, 2 dos desligados forem religados até o fim sem perda do serviço feito, o tempo total desde o início superará 15 horas e 20 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O lote inteiro requer 10 × 12 = 120 servidor-horas. Nas 3 primeiras horas, os 10 servidores executam 30 servidor-horas; nas 5 horas seguintes, os 6 servidores restantes executam mais 30 servidor-horas, restando 60 servidor-horas. Com o religamento de 2 máquinas, passam a operar 8 servidores, que levam 60 ÷ 8 = 7,5 horas para encerrar o lote. O tempo total é de 3 + 5 + 7,5 = 15,5 horas, ou 15 horas e 30 minutos, que supera 15 horas e 20 minutos.",
  "pegadinha": "Ler 15,5 horas como “15 horas e 5 minutos” (que seria menor que 15 h 20 min) ou errar a contagem de servidores ativos ao religar 2 deles (6 + 2 = 8).",
  "conhecimento": "Em problemas com várias trocas de equipe, somar o trabalho em máquina-horas por fase evita erros de encadeamento; meia hora equivale a 30 minutos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-pcpr26-q26-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Impacto relativo da perda de máquinas no tempo restante",
  "dificuldade": 5,
  "raciocinio": "Calcule o tempo restante com dois terços das máquinas (9 × 3/2 = 13,5 h) e compare o aumento percentual (50%) com o terço afirmado.",
  "enunciado": "Se 9 equipamentos idênticos concluem o processamento de um lote em 12 horas e, após 3 horas de funcionamento simultâneo, um terço deles é definitivamente desligado sem perda do trabalho já realizado, então o tempo restante necessário para finalizar o lote passa a ser um terço maior que as 9 horas que faltavam antes do desligamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Após 3 horas com os 9 equipamentos, faltariam 9 horas de trabalho com o grupo completo, equivalentes a 9 × 9 = 81 equipamento-horas. Com o desligamento definitivo de um terço dos equipamentos, restam 6 unidades, que precisam de 81 ÷ 6 = 13,5 horas para concluir o saldo. Em relação às 9 horas que faltavam, o acréscimo é de 4,5 horas, o que representa metade (50%) a mais, e não um terço (que resultaria em 12 horas).",
  "pegadinha": "Achar que perder um terço das máquinas aumenta o tempo restante na mesma fração de um terço.",
  "conhecimento": "Reduzir a equipe para dois terços multiplica o tempo restante pelo inverso (três meios), elevando o prazo em 50%.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q39-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Efeito multiplicativo de três grandezas diretas",
  "dificuldade": 5,
  "raciocinio": "Multiplique os três fatores de aumento (1,2 × 1,2 × 1,2 = 1,728) em vez de somar os percentuais.",
  "enunciado": "Em uma operação de fiscalização em que o número de veículos vistoriados é diretamente proporcional à quantidade de agentes, à carga horária diária e ao número de dias de atuação, o aumento simultâneo de 20% em cada uma dessas três grandezas eleva a produção total em mais de 70%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quando a produção é diretamente proporcional ao produto de três grandezas, cada aumento de 20% multiplica o resultado por 1,2. Aplicando o fator às três grandezas simultaneamente, a nova produção passa a ser 1,2 × 1,2 × 1,2 = 1,728 vez a inicial. Isso representa um acréscimo de 72,8%, que é superior a 70%.",
  "pegadinha": "Somar 20% + 20% + 20% = 60% e julgar o item errado por acreditar que o aumento não alcançaria 70%.",
  "conhecimento": "Variações percentuais simultâneas em grandezas diretamente proporcionais à produção compõem-se por multiplicação de fatores, e não por soma.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q39-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Regra de três composta com variações opostas em fatores diretos",
  "dificuldade": 5,
  "raciocinio": "Todas as três grandezas são diretamente proporcionais à área: multiplique 3.600 por (5/4) × (7/6) × (9/10) e compare com 4.800.",
  "enunciado": "Considere que 4 operários, trabalhando 6 horas por dia durante 10 dias, preparam 3.600 m² de terreno junto a uma rodovia. Mantido o mesmo ritmo individual, 5 operários, trabalhando 7 horas por dia durante 9 dias, prepararão uma área superior a 4.800 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na situação inicial, os 4 operários acumulam 4 × 6 × 10 = 240 operário-horas para preparar 3.600 m², rendendo 15 m² por operário-hora. No segundo cenário, 5 operários trabalhando 7 horas por dia durante 9 dias somam 5 × 7 × 9 = 315 operário-horas. Multiplicando 315 por 15 m², obtém-se uma área de 4.725 m², que é inferior a 4.800 m².",
  "pegadinha": "Tratar a redução de 10 para 9 dias como grandeza inversa (o que levaria a 5.833 m²) ou esquecer de incluir a queda nos dias no cálculo (o que daria 5.250 m²).",
  "conhecimento": "Quando a incógnita é a produção (área), operários, horas diárias e dias são todos diretamente proporcionais a ela.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-02-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Regra de três composta com complexidade e arredondamento inteiro",
  "dificuldade": 5,
  "raciocinio": "Inclua a complexidade 20% maior como fator direto sobre os agentes e arredonde o resultado fracionário (10,8) para o inteiro imediatamente superior.",
  "enunciado": "Uma equipe de 12 agentes, atuando 6 horas por dia durante 10 dias, analisa 1.800 ocorrências de complexidade padrão. Para analisar 2.160 ocorrências 20% mais complexas em 12 dias, com jornadas de 8 horas diárias no mesmo ritmo, serão necessários no mínimo 11 agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Inicialmente, 12 × 6 × 10 = 720 agente-horas atendem 1.800 ocorrências padrão, ou 2,5 ocorrências padrão por agente-hora. As 2.160 novas ocorrências, com complexidade 20% maior, equivalem a 2.160 × 1,2 = 2.592 ocorrências padrão, exigindo 2.592 ÷ 2,5 = 1.036,8 agente-horas. Como cada agente trabalha 12 × 8 = 96 horas no período, são necessários 1.036,8 ÷ 96 = 10,8 agentes. Como não existe fração de agente, 10 não bastam e o mínimo necessário é 11.",
  "pegadinha": "Esquecer o acréscimo de 20% na complexidade (que resulta em exatamente 9 agentes) ou hesitar diante do resultado não inteiro 10,8.",
  "conhecimento": "Maior complexidade exige mais trabalho (direta ao efetivo), e quantidades indivisíveis como pessoas devem ser arredondadas para cima para garantir a meta.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-02-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Compensação percentual exata e limite estrito de dias",
  "dificuldade": 5,
  "raciocinio": "Verifique que reduzir a equipe em 20% e ampliar a jornada em 25% mantém a capacidade diária idêntica (0,8 × 1,25 = 1) e cheque a desigualdade estrita “inferior a 12”.",
  "enunciado": "Considere que 10 agentes, atuando 6 horas por dia, auditam 1.500 registros em 8 dias. Se a equipe for reduzida em 20% e a jornada diária for ampliada em 25%, mantido o rendimento individual por hora, o tempo necessário para auditar 2.250 registros será inferior a 12 dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No regime inicial, a equipe entrega 10 × 6 = 60 agente-horas por dia. Com 20% menos agentes (8 agentes) e jornada 25% maior (7,5 horas por dia), a capacidade diária continua sendo 8 × 7,5 = 60 agente-horas por dia. Como a quantidade de registros cresceu na razão de 2.250 ÷ 1.500 = 1,5, o prazo também se multiplica por 1,5, passando de 8 para exatamente 12 dias. Como 12 não é inferior a 12, a afirmação está incorreta.",
  "pegadinha": "Achar que menos 20% somado a mais 25% gera ganho líquido de 5% na produção diária, levando a cerca de 11,4 dias e induzindo ao erro na fronteira “inferior a 12”.",
  "conhecimento": "Uma queda de 20% seguida de alta de 25% no fator complementar anula-se exatamente (0,8 × 1,25 = 1), e “inferior a 12” exclui o próprio 12.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-08-1",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Tempo sexagesimal no cálculo de velocidade média",
  "dificuldade": 5,
  "raciocinio": "Converta 2 h 40 min para 160 minutos (ou 8/3 de hora), ache a distância de 216 km e divida pelas 2 horas pretendidas.",
  "enunciado": "Se uma viatura percorre determinado trecho rodoviário em 2 horas e 40 minutos à velocidade média de 81 km/h, então, para cumprir o mesmo trecho em exatamente 2 horas, a velocidade média necessária será inferior a 105 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como 40 minutos correspondem a dois terços de hora, 2 horas e 40 minutos equivalem a 8/3 de hora (ou 160 minutos). A extensão do trecho é 81 × 8 ÷ 3 = 216 km. Para percorrer 216 km em exatamente 2 horas, a viatura precisa manter velocidade média de 216 ÷ 2 = 108 km/h, que não é inferior a 105 km/h.",
  "pegadinha": "Ler 2 h 40 min como 2,4 horas, o que levaria a 81 × 2,4 ÷ 2 = 97,2 km/h e faria a afirmação parecer verdadeira.",
  "conhecimento": "Minutos estão na base 60, não na base 10: 40 minutos equivalem a 2/3 de hora (0,666… h), e não a 0,4 hora.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-08-2",
  "materia": "rlm",
  "aula": "rlm-06",
  "topico": "Regra de três",
  "subassunto": "Compensação de velocidade na segunda metade do percurso",
  "dificuldade": 5,
  "raciocinio": "Calcule a extensão total (180 km), desconte o tempo gasto na primeira metade (1 h 30 min) do prazo habitual e ache a velocidade para os 90 km restantes em 45 minutos.",
  "enunciado": "Uma viatura cumpre certo trecho em 2 horas e 15 minutos à velocidade média de 80 km/h. Se percorrer a primeira metade da distância a 60 km/h, para terminar o percurso no tempo habitual, a velocidade média na segunda metade deverá superar 110 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Como 2 horas e 15 minutos equivalem a 2,25 horas, a extensão total do percurso é 80 × 2,25 = 180 km, e cada metade mede 90 km. Percorrer os primeiros 90 km a 60 km/h consome 90 ÷ 60 = 1,5 hora, ou 1 hora e 30 minutos. Restam apenas 45 minutos (0,75 hora) para os 90 km finais, exigindo velocidade média de 90 ÷ 0,75 = 120 km/h, valor superior a 110 km/h.",
  "pegadinha": "Usar média aritmética simples e pensar que 20 km/h a menos na primeira metade se compensam com 20 km/h a mais (100 km/h) na segunda metade.",
  "conhecimento": "Quando o percurso se divide em distâncias iguais, a velocidade média global não é a média aritmética das velocidades, pois o trecho mais lento consome mais tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-01-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Aumentos e descontos",
  "subassunto": "Desconto único que desfaz aumentos sucessivos",
  "dificuldade": 5,
  "raciocinio": "Multiplique os fatores de aumento e divida o valor reduzido pelo valor já majorado, nunca pelo inicial.",
  "enunciado": "Uma tarifa administrativa sofreu dois reajustes consecutivos: primeiro subiu 20% e, meses depois, subiu mais 25% sobre o valor já reajustado. Para que a tarifa retorne exatamente ao patamar anterior aos dois reajustes, deverá incidir sobre o valor atual um desconto único superior a 35%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Imagine que a tarifa inicial era de R$ 100,00: após subir 20% foi para R$ 120,00 e, com mais 25% sobre R$ 120,00, chegou a R$ 150,00. Para voltar de R$ 150,00 para R$ 100,00, é preciso tirar R$ 50,00, que correspondem a 50 dividido por 150, ou seja, aproximadamente 33,33% de desconto. Como 33,33% é menor do que 35%, a afirmação de que seria necessário um desconto superior a 35% não se sustenta.",
  "pegadinha": "Somar 20% + 25% (45%) ou repetir o aumento acumulado de 50% como se o desconto incidisse sobre a base inicial.",
  "conhecimento": "Para desfazer um fator acumulado f, o desconto necessário equivale a 1 − (1 ÷ f), sempre menor que a taxa de aumento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-02-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Variação acumulada",
  "subassunto": "Três variações sucessivas com compensação parcial",
  "dificuldade": 5,
  "raciocinio": "Converta cada taxa em fator multiplicativo e multiplique os três em sequência.",
  "enunciado": "Em um trecho monitorado de rodovia federal, o registro anual de sinistros diminuiu 20% no primeiro ano, aumentou 25% no segundo ano em relação ao primeiro e diminuiu 15% no terceiro ano em relação ao segundo. Ao término desse triênio, a redução acumulada no número de sinistros, em comparação com o início do período, foi exatamente igual a 15%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Variações percentuais seguidas sempre se multiplicam por meio de fatores: queda de 20% multiplica por 0,80, aumento de 25% multiplica por 1,25 e queda de 15% multiplica por 0,85. Nos dois primeiros anos, 0,80 × 1,25 resulta em 1,00, o que significa que o total voltou exatamente ao número inicial. Aplicando o terceiro fator, 1,00 × 0,85 = 0,85, o que confirma uma redução acumulada exata de 15% ao fim dos três anos.",
  "pegadinha": "Desconfiar do termo “exatamente igual a 15%” ou somar as taxas (−20 + 25 − 15 = −10%) sem perceber que −20% e +25% se anulam pelo produto.",
  "conhecimento": "Na variação acumulada, uma queda de 20% (fator 0,80) e um aumento de 25% (fator 1,25) se compensam exatamente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-03-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Porcentagem ponderada de subgrupos",
  "dificuldade": 5,
  "raciocinio": "Calcule a fração irregular dentro de cada grupo separadamente usando o peso de cada categoria no total.",
  "enunciado": "Durante uma operação de fiscalização em rodovia federal, 70% dos veículos abordados eram automóveis de passeio e 30% eram veículos de carga. Verificou-se que 10% dos automóveis de passeio e 30% dos veículos de carga apresentavam alguma irregularidade documental. Nessa operação, mais de 18% do total de veículos abordados estavam com irregularidade documental.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Supondo 100 veículos abordados para facilitar, havia 70 automóveis de passeio e 30 veículos de carga. Entre os automóveis, 10% de 70 equivalem a 7 veículos irregulares; entre os de carga, 30% de 30 equivalem a 9 veículos irregulares. Somando os dois grupos, apenas 16 dos 100 veículos (16%) apresentavam irregularidade, percentual inferior aos 18% afirmados.",
  "pegadinha": "Tirar a média simples de 10% e 30% (20%) ou inverter os pesos dos grupos (24%), chegando nos dois casos a um valor acima de 18%.",
  "conhecimento": "Quando grupos têm tamanhos diferentes, a taxa global é a média ponderada das taxas de cada grupo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-03-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Proporção de um subgrupo dentro da parte irregular",
  "dificuldade": 5,
  "raciocinio": "Primeiro ache o total de irregulares de cada categoria e depois mude a base para dividir apenas pelo total de irregulares.",
  "enunciado": "Em uma fiscalização de trânsito, 60% dos veículos inspecionados são automóveis e 40% são motocicletas, constatando-se irregularidades em 5% dos automóveis e em 20% das motocicletas. Considerando-se apenas o grupo de veículos que apresentaram irregularidades nessa fiscalização, as motocicletas correspondem a mais de 70% desse grupo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Usando uma base de 1.000 veículos inspecionados, temos 600 automóveis e 400 motocicletas. Estão irregulares 5% dos 600 automóveis (30 veículos) e 20% das 400 motocicletas (80 veículos), totalizando 110 veículos irregulares. Olhando somente para esses 110 veículos, a participação das motocicletas é 80 dividido por 110, que dá cerca de 72,73%, portanto superior a 70%.",
  "pegadinha": "Achar o percentual de 70% alto demais porque as motocicletas representam só 40% do total de veículos da fiscalização.",
  "conhecimento": "Ao restringir a análise a um subconjunto (apenas os irregulares), esse subconjunto passa a ser o novo 100% da divisão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-04-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Aumentos e descontos",
  "subassunto": "Recuperação do valor inicial após duas variações",
  "dificuldade": 5,
  "raciocinio": "Encontre o fator acumulado das duas variações e divida o preço final por esse fator.",
  "enunciado": "Após sofrer dois reajustes sucessivos — um aumento de 20% seguido de um desconto de 10% sobre o preço reajustado —, o litro de combustível passou a ser vendido por R$ 6,48. Antes dessas alterações, o preço do litro desse combustível era exatamente R$ 6,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Um aumento de 20% multiplica o preço por 1,20 e um desconto posterior de 10% multiplica o novo valor por 0,90, gerando o fator acumulado 1,20 × 0,90 = 1,08. Para descobrir o preço original, divide-se o preço final pelo fator acumulado: 6,48 ÷ 1,08 = 6,00. Conferindo na ida, R$ 6,00 com mais 20% vai para R$ 7,20 e, com 10% de desconto (menos R$ 0,72), fecha exatamente em R$ 6,48.",
  "pegadinha": "Somar as taxas (+20% − 10% = +10%) e dividir por 1,10, ou subtrair 8% diretamente de R$ 6,48 em vez de dividir por 1,08.",
  "conhecimento": "O valor anterior a variações sucessivas é sempre o valor final dividido pelo produto dos fatores.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-05-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Variação percentual",
  "subassunto": "Base correta na variação entre taxas",
  "dificuldade": 5,
  "raciocinio": "Divida a diferença entre as taxas pela taxa inicial, jamais pela taxa final.",
  "enunciado": "Em determinado período, o índice de retenção de veículos em um posto de fiscalização passou de 12% para 15% do total abordado. Nessa situação, o referido índice registrou um crescimento percentual de 20% em relação ao patamar anterior.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando uma taxa sobe de 12% para 15%, o aumento absoluto é de 3 pontos percentuais (15 − 12). Para medir o crescimento percentual relativo, compara-se esse ganho de 3 pontos com o valor de partida, que era 12: 3 ÷ 12 = 0,25, ou seja, 25% de crescimento. O valor de 20% só aparece quando se divide erradamente 3 pela taxa nova (15).",
  "pegadinha": "Evitar o erro básico de responder 3%, mas dividir a diferença pela taxa final (3 ÷ 15 = 20%) em vez da inicial.",
  "conhecimento": "Variação percentual entre taxas é sempre (taxa final − taxa inicial) ÷ taxa inicial.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-05-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Variação percentual",
  "subassunto": "Diferença entre pontos percentuais e queda relativa",
  "dificuldade": 5,
  "raciocinio": "Separe a subtração direta (pontos percentuais) da divisão pela taxa original (redução percentual relativa).",
  "enunciado": "Se a taxa de inadimplência de um órgão arrecadador recuar de 20% para 16% em um trimestre, essa mudança corresponderá a uma queda de 4 pontos percentuais e, simultaneamente, a uma redução relativa de 20% na taxa inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A diferença em pontos percentuais vem da subtração simples entre os dois percentuais: 20 − 16 = 4 pontos percentuais. Já a redução relativa mede que fatia da taxa antiga desapareceu: 4 dividido pelos 20 iniciais resulta em 0,20, isto é, 20% de redução. Assim, as duas medidas descritas na afirmação descrevem exatamente a mesma queda sob óticas diferentes.",
  "pegadinha": "Achar estranho que a redução relativa dê os mesmos 20% da taxa inicial, ou dividir 4 por 16 e achar 25%.",
  "conhecimento": "Pontos percentuais medem a diferença absoluta entre taxas; variação relativa divide essa diferença pela taxa inicial.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-06-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Acréscimo de soluto puro em mistura",
  "dificuldade": 5,
  "raciocinio": "Lembre que o volume acrescentado aumenta tanto a quantidade de etanol quanto o volume total do tanque.",
  "enunciado": "Um reservatório contém 300 litros de uma mistura combustível composta por 20% de etanol anidro e 80% de gasolina. Para elevar a concentração de etanol anidro dessa mistura para 40%, será suficiente acrescentar 60 litros de etanol puro ao reservatório.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Inicialmente há 60 litros de etanol (20% de 300) e 240 litros de gasolina, que não mudam de quantidade. Se colocarmos mais 60 litros de etanol, o etanol sobe para 120 litros, mas o volume total do reservatório também cresce para 360 litros, deixando a concentração em 120 ÷ 360 = 33,33%. Para chegar a 40% de etanol, os 240 litros fixos de gasolina devem ser 60% do total final (400 litros), exigindo o acréscimo de 100 litros de etanol puro.",
  "pegadinha": "Calcular 40% dos 300 litros originais (120 litros) e subtrair os 60 iniciais, esquecendo que o volume total deixa de ser 300 litros.",
  "conhecimento": "Em problemas de mistura, acompanhar o componente que permanece com quantidade fixa simplifica o cálculo do novo total.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-07-06-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Diluição de mistura por acréscimo de solvente",
  "dificuldade": 5,
  "raciocinio": "Mantenha fixa a quantidade absoluta do aditivo e divida esse valor pelo novo volume total após a adição de água.",
  "enunciado": "Considere um tanque com 150 litros de uma solução contendo 40% de aditivo concentrado e 60% de água. Caso sejam adicionados 50 litros de água pura a esse tanque, sem retirada de líquido, a concentração do aditivo passará a ser exatamente 30% da nova mistura.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No início, o aditivo ocupa 40% de 150 litros, o que equivale a 60 litros puros de aditivo. Como apenas água é acrescentada, a quantidade de aditivo continua sendo exatamente 60 litros, enquanto o volume total do tanque passa de 150 para 200 litros. Dividindo 60 litros de aditivo pelo novo total de 200 litros, encontra-se 0,30, ou seja, exatamente 30%.",
  "pegadinha": "Estimar que aumentar o volume em um terço (50 litros sobre 150) reduziria a concentração em um terço, levando a cerca de 26,7%.",
  "conhecimento": "Ao diluir uma solução com solvente puro, a nova concentração é a quantidade fixa do soluto dividida pelo novo volume total.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-038-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Três variações percentuais sucessivas em fluxo viário",
  "dificuldade": 5,
  "raciocinio": "Aplique cada variação sobre o resultado do feriado anterior, multiplicando os três fatores.",
  "enunciado": "Em um posto de rodovia federal, o fluxo médio de veículos no primeiro feriado do ano superou em 20% o movimento de um dia útil. No segundo feriado, o fluxo foi 25% maior que o do primeiro; no terceiro feriado, porém, houve retração de 30% em relação ao segundo. Nessas condições, o fluxo do terceiro feriado superou em 15% o movimento de um dia útil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Tomando 100 veículos como base de um dia útil, o primeiro feriado (+20%) registrou 120 veículos e o segundo (+25% sobre 120) atingiu 150 veículos. No terceiro feriado, a queda de 30% incide sobre 150 (redução de 45 veículos), levando o movimento para 105 veículos. Assim, o terceiro feriado ficou apenas 5% acima do dia útil, e não 15%.",
  "pegadinha": "Somar algebricamente as três taxas (+20% + 25% − 30% = +15%) como se todas tivessem a mesma base.",
  "conhecimento": "Porcentagens aplicadas em cadeia atuam sobre bases sempre atualizadas e se combinam pelo produto dos fatores: 1,20 × 1,25 × 0,70 = 1,05.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q37-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Saldo devedor com juros compostos mês a mês",
  "dificuldade": 5,
  "raciocinio": "Atualize a dívida após o primeiro mês, abata a primeira parcela e só então aplique os juros do segundo mês.",
  "enunciado": "João adquiriu um equipamento de R$ 800,00 para pagamento em duas parcelas mensais, com a primeira vencendo um mês após a compra, sob juros compostos de 5% ao mês incidindo sobre o saldo devedor. Sabendo que a primeira parcela paga por João foi de R$ 440,00, a segunda parcela necessária para quitar integralmente a dívida foi de R$ 420,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ao completar um mês, os R$ 800,00 iniciais sofrem 5% de juros (R$ 40,00) e sobem para R$ 840,00. Com o pagamento de R$ 440,00 na primeira parcela, o saldo devedor cai para R$ 400,00. No segundo mês, os 5% de juros incidem apenas sobre esses R$ 400,00 restantes (mais R$ 20,00), fixando a segunda parcela em exatos R$ 420,00.",
  "pegadinha": "Aplicar 5% por dois meses sobre o valor total de R$ 800,00 (R$ 882,00) e depois subtrair R$ 440,00, obtendo o valor incorreto de R$ 442,00.",
  "conhecimento": "Em financiamentos parcelados, os juros de cada período incidem apenas sobre o saldo que ainda permanece em aberto após o pagamento anterior.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q37-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Acréscimo total pago sobre o preço à vista no parcelamento",
  "dificuldade": 5,
  "raciocinio": "Calcule a segunda parcela sobre o saldo restante e compare a soma das duas parcelas com o valor à vista.",
  "enunciado": "Maria financiou uma compra no valor à vista de R$ 1.000,00 em duas parcelas mensais consecutivas, sendo a primeira paga um mês após a compra no valor de R$ 600,00, com incidência mensal de 10% de juros compostos sobre o saldo devedor. Ao quitar o financiamento com a segunda parcela, o valor total desembolsado por Maria superou em mais de 18% o preço à vista do produto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Após o primeiro mês, os R$ 1.000,00 viram R$ 1.100,00 (com 10% de juros) e, descontados os R$ 600,00 pagos, restam R$ 500,00 de saldo devedor. No segundo mês, 10% sobre R$ 500,00 geram mais R$ 50,00 de juros, de modo que a segunda parcela é de R$ 550,00. Somando R$ 600,00 e R$ 550,00, Maria desembolsou R$ 1.150,00 no total, ou seja, 15% acima do valor à vista — percentual abaixo dos 18% afirmados.",
  "pegadinha": "Assumir que 10% ao mês em dois meses gera 21% (ou 20%) de acréscimo total, ignorando que grande parte da dívida foi amortizada já no primeiro mês.",
  "conhecimento": "Quando há pagamento intermediário, o percentual total de juros sobre o valor à vista é menor que a taxa composta acumulada do prazo inteiro.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q41-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Distinção entre grandezas decrescentes e inversamente proporcionais",
  "dificuldade": 5,
  "raciocinio": "Teste se o produto entre altitude e pressão permanece constante em todos os pares fornecidos.",
  "enunciado": "Em um experimento sobre variação da pressão atmosférica com a altitude, registraram-se os seguintes valores: a 1 km, 0,89 atm; a 2 km, 0,80 atm; a 4 km, 0,62 atm; e a 8 km, 0,34 atm. Com base nesses dados, no intervalo observado, a pressão atmosférica e a altitude comportam-se como grandezas inversamente proporcionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para que duas grandezas sejam inversamente proporcionais, não basta uma diminuir enquanto a outra aumenta: o produto entre elas precisa ser sempre o mesmo número. Multiplicando cada par da tabela, temos 1 × 0,89 = 0,89, 2 × 0,80 = 1,60, 4 × 0,62 = 2,48 e 8 × 0,34 = 2,72. Como os produtos variam — e ao dobrar a altitude de 2 km para 4 km a pressão não cai pela metade —, não há proporcionalidade inversa.",
  "pegadinha": "Confundir o comportamento simplesmente decrescente (“quando uma sobe, a outra desce”) com proporcionalidade inversa.",
  "conhecimento": "Grandezas inversamente proporcionais exigem produto constante; ao dobrar uma, a outra reduz-se exatamente à metade.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q41-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Comparação de reduções percentuais em tabela de medições",
  "dificuldade": 5,
  "raciocinio": "Calcule a queda percentual em cada trecho usando o valor inicial de cada intervalo e não confunda o que restou com o que caiu.",
  "enunciado": "De acordo com medições atmosféricas, a pressão é de 1,00 atm ao nível do mar (0 km), 0,80 atm a 2 km de altitude, 0,40 atm a 7 km e 0,28 atm a 9 km. Considerando esses registros, a redução percentual da pressão quando a altitude passa de 2 km para 7 km é inferior à redução percentual observada quando a altitude passa do nível do mar para 7 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na passagem de 2 km (0,80 atm) para 7 km (0,40 atm), a pressão cai pela metade, o que representa uma redução de 50%. Já do nível do mar (1,00 atm) para 7 km (0,40 atm), a pressão cai 0,60 atm em relação a 1,00 atm, ou seja, uma redução de 60% — pois 0,40 atm é o que restou, não o que caiu. Como 50% é menor que 60%, a comparação apresentada está de acordo com os dados.",
  "pegadinha": "Ler 0,40 atm como se fosse “redução de 40%” em relação ao nível do mar, o que inverteria a comparação para 50% > 40%.",
  "conhecimento": "Redução percentual mede o quanto diminuiu em relação ao valor inicial, não o percentual que restou no final.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-012-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Aumento seguido de redução percentual em reavaliação",
  "dificuldade": 5,
  "raciocinio": "Multiplique o fator de acréscimo pelo fator de redução para obter a variação líquida exata.",
  "enunciado": "Um lote de mercadorias apreendidas em fiscalização rodoviária foi reavaliado com acréscimo de 25% e, posteriormente, sofreu depreciação de 12% sobre o valor reavaliado. Ao final dessas duas etapas, a valorização líquida do lote em relação à estimativa original foi exatamente igual a 10%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Partindo de um valor hipotético de R$ 1.000,00, o acréscimo de 25% eleva o lote para R$ 1.250,00. Em seguida, a depreciação de 12% sobre R$ 1.250,00 retira R$ 150,00 (pois 10% são R$ 125,00 e 2% são R$ 25,00), deixando o valor final em R$ 1.100,00. Como R$ 1.100,00 supera R$ 1.000,00 em R$ 100,00, a valorização líquida fecha em exatamente 10%.",
  "pegadinha": "Subtrair 12% de 25% e achar 13%, desconfiando do valor redondo “exatamente igual a 10%”.",
  "conhecimento": "Um aumento de 25% seguido de queda de 12% equivale ao fator 1,25 × 0,88 = 1,10, isto é, +10% líquidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-03-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Ordem das variações sucessivas e resultado líquido",
  "dificuldade": 5,
  "raciocinio": "Verifique se a ordem dos fatores altera o produto e calcule se o fator final fica acima ou abaixo de 1.",
  "enunciado": "O custo de manutenção de uma viatura passou por três reajustes sucessivos: aumento de 20%, desconto de 25% e novo aumento de 10%. Caso a ordem desses três percentuais tivesse sido invertida — aplicando-se primeiro o aumento de 10%, depois o desconto de 25% e por último o aumento de 20% —, o custo final seria diferente, ficando acima do valor inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Variações percentuais sucessivas correspondem à multiplicação dos seus fatores: 1,20 × 0,75 × 1,10 = 0,99. Como a ordem dos números em uma multiplicação não muda o resultado, inverter a sequência (1,10 × 0,75 × 1,20) leva exatamente ao mesmo fator 0,99. Portanto, além de o custo final não mudar, ele fica 1% abaixo do valor inicial em ambas as ordens.",
  "pegadinha": "Acreditar que a ordem das porcentagens altera o resultado final ou somar as taxas (+20 − 25 + 10 = +5%) para concluir que o valor subiria.",
  "conhecimento": "A multiplicação de fatores percentuais é comutativa: a ordem em que aumentos e descontos sucessivos ocorrem não altera o valor final.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-04-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Porcentagem de porcentagem com pesos desiguais",
  "dificuldade": 5,
  "raciocinio": "Converta a taxa de cada grupo para o efetivo total antes de somar os percentuais.",
  "enunciado": "Em uma superintendência regional, 35% dos servidores são mulheres e 65% são homens. Sabe-se que 40% das mulheres e 20% dos homens atuam exclusivamente em atividades administrativas. Nessas condições, o percentual do efetivo total que atua exclusivamente em atividades administrativas é igual a 27%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Imaginando um efetivo de 1.000 servidores, existem 350 mulheres e 650 homens. Atuam nas atividades administrativas 40% das 350 mulheres (140 servidoras) e 20% dos 650 homens (130 servidores). Somando 140 + 130, obtêm-se 270 servidores em 1.000, o que corresponde exatamente a 27% do efetivo total.",
  "pegadinha": "Calcular a média simples entre 40% e 20% (30%) ou trocar os pesos (33%) e julgar o número 27% como incorreto.",
  "conhecimento": "Para obter o percentual global de uma característica dividida em subgrupos, multiplica-se a taxa de cada subgrupo pela sua fatia no total e somam-se os resultados.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-04-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Participação relativa dentro de um setor específico",
  "dificuldade": 5,
  "raciocinio": "Calcule quantos homens e mulheres do total entram no setor e depois divida o grupo feminino pelo total do setor.",
  "enunciado": "Em uma unidade operacional com efetivo formado por 40% de mulheres e 60% de homens, 30% das mulheres e 20% dos homens trabalham na central de monitoramento. Considerando-se apenas os servidores lotados nessa central de monitoramento, as mulheres representam mais de 55% desse setor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Adotando 100 servidores no efetivo total, há 40 mulheres e 60 homens. Na central de monitoramento trabalham 30% das 40 mulheres (12 pessoas) e 20% dos 60 homens (também 12 pessoas), somando 24 servidores no setor. Como são 12 mulheres em um total de 24 pessoas, elas correspondem exatamente a 50% da central, e não a mais de 55%.",
  "pegadinha": "Comparar diretamente as taxas de 30% e 20% sem ponderar pelo tamanho dos grupos, calculando 30 ÷ (30 + 20) = 60%.",
  "conhecimento": "Uma taxa maior aplicada a um grupo menor pode gerar exatamente a mesma quantidade absoluta que uma taxa menor em um grupo maior.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-09-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Assimetria percentual na queda e no retorno ao valor inicial",
  "dificuldade": 5,
  "raciocinio": "Verifique separadamente a base da queda no primeiro ano e a base do aumento no segundo ano.",
  "enunciado": "O número anual de ocorrências em um posto de fiscalização rodoviária caiu de 400 para 320 em um ano e retornou a 400 no ano seguinte. Nessa situação, o percentual de redução no primeiro ano e o percentual de crescimento no segundo ano foram ambos iguais a 20%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nos dois anos a variação em quantidade foi de 80 ocorrências, mas a base de cálculo mudou de um ano para o outro. No primeiro ano, a queda de 80 ocorreu sobre 400 ocorrências (80 ÷ 400 = 20%); no segundo ano, o aumento de 80 ocorreu sobre a base menor de 320 (80 ÷ 320 = 25%). Como o crescimento do segundo ano foi de 25%, não procede dizer que ambos os percentuais foram de 20%.",
  "pegadinha": "Validar “ambos iguais a 20%” por ver a mesma diferença absoluta de 80 ocorrências e acertar o primeiro cálculo.",
  "conhecimento": "Uma queda e um retorno de mesmo valor absoluto geram porcentagens diferentes porque o aumento parte de uma base menor.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-09-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Regra geral para queda e aumento de mesma taxa",
  "dificuldade": 5,
  "raciocinio": "Multiplique os fatores (1 − p/100) e (1 + p/100) pelo produto notável da diferença de quadrados.",
  "enunciado": "Sempre que uma grandeza positiva sofre uma redução de p% e, em seguida, um aumento de p% sobre o valor reduzido, sendo p maior que 0 e menor que 100, o valor final fica abaixo do original, com uma queda líquida diretamente proporcional ao quadrado de p.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Aplicar queda de p% e depois aumento de p% equivale a multiplicar o valor original por (1 − p/100) × (1 + p/100), que resulta em 1 − p²/10.000. Como p é positivo e menor que 100, o termo p²/10.000 é sempre positivo, garantindo que o valor final fique sempre abaixo do original. Por exemplo, com 10% a queda líquida é 1% (10² ÷ 100) e com 20% é 4% (20² ÷ 100), confirmando a proporcionalidade direta ao quadrado de p.",
  "pegadinha": "Desconfiar do termo absoluto “Sempre” ou acreditar que reduzir e aumentar a mesma porcentagem devolve o valor inicial.",
  "conhecimento": "Uma redução de p% seguida de aumento de p% (ou vice-versa) produz sempre queda líquida igual a (p² ÷ 100)%.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-10-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Conversão de lucro sobre venda para lucro sobre custo",
  "dificuldade": 5,
  "raciocinio": "Subtraia o lucro do preço de venda para descobrir o custo e depois divida o lucro pelo custo.",
  "enunciado": "Um fornecedor comercializa determinado equipamento de sinalização por R$ 500,00, obtendo lucro equivalente a 20% do preço de venda. Calculado sobre o preço de custo, esse mesmo lucro equivale a uma margem inferior a 22%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como o lucro é de 20% sobre o preço de venda de R$ 500,00, o ganho em reais vale R$ 100,00. Subtraindo esse lucro do preço de venda, descobre-se que o equipamento custou R$ 400,00 (500 − 100). Calculando o percentual sobre o custo, temos 100 dividido por 400, o que resulta em 25% — margem superior, e não inferior, a 22%.",
  "pegadinha": "Inverter a direção da conta (fazer 20 ÷ 120 ≈ 16,67%, que seria passar do custo para a venda) ou repetir os 20%.",
  "conhecimento": "Como o preço de custo é menor que o preço de venda em operações lucrativas, a taxa de lucro sobre o custo é sempre maior que a taxa sobre a venda.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a01-10-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Porcentagem",
  "subassunto": "Lucro sobre custo após desconto no preço de venda",
  "dificuldade": 5,
  "raciocinio": "Aplique o desconto sobre o preço já acrescido da margem, não sobre o custo original.",
  "enunciado": "Um comerciante precificou um acessório automotivo com lucro de 50% sobre o preço de custo. Caso conceda um desconto de 20% sobre esse preço de venda ao cliente, o comerciante ainda obterá lucro igual a 20% sobre o preço de custo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Supondo que o acessório custou R$ 100,00, o preço de venda com 50% de lucro sobre o custo é R$ 150,00. Um desconto de 20% sobre R$ 150,00 retira R$ 30,00 (0,20 × 150), reduzindo o preço final para R$ 120,00. Comparando os R$ 120,00 recebidos com o custo de R$ 100,00, o lucro restante é de R$ 20,00, exatamente 20% sobre o preço de custo.",
  "pegadinha": "Subtrair as porcentagens (50% − 20% = 30%) e concluir que o lucro ainda seria de 30% sobre o custo.",
  "conhecimento": "O desconto incide sobre o preço de venda (base maior), reduzindo o lucro sobre o custo em mais pontos percentuais do que a taxa de desconto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q13-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Aumentos e descontos",
  "subassunto": "Total da compra com desconto e acréscimo sucessivos",
  "dificuldade": 5,
  "raciocinio": "Some todos os itens da compra, aplique o fator de desconto de 8% e só então acrescente 5% sobre o novo subtotal.",
  "enunciado": "O setor de compras de um órgão público adquiriu 25 pacotes de papel por R$ 12,00 cada, 20 caixas de canetas por R$ 7,50 cada e 10 cartuchos de tinta por R$ 80,00 cada. O fornecedor concedeu desconto de 8% sobre o valor total do pedido e, sobre o montante já com desconto, incidiu taxa de entrega de 5%. Nessas condições, o gasto final do órgão superou R$ 1.200,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Os gastos brutos são R$ 300,00 de papel (25 × 12), R$ 150,00 de canetas (20 × 7,50) e R$ 800,00 de cartuchos (10 × 80), somando R$ 1.250,00. Com 8% de desconto (menos R$ 100,00), o subtotal cai para R$ 1.150,00. Aplicando 5% de taxa de entrega sobre R$ 1.150,00, acrescentam-se R$ 57,50, chegando ao gasto final de R$ 1.207,50, que realmente supera R$ 1.200,00.",
  "pegadinha": "Parar no valor com desconto (R$ 1.150,00) ou errar por margem pequena a conta final, já que o valor ultrapassa o limite por apenas R$ 7,50.",
  "conhecimento": "Um desconto de 8% seguido de acréscimo de 5% equivale ao fator 0,92 × 1,05 = 0,966 sobre o valor bruto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q19-1",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Percentual do vencedor sobre os votos válidos",
  "dificuldade": 5,
  "raciocinio": "Some apenas os votos das chapas para achar a base de votos válidos e divida a votação da vencedora por essa base.",
  "enunciado": "Na eleição para a diretoria de uma associação de servidores, com apenas duas chapas concorrentes, a chapa vencedora obteve 44% do total de votos apurados e a chapa derrotada recebeu 36%, sendo os demais votos brancos ou nulos. Considerando-se exclusivamente os votos válidos, a chapa vencedora alcançou mais de 56% da votação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Votos válidos incluem apenas os votos dados às chapas concorrentes, somando 44% + 36% = 80% do total (os outros 20% foram brancos ou nulos). Para saber a parcela da chapa vencedora entre os válidos, divide-se 44 por 80, obtendo 0,55, isto é, exatamente 55%. Como 55% fica abaixo do patamar de 56%, a afirmação não corresponde ao resultado real.",
  "pegadinha": "Chutar por aproximação que 44% em uma base reduzida passaria de 56%, quando a divisão exata fecha em 55%.",
  "conhecimento": "Ao excluir brancos e nulos, a soma dos votos nominais passa a ser o novo 100% para o cálculo do percentual de cada concorrente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q19-2",
  "materia": "rlm",
  "aula": "rlm-07",
  "topico": "Cálculo de porcentagem",
  "subassunto": "Vantagem em pontos percentuais no total e nos votos válidos",
  "dificuldade": 5,
  "raciocinio": "Calcule a diferença de pontos no total e refaça as taxas de cada opção dividindo pelos votos válidos.",
  "enunciado": "Em uma consulta interna com duas opções de escala de serviço, 48% do total de participantes votaram na opção A, 32% votaram na opção B e os demais registraram voto em branco ou nulo. Nesse cenário, a vantagem da opção A sobre a opção B foi de 16 pontos percentuais no total de participantes, mas correspondeu a 20 pontos percentuais quando computados apenas os votos válidos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sobre o total de participantes, a diferença entre as opções é direta: 48 − 32 = 16 pontos percentuais. Excluindo os 20% de brancos e nulos, os votos válidos somam 80% do total (48% + 32%), de modo que a opção A obteve 48 ÷ 80 = 60% dos válidos e a opção B ficou com 32 ÷ 80 = 40%. A diferença entre 60% e 40% resulta exatamente nos 20 pontos percentuais afirmados.",
  "pegadinha": "Acreditar que a diferença em pontos percentuais permaneceria igual a 16 mesmo após retirar os votos brancos e nulos da base.",
  "conhecimento": "Ao reduzir a base total de 100% para 80% (votos válidos), tanto os percentuais individuais quanto a diferença entre eles são divididos por 0,80.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-01-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 1º grau",
  "subassunto": "Fração do restante",
  "dificuldade": 5,
  "raciocinio": "Aplicar a segunda fração apenas sobre o que sobrou da primeira etapa e igualar a sobra final aos 48 km.",
  "enunciado": "Durante um patrulhamento, uma viatura percorreu 1/3 de um trecho pela manhã e 2/5 do restante à tarde, faltando ainda 48 km para o fim da rota. Nessa situação, a extensão total do trecho é superior a 150 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um bolo do qual você come 1/3 no almoço e, à tarde, come 2/5 apenas do pedaço que sobrou na travessa, e não do bolo inteiro.\nFórmula: Fração restante final = (1 − f₁) × (1 − f₂), em que f₁ é a fração da manhã e f₂ é a fração tirada do restante, tudo em relação ao total T (em km). Serve para achar qual parte do todo corresponde aos 48 km finais.\nPasso 1: achar o que sobrou após a manhã. 1 − 1/3 = 2/3 do trecho.\nPasso 2: achar o que sobrou após a tarde (se foram 2/5 do restante, sobram 3/5 desse restante). (3/5) × (2/3) = 6/15 = 2/5 do total.\nPasso 3: igualar essa fração aos 48 km e achar T. (2/5) × T = 48 → T = (48 × 5) ÷ 2 = 240 ÷ 2 = 120 km.\nConclusão: o trecho mede 120 km, e não mais de 150 km. Quem soma 1/3 + 2/5 = 11/15 ignora a expressão “do restante”, acha que faltam 4/15 e chega ao valor errado de 180 km.\nRegra rápida: quando aparecer “do restante”, multiplique as frações que sobram em cada etapa em vez de somá-las.",
  "pegadinha": "Somar 1/3 + 2/5 como se ambas incidissem sobre o total, obtendo 180 km em vez de 120 km.",
  "conhecimento": "Frações sucessivas sobre o restante multiplicam as parcelas que sobram em cada etapa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-02-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Sistemas lineares",
  "subassunto": "Duas quantidades com valores diferentes",
  "dificuldade": 5,
  "raciocinio": "Resolver o sistema 2×2 para achar as quantidades e, depois, calcular o subtotal financeiro de cada tipo de autuação.",
  "enunciado": "Em uma fiscalização rodoviária, foram lavrados 34 autos de infração, uns de R$ 195,00 e outros de R$ 130,00, somando R$ 5.330,00. Nessa operação, o valor total das autuações de R$ 195,00 superou o das de R$ 130,00, embora estas tenham sido mais numerosas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num caixa com 34 notas de dois valores; se todas fossem da menor, faltaria dinheiro, e cada troca pela maior cobre a diferença de preço.\nFórmula: g + m = 34 e 195 × g + 130 × m = 5.330, sendo g os autos de R$ 195,00 e m os de R$ 130,00. Serve para descobrir duas quantidades ao mesmo tempo.\nPasso 1: isolar m. m = 34 − g.\nPasso 2: substituir e resolver. 195 × g + 130 × (34 − g) = 5.330 → 65 × g + 4.420 = 5.330 → 65 × g = 910 → g = 910 ÷ 65 = 14.\nPasso 3: calcular m e os subtotais. m = 34 − 14 = 20. Total de R$ 195,00: 14 × 195 = R$ 2.730,00. Total de R$ 130,00: 20 × 130 = R$ 2.600,00.\nConclusão: os autos de R$ 130,00 foram mais numerosos (20 contra 14), mas os de R$ 195,00 arrecadaram mais (R$ 2.730,00 contra R$ 2.600,00), confirmando a afirmação.\nRegra rápida: menos unidades de valor maior podem render mais que muitas unidades de valor menor; faça o subtotal de cada grupo.",
  "pegadinha": "Supor que o tipo mais numeroso obrigatoriamente arrecadou mais, sem calcular os subtotais após resolver o sistema.",
  "conhecimento": "Sistema linear de duas equações combinado com a comparação dos valores parciais de cada grupo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-03-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau",
  "subassunto": "Soma dos quadrados das raízes",
  "dificuldade": 5,
  "raciocinio": "Dividir os coeficientes por a = 2 para obter soma e produto das raízes e aplicar S² − 2P.",
  "enunciado": "Sendo x₁ e x₂ as raízes reais da equação 2x² − 8x + 3 = 0, o valor de x₁² + x₂² é inferior a 15.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num quadrado grande feito de dois pedaços; para sobrar só a soma dos dois quadrados menores, você precisa descontar os dois retângulos do meio.\nFórmula: em a × x² + b × x + c = 0, S = −b ÷ a é a soma das raízes, P = c ÷ a é o produto e x₁² + x₂² = S² − 2 × P. Serve para achar o resultado sem resolver raízes quebradas.\nPasso 1: conferir se existem raízes reais. Δ = (−8)² − 4 × 2 × 3 = 64 − 24 = 40 (como Δ > 0, existem).\nPasso 2: achar S e P dividindo por a = 2. S = 8 ÷ 2 = 4 e P = 3 ÷ 2 = 1,5.\nPasso 3: calcular a soma dos quadrados. x₁² + x₂² = 4² − 2 × 1,5 = 16 − 3 = 13.\nConclusão: o valor encontrado é 13, realmente inferior a 15. Quem esquece de subtrair 2 × P obtém 16 e quem esquece de dividir por a = 2 chega a 58.\nRegra rápida: sempre divida por a para achar S e P, e depois tire 2 × P de S².",
  "pegadinha": "Esquecer de dividir b e c por a = 2 ou confundir a soma dos quadrados com o quadrado da soma (16).",
  "conhecimento": "Relações de Girard (S = −b/a e P = c/a) junto à identidade x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-03-2",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau",
  "subassunto": "Existência de raízes reais e soma dos quadrados",
  "dificuldade": 5,
  "raciocinio": "Calcular o discriminante Δ antes de aplicar soma e produto para verificar se existem raízes reais.",
  "enunciado": "A equação x² − 6x + 11 = 0 admite duas raízes reais cuja soma dos quadrados é igual a 14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: tentar calcular propriedades de raízes reais que não existem é como dividir o troco de uma compra que nunca foi feita; primeiro é preciso conferir se há solução real.\nFórmula: Δ = b² − 4 × a × c, em que a, b e c são os coeficientes de a × x² + b × x + c = 0. Serve para testar se a equação possui raízes reais (só existem quando Δ ≥ 0).\nPasso 1: identificar os coeficientes em x² − 6x + 11 = 0. a = 1, b = −6 e c = 11.\nPasso 2: calcular o discriminante Δ. Δ = (−6)² − 4 × 1 × 11 = 36 − 44 = −8.\nPasso 3: interpretar o sinal de Δ. Como −8 < 0, a equação não possui raízes reais.\nConclusão: a afirmação falha porque não existem raízes reais. Quem pula o teste do Δ calcula S = 6, P = 11 e faz 6² − 2 × 11 = 14, caindo na armadilha.\nRegra rápida: antes de usar soma e produto em questão sobre raízes reais, confira se Δ ≥ 0.",
  "pegadinha": "Aplicar S² − 2P = 14 automaticamente sem perceber que Δ = −8 < 0 impede a existência de raízes reais.",
  "conhecimento": "Uma equação do 2º grau só admite raízes reais quando o discriminante Δ = b² − 4ac é maior ou igual a zero.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-04-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau",
  "subassunto": "Problema de área e perímetro",
  "dificuldade": 5,
  "raciocinio": "Achar os lados positivos pela área, calcular o perímetro dos quatro lados e multiplicar pelo custo unitário.",
  "enunciado": "Um pátio retangular destinado à retenção de veículos tem área de 96 m², e seu comprimento supera a largura em 4 m. Para cercar todo o perímetro desse pátio com tela a R$ 45,00 o metro linear, o gasto total será inferior a R$ 1.500,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: cercar um quintal exige tela nos quatro lados; a área mede o chão por dentro, enquanto o perímetro mede toda a volta.\nFórmula: Área = x × (x + 4) e Perímetro = 2 × (largura + comprimento), em metros (m) e m². Serve para achar os lados e calcular o contorno completo.\nPasso 1: montar a equação. x × (x + 4) = 96 → x² + 4x − 96 = 0.\nPasso 2: achar a largura positiva. Δ = 4² − 4 × 1 × (−96) = 16 + 384 = 400 (raiz = 20). x = (−4 + 20) ÷ 2 = 8 m (descarta-se −12).\nPasso 3: calcular lados e perímetro. Largura = 8 m e comprimento = 12 m. Perímetro = 2 × (8 + 12) = 40 m.\nPasso 4: multiplicar pelo preço do metro. 40 × 45 = R$ 1.800,00.\nConclusão: o gasto é R$ 1.800,00, e não inferior a R$ 1.500,00. Quem usa só dois lados (20 m) acha R$ 900,00 e quem faz 4 × 8 m (32 m) acha R$ 1.440,00.\nRegra rápida: descarte raízes negativas em medidas e lembre de dobrar a soma dos lados no perímetro.",
  "pegadinha": "Parar no semiperímetro (20 m → R$ 900,00) ou usar quatro vezes apenas a largura (32 m → R$ 1.440,00).",
  "conhecimento": "Modelagem de área por equação do 2º grau com descarte de raiz negativa e cálculo do perímetro completo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-05-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau",
  "subassunto": "Raiz que zera o denominador",
  "dificuldade": 5,
  "raciocinio": "Verificar a condição x ≠ 3 antes de resolver e descartar a única raiz encontrada por zerar o denominador.",
  "enunciado": "Considerando o conjunto dos números reais, a equação (x² − 5x + 6) ÷ (x − 3) = 1 não possui nenhuma solução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: dividir uma conta entre zero pessoas não existe; numa equação com x no denominador, o número que zera a parte de baixo fica proibido desde o início.\nFórmula: condição de existência (denominador ≠ 0) e multiplicação dos dois lados por (x − 3). Serve para encontrar candidatas à solução e filtrar valores proibidos.\nPasso 1: anotar a restrição do denominador. x − 3 ≠ 0 → x ≠ 3.\nPasso 2: multiplicar os dois lados por (x − 3). x² − 5x + 6 = x − 3 → x² − 6x + 9 = 0.\nPasso 3: resolver a equação do 2º grau. (x − 3)² = 0 → x = 3 (única candidata).\nPasso 4: testar a candidata na restrição. Como x = 3 zera o denominador (3 − 3 = 0), esse valor é proibido.\nConclusão: descartada a única candidata, o conjunto solução fica vazio, confirmando que não há nenhuma solução real. Quem esquece a restrição aceita x = 3.\nRegra rápida: em equação com fração, escreva a proibição do denominador antes de começar e confira a resposta no final.",
  "pegadinha": "Multiplicar em cruz, achar a raiz dupla x = 3 em x² − 6x + 9 = 0 e desconfiar do termo “nenhuma”.",
  "conhecimento": "Qualquer candidata a raiz que anule o denominador de uma equação fracionária deve ser excluída do conjunto solução.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-05-2",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equação do 2º grau",
  "subassunto": "Descarte parcial de raiz falsa",
  "dificuldade": 5,
  "raciocinio": "Encontrar as duas raízes da equação obtida, descartar x = 2 por anular o denominador e somar apenas as válidas.",
  "enunciado": "No conjunto dos números reais, a soma de todas as soluções da equação (x² − 4x) ÷ (x − 2) = (3x − 10) ÷ (x − 2) é igual a 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dois candidatos que passam na conta, mas um é barrado na portaria por zerar o denominador; só quem entra conta na soma final.\nFórmula: condição x − 2 ≠ 0 e igualdade de numeradores com o mesmo denominador. Serve para achar as candidatas e excluir a raiz falsa.\nPasso 1: anotar a restrição. x − 2 ≠ 0 → x ≠ 2.\nPasso 2: igualar os numeradores. x² − 4x = 3x − 10 → x² − 7x + 10 = 0.\nPasso 3: achar as raízes. Δ = (−7)² − 4 × 1 × 10 = 49 − 40 = 9 (raiz = 3). Candidatas: x = (7 + 3) ÷ 2 = 5 e x = (7 − 3) ÷ 2 = 2.\nPasso 4: filtrar pela restrição. x = 2 zera o denominador e sai fora; só x = 5 serve.\nConclusão: a soma das soluções válidas é 5, e não 7. O erro de achar 7 vem de somar as duas raízes (5 + 2) ou usar −b ÷ a sem descartar x = 2.\nRegra rápida: em equação com x no denominador, encontre cada raiz e elimine a proibida antes de somar soluções.",
  "pegadinha": "Aplicar a fórmula da soma das raízes (−b ÷ a = 7) direto em x² − 7x + 10 = 0 sem verificar que x = 2 anula o denominador.",
  "conhecimento": "Relações de Girard não filtram raízes estranhas que violam a condição de existência da equação original.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-06-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Sistemas lineares",
  "subassunto": "Sistema com infinitas soluções",
  "dificuldade": 5,
  "raciocinio": "Exigir proporcionalidade entre os coeficientes de x, os de y (com sinal) e os termos independentes.",
  "enunciado": "O sistema linear formado pelas equações 3x − 2y = 5 e 6x + ky = m admite infinitas soluções somente quando k = −4 e m = 10, caso em que k + m = 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine dobrar uma receita de cozinha; para o prato continuar sendo exatamente o mesmo, todos os ingredientes e o rendimento precisam ser multiplicados pelo mesmo número.\nFórmula: a₂ ÷ a₁ = b₂ ÷ b₁ = c₂ ÷ c₁, em que a, b são os coeficientes de x e y e c é o termo independente. Serve para identificar quando as duas equações são a mesma reta (infinitas soluções).\nPasso 1: achar o fator de multiplicação pelos coeficientes de x. 6 ÷ 3 = 2.\nPasso 2: aplicar o mesmo fator ao coeficiente de y e ao termo independente. k = (−2) × 2 = −4 e m = 5 × 2 = 10.\nPasso 3: somar k e m. k + m = −4 + 10 = 6.\nConclusão: apenas o par k = −4 e m = 10 torna a segunda equação múltipla exata da primeira, dando k + m = 6, o que confirma a afirmação. Esquecer o sinal negativo em −2 levaria a k = 4 e soma 14.\nRegra rápida: para infinitas soluções, multiplique a equação inteira (incluindo sinais e termo independente) pelo mesmo fator.",
  "pegadinha": "Desconfiar da palavra “somente” ou errar o sinal negativo de −2y ao dobrar a primeira equação.",
  "conhecimento": "Um sistema 2×2 é possível e indeterminado se e somente se coeficientes e termos independentes mantiverem a mesma razão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-08-06-2",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Sistemas lineares",
  "subassunto": "Distinção entre sistema impossível e indeterminado",
  "dificuldade": 5,
  "raciocinio": "Comparar não só a razão entre os coeficientes de x e y, mas também a razão entre os termos independentes.",
  "enunciado": "Para que o sistema linear formado por 2x + 3y = 7 e 4x + ky = 14 não possua nenhuma solução real, o valor da constante k deve ser igual a 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine duas estradas retas; para não se cruzarem nunca (sem solução), precisam ser paralelas e separadas, e não exatamente a mesma estrada desenhada em cima da outra.\nFórmula: para não haver solução, a₂ ÷ a₁ = b₂ ÷ b₁ ≠ c₂ ÷ c₁ (proporção igual em x e y, mas diferente no termo independente). Serve para distinguir retas paralelas de retas coincidentes.\nPasso 1: achar a razão entre os coeficientes de x. 4 ÷ 2 = 2.\nPasso 2: testar k = 6 nos coeficientes de y. 6 ÷ 3 = 2 (mesma razão).\nPasso 3: conferir a razão dos termos independentes. 14 ÷ 7 = 2 (também deu 2!).\nConclusão: com k = 6, as três razões ficam iguais a 2, logo a segunda equação é o dobro exato da primeira e o sistema tem infinitas soluções, e não nenhuma. O descuido comum é olhar só x e y e esquecer de conferir o termo independente.\nRegra rápida: coeficientes proporcionais com termo independente também proporcional geram infinitas soluções, nunca sistema impossível.",
  "pegadinha": "Zerar o determinante principal (2k − 12 = 0 → k = 6) e concluir que o sistema é impossível sem conferir que 14 ÷ 7 também vale 2.",
  "conhecimento": "Quando o determinante dos coeficientes se anula, o termo independente define se o sistema é impossível ou indeterminado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-prf14-q21-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equações e sistemas",
  "subassunto": "Sistema de numeração decimal e equação do 1º grau",
  "dificuldade": 5,
  "raciocinio": "Decompor os números em dezenas e unidades (10A + 4 e 40 + A), achar A e calcular o triplo de AAA.",
  "enunciado": "Um número natural de dois algarismos tem o algarismo A nas dezenas e 4 nas unidades. Se a diferença entre o dobro desse número e o número formado ao inverter seus algarismos é igual ao número original mais 27, o triplo do número de três algarismos AAA é superior a 2.300.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num pagamento com notas de R$ 10 e moedas de R$ 1; o número formado pelos algarismos A e 4 não vale A × 4, e sim A dezenas (10 × A) mais 4 unidades.\nFórmula: número A4 = 10 × A + 4 e número invertido 4A = 40 + A, sendo A um algarismo de 1 a 9. Serve para traduzir a posição dos dígitos em equação do 1º grau.\nPasso 1: escrever a condição do enunciado. 2 × (10 × A + 4) − (40 + A) = (10 × A + 4) + 27.\nPasso 2: abrir os parênteses e juntar termos. 20 × A + 8 − 40 − A = 10 × A + 31 → 19 × A − 32 = 10 × A + 31.\nPasso 3: isolar A. 19 × A − 10 × A = 31 + 32 → 9 × A = 63 → A = 63 ÷ 9 = 7.\nPasso 4: montar AAA e multiplicar por 3. AAA = 777; 3 × 777 = 2.331.\nConclusão: como 2.331 é maior que 2.300, a afirmação se confirma (original = 74, invertido = 47, e 2 × 74 − 47 = 101 = 74 + 27).\nRegra rápida: em problemas de algarismos invertidos, sempre escreva o dígito da dezena multiplicado por 10.",
  "pegadinha": "Tratar A4 como produto 4A ou errar o sinal ao abrir os parênteses da subtração −(40 + A).",
  "conhecimento": "Valor posicional no sistema decimal: um número de dígitos xy vale 10x + y.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q34-1",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equações e sistemas",
  "subassunto": "Encontro de móveis com partidas em horários diferentes",
  "dificuldade": 5,
  "raciocinio": "Calcular o tempo de viagem da primeira viatura, descontar os 15 minutos de atraso da segunda e dividir a distância pelo tempo restante.",
  "enunciado": "Dois postos rodoviários, A e B, distam 250 km entre si. Uma viatura sai de A rumo a B a 90 km/h constantes e, 15 minutos depois, outra sai de B rumo a A em velocidade constante. Se o encontro ocorre a 130 km de B, a velocidade da segunda viatura é inferior a 110 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: dois corredores saem de pontas opostas da pista; quem larga 15 minutos depois corre menos tempo até o encontro, precisando de velocidade maior.\nFórmula: v = d ÷ t, em que v é velocidade (km/h), d é distância (km) e t é tempo (h). Serve para achar o tempo de A e depois a velocidade de B.\nPasso 1: calcular quanto A percorreu. 250 − 130 = 120 km.\nPasso 2: achar o tempo de A em minutos. t = 120 ÷ 90 = 4/3 h → (4 × 60) ÷ 3 = 80 min.\nPasso 3: descontar os 15 min de atraso de B e converter em horas. 80 − 15 = 65 min → 65 ÷ 60 = 13/12 h.\nPasso 4: calcular a velocidade de B. v = 130 ÷ (13/12) = (130 × 12) ÷ 13 = 120 km/h.\nConclusão: a velocidade real é 120 km/h, acima de 110 km/h. Quem ignora os 15 min acha 97,5 km/h e quem soma os 15 min acha 82,1 km/h.\nRegra rápida: quem parte depois fica menos tempo na estrada; subtraia esse atraso do tempo do primeiro.",
  "pegadinha": "Ignorar a defasagem de 15 minutos (97,5 km/h) ou somá-la ao tempo da segunda viatura (82,1 km/h) em vez de subtrair.",
  "conhecimento": "Em encontros com saídas defasadas, o tempo de viagem do móvel que sai depois é menor na exata diferença das partidas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q34-2",
  "materia": "rlm",
  "aula": "rlm-08",
  "topico": "Equações e sistemas",
  "subassunto": "Posição de encontro com partidas em horários diferentes",
  "dificuldade": 5,
  "raciocinio": "Calcular o trecho percorrido sozinha pela primeira viatura antes de usar a velocidade relativa para achar o local do encontro.",
  "enunciado": "Dois postos rodoviários, A e B, distam 310 km entre si. Uma viatura parte de A rumo a B a 80 km/h e, 30 minutos depois, outra parte de B rumo a A a 100 km/h, ambas em velocidade constante. Nessa situação, o encontro ocorre mais próximo do posto B do que do posto A.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: duas pessoas pintam um muro pelas pontas opostas; a mais lenta começa meia hora antes, adianta um trecho sozinha e só depois as duas avançam juntas.\nFórmula: d = v × t (km, km/h e h) e t = distância restante ÷ (v₁ + v₂). Serve porque em sentidos opostos as velocidades se somam.\nPasso 1: passar 30 min para horas e achar o avanço de A. 30 ÷ 60 = 0,5 h → 80 × 0,5 = 40 km.\nPasso 2: achar quanto falta quando B sai. 310 − 40 = 270 km.\nPasso 3: dividir pela soma das velocidades. t = 270 ÷ (80 + 100) = 270 ÷ 180 = 1,5 h.\nPasso 4: achar as distâncias finais. B percorre 100 × 1,5 = 150 km; A percorre 40 + 80 × 1,5 = 40 + 120 = 160 km.\nConclusão: o encontro fica a 150 km de B e a 160 km de A, portanto mais próximo de B, confirmando o item. Sem os 30 min de dianteira, ficaria mais perto de A.\nRegra rápida: com partidas em horários diferentes, desconte primeiro o trecho andado sozinho e depois some as velocidades.",
  "pegadinha": "Assumir no olhômetro que a viatura mais rápida (100 km/h) sempre percorre maior distância, ignorando os 30 minutos de dianteira da outra.",
  "conhecimento": "A distância percorrida por cada móvel até o encontro depende tanto da velocidade quanto do tempo efetivo de deslocamento.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-01-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Plano cartesiano",
  "subassunto": "Sinais das coordenadas e módulo",
  "dificuldade": 5,
  "raciocinio": "Definir os sinais de a e b no 4º quadrante e aplicar |a| < |b| na soma e no produto com sinal invertido.",
  "enunciado": "Considere um ponto P(a, b) pertencente ao 4º quadrante do plano cartesiano, com |a| < |b|. Nessas condições, o ponto Q(a + b, −a · b) pertence necessariamente ao 2º quadrante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um mapa dividido em 4 setores (quadrantes) e um saldo em que o ganho positivo a é menor que a dívida negativa b, deixando a soma sempre no vermelho.\nFórmula: no 4º quadrante, a > 0 e b < 0; no 2º quadrante, x < 0 e y > 0. O módulo |x| mede o tamanho do número sem sinal.\nPasso 1: testar um exemplo válido, como a = 2 e b = −5, pois 2 > 0, −5 < 0 e |2| < |−5|.\nPasso 2: calcular a primeira coordenada de Q: a + b = 2 + (−5) = −3. Como o negativo b tem tamanho maior, a + b é sempre negativo.\nPasso 3: calcular a segunda coordenada: −(a × b) = −(2 × (−5)) = −(−10) = +10. Produto de sinais diferentes dá negativo, e o sinal de menos na frente inverte para positivo.\nConclusão: Q tem x negativo e y positivo, logo fica sempre no 2º quadrante, exatamente como o item afirma.\nRegra rápida: o sinal de menos antes de uma letra ou produto apenas troca o sinal do resultado; não garante número negativo.",
  "pegadinha": "Ver −a · b com sinal de menos na frente e supor que a segunda coordenada seja negativa, esquecendo que b já é negativo.",
  "conhecimento": "No 4º quadrante, a > 0 e b < 0; o sinal de menos inverte o sinal da expressão inteira.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-01-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Plano cartesiano",
  "subassunto": "Pontos sobre os eixos e origem",
  "dificuldade": 5,
  "raciocinio": "Zerar a segunda coordenada para pertencer ao eixo das abscissas e descartar o valor de k que leva o ponto à origem.",
  "enunciado": "Se o ponto M(2k − 6, k² − 9) pertence ao eixo das abscissas e não coincide com a origem do plano cartesiano, então o valor de k é igual a 3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa avenida principal horizontal (eixo das abscissas) com um marco zero no centro (a origem); ficar na avenida exige altura zero, mas sair do marco zero exige posição diferente de zero.\nFórmula: um ponto (x, y) está no eixo das abscissas (eixo x) quando y = 0; não coincidir com a origem (0, 0) exige x ≠ 0.\nPasso 1: igualar a segunda coordenada a zero: k² − 9 = 0, logo k² = 9, o que dá k = 3 ou k = −3.\nPasso 2: testar k = 3 na primeira coordenada: x = 2 × 3 − 6 = 0, formando M(0, 0), que é a origem e precisa ser descartado.\nPasso 3: testar k = −3 na primeira coordenada: x = 2 × (−3) − 6 = −12, formando M(−12, 0), válido.\nConclusão: o único valor aceito é k = −3, não 3. O erro de marcar 3 surge ao esquecer a raiz negativa ou ao zerar x em vez de y.\nRegra rápida: no eixo das abscissas, y = 0; sempre teste todas as raízes para evitar cair na origem (0, 0).",
  "pegadinha": "Confundir eixo das abscissas com eixo das ordenadas ou achar k = 3 sem verificar que esse valor zera também a primeira coordenada.",
  "conhecimento": "Pontos sobre o eixo x têm ordenada nula (y = 0), e equações do tipo k² = 9 possuem duas raízes reais opostas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-02-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Definição de função",
  "subassunto": "Relação constante e relação inversa",
  "dificuldade": 5,
  "raciocinio": "Checar se todo elemento de A tem imagem única em B e se a relação inversa R⁻¹ mantém essa propriedade de B para A.",
  "enunciado": "Dados A = {1, 2, 3} e B = {4, 5, 6}, a relação R = {(1, 5), (2, 5), (3, 5)} define uma função de A em B com imagem unitária, mas sua relação inversa R⁻¹ não define função de B em A.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine três clientes (conjunto A) escolhendo pratos num cardápio com três opções (conjunto B). Todos podem pedir o mesmo prato 5, e os pratos 4 e 6 podem sobrar, sem problema algum.\nRegra: uma relação de A em B é função quando cada elemento de A se liga a exatamente um elemento de B. Repetir o destino ou deixar elementos sobrando em B é permitido. Na relação inversa R⁻¹, invertem-se os pares (x, y) para (y, x).\nConclusão: em R, os elementos 1, 2 e 3 têm uma única imagem (o 5), logo R é função de A em B com imagem {5}. Já R⁻¹ = {(5, 1), (5, 2), (5, 3)} falha de B em A porque 4 e 6 ficam sem destino e o 5 aponta para três elementos. A afirmação está inteiramente de acordo com a definição.\nRegra rápida: em uma função, nunca pode sobrar elemento nem sair duas setas do domínio; no contradomínio, pode sobrar e podem chegar várias setas.",
  "pegadinha": "Achar que o termo “unitária” ou a repetição da imagem 5 impedem que R seja função, desconfiando de uma frase verdadeira.",
  "conhecimento": "A definição de função exige correspondência única para todo elemento do domínio, sem impedir imagens repetidas ou sobras no contradomínio.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-02-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Definição de função",
  "subassunto": "Verificação de pares no produto cartesiano",
  "dificuldade": 5,
  "raciocinio": "Calcular y = x² + 1 para todos os elementos de A e verificar se todos os resultados pertencem a B.",
  "enunciado": "Considere os conjuntos A = {−1, 0, 1, 2} e B = {0, 1, 2, 3, 4} e a relação R = {(x, y) ∈ A × B | y = x² + 1}. Nessas condições, R define uma função de A em B.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense na entrega de chaves de armários (conjunto B) para quatro funcionários (conjunto A). Se a regra manda entregar a chave 5 para o último funcionário, mas o quadro só vai até a chave 4, ele fica sem armário.\nFórmula: para R em A × B ser função de A em B, todo x de A deve gerar exatamente um y que pertença a B, seguindo y = x² + 1.\nPasso 1: testar x = −1: y = (−1)² + 1 = 1 + 1 = 2 (está em B).\nPasso 2: testar x = 0: y = 0² + 1 = 1 (está em B), e testar x = 1: y = 1² + 1 = 2 (está em B).\nPasso 3: testar x = 2: y = 2² + 1 = 4 + 1 = 5 (não está em B, pois B vai só até 4).\nConclusão: como o elemento 2 de A fica sem par em A × B, R não define função de A em B. O erro vem de testar só os primeiros valores ou de calcular 2² = 4 e esquecer de somar 1.\nRegra rápida: para conferir se uma lei gera função de A em B, teste até o último elemento de A e veja se a imagem cabe em B.",
  "pegadinha": "Testar apenas os primeiros valores ou esquecer de somar 1 em 2² + 1, acreditando que o resultado 4 está dentro de B.",
  "conhecimento": "Para uma relação em A × B definir função de A em B, nenhum elemento de A pode ficar sem imagem pertencente a B.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-03-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Domínio",
  "subassunto": "Raiz no numerador e denominador quadrático",
  "dificuldade": 5,
  "raciocinio": "Aplicar 6 − 2x ≥ 0 e x² − 4 ≠ 0, contando apenas os inteiros estritamente maiores que zero.",
  "enunciado": "O domínio máximo nos números reais da função f(x) = √(6 − 2x) ÷ (x² − 4) contém exatamente três números inteiros positivos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma máquina de suco que trava com quantidade negativa de fruta dentro da raiz e quebra se tentar dividir a jarra para zero copos.\nFórmula: em função real, o conteúdo de raiz quadrada no numerador exige radicando ≥ 0, e o denominador exige valor ≠ 0. Inteiros positivos começam em 1 (o zero é neutro).\nPasso 1: resolver a condição da raiz: 6 − 2x ≥ 0, logo 6 ≥ 2x, ou seja, x ≤ 3.\nPasso 2: resolver a condição do denominador: x² − 4 ≠ 0, logo x² ≠ 4, o que exclui x = 2 e x = −2.\nPasso 3: listar os inteiros positivos até 3: são 1, 2 e 3. Retirando o 2, que zera o denominador, restam apenas 1 e 3 (dois números).\nConclusão: há apenas dois inteiros positivos no domínio, não três. O número 3 aparece para quem esquece de excluir o 2 ou inclui o 0 como positivo.\nRegra rápida: zero não é positivo; sempre corte do domínio qualquer valor que zere o denominador.",
  "pegadinha": "Incluir o 0 entre os inteiros positivos ou esquecer de retirar o x = 2 que zera o denominador x² − 4.",
  "conhecimento": "Inteiros positivos são {1, 2, 3, ...}; o domínio real exige radicando não negativo na raiz par e denominador não nulo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-03-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Domínio",
  "subassunto": "Raiz no numerador versus raiz no denominador",
  "dificuldade": 5,
  "raciocinio": "Distinguir radicando ≥ 0 no numerador de radicando > 0 no denominador e fazer a interseção dos intervalos.",
  "enunciado": "Na função real g(x) = √(8 − x) ÷ √(x − 3), o conjunto de todos os valores reais de x que pertencem ao domínio é dado por 3 < x ≤ 8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dois filtros numa esteira: o de cima aceita peso zero sem problema, mas o de baixo fica na divisão e trava completamente se o resultado der zero.\nFórmula: raiz quadrada no numerador aceita radicando ≥ 0 (pois √0 = 0 existe); raiz quadrada no denominador exige radicando > 0 (pois não existe divisão por zero).\nPasso 1: aplicar a regra no numerador: 8 − x ≥ 0, logo 8 ≥ x, ou seja, x ≤ 8 (o 8 entra no domínio).\nPasso 2: aplicar a regra no denominador: x − 3 > 0, logo x > 3 (o 3 fica fora do domínio).\nPasso 3: juntar as duas condições ao mesmo tempo: x precisa ser maior que 3 e menor ou igual a 8, isto é, 3 < x ≤ 8.\nConclusão: o intervalo 3 < x ≤ 8 corresponde exatamente ao domínio real da função, confirmando a afirmação.\nRegra rápida: raiz quadrada em cima usa ≥ 0; raiz quadrada embaixo usa > 0, sem o sinal de igual.",
  "pegadinha": "Achar estranho um lado ter < e o outro ter ≤ e presumir que ambos os extremos deveriam estar abertos ou ambos fechados.",
  "conhecimento": "A raiz de zero é admitida no numerador, mas proibida no denominador por gerar divisão por zero.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-04-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Valor da função",
  "subassunto": "Expressão interna e jogo de sinais",
  "dificuldade": 5,
  "raciocinio": "Igualar 3x − 2 a −5 para descobrir x e aplicar esse valor com cuidado nos sinais da expressão quadrática.",
  "enunciado": "Considere uma função real f definida pela lei f(3x − 2) = 2x² − 5x + 1 para todo x real. Nessas condições, o valor de f(−5) é inferior a 5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma caixa fechada identificada pela etiqueta 3x − 2; para abrir a caixa de etiqueta −5, primeiro você descobre qual chave x gera essa etiqueta e só depois usa essa chave no cálculo.\nFórmula: em f(expressão) = fórmula, iguale a expressão interna ao número pedido para achar x e substitua esse x na fórmula.\nPasso 1: igualar a expressão interna a −5: 3x − 2 = −5, logo 3x = −5 + 2 = −3, então x = −3 ÷ 3 = −1.\nPasso 2: substituir x = −1 na lei: f(−5) = 2 × (−1)² − 5 × (−1) + 1.\nPasso 3: resolver potência e multiplicações com os sinais: (−1)² = +1 e −5 × (−1) = +5. Assim, f(−5) = 2 × 1 + 5 + 1 = 8.\nConclusão: como f(−5) = 8 e 8 não é inferior a 5, a afirmação falha. Resultados menores que 5 (como 4 ou −2) vêm de errar (−1)² = −1 ou −5 × (−1) = −5.\nRegra rápida: nunca troque x direto pelo número entre parênteses e use parênteses ao substituir valores negativos.",
  "pegadinha": "Errar o jogo de sinais em (−1)² ou em −5 × (−1), obtendo 4 ou −2 e marcando o item como certo.",
  "conhecimento": "Em f(3x − 2), encontra-se primeiro o x que iguala 3x − 2 ao argumento pedido, respeitando as regras de sinais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-04-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Valor da função",
  "subassunto": "Determinação da entrada a partir da imagem",
  "dificuldade": 5,
  "raciocinio": "Igualar 5x + 4 a 24 para achar x e depois calcular a = 2x − 3, sem confundir a com x.",
  "enunciado": "Considere a função real definida por f(2x − 3) = 5x + 4 para todo x real. O único número real a que satisfaz a igualdade f(a) = 24 é igual a 5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num bilhete de sorteio cujo código impresso é 2x − 3 e o prêmio pago é 5x + 4; sabendo que o prêmio foi 24, você descobre o número interno x e depois traduz para o código do bilhete.\nFórmula: quando f(expressão) = resultado, o número a que entra na função é o valor da expressão inteira (2x − 3), e não o valor isolado de x.\nPasso 1: igualar o resultado da função a 24: 5x + 4 = 24, logo 5x = 24 − 4 = 20, então x = 20 ÷ 5 = 4.\nPasso 2: calcular o valor de a dentro dos parênteses usando x = 4: a = 2 × 4 − 3 = 8 − 3 = 5.\nPasso 3: conferir: para x = 4, temos f(2 × 4 − 3) = f(5) = 5 × 4 + 4 = 24, solução única pois a equação é de 1º grau.\nConclusão: de fato, apenas a = 5 satisfaz f(a) = 24. Quem para no Passo 1 acha x = 4 e marca errado por engano.\nRegra rápida: em f(2x − 3), o valor de x é só uma ponte; o argumento real da função é sempre a expressão dentro dos parênteses.",
  "pegadinha": "Parar a conta ao encontrar x = 4 e achar que a deveria valer 4, além de desconfiar da palavra “único”.",
  "conhecimento": "Se f(2x − 3) = 5x + 4 e f(a) = 24, determina-se x pela imagem e depois obtém-se a substituindo x em 2x − 3.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-05-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Função composta",
  "subassunto": "Ordem da composição e diferença de valores",
  "dificuldade": 5,
  "raciocinio": "Calcular primeiro a função interna em cada termo e cuidar do sinal ao subtrair um número negativo.",
  "enunciado": "Dadas as funções reais f(x) = 3x − 4 e g(x) = x² − 2x, o valor numérico da expressão g(f(1)) − f(g(1)) é igual a −4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: colocar meias e depois tênis dá um resultado totalmente diferente de tentar colocar tênis e depois meias; na função composta, a ordem em que você aplica as regras muda tudo.\nFórmula: em g(f(1)), calcule f(1) primeiro e jogue o resultado dentro de g; em f(g(1)), calcule g(1) primeiro e jogue o resultado dentro de f.\nPasso 1: achar g(f(1)): f(1) = 3 × 1 − 4 = −1. Agora, g(−1) = (−1)² − 2 × (−1) = 1 + 2 = 3.\nPasso 2: achar f(g(1)): g(1) = 1² − 2 × 1 = −1. Agora, f(−1) = 3 × (−1) − 4 = −3 − 4 = −7.\nPasso 3: subtrair o segundo resultado do primeiro: 3 − (−7) = 3 + 7 = 10.\nConclusão: o resultado correto é 10, não −4. O valor −4 surge exatamente de quem esquece o sinal de menos antes do −7 e faz 3 − 7 = −4.\nRegra rápida: na composta, resolva de dentro para fora e coloque parênteses ao subtrair um resultado negativo.",
  "pegadinha": "Esquecer que subtrair −7 equivale a somar 7, fazendo 3 − 7 = −4.",
  "conhecimento": "A composição é resolvida da função interna para a externa, e a − (−b) = a + b.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-05-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Função composta",
  "subassunto": "Comutatividade entre funções afins",
  "dificuldade": 5,
  "raciocinio": "Montar as expressões algébricas de f(g(x)) e g(f(x)) e igualar os termos independentes para achar k.",
  "enunciado": "Considere as funções reais f(x) = 2x + 3 e g(x) = 4x + k, com k real. A igualdade f(g(x)) = g(f(x)) verifica-se para todo x real somente quando k = 9.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em aplicar duas regras seguidas numa fatura, como dobrar o valor e somar uma taxa; quase sempre a ordem muda o total, mas existe um valor exato da taxa que empata os dois caminhos.\nFórmula: para obter f(g(x)), troque o x de f pela fórmula inteira de g(x); para obter g(f(x)), troque o x de g pela fórmula inteira de f(x).\nPasso 1: montar f(g(x)) = 2 × (4x + k) + 3 = 8x + 2k + 3.\nPasso 2: montar g(f(x)) = 4 × (2x + 3) + k = 8x + 12 + k.\nPasso 3: igualar as duas expressões: 8x + 2k + 3 = 8x + 12 + k. Cortando 8x nos dois lados, fica 2k − k = 12 − 3, logo k = 9.\nConclusão: como a equação gera solução única k = 9, a igualdade vale para todo x real somente nesse valor, exatamente como afirma o item.\nRegra rápida: para duas funções compostas serem iguais para todo x, monte as duas fórmulas e iguale os termos correspondentes.",
  "pegadinha": "Desconfiar da palavra “somente” e supor que funções compostas nunca comutam ou que haveria mais de um valor para k.",
  "conhecimento": "Duas expressões afins ax + b e cx + d são idênticas para todo x real quando a = c e b = d.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-06-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Função inversa",
  "subassunto": "Cálculo pontual da inversa em função racional",
  "dificuldade": 5,
  "raciocinio": "Usar a equivalência f⁻¹(4) = x ⇔ f(x) = 4 sem precisar isolar a lei geral da inversa.",
  "enunciado": "Seja a função bijetora f: ℝ − {2} → ℝ − {3}, definida por f(x) = (3x + 1) ÷ (x − 2). Nessas condições, o valor de f⁻¹(4) é igual a 9.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa receita de bolo lida de trás para frente: em vez de pôr a medida de farinha para ver quantas fatias rendem, você já sabe que rendeu 4 fatias e volta atrás para achar a medida usada.\nFórmula: f⁻¹(b) = x significa exatamente f(x) = b. Assim, você não precisa descobrir a fórmula da inversa; resolve direto igualando f(x) a 4.\nPasso 1: montar a equação f(x) = 4, ou seja, (3x + 1) ÷ (x − 2) = 4.\nPasso 2: multiplicar os dois lados por (x − 2): 3x + 1 = 4 × (x − 2), que dá 3x + 1 = 4x − 8.\nPasso 3: isolar x passando 3x para a direita e −8 para a esquerda: 1 + 8 = 4x − 3x, logo x = 9.\nConclusão: como f(9) = (3 × 9 + 1) ÷ (9 − 2) = 28 ÷ 7 = 4, confirma-se que f⁻¹(4) = 9.\nRegra rápida: para calcular f⁻¹(número), iguale a fórmula original ao número e encontre x.",
  "pegadinha": "Tentar calcular f(4) = 6,5 ou 1 ÷ f(4), ou ainda esquecer de multiplicar −2 por 4 na distributiva.",
  "conhecimento": "Em funções bijetoras, determinar f⁻¹(b) equivale a resolver a equação f(x) = b.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-06-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Função inversa",
  "subassunto": "Diferença entre função inversa e inverso multiplicativo",
  "dificuldade": 5,
  "raciocinio": "Calcular f(1) e f⁻¹(1) separadamente e multiplicar os resultados, sem confundir f⁻¹ com 1 ÷ f.",
  "enunciado": "Sendo f: ℝ → ℝ a função bijetora definida por f(x) = (3x + 5) ÷ 2, o produto f(1) · f⁻¹(1) é igual a 1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: ir de uma cidade a outra e fazer o caminho de volta desfaz a viagem, mas multiplicar o quilômetro de ida pelo de volta não dá 1; função inversa desfaz a regra, não vira fração 1 sobre f.\nFórmula: f(1) troca x por 1 na lei; já f⁻¹(1) é o x que faz f(x) = 1. O expoente −1 em f⁻¹ indica função inversa, não divisão.\nPasso 1: calcular f(1) = (3 × 1 + 5) ÷ 2 = 8 ÷ 2 = 4.\nPasso 2: calcular f⁻¹(1) igualando a função a 1: (3x + 5) ÷ 2 = 1, logo 3x + 5 = 2, então 3x = 2 − 5 = −3 e x = −1.\nPasso 3: multiplicar os dois resultados: f(1) × f⁻¹(1) = 4 × (−1) = −4.\nConclusão: o produto vale −4, e não 1. O número 1 engana quem lê f⁻¹ como 1 ÷ f ou confunde a multiplicação f(1) × f⁻¹(1) com a composição f(f⁻¹(1)) = 1.\nRegra rápida: f⁻¹ não é 1 ÷ f; só a composição f(f⁻¹(x)) devolve x, nunca o produto.",
  "pegadinha": "Interpretar f⁻¹(1) como 1 ÷ f(1) e concluir sem conta que o produto de um número pelo seu inverso sempre resulta em 1.",
  "conhecimento": "A notação f⁻¹ designa a função inversa, distinta do inverso multiplicativo 1 ÷ f(x) e da composição f(f⁻¹(x)).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-07-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Classificação de funções",
  "subassunto": "Restrição de domínio e contradomínio na bijetividade",
  "dificuldade": 5,
  "raciocinio": "Verificar se a restrição do domínio a x ≤ 0 impede imagens repetidas e se a imagem coincide com [2, +∞).",
  "enunciado": "A função f: (−∞, 0] → [2, +∞), definida por f(x) = x² + 2, é bijetora, admitindo função inversa em todo o seu contradomínio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num estacionamento onde só entram carros numerados de zero para baixo e cada vaga a partir do número 2 recebe exatamente um carro, sem sobrar vaga nem haver disputa de lugar.\nRegra: uma função é injetora quando entradas diferentes nunca geram a mesma saída, sobrejetora quando a imagem iguala o contradomínio, e bijetora (e inversível) quando cumpre as duas condições juntas.\nConclusão: como o domínio só aceita x ≤ 0, não existem dois números opostos (como 2 e −2) disputando o mesmo resultado, então f é injetora. Além disso, conforme x varia de 0 até −∞, x² + 2 percorre todos os números de 2 até +∞, preenchendo todo o contradomínio [2, +∞), logo é sobrejetora. Sendo bijetora, admite função inversa em todo o contradomínio.\nRegra rápida: uma função quadrática pode virar bijetora e ter inversa se o domínio ficar só de um lado do vértice e o contradomínio igualar a imagem.",
  "pegadinha": "Associar automaticamente x² a função não injetora sem observar que os valores positivos foram removidos do domínio.",
  "conhecimento": "A classificação de uma função depende da lei, do domínio e do contradomínio; toda função bijetora admite inversa.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-09-07-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Classificação de funções",
  "subassunto": "Papel do conjunto numérico na sobrejetividade",
  "dificuldade": 5,
  "raciocinio": "Observar que o contradomínio é ℤ, enquanto 2x + 1 com x inteiro só gera números ímpares.",
  "enunciado": "A função f: ℤ → ℤ, definida pela lei f(x) = 2x + 1, é classificada como bijetora, tendo seu conjunto imagem igual ao contradomínio ℤ.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um elevador de prédio com todos os andares inteiros que só consegue parar nos andares ímpares; cada botão leva a um andar diferente, mas todos os andares pares ficam sem acesso.\nRegra: para ser bijetora, a função precisa ser injetora (sem repetir saídas) e sobrejetora (todo elemento do contradomínio precisa ser atingido por algum x do domínio).\nConclusão: em f: ℤ → ℤ com f(x) = 2x + 1, o dobro de qualquer inteiro é par e, somando 1, o resultado é sempre ímpar. Logo, nenhum número par de ℤ (como 0 ou 2) entra na imagem, pois 2x + 1 = 2 exigiria x = 0,5, que não é inteiro. Ela é injetora, mas não é sobrejetora nem bijetora. O erro vem de aplicar a regra dos reais (ℝ → ℝ) no conjunto dos inteiros.\nRegra rápida: sempre olhe o domínio e o contradomínio antes de classificar; 2x + 1 é bijetora em ℝ, mas falha como sobrejetora em ℤ.",
  "pegadinha": "Generalizar a bijetividade da função afim f(x) = 2x + 1 de ℝ em ℝ para o conjunto dos inteiros ℤ.",
  "conhecimento": "Uma função só é sobrejetora quando sua imagem coincide com o contradomínio informado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q18-1",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Plano cartesiano",
  "subassunto": "Coordenadas de vértice em quadrado inclinado",
  "dificuldade": 5,
  "raciocinio": "Obter o deslocamento de A para B, girar 90 graus para manter os novos vértices no 1º quadrante e somar ao ponto B.",
  "enunciado": "Os pontos A(3, 0) e B(0, 4) são vértices consecutivos de um quadrado ABCD cujos demais vértices pertencem ao 1º quadrante. Nessas condições, o vértice C, oposto a A, é o ponto (4, 7).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine caminhar num quarteirão inclinado; se um lado anda 3 passos para a esquerda e 4 para cima, virar 90 graus mantendo o mesmo tamanho significa trocar os números e andar 4 para a direita e 3 para cima.\nFórmula: o deslocamento de A(x₁, y₁) até B(x₂, y₂) é (x₂ − x₁, y₂ − y₁). Para girar 90 graus mantendo o mesmo comprimento, troque os dois valores de posição e inverta o sinal de um deles.\nPasso 1: calcular o deslocamento de A(3, 0) até B(0, 4): em x, 0 − 3 = −3; em y, 4 − 0 = +4, formando (−3, +4).\nPasso 2: girar 90 graus para ficar no 1º quadrante (coordenadas positivas): trocar (−3, +4) para (+4, +3), pois (−4, −3) geraria números negativos.\nPasso 3: partir de B(0, 4) para chegar ao vértice C: C = (0 + 4, 4 + 3) = (4, 7). O vértice D fica em A + (4, 3) = (7, 3).\nConclusão: C é oposto a A na sequência ABCD e possui exatamente coordenadas (4, 7), confirmando o item.\nRegra rápida: para achar o lado perpendicular do quadrado, troque os passos horizontais pelos verticais, ajuste o sinal para o quadrante pedido e some ao vértice.",
  "pegadinha": "Trocar o deslocamento de forma errada (usando +3 e +4) ou confundir o vértice C(4, 7) com o vértice D(7, 3).",
  "conhecimento": "Dois vetores (a, b) e (b, −a) ou (−b, a) são perpendiculares e têm o mesmo comprimento no plano cartesiano.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q18-2",
  "materia": "rlm",
  "aula": "rlm-09",
  "topico": "Plano cartesiano",
  "subassunto": "Área do quadrado a partir de vértices opostos",
  "dificuldade": 5,
  "raciocinio": "Reconhecer que a distância entre vértices opostos é a diagonal d do quadrado, aplicando área = d² ÷ 2.",
  "enunciado": "No plano cartesiano, os pontos P(1, 2) e Q(7, 4) representam dois vértices opostos de um quadrado cujos lados não são paralelos aos eixos. Nessas condições, a área desse quadrado equivale a 40 unidades de área.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em medir uma folha quadrada de ponta a ponta pela diagonal em vez de medir a borda; quem eleva essa diagonal ao quadrado obtém o dobro da área real da folha.\nFórmula: a distância ao quadrado entre (x₁, y₁) e (x₂, y₂) é d² = (x₂ − x₁)² + (y₂ − y₁)². Como vértices opostos formam a diagonal d do quadrado, vale d² = 2 × L², logo Área = L² = d² ÷ 2.\nPasso 1: achar a variação das coordenadas de P(1, 2) até Q(7, 4): diferença em x = 7 − 1 = 6 e diferença em y = 4 − 2 = 2.\nPasso 2: calcular a diagonal ao quadrado: d² = 6² + 2² = 36 + 4 = 40.\nPasso 3: dividir por 2 para obter a área do quadrado: Área = 40 ÷ 2 = 20 unidades de área.\nConclusão: a área correta é 20, e não 40. O número 40 é o descuido de tratar vértices opostos como se fossem vértices consecutivos (lado em vez de diagonal).\nRegra rápida: vértices consecutivos dão o lado (Área = L²); vértices opostos dão a diagonal (Área = d² ÷ 2).",
  "pegadinha": "Calcular a distância ao quadrado entre P e Q e usá-la diretamente como área, ignorando que vértices opostos determinam a diagonal.",
  "conhecimento": "A área de um quadrado em função da diagonal d é dada por d² ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-01-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Lei da função a partir de dois pontos e raiz",
  "dificuldade": 5,
  "raciocinio": "Encontrar a e b pelos dois pontos, verificar o sinal de a e resolver ax + b = 0 para comparar a raiz com 2.",
  "enunciado": "Considere uma função do 1º grau cujo gráfico passa pelos pontos (−2, 13) e (4, −5). Essa função é decrescente e possui raiz inferior a 2.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num termômetro que esfria sempre no mesmo ritmo. Com duas leituras, descobrimos a queda por hora e o momento exato em que ele cruza o zero.\nFórmula: f(x) = ax + b, em que a é a variação por passo e b é o valor quando x = 0. A raiz é o valor de x que faz f(x) = 0.\nPasso 1: achar a entre (−2, 13) e (4, −5). a = (−5 − 13) ÷ (4 − (−2)) = −18 ÷ 6 = −3. Como a < 0, a função é decrescente.\nPasso 2: achar b usando (4, −5). −5 = (−3) × 4 + b dá −5 = −12 + b, logo b = 7 e f(x) = −3x + 7.\nPasso 3: achar a raiz igualando a zero. −3x + 7 = 0 dá 3x = 7, logo x = 7 ÷ 3 ≈ 2,33.\nConclusão: a função é decrescente, mas a raiz (≈ 2,33) é maior que 2, não inferior. O erro comum é trocar o sinal da raiz e achar −2,33.\nRegra rápida: ache a, depois b, e resolva ax + b = 0 conferindo o sinal no final.",
  "pegadinha": "A primeira parte (ser decrescente) é verdadeira para baixar a guarda, enquanto a raiz 7/3 ≈ 2,33 supera 2; quem troca o sinal da raiz acha −2,33 e erra.",
  "conhecimento": "A raiz de f(x) = ax + b é x = −b ÷ a, e o sinal negativo de a exige atenção dupla na divisão final.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-01-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Intercepto vertical e sinal a partir de dois pontos",
  "dificuldade": 5,
  "raciocinio": "Calcular a e b com atenção aos sinais negativos dos pontos, identificar o corte em (0, b) e resolver f(x) > 0.",
  "enunciado": "Considere a função do 1º grau cujo gráfico passa pelos pontos (−3, −1) e (2, 9). Esse gráfico corta o eixo vertical no ponto (0, 5), e a função assume valores estritamente positivos para qualquer x superior a −2,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma rampa reta que começa no subsolo, cruza o nível do chão e segue subindo. O ponto onde ela cruza a linha de partida mostra a altura inicial, e depois do chão ela só fica acima.\nFórmula: f(x) = ax + b, em que a indica quanto y sobe a cada passo de x e b é onde a reta corta o eixo vertical (x = 0). Com a > 0, a função é positiva depois da raiz.\nPasso 1: achar a entre (−3, −1) e (2, 9). a = (9 − (−1)) ÷ (2 − (−3)) = 10 ÷ 5 = 2.\nPasso 2: achar b usando o ponto (2, 9). 9 = 2 × 2 + b dá 9 = 4 + b, logo b = 5. Assim, f(x) = 2x + 5 e a reta corta o eixo vertical em (0, 5).\nPasso 3: achar onde f(x) > 0. 2x + 5 > 0 dá 2x > −5, logo x > −2,5.\nConclusão: as duas afirmações batem exatamente com a conta: intercepto em (0, 5) e valores positivos para qualquer x acima de −2,5.\nRegra rápida: o corte no eixo vertical é sempre (0, b), e com a > 0 a função é positiva à direita da raiz.",
  "pegadinha": "Usar “qualquer” e coordenadas negativas faz parecer armadilha, mas a reta é crescente (a = 2), corta o eixo y em (0, 5) e fica positiva para todo x > −2,5.",
  "conhecimento": "O coeficiente linear b define o ponto (0, b) no eixo vertical, e a função crescente é positiva à direita da raiz.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-02-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Taxa fixa e valor por unidade com conversão",
  "dificuldade": 5,
  "raciocinio": "Converter o preço por 500 m para preço por km, subtrair a taxa fixa do total e dividir para achar a distância.",
  "enunciado": "Um guincho rodoviário cobra taxa fixa de R$ 95,00 mais R$ 3,20 a cada 500 metros percorridos. Se uma remoção custou R$ 287,00, a distância percorrida nesse atendimento foi inferior a 32 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: funciona como um táxi com bandeirada. Você paga um valor fixo só por chamar o serviço e mais um tanto a cada trecho rodado; para saber a distância, é preciso tirar a parte fixa primeiro.\nFórmula: C = a × x + b, onde C é o custo total em reais, b é a taxa fixa, a é o preço por km e x é a distância em km. Ela modela custos com parcela fixa e parcela variável.\nPasso 1: converter o preço de 500 metros para 1 km. Como 1 km tem dois trechos de 500 m, a = 3,20 × 2 = R$ 6,40 por km.\nPasso 2: descontar a taxa fixa do valor total. 287 − 95 = R$ 192,00 pagos só pela distância.\nPasso 3: dividir o valor variável pelo preço por km. x = 192 ÷ 6,40 = 30 km.\nConclusão: a distância foi de 30 km, que é inferior a 32 km, confirmando o item. Esquecer a conversão de 500 m daria 60 km, e não tirar a taxa fixa daria 44,84 km.\nRegra rápida: antes de dividir pelo preço unitário, acerte a unidade e subtraia a taxa fixa.",
  "pegadinha": "Esquecer de converter 500 m para 1 km (achando 60 km) ou dividir 287 sem tirar a taxa fixa (achando 44,84 km) leva a marcar errado um item verdadeiro.",
  "conhecimento": "Na modelagem afim C = ax + b, as unidades de a e x devem coincidir e a parte fixa deve ser subtraída antes da divisão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-02-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Taxa fixa e taxa unitária a partir de dois serviços",
  "dificuldade": 5,
  "raciocinio": "Achar o valor por hora pela diferença entre os dois serviços, descobrir a taxa fixa e só então calcular o custo para 6 horas.",
  "enunciado": "Uma oficina cobra taxa fixa de vistoria mais valor constante por hora trabalhada. Se um reparo de 3 horas custou R$ 260,00 e um de 7 horas custou R$ 460,00, um reparo de 6 horas custará mais de R$ 450,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa entrega com frete fixo mais um valor por quilo. Se você dobra o peso do pedido, a conta não dobra, porque o frete fixo continua sendo cobrado só uma vez.\nFórmula: C = a × x + b, onde C é o preço em reais, x é o tempo em horas, a é o valor por hora e b é a taxa fixa. Serve porque a cobrança cresce num ritmo constante.\nPasso 1: achar o valor da hora pela diferença entre os dois serviços. a = (460 − 260) ÷ (7 − 3) = 200 ÷ 4 = R$ 50,00 por hora.\nPasso 2: achar a taxa fixa usando o serviço de 3 horas. 260 = 50 × 3 + b dá 260 = 150 + b, logo b = R$ 110,00.\nPasso 3: calcular o reparo de 6 horas. C = 50 × 6 + 110 = 300 + 110 = R$ 410,00.\nConclusão: o serviço custará R$ 410,00, que é menor que R$ 450,00. O erro comum é fazer regra de três dobrando o preço de 3 horas (2 × 260 = R$ 520,00), ignorando a taxa fixa.\nRegra rápida: quando existe taxa fixa, nunca use regra de três; ache primeiro o valor por unidade e depois a parte fixa.",
  "pegadinha": "Dobrar o valor de 3 horas por regra de três leva a R$ 520,00 (acima de R$ 450,00), ignorando que a taxa fixa de R$ 110,00 não dobra.",
  "conhecimento": "Em custos com taxa fixa (b ≠ 0), a diferença entre dois serviços fornece a taxa unitária a, e não há proporcionalidade direta.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-03-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Crescimento e decrescimento",
  "subassunto": "Coeficiente com parâmetro e cálculo da raiz",
  "dificuldade": 5,
  "raciocinio": "Resolver 5 − 2k < 0 invertendo o sinal, tomar o menor inteiro k = 3 e calcular a raiz da função resultante.",
  "enunciado": "A função real f(x) = (5 − 2k)x + 8 é decrescente somente para k > 5/2, e, para o menor valor inteiro de k que atende a essa condição, a raiz dessa função é −8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma escada cuja inclinação depende de um ajuste k. Para a escada descer, a inclinação precisa ficar negativa; e, ao dividir uma desigualdade por número negativo, a balança vira de lado.\nFórmula: f(x) = ax + b é decrescente quando a < 0, e sua raiz vem de ax + b = 0. Aqui a = 5 − 2k e b = 8, sem unidades.\nPasso 1: impor a < 0 para a função ser decrescente. 5 − 2k < 0 dá −2k < −5. Dividindo por −2, o sinal inverte: k > 5/2 (ou k > 2,5).\nPasso 2: escolher o menor número inteiro acima de 2,5, que é k = 3.\nPasso 3: substituir k = 3 na função. f(x) = (5 − 2 × 3)x + 8 = −1x + 8 = −x + 8.\nPasso 4: achar a raiz fazendo f(x) = 0. −x + 8 = 0 dá x = 8.\nConclusão: a condição k > 5/2 está correta, mas a raiz para k = 3 é 8, e não −8. O valor −8 surge de quem esquece o sinal negativo na frente do x ao isolar a raiz.\nRegra rápida: dividir desigualdade por negativo inverte o sinal, e em −x + b = 0 a raiz é +b.",
  "pegadinha": "A primeira parte acerta a inversão da desigualdade (k > 5/2), mas o final troca o sinal da raiz de −x + 8 = 0 para −8 em vez de 8.",
  "conhecimento": "Função afim é decrescente se e somente se a < 0, e a raiz de −x + b = 0 é positiva quando b > 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-03-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Crescimento e decrescimento",
  "subassunto": "Anulação do coeficiente angular com parâmetro",
  "dificuldade": 5,
  "raciocinio": "Igualar o coeficiente de x a zero para achar k e verificar se o termo independente b fica diferente de zero.",
  "enunciado": "Na função real f(x) = (2k − 6)x + (k + 4), existe exatamente um valor real de k para o qual a função se torna constante e, para esse valor de k, ela não possui nenhuma raiz real.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num estacionamento de tarifa única de R$ 7,00. Não importa quantas horas o carro fique parado, o valor cobrado não muda e nunca chega a zero.\nFórmula: em f(x) = ax + b, a função fica constante quando a = 0, virando f(x) = b. Se b ≠ 0, não existe nenhum x que faça f(x) = 0.\nPasso 1: igualar o coeficiente de x a zero. 2k − 6 = 0 dá 2k = 6, logo k = 3. Como é equação do 1º grau, existe apenas esse valor real de k.\nPasso 2: substituir k = 3 no termo independente b = k + 4. b = 3 + 4 = 7, então f(x) = 7 para todo x real.\nPasso 3: procurar uma raiz fazendo f(x) = 0. Fica 7 = 0, o que é impossível.\nConclusão: há de fato um único k (k = 3) que torna a função constante e, como b = 7 não zera, ela não tem nenhuma raiz real.\nRegra rápida: função constante exige a = 0; se o b que sobrar for diferente de zero, não existe raiz.",
  "pegadinha": "Expressões restritivas como “exatamente um” e “nenhuma” parecem exagero, mas são verdadeiras porque k = 3 zera a e deixa b = 7 ≠ 0.",
  "conhecimento": "Quando a = 0 em f(x) = ax + b, a função torna-se constante e só não possui raiz se o coeficiente linear b for não nulo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-04-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Ponto de encontro de duas retas e valor pago",
  "dificuldade": 5,
  "raciocinio": "Igualar as duas funções para achar a distância de empate e substituir na lei completa, incluindo a taxa fixa.",
  "enunciado": "Duas empresas cobram pelo transporte: a primeira, R$ 120,00 fixos mais R$ 1,80 por km; a segunda, R$ 75,00 fixos mais R$ 2,70 por km. As cobranças se igualam aos 50 km, quando o valor pago é de R$ 135,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em dois carros largando de marcos diferentes em velocidades diferentes. Para achar onde se encontram, igualamos as posições; depois, conferimos qual valor total foi atingido naquele ponto.\nFórmula: C1(x) = 120 + 1,80x e C2(x) = 75 + 2,70x, onde C é o valor pago em reais e x é a distância em km. O empate ocorre quando C1(x) = C2(x).\nPasso 1: igualar as duas cobranças. 120 + 1,80x = 75 + 2,70x dá 120 − 75 = 2,70x − 1,80x, logo 45 = 0,90x.\nPasso 2: achar a quilometragem de empate. x = 45 ÷ 0,90 = 50 km.\nPasso 3: substituir x = 50 em uma das funções para achar o valor pago. C2(50) = 75 + 2,70 × 50 = 75 + 135 = R$ 210,00.\nConclusão: as empresas empatam mesmo aos 50 km, mas o valor pago é R$ 210,00, e não R$ 135,00. O número 135 vem de calcular 2,70 × 50 e esquecer de somar a taxa fixa de R$ 75,00.\nRegra rápida: no encontro de duas tarifas, ache x e substitua na fórmula inteira, com a taxa fixa incluída.",
  "pegadinha": "O item acerta a distância de empate (50 km), mas informa apenas a parcela variável da segunda empresa (2,70 × 50 = R$ 135,00), omitindo a taxa fixa de R$ 75,00.",
  "conhecimento": "A ordenada do ponto de interseção de duas retas exige substituir x na expressão completa ax + b.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-04-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Comparação de duas retas após a interseção",
  "dificuldade": 5,
  "raciocinio": "Resolver a inequação CA(x) < CB(x) e verificar que, exatamente no ponto de empate, nenhum plano é mais econômico.",
  "enunciado": "Um plano de dados A cobra R$ 64,00 fixos mais R$ 1,20 por gigabyte adicional, e o plano B cobra R$ 40,00 fixos mais R$ 2,00 por gigabyte adicional. O plano A passa a ser mais econômico do que o plano B somente acima de 30 gigabytes adicionais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num clube com mensalidade mais alta e ingresso mais barato comparado a outro de mensalidade menor e ingresso mais caro. O plano de entrada cara só compensa depois de passar do ponto de empate.\nFórmula: CA(x) = 64 + 1,20x e CB(x) = 40 + 2,00x, com C em reais e x em gigabytes adicionais. O plano A é mais barato quando CA(x) < CB(x).\nPasso 1: montar a desigualdade CA(x) < CB(x). 64 + 1,20x < 40 + 2,00x.\nPasso 2: separar números de um lado e termos com x do outro. 64 − 40 < 2,00x − 1,20x dá 24 < 0,80x.\nPasso 3: dividir por 0,80. x > 24 ÷ 0,80, logo x > 30 gigabytes adicionais.\nPasso 4: conferir o ponto exato x = 30. CA(30) = 64 + 36 = R$ 100,00 e CB(30) = 40 + 60 = R$ 100,00; em 30 GB eles empatam.\nConclusão: o plano A só fica mais econômico estritamente acima de 30 gigabytes adicionais, confirmando o item.\nRegra rápida: o plano de taxa fixa maior e preço unitário menor só vence depois do ponto de igualdade.",
  "pegadinha": "A palavra “somente” tenta induzir erro, mas em x = 30 os dois planos empatam em R$ 100,00, logo A só é mais barato para x > 30.",
  "conhecimento": "Na comparação entre duas funções afins, a reta de menor inclinação fica abaixo da outra somente após o ponto de interseção.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-05-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Estudo do sinal",
  "subassunto": "Positividade com coeficiente negativo e simplificação",
  "dificuldade": 5,
  "raciocinio": "Aplicar a distributiva cuidando do sinal negativo, reduzir a ax + b e inverter a desigualdade ao dividir por a < 0.",
  "enunciado": "Considere a função real f(x) = 3(4 − x) − 2(x − 1). Essa função assume valores estritamente positivos somente para x < 2,8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma caixa d'água cheia que esvazia em vazão constante. Enquanto não chega ao instante exato em que ela seca, o nível é positivo; nesse instante vira zero e, depois, falta água.\nFórmula: após simplificar para f(x) = ax + b, buscamos f(x) > 0. Como a ficará negativo, dividir por a inverte o sinal da desigualdade.\nPasso 1: abrir os parênteses cuidando do sinal negativo em −2(x − 1). f(x) = 12 − 3x − 2x + 2 = 14 − 5x.\nPasso 2: montar a condição de positividade. 14 − 5x > 0 dá −5x > −14.\nPasso 3: dividir os dois lados por −5 e inverter o sinal. x < (−14) ÷ (−5) dá x < 2,8.\nConclusão: em x = 2,8 a função vale zero (não é positiva), então ela é estritamente positiva somente para x < 2,8. O descuido comum é errar −2 × (−1) ou esquecer de virar a desigualdade.\nRegra rápida: com coeficiente angular negativo, a função do 1º grau é positiva apenas à esquerda da raiz.",
  "pegadinha": "Errar o jogo de sinais em −2(x − 1) leva a x < 2, e esquecer de inverter a desigualdade leva a x > 2,8, fazendo o candidato descartar um item correto.",
  "conhecimento": "Uma função afim com a < 0 é estritamente positiva se e somente se x for estritamente menor que a raiz.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-05-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Estudo do sinal",
  "subassunto": "Contagem de inteiros positivos com coeficiente negativo",
  "dificuldade": 5,
  "raciocinio": "Montar f(x) = −2,5x + 15, resolver f(x) > 0 para achar x < 6 e contar os inteiros positivos sem incluir a raiz.",
  "enunciado": "Uma função do 1º grau f tem coeficiente angular igual a −2,5 e intercepta o eixo das ordenadas no ponto (0, 15). Nessa função, existem exatamente 6 valores inteiros positivos de x para os quais f(x) é positiva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num vale-refeição de R$ 15,00 em que você gasta R$ 2,50 por dia. O saldo só é positivo nos dias em que ainda sobra dinheiro; no dia exato em que zera, não existe saldo positivo.\nFórmula: f(x) = ax + b, onde a é o coeficiente angular e b é o valor no corte do eixo vertical (0, b). Positiva significa f(x) > 0.\nPasso 1: montar a lei com a = −2,5 e b = 15. f(x) = −2,5x + 15.\nPasso 2: resolver f(x) > 0. −2,5x + 15 > 0 dá −2,5x > −15. Dividindo por −2,5 e invertendo o sinal, temos x < 6.\nPasso 3: listar os inteiros positivos menores que 6. São 1, 2, 3, 4 e 5, totalizando 5 valores.\nConclusão: existem 5 valores inteiros positivos, e não 6. O erro de contar 6 ocorre quando se inclui a raiz x = 6 (onde f(6) = 0, valor nulo) ou o zero entre os positivos.\nRegra rápida: a raiz zera a função; para f(x) > 0, nunca inclua a própria raiz na contagem.",
  "pegadinha": "A raiz é exatamente 6, o que induz a contar 6 inteiros positivos esquecendo que f(6) = 0 não é positivo e que 0 não é inteiro positivo.",
  "conhecimento": "No estudo do sinal, a raiz anula a função (f(x) = 0), ficando fora do conjunto onde f(x) > 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-06-1",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Extrapolação por taxa de variação constante",
  "dificuldade": 5,
  "raciocinio": "Calcular a razão de variação entre x = 4 e x = 10, achar f(0) e obter f(20) sem usar regra de três.",
  "enunciado": "Considere uma função do 1º grau f tal que f(4) = 21 e f(10) = 45. Nessa função, o valor de f(0) é positivo e o valor de f(20) é superior a 88.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine subir uma escada começando de um patamar já acima do chão. Cada degrau soma a mesma altura, mas dobrar os degraus não dobra a altura total, porque o patamar inicial só entra uma vez.\nFórmula: f(x) = ax + b, onde a = (f(x2) − f(x1)) ÷ (x2 − x1) é o ganho por passo e b = f(0) é o ponto de partida. Serve para achar qualquer valor da reta sem usar regra de três.\nPasso 1: calcular o ganho por passo entre x = 4 e x = 10. a = (45 − 21) ÷ (10 − 4) = 24 ÷ 6 = 4.\nPasso 2: achar b = f(0) usando f(4) = 21. 21 = 4 × 4 + b dá 21 = 16 + b, logo f(0) = 5 (positivo).\nPasso 3: calcular f(20) com a lei f(x) = 4x + 5. f(20) = 4 × 20 + 5 = 80 + 5 = 85.\nConclusão: f(0) é positivo, mas f(20) vale 85, que não supera 88. Quem usa regra de três dobra f(10) = 45 para achar 90 e cai na armadilha.\nRegra rápida: função do 1º grau com b ≠ 0 não aceita regra de três; some o ganho a em cada passo.",
  "pegadinha": "A primeira parte acerta que f(0) = 5 é positivo, mas quem dobra f(10) = 45 por regra de três acha 90 (acima de 88), quando o valor real é 85.",
  "conhecimento": "Numa função afim, os valores crescem em progressão aritmética de razão a, e a regra de três falha sempre que b ≠ 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-10-06-2",
  "materia": "rlm",
  "aula": "rlm-10",
  "topico": "Função do 1º grau",
  "subassunto": "Taxa de variação constante e condição de proporcionalidade",
  "dificuldade": 5,
  "raciocinio": "Expandir f(x + 5) − f(x) para verificar o cancelamento de x e b, e testar f(2x) = 2f(x) para isolar b = 0.",
  "enunciado": "Em qualquer função do 1º grau f(x) = ax + b, com a ≠ 0, a diferença f(x + 5) − f(x) é sempre igual a 5a e independe de x e de b; todavia, a igualdade f(2x) = 2f(x) vale para todo x real somente quando b = 0.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa régua apoiada em cima de um degrau. A diferença de altura entre dois pontos separados por 5 degraus é sempre igual, mas a altura total só dobra com o dobro de degraus se não houver base inicial.\nFórmula: f(x) = ax + b, com a ≠ 0. A variação entre dois pontos depende só do passo em x e de a; já a proporcionalidade direta f(2x) = 2f(x) exige que a reta passe pela origem (b = 0).\nPasso 1: calcular f(x + 5) − f(x). Substituindo na lei: (a × (x + 5) + b) − (ax + b) = ax + 5a + b − ax − b = 5a. Tanto x quanto b se cancelam.\nPasso 2: comparar f(2x) com 2f(x). Temos f(2x) = 2ax + b e 2f(x) = 2(ax + b) = 2ax + 2b.\nPasso 3: igualar os dois lados. 2ax + b = 2ax + 2b dá b = 2b, o que só ocorre quando b = 0.\nConclusão: as duas partes da afirmação estão corretas: a diferença de 5 passos vale sempre 5a, e dobrar x só dobra f(x) quando b = 0.\nRegra rápida: variações na função afim independem de x e b, mas proporcionalidade só existe quando b = 0.",
  "pegadinha": "O acúmulo de termos como “qualquer”, “sempre”, “independe” e “somente” dá cara de afirmação errada, mas ambas as propriedades algébricas são exatas.",
  "conhecimento": "Na função afim, f(x + h) − f(x) = ah sempre, mas a propriedade linear f(2x) = 2f(x) só vigora quando b = 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-01-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Vértice da parábola",
  "subassunto": "Modelagem e valor máximo",
  "dificuldade": 5,
  "raciocinio": "Modelar a receita R(x) = (20 + x)(1.000 − 25x), achar xᵥ = 10 para a tarifa ótima e multiplicar tarifa nova pelo fluxo novo.",
  "enunciado": "Em um pedágio com tarifa de R$ 20,00 e fluxo diário de 1.000 veículos, cada aumento de R$ 1,00 reduz o fluxo em 25 veículos. Nessa situação, a arrecadação diária máxima ocorre com tarifa de R$ 30,00 e ultrapassa R$ 23.000,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na venda de ingressos de um show: subir demais o preço afasta o público, mas cobrar pouco rende pouco. Há um ponto ideal que gera o maior caixa.\nFórmula: R(x) = (20 + x) × (1.000 − 25x), onde x é o aumento em reais. Em ax² + bx + c, o pico fica em xᵥ = −b ÷ (2 × a), útil porque a receita forma uma parábola com topo.\nPasso 1: abrir o produto. R(x) = −25x² + 500x + 20.000.\nPasso 2: achar o aumento ótimo. xᵥ = −500 ÷ (2 × (−25)) = −500 ÷ (−50) = 10 reais.\nPasso 3: achar tarifa e fluxo novos. Tarifa: 20 + 10 = 30 reais. Fluxo: 1.000 − 25 × 10 = 750 veículos.\nPasso 4: multiplicar os dois. 30 × 750 = 22.500 reais.\nConclusão: A tarifa de R$ 30,00 confere, mas o máximo é R$ 22.500,00, abaixo de R$ 23.000,00. O erro de passar de R$ 23.000,00 surge ao multiplicar R$ 30,00 pelos 1.000 veículos iniciais sem descontar a perda de fluxo.\nRegra rápida: Ao achar o preço ótimo, aplique a queda na quantidade antes de calcular a receita máxima.",
  "pegadinha": "Acertar a tarifa ótima de R$ 30,00 na primeira parte e esquecer de reduzir o fluxo para 750 veículos ao calcular o máximo.",
  "conhecimento": "Na maximização de receita quadrática, xᵥ dá a variação ótima e o máximo é R(xᵥ) com preço e quantidade já atualizados.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-01-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Vértice da parábola",
  "subassunto": "Unicidade do máximo e yᵥ",
  "dificuldade": 5,
  "raciocinio": "Calcular xᵥ = −b ÷ (2a) = 12 e substituir em R(12) sem omitir o termo independente −400.",
  "enunciado": "A receita R(x) = −5x² + 120x − 400, definida para todo x real, atinge seu valor máximo exclusivamente em x = 12, sendo esse máximo inferior a 350.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine jogar uma bola para o alto. Ela sobe até alcançar um único ponto mais alto no ar e depois só desce; nenhum outro instante iguala aquela altura.\nFórmula: Em R(x) = ax² + bx + c, o ponto do topo é xᵥ = −b ÷ (2 × a) e a altura máxima é R(xᵥ). Serve aqui porque a = −5 é negativo, então a curva tem um único pico.\nPasso 1: identificar os coeficientes da função. a = −5, b = 120 e c = −400.\nPasso 2: achar o valor de x no topo. xᵥ = −120 ÷ (2 × (−5)) = −120 ÷ (−10) = 12.\nPasso 3: substituir x = 12 na função. R(12) = −5 × 12² + 120 × 12 − 400 = −5 × 144 + 1.440 − 400.\nPasso 4: fechar a conta. R(12) = −720 + 1.440 − 400 = 320.\nConclusão: Como a parábola aponta para baixo, o máximo ocorre em um único ponto (x = 12) e vale 320, que é menor que 350. Quem esquece de subtrair 400 acha 720 e marca errado por engano.\nRegra rápida: Em parábola com a negativo, o valor máximo é único, ocorre em xᵥ e sempre inclui o termo c na conta.",
  "pegadinha": "Desconfiar do advérbio “exclusivamente” ou esquecer o termo −400 ao calcular R(12), obtendo 720 em vez de 320.",
  "conhecimento": "Uma função quadrática com a < 0 possui máximo global único em xᵥ = −b ÷ (2a), com valor igual a R(xᵥ).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-02-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Coeficientes da parábola",
  "subassunto": "Sinais de a, b e c pelo vértice",
  "dificuldade": 5,
  "raciocinio": "Verificar a < 0 pela concavidade, c < 0 pelo corte no eixo y e o sinal de b por xᵥ = −b ÷ (2a) > 0.",
  "enunciado": "Se o gráfico da função f(x) = ax² + bx + c tem concavidade voltada para baixo, intercepta o eixo das ordenadas abaixo da origem e possui vértice à direita desse eixo, então a < 0, c < 0 e b < 0.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma ladeira em formato de arco virado para baixo passando por um poste central (o eixo vertical y). Se o topo desse arco fica à direita do poste, a curva ainda precisa estar subindo quando cruza o poste.\nRegra: Na parábola f(x) = ax² + bx + c, o sinal de a indica a concavidade (a < 0 aponta para baixo); c indica onde a curva corta o eixo vertical y (abaixo da origem dá c < 0); e o lado do vértice segue xᵥ = −b ÷ (2 × a). Como a < 0, o denominador 2 × a é negativo; para xᵥ ficar positivo (à direita), o numerador −b também precisa ser negativo, o que obriga b > 0.\nConclusão: As duas primeiras partes conferem (a < 0 e c < 0), mas o final erra ao afirmar b < 0, pois o correto é b > 0. O descuido comum é decorar que vértice à direita significa b negativo, regra que só funciona quando a é positivo.\nRegra rápida: O sinal de xᵥ depende de a e b juntos: com a < 0, vértice à direita exige b > 0.",
  "pegadinha": "Assumir que vértice à direita do eixo y sempre implica b < 0, esquecendo que a < 0 inverte o sinal na razão −b ÷ (2a).",
  "conhecimento": "Em xᵥ = −b ÷ (2a), vértice à direita (xᵥ > 0) exige sinais opostos para a e b.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-02-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Coeficientes da parábola",
  "subassunto": "Relação entre sinais de a, c e raízes",
  "dificuldade": 5,
  "raciocinio": "Associar concavidade para cima (a > 0) e corte abaixo da origem (c < 0) ao sinal de Δ = b² − 4ac > 0.",
  "enunciado": "Em qualquer função quadrática f(x) = ax² + bx + c com concavidade voltada para cima que intercepte o eixo das ordenadas abaixo da origem, o gráfico necessariamente corta o eixo das abscissas em dois pontos distintos, independentemente do sinal de b.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma tigela funda cuja marca central já começa abaixo do nível da água (o eixo horizontal x). Como as duas bordas da tigela sobem sem parar, elas obrigatoriamente furam a superfície em dois pontos, não importa o quanto a tigela esteja inclinada.\nRegra: Na função f(x) = ax² + bx + c, concavidade para cima significa a > 0, e corte no eixo vertical y abaixo da origem significa c < 0. O número de cortes no eixo horizontal x depende do discriminante Δ = b² − 4 × a × c. Como a é positivo e c é negativo, o produto a × c é negativo, logo −4 × a × c é sempre positivo. Somado a b² (que nunca é negativo, qualquer que seja b), garante Δ > 0.\nConclusão: Com Δ sempre maior que zero, existem necessariamente duas raízes reais distintas, ou seja, dois cortes no eixo x, mesmo sem conhecer o sinal de b.\nRegra rápida: Se a e c têm sinais opostos, −4 × a × c vira positivo e garante Δ > 0 e duas raízes reais.",
  "pegadinha": "Marcar errado por causa dos termos categóricos “qualquer”, “necessariamente” e “independentemente”, sem testar Δ = b² − 4ac.",
  "conhecimento": "Quando a e c têm sinais opostos, −4ac > 0 e b² ≥ 0 asseguram Δ > 0 e duas raízes reais distintas para todo b real.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-03-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Forma fatorada",
  "subassunto": "Determinação de a e valor mínimo",
  "dificuldade": 5,
  "raciocinio": "Montar f(x) = a(x + 2)(x − 6), achar a = 3 usando (0, −36) e calcular f(2) = −48.",
  "enunciado": "Uma função quadrática possui raízes −2 e 6, e seu gráfico intercepta o eixo das ordenadas no ponto (0, −36). Nessa situação, o vértice dessa parábola tem abscissa igual a 2 e o valor mínimo da função é igual a −16.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma rede de balanço presa em duas árvores (as raízes). Só saber a distância entre as árvores não diz o quanto a rede afunda no meio; um ponto extra mostra essa fundura.\nFórmula: f(x) = a × (x − x₁) × (x − x₂), onde x₁ e x₂ são as raízes e a mede a abertura da curva. O meio entre as raízes dá xᵥ = (x₁ + x₂) ÷ 2. Serve aqui porque conhecemos as duas raízes e um ponto.\nPasso 1: achar a usando o ponto (0, −36). −36 = a × (0 + 2) × (0 − 6) = −12 × a, logo a = (−36) ÷ (−12) = 3.\nPasso 2: achar a abscissa do vértice. xᵥ = (−2 + 6) ÷ 2 = 4 ÷ 2 = 2.\nPasso 3: achar o mínimo substituindo x = 2. f(2) = 3 × (2 + 2) × (2 − 6) = 3 × 4 × (−4) = −48.\nConclusão: A abscissa 2 está certa, mas o valor mínimo é −48, e não −16. O número −16 surge quando se esquece de calcular a e se usa a = 1 (4 × (−4) = −16).\nRegra rápida: Na forma fatorada, nunca assuma a = 1; use sempre o ponto extra para descobrir a antes de calcular o vértice.",
  "pegadinha": "Confirmar corretamente xᵥ = 2 e calcular o valor mínimo supondo a = 1, obtendo −16 em vez de −48.",
  "conhecimento": "A forma fatorada f(x) = a(x − x₁)(x − x₂) exige determinar o coeficiente a por um terceiro ponto conhecido.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-03-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Forma fatorada",
  "subassunto": "Corte no eixo y a partir das raízes e do máximo",
  "dificuldade": 5,
  "raciocinio": "Achar xᵥ = 5 pela média das raízes, obter a = −2 por g(5) = 18 e calcular g(0) = −32.",
  "enunciado": "Se uma função do 2º grau tem raízes iguais a 2 e 8 e atinge valor máximo igual a 18, então seu gráfico tem concavidade voltada para baixo e intercepta o eixo das ordenadas no ponto (0, −32).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em ampliar uma foto mantendo as bordas fixas no chão. As duas raízes marcam onde a curva corta o eixo horizontal, e a altura do topo revela o fator que estica a curva para cima ou para baixo.\nFórmula: g(x) = a × (x − x₁) × (x − x₂), onde x₁ e x₂ são as raízes e a define a concavidade e a abertura. O vértice fica na média xᵥ = (x₁ + x₂) ÷ 2. Serve aqui porque temos as raízes e o topo.\nPasso 1: achar o x do topo. xᵥ = (2 + 8) ÷ 2 = 10 ÷ 2 = 5.\nPasso 2: usar g(5) = 18 para achar a. 18 = a × (5 − 2) × (5 − 8) = a × 3 × (−3) = −9 × a, logo a = 18 ÷ (−9) = −2.\nPasso 3: calcular o corte no eixo y fazendo x = 0. g(0) = (−2) × (0 − 2) × (0 − 8) = (−2) × (−2) × (−8) = −32.\nConclusão: Como a = −2 é negativo, a concavidade aponta para baixo e o corte no eixo y é (0, −32). Quem perde um sinal de menos na última multiplicação encontra +32 e duvida do item.\nRegra rápida: Achado o fator a pelo vértice, substitua x = 0 cuidando de cada sinal negativo na multiplicação.",
  "pegadinha": "Errar um dos três sinais negativos em g(0) = (−2) × (−2) × (−8), obtendo +32 e julgando o item errado.",
  "conhecimento": "Conhecidas as raízes e o valor extremo no vértice xᵥ = (x₁ + x₂) ÷ 2, determina-se a e o termo independente g(0).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-04-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Domínio e imagem",
  "subassunto": "Imagem com concavidade para baixo",
  "dificuldade": 5,
  "raciocinio": "Calcular xᵥ = 3 e yᵥ = 7 e notar que a = −2 < 0 fecha a imagem para baixo em (−∞, 7].",
  "enunciado": "A função f(x) = −2x² + 12x − 11, definida para todo x real, atinge seu extremo em x = 3 e tem como conjunto imagem o intervalo [7, +∞).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no termômetro de uma câmara fria regulada para nunca passar de um teto de temperatura. Os valores possíveis ficam todos desse teto para baixo, nunca acima dele.\nFórmula: Em f(x) = ax² + bx + c, o vértice fica em xᵥ = −b ÷ (2 × a) e yᵥ = f(xᵥ). Se a > 0, a imagem é [yᵥ, +∞); se a < 0, a imagem é (−∞, yᵥ]. Serve aqui para achar o limite dos valores de y.\nPasso 1: achar o x do vértice. xᵥ = −12 ÷ (2 × (−2)) = −12 ÷ (−4) = 3.\nPasso 2: calcular o y do vértice. yᵥ = −2 × 3² + 12 × 3 − 11 = −2 × 9 + 36 − 11 = −18 + 36 − 11 = 7.\nPasso 3: olhar o sinal de a para definir o intervalo. Como a = −2 é negativo, 7 é o teto (valor máximo), então a imagem é (−∞, 7].\nConclusão: O extremo ocorre mesmo em x = 3 e vale 7, mas o conjunto imagem é (−∞, 7], e não [7, +∞). O erro de marcar [7, +∞) vem de ignorar o sinal negativo de a e tratar o topo como se fosse o fundo.\nRegra rápida: Antes de escrever o conjunto imagem, confira o sinal de a: negativo fecha para baixo, (−∞, yᵥ].",
  "pegadinha": "Calcular corretamente xᵥ = 3 e yᵥ = 7 e aceitar o intervalo [7, +∞) sem observar que a < 0 inverte o sentido da imagem.",
  "conhecimento": "Para domínio ℝ, a imagem é [yᵥ, +∞) quando a > 0 e (−∞, yᵥ] quando a < 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-04-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Domínio e imagem",
  "subassunto": "Imagem em domínio restrito",
  "dificuldade": 5,
  "raciocinio": "Verificar se xᵥ = 3 pertence a [1, 6] e comparar f(3) = 1, f(1) = 5 e f(6) = 10.",
  "enunciado": "Restringindo-se o domínio da função f(x) = x² − 6x + 10 ao intervalo fechado [1, 6], o seu conjunto imagem corresponde exatamente ao intervalo [1, 10].",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma trilha em formato de vale que começa em uma encosta, desce até o fundo e depois sobe até um mirante. O ponto mais baixo do passeio fica lá no fundo, não na saída nem na chegada.\nFórmula: Em f(x) = ax² + bx + c com domínio restrito [p, q], calculamos xᵥ = −b ÷ (2 × a). Se xᵥ cai dentro do intervalo, comparamos f(xᵥ), f(p) e f(q) para achar o menor e o maior valor de y.\nPasso 1: achar o x do vértice. xᵥ = −(−6) ÷ (2 × 1) = 6 ÷ 2 = 3. Como 3 está entre 1 e 6, ele entra na análise.\nPasso 2: calcular f nos três pontos. f(3) = 3² − 6 × 3 + 10 = 9 − 18 + 10 = 1; f(1) = 1 − 6 + 10 = 5; f(6) = 36 − 36 + 10 = 10.\nPasso 3: pegar o menor e o maior resultado. O menor valor é 1 e o maior é 10, formando a imagem [1, 10].\nConclusão: O intervalo [1, 10] confere exatamente. Quem testa só as pontas do domínio encontra [5, 10] e esquece que o fundo do vale fica em x = 3.\nRegra rápida: Em domínio fechado, verifique sempre se xᵥ está dentro do intervalo antes de decidir o mínimo e o máximo.",
  "pegadinha": "Avaliar apenas as extremidades do domínio (f(1) = 5 e f(6) = 10), concluindo erroneamente que a imagem seria [5, 10].",
  "conhecimento": "Em domínio fechado [p, q], se xᵥ ∈ [p, q], o vértice entra na comparação com f(p) e f(q) para definir a imagem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-05-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Estudo do sinal",
  "subassunto": "Expressão estritamente positiva e fronteira Δ = 0",
  "dificuldade": 5,
  "raciocinio": "Exigir a > 0 e Δ < 0 estrito, resolvendo 36 − 4(2k − 1) < 0 para obter k > 5 (excluindo k = 5).",
  "enunciado": "A expressão quadrática x² − 6x + (2k − 1) assume valores estritamente positivos para qualquer número real x se, e somente se, k ≥ 5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um drone que precisa voar sempre acima do solo. Se em um único instante ele encostar no chão (altura zero), já deixou de ficar o tempo todo acima; esse limite tem de ficar de fora.\nFórmula: Para ax² + bx + c > 0 para todo x real, exigem-se duas condições: a > 0 (curva para cima) e Δ = b² − 4 × a × c < 0 (sem encostar no zero). Serve aqui porque a expressão precisa ficar acima de zero sem exceção.\nPasso 1: conferir o sinal de a. Aqui a = 1 > 0, primeira condição atendida.\nPasso 2: montar Δ < 0 com b = −6 e c = 2k − 1. (−6)² − 4 × 1 × (2k − 1) < 0 dá 36 − 8k + 4 < 0.\nPasso 3: resolver a inequação. 40 − 8k < 0 dá 40 < 8k, logo k > 5.\nConclusão: A condição correta é k > 5, e não k ≥ 5. O erro de incluir k = 5 vem de aceitar Δ = 0: com k = 5, a expressão vira x² − 6x + 9, que zera em x = 3 e deixa de ser estritamente positiva.\nRegra rápida: Estritamente positiva exige Δ < 0 (sinal aberto), pois Δ = 0 faz a expressão tocar no zero.",
  "pegadinha": "Acertar o valor-limite 5 e aceitar a igualdade k = 5, ignorando que Δ = 0 gera uma raiz real onde a expressão vale zero.",
  "conhecimento": "Uma expressão quadrática é estritamente positiva para todo x real se, e somente se, a > 0 e Δ < 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-05-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Estudo do sinal",
  "subassunto": "Expressão estritamente negativa com parâmetro em a",
  "dificuldade": 5,
  "raciocinio": "Impor simultaneamente a = m < 0 e Δ = 16 + 4m < 0, chegando a m < −4.",
  "enunciado": "A função f(x) = mx² − 4x − 1, com m real, assume valores estritamente negativos para todo x real se, e somente se, m < −4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um submarino que precisa navegar o tempo todo debaixo da água. O casco em arco precisa apontar para baixo e o ponto mais alto dele não pode nem tocar a superfície.\nFórmula: Para ax² + bx + c < 0 para todo x real, exigem-se a < 0 (curva para baixo) e Δ = b² − 4 × a × c < 0 (sem raízes reais). Serve aqui porque a curva deve ficar inteira abaixo do eixo x.\nPasso 1: exigir a < 0. Como a = m, precisamos de m < 0 (com m = 0, a função vira reta e assume valores positivos).\nPasso 2: montar Δ < 0 com a = m, b = −4 e c = −1. (−4)² − 4 × m × (−1) < 0 dá 16 + 4m < 0.\nPasso 3: resolver a inequação. 4m < −16 dá m < −4.\nPasso 4: cruzar as duas exigências (m < 0 e m < −4). Vale a mais restritiva: m < −4.\nConclusão: A afirmação confere integralmente. Quem erra o sinal em −4 × m × (−1) acha 16 − 4m < 0 (m > 4) e esquece que m positivo vira a parábola para cima.\nRegra rápida: Expressão sempre negativa pede dois sinais negativos ao mesmo tempo: a < 0 e Δ < 0.",
  "pegadinha": "Errar o jogo de sinais em −4 × m × (−1) ou acreditar que expressão sempre negativa exigiria Δ > 0.",
  "conhecimento": "Uma função quadrática é estritamente negativa para todo x real se, e somente se, a < 0 e Δ < 0.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-06-1",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Vértice da parábola",
  "subassunto": "Área máxima com um lado livre",
  "dificuldade": 5,
  "raciocinio": "Modelar 2x + y = 240, maximizar A(x) = −2x² + 240x em xᵥ = 60 e verificar 60 × 120 = 7.200 > 7.000.",
  "enunciado": "Com 240 m de tela para cercar um pátio retangular de veículos aproveitando um muro reto existente em um dos lados, a maior área cercável é superior a 7.000 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em cercar um canteiro encostado no muro da casa. Como o muro faz um lado de graça, vale deixar o lado da frente maior que as laterais, em vez de forçar os três lados iguais.\nFórmula: Com duas laterais x e um lado paralelo y, temos 2x + y = 240 e área A(x) = x × y. Em ax² + bx + c, o máximo ocorre em xᵥ = −b ÷ (2 × a). Serve aqui porque a área forma uma parábola com topo.\nPasso 1: isolar y na soma da tela. y = 240 − 2x.\nPasso 2: montar a função da área. A(x) = x × (240 − 2x) = −2x² + 240x.\nPasso 3: achar a lateral ótima. xᵥ = −240 ÷ (2 × (−2)) = −240 ÷ (−4) = 60 m.\nPasso 4: calcular o outro lado e a área máxima. y = 240 − 2 × 60 = 120 m; área = 60 × 120 = 7.200 m².\nConclusão: A maior área é 7.200 m², superior a 7.000 m². Quem divide 240 por 3 lados iguais (80 m) acha 80 × 80 = 6.400 m² e marca errado por engano.\nRegra rápida: Com um muro fazendo um lado de graça, o lado paralelo ao muro sempre fica com o dobro de cada lateral.",
  "pegadinha": "Dividir os 240 m igualmente entre três lados (80 m cada), obtendo 6.400 m² e julgando o item errado.",
  "conhecimento": "Com um lado aproveitado no muro (2x + y = L), a área máxima ocorre em x = L ÷ 4 e y = L ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-11-06-2",
  "materia": "rlm",
  "aula": "rlm-11",
  "topico": "Vértice da parábola",
  "subassunto": "Área máxima com divisória interna",
  "dificuldade": 5,
  "raciocinio": "Modelar 3x + 2y = 300, maximizar A(x) = −1,5x² + 150x em xᵥ = 50 e verificar 50 × 75 = 3.750 < 4.000.",
  "enunciado": "Dispondo de 300 m de tela para cercar os quatro lados de um pátio retangular e ainda dividi-lo ao meio em dois setores iguais por uma tela paralela a um dos lados, a área total máxima obtida é superior a 4.000 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em repartir um rolo de fita entre três tiras verticais (dois lados e a divisória) e duas horizontais. Para cercar o maior espaço, metade do rolo vai para o grupo de três e metade para o grupo de dois.\nFórmula: Com três segmentos x e dois segmentos y, temos 3x + 2y = 300 e área A(x) = x × y. O máximo fica em xᵥ = −b ÷ (2 × a). Serve aqui porque a divisória consome tela extra e reduz a área livre.\nPasso 1: isolar y. 2y = 300 − 3x, logo y = 150 − 1,5x.\nPasso 2: montar a área. A(x) = x × (150 − 1,5x) = −1,5x² + 150x.\nPasso 3: achar o x ótimo. xᵥ = −150 ÷ (2 × (−1,5)) = −150 ÷ (−3) = 50 m.\nPasso 4: achar y e a área máxima. y = 150 − 1,5 × 50 = 75 m; área = 50 × 75 = 3.750 m².\nConclusão: A área total máxima é 3.750 m², inferior a 4.000 m². Quem passa de 4.000 m² costuma esquecer a divisória interna e fazer um quadrado de lado 75 m (75 × 75 = 5.625 m²).\nRegra rápida: Com divisória interna, inclua todos os trechos de tela na equação do perímetro antes de maximizar a área.",
  "pegadinha": "Ignorar o gasto de tela da divisória interna (tratando como 2x + 2y = 300), obtendo 5.625 m² em vez de 3.750 m².",
  "conhecimento": "Com divisória paralela a um lado (3x + 2y = L), a área máxima ocorre em 3x = 2y = L ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-01-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Equação exponencial",
  "subassunto": "Igualar as bases com distributiva no expoente",
  "dificuldade": 5,
  "raciocinio": "Reescreva 16 e 8 na base 2, aplique a distributiva no expoente inteiro de cada lado e só então iguale os expoentes para achar x.",
  "enunciado": "A equação exponencial 16 elevado a (x + 1) = 8 elevado a (2x − 3) admite como única solução real um número inteiro par.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em comparar duas pilhas feitas com caixas de tamanhos diferentes. Para saber se têm a mesma altura, trocamos tudo por um mesmo bloco pequeno de base 2.\nFórmula: (aᵐ)ⁿ = a elevado a (m × n), onde a é a base comum e o expoente de fora multiplica todo o expoente de dentro. Serve para deixar os dois lados na mesma base e comparar só os expoentes.\nPasso 1: escrever 16 e 8 como potências de 2. 16 = 2⁴ e 8 = 2³.\nPasso 2: multiplicar o novo expoente por toda a expressão entre parênteses. Lado esquerdo: 4 × (x + 1) = 4x + 4. Lado direito: 3 × (2x − 3) = 6x − 9.\nPasso 3: igualar os expoentes e resolver. 4x + 4 = 6x − 9 dá 4 + 9 = 6x − 4x, logo 2x = 13 e x = 13 ÷ 2 = 6,5.\nConclusão: A solução única é 6,5, que não é um número inteiro. O erro de achar um inteiro par (x = 2) vem de multiplicar só o x pelo expoente, montando 4x + 1 = 6x − 3.\nRegra rápida: Ao trocar a base, multiplique o novo expoente por todos os termos que já estavam lá em cima, inclusive o número sem x.",
  "pegadinha": "Esquecer a distributiva no número solto do expoente leva a 4x + 1 = 6x − 3 e resulta no falso inteiro par x = 2.",
  "conhecimento": "Em (aᵐ)ⁿ = a elevado a (m × n), o expoente m multiplica toda a expressão do expoente original.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-01-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Equação exponencial",
  "subassunto": "Igualar bases com fração e expoente negativo",
  "dificuldade": 5,
  "raciocinio": "Inverta 1/9 usando expoente negativo na base 3, distribua o sinal negativo por todo o parêntese e verifique que a raiz real x pode ser negativa.",
  "enunciado": "A equação exponencial (1/9) elevado a (x + 2) = 27 elevado a (x + 1) é satisfeita exclusivamente por um número real negativo compreendido entre −2 e −1.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma escada em que subir degraus multiplica por 3 e descer divide por 3. A fração 1/9 apenas indica dois degraus para baixo na mesma escada.\nFórmula: 1 ÷ aⁿ = a⁻ⁿ e (aᵐ)ⁿ = a elevado a (m × n), onde a é a base positiva e o sinal negativo inverte a fração. Serve para unir base fracionária e inteira na mesma base.\nPasso 1: converter as duas bases para potências de 3. 1/9 = 1 ÷ 3² = 3⁻² e 27 = 3³.\nPasso 2: distribuir os expoentes com atenção ao sinal. Lado esquerdo: (−2) × (x + 2) = −2x − 4. Lado direito: 3 × (x + 1) = 3x + 3.\nPasso 3: igualar os expoentes e isolar x. −2x − 4 = 3x + 3 dá −7 = 5x, logo x = −7 ÷ 5 = −1,4.\nConclusão: A única solução real é x = −1,4, que é negativa e fica entre −2 e −1. Na exponencial, a potência é positiva, mas o expoente x pode ser negativo.\nRegra rápida: Inverter fração coloca sinal negativo no expoente, e esse sinal multiplica todo o parêntese.",
  "pegadinha": "Descartar solução negativa por confundi-la com a restrição da potência positiva, ou errar o sinal em −2(x + 2) e obter x = 0,2.",
  "conhecimento": "1/aⁿ = a⁻ⁿ permite igualar bases fracionárias e inteiras; o expoente x pode assumir qualquer valor real, inclusive negativo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-02-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Equação exponencial",
  "subassunto": "Substituição de variável e soma das soluções",
  "dificuldade": 5,
  "raciocinio": "Separe 2 elevado a (x + 1) em 2 × 2ˣ, substitua 2ˣ por y para resolver o 2º grau e volte para x antes de somar as soluções.",
  "enunciado": "Considere a equação exponencial 4ˣ − 5 · 2 elevado a (x + 1) + 16 = 0. A soma de todas as suas soluções reais é igual a 10.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em trocar fichas de um parque por pontos para facilitar uma conta. Se você esquecer de converter o resultado de volta no fim, entrega o valor na unidade errada.\nFórmula: a elevado a (m + n) = aᵐ × aⁿ e (2ˣ)² = 4ˣ, usando o apelido y = 2ˣ para transformar a exponencial em equação do 2º grau.\nPasso 1: reescrever os termos em função de 2ˣ. 4ˣ = (2ˣ)² e 5 × 2 elevado a (x + 1) = 5 × 2 × 2ˣ = 10 × 2ˣ.\nPasso 2: trocar 2ˣ por y. Fica y² − 10y + 16 = 0. Procuramos dois números que somam 10 e multiplicam 16: y = 2 e y = 8.\nPasso 3: desfazer a troca usando 2ˣ = y. Para y = 2, temos 2ˣ = 2¹, logo x = 1. Para y = 8, temos 2ˣ = 2³, logo x = 3.\nPasso 4: somar as soluções reais de x. 1 + 3 = 4.\nConclusão: A soma real das soluções é 4, e não 10. O número 10 surge quando o candidato para na metade da conta e soma os valores de y (2 + 8 = 10) sem voltar para x.\nRegra rápida: A letra y é só uma ponte temporária; nunca some ou responda usando y antes de calcular x.",
  "pegadinha": "Parar na variável auxiliar y e somar suas raízes (2 + 8 = 10) em vez de voltar pela relação 2ˣ = y para achar x = 1 e x = 3.",
  "conhecimento": "Na substituição y = aˣ, as soluções da equação original são os valores de x obtidos após resolver aˣ = y.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-02-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Equação exponencial",
  "subassunto": "Substituição por y com descarte de raiz negativa",
  "dificuldade": 5,
  "raciocinio": "Resolva a equação do 2º grau em y = 3ˣ, descarte a raiz negativa por ser impossível para 3ˣ e verifique a paridade da única raiz x restante.",
  "enunciado": "A equação exponencial 9ˣ − 8 · 3ˣ − 9 = 0 admite apenas uma solução no conjunto dos números reais, sendo essa raiz um número par.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma balança de supermercado: mesmo que uma conta no papel produza um número negativo, nenhum saco de arroz pesa menos que zero, então esse valor é descartado.\nFórmula: 9ˣ = (3ˣ)² e aˣ > 0 para toda base a > 0 e qualquer x real. Serve para montar o 2º grau em y = 3ˣ e filtrar só resultados positivos.\nPasso 1: substituir 3ˣ por y na equação. Como 9ˣ = y², obtemos y² − 8y − 9 = 0.\nPasso 2: resolver o 2º grau. Buscamos dois números com soma 8 e produto −9: obtemos y = 9 e y = −1.\nPasso 3: testar cada valor em 3ˣ = y. Para y = −1, temos 3ˣ = −1, que não tem solução real, pois potência de 3 é sempre positiva. Para y = 9, temos 3ˣ = 3², logo x = 2.\nConclusão: Sobrou apenas uma solução real, x = 2, que é um número par. Mesmo a equação em y tendo duas raízes, a raiz negativa é eliminada na volta para x.\nRegra rápida: Toda potência de base positiva resulta em número positivo; ao substituir y = aˣ, descarte qualquer y menor ou igual a zero.",
  "pegadinha": "Ver duas raízes distintas na equação do 2º grau em y (discriminante positivo) e assumir que haverá duas soluções reais para x.",
  "conhecimento": "Como aˣ > 0 para todo x real quando a > 0, valores y ≤ 0 obtidos na substituição não geram raízes reais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-03-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Decaimento exponencial e tempo de redução",
  "dificuldade": 5,
  "raciocinio": "Divida o valor final pelo inicial para achar quantas reduções pela metade ocorrem e multiplique esse número de ciclos por 3 anos.",
  "enunciado": "O valor de uma viatura rodoviária, em reais, é modelado por V(t) = 160.000 · (1/2) elevado a (t/3), em que t é o tempo em anos. Nessa modelagem, o tempo necessário para que o valor da viatura se reduza a R$ 10.000,00 é superior a 10 anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em dobrar uma folha de papel ao meio várias vezes. A cada 3 anos completos, o valor da viatura é cortado pela metade, até chegar ao valor desejado.\nFórmula: V(t) = V₀ × (1/2) elevado a (t ÷ T), onde V₀ é o valor inicial em reais, T = 3 anos é o tempo de cada metade e t ÷ T conta quantas metades se passaram.\nPasso 1: trocar V(t) por 10.000 e dividir pelo valor inicial. 10.000 ÷ 160.000 = 1/16.\nPasso 2: escrever 1/16 como potência de 1/2. Como 2 × 2 × 2 × 2 = 16, temos 1/16 = (1/2)⁴.\nPasso 3: igualar os expoentes e achar t. t ÷ 3 = 4, então t = 4 × 3 = 12 anos.\nConclusão: São necessários 12 anos para o valor cair a R$ 10.000,00, tempo realmente superior a 10 anos. Quem para no expoente 4 acha apenas 4 anos e erra a comparação.\nRegra rápida: O expoente conta o número de ciclos de metade; multiplique esse número pelo tempo de um ciclo para achar o tempo total.",
  "pegadinha": "Parar no valor do expoente (4 ciclos) e achar que o prazo é de apenas 4 anos, esquecendo de multiplicar pelos 3 anos de cada ciclo.",
  "conhecimento": "Em V(t) = V₀ · (1/2) elevado a (t/T), igualar a razão V(t)/V₀ a (1/2)ⁿ dá o número de ciclos n = t/T, exigindo calcular t = n · T.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-03-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Depreciação acumulada em função exponencial",
  "dificuldade": 5,
  "raciocinio": "Calcule o número de ciclos em 15 anos, ache a fração restante usando potência (1/2)³ e subtraia de 100% para obter a desvalorização acumulada.",
  "enunciado": "O valor de um equipamento rodoviário, em reais, segue a lei V(t) = 120.000 · (1/2) elevado a (t/5), com t em anos. Ao completar 15 anos de uso, a desvalorização acumulada desse equipamento será inferior a 85% do seu valor inicial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um bolo na geladeira do qual você come metade na primeira semana, metade do que sobrou na segunda e metade do resto na terceira. Sobra só uma fatia pequena de 8, pois quase todo o bolo já acabou.\nFórmula: V(t) = 120.000 × (1/2) elevado a (t ÷ 5), com t em anos. Calcula o valor restante; depois comparamos o que se perdeu com o valor inicial.\nPasso 1: achar o número de ciclos em 15 anos. 15 ÷ 5 = 3 ciclos.\nPasso 2: calcular a fração que resta após 3 ciclos. (1/2)³ = 1 ÷ (2 × 2 × 2) = 1/8 = 0,125, ou seja, 12,5% do valor inicial (R$ 15.000,00).\nPasso 3: calcular a desvalorização acumulada (o que se perdeu). 100% − 12,5% = 87,5% (R$ 105.000,00).\nConclusão: A desvalorização acumulada é de 87,5%, portanto superior a 85%. O erro surge ao confundir (1/2)³ com 1/6 (dando perda de 83,3%) ou ao confundir o valor restante (12,5%) com a perda.\nRegra rápida: A fórmula entrega quanto ainda vale; para achar a desvalorização, subtraia esse percentual de 100%.",
  "pegadinha": "Trocar o valor restante (12,5%) pela desvalorização acumulada (87,5%) ou errar 2³ como 2 × 3 = 6, obtendo perda aparente de 83,3%.",
  "conhecimento": "Após n ciclos de meia-vida, resta (1/2)ⁿ do valor inicial e a perda acumulada corresponde a 1 − (1/2)ⁿ.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-04-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Inequação exponencial",
  "subassunto": "Inversão da desigualdade com base entre 0 e 1",
  "dificuldade": 5,
  "raciocinio": "Reescreva 1/81 como (1/3)⁴, inverta o sinal de ≥ para ≤ porque a base está entre 0 e 1 e verifique se 2 é o maior ou o menor valor do intervalo.",
  "enunciado": "No conjunto dos números reais, a inequação exponencial (1/3) elevado a (3x − 2) ≥ 1/81 é satisfeita por infinitos valores, sendo 2 o menor número real de seu conjunto solução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em dividir uma barra de chocolate em cada vez mais pedaços iguais. Quanto maior o número de cortes no expoente, menor fica cada pedaço; por isso a comparação inverte.\nFórmula: Se 0 < a < 1, então aᵐ ≥ aⁿ equivale a m ≤ n. Como a base 1/3 fica entre 0 e 1, a função é decrescente e o sinal da desigualdade vira ao contrário.\nPasso 1: escrever 1/81 na base 1/3. Como 3 × 3 × 3 × 3 = 81, temos 1/81 = (1/3)⁴.\nPasso 2: comparar os expoentes invertendo o sinal de ≥ para ≤. 3x − 2 ≤ 4.\nPasso 3: resolver a inequação do 1º grau. 3x ≤ 4 + 2 dá 3x ≤ 6, logo x ≤ 6 ÷ 3, ou seja, x ≤ 2.\nConclusão: O conjunto solução tem infinitos valores, mas 2 é o maior número real que satisfaz a inequação, e não o menor. Quem esquece de inverter o sinal obtém x ≥ 2 e conclui erradamente que 2 é o menor.\nRegra rápida: Base entre 0 e 1 é gangorra invertida: ao cortar as bases na inequação, vire imediatamente o sinal da desigualdade.",
  "pegadinha": "A primeira metade é verdadeira (infinitos valores), mas esquecer de inverter o sinal gera x ≥ 2 e faz 2 parecer o menor elemento.",
  "conhecimento": "Em inequações exponenciais com base entre 0 e 1, a função é decrescente e a desigualdade entre expoentes tem sentido oposto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-04-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Inequação exponencial",
  "subassunto": "Inequação com base fracionária e base inteira",
  "dificuldade": 5,
  "raciocinio": "Converta 1/4 e 8 para a base 2 (que mantém o sinal por ser maior que 1), resolva para x e conte apenas os inteiros estritamente positivos.",
  "enunciado": "A inequação exponencial (1/4) elevado a (x − 2) > 8 elevado a (x − 3) é satisfeita por apenas dois números inteiros positivos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine duas pessoas medindo alturas com réguas diferentes. Se passarmos as duas medidas para uma mesma régua que cresce para cima (base 2), quem tiver número maior no topo realmente é maior.\nFórmula: 1 ÷ 4 = 2⁻² e 8 = 2³. Como a base escolhida é 2 (maior que 1), a desigualdade mantém o mesmo sentido ao comparar os expoentes.\nPasso 1: colocar os dois lados na base 2. (1/4) elevado a (x − 2) = 2 elevado a (−2x + 4), e 8 elevado a (x − 3) = 2 elevado a (3x − 9).\nPasso 2: manter o sinal > e resolver. −2x + 4 > 3x − 9 dá 4 + 9 > 3x + 2x, logo 13 > 5x e x < 13 ÷ 5 = 2,6.\nPasso 3: listar os números inteiros positivos menores que 2,6. São apenas 1 e 2, pois o zero não é positivo.\nConclusão: Existem realmente apenas dois inteiros positivos (1 e 2) que satisfazem a inequação. Se alguém inverte o sinal sem precisar ou inclui o zero como positivo, erra a contagem.\nRegra rápida: Passando tudo para uma base maior que 1, o sinal da inequação se mantém; lembre ainda que zero não é positivo.",
  "pegadinha": "Inverter o sinal por ver a fração 1/4 mesmo após trocar tudo para base 2, ou contar o zero entre os inteiros positivos.",
  "conhecimento": "O sentido da desigualdade depende da base final escolhida: base > 1 mantém o sinal; inteiros positivos começam em 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-05-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Lei da função a partir de dois pontos",
  "dificuldade": 5,
  "raciocinio": "Use f(0) para achar k, use f(3) para descobrir a base a por raiz cúbica e depois calcule f(5) para compará-lo com f(3).",
  "enunciado": "Considere uma função exponencial da forma f(x) = k · aˣ, com a > 0, tal que f(0) = 5 e f(3) = 40. Nessas condições, o valor de f(5) é igual ao quádruplo de f(3).",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense num jogo em que cada fase multiplica seus pontos pelo mesmo número. Se em 3 fases seus pontos aumentaram 8 vezes, cada fase dobrou a pontuação (2 × 2 × 2 = 8).\nFórmula: f(x) = k × aˣ, onde k é o valor inicial em x = 0 e a é o fator multiplicador de cada passo. Serve para achar a lei da função a partir de dois pontos.\nPasso 1: usar f(0) = 5 para achar k. Como a⁰ = 1, temos k × 1 = 5, logo k = 5.\nPasso 2: usar f(3) = 40 para descobrir a. 5 × a³ = 40 dá a³ = 40 ÷ 5 = 8. Como 2³ = 8, temos a = 2.\nPasso 3: calcular f(5). f(5) = 5 × 2⁵ = 5 × 32 = 160.\nPasso 4: comparar f(5) com o quádruplo de f(3). 4 × 40 = 160.\nConclusão: O valor f(5) = 160 é exatamente o quádruplo de f(3) = 40. De x = 3 para x = 5 há dois passos extras, multiplicando por 2² = 4.\nRegra rápida: Quando x avança n unidades numa função exponencial, o valor da função é multiplicado por aⁿ, nunca somado.",
  "pegadinha": "Tratar o crescimento como linear (achando que dois passos a mais somam pouco) ou tomar a = 8 sem tirar a raiz cúbica dos 3 passos.",
  "conhecimento": "Em f(x) = k · aˣ, k = f(0) e a razão f(x + n)/f(x) equivale a aⁿ.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-05-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Valor inicial f(0) a partir de dois pontos sem x = 0",
  "dificuldade": 5,
  "raciocinio": "Divida f(4) por f(2) para achar a², encontre a base a e recue dois passos (dividindo por a²) a partir de f(2) para obter f(0).",
  "enunciado": "Se uma função exponencial da forma f(x) = k · aˣ, com a > 0, satisfaz f(2) = 18 e f(4) = 162, então o seu valor inicial f(0) é igual a 6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine rebobinar um vídeo de uma planta que triplica de altura a cada dia. Se no dia 2 ela tem 18 cm, voltar até o dia 0 exige dividir por 3 duas vezes seguidas, e não apenas uma.\nFórmula: f(x) = k × aˣ, onde k = f(0) é o valor inicial e a é a base positiva. Dividir dois valores elimina k e revela a potência da base.\nPasso 1: dividir f(4) por f(2). (k × a⁴) ÷ (k × a²) = a² = 162 ÷ 18 = 9.\nPasso 2: extrair a raiz quadrada positiva. Como a > 0 e 3² = 9, temos a = 3.\nPasso 3: substituir a = 3 em f(2) = 18 para achar k = f(0). k × 3² = 18 dá 9k = 18, logo k = 18 ÷ 9 = 2.\nConclusão: O valor inicial f(0) é 2, e não 6. O número 6 corresponde a f(1) = 18 ÷ 3 e aparece quando o candidato recua só um passo em vez de dois.\nRegra rápida: Para voltar de f(2) até f(0) na exponencial, divida pela base elevada ao quadrado (a²), pois são dois passos para trás.",
  "pegadinha": "Encontrar a = 3 corretamente, mas dividir f(2) = 18 por 3 em vez de 3² = 9, achando f(1) = 6 no lugar de f(0) = 2.",
  "conhecimento": "A divisão f(x₂)/f(x₁) fornece a elevado a (x₂ − x₁); conhecido a, o coeficiente inicial k = f(0) sai de k = f(x₁) ÷ (a elevado a x₁).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-06-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Condição da base para função decrescente",
  "dificuldade": 5,
  "raciocinio": "Imponha a condição dupla 0 < 2k − 5 < 1, resolva para k e confira se há algum número inteiro dentro do intervalo aberto encontrado.",
  "enunciado": "Não existe nenhum número inteiro k para o qual f(x) = (2k − 5)ˣ seja uma função exponencial decrescente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em procurar um andar inteiro de prédio entre o andar 2,5 e o andar 3, sem poder usar o 2 nem o 3. Não cabe nenhum número inteiro dentro desse espaço apertado.\nFórmula: f(x) = aˣ é exponencial decrescente somente quando 0 < a < 1. A base precisa ser estritamente maior que zero e menor que um ao mesmo tempo.\nPasso 1: montar a desigualdade dupla com a base 2k − 5. 0 < 2k − 5 < 1.\nPasso 2: somar 5 nos três trechos para isolar 2k. 0 + 5 < 2k < 1 + 5, logo 5 < 2k < 6.\nPasso 3: dividir tudo por 2 para achar k. 2,5 < k < 3.\nConclusão: Só valores reais entre 2,5 e 3 tornam a função exponencial decrescente, e não existe nenhum número inteiro nesse intervalo. Para k = 2 a base vira −1 (inválida) e para k = 3 vira 1 (constante).\nRegra rápida: Na exponencial decrescente, exija sempre as duas travas juntas: base maior que 0 e base menor que 1.",
  "pegadinha": "Exigir só 2k − 5 < 1 (aceitando k = 2, que gera base negativa) ou incluir k = 3 (que gera base 1, função constante).",
  "conhecimento": "Uma função f(x) = aˣ é exponencial decrescente se, e somente se, 0 < a < 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-12-06-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Função exponencial",
  "subassunto": "Condição de existência da base e crescimento",
  "dificuldade": 5,
  "raciocinio": "Teste o valor extremo k = 4 na base k − 3 e verifique se base igual a 1 caracteriza função exponencial crescente com imagem nos reais positivos.",
  "enunciado": "Para qualquer número real k maior ou igual a 4, a lei f(x) = (k − 3)ˣ define uma função exponencial crescente cuja imagem é o conjunto dos números reais positivos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa esteira rolante parada: multiplicar um valor por 1 quantas vezes você quiser nunca faz o resultado subir nem descer, deixando tudo travado no mesmo lugar.\nFórmula: A função f(x) = aˣ só é exponencial crescente quando a > 1, de forma estrita, pois a definição exige base positiva e diferente de 1 (a > 0 e a ≠ 1). Só assim a imagem abrange todos os reais positivos.\nPasso 1: aplicar a condição a > 1 na base k − 3. k − 3 > 1 resulta em k > 4 (estritamente maior que 4).\nPasso 2: testar o valor extremo k = 4 incluído no enunciado. A base fica 4 − 3 = 1, gerando f(x) = 1ˣ = 1 para todo x.\nConclusão: Quando k = 4, a função é constante (sempre igual a 1), não é crescente e sua imagem tem apenas o número 1. O erro está na expressão “ou igual a 4”, que aceita base igual a 1.\nRegra rápida: Base igual a 1 não gera função exponencial crescente; o sinal de maior na condição a > 1 nunca leva o traço de igual.",
  "pegadinha": "Aceitar a igualdade em “maior ou igual a 4”, esquecendo que k = 4 torna a base igual a 1 e transforma a função em constante.",
  "conhecimento": "Função exponencial crescente exige base estritamente maior que 1 (a > 1); para a = 1, f(x) = 1 é constante com imagem {1}.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q42-1",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Exponencial",
  "subassunto": "Crescimento por duplicação e potências de 2",
  "dificuldade": 5,
  "raciocinio": "Calcule quantos ciclos de 15 minutos há em 8 horas, separe 2³² em 2² × (2¹⁰)³ usando 2¹⁰ ≅ 10³ e converta 10¹¹ para bilhões.",
  "enunciado": "Em condições ideais, uma cultura de bactérias dobra de tamanho a cada 15 minutos. Iniciada às 8 h com 25 bactérias e adotando-se a aproximação 2¹⁰ ≅ 10³, a população dessa cultura às 16 h do mesmo dia será superior a 1 trilhão de bactérias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine dobrar um monte de moedas a cada 15 minutos e, a cada 10 dobras, trocar tudo por um pacote que multiplica o total por mil. Isso evita fazer 32 multiplicações uma por uma.\nFórmula: N = N₀ × 2ⁿ, onde N₀ = 25 é a quantidade inicial e n é o total de duplicações. Usamos 2¹⁰ ≅ 10³ (mil) para estimar grandes potências de 2.\nPasso 1: calcular o tempo total e o número de duplicações. Das 8 h às 16 h há 8 horas. Em cada hora cabem 60 ÷ 15 = 4 ciclos, logo n = 8 × 4 = 32 duplicações.\nPasso 2: decompor 2³² em grupos de 2¹⁰. 2³² = 2² × 2³⁰ = 4 × (2¹⁰)³ ≅ 4 × (10³)³ = 4 × 10⁹.\nPasso 3: multiplicar pela população inicial. N ≅ 25 × 4 × 10⁹ = 100 × 10⁹ = 100 bilhões (o valor exato é cerca de 107 bilhões).\nConclusão: A população fica perto de 100 bilhões, bem abaixo de 1 trilhão (1.000 bilhões). O erro vem de confundir 10⁹ (bilhão) com trilhão ou de errar a conta de zeros.\nRegra rápida: Lembre a escala de potências de 10: 10⁶ é milhão, 10⁹ é bilhão e 10¹² é trilhão.",
  "pegadinha": "Confundir 100 × 10⁹ (100 bilhões) com 1 trilhão (10¹²) ou errar a decomposição de (2¹⁰)³ = 10⁹.",
  "conhecimento": "Com duplicação a cada T minutos, N = N₀ · 2 elevado a (t/T), e 2¹⁰ ≅ 10³ permite converter blocos de 10 dobras em fatores de 10³.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q42-2",
  "materia": "rlm",
  "aula": "rlm-12",
  "topico": "Exponencial",
  "subassunto": "Tempo de duplicação usando 2¹⁰ ≅ 10³",
  "dificuldade": 5,
  "raciocinio": "Divida 50 milhões por 50 para achar o fator 10⁶, relacione 10⁶ com (2¹⁰)² = 2²⁰ para obter 20 ciclos e converta 20 × 20 minutos em horas.",
  "enunciado": "Uma colônia inicia com 50 microrganismos que se duplicam a cada 20 minutos. Adotando-se a aproximação 2¹⁰ ≅ 10³, o tempo necessário para que essa população atinja 50 milhões de microrganismos é superior a 6 horas e inferior a 7 horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um cofre cujo saldo dobra a cada 20 minutos: a cada 10 dobras ele fica cerca de mil vezes maior. Para crescer 1 milhão de vezes (mil vezes mil), só precisa de dois blocos de 10 dobras.\nFórmula: N = N₀ × 2ⁿ, onde N₀ = 50 é o total inicial, N = 50.000.000 é a meta e n é o número de duplicações. A regra 2¹⁰ ≅ 10³ troca potências de 10 por potências de 2.\nPasso 1: achar quantas vezes a população precisa crescer. 50.000.000 ÷ 50 = 1.000.000 = 10⁶.\nPasso 2: converter 10⁶ em potência de 2. Como 10³ ≅ 2¹⁰, temos 10⁶ = (10³)² ≅ (2¹⁰)² = 2²⁰, ou seja, cerca de 20 duplicações.\nPasso 3: transformar 20 duplicações em minutos e depois em horas. 20 × 20 = 400 minutos. Como 6 horas = 360 minutos e 7 horas = 420 minutos, 400 minutos equivalem a 6 horas e 40 minutos.\nConclusão: O tempo necessário é de cerca de 6 horas e 40 minutos, ficando entre 6 horas e 7 horas.\nRegra rápida: Crescer 1 milhão de vezes (10⁶) exige cerca de 20 duplicações, pois 2¹⁰ vale aproximadamente mil e 2²⁰ vale aproximadamente 1 milhão.",
  "pegadinha": "Intuir que passar de 50 para 50 milhões levaria dezenas de horas ou dias, subestimando a velocidade do crescimento exponencial.",
  "conhecimento": "Como 2¹⁰ ≅ 10³, cada aumento de 10³ equivale a cerca de 10 duplicações; logo, multiplicar por 10⁶ demanda aproximadamente 20 ciclos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-01-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedades dos logaritmos",
  "subassunto": "Decomposição com quociente e log 5",
  "dificuldade": 5,
  "raciocinio": "Fatorar 72 em 2³ × 3², escrever 5 como 10 ÷ 2 para achar log 5 e subtrair log 5 de log 72.",
  "enunciado": "Em um cálculo técnico no qual se adotam log 2 = 0,30 e log 3 = 0,48, o valor encontrado para log (72 ÷ 5), na base decimal, é igual a 1,08.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Calcular logaritmo com valores dados é como trocar uma nota grande em moedas que você já conhece. Aqui, desmontamos 72 e 5 usando apenas 2, 3 e 10.\nFórmula: log(a × b) = log a + log b, log(a ÷ b) = log a − log b e log(aⁿ) = n × log a, onde a e b são positivos e n é o expoente. Servem para trocar produto, divisão e potência por contas simples.\nPasso 1: fatorar 72 e achar log 72. 72 = 2³ × 3², então log 72 = 3 × 0,30 + 2 × 0,48 = 0,90 + 0,96 = 1,86.\nPasso 2: escrever 5 como 10 ÷ 2 para achar log 5. Como log 10 = 1, temos log 5 = 1 − 0,30 = 0,70.\nPasso 3: aplicar a regra da divisão. log(72 ÷ 5) = log 72 − log 5 = 1,86 − 0,70 = 1,16.\nConclusão: O valor correto é 1,16, e não 1,08. O número 1,08 surge do erro clássico de calcular log 5 como log 2 + log 3 = 0,78 e fazer 1,86 − 0,78.\nRegra rápida: Para achar log 5 sem tabela, faça sempre 1 − log 2; nunca some log 2 com log 3.",
  "pegadinha": "Calcular log 5 como log(2 + 3) = log 2 + log 3 = 0,78 em vez de usar 5 = 10 ÷ 2.",
  "conhecimento": "Log do produto vira soma, log do quociente vira subtração e log 5 = 1 − log 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-01-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Propriedades dos logaritmos",
  "subassunto": "Raiz quadrada e logaritmo negativo",
  "dificuldade": 5,
  "raciocinio": "Reescrever 0,0072 como 72 ÷ 10⁴, calcular o log negativo e dividir por 2 por causa da raiz quadrada.",
  "enunciado": "Em um modelo de escala logarítmica no qual se adotam log 2 = 0,30 e log 3 = 0,48, o logaritmo decimal de √0,0072 corresponde a −1,07.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Como um termômetro abaixo de zero, o resultado do log fica negativo quando o número está entre 0 e 1, e a raiz quadrada divide esse valor ao meio.\nFórmula: log(√a) = (log a) ÷ 2 e log(a ÷ 10ⁿ) = log a − n, sendo a > 0 e n o expoente de 10. Servem para lidar com a raiz e com as casas decimais.\nPasso 1: reescrever 0,0072 como fração decimal. 0,0072 = 72 ÷ 10.000 = (2³ × 3²) ÷ 10⁴.\nPasso 2: calcular log 72. log 72 = 3 × 0,30 + 2 × 0,48 = 0,90 + 0,96 = 1,86.\nPasso 3: descontar log 10⁴, que vale 4. log(0,0072) = 1,86 − 4 = −2,14.\nPasso 4: aplicar a raiz quadrada dividindo por 2. log(√0,0072) = (−2,14) ÷ 2 = −1,07.\nConclusão: O cálculo leva exatamente a −1,07, confirmando a afirmação. O resultado pode ser negativo sem problema, pois √0,0072 é positivo.\nRegra rápida: Raiz quadrada vira divisão do log por 2, e número entre 0 e 1 sempre gera log negativo na base 10.",
  "pegadinha": "Achar que logaritmo não pode ter resultado negativo ou esquecer de dividir o −4 também por 2.",
  "conhecimento": "Log de raiz quadrada é metade do log, e o resultado de um logaritmo pode ser negativo quando 0 < a < 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-02-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Equação logarítmica",
  "subassunto": "Raiz positiva fora da condição de existência",
  "dificuldade": 5,
  "raciocinio": "Resolver o 2º grau e testar cada raiz nos dois parênteses originais, pois até raiz positiva pode negativar o logaritmando.",
  "enunciado": "No conjunto dos números reais, a equação log₂(x − 3) + log₂(x − 4) = 1 admite duas soluções distintas, ambas positivas, cuja soma é igual a 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Equação com logaritmo é como catraca com altura mínima: achar dois números na conta não garante que ambos possam entrar na equação original.\nFórmula: log₂ a + log₂ b = log₂(a × b) e log₂ N = c equivale a N = 2 elevado a c, com a > 0 e b > 0. Serve para unir os logs e achar x, testando depois a condição de existência.\nPasso 1: unir a soma em produto e aplicar a definição. (x − 3) × (x − 4) = 2¹ = 2.\nPasso 2: desenvolver a equação do 2º grau. x² − 7x + 12 = 2 vira x² − 7x + 10 = 0.\nPasso 3: encontrar as raízes (soma 7 e produto 10). Obtemos x = 5 e x = 2.\nPasso 4: testar x − 3 > 0 e x − 4 > 0. Com x = 5 dá 2 e 1 (serve); com x = 2 dá −1 e −2 (inválido).\nConclusão: Existe só uma solução real (x = 5), e não duas com soma 7. O valor 7 surge ao aceitar x = 2 só por ser positivo, sem testar o logaritmando.\nRegra rápida: Raiz positiva também pode negativar o parêntese; teste sempre cada valor na equação original.",
  "pegadinha": "Validar x = 2 apenas por ser positivo, esquecendo que 2 − 3 e 2 − 4 são negativos.",
  "conhecimento": "A condição de existência exige cada logaritmando positivo, não apenas x positivo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-02-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Equação logarítmica",
  "subassunto": "Conjunto solução vazio após teste de existência",
  "dificuldade": 5,
  "raciocinio": "Transformar a subtração em quociente, resolver o 2º grau e perceber que nenhuma das raízes obtidas satisfaz x − 3 > 0.",
  "enunciado": "Considere a equação log₃(x² − 7) − log₃(x − 3) = 1, definida no conjunto dos números reais. Nessas condições, essa equação não admite nenhuma solução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Uma chave pode abrir o rascunho e falhar na porta real. Ao juntar dois logaritmos numa fração, as respostas achadas podem ser proibidas na equação inicial.\nFórmula: log₃ a − log₃ b = log₃(a ÷ b) e log₃ N = c dá N = 3 elevado a c, exigindo a > 0 e b > 0. Serve para eliminar o log e testar as candidatas.\nPasso 1: aplicar a regra da divisão. (x² − 7) ÷ (x − 3) = 3¹ = 3.\nPasso 2: multiplicar por (x − 3) e igualar a zero. x² − 7 = 3x − 9 vira x² − 3x + 2 = 0.\nPasso 3: encontrar as raízes (soma 3 e produto 2). Resulta em x = 1 e x = 2.\nPasso 4: checar x² − 7 > 0 e x − 3 > 0. Com x = 1 dá −6 e −2; com x = 2 dá −3 e −1. Ambas falham.\nConclusão: Nenhuma candidata respeita a condição de existência, então a equação não admite solução real, exatamente como afirmado.\nRegra rápida: Se todas as raízes achadas deixarem algum logaritmando menor ou igual a zero, a equação não tem solução.",
  "pegadinha": "Desconfiar de “nenhuma solução” ao encontrar duas raízes inteiras e positivas (1 e 2) na equação do 2º grau.",
  "conhecimento": "Equações logarítmicas podem ter conjunto solução vazio mesmo quando a equação algébrica associada tem raízes reais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-03-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Equação exponencial com logaritmo",
  "subassunto": "Crescimento percentual composto",
  "dificuldade": 5,
  "raciocinio": "Montar 1,25 elevado a t = 3, calcular log 1,25 como log(10 ÷ 8) e dividir log 3 por log 1,25.",
  "enunciado": "Se o volume de registros de um sistema de monitoramento rodoviário crescer à taxa constante de 25% ao ano, então, adotando-se log 2 = 0,30 e log 3 = 0,48, esse volume triplicará em menos de 5 anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Crescimento percentual constante age como bola de neve: cada ano soma 25% sobre o total já ampliado, fazendo o valor triplicar bem mais depressa.\nFórmula: (1 + i) elevado a t = M, onde i é a taxa em decimal (0,25), t é o tempo em anos e M é o fator final (3). Aplicamos log porque t está no expoente.\nPasso 1: montar a equação para triplicar. 1,25 elevado a t = 3.\nPasso 2: aplicar log dos dois lados para descer o expoente. t × log 1,25 = log 3.\nPasso 3: achar log 1,25 usando 1,25 = 10 ÷ 8 = 10 ÷ 2³. log 1,25 = 1 − 3 × 0,30 = 1 − 0,90 = 0,10.\nPasso 4: isolar t dividindo os logs. t = 0,48 ÷ 0,10 = 4,8 anos.\nConclusão: Como 4,8 anos é inferior a 5 anos, o enunciado acerta. O erro comum é dividir 200% por 25% e achar 8 anos, ignorando o efeito composto.\nRegra rápida: Para achar log 1,25 só com log 2, escreva 1,25 = 10 ÷ 8 e faça 1 − 3 × log 2.",
  "pegadinha": "Usar crescimento linear (200% ÷ 25% = 8 anos) ou travar por o enunciado não fornecer log 1,25 pronto.",
  "conhecimento": "Crescimento à taxa fixa é exponencial e resolve-se aplicando logaritmo nos dois lados.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-03-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Equação exponencial com logaritmo",
  "subassunto": "Decaimento percentual composto",
  "dificuldade": 5,
  "raciocinio": "Montar 0,8 elevado a t = 0,25, calcular log 0,8 e log 0,25 apenas com log 2 e dividir os resultados.",
  "enunciado": "Se o total anual de infrações graves em um trecho rodoviário diminuir à taxa constante de 20% ao ano, então, adotando-se log 2 = 0,30, esse total cairá para um quarto do valor inicial em menos de 4 anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Queda de 20% ao ano age como desconto sobre desconto: cada corte reduz um valor menor que o anterior, demorando mais para chegar a um quarto.\nFórmula: (1 − i) elevado a t = F, sendo i a taxa (0,20), t os anos e F a fração final (0,25). Aplicamos log porque a incógnita t está no expoente.\nPasso 1: usar o que sobra a cada ano (1 − 0,20 = 0,8). 0,8 elevado a t = 0,25.\nPasso 2: aplicar log dos dois lados. t × log 0,8 = log 0,25.\nPasso 3: calcular log 0,8 (= log(2³ ÷ 10)). log 0,8 = 3 × 0,30 − 1 = −0,10.\nPasso 4: calcular log 0,25 (= log(1 ÷ 2²)). log 0,25 = 0 − 2 × 0,30 = −0,60.\nPasso 5: dividir os dois resultados. t = (−0,60) ÷ (−0,10) = 6 anos.\nConclusão: O tempo real é 6 anos, acima dos 4 anos afirmados. O descuido comum é dividir 75% por 20% ao ano e achar 3,75 anos (conta linear).\nRegra rápida: Em redução percentual, ponha na base o que sobra (1 − taxa) e nunca divida o total de queda pela taxa anual.",
  "pegadinha": "Dividir a redução total de 75% por 20% ao ano (3,75 anos) ou usar 0,2 na base em vez de 0,8.",
  "conhecimento": "Redução percentual periódica segue (1 − i) elevado a t e exige logaritmo quando o tempo está no expoente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-04-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Mudança de base",
  "subassunto": "Base fracionária e potências de mesma base",
  "dificuldade": 5,
  "raciocinio": "Converter 1/4 em 2⁻² (sinal negativo) para achar −2,5 na primeira parcela e somar com 1,5 da segunda.",
  "enunciado": "Considere a expressão numérica S = log de 32 na base 1/4 + log de 27 na base 9. Nesse caso, o valor de S corresponde ao número inteiro 4.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Com base fracionária menor que 1, como 1/4, multiplicar várias vezes faz o número encolher. Para fazê-lo crescer até 32, o expoente precisa ser negativo, invertendo a fração.\nFórmula: log de a na base b = (log a) ÷ (log b) numa base comum, ou b elevado a x = a. Serve para reescrever base e número como potências de um mesmo valor (2 ou 3).\nPasso 1: calcular log de 32 na base 1/4 passando para a base 2. 32 = 2⁵ e 1/4 = 2⁻², logo log₂ 32 ÷ log₂(1/4) = 5 ÷ (−2) = −2,5.\nPasso 2: calcular log de 27 na base 9 passando para a base 3. 27 = 3³ e 9 = 3², logo log₃ 27 ÷ log₃ 9 = 3 ÷ 2 = 1,5.\nPasso 3: somar os dois resultados. S = −2,5 + 1,5 = −1.\nConclusão: A expressão vale −1, e não 4. O número 4 aparece quando se esquece o sinal negativo do expoente de 1/4 (= 2⁻²), somando 2,5 + 1,5.\nRegra rápida: Fração 1/4 vira potência de expoente negativo (2⁻²); nunca corte o sinal de menos ao mudar de base.",
  "pegadinha": "Tratar log de 32 na base 1/4 como se fosse log₄ 32 (+2,5), esquecendo o sinal negativo de 1/4 = 2⁻².",
  "conhecimento": "Na mudança de base com potências, 1/bⁿ = b elevado a −n gera expoente negativo no denominador.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-04-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Mudança de base",
  "subassunto": "Passagem para a base decimal com log 5",
  "dificuldade": 5,
  "raciocinio": "Aplicar log₅ 18 = log 18 ÷ log 5, fatorar 18 = 2 × 3², usar log 5 = 1 − log 2 e dividir 1,26 por 0,70.",
  "enunciado": "Em um problema no qual se adotam as aproximações log 2 = 0,30 e log 3 = 0,48, o valor obtido para log₅ 18 é exatamente igual a 1,8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Mudar a base de um logaritmo é como trocar duas moedas estrangeiras por uma moeda comum antes de comparar: passamos ambos para a base 10 e dividimos um pelo outro.\nFórmula: log de a na base b = log a ÷ log b (ambos na base 10), onde a é o logaritmando (18) e b é a base original (5). Serve porque só temos valores na base 10.\nPasso 1: aplicar a mudança para a base 10. log₅ 18 = log 18 ÷ log 5.\nPasso 2: fatorar 18 = 2 × 3² para achar o numerador. log 18 = 0,30 + 2 × 0,48 = 0,30 + 0,96 = 1,26.\nPasso 3: escrever 5 = 10 ÷ 2 para achar o denominador. log 5 = log 10 − log 2 = 1 − 0,30 = 0,70.\nPasso 4: dividir o numerador pelo denominador. 1,26 ÷ 0,70 = 12,6 ÷ 7 = 1,8.\nConclusão: O quociente dá exatamente 1,8, confirmando o enunciado. Quem inverte a fração (0,70 ÷ 1,26) ou subtrai os logs (1,26 − 0,70) chega a valores bem menores.\nRegra rápida: Na mudança de base, o número de cima vai para o numerador e a base vai para baixo; depois divida os dois valores.",
  "pegadinha": "Achar 1,8 suspeito por lembrar 18 ÷ 10, ou subtrair log 18 − log 5 em vez de dividir.",
  "conhecimento": "log de a na base b = log a ÷ log b na base 10, combinando com decomposição em fatores e log 5 = 1 − log 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-05-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Condições de existência",
  "subassunto": "Domínio com base variável e restrição b ≠ 1",
  "dificuldade": 5,
  "raciocinio": "Impor as três condições juntas (9 − x > 0, 2x − 3 > 0 e 2x − 3 ≠ 1) e excluir x = 2 da contagem de inteiros.",
  "enunciado": "Considerada a função real definida por f(x) = log de (9 − x) na base (2x − 3), há exatamente 7 números inteiros pertencentes ao seu domínio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Achar o domínio de um logaritmo é como passar números por três peneiras seguidas. Se um valor escapar das duas primeiras mas travar na terceira, ele fica de fora.\nFórmula: Para log de a na base b existir, exigem-se três condições juntas: a > 0, b > 0 e b ≠ 1. Servem para filtrar todos os valores de x permitidos.\nPasso 1: exigir logaritmando positivo. 9 − x > 0 dá x < 9.\nPasso 2: exigir base positiva. 2x − 3 > 0 dá 2x > 3, ou seja, x > 1,5.\nPasso 3: exigir base diferente de 1. 2x − 3 ≠ 1 dá 2x ≠ 4, logo x ≠ 2.\nPasso 4: listar os inteiros entre 1,5 e 9 e tirar o 2. Os candidatos são 2, 3, 4, 5, 6, 7 e 8; excluindo o 2, sobram 3, 4, 5, 6, 7 e 8 (6 inteiros).\nConclusão: Há apenas 6 números inteiros no domínio, e não 7. A conta errada de 7 inteiros acontece quando se esquece a regra de que a base não pode ser 1 (x ≠ 2).\nRegra rápida: Em domínio de log com x na base, cheque sempre as três travas: interior > 0, base > 0 e base ≠ 1.",
  "pegadinha": "Esquecer a restrição base ≠ 1 e contar x = 2 (que deixa a base 2x − 3 igual a 1) entre os inteiros válidos.",
  "conhecimento": "Log de a na base b só existe quando a > 0, b > 0 e b ≠ 1 simultaneamente.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-05-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Condições de existência",
  "subassunto": "Base variável entre 0 e 1 e sinal da imagem",
  "dificuldade": 5,
  "raciocinio": "Substituir x = −0,5 para confirmar base 0,5 (válida) e logaritmando 3,75 (> 0), notando que base entre 0 e 1 com interior > 1 gera imagem negativa.",
  "enunciado": "Para a função real g(x) = log de (4 − x²) na base (x + 1), o valor x = −0,5 pertence ao seu domínio e produz imagem g(−0,5) negativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: O x pode ser negativo se, após a conta, a base e o logaritmando ficarem positivos — como um pequeno débito numa conta que ainda termina com saldo positivo.\nFórmula: log de a na base b exige a > 0, b > 0 e b ≠ 1, e equivale a b elevado a y = a. Serve para validar x = −0,5 e achar o sinal de y.\nPasso 1: testar o logaritmando. 4 − (−0,5)² = 4 − 0,25 = 3,75 > 0 (válido).\nPasso 2: testar a base. −0,5 + 1 = 0,5 (positivo e diferente de 1, logo válido).\nPasso 3: ver o sinal de y em 0,5 elevado a y = 3,75. Expoente positivo encolhe 0,5 abaixo de 1; para chegar a 3,75, y tem de ser negativo.\nConclusão: Assim, x = −0,5 está no domínio e produz imagem negativa, confirmando o enunciado. Quem erra acha que x negativo ou base menor que 1 são proibidos.\nRegra rápida: A trava é no resultado da base (b > 0 e b ≠ 1) e do logaritmando (> 0), nunca no sinal isolado de x.",
  "pegadinha": "Rejeitar x = −0,5 por ser negativo ou achar que a base precisa ser maior que 1.",
  "conhecimento": "A base pode estar entre 0 e 1, e o logaritmo de número maior que 1 nessa base é negativo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-06-1",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Inequação logarítmica",
  "subassunto": "Base entre 0 e 1 com condição de existência",
  "dificuldade": 5,
  "raciocinio": "Inverter o sinal ao remover a base 1/2 (obtendo x < 5,5) e cruzar com a condição de existência 2x − 3 > 0 (x > 1,5).",
  "enunciado": "No conjunto dos números reais, a inequação log de (2x − 3) na base 1/2 > −3 tem como conjunto solução todos os valores de x estritamente inferiores a 5,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Inequação com log é como um corredor entre duas paredes: a desigualdade acha o teto de x, mas a condição de existência impõe o piso mínimo.\nFórmula: Com base b entre 0 e 1, log de a na base b > c vira a < b elevado a c (sinal invertido), junto com a > 0. Serve para delimitar x dos dois lados.\nPasso 1: calcular a potência da base 1/2. (1/2)⁻³ = 2³ = 8.\nPasso 2: inverter o sinal (pois 0 < 1/2 < 1). 2x − 3 < 8 dá 2x < 11, ou seja, x < 5,5.\nPasso 3: impor a condição de existência. 2x − 3 > 0 dá 2x > 3, ou seja, x > 1,5.\nPasso 4: fazer a interseção dos resultados. Fica 1,5 < x < 5,5.\nConclusão: Valores menores ou iguais a 1,5 (como x = 1) não entram na solução. O item erra ao parar em x < 5,5 e esquecer a condição de existência.\nRegra rápida: Em inequação logarítmica, nunca pare no primeiro resultado; cruze sempre com logaritmando > 0.",
  "pegadinha": "Acertar a inversão do sinal (x < 5,5) e parar ali, esquecendo a condição de existência x > 1,5.",
  "conhecimento": "A solução de uma inequação logarítmica é sempre a interseção da desigualdade resolvida com a condição de existência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-13-06-2",
  "materia": "rlm",
  "aula": "rlm-13",
  "topico": "Inequação logarítmica",
  "subassunto": "Comparação de dois logaritmos com base entre 0 e 1",
  "dificuldade": 5,
  "raciocinio": "Inverter ≥ para ≤ por causa da base 1/3 (x ≤ 6), impor a condição mais restritiva (x > 2,5) e contar os inteiros em 2,5 < x ≤ 6.",
  "enunciado": "No conjunto dos números reais, a inequação log de (2x − 5) na base 1/3 ≥ log de (x + 1) na base 1/3 é satisfeita por apenas 4 números inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Com base entre 0 e 1, o logaritmo funciona como escada rolante ao contrário: quanto maior o número interno, menor o resultado, invertendo a comparação.\nFórmula: Para 0 < b < 1, log de A na base b ≥ log de B na base b vira A ≤ B, com A > 0 e B > 0. Serve para retirar os logs e achar o intervalo de x.\nPasso 1: inverter ≥ para ≤ (pois 0 < 1/3 < 1). 2x − 5 ≤ x + 1 dá x ≤ 6.\nPasso 2: checar as condições de existência. 2x − 5 > 0 dá x > 2,5 e x + 1 > 0 dá x > −1; vale a mais restritiva, x > 2,5.\nPasso 3: juntar os dois limites. O intervalo solução é 2,5 < x ≤ 6.\nPasso 4: contar os inteiros em 2,5 < x ≤ 6. São 3, 4, 5 e 6 (o 6 entra pelo ≤), somando 4 inteiros.\nConclusão: Apenas 4 inteiros satisfazem a inequação, confirmando o enunciado. Sem inverter o sinal ou sem impor x > 2,5, haveria infinitos inteiros.\nRegra rápida: Base entre 0 e 1 vira o sinal da desigualdade; depois, cruze sempre com a condição de existência mais forte.",
  "pegadinha": "Achar que “apenas 4” denuncia erro, esquecer de inverter o sinal ≥ ou usar a condição mais frouxa x > −1.",
  "conhecimento": "Com 0 < base < 1, a desigualdade entre logaritmandos inverte e deve ser cruzada com todas as condições de existência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-01-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Termo geral a partir de dois termos",
  "dificuldade": 5,
  "raciocinio": "Ache a razão dividindo a distância do 1º ao 4º posto por 3 espaços e avance 19 espaços até o 20º posto.",
  "enunciado": "Em uma rodovia federal, postos de fiscalização foram instalados em progressão aritmética, estando o 1º no km 24 e o 4º no km 108. Nessas condições, o 20º posto localiza-se no km 584.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em postes de luz numa avenida reta. Do 1º ao 4º poste há 3 espaços entre eles, e não 4; do 1º ao 20º há 19 espaços.\nFórmula: aₙ = a₁ + (n − 1) × r, em que aₙ é o quilômetro do posto desejado, a₁ é o 1º posto, n é a posição e r é a distância fixa entre postos (em km). Ela serve porque a distância avança sempre igual.\nPasso 1: achar a distância r usando o 1º e o 4º postos. 108 − 24 = 84 km em 3 espaços; r = 84 ÷ 3 = 28 km.\nPasso 2: calcular os 19 espaços do 1º ao 20º posto. 19 × 28 = 532 km.\nPasso 3: somar com o quilômetro inicial. a₂₀ = 24 + 532 = 556 km.\nConclusão: o 20º posto fica no km 556, e não no km 584. O valor 584 surge ao multiplicar 28 por 20 espaços em vez de 19 (24 + 560).\nRegra rápida: o número de passos numa PA é sempre a diferença entre as posições (n − 1).",
  "pegadinha": "Usar 20 intervalos em vez de 19 ao calcular o 20º termo, obtendo exatamente 584.",
  "conhecimento": "Em uma PA, a razão entre aₖ e aₙ divide a diferença por n − k, e o termo geral é aₙ = a₁ + (n − 1) × r.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-01-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Número de termos até um limite",
  "dificuldade": 5,
  "raciocinio": "Desconte o km inicial de 450, divida pela razão 26 para achar os vãos inteiros e some 1 para incluir a 1ª câmera.",
  "enunciado": "Em um trecho rodoviário, câmeras de monitoramento foram instaladas nos km 17, 43 e 69, mantendo-se sempre o mesmo espaçamento entre equipamentos consecutivos. Nesse padrão, até o km 450, há exatamente 17 câmeras instaladas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em estacas fincadas numa cerca com espaçamento igual. Para contar todas as estacas, você vê quantos vãos inteiros cabem e soma 1 para incluir a primeira estaca.\nFórmula: aₙ = a₁ + (n − 1) × r, em que a₁ = 17 km é a 1ª câmera, r é o espaçamento fixo e n é o total de câmeras. Ela permite achar até qual posição a sequência cabe no limite de 450 km.\nPasso 1: encontrar o espaçamento r. 43 − 17 = 26 km (e 69 − 43 = 26 km).\nPasso 2: descontar o ponto inicial do limite. 450 − 17 = 433 km disponíveis para os vãos.\nPasso 3: dividir pelos 26 km de cada vão. 433 ÷ 26 = 16 vãos inteiros (16 × 26 = 416, sobram 17 km).\nPasso 4: somar 1 para incluir a 1ª câmera. n = 16 + 1 = 17 câmeras (a 17ª fica no km 433 e a 18ª iria para o km 459).\nConclusão: há exatamente 17 câmeras até o km 450, confirmando a afirmação.\nRegra rápida: número de elementos = número de intervalos inteiros + 1.",
  "pegadinha": "Parar nos 16 vãos inteiros e julgar errado o número 17, esquecendo de contar a 1ª câmera no km 17.",
  "conhecimento": "Para achar quantos termos de uma PA cabem até um limite L, calcula-se a parte inteira de (L − a₁) ÷ r e soma-se 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-02-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Contagem e soma de múltiplos em intervalo",
  "dificuldade": 5,
  "raciocinio": "Encontre o primeiro (126) e o último (297) múltiplos de 9 no intervalo, conte n com + 1 e calcule a soma da PA.",
  "enunciado": "No controle de lotes numerados sequencialmente de 120 a 300, há exatamente 20 lotes com número múltiplo de 9, e a soma desses números é superior a 4.200.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma prateleira de caixas numeradas onde você separa só as que pulam de 9 em 9. Ao juntar a menor caixa com a maior, todos os pares somam o mesmo valor.\nFórmula: n = (aₙ − a₁) ÷ r + 1 e Sₙ = (a₁ + aₙ) × n ÷ 2, em que a₁ é o menor múltiplo, aₙ é o maior, r = 9 é o salto e n é a quantidade. Elas contam e somam a PA sem listar tudo.\nPasso 1: achar os extremos múltiplos de 9 entre 120 e 300. 120 ÷ 9 dá 13 e sobra, então a₁ = 14 × 9 = 126; 300 ÷ 9 dá 33 e sobra, então aₙ = 33 × 9 = 297.\nPasso 2: contar quantos múltiplos existem. n = (297 − 126) ÷ 9 + 1 = 171 ÷ 9 + 1 = 19 + 1 = 20 lotes.\nPasso 3: calcular a soma da PA. S₂₀ = (126 + 297) × 20 ÷ 2 = 423 × 10 = 4.230.\nConclusão: são exatamente 20 lotes e a soma 4.230 supera 4.200, confirmando integralmente a afirmação.\nRegra rápida: em múltiplos num intervalo, ajuste os extremos antes de contar e nunca esqueça o + 1.",
  "pegadinha": "Usar 120 e 300 na fórmula da soma dá exatos 4.200 (não superior), e esquecer o + 1 dá 19 lotes e soma 4.018,5.",
  "conhecimento": "Os múltiplos de r num intervalo formam uma PA de razão r cujos extremos são o menor e o maior múltiplos contidos nele.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-02-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Soma dos múltiplos em intervalo",
  "dificuldade": 5,
  "raciocinio": "Ajuste os extremos para 104 e 256, inclua o + 1 para achar 20 termos e aplique a soma da PA.",
  "enunciado": "Considerando os números inteiros compreendidos entre 100 e 260, o maior múltiplo de 8 é 256, e a soma de todos os múltiplos de 8 desse intervalo é igual a 3.420.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em assentos numerados num auditório onde só entram os que saltam de 8 em 8. Se você contar só os saltos entre o primeiro e o último, esquece de incluir o primeiro assento.\nFórmula: n = (aₙ − a₁) ÷ r + 1 e Sₙ = (a₁ + aₙ) × n ÷ 2, em que a₁ é o menor múltiplo, aₙ é o maior, r = 8 é a razão e n é o total de termos. Servem para contar e somar a PA.\nPasso 1: achar o menor e o maior múltiplo de 8 entre 100 e 260. 13 × 8 = 104 e 32 × 8 = 256.\nPasso 2: calcular a quantidade de termos. n = (256 − 104) ÷ 8 + 1 = 152 ÷ 8 + 1 = 19 + 1 = 20.\nPasso 3: somar os 20 termos. S₂₀ = (104 + 256) × 20 ÷ 2 = 360 × 10 = 3.600.\nConclusão: o maior múltiplo é mesmo 256, mas a soma real é 3.600, não 3.420. O número 3.420 aparece quando se esquece o + 1 e se usa n = 19 (360 × 19 ÷ 2).\nRegra rápida: diferença dividida pela razão dá os espaços; some 1 para ter a quantidade de termos.",
  "pegadinha": "Primeira parte verdadeira (256) baixa a guarda para o erro clássico de usar 19 termos em vez de 20 na soma.",
  "conhecimento": "A quantidade de termos de uma PA finita é (aₙ − a₁) ÷ r + 1, e a soma é (a₁ + aₙ) × n ÷ 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-03-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Termo geral e soma dos termos",
  "dificuldade": 5,
  "raciocinio": "Confira o 6º termo (4 × 3⁵) e depois a soma acumulada sem esquecer o − 1 em q⁶ − 1 nem a divisão por q − 1.",
  "enunciado": "Em uma operação rodoviária, 4 avisos foram enviados no 1º dia e, a cada dia seguinte, o número diário de avisos triplicou. Nesse ritmo, no 6º dia foram enviados 972 avisos, totalizando exatamente 1.458 avisos nos seis primeiros dias.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma corrente de mensagens em que cada pessoa repassa o recado para 3 novas pessoas no dia seguinte. O total acumulado junta todos os dias, não só o último.\nFórmula: aₙ = a₁ × qⁿ⁻¹ e Sₙ = a₁ × (qⁿ − 1) ÷ (q − 1), em que a₁ = 4 é o 1º dia, q = 3 é o fator que multiplica e n = 6 são os dias. Elas dão o valor de um dia e o total acumulado da PG.\nPasso 1: conferir o 6º dia. a₆ = 4 × 3⁵ = 4 × 243 = 972 avisos.\nPasso 2: calcular 3⁶ para a soma. 3⁶ = 729.\nPasso 3: aplicar a soma da PG. S₆ = 4 × (729 − 1) ÷ (3 − 1) = 4 × 728 ÷ 2 = 1.456 avisos.\nConclusão: o 6º dia tem mesmo 972 avisos, mas o total em seis dias é 1.456, e não 1.458. O valor 1.458 nasce ao esquecer o − 1 dentro dos parênteses (4 × 729 ÷ 2).\nRegra rápida: na soma de PG, nunca esqueça o − 1 em qⁿ − 1 nem a divisão por q − 1.",
  "pegadinha": "O valor do 6º dia (972) está certo e o total 1.458 fica a apenas 2 unidades do real (1.456), exatamente pelo esquecimento do − 1.",
  "conhecimento": "Na PG finita de razão q ≠ 1, o termo geral é aₙ = a₁ × qⁿ⁻¹ e a soma dos n primeiros termos é Sₙ = a₁ × (qⁿ − 1) ÷ (q − 1).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-03-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Comparação entre termo e soma acumulada",
  "dificuldade": 5,
  "raciocinio": "Calcule separadamente o 8º termo (a₈ = 5 × 2⁷) e a soma das sete primeiras horas (S₇ = 5 × (2⁷ − 1)).",
  "enunciado": "Um sistema de monitoramento registrou 5 ocorrências na 1ª hora e, em cada hora seguinte, o dobro de ocorrências da hora anterior. Nessas condições, a quantidade registrada apenas na 8ª hora superou a soma acumulada das sete primeiras horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num cofrinho em que você dobra o depósito a cada hora. O crescimento é tão rápido que um único depósito lá na frente consegue superar tudo o que foi guardado antes.\nFórmula: aₙ = a₁ × qⁿ⁻¹ e Sₙ = a₁ × (qⁿ − 1) ÷ (q − 1), em que a₁ = 5, q = 2 e n é o número de horas. Elas permitem comparar o registro isolado da 8ª hora com o acumulado das 7 anteriores.\nPasso 1: calcular 2⁷. 2⁷ = 128.\nPasso 2: achar as ocorrências da 8ª hora. a₈ = 5 × 2⁷ = 5 × 128 = 640.\nPasso 3: achar o total acumulado das 7 primeiras horas. S₇ = 5 × (2⁷ − 1) ÷ (2 − 1) = 5 × 127 = 635.\nConclusão: os 640 registros da 8ª hora superam os 635 somados nas 7 primeiras horas, confirmando a afirmação.\nRegra rápida: numa PG positiva de razão 2, cada termo sozinho supera a soma de todos os anteriores em exatamente a₁.",
  "pegadinha": "A intuição sugere que uma hora sozinha não vence sete horas somadas, e a palavra “apenas” parece armadilha.",
  "conhecimento": "Em toda PG positiva de razão q = 2, Sₙ₋₁ = a₁ × (2ⁿ⁻¹ − 1) = aₙ − a₁, logo aₙ é sempre maior que Sₙ₋₁.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-04-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Três termos com soma e produto",
  "dificuldade": 5,
  "raciocinio": "Divida a soma 24 por 3 para achar o termo central (8), use o produto 440 para obter r = 3 e compare 11 com o dobro de 5.",
  "enunciado": "Três equipes registraram atendimentos em progressão aritmética crescente de soma 24 e produto 440. Nessas condições, a razão da sequência é 3 e a maior marca supera o dobro da menor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em três irmãos com idades igualmente espaçadas numa balança. A idade do irmão do meio é sempre a média dos três, então dividir a soma por 3 já revela o número central.\nFórmula: representamos três termos em PA como (x − r), x e (x + r), em que x é o termo do meio e r é a razão. Na soma, − r e + r se anulam; no produto, (x − r) × (x + r) = x² − r².\nPasso 1: achar o termo central pela soma. 3 × x = 24, logo x = 24 ÷ 3 = 8.\nPasso 2: usar o produto para achar r. 8 × (8² − r²) = 440; dividindo por 8, temos 64 − r² = 55; r² = 9, logo r = 3 (PA crescente).\nPasso 3: montar os três números. 8 − 3 = 5, 8 e 8 + 3 = 11.\nConclusão: a razão é 3 e a maior marca (11) supera o dobro da menor (2 × 5 = 10), confirmando a afirmação.\nRegra rápida: em 3 termos de PA, divida a soma por 3 para achar o do meio e use x² − r² no produto.",
  "pegadinha": "Parar no termo central (8) ou achar que “supera o dobro” é exagero sem montar os extremos 5 e 11.",
  "conhecimento": "Três termos em PA podem ser escritos como (x − r, x, x + r), facilitando a resolução conjunta de soma e produto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-04-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Três termos com soma, produto e termo futuro",
  "dificuldade": 5,
  "raciocinio": "Ache a₂ = 10 pela soma, r = 3 pelo produto, recue para a₁ = 7 e só então avance quatro passos até a₅.",
  "enunciado": "Os três primeiros termos de uma progressão aritmética crescente têm soma igual a 30 e produto igual a 910. Nessas condições, o quinto termo dessa progressão é igual a 22.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine três degraus seguidos de uma escada cuja soma das alturas você conhece. A média dá o degrau do meio, mas para calcular degraus futuros é preciso partir do primeiro degrau.\nFórmula: escrevemos os três primeiros termos como (x − r), x e (x + r) e depois usamos aₙ = a₁ + (n − 1) × r para avançar até o 5º termo.\nPasso 1: achar o 2º termo pela soma. 3 × x = 30, logo x = 10.\nPasso 2: usar o produto para achar r. 10 × (10² − r²) = 910; 100 − r² = 91; r² = 9, logo r = 3.\nPasso 3: identificar o 1º termo e calcular o 5º. a₁ = 10 − 3 = 7; a₅ = 7 + 4 × 3 = 7 + 12 = 19.\nConclusão: o 5º termo é 19, e não 22. O erro de 22 ocorre ao tomar o termo do meio (10) como se fosse o 1º (10 + 4 × 3) ou ao multiplicar 3 por 5 passos em vez de 4.\nRegra rápida: o x achado pela soma de três termos é sempre o 2º termo (a₂), nunca o 1º.",
  "pegadinha": "Tratar o termo central (10) como 1º termo ou usar 5 passos a partir de 7 leva exatamente a 22 em vez de 19.",
  "conhecimento": "Na representação simétrica (x − r, x, x + r) dos três primeiros termos, o 1º termo é x − r e o n-ésimo é a₁ + (n − 1) × r.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-05-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Termo geral com razão de sinal duplo",
  "dificuldade": 5,
  "raciocinio": "Note que entre a₂ e a₄ há 2 saltos (expoente par), então q² = 9 admite tanto q = 3 quanto q = −3.",
  "enunciado": "Em uma progressão geométrica de termos reais na qual o segundo termo é 8 e o quarto termo é 72, o quinto termo é necessariamente igual a 216.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa gangorra que inverte de lado a cada passo. Dois saltos multiplicando pelo mesmo número escondem o sinal, porque tanto multiplicar por +3 duas vezes quanto por −3 duas vezes dá 9.\nFórmula: aₙ = aₖ × qⁿ⁻ᵏ, em que aₙ e aₖ são dois termos conhecidos e n − k é o número de passos entre eles. Quando o expoente é par, a raiz aceita valor positivo e negativo.\nPasso 1: achar q² entre o 2º e o 4º termo. q² = 72 ÷ 8 = 9.\nPasso 2: extrair as duas raízes reais possíveis. q = 3 ou q = −3 (o enunciado fala em termos reais, não apenas positivos).\nPasso 3: calcular o 5º termo nos dois casos. Com q = 3, a₅ = 72 × 3 = 216; com q = −3, a₅ = 72 × (−3) = −216.\nConclusão: o 5º termo pode ser 216 ou −216, o que invalida o termo “necessariamente”. O erro nasce ao ignorar a razão negativa numa PG alternada.\nRegra rápida: expoente par em q exige conferir se a PG admite razão negativa.",
  "pegadinha": "Supor que a PG só tem termos positivos e descartar q = −3, que gera a PG real válida (−8/3, 8, −24, 72, −216).",
  "conhecimento": "Quando n − k é par em aₙ = aₖ × qⁿ⁻ᵏ e a PG não restringe o sinal dos termos, existem duas razões reais opostas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-05-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Termo geral a partir de dois termos",
  "dificuldade": 5,
  "raciocinio": "Ache q³ = 324 ÷ 12 = 27 (q = 3), recue para a₁ = 4 e avance dois saltos de a₅ até a₇.",
  "enunciado": "Em uma progressão geométrica de termos positivos cujo segundo termo é 12 e cujo quinto termo é 324, a soma dos dois primeiros termos é 16 e o sétimo termo supera 2.900.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa massa com fermento que multiplica de tamanho sempre pelo mesmo fator a cada hora. Sabendo o fator, você avança multiplicando para achar o futuro ou volta dividindo para achar o início.\nFórmula: aₙ = aₖ × qⁿ⁻ᵏ, em que q é a razão e n − k é a quantidade de saltos entre os termos. Serve para achar q sem precisar conhecer a₁ antes.\nPasso 1: achar a razão entre a₂ e a₅ (3 saltos). q³ = 324 ÷ 12 = 27, logo q = 3 (pois 3³ = 27 e os termos são positivos).\nPasso 2: voltar um salto para achar a₁ e somar com a₂. a₁ = 12 ÷ 3 = 4; soma = 4 + 12 = 16.\nPasso 3: avançar dois saltos a partir de a₅ para achar a₇. a₇ = 324 × 3² = 324 × 9 = 2.916.\nConclusão: a soma dos dois primeiros termos é 16 e o 7º termo (2.916) supera 2.900, confirmando a afirmação.\nRegra rápida: na PG, avance multiplicando por q e recue dividindo por q, contando só os saltos entre posições.",
  "pegadinha": "Tomar o 12 como 1º termo (dando soma 48) ou parar no 6º termo (972) faz julgar o item errado.",
  "conhecimento": "Em uma PG, aₙ = aₖ × qⁿ⁻ᵏ permite encontrar q entre quaisquer dois termos e caminhar nos dois sentidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-06-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Condição de PG e soma dos termos",
  "dificuldade": 5,
  "raciocinio": "Aplique b² = a × c para achar x = 3, monte 2, 6, 18, multiplique pela razão 3 para obter a₄ = 54 e some os quatro termos.",
  "enunciado": "Se os números reais x − 1, x + 3 e x + 15 formam, nessa ordem, uma progressão geométrica, então o quarto termo dessa sequência é 54 e a soma dos quatro primeiros termos é 80.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense no zoom de uma foto no celular que multiplica o tamanho pelo mesmo fator a cada toque. Em três tamanhos seguidos, o do meio ao quadrado sempre iguala o primeiro multiplicado pelo terceiro.\nFórmula: em uma PG de três termos a, b e c, vale b² = a × c. Ela transforma a proporção b ÷ a = c ÷ b numa equação simples para descobrir x.\nPasso 1: aplicar a condição da PG. (x + 3)² = (x − 1) × (x + 15), que dá x² + 6x + 9 = x² + 14x − 15.\nPasso 2: cancelar x² e isolar x. 9 + 15 = 14x − 6x; 24 = 8x, logo x = 3.\nPasso 3: substituir x = 3 para montar a PG. a₁ = 2, a₂ = 6 e a₃ = 18, logo a razão é q = 6 ÷ 2 = 3.\nPasso 4: calcular o 4º termo e a soma dos quatro. a₄ = 18 × 3 = 54; S₄ = 2 + 6 + 18 + 54 = 80.\nConclusão: o 4º termo é 54 e a soma dos quatro primeiros termos é 80, confirmando a afirmação.\nRegra rápida: em três termos de PG, monte b² = a × c e multiplique pela razão, nunca pelas diferenças.",
  "pegadinha": "Errar o sinal ao expandir (x − 1)(x + 15) ou continuar a sequência somando a última diferença (18 + 12 = 30).",
  "conhecimento": "Três termos consecutivos a, b, c formam PG quando b² = a × c, mantendo razão constante por multiplicação.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-14-06-2",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Condição de PG com duas soluções",
  "dificuldade": 5,
  "raciocinio": "Resolva a equação do 2º grau gerada por b² = a × c para verificar se existe uma segunda raiz real válida.",
  "enunciado": "Para que os números reais x + 2, x + 4 e 2x + 5 formem, nessa ordem, uma progressão geométrica, existe apenas um valor real possível para x, o qual gera uma sequência crescente de razão 1,5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine um pêndulo que pode tanto aumentar de tamanho para o mesmo lado quanto inverter o lado a cada batida. Quando a condição vira equação do 2º grau, dois valores diferentes podem funcionar.\nFórmula: numa PG de termos a, b e c, vale b² = a × c; para ax² + bx + c = 0, usamos Δ = b² − 4ac e x = (−b ± √Δ) ÷ (2a). Isso evita perder soluções negativas.\nPasso 1: aplicar b² = a × c. (x + 4)² = (x + 2) × (2x + 5), logo x² + 8x + 16 = 2x² + 9x + 10.\nPasso 2: passar tudo para um lado. x² + x − 6 = 0.\nPasso 3: resolver a equação do 2º grau. Δ = 1² − 4 × 1 × (−6) = 25; x = (−1 ± 5) ÷ 2, dando x = 2 ou x = −3.\nPasso 4: testar os dois valores. x = 2 gera (4, 6, 9), com q = 1,5; x = −3 gera (−1, 1, −1), PG válida com q = −1.\nConclusão: existem dois valores reais para x, e não apenas um. O erro ocorre ao testar só números positivos por tentativa e parar em x = 2.\nRegra rápida: se x² não se cancelar na condição de PG, resolva a equação completa para não perder a segunda raiz.",
  "pegadinha": "Achar x = 2 por tentativa, confirmar que (4, 6, 9) é PG crescente de razão 1,5 e esquecer a raiz negativa x = −3.",
  "conhecimento": "Quando a condição b² = a × c produz equação do 2º grau, todas as raízes que geram termos não nulos de razão constante são válidas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q11-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão aritmética",
  "subassunto": "Soma de naturais consecutivos até esgotar estoque",
  "dificuldade": 5,
  "raciocinio": "Ache o maior n cuja soma n × (n + 1) ÷ 2 não passa de 100 (n = 13 dá 91) e jogue a sobra (9) para o 14º dia.",
  "enunciado": "Um posto iniciou o mês com 100 lacres, usando 1 no 1º dia e sempre um a mais a cada dia seguinte, até consumir todos os restantes quando não houve o suficiente para manter o padrão. Nessas condições, o estoque acabou no 14º dia, com o uso de exatamente 9 lacres.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine montar uma pirâmide de tijolos colocando 1 na primeira fileira, 2 na segunda, 3 na terceira e assim por diante. Você completa fileiras inteiras até faltar tijolo, e na última fileira usa o que sobrou.\nFórmula: Sₙ = n × (n + 1) ÷ 2, em que n é o número de dias completos seguindo o padrão 1, 2, 3... Ela soma rapidamente todos os inteiros de 1 até n.\nPasso 1: testar quantos dias completos cabem em 100 lacres. Para n = 13: S₁₃ = 13 × 14 ÷ 2 = 91 lacres.\nPasso 2: verificar o dia seguinte. Para n = 14: S₁₄ = 14 × 15 ÷ 2 = 105 lacres, que passa do estoque de 100.\nPasso 3: achar a sobra usada no 14º dia. 100 − 91 = 9 lacres (precisaria de 14, mas só restam 9).\nConclusão: o estoque terminou no 14º dia com o uso exato de 9 lacres, confirmando a afirmação.\nRegra rápida: ache o maior n com n × (n + 1) ÷ 2 abaixo do estoque; o resto vai inteiro para o dia n + 1.",
  "pegadinha": "Subtrair 105 − 100 = 5 em vez de 100 − 91 = 9, ou confundir o 13º dia completo com o dia em que o estoque acaba.",
  "conhecimento": "A soma dos n primeiros números naturais é n × (n + 1) ÷ 2; o que falta para completar o dia seguinte é usado integralmente nele.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q14-1",
  "materia": "rlm",
  "aula": "rlm-14",
  "topico": "Progressão geométrica",
  "subassunto": "Redução pela metade e retorno dobrando",
  "dificuldade": 5,
  "raciocinio": "Conte as retiradas de segunda a sábado incluindo os dois dias (6 cortes) e volte multiplicando 5 por 2⁶ = 64.",
  "enunciado": "Em uma campanha rodoviária, uma equipe distribuiu, na segunda-feira, metade dos folhetos de um lote e, a cada dia seguinte, metade do restante do dia anterior. Se no sábado, após a distribuição do dia, restaram exatamente 5 folhetos, então o lote inicial tinha menos de 300 unidades.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense num bolo cortado sempre ao meio todo dia. Para descobrir o tamanho do bolo inteiro a partir da última fatia, você faz o filme ao contrário, dobrando o pedaço uma vez para cada corte feito.\nFórmula: V₀ = Vₙ × 2ⁿ, em que V₀ é o lote inicial, Vₙ = 5 é o que sobrou no fim e n é o total de dias com corte pela metade. Serve porque o inverso de dividir por 2 é multiplicar por 2.\nPasso 1: contar todos os dias de distribuição, incluindo os extremos. Segunda, terça, quarta, quinta, sexta e sábado somam n = 6 dias.\nPasso 2: calcular 2⁶. 2⁶ = 64.\nPasso 3: voltar dobrando seis vezes. V₀ = 5 × 64 = 320 folhetos (5 → 10 → 20 → 40 → 80 → 160 → 320).\nConclusão: o lote inicial tinha 320 folhetos, mais que 300, contrariando a afirmação. O erro vem de contar só 5 retiradas de segunda a sábado (5 × 2⁵ = 160).\nRegra rápida: em dias consecutivos com retirada no primeiro e no último dia, conte ambos no expoente.",
  "pegadinha": "Contar 5 intervalos entre segunda e sábado em vez de 6 distribuições, chegando a 160 unidades (menos de 300).",
  "conhecimento": "Reduzir à metade por n etapas consecutivas equivale a dividir por 2ⁿ; o valor inicial é obtido multiplicando o resto por 2ⁿ.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-01-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos",
  "subassunto": "Complemento e suplemento",
  "dificuldade": 5,
  "raciocinio": "Montar a equação com 180 − x e 90 − x, achar x e calcular o suplemento pedido no final.",
  "enunciado": "Considere um ângulo agudo cujo suplemento supera em 30° o quádruplo do seu complemento. Nessa situação, o suplemento desse ângulo mede exatamente 110°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine abrir uma porta — 90° forma um canto reto e 180° deixa a porta encostada na parede oposta; o que falta para completar cada abertura é o complemento ou o suplemento.\nFórmula: complemento = 90° − x e suplemento = 180° − x, onde x é o ângulo em graus. Ela serve para transformar frases com “complemento” e “suplemento” em uma conta direta.\nPasso 1: montar a equação com o excesso de 30°. 180 − x = 4 × (90 − x) + 30.\nPasso 2: multiplicar o 4 pelos dois termos dos parênteses e somar 30. 180 − x = 360 − 4x + 30, logo 180 − x = 390 − 4x.\nPasso 3: juntar x de um lado e números do outro. 4x − x = 390 − 180, dando 3x = 210 e x = 210 ÷ 3 = 70°.\nPasso 4: calcular o suplemento pedido no final. 180° − 70° = 110°.\nConclusão: o suplemento mede exatamente 110°, confirmando a afirmação; quem para em x = 70° sem reler o pedido acha que a frase errou.\nRegra rápida: ache x primeiro e, antes de marcar, confira se a frase pede x, 90° − x ou 180° − x.",
  "pegadinha": "Achar x = 70° e marcar errado por esquecer que o item afirmou o valor do suplemento, e não do ângulo.",
  "conhecimento": "O complemento de x é 90° − x e o suplemento de x é 180° − x.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-02-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Polígonos",
  "subassunto": "Diagonais e soma dos ângulos internos",
  "dificuldade": 5,
  "raciocinio": "Descobrir o número de lados n pela fórmula das diagonais e aplicar (n − 2) × 180°.",
  "enunciado": "Um polígono convexo possui exatamente 27 diagonais distintas. Com base nessa informação, a soma das medidas dos seus ângulos internos equivale a 1.080°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em uma cerca fechada com vários postes; as diagonais são barbantes ligando postes que não são vizinhos, e dividir o terreno em triângulos a partir de um canto revela a soma dos ângulos.\nFórmula: d = n × (n − 3) ÷ 2 para diagonais e S = (n − 2) × 180° para a soma interna, com n sendo o número de lados. Usamos a primeira para achar n e a segunda para somar os ângulos.\nPasso 1: substituir d = 27 na fórmula das diagonais. n × (n − 3) ÷ 2 = 27, logo n × (n − 3) = 54.\nPasso 2: testar o número inteiro que multiplicado por ele menos 3 dá 54. Como 9 × 6 = 54, o polígono tem n = 9 lados.\nPasso 3: calcular a soma dos ângulos internos com n − 2. S = (9 − 2) × 180° = 7 × 180° = 1.260°.\nConclusão: a soma real é 1.260°, não 1.080°; o número 1.080° surge quando se confunde o n − 2 da soma com o n − 3 das diagonais (6 × 180° = 1.080°).\nRegra rápida: diagonais usam n − 3 porque excluem o próprio vértice e dois vizinhos; soma de ângulos usa n − 2.",
  "pegadinha": "Trocar (n − 2) × 180° por (n − 3) × 180° após achar n = 9, chegando a 1.080°.",
  "conhecimento": "Em polígono convexo de n lados, d = n × (n − 3) ÷ 2 e a soma interna é (n − 2) × 180°.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-02-2",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Polígonos",
  "subassunto": "Polígono regular e diagonais",
  "dificuldade": 5,
  "raciocinio": "Achar o ângulo externo (180° − 150°), descobrir n dividindo 360° por ele e calcular as diagonais.",
  "enunciado": "Se cada ângulo interno de um polígono regular convexo mede 150°, então esse polígono possui mais de 50 diagonais.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: ao caminhar dando a volta completa por fora de uma praça cercada, todas as curvas feitas nas esquinas sempre somam uma volta inteira de 360°, o que revela quantos lados a praça tem.\nFórmula: ângulo externo = 180° − interno, n = 360° ÷ externo e d = n × (n − 3) ÷ 2, com n sendo o total de lados. O ângulo externo evita equações longas para achar n.\nPasso 1: achar o ângulo externo. 180° − 150° = 30°.\nPasso 2: descobrir quantos lados o polígono regular tem. n = 360° ÷ 30° = 12 lados.\nPasso 3: calcular o número de diagonais. d = 12 × (12 − 3) ÷ 2 = 12 × 9 ÷ 2 = 108 ÷ 2 = 54 diagonais.\nConclusão: o polígono tem 54 diagonais, valor realmente maior que 50; quem estima no olhômetro acha que 12 lados geram poucas diagonais e erra.\nRegra rápida: em polígono regular, ache primeiro o ângulo externo (180° − interno) e divida 360° por ele para descobrir n.",
  "pegadinha": "Subestimar a quantidade de diagonais de um dodecágono ou travar tentando resolver a fórmula do ângulo interno.",
  "conhecimento": "Em todo polígono convexo, a soma dos ângulos externos é 360°; no regular, n = 360° ÷ ângulo externo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-03-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulos",
  "subassunto": "Semelhança e conversão de unidades",
  "dificuldade": 5,
  "raciocinio": "Converter 75 cm para 0,75 m antes de aplicar a proporção de semelhança entre alturas e sombras.",
  "enunciado": "No mesmo instante, um cone de sinalização de 75 cm de altura projeta sombra de 1,2 m em um pátio plano, enquanto uma torre de comunicação próxima projeta sombra de 19,2 m. Nessa condição, a altura da torre é superior a 11,5 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: quando o sol ilumina dois objetos ao mesmo tempo, funciona como ampliar uma foto sem esticar demais para um lado só — se a sombra ficou 16 vezes maior, a altura também é 16 vezes maior.\nFórmula: altura₁ ÷ sombra₁ = altura₂ ÷ sombra₂, todas na mesma unidade (metros). Ela vale porque os raios solares paralelos formam triângulos semelhantes.\nPasso 1: passar a altura do cone para metros, dividindo por 100. 75 ÷ 100 = 0,75 m.\nPasso 2: descobrir quantas vezes a sombra da torre é maior que a do cone. 19,2 ÷ 1,2 = 16 vezes.\nPasso 3: multiplicar a altura do cone por esse fator. 0,75 × 16 = 12 m.\nConclusão: a torre mede 12 m, valor superior a 11,5 m; quem esquece de converter 75 cm ou tenta somar a diferença entre altura e sombra chega a um número sem sentido.\nRegra rápida: em sombras no mesmo instante, iguale as unidades e multiplique a altura pelo fator de crescimento da sombra.",
  "pegadinha": "Misturar centímetros com metros na proporção ou desconfiar do limite próximo de 11,5 m sem fazer a conta exata.",
  "conhecimento": "Triângulos semelhantes mantêm razão constante entre lados correspondentes na mesma unidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-04-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Quadriláteros",
  "subassunto": "Perímetro, Pitágoras e área do losango",
  "dificuldade": 5,
  "raciocinio": "Achar o lado (52 ÷ 4), aplicar Pitágoras com as metades das diagonais e dobrar o resultado antes da área.",
  "enunciado": "Um canteiro em formato de losango tem 52 m de perímetro e uma de suas diagonais mede 24 m. Nessas condições, a área desse canteiro equivale a 60 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma pipa feita com duas varetas cruzadas em ângulo reto bem no centro — o cruzamento divide a pipa em quatro triângulos retângulos iguais, onde cada lado da borda é a hipotenusa.\nFórmula: L² = (D ÷ 2)² + (d ÷ 2)² e A = D × d ÷ 2, sendo L o lado e D e d as diagonais inteiras, em metros. Pitágoras acha a metade da segunda diagonal e a outra fórmula dá a área.\nPasso 1: achar o lado dividindo o perímetro por 4. 52 ÷ 4 = 13 m.\nPasso 2: tomar metade da diagonal conhecida. 24 ÷ 2 = 12 m.\nPasso 3: aplicar Pitágoras para achar a metade m da outra diagonal. 13² = 12² + m², logo 169 = 144 + m², m² = 25 e m = 5 m.\nPasso 4: dobrar m para obter a diagonal inteira e calcular a área. d = 2 × 5 = 10 m; A = 24 × 10 ÷ 2 = 120 m².\nConclusão: a área real é 120 m², não 60 m²; o erro de 60 m² ocorre ao jogar a metade (5 m) direto na fórmula (24 × 5 ÷ 2 = 60).\nRegra rápida: no losango, Pitágoras usa meias diagonais, mas a fórmula da área exige as diagonais inteiras.",
  "pegadinha": "Usar a meia diagonal (5 m) encontrada por Pitágoras como se fosse a diagonal inteira na fórmula da área.",
  "conhecimento": "No losango, os 4 lados são iguais e as diagonais são perpendiculares e se cortam ao meio.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-05-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Inscrição e circunscrição",
  "subassunto": "Quadrado inscrito na circunferência",
  "dificuldade": 5,
  "raciocinio": "Extrair r² = 50 da área do círculo e aplicar área do quadrado inscrito = 2 × r².",
  "enunciado": "Um quadrado está inscrito em uma circunferência cuja área é igual a 50π cm². Nessas condições, a área desse quadrado equivale exatamente a 100 cm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: encaixe uma bandeja quadrada dentro de uma mesa redonda até os quatro cantos encostarem na borda — a linha de um canto oposto ao outro da bandeja tem exatamente o tamanho do diâmetro da mesa.\nFórmula: área do círculo = π × r² e área do quadrado = d² ÷ 2, sendo r o raio e d a diagonal, em cm. Como d = 2r, a área do quadrado inscrito vira (2r)² ÷ 2 = 2 × r².\nPasso 1: igualar a área do círculo a 50π para achar r². π × r² = 50π, cortando π sobra r² = 50 cm².\nPasso 2: usar r² = 50 direto na expressão da área do quadrado, sem precisar tirar raiz. Área = 2 × r² = 2 × 50 = 100 cm².\nConclusão: a área do quadrado mede exatamente 100 cm², confirmando o item; quem confunde o quadrado inscrito com o circunscrito faz 4 × r² = 200 cm² e julga errado.\nRegra rápida: quadrado inscrito no círculo tem diagonal igual ao diâmetro (2r) e área sempre igual a 2 × r².",
  "pegadinha": "Travar porque √50 não é inteiro ou usar o diâmetro como lado (quadrado circunscrito), achando 200 cm².",
  "conhecimento": "No quadrado inscrito em circunferência de raio r, a diagonal mede 2r e a área vale 2 × r².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-05-2",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Inscrição e circunscrição",
  "subassunto": "Relação entre quadrado circunscrito e inscrito",
  "dificuldade": 5,
  "raciocinio": "Comparar as duas áreas em função do raio r: circunscrito vale 4 × r² e inscrito vale 2 × r².",
  "enunciado": "Para qualquer circunferência de raio positivo, a área do quadrado a ela circunscrito corresponde ao quádruplo da área do quadrado nela inscrito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: compare uma caixa quadrada que abraça um bolo redondo por fora com um guardanapo quadrado encaixado por dentro — os quatro cantos que sobram fora do guardanapo têm juntos a mesma área que ele.\nFórmula: quadrado circunscrito tem lado L = 2r (área = 4 × r²) e quadrado inscrito tem diagonal d = 2r (área = d² ÷ 2 = 2 × r²), onde r é o raio.\nPasso 1: testar com um raio simples, como r = 1 m. O diâmetro vale 2 × 1 = 2 m.\nPasso 2: calcular a área do quadrado circunscrito (por fora). Lado = 2 m, logo área = 2² = 4 m².\nPasso 3: calcular a área do quadrado inscrito (por dentro). Diagonal = 2 m, logo área = 2² ÷ 2 = 4 ÷ 2 = 2 m².\nPasso 4: dividir uma área pela outra. 4 ÷ 2 = 2 (o dobro).\nConclusão: a área do circunscrito é o dobro, e não o quádruplo; o erro vem de imaginar que o lado dobra, quando o lado externo é apenas √2 vezes o interno.\nRegra rápida: no mesmo círculo, o quadrado circunscrito tem exatamente o dobro da área do quadrado inscrito.",
  "pegadinha": "Supor que o lado do quadrado circunscrito é o dobro do inscrito e concluir que a área quadruplica.",
  "conhecimento": "Em um círculo de raio r, o quadrado circunscrito tem área 4 × r² e o inscrito tem área 2 × r².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-15-06-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Círculo",
  "subassunto": "Coroa circular",
  "dificuldade": 5,
  "raciocinio": "Dividir o diâmetro por 2 para achar r = 8 m, somar a largura para achar R = 12 m e aplicar π × (R² − r²).",
  "enunciado": "Uma rotatória rodoviária tem canteiro central circular de 16 m de diâmetro, cercado por uma pista pavimentada em formato de coroa circular com 4 m de largura constante. Considerando π = 3,14, a área pavimentada dessa pista é inferior a 240 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em cortar um furo redondo no meio de uma pizza para fazer uma rosquinha — a massa que sobra é a área do disco grande menos a área do furo, nunca uma pizza feita só com a largura da borda.\nFórmula: A = π × (R² − r²), com R sendo o raio externo e r o raio interno, em metros. Subtraímos a área do círculo menor da área do maior.\nPasso 1: achar o raio interno dividindo o diâmetro por 2. r = 16 ÷ 2 = 8 m.\nPasso 2: somar a largura da pista ao raio interno para achar o raio externo. R = 8 + 4 = 12 m.\nPasso 3: elevar cada raio ao quadrado e subtrair. 12² − 8² = 144 − 64 = 80 m².\nPasso 4: multiplicar por π = 3,14. 3,14 × 80 = 251,2 m².\nConclusão: a pista mede 251,2 m², superando 240 m²; valores menores saem ao fazer π × (12 − 8)² = 50,24 m² ou ao dividir a largura por 2 por engano.\nRegra rápida: na coroa circular, eleve cada raio ao quadrado antes de subtrair — nunca faça (R − r)².",
  "pegadinha": "Subtrair os raios antes de elevar ao quadrado ou usar π = 3 na estimativa (3 × 80 = 240), errando a comparação.",
  "conhecimento": "A área da coroa circular é π × (R² − r²), onde R = r + largura.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-02-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulos",
  "subassunto": "Desigualdade triangular e classificação",
  "dificuldade": 5,
  "raciocinio": "Aplicar |a − b| < c < a + b para contar os inteiros e retirar 9 e 15 pela exigência de triângulo escaleno.",
  "enunciado": "Um triângulo escaleno tem lados cujas medidas, em centímetros, são todas números inteiros, sendo dois deles iguais a 9 cm e 15 cm. Nessas condições, existem exatamente 15 valores possíveis para a medida do terceiro lado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: tente fechar um triângulo usando três réguas — se a régua maior for igual ou maior que as outras duas encostadas ponta com ponta, ela fica reta e não forma ponta nenhuma.\nFórmula: diferença < c < soma, ou seja, |a − b| < c < a + b, com os lados em cm. Além disso, em um triângulo escaleno, os três lados precisam ter medidas diferentes.\nPasso 1: achar o limite mínimo e o máximo para o terceiro lado c. 15 − 9 = 6 e 15 + 9 = 24, logo 6 < c < 24.\nPasso 2: contar os números inteiros entre 6 e 24, sem incluir 6 nem 24 (vão de 7 até 23). 23 − 7 + 1 = 17 valores.\nPasso 3: retirar os valores repetidos 9 e 15 porque o triângulo é escaleno. 17 − 2 = 15 valores.\nConclusão: restam exatamente 15 valores possíveis, confirmando a afirmação; quem esquece a palavra “escaleno” encontra 17 e marca errado.\nRegra rápida: na desigualdade triangular, os extremos não entram, e “escaleno” proíbe repetir qualquer lado já dado.",
  "pegadinha": "Contar os 17 inteiros entre 6 e 24 e esquecer de excluir 9 e 15 porque o triângulo é escaleno.",
  "conhecimento": "Na desigualdade triangular vale |a − b| < c < a + b, e no triângulo escaleno os três lados são distintos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-03-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Quadriláteros",
  "subassunto": "Pitágoras e área do retângulo",
  "dificuldade": 5,
  "raciocinio": "Usar Pitágoras para achar o outro lado do retângulo antes de calcular metade da área.",
  "enunciado": "Um pátio retangular de pesagem possui 34 m de diagonal e 16 m de largura. Se exatamente metade da área total desse pátio for destinada a veículos retidos, a área reservada corresponderá a 272 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: ao atravessar um quintal retangular cortando caminho pela diagonal, essa linha inclinada é sempre mais comprida do que os muros laterais e serve apenas para descobrir o lado que falta, não para multiplicar na área.\nFórmula: d² = a² + b² (Pitágoras) e A = a × b, onde d é a diagonal e a e b são os lados, em metros. A diagonal divide o retângulo em dois triângulos retângulos.\nPasso 1: usar Pitágoras para achar o comprimento b. 34² = 16² + b², logo 1.156 = 256 + b².\nPasso 2: subtrair e tirar a raiz quadrada. b² = 1.156 − 256 = 900, então b = √900 = 30 m.\nPasso 3: calcular a área total do pátio e dividir por 2. A = 16 × 30 = 480 m²; metade = 480 ÷ 2 = 240 m².\nConclusão: a área reservada mede 240 m², não 272 m²; o erro de 272 m² aparece ao multiplicar a diagonal pela largura e dividir por 2 (34 × 16 ÷ 2 = 272).\nRegra rápida: a diagonal do retângulo é hipotenusa — ache o outro lado por Pitágoras antes de calcular a área.",
  "pegadinha": "Multiplicar a diagonal pela largura e dividir por 2 (34 × 16 ÷ 2 = 272), tratando a diagonal como lado.",
  "conhecimento": "A diagonal do retângulo é a hipotenusa de um triângulo retângulo formado pelos dois lados perpendiculares.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-04-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulos",
  "subassunto": "Ângulos do triângulo isósceles (ângulo agudo)",
  "dificuldade": 5,
  "raciocinio": "Testar o ângulo de 50° nas duas posições possíveis (base e vértice) para checar se há resposta única.",
  "enunciado": "Se um triângulo isósceles possui um ângulo interno de 50°, então a medida do maior ângulo interno desse triângulo é necessariamente igual a 80°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um cabide simétrico com dois braços iguais — quando informam só um ângulo de 50° sem dizer onde ele fica, ele pode estar tanto no bico de cima quanto em um dos dois cantos iguais da base.\nFórmula: soma dos ângulos internos = 180° e, no triângulo isósceles, dois ângulos têm medidas iguais. Testamos as duas posições possíveis para 50°.\nPasso 1: testar 50° como ângulo da base (repetido duas vezes). 180° − (50° + 50°) = 80°; os ângulos são 50°, 50° e 80° (maior = 80°).\nPasso 2: testar 50° como ângulo do vértice (único). Sobram 180° − 50° = 130° para dois cantos iguais: 130° ÷ 2 = 65°; os ângulos são 50°, 65° e 65° (maior = 65°).\nConclusão: o maior ângulo pode ser 80° ou 65°, então não é necessariamente 80°; o erro vem de testar só o caso em que 50° está na base.\nRegra rápida: em triângulo isósceles com ângulo agudo dado sem posição, sempre há duas configurações possíveis.",
  "pegadinha": "Assumir que 50° está na base e esquecer o caso em que 50° fica no vértice (gerando 50°, 65° e 65°).",
  "conhecimento": "Em um triângulo isósceles, um ângulo agudo dado sem posição pode ser tanto da base quanto do vértice.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-04-2",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Triângulos",
  "subassunto": "Ângulos do triângulo isósceles (ângulo obtuso)",
  "dificuldade": 5,
  "raciocinio": "Verificar que dois ângulos de 104° superam 180°, obrigando 104° a ficar no vértice único.",
  "enunciado": "Em um triângulo isósceles que apresenta um ângulo interno de 104°, os outros dois ângulos internos medem, necessariamente, 38° cada um.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine dividir R$ 180 entre três pessoas em que duas recebem partes iguais — se uma delas já pegou R$ 104, nenhuma outra pode pegar R$ 104 também, pois o total passaria de R$ 180.\nFórmula: soma dos ângulos internos = 180°, com dois ângulos iguais no triângulo isósceles. Como 104° é maior que 90°, ele só pode ocupar a posição única do vértice.\nPasso 1: testar se 104° poderia repetir na base. 104° + 104° = 208°, que já supera 180° (impossível).\nPasso 2: subtrair 104° de 180° para ver o que sobra para os dois ângulos iguais da base. 180° − 104° = 76°.\nPasso 3: dividir o restante por 2. 76° ÷ 2 = 38° para cada ângulo da base.\nConclusão: só existe uma configuração possível (104°, 38° e 38°), validando a palavra “necessariamente”; quem acha que todo isósceles tem dois casos marca errado.\nRegra rápida: se o ângulo dado no triângulo isósceles for de 90° ou mais, ele é obrigatoriamente o ângulo único do vértice.",
  "pegadinha": "Desconfiar da palavra “necessariamente” achando que há dois casos, sem notar que 104° não pode repetir.",
  "conhecimento": "Um triângulo não pode ter dois ângulos maiores ou iguais a 90°, pois a soma interna é 180°.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-05-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Círculo",
  "subassunto": "Área e comprimento da circunferência",
  "dificuldade": 5,
  "raciocinio": "Dividir a área por π, tirar a raiz para obter o raio e aplicar C = 2 × π × r.",
  "enunciado": "Um piso circular de inspeção apresenta área igual a 200,96 m². Adotando π = 3,14, o comprimento da circunferência que delimita esse piso equivale a 25,12 m.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em cercar uma piscina redonda sabendo quantos metros quadrados de piso cobrem o fundo — primeiro descobrimos a distância do centro até a borda e só depois medimos o tamanho da cerca em volta.\nFórmula: A = π × r² (área em m²) e C = 2 × π × r (contorno em m), onde r é o raio. O raio liga as duas fórmulas.\nPasso 1: dividir a área por π para achar r². r² = 200,96 ÷ 3,14 = 64.\nPasso 2: tirar a raiz quadrada para obter o raio. r = √64 = 8 m.\nPasso 3: calcular o comprimento do contorno. C = 2 × 3,14 × 8 = 6,28 × 8 = 50,24 m.\nConclusão: o contorno mede 50,24 m, e não 25,12 m; o valor 25,12 m surge ao fazer π × r (3,14 × 8 = 25,12), esquecendo o fator 2 na fórmula da circunferência.\nRegra rápida: contorno do círculo usa o diâmetro inteiro (2 × π × r), enquanto a área usa o raio ao quadrado (π × r²).",
  "pegadinha": "Calcular π × r (25,12 m) em vez de 2 × π × r (50,24 m) após encontrar corretamente o raio de 8 m.",
  "conhecimento": "No círculo de raio r, a área é π × r² e o comprimento da circunferência é 2 × π × r.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-06-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Círculo",
  "subassunto": "Ângulo inscrito e arco suplementar",
  "dificuldade": 5,
  "raciocinio": "Calcular o arco maior (360° − 116° = 244°) e dividir por 2, pois o vértice está no arco menor.",
  "enunciado": "Em uma circunferência, dois pontos distintos A e B definem um arco menor de medida angular igual a 116°. Nessas condições, qualquer ângulo inscrito com vértice no arco menor AB, que enxergue o arco maior AB, mede 122°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine olhar para um palco redondo a partir de um assento encostado na parede de trás — como o observador está na borda, a abertura do seu olhar vale sempre metade do arco que fica à sua frente.\nFórmula: arco maior = 360° − arco menor e ângulo inscrito = arco enxergado ÷ 2, tudo em graus. Ela mostra que o ângulo depende só do arco à frente, não da posição exata do vértice.\nPasso 1: achar a medida do arco maior AB, completando a volta de 360°. 360° − 116° = 244°.\nPasso 2: dividir o arco enxergado por 2 para achar o ângulo inscrito. 244° ÷ 2 = 122°.\nConclusão: qualquer ponto no arco menor enxerga o arco maior de 244° sob um ângulo de 122°, confirmando a afirmação; quem divide 116° por 2 (achando 58°) calcula o ângulo que olha para o arco errado.\nRegra rápida: no ângulo inscrito, confira sempre qual dos dois arcos (menor ou maior) está à frente do vértice antes de dividir por 2.",
  "pegadinha": "Dividir 116° por 2 (achando 58°) sem perceber que o vértice no arco menor enxerga o arco maior de 244°.",
  "conhecimento": "O ângulo inscrito mede metade do arco que enxerga, e os arcos menor e maior somam 360°.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-07-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Quadriláteros",
  "subassunto": "Perímetro, Pitágoras e área do trapézio isósceles",
  "dificuldade": 5,
  "raciocinio": "Achar o lado inclinado pelo perímetro, calcular a altura por Pitágoras com (B − b) ÷ 2 e aplicar a área.",
  "enunciado": "Um terreno em forma de trapézio isósceles tem 70 m de perímetro e bases medindo 26 m e 10 m. Nessas condições, a área desse terreno equivale a 306 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense na lateral de uma tenda simétrica — a altura real é o poste fincado em pé do chão ao teto, nunca o comprimento da lona inclinada na lateral.\nFórmula: A = (B + b) × h ÷ 2 e L² = p² + h², com bases B e b, lado inclinado L, sobra lateral p = (B − b) ÷ 2 e altura h, em metros.\nPasso 1: achar cada lado inclinado pelo perímetro. 70 − (26 + 10) = 34 m; cada lado mede 34 ÷ 2 = 17 m.\nPasso 2: dividir a diferença das bases ao meio para achar a sobra lateral. p = (26 − 10) ÷ 2 = 16 ÷ 2 = 8 m.\nPasso 3: usar Pitágoras para descobrir a altura. 17² = 8² + h², logo 289 = 64 + h², h² = 225 e h = 15 m.\nPasso 4: calcular a área do trapézio. A = (26 + 10) × 15 ÷ 2 = 36 × 15 ÷ 2 = 270 m².\nConclusão: a área correta é 270 m², não 306 m²; o erro de 306 m² sai ao usar o lado inclinado (17 m) como altura: 36 × 17 ÷ 2 = 306.\nRegra rápida: no trapézio isósceles, nunca use o lado inclinado como altura — ache h com Pitágoras usando metade da diferença das bases.",
  "pegadinha": "Usar o lado inclinado de 17 m diretamente como altura na fórmula da área, chegando a 306 m².",
  "conhecimento": "No trapézio isósceles, a projeção lateral mede (B − b) ÷ 2 e forma triângulo retângulo com a altura e o lado inclinado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-08-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Ângulos",
  "subassunto": "Retas paralelas e ângulos colaterais externos",
  "dificuldade": 5,
  "raciocinio": "Somar as expressões dos colaterais externos igualando a 180°, achar x = 25° e substituir em 4x − 15°.",
  "enunciado": "Duas retas paralelas são cortadas por uma transversal, formando dois ângulos colaterais externos cujas medidas são expressas por 4x − 15° e 2x + 45°. Nessa situação, o ângulo expresso por 4x − 15° mede 105°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma avenida cruzando duas ruas paralelas — dois ângulos do mesmo lado da avenida, pelo lado de fora das ruas, completam juntos uma linha reta de 180°, como duas fatias formando meia pizza.\nFórmula: ângulo₁ + ângulo₂ = 180° para colaterais (mesmo lado da transversal), em graus. Só ângulos alternos ou correspondentes são iguais entre si.\nPasso 1: somar as duas expressões e igualar a 180°. (4x − 15) + (2x + 45) = 180, logo 6x + 30 = 180.\nPasso 2: isolar x. 6x = 180 − 30 = 150, dando x = 150 ÷ 6 = 25°.\nPasso 3: substituir x = 25° na expressão pedida. 4 × 25° − 15° = 100° − 15° = 85°.\nConclusão: o ângulo mede 85°, e não 105°; o valor 105° aparece quando se igualam as expressões (4x − 15 = 2x + 45, dando x = 30°), aplicando a regra dos alternos no lugar dos colaterais.\nRegra rápida: alternos e correspondentes são iguais; colaterais (internos ou externos) somam sempre 180°.",
  "pegadinha": "Igualar as duas expressões como se fossem ângulos alternos externos, achando x = 30° e ângulo de 105°.",
  "conhecimento": "Ângulos colaterais externos em retas paralelas cortadas por transversal são suplementares (somam 180°).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-09-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Áreas",
  "subassunto": "Variação percentual de dimensões e área",
  "dificuldade": 5,
  "raciocinio": "Multiplicar os fatores percentuais das duas dimensões (1,25 × 0,80 = 1,00) em vez de subtrair 25% − 20%.",
  "enunciado": "Ao ampliar em 25% o comprimento de um pátio retangular e reduzir em 20% a sua largura, a área total desse pátio permanece exatamente inalterada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: estique uma massa de pão num sentido e encolha no outro — aumentar 25% e depois tirar 20% não deixa 5% de sobra, porque os 20% são descontados sobre o tamanho já maior.\nFórmula: fator da nova área = fator do comprimento × fator da largura, usando números decimais (1 + aumento e 1 − desconto). Na área, as mudanças percentuais sempre se multiplicam.\nPasso 1: escrever os fatores de cada lado. Aumento de 25% dá 1 + 0,25 = 1,25; redução de 20% dá 1 − 0,20 = 0,80.\nPasso 2: multiplicar os dois fatores. 1,25 × 0,80 = 1,00.\nPasso 3: conferir com um exemplo de 10 m por 10 m (100 m²). Os novos lados ficam 12,5 m e 8 m, com área 12,5 × 8 = 100 m².\nConclusão: o fator 1,00 significa 0% de mudança, confirmando que a área fica intacta; quem apenas subtrai 25% − 20% acha sobra de 5% e marca errado.\nRegra rápida: em variação de área, nunca some ou subtraia porcentagens — multiplique os fatores (1,25 × 0,80 = 1).",
  "pegadinha": "Subtrair 25% − 20% no instinto e acreditar que a área aumentaria 5%.",
  "conhecimento": "A variação percentual da área de um retângulo resulta do produto dos fatores de variação de cada dimensão.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-10-1",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Áreas",
  "subassunto": "Área do losango e conversão de unidades de área",
  "dificuldade": 5,
  "raciocinio": "Converter as diagonais para centímetros (ou multiplicar a área em m² por 10.000) e aplicar D × d ÷ 2.",
  "enunciado": "Uma placa refletiva em formato de losango tem diagonais medindo 0,6 m e 0,25 m. Nessas condições, a área dessa placa corresponde exatamente a 750 cm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um tabuleiro quadrado de 1 m de lado coberto por quadradinhos de 1 cm — cabem 100 quadradinhos na largura e 100 no comprimento, totalizando 100 × 100 = 10.000 cm² em cada metro quadrado.\nFórmula: A = D × d ÷ 2 (com diagonais D e d) e 1 m² = 10.000 cm². Converter as diagonais para centímetros antes da conta evita erros com vírgulas.\nPasso 1: converter as duas diagonais de metros para centímetros, multiplicando por 100. 0,6 × 100 = 60 cm e 0,25 × 100 = 25 cm.\nPasso 2: multiplicar as diagonais e dividir por 2. A = 60 × 25 ÷ 2 = 1.500 ÷ 2 = 750 cm².\nPasso 3: conferir pela área em m². 0,6 × 0,25 ÷ 2 = 0,075 m²; multiplicando por 10.000 obtém-se 0,075 × 10.000 = 750 cm².\nConclusão: a área mede exatamente 750 cm², confirmando o item; quem multiplica 0,075 m² por 100 acha 7,5 cm² e julga a afirmação errada.\nRegra rápida: em área, cada degrau de unidade vale 100 (1 m² = 10.000 cm²), nunca 10.",
  "pegadinha": "Converter 0,075 m² para cm² multiplicando por 100 (achando 7,5 cm²) em vez de 10.000.",
  "conhecimento": "A área do losango vale D × d ÷ 2 e 1 m² equivale a 10.000 cm².",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a06-10-2",
  "materia": "rlm",
  "aula": "rlm-15",
  "topico": "Círculo",
  "subassunto": "Escala de comprimento e área do círculo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que triplicar o raio multiplica o contorno por 3 (+200%) e a área por 3² = 9 (+800%).",
  "enunciado": "Se o raio de um círculo for triplicado, o comprimento de sua circunferência aumentará 200%, enquanto a sua área aumentará 600%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: amplie o desenho de uma moeda na copiadora para o triplo do tamanho — a linha da borda cresce 3 vezes, mas a tinta para preencher o miolo cresce 3 vezes na largura e 3 vezes na altura, totalizando 9 vezes.\nFórmula: C = 2 × π × r e A = π × r², sendo r o raio. Multiplicar uma medida linear por k multiplica o contorno por k e a área por k²; o aumento percentual é o fator menos 100%.\nPasso 1: calcular o novo contorno ao trocar r por 3r. C novo = 2 × π × 3r = 3 × C (300% do inicial).\nPasso 2: achar o aumento do contorno. 300% − 100% = 200% (primeira parte certa).\nPasso 3: calcular a nova área com raio 3r. A nova = π × (3r)² = 9 × π × r² = 9 × A (900% da inicial).\nPasso 4: achar o aumento da área. 900% − 100% = 800%.\nConclusão: a área aumenta 800%, e não 600%; o erro de 600% vem de multiplicar o aumento de 200% por 3 ou de fazer 3 × 2 em vez de 3².\nRegra rápida: triplicar o raio multiplica o contorno por 3 (+200%) e a área por 3² = 9 (+800%).",
  "pegadinha": "Validar a primeira parte (+200%) e multiplicar 200% por 3 na área, esquecendo que o fator é 3² = 9 (+800%).",
  "conhecimento": "Quando o raio é multiplicado por k, o comprimento multiplica-se por k e a área multiplica-se por k².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-01-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Prismas",
  "subassunto": "Nível de água em paralelepípedo",
  "dificuldade": 5,
  "raciocinio": "Converter litros para metros cúbicos, dividir pela área da base e somar ao nível inicial.",
  "enunciado": "Um reservatório em forma de paralelepípedo reto-retângulo, com base interna de 2,5 m por 0,8 m e altura de 80 cm, contém água até a altura de 60 cm. Ao receber mais 360 litros, esse reservatório transbordará.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: despejar água em uma piscina retangular faz o nível subir pouco quando o fundo é largo, porque o líquido se espalha por toda a área da base.\nFórmula: V = A × h, onde V é o volume em m³, A é a área da base em m² e h é a altura da coluna de água em metros. Ela serve porque um paralelepípedo empilha camadas iguais à base.\nPasso 1: calcular a área da base. A = 2,5 × 0,8 = 2 m².\nPasso 2: passar os litros para m³, lembrando que 1 m³ = 1.000 litros. 360 ÷ 1.000 = 0,36 m³.\nPasso 3: dividir o volume pela área da base para achar quanto o nível sobe. h = 0,36 ÷ 2 = 0,18 m.\nPasso 4: converter a subida para centímetros e somar ao nível atual. 0,18 m = 18 cm; 60 + 18 = 78 cm.\nConclusão: como o reservatório tem 80 cm de altura e a água chega a 78 cm, ele não transborda. Quem esquece de dividir pela área da base acha subida de 36 cm e conclui que transbordaria.\nRegra rápida: converta litros para m³ dividindo por 1.000 e depois divida pela área da base.",
  "pegadinha": "Esquecer de dividir o volume acrescentado pela área da base ou errar a conversão de litros para metros cúbicos, achando que 360 L ultrapassam os 20 cm livres.",
  "conhecimento": "1 m³ equivale a 1.000 litros e a variação de altura em um prisma reto é igual ao volume dividido pela área da base.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-02-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cilindro",
  "subassunto": "Variação percentual de raio e altura",
  "dificuldade": 5,
  "raciocinio": "Aplicar os fatores 1,5 ao quadrado no raio e 0,5 na altura sobre o volume do cilindro.",
  "enunciado": "Caso o raio da base de um reservatório cilíndrico reto seja aumentado em 50% e sua altura seja reduzida em 50%, a capacidade total desse reservatório sofrerá um acréscimo de 12,5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: uma lata larga guarda bem mais líquido do que uma lata fina e alta, pois aumentar o raio faz o círculo do fundo crescer em duas direções ao mesmo tempo.\nFórmula: V = π × r² × h, onde V é o volume, r é o raio da base e h é a altura, nas mesmas unidades de medida. Ela serve porque mostra que o raio entra ao quadrado e a altura entra apenas uma vez.\nPasso 1: transformar os aumentos e reduções em fatores multiplicativos. Aumentar 50% equivale a multiplicar por 1,5; reduzir 50% equivale a multiplicar por 0,5.\nPasso 2: elevar ao quadrado o fator do raio. 1,5² = 1,5 × 1,5 = 2,25.\nPasso 3: multiplicar o fator da base pelo fator da altura. 2,25 × 0,5 = 1,125.\nPasso 4: tirar 1 do resultado para ver a variação percentual. 1,125 − 1 = 0,125 = 12,5% de aumento.\nConclusão: o volume realmente cresce 12,5%, pois o ganho no raio ao quadrado supera a perda na altura.\nRegra rápida: no cilindro, qualquer mudança no raio entra ao quadrado antes de multiplicar pela mudança da altura.",
  "pegadinha": "Achar que aumentar 50% no raio e reduzir 50% na altura se anulam ou geram queda de 25%, esquecendo que o raio está elevado ao quadrado.",
  "conhecimento": "No volume do cilindro (V = πr²h), o raio tem efeito quadrático e a altura tem efeito linear.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-03-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Esfera",
  "subassunto": "Conservação de volume em fundição",
  "dificuldade": 5,
  "raciocinio": "Igualar o volume da esfera ao do cilindro, lembrando de dividir o diâmetro do cilindro por 2.",
  "enunciado": "Uma esfera metálica maciça de raio 6 cm é fundida, sem perda de material, para moldar um cilindro circular reto de diâmetro igual a 8 cm. Nessas condições, a altura do cilindro obtido será inferior a 15 cm.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: derreter uma bola de massinha para moldar um rolinho muda a forma, mas a quantidade total de material continua exatamente a mesma.\nFórmula: na esfera, V = 4 × π × r³ ÷ 3; no cilindro, V = π × R² × h, onde r e R são os raios e h é a altura, tudo em cm. Elas servem porque o volume antes e depois da fundição é igual.\nPasso 1: calcular o volume da esfera com raio 6 cm. 6³ = 6 × 6 × 6 = 216; V = 4 × π × 216 ÷ 3 = 4 × π × 72 = 288π cm³.\nPasso 2: achar o raio do cilindro dividindo o diâmetro por 2. R = 8 ÷ 2 = 4 cm.\nPasso 3: igualar os volumes e cortar π dos dois lados. π × 4² × h = 288π → 16 × h = 288.\nPasso 4: dividir para encontrar a altura. h = 288 ÷ 16 = 18 cm.\nConclusão: a altura real é 18 cm, e não inferior a 15 cm. O erro surge quando se usa o diâmetro 8 cm como raio (dando 4,5 cm) ou se esquece o fator 4/3 da esfera (dando 13,5 cm).\nRegra rápida: ao fundir sólidos, iguale os volumes e converta todo diâmetro em raio logo no início.",
  "pegadinha": "Usar o diâmetro de 8 cm diretamente na fórmula do cilindro ou esquecer o fator 4/3 no volume da esfera, obtendo alturas abaixo de 15 cm.",
  "conhecimento": "Na fusão sem perdas, o volume se conserva: (4/3)πr³ = πR²h, com R igual à metade do diâmetro.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-04-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Pirâmide",
  "subassunto": "Área total de pirâmide quadrangular regular",
  "dificuldade": 5,
  "raciocinio": "Calcular o apótema da pirâmide por Pitágoras antes de somar as quatro faces triangulares à base.",
  "enunciado": "Uma pirâmide quadrangular regular tem aresta da base igual a 10 m e altura de 12 m. Para revestir toda a superfície externa desse sólido, incluída a base, são necessários exatamente 340 m² de material.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: para cobrir uma barraca com lona, o tecido acompanha a parede inclinada, que é mais comprida do que o mastro vertical no meio da barraca.\nFórmula: g² = h² + m² (Pitágoras), onde g é a altura inclinada da face (apótema), h é a altura da pirâmide e m é metade da aresta da base, em metros; área do triângulo = base × g ÷ 2. Ela serve porque cada face lateral é um triângulo inclinado.\nPasso 1: achar metade da aresta da base. m = 10 ÷ 2 = 5 m.\nPasso 2: calcular o apótema g por Pitágoras. g² = 12² + 5² = 144 + 25 = 169 → g = √169 = 13 m.\nPasso 3: calcular a área das 4 faces laterais. 4 × (10 × 13 ÷ 2) = 4 × 65 = 260 m².\nPasso 4: somar a área da base quadrada. Base = 10² = 100 m²; total = 260 + 100 = 360 m².\nConclusão: são necessários 360 m², e não 340 m². O número 340 m² aparece quando se usa a altura 12 m no lugar do apótema 13 m nas faces laterais.\nRegra rápida: na área lateral da pirâmide, nunca use a altura central; ache sempre o apótema por Pitágoras.",
  "pegadinha": "Usar a altura da pirâmide (12 m) como altura dos triângulos das faces laterais em vez do apótema (13 m), chegando a 340 m².",
  "conhecimento": "A altura de cada face lateral de uma pirâmide regular é o apótema, obtido por g² = h² + (a ÷ 2)².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-05-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Cone",
  "subassunto": "Geratriz, área lateral e área total",
  "dificuldade": 5,
  "raciocinio": "Dividir o diâmetro por 2, achar a geratriz por Pitágoras e calcular πrg e πrg + πr².",
  "enunciado": "Um cone circular reto tem diâmetro da base de 16 cm e altura de 15 cm. A área lateral desse cone corresponde a 136π cm², enquanto sua área total equivale a 200π cm².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: ao abrir um chapéu cônico de papel, a borda inclinada que vai da ponta até a base funciona como o comprimento do leque, maior que a altura reta do chapéu.\nFórmula: g² = r² + h², área lateral = π × r × g e área da base = π × r², onde r é o raio, h é a altura e g é a geratriz, em cm. Elas servem porque o cone reto forma um triângulo retângulo interno.\nPasso 1: encontrar o raio dividindo o diâmetro por 2. r = 16 ÷ 2 = 8 cm.\nPasso 2: calcular a geratriz por Pitágoras. g² = 8² + 15² = 64 + 225 = 289 → g = √289 = 17 cm.\nPasso 3: calcular a área lateral. A lateral = π × 8 × 17 = 136π cm².\nPasso 4: somar a área da base circular para achar a área total. Base = π × 8² = 64π cm²; total = 136π + 64π = 200π cm².\nConclusão: tanto a área lateral (136π cm²) quanto a área total (200π cm²) confirmam exatamente o enunciado.\nRegra rápida: no cone, passe o diâmetro para raio, ache a geratriz por Pitágoras e some πr² só na área total.",
  "pegadinha": "Usar o diâmetro 16 cm como raio ou substituir a geratriz (17 cm) pela altura (15 cm) na fórmula πrg.",
  "conhecimento": "No cone reto, g² = r² + h², a área lateral vale πrg e a área total vale πrg + πr².",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-06-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Inscrição de sólidos",
  "subassunto": "Volume restante de cubo com esfera inscrita",
  "dificuldade": 5,
  "raciocinio": "Tomar o raio da esfera como metade da aresta do cubo e subtrair o volume da esfera do volume do cubo.",
  "enunciado": "Considere uma esfera inscrita em uma caixa cúbica de aresta interna igual a 10 cm e adote π = 3,14. O volume do espaço vazio entre a esfera e a caixa é superior a 500 cm³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: colocar uma bola justa dentro de uma caixa cúbica deixa os oito cantos vazios, mas a bola ocupa um pouco mais da metade de todo o espaço interno.\nFórmula: cubo V = a³ e esfera V = 4 × π × r³ ÷ 3, onde a é a aresta e r é o raio, em cm. Elas servem porque o espaço vazio é o volume da caixa menos o volume da bola.\nPasso 1: calcular o volume do cubo. V cubo = 10³ = 10 × 10 × 10 = 1.000 cm³.\nPasso 2: achar o raio da esfera, que é metade da aresta do cubo. r = 10 ÷ 2 = 5 cm.\nPasso 3: calcular o volume da esfera. 5³ = 125; V esfera = 4 × 3,14 × 125 ÷ 3 = 1.570 ÷ 3 = 523,33 cm³.\nPasso 4: subtrair para achar o espaço vazio. 1.000 − 523,33 = 476,67 cm³.\nConclusão: o volume vazio é de 476,67 cm³, ou seja, inferior a 500 cm³. Quem esquece o fator 4/3 (achando 607,5 cm³) ou usa a área da esfera (achando 686 cm³) marca acima de 500 cm³.\nRegra rápida: numa esfera inscrita em cubo, o raio é metade da aresta e a esfera ocupa mais da metade do cubo.",
  "pegadinha": "Achar intuitivamente que sobra mais da metade da caixa vazia, ou esquecer o fator 4/3 no volume da esfera.",
  "conhecimento": "Na esfera inscrita no cubo, 2r = a, e a esfera ocupa cerca de 52,3% do volume total do cubo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-16-06-2",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Inscrição de sólidos",
  "subassunto": "Razão entre esfera inscrita e cubo",
  "dificuldade": 5,
  "raciocinio": "Substituir r = a ÷ 2 no volume da esfera e dividir pelo volume do cubo a³ para cancelar a aresta.",
  "enunciado": "A razão entre o volume de qualquer esfera inscrita em um cubo e o volume desse cubo independe da medida da aresta e corresponde sempre à fração π/6.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: guardar uma bola de gude numa caixinha justa ou uma bola grande numa caixa grande deixa sempre a mesma fração de espaço preenchido, pois tudo cresce na mesma escala.\nFórmula: V esfera = 4 × π × r³ ÷ 3 e V cubo = a³, onde r é o raio e a é a aresta. Elas servem para comparar os dois volumes usando a relação r = a ÷ 2.\nPasso 1: trocar r por a ÷ 2 no cubo do raio. r³ = (a ÷ 2)³ = a³ ÷ 8.\nPasso 2: substituir esse valor na fórmula do volume da esfera. V esfera = 4 × π × (a³ ÷ 8) ÷ 3 = 4 × π × a³ ÷ 24.\nPasso 3: simplificar a fração 4 ÷ 24 dividindo em cima e embaixo por 4. V esfera = π × a³ ÷ 6.\nPasso 4: dividir pelo volume do cubo (a³), cancelando a³ em cima e embaixo. Razão = π/6.\nConclusão: a aresta desaparece na divisão, provando que a razão vale sempre π/6 para qualquer tamanho de cubo.\nRegra rápida: esfera inscrita em cubo sempre ocupa a fração π/6 do volume do cubo, sem depender da aresta.",
  "pegadinha": "Desconfiar das palavras “qualquer” e “sempre” ou esquecer de elevar o denominador 2 ao cubo ao fazer r = a ÷ 2.",
  "conhecimento": "Ao substituir r = a ÷ 2 em (4/3)πr³, obtém-se (π/6)a³, razão constante independente da aresta.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-01-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Paralelepípedo, unidades e litros",
  "dificuldade": 5,
  "raciocinio": "Converter todas as medidas para metros, calcular o volume em m³, passar para litros e dividir por 20.",
  "enunciado": "Um reservatório em forma de paralelepípedo reto-retângulo possui medidas internas de 1,8 m de comprimento, 120 cm de largura e 50 cm de altura. Para enchê-lo completamente, são necessários exatamente 54 galões de 20 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: medir uma caixa d'água com metros num lado e centímetros no outro é como somar reais com centavos; primeiro colocamos tudo na mesma unidade para depois contar os galões.\nFórmula: V = c × l × h, onde c é comprimento, l é largura e h é altura, todos em metros para gerar volume em m³. Ela serve porque o paralelepípedo tem ângulos retos em todas as bordas.\nPasso 1: converter as medidas em centímetros para metros dividindo por 100. 120 cm = 1,2 m e 50 cm = 0,5 m.\nPasso 2: multiplicar as três dimensões. V = 1,8 × 1,2 × 0,5 = 1,8 × 0,6 = 1,08 m³.\nPasso 3: transformar m³ em litros multiplicando por 1.000. 1,08 × 1.000 = 1.080 litros.\nPasso 4: dividir a capacidade total pelo volume de cada galão. 1.080 ÷ 20 = 54 galões.\nConclusão: são necessários exatamente 54 galões de 20 litros, confirmando a afirmação.\nRegra rápida: passe todas as medidas para metros, multiplique as três e multiplique por 1.000 para ter litros.",
  "pegadinha": "Multiplicar metros diretamente por centímetros sem converter unidades antes, ou errar a passagem de m³ para litros.",
  "conhecimento": "1 m = 100 cm, V = c × l × h e 1 m³ = 1.000 litros.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-02-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Relação de Euler e contagem de arestas",
  "dificuldade": 5,
  "raciocinio": "Somar os lados de todas as faces, dividir por 2 para achar as arestas e aplicar V − A + F = 2.",
  "enunciado": "Um poliedro convexo é formado exclusivamente por 12 faces pentagonais e 20 faces hexagonais. Nessas condições, esse poliedro possui exatamente 90 arestas e 56 vértices.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: ao costurar gomos de couro para montar uma bola de futebol, cada linha de costura une dois gomos vizinhos, então contar os lados de todos os gomos conta cada costura duas vezes.\nFórmula: 2 × A = soma dos lados das faces e V − A + F = 2 (Relação de Euler), onde V são vértices, A são arestas e F são faces. Elas servem para qualquer poliedro convexo fechado.\nPasso 1: somar o total de faces. F = 12 + 20 = 32 faces.\nPasso 2: contar o total de lados (pentágono tem 5, hexágono tem 6) e dividir por 2. (12 × 5 + 20 × 6) ÷ 2 = (60 + 120) ÷ 2 = 180 ÷ 2 = 90 arestas.\nPasso 3: aplicar a Relação de Euler para achar os vértices. V − 90 + 32 = 2 → V − 58 = 2 → V = 60 vértices.\nConclusão: o número de arestas (90) está correto, mas o de vértices é 60, não 56. O erro 56 vem de trocar o sinal da fórmula e fazer V + F = A − 2.\nRegra rápida: divida a soma dos lados por 2 para achar arestas e use V + F = A + 2.",
  "pegadinha": "Acertar o número de arestas (90) no início e errar o sinal na Relação de Euler (usando A − 2 em vez de A + 2), gerando 56 vértices.",
  "conhecimento": "Em poliedros convexos, 2A equivale à soma dos lados das faces e V + F = A + 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-03-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Volume parcial de cilindro em litros",
  "dificuldade": 5,
  "raciocinio": "Dividir o diâmetro por 2 para obter o raio, calcular o volume em litros e tomar 75% do total.",
  "enunciado": "Um reservatório cilíndrico reto, com 6 m de diâmetro interno e 2 m de altura, encontra-se preenchido com água até 75% de sua altura. Adotando-se π = 3,14, o volume de água armazenado é inferior a 40.000 litros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: encher um tambor redondo até 75% da altura equivale a dividir o tambor em quatro fatias horizontais iguais e ficar com três delas cheias.\nFórmula: V = π × r² × h, onde r é o raio em metros, h é a altura em metros e V é o volume em m³. Ela serve porque a área do círculo do fundo se repete igual até o topo.\nPasso 1: achar o raio dividindo o diâmetro por 2. r = 6 ÷ 2 = 3 m.\nPasso 2: calcular a capacidade total em m³. V = 3,14 × 3² × 2 = 3,14 × 9 × 2 = 3,14 × 18 = 56,52 m³.\nPasso 3: passar para litros multiplicando por 1.000. 56,52 × 1.000 = 56.520 litros.\nPasso 4: calcular 75% (três quartos) desse total. 56.520 ÷ 4 = 14.130; 14.130 × 3 = 42.390 litros.\nConclusão: há 42.390 litros no tanque, valor superior a 40.000 litros. Quem usa a fórmula da área lateral (2πrh) acha 28.260 L e quem calcula só o que falta (25%) acha 14.130 L.\nRegra rápida: no cilindro, use sempre o raio ao quadrado e lembre que 1 m³ vale 1.000 litros.",
  "pegadinha": "Trocar o volume pela área lateral (2πrh), esquecer de elevar o raio ao quadrado ou calcular os 25% vazios em vez dos 75% cheios.",
  "conhecimento": "O volume do cilindro é πr²h (com r = diâmetro ÷ 2) e 1 m³ corresponde a 1.000 litros.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-04-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Razão entre volumes de cilindro e cone",
  "dificuldade": 5,
  "raciocinio": "Dividir o volume do cilindro pelo volume do cone, usando raios (metade dos diâmetros) e o fator 1/3 do cone.",
  "enunciado": "Um recipiente cônico tem 8 cm de diâmetro na boca e 15 cm de altura, enquanto um tambor cilíndrico reto tem 24 cm de diâmetro interno e 30 cm de altura. Para encher completamente o tambor, são necessários exatamente 54 recipientes cônicos cheios.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: encher um balde largo usando uma casquinha fina dá muitas viagens, porque além de ser bem mais estreita, a ponta afunilada carrega só um terço de um copo reto.\nFórmula: cilindro V = π × R² × H e cone V = π × r² × h ÷ 3, com raios e alturas em cm. Elas servem para comparar quantas vezes o volume menor cabe no maior.\nPasso 1: achar os raios dividindo cada diâmetro por 2. Cone: r = 8 ÷ 2 = 4 cm; tambor: R = 24 ÷ 2 = 12 cm.\nPasso 2: calcular o volume do cone. V cone = π × 4² × 15 ÷ 3 = π × 16 × 5 = 80π cm³.\nPasso 3: calcular o volume do tambor cilíndrico. V tambor = π × 12² × 30 = π × 144 × 30 = 4.320π cm³.\nPasso 4: dividir o volume do tambor pelo do cone, cortando π. 4.320 ÷ 80 = 54 recipientes.\nConclusão: são necessários exatamente 54 recipientes cônicos cheios para encher o tambor.\nRegra rápida: quando o raio triplica (3² = 9), a altura dobra (× 2) e passa de cone para cilindro (× 3), multiplique 9 × 2 × 3 = 54.",
  "pegadinha": "Esquecer o fator 1/3 do cone (obtendo 18) ou deixar de elevar ao quadrado a razão entre os raios (obtendo 18 ou 6).",
  "conhecimento": "O volume do cone equivale a um terço do volume do cilindro de mesma base e altura: V = πr²h ÷ 3.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-05-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Redução percentual do cubo",
  "dificuldade": 5,
  "raciocinio": "Elevar o fator restante (0,8) ao cubo para achar o novo volume e subtrair de 100% para ter a redução.",
  "enunciado": "Se a medida de cada aresta de uma caixa cúbica for reduzida em 20%, a redução percentual em seu volume interno será superior a 50%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: encolher uma caixa de mudança na largura, no comprimento e na altura ao mesmo tempo reduz o espaço interno em três etapas seguidas, sempre sobre o que sobrou da etapa anterior.\nFórmula: V novo = k³ × V inicial, onde k é a fração que resta de cada aresta (sem unidade). Ela serve porque o volume do cubo multiplica a aresta por ela mesma três vezes.\nPasso 1: achar o fator que sobra após tirar 20%. 100% − 20% = 80% = 0,8.\nPasso 2: elevar esse fator ao cubo. 0,8³ = 0,8 × 0,8 × 0,8 = 0,64 × 0,8 = 0,512.\nPasso 3: passar 0,512 para porcentagem: o novo volume é 51,2% do original.\nPasso 4: calcular a redução subtraindo de 100%. 100% − 51,2% = 48,8%.\nConclusão: a redução real é de 48,8%, que é inferior a 50%. Quem soma 20% três vezes acha 60% e quem confunde o que sobrou (51,2%) com o que caiu marca acima de 50%.\nRegra rápida: em redução de volume, eleve o que sobrou ao cubo e depois subtraia de 100%.",
  "pegadinha": "Multiplicar 20% por 3 (achando 60%) ou confundir o volume restante (51,2%) com o percentual de redução (48,8%).",
  "conhecimento": "Se cada aresta é multiplicada por k, o volume é multiplicado por k³, e a redução vale 1 − k³.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-06-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Volume da esfera em litros",
  "dificuldade": 5,
  "raciocinio": "Converter diâmetro para raio, calcular (4/3)πr³ em m³ e multiplicar por 1.000 para obter litros.",
  "enunciado": "Um reservatório esférico com diâmetro interno de 1,8 m comporta mais de 3.000 litros de líquido, considerando-se π = 3,14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: descobrir quantos litros cabem num tanque redondo depende de multiplicar o raio três vezes por ele mesmo, pois a bola cresce para a frente, para o lado e para cima.\nFórmula: V = 4 × π × r³ ÷ 3, onde r é o raio em metros e V sai em m³. Ela serve para calcular a capacidade interna exata de qualquer esfera.\nPasso 1: achar o raio dividindo o diâmetro por 2. r = 1,8 ÷ 2 = 0,9 m.\nPasso 2: elevar o raio ao cubo. 0,9³ = 0,9 × 0,9 × 0,9 = 0,81 × 0,9 = 0,729 m³.\nPasso 3: aplicar a fórmula do volume. V = 4 × 3,14 × 0,729 ÷ 3 = 4 × 3,14 × 0,243 = 0,972 × 3,14 = 3,05208 m³.\nPasso 4: converter m³ para litros multiplicando por 1.000. 3,05208 × 1.000 = 3.052,08 litros.\nConclusão: a capacidade é de 3.052,08 litros, superando realmente a marca de 3.000 litros.\nRegra rápida: na esfera, divida o diâmetro por 2 antes de elevar ao cubo e nunca esqueça o fator 4/3.",
  "pegadinha": "Esquecer o fator 4/3 no volume da esfera (obtendo 2.289 litros, abaixo de 3.000) ou errar o cubo de número decimal.",
  "conhecimento": "O volume da esfera é V = (4/3)πr³, sendo r metade do diâmetro e 1 m³ = 1.000 litros.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-06-2",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Aumento percentual da área e do volume da esfera",
  "dificuldade": 5,
  "raciocinio": "Distinguir o fator multiplicativo (4× e 8×) do aumento percentual efetivo (300% e 700%).",
  "enunciado": "Se o raio de uma esfera maciça dobrar de medida, a área de sua superfície aumentará em 300%, enquanto seu volume aumentará em 800%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: inflar uma bexiga até dobrar seu raio estica a borracha da casca (área) bem menos do que o espaço para o ar lá dentro (volume), e o aumento é só a parte nova que se somou ao que já havia.\nFórmula: área A = 4 × π × r² e volume V = 4 × π × r³ ÷ 3, onde r é o raio. Elas mostram que a área varia com o quadrado do raio e o volume com o cubo.\nPasso 1: calcular o fator da área ao dobrar o raio. 2² = 4 (a nova área é 4 vezes a inicial).\nPasso 2: transformar 4 vezes em aumento percentual, descontando os 100% iniciais. 400% − 100% = 300% de aumento.\nPasso 3: calcular o fator do volume ao dobrar o raio. 2³ = 8 (o novo volume é 8 vezes o inicial).\nPasso 4: descontar os 100% originais para achar o aumento do volume. 800% − 100% = 700%.\nConclusão: o aumento da área (300%) está certo, mas o volume aumenta 700%, e não 800%. O erro 800% confunde “passar para 8 vezes” com “aumentar em 800%”.\nRegra rápida: passar para N vezes significa aumentar (N − 1) × 100%.",
  "pegadinha": "Acertar o desconto dos 100% iniciais na área (300%), mas esquecer de descontá-los no volume (afirmando 800% em vez de 700%).",
  "conhecimento": "Dobrar o raio quadruplica a área (+300%) e octuplica o volume (+700%).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-07-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Poliedros regulares convexos",
  "dificuldade": 5,
  "raciocinio": "Conferir a lista taxativa dos cinco poliedros de Platão e o formato das faces de cada um.",
  "enunciado": "Existem apenas cinco poliedros regulares convexos, e somente três deles — tetraedro, octaedro e icosaedro — têm todas as faces triangulares.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: dados de tabuleiro totalmente simétricos são raros; só existem cinco formatos fechados no espaço em que todas as faces e todos os cantos são idênticos.\nRegra: os cinco poliedros regulares convexos (de Platão) são o tetraedro (4 faces triangulares), o hexaedro ou cubo (6 faces quadradas), o octaedro (8 faces triangulares), o dodecaedro (12 faces pentagonais) e o icosaedro (20 faces triangulares). Nenhum outro polígono regular consegue fechar um sólido convexo com o mesmo número de faces em cada vértice, pois a soma dos ângulos em cada vértice precisa ser menor que 360°.\nConclusão: há exatamente cinco poliedros regulares convexos e apenas três deles (tetraedro, octaedro e icosaedro) possuem faces triangulares, confirmando integralmente a afirmação.\nRegra rápida: decore os 5 poliedros regulares: 3 de triângulos (4, 8, 20), 1 de quadrados (6) e 1 de pentágonos (12).",
  "pegadinha": "Desconfiar dos termos restritivos “apenas” e “somente” ou achar que o dodecaedro também possui faces triangulares.",
  "conhecimento": "Os cinco poliedros regulares convexos são tetraedro (triângulos), cubo (quadrados), octaedro (triângulos), dodecaedro (pentágonos) e icosaedro (triângulos).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-07-2",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Arestas e vértices do dodecaedro e do icosaedro",
  "dificuldade": 5,
  "raciocinio": "Calcular as arestas e aplicar a Relação de Euler no dodecaedro (12 pentágonos) e no icosaedro (20 triângulos).",
  "enunciado": "O dodecaedro regular e o icosaedro regular possuem o mesmo número de arestas, igual a 30, mas o dodecaedro tem 12 faces pentagonais e 12 vértices.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: dodecaedro e icosaedro funcionam como figuras espelhadas entre si: eles têm a mesma quantidade de vincos (arestas), mas trocam o número de faces pelo número de pontas (vértices).\nFórmula: A = (F × n) ÷ 2 e V + F = A + 2, onde F é o total de faces, n é o número de lados de cada face, A são arestas e V são vértices. Elas servem para conferir os elementos sem decorar tudo.\nPasso 1: achar as arestas do dodecaedro (12 pentágonos, n = 5). A = 12 × 5 ÷ 2 = 60 ÷ 2 = 30 arestas.\nPasso 2: achar as arestas do icosaedro (20 triângulos, n = 3). A = 20 × 3 ÷ 2 = 60 ÷ 2 = 30 arestas.\nPasso 3: aplicar Euler no dodecaedro para achar seus vértices. V + 12 = 30 + 2 → V = 32 − 12 = 20 vértices.\nConclusão: ambos têm 30 arestas e o dodecaedro tem 12 faces pentagonais, mas ele possui 20 vértices, e não 12. Quem tem 12 vértices é o icosaedro (V + 20 = 32 → V = 12).\nRegra rápida: dodecaedro e icosaedro têm 30 arestas, mas trocam 12 e 20 entre faces e vértices.",
  "pegadinha": "Acertar as 30 arestas e as 12 faces pentagonais, mas trocar no final o número de vértices do dodecaedro (20) pelo do icosaedro (12).",
  "conhecimento": "O dodecaedro regular tem 12 faces, 30 arestas e 20 vértices; o icosaedro regular tem 20 faces, 30 arestas e 12 vértices.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-08-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Área lateral da pirâmide pela área da base",
  "dificuldade": 5,
  "raciocinio": "Tirar a raiz da área da base para achar a aresta, calcular o apótema por Pitágoras e somar as 4 faces.",
  "enunciado": "Uma pirâmide quadrangular regular possui base de área igual a 324 m² e altura de 12 m. Nessas condições, a área lateral dessa pirâmide corresponde exatamente a 540 m².",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: para pintar os quatro lados inclinados de um telhado em forma de pirâmide, descobrimos primeiro o lado do chão quadrado e depois o comprimento da rampa de cada lado.\nFórmula: lado a = √(área da base), apótema g² = h² + (a ÷ 2)² e área lateral = 4 × (a × g ÷ 2), com medidas em metros e área em m². Elas servem porque as 4 faces são triângulos iguais.\nPasso 1: achar a aresta da base quadrada. a = √324 = 18 m.\nPasso 2: calcular metade da aresta da base. 18 ÷ 2 = 9 m.\nPasso 3: encontrar o apótema g por Pitágoras. g² = 12² + 9² = 144 + 81 = 225 → g = √225 = 15 m.\nPasso 4: calcular a área das 4 faces laterais. 4 × (18 × 15 ÷ 2) = 4 × 135 = 540 m².\nConclusão: a área lateral vale exatamente 540 m², confirmando a afirmação (sem incluir os 324 m² da base).\nRegra rápida: dada a área da base quadrada, tire a raiz para achar a aresta, divida por 2 e faça Pitágoras para o apótema.",
  "pegadinha": "Usar a altura (12 m) no lugar do apótema (15 m), esquecer de dividir o triângulo por 2 ou somar a área da base à área lateral.",
  "conhecimento": "Na pirâmide quadrangular regular, a = √Ab, g² = h² + (a ÷ 2)² e Al = 4 × (a × g ÷ 2).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-08-2",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Volume da pirâmide a partir do apótema",
  "dificuldade": 5,
  "raciocinio": "Usar Pitágoras para descobrir a altura real a partir do apótema e só então calcular Ab × h ÷ 3.",
  "enunciado": "Uma pirâmide quadrangular regular tem aresta da base igual a 16 m e apótema da pirâmide igual a 17 m. Nessas condições, o volume dessa pirâmide é superior a 1.400 m³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: medir o volume de ar dentro de uma tenda piramidal exige a altura vertical do mastro central, e não o comprimento da lona inclinada na lateral.\nFórmula: h² + (a ÷ 2)² = g² e V = a² × h ÷ 3, onde a é a aresta da base, g é o apótema e h é a altura vertical, em metros. Elas servem porque o volume depende sempre da altura reta.\nPasso 1: achar metade da aresta da base. 16 ÷ 2 = 8 m.\nPasso 2: usar Pitágoras para achar a altura vertical h. h² + 8² = 17² → h² + 64 = 289 → h² = 225 → h = √225 = 15 m.\nPasso 3: calcular a área da base quadrada. Ab = 16² = 256 m².\nPasso 4: calcular o volume dividindo por 3. V = 256 × 15 ÷ 3 = 256 × 5 = 1.280 m³.\nConclusão: o volume é de 1.280 m³, inferior a 1.400 m³. Quem usa o apótema 17 m direto como altura acha 1.450,67 m³, e quem esquece de dividir por 3 acha 3.840 m³.\nRegra rápida: apótema vai na área lateral; altura vertical vai no volume, sempre dividindo por 3.",
  "pegadinha": "Usar o apótema (17 m) diretamente como altura no cálculo do volume (chegando a 1.450,67 m³) ou esquecer a divisão por 3.",
  "conhecimento": "O volume da pirâmide usa a altura perpendicular à base (h² = g² − m²), com V = Ab × h ÷ 3.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-09-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Fração intermediária de um recipiente",
  "dificuldade": 5,
  "raciocinio": "Converter o volume em cm³ para litros e calcular a diferença percentual entre 85% e 3/5 (60%).",
  "enunciado": "Um recipiente em forma de paralelepípedo reto-retângulo mede, internamente, 80 cm por 50 cm por 60 cm de altura e contém água até 3/5 de sua altura. Para atingir 85% da capacidade total, devem ser acrescentados exatamente 60 litros de água.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: completar um aquário até uma marca desenhada no vidro exige olhar só para a faixa entre o nível atual da água e a marca desejada, não até a borda.\nFórmula: V = c × l × h, com medidas em cm para obter cm³, e 1.000 cm³ = 1 litro. Ela serve porque, num tanque reto, a altura da água é proporcional ao volume.\nPasso 1: calcular o volume total em cm³. V = 80 × 50 × 60 = 4.000 × 60 = 240.000 cm³.\nPasso 2: converter cm³ para litros dividindo por 1.000. 240.000 ÷ 1.000 = 240 litros.\nPasso 3: transformar a fração 3/5 em porcentagem. 3 ÷ 5 = 0,60 = 60%.\nPasso 4: achar a porcentagem que falta até 85% e aplicar sobre 240 litros. 85% − 60% = 25%; 25% de 240 = 240 ÷ 4 = 60 litros.\nConclusão: faltam exatamente 60 litros (para passar de 144 L para 204 L), confirmando a afirmação.\nRegra rápida: converta cm³ para litros dividindo por 1.000 e subtraia as porcentagens antes de multiplicar.",
  "pegadinha": "Calcular o que falta para 100% (96 litros) ou o volume já presente no tanque (144 litros), em vez da faixa de 60% até 85%.",
  "conhecimento": "1.000 cm³ equivalem a 1 litro, e 3/5 correspondem a 60% da capacidade.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a07-10-1",
  "materia": "rlm",
  "aula": "rlm-16",
  "topico": "Sólidos",
  "subassunto": "Área total e volume do prisma triangular reto",
  "dificuldade": 5,
  "raciocinio": "Achar a hipotenusa por Pitágoras, somar a área lateral com as duas bases para a área total e multiplicar uma base pela altura para o volume.",
  "enunciado": "Um prisma reto tem altura de 15 m e base formada por um triângulo retângulo de catetos 6 m e 8 m. A área total desse prisma é igual a 408 m², e seu volume equivale a 360 m³.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: embrulhar uma caixa triangular de chocolate exige papel para os três lados retangulares e também para as duas tampas triangulares, uma em cima e outra embaixo.\nFórmula: área total = perímetro da base × h + 2 × área da base; volume = área da base × h, com medidas em metros. Elas servem porque o prisma reto tem faces laterais retangulares e duas bases iguais.\nPasso 1: achar a hipotenusa do triângulo da base por Pitágoras. c² = 6² + 8² = 36 + 64 = 100 → c = √100 = 10 m.\nPasso 2: calcular a área lateral usando o perímetro da base. Perímetro = 6 + 8 + 10 = 24 m; lateral = 24 × 15 = 360 m².\nPasso 3: calcular uma base e somar as duas à lateral. Base = 6 × 8 ÷ 2 = 24 m²; total = 360 + 2 × 24 = 408 m².\nPasso 4: calcular o volume. V = 24 × 15 = 360 m³.\nConclusão: a área total é 408 m² e o volume é 360 m³, confirmando ambos os valores do enunciado.\nRegra rápida: no prisma, some as duas bases na área total e use apenas uma base vezes a altura no volume.",
  "pegadinha": "Esquecer uma das bases na área total (achando 384 m²) ou desconfiar do item por a área lateral (360 m²) coincidir numericamente com o volume (360 m³).",
  "conhecimento": "No prisma reto, a área total soma a área lateral com duas vezes a área da base, e o volume é Ab × h.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-01-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Diferenças crescentes (PA de 2ª ordem)",
  "dificuldade": 5,
  "raciocinio": "Verifique se a regra vale em todos os termos dados (diferenças +1, +2, +3, +4, +5) e avance até o 9º termo.",
  "enunciado": "Em uma escala crescente de fiscalização, o número de veículos abordados por hora seguiu a sequência 2, 3, 5, 8, 12, 17, ... Mantido esse padrão, o total de abordagens na 9ª hora será superior a 40.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em degraus de uma escada que ficam um pouco mais altos a cada passo. Primeiro você sobe 1, depois 2, depois 3, e assim o salto sempre aumenta em 1.\nFórmula: Próximo termo = termo anterior + salto atual, onde o salto aumenta de 1 em 1 a cada posição (em veículos por hora). Essa regra serve porque a diferença entre termos vizinhos cresce de forma fixa.\nPasso 1: conferir os saltos nos termos dados. 3 − 2 = 1; 5 − 3 = 2; 8 − 5 = 3; 12 − 8 = 4; 17 − 12 = 5.\nPasso 2: achar o 7º e o 8º termos somando os próximos saltos. 7º = 17 + 6 = 23; 8º = 23 + 7 = 30.\nPasso 3: achar o 9º termo somando o salto seguinte. 9º = 30 + 8 = 38 veículos.\nConclusão: Na 9ª hora haverá 38 abordagens, valor menor que 40. Quem afirma ser superior a 40 costuma errar somando os dois termos anteriores (regra que falha no 12) ou calculando o 10º termo (47) no lugar do 9º.\nRegra rápida: Teste a regra em todos os termos dados antes de avançar na sequência.",
  "pegadinha": "Assumir a soma dos dois termos anteriores pelos quatro primeiros valores (que falha em 12) ou avançar até o 10º termo (47).",
  "conhecimento": "Em sequências de diferenças crescentes, a lei de formação precisa fechar em todos os termos fornecidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-01-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Diferença entre termos distantes com saltos em PA",
  "dificuldade": 5,
  "raciocinio": "Calcule os saltos consecutivos do 7º ao 12º termo (+7, +8, +9, +10, +11) e some esse intervalo.",
  "enunciado": "Na sequência numérica 2, 3, 5, 8, 12, 17, ..., mantida a lei de formação, a diferença entre o 12º e o 7º termos é exatamente igual a 45.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um cofrinho em que cada depósito novo tem 1 real a mais que o anterior. A diferença entre dois momentos é a soma de todos os depósitos feitos nesse intervalo.\nFórmula: Diferença entre termos = soma dos saltos no intervalo, onde cada salto cresce de 1 em 1. Como os saltos formam uma PA, somá-los em sequência mede o avanço exato entre as duas posições.\nPasso 1: achar os saltos já dados. 3 − 2 = 1; 5 − 3 = 2; 8 − 5 = 3; 12 − 8 = 4; 17 − 12 = 5.\nPasso 2: avançar até o 7º e o 12º termos. 7º = 17 + 6 = 23; 8º = 30; 9º = 38; 10º = 47; 11º = 57; 12º = 57 + 11 = 68.\nPasso 3: subtrair o 7º do 12º termo. 68 − 23 = 45 (igual à soma dos saltos 7 + 8 + 9 + 10 + 11 = 45).\nConclusão: A diferença entre o 12º e o 7º termos é 45, confirmando a afirmação.\nRegra rápida: A distância entre dois termos de uma sequência é sempre a soma dos saltos entre eles.",
  "pegadinha": "Desconfiar do termo “exatamente” ou incluir o salto +6 (que leva do 6º ao 7º termo) dentro da diferença pedida.",
  "conhecimento": "A diferença entre dois termos de uma sequência equivale à soma dos acréscimos ocorridos entre suas posições.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-02-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências cíclicas",
  "subassunto": "Dias da semana com contagem inclusiva",
  "dificuldade": 5,
  "raciocinio": "Subtraia 1 do dia pedido (150 − 1 = 149 passos), divida por 7 e avance apenas o resto a partir de quinta-feira.",
  "enunciado": "Uma operação rodoviária ininterrupta iniciou-se em uma quinta-feira, contabilizada como seu 1º dia. Nessas condições, o 150º dia dessa operação recairá em um domingo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no rodízio semanal de tarefas colado na geladeira. A cada 7 dias o dia da semana se repete, então o que muda o resultado são apenas os dias que sobram depois das semanas inteiras.\nFórmula: Passos = dia desejado − 1; depois dividimos os passos por 7 (dias da semana) e avançamos o resto a partir do dia inicial. Usamos N − 1 porque o 1º dia já está no ponto de partida.\nPasso 1: contar quantos avanços há do 1º ao 150º dia. 150 − 1 = 149 passos.\nPasso 2: dividir 149 por 7 para tirar as semanas completas. 149 ÷ 7 = 21 semanas e resto 2 (pois 7 × 21 = 147 e 149 − 147 = 2).\nPasso 3: avançar 2 dias a partir de quinta-feira. 1º avanço = sexta-feira; 2º avanço = sábado.\nConclusão: O 150º dia cai em um sábado, e não em um domingo. O domingo vem do erro comum de dividir 150 por 7 (resto 3) e somar 3 dias depois de quinta-feira.\nRegra rápida: Do 1º ao dia N há N − 1 avanços; divida N − 1 por 7 e some o resto ao dia inicial.",
  "pegadinha": "Dividir 150 diretamente por 7 (obtendo resto 3) e avançar 3 dias após quinta-feira, chegando erroneamente ao domingo.",
  "conhecimento": "Quando o dia de início conta como 1º dia, o deslocamento até o dia N é de N − 1 passos no ciclo de 7 dias.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-02-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências cíclicas",
  "subassunto": "Contagem de dias da semana em período contínuo",
  "dificuldade": 5,
  "raciocinio": "Divida 100 por 7 (14 semanas e resto 2) e verifique que só os 2 primeiros dias do ciclo (terça e quarta) ganham uma 15ª ocorrência.",
  "enunciado": "Uma operação ininterrupta de 100 dias começou em uma terça-feira, considerada o 1º dia. Ao longo de toda essa operação, ocorrerão exatamente 15 quartas-feiras e apenas 14 quintas-feiras.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Olhe para uma folhinha de calendário: cada semana inteira entrega um exemplar de cada dia da semana, e os dias extras do final repetem apenas os primeiros dias do ciclo.\nFórmula: Total de dias = (semanas completas × 7) + resto, tudo em dias. Cada dia aparece ao menos o total de semanas completas, e só os dias do resto ganham 1 aparição extra.\nPasso 1: dividir 100 dias por 7. 100 ÷ 7 = 14 semanas completas e resto 2 (pois 7 × 14 = 98 e 100 − 98 = 2).\nPasso 2: identificar os 2 dias extras do final, que repetem o início da operação. Dia 99 = terça-feira; dia 100 = quarta-feira.\nPasso 3: contar as ocorrências. Terça e quarta ganham 1 extra (14 + 1 = 15 vezes cada); quinta e os demais ficam em 14 vezes.\nConclusão: Haverá exatamente 15 quartas-feiras e apenas 14 quintas-feiras, confirmando a afirmação.\nRegra rápida: Em períodos contínuos, apenas os dias que caem no resto da divisão por 7 aparecem 1 vez a mais.",
  "pegadinha": "Achar que o resto 2 de 100 ÷ 7 faz o 100º dia cair em quinta-feira (o que daria 15 quintas) ou desconfiar de “exatamente” e “apenas”.",
  "conhecimento": "Em N dias consecutivos, o quociente de N ÷ 7 dá as ocorrências mínimas de cada dia, e o resto indica quantos dias iniciais ganham mais uma.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-03-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências de figuras",
  "subassunto": "Máximo de quadrados em fileira e sobra de peças",
  "dificuldade": 5,
  "raciocinio": "Use a regra 3n + 1 ≤ 110: subtraia a barra inicial antes de dividir por 3 para achar o máximo de quadrados e a sobra real.",
  "enunciado": "Barras idênticas formam quadrados em uma única fileira com um lado comum entre vizinhos: 1 quadrado usa 4 barras, 2 usam 7 e 3 usam 10. Com 110 barras, formam-se no máximo 36 quadrados e sobra apenas 1 barra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um cercado de madeira em linha reta. O primeiro quadrado precisa de 4 tábuas para fechar, mas cada novo quadrado colado ao lado aproveita 1 tábua do vizinho e pede só mais 3.\nFórmula: B = 3 × n + 1, onde B é o total de barras e n é o número de quadrados na fileira. Serve porque há 1 barra inicial fixa mais 3 barras novas para cada quadrado formado.\nPasso 1: tirar a barra inicial fixa do total disponível. 110 − 1 = 109 barras para os grupos de 3.\nPasso 2: dividir 109 por 3 para achar quantos quadrados completos cabem. 109 ÷ 3 = 36 quadrados inteiros (pois 3 × 36 = 108).\nPasso 3: conferir as barras usadas e a sobra. Usadas = 108 + 1 = 109 barras; sobra = 110 − 109 = 1 barra.\nConclusão: Com 110 barras montam-se no máximo 36 quadrados e sobra apenas 1 barra, confirmando o enunciado.\nRegra rápida: Em quadrados em fileira (3n + 1), subtraia 1 antes de dividir por 3 para não errar a sobra.",
  "pegadinha": "Dividir 110 direto por 3 (achando resto 2) sem descontar a barra inicial, ou dividir 110 por 4 ignorando o lado compartilhado.",
  "conhecimento": "Na formação de quadrados em fileira, a expressão 3n + 1 exige descontar o termo fixo +1 antes de calcular o quociente e o resto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-03-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências de figuras",
  "subassunto": "Duas fileiras independentes de quadrados",
  "dificuldade": 5,
  "raciocinio": "Calcule 3n + 1 separadamente para cada fileira de 40 quadrados (121 cada) e some os dois totais.",
  "enunciado": "Usando palitos para montar quadrados em fileira com um lado comum entre vizinhos (4 palitos para 1 quadrado, 7 para 2 e 10 para 3), exatamente 241 palitos são suficientes para montar duas fileiras separadas de 40 quadrados cada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em duas composições de trem em trilhos separados. Cada composição precisa da sua própria parede inicial, sem poder aproveitar a parede da outra fileira.\nFórmula: P = 3 × n + 1 por fileira, onde P é o total de palitos e n é o número de quadrados na fileira. Como são duas fileiras separadas, aplicamos a regra em cada uma e somamos.\nPasso 1: calcular os palitos de uma fileira de 40 quadrados. 3 × 40 + 1 = 120 + 1 = 121 palitos.\nPasso 2: multiplicar por 2 para achar o total das duas fileiras separadas. 121 × 2 = 242 palitos.\nPasso 3: comparar com o estoque citado. 241 − 242 = −1 (falta 1 palito para fechar o último quadrado).\nConclusão: São necessários 242 palitos, logo 241 não são suficientes. O número 241 vem do erro de somar 40 + 40 = 80 numa única fileira (3 × 80 + 1 = 241), esquecendo o palito inicial da segunda fileira.\nRegra rápida: Cada fileira separada de quadrados exige o seu próprio “+ 1” inicial na regra 3n + 1.",
  "pegadinha": "Juntar as duas fileiras em 80 quadrados e aplicar 3 × 80 + 1 = 241, ignorando que a segunda fileira não compartilha lado com a primeira.",
  "conhecimento": "Quando uma estrutura sequencial se divide em blocos independentes, o termo inicial fixo da fórmula se repete em cada bloco.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-04-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências de letras",
  "subassunto": "Saltos crescentes no alfabeto cíclico",
  "dificuldade": 5,
  "raciocinio": "Converta A, D, H, M para 1, 4, 8, 13, avance com saltos +6, +7, +8 e subtraia 26 ao ultrapassar Z.",
  "enunciado": "Considerando o alfabeto de 26 letras em ordem cíclica, no qual a letra A sucede imediatamente a letra Z, a 7ª letra da sequência A, D, H, M, ... é a letra H.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma roda-gigante com 26 cadeiras numeradas de A até Z. Quando o giro passa da cadeira 26 (Z), a contagem recomeça imediatamente na cadeira 1 (A).\nFórmula: Posição seguinte = posição atual + salto, trocando cada letra pelo seu número no alfabeto (A = 1 até Z = 26). Se o valor passar de 26, subtraímos 26 para dar a volta completa.\nPasso 1: converter as letras dadas e achar os saltos. A = 1, D = 4 (+3), H = 8 (+4), M = 13 (+5).\nPasso 2: continuar aumentando o salto de 1 em 1 até a 7ª letra. 5ª = 13 + 6 = 19 (S); 6ª = 19 + 7 = 26 (Z); 7ª = 26 + 8 = 34.\nPasso 3: ajustar a posição 34 ao ciclo de 26 letras. 34 − 26 = 8, que corresponde à letra H.\nConclusão: A 7ª letra da sequência é de fato H, coincidindo com a 3ª letra, confirmando o enunciado.\nRegra rápida: Converta letras em números de 1 a 26 e, ao passar de 26, subtraia 26 para achar a letra após a volta.",
  "pegadinha": "Desconfiar que a 7ª letra possa repetir a 3ª (H) ou esquecer as letras K, W e Y ao contar até Z.",
  "conhecimento": "Sequências alfabéticas com saltos crescentes se resolvem pela conversão numérica de 1 a 26 com redução modular de 26.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-05-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Soma alternada de múltiplos pares",
  "dificuldade": 5,
  "raciocinio": "Conte primeiro quantos termos pares existem de 2 a 200 (100 termos), forme 50 pares de valor −2 e multiplique.",
  "enunciado": "O valor da soma alternada dos múltiplos positivos de 2 até 200, expressa por 2 − 4 + 6 − 8 + 10 − 12 + ... + 198 − 200, é igual a −200.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine que a cada ida ao caixa você recebe um valor par e logo paga 2 reais a mais. Cada dupla de movimentos deixa exatamente um saldo fixo de menos 2 reais no bolso.\nFórmula: Soma = número de pares × valor de cada par. Como a sequência só traz números pares de 2 até 200, primeiro contamos quantos termos há e só depois dividimos por 2 para formar os pares.\nPasso 1: contar quantos números pares existem de 2 até 200. 200 ÷ 2 = 100 termos.\nPasso 2: agrupar os 100 termos em duplas. 100 ÷ 2 = 50 pares, e cada par vale −2 (2 − 4 = −2; 6 − 8 = −2; ...; 198 − 200 = −2).\nPasso 3: multiplicar a quantidade de pares pelo valor de cada par. 50 × (−2) = −100.\nConclusão: A soma real é −100, e não −200. O erro −200 nasce de dividir 200 por 2 e usar 100 como se fosse o número de pares, esquecendo que os ímpares não entram na conta.\nRegra rápida: Em somas alternadas só com pares, conte os termos primeiro e só depois divida por 2 para achar os pares.",
  "pegadinha": "Dividir 200 por 2 pensando obter 100 pares (em vez de 100 termos e 50 pares), o que leva a 100 × (−2) = −200.",
  "conhecimento": "Antes de agrupar termos em pares numa soma alternada, é obrigatório determinar a quantidade exata de termos da sequência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-05-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Soma alternada com quantidade ímpar de termos",
  "dificuldade": 5,
  "raciocinio": "Agrupe os 150 primeiros termos em 75 pares de −1 (soma −75) e adicione o último termo positivo (+151).",
  "enunciado": "Na expressão numérica 1 − 2 + 3 − 4 + 5 − 6 + ... + 149 − 150 + 151, a soma de todos os termos é um número positivo superior a 75.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em pessoas entrando e saindo de uma sala em duplas onde sai 1 a mais do que entra, mas no final uma última pessoa entra sozinha sem ninguém para sair depois dela.\nFórmula: Soma = (número de pares × valor de cada par) + termo que sobrou sozinho. Essa separação funciona sempre que a quantidade total de termos é ímpar e um número fica fora dos pares.\nPasso 1: separar os 150 primeiros termos em pares. 150 ÷ 2 = 75 pares, e cada par vale −1 (1 − 2 = −1; 3 − 4 = −1; ...; 149 − 150 = −1).\nPasso 2: calcular o resultado desses 75 pares. 75 × (−1) = −75.\nPasso 3: somar o último termo positivo que ficou sozinho (+151). −75 + 151 = +76.\nConclusão: A soma total é +76, valor positivo e superior a 75, confirmando a afirmação.\nRegra rápida: Quando a soma 1 − 2 + 3 − ... termina em número ímpar positivo, agrupe até o par anterior e some o último termo no fim.",
  "pegadinha": "Achar que toda soma alternada começando em 1 − 2 resulta em número negativo ou errar por 1 unidade e obter +75 em vez de +76.",
  "conhecimento": "Em somas alternadas com número ímpar de termos, o último termo sem par pode inverter o sinal do resultado acumulado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-06-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Lei de formação",
  "subassunto": "Cálculo de termo por recorrência",
  "dificuldade": 5,
  "raciocinio": "Aplique a regra (3 × anterior − 1) passo a passo até o 5º termo, sem confundir a sequência com uma PG.",
  "enunciado": "Considere uma sequência numérica em que o primeiro termo é igual a 2 e cada termo seguinte equivale ao triplo do anterior subtraído de 1. Nessa sequência, o 5º termo supera 150.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma conta que triplica o saldo todo mês, mas cobra 1 real de tarifa antes do mês seguinte. Essa tarifa descontada deixa de ser multiplicada nos meses futuros e reduz muito o saldo final.\nFórmula: Próximo termo = (3 × termo anterior) − 1, aplicada uma etapa por vez a partir de 2. Não serve a fórmula da PG porque o “− 1” altera a base multiplicada em todo passo.\nPasso 1: achar o 2º e o 3º termos. 2º = (3 × 2) − 1 = 5; 3º = (3 × 5) − 1 = 14.\nPasso 2: achar o 4º termo. 4º = (3 × 14) − 1 = 42 − 1 = 41.\nPasso 3: achar o 5º termo. 5º = (3 × 41) − 1 = 123 − 1 = 122.\nConclusão: O 5º termo vale 122, portanto não supera 150. Quem obtém mais de 150 costuma usar PG (2 × 3⁴ = 162), tirar 1 só no fim (162 − 4 = 158) ou calcular o 6º termo (365).\nRegra rápida: Em regra de recorrência com soma ou subtração, calcule termo por termo sem usar fórmula de PG.",
  "pegadinha": "Tratar a sequência como PG de razão 3 (2 × 3⁴ = 162) ou subtrair 1 apenas no final (162 − 4 = 158), ambos acima de 150.",
  "conhecimento": "Em leis de recorrência afins, o ajuste constante a cada passo se propaga multiplicativamente para todos os termos posteriores.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-17-06-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Lei de formação",
  "subassunto": "Recorrência e PG das diferenças consecutivas",
  "dificuldade": 5,
  "raciocinio": "Calcule os cinco primeiros termos (2, 5, 14, 41, 122), teste a razão entre eles e depois teste a razão entre suas diferenças (3, 9, 27, 81).",
  "enunciado": "Na sequência em que o primeiro termo é 2 e cada termo seguinte é o triplo do anterior menos 1, os termos não formam uma progressão geométrica, mas as diferenças entre termos consecutivos formam uma progressão geométrica de razão 3.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma planta cujo crescimento mensal sempre triplica, embora a altura total na régua não triplique exatamente por causa de uma poda fixa de 1 cm feita todo mês.\nFórmula: Razão = próximo valor ÷ valor anterior. Uma sequência só é PG quando essa divisão dá sempre o mesmo número; aplicamos o teste nos termos e depois nas diferenças entre eles.\nPasso 1: calcular os termos pela regra (3 × anterior) − 1. 1º = 2; 2º = 5; 3º = 14; 4º = 41; 5º = 122.\nPasso 2: testar os próprios termos. 5 ÷ 2 = 2,5 e 14 ÷ 5 = 2,8; como diferem, os termos não formam PG.\nPasso 3: achar as diferenças e testar a razão. 5 − 2 = 3; 14 − 5 = 9; 41 − 14 = 27; 122 − 41 = 81. Temos 9 ÷ 3 = 3, 27 ÷ 9 = 3 e 81 ÷ 27 = 3.\nConclusão: Os termos não formam PG, mas as diferenças consecutivas formam PG de razão 3, confirmando o item.\nRegra rápida: Ao multiplicar por q e somar ou subtrair uma constante a cada passo, as diferenças formam PG de razão q.",
  "pegadinha": "Supor que, se a sequência original não é uma PG, suas diferenças consecutivas também não poderiam formar uma PG.",
  "conhecimento": "Em recorrências do tipo multiplicar por q e somar constante, o termo fixo se cancela na subtração e gera diferenças em PG de razão q.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-004-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Termo geral de produto de consecutivos",
  "dificuldade": 5,
  "raciocinio": "Identifique o padrão n × (n + 1) nos termos 2, 6, 12, 20, 30 e aplique para n = 11.",
  "enunciado": "Em um programa de treinamento, o número de exercícios realizados em cada semana seguiu a sequência 2, 6, 12, 20, 30, ... Mantido esse padrão, o número 132 aparecerá exatamente na 11ª semana.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em ladrilhos formando retângulos cada vez maiores no chão: na 1ª semana é 1 × 2, na 2ª é 2 × 3, na 3ª é 3 × 4, sempre com a largura 1 unidade maior que a altura.\nFórmula: Termo da posição n = n × (n + 1), onde n é o número da semana. Essa fórmula serve porque cada valor dado equivale à posição multiplicada pelo número inteiro seguinte.\nPasso 1: conferir a regra nos termos dados. 1 × 2 = 2; 2 × 3 = 6; 3 × 4 = 12; 4 × 5 = 20; 5 × 6 = 30.\nPasso 2: aplicar a regra para n = 11. 11 × (11 + 1) = 11 × 12 = 132 exercícios.\nPasso 3: conferir pelos saltos pares crescentes (12, 14, 16, 18, 20, 22). 30 + 12 + 14 + 16 + 18 + 20 + 22 = 132.\nConclusão: Na 11ª semana o total é exatamente 132, confirmando a afirmação do item.\nRegra rápida: Na sequência 2, 6, 12, 20, 30, ..., o termo de posição n é sempre n × (n + 1).",
  "pegadinha": "Trocar n × (n + 1) por n × (n − 1), achando 110 na 11ª semana, ou repetir o último salto (+10) como se fosse uma PA simples.",
  "conhecimento": "Reconhecer a forma fechada n × (n + 1) evita erros de soma acumulada ao buscar termos mais distantes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-004-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências numéricas",
  "subassunto": "Diferença entre termos distantes com saltos pares",
  "dificuldade": 5,
  "raciocinio": "Calcule o 6º termo (6 × 7 = 42) e o 10º termo (10 × 11 = 110) e compare a diferença (68) com o limite 65.",
  "enunciado": "Considere a sequência numérica 2, 6, 12, 20, 30, ..., mantida sua lei de formação. Nessa sequência, a diferença entre o 10º e o 6º termos é inferior a 65.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um placar cujos saltos crescem de 2 em 2 a cada rodada: entre duas rodadas distantes, o avanço total é a soma de todos os saltos crescentes que ocorrem no caminho.\nFórmula: Termo de posição n = n × (n + 1), onde n é a posição na sequência. Serve para achar direto o 6º e o 10º termos sem risco de pular nenhum salto.\nPasso 1: calcular o 6º termo (n = 6). 6 × 7 = 42.\nPasso 2: calcular o 10º termo (n = 10). 10 × 11 = 110.\nPasso 3: subtrair o 6º termo do 10º termo. 110 − 42 = 68 (também igual à soma dos saltos 14 + 16 + 18 + 20 = 68).\nConclusão: A diferença vale 68, que não é inferior a 65. Quem acha menos de 65 costuma repetir o salto +10 quatro vezes (40) ou deslocar as posições para 9º − 5º (90 − 30 = 60).\nRegra rápida: Quando os saltos crescem em PA, nunca repita o último salto; ache os termos pela regra ou some cada salto novo.",
  "pegadinha": "Deslocar os índices em uma unidade (90 − 30 = 60) ou manter constante a última diferença observada (4 × 10 = 40), ficando abaixo de 65.",
  "conhecimento": "Em sequências de diferenças em PA, o intervalo entre termos distantes cresce mais depressa do que o último salto visível.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-015-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Progressão geométrica",
  "subassunto": "Termo geral da PG",
  "dificuldade": 5,
  "raciocinio": "Confirme a PG de 1º termo 3 e razão 2 e use expoente n − 1 = 9 (e não 10) para achar o 10º dia.",
  "enunciado": "Em um sistema de monitoramento de alertas, o número de registros diários seguiu a sequência 3, 6, 12, 24, 48, ... Mantido esse padrão de crescimento, o total de registros no 10º dia será igual a 3.072.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa mensagem em grupo que dobra de leitores todo dia. No 1º dia ela ainda não dobrou nenhuma vez; até o 10º dia, ela só passa por 9 dobras, e não 10.\nFórmula: Termo da posição n = 1º termo × razão elevada a (n − 1), onde o 1º termo é 3 registros, a razão é 2 e n é o dia desejado (10). Usamos n − 1 porque o 1º dia é o ponto de partida.\nPasso 1: confirmar a razão dividindo termos vizinhos. 6 ÷ 3 = 2; 12 ÷ 6 = 2; 24 ÷ 12 = 2; 48 ÷ 24 = 2.\nPasso 2: achar o expoente para o 10º dia e calcular a potência. 10 − 1 = 9 dobras, e 2 multiplicado por si mesmo 9 vezes vale 512.\nPasso 3: multiplicar o 1º termo por 512. 3 × 512 = 1.536 registros.\nConclusão: No 10º dia haverá 1.536 registros, e não 3.072. O número 3.072 é o 11º dia e vem do erro clássico de elevar a razão a 10 (3 × 1.024) em vez de 9.\nRegra rápida: Na fórmula do termo geral da PG, o expoente da razão é sempre a posição menos 1.",
  "pegadinha": "Usar expoente n = 10 em vez de n − 1 = 9 na fórmula da PG, calculando 3 × 1.024 = 3.072 (que é o 11º termo).",
  "conhecimento": "Na progressão geométrica, do 1º ao termo de posição n ocorrem exatamente n − 1 multiplicações pela razão.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-015-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Progressão geométrica",
  "subassunto": "Soma dos termos da PG comparada ao termo seguinte",
  "dificuldade": 5,
  "raciocinio": "Calcule a soma dos 8 primeiros termos pela fórmula da PG (765) e compare com o 9º termo (768).",
  "enunciado": "Na sequência numérica 3, 6, 12, 24, 48, ..., mantida a lei de formação, a soma dos 8 primeiros termos é inferior ao valor do 9º termo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma caixa d’água que recebe todo dia o dobro de litros do dia anterior. O crescimento é tão rápido que o volume de amanhã sozinho supera tudo o que entrou antes somado.\nFórmula: Soma dos n primeiros termos da PG = a₁ × (q elevado a n − 1) ÷ (q − 1), com a₁ = 3, q = 2 e n = 8. Ela soma todos os termos de uma vez sem precisar somar um por um.\nPasso 1: calcular a soma dos 8 primeiros termos. 2 multiplicado 8 vezes = 256; depois 3 × (256 − 1) ÷ (2 − 1) = 3 × 255 ÷ 1 = 765.\nPasso 2: calcular o 9º termo com 8 dobras. 3 × 256 = 768.\nPasso 3: comparar a soma dos 8 primeiros termos com o 9º termo. 765 é menor que 768 (diferença exata de 3).\nConclusão: A soma dos 8 primeiros termos (765) é de fato inferior ao 9º termo (768), confirmando a afirmação.\nRegra rápida: Em qualquer PG positiva de razão 2, a soma dos n primeiros termos é sempre igual ao termo seguinte menos o 1º termo.",
  "pegadinha": "Confiar na intuição de que a soma de oito números positivos teria de superar um único termo posterior.",
  "conhecimento": "Em toda PG positiva de razão 2, a soma dos n primeiros termos vale sempre o termo de posição n + 1 subtraído do 1º termo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-016-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências de letras",
  "subassunto": "Números triangulares no alfabeto cíclico",
  "dificuldade": 5,
  "raciocinio": "Converta A, C, F, J, O para 1, 3, 6, 10, 15, aplique saltos +6 e +7 (21 e 28) e subtraia 26 para achar a letra B.",
  "enunciado": "Em um código baseado no alfabeto cíclico de 26 letras, em que A sucede imediatamente Z, a sequência A, C, F, J, O, ... tem a letra A como seu 7º termo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no mostrador circular de um cofre com as 26 letras do alfabeto em volta. Quando o giro ultrapassa a letra Z, o ponteiro continua contando a partir da letra A.\nFórmula: Nova posição = posição atual + salto, usando A = 1 até Z = 26. Quando o resultado passa de 26, subtraímos 26 para saber em que letra o ponteiro parou após completar a volta.\nPasso 1: transformar as letras dadas em números e ver os saltos. A = 1, C = 3 (+2), F = 6 (+3), J = 10 (+4), O = 15 (+5).\nPasso 2: calcular a 6ª e a 7ª posições aumentando o salto de 1 em 1. 6ª = 15 + 6 = 21 (U); 7ª = 21 + 7 = 28.\nPasso 3: descontar uma volta inteira de 26 letras. 28 − 26 = 2, que corresponde à letra B.\nConclusão: O 7º termo é a letra B, e não A. A letra A aparece para quem repete o salto +6 (21 + 6 = 27, voltando para 1) ou subtrai 27 em vez de 26 ao passar de Z.\nRegra rápida: No alfabeto cíclico de 26 letras, subtraia sempre 26 (nunca 27) quando a contagem passar de Z.",
  "pegadinha": "Repetir o salto +6 na passagem do 6º para o 7º termo (chegando a 27 → A) ou subtrair 27 ao dar a volta após Z.",
  "conhecimento": "Na volta completa do alfabeto de 26 letras, o ajuste é subtrair 26 da posição obtida, mantendo A = 1 e B = 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q11-1",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências cíclicas",
  "subassunto": "Posição de resto zero em palavra repetida",
  "dificuldade": 5,
  "raciocinio": "Divida 2.030 pelo tamanho do ciclo (7 letras) e lembre que resto 0 aponta a última letra da palavra (O), não a primeira.",
  "enunciado": "Ao escrever repetidamente e sem espaços a palavra TRÁFEGO, formando a sequência TRÁFEGOTRÁFEGOTRÁFEGO..., a letra que ocupará a 2.030ª posição será a letra T.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um carimbo giratório com 7 faces na ordem T, R, Á, F, E, G, O. Quando ele completa voltas inteiras sem sobra nenhuma, a batida final sempre cai na última face do ciclo, nunca na primeira.\nFórmula: Posição ÷ tamanho do ciclo (7 letras) = ciclos inteiros e resto. Resto 1 aponta a 1ª letra, resto 2 a 2ª, e resto 0 indica ciclo fechado na última letra (7ª).\nPasso 1: contar as letras da palavra TRÁFEGO. T(1), R(2), Á(3), F(4), E(5), G(6), O(7) = 7 letras por ciclo.\nPasso 2: dividir a posição 2.030 por 7. 2.030 ÷ 7 = 290 ciclos completos e resto 0 (pois 7 × 290 = 2.030).\nPasso 3: associar o resto 0 à letra correspondente. Resto 0 fecha o ciclo na 7ª letra, que é O.\nConclusão: A 2.030ª letra é O, e não T. Quem marca T confunde resto 0 com início de ciclo (que só ocorre na posição 2.031, com resto 1).\nRegra rápida: Em sequências cíclicas, resto 0 sempre devolve o último elemento do ciclo, jamais o primeiro.",
  "pegadinha": "Associar divisão exata (resto 0) à primeira letra da palavra (T) em vez de associá-la à última letra do ciclo (O).",
  "conhecimento": "Em ciclos de tamanho k, restos de 1 até k − 1 apontam as posições 1 até k − 1, enquanto resto 0 aponta sempre a posição k.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q11-2",
  "materia": "rlm",
  "aula": "rlm-17",
  "topico": "Sequências cíclicas",
  "subassunto": "Frequência de letra repetida em ciclos",
  "dificuldade": 5,
  "raciocinio": "Divida 250 por 8 (31 ciclos e resto 2), multiplique 31 pelas 2 letras T de TRÂNSITO e some o T que aparece nas 2 letras restantes.",
  "enunciado": "Ao escrever sem espaços e de forma contínua a palavra TRÂNSITO, formando TRÂNSITOTRÂNSITO..., a letra T aparecerá exatamente 63 vezes entre as 250 primeiras letras dessa sequência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma fita estampada com a palavra TRÂNSITO repetida sem espaço. Para contar os T em 250 letras, vemos quantas palavras inteiras cabem e conferimos o pedaço que sobrou no fim.\nFórmula: Total da letra = (ciclos completos × vezes na palavra) + aparições no resto. Serve porque todo ciclo completo repete a mesma quantidade de letras.\nPasso 1: contar o ciclo e as letras T em TRÂNSITO. São 8 letras no total, com 2 letras T (1ª e 7ª posições).\nPasso 2: dividir 250 por 8. 250 ÷ 8 = 31 ciclos completos e resto 2 (pois 8 × 31 = 248 e 250 − 248 = 2).\nPasso 3: somar os T dos ciclos inteiros com os do resto. Nos 31 ciclos = 31 × 2 = 62; nas 2 letras extras (T e R) há mais 1 letra T. Total = 62 + 1 = 63.\nConclusão: A letra T aparece exatamente 63 vezes nas 250 primeiras letras, confirmando a afirmação.\nRegra rápida: Conte quantas vezes a letra se repete em um ciclo e confira uma a uma as letras do resto.",
  "pegadinha": "Esquecer que T aparece duas vezes em TRÂNSITO ou somar 31 × 2 = 62 deixando de contar o T que abre o resto de 2 letras.",
  "conhecimento": "A frequência de um símbolo em N posições cíclicas combina os ciclos completos multiplicados pela frequência interna com a checagem do resto.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-01-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Saldo em cada direção e teorema de Pitágoras",
  "dificuldade": 5,
  "raciocinio": "Converter km para m, abater sentidos opostos em cada eixo e calcular a hipotenusa com Pitágoras.",
  "enunciado": "Uma viatura parte de um posto e percorre 1,2 km ao norte, 1,9 km ao leste, 400 m ao sul e 400 m ao oeste. Ao término do trajeto, a distância em linha reta entre a viatura e o posto de partida é superior a 2 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em caminhar por quarteirões: avançar e depois voltar cancela parte do trajeto, e a distância direta é o atalho em diagonal.\nFórmula: d² = v² + h², onde d é a distância direta, v é o saldo norte-sul e h é o saldo leste-oeste (em metros). Vale porque os dois eixos formam ângulo reto.\nPasso 1: passar quilômetros para metros. 1,2 km = 1.200 m e 1,9 km = 1.900 m.\nPasso 2: subtrair sentidos opostos. Norte-sul: 1.200 − 400 = 800 m. Leste-oeste: 1.900 − 400 = 1.500 m.\nPasso 3: calcular a diagonal. d² = 800² + 1.500² = 640.000 + 2.250.000 = 2.890.000, logo d = 1.700 m = 1,7 km.\nConclusão: A distância final é 1,7 km, inferior a 2 km, invalidando o item. Achar mais de 2 km vem de somar os saldos (0,8 + 1,5 = 2,3 km) ou esquecer os 400 m ao oeste.\nRegra rápida: Unifique as unidades, abata sentidos opostos e aplique Pitágoras.",
  "pegadinha": "Somar os dois saldos perpendiculares (0,8 + 1,5 = 2,3 km) ou omitir o trecho ao oeste faz parecer que a distância ultrapassa 2 km.",
  "conhecimento": "Deslocamento resultante usa saldos ortogonais como catetos no teorema de Pitágoras (terno 8-15-17).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-01-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Comutatividade de trechos cardeais e distância resultante",
  "dificuldade": 5,
  "raciocinio": "Verificar que trechos em direções cardeais fixas são comutativos e calcular a hipotenusa dos saldos.",
  "enunciado": "Uma equipe percorre, a partir da base, 1,5 km ao sul, 2,9 km ao oeste, 800 m ao norte e 500 m ao leste. A inversão da ordem desses trechos mantém inalterada a distância em linha reta até a base, que é exatamente de 2,5 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Guardar e tirar valores de um cofre em ordens diferentes deixa sempre o mesmo saldo no fim; o mesmo ocorre com trechos feitos em direções fixas do mapa.\nFórmula: d² = v² + h², onde d é a distância direta, v é o saldo vertical (norte-sul) e h é o saldo horizontal (leste-oeste), em metros. Como a soma de saldos não depende da ordem, o ponto final não muda.\nPasso 1: converter para metros. 1,5 km = 1.500 m e 2,9 km = 2.900 m.\nPasso 2: calcular os saldos. Sul-norte: 1.500 − 800 = 700 m ao sul. Oeste-leste: 2.900 − 500 = 2.400 m ao oeste.\nPasso 3: aplicar Pitágoras. d² = 700² + 2.400² = 490.000 + 5.760.000 = 6.250.000, logo d = √6.250.000 = 2.500 m = 2,5 km.\nConclusão: Inverter a ordem de direções cardeais fixas preserva o ponto final e a distância exata de 2,5 km, confirmando o item.\nRegra rápida: Em direções fixas (N, S, L, O), a ordem dos trechos não altera o deslocamento final.",
  "pegadinha": "Desconfiar de que inverter a ordem dos trechos altere o ponto final, confundindo direções fixas com giros relativos.",
  "conhecimento": "Soma de deslocamentos em direções cardeais fixas é comutativa e segue o terno pitagórico 7-24-25.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-02-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Pontos cardeais",
  "subassunto": "Giros em sequência e referencial lateral do observador",
  "dificuldade": 5,
  "raciocinio": "Somar giros à direita (horário), subtrair à esquerda (anti-horário) e achar 90° no sentido anti-horário da direção final.",
  "enunciado": "Um agente voltado para o oeste gira 135° à direita, depois 270° à esquerda e, por fim, 90° à direita. Ao concluir os giros, ele estará voltado para o sudoeste, tendo exatamente o sudeste à sua esquerda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine girar numa cadeira em cima de um relógio no chão: virar à direita segue os ponteiros, e virar à esquerda vai contra eles, sempre a partir de onde você olha.\nFórmula: Cada um dos 8 pontos da rosa dos ventos fica a 45° do vizinho (N = 0°, NE = 45°, L = 90°, SE = 135°, S = 180°, SO = 225°, O = 270°, NO = 315°). Direita soma ângulo; esquerda subtrai.\nPasso 1: partir do oeste (270°) e girar 135° à direita. 270° + 135° = 405°; tirando uma volta (360°), chega a 45° (nordeste).\nPasso 2: girar 270° à esquerda. 45° − 270° = −225°; somando 360°, chega a 135° (sudeste).\nPasso 3: girar 90° à direita. 135° + 90° = 225° (sudoeste). Olhando para 225°, a esquerda fica 90° no sentido anti-horário: 225° − 90° = 135° (sudeste).\nConclusão: Ele termina voltado ao sudoeste com o sudeste à esquerda, exatamente como o item afirma.\nRegra rápida: Direita soma no relógio e esquerda subtrai, inclusive para achar o que fica ao lado do observador.",
  "pegadinha": "Usar a esquerda do mapa em vez da esquerda do agente: de frente para o sudoeste, o sudeste fica à esquerda dele, embora apareça à direita no papel.",
  "conhecimento": "Referencial próprio em rotações na rosa dos ventos: direita é sentido horário (+), esquerda é sentido anti-horário (−).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-02-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Pontos cardeais",
  "subassunto": "Equivalência de giros a partir do sul",
  "dificuldade": 5,
  "raciocinio": "Aplicar a rotação anti-horária no primeiro giro a partir do sul (leste, não oeste) e somar o giro total.",
  "enunciado": "Um agente voltado para o sul gira 90° à esquerda, depois 45° à direita e, por fim, faz meia-volta de 180°. Essa sequência produz o mesmo resultado final de um único giro de 45° à esquerda a partir do sul, deixando o agente voltado para o sudeste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Dar comandos a alguém virado de frente para você inverte os lados: a esquerda de quem olha para o sul fica do lado direito de quem olha o mapa de cima.\nFórmula: Na rosa dos ventos (N = 0°, L = 90°, S = 180°, O = 270°), girar à direita soma graus (sentido horário) e girar à esquerda subtrai graus (anti-horário). Serve para acompanhar giros seguidos sem confundir os lados.\nPasso 1: sair do sul (180°) e girar 90° à esquerda. 180° − 90° = 90° (leste).\nPasso 2: girar 45° à direita. 90° + 45° = 135° (sudeste).\nPasso 3: dar meia-volta de 180°. 135° + 180° = 315° (noroeste).\nConclusão: A sequência termina no noroeste, e não no sudeste, o que torna a afirmação falsa. O erro de achar sudeste nasce de ir para o oeste no primeiro giro usando a esquerda do mapa.\nRegra rápida: De frente para o sul, sua esquerda é o leste, nunca o oeste.",
  "pegadinha": "Trocar a esquerda de quem olha para o sul pela esquerda do mapa (oeste), o que faz toda a conta fechar falsamente em sudeste.",
  "conhecimento": "Um giro à esquerda a partir do sul (180°) segue no sentido anti-horário rumo ao leste (90°).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-03-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Pontos colaterais",
  "subassunto": "Menor ângulo versus giro no sentido horário",
  "dificuldade": 5,
  "raciocinio": "Distinguir menor ângulo (caminho ≤ 180°) de giro com sentido horário obrigatório.",
  "enunciado": "Na rosa dos ventos de oito direções igualmente espaçadas, o menor ângulo entre nordeste e oeste equivale ao ângulo percorrido em um giro no sentido horário de leste até noroeste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa pizza cortada em 8 fatias iguais: entre duas bordas há sempre um caminho curto e um caminho comprido dando a volta pelo outro lado.\nFórmula: Cada fatia entre direções vizinhas mede 360° ÷ 8 = 45°. O menor ângulo escolhe o caminho mais curto (até 180°), enquanto um giro com sentido fixo obriga a seguir só naquela direção.\nPasso 1: achar o menor ângulo entre nordeste (45°) e oeste (270°). Indo no sentido anti-horário (NE → N → NO → O), são 3 fatias: 3 × 45° = 135°.\nPasso 2: achar o giro horário de leste (90°) até noroeste (315°). Seguindo os ponteiros (L → SE → S → SO → O → NO), são 5 fatias: 5 × 45° = 225°.\nConclusão: Os ângulos são 135° e 225°, portanto diferentes, tornando o item falso. O descuido comum é ignorar o sentido horário no segundo caso (achando 135°) ou medir o primeiro pelo lado maior (225°).\nRegra rápida: Menor ângulo usa o atalho (≤ 180°); giro horário obriga a seguir os ponteiros.",
  "pegadinha": "Medir os dois pares pelo mesmo critério (ambos pelo menor ângulo = 135°, ou ambos no sentido horário = 225°) e concluir falsamente pela igualdade.",
  "conhecimento": "A rosa dos ventos divide 360° em 8 setores de 45°, e um giro com sentido determinado pode superar 180°.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-03-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Pontos colaterais",
  "subassunto": "Ângulos possíveis entre pontos cardeais e colaterais",
  "dificuldade": 5,
  "raciocinio": "Observar que cardeais e colaterais se alternam a cada 45°, limitando o menor ângulo entre eles a múltiplos ímpares de 45° até 180°.",
  "enunciado": "Na rosa dos ventos de oito direções, o menor ângulo formado entre um ponto cardeal e um ponto colateral qualquer assume sempre apenas os valores de 45° ou 135°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine oito postes numa praça circular alternando cor azul (cardeal) e branca (colateral): de um azul até qualquer branco, pelo caminho mais curto, você anda sempre 1 ou 3 espaços.\nFórmula: Cada espaço entre direções vizinhas mede 360° ÷ 8 = 45°. Como os 4 cardeais e os 4 colaterais se alternam, a distância curta entre eles é sempre ímpar.\nPasso 1: do norte (0°) até os colaterais próximos (NE e NO), há 1 espaço: 1 × 45° = 45°.\nPasso 2: do norte até os colaterais distantes (SE e SO), pelo lado menor, há 3 espaços: 3 × 45° = 135°.\nPasso 3: pela simetria da rosa dos ventos, a mesma conta vale para leste, sul e oeste.\nConclusão: O menor ângulo entre um cardeal e qualquer colateral só pode ser 45° ou 135°, validando o item apesar de “sempre” e “apenas”.\nRegra rápida: Cardeal com colateral dá só 45° ou 135°; 90° e 180° só aparecem entre pontos do mesmo tipo.",
  "pegadinha": "Desconfiar das palavras “qualquer”, “sempre” e “apenas” ou supor que um ponto cardeal possa ficar a 90° ou 180° de um colateral.",
  "conhecimento": "Na rosa dos ventos de 8 direções, pontos cardeais e colaterais alternam-se em intervalos de 45°.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-04-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Vistas de sólidos",
  "subassunto": "Suficiência das vistas ortogonais e identificação do sólido",
  "dificuldade": 5,
  "raciocinio": "Verificar se outro sólido possui vistas frontal e lateral triangulares e lembrar que prescindir significa dispensar.",
  "enunciado": "Apenas a informação de que um sólido apoiado em plano horizontal apresenta vistas frontal e lateral triangulares permite identificá-lo necessariamente como um cone, prescindindo da análise da vista superior.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na sombra de dois objetos numa parede iluminada por uma lanterna: um chapéu de festa (cone) e uma barraca de base quadrada (pirâmide) fazem a mesma sombra triangular de frente e de lado.\nRegra: Vista ortogonal é o contorno plano do sólido visto exatamente de frente, de lado ou de cima. Tanto o cone em pé quanto a pirâmide de base quadrada têm vistas frontal e lateral triangulares; só a vista superior os separa (círculo no cone, quadrado na pirâmide). Além disso, “prescindir” significa dispensar, não precisar.\nConclusão: Não é possível dispensar a vista superior para garantir que o sólido seja um cone, tornando o item falso. O erro comum é lembrar só do cone ou confundir “prescindir” com “precisar”.\nRegra rápida: Cone e pirâmide quadrada empatam de frente e de lado; só a vista de cima desempata.",
  "pegadinha": "Esquecer a pirâmide de base quadrada ou ler “prescindindo” como se significasse “precisando”.",
  "conhecimento": "Cone reto e pirâmide reta de base quadrada possuem vistas frontal e lateral triangulares, distinguindo-se pela vista superior.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-04-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Vistas de sólidos",
  "subassunto": "Vistas ortogonais de sólido rotacionado",
  "dificuldade": 5,
  "raciocinio": "Acompanhar para onde apontam as bases circulares do cilindro deitado para localizar qual vista fica circular.",
  "enunciado": "Um cilindro circular reto apoiado deitado sobre uma mesa, com as bases circulares voltadas para a esquerda e para a direita de quem o observa de frente, apresenta vistas frontal e superior retangulares e vista lateral circular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Coloque uma lata de refrigerante deitada sobre a mesa, com as tampas apontando para a esquerda e para a direita: olhando de frente ou de cima você vê o corpo reto da lata, e olhando de lado vê a tampa redonda.\nRegra: Um cilindro circular reto alinhado aos planos de projeção sempre gera uma vista circular (no sentido em que suas bases apontam) e duas vistas retangulares (nas direções perpendiculares ao eixo). Quando o cilindro deita, o círculo apenas troca de vista.\nConclusão: Com as bases voltadas para os lados, a vista lateral mostra o círculo, enquanto as vistas frontal e superior mostram retângulos, confirmando o item. Quem decora o cilindro só em pé cai na dúvida.\nRegra rápida: No cilindro alinhado, a vista voltada para a tampa é círculo e as outras duas são retângulos.",
  "pegadinha": "Decorar mecanicamente que o cilindro tem vista superior circular, esquecendo que a posição deitada muda qual plano enxerga a base.",
  "conhecimento": "As projeções ortogonais dependem da orientação do sólido em relação aos planos frontal, lateral e superior.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-05-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Distância e direção do caminho de volta",
  "dificuldade": 5,
  "raciocinio": "Calcular o saldo de posição, obter a distância com Pitágoras e inverter o sentido para determinar o retorno.",
  "enunciado": "Um drone parte do ponto P e voa 7 km ao norte, 1,5 km ao leste, 4 km ao sul e 4,5 km ao oeste. Para retornar ao ponto P em linha reta, o equipamento deverá percorrer 3√2 km na direção noroeste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Se você sai de casa andando para a frente e para a esquerda, o caminho de volta exige andar para trás e para a direita: a volta tem o mesmo tamanho, mas sentido exatamente oposto.\nFórmula: d² = v² + h², onde d é a distância direta, v é o saldo norte-sul e h é o saldo leste-oeste (em km). Ela dá o tamanho da reta; para o sentido da volta, inverte-se cada direção do saldo final.\nPasso 1: achar o saldo de posição. Norte-sul: 7 − 4 = 3 km ao norte. Leste-oeste: 4,5 − 1,5 = 3 km ao oeste. O drone está a noroeste de P.\nPasso 2: calcular a distância. d² = 3² + 3² = 9 + 9 = 18, logo d = √18 = √(9 × 2) = 3√2 km.\nPasso 3: inverter o sentido para voltar a P. De 3 km norte e 3 km oeste, precisa ir 3 km sul e 3 km leste: direção sudeste.\nConclusão: A distância (3√2 km) está correta, mas a direção de volta é sudeste, e não noroeste (que é onde o drone está), tornando o item falso.\nRegra rápida: Posição final e direção de volta são sempre opostas na rosa dos ventos.",
  "pegadinha": "Acertar a conta exata da distância (3√2 km) e deixar passar que noroeste é a posição onde o drone parou, e não o sentido do retorno.",
  "conhecimento": "O vetor de retorno à origem tem o mesmo módulo do deslocamento resultante e direção exatamente oposta.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-05-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Retorno à origem com comparação de distância irracional",
  "dificuldade": 5,
  "raciocinio": "Unificar unidades, somar trechos de mesmo sentido, inverter a direção final e comparar √32 com 5,5 elevando ao quadrado.",
  "enunciado": "Uma viatura sai da base e percorre 900 m ao sul, 2,3 km ao leste, 4,9 km ao norte e 1,7 km ao leste. Para voltar à base em linha reta, ela deve seguir na direção sudoeste por distância superior a 5,5 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Estique um barbante da saída até onde você parou: o barbante mede a distância direta, e voltar por ele segue o sentido oposto ao da sua posição.\nFórmula: d² = v² + h², com d, v e h em km. Ela mede a reta entre origem e fim; para comparar uma raiz com um número, eleve os dois ao quadrado.\nPasso 1: converter 900 m para km. 900 ÷ 1.000 = 0,9 km.\nPasso 2: calcular os saldos. Norte-sul: 4,9 − 0,9 = 4 km ao norte. Leste (mesmo sentido, soma): 2,3 + 1,7 = 4 km ao leste. Posição: nordeste.\nPasso 3: inverter para a volta (sudoeste) e achar d² = 4² + 4² = 32, logo d = √32 km.\nPasso 4: testar 5,5 km ao quadrado. 5,5² = 30,25. Como 32 > 30,25, vale √32 > 5,5 km (≈ 5,66 km).\nConclusão: A volta é para sudoeste e passa de 5,5 km, confirmando o item.\nRegra rápida: Sentidos iguais se somam, a volta inverte a direção e elevar ao quadrado compara raízes.",
  "pegadinha": "Subtrair os dois trechos ao leste por automatismo ou estimar √32 abaixo de 5,5 sem testar 5,5² = 30,25.",
  "conhecimento": "Soma vetorial em eixos ortogonais, direção oposta de retorno e comparação de radicais pelo quadrado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-06-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Vistas de sólidos",
  "subassunto": "Projeções frontal e superior de cubos empilhados",
  "dificuldade": 5,
  "raciocinio": "Contar colunas ocupadas na base para a vista superior e somar a maior altura de cada coluna para a vista frontal.",
  "enunciado": "Sobre uma mesa, três cubos iguais formam uma fila frontal; logo atrás do cubo central há uma pilha de dois cubos e, atrás do da direita, um cubo isolado. Nessa montagem, a vista frontal exibe 4 quadrados e a vista superior exibe 6 quadrados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Olhe caixas empilhadas num estoque vistas do teto: duas caixas uma sobre a outra ocupam a mesma marca no piso e aparecem como um único quadrado.\nFórmula: Vista superior = casas ocupadas na base. Vista frontal = soma da maior altura em cada coluna (esquerda, meio, direita). Vale porque blocos menores atrás ou abaixo ficam tampados.\nPasso 1: contar casas ocupadas na vista superior. 3 na frente + 2 atrás (meio e direita) = 5 quadrados.\nPasso 2: ver a maior altura por coluna na vista frontal. Esquerda = 1; meio = maior entre 1 e 2 = 2; direita = maior entre 1 e 1 = 1.\nPasso 3: somar as alturas frontais. 1 + 2 + 1 = 4 quadrados.\nConclusão: A vista frontal tem 4 quadrados, mas a superior tem 5, e não 6, o que invalida o item. O erro de responder 6 vem de contar o total de cubos.\nRegra rápida: Na vista superior conte casas da base; na frontal some a altura máxima de cada coluna.",
  "pegadinha": "Validar a parte difícil (vista frontal = 4) e contar o total de cubos (6) em vez de colunas ocupadas (5) na vista superior.",
  "conhecimento": "Na vista superior, cada pilha vertical projeta um único quadrado; na vista frontal, prevalece a maior altura de cada coluna.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-18-06-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Vistas de sólidos",
  "subassunto": "Quantidade mínima de cubos compatível com as três vistas",
  "dificuldade": 5,
  "raciocinio": "Preencher as 4 casas da base e posicionar 2 cubos na 2ª camada em diagonal oposta para manter todas as linhas e colunas com altura 2.",
  "enunciado": "Um empilhamento de cubos idênticos apoiados sobre uma mesa cujas vistas frontal, lateral e superior formam, cada uma, um quadrado 2 × 2 pode ser montado com apenas 6 cubos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em montar blocos num tabuleiro 2 por 2: dois blocos altos em cantos opostos tampam os vãos atrás deles para quem olha de frente e de lado.\nFórmula: Mínimo de cubos = casas da base + cubos extras na 2ª camada para dar altura 2 em toda linha e coluna.\nPasso 1: montar a vista superior 2 × 2. As 4 casas da base exigem 1 cubo cada: 4 cubos na 1ª camada.\nPasso 2: alcançar altura 2 nas 2 colunas (frontal) e 2 linhas (lateral). Pondo 2 cubos na 2ª camada em cantos diagonais opostos, cada linha e coluna fica com altura 2.\nPasso 3: somar as camadas. 4 + 2 = 6 cubos, todos apoiados sem flutuar.\nConclusão: Mesmo com “apenas” 6 cubos, as três vistas permanecem quadrados 2 × 2, confirmando o item. Achar que só 8 servem é o descuido clássico.\nRegra rápida: Três vistas 2 × 2 comportam de 6 até 8 cubos.",
  "pegadinha": "Presumir que três vistas 2 × 2 exigem obrigatoriamente um bloco maciço de 8 cubos, desconsiderando espaços ocultos na 2ª camada.",
  "conhecimento": "Três vistas ortogonais nem sempre determinam unicamente o total de cubos de um empilhamento.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-029-1",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Diferença entre distância percorrida e deslocamento resultante",
  "dificuldade": 5,
  "raciocinio": "Somar o trajeto do desvio, calcular a distância direta pelos saldos ortogonais e subtrair os dois valores.",
  "enunciado": "Para ir do ponto A ao ponto B desviando de uma interdição, uma viatura percorre 1,4 km ao norte, 1,2 km ao oeste e 500 m ao sul. A diferença entre o trajeto percorrido e a distância em linha reta de A até B não supera 1,5 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Ao contornar uma obra, o odômetro soma tudo o que a roda girou, enquanto a linha reta seria voar direto da saída ao destino.\nFórmula: d² = v² + h² (em metros) dá a linha reta; diferença = trajeto total − d. Serve para medir quanto o desvio alongou o caminho.\nPasso 1: converter para metros e somar o desvio. 1.400 + 1.200 + 500 = 3.100 m.\nPasso 2: achar os saldos. Norte-sul: 1.400 − 500 = 900 m ao norte. Leste-oeste: 1.200 m ao oeste.\nPasso 3: calcular a linha reta. d² = 900² + 1.200² = 810.000 + 1.440.000 = 2.250.000, logo d = 1.500 m.\nPasso 4: calcular a diferença. 3.100 − 1.500 = 1.600 m = 1,6 km.\nConclusão: A diferença real é 1,6 km, que supera 1,5 km, tornando o item falso. Parar em 1,5 km confunde a linha reta com a diferença pedida.\nRegra rápida: Calcule o total e a linha reta, depois subtraia um do outro.",
  "pegadinha": "Parar na distância em linha reta (1,5 km) ou esquecer de abater os 500 m ao sul, levando a um valor que não supera 1,5 km.",
  "conhecimento": "Distância percorrida soma todos os trechos, enquanto deslocamento resultante usa Pitágoras sobre os saldos (terno 3-4-5).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-029-2",
  "materia": "rlm",
  "aula": "rlm-18",
  "topico": "Deslocamento",
  "subassunto": "Excesso percentual do desvio sobre o deslocamento resultante",
  "dificuldade": 5,
  "raciocinio": "Calcular o trajeto total, obter a distância direta pelo terno 5-12-13 e comparar o excesso com 75% da distância direta.",
  "enunciado": "Em um desvio rodoviário, uma viatura percorre 1,6 km ao sul, 2,4 km ao leste e 600 m ao norte até chegar ao destino. Nessa situação, a distância total percorrida excedeu em mais de 75% a distância em linha reta entre a origem e o destino.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Medir quanto o desvio passou da linha reta é como calcular juros sobre o preço à vista: o acréscimo é sempre comparado ao valor de referência.\nFórmula: d² = v² + h² (em metros) dá a linha reta; excesso = total − d. O percentual de excesso é sempre calculado sobre d, que é a referência.\nPasso 1: passar para metros e somar o trajeto. 1.600 + 2.400 + 600 = 4.600 m.\nPasso 2: achar os saldos. Sul-norte: 1.600 − 600 = 1.000 m ao sul. Leste: 2.400 m.\nPasso 3: achar a linha reta. d² = 1.000² + 2.400² = 1.000.000 + 5.760.000 = 6.760.000, logo d = 2.600 m.\nPasso 4: comparar o excesso com 75% de d. Excesso: 4.600 − 2.600 = 2.000 m. 75% de 2.600 = 0,75 × 2.600 = 1.950 m. Como 2.000 > 1.950, supera 75% (≈ 76,9%).\nConclusão: O trajeto excedeu em mais de 75% a linha reta, confirmando o item.\nRegra rápida: Em “excede em X%”, aplique X% sobre a distância direta, nunca sobre o total.",
  "pegadinha": "Calcular o percentual sobre o percurso total (2.000 ÷ 4.600 ≈ 43,5%) ou esquecer de subtrair os 600 m ao norte no cálculo da hipotenusa.",
  "conhecimento": "Deslocamento resultante com terno pitagórico 5-12-13 combinado com variação percentual sobre o valor de referência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-01-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Tipos de variável",
  "subassunto": "Nominal, ordinal, discreta e contínua",
  "dificuldade": 5,
  "raciocinio": "Verificar se os números 1, 2 e 3 medem quantidade real ou apenas rotulam categorias ordenadas.",
  "enunciado": "Em um registro de sinistros rodoviários, a gravidade da ocorrência é codificada como 1 (leve), 2 (moderada) ou 3 (grave), enquanto o número de veículos envolvidos é anotado por contagem. Nessa situação, ambas as variáveis classificam-se como quantitativas discretas, por assumirem exclusivamente valores inteiros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense nos números nas camisas de jogadores de um time. Embora sejam números inteiros, eles só servem como etiquetas e não faz sentido somar a camisa 1 com a camisa 2 para obter a camisa 3.\nRegra: Variável quantitativa expressa quantidade real, na qual contas fazem sentido. Quando usamos números apenas para representar categorias com ordem de intensidade, a variável continua sendo qualitativa ordinal.\nConclusão: A gravidade (leve, moderada ou grave) é qualitativa ordinal, mesmo codificada como 1, 2 e 3, pois o código 3 não vale o triplo do código 1. Apenas o número de veículos envolvidos, obtido por contagem, é quantitativa discreta. O erro vem de olhar o formato numérico do código e ignorar o significado da variável.\nRegra rápida: Código numérico que só rotula categoria nunca transforma variável qualitativa em quantitativa.",
  "pegadinha": "Confundir codificação numérica de categorias ordenadas (1, 2, 3) com variável quantitativa discreta.",
  "conhecimento": "A classificação da variável depende do significado do atributo, não do símbolo usado para registrá-lo.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-01-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Tipos de variável",
  "subassunto": "Nominal, ordinal, discreta e contínua",
  "dificuldade": 5,
  "raciocinio": "Lembrar que arredondar uma medição não altera a natureza contínua da variável.",
  "enunciado": "No levantamento de sinistros em rodovias federais, o tempo de atendimento medido por cronômetro permanece como variável quantitativa contínua, ainda que a equipe o registre arredondado para minutos inteiros, ao passo que o número de feridos por ocorrência é variável quantitativa discreta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na temperatura de uma pessoa medida no termômetro. Mesmo que alguém anote só o número inteiro, como 37 °C ou 38 °C, a temperatura real pode assumir qualquer valor quebrado no meio, como 37,4 °C.\nRegra: A classificação depende da natureza do fenômeno, não da precisão do aparelho nem do arredondamento. Variável quantitativa contínua nasce de medição em escala sem saltos (tempo, massa, velocidade). Variável quantitativa discreta nasce de contagem de unidades inteiras (feridos, veículos).\nConclusão: O tempo de atendimento provém de medição contínua, por isso permanece quantitativa contínua mesmo registrado em minutos inteiros. Já o número de feridos resulta de contagem exata, sendo quantitativa discreta. As duas partes da afirmação estão de acordo com a teoria.\nRegra rápida: Arredondar uma medida não a torna discreta; pergunte sempre se o dado vem de medição (contínua) ou de contagem (discreta).",
  "pegadinha": "Achar que o arredondamento para valores inteiros transforma uma variável contínua em discreta.",
  "conhecimento": "Contínua refere-se à escala teórica de medição; discreta refere-se a valores enumeráveis de contagem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-02-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Distribuição de frequências",
  "subassunto": "Frequência relativa acumulada",
  "dificuldade": 5,
  "raciocinio": "Somar todas as frequências desde o zero até 2 infrações e dividir pelo total de 50 veículos.",
  "enunciado": "Em 50 abordagens, registrou-se o número de infrações por veículo: 0 em 14 veículos, 1 em 16, 2 em 11, 3 em 6 e 4 em 3. Com base nesses dados, a frequência relativa acumulada correspondente a até 2 infrações é inferior a 80%, sendo a frequência relativa de veículos com pelo menos 2 infrações igual a 40%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no extrato acumulado de gastos até o dia 20 do mês: ele junta tudo o que você gastou desde o dia 1, sem deixar o começo de fora.\nFórmula: Frequência relativa acumulada até k = (soma das frequências absolutas de 0 até k) ÷ N, onde N é o total de veículos (50). Ela mede a parcela acumulada do grupo.\nPasso 1: conferir o total de veículos. 14 + 16 + 11 + 6 + 3 = 50.\nPasso 2: somar os veículos com até 2 infrações (0, 1 e 2). 14 + 16 + 11 = 41 veículos.\nPasso 3: calcular a frequência relativa acumulada até 2. 41 ÷ 50 = 0,82 = 82%.\nPasso 4: somar os veículos com pelo menos 2 infrações (2, 3 e 4). 11 + 6 + 3 = 20; 20 ÷ 50 = 0,40 = 40%.\nConclusão: A segunda parte (40%) confere, mas a acumulada até 2 infrações é 82%, e não inferior a 80%. O erro típico é esquecer os 14 veículos com 0 infração (27 ÷ 50 = 54%) ou parar em 1 infração (60%).\nRegra rápida: Frequência acumulada sempre começa na primeira linha (incluindo o zero) e soma tudo até o limite pedido.",
  "pegadinha": "Misturar uma segunda afirmação verdadeira (40%) com uma acumulada falsa (82% contra inferior a 80%) que pega quem esquece a linha do zero.",
  "conhecimento": "Frequência relativa acumulada soma todas as frequências desde o menor valor até o ponto de interesse.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-03-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "População e amostra",
  "subassunto": "Parâmetro e estatística",
  "dificuldade": 5,
  "raciocinio": "Distinguir estatística amostral de parâmetro populacional e lembrar que aleatoriedade não elimina erro amostral.",
  "enunciado": "Para estimar a velocidade média de todos os veículos que trafegam em um trecho de rodovia federal em determinado mês, fiscalizaram-se 800 veículos selecionados aleatoriamente, obtendo-se média de 92 km/h. Esse valor constitui um parâmetro populacional, pois a seleção aleatória elimina o erro amostral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em provar uma colherada bem mexida de uma panela de sopa. Mexer bem evita pegar só o fundo, mas o gosto da colher ainda é uma estimativa, não a panela inteira.\nRegra: Parâmetro é a medida calculada com toda a população. Estatística é a medida calculada na amostra para estimar o parâmetro. A seleção aleatória reduz o viés (tendência torta), mas o erro amostral só desaparece no censo.\nConclusão: Os 800 veículos são apenas uma amostra dos veículos do mês, logo 92 km/h é uma estatística amostral, e não um parâmetro populacional. Além disso, sortear aleatoriamente não elimina o erro amostral; apenas permite medi-lo e controlá-lo. O erro está em confundir amostra bem sorteada com população inteira.\nRegra rápida: Parâmetro pertence à população inteira; estatística vem da amostra, e erro amostral só zera no censo.",
  "pegadinha": "Usar o tamanho expressivo (800) e a seleção aleatória para disfarçar a troca de estatística por parâmetro e a falsa eliminação do erro amostral.",
  "conhecimento": "Amostragem aleatória combate o viés de seleção, mas não transforma estatística em parâmetro nem zera o erro amostral.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-03-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "População e amostra",
  "subassunto": "Parâmetro e estatística",
  "dificuldade": 5,
  "raciocinio": "Confirmar que a palavra somente é exata na definição de parâmetro populacional e censo.",
  "enunciado": "A média aritmética obtida em um levantamento classifica-se como parâmetro populacional somente quando calculada a partir da totalidade dos elementos da população de interesse, configurando censo; obtida de uma fração desses elementos, ainda que volumosa, classifica-se como estatística amostral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine conferir o estoque de uma loja contando cada produto em todas as prateleiras (censo) versus contar só três prateleiras grandes para ter uma ideia (amostra).\nRegra: Por definição estatística, o levantamento que inclui 100% da população é um censo, e qualquer medida resumo obtida nele (como a média) é um parâmetro. Qualquer subconjunto da população, por maior que seja, forma uma amostra, e a medida calculada nele é uma estatística.\nConclusão: A restrição indicada por “somente” é rigorosamente verdadeira: a média só recebe a classificação técnica de parâmetro quando calculada sobre toda a população (censo). Em qualquer fração dela, mesmo muito grande, trata-se de estatística amostral.\nRegra rápida: População inteira (censo) gera parâmetro; parte da população (amostra, grande ou pequena) gera estatística.",
  "pegadinha": "Desconfiar automaticamente da palavra “somente” em uma definição técnica realmente restritiva.",
  "conhecimento": "Parâmetro e estatística são conceitos mutuamente exclusivos definidos pela abrangência do levantamento (censo ou amostra).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-04-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Séries estatísticas",
  "subassunto": "Identificar o que varia",
  "dificuldade": 5,
  "raciocinio": "Identificar qual dos três elementos (tempo, espaço, espécie) muda de linha para linha na tabela.",
  "enunciado": "Uma tabela que informa, por unidade da federação, o total de autuações por excesso de velocidade registradas no ano de 2025 configura série estatística geográfica, e não série temporal nem conjugada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um quadro que mostra quantas entregas de um único produto foram feitas em cada bairro em uma mesma sexta-feira. O dia e o produto não mudam; só o lugar muda.\nRegra: Toda série estatística envolve três elementos: tempo (época), espaço (local) e espécie (fato). A série recebe o nome do elemento que varia. Se só o local muda, é geográfica; se dois ou mais mudam ao mesmo tempo, é conjugada (mista).\nConclusão: Na tabela citada, o ano é fixo (2025) e o fato é fixo (excesso de velocidade). Apenas o local varia (cada unidade da federação). Por isso, trata-se exclusivamente de série geográfica, não sendo temporal nem conjugada.\nRegra rápida: Aparecer um ano único no título não torna a série temporal; só olhe o que muda de uma linha para outra.",
  "pegadinha": "Ver o ano de 2025 e o tipo de infração citados na tabela e achar que a série é temporal ou conjugada.",
  "conhecimento": "Na série geográfica (espacial ou territorial), tempo e espécie permanecem constantes enquanto varia o espaço.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-05-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Histograma",
  "subassunto": "Densidade de frequência",
  "dificuldade": 5,
  "raciocinio": "Calcular a densidade de cada classe dividindo frequência pela largura e fazer a razão na ordem pedida (2ª ÷ 1ª).",
  "enunciado": "Em um histograma de velocidades cuja área de cada barra é proporcional à frequência absoluta, a classe 70 ⊢ 80 km/h contém 24 veículos e a classe 80 ⊢ 110 km/h contém 48 veículos. Nessas condições, a altura da barra da segunda classe equivale a 150% da altura da barra da primeira.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em dois pátios de estacionamento: um estreito com 24 carros e outro três vezes mais largo com 48 carros. Apesar de ter mais carros no total, o pátio largo fica menos lotado por metro.\nFórmula: d = f ÷ h, onde d é a densidade (altura da barra, em veículos por km/h), f é a frequência (veículos) e h é a amplitude da classe (km/h). Serve porque barras de larguras diferentes usam a área para mostrar a quantidade.\nPasso 1: amplitude e altura da 1ª classe. h1 = 80 − 70 = 10 km/h; d1 = 24 ÷ 10 = 2,4.\nPasso 2: amplitude e altura da 2ª classe. h2 = 110 − 80 = 30 km/h; d2 = 48 ÷ 30 = 1,6.\nPasso 3: razão da 2ª em relação à 1ª. 1,6 ÷ 2,4 = 2/3 ≈ 66,7%.\nConclusão: A 2ª barra é mais baixa (66,7% da 1ª), não 150%. O valor 150% vem do descuido de inverter a divisão (2,4 ÷ 1,6 = 1,5 = 150%).\nRegra rápida: Com classes de larguras diferentes, altura é frequência dividida pela largura; verifique sempre qual barra vai no numerador.",
  "pegadinha": "Inverter a razão entre as densidades (1ª ÷ 2ª = 150%) em vez de calcular a 2ª em relação à 1ª (66,7%).",
  "conhecimento": "Em histogramas com amplitudes desiguais, a altura da barra representa a densidade de frequência (f ÷ h).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-19-06-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Gráfico de setores",
  "subassunto": "Do ângulo à quantidade",
  "dificuldade": 5,
  "raciocinio": "Converter 63° em fração de 360°, multiplicar por 320 e subtrair os 12,5% de 320.",
  "enunciado": "Em um gráfico de setores que representa 320 ocorrências de um posto rodoviário, o setor de ultrapassagem proibida mede 63° e o de embriaguez ao volante corresponde a 12,5% do total. Nessa situação, o número de ocorrências de ultrapassagem proibida supera o de embriaguez em exatamente 16 registros.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma pizza cortada em 360 fatias bem fininhas representando todas as 320 ocorrências. Um setor de 63° pega 63 dessas 360 fatias.\nFórmula: Quantidade = (ângulo ÷ 360°) × N, onde ângulo está em graus e N é o total de ocorrências (320). Ela converte a abertura do setor na parcela real do total.\nPasso 1: achar a fração de ultrapassagem proibida. 63 ÷ 360 = 0,175 (ou 17,5%).\nPasso 2: calcular as ocorrências de ultrapassagem. 0,175 × 320 = 56 ocorrências.\nPasso 3: calcular as ocorrências de embriaguez. 12,5% = 0,125; 0,125 × 320 = 40 ocorrências.\nPasso 4: fazer a diferença entre os dois tipos. 56 − 40 = 16 registros.\nConclusão: Ultrapassagem (56) supera embriaguez (40) em exatamente 16 registros, confirmando a afirmação.\nRegra rápida: No gráfico de setores, divida os graus sempre por 360° para achar a fração antes de multiplicar pelo total.",
  "pegadinha": "Ler 63° como 63 ocorrências ou dividir por 180° em vez de 360°, obtendo diferença falsa.",
  "conhecimento": "A proporção de um setor equivale à razão entre seu ângulo central e 360°.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-01-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Tipos de variável",
  "dificuldade": 5,
  "raciocinio": "Conferir todas as quatro classificações em sequência e notar que escolaridade possui ordem natural.",
  "enunciado": "No cadastro de servidores públicos federais, as variáveis nível de escolaridade, número de dependentes, massa corporal e tipo sanguíneo classificam-se, respectivamente, como qualitativa nominal, quantitativa discreta, quantitativa contínua e qualitativa nominal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na diferença entre a cor da camiseta de uma equipe (não existe cor “maior” que outra) e as medalhas de um pódio (ouro, prata e bronze seguem uma ordem clara).\nRegra: Variável qualitativa nominal agrupa categorias sem hierarquia natural. Qualitativa ordinal agrupa categorias com ordem definida. Quantitativa discreta vem de contagem; quantitativa contínua vem de medição.\nConclusão: Número de dependentes (discreta), massa corporal (contínua) e tipo sanguíneo (nominal) estão corretos, mas o nível de escolaridade possui progressão natural (fundamental, médio, superior), sendo qualitativa ordinal, e não nominal. O descuido está em achar que toda variável em palavras é nominal.\nRegra rápida: Toda variável em categorias pede uma segunda pergunta: existe ordem natural? Se sim, é ordinal; se não, é nominal.",
  "pegadinha": "Acertar três das quatro variáveis e esconder o erro na primeira, chamando escolaridade (ordinal) de nominal.",
  "conhecimento": "Nível de escolaridade possui ordenação intrínseca, caracterizando variável qualitativa ordinal.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-07-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Tabela de frequências",
  "dificuldade": 5,
  "raciocinio": "Calcular média ponderada, mediana pelas posições 25ª e 26ª na frequência acumulada e moda pela maior frequência.",
  "enunciado": "Em uma unidade com 50 servidores, o número de dependentes distribui-se em: 0 (10 servidores), 1 (15), 2 (12), 3 (8) e 4 (5). Nesse conjunto, a média aritmética supera a mediana, a qual é estritamente maior que a moda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em 50 pessoas numa fila por número de dependentes. A média divide o total igualmente; a mediana fica no meio exato da fila; a moda é o valor mais repetido.\nFórmula: Média = soma de (x × f) ÷ N, onde x é o valor, f é a frequência e N = 50. Para N par, a mediana é a média das posições N ÷ 2 e (N ÷ 2) + 1.\nPasso 1: calcular a soma ponderada e a média. (0 × 10) + (1 × 15) + (2 × 12) + (3 × 8) + (4 × 5) = 0 + 15 + 24 + 24 + 20 = 83; média = 83 ÷ 50 = 1,66.\nPasso 2: montar a acumulada para achar o 25º e o 26º valores. Até 0: 10; até 1: 10 + 15 = 25 (25º é 1); até 2: 25 + 12 = 37 (26º é 2). Mediana = (1 + 2) ÷ 2 = 1,5.\nPasso 3: identificar a moda. O valor com maior frequência (15 servidores) é 1 dependente.\nConclusão: Temos média 1,66 > mediana 1,5 > moda 1, confirmando exatamente a ordem afirmada.\nRegra rápida: Em tabela, a moda é o valor da 1ª coluna (nunca a frequência), e na mediana com N par confira os dois termos centrais.",
  "pegadinha": "Trocar a moda pelo número 15 (sua frequência) ou tomar a mediana como 2 (ignorando as frequências), invertendo a desigualdade.",
  "conhecimento": "Em tabelas de frequências, as frequências funcionam como pesos na média e determinam a posição acumulada da mediana.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-07-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Tabela de frequências",
  "dificuldade": 5,
  "raciocinio": "Conferir a média ponderada e lembrar que, para N = 40 (par), a mediana exige a média entre o 20º e o 21º termos.",
  "enunciado": "Em 40 plantões de fiscalização, o número de veículos retidos por turno foi: 0 em 6 plantões, 1 em 14, 2 em 9, 3 em 7 e 4 em 4. Nessa distribuição, a média é 1,725 veículos por plantão e a mediana é igual a 1 veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma fila com 40 pessoas em ordem crescente: não existe uma pessoa única bem no meio; o centro fica exatamente entre a 20ª e a 21ª pessoa.\nFórmula: Média = soma de (x × f) ÷ N, com N = 40 plantões. Para N par, a mediana é (valor da posição 20 + valor da posição 21) ÷ 2.\nPasso 1: calcular a soma ponderada e a média. (0 × 6) + (1 × 14) + (2 × 9) + (3 × 7) + (4 × 4) = 0 + 14 + 18 + 21 + 16 = 69; média = 69 ÷ 40 = 1,725.\nPasso 2: calcular a frequência acumulada. Até 0: 6 plantões; até 1: 6 + 14 = 20 plantões; até 2: 20 + 9 = 29 plantões.\nPasso 3: achar a mediana. O 20º valor é 1 e o 21º valor já está na linha do 2. Mediana = (1 + 2) ÷ 2 = 1,5.\nConclusão: A média (1,725) está correta, mas a mediana é 1,5, e não 1. O erro vem de parar na posição N ÷ 2 = 20 (que cai no limite exato do valor 1) sem tirar a média com o 21º termo.\nRegra rápida: Se N ÷ 2 bater exatamente no fim de uma linha da acumulada, a mediana será a média desse valor com o da linha seguinte.",
  "pegadinha": "Acertar a média exata (1,725) e usar só a posição N ÷ 2 (20º termo = 1) como mediana quando o corte cai na fronteira entre dois valores.",
  "conhecimento": "Para total par de observações, a mediana é sempre a média aritmética dos termos de posições N ÷ 2 e (N ÷ 2) + 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-01-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Séries estatísticas",
  "dificuldade": 5,
  "raciocinio": "Verificar quantos elementos variam na tabela: ano (tempo) e região (espaço) variam juntos.",
  "enunciado": "Uma tabela que exibe o número de roubos de veículos no País entre 2020 e 2025, detalhado simultaneamente por ano e por região, constitui série estatística especificativa, já que o fenômeno analisado é um tipo determinado de crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense num calendário de chuvas que mostra ao mesmo tempo cada mês nas linhas e cada bairro nas colunas. O tipo de dado (chuva) não muda; o que muda são o tempo e o lugar juntos.\nRegra: A série especificativa ocorre quando tempo e local ficam fixos e varia apenas o tipo do fenômeno (espécie). Quando dois ou mais elementos variam ao mesmo tempo, forma-se uma série conjugada (também chamada mista).\nConclusão: Como o tipo de crime está fixo (só roubo de veículos) e variam simultaneamente o ano (tempo) e a região (espaço), a tabela é uma série conjugada (temporal e geográfica), e não especificativa. O erro nasce de confundir ter um fenômeno específico fixo com variar o tipo de fenômeno.\nRegra rápida: Na série especificativa, o tipo de fato muda de linha em linha; se dois fatores mudam juntos, a série é conjugada.",
  "pegadinha": "Usar a expressão “tipo determinado de crime” como falso motivo para classificar uma série conjugada como especificativa.",
  "conhecimento": "Séries com variação simultânea de dois elementos (tempo e espaço) classificam-se como conjugadas ou mistas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-01-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Séries estatísticas",
  "dificuldade": 5,
  "raciocinio": "Checar o elemento variável de cada tabela e lembrar que cronológica é sinônimo de série temporal.",
  "enunciado": "Enquanto uma tabela com o total de ocorrências registradas no País em 2025, discriminadas por natureza da infração, configura série especificativa, outra que apresenta o total mensal de abordagens em um posto rodoviário ao longo de 2025 configura série cronológica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa nota fiscal que separa o total de um único dia por tipo de produto (muda a espécie) e numa conta de luz que mostra o consumo da mesma casa mês a mês (muda o tempo).\nRegra: Na série especificativa (ou específica), tempo e lugar ficam fixos enquanto varia a espécie do fato. Na série temporal — também chamada histórica ou cronológica —, lugar e fato ficam fixos enquanto varia o tempo.\nConclusão: Na primeira tabela, o local (o País) e o ano (2025) são fixos e varia a natureza da infração: série especificativa. Na segunda, o local (um posto) e o fato (abordagens) são fixos e variam os meses de 2025: série temporal ou cronológica. Ambas as classificações estão corretas.\nRegra rápida: Série temporal também aparece na prova como histórica ou cronológica; verifique se apenas o tempo varia.",
  "pegadinha": "Trocar o nome usual “temporal” pelo sinônimo técnico “cronológica” e colocar “2025” nas duas tabelas para gerar dúvida.",
  "conhecimento": "Série cronológica é sinônimo de série temporal ou histórica, caracterizada pela variação exclusiva do fator tempo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-02-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Gráfico de setores",
  "dificuldade": 5,
  "raciocinio": "Converter 54° em porcentagem dividindo por 360°, achar o percentual restante e converter de volta em graus.",
  "enunciado": "Em um gráfico de setores sobre sinistros rodoviários, colisão traseira corresponde a 38%, saída de pista a 22%, atropelamento a um setor de 54° e o restante a outros sinistros. Nessas condições, o setor relativo a outros sinistros possui ângulo central inferior a 85°.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em uma torta inteira de 100% que também pode ser medida como um relógio de 360 marcas. Antes de somar pedaços, tudo precisa estar na mesma unidade.\nFórmula: Percentual = (ângulo ÷ 360°) × 100% e Ângulo = percentual × 360°. Serve para alternar entre graus e porcentagem na volta completa.\nPasso 1: converter 54° de atropelamento em percentual. 54 ÷ 360 = 0,15 = 15%.\nPasso 2: somar os três setores conhecidos. 38% + 22% + 15% = 75%.\nPasso 3: achar o percentual de outros sinistros. 100% − 75% = 25%.\nPasso 4: converter 25% em graus. 0,25 × 360° = 90°.\nConclusão: O setor de outros sinistros mede 90°, e não menos que 85°. Quem divide 54° por 180° (achando 30%) calcula apenas 10% (36°) para o restante e cai na armadilha.\nRegra rápida: Nunca some porcentagem com graus; converta os graus dividindo por 360° e, no final, multiplique o resto por 360°.",
  "pegadinha": "Usar 180° como volta completa ao converter 54° (ou confundir 54° diretamente) e concluir que o ângulo restante fica abaixo de 85°.",
  "conhecimento": "A volta completa do gráfico de setores equivale a 100% e a 360°, permitindo converter qualquer fração entre as duas escalas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-03-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Número e amplitude das classes",
  "dificuldade": 5,
  "raciocinio": "Calcular k = √64 e dividir a amplitude total (máximo − mínimo), não o valor máximo isolado, por k.",
  "enunciado": "Em um levantamento de 64 tempos de atendimento, com mínimo de 16 minutos e máximo de 80 minutos, o histograma construído com número de classes igual à raiz quadrada do total de observações e classes de igual amplitude cobrindo todo o intervalo observado terá 8 classes de amplitude igual a 10 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine medir uma fita colocada na régua da marca 16 cm até a marca 80 cm. O tamanho dela não é 80 cm, mas sim a distância entre onde começa e onde termina.\nFórmula: k = √n (número de classes, com n = 64 dados), AT = máximo − mínimo (amplitude total, em minutos) e h = AT ÷ k (amplitude de cada classe). Serve para repartir o intervalo real em faixas iguais.\nPasso 1: achar o número de classes. k = √64 = 8 classes.\nPasso 2: calcular a amplitude total. AT = 80 − 16 = 64 minutos.\nPasso 3: dividir pela quantidade de classes. h = 64 ÷ 8 = 8 minutos.\nConclusão: O histograma tem 8 classes, mas a amplitude de cada classe é 8 minutos, e não 10 minutos. O número 10 surge do descuido de dividir o valor máximo (80 ÷ 8 = 10) sem descontar o mínimo (16).\nRegra rápida: Amplitude total é sempre maior menos menor; nunca divida só o maior valor pelo número de classes.",
  "pegadinha": "Acertar o número de classes (8) e obter a amplitude 10 dividindo apenas o valor máximo (80) por 8.",
  "conhecimento": "A amplitude de classe em distribuição uniforme é dada pela razão entre a amplitude total (máx − mín) e o número de classes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-03-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Número e amplitude das classes",
  "dificuldade": 5,
  "raciocinio": "Calcular k = √49, amplitude de classe (122 − 52) ÷ 7, montar até a 3ª classe e tirar seu ponto médio.",
  "enunciado": "Ao distribuir 49 medições de velocidade, variando de 52 km/h a 122 km/h, em classes de mesma amplitude cujo número equivale à raiz quadrada do total de dados, cobrindo exatamente do menor ao maior valor, a terceira classe apresenta ponto médio igual a 77 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa estante que começa na altura 52 cm e termina em 122 cm, dividida em prateleiras iguais. Para saber o meio da 3ª prateleira, primeiro descobrimos a altura de cada degrau.\nFórmula: k = √n, h = (máximo − mínimo) ÷ k e ponto médio = (limite inferior + limite superior) ÷ 2, todos em km/h. Elas definem as faixas e o centro de cada uma.\nPasso 1: número de classes. k = √49 = 7 classes.\nPasso 2: amplitude total e de cada classe. AT = 122 − 52 = 70 km/h; h = 70 ÷ 7 = 10 km/h.\nPasso 3: listar as três primeiras classes. 1ª: 52 a 62; 2ª: 62 a 72; 3ª: 72 a 82 km/h.\nPasso 4: calcular o ponto médio da 3ª classe. (72 + 82) ÷ 2 = 154 ÷ 2 = 77 km/h.\nConclusão: O ponto médio da terceira classe é exatamente 77 km/h, confirmando a afirmação.\nRegra rápida: Ache k = √n, descubra a largura h com (máximo − mínimo) ÷ k e avance os degraus até a classe pedida.",
  "pegadinha": "Errar o limite da 3ª classe ao somar 3 × h em vez de 2 × h no limite inferior ou esquecer de descontar 52 na amplitude.",
  "conhecimento": "O ponto médio de uma classe é a média aritmética de seus limites inferior e superior.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-04-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Densidade de frequência",
  "dificuldade": 5,
  "raciocinio": "Calcular a área (largura × altura) de cada barra para obter a frequência relativa e multiplicar por 200.",
  "enunciado": "Em um histograma de densidade de frequência relativa referente a 200 medições, há três classes: de 0 a 10 com altura 0,025; de 10 a 30 com altura 0,020; e de 30 a 65 com altura 0,010. Nesse conjunto, a classe com a barra mais baixa reúne 20 medições a mais do que a classe com a barra mais alta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em dois tapetes retangulares no chão: um estreito e comprido pode cobrir menos área do que outro bem largo e curtinho. No histograma, quem manda é a área, não a altura.\nFórmula: Frequência relativa = largura × altura (área da barra) e quantidade = frequência relativa × N, com N = 200 medições.\nPasso 1: barra mais alta (0 a 10, altura 0,025). Largura = 10 − 0 = 10; área = 10 × 0,025 = 0,25 (25%); quantidade = 0,25 × 200 = 50 medições.\nPasso 2: barra mais baixa (30 a 65, altura 0,010). Largura = 65 − 30 = 35; área = 35 × 0,010 = 0,35 (35%); quantidade = 0,35 × 200 = 70 medições.\nPasso 3: conferir a classe do meio (10 a 30) e a diferença. Meio = 20 × 0,020 = 0,40 (80 medições; soma 50 + 80 + 70 = 200). Diferença = 70 − 50 = 20 medições.\nConclusão: A classe de barra mais baixa tem 70 medições e a de barra mais alta tem 50, ou seja, 20 medições a mais.\nRegra rápida: Em histograma de densidade, sempre multiplique largura pela altura; a barra mais alta pode ter menos dados.",
  "pegadinha": "Julgar pelo senso comum visual que a barra mais baixa jamais poderia reunir mais observações do que a barra mais alta.",
  "conhecimento": "No histograma de densidade de frequência relativa, a frequência relativa de cada classe corresponde à área do retângulo (base × altura).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-04-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Densidade de frequência",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a soma igual a 1 pertence às áreas das barras, não às suas alturas.",
  "enunciado": "Em qualquer histograma construído com densidade de frequência relativa no eixo vertical, a soma das alturas das barras é sempre igual a 1, independentemente de as classes possuírem amplitudes iguais ou distintas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em vários tanques retangulares que, somados, guardam exatamente 1 litro de água. Se você alargar os tanques, o nível da água baixa; o volume total continua 1 litro, mas a soma das alturas muda.\nRegra: No histograma de densidade de frequência relativa, a área de cada barra (largura × altura) representa a frequência relativa da classe. Por isso, a soma das áreas de todas as barras é sempre igual a 1 (100%), e não a soma das alturas.\nConclusão: A soma das alturas só igualaria 1 no caso particular de todas as classes terem largura igual a 1. Com amplitudes maiores (como 10 ou 20), a soma das alturas fica bem menor que 1. O erro está em trocar “áreas” por “alturas”.\nRegra rápida: Em histograma de densidade relativa, o que sempre soma 1 é a área total das barras, nunca a soma das alturas.",
  "pegadinha": "Trocar a palavra “áreas” por “alturas” numa propriedade geral muito cobrada sobre histogramas de densidade.",
  "conhecimento": "A soma das áreas (e não das alturas) de um histograma de densidade de frequência relativa é sempre igual a 1.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-05-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Ramos e folhas",
  "dificuldade": 5,
  "raciocinio": "Ler os 16 valores ordenados, fazer a média entre o 8º e o 9º termos (que mudam de ramo) e identificar o valor mais repetido.",
  "enunciado": "O diagrama de ramos e folhas a seguir representa o total mensal de autuações de 16 equipes, sendo o ramo a dezena e a folha a unidade: 1 | 3 6 9; 2 | 1 4 4 8 9; 3 | 2 5 7 7 7; 4 | 1 4 8. Nesse conjunto, a mediana equivale a 30,5 e a moda é igual a 37.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense num arquivo com quatro gavetas numeradas pelas dezenas (10, 20, 30 e 40), em que cada ficha dentro da gaveta traz a unidade em ordem crescente.\nFórmula: Para N = 16 dados (par), mediana = (8º valor + 9º valor) ÷ 2. A moda é o número completo (ramo + folha) que mais se repete.\nPasso 1: listar os 16 valores em ordem. 13, 16, 19, 21, 24, 24, 28, 29, 32, 35, 37, 37, 37, 41, 44, 48.\nPasso 2: localizar o 8º e o 9º termos. O 8º é a última folha do ramo 2 (29) e o 9º é a primeira folha do ramo 3 (32).\nPasso 3: calcular a mediana. (29 + 32) ÷ 2 = 61 ÷ 2 = 30,5.\nPasso 4: identificar a moda. A folha 7 aparece três vezes no ramo 3, indicando três valores iguais a 37.\nConclusão: A mediana é 30,5 e a moda é 37, exatamente como afirma o enunciado.\nRegra rápida: No diagrama de ramos e folhas, conte cada folha como um dado e junte sempre o ramo com a folha ao ler o valor.",
  "pegadinha": "Pegar só o 8º termo (29) ou só o 9º (32) porque eles estão em ramos diferentes, ou ler a moda como 7 em vez de 37.",
  "conhecimento": "O diagrama de ramos e folhas preserva todos os dados ordenados, facilitando a leitura direta de mediana e moda.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-05-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Ramos e folhas",
  "dificuldade": 5,
  "raciocinio": "Calcular a amplitude (maior − menor) e contar todas as folhas (inclusive repetidas) acima de 30 sobre o total de 20 folhas.",
  "enunciado": "No diagrama de ramos e folhas 1 | 2 5 5 8; 2 | 0 3 6 7 9; 3 | 1 4 4 4 6 8; 4 | 0 2 5 7 9, no qual o ramo indica a dezena e a folha a unidade, a amplitude total dos dados é 37 e exatamente 50% das observações superam o valor 30.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em quatro caixas de ferramentas onde cada caixa guarda quantidades diferentes de peças. Duas caixas não significam metade das peças se elas estiverem mais cheias que as outras duas.\nFórmula: Amplitude total = maior − menor. Percentual = (folhas acima de 30 ÷ total de folhas) × 100%.\nPasso 1: achar a amplitude total. Menor = 12; maior = 49; amplitude = 49 − 12 = 37.\nPasso 2: contar o total de observações (todas as folhas, inclusive repetidas). 4 + 5 + 6 + 5 = 20 observações.\nPasso 3: contar as observações maiores que 30 (ramos 3 e 4). 6 + 5 = 11 observações.\nPasso 4: calcular o percentual. 11 ÷ 20 = 0,55 = 55%.\nConclusão: A amplitude (37) está certa, mas 55% dos dados superam 30, e não 50%. O erro vem de olhar 2 ramos em 4 (2 ÷ 4 = 50%) ou ignorar as folhas repetidas do 34.\nRegra rápida: Em ramos e folhas, conte sempre as folhas uma a uma (inclusive repetições), nunca a quantidade de ramos.",
  "pegadinha": "Olhar que 2 dos 4 ramos estão acima de 30 e assumir 50%, ignorando que os ramos têm quantidades desiguais de folhas.",
  "conhecimento": "Cada folha representa uma observação individual; proporções devem ser calculadas sobre o total de folhas, não de ramos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-06-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Frequência acumulada",
  "dificuldade": 5,
  "raciocinio": "Subtrair as acumuladas (88% − 36%), aplicar sobre 250 motoristas e localizar onde a curva cruza 50%.",
  "enunciado": "A ogiva de uma pesquisa com 250 motoristas sobre o tempo de viagem indica frequências relativas acumuladas de 12% até 2 h, 36% até 4 h, 68% até 6 h, 88% até 8 h e 100% até 10 h. Nessa distribuição, 130 motoristas registraram tempo entre 4 h e 8 h, e a mediana situa-se na faixa de 4 h a 6 h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense no hodômetro do carro marcando a distância acumulada desde a saída. Para saber quanto você rodou entre o ponto das 4 h e o das 8 h, você subtrai a marca menor da maior.\nFórmula: Frequência da faixa = acumulada no limite superior − acumulada no limite inferior; quantidade = percentual × N (N = 250). A mediana fica na faixa em que a acumulada cruza 50%.\nPasso 1: achar o percentual entre 4 h e 8 h. 88% − 36% = 52%.\nPasso 2: converter 52% em número de motoristas. 0,52 × 250 = 130 motoristas.\nPasso 3: localizar a classe mediana (50% acumulado). Até 4 h há 36% (ainda não chegou a 50%); até 6 h há 68% (ultrapassou 50%). Logo, a mediana está entre 4 h e 6 h.\nConclusão: Tanto a quantidade de 130 motoristas quanto a faixa mediana de 4 h a 6 h conferem com a ogiva.\nRegra rápida: Na ogiva, para isolar uma faixa subtraia as acumuladas das pontas; a mediana fica onde a curva passa pelos 50%.",
  "pegadinha": "Ler 88% direto em vez de subtrair 36%, ou confundir a faixa mediana com o meio geométrico do eixo (entre 4 h e 6 h versus 50% acumulado).",
  "conhecimento": "A ogiva apresenta frequências acumuladas; intervalos intermediários exigem subtração, e a mediana corresponde ao acumulado de 50%.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-09-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Escolha do gráfico",
  "dificuldade": 5,
  "raciocinio": "Verificar qual gráfico suporta múltiplos valores no eixo vertical para um mesmo valor no eixo horizontal.",
  "enunciado": "Enquanto o histograma é adequado para representar a distribuição de estaturas agrupadas em intervalos contínuos de classe, o gráfico de linhas constitui a representação mais apropriada para analisar a relação entre idade e remuneração de servidores, mesmo quando vários servidores de mesma idade recebem valores distintos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense na diferença entre o traço de um batimento cardíaco no monitor (um único valor a cada segundo) e um céu estrelado com vários pontos espalhados numa mesma coluna vertical.\nRegra: O histograma retrata a distribuição de uma variável quantitativa contínua agrupada em classes. Já para analisar a relação entre duas variáveis quantitativas com vários valores possíveis de Y para o mesmo X (como idade e remuneração), usa-se o gráfico de dispersão, e não o gráfico de linhas.\nConclusão: A primeira parte sobre o histograma está certa, mas ligar vários salários diferentes de uma mesma idade com um gráfico de linhas geraria zigue-zagues verticais sem sentido; o gráfico correto é o de dispersão. O erro está em confundir gráfico de linhas com dispersão.\nRegra rápida: Evolução de um valor por período pede gráfico de linhas; relação entre duas variáveis quantitativas pede gráfico de dispersão.",
  "pegadinha": "Iniciar com a definição correta de histograma e trocar gráfico de dispersão por gráfico de linhas na segunda metade.",
  "conhecimento": "O gráfico de dispersão é o instrumento adequado para visualizar a correlação entre duas variáveis quantitativas.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-09-2",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Escolha do gráfico",
  "dificuldade": 5,
  "raciocinio": "Conferir a finalidade exclusiva do gráfico de setores (partes de um todo) e o formato contíguo das barras do histograma.",
  "enunciado": "O gráfico de setores é inadequado para representar a evolução mensal de uma série temporal, devendo restringir-se à visualização da participação proporcional de categorias mutuamente exclusivas em um todo, enquanto o histograma emprega retângulos contíguos para retratar frequências de variáveis quantitativas agrupadas em classes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine o orçamento doméstico dividido em fatias de uma pizza (cada despesa ocupa sua parte de 100%, sem sobrepor outra) versus tijolos encostados sem espaço numa parede representando faixas contínuas de medida.\nRegra: O gráfico de setores exibe partes proporcionais de um único total (categorias mutuamente exclusivas que somam 100%), sendo inadequado para séries temporais (que pedem gráfico de linhas). O histograma usa retângulos encostados (contíguos) justamente para indicar continuidade entre as classes.\nConclusão: As duas afirmações descrevem com rigor as propriedades técnicas: setores não servem para evolução mensal, e o histograma emprega barras contíguas para variáveis quantitativas em classes.\nRegra rápida: Setores mostram partes de um todo (100%); linhas mostram evolução no tempo; histograma tem barras encostadas para classes contínuas.",
  "pegadinha": "Desconfiar da restrição categórica (“inadequado”, “restringir-se”) sobre o gráfico de setores ao misturá-la com a definição formal de histograma.",
  "conhecimento": "Gráfico de setores exige partes mutuamente exclusivas de um todo; histograma usa retângulos contíguos por retratar intervalos contínuos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-10-1",
  "materia": "rlm",
  "aula": "rlm-19",
  "topico": "Estatística descritiva",
  "subassunto": "Completar a tabela",
  "dificuldade": 5,
  "raciocinio": "Subtrair as acumuladas para achar a faixa 20 a 40 e aplicar a regra do intervalo fechado à esquerda e aberto à direita.",
  "enunciado": "Em uma tabela de 50 atendimentos em minutos (fi = frequência; Fac = acumulada), tem-se: 0 ⊢ 10 (fi = 6; Fac = 6), 10 ⊢ 20 (Fac = 15), 20 ⊢ 30 (fi = 13), 30 ⊢ 40 (Fac = 40) e 40 ⊢ 50 (fi = 10; Fac = 50). Nessa tabela, 50% dos atendimentos duraram de 20 a menos de 40 minutos, e um registro de exatamente 30 minutos pertence à quarta classe.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa fila de entrada dividida por faixas de horário (9h às 10h e 10h às 11h): quem chega exatamente às 10h entra na turma que começa às 10h, não na que encerrou antes.\nFórmula: fi = Fac da classe − Fac anterior; percentual = (frequência da faixa ÷ N) × 100%, com N = 50. No símbolo a ⊢ b, o limite esquerdo entra e o direito fica fora.\nPasso 1: completar a 3ª classe (20 ⊢ 30). Fac = 15 + 13 = 28.\nPasso 2: achar fi da 4ª classe (30 ⊢ 40). fi = 40 − 28 = 12.\nPasso 3: somar as duas classes de 20 a menos de 40 minutos. 13 + 12 = 25 atendimentos (ou Fac 40 − Fac 15 = 25); 25 ÷ 50 = 0,50 = 50%.\nPasso 4: enquadrar o valor exato 30. Como 20 ⊢ 30 exclui 30 e 30 ⊢ 40 inclui 30, ele pertence à 4ª classe.\nConclusão: O percentual é 50% e o valor 30 cai na 4ª classe, confirmando integralmente a afirmação.\nRegra rápida: No símbolo a ⊢ b, a barra vertical fica do lado fechado (entra) e o lado sem barra é aberto (não entra).",
  "pegadinha": "Incluir o valor 30 na terceira classe (20 ⊢ 30) ou ler Fac = 40 como se fosse 80% dos atendimentos nessa faixa.",
  "conhecimento": "Na notação a ⊢ b, o limite inferior é incluído e o superior excluído; frequências de faixas são obtidas pela diferença de acumuladas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-01-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média aritmética",
  "subassunto": "Retirada de valores e novo divisor",
  "dificuldade": 5,
  "raciocinio": "Multiplique a média inicial pela frota total, subtraia a quilometragem retirada e divida pelo novo número de viaturas (14).",
  "enunciado": "Uma unidade operacional conta com 16 viaturas cuja quilometragem média é de 54.000 km. Se duas dessas viaturas, que juntas acumulam 136.000 km, forem retiradas de circulação, a quilometragem média da frota remanescente passará a ser inferior a 51.500 km.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma bandeja com 16 frutas na balança. Ao retirar duas frutas mais pesadas que a média, o peso médio cai, mas o peso restante passa a ser dividido apenas pelas 14 frutas que ficaram.\nFórmula: Soma = M × n, em que M é a média em km e n é a quantidade de viaturas. Ela serve para recuperar o total rodado antes de subtrair os veículos retirados.\nPasso 1: achar a quilometragem total inicial das 16 viaturas. 16 × 54.000 = 864.000 km.\nPasso 2: descontar a soma das duas viaturas retiradas. 864.000 − 136.000 = 728.000 km.\nPasso 3: atualizar a quantidade de viaturas e dividir. 16 − 2 = 14 viaturas; 728.000 ÷ 14 = 52.000 km.\nConclusão: a nova média é 52.000 km, que é superior a 51.500 km, contrariando a afirmação. Quem esquece de diminuir o divisor e divide 728.000 por 16 encontra 45.500 km e cai na armadilha.\nRegra rápida: saiu item do grupo, subtraia o valor da soma e diminua também o divisor.",
  "pegadinha": "Manter o divisor antigo (16 em vez de 14), o que derruba falsamente a média para 45.500 km.",
  "conhecimento": "A soma dos elementos equivale ao produto da média pela quantidade, e a retirada altera tanto a soma quanto o divisor.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-02-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média ponderada",
  "subassunto": "Cálculo de valor faltante com pesos",
  "dificuldade": 5,
  "raciocinio": "Multiplique a meta pela soma dos pesos (10), subtraia os pontos ponderados já obtidos e divida o restante pelo peso da terceira prova (5).",
  "enunciado": "Em um curso de formação, a média final resulta de três provas com pesos 2, 3 e 5, nessa ordem. Um candidato que tirou 9,0 na primeira e 5,4 na segunda somente alcançará média final de 7,2 se obtiver nota superior a 7,5 na terceira prova.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa compra de pacotes de tamanhos diferentes no mercado — 2 do primeiro tipo, 3 do segundo e 5 do terceiro. O valor médio por pacote depende de quantos pacotes existem de cada tipo.\nFórmula: Mp = (v₁×p₁ + v₂×p₂ + v₃×p₃) ÷ (p₁ + p₂ + p₃), onde v é cada nota e p é o respectivo peso (sem unidade). Ela serve porque as provas têm importâncias diferentes.\nPasso 1: somar os pesos e achar o total ponderado exigido. 2 + 3 + 5 = 10; 7,2 × 10 = 72,0 pontos.\nPasso 2: calcular os pontos ponderados das duas primeiras provas. 2 × 9,0 = 18,0 e 3 × 5,4 = 16,2; soma parcial = 18,0 + 16,2 = 34,2.\nPasso 3: achar quanto falta e dividir pelo peso 5 da última prova. 72,0 − 34,2 = 37,8; 37,8 ÷ 5 = 7,56.\nConclusão: a nota exata necessária é 7,56, logo superior a 7,5. Quem ignora os pesos e faz média simples encontra 7,2 e erra o julgamento.\nRegra rápida: em média ponderada, multiplique a meta pela soma dos pesos antes de isolar a nota que falta.",
  "pegadinha": "Ignorar os pesos e usar média aritmética simples, o que resulta em 7,2 e induz a marcar a afirmação como incorreta.",
  "conhecimento": "Na média ponderada, o denominador é a soma dos pesos, e cada nota entra multiplicada pelo seu respectivo peso.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-03-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Propriedades da média",
  "subassunto": "Ordem entre soma e multiplicação por constante",
  "dificuldade": 5,
  "raciocinio": "Aplique à média exatamente a mesma sequência feita em cada valor: primeiro some R$ 60,00 e só depois multiplique por 1,15.",
  "enunciado": "O valor médio das diárias pagas a uma equipe de fiscalização é de R$ 240,00. Se cada diária receber primeiro um acréscimo fixo de R$ 60,00 e, sobre o novo montante, incidir reajuste de 15%, a média das diárias passará a ser de R$ 336,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma etiqueta de preço em uma loja. Se o gerente soma R$ 60,00 primeiro e depois aplica 15% de aumento sobre o valor atualizado, os 15% incidem também sobre esses R$ 60,00.\nFórmula: Mnova = (M + b) × a, em que M é a média inicial em reais, b é o acréscimo fixo em reais e a é o fator de reajuste (1 + taxa). A média acompanha soma e multiplicação feitas igualmente em todos os dados.\nPasso 1: aplicar o acréscimo fixo de R$ 60,00 à média inicial. 240 + 60 = R$ 300,00.\nPasso 2: converter o reajuste de 15% em fator multiplicativo. 1 + 0,15 = 1,15.\nPasso 3: multiplicar o novo valor por 1,15. 300 × 1,15 = R$ 345,00.\nConclusão: a nova média é R$ 345,00, e não R$ 336,00. O número 336,00 surge quando se troca a ordem das operações (240 × 1,15 = 276 e 276 + 60 = 336), deixando os R$ 60,00 sem o reajuste de 15%.\nRegra rápida: a média repete as operações dos dados na exata ordem em que elas acontecem.",
  "pegadinha": "Inverter a ordem das operações, aplicando 15% antes de somar R$ 60,00 e obtendo R$ 336,00.",
  "conhecimento": "Transformações lineares aplicadas a todos os elementos reproduzem-se na média aritmética respeitando rigorosamente a ordem das operações.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-04-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média harmônica",
  "subassunto": "Velocidade média em três trechos iguais",
  "dificuldade": 5,
  "raciocinio": "Em trechos de mesma extensão, a distância se cancela e a velocidade média equivale à média harmônica das três velocidades.",
  "enunciado": "Uma viatura percorre três trechos rodoviários de mesmo comprimento às velocidades constantes de 40 km/h, 60 km/h e 120 km/h, respectivamente. Nessas condições, a velocidade média no percurso total independe da extensão dos trechos e equivale exatamente a 60 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em caminhar três quarteirões iguais, um bem devagar, um normal e um correndo. Você passa muito mais tempo no quarteirão lento, por isso a velocidade menor puxa a média para baixo.\nFórmula: Mh = n ÷ (1÷v₁ + 1÷v₂ + 1÷v₃), onde n é o número de trechos iguais e v são as velocidades em km/h. Ela serve porque a distância de cada trecho é igual e se cancela na razão distância total ÷ tempo total.\nPasso 1: escrever a soma dos inversos usando denominador comum 120. 1÷40 = 3÷120, 1÷60 = 2÷120 e 1÷120 = 1÷120.\nPasso 2: somar as frações obtidas. (3 + 2 + 1) ÷ 120 = 6 ÷ 120 = 1 ÷ 20.\nPasso 3: dividir a quantidade de trechos (3) por essa soma. 3 ÷ (1÷20) = 3 × 20 = 60 km/h.\nConclusão: qualquer que seja a extensão igual dos trechos, a velocidade média é exatamente 60 km/h, confirmando a afirmação. Quem faz média aritmética acha 73,3 km/h e desconfia do resultado.\nRegra rápida: velocidades em distâncias iguais exigem média harmônica, que sempre fica abaixo da média aritmética.",
  "pegadinha": "Achar que falta a distância do trajeto ou calcular a média aritmética (73,3 km/h) no lugar da média harmônica.",
  "conhecimento": "A velocidade média em n percursos de igual comprimento independe da distância e corresponde à média harmônica das velocidades.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-05-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média geométrica",
  "subassunto": "Taxa média equivalente em variações sucessivas",
  "dificuldade": 5,
  "raciocinio": "Transforme as variações em fatores multiplicativos (1,60 e 0,90), multiplique-os e extraia a raiz quadrada para achar a taxa média anual.",
  "enunciado": "O volume de apreensões em uma rodovia aumentou 60% no primeiro ano e recuou 10% no segundo. Para produzir esse mesmo resultado acumulado ao fim do biênio, uma taxa anual constante de crescimento precisaria ser superior a 22%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um dinheiro aplicado cujo saldo sobe num período e cai no outro. Cada porcentagem age sobre o saldo atualizado daquele momento, como juros compostos, e não sobre o valor inicial.\nFórmula: F = √(f₁ × f₂), em que f₁ e f₂ são os fatores multiplicativos de cada ano (1 + aumento ou 1 − queda, sem unidade) e F é o fator anual médio. Ela serve porque variações sucessivas se acumulam por multiplicação.\nPasso 1: converter as duas taxas em fatores. Aumento de 60% dá 1 + 0,60 = 1,60; recuo de 10% dá 1 − 0,10 = 0,90.\nPasso 2: multiplicar os fatores para obter o fator do biênio. 1,60 × 0,90 = 1,44.\nPasso 3: tirar a raiz quadrada e subtrair 1. √1,44 = 1,20; 1,20 − 1 = 0,20, ou seja, 20% ao ano.\nConclusão: a taxa média anual é 20%, portanto inferior a 22%. O erro vem de fazer a média aritmética das taxas, (60% − 10%) ÷ 2 = 25%, que supera 22%.\nRegra rápida: taxa média de variações sucessivas usa média geométrica dos fatores, nunca média simples das porcentagens.",
  "pegadinha": "Tirar a média aritmética entre +60% e −10%, obtendo 25% e marcando a afirmação como certa.",
  "conhecimento": "A taxa média equivalente de variações percentuais sucessivas obtém-se pela média geométrica dos fatores multiplicativos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-20-06-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média de dados agrupados",
  "subassunto": "Média estimada pelos pontos médios",
  "dificuldade": 5,
  "raciocinio": "Calcule o ponto médio de cada classe, multiplique pela frequência correspondente, some os produtos e divida pelo total de 20 casos.",
  "enunciado": "Os tempos de 20 abordagens rodoviárias distribuíram-se nas classes 0 ⊢ 8 min (5 casos), 8 ⊢ 16 min (9 casos), 16 ⊢ 24 min (4 casos) e 24 ⊢ 32 min (2 casos). Estimada pelos pontos médios de cada classe, a média dessas durações é superior a 14 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine quatro gavetas de peças separadas por faixa de valor. Sem saber o valor individual de cada peça, você usa o valor central da gaveta multiplicado por quantas peças estão lá dentro.\nFórmula: M = Σ(pm × f) ÷ N, onde pm é o ponto médio da classe em minutos, f é a frequência (número de casos) e N é o total de casos. Ela serve para ponderar cada intervalo pela sua quantidade de registros.\nPasso 1: achar o ponto médio de cada classe somando os extremos e dividindo por 2. 4, 12, 20 e 28 minutos.\nPasso 2: multiplicar cada ponto médio pela sua frequência e somar. 4×5 = 20; 12×9 = 108; 20×4 = 80; 28×2 = 56; total = 20 + 108 + 80 + 56 = 264.\nPasso 3: dividir a soma pelo total de abordagens. 264 ÷ 20 = 13,2 minutos.\nConclusão: a média estimada é 13,2 minutos, logo inferior a 14 minutos. Quem ignora as frequências faz (4 + 12 + 20 + 28) ÷ 4 = 16 minutos, ou usa os limites superiores e acha 17,2 minutos, errando o item.\nRegra rápida: em tabela de classes, o ponto médio é o valor e a frequência é o peso.",
  "pegadinha": "Ignorar as frequências (achando 16 min) ou usar os limites superiores das classes (achando 17,2 min), superando 14 minutos.",
  "conhecimento": "A média de dados agrupados em intervalos é a média ponderada dos pontos médios das classes pelas suas respectivas frequências.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-02-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média ponderada",
  "subassunto": "Aprovação com soma de pesos diferente de 10",
  "dificuldade": 5,
  "raciocinio": "Some os pesos (12), calcule os pontos ponderados com a nota 7,6 e verifique se o total atinge o mínimo exigido (7,0 × 12 = 84).",
  "enunciado": "Em um curso de formação com três avaliações de pesos 3, 4 e 5, respectivamente, exige-se média ponderada mínima de 7,0. Um candidato com notas 5,5 na primeira e 7,5 na segunda obterá aprovação caso tire 7,6 na terceira avaliação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em um torneio de três fases com multiplicadores crescentes (×3, ×4 e ×5). Um bom desempenho na fase final, cujo peso é maior, compensa uma nota baixa na primeira etapa.\nFórmula: Mp = (v₁×p₁ + v₂×p₂ + v₃×p₃) ÷ (p₁ + p₂ + p₃), em que v são as notas e p os pesos (sem unidade). Ela serve para checar se a soma ponderada atinge o piso exigido.\nPasso 1: somar os pesos e calcular a pontuação mínima necessária. 3 + 4 + 5 = 12; 7,0 × 12 = 84,0 pontos.\nPasso 2: calcular os pontos ponderados obtidos com nota 7,6 na última prova. 3 × 5,5 = 16,5; 4 × 7,5 = 30,0; 5 × 7,6 = 38,0.\nPasso 3: somar os pontos e dividir pela soma dos pesos. 16,5 + 30,0 + 38,0 = 84,5; 84,5 ÷ 12 = 7,04 (arredondado).\nConclusão: como 7,04 supera 7,0 (a nota mínima exata seria 7,5), o candidato é aprovado. Quem calcula média simples acha que ele precisaria de 8,0 e marca errado por engano.\nRegra rápida: nunca assuma que a soma dos pesos vale 10; some todos os pesos antes de multiplicar pela meta.",
  "pegadinha": "Usar média simples (que exige 8,0) ou inverter os pesos, levando a crer que 7,6 seria insuficiente.",
  "conhecimento": "Na média ponderada, a nota mínima resulta da comparação entre a soma dos produtos nota × peso e a meta multiplicada pela soma total dos pesos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-03-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Propriedades das medidas de posição",
  "subassunto": "Transformação linear na mediana e na moda",
  "dificuldade": 5,
  "raciocinio": "Aplique o aumento de 20% e depois o abono de R$ 300,00 diretamente sobre a mediana e a moda, pois ambas acompanham transformações lineares.",
  "enunciado": "Em um setor cujos vencimentos têm mediana de R$ 3.800,00 e moda única de R$ 3.500,00, se todos os servidores receberem reajuste de 20% seguido de abono fixo de R$ 300,00, a nova mediana e a nova moda passarão a ser, respectivamente, R$ 4.860,00 e R$ 4.500,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine uma fila de corredores ordenados pelo tempo de chegada. Se todos os tempos forem multiplicados por 1,20 e somados a 300, ninguém troca de lugar na fila, logo o valor do meio e o mais repetido sofrem a mesma conta.\nFórmula: Novo valor = (Valor inicial × a) + b, onde a é o fator de reajuste (1,20) e b é o abono fixo em reais (300). Essa regra vale para média, mediana e moda quando a é positivo.\nPasso 1: transformar o aumento de 20% em fator multiplicativo. 1 + 0,20 = 1,20.\nPasso 2: recalcular a mediana na ordem pedida. 3.800 × 1,20 = 4.560; 4.560 + 300 = R$ 4.860,00.\nPasso 3: recalcular a moda na mesma ordem. 3.500 × 1,20 = 4.200; 4.200 + 300 = R$ 4.500,00.\nConclusão: os dois valores obtidos (R$ 4.860,00 e R$ 4.500,00) conferem com a afirmação. Quem acha que a propriedade vale só para a média ou soma R$ 300 antes dos 20% acaba errando.\nRegra rápida: multiplicar por fator positivo e somar constante altera média, mediana e moda do mesmo modo.",
  "pegadinha": "Supor que a transformação linear se aplica apenas à média aritmética ou somar o abono antes de aplicar os 20%.",
  "conhecimento": "Ao aplicar uma transformação linear y = a × x + b (a > 0) a todo o conjunto, média, mediana e moda sofrem exatamente a mesma transformação.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-03-2",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Propriedades das medidas de posição",
  "subassunto": "Efeito da multiplicação sobre a diferença entre medidas",
  "dificuldade": 5,
  "raciocinio": "A taxa fixa se cancela na diferença entre média e mediana, mas o reajuste de 15% multiplica essa distância de R$ 60,00 para R$ 69,00.",
  "enunciado": "Os valores das multas aplicadas em um posto têm média de R$ 500,00 e mediana de R$ 440,00. Se todos os valores forem reajustados em 15% e, depois, acrescidos de taxa fixa de R$ 25,00, a diferença entre a nova média e a nova mediana permanecerá igual a R$ 60,00.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine dois pontos marcados em um elástico. Se você apenas empurra o elástico para o lado (somar taxa fixa), a distância entre os pontos não muda; mas se você estica o elástico em 15% (multiplicar), a distância também cresce 15%.\nFórmula: Novo valor = (Valor inicial × a) + b, com a = 1,15 e b = 25 reais. Na subtração entre duas medidas, o termo b se anula, mas o fator a multiplica a diferença.\nPasso 1: calcular a nova média. 500 × 1,15 = 575; 575 + 25 = R$ 600,00.\nPasso 2: calcular a nova mediana. 440 × 1,15 = 506; 506 + 25 = R$ 531,00.\nPasso 3: subtrair a nova mediana da nova média. 600 − 531 = R$ 69,00.\nConclusão: a diferença sobe para R$ 69,00, e não permanece em R$ 60,00. O erro ocorre ao pensar que um reajuste igual para todos preserva a diferença absoluta, quando na verdade ele aumenta essa diferença em 15% (60 × 1,15 = 69).\nRegra rápida: somar constante mantém a distância entre medidas; multiplicar por fator amplia a distância na mesma proporção.",
  "pegadinha": "Acreditar que um reajuste percentual igual para todos os dados preserva a diferença absoluta entre média e mediana.",
  "conhecimento": "Em uma transformação linear y = a × x + b, a diferença entre média e mediana independe de b, mas fica multiplicada por a.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-04-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média aritmética",
  "subassunto": "Média de subgrupo em grupos reunidos",
  "dificuldade": 5,
  "raciocinio": "Calcule a soma total dos 60 agentes, subtraia a soma dos 24 da turma A e divida o restante pelos 36 agentes da turma B.",
  "enunciado": "Em um teste de aptidão aplicado a 60 agentes, a média geral foi de 72 pontos. Sabendo-se que a turma A, composta por 24 agentes, alcançou média de 81 pontos, a média obtida pela turma B, formada pelos demais participantes, foi superior a 65 pontos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em misturar dois baldes de água de tamanhos diferentes, um pequeno mais quente e um maior mais frio. Como o balde maior tem mais água, a temperatura final fica mais perto dele, e não exatamente no meio das duas.\nFórmula: Soma = M × n, onde M é a média em pontos e n é o número de agentes. Ela permite passar das médias para os totais de pontos, que podem ser somados e subtraídos.\nPasso 1: achar o total de pontos dos 60 agentes. 60 × 72 = 4.320 pontos.\nPasso 2: achar o total de pontos da turma A e subtrair do total geral. 24 × 81 = 1.944; 4.320 − 1.944 = 2.376 pontos.\nPasso 3: contar os agentes da turma B e dividir. 60 − 24 = 36 agentes; 2.376 ÷ 36 = 66 pontos.\nConclusão: a média da turma B foi 66 pontos, realmente superior a 65 pontos. Quem supõe que 72 está no meio exato faz 2 × 72 − 81 = 63 pontos e julga o item errado.\nRegra rápida: nunca tire média simples das médias de grupos com tamanhos diferentes; converta tudo em somas totais.",
  "pegadinha": "Tratar a média geral como ponto médio exato entre as duas turmas (2 × 72 − 81 = 63), ignorando que a turma B é maior.",
  "conhecimento": "A soma do grupo completo equivale à soma das médias parciais ponderadas pelo número de elementos de cada subgrupo.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-09-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média de dados agrupados",
  "subassunto": "Intervalos semiabertos e ponto médio",
  "dificuldade": 5,
  "raciocinio": "Encontre os pontos médios (3, 9, 15 e 21), multiplique cada um pela quantidade de agentes da classe, some e divida por 25.",
  "enunciado": "O tempo de serviço de 25 agentes distribui-se em quatro classes de anos, sendo 0 ⊢ 6 (4 agentes), 6 ⊢ 12 (7), 12 ⊢ 18 (9) e 18 ⊢ 24 (5). Usando-se o ponto médio de cada classe, o tempo médio de serviço estimado para esse grupo é inferior a 12,5 anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine caixas de livros separadas em quatro prateleiras por faixa de peso. A prateleira com mais caixas pesa mais na média, usando o valor central de cada faixa.\nFórmula: M = Σ(pm × f) ÷ N, onde pm é o ponto médio da classe em anos, f é a frequência e N é o total de agentes (25). Mesmo sem incluir o limite superior, o ponto médio segue sendo a metade entre os extremos.\nPasso 1: achar os pontos médios das classes. (0+6)÷2 = 3; (6+12)÷2 = 9; (12+18)÷2 = 15; (18+24)÷2 = 21 anos.\nPasso 2: multiplicar cada ponto médio pela frequência e somar. 4×3 = 12; 7×9 = 63; 9×15 = 135; 5×21 = 105; soma = 315.\nPasso 3: dividir a soma pelo total de agentes. 315 ÷ 25 = 12,6 anos.\nConclusão: a média é 12,6 anos, superior a 12,5 anos. Quem ignora os pesos acha 12,0 anos, e quem usa os limites inferiores acha 9,6 anos.\nRegra rápida: em classes semiabertas, use (início + fim) ÷ 2 e multiplique sempre pela frequência.",
  "pegadinha": "Calcular a média simples dos pontos médios (12,0 anos) ou usar os limites inferiores (9,6 anos), ficando abaixo de 12,5 anos.",
  "conhecimento": "Na estimativa da média por classes semiabertas, o ponto médio é a semissoma dos limites e deve ser ponderado pelas frequências.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q17-1",
  "materia": "rlm",
  "aula": "rlm-20",
  "topico": "Média aritmética",
  "subassunto": "Média do todo a partir das médias das partes",
  "dificuldade": 5,
  "raciocinio": "A média total depende só das somas parciais (4 × 11,5 e 3 × 22,0), dispensando os valores individuais, e fecha exatamente em 16,0.",
  "enunciado": "Em um conjunto de 7 registros numéricos, a média dos quatro menores valores é 11,5 e a dos três maiores é 22,0. O cálculo da média aritmética de todo o conjunto prescinde do conhecimento individual de cada registro e resulta exatamente em 16,0.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense numa conta de restaurante dividida em duas mesas, uma com 4 pessoas e outra com 3. Para achar o gasto médio por pessoa no total, você não precisa ver cada prato — só a conta total de cada mesa.\nFórmula: Mtotal = (n₁×M₁ + n₂×M₂) ÷ (n₁ + n₂), onde n é a quantidade e M é a média de cada parte. Ela serve porque a soma geral depende só das somas parciais, prescindindo (dispensando) dos valores isolados.\nPasso 1: calcular a soma dos 4 menores registros. 4 × 11,5 = 46,0.\nPasso 2: calcular a soma dos 3 maiores registros. 3 × 22,0 = 66,0.\nPasso 3: somar as duas partes e dividir por 7. 46,0 + 66,0 = 112,0; 112,0 ÷ 7 = 16,0.\nConclusão: a média dispensa os valores individuais e vale exatamente 16,0. Quem confunde “prescinde” com “precisa” ou tira média simples entre 11,5 e 22,0 (16,75) erra o item.\nRegra rápida: “prescinde” quer dizer dispensa; para juntar grupos, ache a soma de cada parte e divida pelo total.",
  "pegadinha": "Confundir “prescinde” (dispensa) com “precisa”, ou fazer média simples das duas médias (16,75).",
  "conhecimento": "A média aritmética de um conjunto partido em subgrupos independe dos elementos individuais e equivale à soma total dividida pela quantidade total.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-01-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana de dados brutos",
  "subassunto": "Quantidade par de valores",
  "dificuldade": 5,
  "raciocinio": "Ordenar os 8 valores antes de achar a mediana e conferir a média aritmética.",
  "enunciado": "Em oito aferições de radar, em km/h, registraram-se 94, 72, 118, 86, 68, 102, 82 e 114; nesse conjunto, a média aritmética é igual a 92 km/h, mas a mediana das velocidades é inferior a 85 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em oito pessoas de alturas diferentes entrando numa sala fora de ordem. Para achar a altura do meio, você primeiro coloca todo mundo em fila do menor para o maior.\nFórmula: Média = soma de todos os valores ÷ quantidade de valores (em km/h). Mediana com quantidade par = média dos dois valores centrais do rol ordenado. Serve aqui porque há 8 velocidades fora de ordem.\nPasso 1: Somar as velocidades e dividir por 8 para a média. (94 + 72 + 118 + 86 + 68 + 102 + 82 + 114) ÷ 8 = 736 ÷ 8 = 92 km/h.\nPasso 2: Ordenar as 8 velocidades do menor para o maior: 68, 72, 82, 86, 94, 102, 114, 118.\nPasso 3: Pegar a 4ª e a 5ª posições (86 e 94) e tirar a média. (86 + 94) ÷ 2 = 180 ÷ 2 = 90 km/h.\nConclusão: A média é mesmo 92 km/h, mas a mediana vale 90 km/h, que não é inferior a 85 km/h. Quem esquece de ordenar pega 86 e 68 da lista bruta e acha 77 km/h.\nRegra rápida: Mediana sem ordenar a lista antes é armadilha certa.",
  "pegadinha": "Acerta a média aritmética e induz a calcular a mediana pelos termos centrais da lista sem ordenar (77 km/h).",
  "conhecimento": "Em amostra com n par, a mediana é a média dos termos n/2 e n/2 + 1 somente após colocar os dados em ordem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-02-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana e média",
  "subassunto": "Efeito de um valor extremo",
  "dificuldade": 5,
  "raciocinio": "Avaliar se aumentar só o último termo do rol altera a posição central ou apenas a soma.",
  "enunciado": "Em um rol de nove aferições de velocidade, o aumento exclusivo do nono termo eleva necessariamente a média aritmética e mantém a mediana sempre inalterada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine nove caixas enfileiradas da mais leve para a mais pesada. Se você colocar ainda mais peso só na última caixa da fila, o peso médio sobe, mas a caixa que está no meio nem sai do lugar.\nRegra: A média aritmética depende da soma de todos os valores dividida pela quantidade. A mediana de 9 valores depende apenas do 5º termo quando a lista está ordenada. Como o 9º termo já é o maior, aumentá-lo ainda mais não muda sua posição na fila nem altera o 5º termo.\nConclusão: A soma total cresce, então a média sobe obrigatoriamente, enquanto o 5º valor continua exatamente o mesmo, mantendo a mediana sempre igual. Mesmo com palavras fortes como “necessariamente” e “sempre”, a afirmação descreve a regra exata.\nRegra rápida: Aumentar ainda mais o maior valor do rol puxa a média para cima, mas nunca move a mediana.",
  "pegadinha": "Usa termos fortes como “necessariamente” e “sempre” para fazer uma regra verdadeira parecer generalização falsa.",
  "conhecimento": "Elevar exclusivamente o maior elemento de um rol aumenta a soma (média) sem alterar o termo central (mediana).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-02-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana e média",
  "subassunto": "Efeito de um valor extremo",
  "dificuldade": 5,
  "raciocinio": "Reordenar a lista após reduzir o maior valor para ver se ele cruzou a posição central.",
  "enunciado": "Em cinco medições de tempo, em minutos, iguais a 10, 14, 18, 22 e 46, a retificação do maior valor para 12 reduz a média aritmética em 6,8 minutos e mantém a mediana invariante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em cinco corredores em fila do mais rápido ao mais lento. Se o último colocado melhora muito o tempo e ultrapassa vários colegas, quem ocupava o meio da fila muda.\nFórmula: Média = soma dos tempos ÷ 5 (em minutos). Mediana de 5 valores = 3º termo do rol ordenado. Serve aqui porque um dado mudou de posição na fila.\nPasso 1: Calcular a média e a mediana antes. Soma = 10 + 14 + 18 + 22 + 46 = 110; média = 110 ÷ 5 = 22 min; 3º termo (mediana) = 18 min.\nPasso 2: Trocar 46 por 12 e reordenar o rol: 10, 12, 14, 18, 22.\nPasso 3: Calcular a nova média e a nova mediana. Nova soma = 76; nova média = 76 ÷ 5 = 15,2 min (queda de 22 − 15,2 = 6,8 min). Novo 3º termo (mediana) = 14 min.\nConclusão: A média caiu mesmo 6,8 minutos, mas a mediana mudou de 18 para 14 minutos. O erro vem de decorar que alterar o maior valor nunca mexe na mediana.\nRegra rápida: A mediana só fica igual se o valor alterado não cruzar o centro do rol.",
  "pegadinha": "Explora o mito de que corrigir o valor extremo nunca altera a mediana, mesmo quando o novo valor cai abaixo do centro.",
  "conhecimento": "A mediana permanece invariante apenas quando a alteração de um extremo não o faz atravessar a posição central.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-03-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana de dados agrupados",
  "subassunto": "Dados sem classes",
  "dificuldade": 5,
  "raciocinio": "Montar a frequência acumulada até 40 e notar que o 20º e o 21º termos ficam em linhas distintas.",
  "enunciado": "Em fiscalização de 40 caminhões, registraram-se 0 irregularidades em 12 veículos, 1 em 8, 2 em 9, 3 em 6 e 4 em 5; nessa distribuição, a mediana de irregularidades por veículo é igual a 1,5 e supera a moda.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine 40 fichas empilhadas em ordem crescente de irregularidades: primeiro 12 fichas com 0, depois 8 com 1, depois 9 com 2. Para achar a mediana, olhamos as duas fichas bem do meio da pilha.\nFórmula: Com total n = 40 (par), a mediana é a média dos valores na 20ª e na 21ª posições, localizadas pela frequência acumulada. Moda é o valor que mais se repete.\nPasso 1: Somar as frequências acumuladas. Valor 0: até a 12ª posição. Valor 1: 12 + 8 = até a 20ª posição. Valor 2: 20 + 9 = até a 29ª posição.\nPasso 2: Identificar os termos centrais. A 20ª posição tem valor 1 e a 21ª posição já entra na linha do valor 2.\nPasso 3: Calcular a mediana e a moda. Mediana = (1 + 2) ÷ 2 = 1,5. Moda = 0, pois aparece 12 vezes (maior frequência).\nConclusão: A mediana é 1,5 e supera a moda (0). Quem para na linha em que a acumulada bate 20 acha mediana igual a 1 e erra.\nRegra rápida: Com n par em tabela, se a acumulada empatar exatamente em n/2, a mediana fica entre essa linha e a próxima.",
  "pegadinha": "Induz a parar na linha cuja frequência acumulada iguala n/2 (achando 1) ou a confundir a moda com a frequência 12.",
  "conhecimento": "Em tabela de frequências com n par, se uma acumulada iguala n/2, o termo n/2 + 1 pertence à linha seguinte.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-04-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana de dados agrupados",
  "subassunto": "Dados com classes",
  "dificuldade": 5,
  "raciocinio": "Aplicar a fórmula de interpolação usando a frequência acumulada anterior (20), não a simples (12).",
  "enunciado": "Em 50 ocorrências rodoviárias, os tempos de atendimento, em minutos, distribuíram-se nas classes 10 ⊢ 20 (8), 20 ⊢ 30 (12), 30 ⊢ 40 (20) e 40 ⊢ 50 (10); por interpolação linear, a mediana desses tempos é superior a 35 minutos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa estrada dividida em trechos de 10 minutos onde os 50 registros estão distribuídos. Sabemos em qual trecho está o 25º registro e avançamos proporcionalmente dentro dele como numa régua.\nFórmula: Md = l + ((n ÷ 2 − F) ÷ f) × h, em minutos, onde l é o início da classe mediana, n é o total, F é a frequência acumulada antes da classe, f é a frequência da classe e h é a largura da classe.\nPasso 1: Achar a posição central e a classe mediana. n ÷ 2 = 50 ÷ 2 = 25. Acumuladas: 8, depois 8 + 12 = 20, depois 20 + 20 = 40. A 25ª posição cai na classe 30 ⊢ 40.\nPasso 2: Separar os dados da classe 30 ⊢ 40. l = 30, F = 20, f = 20 e h = 40 − 30 = 10.\nPasso 3: Calcular a mediana. Md = 30 + ((25 − 20) ÷ 20) × 10 = 30 + (5 ÷ 20) × 10 = 30 + 0,25 × 10 = 32,5 minutos.\nConclusão: A mediana é 32,5 minutos, logo não supera 35 minutos. Quem usa a frequência simples anterior (12) no lugar da acumulada (20) calcula 36,5 minutos e cai no erro.\nRegra rápida: Na interpolação da mediana, F é sempre a soma de todas as classes anteriores, nunca só a da linha de cima.",
  "pegadinha": "Esconde o erro clássico de substituir a frequência acumulada anterior (20) pela frequência simples da classe anterior (12), que levaria a 36,5 min.",
  "conhecimento": "Na interpolação linear em classes, Md = l + ((n/2 − F) ÷ f) × h exige a frequência acumulada anterior F.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-04-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana de dados agrupados",
  "subassunto": "Dados com classes",
  "dificuldade": 5,
  "raciocinio": "Recordar a hipótese de uniformidade na classe mediana e o sentido exato de prescindir.",
  "enunciado": "Na estimativa da mediana de dados agrupados em intervalos de classe por interpolação linear, pressupõe-se distribuição uniforme dos valores no interior da classe mediana, e o resultado obtido prescinde do conhecimento da dispersão interna das demais classes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine carros estacionados em quatro quarteirões de uma avenida. Para estimar onde está o carro do meio dentro do terceiro quarteirão, supomos que os carros ali estão igualmente espaçados e só precisamos saber quantos carros existem nos outros quarteirões, não a posição exata de cada um deles.\nRegra: A interpolação linear aplica uma regra de três proporcional dentro da classe mediana, o que equivale a assumir distribuição uniforme nesse intervalo. Já das demais classes a fórmula utiliza apenas a contagem de frequências para achar o total n e a acumulada anterior F, dispensando (prescindindo de) como os valores se espalham lá dentro.\nConclusão: Ambas as exigências técnicas estão corretas. A palavra “prescinde” significa “dispensa”, e não “exige”, o que costuma derrubar quem lê apressado.\nRegra rápida: Interpolação linear supõe uniformidade só na classe mediana e dispensa a posição interna dos dados nas outras classes.",
  "pegadinha": "Combina o vocábulo “prescinde” (dispensa) com uma afirmação contraintuitiva sobre ignorar a dispersão interna das demais classes.",
  "conhecimento": "A interpolação linear pressupõe uniformidade na classe mediana e depende apenas das contagens das outras classes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-05-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Separatrizes",
  "subassunto": "Quartis, decis e percentis",
  "dificuldade": 5,
  "raciocinio": "Converter cada separatriz para porcentagem acumulada e conferir se os pares coincidem.",
  "enunciado": "Em uma distribuição contínua de valores distintos, o segundo quartil coincide simultaneamente com o quinto decil e o quinquagésimo percentil, ao passo que o terceiro quartil equivale ao sétimo decil e ao septuagésimo quinto percentil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em um bolo dividido em fatias iguais: quartis cortam em 4 pedaços de 25%, decis cortam em 10 pedaços de 10% e percentis cortam em 100 fatias de 1%. Duas marcas só coincidem quando juntam a mesma porcentagem do bolo.\nFórmula: Quartil k = k × 25%. Decil k = k × 10%. Percentil k = k × 1%. Serve aqui para traduzir todas as medidas para porcentagem e comparar.\nPasso 1: Converter o primeiro grupo. Q₂ = 2 × 25% = 50%; D₅ = 5 × 10% = 50%; P₅₀ = 50%. Todos coincidem com a mediana.\nPasso 2: Converter o segundo grupo. Q₃ = 3 × 25% = 75% e P₇₅ = 75%, mas o sétimo decil vale D₇ = 7 × 10% = 70%.\nConclusão: A primeira parte da frase acerta, porém o terceiro quartil (75%) não equivale ao sétimo decil (70%), ficando entre D₇ e D₈. O erro nasce de associar o número 7 de D₇ ao 75%.\nRegra rápida: Passe sempre quartis (×25%), decis (×10%) e percentis (×1%) para porcentagem antes de comparar.",
  "pegadinha": "Abre com uma equivalência clássica correta (Q₂ = D₅ = P₅₀) e infiltra D₇ (70%) junto a Q₃ e P₇₅ (75%).",
  "conhecimento": "Q₃ corresponde a 75% (P₇₅), situando-se entre D₇ (70%) e D₈ (80%).",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-06-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Propriedades da mediana",
  "subassunto": "Aumento seguido de abono",
  "dificuldade": 5,
  "raciocinio": "Aplicar primeiro o reajuste percentual e só depois somar o abono fixo sobre a mediana.",
  "enunciado": "A mediana das remunerações de quinze servidores é igual a R$ 6.000; caso todos recebam reajuste linear de 15% e, em seguida, acréscimo fixo de R$ 400 sobre o valor já reajustado, a nova mediana passará a ser de R$ 7.360.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa compra online: primeiro a loja aplica um reajuste de 15% no preço de cada produto e só no fim cobra um frete fixo de R$ 400. O frete não entra na conta dos 15%.\nFórmula: Nova mediana = (mediana antiga × 1,15) + 400, em reais. Multiplicar por 1,15 equivale a somar 15%. Como todos sofrem a mesma regra crescente, quem estava no meio continua no meio.\nPasso 1: Calcular o reajuste de 15% sobre R$ 6.000. 6.000 × 0,15 = 900. Novo valor = 6.000 + 900 = R$ 6.900.\nPasso 2: Somar o acréscimo fixo de R$ 400 ao valor já reajustado. 6.900 + 400 = R$ 7.300.\nConclusão: A nova mediana é R$ 7.300, e não R$ 7.360. O valor R$ 7.360 surge do descuido de somar R$ 400 antes do reajuste: (6.000 + 400) × 1,15 = 6.400 × 1,15 = 7.360.\nRegra rápida: A mediana acompanha as operações na ordem exata em que ocorrem; abono posterior não recebe percentual.",
  "pegadinha": "Apresenta R$ 7.360, resultado exato de inverter a ordem das operações e aplicar 15% também sobre o abono fixo.",
  "conhecimento": "Transformações crescentes aplicam-se diretamente à mediana, respeitando a ordem entre multiplicação e adição.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-21-06-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Propriedades da mediana",
  "subassunto": "Transformação linear decrescente",
  "dificuldade": 5,
  "raciocinio": "Verificar que a transformação P = 2 × (60 − T) inverte o rol, mas preserva os termos centrais.",
  "enunciado": "Em doze ocorrências atendidas dentro do limite de 60 minutos, o tempo mediano de resposta foi de 24 minutos; se a pontuação de cada atendimento corresponder ao dobro dos minutos economizados em relação a esse limite, a mediana das pontuações será exatamente igual a 72 pontos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa prova com prazo de 60 minutos. Quem termina mais rápido economiza mais minutos, invertendo a fila do primeiro ao último, mas os dois participantes do meio da fila continuam exatamente no meio.\nFórmula: P = 2 × (60 − T), onde T é o tempo em minutos e P é a pontuação em pontos. Para qualquer transformação linear do tipo a × X + b (mesmo com sinal negativo), a nova mediana é a × Md(X) + b.\nPasso 1: Calcular os minutos economizados na mediana. 60 − 24 = 36 minutos.\nPasso 2: Multiplicar os minutos economizados por 2 para obter a pontuação mediana. 2 × 36 = 72 pontos.\nConclusão: Mesmo sem conhecer os doze tempos individuais, a mediana das pontuações é exatamente 72 pontos. A armadilha é achar que inverter a ordem dos dados impede o cálculo.\nRegra rápida: A mediana acompanha qualquer transformação linear (a × X + b), inclusive quando o sinal negativo inverte a fila.",
  "pegadinha": "Faz o candidato acreditar que faltam os dados individuais porque a subtração 60 − T inverte a ordenação do rol.",
  "conhecimento": "Para qualquer função afim Y = aX + b, inclusive com a negativo, vale Md(Y) = a × Md(X) + b.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-05-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Efeito de um valor extremo",
  "dificuldade": 5,
  "raciocinio": "Recalcular média, mediana e moda após inserir o 7º termo e verificar se a mediana se deslocou.",
  "enunciado": "Um posto rodoviário registrou 4, 6, 6, 8, 10 e 14 apreensões em seis plantões e 43 apreensões no sétimo; com a inclusão do sétimo registro, a média aritmética sobe de 8 para 13, ao passo que a mediana e a moda permanecem inalteradas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em seis amigos em fila por peso e um sétimo amigo muito pesado entrando no final. O peso médio do grupo dispara, e o ponto exato do meio da fila também dá um pequeno passo para o lado.\nFórmula: Média = soma ÷ quantidade. Mediana com 6 dados = média do 3º e 4º termos; com 7 dados = 4º termo. Moda = valor mais frequente.\nPasso 1: Calcular antes (6 dados ordenados: 4, 6, 6, 8, 10, 14). Média = 48 ÷ 6 = 8. Mediana = (6 + 8) ÷ 2 = 7. Moda = 6.\nPasso 2: Incluir 43 (7 dados: 4, 6, 6, 8, 10, 14, 43) e recalcular. Nova soma = 48 + 43 = 91; nova média = 91 ÷ 7 = 13.\nPasso 3: Conferir nova mediana e moda. O 4º termo agora é 8 (a mediana subiu de 7 para 8); a moda continua 6.\nConclusão: A média sobe de 8 para 13 e a moda fica em 6, mas a mediana muda de 7 para 8. Quem confunde “robusta” com “imutável” cai na armadilha.\nRegra rápida: Mediana robusta muda pouco quando entra um novo dado extremo, mas pode mudar.",
  "pegadinha": "Confunde robustez com imutabilidade: acerta a média e a moda para esconder o pequeno deslocamento da mediana (7 para 8).",
  "conhecimento": "Incluir um novo elemento extremo altera a quantidade n e pode deslocar a mediana, ainda que muito menos que a média.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-05-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Efeito de um valor extremo",
  "dificuldade": 5,
  "raciocinio": "Calcular média e mediana antes e depois e observar o empate entre o 3º e o 4º termos.",
  "enunciado": "No conjunto de seis registros de autuações iguais a 5, 8, 10, 10, 13 e 14, o acréscimo de um sétimo registro igual a 80 dobra a média aritmética e mantém a mediana rigorosamente igual à anterior.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine seis notas em ordem com dois alunos empatados com nota 10 bem no meio. Se entrar um sétimo aluno com nota 80 na ponta, a média dobra, mas a nota do meio continua sendo 10 por causa do empate.\nFórmula: Média = soma ÷ n. Mediana para n = 6 é a média entre o 3º e o 4º termos; para n = 7 é o 4º termo.\nPasso 1: Calcular média e mediana antes. Soma = 5 + 8 + 10 + 10 + 13 + 14 = 60. Média = 60 ÷ 6 = 10. Mediana = (10 + 10) ÷ 2 = 10.\nPasso 2: Acrescentar 80 e recalcular a média. Nova soma = 60 + 80 = 140. Nova média = 140 ÷ 7 = 20 (dobrou de 10 para 20).\nPasso 3: Achar a nova mediana no rol 5, 8, 10, 10, 13, 14, 80. O 4º termo é 10, exatamente igual à mediana anterior.\nConclusão: A média dobra de 10 para 20 e a mediana segue rigorosamente em 10. Quem desconfia do termo “rigorosamente” sem conferir os termos centrais empatados erra.\nRegra rápida: Quando os dois termos centrais do rol par são iguais, incluir um valor maior acima deles mantém a mediana intacta.",
  "pegadinha": "Usa a expressão enfática “rigorosamente igual” num caso real de empate central, testando quem só generaliza sem fazer a conta.",
  "conhecimento": "Se os termos nas posições n/2 e n/2 + 1 são iguais, o acréscimo de um valor superior mantém a mediana idêntica.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-06-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Quantidade par de dados",
  "dificuldade": 5,
  "raciocinio": "Ordenar os 9 dados conhecidos e testar todas as posições possíveis de x para que a mediana dê 13,5.",
  "enunciado": "Em dez atendimentos cujos tempos, em minutos, foram 16, 8, 14, 22, 10, 19, 12, 8, 25 e x, para que a mediana da amostra seja exatamente igual a 13,5 minutos, o valor de x deverá ser necessariamente igual a 13.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense em nove livros já arrumados na estante por número de páginas e um décimo livro escondido. Para que a média das páginas dos dois livros do meio seja 13,5, existe só um tamanho que encaixa na vaga certa.\nFórmula: Com 10 valores ordenados, mediana = (5º termo + 6º termo) ÷ 2, em minutos. Serve aqui para descobrir onde x precisa entrar.\nPasso 1: Ordenar os 9 tempos conhecidos: 8, 8, 10, 12, 14, 16, 19, 22, 25.\nPasso 2: Testar x nas faixas extremas. Se x for menor ou igual a 12, o 5º e o 6º termos serão 12 e 14, dando mediana = (12 + 14) ÷ 2 = 13. Se x for maior ou igual a 14, o 5º termo será 14 e o 6º será no mínimo 14, dando mediana maior ou igual a 14.\nPasso 3: Testar x entre 12 e 14. Os termos centrais viram x e 14. Então (x + 14) ÷ 2 = 13,5 → x + 14 = 27 → x = 13.\nConclusão: Somente x = 13 produz mediana igual a 13,5 minutos, validando a palavra “necessariamente”.\nRegra rápida: Para achar um dado desconhecido pela mediana, ordene os conhecidos e teste os intervalos ao redor do centro.",
  "pegadinha": "Emprega “necessariamente” para testar se o candidato confere todos os intervalos possíveis de inserção de x no rol.",
  "conhecimento": "Em amostra de tamanho par com incógnita, a mediana fixa de forma única a incógnita quando ela ocupa uma das duas posições centrais.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-10-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Conceitos",
  "dificuldade": 5,
  "raciocinio": "Distinguir dois termos centrais (em n par) da existência de uma única mediana.",
  "enunciado": "Multiplicando-se por uma constante positiva todos os valores de um rol finito, a média aritmética, a mediana e eventual moda ficam multiplicadas por essa constante; contudo, assim como ocorre com a moda, um conjunto com quantidade par de valores distintos admite duas medianas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine dar zoom de 2 vezes numa foto de quatro pessoas em fila. Todas as distâncias dobram, mas o ponto exato do centro da fila continua sendo um único ponto entre as duas pessoas do meio, nunca dois centros.\nRegra: Ao multiplicar todos os valores por uma constante positiva k, a média, a mediana e eventual moda também ficam multiplicadas por k. Porém, diferente da moda (que pode não existir ou ter mais de um valor), a mediana de um conjunto finito é sempre única: quando há quantidade par de dados, calcula-se a média aritmética dos dois termos centrais para obter um só número.\nConclusão: A primeira parte está correta, mas a segunda erra ao chamar os dois termos centrais de “duas medianas”.\nRegra rápida: Moda pode ter zero, um ou vários valores; mediana de um conjunto finito é sempre um único valor.",
  "pegadinha": "Mistura a propriedade correta da mudança de escala com a confusão clássica entre “dois termos centrais” e “duas medianas”.",
  "conhecimento": "Mesmo quando n é par e os dois termos centrais são distintos, a mediana é única (a média aritmética entre eles).",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-10-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Conceitos",
  "dificuldade": 5,
  "raciocinio": "Confirmar unicidade da mediana em conjunto amodal e sua maior robustez frente à média.",
  "enunciado": "Todo conjunto numérico finito e não vazio possui exatamente uma mediana, mesmo quando é amodal, e essa medida apresenta maior resistência a valores discrepantes do que a média aritmética.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine um grupo de cinco pessoas em que ninguém tem a mesma idade. Não existe uma idade campeã de repetições (sem moda), mas ainda existe exatamente uma idade bem no meio da fila, que quase não se abala se entrar um centenário na ponta.\nRegra: Um conjunto amodal é aquele sem valor mais frequente que os demais. Ainda assim, todo conjunto numérico finito e não vazio pode ser ordenado e terá sempre uma única mediana (o termo central se n for ímpar, ou a média dos dois centrais se n for par). Como depende da posição e não da soma de todos os números, a mediana resiste muito mais a valores discrepantes (extremos) do que a média aritmética.\nConclusão: Todas as afirmações do enunciado são verdadeiras, apesar do uso de “Todo” e “exatamente uma”.\nRegra rápida: Todo conjunto finito não vazio tem uma única mediana, mesmo sendo amodal, e ela é mais resistente que a média.",
  "pegadinha": "Usa termos absolutos (“Todo”, “exatamente uma”) e o termo técnico “amodal” para induzir dúvida numa regra verdadeira.",
  "conhecimento": "Conjuntos amodais não têm moda, mas todo conjunto numérico finito não vazio possui mediana única e mais robusta que a média.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-07-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Box plot",
  "dificuldade": 5,
  "raciocinio": "Calcular IIQ = Q₃ − Q₁ e o limite superior Q₃ + 1,5 × IIQ sem esquecer o fator 1,5.",
  "enunciado": "Em um box plot das idades de servidores, com primeiro quartil igual a 28, mediana igual a 34 e terceiro quartil igual a 44, o intervalo interquartílico é 16 e, pelo critério padrão de valores atípicos, uma idade igual a 62 classifica-se como atípica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa faixa de temperatura normal de um aparelho com uma margem extra de tolerância antes de tocar o alarme. Só dispara o alarme de valor atípico o que passar dessa margem completa.\nFórmula: IIQ = Q₃ − Q₁, onde IIQ é o intervalo interquartílico (largura da caixa, em anos). Limite superior = Q₃ + 1,5 × IIQ. Serve aqui para testar se 62 anos passa do limite.\nPasso 1: Calcular o intervalo interquartílico. IIQ = 44 − 28 = 16 anos.\nPasso 2: Calcular a margem de 1,5 vez o IIQ. 1,5 × 16 = 24 anos.\nPasso 3: Somar a margem ao terceiro quartil. Limite superior = 44 + 24 = 68 anos.\nConclusão: O IIQ vale mesmo 16, mas 62 está abaixo de 68 anos, logo não é atípico. O erro vem de esquecer de multiplicar por 1,5 e fazer 44 + 16 = 60, julgando 62 fora do limite.\nRegra rápida: No box plot, a margem de atípico é sempre 1,5 × IIQ a partir de Q₁ e Q₃, nunca 1 × IIQ.",
  "pegadinha": "Acerta o IIQ (16) e testa o valor 62 para derrubar quem esquece o fator 1,5 e calcula o teto errado de 44 + 16 = 60.",
  "conhecimento": "O limite superior de valores atípicos no box plot é Q₃ + 1,5 × IIQ, onde IIQ = Q₃ − Q₁.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-07-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Box plot",
  "dificuldade": 5,
  "raciocinio": "Confirmar os 50% dentro da caixa e calcular o limite inferior Q₁ − 1,5 × IIQ a partir de Q₁.",
  "enunciado": "Em um box plot cujos quartis são Q₁ = 30, Q₂ = 35 e Q₃ = 42, a caixa central concentra 50% das observações e, pelo critério padrão de valores atípicos, um registro igual a 14 não se classifica como atípico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa caixa de ferramentas que guarda a metade central das peças (de 25% até 75%) e tem uma folga de segurança para baixo antes de chamar uma peça de fora do padrão.\nFórmula: IIQ = Q₃ − Q₁. Limite inferior = Q₁ − 1,5 × IIQ. Essa fórmula mede até onde os valores podem descer sem virar atípicos.\nPasso 1: Conferir o percentual dentro da caixa. De Q₁ (25%) até Q₃ (75%) há 75% − 25% = 50% dos dados.\nPasso 2: Calcular o IIQ e a margem. IIQ = 42 − 30 = 12. Margem = 1,5 × 12 = 18.\nPasso 3: Subtrair a margem de Q₁. Limite inferior = 30 − 18 = 12.\nConclusão: A caixa reúne 50% dos dados e 14 está acima do limite inferior (12), então 14 realmente não é atípico. Quem subtrai a margem da mediana (35 − 18 = 17) ou esquece o 1,5 (30 − 12 = 18) acha erroneamente que 14 é atípico.\nRegra rápida: O limite inferior do box plot parte sempre de Q₁ menos 1,5 × IIQ, nunca da mediana.",
  "pegadinha": "Escolhe o valor 14 para derrubar tanto quem subtrai 1,5 × IIQ da mediana (17) quanto quem esquece o fator 1,5 (18).",
  "conhecimento": "A caixa do box plot contém 50% dos dados (de Q₁ a Q₃) e o limite inferior de outliers é Q₁ − 1,5 × IIQ.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-08-1",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Quartis, decis e percentis",
  "dificuldade": 5,
  "raciocinio": "Checar o número de partes formadas pelos 3 quartis e o sentido abaixo/acima de Q₃.",
  "enunciado": "Em uma série ordenada de valores contínuos distintos, os três quartis dividem o rol em quatro partes de mesma proporção, sendo que o terceiro quartil delimita 75% das observações acima dele e 25% abaixo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: Pense numa corrida com 100 atletas em fila. Quando você marca a posição dos 75% do pelotão (terceiro quartil), já deixou 75 atletas para trás (abaixo) e restam apenas 25 na frente (acima).\nRegra: Os três quartis (Q₁, Q₂ e Q₃) funcionam como três cortes que dividem o rol ordenado em quatro faixas de 25% cada. Por definição, as separatrizes medem a porcentagem acumulada abaixo do ponto: Q₁ deixa 25% abaixo, Q₂ deixa 50% abaixo e Q₃ deixa 75% abaixo e 25% acima.\nConclusão: A primeira parte acerta ao dizer que três quartis geram quatro partes, mas a segunda inverte o sentido de Q₃, trocando “abaixo” por “acima”.\nRegra rápida: O número da separatriz indica sempre a fatia que fica abaixo dela: Q₃ deixa 75% abaixo e 25% acima.",
  "pegadinha": "Acerta que 3 quartis formam 4 partes para baixar a guarda e inverte os 75% abaixo/acima de Q₃ no fim da frase.",
  "conhecimento": "Três quartis dividem o rol em quatro partes de 25%, e Q₃ deixa 75% das observações abaixo dele e 25% acima.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a09-08-2",
  "materia": "rlm",
  "aula": "rlm-21",
  "topico": "Mediana",
  "subassunto": "Quartis, decis e percentis",
  "dificuldade": 5,
  "raciocinio": "Converter D₁ (10%) e D₉ (90%) para porcentagens acumuladas e subtrair para achar a faixa interna.",
  "enunciado": "Em uma distribuição contínua de valores distintos, os nove decis dividem o rol em dez partes de igual proporção, e o intervalo compreendido entre o primeiro decil e o nono decil concentra exatamente 80% das observações.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: Imagine uma pista de corrida dividida em 10 trechos iguais por 9 cones numerados de 1 a 9. Se você descartar o trecho antes do cone 1 e o trecho depois do cone 9, sobram 8 trechos no meio, ou seja, 80% da pista.\nFórmula: Cada decil Dk acumula k × 10% dos dados abaixo dele. A fatia entre dois decis é a diferença entre suas porcentagens acumuladas.\nPasso 1: Conferir o número de partes. Nove marcos (D₁ até D₉) fazem 9 cortes e geram 10 faixas de 10% cada.\nPasso 2: Converter D₁ e D₉ em porcentagem acumulada. D₁ = 1 × 10% = 10% e D₉ = 9 × 10% = 90%.\nPasso 3: Subtrair para achar o intervalo entre eles. 90% − 10% = 80% das observações.\nConclusão: Tanto a divisão em dez partes quanto a concentração de 80% entre D₁ e D₉ estão corretas. Quem confunde D₉ com 9% ou acha que 9 decis geram 9 partes erra.\nRegra rápida: Nove decis formam 10 faixas de 10%; entre Da e Db ficam (b − a) × 10% dos dados.",
  "pegadinha": "Testa a confusão entre quantidade de marcos (9) e quantidade de partes (10), além da armadilha de associar D₉ a 9%.",
  "conhecimento": "Os nove decis dividem o rol em dez partes de 10%, e o intervalo de D₁ (10%) a D₉ (90%) contém 80% dos dados.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-01-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda de dados brutos",
  "subassunto": "Duas modas e média do conjunto",
  "dificuldade": 5,
  "raciocinio": "Contar as repetições, tirar a média das modas e depois a média geral.",
  "enunciado": "Em dez abordagens, o número de ocupantes sem cinto foi 3, 5, 5, 7, 7, 7, 9, 9, 9 e 12, somadas as ocorrências por turno. Esse conjunto é bimodal, e a média aritmética das duas modas coincide com a média aritmética dos dez valores.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a moda é o “mais pedido do cardápio”. Se dois pratos empatam no topo, há duas modas. A média é outra coisa: é dividir a conta em partes iguais.\nRegra: moda é o valor que mais se repete. Média = soma de todos os valores ÷ quantidade de valores.\nPasso 1: contar as repetições. O 7 aparece 3 vezes, e o 9 também. O 5 aparece só 2 vezes. Há duas modas: 7 e 9.\nPasso 2: média das modas. (7 + 9) ÷ 2 = 8.\nPasso 3: somar os dez valores. 3 + 5 + 5 + 7 + 7 + 7 + 9 + 9 + 9 + 12 = 73.\nPasso 4: média do conjunto. 73 ÷ 10 = 7,3.\nConclusão: o conjunto é mesmo bimodal, mas 8 é diferente de 7,3. O erro é achar que a moda dupla arrasta a média para o meio dela.\nRegra rápida: moda se conta, média se calcula. Uma não dá a outra.",
  "pegadinha": "Confirmar as duas modas e aceitar o resto sem somar.",
  "conhecimento": "Um conjunto pode ter uma, duas, várias ou nenhuma moda.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-02-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda de dados com classes",
  "subassunto": "Moda bruta e moda de Czuber",
  "dificuldade": 5,
  "raciocinio": "Achar a classe modal, as duas diferenças e aplicar a fórmula.",
  "enunciado": "Na tabela de velocidades de um trecho, em km/h, há 8 veículos na classe 40 ⊢ 50, 20 na classe 50 ⊢ 60 e 12 na classe 60 ⊢ 70. Nessa tabela, a moda calculada pelo método de Czuber supera a moda bruta em 1 km/h.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: a classe mais cheia é como o banco mais disputado do ônibus. Czuber ainda olha os vizinhos: a moda é puxada para o lado do vizinho mais cheio.\nFórmula: moda de Czuber = L + [d₁ ÷ (d₁ + d₂)] × h. L é o começo da classe mais cheia, d₁ é a diferença para a classe de antes, d₂ é a diferença para a de depois e h é a largura da classe. Moda bruta = meio da classe.\nPasso 1: classe mais cheia. É a 50 ⊢ 60, com 20 veículos. L = 50 e h = 10.\nPasso 2: moda bruta. (50 + 60) ÷ 2 = 55.\nPasso 3: diferenças. d₁ = 20 − 8 = 12 e d₂ = 20 − 12 = 8.\nPasso 4: Czuber. 50 + [12 ÷ (12 + 8)] × 10 = 50 + 0,6 × 10 = 56.\nPasso 5: comparar. 56 − 55 = 1 km/h.\nConclusão: a diferença é de 1 km/h, como diz o item. Quem troca d₁ por d₂ acha 54 e inverte o resultado.\nRegra rápida: em Czuber, a diferença para a classe anterior vai em cima da fração.",
  "pegadinha": "Colocar d₂ no lugar de d₁ e achar 54 km/h.",
  "conhecimento": "A moda de Czuber se aproxima da classe vizinha com maior frequência.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-03-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda de dados com classes",
  "subassunto": "Relação de Pearson e assimetria",
  "dificuldade": 5,
  "raciocinio": "Calcular a moda, ordenar as três medidas e ver para que lado a média foi.",
  "enunciado": "Em uma distribuição moderadamente assimétrica, a mediana é 62 e a média é 65. Pela relação empírica de Pearson, a moda dessa distribuição é 56, o que caracteriza assimetria negativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: poucos valores muito altos puxam a média para cima, como um salário enorme em uma sala de salários comuns. A moda fica para trás, onde está a maioria.\nFórmula: moda = 3 × mediana − 2 × média. Ela é uma estimativa para distribuições com pouca assimetria.\nPasso 1: multiplicar. 3 × 62 = 186 e 2 × 65 = 130.\nPasso 2: subtrair. 186 − 130 = 56. Esse valor confere.\nPasso 3: colocar em ordem. Moda 56, mediana 62, média 65.\nPasso 4: ler a assimetria. Com a média acima da moda, a cauda está do lado dos valores altos. Isso é assimetria positiva, ou à direita.\nConclusão: a moda está certa, mas a assimetria é positiva. O item trocou o sinal no final.\nRegra rápida: média maior que a moda, assimetria positiva. Média menor que a moda, assimetria negativa.",
  "pegadinha": "Conferir só a conta da moda e aceitar o nome da assimetria.",
  "conhecimento": "O sinal da assimetria é o mesmo da diferença entre a média e a moda.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-04-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda de variável nominal",
  "subassunto": "Códigos numéricos em variável nominal",
  "dificuldade": 5,
  "raciocinio": "Classificar a variável antes de escolher a medida.",
  "enunciado": "Em um levantamento com 45 carros, 30 motos e 25 caminhões, uma equipe atribuiu os códigos 1, 2 e 3, nessa ordem, aos tipos de veículo. Nesse caso, o valor 1,8, média dos códigos, é medida de posição adequada para a variável tipo de veículo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: o número da camisa do jogador não mede nada. Somar a camisa 9 com a 10 não diz quem joga melhor. Os códigos dos veículos são só etiquetas.\nRegra: tipo de veículo é uma variável nominal: só tem nomes, sem ordem nem tamanho. Para ela, a única medida de posição que faz sentido é a moda, a categoria que mais aparece.\nPasso 1: conferir a conta. 45 × 1 + 30 × 2 + 25 × 3 = 180. 180 ÷ 100 = 1,8. A conta fecha.\nPasso 2: ver o sentido. O que seria um veículo de tipo 1,8? Nada. Se os códigos fossem 5, 1 e 9, a média mudaria, mas os veículos seriam os mesmos.\nPasso 3: usar a medida certa. A moda é carro, com 45 registros.\nConclusão: a conta está certa, mas a medida não serve. Código não transforma nome em quantidade.\nRegra rápida: variável de nomes só aceita moda.",
  "pegadinha": "Conferir a conta, ver que 1,8 está certo e aceitar a conclusão.",
  "conhecimento": "A mediana também não serve para variável nominal, pois não há ordem entre as categorias.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-05-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Propriedades da moda",
  "subassunto": "Mudança de escala com sinal negativo",
  "dificuldade": 5,
  "raciocinio": "Aplicar a expressão diretamente ao 18.",
  "enunciado": "A moda de um conjunto de valores é 18. Se cada valor x for substituído por 50 − 2x, a moda do novo conjunto será 14.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: se a loja muda todos os preços pela mesma regra, o preço mais comum também muda por essa regra. Quem era o mais repetido continua sendo.\nRegra: quando todos os valores passam pela mesma conta, a moda passa pela mesma conta. Isso vale também quando a conta tem sinal de menos.\nPasso 1: escrever a conta para a moda. Nova moda = 50 − 2 × 18.\nPasso 2: multiplicar primeiro. 2 × 18 = 36.\nPasso 3: subtrair. 50 − 36 = 14.\nConclusão: a nova moda é 14, como diz o item. Quem faz a subtração antes, (50 − 2) × 18, erra a ordem das contas. Quem inverte e faz 36 − 50 acha −14.\nRegra rápida: média, mediana e moda acompanham a mesma conta feita em todos os valores.",
  "pegadinha": "Errar a ordem das operações ou achar que o sinal de menos impede a regra.",
  "conhecimento": "As repetições não mudam, pois valores iguais continuam iguais depois da conta.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-22-06-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda de dados com classes",
  "subassunto": "Classes de larguras diferentes",
  "dificuldade": 5,
  "raciocinio": "Dividir cada frequência pela largura e comparar.",
  "enunciado": "Em uma tabela com classes de amplitudes diferentes, há 30 casos em 0 ⊢ 20, 24 casos em 20 ⊢ 30 e 36 casos em 30 ⊢ 60. Nessa tabela, a classe modal é a 20 ⊢ 30, embora seja a de menor frequência absoluta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: um ônibus grande com 36 pessoas pode estar mais vazio que uma van com 24. Para saber onde está mais apertado, divida as pessoas pelo espaço.\nFórmula: densidade = número de casos ÷ largura da classe. Ela serve quando as classes têm larguras diferentes. A classe modal é a de maior densidade.\nPasso 1: classe 0 ⊢ 20. Largura 20. 30 ÷ 20 = 1,5.\nPasso 2: classe 20 ⊢ 30. Largura 10. 24 ÷ 10 = 2,4.\nPasso 3: classe 30 ⊢ 60. Largura 30. 36 ÷ 30 = 1,2.\nPasso 4: comparar. A maior densidade é 2,4, da classe 20 ⊢ 30.\nConclusão: a classe modal é a 20 ⊢ 30, mesmo com menos casos. O item está certo. Quem olha só a frequência escolhe a 30 ⊢ 60, que tem 36.\nRegra rápida: larguras iguais, olhe a frequência. Larguras diferentes, olhe a densidade.",
  "pegadinha": "Escolher a classe com 36 casos sem notar que ela é três vezes mais larga.",
  "conhecimento": "No histograma, a altura de cada barra é a densidade quando as classes têm larguras diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a08-08-1",
  "materia": "rlm",
  "aula": "rlm-22",
  "topico": "Moda",
  "subassunto": "Mediana obtida pela relação de Pearson",
  "dificuldade": 5,
  "raciocinio": "Substituir os dois valores conhecidos e isolar a mediana.",
  "enunciado": "Em uma distribuição levemente assimétrica, a média é 48 e a moda é 42. Pela relação empírica de Pearson, a mediana dessa distribuição é aproximadamente 45.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: a mediana fica entre a moda e a média, mas não bem no meio. Ela mora mais perto da média, como quem prefere um dos dois vizinhos.\nFórmula: moda = 3 × mediana − 2 × média. Aqui já temos a moda e a média, então é preciso virar a conta para achar a mediana.\nPasso 1: colocar os números. 42 = 3 × mediana − 2 × 48.\nPasso 2: multiplicar. 2 × 48 = 96. Fica 42 = 3 × mediana − 96.\nPasso 3: passar o 96 para o outro lado, somando. 42 + 96 = 138. Então 3 × mediana = 138.\nPasso 4: dividir. 138 ÷ 3 = 46.\nConclusão: a mediana é cerca de 46, e não 45. O 45 vem de tirar a média simples entre 42 e 48.\nRegra rápida: a mediana fica a 1/3 do caminho que vai da média até a moda.",
  "pegadinha": "Colocar a mediana bem no meio entre a moda e a média.",
  "conhecimento": "A relação de Pearson é aproximada e vale para distribuições pouco assimétricas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-01-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância",
  "subassunto": "Variância populacional e amostral",
  "dificuldade": 5,
  "raciocinio": "Calcular a soma dos quadrados uma vez e dividir pelos dois números.",
  "enunciado": "Em cinco turnos, um agente registrou 4, 6, 8, 10 e 12 autuações. Se esses valores forem tratados como uma amostra, a variância será 10, valor 25% maior que o da variância populacional calculada com os mesmos dados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: a variância mede o quanto os valores se espalham em volta da média, como pessoas que ficam perto ou longe do centro da sala.\nFórmula: variância = soma dos quadrados das distâncias até a média ÷ n. Para amostra, divide-se por n − 1. n é a quantidade de valores.\nPasso 1: média. (4 + 6 + 8 + 10 + 12) ÷ 5 = 40 ÷ 5 = 8.\nPasso 2: distâncias até a média. −4, −2, 0, 2 e 4.\nPasso 3: quadrados e soma. 16 + 4 + 0 + 4 + 16 = 40.\nPasso 4: variância populacional. 40 ÷ 5 = 8.\nPasso 5: variância amostral. 40 ÷ (5 − 1) = 40 ÷ 4 = 10.\nPasso 6: comparar. 10 ÷ 8 = 1,25, ou seja, 25% a mais.\nConclusão: os dois dados do item estão certos. Quem divide por 5 nos dois casos acha 8 e marca errado.\nRegra rápida: população divide por n. Amostra divide por n − 1.",
  "pegadinha": "Usar n = 5 também para a amostra.",
  "conhecimento": "A variância amostral é sempre maior que a populacional dos mesmos dados, se eles não forem todos iguais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-02-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Coeficiente de variação",
  "subassunto": "Dispersão absoluta e relativa",
  "dificuldade": 5,
  "raciocinio": "Dividir cada desvio pela média do próprio trecho.",
  "enunciado": "No trecho A, a velocidade média foi de 90 km/h, com desvio-padrão de 9 km/h. No trecho B, a média foi de 60 km/h, com desvio-padrão de 7,5 km/h. Assim, a dispersão absoluta é maior em A, mas a relativa é maior em B, com coeficiente de variação de 12,5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: errar R$ 9 em uma compra de R$ 90 pesa menos do que errar R$ 7,50 em uma de R$ 60. O que conta é o tamanho do erro perto do total.\nFórmula: coeficiente de variação = desvio-padrão ÷ média. Ele sai em porcentagem e serve para comparar grupos com médias diferentes.\nPasso 1: dispersão absoluta. É o próprio desvio-padrão: 9 em A e 7,5 em B. Maior em A.\nPasso 2: trecho A. 9 ÷ 90 = 0,10 = 10%.\nPasso 3: trecho B. 7,5 ÷ 60 = 0,125 = 12,5%.\nPasso 4: comparar. 12,5% é maior que 10%.\nConclusão: maior dispersão absoluta em A e maior dispersão relativa em B, como diz o item. Quem olha só o desvio-padrão acha que A varia mais nos dois sentidos.\nRegra rápida: médias diferentes, compare pelo coeficiente de variação.",
  "pegadinha": "Concluir que A varia mais só porque 9 é maior que 7,5.",
  "conhecimento": "O coeficiente de variação não tem unidade, por isso compara até grandezas diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-03-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Propriedades da variância",
  "subassunto": "Efeito no desvio-padrão",
  "dificuldade": 5,
  "raciocinio": "Tirar a raiz, multiplicar por 3 e ignorar o + 10.",
  "enunciado": "Um conjunto de dados tem variância igual a 16. Se cada valor for multiplicado por 3 e, em seguida, somado a 10, o desvio-padrão do novo conjunto será igual a 22.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: se todos na fila dão dois passos para a frente, a distância entre eles não muda. Mas, se a fila é esticada como um elástico, a distância aumenta.\nRegra: somar o mesmo número não muda o desvio-padrão. Multiplicar por um número multiplica o desvio-padrão por ele, sem sinal. Na variância, multiplica pelo quadrado.\nPasso 1: desvio-padrão inicial. É a raiz da variância: √16 = 4.\nPasso 2: multiplicar por 3. 4 × 3 = 12.\nPasso 3: somar 10. Não muda nada. Continua 12.\nPasso 4: conferir pela variância. 16 × 3² = 16 × 9 = 144, e √144 = 12.\nConclusão: o novo desvio-padrão é 12, e não 22. O 22 vem de 4 × 3 + 10, somando o 10 que deveria ficar de fora.\nRegra rápida: soma desloca, multiplicação espalha. Só a multiplicação mexe no desvio.",
  "pegadinha": "Aplicar a conta inteira, 4 × 3 + 10 = 22, como se fosse a média.",
  "conhecimento": "Média e mediana sentem a soma. Variância e desvio-padrão não sentem.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-03-2",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Propriedades da variância",
  "subassunto": "Soma de constante e coeficiente de variação",
  "dificuldade": 5,
  "raciocinio": "Ver o que acontece com o desvio e com a média em separado.",
  "enunciado": "Somar uma mesma constante positiva a todos os valores de um conjunto de dados positivos e não todos iguais mantém o desvio-padrão e reduz o coeficiente de variação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: três irmãos têm 2, 4 e 6 anos. A diferença entre eles é grande perto da idade. Daqui a 50 anos, a diferença é a mesma, mas quase ninguém nota.\nRegra: coeficiente de variação = desvio-padrão ÷ média. Somar a mesma quantia sobe a média, mas não muda as distâncias entre os valores.\nPasso 1: desvio-padrão. Todos andam juntos, então o espalhamento é igual.\nPasso 2: média. Ela sobe exatamente a quantia somada.\nPasso 3: a divisão. Mesmo número em cima e número maior embaixo: o resultado diminui.\nPasso 4: exemplo. Desvio 5 e média 20 dão 25%. Somando 30, a média vira 50, e 5 ÷ 50 = 10%.\nConclusão: o desvio fica igual, e o coeficiente cai. O item está certo. O erro comum é achar que, se uma medida de dispersão não muda, a outra também não muda.\nRegra rápida: somar mexe no coeficiente de variação, porque mexe na média.",
  "pegadinha": "Estender ao coeficiente de variação a regra de que a soma não altera a dispersão.",
  "conhecimento": "Multiplicar todos os valores por um mesmo número positivo não muda o coeficiente de variação.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-04-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância",
  "subassunto": "Desvio-padrão a partir das somas",
  "dificuldade": 5,
  "raciocinio": "Dividir as duas somas por 20, subtrair e tirar a raiz.",
  "enunciado": "Em um conjunto de 20 valores, a soma dos valores é 240, e a soma dos quadrados dos valores é 3.380. Nessa situação, o desvio-padrão populacional desse conjunto é igual a 5.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: às vezes você não vê a lista, só o total no rodapé da nota. Com dois totais, dá para achar o espalhamento sem ver cada valor.\nFórmula: variância = média dos quadrados − quadrado da média. O desvio-padrão é a raiz da variância. Serve quando o item dá as somas prontas.\nPasso 1: média dos valores. 240 ÷ 20 = 12.\nPasso 2: média dos quadrados. 3.380 ÷ 20 = 169.\nPasso 3: quadrado da média. 12² = 144.\nPasso 4: variância. 169 − 144 = 25.\nPasso 5: desvio-padrão. √25 = 5.\nConclusão: o desvio-padrão é 5, como diz o item. Quem esquece de subtrair o quadrado da média faz √169 e acha 13. Quem para no passo 4 responde 25.\nRegra rápida: média dos quadrados menos quadrado da média. Nessa ordem, e depois a raiz.",
  "pegadinha": "Parar na variância ou tirar a raiz de 169.",
  "conhecimento": "A variância nunca é negativa. Se der negativa, a ordem da subtração foi trocada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-05-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Variância relativa",
  "subassunto": "Divisão pelo quadrado da média",
  "dificuldade": 5,
  "raciocinio": "Elevar a média ao quadrado, dividir e conferir pelo coeficiente de variação.",
  "enunciado": "Um conjunto de dados tem média 20 e variância 36. A variância relativa desse conjunto é igual a 1,8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: para comparar uma área com outra, as duas precisam estar em metros quadrados. A variância já vem ao quadrado, então a média também precisa ir ao quadrado.\nFórmula: variância relativa = variância ÷ média². Ela é o mesmo que o coeficiente de variação ao quadrado e não tem unidade.\nPasso 1: quadrado da média. 20² = 400.\nPasso 2: dividir. 36 ÷ 400 = 0,09.\nPasso 3: conferir pelo outro caminho. Desvio-padrão: √36 = 6. Coeficiente de variação: 6 ÷ 20 = 0,3. Ao quadrado: 0,3² = 0,09.\nConclusão: a variância relativa é 0,09, e não 1,8. O 1,8 vem de dividir 36 por 20, sem elevar a média ao quadrado.\nRegra rápida: variância relativa é o coeficiente de variação ao quadrado.",
  "pegadinha": "Dividir a variância pela média simples: 36 ÷ 20 = 1,8.",
  "conhecimento": "Desvio se divide pela média. Variância se divide pela média ao quadrado.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-23-06-1",
  "materia": "rlm",
  "aula": "rlm-23",
  "topico": "Amplitudes",
  "subassunto": "Efeito do aumento do maior valor",
  "dificuldade": 5,
  "raciocinio": "Ver quais valores entram em cada medida.",
  "enunciado": "Em um rol de 11 velocidades, o primeiro quartil é o 3º termo, e o terceiro quartil é o 9º. Se apenas o maior valor for aumentado, a amplitude total crescerá, ao passo que a amplitude interquartílica e o desvio-padrão permanecerão inalterados.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: em uma fila por altura, troque só o mais alto por um gigante. Quem está no meio da fila não percebe, mas a diferença entre o primeiro e o último aumenta.\nRegra: amplitude total = maior − menor. Amplitude interquartílica = terceiro quartil − primeiro quartil. O desvio-padrão usa todos os valores.\nPasso 1: amplitude total. O maior subiu, então ela cresce.\nPasso 2: amplitude interquartílica. Usa só o 9º e o 3º termos. O 11º não entra, então ela não muda.\nPasso 3: desvio-padrão. Ele depende de todos os valores. O 11º, que já era o maior, se afasta ainda mais da média, e o desvio aumenta.\nConclusão: as duas amplitudes estão certas, mas o desvio-padrão muda. O erro está na última parte.\nRegra rápida: quartis resistem a valor extremo. Média, desvio-padrão e amplitude total não resistem.",
  "pegadinha": "Colocar o desvio-padrão no grupo das medidas que não sentem valores extremos.",
  "conhecimento": "Por resistir a valores extremos, a amplitude interquartílica é usada quando há dados muito fora do padrão.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-01-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Princípio multiplicativo",
  "subassunto": "Senha par sem zero na frente",
  "dificuldade": 5,
  "raciocinio": "Dividir em dois casos, multiplicar em cada um e somar.",
  "enunciado": "Uma senha tem quatro algarismos distintos, não começa por zero e forma um número par. Nessas condições, há 2.296 senhas possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: o zero é aquele convidado que serve para o fim, mas não pode entrar na frente. Por isso ele merece uma conta só dele.\nRegra: multiplique as opções de cada posição. Se o zero muda as opções, separe em dois casos e some no final.\nPasso 1: senhas que terminam em zero. Último: 1 opção. Primeiro: 9 (de 1 a 9). Segundo: 8. Terceiro: 7. Total: 9 × 8 × 7 = 504.\nPasso 2: senhas que terminam em 2, 4, 6 ou 8. Último: 4 opções. Primeiro: 8, pois saem o zero e o que já foi usado. Segundo: 8, pois o zero agora pode entrar. Terceiro: 7.\nPasso 3: multiplicar. 4 × 8 × 8 × 7 = 1.792.\nPasso 4: somar os casos. 504 + 1.792 = 2.296.\nConclusão: o total é 2.296, como diz o item. Quem faz tudo de uma vez, 9 × 8 × 7 × 5 = 2.520, erra porque o zero altera as opções da primeira posição.\nRegra rápida: número par com zero proibido na frente, separe “termina em zero” de “não termina em zero”.",
  "pegadinha": "Tratar o zero igual aos outros pares e fazer uma conta só.",
  "conhecimento": "Comece a contar pela posição com mais restrições.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-02-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação",
  "subassunto": "Anagramas com letras iguais separadas",
  "dificuldade": 5,
  "raciocinio": "Corrigir o total pela repetição e depois tirar os casos com as letras juntas.",
  "enunciado": "O número de anagramas da palavra BALIZA em que as duas letras A não aparecem juntas é igual a 600.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: trocar de lugar duas camisas brancas iguais não muda a gaveta. Com as duas letras A é a mesma coisa: trocar uma pela outra não cria palavra nova.\nFórmula: anagramas = n! ÷ 2! quando uma letra aparece 2 vezes. n é o número de letras, e n! = n × (n − 1) × … × 1. Separados = total − juntos.\nPasso 1: total de anagramas. BALIZA tem 6 letras, com dois A. 6! ÷ 2! = 720 ÷ 2 = 360.\nPasso 2: as duas letras A juntas. Viram um bloco. Bloco, B, L, I e Z são 5 peças: 5! = 120.\nPasso 3: separadas. 360 − 120 = 240.\nConclusão: são 240 anagramas, e não 600. O 600 vem de 720 − 120, sem dividir o total por 2! por causa das letras iguais.\nRegra rápida: letra repetida, divida pelo fatorial de quantas vezes ela aparece.",
  "pegadinha": "Usar 6! = 720 como total, ignorando a letra repetida.",
  "conhecimento": "No bloco AA não se multiplica por 2, pois trocar letras iguais não muda nada.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-03-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Combinação",
  "subassunto": "Pelo menos um integrante de um grupo",
  "dificuldade": 5,
  "raciocinio": "Calcular o total e descontar as comissões só de agentes.",
  "enunciado": "Uma comissão de 4 pessoas será formada a partir de 7 agentes e 3 inspetores. O número de comissões distintas com pelo menos um inspetor é igual a 252.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: se você escolhe primeiro o inspetor João e depois Maria, ou primeiro Maria e depois João, a comissão é a mesma. Contar as duas é contar repetido.\nFórmula: pelo menos um = todas − nenhuma. C(n, p) conta os grupos de p pessoas entre n, sem ligar para a ordem.\nPasso 1: todas as comissões. C(10, 4) = (10 × 9 × 8 × 7) ÷ (4 × 3 × 2 × 1) = 5.040 ÷ 24 = 210.\nPasso 2: comissões sem inspetor. Só agentes: C(7, 4) = 35.\nPasso 3: subtrair. 210 − 35 = 175.\nConclusão: são 175 comissões. Repare que 252 é mais do que todas as comissões possíveis, que são 210. Ele vem de 3 × C(9, 3) = 3 × 84: escolher um inspetor e completar com qualquer pessoa, o que conta várias comissões mais de uma vez.\nRegra rápida: em “pelo menos um”, faça o total menos nenhum.",
  "pegadinha": "Fixar um inspetor e completar com os 9 restantes.",
  "conhecimento": "Reservar uma vaga para um dos inspetores gera repetição quando entram dois ou mais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-04-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Arranjo",
  "subassunto": "Rotas diferentes com restrição",
  "dificuldade": 5,
  "raciocinio": "Contar as opções rota por rota, da mais restrita para a mais livre.",
  "enunciado": "De 8 viaturas, 3 serão escaladas, uma para cada rota: norte, centro e sul. Se duas das 8 não podem fazer a rota norte, há 252 modos de realizar essa escala.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: ao arrumar a mesa, coloque primeiro quem tem exigência. Quem aceita qualquer lugar fica para o fim.\nRegra: rotas diferentes, então a ordem importa. Multiplique as opções de cada rota, começando pela que tem restrição.\nPasso 1: rota norte. Das 8 viaturas, 2 não podem. Sobram 6 opções.\nPasso 2: rota centro. Uma viatura já saiu, e as outras 7 podem, até as duas restritas. São 7 opções.\nPasso 3: rota sul. Sobram 6 opções.\nPasso 4: multiplicar. 6 × 7 × 6 = 252.\nConclusão: são 252 modos, como diz o item. Quem ignora a restrição acha 8 × 7 × 6 = 336. Quem tira as duas viaturas de todas as rotas acha 6 × 5 × 4 = 120.\nRegra rápida: comece pela posição com restrição e só depois preencha as livres.",
  "pegadinha": "Tirar as duas viaturas da escala inteira, e não só da rota norte.",
  "conhecimento": "Quando cada vaga tem um nome ou função, trocar as pessoas de vaga cria outra escala.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-05-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação circular",
  "subassunto": "Duas pessoas separadas na mesa redonda",
  "dificuldade": 5,
  "raciocinio": "Achar o total circular, achar os juntos e subtrair.",
  "enunciado": "Sete agentes vão sentar-se em volta de uma mesa redonda, e dois deles não podem ficar lado a lado. Se não se contam como diferentes as arrumações obtidas por rotação, há 480 modos de acomodá-los.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: na mesa redonda não há cabeceira. Se todo mundo anda uma cadeira, os vizinhos continuam iguais, e a arrumação é a mesma.\nFórmula: em círculo, n pessoas se arrumam de (n − 1)! modos. Separados = total − juntos.\nPasso 1: total em círculo. (7 − 1)! = 6! = 720.\nPasso 2: os dois juntos. Viram um bloco. Bloco mais 5 pessoas são 6 peças: (6 − 1)! = 120.\nPasso 3: dentro do bloco, os dois podem trocar de lugar. 120 × 2 = 240.\nPasso 4: separados. 720 − 240 = 480.\nConclusão: são 480 modos, como diz o item. Quem esquece a troca dentro do bloco faz 720 − 120 = 600. Quem usa 7! trata a mesa como se fosse fila.\nRegra rápida: mesa redonda, tire 1 antes do fatorial. Bloco de duas pessoas, multiplique por 2.",
  "pegadinha": "Esquecer de multiplicar por 2 ou usar 7! no lugar de 6!.",
  "conhecimento": "Quando a condição é “não ficar junto”, conte os juntos e desconte.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-06-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Partições",
  "subassunto": "Distribuição com mínimo por posto",
  "dificuldade": 5,
  "raciocinio": "Descontar os 8 cones e repartir os 4 restantes.",
  "enunciado": "Doze cones idênticos serão distribuídos entre quatro postos, de modo que cada posto receba no mínimo dois cones. Há 35 distribuições possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: antes de repartir os doces, dê a cada criança o mínimo prometido. Depois, divida só o que sobrou, do jeito que quiser.\nFórmula: para repartir n objetos iguais entre k lugares, aceitando zero: C(n + k − 1, k − 1). O truque é pensar nos objetos e em k − 1 divisórias em fila.\nPasso 1: entregar o mínimo. 4 postos × 2 cones = 8 cones.\nPasso 2: ver o que sobra. 12 − 8 = 4 cones, agora sem exigência.\nPasso 3: usar a fórmula com n = 4 e k = 4. C(4 + 4 − 1, 4 − 1) = C(7, 3).\nPasso 4: calcular. (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = 35.\nConclusão: são 35 distribuições, como diz o item. Quem ignora o mínimo e reparte os 12 cones livremente acha C(15, 3) = 455.\nRegra rápida: objetos iguais com mínimo, entregue o mínimo primeiro e reparta só o resto.",
  "pegadinha": "Aplicar a fórmula aos 12 cones e esquecer o mínimo de dois.",
  "conhecimento": "Como os cones são iguais, só importa quantos cada posto recebe, e não quais.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-07-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Lema de Kaplansky",
  "subassunto": "Dias de plantão não consecutivos",
  "dificuldade": 5,
  "raciocinio": "Achar as folgas, contar os vãos e escolher.",
  "enunciado": "Em um período de 10 dias seguidos, um agente fará 4 plantões, sem que dois deles caiam em dias consecutivos. O número de escalas possíveis é igual a 15.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em 6 cadeiras ocupadas em fila. Os plantões entram nos vãos entre elas e também nas duas pontas. Assim, dois plantões nunca ficam grudados.\nFórmula: C(n − p + 1, p). n é o total de dias e p é o número de plantões. O + 1 aparece porque há um vão a mais que o número de dias de folga.\nPasso 1: dias de folga. 10 − 4 = 6.\nPasso 2: vãos em volta das 6 folgas. Um antes, um depois e cinco no meio: 7 vãos.\nPasso 3: escolher 4 vãos para os plantões. C(7, 4) = C(7, 3) = (7 × 6 × 5) ÷ 6 = 35.\nConclusão: são 35 escalas, e não 15. O 15 é C(6, 4) e vem de esquecer o + 1, ou seja, uma das pontas.\nRegra rápida: sem dois seguidos, conte os vãos: folgas mais 1.",
  "pegadinha": "Usar as 6 folgas como se fossem 6 vãos.",
  "conhecimento": "Sem a restrição, seriam C(10, 4) = 210 escalas.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-24-08-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Princípio da casa dos pombos",
  "subassunto": "Garantia de quatro da mesma unidade",
  "dificuldade": 5,
  "raciocinio": "Testar com 81: 3 por unidade, sem nenhuma com 4.",
  "enunciado": "Um curso reúne agentes lotados nas 27 unidades da Federação. A presença de 81 agentes é suficiente para garantir que pelo menos quatro deles sejam da mesma unidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pense no azar máximo. Ao tirar meias da gaveta no escuro, o pior é pegar uma de cada cor. A garantia só vem depois que o azar acaba.\nRegra: para garantir k iguais entre n grupos, o mínimo é n × (k − 1) + 1. n é o número de grupos e k é quantos iguais se quer.\nPasso 1: pior caso. Cada unidade já tem 3 agentes, mas nenhuma chegou a 4.\nPasso 2: contar esse pior caso. 27 × 3 = 81 agentes.\nPasso 3: com 81, ainda é possível não haver 4 da mesma unidade. Falta 1 agente para quebrar o azar.\nPasso 4: o mínimo é 81 + 1 = 82.\nConclusão: 81 ainda não garante. É preciso 82. O item parou no pior caso e esqueceu de somar 1.\nRegra rápida: monte o pior caso possível e some 1.",
  "pegadinha": "Esquecer o + 1 e tratar o pior caso como garantia.",
  "conhecimento": "Garantir é valer em todos os casos, até no mais azarado.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-022-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Placas com algarismos distintos e final par",
  "dificuldade": 5,
  "raciocinio": "Escolher o último algarismo, depois os outros dois e por fim a letra.",
  "enunciado": "No padrão letra, letra, letra, algarismo, letra, algarismo, algarismo, com 26 letras e 10 algarismos, há 9.360 placas com as três primeiras letras já fixadas, os três algarismos distintos entre si e o último algarismo par.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: preencha a placa como um formulário. Comece pelo campo com mais exigências, que é o último, e deixe os livres para o fim.\nRegra: multiplique as opções de cada posição, descontando o que já foi usado quando não pode repetir.\nPasso 1: três primeiras letras. Já estão fixadas: 1 opção.\nPasso 2: último algarismo. Precisa ser par: 0, 2, 4, 6 ou 8. São 5 opções.\nPasso 3: outros dois algarismos, sem repetir. Sobram 9 opções para um e 8 para o outro. 9 × 8 = 72.\nPasso 4: quarta letra, livre. 26 opções.\nPasso 5: multiplicar tudo. 5 × 72 × 26 = 360 × 26 = 9.360.\nConclusão: são 9.360 placas, como diz o item. Quem começa pelo primeiro algarismo faz 10 × 9 × 5 = 450 e acha 11.700, porque não percebe que algum par já pode ter sido usado.\nRegra rápida: comece sempre pela posição com restrição.",
  "pegadinha": "Multiplicar 10 × 9 × 5 e deixar a restrição para o fim.",
  "conhecimento": "Aqui o zero pode aparecer em qualquer posição, pois placa não é número.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-023-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Dupla que só participa junta",
  "dificuldade": 5,
  "raciocinio": "Separar em dois casos, contar e somar.",
  "enunciado": "Uma equipe de 4 pessoas será formada a partir de 8 policiais, entre os quais João e Maria, que só aceitam participar se ambos forem escolhidos. Nessas condições, há 30 equipes possíveis.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: um casal que só vai à festa junto. Ou vão os dois, ou não vai nenhum. São duas histórias, e cada uma tem a sua conta.\nFórmula: C(n, p) conta os grupos de p pessoas entre n, sem ligar para a ordem. Casos que não acontecem juntos se somam.\nPasso 1: João e Maria na equipe. Faltam 2 vagas para os outros 6 policiais. C(6, 2) = (6 × 5) ÷ 2 = 15.\nPasso 2: nenhum dos dois na equipe. As 4 vagas saem dos outros 6. C(6, 4) = C(6, 2) = 15.\nPasso 3: somar. 15 + 15 = 30.\nConclusão: são 30 equipes, como diz o item. Quem só pensa nos dois dentro acha 15. Quem ignora a condição acha C(8, 4) = 70.\nRegra rápida: “só juntos” quer dizer dois casos: os dois dentro ou os dois fora.",
  "pegadinha": "Esquecer as equipes sem João e sem Maria.",
  "conhecimento": "C(6, 4) = C(6, 2), pois escolher 4 para entrar é o mesmo que escolher 2 para ficar de fora.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-pcpr26-q27-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Três elementos dois a dois separados",
  "dificuldade": 5,
  "raciocinio": "Arrumar as comuns, contar os vãos e encaixar as blindadas.",
  "enunciado": "Seis viaturas distintas, três delas blindadas, serão estacionadas lado a lado, sem que duas blindadas quaisquer fiquem em vagas vizinhas. Há 576 maneiras de estacioná-las.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: três crianças que brigam não podem sentar coladas. Sente primeiro as calmas e depois encaixe cada briguenta em um vão diferente.\nRegra: para deixar elementos separados, arrume os outros primeiro e coloque os restritos nos vãos, no máximo um por vão.\nPasso 1: arrumar as 3 comuns. 3! = 3 × 2 × 1 = 6.\nPasso 2: contar os vãos. Antes, entre e depois das três: 4 vãos.\nPasso 3: colocar as 3 blindadas em vãos diferentes, com ordem. 4 × 3 × 2 = 24.\nPasso 4: multiplicar. 6 × 24 = 144.\nConclusão: são 144 maneiras. O 576 vem de 720 − 144, em que se tiram só os casos com as três blindadas juntas, 4! × 3! = 144. Nessa conta ainda sobram casos com duas coladas e a outra longe, e eles são proibidos.\nRegra rápida: “nenhuma vizinha de outra” se resolve pelos vãos, e não pelo total menos todas juntas.",
  "pegadinha": "Descontar apenas o bloco das três blindadas.",
  "conhecimento": "O total menos os casos juntos só funciona quando há dois elementos restritos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-006-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Número de participantes pelos cumprimentos",
  "dificuldade": 5,
  "raciocinio": "Montar a equação e testar n = 12.",
  "enunciado": "Em uma reunião, cada participante cumprimentou todos os demais com um único aperto de mão. Se houve 66 apertos de mão, havia 12 participantes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: um aperto de mão precisa de duas pessoas. João com Maria e Maria com João é o mesmo aperto, então não se conta duas vezes.\nFórmula: C(n, 2) = n × (n − 1) ÷ 2. n é o número de pessoas. Divide-se por 2 porque cada par apareceria duas vezes.\nPasso 1: montar a conta. n × (n − 1) ÷ 2 = 66.\nPasso 2: passar o 2 para o outro lado. n × (n − 1) = 132.\nPasso 3: procurar dois números seguidos que multiplicados dão 132. 12 × 11 = 132.\nPasso 4: ler a resposta. n = 12.\nConclusão: havia 12 pessoas, como diz o item. Para conferir: 12 × 11 ÷ 2 = 66. Quem esquece de dividir por 2 procura dois números seguidos que dão 66 e não acha.\nRegra rápida: apertos de mão, jogos e duplas: n × (n − 1) ÷ 2.",
  "pegadinha": "Esquecer a divisão por 2 ou responder 11.",
  "conhecimento": "A mesma conta vale para turno único de campeonato, em que cada time enfrenta o outro uma vez.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-013-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Ordem relativa em uma fila",
  "dificuldade": 5,
  "raciocinio": "Calcular 6! e dividir pela quantidade de ordens dos dois.",
  "enunciado": "Seis policiais, entre eles João e Maria, posam lado a lado para uma foto. O número de disposições em que João fica em alguma posição à esquerda de Maria, com ou sem alguém entre eles, é igual a 120.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: olhe todas as fotos possíveis. Em metade delas João está à esquerda de Maria. Na outra metade, à direita. Trocar os dois leva uma metade na outra.\nFórmula: total de filas = n! = n × (n − 1) × … × 1. Se só importa a ordem entre duas pessoas, divida por 2.\nPasso 1: total de filas com 6 pessoas. 6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.\nPasso 2: metade tem João à esquerda. 720 ÷ 2 = 360.\nConclusão: são 360 disposições, e não 120. O 120 é 5! e conta só as filas em que João está colado à esquerda de Maria, como um bloco. O item avisa que pode haver gente entre eles.\nRegra rápida: “à esquerda de” não é “ao lado de”. Para a ordem de duas pessoas, divida o total por 2.",
  "pegadinha": "Tratar João e Maria como bloco, o que exige que fiquem colados.",
  "conhecimento": "Para três pessoas em uma ordem fixa, divide-se por 3! = 6.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-017-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Cargos distintos e comissão sem cargos",
  "dificuldade": 5,
  "raciocinio": "Calcular os dois totais e dividir.",
  "enunciado": "O número de modos de escolher, entre 10 candidatos, um presidente, um relator e um secretário é seis vezes o número de comissões de três pessoas, sem distinção de função, que podem ser formadas com esses candidatos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: três amigos formam um só grupo. Mas, se um dirige, outro lê o mapa e outro cuida da música, o mesmo trio pode se dividir de vários jeitos.\nFórmula: com cargos, a ordem importa: multiplique as opções. Sem cargos, divida por 3!, que é o número de ordens de 3 pessoas.\nPasso 1: com cargos. 10 × 9 × 8 = 720.\nPasso 2: sem cargos. 720 ÷ (3 × 2 × 1) = 720 ÷ 6 = 120.\nPasso 3: comparar. 720 ÷ 120 = 6.\nConclusão: é seis vezes, como diz o item. Cada comissão de 3 pessoas rende 6 divisões de cargos. Quem responde 3 vezes pensa no número de cargos, e não no número de ordens.\nRegra rápida: com cargo, arranjo. Sem cargo, combinação. Um é p! vezes o outro.",
  "pegadinha": "Achar que a razão é 3, por serem três cargos.",
  "conhecimento": "Arranjo = combinação × p!, em que p é o número de escolhidos.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pcpr-rlm-018-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Cinco corredores em sete raias",
  "dificuldade": 5,
  "raciocinio": "Contar as raias disponíveis para cada corredor.",
  "enunciado": "Cinco corredores serão distribuídos em uma pista de sete raias, no máximo um por raia. Como duas raias ficarão vazias, o número de distribuições possíveis é C(7, 5) = 21.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: escolher quais cadeiras serão usadas é só metade do trabalho. Falta dizer quem senta em cada uma.\nRegra: se as pessoas são diferentes e os lugares também, trocar duas pessoas de lugar cria outra distribuição. Então a ordem importa, e se usa arranjo.\nPasso 1: primeiro corredor. 7 raias para escolher.\nPasso 2: segundo, terceiro, quarto e quinto. Sobram 6, 5, 4 e 3 raias.\nPasso 3: multiplicar. 7 × 6 × 5 × 4 × 3 = 2.520.\nPasso 4: conferir pelo outro caminho. C(7, 5) = 21 modos de escolher as raias, vezes 5! = 120 modos de pôr os corredores nelas. 21 × 120 = 2.520.\nConclusão: são 2.520 distribuições. O 21 só diz quais raias serão usadas e esquece quem corre em cada uma.\nRegra rápida: pessoas diferentes em lugares diferentes, multiplique as opções.",
  "pegadinha": "Aceitar a combinação porque duas raias ficam vazias.",
  "conhecimento": "Raia vazia muda o número de opções, mas não faz a ordem deixar de importar.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-01-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Senhas com algum algarismo repetido",
  "dificuldade": 5,
  "raciocinio": "Calcular o total, os sem repetição e a diferença.",
  "enunciado": "Entre todas as senhas de quatro algarismos, admitidos zeros à esquerda, menos da metade tem pelo menos um algarismo repetido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: contar quem repete é difícil, porque há muitos jeitos de repetir. Contar quem não repete é um caminho só. Depois, tire do total.\nRegra: pelo menos um repetido = total − nenhum repetido.\nPasso 1: total de senhas. 10 × 10 × 10 × 10 = 10.000.\nPasso 2: senhas sem repetição. 10 × 9 × 8 × 7 = 5.040.\nPasso 3: com pelo menos um repetido. 10.000 − 5.040 = 4.960.\nPasso 4: comparar com a metade. Metade de 10.000 é 5.000, e 4.960 é menor.\nConclusão: é menos da metade, por pouco. O item está certo. Quem tira o zero da primeira posição usa outro total e chega a outra proporção, mas o item admite zeros à esquerda.\nRegra rápida: “pelo menos um repetido” é o total menos “todos diferentes”.",
  "pegadinha": "Estimar no olho e achar que a maioria das senhas tem repetição.",
  "conhecimento": "Senha pode começar por zero. Número de quatro algarismos não pode.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-02-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Vogais nas pontas com letra repetida",
  "dificuldade": 5,
  "raciocinio": "Resolver primeiro as pontas, depois o meio, e dividir por 2.",
  "enunciado": "O número de anagramas da palavra VIATURA que começam e terminam por vogal é igual a 1.440.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: pinte um A de azul e o outro de vermelho. Você contaria palavras diferentes, mas, sem as cores, elas são a mesma. Por isso é preciso dividir.\nRegra: multiplique as opções de cada posição como se as letras fossem todas diferentes. No fim, divida pelo fatorial das repetições. O A aparece 2 vezes, então divida por 2! = 2.\nPasso 1: separar as letras. Vogais: I, A, U e A, que são 4. Consoantes: V, T e R.\nPasso 2: pontas. 4 opções para a primeira posição e 3 para a última. 4 × 3 = 12.\nPasso 3: as 5 letras que sobram, no meio. 5! = 120.\nPasso 4: multiplicar. 12 × 120 = 1.440.\nPasso 5: corrigir a repetição do A. 1.440 ÷ 2 = 720.\nConclusão: são 720 anagramas. O 1.440 é o número antes da correção e conta cada anagrama duas vezes.\nRegra rápida: letra repetida na palavra, a última conta é sempre a divisão.",
  "pegadinha": "Parar em 1.440 e esquecer que há dois A.",
  "conhecimento": "A divisão por 2! vale aqui porque todo anagrama contado aparece em dobro.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-03-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Integrante obrigatório em funções distintas",
  "dificuldade": 5,
  "raciocinio": "Colocar João primeiro e conferir com o total menos as escalas sem ele.",
  "enunciado": "Entre 7 policiais, serão escolhidos um motorista, um comandante e um patrulheiro, funções exercidas por pessoas diferentes. O número de escalas em que João, um dos 7, ocupa uma dessas funções é igual a 30.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: João vai jogar, isso é certo. Mas em que posição? Se você não disser, ainda faltam jeitos para contar.\nRegra: primeiro conte as funções que João pode ocupar. Depois preencha as outras com quem sobrou. Multiplique tudo.\nPasso 1: função de João. Motorista, comandante ou patrulheiro: 3 opções.\nPasso 2: segunda função. Sobram 6 policiais.\nPasso 3: terceira função. Sobram 5 policiais.\nPasso 4: multiplicar. 3 × 6 × 5 = 90.\nPasso 5: conferir pelo total. Todas as escalas: 7 × 6 × 5 = 210. Sem João: 6 × 5 × 4 = 120. 210 − 120 = 90.\nConclusão: são 90 escalas, e não 30. O 30 vem de 6 × 5, que prende João em uma só função.\nRegra rápida: pessoa obrigatória com funções diferentes, multiplique também pelas funções dela.",
  "pegadinha": "Contar só as outras duas vagas e esquecer as 3 posições de João.",
  "conhecimento": "Se não houvesse funções, bastaria escolher os outros dois: C(6, 2) = 15.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-04-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "No máximo um integrante de um grupo",
  "dificuldade": 5,
  "raciocinio": "Listar os dois casos, contar e somar.",
  "enunciado": "Uma comissão de 4 pessoas, sem cargos, será formada a partir de 6 soldados e 4 cabos. O número de comissões com no máximo um cabo é igual a 95.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: “no máximo um” é zero ou um. Muita gente esquece o zero, como quem esquece que a geladeira também pode estar vazia.\nFórmula: C(n, p) conta os grupos de p pessoas entre n, sem ligar para a ordem. Dentro do caso, multiplique. Entre casos, some.\nPasso 1: nenhum cabo. As 4 pessoas são soldados: C(6, 4) = C(6, 2) = (6 × 5) ÷ 2 = 15.\nPasso 2: exatamente um cabo. 4 opções de cabo e 3 soldados: C(6, 3) = (6 × 5 × 4) ÷ 6 = 20. 4 × 20 = 80.\nPasso 3: somar. 15 + 80 = 95.\nConclusão: são 95 comissões, como diz o item. Quem esquece o caso sem cabo acha 80. Quem conta “pelo menos um” acha 210 − 15 = 195.\nRegra rápida: “no máximo um” = nenhum + exatamente um.",
  "pegadinha": "Esquecer a comissão formada só por soldados.",
  "conhecimento": "“No máximo” vai de zero até o número. “No mínimo” vai do número até o fim.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-05-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Aniversários no mesmo mês",
  "dificuldade": 5,
  "raciocinio": "Montar a distribuição mais igual possível e ver o que sobra.",
  "enunciado": "Em qualquer grupo de 50 policiais, há, necessariamente, pelo menos cinco que fazem aniversário no mesmo mês.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: tente espalhar 50 camisas em 12 gavetas do jeito mais igual possível. Alguma gaveta vai ficar com mais, não tem saída.\nRegra: para garantir k iguais entre n grupos, são necessários n × (k − 1) + 1. Aqui, n = 12 meses.\nPasso 1: o pior caso, sem ninguém chegar a 5. Cada mês fica com 4 pessoas.\nPasso 2: contar esse caso. 12 × 4 = 48 pessoas.\nPasso 3: com a pessoa de número 49, algum mês chega a 5.\nPasso 4: comparar. O grupo tem 50, que é mais que 49.\nConclusão: há sempre pelo menos cinco no mesmo mês, e o “necessariamente” está certo. Quem divide 50 ÷ 12 ≈ 4,17 e arredonda para baixo acha que só se garantem quatro.\nRegra rápida: divida o total pelos grupos. Se sobrar resto, arredonde para cima.",
  "pegadinha": "Desconfiar de “qualquer grupo” e “necessariamente” ou arredondar 4,17 para baixo.",
  "conhecimento": "Esse é o princípio da casa dos pombos: mais pombos que casas obriga alguma casa a repetir.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-06-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Mesa redonda com dupla lado a lado",
  "dificuldade": 5,
  "raciocinio": "Juntar a dupla, aplicar (n − 1)! e multiplicar por 2.",
  "enunciado": "Cinco oficiais vão sentar-se em volta de uma mesa redonda, com o comandante e o subcomandante lado a lado. Se arrumações obtidas por rotação são consideradas iguais, há 48 modos de acomodá-los.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: girar a mesa inteira não muda quem está ao lado de quem. Por isso a roda tem menos arrumações do que a fila.\nFórmula: em círculo, n peças se arrumam de (n − 1)! modos. Duas pessoas coladas formam uma peça só, que pode ser montada de 2 jeitos.\nPasso 1: formar o bloco. Comandante e subcomandante viram 1 peça. Com os outros 3, são 4 peças.\nPasso 2: arrumar em círculo. (4 − 1)! = 3! = 6.\nPasso 3: trocar os dois dentro do bloco. 2 modos.\nPasso 4: multiplicar. 6 × 2 = 12.\nConclusão: são 12 modos. O 48 vem de 4! × 2 = 24 × 2, conta que vale para uma fila, e não para uma mesa redonda.\nRegra rápida: na roda, tire 1 antes de fazer o fatorial, e faça isso depois de formar o bloco.",
  "pegadinha": "Usar 4! em vez de 3!, como se a mesa fosse uma fila.",
  "conhecimento": "Em círculo, fixa-se uma peça para servir de referência e arrumam-se as demais.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-08-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Três tipos de veículos idênticos",
  "dificuldade": 5,
  "raciocinio": "Contar os tipos, fazer um fatorial para cada um e dividir.",
  "enunciado": "Em um pátio com 9 vagas em linha, serão estacionadas 4 viaturas idênticas, 3 motocicletas idênticas e 2 caminhões idênticos. O número de disposições distintas nas vagas é igual a 7.560.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: trocar de lugar duas viaturas iguais não muda a foto do pátio. Cada troca entre iguais é uma foto repetida, e as repetidas precisam sair da conta.\nFórmula: n! ÷ (a! × b! × c!). n é o total de veículos, e a, b e c são as quantidades de cada tipo igual.\nPasso 1: se todos fossem diferentes. 9! = 362.880.\nPasso 2: repetições de cada tipo. 4! = 24, 3! = 6 e 2! = 2.\nPasso 3: multiplicar as repetições. 24 × 6 × 2 = 288.\nPasso 4: dividir. 362.880 ÷ 288 = 1.260.\nConclusão: são 1.260 disposições. O 7.560 vem de 362.880 ÷ (24 × 2) = 362.880 ÷ 48, conta que esquece as 3 motocicletas iguais.\nRegra rápida: divida por um fatorial para cada tipo repetido, sem deixar nenhum de fora.",
  "pegadinha": "Dividir só pelas viaturas e pelos caminhões.",
  "conhecimento": "Outro caminho: escolher as vagas de cada tipo. C(9, 4) × C(5, 3) = 126 × 10 = 1.260.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-10-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Contagem",
  "subassunto": "Combinações complementares",
  "dificuldade": 5,
  "raciocinio": "Confirmar que 7 + 5 = 12 e calcular C(12, 5).",
  "enunciado": "O número de modos de escolher, entre 12 agentes, os 7 que participarão de uma operação é igual ao de escolher os 5 que ficarão de fora, e esse número é 792.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: ao escolher quem viaja, você já escolheu quem fica. As duas listas nascem juntas, então há a mesma quantidade de cada uma.\nFórmula: C(n, p) = C(n, n − p). Para calcular, use o número menor, porque a conta fica mais curta.\nPasso 1: ver que são complementares. 7 + 5 = 12. Então C(12, 7) = C(12, 5).\nPasso 2: montar C(12, 5). (12 × 11 × 10 × 9 × 8) ÷ (5 × 4 × 3 × 2 × 1).\nPasso 3: calcular em cima. 12 × 11 × 10 × 9 × 8 = 95.040.\nPasso 4: calcular embaixo. 5 × 4 × 3 × 2 × 1 = 120.\nPasso 5: dividir. 95.040 ÷ 120 = 792.\nConclusão: os dois números são iguais a 792, como diz o item. Quem acha que escolher 7 dá mais opções do que escolher 5 esquece que uma escolha define a outra.\nRegra rápida: C(n, p) grande? Troque p por n − p e faça a conta menor.",
  "pegadinha": "Achar que escolher mais pessoas sempre dá mais possibilidades.",
  "conhecimento": "Entre 12, o maior número de grupos acontece quando se escolhem 6.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q12-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Princípio da casa dos pombos",
  "subassunto": "Garantia de um de cada tipo",
  "dificuldade": 5,
  "raciocinio": "Testar com 12: 7 M + 5 G e nenhum P.",
  "enunciado": "Em um armário há 7 coletes de tamanho M, 5 de tamanho G e 4 de tamanho P. A retirada de 12 coletes, sem que se veja o tamanho, é suficiente para garantir pelo menos um colete de cada tamanho.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: imagine a pior sorte possível: sair tudo do que você já tem e nada do que falta. A garantia precisa vencer até essa má sorte.\nRegra: para garantir um de cada tipo, some as quantidades de todos os tipos, menos a do menor grupo, e acrescente 1.\nPasso 1: o pior caso. Saem todos os M e todos os G, e nenhum P.\nPasso 2: contar. 7 + 5 = 12 coletes, ainda sem nenhum P.\nPasso 3: o próximo colete só pode ser P. 12 + 1 = 13.\nConclusão: com 12 ainda pode faltar o tamanho P. São necessários 13. O item parou no pior caso, sem somar 1.\nRegra rápida: deixe o grupo mais raro por último, some os outros e acrescente 1.",
  "pegadinha": "Pensar que 12 de 16 é muito e já garante todos os tamanhos.",
  "conhecimento": "Para garantir dois do mesmo tamanho, e não um de cada, bastam 4 coletes, pois há 3 tamanhos.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q14-1",
  "materia": "rlm",
  "aula": "rlm-24",
  "topico": "Permutação",
  "subassunto": "Anagramas que começam por consoante",
  "dificuldade": 5,
  "raciocinio": "Contar as consoantes, multiplicar por 7! e dividir por 2.",
  "enunciado": "Entre os anagramas da palavra TRÂNSITO, 12.600 começam por consoante, o que corresponde a mais de 60% do total de anagramas dessa palavra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: escolha primeiro quem abre a fila e depois arrume o resto. No fim, desconte as fotos repetidas por causa das duas letras T, que são iguais.\nRegra: multiplique as opções como se todas as letras fossem diferentes e divida por 2! = 2, porque o T aparece duas vezes.\nPasso 1: separar as letras. Consoantes: T, R, N, S e T, que são 5. Vogais: Â, I e O.\nPasso 2: primeira posição. 5 opções de consoante.\nPasso 3: as outras 7 letras. 7! = 5.040.\nPasso 4: multiplicar. 5 × 5.040 = 25.200.\nPasso 5: corrigir as duas letras T. 25.200 ÷ 2 = 12.600.\nPasso 6: total de anagramas. 8! ÷ 2! = 40.320 ÷ 2 = 20.160.\nPasso 7: porcentagem. 12.600 ÷ 20.160 = 0,625 = 62,5%.\nConclusão: são 12.600 anagramas, e 62,5% é mais que 60%. O item está certo. Quem esquece de dividir por 2 só no total acha 31,25% e erra.\nRegra rápida: posição com condição primeiro, resto depois e divisão pelas letras repetidas no fim.",
  "pegadinha": "Esquecer que a palavra tem duas letras T.",
  "conhecimento": "A proporção de anagramas que começam por consoante é igual à proporção de consoantes na palavra.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-01-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade clássica",
  "subassunto": "Soma de dois dados",
  "dificuldade": 5,
  "raciocinio": "Listar os casos de cada soma e comparar os totais.",
  "enunciado": "No lançamento simultâneo de dois dados comuns e honestos, a probabilidade de a soma dos resultados ser no mínimo 9 é igual à probabilidade de essa soma ser 7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: com dois dados, há somas fáceis e somas raras. O 7 sai de muitos jeitos. O 12 só sai de um. Contar os jeitos é o segredo.\nFórmula: probabilidade = casos que interessam ÷ casos possíveis. Com dois dados, são 6 × 6 = 36 casos, todos com a mesma chance.\nPasso 1: soma 7. (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1). São 6 casos.\nPasso 2: “no mínimo 9” quer dizer 9, 10, 11 ou 12. Soma 9: 4 casos. Soma 10: 3. Soma 11: 2. Soma 12: 1.\nPasso 3: somar. 4 + 3 + 2 + 1 = 10 casos.\nPasso 4: comparar. 10/36 contra 6/36.\nConclusão: as chances são diferentes. Elas seriam iguais se o item dissesse “maior que 9”, pois 3 + 2 + 1 = 6 casos. O descuido é deixar o próprio 9 de fora.\nRegra rápida: “no mínimo 9” inclui o 9. “Maior que 9” não inclui.",
  "pegadinha": "Começar a contar no 10 e achar 6 casos.",
  "conhecimento": "O 7 é a soma mais provável de dois dados comuns.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-02-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "União de eventos",
  "subassunto": "Interseção a partir de quem não tem nenhuma",
  "dificuldade": 5,
  "raciocinio": "Tirar os 180 do total, comparar com 150 e dividir por 300.",
  "enunciado": "De 300 veículos fiscalizados, 90 estavam com o licenciamento vencido, 60 com pneus irregulares e 180 sem nenhuma dessas irregularidades. Sorteado ao acaso um desses veículos, a probabilidade de ele apresentar as duas irregularidades é de 10%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: em uma festa, quem comeu bolo e salgado foi contado nas duas listas. A soma das listas passa do número de pessoas, e o que sobra é quem comeu os dois.\nFórmula: (A ou B) = A + B − (A e B). Serve porque quem está nos dois grupos foi contado duas vezes.\nPasso 1: quem tem pelo menos uma irregularidade. 300 − 180 = 120 veículos.\nPasso 2: somar os dois grupos. 90 + 60 = 150.\nPasso 3: o que passou é quem tem as duas. 150 − 120 = 30 veículos.\nPasso 4: probabilidade. 30 ÷ 300 = 0,10 = 10%.\nConclusão: a chance é de 10%, como diz o item. Quem multiplica 30% por 20% acha 6%, conta que só valeria se as irregularidades fossem independentes.\nRegra rápida: soma dos grupos menos quem tem pelo menos uma dá quem tem as duas.",
  "pegadinha": "Multiplicar as probabilidades sem saber se os eventos são independentes.",
  "conhecimento": "“Nenhuma” é o contrário de “pelo menos uma”.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-03-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade condicional",
  "subassunto": "Inversão da condição",
  "dificuldade": 5,
  "raciocinio": "Cercar o grupo dos positivos e só então contar as motos.",
  "enunciado": "Em uma operação, fizeram o teste de alcoolemia 400 condutores de carro e 100 de moto, com resultado positivo em 40 dos de carro e em 20 dos de moto. Sorteado um dos testes positivos, a probabilidade de ele ser de condutor de moto é de 20%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: “dos cachorros, quantos são pretos” é diferente de “dos bichos pretos, quantos são cachorros”. Muda o grupo em que você procura.\nFórmula: P(A dado B) = casos de A e B ÷ casos de B. O que vem depois do “dado” é o novo total.\nPasso 1: ver o novo total. O sorteio é só entre os testes positivos: 40 + 20 = 60.\nPasso 2: ver quantos deles são de moto. 20.\nPasso 3: dividir. 20 ÷ 60 = 1/3, cerca de 33,3%.\nConclusão: a probabilidade é de cerca de 33,3%. Os 20% do item vêm de 20 ÷ 100, que responde a outra pergunta: entre os condutores de moto, quantos deram positivo.\nRegra rápida: primeiro descubra de qual grupo é o sorteio. Esse grupo vai embaixo na divisão.",
  "pegadinha": "Dividir por 100, total de motos, em vez de 60, total de positivos.",
  "conhecimento": "P(A dado B) e P(B dado A) em geral são diferentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-04-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Eventos independentes",
  "subassunto": "Detecção por exatamente um radar",
  "dificuldade": 5,
  "raciocinio": "Montar as três histórias, multiplicar em cada uma e somar.",
  "enunciado": "Três radares funcionam de modo independente e detectam um veículo em excesso de velocidade com probabilidades de 80%, 70% e 60%. A probabilidade de que exatamente um deles detecte o veículo é de 18,8%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: “exatamente um” é como três amigos em que só um aparece no encontro. Há três histórias possíveis: só o primeiro, só o segundo ou só o terceiro.\nFórmula: eventos independentes se multiplicam. Histórias diferentes, que não acontecem juntas, se somam. Chance de falhar = 1 − chance de detectar.\nPasso 1: chances de falha. 1 − 0,8 = 0,2. 1 − 0,7 = 0,3. 1 − 0,6 = 0,4.\nPasso 2: só o primeiro. 0,8 × 0,3 × 0,4 = 0,096.\nPasso 3: só o segundo. 0,2 × 0,7 × 0,4 = 0,056.\nPasso 4: só o terceiro. 0,2 × 0,3 × 0,6 = 0,036.\nPasso 5: somar. 0,096 + 0,056 + 0,036 = 0,188 = 18,8%.\nConclusão: a chance é de 18,8%, como diz o item. Quem calcula “pelo menos um” acha 97,6%, que é outra pergunta.\nRegra rápida: “exatamente um” pede uma conta para cada radar, com os outros dois falhando.",
  "pegadinha": "Confundir “exatamente um” com “pelo menos um”.",
  "conhecimento": "Pelo menos um = 1 − nenhum. Aqui, 1 − 0,2 × 0,3 × 0,4 = 0,976.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-05-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade sem reposição",
  "subassunto": "Dois aparelhos em boas condições",
  "dificuldade": 5,
  "raciocinio": "Escrever as duas frações, diminuindo a segunda, e multiplicar.",
  "enunciado": "Uma caixa contém 10 etilômetros, dos quais 4 estão com defeito. Retirados dois aparelhos ao acaso, um após o outro e sem reposição, a probabilidade de que ambos estejam em boas condições é de 36%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: se você come um bombom da caixa, a caixa fica com um a menos. A próxima escolha já não é igual à primeira.\nFórmula: P(os dois bons) = P(1º bom) × P(2º bom, sabendo que o 1º foi bom). Sem reposição, o total e o número de bons diminuem na segunda retirada.\nPasso 1: bons no começo. 10 − 4 = 6.\nPasso 2: primeira retirada. 6 bons em 10: 6/10.\nPasso 3: segunda retirada. Sobram 5 bons em 9 aparelhos: 5/9.\nPasso 4: multiplicar. 6/10 × 5/9 = 30/90 = 1/3, cerca de 33,3%.\nConclusão: a chance é de cerca de 33,3%. Os 36% vêm de 6/10 × 6/10, como se o primeiro aparelho voltasse para a caixa.\nRegra rápida: sem reposição, tire 1 do total e 1 do grupo na segunda vez.",
  "pegadinha": "Repetir 6/10 na segunda retirada.",
  "conhecimento": "Com reposição, as retiradas são independentes. Sem reposição, não são.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-rlm-25-06-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Teorema de Bayes",
  "subassunto": "Origem de um registro com erro",
  "dificuldade": 5,
  "raciocinio": "Contar os erros de cada posto em 1.000 registros e dividir.",
  "enunciado": "O posto A faz 70% dos registros de uma delegacia, com 1% de erro, e o posto B faz os demais, com 4% de erro. Sorteado ao acaso um registro com erro, a probabilidade de que ele tenha sido feito no posto B é superior a 60%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: uma padaria pequena que queima muito pão pode dar mais pão queimado no total do que uma grande e cuidadosa. Olhe só para os pães queimados.\nFórmula: P(B dado erro) = erros do B ÷ todos os erros. Para contar os erros, multiplique a parte de cada posto pela taxa de erro dele.\nPasso 1: imaginar 1.000 registros. A faz 700, e B faz 300.\nPasso 2: erros de A. 1% de 700 = 7.\nPasso 3: erros de B. 4% de 300 = 12.\nPasso 4: todos os erros. 7 + 12 = 19.\nPasso 5: dividir. 12 ÷ 19 ≈ 0,632 = 63,2%.\nConclusão: 63,2% é mais que 60%, e o item está certo. Quem olha só a quantidade de registros aposta no posto A. Quem olha só as taxas faz 4 ÷ (1 + 4) = 80%.\nRegra rápida: imagine 1.000 casos e conte. Bayes vira uma divisão simples.",
  "pegadinha": "Achar que o posto com mais registros é a origem mais provável do erro.",
  "conhecimento": "Bayes junta duas coisas: o tamanho de cada grupo e a taxa dentro dele.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-024-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Pelo menos um e exatamente um",
  "dificuldade": 5,
  "raciocinio": "Contar os trios sem defeito e tirar de 1.",
  "enunciado": "De 9 rádios transmissores, 3 apresentam defeito. Sorteados 3 desses rádios, simultaneamente, a probabilidade de que pelo menos um dos sorteados apresente defeito é igual a 15/28.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: “pelo menos um” é um, dois ou três. Em vez de contar tudo isso, é mais curto contar o contrário: nenhum defeito.\nFórmula: P(pelo menos um) = 1 − P(nenhum). C(n, p) conta quantos grupos de p coisas dá para formar com n, sem ligar para a ordem.\nPasso 1: todos os trios possíveis. C(9, 3) = (9 × 8 × 7) ÷ (3 × 2 × 1) = 84.\nPasso 2: trios só com rádios bons. São 6 bons: C(6, 3) = (6 × 5 × 4) ÷ 6 = 20.\nPasso 3: chance de nenhum defeito. 20/84 = 5/21.\nPasso 4: chance de pelo menos um. 1 − 5/21 = 16/21.\nConclusão: a resposta é 16/21, cerca de 76%. O 15/28 é a chance de exatamente um com defeito: 3 × C(6, 2) ÷ 84 = 45/84. O item esqueceu os casos com dois e com três.\nRegra rápida: leu “pelo menos um”, pense em 1 menos nenhum.",
  "pegadinha": "Calcular só o caso de exatamente um defeituoso.",
  "conhecimento": "O contrário de “pelo menos um” é “nenhum”.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-039-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Soma par e produto par",
  "dificuldade": 5,
  "raciocinio": "Contar diretamente os casos em que as duas condições valem.",
  "enunciado": "No lançamento de dois dados comuns e honestos, a probabilidade de a soma dos resultados ser par é 1/2, e a de o produto ser par é 3/4. Logo, a probabilidade de que a soma e o produto sejam ambos pares é 3/8.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: chover e o chão estar molhado não são coisas separadas. Uma influencia a outra. Soma e produto dos mesmos dados também andam ligados.\nRegra: só se multiplicam as probabilidades de eventos independentes. Se um mexe com o outro, é preciso contar os casos em que os dois acontecem.\nPasso 1: total de casos. 6 × 6 = 36.\nPasso 2: quando a soma é par? Dois pares ou dois ímpares.\nPasso 3: quando o produto também é par? Com dois ímpares, o produto é ímpar, e não serve. Sobram os dois pares.\nPasso 4: contar. 3 números pares em cada dado: 3 × 3 = 9 casos.\nPasso 5: dividir. 9 ÷ 36 = 1/4.\nConclusão: a probabilidade é 1/4. Os valores 1/2 e 3/4 estão certos, mas multiplicar os dois dá 3/8, e essa conta não vale aqui, pois os eventos não são independentes.\nRegra rápida: antes de multiplicar, pergunte se saber um muda a chance do outro.",
  "pegadinha": "Multiplicar 1/2 por 3/4 sem testar a independência.",
  "conhecimento": "Se P(A e B) é diferente de P(A) × P(B), os eventos são dependentes.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-pcpr26-q79-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Maioria em equipe sorteada",
  "dificuldade": 5,
  "raciocinio": "Listar os dois casos, contar cada um, somar e dividir por 56.",
  "enunciado": "Entre 5 policiais homens e 3 policiais mulheres, serão sorteadas 3 pessoas para uma equipe. A probabilidade de que a equipe tenha mais mulheres do que homens é igual a 2/7.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: montar a equipe é como pegar 3 frutas de uma cesta com dois tipos. “Mais mulheres” pode acontecer de dois jeitos: duas ou três.\nFórmula: probabilidade = equipes que interessam ÷ equipes possíveis. C(n, p) conta os grupos de p pessoas entre n, sem ligar para a ordem.\nPasso 1: todas as equipes. C(8, 3) = (8 × 7 × 6) ÷ 6 = 56.\nPasso 2: duas mulheres e um homem. C(3, 2) × 5 = 3 × 5 = 15.\nPasso 3: três mulheres. C(3, 3) = 1.\nPasso 4: somar. 15 + 1 = 16.\nPasso 5: dividir. 16 ÷ 56 = 2/7.\nConclusão: a chance é 2/7, como diz o item. Quem esquece a equipe só de mulheres acha 15/56 e erra.\nRegra rápida: em “mais que”, liste todos os casos que cabem na frase antes de contar.",
  "pegadinha": "Contar apenas a equipe com duas mulheres e um homem.",
  "conhecimento": "Dentro de um mesmo caso se multiplica. Entre casos diferentes se soma.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-prf14-q19-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Distribuição binomial",
  "dificuldade": 5,
  "raciocinio": "Calcular uma arrumação e multiplicar por todas as arrumações.",
  "enunciado": "Em determinada rodovia, 20% dos veículos trafegam com alguma irregularidade. Se 5 veículos forem abordados ao acaso e de modo independente, a probabilidade de que exatamente 2 deles estejam irregulares será inferior a 5%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: saber que 2 dos 5 estão irregulares não diz quais são. Pode ser o 1º e o 2º, o 1º e o 5º, e assim por diante. Cada arrumação conta.\nFórmula: P = C(n, k) × pᵏ × (1 − p)ⁿ⁻ᵏ. n é o número de abordagens, k é quantos irregulares queremos e p é a chance de cada um. Serve quando as abordagens são independentes.\nPasso 1: chance de dois irregulares. 0,2² = 0,04.\nPasso 2: chance de três regulares. 0,8³ = 0,512.\nPasso 3: uma arrumação. 0,04 × 0,512 = 0,02048.\nPasso 4: quantas arrumações existem. C(5, 2) = (5 × 4) ÷ 2 = 10.\nPasso 5: multiplicar. 10 × 0,02048 = 0,2048 = 20,48%.\nConclusão: a chance é de 20,48%, bem acima de 5%. Quem esquece as 10 arrumações fica com 2,048% e concorda com o item.\nRegra rápida: “exatamente k em n”, multiplique pelo número de posições possíveis.",
  "pegadinha": "Esquecer de multiplicar por C(5, 2) = 10.",
  "conhecimento": "A distribuição binomial conta sucessos em tentativas independentes e com a mesma chance.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q35-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Sinalizadores dispostos em círculo",
  "dificuldade": 5,
  "raciocinio": "Separar por número de acesos e testar se sobra alguém sem luz.",
  "enunciado": "Quatro sinalizadores acesos estão dispostos em círculo, e cada um tem, de modo independente, probabilidade 1/2 de se apagar. A probabilidade de que, ao final, cada sinalizador esteja aceso ou seja vizinho de ao menos um aceso é igual a 11/16.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: pense em quatro casas em volta de uma praça. Uma luz acesa clareia a própria casa e as duas vizinhas, mas não a da frente.\nFórmula: probabilidade = casos que interessam ÷ casos possíveis. Cada sinalizador tem 2 situações, então são 2 × 2 × 2 × 2 = 16 casos, todos com a mesma chance.\nPasso 1: contar os casos que não servem. Todos apagados: 1 caso.\nPasso 2: só um aceso. Ele cobre a si e os dois vizinhos, mas o da frente fica sem luz. São 4 casos, um para cada sinalizador.\nPasso 3: dois ou mais acesos. Com dois vizinhos ou dois opostos, todos ficam cobertos. Servem sempre.\nPasso 4: descontar. 16 − 1 − 4 = 11 casos que servem.\nPasso 5: dividir. 11 ÷ 16 = 11/16.\nConclusão: a chance é 11/16, como diz o item. Quem tira só o caso de todos apagados acha 15/16.\nRegra rápida: quando os casos ruins são poucos, conte os ruins e desconte do total.",
  "pegadinha": "Achar que um único sinalizador aceso cobre o círculo todo.",
  "conhecimento": "Em um círculo de quatro, cada ponto tem dois vizinhos e um oposto.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q43-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Dois sorteios independentes",
  "dificuldade": 5,
  "raciocinio": "Fixar o par de João e contar os pares de Maria em cada situação.",
  "enunciado": "João e Maria sorteiam, de forma independente, dois entre os mesmos cinco postos para fiscalizar. A probabilidade de que tenham exatamente um posto em comum é o dobro da probabilidade de que não tenham posto em comum.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: deixe João escolher primeiro e congele a escolha dele. Agora é só olhar o que Maria pode pegar.\nFórmula: probabilidade = casos que interessam ÷ casos possíveis. C(n, p) conta os grupos de p entre n, sem ordem. Fixar o par de João funciona porque todos os pares têm a mesma chance.\nPasso 1: pares que Maria pode sortear. C(5, 2) = (5 × 4) ÷ 2 = 10.\nPasso 2: nenhum em comum. Ela pega 2 dos 3 postos que João não pegou: C(3, 2) = 3. Chance: 3/10.\nPasso 3: exatamente um em comum. Ela pega 1 dos 2 de João e 1 dos outros 3: 2 × 3 = 6. Chance: 6/10.\nPasso 4: comparar. 6/10 é o dobro de 3/10.\nConclusão: a relação do item está certa. Para conferir, falta só o caso dos dois em comum, 1/10, e tudo soma 10/10.\nRegra rápida: em dois sorteios iguais, fixe o primeiro e conte só o segundo.",
  "pegadinha": "Esquecer de multiplicar pelos outros 3 postos e contar só 2 casos.",
  "conhecimento": "As probabilidades de todos os casos possíveis somam 1, e isso serve para conferir a conta.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-adm-prf-rlm-cnu25-q44-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Três itens do mesmo tipo",
  "dificuldade": 5,
  "raciocinio": "Contar os trios de cada cor, somar e dividir por 220.",
  "enunciado": "Em uma viatura há 12 cones de mesmo tamanho, 7 alaranjados e 5 brancos. Retirados 3 cones ao acaso, sem reposição, a probabilidade de que os três sejam da mesma cor é superior a 25%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: é como tirar 3 meias da gaveta no escuro. “Da mesma cor” pode ser tudo de uma cor ou tudo da outra. Os dois jeitos contam.\nFórmula: probabilidade = trios que interessam ÷ trios possíveis. C(n, 3) = n × (n − 1) × (n − 2) ÷ 6 conta os trios, sem ligar para a ordem.\nPasso 1: todos os trios. 12 × 11 × 10 ÷ 6 = 220.\nPasso 2: três alaranjados. 7 × 6 × 5 ÷ 6 = 35.\nPasso 3: três brancos. 5 × 4 × 3 ÷ 6 = 10.\nPasso 4: somar. 35 + 10 = 45.\nPasso 5: dividir. 45 ÷ 220 ≈ 0,205 = 20,5%.\nConclusão: a chance é de cerca de 20,5%, abaixo de 25%. Quem trata cada retirada como se o cone voltasse faz (7/12)³ + (5/12)³ e acha 27%, o que leva ao engano.\nRegra rápida: sem reposição, cada retirada do mesmo tipo fica mais difícil que a anterior.",
  "pegadinha": "Calcular com reposição e chegar a 27%.",
  "conhecimento": "“Da mesma cor” pede a soma dos casos de cada cor.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-07-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Múltiplo de um número ou de outro",
  "dificuldade": 5,
  "raciocinio": "Contar os três grupos, aplicar a fórmula e simplificar.",
  "enunciado": "Sorteado ao acaso um número inteiro de 1 a 60, a probabilidade de que ele seja múltiplo de 4 ou de 6 é igual a 5/12.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: quem está na lista do futebol e na do vôlei não pode ser contado duas vezes. O mesmo vale para o número que está nas duas listas.\nFórmula: (A ou B) = A + B − (A e B). Quem é múltiplo de 4 e de 6 ao mesmo tempo é múltiplo do menor múltiplo comum dos dois, que é 12, e não 24.\nPasso 1: múltiplos de 4. 60 ÷ 4 = 15.\nPasso 2: múltiplos de 6. 60 ÷ 6 = 10.\nPasso 3: múltiplos dos dois, ou seja, de 12. 60 ÷ 12 = 5.\nPasso 4: juntar sem repetir. 15 + 10 − 5 = 20.\nPasso 5: dividir. 20 ÷ 60 = 1/3.\nConclusão: a probabilidade é 1/3. O 5/12 vem de 25 ÷ 60, sem tirar os 5 números contados duas vezes (12, 24, 36, 48 e 60).\nRegra rápida: em “ou”, some os dois grupos e tire uma vez quem está nos dois.",
  "pegadinha": "Esquecer de descontar os múltiplos de 12 ou descontar os de 24.",
  "conhecimento": "O menor múltiplo comum de 4 e 6 é 12, porque os dois têm o fator 2.",
  "origem": "inedita"
 },
 {
  "id": "ce-cmp-pmpr-pm-rlm-a05-09-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade",
  "subassunto": "Segundo sorteado em retirada sem reposição",
  "dificuldade": 5,
  "raciocinio": "Montar as duas histórias e somar.",
  "enunciado": "Em um grupo de 6 soldados e 4 cabos, duas pessoas serão sorteadas em sequência, sem reposição. Antes de realizado qualquer sorteio, a probabilidade de que a segunda pessoa sorteada seja cabo é igual à de que a primeira o seja.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: em um baralho embaralhado, a chance de a segunda carta ser um ás é a mesma da primeira, enquanto ninguém olhou a primeira.\nFórmula: some as duas histórias que levam a um cabo na segunda vez: soldado e depois cabo, ou cabo e depois cabo. Dentro de cada história, multiplique.\nPasso 1: chance de cabo na primeira. 4/10 = 40%.\nPasso 2: soldado e depois cabo. 6/10 × 4/9 = 24/90.\nPasso 3: cabo e depois cabo. 4/10 × 3/9 = 12/90.\nPasso 4: somar. 24/90 + 12/90 = 36/90 = 4/10 = 40%.\nConclusão: as duas chances são de 40%, e o item está certo. A chance só mudaria se já se soubesse quem saiu primeiro: aí seria 4/9 ou 3/9.\nRegra rápida: sem informação sobre o primeiro sorteio, todas as posições têm a mesma chance.",
  "pegadinha": "Achar que a falta de reposição sempre altera a chance do segundo.",
  "conhecimento": "A ausência de reposição muda a chance condicional, e não a chance calculada antes dos sorteios.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-canaa25-q20-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Eventos independentes",
  "subassunto": "Sequências no lançamento de moeda",
  "dificuldade": 5,
  "raciocinio": "Multiplicar 1/2 cinco vezes nos dois casos.",
  "enunciado": "No lançamento de uma moeda honesta por cinco vezes, a sequência cara, cara, cara, cara, cara tem probabilidade menor que a da sequência cara, coroa, cara, coroa, cara, nessas ordens.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ideia: no sorteio de loteria, 1, 2, 3, 4, 5, 6 parece impossível, mas tem a mesma chance de qualquer outro jogo. O que engana é a aparência.\nFórmula: em lançamentos independentes, multiplica-se a chance de cada resultado. A moeda não lembra do que já saiu. Cada lado vale 1/2 em toda jogada.\nPasso 1: sequência de cinco caras. 1/2 × 1/2 × 1/2 × 1/2 × 1/2 = 1/32.\nPasso 2: sequência misturada. 1/2 × 1/2 × 1/2 × 1/2 × 1/2 = 1/32.\nPasso 3: comparar. As duas são 1/32.\nConclusão: as chances são iguais. A confusão vem de trocar a sequência exata por “sair 3 caras e 2 coroas em qualquer ordem”, que tem 10 arrumações e chance de 10/32.\nRegra rápida: ordem definida, todas as sequências empatam. Ordem livre, conte as arrumações.",
  "pegadinha": "Achar que o resultado misturado é mais provável por parecer mais comum.",
  "conhecimento": "Depois de quatro caras seguidas, a chance de coroa na quinta vez continua 1/2.",
  "origem": "inedita"
 },
 {
  "id": "ce-pol-marica23-q15-1",
  "materia": "rlm",
  "aula": "rlm-25",
  "topico": "Probabilidade clássica",
  "subassunto": "Probabilidade total em dois grupos",
  "dificuldade": 5,
  "raciocinio": "Inventar 60 veículos, contar os débitos de cada grupo e dividir.",
  "enunciado": "Em um pátio, 2/5 dos veículos são motos, e os demais são carros. Se 3/4 das motos e 1/3 dos carros têm débitos, a probabilidade de um veículo do pátio, sorteado ao acaso, ter débitos é de 50%.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ideia: para saber quantos alunos da escola usam óculos, veja cada turma em separado e junte no final.\nFórmula: P(débito) = parte das motos × taxa das motos + parte dos carros × taxa dos carros. Serve quando o total se divide em grupos que não se misturam.\nPasso 1: escolher um total fácil. Com 60 veículos, as motos são 2/5 de 60 = 24, e os carros são 36.\nPasso 2: motos com débito. 3/4 de 24 = 18.\nPasso 3: carros com débito. 1/3 de 36 = 12.\nPasso 4: somar. 18 + 12 = 30.\nPasso 5: dividir. 30 ÷ 60 = 1/2 = 50%.\nConclusão: a chance é de 50%, como diz o item. Quem tira a média simples das taxas, (3/4 + 1/3) ÷ 2, acha cerca de 54%, porque esquece que há mais carros que motos.\nRegra rápida: grupos de tamanhos diferentes pedem conta em separado, e não média das taxas.",
  "pegadinha": "Fazer a média simples entre 3/4 e 1/3.",
  "conhecimento": "O total escolhido não altera a resposta. Use um número divisível por todos os denominadores.",
  "origem": "inedita"
 }
];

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
 }
];

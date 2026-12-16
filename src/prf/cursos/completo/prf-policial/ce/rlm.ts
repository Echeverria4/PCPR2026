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
 }
];

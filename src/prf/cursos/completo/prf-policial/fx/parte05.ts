// Arquivo gerado: não editar à mão (gerar_fx.py, fila do Gemini).
import type { QuestaoCurso } from "../../tipos";

export const FX_05: QuestaoCurso[] = [
 {
  "id": "fx-nivelamento-08-12",
  "materia": "rlm",
  "aula": "rlm-01",
  "topico": "Argumentação lógica",
  "subassunto": "Encadeamento condicional, silogismo disjuntivo e negação de conjunção no consequente",
  "dificuldade": 5,
  "raciocinio": "Parta da premissa simples verdadeira, volte pelas condicionais e verifique se a falsidade de uma conjunção obriga cada parte dela a ser falsa.",
  "enunciado": "Considere verdadeiras as seguintes premissas: “Se o plantão está completo, então Marcos patrulha o trecho norte e Luísa coordena a triagem”; “Se Marcos patrulha o trecho norte e Luísa coordena a triagem, então o tempo de espera diminui”; “O relatório é entregue no turno ou o tempo de espera diminui”; e “O tempo de espera não diminuiu”. A partir dessas premissas, conclui-se corretamente que o plantão não está completo, o relatório é entregue no turno e Marcos não patrulha o trecho norte.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Como o tempo de espera não diminuiu, a terceira premissa garante que o relatório é entregue no turno, e a segunda condicional impõe que é falsa a conjunção “Marcos patrulha o trecho norte e Luísa coordena a triagem”. Por sua vez, a primeira condicional garante que o plantão não está completo. Porém, uma conjunção falsa apenas indica que pelo menos uma das partes falhou: Marcos pode muito bem patrulhar o trecho norte desde que Luísa não coordene a triagem, o que impede concluir que Marcos não patrulha o trecho norte.",
  "pegadinha": "Acerto nas duas primeiras conclusões aliado à falsa impressão de que negar uma conjunção (A ∧ B) obrigaria tanto A quanto B a serem falsas.",
  "conhecimento": "Ao concluir pela falsidade de uma conjunção (A ∧ B) pela negação do consequente, só se pode afirmar (~A ∨ ~B), não sendo válido garantir isoladamente que ~A é verdadeira.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio simples",
  "subassunto": "Hediondez em grupo de extermínio e tutela da vida extrauterina",
  "dificuldade": 5,
  "raciocinio": "Verificar a única exceção de hediondez do homicídio simples e a dispensa de viabilidade futura da vida extrauterina.",
  "enunciado": "O homicídio simples apenas integra o rol dos crimes hediondos quando praticado em atividade típica de grupo de extermínio, ainda que por um único agente, prescindindo a tipificação do delito da viabilidade futura da vida extrauterina da vítima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 1º, I, da Lei nº 8.072/1990, o homicídio simples só é hediondo quando cometido em atividade típica de grupo de extermínio, mesmo que haja apenas um executor. Além disso, o art. 121 do Código Penal protege a vida humana extrauterina sem exigir que ela seja viável no futuro. Assim, matar um recém-nascido com doença fatal já configura homicídio.",
  "pegadinha": "Associar o termo “apenas” a erro ou imaginar que “grupo de extermínio” exige concurso de vários agentes no crime.",
  "conhecimento": "O homicídio simples só é hediondo em atividade típica de grupo de extermínio, ainda que por um só agente, e o art. 121 do CP não exige viabilidade futura da vida extrauterina.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio qualificado",
  "subassunto": "Pluralidade de qualificadoras e incomunicabilidade da paga ou promessa",
  "dificuldade": 5,
  "raciocinio": "Checar a regra do STJ para duas qualificadoras e a natureza pessoal (não elementar) da paga ou promessa de recompensa.",
  "enunciado": "Reconhecidas duas qualificadoras no homicídio, uma qualifica o crime e a outra atua como agravante, se prevista em lei, ou como circunstância judicial; contudo, a qualificadora da paga ou promessa de recompensa comunica-se ao mandante por constituir elementar do delito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quando há duas ou mais qualificadoras no homicídio, o juiz usa uma para qualificar o crime e aplica as demais como agravantes, se estiverem no art. 61 do Código Penal, ou como circunstâncias judiciais na pena-base. Porém, a paga ou promessa de recompensa do art. 121, § 2º, I, não é elementar do homicídio, mas circunstância pessoal ligada apenas ao executor. Por força do art. 30 do Código Penal e da jurisprudência do STJ, ela não se comunica ao mandante.",
  "pegadinha": "Apresentar a primeira metade rigorosamente verdadeira e classificar a qualificadora como elementar comunicável no final.",
  "conhecimento": "A qualificadora da paga ou promessa de recompensa (art. 121, § 2º, I, do CP) é circunstância pessoal não elementar e não se comunica ao mandante.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio qualificado",
  "subassunto": "Homicídio pela tortura versus tortura qualificada pela morte",
  "dificuldade": 5,
  "raciocinio": "Separar o dolo de matar com emprego de tortura (Tribunal do Júri) do crime preterdoloso de tortura com morte (juízo singular).",
  "enunciado": "Se o agente inflige intenso sofrimento à vítima com dolo de matar, responde por homicídio qualificado pela tortura, julgado pelo Tribunal do Júri; porém, se visa apenas torturar e a morte decorre de culpa, configura-se crime preterdoloso de competência do juízo singular.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A diferença entre os dois crimes está na intenção do autor. Quando o agente quer matar e usa a tortura como meio para prolongar o sofrimento, incide o homicídio qualificado do art. 121, § 2º, III, do Código Penal, julgado pelo Tribunal do Júri. Se a intenção era apenas torturar e a morte ocorreu por culpa, configura-se tortura qualificada pelo resultado morte (art. 1º, § 3º, da Lei nº 9.455/1997), crime preterdoloso julgado pelo juiz singular.",
  "pegadinha": "Achar que toda morte ligada à tortura vai a julgamento no Tribunal do Júri ou desconfiar do termo “apenas”.",
  "conhecimento": "O homicídio qualificado pela tortura exige dolo de matar (Júri), enquanto a tortura qualificada pela morte é preterdolosa (juízo singular).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio qualificado",
  "subassunto": "Conexão teleológica, consequencial e ocasional",
  "dificuldade": 5,
  "raciocinio": "Conferir se a conexão ocasional tem previsão legal como qualificadora no art. 121, § 2º, V, do CP.",
  "enunciado": "Ao subtrair bens de um depósito, Carlos reconhece um desafeto que entra no local e o mata por inimizade anterior, sem visar à execução, ocultação ou impunidade do delito patrimonial; nesse caso, o homicídio qualifica-se pela conexão ocasional, em concurso material com o furto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 121, § 2º, V, do Código Penal qualifica o homicídio apenas na conexão teleológica (para assegurar a execução de outro crime) e na consequencial (para garantir ocultação, impunidade ou vantagem de outro delito). Quando a morte acontece apenas por ocasião de outro crime, por inimizade pessoal sem vínculo com o delito patrimonial, há conexão ocasional. Como a lei não prevê a conexão ocasional como qualificadora, o agente responde pelo furto em concurso material com homicídio simples, salvo presença de outra qualificadora.",
  "pegadinha": "Misturar o concurso material verdadeiro com o nome técnico real “conexão ocasional”, que não qualifica o homicídio.",
  "conhecimento": "Apenas as conexões teleológica e consequencial qualificam o homicídio no art. 121, § 2º, V, do CP; a conexão ocasional não o qualifica.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio funcional",
  "subassunto": "Parentesco por afinidade nas alíneas do art. 121, § 2º, VII",
  "dificuldade": 5,
  "raciocinio": "Comparar a extensão do parentesco na alínea “a” (só consanguíneo) e na alínea “b” (inclusive por afinidade) do art. 121, § 2º, VII, do CP.",
  "enunciado": "Praticado em razão da função pública, o homicídio contra o sogro de um oficial de justiça incide na qualificadora do homicídio funcional, ao passo que o mesmo fato contra o sogro de um policial militar não configura tal qualificadora.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Com a Lei nº 15.134/2025, o art. 121, § 2º, VII, do Código Penal passou a tratar de forma diferente os dois grupos de agentes públicos. Na alínea “b”, que alcança membros do Judiciário, do Ministério Público, da Defensoria, da Advocacia Pública e oficiais de justiça, a lei protege expressamente parentes até o terceiro grau, inclusive por afinidade, como o sogro. Já na alínea “a”, voltada aos agentes de segurança pública, a proteção abrange apenas parentes consanguíneos até o terceiro grau, não cabendo estendê-la por analogia contra o réu.",
  "pegadinha": "Presumir tratamento simétrico entre policiais e oficiais de justiça quanto ao parentesco por afinidade.",
  "conhecimento": "No art. 121, § 2º, VII, do CP, a alínea “a” restringe-se ao parente consanguíneo até o terceiro grau, enquanto a alínea “b” inclui o parentesco por afinidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio qualificado",
  "subassunto": "Arma de uso restrito ou proibido e concurso com porte ilegal",
  "dificuldade": 5,
  "raciocinio": "Verificar se a absorção do porte ilegal pelo homicídio qualificado do art. 121, § 2º, VIII, é absoluta ou cede diante de contexto fático distinto.",
  "enunciado": "A qualificadora do homicídio cometido com emprego de arma de fogo de uso restrito ou proibido constitui norma penal em branco de natureza objetiva e sempre absorve o crime de porte ilegal da arma, ainda que este ocorra em contexto fático autônomo e destacado no tempo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A qualificadora do art. 121, § 2º, VIII, do Código Penal realmente é norma penal em branco de natureza objetiva, pois o conceito de arma de uso restrito ou proibido vem de regulamento (Decreto nº 11.615/2023). Em regra, o homicídio qualificado absorve a posse ou o porte ilegal quando a arma é usada apenas como meio na execução do crime. Entretanto, se ficar provado que o agente já portava a arma em contexto fático distinto e destacado no tempo, responde em concurso de crimes.",
  "pegadinha": "Transformar a regra geral da consunção em regra absoluta mesmo quando há autonomia fática e temporal do porte.",
  "conhecimento": "O homicídio qualificado do art. 121, § 2º, VIII, do CP só absorve o porte ilegal quando este integra a execução; em contexto fático distinto, há concurso de crimes.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio culposo",
  "subassunto": "Causa de aumento pela fuga e natureza jurídica do perdão judicial",
  "dificuldade": 5,
  "raciocinio": "Conferir a majorante da fuga no § 4º e a Súmula 18 do STJ sobre a natureza declaratória da sentença de perdão judicial.",
  "enunciado": "No homicídio culposo, incide aumento de um terço se o agente foge para evitar prisão em flagrante; todavia, concedido o perdão judicial diante da gravidade das consequências morais suportadas pelo autor, a sentença tem natureza condenatória e subsiste para fins de reincidência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "De fato, o art. 121, § 4º, primeira parte, do Código Penal aumenta em um terço a pena do homicídio culposo quando o agente foge para evitar a prisão em flagrante. Porém, quando o juiz concede o perdão judicial do art. 121, § 5º (previsto como causa extintiva no art. 107, IX), a sentença não é condenatória. Segundo a Súmula 18 do STJ, ela é apenas declaratória da extinção da punibilidade, não gerando reincidência nem qualquer efeito penal ou extrapenal.",
  "pegadinha": "Misturar a majorante verdadeira com a tese superada de que o perdão judicial teria natureza condenatória com efeitos secundários.",
  "conhecimento": "Pela Súmula 18 do STJ, a sentença concessiva do perdão judicial (art. 121, § 5º, do CP) é declaratória da extinção da punibilidade, sem efeitos condenatórios.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Homicídio qualificado",
  "subassunto": "Homicídio contra menor de 14 anos, teoria da atividade e bis in idem",
  "dificuldade": 5,
  "raciocinio": "Aplicar a teoria da atividade à idade da vítima e checar a independência de violência doméstica e a vedação ao bis in idem com o § 4º.",
  "enunciado": "Se o agente atira em vítima de treze anos que morre após completar quatorze, incide a qualificadora do homicídio contra menor de quatorze anos, que independe de violência doméstica, vedada a cumulação com a causa de aumento etária do § 4º do art. 121.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A qualificadora do art. 121, § 2º, IX, do Código Penal (incluída pela Lei nº 14.344/2022) aplica-se a qualquer homicídio contra menor de catorze anos, independentemente de contexto doméstico ou familiar. Pela teoria da atividade (art. 4º do Código Penal), considera-se a idade da vítima no momento da conduta, e não na data da morte. Como a idade passou a qualificar o crime, não se pode cumular a antiga causa de aumento do art. 121, § 4º, sob pena de dupla punição pelo mesmo fato (bis in idem).",
  "pegadinha": "Achar que a morte após os catorze anos afasta a qualificadora ou supor que a lei exige vínculo familiar.",
  "conhecimento": "No homicídio contra menor de 14 anos (art. 121, § 2º, IX, do CP), a idade afere-se no momento da conduta, independe de violência doméstica e afasta a majorante do § 4º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Induzimento, instigação ou auxílio a suicídio ou automutilação",
  "subassunto": "Crime formal, hediondez em rede social e lesão grave em menor de 14 anos",
  "dificuldade": 5,
  "raciocinio": "Verificar o alcance exato do art. 122, § 6º, do CP, que só desloca para o art. 129, § 2º, quando a lesão for gravíssima.",
  "enunciado": "O induzimento à automutilação é crime formal e hediondo quando praticado por rede social; todavia, se a instigação dirigida a vítima de treze anos provoca lesão corporal de natureza grave, o autor responde diretamente pelo delito de lesão corporal grave do art. 129, § 1º, do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Após a Lei nº 13.968/2019, o crime do art. 122 do Código Penal passou a ser formal, e a Lei nº 14.811/2024 incluiu a forma praticada por rede social (§ 4º) no rol dos crimes hediondos (art. 1º, X, da Lei nº 8.072/1990). Contudo, o § 6º do art. 122 manda aplicar o crime de lesão corporal apenas quando a vítima menor de catorze anos sofre lesão gravíssima (art. 129, § 2º). Se a lesão for grave, o agente responde pelo próprio art. 122, § 1º, com a pena duplicada pelo § 3º, II.",
  "pegadinha": "Trocar lesão corporal gravíssima (art. 129, § 2º) por lesão corporal grave (art. 129, § 1º) na regra do art. 122, § 6º, do CP.",
  "conhecimento": "No art. 122, § 6º, do CP, somente a lesão gravíssima em vítima menor de 14 anos desloca a tipificação para o art. 129, § 2º; na lesão grave, permanece no art. 122 com pena duplicada.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-11",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Aborto",
  "subassunto": "Teoria pluralista e aborto majorado preterdoloso (art. 127 do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar a exceção à teoria monista nos arts. 124 e 126 e a incidência do art. 127 pelos meios empregados mesmo sem morte do feto.",
  "enunciado": "No aborto consentido por gestante maior e capaz, aplica-se excepcionalmente a teoria pluralista do concurso de pessoas; se dos meios empregados pelo terceiro resultar, por culpa, lesão corporal grave à gestante, incide o aumento de um terço ainda que o feto sobreviva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No aborto com consentimento válido, o Código Penal abre exceção à teoria monista e adota a teoria pluralista: a gestante responde pelo art. 124, parte final, e o terceiro responde pelo art. 126. Além disso, o art. 127 prevê forma preterdolosa que aumenta a pena do terceiro em um terço se a gestante sofre lesão grave por culpa, seja em consequência do aborto consumado, seja pelos meios empregados para provocá-lo. Por isso, a majorante incide mesmo quando o feto sobrevive.",
  "pegadinha": "Supor que a sobrevivência do feto impede a aplicação do aumento de pena do art. 127 do CP.",
  "conhecimento": "O aborto consentido segue a teoria pluralista (arts. 124 e 126) e a majorante preterdolosa do art. 127 incide pelos meios empregados ainda que o aborto não se consume.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-01-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Aborto legal",
  "subassunto": "Feto anencefálico (ADPF 54) e aborto humanitário (art. 128, II)",
  "dificuldade": 5,
  "raciocinio": "Confirmar a tese da ADPF 54 e os três requisitos legais do aborto humanitário no art. 128, II, do CP, que dispensa ordem judicial.",
  "enunciado": "Embora a interrupção de gravidez de feto anencefálico não configure crime conforme o STF, o aborto humanitário em gestação resultante de estupro, ainda que praticado por médico com consentimento da vítima capaz, exige prévia autorização judicial para afastar a ilicitude da conduta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na ADPF 54, o STF decidiu que não há crime na interrupção da gravidez de feto anencefálico. Quanto ao aborto humanitário ou sentimental, previsto no art. 128, II, do Código Penal, a lei não exige autorização judicial. Para afastar a ilicitude, bastam três requisitos: ser praticado por médico, resultar a gravidez de estupro e haver consentimento prévio da gestante ou, quando incapaz, de seu representante legal.",
  "pegadinha": "Acrescentar exigência inexistente de autorização judicial ao aborto decorrente de estupro previsto no art. 128, II, do CP.",
  "conhecimento": "O aborto humanitário (art. 128, II, do CP) dispensa autorização judicial, exigindo apenas médico, gravidez resultante de estupro e consentimento.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal — conceito, consumação e crime único",
  "subassunto": "Meios não violentos, dispensa de dor ou sangue e dupla ofensa física e psíquica",
  "dificuldade": 5,
  "raciocinio": "Verificar se a lesão corporal admite meios não violentos, dispensa dor ou sangramento e constitui crime único quando ofende corpo e mente ao mesmo tempo.",
  "enunciado": "A lesão corporal é delito de forma livre, cuja consumação prescinde de dor ou efusão de sangue e admite meios não violentos, configurando crime único ainda que a mesma conduta ofenda simultaneamente a integridade física e a saúde psíquica da vítima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 129 do Código Penal pune a ofensa à integridade corporal ou à saúde de outra pessoa por qualquer meio, inclusive não violento, como a transmissão intencional de doença. A ausência de dor ou de sangramento não impede a consumação do crime, que é material e se completa com o efetivo dano anatômico, fisiológico ou mental. Além disso, se a mesma conduta causar simultaneamente lesão física e dano à saúde psíquica da vítima, configura-se crime único, e não concurso de crimes.",
  "pegadinha": "Induzir a achar que lesão corporal exige violência física, dor ou sangue, ou que ferir o corpo e a mente gera dois crimes em concurso.",
  "conhecimento": "A lesão corporal (art. 129 do CP) é crime de forma livre, independe de dor ou sangramento e forma crime único diante de ofensa simultânea física e psíquica.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal grave — incapacidade para ocupações habituais",
  "subassunto": "Atividades não remuneradas, exame complementar fora do prazo e prova testemunhal",
  "dificuldade": 5,
  "raciocinio": "Distinguir ocupações habituais de trabalho remunerado e verificar o entendimento sobre o exame complementar do art. 168, §§ 2º e 3º, do CPP.",
  "enunciado": "A lesão corporal grave por incapacidade para ocupações habituais por mais de trinta dias alcança qualquer atividade cotidiana lícita, ainda que não remunerada, e o atraso no exame complementar não o invalida, podendo sua falta ser suprida por prova testemunhal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na lesão corporal grave do art. 129, § 1º, I, do Código Penal, a expressão “ocupações habituais” abrange toda atividade lícita feita com regularidade pela vítima, inclusive lazer, estudos ou rotinas de idosos e crianças, sem exigir remuneração. Embora a regra seja realizar exame complementar logo após os trinta dias (art. 168, § 2º, do CPP), o STJ entende que esse prazo não é peremptório, sendo válido o laudo feito depois. Ademais, o próprio art. 168, § 3º, do CPP autoriza que a falta do exame complementar seja suprida por prova testemunhal.",
  "pegadinha": "Confundir ocupações habituais com trabalho remunerado ou supor que o atraso no exame complementar anula a prova e impede o suprimento por testemunhas.",
  "conhecimento": "As ocupações habituais do art. 129, § 1º, I, do CP incluem atividades lícitas não remuneradas, e o exame complementar não tem prazo peremptório, admitindo suprimento testemunhal (CPP, art. 168, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal grave — perigo de vida",
  "subassunto": "Natureza exclusivamente preterdolosa e distinção com tentativa de homicídio",
  "dificuldade": 5,
  "raciocinio": "Conferir se o resultado agravador “perigo de vida” admite dolo ou apenas culpa.",
  "enunciado": "Embora a qualificadora do perigo de vida exija demonstração pericial de risco real, concreto e imediato de morte, admite-se sua incidência tanto quando o resultado agravador decorre de culpa quanto quando o agente age com dolo direto de submeter a vítima a esse risco.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A qualificadora do perigo de vida (art. 129, § 1º, II, do Código Penal) exige mesmo perigo real, concreto e imediato comprovado por laudo pericial, não bastando risco presumido. Contudo, trata-se de hipótese exclusivamente preterdolosa: há dolo na agressão inicial e culpa no resultado agravador. Se o agente age com dolo de colocar a vida da vítima em perigo, ele assume o risco da morte e responde por tentativa de homicídio, e não por lesão corporal grave.",
  "pegadinha": "Misturar a exigência verdadeira de laudo com risco concreto à ideia falsa de que o perigo de vida admite dolo no resultado agravador.",
  "conhecimento": "O perigo de vida do art. 129, § 1º, II, do CP é exclusivamente preterdoloso; havendo dolo quanto ao risco de morte, caracteriza-se tentativa de homicídio.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal contra gestante — aceleração de parto e aborto",
  "subassunto": "Distinção entre os §§ 1º, IV, e 2º, V, e exigência de ciência da gravidez",
  "dificuldade": 5,
  "raciocinio": "Conferir a diferença entre nascimento prematuro com vida e morte do feto, além da exigência de ciência da gravidez para afastar responsabilidade objetiva.",
  "enunciado": "Na lesão corporal dolosa contra gestante, ocorrendo a expulsão prematura do feto com vida configura-se aceleração de parto, ao passo que a morte do feto qualifica o delito pelo resultado aborto ainda que o agressor desconhecesse totalmente o estado gravídico sem sinais aparentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "De fato, se a lesão corporal dolosa antecipa o nascimento e o feto nasce vivo, configura-se a lesão grave por aceleração de parto (art. 129, § 1º, IV, do Código Penal), enquanto a morte do feto caracteriza a lesão gravíssima pelo aborto (art. 129, § 2º, V). Porém, tanto numa quanto noutra qualificadora preterdolosa é indispensável que o agressor tenha ciência do estado de gravidez da vítima, ou que este seja perceptível. Se ele desconhecia por completo a gestação sem nenhum sinal aparente, a qualificadora não incide, evitando responsabilidade penal objetiva.",
  "pegadinha": "Acertar a distinção entre aceleração de parto e aborto no início para esconder, no final, a dispensa indevida da ciência da gravidez.",
  "conhecimento": "As qualificadoras de aceleração de parto (art. 129, § 1º, IV) e aborto (art. 129, § 2º, V) são preterdolosas e exigem ciência ou previsibilidade do estado gravídico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal gravíssima — enfermidade incurável e incapacidade para o trabalho",
  "subassunto": "Transmissão dolosa de HIV e alcance da incapacidade laboral permanente",
  "dificuldade": 5,
  "raciocinio": "Checar o enquadramento jurisprudencial da transmissão dolosa do HIV e os requisitos da incapacidade permanente para o trabalho.",
  "enunciado": "A transmissão dolosa do vírus HIV configura lesão corporal gravíssima por enfermidade incurável, ao passo que a qualificadora da incapacidade permanente para o trabalho exige inaptidão duradoura, ainda que não perpétua, para o exercício de atividade laboral remunerada em geral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Conforme entendimento do STF e do STJ, quem transmite dolosamente o vírus HIV, doença sem cura conhecida no estágio atual da medicina, responde por lesão corporal gravíssima por enfermidade incurável (art. 129, § 2º, II, do Código Penal). Já a qualificadora do art. 129, § 2º, I, refere-se a atividade laboral remunerada e exige incapacidade duradoura — não necessariamente perpétua — para o trabalho em geral, e não apenas para a profissão específica exercida antes pela vítima.",
  "pegadinha": "Fazer o candidato duvidar de que transmitir HIV seja lesão gravíssima ou pensar que permanente exige incapacidade perpétua.",
  "conhecimento": "Transmissão dolosa de HIV tipifica o art. 129, § 2º, II, do CP, e a incapacidade permanente do inciso I exige inaptidão duradoura para o labor remunerado em geral.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal seguida de morte e marco legal do crime organizado",
  "subassunto": "Inadmissibilidade de tentativa, qualificadora do § 3º-A e ressalva do § 8º-A",
  "dificuldade": 5,
  "raciocinio": "Conferir a incompatibilidade da tentativa com o preterdolo, a pena do § 3º-A e a exclusão expressa do aumento do § 8º-A (Lei 15.358/2026).",
  "enunciado": "A lesão corporal seguida de morte nunca admite tentativa e, se praticada no contexto do marco legal do combate ao crime organizado, sujeita-se à reclusão de vinte a quarenta anos, ressalvada a inaplicabilidade do aumento de dois terços previsto no § 8º-A do art. 129 do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lesão corporal seguida de morte (art. 129, § 3º, do Código Penal) é crime preterdoloso, pois o resultado morte decorre de culpa, o que torna juridicamente impossível a tentativa. A Lei nº 15.358/2026 incluiu o § 3º-A, cominando reclusão de 20 a 40 anos se esse crime ocorrer no contexto ou para consecução das condutas do art. 2º do marco legal do combate ao crime organizado. Para evitar dupla punição pelo mesmo fato, o § 8º-A ressalva expressamente o § 3º-A ao prever o aumento de dois terços para integrantes de organização criminosa ultraviolenta, grupo paramilitar ou milícia privada.",
  "pegadinha": "Usar “nunca” em item correto e cobrar a ressalva expressa que impede cumular o § 3º-A com o aumento de 2/3 do § 8º-A.",
  "conhecimento": "A lesão seguida de morte não admite tentativa; no contexto do art. 2º da Lei 15.358/2026, aplica-se o § 3º-A (20 a 40 anos), afastado o aumento do § 8º-A do art. 129 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-07",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal privilegiada e substituição por multa",
  "subassunto": "Abrangência do § 4º e vedação de multa isolada na violência doméstica contra a mulher",
  "dificuldade": 5,
  "raciocinio": "Separar o alcance amplo da causa de diminuição do § 4º da proibição legal de multa isolada em violência doméstica contra a mulher.",
  "enunciado": "A redução de pena por relevante valor social ou moral aplica-se a qualquer modalidade dolosa de lesão corporal, sendo facultado ao juiz substituir a pena privativa de liberdade por multa isolada na lesão leve praticada em violência doméstica contra a mulher.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A causa de diminuição de pena de um sexto a um terço do art. 129, § 4º, do Código Penal alcança todas as formas dolosas de lesão corporal, inclusive grave, gravíssima, seguida de morte e violência doméstica. Entretanto, embora o § 5º preveja a substituição da pena de detenção por multa nas lesões não graves, o art. 17 da Lei Maria da Penha proíbe expressamente a substituição que implique pagamento isolado de multa nos casos de violência doméstica e familiar contra a mulher. Além disso, os §§ 9º e 13 do art. 129 passaram a cominar pena de reclusão, e não de detenção.",
  "pegadinha": "Acertar a abrangência ampla do privilégio do § 4º e, ao fim, estender indevidamente a substituição por multa isolada à violência doméstica contra a mulher.",
  "conhecimento": "O privilégio do art. 129, § 4º, vale para toda lesão dolosa, mas é vedada a substituição por multa isolada em violência doméstica contra a mulher (Lei Maria da Penha, art. 17).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal culposa e perdão judicial",
  "subassunto": "Especialidade do CTB, aplicação do § 8º e efeitos da sentença concessiva",
  "dificuldade": 5,
  "raciocinio": "Verificar a aplicação do perdão judicial do CP ao art. 303 do CTB e a natureza declaratória da sentença sem efeito para reincidência.",
  "enunciado": "Embora a lesão corporal culposa na direção de veículo automotor sujeite-se ao CTB pela especialidade, admite-se nessa hipótese o perdão judicial do Código Penal, cuja sentença tem natureza declaratória de extinção da punibilidade e não gera reincidência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quando a lesão corporal culposa ocorre na direção de veículo automotor, aplica-se o art. 303 do CTB em vez do art. 129, § 6º, do Código Penal, por força do princípio da especialidade. Mesmo assim, admite-se o perdão judicial previsto no art. 129, § 8º, do Código Penal (remetido ao art. 121, § 5º) se as consequências atingirem o próprio agente de forma tão grave que a pena se torne desnecessária. Conforme a Súmula 18 do STJ e o art. 120 do Código Penal, a sentença que concede perdão judicial é declaratória de extinção da punibilidade e não produz efeitos para reincidência.",
  "pegadinha": "Sugerir conflito entre a especialidade do CTB e o perdão judicial do CP, ou induzir dúvida sobre os efeitos da sentença na reincidência.",
  "conhecimento": "O perdão judicial do art. 129, § 8º, do CP aplica-se ao art. 303 do CTB, tem natureza declaratória (Súmula 18 do STJ) e não gera reincidência (art. 120 do CP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Majorantes do art. 129, § 7º — idade da vítima e grupo de extermínio",
  "subassunto": "Restrição à modalidade dolosa e inexistência de hediondez na lesão por grupo de extermínio",
  "dificuldade": 5,
  "raciocinio": "Conferir se a majorante etária restringe-se à lesão dolosa e se a lesão praticada por grupo de extermínio integra o rol da Lei 8.072/1990.",
  "enunciado": "O aumento de um terço da pena pela idade da vítima menor de quatorze ou maior de sessenta anos aplica-se apenas à lesão corporal dolosa, mas a lesão praticada por grupo de extermínio adquire natureza hedionda à semelhança do homicídio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 129, § 7º, do Código Penal manda aumentar a pena em um terço nas hipóteses do art. 121, §§ 4º e 6º, e a majorante relativa à vítima menor de 14 ou maior de 60 anos incide mesmo apenas na lesão corporal dolosa, exigindo ciência da idade. Contudo, ao contrário do homicídio praticado em atividade típica de grupo de extermínio, a lesão corporal cometida por grupo de extermínio ou milícia privada não é crime hediondo, pois não consta no rol legal do art. 1º da Lei nº 8.072/1990.",
  "pegadinha": "Usar “apenas” na parte verdadeira e estender à lesão corporal a hediondez prevista apenas para o homicídio em atividade típica de grupo de extermínio.",
  "conhecimento": "A majorante etária do art. 129, § 7º, só vale na lesão dolosa, e a lesão praticada por grupo de extermínio não constitui crime hediondo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal em violência doméstica — §§ 9º e 11 do art. 129",
  "subassunto": "Natureza objetiva, relação de trabalho doméstico (Lei 15.455/2026) e vítima com deficiência",
  "dificuldade": 5,
  "raciocinio": "Verificar a compatibilidade do § 9º com agravante subjetiva, a inclusão do trabalho doméstico em 2026 e o aumento do § 11 para pessoa com deficiência.",
  "enunciado": "A lesão corporal qualificada pela violência doméstica tem natureza objetiva compatível com a agravante do motivo fútil, alcança quem se prevalece das relações de trabalho doméstico e sofre aumento de um terço se praticada contra pessoa com deficiência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Segundo o STJ, a qualificadora da violência doméstica (art. 129, § 9º, do Código Penal) tem caráter objetivo e pode conviver com agravantes subjetivas, como o motivo fútil, sem configurar dupla punição indevida. Com a Lei nº 15.455/2026, o § 9º passou a abranger expressamente a lesão contra pessoa com relação de trabalho doméstico ou quando o agente se prevalece das relações de trabalho doméstico. Além disso, nos termos do art. 129, § 11, a pena do § 9º é aumentada de um terço se o crime for cometido contra pessoa com deficiência.",
  "pegadinha": "Induzir a rejeitar a soma com motivo fútil por suposto bis in idem ou desconhecer a inclusão expressa do trabalho doméstico no § 9º em 2026.",
  "conhecimento": "O art. 129, § 9º (redação da Lei 15.455/2026), é qualificadora objetiva compatível com motivo fútil, inclui relações de trabalho doméstico e recebe aumento de 1/3 se a vítima tiver deficiência (§ 11).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-02-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Lesão corporal contra a mulher por razões da condição de sexo feminino",
  "subassunto": "Alcance fora do âmbito doméstico e nova pena da Lei 14.994/2024",
  "dificuldade": 5,
  "raciocinio": "Verificar as duas hipóteses de razões da condição de sexo feminino e a pena atual do art. 129, § 13, após a Lei 14.994/2024.",
  "enunciado": "A lesão corporal praticada contra mulher por menosprezo ou discriminação à condição de sexo feminino, ainda que fora do âmbito doméstico e familiar, configura a qualificadora do art. 129, § 13, do Código Penal, apenada com reclusão de um a quatro anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Por remissão ao art. 121-A, § 1º, do Código Penal, há razões da condição de sexo feminino tanto na violência doméstica e familiar quanto no menosprezo ou discriminação à condição de mulher, o que permite a incidência do art. 129, § 13, mesmo fora do ambiente doméstico. Contudo, a pena indicada corresponde à redação revogada da Lei nº 14.188/2021. Com a Lei nº 14.994/2024, a pena do art. 129, § 13 (assim como a do § 9º), foi elevada para reclusão de dois a cinco anos.",
  "pegadinha": "Combinar a regra correta sobre discriminação fora do âmbito doméstico com a pena antiga de um a quatro anos, revogada pela Lei 14.994/2024.",
  "conhecimento": "A qualificadora do art. 129, § 13, do CP abrange menosprezo ou discriminação fora da violência doméstica, mas tem pena atual de reclusão de 2 a 5 anos (Lei 14.994/2024).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Perigo de contágio venéreo",
  "subassunto": "Ação penal condicionada e crime de mão própria (art. 130 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se o art. 130 é o único crime de ação condicionada do Capítulo III e se admite participação mesmo sem coautoria.",
  "enunciado": "Entre os crimes de periclitação da vida e da saúde previstos no Código Penal, apenas o perigo de contágio venéreo procede mediante representação, delito classificado como de mão própria que, embora incompatível com a coautoria, admite a participação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos crimes de periclitação da vida e da saúde (arts. 130 a 136 do CP), somente o perigo de contágio venéreo exige representação da vítima para iniciar o processo (art. 130, § 2º, do CP); todos os demais são de ação penal pública incondicionada. Além disso, como o crime só pode ser praticado pessoalmente por quem está contaminado, mediante ato sexual ou libidinoso, ele é de mão própria. Por isso, não existe coautoria, mas outra pessoa pode atuar como partícipe, por exemplo instigando o agente a praticar o ato.",
  "pegadinha": "Usar a palavra “apenas” em um item verdadeiro e juntar ação penal com a diferença entre coautoria e participação no crime de mão própria.",
  "conhecimento": "O art. 130 é o único delito do Capítulo III dependente de representação e, por ser de mão própria, afasta a coautoria sem impedir a participação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Perigo de contágio de moléstia grave",
  "subassunto": "Forma livre, dolo específico e consequência da lesão grave (art. 131 do CP)",
  "dificuldade": 5,
  "raciocinio": "Separar o que acontece quando a contaminação produz lesão leve (absorvida) de quando produz lesão grave ou morte (crime mais grave).",
  "enunciado": "O crime de perigo de contágio de moléstia grave é de forma livre e exige dolo específico de transmitir a enfermidade, de modo que, caso a contaminação se concretize e produza lesão corporal leve ou grave na vítima, tais resultados restam absorvidos pelo delito de perigo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 131 do CP, o agente pode usar qualquer meio capaz de transmitir a doença (crime de forma livre) e precisa agir com a intenção específica de contaminar a vítima. Se a transmissão ocorrer e causar apenas lesão leve, essa lesão fica absorvida pelo crime do art. 131. Porém, se a doença gerar lesão corporal grave ou morte, o agente responde pelo crime de lesão corporal grave ou de homicídio, que não ficam absorvidos pelo delito de perigo.",
  "pegadinha": "Colocar duas regras verdadeiras no início e estender a absorção, que só vale para a lesão leve, também para a lesão corporal grave.",
  "conhecimento": "No art. 131 do CP, a lesão leve decorrente do contágio é absorvida, mas a lesão grave ou a morte atraem a responsabilização pelo crime de dano correspondente.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Perigo para a vida ou saúde de outrem",
  "subassunto": "Subsidiariedade expressa, perigo concreto e consentimento do ofendido (art. 132 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar a cláusula subsidiária do art. 132, a exigência de vítima determinada sob perigo concreto e a indisponibilidade do bem jurídico.",
  "enunciado": "O crime de perigo para a vida ou saúde de outrem possui natureza expressamente subsidiária, exige exposição de pessoa determinada a perigo concreto, direto e iminente, e sua configuração subsiste ainda que haja consentimento do ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 132 do CP traz a cláusula “se o fato não constitui crime mais grave”, o que o torna um delito expressamente subsidiário. Para existir o crime, é preciso comprovar perigo concreto, imediato (iminente) e dirigido a pessoa certa e determinada (direto), pois se o risco atingir número indeterminado de pessoas haverá crime de perigo comum. Como a vida e a saúde são bens indisponíveis, o fato de a vítima concordar com o risco não afasta o delito.",
  "pegadinha": "Levar o candidato a achar que o consentimento da vítima elimina o crime quando ela aceita se expor ao perigo.",
  "conhecimento": "O art. 132 do CP é expressamente subsidiário, exige perigo concreto, direto e iminente contra vítima determinada e torna irrelevante o consentimento do ofendido.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Perigo para a vida ou saúde de outrem",
  "subassunto": "Majorante do transporte irregular de trabalhadores (art. 132, parágrafo único, do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir a fração exata da causa de aumento do parágrafo único do art. 132 (1/6 a 1/3, e não 1/3 fixo).",
  "enunciado": "João transportou trabalhadores para prestação de serviços em estabelecimento rural sem observância das normas legais, expondo dolosamente a vida deles a perigo direto e iminente; nesse caso, aplica-se ao delito do art. 132 do Código Penal aumento de pena fixo de um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O caso descrito se encaixa perfeitamente no crime do art. 132 do CP com a causa de aumento prevista no parágrafo único, que trata do transporte irregular de pessoas para prestação de serviços em estabelecimentos de qualquer natureza. No entanto, a lei prevê que a pena será aumentada de um sexto a um terço, e não em fração fixa de um terço. A fração fixa de um terço aparece em outros crimes do mesmo capítulo, como abandono de incapaz e maus-tratos.",
  "pegadinha": "Trocar a fração variável de 1/6 a 1/3 do art. 132, parágrafo único, pela fração fixa de 1/3 usada nos arts. 133, § 3º, e 136, § 3º.",
  "conhecimento": "No art. 132, parágrafo único, do CP, o transporte irregular de trabalhadores aumenta a pena de 1/6 a 1/3.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Abandono de incapaz",
  "subassunto": "Conceito penal de incapaz e exigência de perigo concreto (art. 133 do CP)",
  "dificuldade": 5,
  "raciocinio": "Distinguir incapacidade civil da incapacidade fática de se defender e verificar se houve exposição efetiva a perigo.",
  "enunciado": "Para a caracterização do abandono de incapaz, o conceito de incapacidade prescinde do enquadramento civil da vítima, mas a tipicidade do fato exige perigo concreto, ficando afastada se o responsável deixar a pessoa em local onde será prontamente assistida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 133 do CP, incapaz não é apenas quem a lei civil considera incapaz, mas qualquer pessoa que, por qualquer motivo, não consiga se defender sozinha dos riscos do abandono. Além disso, trata-se de crime de perigo concreto, que exige risco real à vida ou à saúde da vítima. Por isso, não há crime se o responsável deixa a pessoa em hospital ou creche onde receberá atendimento imediato, sem ficar exposta a perigo.",
  "pegadinha": "Misturar a ideia de que a incapacidade independe do Direito Civil com a exclusão do crime quando o incapaz é deixado em local seguro com pronta assistência.",
  "conhecimento": "O art. 133 do CP adota conceito fático de incapacidade e exige perigo concreto, afastado quando há pronta assistência no local.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Abandono de incapaz",
  "subassunto": "Natureza preterdolosa das qualificadoras e penas da Lei 15.163/2025 (art. 133, §§ 2º e 3º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar se o agente teve culpa ou dolo eventual quanto à morte, pois a qualificadora do art. 133, § 2º, é exclusivamente preterdolosa.",
  "enunciado": "Se Carlos, curador de pessoa incapaz de defender-se, abandoná-la em lugar ermo assumindo e aceitando o risco de sua morte, que efetivamente ocorre, responderá por abandono de incapaz qualificado pela morte, com pena de reclusão de 8 a 14 anos aumentada de um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Embora a Lei nº 15.163/2025 tenha de fato elevado a pena do abandono de incapaz com resultado morte para reclusão de 8 a 14 anos (art. 133, § 2º, do CP) e o § 3º preveja aumento de um terço para curador e lugar ermo, essa qualificadora é preterdolosa. Isso significa que o agente precisa ter dolo no abandono, mas apenas culpa no resultado morte. Como Carlos assumiu e aceitou o risco de matar (dolo eventual), ele responde por homicídio, e não por abandono de incapaz qualificado.",
  "pegadinha": "Apresentar a pena correta atualizada pela Lei 15.163/2025 e as majorantes reais do § 3º para disfarçar o dolo eventual, que afasta a figura preterdolosa.",
  "conhecimento": "As qualificadoras do art. 133, §§ 1º e 2º, exigem culpa no resultado; se houver dolo direto ou eventual de morte, o agente responde por homicídio.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-07",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Exposição ou abandono de recém-nascido",
  "subassunto": "Comunicabilidade da elementar subjetiva e desonra alheia (art. 134 do CP)",
  "dificuldade": 5,
  "raciocinio": "Aplicar o art. 30 do CP ao terceiro que ajuda a mãe, mas negar o privilégio do art. 134 ao marido que oculta desonra alheia.",
  "enunciado": "O terceiro que, ciente do motivo, auxilia a mãe a abandonar recém-nascido para ocultar desonra própria responde pelo art. 134 do Código Penal, mas o marido que sozinho abandona o bebê sob seus cuidados, fruto de traição da esposa, responde por abandono de incapaz.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 134 do CP, a finalidade de ocultar desonra própria é uma elementar do crime e, pela regra do art. 30 do CP, comunica-se aos coautores e partícipes que saibam desse motivo e atuem junto com a mãe. Já o marido que, sozinho e indignado com a traição da esposa, abandona o recém-nascido sob seus cuidados não oculta desonra própria, mas alheia. Por faltar essa exigência do tipo privilegiado, ele responde pelo crime mais grave de abandono de incapaz (art. 133 do CP).",
  "pegadinha": "Contrastar o terceiro estranho beneficiado pela forma privilegiada com o marido traído enquadrado no crime mais grave de abandono de incapaz.",
  "conhecimento": "A desonra própria do art. 134 comunica-se ao partícipe ciente do motivo (art. 30 do CP), mas não beneficia quem abandona o recém-nascido por desonra alheia.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Exposição ou abandono de recém-nascido",
  "subassunto": "Consumação e cabimento de tentativa nas formas comissiva e omissiva (art. 134 do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar a classificação quanto ao momento consumativo e lembrar que a modalidade omissiva é unissubsistente e não admite tentativa.",
  "enunciado": "O crime de exposição ou abandono de recém-nascido classifica-se como instantâneo de efeitos permanentes e admite a modalidade tentada tanto na forma comissiva quanto na omissiva.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 134 do CP é de fato crime instantâneo de efeitos permanentes, pois se consuma no instante da exposição ou do abandono, mas seus efeitos seguem enquanto o bebê permanece em perigo. Quanto à tentativa, ela só é possível na modalidade comissiva, quando a ação pode ser dividida em etapas, como levar o bebê até um local ermo e ser impedido antes de deixá-lo. Na modalidade omissiva, o crime ocorre em ato único (unissubsistente), não admitindo tentativa.",
  "pegadinha": "Acertar a classificação mais técnica no começo e estender a possibilidade de tentativa também para a modalidade omissiva.",
  "conhecimento": "O art. 134 do CP é crime instantâneo de efeitos permanentes e só admite tentativa na forma comissiva, nunca na omissiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Omissão de socorro",
  "subassunto": "Risco pessoal, assistência mediata e recusa da vítima (art. 135 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar se o risco pessoal dispensa também o pedido de socorro à autoridade pública e se a recusa da vítima torna o fato atípico.",
  "enunciado": "Mesmo diante de risco pessoal concreto que impeça a prestação de assistência imediata a pessoa ferida ao desamparo, configura-se a omissão de socorro se o agente, podendo acionar a autoridade pública, deixa de fazê-lo, ainda que a vítima recuse auxílio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 135 do CP, o risco pessoal só dispensa o agente de prestar o socorro diretamente com as próprias mãos (assistência imediata). Se mesmo assim ele pode chamar a autoridade pública (assistência mediata) e se omite, comete o crime de omissão de socorro. Além disso, a recusa da vítima em receber ajuda não elimina o delito, pois a vida e a saúde são bens indisponíveis.",
  "pegadinha": "Juntar dois fatores que parecem desculpar a omissão pelo senso comum — o risco pessoal e a recusa da própria vítima — quando nenhum dos dois afasta o crime nesse cenário.",
  "conhecimento": "Na omissão de socorro, o risco pessoal não dispensa o pedido de auxílio à autoridade pública e a recusa da vítima é irrelevante.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Condicionamento de atendimento médico-hospitalar",
  "subassunto": "Norma penal em branco homogênea: emergência versus urgência (art. 135-A do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se o art. 135-A abrange formulários administrativos e se pode ser estendido ao atendimento de urgência da Lei 9.656/1998.",
  "enunciado": "O crime de condicionamento de atendimento médico-hospitalar emergencial abrange tanto a exigência de cheque-caução quanto a imposição de preenchimento prévio de formulários administrativos, aplicando-se igualmente aos casos classificados legalmente como de urgência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 135-A do CP pune tanto exigir cheque-caução ou outra garantia quanto impor o preenchimento prévio de formulários administrativos como condição para o atendimento emergencial. Porém, trata-se de norma penal em branco homogênea completada pelo art. 35-C da Lei nº 9.656/1998, que separa emergência (risco imediato de vida ou lesões irreparáveis) de urgência (acidentes pessoais ou complicações gestacionais). Como a lei penal cita apenas atendimento emergencial, não se pode estender o crime aos casos de urgência, pois é proibida a analogia prejudicial ao réu.",
  "pegadinha": "Tratar urgência e emergência como sinônimos após afirmar corretamente a inclusão dos formulários administrativos.",
  "conhecimento": "O art. 135-A do CP aplica-se somente ao atendimento de emergência (art. 35-C, I, da Lei 9.656/1998), não alcançando o de urgência.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-11",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Condicionamento de atendimento médico-hospitalar",
  "subassunto": "Consumação formal e causa de aumento por lesão grave (art. 135-A do CP)",
  "dificuldade": 5,
  "raciocinio": "Confirmar que a consumação prescinde da entrega da garantia e conferir a fração exata da majorante do parágrafo único do art. 135-A.",
  "enunciado": "O crime do art. 135-A do Código Penal consuma-se com a mera exigência da garantia ou do preenchimento prévio de formulários como condição para o atendimento emergencial, independentemente de anuência do paciente, aumentando-se a pena até o dobro se da negativa resultar lesão corporal grave.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime do art. 135-A do CP é formal, ou seja, fica consumado no momento em que o agente faz a exigência indevida para liberar o atendimento de emergência, mesmo que o paciente se recuse a assinar ou entregar a garantia. Além disso, o parágrafo único do art. 135-A determina que a pena é aumentada até o dobro se a recusa de atendimento gerar lesão corporal grave, e até o triplo se resultar morte. Essa fração difere da omissão de socorro do art. 135, que aumenta de metade na lesão grave.",
  "pegadinha": "Fazer o candidato confundir o aumento “até o dobro” do art. 135-A com o aumento “de metade” do art. 135, ou achar que o paciente precisa ceder à exigência.",
  "conhecimento": "O art. 135-A do CP é crime formal consumado com a mera exigência e tem pena aumentada até o dobro se da negativa resultar lesão corporal grave.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-03-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Rixa qualificada",
  "subassunto": "Rixoso vítima de lesão grave e ingresso posterior ao resultado qualificador (art. 137, parágrafo único, do CP)",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o rixoso ferido gravemente responde pela qualificada, mas quem entra na rixa após o resultado qualificador responde apenas pela forma simples.",
  "enunciado": "Durante uma rixa, Pedro sofreu lesão corporal grave e, somente após esse resultado, Marcos ingressou na contenda; nesse cenário, tanto Pedro, mesmo sendo a vítima da lesão, quanto Marcos responderão pelo crime de rixa qualificada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 137, parágrafo único, do CP, até mesmo o participante que sofre a lesão corporal grave responde por rixa qualificada, pois a lei não faz exceção em seu favor. Contudo, quem entra na briga somente depois que a lesão grave ou a morte já aconteceu não concorreu para esse resultado. Por isso, Marcos responde apenas por rixa simples (art. 137, caput, do CP), e não pela forma qualificada.",
  "pegadinha": "Acertar o detalhe contraintuitivo sobre o rixoso ferido responder pela forma qualificada e esconder o erro na situação de quem aderiu após o resultado.",
  "conhecimento": "Na rixa qualificada, responde pela majoração o próprio rixoso gravemente ferido e quem saiu antes do resultado, mas não quem ingressou na briga depois dele.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Calúnia e difamação",
  "subassunto": "Propalação, divulgação e crime contra os mortos",
  "dificuldade": 5,
  "raciocinio": "Conferir se quem divulga calúnia sabendo-a falsa recebe a mesma pena e se a punição contra mortos vale só para calúnia.",
  "enunciado": "Incorre na mesma pena da calúnia quem, ciente da falsidade, apenas divulga imputação falsa de crime atribuída a pessoa já falecida, ao passo que a difamação não é punível contra os mortos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 138, § 1º, do Código Penal, quem propala ou divulga a calúnia sabendo que ela é falsa sofre a mesma pena de quem criou a mentira. O § 2º do mesmo artigo prevê expressamente que a calúnia contra os mortos é punível. Já no art. 139 não existe previsão semelhante, razão pela qual a difamação contra mortos não é punida.",
  "pegadinha": "Usar “apenas” na conduta de divulgar e juntar a diferença de punibilidade contra mortos para induzir o candidato a achar o item restritivo ou incorreto.",
  "conhecimento": "Propalar ou divulgar calúnia sabendo da falsidade gera a mesma pena, e apenas a calúnia é punível contra os mortos.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Difamação",
  "subassunto": "Exceção da verdade e nexo com a função pública",
  "dificuldade": 5,
  "raciocinio": "Verificar se o fato desonroso narrado sobre o servidor público tem relação com o exercício das funções dele.",
  "enunciado": "Caso Pedro relate a colegas de repartição fato desonroso, porém verdadeiro e não criminoso, relativo à vida privada de um servidor público, ficará isento de responder por difamação se provar a veracidade da imputação mediante exceção da verdade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na difamação, prevista no art. 139 do Código Penal, o crime ocorre mesmo quando o fato ofensivo à reputação é verdadeiro. Pelo parágrafo único do art. 139, a exceção da verdade só é admitida se o ofendido for funcionário público e a ofensa estiver ligada ao exercício de suas funções. Como o episódio diz respeito à vida privada do servidor, não cabe exceção da verdade.",
  "pegadinha": "Colocar um servidor público como vítima em ambiente de repartição para fazer parecer que a exceção da verdade seria admitida, escondendo que o fato é da vida privada.",
  "conhecimento": "A exceção da verdade na difamação exige dois requisitos juntos: vítima funcionário público e ofensa ligada ao exercício da função.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Crimes contra a honra",
  "subassunto": "Pessoa jurídica como sujeito passivo",
  "dificuldade": 5,
  "raciocinio": "Separar honra objetiva de honra subjetiva e lembrar o único tipo de crime que a pessoa jurídica pode praticar.",
  "enunciado": "A pessoa jurídica pode figurar como sujeito passivo de difamação e, apenas quando lhe for imputada falsamente a prática de crime ambiental, de calúnia, sendo incabível contra ela o delito de injúria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A pessoa jurídica tem reputação no mercado, ou seja, honra objetiva, por isso pode ser vítima de difamação (art. 139 do Código Penal). Também pode sofrer calúnia (art. 138), mas somente quando o fato criminoso falsamente atribuído for crime ambiental, único campo em que ela pode ser responsabilizada penalmente. Já a injúria (art. 140) protege a dignidade e o decoro, que são próprios da pessoa física.",
  "pegadinha": "Empregar “apenas” para a calúnia contra pessoa jurídica e afirmar que ela pode sofrer dois dos três crimes contra a honra, o que soa estranho a quem não estudou o ponto.",
  "conhecimento": "Pessoa jurídica pode ser vítima de difamação e de calúnia ligada a crime ambiental, mas nunca de injúria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Injúria",
  "subassunto": "Perdão judicial e inaplicabilidade à difamação",
  "dificuldade": 5,
  "raciocinio": "Conferir quais crimes contra a honra admitem o perdão judicial por provocação ou retorsão imediata.",
  "enunciado": "O juiz pode deixar de aplicar a pena quando o ofendido, de forma reprovável, provocou diretamente a ofensa ou no caso de retorsão imediata consistente em outra injúria, hipótese de perdão aplicável tanto à injúria quanto à difamação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 140, § 1º, I e II, do Código Penal autoriza o juiz a deixar de aplicar a pena quando o ofendido provocou diretamente a injúria de forma reprovável ou quando houve retorsão imediata consistente em outra injúria. Contudo, esse perdão judicial é previsto exclusivamente para o crime de injúria. Ele não se estende à difamação nem à calúnia.",
  "pegadinha": "Reproduzir corretamente as duas hipóteses do art. 140, § 1º, e ampliar o benefício no final para abranger também a difamação.",
  "conhecimento": "O perdão judicial por provocação reprovável ou retorsão imediata do art. 140, § 1º, aplica-se somente à injúria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Injúria real e ação penal",
  "subassunto": "Cúmulo de penas e dispensa de queixa quando há lesão corporal",
  "dificuldade": 5,
  "raciocinio": "Combinar a regra do cúmulo de penas do art. 140, § 2º, com a exceção de ação penal no art. 145, caput.",
  "enunciado": "Na injúria consistente em violência aviltante da qual resulte lesão corporal, o agente sujeita-se à pena da injúria real cumulada com a correspondente à violência, prescindindo a ação penal de queixa do ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Conforme o art. 140, § 2º, do Código Penal, na injúria real praticada com violência ou vias de fato aviltantes, aplica-se detenção de três meses a um ano e multa, além da pena correspondente à violência. Além disso, o art. 145, caput, excepciona a regra geral da ação penal privada quando da violência na injúria real resulta lesão corporal, dispensando a queixa.",
  "pegadinha": "Exigir duas regras pouco lembradas juntas: a soma das penas na injúria real e o termo “prescindindo” para indicar que a queixa não é necessária.",
  "conhecimento": "A injúria real soma a pena da violência e, havendo lesão corporal, afasta a exigência de queixa-crime.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Injúria qualificada e majorantes",
  "subassunto": "Vedação ao aumento de um terço no art. 140, § 3º",
  "dificuldade": 5,
  "raciocinio": "Checar a ressalva final do art. 141, IV, para evitar dupla punição pela mesma condição da vítima.",
  "enunciado": "Se João ofender a dignidade de pessoa com deficiência utilizando elementos referentes a essa condição, responderá por injúria qualificada com pena de reclusão de um a três anos, e multa, acrescida de um terço em razão da condição da vítima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Ofender alguém usando elementos ligados à condição de pessoa com deficiência configura injúria qualificada, com pena de reclusão de um a três anos e multa, segundo o art. 140, § 3º, do Código Penal. Porém, o art. 141, IV, determina expressamente que o aumento de um terço contra pessoa com deficiência não se aplica na hipótese do art. 140, § 3º. Aplicar os dois juntos puniria o mesmo fato duas vezes.",
  "pegadinha": "Acertar a qualificação e a pena exata do art. 140, § 3º, mas somar no final o aumento de um terço expressamente excluído pelo art. 141, IV.",
  "conhecimento": "A causa de aumento de um terço do art. 141, IV, não incide sobre a injúria qualificada do art. 140, § 3º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-07",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Injúria qualificada e ação penal",
  "subassunto": "Religião no Código Penal, raça na lei de racismo e representação",
  "dificuldade": 5,
  "raciocinio": "Distinguir o enquadramento de ofensa racial e religiosa e conferir a espécie de ação penal do art. 140, § 3º.",
  "enunciado": "Enquanto a ofensa baseada em raça submete-se à legislação de racismo, a injúria praticada com elementos referentes à religião da vítima permanece tipificada no Código Penal e procede-se mediante representação do ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A ofensa relacionada à raça é tratada na legislação de racismo, enquanto a injúria com elementos referentes a religião, pessoa idosa ou pessoa com deficiência continua prevista no art. 140, § 3º, do Código Penal. Quanto à ação penal, o parágrafo único do art. 145 estabelece que, nos casos do art. 140, § 3º, procede-se mediante representação do ofendido.",
  "pegadinha": "Misturar a retirada da ofensa racial do Código Penal com a manutenção da religião no art. 140, § 3º, e a exigência de representação em vez de queixa.",
  "conhecimento": "A injúria ligada à religião segue no art. 140, § 3º, do Código Penal e depende de representação do ofendido, enquanto a ofensa racial vai para a lei de racismo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Ação penal e causas de aumento",
  "subassunto": "Chefes do Legislativo e do Judiciário no art. 141, II, e art. 145",
  "dificuldade": 5,
  "raciocinio": "Conferir em qual inciso do art. 141 estão os Presidentes do Senado, da Câmara e do STF e qual condição de procedibilidade o art. 145 prevê.",
  "enunciado": "Nos crimes contra a honra praticados contra os Presidentes do Senado Federal, da Câmara dos Deputados ou do Supremo Tribunal Federal, a pena aumenta-se de um terço e procede-se mediante requisição do Ministro da Justiça.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os Presidentes do Senado Federal, da Câmara dos Deputados e do Supremo Tribunal Federal estão listados no art. 141, II, do Código Penal, o que realmente gera aumento de um terço na pena. No entanto, pelo parágrafo único do art. 145, a requisição do Ministro da Justiça vale apenas para o inciso I do art. 141, que trata do Presidente da República e de chefe de governo estrangeiro. Para o inciso II, a lei prevê representação do ofendido.",
  "pegadinha": "Trocar o regime de ação penal do inciso II pelo do inciso I do art. 141, aproveitando a semelhança entre chefes de Poderes.",
  "conhecimento": "A requisição do Ministro da Justiça aplica-se só ao art. 141, I; os chefes do Legislativo e do STF estão no inciso II, sujeitos à representação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Causas de aumento de pena",
  "subassunto": "Criança ou adolescente e paga ou promessa de recompensa",
  "dificuldade": 5,
  "raciocinio": "Comparar as frações e multiplicadores do art. 141, IV, § 1º e § 2º, do Código Penal.",
  "enunciado": "As penas dos crimes contra a honra aumentam-se de um terço quando praticados contra criança ou adolescente, aplicando-se a pena em triplo se o delito for cometido mediante paga ou promessa de recompensa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 141, IV, do Código Penal prevê aumento de um terço quando o crime contra a honra é cometido contra criança ou adolescente. Contudo, se o crime for praticado mediante paga ou promessa de recompensa, o art. 141, § 1º, determina a aplicação da pena em dobro, e não em triplo. A pena em triplo está prevista no § 2º para crimes cometidos ou divulgados em redes sociais.",
  "pegadinha": "Acertar o aumento de um terço contra criança ou adolescente e trocar o dobro da paga ou promessa de recompensa pelo triplo das redes sociais.",
  "conhecimento": "Na paga ou promessa de recompensa a pena aplica-se em dobro (art. 141, § 1º), enquanto nas redes sociais aplica-se em triplo (art. 141, § 2º).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Exclusão do crime",
  "subassunto": "Imunidade judiciária, publicidade por terceiro e calúnia",
  "dificuldade": 5,
  "raciocinio": "Verificar os três limites do art. 142: quem é alcançado, quem responde pela publicidade e qual crime fica de fora.",
  "enunciado": "Ainda que a ofensa irrogada em juízo na discussão da causa pela parte ou por seu procurador não constitua injúria ou difamação punível, responde por tais delitos quem lhe dá publicidade, e a excludente jamais afasta a punibilidade da calúnia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 142, I, do Código Penal exclui a punibilidade da injúria e da difamação quando a ofensa é feita em juízo, na discussão da causa, pela parte ou por seu procurador. Porém, o parágrafo único do art. 142 determina que responde pelo crime quem der publicidade à ofensa nos casos dos incisos I e III. Além disso, o caput limita a excludente à injúria e à difamação, nunca abrangendo a calúnia.",
  "pegadinha": "Usar a palavra absoluta “jamais” em uma assertiva correta e combinar o inciso I com a ressalva do parágrafo único sobre quem dá publicidade.",
  "conhecimento": "A exclusão do art. 142 nunca alcança a calúnia e não protege quem dá publicidade à ofensa proferida em juízo ou por servidor no ofício.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-11",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Calúnia",
  "subassunto": "Vedações à exceção da verdade no art. 138, § 3º",
  "dificuldade": 5,
  "raciocinio": "Conferir os três incisos do art. 138, § 3º, distinguindo ação pública com absolvição definitiva de ação privada sem condenação definitiva.",
  "enunciado": "Na calúnia, admite-se a exceção da verdade em regra, sendo vedada quando o fato imputado for crime de ação pública do qual o ofendido foi absolvido por sentença irrecorrível, mas admitida se constituir crime de ação privada ainda pendente de julgamento definitivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pelo art. 138, § 3º, do Código Penal, a exceção da verdade na calúnia é admitida em regra, mas proibida em três casos. Um deles é o crime de ação pública em que o ofendido já foi absolvido por sentença irrecorrível (inciso III). Outro é o crime de ação privada sem condenação por sentença irrecorrível (inciso I), de modo que, estando pendente de julgamento definitivo, a prova da verdade também é vedada.",
  "pegadinha": "Acertar a vedação do inciso III e inverter a regra do inciso I, sugerindo que a pendência do processo de ação privada permitiria provar a verdade.",
  "conhecimento": "Na calúnia sobre crime de ação privada, a exceção da verdade só é admitida se o ofendido já tiver sido condenado por sentença irrecorrível.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-04-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Retratação",
  "subassunto": "Marco temporal, difamação e meios de comunicação",
  "dificuldade": 5,
  "raciocinio": "Checar o prazo limite da retratação, se ela vale para difamação e de quem depende o uso do mesmo meio de comunicação.",
  "enunciado": "O querelado que, antes da sentença, retratar-se cabalmente de difamação cometida por meio de comunicação fica isento de pena, devendo a retratação ocorrer pelos mesmos meios empregados na ofensa se assim desejar o ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "De acordo com o art. 143, caput, do Código Penal, o querelado que se retrata de forma completa antes da sentença nos crimes de calúnia ou difamação fica isento de pena. Quando a ofensa tiver sido praticada por meios de comunicação, o parágrafo único do mesmo artigo prevê que a retratação será feita pelos mesmos meios, desde que assim deseje o ofendido.",
  "pegadinha": "Misturar três detalhes que costumam confundir: cabimento na difamação, limite antes da sentença e a condição de ser opção do ofendido exigir o mesmo meio.",
  "conhecimento": "A retratação cabal antes da sentença isenta de pena na calúnia e na difamação, e nos meios de comunicação segue o mesmo meio se o ofendido desejar.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-01",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Constrangimento ilegal",
  "subassunto": "Majorantes do art. 146, § 1º, e emprego de simulacro",
  "dificuldade": 5,
  "raciocinio": "Conferir se o número de agentes ultrapassa três e se o simulacro de arma autoriza o aumento de pena do art. 146, § 1º.",
  "enunciado": "Caso três agentes, utilizando simulacro de arma de fogo, obriguem um motorista a alterar seu trajeto habitual e este acate a ordem por temor, configura-se constrangimento ilegal consumado, com aplicação cumulativa e em dobro das penas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 146 do Código Penal, o constrangimento ilegal é crime material e se consuma quando a vítima faz o que a lei não manda, bastando o simulacro de arma para intimidá-la. Contudo, a causa de aumento do § 1º não se aplica nessa situação por dois motivos. Primeiro, a lei exige a reunião de mais de três pessoas, ou seja, quatro ou mais agentes. Segundo, o entendimento dominante afasta a majorante do emprego de arma quando se utiliza apenas simulacro ou arma de brinquedo.",
  "pegadinha": "Misturar a configuração válida do crime com simulacro com a exigência mais rígida da majorante de mais de três pessoas e arma verdadeira.",
  "conhecimento": "A majorante do art. 146, § 1º, exige quatro ou mais agentes ou emprego de arma de verdade, não alcançando o simulacro.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-02",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Sequestro e cárcere privado",
  "subassunto": "Natureza permanente, Súmula 711 do STF e qualificadora temporal",
  "dificuldade": 5,
  "raciocinio": "Verificar qual é o prazo exato previsto no art. 148, § 1º, III, do Código Penal para qualificar o cárcere privado.",
  "enunciado": "O cárcere privado, espécie de sequestro marcada pelo enclausuramento, constitui delito permanente sujeito à lei penal mais grave que entrar em vigor antes de cessar a permanência e qualifica-se quando a privação de liberdade ultrapassa vinte e quatro horas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O cárcere privado é de fato uma espécie de sequestro caracterizada pelo enclausuramento da vítima e tem natureza de crime permanente, aplicando-se a Súmula 711 do STF quando surge lei mais grave antes de a vítima ser libertada. O erro está no tempo necessário para qualificar o crime. Pelo art. 148, § 1º, III, do Código Penal, a pena só sobe para a forma qualificada quando a privação da liberdade dura mais de quinze dias, e não vinte e quatro horas.",
  "pegadinha": "Trocar o prazo legal de mais de quinze dias do art. 148, § 1º, III, pelo prazo de vinte e quatro horas de outro delito.",
  "conhecimento": "No sequestro e cárcere privado, a qualificadora ligada à duração da privação de liberdade exige prazo superior a quinze dias.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-03",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Intimidação sistemática",
  "subassunto": "Subsidiariedade, habitualidade, ação penal e penas do art. 146-A",
  "dificuldade": 5,
  "raciocinio": "Checar o caráter subsidiário, a impossibilidade de tentativa, a ação penal incondicionada e as penas do caput e do parágrafo único do art. 146-A.",
  "enunciado": "O delito de intimidação sistemática possui natureza subsidiária, não admite tentativa e submete-se a ação penal pública incondicionada, sendo a modalidade simples punida exclusivamente com multa e a forma qualificada virtual com reclusão e multa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 146-A do Código Penal traz subsidiariedade expressa, pois só se aplica se a conduta não constituir crime mais grave. Por exigir atos repetitivos e constantes, tem característica de crime habitual e não admite tentativa, sendo a ação penal pública incondicionada. Na forma simples do caput, a pena é apenas de multa, enquanto na forma qualificada virtual do parágrafo único a pena é de reclusão de dois a quatro anos e multa.",
  "pegadinha": "Desconfiar do termo exclusivamente ao ver pena só de multa no caput ou achar que o delito depende de representação da vítima.",
  "conhecimento": "A intimidação sistemática do art. 146-A é crime habitual, subsidiário e de ação pública incondicionada, com multa no caput e reclusão e multa no parágrafo único.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-04",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Violação de domicílio",
  "subassunto": "Sujeito ativo e conceito penal de casa no art. 150",
  "dificuldade": 5,
  "raciocinio": "Conferir quem pode ser sujeito ativo e quais locais integram ou ficam fora do conceito penal de casa nos §§ 4º e 5º do art. 150.",
  "enunciado": "O proprietário de imóvel locado pode figurar como sujeito ativo do crime de violação de domicílio, delito de mera conduta cujo conceito de casa abrange a boleia de caminhão usada como moradia, mas exclui a hospedaria enquanto aberta, ressalvado o aposento ocupado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A violação de domicílio do art. 150 do Código Penal é crime comum e de mera conduta, podendo ser praticada até pelo proprietário quando o imóvel está alugado, pois a lei protege o morador. O conceito de casa inclui a boleia de caminhão utilizada como moradia pelo motorista. Além disso, conforme o art. 150, § 5º, I, combinado com o § 4º, II, a hospedaria enquanto aberta não é considerada casa, mas o aposento ocupado dentro dela é protegido.",
  "pegadinha": "Achar que o dono do imóvel não pode cometer violação de domicílio ou que a boleia de caminhão fica fora do conceito penal de casa.",
  "conhecimento": "No art. 150 do Código Penal, protege-se o morador contra qualquer invasor, inclusive o locador, abrangendo a boleia de caminhão habitada e o quarto ocupado de hospedaria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-05",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Perseguição",
  "subassunto": "Majorante contra mulher e ação penal no art. 147-A",
  "dificuldade": 5,
  "raciocinio": "Distinguir a regra de ação penal da perseguição no art. 147-A, § 3º, da exceção criada para o crime de ameaça.",
  "enunciado": "Praticado reiteradamente contra mulher por razões da condição de sexo feminino, o crime de perseguição tem sua pena aumentada de metade, afasta o procedimento dos juizados especiais criminais e passa a proceder-se mediante ação penal pública incondicionada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 147-A, § 1º, II, do Código Penal, a perseguição contra mulher por razões da condição de sexo feminino realmente aumenta a pena de metade e afasta o rito dos juizados especiais criminais. Porém, ao contrário do crime de ameaça, a lei não criou exceção quanto à ação penal. Pelo § 3º do art. 147-A, a perseguição procede-se mediante representação em todos os casos, inclusive quando a vítima é mulher nessa condição.",
  "pegadinha": "Importar para o crime de perseguição a exceção de ação penal pública incondicionada prevista apenas no art. 147, § 2º, para a ameaça.",
  "conhecimento": "O crime de perseguição do art. 147-A é de ação penal pública condicionada à representação em todas as hipóteses, sem exceção.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-06",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Violência psicológica contra a mulher",
  "subassunto": "Classificação, âmbito de incidência, sujeitos e ação penal do art. 147-B",
  "dificuldade": 5,
  "raciocinio": "Verificar se o art. 147-B limita-se ao ambiente doméstico, quem pode praticá-lo e qual a sua classificação e ação penal.",
  "enunciado": "O crime de violência psicológica contra a mulher, de natureza material e subsidiária, alcança condutas praticadas fora do âmbito doméstico e familiar, admite qualquer pessoa como sujeito ativo e processa-se mediante ação penal pública incondicionada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 147-B do Código Penal descreve crime material, pois exige efetiva comprovação de dano emocional à vítima, e subsidiário, já que só incide se o fato não configurar crime mais grave. Embora a vítima tenha de ser mulher, qualquer pessoa pode ser o autor do delito, que abrange também violências ocorridas fora do ambiente doméstico ou familiar, como no âmbito comunitário ou estatal. A ação penal é pública incondicionada.",
  "pegadinha": "Restringir o art. 147-B ao contexto da Lei Maria da Penha ou supor que apenas homens podem praticá-lo.",
  "conhecimento": "A violência psicológica do art. 147-B é crime material, subsidiário, comum quanto ao autor, de ação pública incondicionada e aplicável mesmo fora do lar.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-07",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Tráfico de pessoas",
  "subassunto": "Competência, minorante do art. 149-A, § 2º, e acordo de não persecução penal",
  "dificuldade": 5,
  "raciocinio": "Checar a regra de competência, os requisitos cumulativos do § 2º do art. 149-A e o cabimento de acordo de não persecução penal na forma privilegiada.",
  "enunciado": "No tráfico de pessoas, cuja competência de julgamento pertence em regra à Justiça Estadual, a causa de diminuição de pena de um a dois terços exige que o agente seja primário e não integre organização criminosa, sendo vedado o acordo de não persecução penal mesmo nessa forma privilegiada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A competência para julgar o tráfico de pessoas do art. 149-A do Código Penal é, em regra, da Justiça Estadual, passando à Justiça Federal quando há transposição de fronteiras. Também está correto que a redução de pena de um a dois terços do § 2º exige agente primário que não integre organização criminosa. O erro está na parte final, pois justamente nessa forma privilegiada é cabível o acordo de não persecução penal do art. 28-A do CPP, desde que o crime não envolva violência ou grave ameaça.",
  "pegadinha": "Estender a vedação prática do acordo de não persecução penal da forma simples (pena mínima de quatro anos) para a modalidade privilegiada.",
  "conhecimento": "No tráfico de pessoas privilegiado do art. 149-A, § 2º, admite-se acordo de não persecução penal quando não houver violência ou grave ameaça.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-08",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Redução a condição análoga à de escravo",
  "subassunto": "Figura equiparada do art. 149, § 1º, II, permanência e consumação",
  "dificuldade": 5,
  "raciocinio": "Verificar a equiparação legal pela retenção de documentos com fim específico e se a consumação exige prova de sofrimento da vítima.",
  "enunciado": "Incorre nas mesmas penas da redução a condição análoga à de escravo quem se apodera de documentos pessoais do trabalhador com o fim específico de retê-lo no local de trabalho, crime permanente cuja consumação prescinde de efetivo sofrimento da vítima.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 149, § 1º, II, do Código Penal, aplica-se a mesma pena do caput a quem se apodera de documentos ou objetos pessoais do trabalhador com o objetivo específico de retê-lo no local de trabalho. Trata-se de crime permanente, permitindo prisão em flagrante enquanto durar a situação. Para a consumação, basta a efetiva subjugação mediante uma das condutas descritas na lei, não sendo necessário comprovar efetivo sofrimento da vítima.",
  "pegadinha": "Supor que a retenção de documentos sem violência física não se equipara ao caput ou exigir demonstração de sofrimento efetivo do trabalhador.",
  "conhecimento": "O apoderamento de documentos com o fim de reter o trabalhador equipara-se ao caput do art. 149, sendo delito permanente que dispensa sofrimento efetivo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-09",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Correspondência comercial",
  "subassunto": "Sujeitos, tentativa, ação penal e Lei nº 9.099/1995 no art. 152",
  "dificuldade": 5,
  "raciocinio": "Conferir os sujeitos ativo e passivo, a admissibilidade de tentativa, a ação penal e a pena máxima do art. 152 do Código Penal.",
  "enunciado": "O crime de correspondência comercial tem como sujeito passivo o estabelecimento comercial ou industrial, exige como sujeito ativo sócio ou empregado, admite tentativa e procede-se somente mediante representação, sujeitando-se aos institutos da Lei nº 9.099/1995.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 152 do Código Penal tipifica crime próprio, que só pode ser praticado por sócio ou empregado que abusa dessa condição, tendo como vítima o estabelecimento comercial ou industrial. A conduta admite tentativa e, conforme o parágrafo único, a ação penal é pública condicionada à representação. Como a pena é de detenção de três meses a dois anos, trata-se de infração de menor potencial ofensivo sujeita aos benefícios da Lei nº 9.099/1995.",
  "pegadinha": "Desconfiar do termo somente ou duvidar que o crime comporte tentativa e os benefícios dos juizados especiais criminais.",
  "conhecimento": "A violação de correspondência comercial do art. 152 é crime próprio de sócio ou empregado, de ação condicionada à representação e de menor potencial ofensivo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-10",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Violação de correspondência",
  "subassunto": "Vigência do art. 151, § 1º, II, e ação penal na forma qualificada do § 3º",
  "dificuldade": 5,
  "raciocinio": "Checar se a Lei nº 9.296/1996 revogou o art. 151, § 1º, II, e qual é a ação penal na forma qualificada do art. 151, § 3º.",
  "enunciado": "A conduta de divulgar indevidamente conversação telefônica entre terceiros, não revogada pela lei de interceptações telefônicas, submete-se à ação penal pública condicionada à representação, inclusive quando praticada com abuso de função em serviço telefônico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A divulgação indevida de conversação telefônica entre terceiros, prevista no art. 151, § 1º, II, do Código Penal, realmente não foi revogada pela Lei nº 9.296/1996, pois tutelam condutas distintas. Em regra, esse crime depende de representação da vítima. Entretanto, o § 4º do art. 151 excepciona expressamente a forma qualificada do § 3º, de modo que, havendo abuso de função em serviço postal, telegráfico, radioelétrico ou telefônico, a ação penal é pública incondicionada.",
  "pegadinha": "Ignorar a ressalva expressa do art. 151, § 4º, que torna pública incondicionada a ação penal quando há abuso de função do § 3º.",
  "conhecimento": "No art. 151 do Código Penal, a ação penal é condicionada à representação como regra, mas torna-se pública incondicionada na forma qualificada pelo abuso de função.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-11",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Divulgação de segredo",
  "subassunto": "Qualificadora do art. 153, § 1º-A, ação penal e dispensa de potencialidade lesiva",
  "dificuldade": 5,
  "raciocinio": "Confrontar os requisitos do caput e do § 1º-A do art. 153 quanto à potencialidade de causar dano e à ação penal do § 2º.",
  "enunciado": "Na modalidade qualificada de divulgação de segredo relativa a informações sigilosas ou reservadas, contidas ou não em bancos de dados da Administração Pública, a ação penal é incondicionada se resultar prejuízo ao poder público, exigindo o tipo a potencialidade de causar dano a outrem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Pelo art. 153, § 1º-A, do Código Penal, pune-se de forma qualificada a divulgação sem justa causa de informações sigilosas ou reservadas, estejam ou não em sistemas ou bancos de dados da Administração Pública, sendo a ação penal incondicionada se resultar prejuízo ao ente estatal, nos termos do § 2º. O erro está na exigência final, pois a potencialidade de produzir dano a outrem só é elemento do caput. Na qualificadora do § 1º-A, basta a mera revelação indevida.",
  "pegadinha": "Transpor para a qualificadora do § 1º-A a exigência de potencialidade de causar dano que existe apenas no caput do art. 153.",
  "conhecimento": "A qualificadora do art. 153, § 1º-A, dispensa a potencialidade de dano a outrem e tem ação penal incondicionada quando resulta prejuízo à Administração Pública.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-05-12",
  "materia": "penal",
  "aula": "penal-06",
  "topico": "Violação do segredo profissional",
  "subassunto": "Ação penal, consumação formal e tentativa no art. 154",
  "dificuldade": 5,
  "raciocinio": "Verificar a ação penal do parágrafo único, a natureza formal do art. 154 e o cabimento restrito da tentativa.",
  "enunciado": "O crime de violação do segredo profissional, processado somente mediante representação, tem natureza formal, prescinde da ocorrência de prejuízo efetivo para sua consumação e admite tentativa apenas quando praticado na forma escrita.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 154 do Código Penal, a violação do segredo profissional consuma-se com a simples revelação sem justa causa de segredo potencialmente danoso, independentemente de ocorrer prejuízo real, caracterizando crime formal. A tentativa somente é admitida na forma escrita, pois na forma oral a conduta não se fraciona. Conforme o parágrafo único do art. 154, a ação penal procede-se exclusivamente mediante representação.",
  "pegadinha": "Marcar errado por reflexo diante das palavras somente e apenas ou supor que o crime exige prejuízo concreto para se consumar.",
  "conhecimento": "A violação do segredo profissional do art. 154 é crime formal, de ação pública condicionada à representação, admitindo tentativa apenas na modalidade escrita.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-01",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto",
  "subassunto": "Furto noturno e furto qualificado",
  "dificuldade": 5,
  "raciocinio": "Verificar se o furto é qualificado (arrombamento), pois o STJ restringe a causa de aumento do repouso noturno apenas ao furto simples.",
  "enunciado": "Durante a madrugada, um agente arromba o portão de uma oficina vazia e subtrai ferramentas de seu interior; nessa situação, embora o local esteja desabitado e tenha natureza comercial, incide sobre o furto qualificado a causa de aumento do repouso noturno.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A causa de aumento de pena do repouso noturno (art. 155, § 1º, do CP) realmente se aplica a estabelecimentos comerciais e dispensa que o imóvel esteja habitado ou que haja pessoas dormindo no local. Contudo, conforme jurisprudência firmada pelo STJ, essa majorante incide somente no furto simples, não podendo ser aplicada ao furto qualificado. Como o agente arrombou o portão (rompimento de obstáculo, art. 155, § 4º, I), o furto já é qualificado e fica afastado o aumento do repouso noturno.",
  "pegadinha": "Misturar duas regras verdadeiras sobre o repouso noturno (local desabitado e estabelecimento comercial) para esconder a aplicação indevida da majorante ao furto qualificado.",
  "conhecimento": "A causa de aumento do repouso noturno (art. 155, § 1º, do CP) aplica-se a imóveis desabitados e comerciais, mas não incide no furto qualificado (STJ).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-02",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto",
  "subassunto": "Qualificadoras da escalada e da chave falsa",
  "dificuldade": 5,
  "raciocinio": "Checar os contornos técnicos de escalada (via anormal inclusive subterrânea e perícia excepcionalmente dispensável) e de chave falsa (exclui a chave verdadeira furtada).",
  "enunciado": "No furto qualificado, a escalada abrange o ingresso por via subterrânea anormal e, em caráter excepcional, prescinde de perícia quando elementos dos autos a comprovam de forma inconteste, ao passo que o uso da chave verdadeira subtraída da vítima não configura chave falsa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A qualificadora da escalada (art. 155, § 4º, II, do CP) significa o acesso ou a saída por via anormal, o que inclui tanto subir obstáculos quanto cavar um túnel subterrâneo. Segundo o STJ, embora a perícia seja a regra, ela pode ser dispensada excepcionalmente quando outras provas dos autos demonstrarem a escalada sem dúvida. Já a qualificadora da chave falsa (art. 155, § 4º, III) abrange cópia não autorizada ou objeto modificado, mas não incide se o autor empregar a própria chave verdadeira subtraída da vítima.",
  "pegadinha": "Associar escalada apenas ao ato de subir, exigir perícia de modo absoluto ou achar que a chave verdadeira furtada vale como chave falsa.",
  "conhecimento": "A escalada inclui acesso subterrâneo anormal e admite dispensa excepcional de perícia (STJ); a chave verdadeira furtada não caracteriza chave falsa.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-03",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto",
  "subassunto": "Furto com emprego de explosivo versus furto de explosivo",
  "dificuldade": 5,
  "raciocinio": "Separar o furto cometido com emprego de explosivo (§ 4º-A, hediondo) do furto de substâncias explosivas (§ 7º, não hediondo).",
  "enunciado": "O furto praticado com emprego de explosivo que cause perigo comum absorve o crime de explosão e possui natureza hedionda, característica igualmente atribuída pela lei ao furto de substâncias explosivas ou de acessórios destinados à sua montagem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O furto qualificado pelo emprego de explosivo ou artefato análogo que cause perigo comum (art. 155, § 4º-A, do CP) de fato absorve o crime de explosão e consta expressamente como crime hediondo no art. 1º, IX, da Lei nº 8.072/1990. Entretanto, o furto que recai sobre substâncias explosivas ou acessórios que possibilitem sua fabricação, montagem ou emprego (art. 155, § 7º, do CP) não foi incluído no rol dos crimes hediondos. Assim, apenas a primeira hipótese tem natureza hedionda.",
  "pegadinha": "Estender a hediondez do furto com uso de explosivo (§ 4º-A) para o furto de substâncias explosivas (§ 7º), aproveitando que ambos têm a mesma faixa de pena.",
  "conhecimento": "Apenas o furto com emprego de explosivo (art. 155, § 4º-A, do CP) é crime hediondo (art. 1º, IX, da Lei nº 8.072/1990); o furto de explosivos (§ 7º) não é hediondo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-04",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto",
  "subassunto": "Organização criminosa ultraviolenta e vedação de fiança pelo delegado",
  "dificuldade": 5,
  "raciocinio": "Conferir o número mínimo de integrantes da organização criminosa ultraviolenta (três) e o impacto da elevação da pena máxima do furto simples na fiança policial.",
  "enunciado": "Qualifica-se o furto praticado por integrante de organização criminosa ultraviolenta — definida como agrupamento de três ou mais pessoas — no contexto de atuação do grupo, sendo vedada ao delegado de polícia a concessão de fiança no flagrante de furto simples.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 155, § 9º, do CP (incluído pela Lei nº 15.358/2026) qualifica o furto praticado por integrante de organização criminosa ultraviolenta, grupo paramilitar ou milícia privada, com pena de reclusão de quatro a dez anos e multa. Diferentemente da organização criminosa comum (quatro ou mais pessoas), a organização criminosa ultraviolenta exige agrupamento de três ou mais pessoas. Além disso, como a pena máxima do furto simples (art. 155, caput, do CP) foi elevada acima de quatro anos pela reforma de 2026, o delegado não pode mais conceder fiança (art. 322 do CPP), cabendo a decisão apenas ao juiz.",
  "pegadinha": "Confundir o mínimo de três pessoas da organização criminosa ultraviolenta com o mínimo de quatro da organização criminosa comum, ou lembrar da regra antiga que permitia fiança policial no furto simples.",
  "conhecimento": "A organização criminosa ultraviolenta exige três ou mais pessoas e qualifica o furto (art. 155, § 9º, do CP); com pena máxima superior a quatro anos, o delegado não arbitra fiança no furto simples (art. 322 do CPP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-05",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto e roubo",
  "subassunto": "Bens de serviços essenciais e dispositivos eletrônicos",
  "dificuldade": 5,
  "raciocinio": "Distinguir qualificadora de causa de aumento de pena ao comparar furto e roubo nas hipóteses de serviços essenciais e telefone celular.",
  "enunciado": "A subtração de bem que comprometa o funcionamento de estabelecimento privado prestador de serviço público essencial qualifica tanto o furto quanto o roubo, assim como a subtração de telefone celular constitui qualificadora em ambos os delitos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A subtração contra bens que comprometam o funcionamento de órgãos públicos ou de estabelecimentos públicos ou privados prestadores de serviços públicos essenciais realmente qualifica tanto o furto (art. 155, § 4º, V, do CP) quanto o roubo (art. 157, § 1º-A, do CP). Contudo, no caso de dispositivos eletrônicos como telefones celulares e computadores, a reforma de 2026 deu tratamento distinto aos dois crimes: no furto, a circunstância é qualificadora (altera as penas mínima e máxima); no roubo, é causa de aumento de pena (majorante aplicada sobre a pena-base).",
  "pegadinha": "Aproveitar a simetria real das qualificadoras de serviços essenciais no furto e no roubo para atribuir erroneamente a mesma natureza de qualificadora ao roubo de celular.",
  "conhecimento": "O ataque a bens de serviços públicos essenciais qualifica o furto e o roubo; já a subtração de celular qualifica o furto, mas no roubo atua como causa de aumento de pena (majorante).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-06",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Furto",
  "subassunto": "Objeto do furto, abigeato e furto de animal doméstico",
  "dificuldade": 5,
  "raciocinio": "Verificar que animal doméstico e semovente de produção (ainda que abatido) qualificam o furto, e que cadáver com valor econômico foge do art. 211 e configura furto.",
  "enunciado": "A subtração de animal doméstico de estimação e a de semovente domesticável de produção, ainda que abatido no local, configuram furto qualificado, enquanto a subtração de cadáver dotado de valor econômico pertencente a instituição de ensino tipifica furto, e não subtração de cadáver.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 155, § 6º, do CP qualifica o furto de semovente domesticável de produção (abigeato), mesmo que o animal seja abatido ou dividido em partes no local, e, com a reforma de 2026, passou a qualificar também o furto de animal doméstico de estimação. Quanto ao ser humano morto, a regra é o crime específico de subtração de cadáver (art. 211 do CP), mas há exceção quando o cadáver possui valor econômico, como ocorre em instituições de ensino, hipótese em que a subtração configura furto.",
  "pegadinha": "Achar que pet de estimação ainda configura furto simples ou acreditar que a subtração de qualquer cadáver sempre se enquadra no art. 211 do CP.",
  "conhecimento": "Furto de animal doméstico ou de semovente de produção (ainda que abatido) é furto qualificado (art. 155, § 6º, do CP); cadáver com valor econômico pode ser objeto material de furto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-07",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Roubo",
  "subassunto": "Roubo impróprio e violência imprópria",
  "dificuldade": 5,
  "raciocinio": "Conferir se o art. 157, § 1º (roubo impróprio) prevê a violência imprópria (redução à impossibilidade de resistência por sedativo), ou se ela existe apenas no roubo próprio.",
  "enunciado": "Se, logo após subtrair mercadorias de um depósito sem ser notado, o agente ministra substância sedativa na água do vigia que se aproximava, reduzindo-o à impossibilidade de resistência para assegurar a detenção dos bens, configura-se o crime de roubo impróprio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No roubo próprio (art. 157, caput, do CP), a lei prevê três meios de execução: violência, grave ameaça ou redução da vítima à impossibilidade de resistência (violência imprópria, como o uso de sonífero). Já no roubo impróprio (art. 157, § 1º, do CP), praticado logo depois da subtração para assegurar a impunidade ou a detenção da coisa, o legislador previu somente violência contra pessoa ou grave ameaça, deixando de fora a impossibilidade de resistência. Por isso, o emprego de sedativo após a subtração não configura roubo impróprio, mas furto.",
  "pegadinha": "Transferir para o roubo impróprio (§ 1º) a modalidade de violência imprópria (redução à impossibilidade de resistência) que só existe no roubo próprio (caput).",
  "conhecimento": "O roubo impróprio (art. 157, § 1º, do CP) não admite violência imprópria (como sedativo ou sonífero), exigindo violência física ou grave ameaça após a subtração.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-08",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Roubo",
  "subassunto": "Majorante do emprego de arma de fogo e hediondez",
  "dificuldade": 5,
  "raciocinio": "Conferir três regras sobre arma de fogo no roubo: hediondez em qualquer modalidade, pena em dobro no uso restrito ou proibido e dispensa de perícia pelo STJ.",
  "enunciado": "O roubo com emprego de arma de fogo é crime hediondo quer seja o armamento de uso permitido, restrito ou proibido; nos dois últimos casos, aplica-se em dobro a pena do tipo simples, e, segundo o STJ, a majorante do emprego de arma de fogo prescinde de perícia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Nos termos do art. 1º, II, “b”, da Lei nº 8.072/1990, o roubo circunstanciado pelo emprego de arma de fogo é crime hediondo tanto para arma de uso permitido quanto para arma de uso restrito ou proibido. Quando a violência ou grave ameaça é exercida com arma de fogo de uso restrito ou proibido, o art. 157, § 2º-B, do CP determina a aplicação em dobro da pena prevista no caput. Além disso, o STJ entende que a incidência da majorante do emprego de arma de fogo não exige exame pericial no armamento.",
  "pegadinha": "Achar que apenas a arma de uso restrito ou proibido torna o roubo hediondo, ou exigir apreensão e perícia técnica obrigatória para majorar a pena.",
  "conhecimento": "Roubo com arma de fogo (permitida, restrita ou proibida) é hediondo; se de uso restrito ou proibido, a pena do caput dobra (art. 157, § 2º-B, do CP), e o STJ dispensa perícia para a majorante.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-09",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Extorsão",
  "subassunto": "Consumação da extorsão e distinção em relação ao roubo",
  "dificuldade": 5,
  "raciocinio": "Lembrar que, embora a colaboração da vítima diferencie a extorsão do roubo, a extorsão é crime formal e independe da obtenção da vantagem (Súmula 96 do STJ).",
  "enunciado": "No crime de extorsão, diferentemente do roubo, a participação da vítima é indispensável para o alcance da vantagem econômica indevida, razão pela qual a consumação somente ocorre quando o agente efetivamente obtém o proveito patrimonial exigido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na extorsão (art. 158 do CP), a diferença em relação ao roubo está no fato de o agente constranger a vítima, tornando o comportamento dela indispensável para a obtenção do benefício econômico. Todavia, a extorsão é crime formal e, nos termos da Súmula 96 do STJ, consuma-se independentemente da obtenção da vantagem indevida. O efetivo recebimento do valor representa mero exaurimento do delito.",
  "pegadinha": "Usar a premissa correta de que a colaboração da vítima é indispensável para induzir à conclusão falsa de que a consumação depende do recebimento da vantagem.",
  "conhecimento": "Na extorsão (art. 158 do CP), a conduta da vítima é indispensável, mas a consumação independe da obtenção da vantagem indevida (Súmula 96 do STJ).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-10",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Estelionato",
  "subassunto": "Cheque sem fundos e competência territorial",
  "dificuldade": 5,
  "raciocinio": "Conferir a regra de competência do art. 70, § 4º, do CPP (domicílio da vítima) e o efeito do pagamento posterior à denúncia previsto na Súmula 554 do STF.",
  "enunciado": "No estelionato praticado mediante emissão de cheque sem suficiente provisão de fundos, a competência territorial define-se pelo local do domicílio da vítima, e o pagamento integral do título após o recebimento da denúncia obsta ao prosseguimento da ação penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Conforme o art. 70, § 4º, do CPP, nos crimes de estelionato (art. 171 do CP) praticados mediante emissão de cheques sem suficiente provisão de fundos, pagamento frustrado, depósito ou transferência de valores, a competência é de fato definida pelo domicílio da vítima. Porém, a segunda parte viola a Súmula 554 do STF, segundo a qual o pagamento de cheque emitido sem provisão de fundos, quando feito após o recebimento da denúncia, não impede o prosseguimento da ação penal.",
  "pegadinha": "Acertar a regra processual do domicílio da vítima e inverter o enunciado da Súmula 554 do STF sobre o pagamento depois de recebida a denúncia.",
  "conhecimento": "No estelionato com cheque sem fundos, a competência é do domicílio da vítima (art. 70, § 4º, do CPP), e o pagamento após o recebimento da denúncia não obsta à ação penal (Súmula 554 do STF).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-11",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Receptação",
  "subassunto": "Receptação qualificada, modalidade permanente e pena em dobro",
  "dificuldade": 5,
  "raciocinio": "Checar os quatro pontos: comércio clandestino residencial equiparado (§ 2º), elemento subjetivo “deve saber” (§ 1º), pena em dobro para dados (§ 7º) e flagrante na modalidade permanente “ocultar”.",
  "enunciado": "Comete receptação qualificada o agente que, em comércio clandestino mantido na própria residência, oculta equipamentos de transferência de dados que deve saber serem produto de crime, aplicando-se a pena em dobro e cabendo prisão em flagrante enquanto durar a ocultação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A receptação qualificada (art. 180, § 1º, do CP) alcança quem oculta, em atividade comercial ou industrial, coisa que deve saber ser produto de crime, e o § 2º equipara à atividade comercial qualquer comércio irregular ou clandestino, inclusive o exercido em residência. Pelo art. 180, § 7º, do CP (incluído pela Lei nº 15.181/2025), a pena do caput ou do § 1º aplica-se em dobro quando a receptação envolve fios, cabos ou equipamentos de energia, telefonia ou transferência de dados. Por fim, a conduta de ocultar caracteriza crime permanente, permitindo a prisão em flagrante enquanto perdurar a ocultação.",
  "pegadinha": "Duvidar que comércio clandestino em residência qualifique a receptação ou achar que a pena em dobro do § 7º só vale para a receptação simples.",
  "conhecimento": "O comércio clandestino residencial configura receptação qualificada (art. 180, §§ 1º e 2º), tem pena em dobro para equipamentos de dados (§ 7º) e, na forma “ocultar”, é crime permanente que admite flagrante.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-06-12",
  "materia": "penal",
  "aula": "penal-07",
  "topico": "Imunidades patrimoniais",
  "subassunto": "Imunidade relativa e causas de afastamento",
  "dificuldade": 5,
  "raciocinio": "Verificar a imunidade relativa do art. 182, III (tio/sobrinho com coabitação exige representação) combinada às exceções do art. 183, I e III (violência/ameaça e vítima com 60 anos ou mais).",
  "enunciado": "O furto simples cometido em prejuízo de tio com quem o agente coabita, desde que a vítima tenha menos de sessenta anos de idade, somente se procede mediante representação, ficando afastada qualquer imunidade patrimonial se houver emprego de violência ou grave ameaça à pessoa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 182, III, do CP, há imunidade patrimonial relativa — exigindo representação da vítima para a ação penal — quando o crime contra o patrimônio é praticado em prejuízo de tio ou sobrinho com quem o agente coabita. Entretanto, o art. 183, I e III, do CP afasta tanto a imunidade absoluta quanto a relativa se o crime envolve emprego de grave ameaça ou violência à pessoa (como roubo e extorsão) ou se a vítima tem idade igual ou superior a sessenta anos. Logo, no furto simples contra tio coabitante menor de sessenta anos, a representação é mesmo indispensável.",
  "pegadinha": "Achar que o termo “somente” ou “qualquer” torna a frase incorreta, ou confundir a imunidade relativa de tio coabitante com a isenção total de pena do art. 181.",
  "conhecimento": "Crime patrimonial sem violência contra tio coabitante com menos de 60 anos depende de representação (art. 182, III, c/c art. 183, I e III, do CP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-01",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Estupro",
  "subassunto": "Continuidade normativo-típica, crime único e forma qualificada pela idade",
  "dificuldade": 5,
  "raciocinio": "Verificar se conjunção carnal e outro ato libidinoso no mesmo contexto fático formam crime único ou concurso material após a Lei nº 12.015/2009.",
  "enunciado": "Caso um agente, mediante grave ameaça, constranja uma adolescente de dezesseis anos a praticar conjunção carnal e sexo oral no mesmo contexto fático, responderá por dois delitos de estupro qualificado em concurso material.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A idade da vítima entre catorze e dezoito anos realmente qualifica o estupro conforme o art. 213, § 1º, do Código Penal. Porém, com a Lei nº 12.015/2009, o antigo atentado violento ao pudor foi reunido no tipo de estupro por continuidade normativo-típica. Assim, quando o agressor pratica conjunção carnal e outro ato libidinoso contra a mesma vítima no mesmo contexto fático, responde por crime único de estupro, e não por dois crimes em concurso material.",
  "pegadinha": "Misturar a qualificação etária verdadeira com o regime antigo anterior a 2009, levando a marcar concurso material em vez de crime único.",
  "conhecimento": "Pela continuidade normativo-típica da Lei nº 12.015/2009, conjunção carnal e outro ato libidinoso no mesmo contexto contra a mesma vítima configuram crime único do art. 213 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-02",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Estupro",
  "subassunto": "Omissão dolosa do ascendente e vedação à majorante do art. 226, II",
  "dificuldade": 5,
  "raciocinio": "Checar se o ascendente garantidor que se omite dolosamente responde pelo crime sexual com ou sem o aumento de metade do art. 226, II.",
  "enunciado": "O ascendente responsável pela vítima que se omite dolosamente em impedir crime sexual praticado por terceiro contra ela responde pelo mesmo delito do abusador, sendo vedada, contudo, a incidência da causa de aumento de metade prevista no art. 226, II, do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Quem tem o dever legal de proteção sobre a vítima, como o pai ou a mãe, e se omite de propósito para não evitar o abuso responde pelo mesmo crime sexual praticado pelo terceiro. Contudo, a jurisprudência afasta o aumento de pena de metade do art. 226, II, do Código Penal nessa situação. Como a condição de ascendente já serviu para responsabilizar o garantidor pela omissão, aplicá-la novamente para elevar a pena geraria dupla punição pelo mesmo motivo.",
  "pegadinha": "Achar que o parentesco sempre ativa o aumento de metade do art. 226, II, mesmo quando o ascendente responde por omissão.",
  "conhecimento": "Na omissão dolosa do ascendente responsável em evitar crime sexual, ele responde pelo mesmo delito sem a majorante do art. 226, II, do CP, para evitar dupla punição.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-03",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Disposições gerais",
  "subassunto": "Causas de aumento: estupro corretivo, vítima idosa ou com deficiência e gravidez",
  "dificuldade": 5,
  "raciocinio": "Comparar as frações exatas de aumento do art. 226, IV, “b”, e do art. 234-A, III e IV, do Código Penal.",
  "enunciado": "Nos crimes contra a dignidade sexual, o aumento de pena aplicável ao estupro corretivo e à hipótese de vítima idosa ou pessoa com deficiência é de um terço a dois terços, mesma fração prevista quando do delito resulta gravidez.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O estupro corretivo, praticado para controlar o comportamento social ou sexual da vítima, aumenta a pena de um terço a dois terços (art. 226, IV, “b”, do Código Penal), mesma fração aplicada quando a vítima é idosa ou pessoa com deficiência ou há transmissão de doença sexualmente transmissível (art. 234-A, IV). O erro está no final: quando o crime resulta em gravidez, o aumento é mais alto, variando de metade a dois terços, nos termos do art. 234-A, III, do Código Penal.",
  "pegadinha": "Equiparar a fração da gravidez (metade a 2/3) à fração do estupro corretivo e da vítima idosa ou com deficiência (1/3 a 2/3).",
  "conhecimento": "No Código Penal, o aumento de pena é de 1/3 a 2/3 no estupro corretivo e no art. 234-A, IV, mas de metade a 2/3 quando resulta gravidez (art. 234-A, III).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-04",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Importunação sexual",
  "subassunto": "Continuidade normativo-típica (Lei nº 13.718/2018) e limite etário da vítima",
  "dificuldade": 5,
  "raciocinio": "Confirmar que a revogação do art. 61 da LCP gerou continuidade normativo-típica no art. 215-A e que menor de 14 anos atrai o art. 217-A.",
  "enunciado": "A revogação da contravenção de importunação ofensiva ao pudor pela Lei nº 13.718/2018 não gerou abolitio criminis, mas continuidade normativo-típica no delito de importunação sexual, sendo inadmissível, porém, enquadrar neste tipo ato libidinoso praticado contra menor de catorze anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Lei nº 13.718/2018 revogou o antigo art. 61 da Lei das Contravenções Penais, mas deslocou a conduta para o crime de importunação sexual (art. 215-A do Código Penal), o que caracteriza continuidade normativo-típica e não descriminalização. Além disso, o art. 215-A só se aplica a vítimas a partir de catorze anos. Qualquer ato libidinoso praticado contra menor de catorze anos, mesmo superficial ou um beijo lascivo, configura estupro de vulnerável (art. 217-A do Código Penal).",
  "pegadinha": "Confundir a revogação formal da contravenção penal com abolitio criminis ou admitir desclassificação para importunação sexual contra menor de 14 anos.",
  "conhecimento": "O art. 215-A do CP manteve a punição da antiga contravenção por continuidade normativo-típica e exige vítima com catorze anos ou mais.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-06",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Registro não autorizado da intimidade sexual",
  "subassunto": "Autorização dos participantes e incidência do ECA quando envolve adolescente",
  "dificuldade": 5,
  "raciocinio": "Separar a validade do consentimento para o ato sexual aos 16 anos da proibição penal de filmar adolescente em cena sexual.",
  "enunciado": "Se um adulto filmar, em local privado, relação sexual consentida que mantém com adolescente de dezesseis anos, mediante prévia autorização deste para o registro, a conduta será penalmente atípica tanto no Código Penal quanto no Estatuto da Criança e do Adolescente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 216-B do Código Penal, a autorização dos participantes afasta o crime de registro não autorizado da intimidade sexual entre adultos. Contudo, mesmo que o adolescente de dezesseis anos possa consentir na relação sexual sem configurar estupro de vulnerável, a filmagem de cena sexual envolvendo criança ou adolescente constitui crime previsto no art. 240 do Estatuto da Criança e do Adolescente, independentemente da autorização do menor.",
  "pegadinha": "Achar que, por ser válida a relação sexual consentida com adolescente de 16 anos, a autorização dele também tornaria lícita a filmagem.",
  "conhecimento": "A autorização afasta o art. 216-B do CP entre adultos, mas registrar cena sexual com criança ou adolescente configura crime do art. 240 do ECA.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-07",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Estupro de vulnerável",
  "subassunto": "Erro de tipo sobre a condição de vulnerabilidade da vítima",
  "dificuldade": 5,
  "raciocinio": "Distinguir a irrelevância do consentimento (Súmula 593 do STJ) do desconhecimento real da vulnerabilidade pelo agente.",
  "enunciado": "Se o agente desconhece a condição de vulnerabilidade da vítima, o emprego de fraude para praticar ato libidinoso desloca a tipificação para violação sexual mediante fraude, ao passo que a ausência de violência, grave ameaça ou fraude torna o fato atípico por erro de tipo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A presunção absoluta do art. 217-A do Código Penal torna irrelevante o consentimento de quem o agente sabe ser vulnerável, mas não elimina o erro de tipo quando o autor realmente desconhece a vulnerabilidade. Se o agente ignorava essa condição e usou violência ou grave ameaça, responde por estupro (art. 213); se usou fraude, responde por violação sexual mediante fraude (art. 215). Sem violência, grave ameaça ou fraude, o desconhecimento da vulnerabilidade afasta o dolo e torna o fato atípico.",
  "pegadinha": "Confundir a presunção absoluta de vulnerabilidade (Súmula 593 do STJ e art. 217-A, § 5º) com responsabilidade objetiva, negando os efeitos do erro de tipo.",
  "conhecimento": "Quando o agente desconhece a vulnerabilidade da vítima, responde pelo art. 213 se houver violência/grave ameaça, pelo art. 215 se houver fraude, ou o fato é atípico se não houver nenhum desses meios.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-08",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Divulgação de cena de estupro, sexo ou pornografia",
  "subassunto": "Excludente de ilicitude do art. 218-C, § 2º, e conduta do mero receptor",
  "dificuldade": 5,
  "raciocinio": "Conferir os requisitos exatos da excludente do art. 218-C, § 2º, e lembrar que apenas receber o arquivo sem repassar é atípico.",
  "enunciado": "Exclui-se o crime do art. 218-C do Código Penal na publicação jornalística ou acadêmica que impossibilite identificar a vítima, ressalvada prévia autorização desta se maior de dezoito anos, não respondendo pelo tipo quem apenas recebe a mídia sem compartilhá-la.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 218-C, § 2º, do Código Penal afasta o crime quando a divulgação ocorre em publicação jornalística, científica, cultural ou acadêmica que adote recurso para impedir a identificação da vítima, salvo se ela tiver mais de dezoito anos e autorizar previamente. Além disso, os verbos do caput punem quem oferece, transmite, publica ou divulga o material. Portanto, quem apenas recebe a foto ou o vídeo não pratica esse crime, respondendo somente se repassar o conteúdo.",
  "pegadinha": "Desconfiar da palavra “apenas” ou acreditar que o simples recebimento de vídeo íntimo já configura o crime do art. 218-C.",
  "conhecimento": "O art. 218-C, § 2º, do CP traz excludente para publicações jornalísticas, científicas, culturais ou acadêmicas sem identificação da vítima, e o mero recebimento sem repasse é atípico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-09",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Corrupção de menores",
  "subassunto": "Sujeito passivo menor de catorze anos e estrutura tripartite do art. 218",
  "dificuldade": 5,
  "raciocinio": "Conferir a idade exata exigida para a vítima no art. 218 do Código Penal (menor de 14 anos, e não menor de 18).",
  "enunciado": "O indivíduo que induz adolescente de quinze anos a satisfazer a lascívia de terceiro pratica o crime de corrupção sexual de menores previsto no art. 218 do Código Penal, figurando como mediador entre a vítima e o destinatário.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Embora o crime do art. 218 do Código Penal realmente envolva três figuras — o mediador, a vítima e o terceiro destinatário da lascívia —, o texto legal exige que a vítima seja menor de catorze anos. Se o adolescente já completou quinze anos, a conduta não se enquadra no art. 218 do Código Penal. Esse limite etário distingue o tipo de outros delitos que protegem menores de dezoito anos.",
  "pegadinha": "Trocar o limite etário de menor de 14 anos (art. 218) por adolescente de 15 anos, apoiando-se na descrição correta dos três personagens.",
  "conhecimento": "O crime de corrupção de menores do art. 218 do CP (lenocínio) exige vítima menor de 14 anos induzida a satisfazer a lascívia de terceiro.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-10",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Satisfação de lascívia mediante presença de criança ou adolescente",
  "subassunto": "Distinção entre menor espectador (art. 218-A) e conduta ativa (art. 217-A)",
  "dificuldade": 5,
  "raciocinio": "Verificar se o menor de 14 anos atua apenas como espectador (art. 218-A) ou pratica ato ativo para contemplação lasciva (art. 217-A).",
  "enunciado": "Se um adulto, por videochamada, masturba-se diante de menor de catorze anos que atua apenas como espectador, configura-se o delito do art. 218-A do Código Penal; todavia, se o menor se despe a pedido do agente para contemplação lasciva, o crime passa a ser o de estupro de vulnerável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No crime do art. 218-A do Código Penal, o menor de catorze anos participa apenas como espectador do ato libidinoso praticado pelo agente, inclusive à distância por câmera. Quando, porém, o menor assume papel ativo a pedido do abusador, como tirar a roupa para contemplação lasciva, configura-se o estupro de vulnerável (art. 217-A do Código Penal). Para os tribunais superiores, o contato físico é dispensável na configuração de ambos os delitos.",
  "pegadinha": "Achar que a ausência de contato físico pela internet impede o estupro de vulnerável ou que os dois casos têm a mesma tipificação.",
  "conhecimento": "No art. 218-A do CP o menor de 14 anos é apenas espectador, inclusive por vídeo; se tiver conduta ativa como despir-se, o crime é estupro de vulnerável (art. 217-A).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-11",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Favorecimento da prostituição ou exploração sexual de vulnerável",
  "subassunto": "Conduta equiparada do cliente e alcance do efeito obrigatório de cassação de licença",
  "dificuldade": 5,
  "raciocinio": "Verificar a qual inciso do § 2º do art. 218-B se aplica o efeito obrigatório de cassação da licença previsto no § 3º.",
  "enunciado": "Incorre nas penas do favorecimento da prostituição de vulnerável o cliente que mantém conjunção carnal com adolescente de dezesseis anos em exploração sexual, constituindo efeito obrigatório de sua condenação a cassação da licença do estabelecimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem pratica conjunção carnal ou outro ato libidinoso com adolescente entre catorze e dezoito anos em situação de prostituição ou exploração sexual realmente responde pelas mesmas penas do art. 218-B, conforme o § 2º, I, do Código Penal. Porém, o § 3º determina que a cassação da licença de localização e funcionamento do estabelecimento é efeito obrigatório da condenação apenas na hipótese do § 2º, II, isto é, quando o condenado é o proprietário, gerente ou responsável pelo local, e não o cliente.",
  "pegadinha": "Estender à condenação do cliente (art. 218-B, § 2º, I) o efeito obrigatório de cassação da licença, restrito ao responsável pelo local (§ 2º, II, e § 3º).",
  "conhecimento": "No art. 218-B do CP, tanto o cliente (§ 2º, I) quanto o gerente/proprietário (§ 2º, II) respondem nas mesmas penas, mas a cassação obrigatória da licença (§ 3º) decorre apenas da condenação do responsável pelo local.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-07-12",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Casa de prostituição",
  "subassunto": "Exploração sexual como elemento normativo do tipo (art. 229 do CP)",
  "dificuldade": 5,
  "raciocinio": "Lembrar a tese do STJ de que manter local para fins libidinosos sem exploração das pessoas não basta para o art. 229 do CP.",
  "enunciado": "Para o Superior Tribunal de Justiça, a exploração sexual constitui elemento normativo do crime de casa de prostituição, não bastando à configuração do delito a mera manutenção de estabelecimento destinado a fins libidinosos sem exploração das vítimas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Conforme entendimento do Superior Tribunal de Justiça sobre o art. 229 do Código Penal, a simples manutenção de um local voltado a encontros para fins libidinosos não configura o crime de casa de prostituição. É indispensável comprovar a ocorrência de exploração sexual, como quando há coação, cerceamento de liberdade ou apropriação de parte dos ganhos das pessoas que ali atuam. Sem esse elemento normativo, o fato não se ajusta ao tipo penal.",
  "pegadinha": "Guiar-se apenas pelo nome do crime (“casa de prostituição”) e supor que manter o estabelecimento já configura o delito independentemente de exploração.",
  "conhecimento": "Segundo o STJ, a exploração sexual é elemento normativo indispensável do crime de casa de prostituição (art. 229 do CP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-01",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crime de incêndio",
  "subassunto": "Majorantes e modalidade culposa (art. 250, §§ 1º e 2º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se a conduta é dolosa ou culposa antes de aplicar as causas de aumento do art. 250, § 1º, do CP.",
  "enunciado": "Se Carlos provocar, por negligência, incêndio em ônibus de transporte coletivo momentaneamente vazio, expondo a perigo efetivo o patrimônio alheio, incidirá a majorante de um terço prevista para o incêndio em veículo de transporte coletivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As causas de aumento de pena de um terço do art. 250, § 1º, do Código Penal aplicam-se somente ao incêndio doloso. Quando o fogo é provocado por negligência, o crime é incêndio culposo, previsto no art. 250, § 2º, sem incidência dessas majorantes. O fato de o veículo de transporte coletivo estar vazio não afastaria o aumento no crime doloso, mas a culpa impede sua aplicação.",
  "pegadinha": "Mistura a regra verdadeira de que o veículo vazio não afasta a majorante com o erro de aplicá-la ao incêndio culposo.",
  "conhecimento": "As causas de aumento de pena do art. 250, § 1º, do CP só incidem no incêndio doloso, nunca no culposo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-02",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Crime de explosão",
  "subassunto": "Forma vinculada e consumação pela simples colocação (art. 251 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar a diferença entre forma livre e forma vinculada e os três modos de consumação previstos no caput do art. 251 do CP.",
  "enunciado": "Diferentemente do crime de incêndio, de forma livre, o delito de explosão possui forma vinculada e consuma-se com a simples colocação de engenho de dinamite que exponha a perigo concreto patrimônio de outrem, ainda que não haja detonação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Enquanto o incêndio do art. 250 do Código Penal pode ser praticado por qualquer meio, o crime de explosão do art. 251 descreve modos específicos de execução, sendo por isso de forma vinculada. A lei prevê que o delito ocorre mediante explosão, arremesso ou simples colocação de engenho de dinamite ou substância de efeitos análogos. Assim, basta colocar o artefato criando risco real para pessoas ou patrimônio de terceiros, mesmo sem detonação.",
  "pegadinha": "Leva a crer que o crime chamado de explosão exigiria a efetiva detonação do artefato para se consumar.",
  "conhecimento": "O art. 251 do CP é delito de forma vinculada e se consuma com a explosão, o arremesso ou a simples colocação que gere perigo concreto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-03",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Perigo de inundação",
  "subassunto": "Crime obstáculo em prédio próprio e ausência de forma culposa (art. 255 do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar se o art. 255 do CP alcança imóvel do próprio agente e se prevê punição por culpa.",
  "enunciado": "Classificado como crime obstáculo de perigo concreto, o delito de perigo de inundação configura-se ainda que a destruição da obra de contenção ocorra em prédio próprio, mas não admite punição a título de culpa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 255 do Código Penal pune antecipadamente atos preparatórios da inundação, o que caracteriza um crime obstáculo que exige prova do risco concreto. O próprio texto legal afirma expressamente que a conduta pode ocorrer em prédio próprio ou alheio, desde que exponha terceiros a perigo. Diferentemente da inundação do art. 254, o perigo de inundação não possui modalidade culposa prevista em lei.",
  "pegadinha": "Parece estranho punir quem destrói uma obra no próprio imóvel e é comum confundir a ausência de culpa do art. 255 com o art. 254.",
  "conhecimento": "O perigo de inundação (art. 255 do CP) é crime obstáculo de perigo concreto, abrange prédio próprio e só é punível a título de dolo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-04",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Formas qualificadas de perigo comum",
  "subassunto": "Lesão corporal nos crimes dolosos e culposos (art. 258 do CP)",
  "dificuldade": 5,
  "raciocinio": "Comparar a exigência de lesão corporal grave no crime doloso com a previsão genérica de lesão corporal no crime culposo no art. 258 do CP.",
  "enunciado": "Nos crimes culposos de perigo comum, a superveniência de lesão corporal, ainda que leve, majora a pena de metade; já nos crimes dolosos desse capítulo, o aumento de metade incide sobre qualquer lesão corporal resultante de culpa, prescindindo da gravidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "De acordo com o art. 258 do Código Penal, quando o crime de perigo comum é culposo, qualquer lesão corporal resultante do fato aumenta a pena de metade. Contudo, se o crime de perigo comum for doloso, a lei exige expressamente que resulte lesão corporal de natureza grave para aplicar o aumento de metade. Logo, lesão leve não aciona essa majorante nos delitos dolosos de perigo comum.",
  "pegadinha": "Apresenta corretamente a regra da lesão leve no crime culposo e estende indevidamente a mesma dispensa de gravidade ao crime doloso.",
  "conhecimento": "No art. 258 do CP, o crime doloso só se qualifica por lesão corporal grave ou morte, enquanto o culposo se qualifica por qualquer lesão corporal ou morte.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-05",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Perigo de desastre ferroviário",
  "subassunto": "Conceito de estrada de ferro e modalidade culposa (art. 260, §§ 2º e 3º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar a extensão do conceito de estrada de ferro no § 3º e o requisito do desastre efetivo na culpa do § 2º do art. 260 do CP.",
  "enunciado": "O conceito legal de estrada de ferro abrange vias de comunicação em que circulem veículos de tração mecânica por meio de cabo aéreo, punindo-se a modalidade culposa ainda que a conduta gere apenas o perigo concreto de desastre, sem sua efetiva ocorrência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 260, § 3º, do Código Penal realmente equipara a estrada de ferro qualquer via de comunicação em que circulem veículos de tração mecânica em trilhos ou por meio de cabo aéreo. Porém, quanto à culpa, o art. 260, § 2º, determina que a pena só se aplica “ocorrendo desastre”. Sem o desastre efetivo, a conduta culposa não configura esse crime, pois se trata de delito culposo condicionado ao resultado.",
  "pegadinha": "Confirma o detalhe pouco lembrado do cabo aéreo e esconde o erro no fim, ignorando que a culpa exige o desastre efetivo.",
  "conhecimento": "No art. 260 do CP, estrada de ferro inclui transporte por cabo aéreo (§ 3º), mas a modalidade culposa só existe se ocorrer efetivamente o desastre (§ 2º).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-06",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Arremesso de projétil",
  "subassunto": "Perigo abstrato e forma preterdolosa com morte (art. 264 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se o art. 264 exige atingir o veículo e qual é a pena específica para o resultado morte no parágrafo único.",
  "enunciado": "Se Marcos arremessar pedra contra ônibus de transporte público em movimento, o delito de arremesso de projétil consuma-se ainda que o veículo não seja atingido; caso a conduta resulte em morte a título de culpa, aplica-se a pena do homicídio culposo aumentada de um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime de arremesso de projétil, previsto no art. 264 do Código Penal, é de perigo abstrato e se consuma com o lançamento de objeto sólido idôneo contra veículo de transporte público em movimento, sem necessidade de acertá-lo. Pelo parágrafo único do mesmo artigo, se resultar morte sem intenção de matar, aplica-se a pena do homicídio culposo do art. 121, § 3º, aumentada de um terço. A regra de dobrar a pena do art. 258 não alcança o art. 264, pois o art. 263 a restringe aos arts. 260 a 262.",
  "pegadinha": "Faz duvidar da consumação sem impacto no ônibus e sugere a dúvida sobre dobrar a pena pelo art. 258 em vez de aplicar o parágrafo único do art. 264.",
  "conhecimento": "O art. 264 do CP é crime de perigo abstrato que independe de atingir o veículo e traz regra própria no parágrafo único para lesão corporal e morte.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-07",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Atentado contra serviço de utilidade pública",
  "subassunto": "Perigo abstrato e divulgação de blitz policial (art. 265 do CP)",
  "dificuldade": 5,
  "raciocinio": "Avaliar se a blitz policial se enquadra no conceito de serviço de utilidade pública exigido pelo art. 265 do CP.",
  "enunciado": "Por ser crime de perigo abstrato que prescinde da efetiva interrupção do serviço, o atentado contra a segurança de serviço de utilidade pública tipifica a conduta do particular que divulga, em aplicativo de mensagens, a localização de blitz policial de trânsito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 265 do Código Penal realmente é crime de perigo abstrato e não exige a paralisação efetiva do serviço de água, luz, força, calor ou outro de utilidade pública. Entretanto, avisar terceiros em aplicativo de mensagens sobre a ocorrência de blitz policial não configura esse crime. Isso ocorre porque a blitz é uma atuação esporádica e ocasional da polícia, faltando-lhe o caráter de permanência e regularidade próprio dos serviços de utilidade pública.",
  "pegadinha": "Usa uma premissa técnica correta sobre o perigo abstrato para validar a tipificação indevida do aviso de blitz no art. 265 do CP.",
  "conhecimento": "Divulgar a localização de blitz policial em aplicativo de mensagens não configura atentado contra serviço de utilidade pública (art. 265 do CP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-08",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Epidemia e formas qualificadas",
  "subassunto": "Forma vinculada e exceção do art. 285 do CP (arts. 267 e 285 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar a forma de execução do art. 267 e a ressalva literal contida no art. 285 do CP.",
  "enunciado": "O crime de epidemia, delito de forma vinculada que exige a propagação de germes patogênicos, constitui a única exceção expressa à extensão das formas qualificadas dos crimes de perigo comum aos delitos contra a saúde pública.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 267 do Código Penal tipifica causar epidemia apenas mediante a propagação de germes patogênicos, razão pela qual é crime de forma vinculada. Além disso, o art. 285 determina a aplicação das causas de aumento do art. 258 a todos os crimes contra a saúde pública, com uma única ressalva expressa: o delito definido no art. 267. Isso ocorre porque a epidemia já traz disciplina própria para o resultado morte nos seus §§ 1º e 2º.",
  "pegadinha": "A expressão “única exceção expressa” faz parecer uma generalização falsa, mas reproduz fielmente a ressalva literal do art. 285 do CP.",
  "conhecimento": "A epidemia (art. 267 do CP) tem forma vinculada e é expressamente excluída da aplicação do art. 258 pelo art. 285 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-09",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Medida sanitária e omissão de notificação",
  "subassunto": "Normas penais em branco e sujeito ativo (arts. 268 e 269 do CP)",
  "dificuldade": 5,
  "raciocinio": "Distinguir o rol de profissionais da majorante do art. 268, parágrafo único, do sujeito ativo exclusivo do art. 269 do CP.",
  "enunciado": "Tanto a infração de medida sanitária preventiva quanto a omissão de notificação de doença são normas penais em branco, alcançando este último delito, na condição de crime próprio, médicos, enfermeiros, dentistas e farmacêuticos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os arts. 268 e 269 do Código Penal dependem de complemento normativo para definir a determinação sanitária e a lista de doenças de notificação compulsória, sendo ambos normas penais em branco. Todavia, a omissão de notificação de doença do art. 269 é crime próprio exclusivo do médico, não abrangendo enfermeiros, dentistas ou farmacêuticos, pois é vedada a analogia contra o réu. O rol ampliado com esses profissionais aparece apenas na causa de aumento de um terço do art. 268, parágrafo único.",
  "pegadinha": "Transfere para o sujeito ativo do art. 269 a lista de quatro profissionais de saúde que só existe na majorante do art. 268, parágrafo único.",
  "conhecimento": "A omissão de notificação de doença (art. 269 do CP) só pode ser praticada por médico; já a majorante do art. 268, parágrafo único, alcança também farmacêutico, dentista, enfermeiro e funcionário da saúde pública.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-10",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Envenenamento de água potável",
  "subassunto": "Perigo abstrato e caráter não hediondo (art. 270 do CP)",
  "dificuldade": 5,
  "raciocinio": "Confirmar se o envenenamento de água potável permanece ou não no rol dos crimes hediondos em caso de morte.",
  "enunciado": "Caso Lucas, com dolo de perigo comum, envenene reservatório particular de água potável utilizada por moradores de um condomínio, o delito consuma-se independentemente de ingestão por terceiros, mas somente se qualifica como hediondo se resultar morte.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime do art. 270 do Código Penal abrange água potável de uso comum ou particular e é de perigo abstrato, consumando-se com o envenenamento, sem necessidade de alguém ingerir o líquido. Contudo, esse delito foi retirado do rol da Lei nº 8.072/1990 pela Lei nº 8.930/1994 e não é crime hediondo, nem mesmo quando resulta morte. A hediondez vinculada ao resultado morte existe na epidemia do art. 267, § 1º, e não no art. 270.",
  "pegadinha": "Explora a semelhança de pena entre o art. 270 e a epidemia (art. 267) para sugerir falsamente que o envenenamento com morte seria hediondo.",
  "conhecimento": "O envenenamento de água potável ou de substância alimentícia ou medicinal (art. 270 do CP) é de perigo abstrato e não é crime hediondo, ainda que resulte morte.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-11",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Adulteração de produto medicinal",
  "subassunto": "Equiparação legal e limites da hediondez (art. 273 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir quais produtos são equiparados pelo § 1º-A do art. 273 e se a hediondez da Lei 8.072/90 alcança a forma culposa.",
  "enunciado": "A adulteração dolosa de cosméticos ou saneantes equipara-se à de produtos destinados a fins terapêuticos ou medicinais, configurando crime hediondo de perigo abstrato, caráter hediondo que, todavia, não alcança a respectiva modalidade culposa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 273, § 1º-A, do Código Penal inclui expressamente os cosméticos e os saneantes entre os produtos destinados a fins terapêuticos ou medicinais, tratando-se de crime de perigo abstrato. Segundo o art. 1º, VII-B, da Lei nº 8.072/1990, o crime é hediondo nas modalidades dolosas do caput e dos §§ 1º, 1º-A e 1º-B. A modalidade culposa, prevista no § 2º do art. 273, fica fora do rol e não tem natureza hedionda.",
  "pegadinha": "Parece desproporcional que cosméticos e saneantes integrem crime hediondo, induzindo o candidato a marcar errado pelo senso comum.",
  "conhecimento": "Cosméticos e saneantes equiparam-se a produtos medicinais no art. 273, § 1º-A, do CP, sendo o crime hediondo apenas nas formas dolosas.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-08-12",
  "materia": "penal",
  "aula": "penal-08",
  "topico": "Exercício ilegal, charlatanismo e curandeirismo",
  "subassunto": "Habitualidade, tentativa e consumação (arts. 282, 283 e 284 do CP)",
  "dificuldade": 5,
  "raciocinio": "Comparar a exigência de habitualidade nos arts. 282 e 284 com o caráter instantâneo do charlatanismo no art. 283 do CP.",
  "enunciado": "Diversamente do curandeirismo e do exercício ilegal da medicina, crimes habituais que não admitem tentativa, o charlatanismo consuma-se com um único ato de anunciar cura por meio secreto ou infalível, prescindindo de que o agente convença qualquer pessoa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O exercício ilegal da medicina (art. 282 do Código Penal) e o curandeirismo (art. 284) exigem reiteração de atos como modo de vida, sendo crimes habituais em que um ato isolado é atípico e não se admite tentativa. Já o charlatanismo (art. 283) é crime instantâneo e de perigo abstrato. Por isso, basta uma única conduta de inculcar ou anunciar cura por meio secreto ou infalível para consumá-lo, ainda que ninguém acredite na promessa.",
  "pegadinha": "Mistura três delitos vizinhos contra a saúde pública e testa se o candidato confunde a habitualidade dos arts. 282 e 284 com o art. 283.",
  "conhecimento": "Exercício ilegal (art. 282) e curandeirismo (art. 284) são crimes habituais que não admitem tentativa; charlatanismo (art. 283) é instantâneo e prescinde de convencer alguém.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-01",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Incitação ao crime e apologia: exclusão das contravenções penais",
  "dificuldade": 5,
  "raciocinio": "Verificar se o objeto da incitação ou da apologia é crime ou contravenção penal.",
  "enunciado": "Os crimes de incitação ao crime e de apologia de crime ou criminoso são formais, de forma livre e de perigo abstrato, tipificando-se também quando a conduta pública recai sobre contravenção penal determinada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os arts. 286 e 287 do Código Penal exigem que a conduta diga respeito a crime, deixando as contravenções penais de fora. Mesmo quando o agente aponta um ato específico em local público, estimular ou elogiar uma contravenção não configura nenhum desses dois delitos. A primeira parte está correta porque ambos são formais, de forma livre e de perigo abstrato, mas o final torna a afirmação falsa.",
  "pegadinha": "Misturar classificações doutrinárias verdadeiras com a ampliação indevida dos tipos penais para alcançar contravenções penais.",
  "conhecimento": "Os arts. 286 e 287 do Código Penal abrangem apenas crimes, jamais contravenções penais.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-02",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Associação criminosa: contagem do mínimo legal e concurso com roubo majorado",
  "dificuldade": 5,
  "raciocinio": "Conferir quem entra na conta mínima de três pessoas e se há dupla punição no concurso com roubo.",
  "enunciado": "No crime de associação criminosa, computam-se no mínimo legal de três integrantes os inimputáveis e os coautores não identificados, inexistindo bis in idem na condenação cumulativa com roubo majorado pelo concurso de agentes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 288 do Código Penal, adolescentes, doentes mentais e participantes que não chegaram a ser identificados entram na contagem das três pessoas exigidas para formar o grupo. Além disso, o STJ e o STF entendem que punir a associação criminosa junto com o roubo majorado pelo concurso de pessoas não gera dupla punição pelo mesmo fato. Isso acontece porque a associação se consuma antes, de forma independente, e protege a paz pública, enquanto o roubo protege o patrimônio e a pessoa.",
  "pegadinha": "Fazer o candidato acreditar que inimputáveis ou não identificados não contam, ou que haveria dupla punição ao somar associação criminosa com roubo em concurso de agentes.",
  "conhecimento": "Na associação criminosa, inimputáveis e agentes não identificados integram o mínimo de três pessoas, e o crime pode ser cumulado com roubo majorado pelo concurso de agentes.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-03",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a paz pública",
  "subassunto": "Constituição de milícia privada: sujeito ativo e finalidade restrita ao Código Penal",
  "dificuldade": 5,
  "raciocinio": "Checar quem pode cometer o art. 288-A e quais crimes podem ser o objetivo do grupo.",
  "enunciado": "O crime de constituição de milícia privada é delito comum quanto ao sujeito ativo e configura-se somente quando o grupo tem a finalidade de praticar crimes previstos no Código Penal, excluídos os delitos exclusivos da legislação extravagante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 288-A do Código Penal pode ser praticado por qualquer pessoa, não exigindo que o autor seja policial ou militar, por isso é um crime comum. Pela redação expressa da lei, o grupo paramilitar, milícia, grupo ou esquadrão deve ter o objetivo de praticar crimes previstos no próprio Código Penal. Se a finalidade for apenas cometer crimes de leis especiais, fora do Código Penal, esse tipo penal específico não se configura.",
  "pegadinha": "Usar a palavra “somente” em uma regra restritiva que parece estranha, mas reproduz exatamente a letra do art. 288-A do Código Penal.",
  "conhecimento": "A constituição de milícia privada é crime comum e exige finalidade voltada à prática de crimes previstos no Código Penal.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-04",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Crimes assimilados ao de moeda falsa: consumação e forma qualificada",
  "dificuldade": 5,
  "raciocinio": "Identificar o momento da consumação no art. 290 e a pena exata da forma funcional do parágrafo único.",
  "enunciado": "Carlos, servidor da repartição onde cédulas inutilizadas ficam recolhidas, suprime o sinal de inutilização para fazê-las circular, mas é flagrado antes; o delito assimilado ao de moeda falsa já está consumado, com pena aumentada de um sexto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A supressão do sinal de inutilização com a intenção de recolocar a nota em circulação já consuma o crime do art. 290 do Código Penal, mesmo que a cédula ainda não tenha voltado a circular. Porém, quando o autor trabalha na repartição onde o dinheiro estava recolhido, a lei não aplica aumento de um sexto. Pelo parágrafo único do art. 290, o limite máximo da reclusão, que era de oito anos, passa a ser elevado para doze anos, além de multa.",
  "pegadinha": "Trocar a elevação da pena máxima para doze anos, prevista no art. 290, parágrafo único, pela fração de um sexto usada em outros crimes contra a fé pública.",
  "conhecimento": "Nos crimes assimilados ao de moeda falsa, a conduta funcional eleva o máximo da reclusão a doze anos, sem aplicação de causa de aumento de um sexto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-05",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Petrechos para falsificação de moeda: consunção e competência jurisdicional",
  "dificuldade": 5,
  "raciocinio": "Conferir a absorção pelo art. 289 e a exceção jurisprudencial que leva o julgamento à Justiça Estadual.",
  "enunciado": "A guarda de petrechos para falsificação de moeda é ato preparatório punido autonomamente, absorvido pelo delito de moeda falsa se o mesmo agente praticar a contrafação, e compete à Justiça Estadual quando o material puder servir a outras fraudes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 291 do Código Penal pune excepcionalmente atos preparatórios, como guardar aparelhos destinados a falsificar dinheiro. Se o próprio dono dos petrechos chega a falsificar a moeda, ele responde apenas pelo crime mais grave do art. 289, que absorve o anterior. Quanto ao juízo competente, a regra é a Justiça Federal, mas o STJ define que o caso vai para a Justiça Estadual quando os instrumentos servem também para golpes diversos.",
  "pegadinha": "Fazer o candidato desconfiar da competência da Justiça Estadual por associar automaticamente qualquer crime ligado a moeda falsa à Justiça Federal.",
  "conhecimento": "O delito do art. 291 é absorvido pela moeda falsa quando o mesmo agente contrafaz a cédula e é julgado pela Justiça Estadual se os petrechos servirem a outras fraudes.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-06",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Falsificação de papéis públicos: mercadoria sem selo oficial e comércio clandestino",
  "dificuldade": 5,
  "raciocinio": "Lembrar da equiparação do comércio clandestino em residência e da pena do § 1º, III, “b”, do art. 293.",
  "enunciado": "João mantém em depósito e vende em sua residência, em comércio clandestino, mercadorias sem o selo oficial exigido pela legislação tributária; sua conduta sujeita-se às mesmas penas da falsificação de papéis públicos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 293, § 1º, III, “b”, do Código Penal aplica a mesma pena da falsificação de papéis públicos (reclusão de dois a oito anos e multa) a quem vende ou mantém em depósito, no comércio, produto sem selo oficial obrigatório. Além disso, o § 5º do mesmo artigo equipara a atividade comercial qualquer comércio irregular ou clandestino, inclusive o feito em residências. Assim, mesmo sem ter falsificado um selo e atuando em casa, João responde pela mesma pena do caput.",
  "pegadinha": "Induzir a erro quem acha que vender em casa sem selo, sem falsificar nada, não alcança a mesma pena da falsificação de papéis públicos.",
  "conhecimento": "O comércio clandestino em residência equipara-se à atividade comercial no art. 293 do Código Penal e sujeita o agente às mesmas penas do caput quando há venda de mercadoria sem selo tributário obrigatório.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-07",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Falsificação do selo ou sinal público: uso indevido de selo verdadeiro e causa de aumento",
  "dificuldade": 5,
  "raciocinio": "Verificar se o uso indevido de selo verdadeiro equipara-se à falsificação e qual a fração de aumento do § 2º.",
  "enunciado": "Pedro, funcionário público, prevalecendo-se do cargo, utiliza indevidamente selo público verdadeiro em proveito alheio; nessa hipótese, incorre nas mesmas penas da falsificação do selo público, aumentadas de um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Usar indevidamente selo ou sinal público verdadeiro em proveito próprio ou alheio, ou em prejuízo de terceiros, realmente tem a mesma pena da falsificação, conforme o art. 296, § 1º, II, do Código Penal. O erro está na fração de aumento pela condição de servidor público. Segundo o § 2º do art. 296, quando o funcionário público se prevalece do cargo, a pena aumenta de sexta parte, e não de um terço.",
  "pegadinha": "Acertar a equiparação menos óbvia do selo verdadeiro e esconder o erro na troca da fração de sexta parte por um terço.",
  "conhecimento": "No art. 296 do Código Penal, o uso indevido de selo verdadeiro equipara-se à falsificação, e a causa de aumento funcional é de sexta parte.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-08",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Falsificação de documento particular: cartão, cheque devolvido e dolo",
  "dificuldade": 5,
  "raciocinio": "Conferir a natureza jurídica do cartão e do cheque devolvido sem fundos e se o art. 298 exige dolo específico.",
  "enunciado": "Tanto o cartão de crédito ou débito quanto o cheque devolvido por insuficiência de fundos enquadram-se como documento particular na falsificação, delito que prescinde de finalidade específica de vantagem ou prejuízo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 298, parágrafo único, do Código Penal, o cartão de crédito ou débito é expressamente equiparado a documento particular. Já o cheque, em regra equiparado a documento público por ser transmissível por endosso (art. 297, § 2º), perde essa característica depois de devolvido por falta de fundos e passa a ser tratado como documento particular. Além disso, o art. 298 exige apenas a intenção de falsificar ou alterar, sem necessidade de finalidade especial.",
  "pegadinha": "Explorar a memória de que o cheque é equiparado a documento público, escondendo a exceção de quando ele já foi devolvido por falta de fundos.",
  "conhecimento": "Cartões de crédito ou débito e cheques devolvidos por insuficiência de fundos são tratados como documentos particulares no art. 298 do Código Penal, que não exige dolo específico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-09",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Certidão ou atestado falso: distinção entre o caput (crime próprio) e o § 1º (crime comum)",
  "dificuldade": 5,
  "raciocinio": "Diferenciar quem pode ser sujeito ativo no caput e no § 1º do art. 301 do Código Penal.",
  "enunciado": "No crime de certidão ou atestado falso, tanto a modalidade ideológica quanto a falsidade material de atestado ou certidão configuram delitos próprios, exigindo que o sujeito ativo seja funcionário público, aplicando-se multa cumulativa caso haja fim de lucro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Apenas a forma ideológica, prevista no caput do art. 301 do Código Penal, é crime próprio e exige que o autor seja funcionário público atuando em razão da função. Na falsidade material de atestado ou certidão, descrita no § 1º do mesmo artigo, o crime é comum e pode ser praticado por qualquer pessoa, inclusive por um particular. A previsão de multa cumulativa em caso de fim de lucro, do § 2º, é verdadeira, mas não salva a afirmação.",
  "pegadinha": "Estender indevidamente a exigência de funcionário público do caput do art. 301 à falsidade material do § 1º, que é crime comum.",
  "conhecimento": "No art. 301 do Código Penal, o caput é crime próprio de funcionário público, enquanto o § 1º é crime comum que pode ser cometido por qualquer pessoa.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-10",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Falsidade de atestado médico: consumação e multa pelo fim de lucro",
  "dificuldade": 5,
  "raciocinio": "Verificar se a multa do parágrafo único do art. 302 exige efetivo recebimento do dinheiro ou apenas a intenção de lucro.",
  "enunciado": "No exercício da profissão, um médico particular entrega atestado falso a paciente mediante promessa de pagamento, mas é preso antes de receber o valor; o delito de falsidade de atestado médico está consumado, mas afasta-se a incidência cumulativa de multa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime do art. 302 do Código Penal é formal e se consuma no instante em que o médico entrega o atestado falso, mesmo sem prejuízo concreto. Contudo, a pena de multa prevista no parágrafo único depende apenas de o médico agir com o fim de lucro, e não de realmente colocar o dinheiro no bolso. Como ele emitiu o atestado visando pagamento, a multa continua sendo aplicada junto com a detenção.",
  "pegadinha": "Fazer o candidato pensar que, sem o efetivo recebimento do dinheiro, desaparece o “fim de lucro” que impõe a multa do parágrafo único.",
  "conhecimento": "Na falsidade de atestado médico (art. 302, parágrafo único, do Código Penal), a incidência cumulativa de multa basta-se com a intenção de lucro, independentemente de recebimento efetivo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-11",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Supressão de documento: titular como autor, cópia autenticada e consumação formal",
  "dificuldade": 5,
  "raciocinio": "Conferir se o titular pode cometer o art. 305, se cópia autenticada entra no tipo e se exige dano efetivo.",
  "enunciado": "Comete o crime consumado de supressão de documento o próprio titular que, com o fim de prejudicar terceiro, oculta cópia autenticada de documento particular verdadeiro de que não podia dispor, mesmo sem dano efetivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 305 do Código Penal é um crime comum e alcança até o próprio dono do documento, desde que ele não tenha o direito de dispor livremente daquele papel. O objeto protegido é o documento público ou particular verdadeiro, incluindo tanto o original quanto a cópia autenticada. Como o delito é formal, basta ocultar o documento com a intenção de beneficiar alguém ou prejudicar terceiro, sem necessidade de prejuízo real.",
  "pegadinha": "Reunir três pontos contra-intuitivos — próprio titular como réu, cópia autenticada e ausência de dano — para levar o candidato a marcar Errado.",
  "conhecimento": "A supressão de documento (art. 305 do Código Penal) é crime formal que abrange cópia autenticada de documento verdadeiro e pode ser praticada pelo próprio titular sem direito de disposição.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-09-12",
  "materia": "penal",
  "aula": "penal-09",
  "topico": "Crimes contra a fé pública",
  "subassunto": "Uso de documento de identidade alheio: subsidiariedade e tipo subjetivo na modalidade usar",
  "dificuldade": 5,
  "raciocinio": "Não confundir o dolo específico da falsa identidade (art. 307) com a modalidade usar do art. 308.",
  "enunciado": "O crime de uso de documento de identidade alheio pressupõe documento verdadeiro, possui caráter expressamente subsidiário e, na modalidade usar, exige a finalidade específica de obter vantagem ou causar dano a outrem.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No art. 308 do Código Penal, o documento utilizado realmente precisa ser verdadeiro (se for falso, o crime é o do art. 304) e o tipo é subsidiário, cedendo lugar a crimes mais graves. Porém, na conduta de usar o documento alheio como próprio, a lei exige apenas o dolo comum, sem qualquer finalidade especial. A exigência de agir para obter vantagem ou causar dano pertence ao crime vizinho de falsa identidade, no art. 307.",
  "pegadinha": "Transportar o dolo específico da falsa identidade (art. 307) para a modalidade usar do uso de documento de identidade alheio (art. 308).",
  "conhecimento": "No art. 308 do Código Penal, a modalidade usar não exige dolo específico, diferentemente da modalidade ceder e do crime de falsa identidade (art. 307).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-01",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público para efeitos penais",
  "subassunto": "Munus público versus equiparação legal do art. 327, § 1º, do CP",
  "dificuldade": 5,
  "raciocinio": "Separar encargo judicial sem vínculo administrativo (munus público) da prestação de atividade típica mediante convênio com o poder público.",
  "enunciado": "Enquanto o depositário judicial não é funcionário público para fins penais, por exercer mero munus público, o médico de hospital privado conveniado ao sistema público de saúde equipara-se a funcionário público para efeitos penais, podendo responder por concussão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O depositário judicial apenas cumpre um encargo determinado pelo juiz (munus público), sem ocupar cargo, emprego ou função pública, de modo que não é considerado funcionário público para fins penais. Por outro lado, o art. 327, § 1º, do Código Penal equipara a funcionário público quem trabalha para empresa prestadora de serviço conveniada para executar atividade típica da Administração Pública. É o caso do médico de hospital privado conveniado ao sistema público de saúde, que pode responder por concussão (art. 316 do CP) se exigir pagamento indevido de paciente.",
  "pegadinha": "Trocar a intuição de que o depositário judicial integraria o conceito penal por atuar junto ao juízo e de que o médico de hospital privado ficaria fora da equiparação.",
  "conhecimento": "O depositário judicial exerce munus público e não é funcionário público penal, ao passo que o médico conveniado ao sistema público de saúde é equiparado pelo art. 327, § 1º, do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-02",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato",
  "subassunto": "Peculato-furto e exigência de prevalecimento da facilidade funcional",
  "dificuldade": 5,
  "raciocinio": "Conferir se o servidor usou alguma facilidade trazida pelo cargo para subtrair o bem ou se agiu como qualquer particular.",
  "enunciado": "Caso um servidor público, sem se valer de qualquer facilidade proporcionada pelo cargo, arrombe a porta do depósito de outro órgão público para subtrair bens ali apreendidos, sua conduta configura peculato-furto, e não furto qualificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O peculato-furto (art. 312, § 1º, do Código Penal) exige que o funcionário público se aproveite da facilidade trazida pela sua condição funcional para subtrair o bem. Quando o servidor não usa nenhuma vantagem do cargo e precisa arrombar a porta de um depósito público como qualquer pessoa faria, falta esse requisito essencial. Por isso, ele responde por furto qualificado pelo rompimento de obstáculo (art. 155, § 4º, I, do CP), e não por peculato-furto.",
  "pegadinha": "Supor que a soma de servidor público com bens apreendidos em depósito público basta para configurar peculato-furto, ignorando o requisito da facilidade funcional.",
  "conhecimento": "Sem o prevalecimento da facilidade proporcionada pela qualidade de funcionário público, a subtração mediante arrombamento configura furto qualificado, não peculato-furto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-03",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato",
  "subassunto": "Peculato de uso de bem infungível",
  "dificuldade": 5,
  "raciocinio": "Verificar os três pressupostos do peculato de uso: bem infungível, uso momentâneo com pronta restituição e ausência de dolo de apossamento definitivo.",
  "enunciado": "Prevalece o entendimento de que o uso momentâneo de bem público infungível confiado ao funcionário em razão do cargo, seguido de pronta restituição e desprovido do dolo de apossamento definitivo, constitui peculato de uso, conduta penalmente atípica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No crime de peculato (art. 312 do Código Penal), exige-se a intenção de assenhoramento definitivo ou de desvio do bem. Por isso, prevalece o entendimento de que é penalmente atípico o chamado peculato de uso, quando presentes três requisitos: bem infungível (que não pode ser trocado por outro igual), uso passageiro com pronta devolução e ausência de vontade de ficar em definitivo com a coisa. A conduta ainda pode gerar punição administrativa ou cível, mas não configura crime.",
  "pegadinha": "Acreditar que qualquer utilização particular de bem público pelo servidor sempre configura crime de peculato.",
  "conhecimento": "O peculato de uso de bem infungível, com uso momentâneo, pronta restituição e sem ânimo de assenhoramento definitivo, é considerado penalmente atípico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-04",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato mediante erro de outrem",
  "subassunto": "Ausência de prévia posse lícita e momento consumativo",
  "dificuldade": 5,
  "raciocinio": "Checar se o delito do art. 313 do CP se consuma com o recebimento por erro ou somente com a posterior apropriação.",
  "enunciado": "O peculato mediante erro de outrem prescinde de prévia posse lícita do bem pelo funcionário público e consuma-se no instante do recebimento do dinheiro ou da utilidade entregue por equívoco no exercício do cargo, independentemente da efetiva apropriação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "De fato, o peculato mediante erro de outrem (art. 313 do Código Penal) não exige posse prévia do bem, pois o servidor passa a detê-lo justamente por engano de terceiro. Contudo, trata-se de crime material, que só se consuma no momento da apropriação, quando o funcionário passa a agir como dono da coisa. O simples recebimento equivocado ainda não consuma o delito.",
  "pegadinha": "Unir uma premissa verdadeira (dispensa de posse prévia) à classificação equivocada do crime como formal consumado no mero recebimento.",
  "conhecimento": "O peculato mediante erro de outrem (art. 313 do CP) é crime material que se consuma com a efetiva apropriação do bem, e não com o simples recebimento.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-05",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Modificação ou alteração não autorizada de sistema de informações",
  "subassunto": "Sujeito ativo, elemento subjetivo e causa de aumento de pena",
  "dificuldade": 5,
  "raciocinio": "Confrontar o art. 313-B com o art. 313-A quanto à autorização funcional, ao fim específico e à fração de aumento pelo dano.",
  "enunciado": "Diferentemente da inserção de dados falsos em sistema de informações, a modificação ou alteração não autorizada de sistema pode ser praticada por qualquer funcionário público, prescinde de fim específico e tem pena aumentada de um terço até a metade se resultar dano.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Enquanto o art. 313-A do Código Penal exige que o autor seja funcionário autorizado a operar o sistema e aja com finalidade específica, o art. 313-B alcança qualquer funcionário público que modifique ou altere sistema de informações ou programa de informática sem autorização ou solicitação da autoridade competente. Esse delito não exige finalidade especial e consuma-se mesmo sem prejuízo. Porém, se da conduta resultar dano à Administração Pública ou ao administrado, o parágrafo único do art. 313-B aumenta a pena de um terço até a metade.",
  "pegadinha": "Desconfiar do termo “qualquer funcionário público” ou transferir ao art. 313-B as exigências de autorização prévia e fim específico próprias do art. 313-A.",
  "conhecimento": "O art. 313-B do CP alcança qualquer funcionário público, dispensa fim específico e prevê aumento de um terço até a metade se houver dano à Administração ou ao administrado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-06",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Extravio, sonegação ou inutilização de livro ou documento",
  "subassunto": "Exigência de guarda em razão do cargo e distinção com o art. 337 do CP",
  "dificuldade": 5,
  "raciocinio": "Verificar se o servidor detinha a guarda do documento em razão do cargo, requisito indispensável do art. 314 do CP.",
  "enunciado": "O servidor que, embora não detenha a guarda do processo em razão do cargo, inutiliza parcialmente documento nele contido responde pelo delito funcional de extravio, sonegação ou inutilização de livro ou documento, desde que o fato não constitua crime mais grave.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime do art. 314 do Código Penal abrange a inutilização parcial e possui subsidiariedade expressa, aplicando-se apenas se o fato não constituir crime mais grave. No entanto, não basta ser funcionário público: o tipo exige que o servidor tenha a guarda do livro oficial ou do documento em razão do cargo. Sem essa atribuição de guarda, a conduta do servidor enquadra-se no art. 337 do Código Penal (subtração ou inutilização de livro ou documento), e não no art. 314.",
  "pegadinha": "Acertar a inutilização parcial e a subsidiariedade expressa para disfarçar a falta do requisito especial do sujeito ativo (guarda em razão do cargo).",
  "conhecimento": "O art. 314 do CP exige que o funcionário detenha a guarda do livro oficial ou documento em razão do cargo; sem essa guarda, incide o art. 337 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-07",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Emprego irregular de verbas ou rendas públicas",
  "subassunto": "Norma penal em branco homogênea e alcance da expressão lei",
  "dificuldade": 5,
  "raciocinio": "Confirmar se o art. 315 do CP admite complementação por ato infralegal (decreto ou portaria) ou exige lei em sentido estrito.",
  "enunciado": "O ordenador de despesas que aplica verba orçamentária em obra pública diversa da prevista, contrariando apenas decreto regulamentar e sem proveito próprio ou de terceiros, pratica o crime de emprego irregular de verbas ou rendas públicas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No crime de emprego irregular de verbas ou rendas públicas (art. 315 do Código Penal), o gestor realmente destina o recurso em favor da própria Administração Pública, o que o diferencia do peculato-desvio. Todavia, o tipo penal é norma penal em branco homogênea e exige que a destinação contrarie lei em sentido estrito (como lei ordinária, lei complementar ou a Constituição). Se a violação recair apenas sobre decreto ou portaria, o fato não configura o crime do art. 315.",
  "pegadinha": "Descrever corretamente o gestor e a destinação em favor da própria Administração, escondendo o erro na violação apenas de decreto regulamentar.",
  "conhecimento": "O art. 315 do CP é norma penal em branco homogênea cuja expressão “lei” não abrange decreto nem portaria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-08",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Concussão",
  "subassunto": "Sujeito ativo: fora da função ou antes de assumi-la versus servidor aposentado",
  "dificuldade": 5,
  "raciocinio": "Distinguir o servidor em férias ou nomeado antes da posse do servidor aposentado, que já perdeu a qualidade de funcionário público.",
  "enunciado": "Por alcançar condutas praticadas fora da função ou antes de assumi-la, desde que em razão dela, o delito de concussão também pode ter como sujeito ativo o servidor público aposentado que exige vantagem indevida invocando o prestígio do antigo cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Embora o art. 316 do Código Penal alcance o funcionário que está temporariamente fora da função (como em férias ou licença) ou ainda não tomou posse, exige-se que ele mantenha a condição de funcionário público. O servidor aposentado não ostenta mais essa qualidade nem tem como concretizar represália ligada ao exercício do cargo. Por isso, ele não pode figurar como sujeito ativo do crime de concussão.",
  "pegadinha": "Confundir a expressão legal “fora da função” (férias ou licença) com o desligamento definitivo trazido pela aposentadoria.",
  "conhecimento": "O servidor público aposentado não pode ser sujeito ativo do crime de concussão (art. 316 do CP), por não mais ostentar a qualidade de funcionário público.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-09",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Excesso de exação",
  "subassunto": "Autonomia típica, sujeito ativo, dolo eventual e forma qualificada",
  "dificuldade": 5,
  "raciocinio": "Checar a natureza autônoma do § 1º do art. 316, o alcance a qualquer funcionário público, o dolo eventual e o desvio qualificado do § 2º.",
  "enunciado": "O excesso de exação é crime autônomo praticável por qualquer funcionário público, admite dolo eventual na cobrança de tributo ou contribuição social indevidos e qualifica-se caso o agente desvie em proveito próprio ou alheio o valor recebido indevidamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Apesar de estar inserido no art. 316, § 1º, do Código Penal, o excesso de exação é tratado como delito autônomo e pode ser cometido por qualquer funcionário público, mesmo fora de órgão fazendário. A expressão “sabe ou deveria saber indevido” revela que o tipo admite tanto o dolo direto quanto o dolo eventual. Além disso, se o agente desvia em proveito próprio ou de terceiro o valor recebido indevidamente para recolher aos cofres públicos, responde pela forma qualificada do art. 316, § 2º, do CP.",
  "pegadinha": "Achar que o excesso de exação exige lotação em órgão fazendário ou que seria mera forma qualificada da concussão por constar do § 1º do art. 316.",
  "conhecimento": "O excesso de exação (art. 316, §§ 1º e 2º, do CP) é delito autônomo, praticável por qualquer funcionário público, admite dolo eventual e qualifica-se pelo desvio em proveito próprio ou alheio.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-10",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação",
  "subassunto": "Cabimento da tentativa nas modalidades omissivas e comissiva",
  "dificuldade": 5,
  "raciocinio": "Separar os verbos omissivos (unissubsistentes, sem tentativa) do verbo comissivo “praticar” (plurissubsistente, com tentativa).",
  "enunciado": "Na prevaricação, somente a modalidade comissiva consistente em praticar ato de ofício contra disposição expressa de lei admite tentativa, sendo esta incabível nas formas omissivas de retardar ou deixar de praticar o ato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime de prevaricação (art. 319 do Código Penal) reúne condutas omissivas e uma conduta comissiva. Nas formas omissivas (“retardar” ou “deixar de praticar”), trata-se de crime omissivo próprio e unissubsistente, cujo caminho de execução não se divide, o que impede a tentativa. Já na forma comissiva (“praticar” ato de ofício contra disposição expressa de lei), a conduta é plurissubsistente e pode ser interrompida antes de se concluir, admitindo tentativa.",
  "pegadinha": "Recusar o item por conter a palavra “somente” ou por generalizar que a prevaricação inteira rejeita tentativa.",
  "conhecimento": "Na prevaricação (art. 319 do CP), a tentativa é inadmissível nas modalidades omissivas próprias e cabível apenas na modalidade comissiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-11",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Sujeito ativo e inaplicabilidade a hospital de custódia e tratamento psiquiátrico",
  "dificuldade": 5,
  "raciocinio": "Conferir se o tipo do art. 319-A do CP abrange internados sob medida de segurança ou se restringe a presos.",
  "enunciado": "O agente público encarregado da escolta de preso que dolosamente deixa de vedar o acesso deste a telefone celular e o diretor de hospital de custódia e tratamento psiquiátrico que adota igual omissão diante de internado respondem ambos por prevaricação imprópria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime de prevaricação imprópria (art. 319-A do Código Penal) alcança o diretor de penitenciária e o agente público com dever funcional de vigilância, o que inclui o policial encarregado da escolta e custódia do preso. Contudo, o tipo penal refere-se expressamente ao “preso”. Por essa razão, não se aplica ao diretor de hospital de custódia e tratamento psiquiátrico, destinado a internados submetidos a medida de segurança.",
  "pegadinha": "Colocar inicialmente um sujeito ativo válido (agente de escolta) e estender indevidamente o tipo penal ao diretor de hospital de custódia por analogia.",
  "conhecimento": "O art. 319-A do CP abrange o agente encarregado da escolta de preso, mas não se aplica ao diretor de hospital de custódia e tratamento psiquiátrico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-10-12",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Elemento subjetivo, consumação, tentativa e aptidão do aparelho",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o art. 319-A dispensa o especial fim de agir do art. 319, não admite tentativa e exige aparelho apto à comunicação.",
  "enunciado": "A prevaricação imprópria é crime omissivo próprio e formal que prescinde de especial fim de agir, não admite tentativa e exige aparelho apto à comunicação, sendo atípica a omissão quanto a equipamento absolutamente inapto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Diferentemente da prevaricação comum (art. 319 do CP), a prevaricação imprópria (art. 319-A do Código Penal) não exige especial fim de agir, bastando o dolo de descumprir o dever de vedar o acesso. Por ser crime omissivo próprio e formal, consuma-se com a omissão e não admite tentativa. Além disso, a lei exige que o aparelho permita a comunicação com outros presos ou com o ambiente externo, de modo que equipamento absolutamente danificado torna o fato atípico.",
  "pegadinha": "Transferir para o art. 319-A o especial fim de agir (“para satisfazer interesse ou sentimento pessoal”) exigido apenas na prevaricação comum do art. 319.",
  "conhecimento": "A prevaricação imprópria (art. 319-A do CP) é crime omissivo próprio e formal, sem especial fim de agir nem tentativa, e requer aparelho apto à comunicação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-01",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público",
  "subassunto": "Entidade paraestatal versus múnus público (depositário judicial)",
  "dificuldade": 5,
  "raciocinio": "Separar quem atua em entidade paraestatal (equiparado pelo art. 327, § 1º) de quem cumpre apenas múnus público por determinação judicial.",
  "enunciado": "Para os efeitos penais, equipara-se a funcionário público tanto o empregado de entidade paraestatal do terceiro setor quanto o depositário judicial encarregado pelo juízo da guarda de bens litigiosos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 327, § 1º, do Código Penal equipara a funcionário público quem trabalha em entidade paraestatal, como os serviços sociais autônomos do terceiro setor. Já o depositário judicial exerce apenas um múnus público, ou seja, um encargo imposto pelo juiz para guardar bens em litígio, sem cargo, emprego ou vínculo com a Administração. Por isso, segundo os tribunais superiores, o depositário judicial não é considerado funcionário público para fins penais.",
  "pegadinha": "Misturar a equiparação legal das entidades paraestatais com o encargo judicial do depositário, aproveitando a palavra “judicial” para induzir erro.",
  "conhecimento": "O art. 327, § 1º, do Código Penal equipara empregados de entidades paraestatais a funcionários públicos, mas quem exerce mero múnus público não entra nesse conceito.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-02",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato",
  "subassunto": "Requisitos do peculato de uso atípico",
  "dificuldade": 5,
  "raciocinio": "Conferir os três pressupostos cumulativos do peculato de uso: bem infungível, uso momentâneo com pronta restituição e ausência de ânimo definitivo.",
  "enunciado": "Segundo o entendimento prevalente, o peculato de uso somente afasta a tipicidade penal quando recai sobre bem infungível, utilizado de modo momentâneo, com pronta restituição e sem ânimo de assenhoramento definitivo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O peculato do art. 312 do Código Penal exige a vontade do servidor de ficar com o bem ou desviá-lo de forma definitiva. Quando o agente apenas usa por pouco tempo um bem infungível, que não se consome nem se substitui por outro, devolvendo-o logo em seguida sem intenção de se tornar dono, prevalece o entendimento de que o fato é atípico na esfera penal. Se o bem for fungível, como dinheiro, ou se faltar qualquer desses requisitos, o crime se configura.",
  "pegadinha": "Usar a palavra “somente” em uma afirmação correta para levar o candidato a marcá-la como errada por desconfiar da restrição.",
  "conhecimento": "O peculato de uso só é penalmente atípico quando envolve bem infungível, uso passageiro com devolução imediata e ausência de dolo de apropriação definitiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-03",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato mediante erro de outrem",
  "subassunto": "Dolo subsequente e momento consumativo (art. 313 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar que o delito do art. 313 se consuma com a apropriação posterior e admite dolo subsequente após a descoberta do equívoco.",
  "enunciado": "Se um servidor, no exercício do cargo, recebe quantia entregue por equívoco espontâneo de contribuinte e só constata o engano dias depois, passando então a agir como dono do valor, afasta-se o peculato mediante erro de outrem por ausência de dolo no recebimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O crime de peculato mediante erro de outrem, previsto no art. 313 do Código Penal, é delito material que se consuma no momento em que o servidor se apropria do bem, e não no simples ato do recebimento. Por isso, caracteriza-se pelo dolo subsequente: mesmo que o servidor não tenha percebido o erro ao receber o dinheiro, o crime ocorre se, ao descobrir o equívoco, ele decidir ficar com a quantia em vez de devolvê-la.",
  "pegadinha": "Confundir o momento do recebimento do valor com o momento da consumação para negar a existência de dolo subsequente no art. 313.",
  "conhecimento": "O peculato mediante erro de outrem consuma-se com a apropriação do bem recebido no exercício do cargo e admite dolo subsequente quando o erro é descoberto depois.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-04",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Modificação ou alteração não autorizada de sistema de informações",
  "subassunto": "Sujeito ativo, elemento subjetivo e causa de aumento (art. 313-B do CP)",
  "dificuldade": 5,
  "raciocinio": "Confrontar os requisitos do art. 313-B (qualquer funcionário, sem fim especial, aumento de 1/3 a 1/2 pelo dano) com os do art. 313-A.",
  "enunciado": "A modificação não autorizada de sistema de informações pode ser cometida por qualquer funcionário público, ainda que sem acesso autorizado, prescinde de finalidade específica e sofre aumento de um terço até a metade se resultar dano à Administração ou ao administrado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Ao contrário do art. 313-A, que exige funcionário autorizado e finalidade especial, o art. 313-B do Código Penal pune qualquer funcionário público que modifique ou altere sistema de informações ou programa de informática sem autorização da autoridade competente. O crime é formal e não exige fim específico de vantagem ou prejuízo para se consumar. Contudo, pelo parágrafo único do art. 313-B, se da conduta resultar dano material ou moral à Administração Pública ou ao administrado, a pena aumenta de um terço até a metade.",
  "pegadinha": "Misturar a expressão “qualquer funcionário público” com os requisitos do art. 313-A para fazer parecer que o art. 313-B também exigiria servidor autorizado ou fim especial.",
  "conhecimento": "O art. 313-B do Código Penal alcança qualquer funcionário público, dispensa finalidade especial e prevê aumento de pena de um terço até a metade se houver dano.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-05",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Extravio, sonegação ou inutilização de livro ou documento",
  "subassunto": "Guarda em razão do cargo, objeto material e consumação (art. 314 do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar o requisito do sujeito ativo no art. 314: não basta ser funcionário público, é indispensável deter a guarda do documento em razão do cargo.",
  "enunciado": "O extravio, sonegação ou inutilização de livro ou documento alcança documento particular sob custódia estatal, configura-se na forma parcial e prescinde de prejuízo efetivo, tipificando-se ainda que o servidor não detenha a guarda do documento em razão do cargo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 314 do Código Penal realmente protege tanto documentos públicos quanto particulares sob custódia da Administração, admite a inutilização ou o extravio parcial e se consuma independentemente de prejuízo efetivo. Porém, o tipo exige expressamente que o funcionário público tenha a guarda do livro ou documento em razão do cargo. Se o servidor não tiver essa atribuição de guarda, o fato não se enquadra no art. 314, mas no crime do art. 337 do Código Penal.",
  "pegadinha": "Empilhar três características verdadeiras do art. 314 e esconder no fim a dispensa indevida do requisito de guarda em razão do cargo.",
  "conhecimento": "O art. 314 do Código Penal exige que o funcionário público tenha a guarda do livro oficial ou documento em razão do cargo; sem essa guarda, incide o art. 337.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-06",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Emprego irregular de verbas ou rendas públicas",
  "subassunto": "Destinação pública, norma penal em branco homogênea e consumação (art. 315 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se o desvio foi em prol da própria Administração, se o crime é material e se o art. 315 exige violação a lei em sentido estrito.",
  "enunciado": "O ordenador de despesas que aplica verba orçamentária em obra pública diversa da prevista em lei, em favor da própria Administração, pratica emprego irregular de verbas públicas, delito material cuja tipicidade exige afronta a norma legal, não bastando o desacordo com portaria ou decreto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 315 do Código Penal, o agente com poder de gestão desvia verba ou renda pública para outra finalidade pública, em benefício da própria Administração, o que o diferencia do peculato. Trata-se de crime material que se consuma com a efetiva aplicação dos recursos, ainda que não haja prejuízo financeiro. Como a lei fala em aplicação diversa da estabelecida “em lei”, o tipo é norma penal em branco homogênea e não se configura se o gestor desrespeitar apenas decreto ou portaria.",
  "pegadinha": "Fazer o candidato duvidar da atipicidade do desacordo com decreto ou portaria ou confundir a conduta com peculato-desvio.",
  "conhecimento": "O art. 315 do Código Penal exige desvio em prol da própria Administração e violação a lei em sentido estrito, não alcançando o descumprimento restrito a atos infralegais.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-07",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Concussão",
  "subassunto": "Sujeito ativo: férias, antes de assumir a função e servidor aposentado (art. 316 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir quem pode praticar concussão: alcança quem está fora da função ou antes de assumi-la, mas nunca quem já se aposentou.",
  "enunciado": "A concussão, crime formal que independe da efetiva obtenção da vantagem indevida, admite como sujeito ativo o servidor em gozo de férias, o aprovado já nomeado antes de assumir o cargo e o funcionário aposentado que exige dinheiro valendo-se do prestígio da antiga função.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 316, caput, do Código Penal classifica a concussão como crime formal, consumado com a simples exigência, e alcança o funcionário que age fora da função, como em férias, ou mesmo antes de assumi-la, quando já nomeado, desde que atue em razão dela. Contudo, o servidor aposentado não ostenta mais a qualidade de funcionário público nem pode impor represália ligada ao exercício do cargo. Por isso, o aposentado não pratica concussão, podendo responder por outro crime, como extorsão, se houver violência ou grave ameaça.",
  "pegadinha": "Incluir o servidor aposentado logo após duas hipóteses verdadeiras de atuação fora do exercício regular do cargo.",
  "conhecimento": "A concussão alcança o agente em férias ou antes de assumir a função, mas não pode ser praticada por funcionário público aposentado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-08",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Excesso de exação",
  "subassunto": "Autonomia típica, sujeito ativo, dolo eventual e forma qualificada (art. 316, §§ 1º e 2º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar os quatro traços técnicos do art. 316, §§ 1º e 2º: tipo autônomo, qualquer servidor, dolo eventual e qualificação pelo desvio em proveito próprio ou alheio.",
  "enunciado": "O excesso de exação é delito autônomo que pode ser cometido por qualquer funcionário público, mesmo fora de órgão fazendário, admite dolo eventual na cobrança de tributo indevido e qualifica-se se o agente desvia, em proveito próprio ou alheio, o valor recebido indevidamente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Embora esteja nos parágrafos do art. 316 do Código Penal, o excesso de exação é um crime autônomo, e não uma qualificadora da concussão, podendo ser praticado por qualquer funcionário público, independentemente de trabalhar em órgão fazendário. Na modalidade de exigir tributo ou contribuição social que “sabe ou deveria saber indevido”, o tipo admite dolo direto e dolo eventual. Além disso, pelo art. 316, § 2º, há forma qualificada se o agente desvia, em proveito próprio ou de outrem, o que arrecadou indevidamente para recolher aos cofres públicos.",
  "pegadinha": "Induzir o candidato a pensar que só servidor fazendário pratica excesso de exação ou que o tipo seria mera qualificadora da concussão.",
  "conhecimento": "O art. 316, §§ 1º e 2º, do Código Penal prevê delito autônomo praticável por qualquer funcionário público, com dolo eventual na cobrança indevida e forma qualificada no desvio do valor arrecadado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-09",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação",
  "subassunto": "Cabimento de tentativa nas formas omissivas e na forma comissiva (art. 319 do CP)",
  "dificuldade": 5,
  "raciocinio": "Separar as condutas omissivas (retardar e deixar de praticar, sem tentativa) da conduta comissiva (praticar contra lei, que admite tentativa).",
  "enunciado": "Na prevaricação, crime formal que exige o fim especial de satisfazer interesse ou sentimento pessoal, a tentativa é incabível tanto nas modalidades omissivas de retardar ou deixar de praticar ato de ofício quanto na modalidade comissiva de praticá-lo contra disposição expressa de lei.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A prevaricação, prevista no art. 319 do Código Penal, é crime formal e exige o especial fim de satisfazer interesse ou sentimento pessoal. Nas condutas omissivas de retardar ou deixar de praticar ato de ofício, não cabe tentativa porque são omissões próprias e unissubsistentes. No entanto, na modalidade comissiva de praticar ato de ofício contra disposição expressa de lei, a execução pode ser fracionada, motivo pelo qual a tentativa é plenamente admitida.",
  "pegadinha": "Estender a vedação à tentativa, válida só para as formas omissivas da prevaricação, também para a forma comissiva.",
  "conhecimento": "Na prevaricação (art. 319 do Código Penal), não cabe tentativa nas formas omissivas, mas admite-se tentativa na modalidade comissiva de praticar ato contra disposição expressa de lei.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-10",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Elemento subjetivo, objeto material apto e sujeito ativo (art. 319-A do CP)",
  "dificuldade": 5,
  "raciocinio": "Lembrar que o art. 319-A dispensa fim especial de agir, exige aparelho apto a comunicar e refere-se apenas a “preso”, excluindo hospital de custódia.",
  "enunciado": "A prevaricação imprópria prescinde de fim especial de agir e não admite tentativa, mas o fato é atípico se o aparelho for absolutamente inapto à comunicação ou se a omissão partir de diretor de hospital de custódia e tratamento psiquiátrico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No art. 319-A do Código Penal, basta o dolo de deixar de cumprir o dever de vedar ao preso o acesso a aparelho de comunicação, sem exigir interesse ou sentimento pessoal, e não cabe tentativa por ser crime omissivo próprio. O tipo exige que o aparelho permita a comunicação com outros presos ou com o ambiente externo, de modo que um equipamento totalmente danificado torna o fato atípico. Como a norma menciona expressamente “preso”, não alcança o diretor de hospital de custódia e tratamento psiquiátrico, onde há pessoas em medida de segurança.",
  "pegadinha": "Fazer o candidato achar que a prevaricação imprópria exige o mesmo fim especial da prevaricação própria ou que também abrange hospitais de custódia.",
  "conhecimento": "O art. 319-A do Código Penal dispensa finalidade específica, não admite tentativa, exige aparelho apto à comunicação e não alcança diretor de hospital de custódia e tratamento psiquiátrico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-11",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Violência arbitrária",
  "subassunto": "Concurso de crimes e cumulação de penas (art. 322 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir o preceito secundário do art. 322 do Código Penal: a pena soma-se à da violência, sem absorção.",
  "enunciado": "Se um agente público, a pretexto de exercer a função, agride fisicamente um cidadão e lhe causa lesão corporal, a pena do crime de violência arbitrária prevista no art. 322 do Código Penal absorve a sanção correspondente à violência física praticada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 322 do Código Penal tipifica a conduta de praticar violência no exercício de função ou a pretexto de exercê-la, cominando detenção de seis meses a três anos, além da pena correspondente à violência. Isso significa que a lei determina a soma das sanções em concurso material obrigatório, e não a absorção do crime de lesão corporal. Assim, o agente responde tanto pela violência arbitrária quanto pelo resultado violento causado à vítima.",
  "pegadinha": "Trocar a regra legal expressa de soma das penas pela ideia intuitiva de que o crime funcional mais específico absorveria a lesão corporal.",
  "conhecimento": "No crime de violência arbitrária (art. 322 do Código Penal), aplica-se a pena do delito cumulativamente com a pena correspondente à violência praticada.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-11-12",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Abandono de função",
  "subassunto": "Figuras qualificadas: prejuízo público versus faixa de fronteira (art. 323, §§ 1º e 2º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Comparar as penas e os requisitos dos §§ 1º e 2º do art. 323 do Código Penal: faixa de fronteira tem pena mais grave e dispensa prejuízo público.",
  "enunciado": "No crime de abandono de função, a qualificadora aplicável quando o fato ocorre em lugar compreendido na faixa de fronteira comina pena mais severa do que a prevista para o caso de prejuízo público e independe da demonstração desse prejuízo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 323 do Código Penal prevê detenção de quinze dias a um mês, ou multa, para o abandono de função na forma simples. Se do fato resultar prejuízo público, o § 1º eleva a pena para detenção de três meses a um ano, e multa. Já o § 2º, aplicável quando o abandono ocorre em lugar compreendido na faixa de fronteira, estabelece pena ainda maior, de um a três anos de detenção, e multa, sem exigir que fique comprovado prejuízo público concreto.",
  "pegadinha": "Explorar a intuição de que um prejuízo público efetivo geraria pena maior do que o simples abandono em área de fronteira sem dano demonstrado.",
  "conhecimento": "No art. 323 do Código Penal, o abandono de função em faixa de fronteira (§ 2º) tem pena mais grave do que a forma com prejuízo público (§ 1º) e não exige prova desse prejuízo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-01",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato mediante erro de outrem",
  "subassunto": "Dolo subsequente e momento consumativo (art. 313 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar se o art. 313 admite dolo subsequente e em que momento o crime se consuma.",
  "enunciado": "No exercício do cargo, Carlos recebeu quantia entregue por equívoco espontâneo de contribuinte, supondo-a correta; ao notar o erro, apoderou-se do valor, caso em que o peculato mediante erro de outrem se configurou e se consumou no próprio ato do recebimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No peculato mediante erro de outrem (art. 313 do CP), o dolo pode surgir depois do recebimento, quando o servidor descobre o engano e decide ficar com o valor. Porém, trata-se de crime material, que não se consuma quando o dinheiro é entregue por engano. A consumação só ocorre no momento posterior em que o funcionário efetivamente se apropria do bem e passa a agir como dono.",
  "pegadinha": "Confundir a admissibilidade do dolo subsequente com uma suposta consumação antecipada já no ato do recebimento.",
  "conhecimento": "O peculato mediante erro de outrem (art. 313 do CP) admite dolo subsequente, mas é crime material que se consuma apenas com a apropriação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-02",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato mediante erro de outrem",
  "subassunto": "Recebimento fora do exercício do cargo (art. 313 x art. 169 do CP)",
  "dificuldade": 5,
  "raciocinio": "Observar se o servidor recebeu o valor no exercício do cargo ou em relação particular fora da função.",
  "enunciado": "O servidor público que, fora do exercício do cargo, recebe de conhecido valor excedente entregue por equívoco deste para quitar guia pública e se apropria da diferença responde por apropriação de coisa havida por erro, ficando afastado o peculato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para existir peculato mediante erro de outrem (art. 313 do CP), a lei exige que o funcionário receba o dinheiro ou a utilidade no exercício do cargo. Se o valor lhe foi entregue por amizade ou favor pessoal, sem relação com suas atribuições na repartição, não há crime funcional. Nesse caso, ficar com o dinheiro entregue por engano configura o crime comum de apropriação de coisa havida por erro (art. 169, 1ª parte, do CP).",
  "pegadinha": "Supor que a simples condição de servidor público e o destino público da guia bastam para caracterizar peculato.",
  "conhecimento": "Sem recebimento no exercício do cargo, a apropriação de valor entregue por equívoco configura art. 169, 1ª parte, e não art. 313 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-03",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Extravio, sonegação ou inutilização de livro ou documento",
  "subassunto": "Sujeito ativo sem dever de guarda (art. 314 x art. 337 do CP)",
  "dificuldade": 5,
  "raciocinio": "Conferir se o servidor detinha a guarda do documento em razão do cargo, requisito indispensável do art. 314 do CP.",
  "enunciado": "O servidor público que, sem deter a guarda do documento oficial em razão do cargo, o inutiliza parcialmente de modo doloso incorre no crime funcional de extravio, sonegação ou inutilização de livro ou documento, consumado independentemente de prejuízo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O delito do art. 314 do CP não pode ser praticado por qualquer servidor, pois a lei exige que o agente tenha a guarda do livro oficial ou do documento em razão do cargo. Quando um funcionário sem essa atribuição funcional inutiliza o documento, afasta-se o art. 314 e aplica-se o art. 337 do CP. Embora o art. 314 realmente seja crime formal e abranja inutilização parcial, falta aqui o requisito especial do sujeito ativo.",
  "pegadinha": "Ignorar a exigência da guarda funcional e focar apenas na inutilização dolosa e na natureza formal do art. 314.",
  "conhecimento": "O art. 314 do CP exige funcionário com a guarda do documento em razão do cargo; ausente esse vínculo, incide o art. 337 do CP.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-04",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Extravio, sonegação ou inutilização de livro ou documento",
  "subassunto": "Subsidiariedade expressa e ausência de modalidade culposa (art. 314 do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar a cláusula de subsidiariedade expressa no preceito secundário do art. 314 e a inexistência de forma culposa.",
  "enunciado": "O crime de extravio, sonegação ou inutilização de livro ou documento possui natureza expressamente subsidiária e não admite forma culposa, de modo que o descarte negligente de documento oficial pelo servidor que o guarda em razão do cargo constitui fato penalmente atípico.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 314 do CP prevê expressamente que a pena só se aplica se o fato não constituir crime mais grave, o que o torna um delito subsidiário. Além disso, esse tipo penal pune exclusivamente a conduta dolosa, não existindo modalidade culposa prevista em lei. Por isso, se o servidor perder ou descartar o documento oficial apenas por descuido, o fato é atípico na esfera penal, ainda que possa gerar punição administrativa.",
  "pegadinha": "Achar que a negligência do servidor encarregado da guarda configuraria modalidade culposa do art. 314, à semelhança do peculato culposo.",
  "conhecimento": "O art. 314 do CP é crime expressamente subsidiário e somente punido a título de dolo, sendo atípico o extravio culposo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-05",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Emprego irregular de verbas ou rendas públicas",
  "subassunto": "Norma penal em branco homogênea e alcance do termo lei (art. 315 do CP)",
  "dificuldade": 5,
  "raciocinio": "Lembrar que a expressão lei no art. 315 abrange apenas normas legais e constitucionais, não atos infralegais.",
  "enunciado": "O crime de emprego irregular de verbas ou rendas públicas exige aplicação diversa da estabelecida em lei em sentido estrito ou na Constituição, sendo atípica a conduta do gestor que aplica verba pública em prol da própria Administração em desacordo somente com portaria ou decreto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 315 do CP é norma penal em branco homogênea porque exige verificar em outra lei qual era o destino correto do dinheiro público. A expressão “lei” inclui leis ordinárias, leis complementares e a Constituição, mas não alcança atos administrativos infralegais como decretos ou portarias. Assim, se o gestor destina a verba à própria Administração violando apenas uma portaria ou decreto, o fato não configura esse crime.",
  "pegadinha": "Desconfiar da palavra “somente” e imaginar que o descumprimento de decreto ou portaria também tipificaria o art. 315.",
  "conhecimento": "O art. 315 do CP exige violação a destinação prevista em lei ou na Constituição, não alcançando o descumprimento exclusivo de decreto ou portaria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-06",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Emprego irregular de verbas ou rendas públicas",
  "subassunto": "Distinção do peculato-desvio, consumação material e tentativa (art. 315 do CP)",
  "dificuldade": 5,
  "raciocinio": "Separar a tipificação correta da classificação de consumação (crime material que admite tentativa).",
  "enunciado": "O ordenador de despesas que aplica recursos previstos em lei orçamentária para saúde na reforma de escola pública, em prol da própria Administração, pratica emprego irregular de verbas públicas, delito formal que prescinde da efetiva aplicação e não admite tentativa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Desviar verba prevista em lei para outra finalidade da própria Administração realmente configura emprego irregular de verbas públicas (art. 315 do CP), e não peculato. Contudo, trata-se de crime material, que exige a efetiva aplicação irregular da verba para se consumar, ainda que sem prejuízo ao erário. Por permitir o fracionamento da execução, esse delito admite tentativa, como ocorre quando uma decisão judicial impede o uso da verba antes da efetiva aplicação.",
  "pegadinha": "Acertar a diferença entre peculato e emprego irregular de verbas e deixar passar a classificação incorreta quanto à consumação e à tentativa.",
  "conhecimento": "O emprego irregular de verbas públicas (art. 315 do CP) é crime material que se consuma com a efetiva aplicação diversa e admite tentativa.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-07",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Ausência de especial fim de agir e atipicidade por aparelho inapto (art. 319-A do CP)",
  "dificuldade": 5,
  "raciocinio": "Checar que o art. 319-A dispensa o fim de satisfazer interesse ou sentimento pessoal e exige aparelho apto à comunicação.",
  "enunciado": "A prevaricação imprópria dispensa especial fim de agir para satisfazer interesse ou sentimento pessoal, mas configura fato atípico se o aparelho telefônico cujo acesso o agente deixou de vedar ao preso for absolutamente inapto à comunicação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na prevaricação própria (art. 319 do CP), a lei exige que o servidor aja para satisfazer interesse ou sentimento pessoal, mas essa finalidade especial não existe na prevaricação imprópria (art. 319-A do CP), em que basta o dolo de omitir o dever de vedar o acesso. Além disso, o tipo exige que o aparelho permita a comunicação do preso com outros detentos ou com o meio externo. Se o telefone estiver inutilizado e absolutamente incapaz de comunicar, a conduta é penalmente atípica.",
  "pegadinha": "Estender ao art. 319-A o especial fim de agir do art. 319 ou achar que qualquer aparelho telefônico quebrado consuma o crime.",
  "conhecimento": "A prevaricação imprópria (art. 319-A do CP) dispensa especial fim de agir, mas exige aparelho apto à comunicação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-08",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Sujeito ativo e situação do preso e do diretor de hospital de custódia (art. 319-A do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar quem pode ser sujeito ativo do art. 319-A e a restrição legal ao conceito de preso.",
  "enunciado": "O preso flagrado com celular no cárcere não responde por prevaricação imprópria, mas por falta disciplinar grave; já o diretor de hospital de custódia e tratamento psiquiátrico que deixa de vedar acesso de internado a telefone incorre no art. 319-A do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O preso encontrado com telefone na cela não pratica o crime do art. 319-A do CP, pois o tipo pune a omissão do agente público, restando ao detento a falta disciplinar grave (art. 50, VII, da Lei nº 7.210/1984). Entretanto, como a lei penal fala expressamente em “preso”, esse delito não se aplica ao diretor de hospital de custódia e tratamento psiquiátrico. Nesses estabelecimentos há internados em cumprimento de medida de segurança, e não presos em sentido técnico.",
  "pegadinha": "Equiparar hospital de custódia e tratamento psiquiátrico a penitenciária para ampliar o sujeito ativo do art. 319-A.",
  "conhecimento": "O art. 319-A do CP restringe-se ao acesso de preso, não alcançando o diretor de hospital de custódia e tratamento psiquiátrico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-09",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Conceito de funcionário público para efeitos penais",
  "subassunto": "Equiparação legal versus munus público (art. 327, § 1º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Distinguir o agente equiparado de empresa conveniada do particular investido em munus público.",
  "enunciado": "Embora o médico vinculado a hospital privado conveniado ao sistema público de saúde seja equiparado a funcionário público para fins penais ao exigir honorários indevidos, essa mesma equiparação alcança o depositário judicial nomeado pelo juízo para a guarda de bens litigiosos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem trabalha em hospital privado conveniado para prestar serviço típico do sistema público de saúde equipara-se a funcionário público pelo art. 327, § 1º, do CP, podendo responder por concussão ao exigir pagamento indevido. Já o depositário judicial não ocupa cargo, emprego ou função pública, mas exerce um encargo atribuído pelo juiz chamado munus público. Por isso, segundo o entendimento do STJ, o depositário judicial não é funcionário público para efeitos penais.",
  "pegadinha": "Confundir função pública, que gera equiparação penal, com munus público judicial, que não torna o agente funcionário público.",
  "conhecimento": "O detentor de munus público, como o depositário judicial, não é considerado funcionário público para fins penais (art. 327 do CP).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-10",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Modificação ou alteração não autorizada de sistema de informações",
  "subassunto": "Sujeito ativo, ausência de fim específico e causa de aumento (art. 313-B do CP)",
  "dificuldade": 5,
  "raciocinio": "Comparar o art. 313-B com o art. 313-A quanto à autorização de acesso, ao elemento subjetivo e à majorante.",
  "enunciado": "Diferentemente da inserção de dados falsos, a modificação não autorizada de sistema pode ser praticada por qualquer funcionário público, prescinde de fim específico e tem pena aumentada de um terço até a metade se resultar dano à Administração ou ao administrado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Enquanto o art. 313-A do CP exige funcionário autorizado e a finalidade de obter vantagem indevida ou causar dano, o art. 313-B do CP alcança qualquer funcionário público que modifique ou altere sistema ou programa sem autorização competente. Esse crime também não exige nenhuma finalidade específica, bastando o dolo, e se consuma mesmo sem prejuízo. Porém, se da conduta resultar dano material ou moral para a Administração ou para o administrado, o parágrafo único aumenta a pena de um terço até a metade.",
  "pegadinha": "Trocar os requisitos dos arts. 313-A e 313-B ou suspeitar da expressão “qualquer funcionário público” em um crime funcional.",
  "conhecimento": "O art. 313-B do CP admite qualquer funcionário público, dispensa fim específico e tem majorante de 1/3 até 1/2 caso sobrevenha dano.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-11",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato-furto",
  "subassunto": "Exigência de prevalecimento da facilidade funcional (art. 312, § 1º, do CP)",
  "dificuldade": 5,
  "raciocinio": "Verificar se o servidor usou a facilidade proporcionada pelo cargo para subtrair ou se agiu como particular comum.",
  "enunciado": "Se um servidor público arromba, fora do expediente e sem se valer de qualquer facilidade do cargo, o depósito de órgão distinto para subtrair bens apreendidos, responde por peculato-furto, cuja consumação ocorre com a inversão da posse, ainda que breve e não pacífica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O peculato-furto (art. 312, § 1º, do CP) é crime funcional impróprio e somente se configura quando o servidor se aproveita da facilidade que o cargo lhe oferece para subtrair o bem. Se ele precisou arrombar um depósito de outro órgão sem usar nenhuma vantagem ou acesso ligado à sua função, agiu como qualquer particular. Nesse caso, afasta-se o peculato e o agente responde pelo crime comum de furto qualificado pelo rompimento de obstáculo (art. 155, § 4º, I, do CP).",
  "pegadinha": "Confundir o fato de o autor ser servidor público e o bem estar apreendido em repartição com o requisito de se valer da facilidade do cargo.",
  "conhecimento": "Sem prevalecimento da facilidade funcional, a subtração mediante arrombamento praticada por servidor configura furto qualificado, não peculato-furto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-12-12",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação",
  "subassunto": "Tentativa nas modalidades comissiva e omissiva e consumação formal (art. 319 do CP)",
  "dificuldade": 5,
  "raciocinio": "Diferenciar as condutas omissivas próprias (sem tentativa) da conduta comissiva (admite tentativa) no art. 319.",
  "enunciado": "Na prevaricação, a tentativa somente é cabível na forma comissiva de praticar ato de ofício contra disposição expressa de lei, sendo incabível nas formas omissivas, e a consumação independe do alcance do interesse ou sentimento pessoal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A prevaricação (art. 319 do CP) reúne condutas omissivas — retardar ou deixar de praticar ato de ofício — e uma conduta comissiva — praticar o ato contra disposição expressa de lei. Nas formas omissivas, o crime é unissubsistente e não admite tentativa, pois ou o servidor se omite e o delito já se consuma, ou cumpre o dever normalmente. Já na forma comissiva, a execução pode ser interrompida antes de terminar, cabendo tentativa, e em todas as modalidades o delito é formal, dispensando que o agente alcance o interesse ou sentimento pessoal.",
  "pegadinha": "Achar que a prevaricação nunca admite tentativa ou que a palavra “somente” tornaria a afirmação incorreta.",
  "conhecimento": "Na prevaricação (art. 319 do CP), só a forma comissiva admite tentativa, e a consumação independe de se atingir o interesse ou sentimento pessoal.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-01",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Corrupção ativa internacional",
  "subassunto": "Iniciativa do pedido",
  "dificuldade": 5,
  "raciocinio": "Identifique quem recebeu a vantagem e qual ato se pretendia obter.",
  "enunciado": "Um exportador atendeu ao pedido de um fiscal estrangeiro e entregou dinheiro ao irmão dele para que o fiscal omitisse a inspeção de uma carga destinada à exportação. Sem oferta ou promessa prévia do exportador, fica afastada a corrupção ativa internacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 337-B do Código Penal também pune dar a vantagem indevida. A entrega pode ser feita a terceiro, mesmo que o pedido tenha partido do fiscal.",
  "pegadinha": "Exigir que a iniciativa parta do particular.",
  "conhecimento": "Dar é conduta autônoma no art. 337-B.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-02",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Corrupção ativa internacional",
  "subassunto": "Oferta recusada e ação penal",
  "dificuldade": 5,
  "raciocinio": "Separe a aceitação da oferta das condições para a ação penal.",
  "enunciado": "Por meio de um despachante, um importador ofereceu uma viagem a fiscal estrangeiro para que atrasasse a inspeção de carga importada. Apesar da recusa do fiscal, consumou-se a corrupção ativa internacional, cuja ação penal prescinde de representação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A oferta chegou ao fiscal, o que basta para a consumação nessa modalidade. O art. 337-B do Código Penal não exige representação, de modo que se aplica a regra do art. 100, § 1º.",
  "pegadinha": "Confundir a recusa com a interrupção da execução.",
  "conhecimento": "A oferta conhecida pelo destinatário consuma o delito de ação pública incondicionada.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-03",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Corrupção ativa internacional",
  "subassunto": "Ato regular e aumento de pena",
  "dificuldade": 5,
  "raciocinio": "Verifique se houve infração funcional na prática do ato.",
  "enunciado": "Por força de promessa de vantagem indevida, agente público estrangeiro emitiu, no prazo e com observância de todos os deveres funcionais, licença de exportação devida ao requerente. Incide sobre a pena do corruptor o aumento de um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 337-B, parágrafo único, do Código Penal exige violação de dever funcional quando o ato é praticado. O aumento também alcança o atraso ou a omissão provocados pela vantagem ou promessa. Nenhuma dessas situações ocorreu.",
  "pegadinha": "Aplicar o aumento só porque a promessa produziu o efeito pretendido.",
  "conhecimento": "A prática regular e pontual do ato não aciona a majorante.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-04",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Corrupção ativa internacional",
  "subassunto": "Tentativa e competência",
  "dificuldade": 5,
  "raciocinio": "Observe o destino da mensagem e o ponto em que a execução foi interrompida.",
  "enunciado": "Um exportador enviou do País uma carta a um fiscal estrangeiro no exterior, com oferta de propina para que omitisse a inspeção de carga exportada. Interceptada a carta antes de chegar ao destinatário, compete à Justiça Federal julgar a tentativa de corrupção ativa internacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A oferta escrita não chegou ao fiscal por motivo alheio à vontade do autor, conforme os arts. 14, II, e 337-B do Código Penal. A convenção promulgada pelo Decreto 3.678/2000 abrange a conduta em seu art. 1º. A execução começou no País e a oferta deveria chegar ao exterior, hipótese do art. 109, V, da Constituição.",
  "pegadinha": "Ignorar o destino da oferta frustrada ao definir a competência.",
  "conhecimento": "O resultado previsto para o exterior conta mesmo quando não ocorre.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-05",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Tráfico de influência internacional",
  "subassunto": "Solicitação em favor de terceiro",
  "dificuldade": 5,
  "raciocinio": "Distinga o pedido de promessa da obtenção do benefício.",
  "enunciado": "Um consultor pediu a um importador que prometesse pagar uma comissão a terceiro, a pretexto de influir na decisão de fiscal estrangeiro sobre o desembaraço da carga importada. A recusa do importador não impediu a consumação do tráfico de influência internacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 337-C do Código Penal alcança o pedido de promessa em favor de outra pessoa. Na modalidade solicitar, o crime se completa com o pedido, ainda que o destinatário o rejeite.",
  "pegadinha": "Exigir que o importador assuma o compromisso solicitado.",
  "conhecimento": "A solicitação pode ter por objeto uma promessa em favor de terceiro.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-06",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Tráfico de influência internacional",
  "subassunto": "Destino insinuado da vantagem",
  "dificuldade": 5,
  "raciocinio": "Identifique o fundamento do aumento antes de aplicar a fração.",
  "enunciado": "Ao cobrar para supostamente influir na emissão de licença de importação por agente público estrangeiro, um particular insinuou que dividiria a quantia com o agente. Mesmo sem repasse, a pena pelo tráfico de influência internacional aumenta em um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 337-C, parágrafo único, do Código Penal prevê aumento de metade pela própria insinuação. A fração de um terço pertence à corrupção ativa internacional, nas hipóteses do art. 337-B, parágrafo único.",
  "pegadinha": "Trocar as frações de aumento dos dois crimes.",
  "conhecimento": "A insinuação de partilha basta para o aumento de metade.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-07",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Tráfico de influência internacional",
  "subassunto": "Obtenção de promessa",
  "dificuldade": 5,
  "raciocinio": "Confira qual foi o resultado efetivamente obtido.",
  "enunciado": "Na modalidade obter, o tráfico de influência em transação comercial internacional pode consumar-se quando o agente consegue apenas a promessa de vantagem a pretexto de influir em ato funcional de servidor estrangeiro, ainda que o pagamento jamais ocorra.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 337-C do Código Penal admite como resultado a própria promessa. Se o agente já conseguiu o compromisso, a falta de pagamento não impede a consumação.",
  "pegadinha": "Confundir a obtenção da promessa com seu cumprimento.",
  "conhecimento": "Na modalidade obter, tanto a vantagem quanto sua promessa podem constituir o resultado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-08",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Funcionário público estrangeiro",
  "subassunto": "Conceito direto e equiparação",
  "dificuldade": 5,
  "raciocinio": "Localize cada vínculo no caput ou no parágrafo único.",
  "enunciado": "Para efeitos penais, tanto quem exerce função pública transitória e gratuita em representação diplomática estrangeira quanto quem ocupa emprego em organização pública internacional são funcionários públicos estrangeiros por equiparação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O primeiro vínculo já está na definição direta do art. 337-D do Código Penal, mesmo sem remuneração ou permanência. O segundo entra por equiparação, prevista no parágrafo único.",
  "pegadinha": "Atribuir o mesmo fundamento legal a dois vínculos abrangidos pela norma.",
  "conhecimento": "A função pública em representação diplomática integra o conceito do caput.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-09",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Funcionário público estrangeiro",
  "subassunto": "Controle indireto e contrato",
  "dificuldade": 5,
  "raciocinio": "Identifique se há controle societário ou mera prestação de serviços.",
  "enunciado": "Para a equiparação penal a funcionário público estrangeiro, o vínculo de emprego com sociedade sob controle indireto de governo estrangeiro equivale ao mantido com sociedade sem controle estatal que apenas executa, por contrato com esse governo, atividade pública típica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 337-D, parágrafo único, do Código Penal inclui o controle indireto. O simples contrato de prestação de serviços não coloca a contratada sob controle estatal nem estende essa condição aos empregados.",
  "pegadinha": "Tratar a contratação como se fosse controle da sociedade.",
  "conhecimento": "A equiparação por vínculo empresarial exige controle público estrangeiro direto ou indireto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-10",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção",
  "subassunto": "Benefício compartilhado",
  "dificuldade": 5,
  "raciocinio": "Examine a finalidade da oferta e a autonomia da responsabilidade da pessoa jurídica.",
  "enunciado": "Um diretor ofereceu vantagem indevida a agente público estrangeiro em benefício conjunto de duas sociedades. A responsabilidade objetiva da sociedade que ele dirigia, nas esferas administrativa e civil, independe da responsabilização pessoal do diretor.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A oferta é ato lesivo previsto no art. 5º, I, da Lei 12.846/2013. Os arts. 2º e 3º, §§ 1º e 2º, admitem benefício compartilhado e separam a responsabilidade da sociedade da culpa individual do dirigente.",
  "pegadinha": "Exigir condenação do dirigente quando o benefício é compartilhado.",
  "conhecimento": "A pessoa jurídica responde objetivamente mesmo sem benefício exclusivo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-11",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção",
  "subassunto": "Base de cálculo da multa",
  "dificuldade": 5,
  "raciocinio": "Compare o ano da infração com o da abertura do processo.",
  "enunciado": "Uma sociedade praticou ato lesivo à administração estrangeira em 2022 e passou a responder a processo administrativo em 2025. Disponíveis os dados de todos os exercícios anuais, a multa percentual incide sobre o faturamento bruto de 2021, excluídos os tributos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 6º, I, da Lei 12.846/2013 toma como referência a instauração do processo. O exercício anterior a 2025 é 2024, e os tributos são excluídos da base.",
  "pegadinha": "Usar o exercício anterior ao ato lesivo.",
  "conhecimento": "A data de abertura do processo determina o exercício de referência.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-13-12",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Lei Anticorrupção",
  "subassunto": "Dissolução judicial",
  "dificuldade": 5,
  "raciocinio": "Verifique se a finalidade da constituição e a habitualidade são requisitos cumulativos.",
  "enunciado": "Comprovado que uma sociedade foi constituída para ocultar a identidade dos beneficiários de ato lesivo à administração pública estrangeira, a dissolução compulsória em juízo prescinde de prova de uso habitual da personalidade jurídica para facilitar ilícitos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 19, III e § 1º, da Lei 12.846/2013 prevê duas hipóteses independentes. A finalidade de ocultação na criação da sociedade basta, ainda que só se tenha demonstrado um ato lesivo.",
  "pegadinha": "Somar requisitos de hipóteses alternativas.",
  "conhecimento": "A finalidade de ocultação pode justificar a dissolução sem habitualidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-01",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Funcionário público",
  "subassunto": "Equiparação por convênio",
  "dificuldade": 5,
  "raciocinio": "Identifique a natureza da atividade e o vínculo da prestadora.",
  "enunciado": "Uma técnica executa atividade típica da administração pública como empregada de prestadora privada vinculada ao poder público apenas por convênio. A equiparação penal da técnica a funcionário público prescinde de contrato de prestação de serviços.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 327, § 1º, do Código Penal inclui a prestadora conveniada. A técnica executa justamente a atividade típica que motivou o convênio.",
  "pegadinha": "Confundir convênio com requisito adicional ao contrato.",
  "conhecimento": "Contrato e convênio são vínculos alternativos para essa equiparação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-02",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Crimes funcionais",
  "subassunto": "Peculato-desvio e classificação",
  "dificuldade": 5,
  "raciocinio": "Verifique a posse anterior e o efeito de retirar a qualidade funcional.",
  "enunciado": "Um servidor desvia, para revenda em benefício de um parente, mercadorias apreendidas sob sua guarda em razão do cargo. O peculato-desvio assim praticado é crime funcional próprio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 312 do Código Penal alcança o desvio em benefício de terceiro. O peculato é funcional impróprio, pois, sem a qualidade funcional, a conduta ainda pode configurar crime comum.",
  "pegadinha": "A classificação pode estar errada mesmo com a modalidade de peculato bem identificada.",
  "conhecimento": "Na prevaricação, crime funcional próprio, a retirada da qualidade funcional torna o fato atípico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-03",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Peculato",
  "subassunto": "Recebimento por erro de terceiro",
  "dificuldade": 5,
  "raciocinio": "Localize o erro em relação ao momento da apropriação.",
  "enunciado": "Ao receber documentos no protocolo, um servidor encontra no envelope dinheiro ali incluído por engano pelo remetente. Só depois de identificar o equívoco decide ficar com a quantia. Configura-se peculato-apropriação do art. 312 do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O dinheiro chegou ao servidor por erro de quem preparou o envelope. A apropriação posterior se enquadra no art. 313 do Código Penal, que trata especificamente dessa forma de recebimento.",
  "pegadinha": "O recebimento em serviço também está presente na modalidade especial.",
  "conhecimento": "A origem equivocada da entrega distingue o peculato mediante erro de outrem.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-04",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Uso de bem público",
  "subassunto": "Regra especial para prefeito",
  "dificuldade": 5,
  "raciocinio": "Verifique quem usou o bem e a quem o uso favoreceu.",
  "enunciado": "Um prefeito utiliza indevidamente uma máquina municipal para nivelar o terreno particular de um amigo. Ainda que tenha planejado desde o início devolver a mesma máquina intacta e assim o faça, a conduta é penalmente típica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 1º, II, do Decreto-Lei 201/1967 pune o uso indevido de bem público pelo prefeito em benefício próprio ou alheio. O benefício do amigo basta mesmo com a devolução da máquina.",
  "pegadinha": "Aplicar ao prefeito a regra geral sobre uso passageiro de bem infungível.",
  "conhecimento": "O tipo especial alcança o próprio uso indevido em proveito de terceiro.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-05",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Excesso de exação",
  "subassunto": "Desvio da arrecadação indevida",
  "dificuldade": 5,
  "raciocinio": "Observe se a quantia era devida e para onde deveria seguir.",
  "enunciado": "Um fiscal exige contribuição social que sabe indevida e recebe a quantia para recolhê-la aos cofres públicos. Ao desviá-la em benefício exclusivo de terceiro, pratica a forma qualificada de excesso de exação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 316, § 2º, do Código Penal trata do desvio de valor recebido indevidamente para recolhimento público. A vantagem pode ficar toda com outra pessoa.",
  "pegadinha": "A destinação a terceiro também aparece no peculato-desvio.",
  "conhecimento": "A origem indevida da cobrança distingue essa hipótese do desvio de receita regularmente recebida.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-06",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Guarda de documentos",
  "subassunto": "Inutilização parcial",
  "dificuldade": 5,
  "raciocinio": "Distinga a origem do documento da razão de sua guarda.",
  "enunciado": "Um servidor inutiliza deliberadamente apenas parte de um documento particular sob sua guarda em razão do cargo. Para a incidência do art. 314 do Código Penal, a inutilização parcial exige que o documento seja oficial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 314 do Código Penal exige caráter oficial do livro e abrange qualquer documento sob guarda funcional. A inutilização pode atingir só parte dele.",
  "pegadinha": "Estender ao documento a restrição prevista para o livro.",
  "conhecimento": "A guarda em razão do cargo pode recair sobre documento particular.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-07",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Prevaricação imprópria",
  "subassunto": "Alcance da comunicação e finalidade",
  "dificuldade": 5,
  "raciocinio": "Examine o dever do agente e os destinos possíveis da comunicação.",
  "enunciado": "Um agente encarregado de impedir o acesso de presos a rádios deliberadamente deixa um preso acessar um rádio que só permite comunicação com presos de outra cela. A configuração de prevaricação imprópria prescinde de interesse ou sentimento pessoal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 319-A do Código Penal inclui a comunicação entre presos. Basta a omissão intencional de quem devia impedir o acesso. A finalidade pessoal é exigida na prevaricação comum, prevista no art. 319.",
  "pegadinha": "Exigir comunicação externa ou importar a finalidade da prevaricação comum.",
  "conhecimento": "A comunicação apenas interna também está abrangida pelo tipo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-08",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Violência arbitrária",
  "subassunto": "Pretexto funcional e lesão",
  "dificuldade": 5,
  "raciocinio": "Confira como o Código Penal trata a pena da lesão.",
  "enunciado": "Um agente público de folga, a pretexto de realizar uma fiscalização, agride um pedestre e lhe causa lesão corporal. Na disciplina da violência arbitrária no Código Penal, a pena desse delito absorve a correspondente à lesão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 322 do Código Penal abrange a violência praticada a pretexto de exercer a função. A pena pela lesão se soma à da violência arbitrária.",
  "pegadinha": "Confundir a violência prevista no tipo com a absorção da lesão.",
  "conhecimento": "A pena correspondente à violência é cumulativa.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-09",
  "materia": "penal",
  "aula": "penal-10",
  "topico": "Abandono de função",
  "subassunto": "Qualificadoras independentes",
  "dificuldade": 5,
  "raciocinio": "Verifique se local e resultado precisam coexistir.",
  "enunciado": "Fora das hipóteses legais, um servidor abandona o cargo público em local situado na faixa de fronteira. A substituição imediata, que evitou todo prejuízo público, não afasta a forma qualificada do delito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 323, § 2º, do Código Penal prevê uma qualificadora pelo local do fato. O prejuízo público constitui outra qualificadora, prevista no § 1º.",
  "pegadinha": "Somar requisitos de parágrafos autônomos.",
  "conhecimento": "A qualificadora territorial independe de prejuízo público.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-10",
  "materia": "penal",
  "aula": "penal-11",
  "topico": "Desobediência",
  "subassunto": "Requisição em investigação de organização criminosa",
  "dificuldade": 5,
  "raciocinio": "Identifique a autoridade requisitante e o objeto da omissão.",
  "enunciado": "No curso de investigação de organização criminosa, o responsável por um cadastro omite deliberadamente parte dos dados regularmente requisitados pelo delegado de polícia. A entrega parcial atrai o crime de desobediência do Código Penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 21 da Lei 12.850/2013 pune tanto a recusa quanto a omissão de dados requisitados pelo delegado nessa investigação. A entrega incompleta deliberada se enquadra na regra especial.",
  "pegadinha": "Reservar o crime especial à recusa total.",
  "conhecimento": "Omitir dados requisitados também é conduta prevista no tipo especial.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-11",
  "materia": "penal",
  "aula": "penal-13",
  "topico": "Sigilo de proposta",
  "subassunto": "Oportunidade de acesso por terceiro",
  "dificuldade": 5,
  "raciocinio": "Distinga a leitura pessoal da criação deliberada de oportunidade.",
  "enunciado": "Em concorrência pública, o servidor responsável pelas propostas sigilosas permite deliberadamente que um concorrente leia a proposta de outro antes da abertura oficial. A violação do sigilo prescinde de que o próprio servidor conheça o teor da proposta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 337-J do Código Penal também pune quem dá a outra pessoa a oportunidade de conhecer a proposta sigilosa. O servidor pode criar essa oportunidade sem ler o conteúdo.",
  "pegadinha": "Exigir que o servidor tenha sido o primeiro a acessar a proposta.",
  "conhecimento": "Proporcionar a terceiro a oportunidade de devassar o sigilo é conduta autônoma.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-especial-14-12",
  "materia": "penal",
  "aula": "penal-12",
  "topico": "Denunciação caluniosa",
  "subassunto": "Distinção da calúnia e ação penal",
  "dificuldade": 5,
  "raciocinio": "Verifique o efeito da imputação e a iniciativa da ação penal.",
  "enunciado": "Uma pessoa provoca a instauração de inquérito policial ao atribuir um furto a um vizinho que sabe inocente. Assim como na calúnia entre particulares, a persecução judicial por denunciação caluniosa depende de queixa do ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A abertura do inquérito contra quem o agente sabe inocente caracteriza denunciação caluniosa, conforme o art. 339 do Código Penal. A ação é pública incondicionada pela regra do art. 100. A exigência de queixa para a calúnia comum decorre do art. 145.",
  "pegadinha": "Transferir para a denunciação caluniosa a iniciativa privada da calúnia comum.",
  "conhecimento": "A ação por denunciação caluniosa independe da vontade da vítima.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-01",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Insignificância",
  "subassunto": "Bagatela própria e imprópria",
  "dificuldade": 5,
  "raciocinio": "Própria: o fato é insignificante. Imprópria: a pena é que perdeu o sentido.",
  "enunciado": "A bagatela própria afasta a tipicidade material da conduta, ao passo que, na bagatela imprópria, o fato é típico, ilícito e culpável, mas a pena deixa de ser aplicada por se mostrar desnecessária no caso concreto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na bagatela própria, a lesão é tão pequena que o fato nem chega a ser crime: falta a tipicidade material. Na imprópria, a lesão é relevante e o crime existe. O juiz, porém, conclui que punir aquela pessoa, naquele caso, não tem mais utilidade. A primeira atinge o crime; a segunda, só a pena.",
  "pegadinha": "Inverter os efeitos ou achar que as duas excluem o crime.",
  "conhecimento": "Princípio da insignificância (própria) e da desnecessidade da pena (imprópria).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-02",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Insignificância",
  "subassunto": "Descaminho e contrabando de cigarros",
  "dificuldade": 5,
  "raciocinio": "Descaminho se mede em dinheiro. Contrabando de cigarro se mede em maços.",
  "enunciado": "Segundo o STJ, aplica-se a insignificância ao descaminho cujo débito tributário não ultrapasse vinte mil reais, parâmetro que se estende ao contrabando de cigarros, desde que o valor dos tributos iludidos respeite o mesmo limite.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O limite de vinte mil reais vale para o descaminho, que é sonegar o imposto de mercadoria permitida. No contrabando, a mercadoria é proibida, e o valor do imposto não serve de medida. Para o cigarro, o STJ adotou outro critério: até mil maços, salvo se houver repetição da conduta (Tema 1.143). Fora do caso dos cigarros, a regra é não aplicar a insignificância ao contrabando.",
  "pegadinha": "Os dois crimes costumam aparecer juntos na fiscalização, e o leitor aplica o mesmo número aos dois.",
  "conhecimento": "STJ: descaminho até R$ 20.000,00; cigarro contrabandeado até 1.000 maços (Tema 1.143).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-03",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Insignificância",
  "subassunto": "Crimes contra a administração pública",
  "dificuldade": 5,
  "raciocinio": "Regra: administração pública, não. Exceção: descaminho, sim.",
  "enunciado": "A insignificância é, conforme entendimento sumulado, inaplicável aos crimes contra a administração pública, o que não impede sua incidência no descaminho, embora este figure no Código Penal entre os crimes contra a administração em geral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Súmula 599 do STJ diz que a insignificância não se aplica aos crimes contra a administração pública, porque se protege também a moralidade. O descaminho (CP, art. 334) está nesse título do Código. Mesmo assim, STF e STJ aceitam a insignificância nele, porque o prejuízo é, na essência, tributário. É uma exceção clássica de prova.",
  "pegadinha": "Aplicar a súmula de forma automática pela posição do crime no Código.",
  "conhecimento": "Súmula 599 do STJ; CP, art. 334.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-04",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Insignificância",
  "subassunto": "Efeito sobre o crime",
  "dificuldade": 5,
  "raciocinio": "Tipicidade = formal + material. Caiu uma, caiu o crime.",
  "enunciado": "Presentes a mínima ofensividade da conduta, a ausência de periculosidade social, o reduzido grau de reprovabilidade e a inexpressividade da lesão, o fato permanece criminoso, por subsistir a tipicidade formal, ficando o agente isento de pena.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os quatro requisitos citados são os exigidos pelo STF. Presentes eles, falta a tipicidade material, que é a lesão relevante ao bem protegido. Sem ela, não há fato típico e, portanto, não há crime. Sobra o encaixe na letra da lei (tipicidade formal), que sozinho não basta. Isenção de pena é efeito de outra figura.",
  "pegadinha": "Os requisitos corretos no começo levam a aceitar o efeito errado no fim.",
  "conhecimento": "Insignificância exclui a tipicidade material; requisitos fixados pelo STF.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-05",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Legalidade",
  "subassunto": "Competência para legislar",
  "dificuldade": 5,
  "raciocinio": "Privativa: Estado só com lei complementar que autorize. Concorrente: Estado supre a falta.",
  "enunciado": "Compete à União legislar sobre direito penal e, inexistindo lei federal sobre questão específica, os Estados exercerão a competência legislativa plena, para atender a suas peculiaridades, até a superveniência de norma geral.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O direito penal é competência privativa da União (CF, art. 22, I). Os Estados só podem tratar de questões específicas se uma lei complementar federal autorizar (parágrafo único). A competência plena na falta de lei federal é regra de outro artigo, o da competência concorrente (art. 24, § 3º). O direito penal não está nessa lista.",
  "pegadinha": "O texto da competência concorrente foi copiado para uma matéria que é privativa.",
  "conhecimento": "CF, art. 22, I e parágrafo único; art. 24, § 3º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-06",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Legalidade",
  "subassunto": "Alcance do princípio",
  "dificuldade": 5,
  "raciocinio": "A garantia protege contra o poder de punir, seja qual for o nome da punição.",
  "enunciado": "Embora o texto constitucional mencione apenas crime e pena, o princípio da legalidade alcança as contravenções penais e as medidas de segurança, cuja aplicação também depende de previsão em lei anterior ao fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Constituição diz que não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal (art. 5º, XXXIX). A palavra “crime” é lida como infração penal, o que inclui a contravenção. E a medida de segurança, por restringir a liberdade, também precisa estar em lei. A proteção é contra qualquer punição inventada depois do fato.",
  "pegadinha": "Ler a Constituição ao pé da letra e deixar de fora o que ela não citou.",
  "conhecimento": "CF, art. 5º, XXXIX; CP, art. 1º; interpretação ampla da garantia.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-07",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Proporcionalidade",
  "subassunto": "Duas faces do princípio",
  "dificuldade": 5,
  "raciocinio": "Nem demais, nem de menos: vale na lei, na sentença e na execução.",
  "enunciado": "O princípio da proporcionalidade veda não só o excesso na criminalização e na punição, mas também a proteção deficiente dos bens jurídicos relevantes, dirigindo-se ao legislador, ao juiz da ação penal e aos órgãos da execução.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A proporcionalidade tem duas faces. Uma protege o acusado: proíbe punição acima do necessário. A outra protege a sociedade: proíbe que o Estado deixe sem defesa um bem importante. Ela orienta quem cria a lei, quem aplica a pena e quem acompanha o cumprimento. O STF usa as duas faces em suas decisões.",
  "pegadinha": "Lembrar só da proibição do excesso, que favorece o réu.",
  "conhecimento": "Proibição do excesso e proibição da proteção deficiente.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-08",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Não autoincriminação",
  "subassunto": "Condução coercitiva",
  "dificuldade": 5,
  "raciocinio": "Quem pode calar não é levado à força. Quem deve falar pode ser.",
  "enunciado": "O STF considerou incompatível com a Constituição a condução coercitiva do investigado para interrogatório, entendimento que, por decorrer da liberdade de locomoção, alcança também a testemunha que, regularmente intimada, não compareça sem motivo justificado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: não se pode levar o investigado ou o réu à força para ser interrogado (ADPFs 395 e 444). Ele tem direito ao silêncio e pode até faltar ao ato. A testemunha é diferente: ela tem o dever de depor. Se foi intimada e faltou sem motivo, pode ser conduzida (CPP, art. 218). Sem intimação anterior, a condução pode configurar abuso de autoridade.",
  "pegadinha": "Estender à testemunha uma proteção que é de quem responde à acusação.",
  "conhecimento": "ADPFs 395 e 444 (STF); CPP, art. 218; Lei 13.869/2019, art. 10.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-09",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Direito penal do fato",
  "subassunto": "Punição pela condição do agente",
  "dificuldade": 5,
  "raciocinio": "Troque a pessoa e mantenha a conduta. Se a punição some, ela mirava a pessoa.",
  "enunciado": "Por punir a condição pessoal do agente, e não propriamente um fato, o STF considerou não recepcionada pela Constituição a contravenção de posse não justificada de instrumento usual na prática de furto por pessoa já condenada ou conhecida como vadia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O direito penal pune o que a pessoa faz, não o que ela é ou foi. A antiga contravenção só valia para quem já tinha condenação ou era tido como vadio ou mendigo (Lei das Contravenções Penais, art. 25). O mesmo objeto, com outra pessoa, não seria infração. O STF afastou a regra por ferir a igualdade e a dignidade (RE 583.523).",
  "pegadinha": "Supor que a posse de chave falsa por ex-condenado continua punível por essa contravenção.",
  "conhecimento": "RE 583.523 (STF); princípio da exteriorização do fato.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-10",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Individualização da pena",
  "subassunto": "Crimes hediondos e regime",
  "dificuldade": 5,
  "raciocinio": "Individualizar é decidir caso a caso. Regra automática de regime não combina com isso.",
  "enunciado": "Com fundamento na individualização da pena, o STF declarou inconstitucional o regime integralmente fechado nos crimes hediondos, mas preservou a regra legal que, nesses crimes, impõe ao juiz a fixação do regime inicial fechado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O STF derrubou as duas regras. Primeiro, o regime integralmente fechado (HC 82.959). Depois, também a obrigação de começar sempre no fechado (HC 111.840). O motivo é o mesmo: o juiz precisa olhar o caso e a pessoa. Assim, mesmo em crime hediondo, o regime inicial deve ser fundamentado com base no caso concreto.",
  "pegadinha": "Parar na primeira decisão e esquecer a segunda.",
  "conhecimento": "CF, art. 5º, XLVI; HC 82.959 e HC 111.840 (STF).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-11",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Presunção de inocência",
  "subassunto": "Execução da pena no Júri",
  "dificuldade": 5,
  "raciocinio": "Júri condenou: execução imediata, com qualquer pena.",
  "enunciado": "Embora a presunção de inocência impeça, em regra, a execução da pena antes do trânsito em julgado, a soberania dos veredictos autoriza a imediata execução da condenação imposta pelo Tribunal do Júri, desde que a pena seja igual ou superior a quinze anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A regra geral está certa: a pena só começa depois do trânsito em julgado. O Júri é exceção, por causa da soberania dos veredictos. Mas o STF decidiu que a execução imediata vale para qualquer condenação do Júri, independentemente do total da pena (Tema 1.068). O limite de quinze anos estava no CPP (art. 492, I, “e”), e foi afastado pelo Tribunal.",
  "pegadinha": "O número de quinze anos aparece no texto do CPP e parece correto a quem só leu a lei.",
  "conhecimento": "CF, art. 5º, XXXVIII, “c”, e LVII; STF, Tema 1.068.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-01-12",
  "materia": "penal",
  "aula": "penal-01",
  "topico": "Vedação do bis in idem",
  "subassunto": "Reincidência e maus antecedentes",
  "dificuldade": 5,
  "raciocinio": "Conte as condenações. Uma condenação, um uso. Duas condenações, dois usos.",
  "enunciado": "A mesma condenação anterior não pode ser considerada, simultaneamente, circunstância judicial e agravante da reincidência, mas, havendo duas condenações definitivas distintas, o juiz pode valorar uma como maus antecedentes e a outra como reincidência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Usar o mesmo fato duas vezes contra o réu é proibido. Por isso, a Súmula 241 do STJ impede que uma só condenação aumente a pena como antecedente e como reincidência. Se são duas condenações diferentes, cada uma é usada uma única vez. Aí não há repetição, e os tribunais superiores aceitam a soma.",
  "pegadinha": "Ver as duas valorações juntas e concluir que há repetição proibida.",
  "conhecimento": "Súmula 241 do STJ; vedação do bis in idem.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-01",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no tempo",
  "subassunto": "Crime continuado e lei mais grave",
  "dificuldade": 5,
  "raciocinio": "Olhe o último ato da série. A lei em vigor nessa data rege o conjunto.",
  "enunciado": "Praticados cinco furtos em continuidade delitiva e entrando em vigor, entre o terceiro e o quarto, lei que agrave a pena do furto, a lei nova regerá todo o crime continuado, inclusive quanto às condutas anteriores à sua vigência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No crime continuado, vários crimes são tratados como um só para a aplicação da pena. Se a lei mais grave entra em vigor antes de acabar a série, ela vale para o conjunto (Súmula 711 do STF). Não há retroatividade proibida, porque o agente continuou a praticar crimes já sob a lei nova. A mesma regra vale para o crime permanente.",
  "pegadinha": "Separar os furtos e aplicar a lei antiga aos três primeiros.",
  "conhecimento": "Súmula 711 do STF; CP, art. 71.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-02",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no espaço",
  "subassunto": "Genocídio praticado no exterior",
  "dificuldade": 5,
  "raciocinio": "Incondicionada quer dizer sem as condições do § 2º. O que está escrito na alínea continua valendo.",
  "enunciado": "O genocídio praticado no estrangeiro sujeita-se à lei penal nacional, ainda que o agente tenha sido absolvido no exterior e qualquer que seja sua nacionalidade ou seu domicílio, por se tratar de hipótese de extraterritorialidade incondicionada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O genocídio é mesmo caso de extraterritorialidade incondicionada, e a absolvição no exterior não impede a punição aqui (CP, art. 7º, § 1º). Mas a lei limita quem é o agente: ele precisa ser nacional ou ter domicílio no País (art. 7º, I, “d”). Um estrangeiro que mora em outro lugar não entra nessa hipótese.",
  "pegadinha": "Pensar que “incondicionada” dispensa os próprios requisitos da alínea.",
  "conhecimento": "CP, art. 7º, I, “d”, e § 1º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-03",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no espaço",
  "subassunto": "Crime contra o Presidente da República",
  "dificuldade": 5,
  "raciocinio": "Presidente: vida e liberdade. Entes públicos: patrimônio e fé pública.",
  "enunciado": "Ficam sujeitos à lei penal nacional, ainda que o agente tenha sido absolvido no estrangeiro, os crimes cometidos fora do País contra a vida, a liberdade ou o patrimônio do Presidente da República, em razão do princípio da defesa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A hipótese incondicionada só protege a vida e a liberdade do Presidente da República (CP, art. 7º, I, “a”). O patrimônio do Presidente não está na lista. A palavra aparece na alínea seguinte, que trata do patrimônio e da fé pública da União e de outras entidades públicas (“b”). Um furto contra o Presidente no exterior segue as regras comuns.",
  "pegadinha": "Juntar as alíneas “a” e “b” em uma só.",
  "conhecimento": "CP, art. 7º, I, “a” e “b”, e § 1º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-04",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no tempo",
  "subassunto": "Lei intermediária",
  "dificuldade": 5,
  "raciocinio": "Liste todas as leis do fato até a sentença e fique com a mais favorável.",
  "enunciado": "Suprimida por lei posterior ao fato a causa de aumento do roubo com arma branca, o agente beneficia-se dessa lei, ainda que, antes da sentença, outra norma tenha restabelecido a majorante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Entre o fato e a sentença, passaram três leis. A do meio, chamada lei intermediária, é a mais favorável. Ela volta para alcançar o fato antigo (retroatividade) e continua a valer depois de revogada (ultra-atividade). A lei que trouxe o aumento de volta é mais grave e só atinge fatos novos (CF, art. 5º, XL; CP, art. 2º, parágrafo único).",
  "pegadinha": "Comparar só a lei do dia do fato com a lei do dia da sentença.",
  "conhecimento": "CF, art. 5º, XL; CP, art. 2º, parágrafo único; lei intermediária mais benéfica.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-05",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Súmulas sobre lugar do crime",
  "subassunto": "Competência no contrabando",
  "dificuldade": 5,
  "raciocinio": "Para saber quem julga, pergunte onde a carga foi parada.",
  "enunciado": "Conforme entendimento sumulado do STJ, a competência para o processo e o julgamento do crime de contrabando define-se pela prevenção do juízo federal do lugar em que a mercadoria tenha ingressado no território nacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Súmula 151 do STJ escolheu outro lugar: o da apreensão dos bens. Se a carga entrou pela fronteira e foi apreendida em uma rodovia a mil quilômetros dali, julga o juízo federal do local da apreensão. É uma solução prática, porque ali estão a carga, as testemunhas e os policiais. A regra vale para contrabando e para descaminho.",
  "pegadinha": "O lugar da entrada parece lógico, porque é onde o crime costuma se consumar.",
  "conhecimento": "Súmula 151 do STJ.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-06",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Súmulas sobre lugar do crime",
  "subassunto": "Uso de passaporte falso",
  "dificuldade": 5,
  "raciocinio": "Crime de uso: procure onde usou, não onde fabricou.",
  "enunciado": "Apresentado passaporte falso em aeroporto situado em comarca diversa daquela em que o documento foi produzido, a ação penal pelo uso será processada no juízo federal do lugar da apresentação, onde o delito se consumou.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Súmula 200 do STJ fixa a competência no juízo federal do lugar onde o uso do passaporte falso se consumou. E o uso se consuma quando o documento é apresentado. Pouco importa onde ele foi fabricado. A Justiça é federal porque o passaporte é documento da União e a fiscalização de fronteiras também.",
  "pegadinha": "Escolher o lugar da falsificação, que é outro crime.",
  "conhecimento": "Súmula 200 do STJ; CP, art. 304.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-07",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no espaço",
  "subassunto": "Contravenção no exterior",
  "dificuldade": 5,
  "raciocinio": "Viu contravenção no exterior? Nem precisa conferir as condições: não se aplica.",
  "enunciado": "A contravenção penal praticada por nacional no estrangeiro sujeita-se à lei do País, desde que o agente ingresse no território nacional, o fato seja punível no lugar da prática e estejam presentes as demais condições da extraterritorialidade condicionada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As condições citadas são as do art. 7º, § 2º, do Código Penal, mas elas só servem para crimes. Para as contravenções, há regra própria: a lei nacional só se aplica à contravenção praticada no território nacional (Lei das Contravenções Penais, art. 2º). Não existe extraterritorialidade de contravenção, nem com todas as condições presentes.",
  "pegadinha": "A lista de condições está correta e desvia a atenção da palavra “contravenção”.",
  "conhecimento": "Decreto-Lei 3.688/1941, art. 2º; CP, art. 7º, § 2º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-08",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lugar do crime",
  "subassunto": "Crime plurilocal e crime à distância",
  "dificuldade": 5,
  "raciocinio": "Dois países: ubiquidade. Duas cidades: lugar do resultado, em regra.",
  "enunciado": "Diferentemente do crime à distância, que se desenvolve em territórios de países diversos e atrai a teoria da ubiquidade, o crime plurilocal percorre comarcas do mesmo país, e sua competência se define, em regra, pelo lugar da consumação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São dois problemas diferentes. Quando a conduta ocorre em um país e o resultado em outro, pergunta-se qual lei se aplica: vale a ubiquidade (CP, art. 6º). Quando tudo ocorre no mesmo país, mas em cidades diferentes, pergunta-se qual juiz julga: em regra, o do lugar da consumação (CPP, art. 70). A jurisprudência admite exceção nos crimes contra a vida, pelo local da conduta.",
  "pegadinha": "Usar a ubiquidade também para escolher a comarca.",
  "conhecimento": "CP, art. 6º; CPP, art. 70.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-09",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no tempo",
  "subassunto": "Mudança na lista de substâncias",
  "dificuldade": 5,
  "raciocinio": "A lista faz parte do crime. Saiu da lista, saiu do crime, mesmo que volte depois.",
  "enunciado": "A exclusão, ainda que temporária, de substância da lista administrativa que complementa a Lei de Drogas descriminaliza o tráfico dessa substância praticado anteriormente, efeito que não se desfaz com sua posterior reinclusão na lista.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime de tráfico depende de uma lista feita por órgão sanitário. Se a substância sai da lista, falta o complemento, e o fato deixa de ser crime. Isso beneficia quem já tinha agido antes (CP, art. 2º). O STF aplicou essa ideia a uma substância que ficou fora da lista por poucos dias (HC 94.397). A reinclusão é mais grave e vale só para o futuro.",
  "pegadinha": "Achar que só a mudança da própria lei, e não da lista, pode gerar esse efeito.",
  "conhecimento": "CP, art. 2º; HC 94.397 (STF).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-10",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no tempo",
  "subassunto": "Lei temporária e lei excepcional",
  "dificuldade": 5,
  "raciocinio": "Temporária tem tempo marcado. Excepcional depende da exceção.",
  "enunciado": "A lei temporária, que vigora enquanto perdurar a situação anormal que a motivou, e a lei excepcional, que traz prazo certo de vigência em seu texto, aplicam-se aos fatos praticados durante sua vigência, mesmo depois de revogadas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A consequência está certa: as duas são ultra-ativas (CP, art. 3º). Os conceitos é que foram trocados. A lei temporária já nasce com data para acabar. A lei excepcional dura enquanto durar a situação anormal, como uma guerra ou uma calamidade. Sem a ultra-atividade, bastaria atrasar o processo para ninguém ser punido.",
  "pegadinha": "O final correto esconde a troca feita no começo.",
  "conhecimento": "CP, art. 3º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-11",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Lei penal no espaço",
  "subassunto": "Crime contra a fé pública de autarquia",
  "dificuldade": 5,
  "raciocinio": "Interesse do Estado atacado lá fora: pune sem condição.",
  "enunciado": "O estrangeiro que, fora do País, falsifica documento emitido por autarquia federal sujeita-se à lei penal nacional, ainda que tenha sido absolvido pelo mesmo fato no lugar da infração e não ingresse no território nacional.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei protege, sem exigir condições, a fé pública da União, dos Estados, dos Municípios e das autarquias, entre outros (CP, art. 7º, I, “b”). Nesses casos, não importa se o agente é estrangeiro, se foi absolvido lá ou se entrou no País (§ 1º). As exigências de entrada no território e de não absolvição são da hipótese condicionada (§ 2º).",
  "pegadinha": "Exigir condições que só existem para os crimes do inciso II.",
  "conhecimento": "CP, art. 7º, I, “b”, e §§ 1º e 2º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-02-12",
  "materia": "penal",
  "aula": "penal-02",
  "topico": "Tempo do crime",
  "subassunto": "Tempo do crime e início da prescrição",
  "dificuldade": 5,
  "raciocinio": "Idade e lei aplicável: dia da conduta. Prescrição: dia da consumação.",
  "enunciado": "Considerado praticado o crime no momento da ação ou omissão, a prescrição da pretensão punitiva do homicídio começa a correr da data dos disparos, ainda que a vítima só venha a falecer meses depois.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O tempo do crime é mesmo o da ação ou omissão (CP, art. 4º). Ele serve, por exemplo, para saber se o agente era maior de idade. Mas a prescrição tem regra própria: antes do trânsito em julgado, começa no dia em que o crime se consumou (art. 111, I). No homicídio, isso ocorre com a morte, e não com os disparos.",
  "pegadinha": "Usar a regra do tempo do crime para todos os efeitos, inclusive a prescrição.",
  "conhecimento": "CP, arts. 4º e 111, I.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-01",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo",
  "subassunto": "Dolo direto de segundo grau",
  "dificuldade": 5,
  "raciocinio": "Efeito certo: segundo grau. Efeito apenas possível e aceito: eventual.",
  "enunciado": "O agente que, para matar determinado passageiro, explode a aeronave em pleno voo, ciente da morte inevitável dos demais ocupantes, age com dolo direto também em relação a estes, ainda que não deseje essas mortes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Matar o passageiro escolhido é o objetivo: dolo direto de primeiro grau. As outras mortes são consequência certa do meio usado. Quem aceita um efeito que sabe ser inevitável age com dolo direto de segundo grau. Se o efeito fosse só possível, e o agente não se importasse com ele, seria dolo eventual.",
  "pegadinha": "A frase “não deseje essas mortes” empurra para o dolo eventual.",
  "conhecimento": "CP, art. 18, I; dolo direto de primeiro e de segundo grau.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-02",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo",
  "subassunto": "Dolo geral ou erro sucessivo",
  "dificuldade": 5,
  "raciocinio": "Queria matar e matou, ainda que por outro caminho: doloso e consumado.",
  "enunciado": "Supondo já ter matado a vítima a facadas, o agente lança o corpo em um rio para ocultá-lo, e ela morre por afogamento. Segundo a doutrina majoritária, ele responderá por tentativa de homicídio em concurso com homicídio culposo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "É o caso do dolo geral, também chamado de erro sucessivo. O agente queria matar e, com a soma dos seus atos, matou. O engano está só no momento e na causa exata da morte. Por isso, os dois atos são vistos como um só, e ele responde por um único homicídio doloso consumado.",
  "pegadinha": "Separar os dois atos parece mais técnico, mas não é a solução que prevalece.",
  "conhecimento": "Dolo geral (aberratio causae): um só homicídio doloso consumado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-03",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Conduta",
  "subassunto": "Inconsciência e embriaguez voluntária",
  "dificuldade": 5,
  "raciocinio": "Sonambulismo: não há conduta. Embriaguez voluntária: responde.",
  "enunciado": "O sonâmbulo que, durante o sono, lesiona outra pessoa não pratica fato típico, por ausência de conduta, solução diversa da aplicável a quem provoca a lesão em estado de embriaguez completa e voluntária.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Sem consciência não existe vontade, e sem vontade não existe conduta. Por isso, o ato do sonâmbulo é atípico. Já quem bebe porque quer continua responsável, mesmo completamente embriagado (CP, art. 28, II). A lei olha para o momento em que a pessoa, ainda livre, decidiu beber.",
  "pegadinha": "Tratar os dois como iguais, porque ambos estavam sem consciência na hora do fato.",
  "conhecimento": "Causas de exclusão da conduta; CP, art. 28, II (actio libera in causa).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-04",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Culpa",
  "subassunto": "Culpa concorrente da vítima",
  "dificuldade": 5,
  "raciocinio": "Culpa concorrente: pena-base. Culpa exclusiva da vítima: sem crime do agente.",
  "enunciado": "No homicídio culposo, a culpa concorrente da vítima não exclui a responsabilidade penal do agente, mas impõe a redução da pena na terceira fase da dosimetria, como causa geral de diminuição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Direito Penal não admite compensação de culpas, e o agente continua respondendo. A lei, porém, não prevê causa de diminuição para esse caso. O comportamento da vítima é uma das circunstâncias judiciais do art. 59 do CP, avaliadas na primeira fase, quando se fixa a pena-base. Só a culpa exclusiva da vítima afasta o crime do agente.",
  "pegadinha": "O começo está certo, e o erro está na fase e na natureza da redução.",
  "conhecimento": "CP, art. 59 (comportamento da vítima); não há compensação de culpas.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-05",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Culpa",
  "subassunto": "Excepcionalidade do crime culposo",
  "dificuldade": 5,
  "raciocinio": "Primeiro veja se existe a forma culposa. Só depois pense em qualificadora.",
  "enunciado": "O condutor que, por negligência ao manobrar, destrói o portão de uma repartição pública não responde por crime de dano, qualificado ou simples, embora subsista a obrigação civil de reparar o prejuízo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 18, parágrafo único, do CP, só se pune a forma culposa quando a lei diz isso expressamente. O crime de dano (art. 163) não tem forma culposa. O fato de o bem ser público qualificaria o dano, mas só o doloso. Sobra a reparação do prejuízo na esfera civil.",
  "pegadinha": "O bem público faz pensar em dano qualificado, mas a qualificadora não cria a forma culposa.",
  "conhecimento": "CP, art. 18, parágrafo único, e art. 163, parágrafo único, III.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-06",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tipicidade",
  "subassunto": "Teoria indiciária (ratio cognoscendi)",
  "dificuldade": 5,
  "raciocinio": "Excludente de ilicitude: o fato é típico, mas permitido.",
  "enunciado": "Pela teoria da ratio cognoscendi, adotada majoritariamente, a tipicidade constitui indício de ilicitude, razão pela qual a prova de que o agente atuou em legítima defesa torna atípica a conduta praticada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nessa teoria, o fato típico se presume ilícito até que se prove o contrário. Provada a legítima defesa, cai a ilicitude, mas o fato continua típico. Quem diz que a excludente torna o fato atípico é a teoria dos elementos negativos do tipo, que não foi adotada no País.",
  "pegadinha": "A primeira parte é correta, e a troca aparece só no efeito final.",
  "conhecimento": "Ratio cognoscendi: fato típico é indício de fato ilícito.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-07",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Nexo causal",
  "subassunto": "Concausa absolutamente independente",
  "dificuldade": 5,
  "raciocinio": "Tirou a conduta e o resultado continuou? Não há nexo: só tentativa.",
  "enunciado": "Com intenção de matar, Ana ministra veneno a Bento, que, antes de a substância produzir efeito, morre em razão de disparo efetuado por terceiro, sem qualquer ajuste entre eles. Ana responderá por homicídio consumado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Faça o teste: retire a conduta de Ana e veja se a morte some. Não some, porque o tiro mataria do mesmo jeito. O disparo é causa absolutamente independente e quebra o nexo com o veneno. Ana responde pelo que fez com intenção de matar: tentativa de homicídio. Quem atirou responde pela morte.",
  "pegadinha": "O veneno já estava no corpo, e isso dá a impressão de que Ana causou a morte.",
  "conhecimento": "CP, art. 13, caput: causa é a ação ou omissão sem a qual o resultado não teria ocorrido.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-08",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Nexo causal",
  "subassunto": "Concausa preexistente relativamente independente",
  "dificuldade": 5,
  "raciocinio": "Relativamente independente: preexistente ou ao mesmo tempo, responde pelo resultado.",
  "enunciado": "Com intenção de matar, o agente fere vítima que sabe ser hemofílica, e ela morre em razão da hemorragia agravada por essa condição. Há homicídio consumado, ainda que o ferimento, em pessoa saudável, não fosse letal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A hemofilia já existia, mas só matou porque houve a facada. É causa preexistente relativamente independente, e ela não quebra o nexo causal. Como o agente queria matar e conhecia a doença, responde pelo homicídio consumado. Apenas a causa posterior que, por si só, produz o resultado afasta a imputação.",
  "pegadinha": "O ferimento não letal em pessoa saudável faz pensar em tentativa.",
  "conhecimento": "CP, art. 13, caput e § 1º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-09",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Resultado",
  "subassunto": "Crime formal e exaurimento",
  "dificuldade": 5,
  "raciocinio": "Exaurimento não consuma o crime, mas pode pesar na pena.",
  "enunciado": "Na extorsão mediante sequestro, o pagamento do resgate é dispensável à consumação, que se dá com a privação da liberdade da vítima, mas pode ser considerado pelo juiz na fixação da pena-base.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime é formal: basta privar a pessoa da liberdade com o fim de obter vantagem (CP, art. 159). O recebimento do resgate vem depois e se chama exaurimento. Ele não muda o crime, mas pode pesar como consequência do crime no art. 59 do CP, na primeira fase da pena.",
  "pegadinha": "Achar que o exaurimento, por vir depois da consumação, não tem nenhum efeito.",
  "conhecimento": "CP, arts. 159 e 59.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-10",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Omissão",
  "subassunto": "Omissão própria e imprópria",
  "dificuldade": 5,
  "raciocinio": "Garantidor responde pelo resultado. Pessoa comum responde pela omissão.",
  "enunciado": "Quem, sem vínculo com a vítima nem participação na criação do perigo, deixa de socorrê-la, podendo fazê-lo sem risco pessoal, responde por omissão de socorro com a pena triplicada, e não por homicídio, caso sobrevenha a morte.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Só responde pelo resultado quem tinha o dever especial de impedi-lo, o garantidor do art. 13, § 2º, do CP. A pessoa comum tem apenas o dever geral de socorrer. Ela comete o crime do art. 135. Se da omissão resulta morte, a pena é triplicada, mas o crime continua o mesmo.",
  "pegadinha": "A morte da vítima leva a pensar em homicídio por omissão.",
  "conhecimento": "CP, art. 13, § 2º, e art. 135, parágrafo único.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-11",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Nexo causal",
  "subassunto": "Imputação objetiva e diminuição do risco",
  "dificuldade": 5,
  "raciocinio": "Diminuiu o risco? O resultado não é imputado: fato atípico.",
  "enunciado": "De acordo com a teoria da imputação objetiva, quem empurra o pedestre para livrá-lo de atropelamento iminente, causando-lhe escoriações, pratica lesão corporal típica, cuja ilicitude é afastada pelo estado de necessidade de terceiro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para essa teoria, só se imputa o resultado a quem cria ou aumenta um risco proibido. Quem empurra o pedestre fez o contrário: diminuiu o risco. Assim, a lesão nem é atribuída a ele, e o fato é atípico. Não se chega a discutir a ilicitude.",
  "pegadinha": "O estado de necessidade parece encaixar bem, mas a teoria resolve o caso antes, na tipicidade.",
  "conhecimento": "Imputação objetiva: criação ou aumento de risco proibido que se realiza no resultado.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-03-12",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tipicidade",
  "subassunto": "Tipicidade conglobante",
  "dificuldade": 5,
  "raciocinio": "Conglobante: atípico. Visão tradicional: típico, mas lícito.",
  "enunciado": "Segundo a teoria da tipicidade conglobante, o oficial de justiça que, munido de mandado, apreende bem do devedor pratica fato típico, cuja ilicitude é excluída pelo estrito cumprimento do dever legal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Essa teoria olha o Direito como um conjunto. Se uma norma manda fazer, outra não pode proibir a mesma coisa. Para ela, a conduta imposta pela lei não contraria o ordenamento e já nasce atípica. A solução descrita no item é a da visão tradicional, que usa o art. 23, III, do CP.",
  "pegadinha": "O item traz a resposta tradicional, que é correta em outra questão, e a atribui à teoria errada.",
  "conhecimento": "Tipicidade conglobante: tipicidade legal + antinormatividade.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-01",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Permanente e instantâneo de efeitos permanentes",
  "dificuldade": 5,
  "raciocinio": "O agente consegue fazer cessar? Permanente. Não consegue mais? Só efeito.",
  "enunciado": "No crime permanente, a consumação se protrai no tempo por vontade do agente, o que autoriza a prisão em flagrante enquanto não cessar, ao passo que, no instantâneo de efeitos permanentes, só as consequências perduram, independentemente dessa vontade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No sequestro, o crime continua acontecendo enquanto a vítima está presa, e o autor pode encerrá-lo quando quiser. Por isso, cabe flagrante a qualquer momento (CPP, art. 303). No homicídio, a consumação ocorre em um instante. O efeito dura para sempre, mas o crime já acabou.",
  "pegadinha": "O que dura no tempo: a consumação ou só o efeito dela?",
  "conhecimento": "CPP, art. 303; crime permanente e crime instantâneo de efeitos permanentes.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-02",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Crime de mão própria",
  "dificuldade": 5,
  "raciocinio": "Mão própria: sem autor mediato, mas com partícipe.",
  "enunciado": "Os crimes de mão própria, como o falso testemunho, exigem atuação pessoal do agente e, por essa razão, não admitem autoria mediata nem participação de terceiro por induzimento ou instigação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Na mão própria, só a pessoa indicada na lei pode executar o crime. Por isso, ninguém o pratica usando outra pessoa como instrumento, e a autoria mediata é afastada. A participação, porém, é possível. Quem convence a testemunha a mentir não depõe no lugar dela, mas contribui para o crime.",
  "pegadinha": "A impossibilidade de executar o crime por outra pessoa não impede de ajudar ou instigar.",
  "conhecimento": "CP, arts. 29 e 342; crime de mão própria.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-03",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Crime próprio e comunicação da elementar",
  "dificuldade": 5,
  "raciocinio": "Condição pessoal é elementar, e o comparsa sabia dela? Então se comunica.",
  "enunciado": "O particular que, ciente da condição funcional do comparsa, auxilia servidor a apropriar-se de bem recebido em razão do cargo responde por peculato, por se comunicar a circunstância pessoal que integra o tipo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O peculato é crime próprio: exige funcionário público como autor. Em regra, as condições pessoais não passam de um agente para o outro. A exceção está no art. 30 do CP: passam quando são elementares do crime. Ser funcionário é elementar do peculato e, como o particular sabia disso, responde pelo mesmo crime.",
  "pegadinha": "Concluir que o particular responde só por apropriação indébita, por não ser servidor.",
  "conhecimento": "CP, arts. 30 e 312.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-04",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Crime habitual",
  "dificuldade": 5,
  "raciocinio": "Habitual: sem repetição, não há crime.",
  "enunciado": "O exercício ilegal da medicina, por ser crime habitual, consuma-se com a prática de um único ato privativo da profissão, desde que demonstrada a intenção do agente de reiterar a conduta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No crime habitual, um ato isolado não é crime. É a repetição que forma a conduta proibida e mostra o modo de vida do agente. A intenção de repetir não substitui a repetição real. Por isso, a doutrina majoritária também não admite tentativa nesse tipo de crime.",
  "pegadinha": "A intenção de reiterar soa convincente, mas o que a lei pune é a reiteração.",
  "conhecimento": "CP, art. 282; crime habitual.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-05",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Tipo misto alternativo",
  "dificuldade": 5,
  "raciocinio": "Vários verbos, mesmo objeto, mesmo contexto: um crime só.",
  "enunciado": "Quem adquire, transporta e guarda a mesma droga para fins de tráfico, em um só contexto, comete crime único, embora a lei descreva cada uma dessas condutas como suficiente para a consumação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 33 da Lei 11.343/2006 traz vários verbos. Basta um para haver crime. Se a pessoa realiza mais de um com a mesma droga e na mesma situação, não responde várias vezes: é o princípio da alternatividade. Seria diferente com drogas distintas, em momentos separados.",
  "pegadinha": "Somar um crime para cada verbo praticado.",
  "conhecimento": "Lei 11.343/2006, art. 33; crime de ação múltipla.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-06",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Crime progressivo e progressão criminosa",
  "dificuldade": 5,
  "raciocinio": "Queria o mais grave desde o início? Crime progressivo. Mudou de ideia? Progressão.",
  "enunciado": "No crime progressivo, o agente pretende inicialmente o resultado menos grave e, depois de alcançá-lo, decide prosseguir para o mais grave, respondendo apenas por este, em razão do princípio da consunção.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O item descreve a progressão criminosa, em que o plano muda no meio do caminho. No crime progressivo, o agente quer o resultado mais grave desde o começo e passa pelo menor porque é necessário, como ferir para matar. Nos dois casos, responde só pelo crime mais grave.",
  "pegadinha": "O efeito final é igual nas duas figuras. O que muda é a vontade no começo.",
  "conhecimento": "Crime progressivo e progressão criminosa; princípio da consunção.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-07",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Menor potencial ofensivo",
  "dificuldade": 5,
  "raciocinio": "Vítima criança ou adolescente: fora da Lei 9.099, em qualquer contexto.",
  "enunciado": "São de menor potencial ofensivo os crimes com pena máxima não superior a dois anos, cumulada ou não com multa, inclusive os praticados contra criança ou adolescente, salvo se cometidos em contexto de violência doméstica e familiar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O limite de dois anos está correto (Lei 9.099/1995, art. 61). O erro está na parte final. Desde 2022, o ECA afasta a Lei 9.099 nos crimes cometidos contra criança e adolescente, seja qual for a pena (art. 226, § 1º). Não é preciso haver violência doméstica.",
  "pegadinha": "A ressalva da violência doméstica lembra a Lei Maria da Penha, mas a regra do ECA é mais ampla.",
  "conhecimento": "Lei 9.099/1995, art. 61; ECA, art. 226, § 1º; Lei 11.340/2006, art. 41.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-08",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Sujeitos do crime",
  "subassunto": "Pessoa jurídica e crime ambiental",
  "dificuldade": 5,
  "raciocinio": "Crime ambiental: a empresa pode responder sozinha.",
  "enunciado": "A responsabilização penal da pessoa jurídica por crime ambiental prescinde da persecução simultânea da pessoa física que, em tese, teria agido em seu nome, conforme entendimento firmado pelo STF.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A Constituição prevê a punição penal da empresa por crime ambiental e não a condiciona à punição de uma pessoa física (art. 225, § 3º). Por isso, o STF abandonou a chamada dupla imputação. A empresa pode ser processada sozinha, mesmo que não se identifique o responsável interno.",
  "pegadinha": "A tese antiga, que exigia processar as duas juntas, ainda aparece em provas.",
  "conhecimento": "CF, art. 225, § 3º; Lei 9.605/1998, art. 3º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-09",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Objeto do crime",
  "subassunto": "Objeto jurídico e objeto material",
  "dificuldade": 5,
  "raciocinio": "Bem protegido existe sempre. Alvo físico, nem sempre.",
  "enunciado": "Todo crime possui objeto jurídico e objeto material, sendo este a pessoa ou a coisa sobre a qual recai a conduta, e aquele o bem ou interesse tutelado pela norma penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas definições estão corretas. O erro está em “todo crime possui” os dois. O objeto jurídico existe sempre, porque a norma sempre protege algum bem. O objeto material pode faltar, como no falso testemunho e no ato obsceno, em que a conduta não recai sobre pessoa ou coisa determinada.",
  "pegadinha": "As definições certas distraem da afirmação errada no começo da frase.",
  "conhecimento": "Objeto jurídico (bem protegido) e objeto material (alvo físico da conduta).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-10",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Perigo abstrato e porte de arma",
  "dificuldade": 5,
  "raciocinio": "Desmuniciada: crime. Totalmente inapta, com laudo: fato atípico.",
  "enunciado": "O porte ilegal de arma de fogo é crime de perigo abstrato, razão pela qual se configura ainda que ela esteja desmuniciada, mas a conduta é atípica se a perícia atesta sua total ineficácia para efetuar disparos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "No perigo abstrato, a lei já presume o risco. Não é preciso provar que alguém ficou em perigo, e a falta de munição não afasta o crime. Só que o objeto precisa ser uma arma. Se a perícia prova que ela não dispara de jeito nenhum, o meio é absolutamente ineficaz, e o fato é atípico. É o entendimento do STJ.",
  "pegadinha": "Confundir arma sem munição, que é crime, com arma totalmente inapta, que não é.",
  "conhecimento": "Lei 10.826/2003, art. 14; perigo abstrato; CP, art. 17.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-11",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Classificação dos crimes",
  "subassunto": "Crime plurissubjetivo",
  "dificuldade": 5,
  "raciocinio": "Para contar o grupo, o que vale é o número de pessoas, não a idade delas.",
  "enunciado": "Na associação criminosa, crime plurissubjetivo de condutas paralelas, a participação de adolescente é computada para atingir o número mínimo de integrantes e, além disso, constitui causa de aumento de pena.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O crime do art. 288 do CP exige três ou mais pessoas unidas com o mesmo fim. Por isso, é de concurso necessário, com condutas paralelas. O adolescente não responde penalmente, mas é contado no grupo. O parágrafo único ainda aumenta a pena até a metade quando participa criança ou adolescente.",
  "pegadinha": "Achar que o inimputável não conta para o número mínimo.",
  "conhecimento": "CP, art. 288, caput e parágrafo único.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x03-12",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Infração penal",
  "subassunto": "Crime e contravenção",
  "dificuldade": 5,
  "raciocinio": "Contravenção: sem tentativa punível e sem extraterritorialidade.",
  "enunciado": "A contravenção penal distingue-se do crime, entre outros aspectos, por não ser punível a tentativa e por admitir a aplicação da lei penal nacional a fatos ocorridos no exterior, nas mesmas hipóteses previstas para os crimes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A tentativa de contravenção realmente não é punida (Decreto-Lei 3.688/1941, art. 4º). Já a segunda parte inverte a regra. Para as contravenções, a lei nacional só vale para fatos praticados no território do País (art. 2º). A extraterritorialidade do art. 7º do CP alcança apenas crimes.",
  "pegadinha": "A primeira diferença é verdadeira e dá confiança para aceitar a segunda.",
  "conhecimento": "Decreto-Lei 3.688/1941, arts. 2º e 4º; CP, art. 7º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-01",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Conduta",
  "subassunto": "Ato reflexo e ação em curto-circuito",
  "dificuldade": 5,
  "raciocinio": "Havia algum comando da vontade? Se havia, há conduta.",
  "enunciado": "A lesão provocada por convulsão epiléptica imprevisível não decorre de conduta penalmente relevante, ao contrário da causada por quem, em explosão emocional repentina, golpeia outra pessoa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na convulsão, o corpo se move sem nenhum comando da vontade: é ato reflexo, e não há conduta. Na explosão emocional, a reação é muito rápida, mas ainda existe vontade. A doutrina a chama de ação em curto-circuito, e ela é conduta. Lembre que a emoção não exclui a imputabilidade (CP, art. 28, I).",
  "pegadinha": "Rapidez não é falta de vontade.",
  "conhecimento": "Ato reflexo exclui a conduta; ação em curto-circuito não exclui.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-02",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tipicidade",
  "subassunto": "Adequação típica mediata",
  "dificuldade": 5,
  "raciocinio": "Precisou de um artigo da Parte Geral para encaixar? Adequação mediata.",
  "enunciado": "A punição de quem empresta a arma ciente de que será usada em homicídio depende de norma de extensão da Parte Geral, porque a conduta do partícipe não se amolda diretamente à descrição do tipo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 121 do CP pune quem mata. Quem só empresta a arma não mata, e seu ato não se encaixa direto nesse artigo. A ligação é feita pelo art. 29, que pune quem concorre para o crime. Isso se chama adequação típica mediata. Na tentativa, a ponte é o art. 14, II. Na omissão do garantidor, é o art. 13, § 2º.",
  "pegadinha": "Supor que o partícipe realiza o tipo penal por conta própria.",
  "conhecimento": "CP, arts. 13, § 2º, 14, II, e 29 (normas de extensão).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-03",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Omissão",
  "subassunto": "Teoria normativa da omissão",
  "dificuldade": 5,
  "raciocinio": "Na omissão, o nexo é criado pela lei, não pela física.",
  "enunciado": "Nos crimes omissivos impróprios, o Código Penal adotou a teoria naturalística, pela qual o garantidor responde pelo resultado porque sua inércia foi a causa física do evento que ele devia e podia evitar.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem fica parado não causa nada no mundo físico. Do nada, nada surge. A ligação entre a omissão e o resultado vem da lei, que impõe a certas pessoas o dever de agir (CP, art. 13, § 2º). Por isso, a teoria adotada é a normativa. O trecho “devia e podia” está correto, mas a teoria e a justificativa estão erradas.",
  "pegadinha": "O fim do item repete a letra da lei e ajuda a esconder a troca da teoria.",
  "conhecimento": "CP, art. 13, § 2º; teoria normativa da omissão.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-04",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo",
  "subassunto": "Crimes incompatíveis com dolo eventual",
  "dificuldade": 5,
  "raciocinio": "A lei diz “sabe”? Então não serve “talvez”.",
  "enunciado": "Não comete denunciação caluniosa quem, em dúvida sobre a autoria, noticia o fato à polícia e dá causa à investigação de pessoa inocente, pois o tipo exige ciência da inocência, sendo inadmissível o dolo eventual.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 339 do CP fala em imputar crime a alguém “de que o sabe inocente”. A lei pede certeza, e quem tem dúvida não sabe. O dolo eventual, em que a pessoa aceita o risco, não é suficiente. O mesmo ocorre quando outro tipo usa a expressão “sabe” para exigir dolo direto.",
  "pegadinha": "A dúvida com aceitação do risco parece dolo eventual, mas esse tipo não o aceita.",
  "conhecimento": "CP, art. 339; dolo direto.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-05",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Tipicidade",
  "subassunto": "Teoria dos elementos negativos do tipo",
  "dificuldade": 5,
  "raciocinio": "Tipo total: havendo justificante, o fato é atípico.",
  "enunciado": "Para a teoria dos elementos negativos do tipo, as causas de justificação integram a ilicitude, formando, com o fato típico, o chamado tipo total de injusto, razão pela qual sua presença mantém íntegra a tipicidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Nessa teoria, as excludentes ficam dentro do próprio tipo, como requisitos que não podem estar presentes. É como se o homicídio fosse “matar alguém, salvo em legítima defesa”. Assim, a presença da excludente afasta a própria tipicidade. A expressão tipo total de injusto está certa, mas o efeito descrito está trocado.",
  "pegadinha": "O efeito descrito é o da teoria majoritária, e não o da teoria citada.",
  "conhecimento": "Elementos negativos do tipo: excludente dentro do tipo.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-06",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Dolo",
  "subassunto": "Teorias adotadas pelo Código",
  "dificuldade": 5,
  "raciocinio": "Previu e quis: direto. Previu e aceitou: eventual. Previu e confiou: culpa consciente.",
  "enunciado": "Ao tratar do crime doloso, o Código Penal adotou a teoria da representação, segundo a qual basta ao dolo que o agente tenha previsto o resultado como possível, ainda que confie sinceramente em sua não ocorrência.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O Código adotou duas teorias: a da vontade, no dolo direto (“quis o resultado”), e a do assentimento, no dolo eventual (“assumiu o risco de produzi-lo”). Só prever não basta. Quem prevê e confia que nada vai acontecer age com culpa consciente. Pela teoria da representação, essa pessoa teria dolo.",
  "pegadinha": "Prever é necessário nas duas figuras, mas não é suficiente para o dolo.",
  "conhecimento": "CP, art. 18, I; teorias da vontade e do assentimento.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-07",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Culpa",
  "subassunto": "Imperícia e falta de habilitação",
  "dificuldade": 5,
  "raciocinio": "Imperícia: profissional habilitado que não domina a técnica.",
  "enunciado": "Segundo a doutrina, a imperícia pressupõe habilitação para a arte, profissão ou ofício, de modo que o leigo que causa lesão ao realizar procedimento privativo de médico age com imprudência, e não com imperícia.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Imperícia é a falta de aptidão técnica de quem está autorizado a exercer a atividade, como o cirurgião que erra por não dominar a técnica. O leigo que se mete a operar faz algo arriscado sem poder fazer: é imprudência. Mesmo o profissional pode ser imprudente ou negligente, conforme o caso.",
  "pegadinha": "Falta de conhecimento técnico parece sempre imperícia, mas primeiro é preciso ser da área.",
  "conhecimento": "CP, art. 18, II: imprudência, negligência e imperícia.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-08",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Culpa",
  "subassunto": "Previsibilidade objetiva e subjetiva",
  "dificuldade": 5,
  "raciocinio": "Objetiva: pessoa comum. Subjetiva: aquele agente.",
  "enunciado": "A previsibilidade objetiva, elemento da tipicidade do crime culposo, deve ser aferida conforme as condições pessoais do agente, como idade, grau de instrução e experiência de vida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A previsibilidade objetiva usa como medida uma pessoa comum, de prudência média, colocada naquela situação. Se essa pessoa podia prever o resultado, o requisito está presente. As condições pessoais do autor servem para a previsibilidade subjetiva, analisada depois, na culpabilidade.",
  "pegadinha": "A posição na tipicidade está certa, e o que foi trocado é a medida usada.",
  "conhecimento": "Elementos do crime culposo: previsibilidade objetiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-09",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Resultado",
  "subassunto": "Resultado jurídico e naturalístico",
  "dificuldade": 5,
  "raciocinio": "Resultado jurídico: todo crime tem. Naturalístico: nem todo crime tem.",
  "enunciado": "A violação de domicílio, crime de mera conduta, não produz resultado naturalístico, mas apresenta resultado jurídico, pois todo crime implica lesão ou perigo de lesão ao bem protegido pela norma.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Resultado naturalístico é mudança no mundo exterior, como a morte ou a perda de um bem. Alguns crimes não têm essa mudança. Resultado jurídico é a ofensa ao bem protegido, e isso existe em todos eles. Ao entrar na casa alheia sem permissão, o agente já fere a tranquilidade do lar (CP, art. 150).",
  "pegadinha": "Ler que o crime não tem resultado e concluir que não há nenhum tipo de resultado.",
  "conhecimento": "CP, art. 150; resultado jurídico (normativo) e naturalístico.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-10",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Nexo causal",
  "subassunto": "Limite à regressão causal",
  "dificuldade": 5,
  "raciocinio": "Primeiro, é causa? Depois, houve dolo ou culpa?",
  "enunciado": "Pela teoria da equivalência dos antecedentes, a fabricação lícita da arma integra a cadeia causal do homicídio cometido pelo comprador, mas o fabricante não responde pelo crime por não ter agido com dolo nem com culpa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Faça o teste: sem a arma, aquela morte não teria ocorrido daquele modo. Então, a fabricação é causa física. Só que causar não é o mesmo que responder. Sem dolo e sem culpa não há crime (CP, arts. 18 e 19). É esse filtro que impede de voltar sem fim na cadeia de causas.",
  "pegadinha": "Negar que a fabricação seja causa só porque a punição seria absurda.",
  "conhecimento": "CP, arts. 13, caput, 18 e 19.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-11",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Crime preterdoloso",
  "subassunto": "Latrocínio e preterdolo",
  "dificuldade": 5,
  "raciocinio": "Matou por querer, pela violência do roubo? Continua latrocínio.",
  "enunciado": "O latrocínio é crime essencialmente preterdoloso, pois a morte, resultado que agrava o roubo, há de decorrer de culpa do agente, configurando-se, se houver dolo quanto a ela, concurso entre roubo e homicídio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O latrocínio é roubo qualificado pelo resultado morte (CP, art. 157, § 3º, II). A morte pode vir de dolo ou de culpa, desde que resulte da violência usada no roubo. Preterdoloso é só o caso em que há dolo no começo e culpa no fim, como na lesão corporal seguida de morte (art. 129, § 3º).",
  "pegadinha": "Todo preterdoloso é qualificado pelo resultado, mas nem todo qualificado pelo resultado é preterdoloso.",
  "conhecimento": "CP, arts. 19, 129, § 3º, e 157, § 3º, II.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x04-12",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Nexo causal",
  "subassunto": "Equivalência e causalidade adequada",
  "dificuldade": 5,
  "raciocinio": "Regra: equivalência. Exceção do § 1º: causalidade adequada.",
  "enunciado": "Ao dispor que se considera causa a ação ou omissão sem a qual o resultado não teria ocorrido, o Código Penal adotou como regra a teoria da causalidade adequada, reservando a da equivalência dos antecedentes à superveniência de causa relativamente independente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os nomes estão trocados. A frase “sem a qual o resultado não teria ocorrido” é a da equivalência dos antecedentes, regra do art. 13, caput. A causalidade adequada aparece como exceção no § 1º: a causa posterior que, por si só, produz o resultado afasta a imputação, e o agente responde só pelos atos já praticados.",
  "pegadinha": "A citação da lei está perfeita. O erro está no nome da teoria.",
  "conhecimento": "CP, art. 13, caput e § 1º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-01",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estado de necessidade",
  "subassunto": "Dever de indenizar o terceiro inocente",
  "dificuldade": 5,
  "raciocinio": "Bem de inocente sacrificado: sem crime, mas com indenização.",
  "enunciado": "Reconhecido na esfera penal o estado de necessidade de quem, para desviar de pedestre surgido de repente por culpa própria, colide com veículo regularmente estacionado, fica afastado o dever de indenizar o dono deste.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O dono do carro estacionado não causou o perigo. Quando se sacrifica o bem de um terceiro inocente, o estado de necessidade é chamado de agressivo. Não há crime, mas continua o dever de indenizar (Código Civil, art. 929). Quem paga pode depois cobrar do verdadeiro causador do perigo (art. 930).",
  "pegadinha": "A ideia de que o fato lícito na esfera penal nunca gera indenização.",
  "conhecimento": "CP, art. 24; Código Civil, arts. 188, II, 929 e 930.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-02",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estado de necessidade",
  "subassunto": "Perigo provocado por culpa",
  "dificuldade": 5,
  "raciocinio": "Criou o perigo de propósito: não pode alegar. Por descuido: pode.",
  "enunciado": "Conforme a doutrina majoritária, quem provoca incêndio por imprudência pode invocar o estado de necessidade em relação à lesão causada a terceiro durante a fuga, sem prejuízo de responder pelo incêndio culposo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 24 do CP nega a excludente a quem provocou o perigo “por sua vontade”. Para a maioria dos autores, a expressão se refere ao dolo. Quem causou o perigo só por descuido ainda pode se salvar com amparo da lei. Ele responde, porém, pelo crime culposo que já tinha praticado.",
  "pegadinha": "Estender a vedação, que trata do perigo criado de propósito, ao perigo criado por descuido.",
  "conhecimento": "CP, arts. 24, caput, e 250, § 2º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-03",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Legítima defesa",
  "subassunto": "Ataque de animal",
  "dificuldade": 5,
  "raciocinio": "Perigo de animal ou coisa: necessidade. Agressão humana: legítima defesa.",
  "enunciado": "Quem abate cão que o ataca espontaneamente age em estado de necessidade, mas, se o ataque foi ordenado pelo dono do animal, a hipótese é de legítima defesa, por se tratar de agressão humana.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Agressão é conduta de pessoa. O animal que ataca sozinho cria um perigo, e afastar um perigo é estado de necessidade. Se o dono manda o cão atacar, o animal vira um instrumento, como uma arma. A agressão passa a ser do dono, e a reação é legítima defesa.",
  "pegadinha": "O ataque parece igual nos dois casos, mas a origem dele é diferente.",
  "conhecimento": "CP, arts. 24 e 25.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-04",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Legítima defesa",
  "subassunto": "Possibilidade de fuga",
  "dificuldade": 5,
  "raciocinio": "Necessidade: se der, fuja. Legítima defesa: não precisa fugir.",
  "enunciado": "A exemplo do que ocorre no estado de necessidade, a legítima defesa tem caráter subsidiário, de modo que não aproveita ao agredido que, podendo fugir com segurança, opta por repelir a agressão injusta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No estado de necessidade, o perigo não podia “de outro modo” ser evitado. Se dava para fugir, a excludente não vale. Na legítima defesa, o art. 25 do CP não faz essa exigência. Ninguém é obrigado a recuar diante de uma agressão injusta. O que a lei cobra é meio necessário e uso moderado.",
  "pegadinha": "Levar um requisito verdadeiro do estado de necessidade para a legítima defesa.",
  "conhecimento": "CP, arts. 24 e 25; commodus discessus (saída mais cômoda).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-05",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estado de necessidade",
  "subassunto": "Perigo atual e agressão iminente",
  "dificuldade": 5,
  "raciocinio": "Na lei: perigo só atual; agressão atual ou iminente.",
  "enunciado": "Segundo a literalidade do Código Penal, tanto o perigo, no estado de necessidade, quanto a agressão, na legítima defesa, podem ser atuais ou iminentes, desde que não provocados dolosamente pelo agente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Compare os textos. O art. 24 fala apenas em “perigo atual”. O art. 25 fala em “agressão, atual ou iminente”. Parte da doutrina aceita também o perigo iminente no estado de necessidade, mas não é isso que está escrito na lei, e o item pergunta pela letra do Código.",
  "pegadinha": "A expressão “segundo a literalidade” pede o texto da lei, e não a opinião da doutrina.",
  "conhecimento": "CP, arts. 24, caput, e 25, caput.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-06",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Legítima defesa",
  "subassunto": "Agressão praticada por inimputável",
  "dificuldade": 5,
  "raciocinio": "Injusta é a agressão sem amparo na lei, e não a de agressor culpável.",
  "enunciado": "A agressão praticada por inimputável autoriza a legítima defesa, uma vez que a injustiça do ataque é aferida objetivamente, independentemente da culpabilidade de quem o realiza.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Agressão injusta é a que contraria o Direito, e isso se verifica na etapa da ilicitude. Saber se o agressor tinha capacidade de entender é assunto da culpabilidade, que vem depois. Por isso, a vítima pode se defender do ataque de um doente mental. A doutrina só recomenda mais cautela na reação.",
  "pegadinha": "Pensar que, se o agressor não é punido, o ataque dele seria lícito.",
  "conhecimento": "CP, arts. 25 e 26.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-07",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Legítima defesa",
  "subassunto": "Defesa real contra defesa putativa",
  "dificuldade": 5,
  "raciocinio": "Real contra putativa: cabe. Real contra real: não cabe.",
  "enunciado": "Não se admite legítima defesa real contra quem atua em legítima defesa putativa, pois este, por supor sinceramente que será atacado, não pratica agressão injusta.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Quem age em defesa putativa imagina um ataque que não existe. A boa-fé pode livrá-lo da pena, mas não torna lícito o ataque a um inocente. Para a pessoa atacada, a agressão é injusta, e ela pode se defender de verdade. O que não existe é legítima defesa real contra legítima defesa real.",
  "pegadinha": "A sinceridade do erro não muda o lado de quem está sendo atacado sem motivo.",
  "conhecimento": "CP, arts. 20, § 1º, e 25.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-08",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estado de necessidade",
  "subassunto": "Necessidade recíproca",
  "dificuldade": 5,
  "raciocinio": "Necessidade: dois direitos em conflito. Defesa: um certo e um errado.",
  "enunciado": "Admite-se o estado de necessidade recíproco, mas não a legítima defesa real recíproca, visto que, nesta, a reação justificada de um dos envolvidos retira da conduta do outro o amparo da excludente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Dois náufragos podem disputar a mesma boia. Nenhum dos dois agrediu o outro sem razão: ambos tentam salvar um direito próprio, e os dois são amparados. Na legítima defesa é diferente. Ela exige agressão injusta. Se um se defende de forma lícita, o outro é o agressor e não pode alegar defesa.",
  "pegadinha": "Aplicar a mesma resposta às duas excludentes.",
  "conhecimento": "CP, arts. 24 e 25.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-09",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estado de necessidade",
  "subassunto": "Dever legal de enfrentar o perigo",
  "dificuldade": 5,
  "raciocinio": "Dever de enfrentar o perigo só impede o estado de necessidade.",
  "enunciado": "Quem tem o dever legal de enfrentar o perigo, como o policial em serviço, não pode alegar estado de necessidade, vedação que o Código Penal estende à legítima defesa, por identidade de fundamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte reproduz a regra do art. 24, § 1º, do CP. Essa proibição, porém, só existe no estado de necessidade. O policial atacado pode agir em legítima defesa como qualquer pessoa. O art. 25, parágrafo único, ainda menciona de modo expresso o agente de segurança que protege refém.",
  "pegadinha": "A regra verdadeira do começo dá força à extensão inventada no final.",
  "conhecimento": "CP, arts. 24, § 1º, e 25, parágrafo único.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-10",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Causas supralegais",
  "subassunto": "Consentimento do ofendido",
  "dificuldade": 5,
  "raciocinio": "O “não querer” está no tipo? Atípico. Não está? Exclui a ilicitude.",
  "enunciado": "O consentimento do ofendido afasta a tipicidade quando o dissenso integra a descrição do crime, como na violação de domicílio, e atua como causa supralegal de exclusão da ilicitude nos demais casos de bem disponível e titular capaz.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Entrar em casa alheia só é crime se for contra a vontade de quem mora nela (CP, art. 150). Se o morador deixa entrar, falta uma parte do tipo. Em outros crimes, a falta de vontade não está escrita na lei. Neles, o consentimento pode afastar a ilicitude, mesmo sem previsão no art. 23, se o bem for disponível.",
  "pegadinha": "Dizer que o consentimento tem sempre o mesmo efeito.",
  "conhecimento": "CP, arts. 23 e 150; causa supralegal de justificação.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-11",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Legítima defesa",
  "subassunto": "Legítima defesa sucessiva",
  "dificuldade": 5,
  "raciocinio": "Excesso é agressão nova e autoriza defesa.",
  "enunciado": "Cessada a agressão, se o agredido prossegue golpeando o agressor já dominado, este não poderá invocar legítima defesa contra tais golpes, por ter dado causa, com a agressão inicial, à situação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A defesa só é legítima enquanto existe agressão. Quando o agressor já está dominado, continuar a bater é excesso, e o excesso é uma nova agressão injusta. Contra ela, o agressor inicial pode se defender. É a legítima defesa sucessiva. Ter começado a briga não lhe tira o direito de se proteger do excesso.",
  "pegadinha": "O senso comum diz que quem começou perde qualquer direito.",
  "conhecimento": "CP, arts. 23, parágrafo único, e 25.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x05-12",
  "materia": "penal",
  "aula": "penal-03",
  "topico": "Estrito cumprimento do dever legal",
  "subassunto": "Comunicação ao particular",
  "dificuldade": 5,
  "raciocinio": "Excludente de ilicitude é do fato, e todos que participam dele aproveitam.",
  "enunciado": "O particular que, chamado pelos policiais, auxilia no arrombamento de porta durante o regular cumprimento de mandado de busca é também alcançado pelo estrito cumprimento do dever legal, dada a natureza objetiva da excludente.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A lei permite arrombar a porta quando o morador desobedece à ordem de abrir (CPP, art. 245, § 2º). O fato se torna lícito. Um mesmo fato não pode ser lícito para o policial e ilícito para quem o ajudou. Por isso, a excludente alcança coautores e partícipes. O excesso, se houver, é punido (CP, art. 23, parágrafo único).",
  "pegadinha": "Reservar a excludente só para servidores públicos.",
  "conhecimento": "CP, art. 23, III; CPP, art. 245, § 2º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-01",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Teorias da culpabilidade",
  "subassunto": "Teoria limitada",
  "dificuldade": 5,
  "raciocinio": "Errou o fato: tipo. Errou o que a lei permite: proibição.",
  "enunciado": "Pela teoria limitada da culpabilidade, o erro sobre a situação de fato de uma causa de justificação recebe tratamento de erro de tipo, ao passo que o erro sobre a existência ou os limites dessa causa é erro de proibição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Imagine dois enganos na legítima defesa. No primeiro, a pessoa acha que está sendo atacada e não está: errou sobre o fato, e vale a regra do erro de tipo (CP, art. 20, § 1º). No segundo, ela vê o fato certo, mas acha que a lei permite mais do que permite: é erro de proibição (art. 21). Essa é a teoria adotada pelo Código.",
  "pegadinha": "A teoria extremada trata os dois enganos como erro de proibição.",
  "conhecimento": "CP, art. 20, § 1º, e art. 21; teoria limitada da culpabilidade.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-02",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Teorias da culpabilidade",
  "subassunto": "Psicológico-normativa e normativa pura",
  "dificuldade": 5,
  "raciocinio": "Normativa pura: culpabilidade sem dolo e sem culpa.",
  "enunciado": "Na teoria psicológico-normativa, dolo e culpa migraram para o fato típico, permanecendo na culpabilidade a imputabilidade, a potencial consciência da ilicitude e a exigibilidade de conduta diversa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O item descreve a teoria normativa pura, ligada ao finalismo. Na psicológico-normativa, o dolo e a culpa ainda estavam dentro da culpabilidade, ao lado da imputabilidade e da exigibilidade de conduta diversa. A mudança do dolo e da culpa para o fato típico só veio depois.",
  "pegadinha": "A descrição está perfeita, só que pertence à teoria seguinte.",
  "conhecimento": "Psicológica, psicológico-normativa e normativa pura.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-03",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Imputabilidade",
  "subassunto": "Critério biopsicológico",
  "dificuldade": 5,
  "raciocinio": "Doença mental: doença + incapacidade na hora do fato.",
  "enunciado": "Comprovado por perícia que o réu era portador de esquizofrenia ao tempo do crime, impõe-se o reconhecimento da inimputabilidade, sendo dispensável apurar se ele compreendia o caráter ilícito do fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Para a doença mental, o Código adota o critério biopsicológico (art. 26). São duas exigências: a doença e, por causa dela, a total incapacidade de entender o fato ou de se controlar naquele momento. A doença sozinha não basta. O critério puramente biológico só vale para os menores de dezoito anos.",
  "pegadinha": "O laudo que confirma a doença parece resolver tudo.",
  "conhecimento": "CP, art. 26, caput (biopsicológico), e art. 27 (biológico).",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-04",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Imputabilidade",
  "subassunto": "Maioridade durante crime permanente",
  "dificuldade": 5,
  "raciocinio": "Crime permanente: vale a idade enquanto ele ainda está acontecendo.",
  "enunciado": "O agente que, aos dezessete anos, participa do início de um sequestro e nele persiste até depois de completar dezoito anos, mantendo a vítima em cativeiro, responderá criminalmente como imputável.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O sequestro é crime permanente: a consumação se prolonga enquanto a vítima está presa. Depois do aniversário de dezoito anos, o agente continuou praticando o crime, já imputável. Por isso, responde na esfera criminal. Seria diferente se o crime fosse instantâneo e tivesse terminado antes dos dezoito anos.",
  "pegadinha": "Olhar só o começo da ação e concluir que cabe apenas medida socioeducativa.",
  "conhecimento": "CP, arts. 4º, 27 e 148.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-05",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Imputabilidade",
  "subassunto": "Absolvição imprópria",
  "dificuldade": 5,
  "raciocinio": "Inimputável: absolve e trata. Semi-imputável: condena, e a pena pode ser trocada.",
  "enunciado": "Ao reconhecer que o autor de fato típico e ilícito era inteiramente incapaz, por doença mental, de compreender a ilicitude, o juiz proferirá sentença condenatória e substituirá a pena por medida de segurança.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O inimputável não tem culpabilidade, e sem ela não há condenação. A sentença é absolutória imprópria: absolve, mas impõe medida de segurança (CPP, art. 386, parágrafo único, III). Condenar e trocar a pena pela medida de segurança é possível para o semi-imputável, que tem a capacidade apenas reduzida (CP, art. 98).",
  "pegadinha": "A medida de segurança aparece nos dois casos, e o que muda é o tipo de sentença.",
  "conhecimento": "CPP, art. 386, parágrafo único, III; CP, arts. 26, 97 e 98.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-06",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Medida de segurança",
  "subassunto": "Limite de duração",
  "dificuldade": 5,
  "raciocinio": "Teto da medida de segurança: pena máxima prevista para o crime.",
  "enunciado": "Embora o Código Penal preveja prazo indeterminado para a medida de segurança, o STJ firmou que sua duração não pode ultrapassar o limite máximo da pena abstratamente cominada ao delito praticado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 97, § 1º, do CP diz que a medida dura enquanto não cessar a periculosidade. Como não existe sanção perpétua, a Súmula 527 do STJ criou um teto: a pena máxima prevista em lei para aquele crime. Não se usa a pena que seria aplicada no caso, e sim a prevista em abstrato.",
  "pegadinha": "Confundir com a pena aplicada em concreto ou com o limite geral de quarenta anos do art. 75.",
  "conhecimento": "CP, art. 97, § 1º; Súmula 527 do STJ.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-07",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Imputabilidade",
  "subassunto": "Embriaguez acidental incompleta",
  "dificuldade": 5,
  "raciocinio": "Inteiramente incapaz: isento. Sem a plena capacidade: pena menor.",
  "enunciado": "É isento de pena o agente que, por embriaguez proveniente de caso fortuito ou força maior, não possuía, ao tempo da ação ou da omissão, a plena capacidade de entender o caráter ilícito do fato.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Repare em “plena capacidade”. Quem não tinha a capacidade plena ainda tinha uma parte dela: a embriaguez era incompleta. Nesse caso, o art. 28, § 2º, do CP só permite reduzir a pena, de um a dois terços. A isenção exige embriaguez completa e agente inteiramente incapaz (art. 28, § 1º).",
  "pegadinha": "As duas frases da lei são quase iguais: “inteiramente incapaz” isenta, “não possuía a plena capacidade” reduz.",
  "conhecimento": "CP, art. 28, §§ 1º e 2º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-08",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Consciência da ilicitude",
  "subassunto": "Basta o conhecimento potencial",
  "dificuldade": 5,
  "raciocinio": "Podia saber? Responde com pena menor. Não podia saber? Isento.",
  "enunciado": "Quem pratica o fato sem consciência atual de sua ilicitude, embora pudesse alcançá-la nas circunstâncias, tem a culpabilidade excluída, subsistindo apenas eventual responsabilidade civil.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A culpabilidade pede só a consciência potencial da ilicitude. Basta que a pessoa pudesse saber que o ato era proibido. Se podia saber e não soube, o erro era evitável: ela responde pelo crime, com a pena reduzida de um sexto a um terço (CP, art. 21). Só o erro inevitável isenta de pena.",
  "pegadinha": "“Sem consciência atual” parece suficiente para afastar a culpa.",
  "conhecimento": "CP, art. 21, caput e parágrafo único.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-09",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Exigibilidade de conduta diversa",
  "subassunto": "Coação moral resistível",
  "dificuldade": 5,
  "raciocinio": "Irresistível: só o coator responde. Resistível: respondem os dois.",
  "enunciado": "Sendo resistível a coação moral, o coagido responde pelo crime com pena atenuada, ao passo que o coator responde pelo mesmo fato com a pena agravada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Se dava para resistir, era possível exigir outro comportamento, e a culpabilidade continua. O coagido ganha só uma atenuante (CP, art. 65, III, “c”). Quem coage outra pessoa a executar o crime responde junto, com agravante (art. 62, II). Na coação irresistível, só o coator é punido (art. 22).",
  "pegadinha": "Aplicar à coação resistível o efeito da irresistível, que isenta o coagido.",
  "conhecimento": "CP, arts. 22, 62, II, e 65, III, “c”.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-10",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Exigibilidade de conduta diversa",
  "subassunto": "Obediência hierárquica",
  "dificuldade": 5,
  "raciocinio": "Obediência hierárquica só existe no serviço público.",
  "enunciado": "A obediência hierárquica exclui a culpabilidade do subordinado que cumpre ordem não manifestamente ilegal, inclusive na relação entre empregado e empregador, desde que haja subordinação jurídica entre eles.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A excludente do art. 22 do CP exige relação de direito público, como a do servidor com o chefe. A subordinação do emprego privado é de outra natureza e não serve. O empregado pode até ser beneficiado por outro motivo, como a coação moral irresistível ou o erro, mas não pela obediência hierárquica.",
  "pegadinha": "O requisito da ordem não manifestamente ilegal está certo, e a extensão ao emprego privado está errada.",
  "conhecimento": "CP, art. 22; hierarquia de direito público.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-11",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Emoção e paixão",
  "subassunto": "Efeitos na pena",
  "dificuldade": 5,
  "raciocinio": "Domínio + logo em seguida: diminuição. Influência: atenuante.",
  "enunciado": "A emoção não exclui a imputabilidade, mas, no homicídio, o domínio de violenta emoção logo em seguida a injusta provocação da vítima é causa de diminuição de pena, e a simples influência de violenta emoção é atenuante genérica.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 28, I, do CP afasta a ideia de que emoção ou paixão livram da pena. Elas podem, porém, diminuí-la. Se a pessoa está dominada pela emoção e reage logo, o homicídio é privilegiado (art. 121, § 1º). Se está só influenciada, sem exigência de reação imediata, há atenuante (art. 65, III, “c”).",
  "pegadinha": "Trocar “domínio” por “influência” muda a fase da pena.",
  "conhecimento": "CP, arts. 28, I, 65, III, “c”, e 121, § 1º.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x06-12",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Imputabilidade",
  "subassunto": "Embriaguez preordenada e patológica",
  "dificuldade": 5,
  "raciocinio": "Bebeu para cometer o crime: agrava. Doença do álcool: art. 26.",
  "enunciado": "A embriaguez preordenada, além de não afastar a imputabilidade, agrava a pena, enquanto a patológica pode levar à isenção de pena, por receber o tratamento dado à doença mental.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Na preordenada, a pessoa bebe para criar coragem de cometer o crime. Isso é agravante (CP, art. 61, II, “l”). Na patológica, a dependência do álcool já é uma doença. Se ela tirou por completo a capacidade de entender ou de se controlar, aplica-se o art. 26, como em outras doenças mentais.",
  "pegadinha": "Achar que nenhuma forma ligada ao álcool fora do caso fortuito pode isentar de pena.",
  "conhecimento": "CP, arts. 26, 28, II, e 61, II, “l”.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-01",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de tipo",
  "subassunto": "Erro sobre elementar e desclassificação",
  "dificuldade": 5,
  "raciocinio": "Errou uma elementar? Veja se o resto da conduta forma outro crime.",
  "enunciado": "O erro inevitável sobre a condição de funcionário público do ofendido afasta o dolo do desacato, mas não impede que o autor da ofensa responda por injúria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Para haver desacato (CP, art. 331), o agente precisa saber que ofende um funcionário público. Se ele não sabe, falta dolo quanto a essa parte do crime. A vontade de ofender a pessoa, porém, continua. Por isso, resta a injúria (art. 140). Nem todo erro de tipo inevitável deixa a pessoa sem punição.",
  "pegadinha": "A regra geral diz que o erro inevitável leva à atipicidade, mas aqui sobra outro crime.",
  "conhecimento": "CP, arts. 20, caput, 140 e 331.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-02",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de tipo",
  "subassunto": "Crime putativo por erro de tipo",
  "dificuldade": 5,
  "raciocinio": "Quer o crime, mas ele não existe: putativo. Existe, mas não sabe: erro de tipo.",
  "enunciado": "Quem transporta talco supondo tratar-se de cocaína não responde por tráfico, por ser o crime apenas imaginário, situação inversa à de quem transporta cocaína supondo ser talco, em que falta o dolo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "São dois enganos opostos. No primeiro, a pessoa quer cometer o crime, mas a substância não é droga: é o crime putativo por erro de tipo, e o fato é atípico. No segundo, existe droga de verdade, mas a pessoa não sabe: é o erro de tipo, que exclui o dolo (CP, art. 20). Como o tráfico não tem forma culposa, ela não é punida.",
  "pegadinha": "Punir o primeiro pela má intenção. Só a intenção não forma crime.",
  "conhecimento": "CP, art. 20, caput; Lei 11.343/2006, art. 33.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-03",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de tipo",
  "subassunto": "Erro determinado por terceiro",
  "dificuldade": 5,
  "raciocinio": "Enganou de propósito: autor mediato. Enganado sem culpa: não responde.",
  "enunciado": "O agente que, com intenção de matar, entrega a outrem veneno rotulado como remédio, levando-o a ministrá-lo à vítima, é partícipe do homicídio doloso, respondendo o executor, se inevitável seu erro, pela forma culposa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "São dois enganos no item. Quem provoca o erro de propósito usa o outro como instrumento. É autor mediato, e não partícipe (CP, art. 20, § 2º). Já o executor que não tinha como perceber a troca não age com dolo nem com culpa, e não responde por nada. Só o erro evitável permitiria o crime culposo.",
  "pegadinha": "O erro inevitável do executor aparece ligado à consequência do erro evitável.",
  "conhecimento": "CP, art. 20, caput e § 2º; autoria mediata.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-04",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro acidental",
  "subassunto": "Erro na execução e erro sobre a pessoa",
  "dificuldade": 5,
  "raciocinio": "Nos dois casos, vale a vítima pretendida.",
  "enunciado": "No erro na execução com resultado único, diversamente do que ocorre no erro sobre a pessoa, consideram-se as condições da vítima efetivamente atingida, já que o agente identificou corretamente o alvo.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "As duas figuras são diferentes na origem. No erro sobre a pessoa, o agente confunde quem é a vítima. No erro na execução, sabe quem é, mas erra a mira. A consequência, porém, é igual: valem as condições da pessoa que ele queria atingir. O art. 73 do CP manda aplicar a regra do art. 20, § 3º.",
  "pegadinha": "A diferença na causa do erro não cria diferença na consequência.",
  "conhecimento": "CP, arts. 20, § 3º, e 73.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-05",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro acidental",
  "subassunto": "Erro na execução em legítima defesa",
  "dificuldade": 5,
  "raciocinio": "Troque a vítima real pela visada e veja se havia legítima defesa.",
  "enunciado": "O policial que, em legítima defesa, dispara contra agressor armado e, por erro na execução, atinge apenas terceiro continua, em regra, amparado pela excludente na esfera penal, pois se consideram as condições da pessoa visada.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Pelo art. 73 do CP, quem erra o alvo é tratado como se tivesse acertado quem pretendia. Se tivesse acertado o agressor, estaria em legítima defesa. Logo, a excludente continua valendo no campo penal. A indenização ao terceiro inocente é outro assunto, decidido na esfera civil.",
  "pegadinha": "O terceiro não agrediu ninguém, e isso leva a negar a excludente.",
  "conhecimento": "CP, arts. 20, § 3º, 25 e 73.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-06",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro acidental",
  "subassunto": "Limite do resultado diverso do pretendido",
  "dificuldade": 5,
  "raciocinio": "Quis o mais grave e só causou o menor? Tentativa do mais grave.",
  "enunciado": "Quem atira para matar desafeto, erra o alvo e atinge apenas a vidraça de uma loja responde por culpa pelo resultado diverso do pretendido, ficando absorvida por este a tentativa de homicídio.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 74 do CP pune o resultado diverso por culpa, “se o fato é previsto como crime culposo”. O dano não tem forma culposa. Aplicar a regra deixaria sem punição quem tentou matar. Por isso, ela é afastada, e o agente responde por tentativa de homicídio.",
  "pegadinha": "A regra do art. 74 foi feita para o caso contrário: quis quebrar a vidraça e feriu alguém.",
  "conhecimento": "CP, arts. 14, II, 74 e 163.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-07",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de proibição",
  "subassunto": "Erro de proibição indireto",
  "dificuldade": 5,
  "raciocinio": "Fato visto certo, lei entendida errado: erro de proibição.",
  "enunciado": "Incorre em erro de proibição indireto o proprietário que, ciente de que lesionar alguém é proibido, dispara contra ladrão desarmado em fuga por acreditar que a lei autoriza essa reação, fazendo jus à redução de pena, se evitável o erro.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O proprietário viu os fatos como eram. Ele sabia que o ladrão estava desarmado e fugindo. Seu engano foi sobre o que a lei permite, isto é, sobre os limites da legítima defesa. Isso é erro de proibição indireto. Se podia ter percebido o engano, a pena cai de um sexto a um terço (CP, art. 21).",
  "pegadinha": "Pensar em erro de tipo, que só caberia se ele errasse sobre os fatos, como imaginar uma arma.",
  "conhecimento": "CP, arts. 21 e 25.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-08",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de proibição",
  "subassunto": "Desconhecimento da lei",
  "dificuldade": 5,
  "raciocinio": "Não conhecia a lei: atenuante. Não sabia que era proibido, mas podia saber: diminuição.",
  "enunciado": "O desconhecimento da lei é inescusável e, por isso, não repercute na pena, diversamente do erro evitável sobre a ilicitude do fato, que acarreta sua diminuição de um sexto a um terço.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 21 do CP diz mesmo que o desconhecimento da lei é inescusável, ou seja, não livra da pena. Mas ele tem efeito: é circunstância atenuante (art. 65, II). Já o erro evitável sobre a ilicitude é causa de diminuição, nas frações indicadas. São efeitos diferentes, em fases diferentes do cálculo.",
  "pegadinha": "“Inescusável” não quer dizer “sem nenhum efeito”.",
  "conhecimento": "CP, arts. 21 e 65, II.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-09",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de proibição",
  "subassunto": "Erro mandamental",
  "dificuldade": 5,
  "raciocinio": "Não viu o perigo: tipo. Viu, mas achou que não devia agir: proibição.",
  "enunciado": "Incorre em erro de tipo o garantidor que, percebendo com exatidão o perigo corrido pela vítima, permanece inerte por acreditar que o ordenamento não lhe impõe o dever de socorrê-la.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O garantidor entendeu a situação de fato: viu o perigo. Errou sobre o que a lei manda. É erro de proibição mandamental, com os efeitos do art. 21 do CP. Haveria erro de tipo se o engano fosse sobre o fato, por exemplo, se ele achasse que a pessoa estava só brincando na água.",
  "pegadinha": "O dever de agir aparece ligado ao tipo omissivo, e isso sugere erro de tipo.",
  "conhecimento": "CP, arts. 13, § 2º, 20 e 21.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-10",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro acidental",
  "subassunto": "Erro sobre o nexo causal",
  "dificuldade": 5,
  "raciocinio": "Quis matar, e a ação dele matou: o caminho exato não importa.",
  "enunciado": "Se o agente, com intenção de matar a vítima por asfixia, comprime-lhe o rosto com um travesseiro, e ela morre de parada cardíaca provocada pela agressão, haverá homicídio doloso consumado, por ser acidental o erro sobre o nexo causal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O agente queria matar, agiu para isso e a morte veio da ação dele. Só a forma exata foi diferente da imaginada. Esse desvio, chamado aberratio causae, é erro acidental e não afasta o dolo. Não é o mesmo que dolo geral, em que há dois atos e a morte vem do segundo.",
  "pegadinha": "A causa médica diferente da planejada faz pensar em tentativa.",
  "conhecimento": "CP, arts. 13, 18, I, e 121; erro de tipo acidental.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-11",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Descriminantes putativas",
  "subassunto": "Culpa imprópria e tentativa",
  "dificuldade": 5,
  "raciocinio": "Culpa comum: sem tentativa. Culpa imprópria: cabe tentativa.",
  "enunciado": "Se o erro evitável sobre a situação de fato leva o agente a atirar contra suposto agressor, que sobrevive, é inadmissível a tentativa, pois a conduta é punida como crime culposo, categoria com ela incompatível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Em regra, crime culposo não admite tentativa. Aqui está a exceção. O agente atirou porque quis acertar, só que por engano evitável sobre os fatos. A ação é dolosa, e a lei apenas a pune com a pena do crime culposo (CP, art. 20, § 1º). Isso é culpa imprópria, e nela a doutrina admite a tentativa.",
  "pegadinha": "A regra geral é verdadeira, mas não vale para a culpa imprópria.",
  "conhecimento": "CP, arts. 14, II, e 20, § 1º, parte final.",
  "origem": "inedita"
 },
 {
  "id": "fx-penal-geral-x07-12",
  "materia": "penal",
  "aula": "penal-04",
  "topico": "Erro de tipo",
  "subassunto": "Erro sobre elemento normativo do tipo",
  "dificuldade": 5,
  "raciocinio": "A palavra está escrita no crime? O erro sobre ela é de tipo.",
  "enunciado": "Para a doutrina que prevalece, quando a expressão “indevidamente” integra a descrição legal do crime, o equívoco do agente quanto ao caráter indevido da conduta é tratado como erro de tipo, e não como erro de proibição.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Normalmente, o engano sobre ser ou não permitido é erro de proibição. Mas alguns crimes trazem isso dentro do próprio texto, com palavras como “indevidamente” ou “sem justa causa”. Nesse caso, o engano recai sobre um elemento do tipo. Aplica-se o art. 20 do CP, que exclui o dolo.",
  "pegadinha": "Todo engano sobre a licitude parece erro de proibição.",
  "conhecimento": "CP, arts. 20, caput, 21 e 151; elemento normativo do tipo.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-01",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Retratação da representação",
  "subassunto": "Regra geral e violência doméstica",
  "dificuldade": 5,
  "raciocinio": "Separar os dois marcos e ver qual deles cada lei escolheu.",
  "enunciado": "Em regra, a representação pode ser retratada até o oferecimento da denúncia; nos crimes praticados com violência doméstica contra a mulher, a renúncia à representação só é admitida perante o juiz, em audiência própria, até esse mesmo marco.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A primeira parte está certa: o art. 102 do Código Penal fala em oferecimento da denúncia. Na Lei Maria da Penha, a exigência de juiz e de audiência própria também está certa. O erro é o “mesmo marco”. O art. 16 dessa lei permite a renúncia antes do recebimento da denúncia, que é um momento posterior.",
  "pegadinha": "Igualar o oferecimento (ato do MP) ao recebimento (ato do juiz).",
  "conhecimento": "Regra geral: até o oferecimento. Lei Maria da Penha: antes do recebimento, perante o juiz.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-02",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada subsidiária",
  "subassunto": "Início do prazo de seis meses",
  "dificuldade": 5,
  "raciocinio": "Perguntar a partir de quando a vítima poderia agir.",
  "enunciado": "Na ação penal privada subsidiária da pública, a decadência do direito de queixa conta-se do dia em que se esgota o prazo para o oferecimento da denúncia, e não do dia em que o ofendido veio a saber quem é o autor do crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O prazo de seis meses tem dois pontos de partida diferentes. Na ação privada comum e na representação, ele começa quando a vítima descobre quem é o autor. Na subsidiária, a vítima só pode agir depois que o MP perde o prazo. Por isso, o art. 103 do Código Penal manda contar do fim do prazo da denúncia.",
  "pegadinha": "Aplicar à subsidiária o marco da ação privada comum.",
  "conhecimento": "Perdido esse prazo pela vítima, o MP ainda pode denunciar, enquanto não houver prescrição.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-03",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Perdão do ofendido",
  "subassunto": "Concurso de querelados",
  "dificuldade": 5,
  "raciocinio": "Juntar as duas regras: extensão a todos e efeito só para quem aceita.",
  "enunciado": "O perdão concedido a um dos querelados a todos aproveita, sem que produza, todavia, efeito em relação ao querelado que o recusa, contra o qual a ação penal privada prosseguirá.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O perdão é bilateral: só vale para quem aceita. Dado a um dos acusados, ele alcança os outros, porque a vítima não pode escolher quem quer punir. Mas quem prefere provar a inocência pode recusar, e o processo segue só contra essa pessoa (CP, art. 106, I e III; CPP, art. 51).",
  "pegadinha": "Achar que o perdão se impõe também a quem o recusou.",
  "conhecimento": "A renúncia é unilateral e vem antes da ação. O perdão depende de aceitação e vem depois da queixa.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-04",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Perdão do ofendido",
  "subassunto": "Pluralidade de ofendidos",
  "dificuldade": 5,
  "raciocinio": "Ver se a pluralidade está do lado de quem ofende ou de quem foi ofendido.",
  "enunciado": "Se duas pessoas forem vítimas do mesmo crime de ação penal privada, o perdão concedido por uma delas e aceito pelo querelado extingue a punibilidade também quanto ao direito da outra, em razão da indivisibilidade da ação penal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A indivisibilidade olha para os autores: a queixa contra um obriga ao processo de todos. Ela não permite que uma vítima decida pela outra. O art. 106, II, do Código Penal diz que o perdão de um dos ofendidos não prejudica o direito dos outros. A segunda vítima pode continuar com a sua queixa.",
  "pegadinha": "Usar a indivisibilidade, que vale entre os autores, para juntar as vítimas.",
  "conhecimento": "Perdão a um autor aproveita aos outros autores. Perdão de uma vítima não atinge as outras vítimas.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-05",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Renúncia ao direito de queixa",
  "subassunto": "Indenização do dano",
  "dificuldade": 5,
  "raciocinio": "Conferir de qual lei o item fala antes de decidir.",
  "enunciado": "Segundo o Código Penal, a prática de ato incompatível com a vontade de exercer o direito de queixa importa renúncia tácita, efeito que não se extrai, porém, do fato de o ofendido receber a indenização do dano causado pelo crime.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A renúncia pode ser expressa ou tácita. A tácita nasce de um ato que não combina com a vontade de processar, como convidar o autor para padrinho de casamento. Receber indenização não entra nessa conta, pois a vítima só está recuperando o prejuízo (CP, art. 104, parágrafo único). Cuidado com o juizado especial: ali, o acordo civil homologado pelo juiz implica renúncia (Lei 9.099/1995, art. 74).",
  "pegadinha": "Tratar o recebimento da indenização como desistência de punir.",
  "conhecimento": "No juizado, o que gera a renúncia é o acordo homologado, por regra própria.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-06",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada personalíssima",
  "subassunto": "Morte do ofendido",
  "dificuldade": 5,
  "raciocinio": "Reconhecer o crime do art. 236 e lembrar a sua regra própria.",
  "enunciado": "No crime de induzimento a erro essencial e ocultação de impedimento ao casamento, falecido o contraente enganado antes da queixa, o direito de ação transmite-se ao ascendente, ao descendente ou ao irmão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Esse crime, do art. 236 do Código Penal, é o exemplo de ação privada personalíssima. A queixa só pode ser dada pelo contraente enganado, e o direito morre com ele. A lista de sucessores (cônjuge, ascendente, descendente e irmão) vale para a ação privada comum, não para esta.",
  "pegadinha": "Aplicar a sucessão da ação privada comum a um crime em que só a vítima pode agir.",
  "conhecimento": "Na personalíssima não há sucessão por morte nem queixa dada por representante legal.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-07",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Requisição do Ministro da Justiça",
  "subassunto": "Prazo",
  "dificuldade": 5,
  "raciocinio": "Lembrar a quem o art. 38 do CPP dirige o prazo.",
  "enunciado": "A requisição do Ministro da Justiça, condição de procedibilidade exigida em alguns crimes de ação pública, sujeita-se ao prazo decadencial de seis meses que a lei fixa para a representação do ofendido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A requisição é mesmo condição para o MP denunciar em certos crimes, como os contra a honra do Presidente da República. Mas a lei só deu prazo decadencial à queixa e à representação (CPP, art. 38). Como não há prazo para o ministro, ele pode requisitar enquanto o crime não prescrever.",
  "pegadinha": "Estender à requisição o prazo que a lei só criou para o ofendido.",
  "conhecimento": "Representação: seis meses. Requisição: sem prazo decadencial, até a prescrição.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-08",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Ação penal privada subsidiária",
  "subassunto": "Negligência do querelante",
  "dificuldade": 5,
  "raciocinio": "Perguntar de quem é a ação na origem: do Estado ou da vítima?",
  "enunciado": "Proposta a queixa subsidiária, o Ministério Público pode aditá-la, intervir em todos os termos do processo e interpor recurso; se o querelante for negligente, ocorrerá a perempção, com a extinção da punibilidade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Os poderes do MP na primeira parte estão no art. 29 do CPP. O fim está errado. O crime continua a ser de ação pública, então a negligência do querelante não apaga a punição. Nesse caso, o MP retoma a ação como parte principal. A perempção só existe na ação exclusivamente privada (CPP, art. 60).",
  "pegadinha": "Levar a perempção, própria da ação privada, para um crime de ação pública.",
  "conhecimento": "Na subsidiária, o MP também pode repudiar a queixa e oferecer denúncia substitutiva.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-09",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Queixa por procurador",
  "subassunto": "Poderes especiais",
  "dificuldade": 5,
  "raciocinio": "Separar a regra (poderes e menção do fato) da exceção (diligência prévia).",
  "enunciado": "A queixa pode ser dada por procurador com poderes especiais, devendo constar do mandato a menção do fato criminoso, salvo quando esses esclarecimentos dependerem de diligências que devam ser previamente requeridas no juízo criminal.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A queixa abre um processo criminal contra alguém, e quem acusa sem razão pode responder por isso. Por isso, a procuração comum não basta. O art. 44 do CPP exige poderes especiais, com o nome do acusado e a menção do fato. A exceção do fim também está no artigo: às vezes o dado só aparece depois de uma diligência pedida ao juiz.",
  "pegadinha": "Desconfiar da ressalva final, que está na própria lei.",
  "conhecimento": "A representação também pode ser feita por procurador com poderes especiais (CPP, art. 39).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-10",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Morte ou ausência do ofendido",
  "subassunto": "Sucessão no direito de queixa",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas hipóteses e os dois direitos: oferecer e prosseguir.",
  "enunciado": "No caso de morte do ofendido ou quando declarado ausente por decisão judicial, o direito de oferecer queixa ou de prosseguir na ação passará ao cônjuge, ao ascendente, ao descendente ou ao irmão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 31 do CPP e o art. 100, § 4º, do Código Penal trazem essa regra. Ela vale em dois casos: morte e ausência declarada pelo juiz. A sucessão serve para começar a ação e também para continuar a que já existe. A exceção é a ação personalíssima, em que ninguém substitui a vítima.",
  "pegadinha": "Pensar que os parentes só podem continuar a ação já proposta.",
  "conhecimento": "Se aparecerem dois ou mais interessados, o cônjuge tem preferência, seguido do parente mais próximo (CPP, art. 36).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-11",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Representação do ofendido",
  "subassunto": "Forma e efeitos",
  "dificuldade": 5,
  "raciocinio": "Dividir em duas perguntas: a forma é livre? O MP fica obrigado?",
  "enunciado": "A representação prescinde de fórmula sacramental, bastando que fique clara a vontade da vítima de ver apurado o fato; uma vez oferecida, não vincula o Ministério Público, que pode deixar de denunciar se não houver justa causa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "“Prescindir” é dispensar. A representação pode ser escrita ou falada, e até o registro da ocorrência serve, se mostrar a vontade da vítima (CPP, art. 39). Ela é uma autorização, não uma ordem. Quem decide se há elementos para acusar é o MP, que é o titular da ação pública.",
  "pegadinha": "Ler “prescinde” como “exige” ou achar que a representação obriga a denúncia.",
  "conhecimento": "A representação é condição de procedibilidade: sem ela, nem o inquérito pode começar (CPP, art. 5º, § 4º).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-01-12",
  "materia": "proc",
  "aula": "proc-01",
  "topico": "Indisponibilidade da ação pública",
  "subassunto": "Ação e recurso",
  "dificuldade": 5,
  "raciocinio": "Testar se a mesma razão da primeira regra serve para a segunda.",
  "enunciado": "O Ministério Público não poderá desistir da ação penal que tenha proposto, vedação que não alcança o recurso que haja interposto, do qual poderá desistir a qualquer tempo, antes do julgamento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A ação pública não pertence ao promotor, e sim à sociedade. Por isso, o art. 42 do CPP proíbe a desistência da ação. A mesma ideia vale para o recurso: o art. 576 diz que o MP não poderá desistir do recurso que haja interposto. Ele pode não recorrer, mas, se recorreu, vai até o fim.",
  "pegadinha": "Confundir não recorrer (permitido) com desistir do recurso já interposto (proibido).",
  "conhecimento": "O MP pode pedir a absolvição do réu nas alegações finais. Isso não é desistir da ação.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-01",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Provas não repetíveis",
  "subassunto": "Contraditório diferido",
  "dificuldade": 5,
  "raciocinio": "Verificar se a prova poderia ser refeita na instrução.",
  "enunciado": "O laudo de lesão corporal produzido durante o inquérito, sem a participação da defesa, pode fundamentar a condenação, pois se trata de prova não repetível, sujeita a contraditório diferido.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Em regra, o juiz não pode condenar só com o que foi colhido no inquérito (CPP, art. 155). A própria regra traz exceções: provas cautelares, não repetíveis e antecipadas. A lesão some com o tempo, então o exame precisa ser feito logo. A defesa se manifesta depois, em juízo, e pode contestar o laudo. Esse é o contraditório diferido, ou seja, adiado.",
  "pegadinha": "Achar que tudo o que vem do inquérito é proibido como base da condenação.",
  "conhecimento": "Elementos informativos comuns podem ser usados, mas nunca sozinhos.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-02",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Ônus da prova",
  "subassunto": "Iniciativa do juiz",
  "dificuldade": 5,
  "raciocinio": "Separar a regra do ônus da prova do poder complementar do juiz.",
  "enunciado": "Embora a prova da alegação incumba a quem a fizer, o Código de Processo Penal faculta ao juiz determinar, de ofício, no curso da instrução ou antes de proferir sentença, a realização de diligências para dirimir dúvida sobre ponto relevante.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "Cada parte prova o que afirma. Mesmo assim, o art. 156, II, do CPP permite que o juiz mande fazer diligências quando ficar com dúvida sobre ponto importante. É uma atuação complementar: ele tira dúvida, não faz o papel da acusação. Ao julgar o Pacote Anticrime, o STF manteve essa possibilidade, dentro dos limites da lei.",
  "pegadinha": "Concluir que o sistema acusatório eliminou toda iniciativa do juiz na prova.",
  "conhecimento": "Se a dúvida continuar depois das diligências, o réu é absolvido.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-03",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Objeto da prova",
  "subassunto": "Fatos que dispensam prova",
  "dificuldade": 5,
  "raciocinio": "Testar cada tipo de fato da lista, um por um.",
  "enunciado": "No processo penal, independem de prova os fatos notórios, os axiomáticos e os presumidos por lei, bem como os fatos incontroversos, assim entendidos os admitidos por ambas as partes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "Fato notório (todos conhecem), axiomático (evidente por si) e presumido por lei dispensam prova. O erro está no último. No processo civil, o que as partes aceitam não precisa de prova. No penal, precisa, porque está em jogo a liberdade. Nem a confissão do réu basta sozinha (CPP, art. 197).",
  "pegadinha": "Trazer para o processo penal a regra dos fatos incontroversos do processo civil.",
  "conhecimento": "Fatos inúteis, que não influem na decisão, também não precisam de prova.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-04",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Prova ilícita",
  "subassunto": "Juiz que teve contato com a prova",
  "dificuldade": 5,
  "raciocinio": "Perguntar se a regra lida no Código ainda está em vigor.",
  "enunciado": "Segundo o STF, é constitucional o dispositivo do Pacote Anticrime que impede de proferir a sentença ou o acórdão o juiz que tenha conhecido do conteúdo da prova declarada inadmissível.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei 13.964/2019 criou essa regra no art. 157, § 5º, do CPP. A ideia era evitar que o juiz fosse influenciado pela prova ilícita. Ao julgar as ações contra o Pacote Anticrime, em 2023, o STF declarou o § 5º inconstitucional. Então, o juiz que viu a prova ilícita não fica impedido só por isso.",
  "pegadinha": "Lembrar do texto da lei e esquecer a decisão do STF.",
  "conhecimento": "O restante do art. 157 continua valendo: a prova ilícita é desentranhada e, preclusa a decisão, inutilizada.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-05",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Exame complementar",
  "subassunto": "Contagem dos trinta dias",
  "dificuldade": 5,
  "raciocinio": "Conferir o prazo e também o marco inicial.",
  "enunciado": "Para classificar a lesão corporal como grave em razão da incapacidade para as ocupações habituais, o exame complementar deve ser feito logo que decorra o prazo de trinta dias, contado da data do primeiro exame pericial.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A lesão é grave quando a vítima fica mais de trinta dias sem poder exercer as ocupações habituais. O exame complementar confirma isso. O prazo está certo, mas o início não. O art. 168, § 2º, do CPP manda contar da data do crime, pois é dali que a incapacidade começa.",
  "pegadinha": "Contar os trinta dias do primeiro laudo, que pode ter sido feito dias depois.",
  "conhecimento": "A falta do exame complementar pode ser suprida por prova testemunhal (art. 168, § 3º).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-06",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Autópsia",
  "subassunto": "Prazo mínimo",
  "dificuldade": 5,
  "raciocinio": "Ler a exceção e ver quem decide e o que precisa registrar.",
  "enunciado": "A autópsia será feita pelo menos seis horas depois do óbito, salvo se os peritos, pela evidência dos sinais de morte, julgarem que possa ser feita antes daquele prazo, o que declararão no auto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O prazo de seis horas evita que se faça a autópsia em alguém que ainda possa estar vivo. Se os sinais de morte são claros, os peritos podem antecipar o exame, mas precisam registrar isso no auto. É o art. 162 do CPP. Na morte violenta, basta o exame externo quando não houver infração a apurar ou quando as lesões externas mostrarem a causa da morte.",
  "pegadinha": "Achar que a antecipação depende de ordem do juiz ou do delegado.",
  "conhecimento": "Quem avalia a evidência dos sinais de morte são os próprios peritos.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-07",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Divergência entre peritos",
  "subassunto": "Terceiro perito",
  "dificuldade": 5,
  "raciocinio": "Seguir a ordem do art. 180 até o último passo.",
  "enunciado": "Havendo divergência entre os peritos, a autoridade nomeará um terceiro; se este divergir de ambos, prevalecerá a conclusão do terceiro, sem prejuízo de o juiz rejeitá-la na sentença.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A nomeação do terceiro perito está no art. 180 do CPP. Mas ele não é um árbitro que dá a palavra final. Se o terceiro também discordar dos dois, a autoridade poderá mandar fazer novo exame, por outros peritos. A ideia do fim, de que o juiz pode rejeitar o laudo, está certa (art. 182).",
  "pegadinha": "Ver no terceiro perito um voto de desempate.",
  "conhecimento": "Antes disso, cada perito registra as suas conclusões ou faz o próprio laudo.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-08",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Pedido de perícia",
  "subassunto": "Indeferimento pela autoridade policial",
  "dificuldade": 5,
  "raciocinio": "Conferir quem pode negar, em que caso e qual é a exceção.",
  "enunciado": "A perícia requerida pelas partes pode ser negada tanto pelo juiz quanto pela autoridade policial, quando não for necessária ao esclarecimento da verdade, salvo no caso de exame de corpo de delito.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 184 do CPP autoriza os dois a negar perícia inútil. Isso evita pedidos feitos só para atrasar. A exceção é o exame de corpo de delito. Quando a infração deixa vestígios, ele é indispensável (art. 158), então não pode ser negado por falta de necessidade.",
  "pegadinha": "Achar que só o juiz pode negar perícia.",
  "conhecimento": "A confissão do acusado não supre a falta do exame de corpo de delito.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-09",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Interrogatório",
  "subassunto": "Novo interrogatório",
  "dificuldade": 5,
  "raciocinio": "Ver se existe limite de momento ou de iniciativa na lei.",
  "enunciado": "Ainda que o acusado já tenha sido interrogado ao fim da instrução, o juiz poderá proceder a novo interrogatório a todo tempo, de ofício ou a pedido fundamentado de qualquer das partes.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O interrogatório é meio de prova e também de defesa. Se surgir algo novo, pode ser preciso ouvir o acusado outra vez. O art. 196 do CPP permite isso a todo tempo, por vontade do juiz ou a pedido das partes, desde que o pedido seja fundamentado.",
  "pegadinha": "Pensar que o interrogatório só acontece uma vez, por ser o último ato da instrução.",
  "conhecimento": "No novo interrogatório, o acusado mantém o direito ao silêncio e à entrevista reservada com o defensor.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-10",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Testemunhas",
  "subassunto": "Parentes e compromisso",
  "dificuldade": 5,
  "raciocinio": "Juntar o art. 206 (quem pode recusar) com o art. 208 (quem não se compromete).",
  "enunciado": "O irmão do acusado pode recusar-se a depor, salvo quando não for possível, por outro modo, obter ou integrar a prova do fato; caso deponha, prestará o compromisso legal de dizer a verdade.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A recusa do irmão e a exceção estão no art. 206 do CPP. O erro é o compromisso. O art. 208 diz que não se toma compromisso dos parentes do art. 206, dos doentes mentais e dos menores de 14 anos. Essas pessoas são ouvidas como informantes, e o juiz dá à fala o valor que merecer.",
  "pegadinha": "Achar que todo mundo que depõe assume o compromisso.",
  "conhecimento": "Também podem recusar-se: ascendente, descendente, afim em linha reta, cônjuge, pai, mãe e filho adotivo.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-11",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Testemunhas",
  "subassunto": "Segredo profissional",
  "dificuldade": 5,
  "raciocinio": "Contar os requisitos da exceção e ver se os dois estão presentes.",
  "enunciado": "Psicólogo arrolado sobre fatos que conheceu ao atender uma paciente, ainda que por ela desobrigado do segredo, não pode ser compelido a prestar o depoimento.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 207 do CPP proíbe o depoimento de quem deve guardar segredo por causa da profissão. A exceção pede duas coisas ao mesmo tempo: que a parte interessada libere do segredo e que o profissional queira depor. A lei diz “se, desobrigadas pela parte interessada, quiserem dar o seu testemunho”. Só a liberação da paciente não basta.",
  "pegadinha": "Achar que a liberação pelo paciente cria o dever de depor.",
  "conhecimento": "Parente do acusado pode recusar-se. Quem guarda segredo profissional é proibido de depor.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-02-12",
  "materia": "proc",
  "aula": "proc-02",
  "topico": "Testemunhas",
  "subassunto": "Número por procedimento",
  "dificuldade": 5,
  "raciocinio": "Montar a sequência de números e testar cada procedimento.",
  "enunciado": "Sem contar as referidas e as que não prestem compromisso, cada parte pode arrolar até oito testemunhas no procedimento ordinário, até cinco no sumário e até oito para depor no plenário do júri.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "No ordinário são oito (CPP, art. 401) e no sumário são cinco (art. 532). O erro está no plenário do júri: ali o limite é cinco (art. 422). O número oito vale para a primeira fase do júri, antes da pronúncia (art. 406). A lei também deixa fora da conta as referidas e as que não prestam compromisso.",
  "pegadinha": "Usar no plenário o número da primeira fase do júri.",
  "conhecimento": "No procedimento sumaríssimo do juizado especial, o limite é de três (Lei 9.099/1995, art. 34).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-01",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Audiência de custódia",
  "subassunto": "Forma de realização",
  "dificuldade": 5,
  "raciocinio": "Lembrar a redação atual do art. 310 e ver o que é regra e o que é exceção.",
  "enunciado": "A audiência de custódia será promovida em até vinte e quatro horas após a realização da prisão, em regra com a apresentação presencial do preso, admitida a videoconferência apenas em caso de força maior, por decisão justificada do juiz.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O prazo está certo: até 24 horas depois da prisão. A forma foi invertida. Desde a Lei 15.358/2026, o art. 310 do CPP manda fazer a audiência por videoconferência em tempo real. A forma presencial virou a exceção: só em força maior e com decisão justificada.",
  "pegadinha": "Responder com a regra antiga, em que a videoconferência era a exceção.",
  "conhecimento": "Mesmo na força maior, a forma presencial é vedada se for demasiadamente custosa ou muito arriscada (art. 310, § 13).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão temporária",
  "subassunto": "Fim do prazo",
  "dificuldade": 5,
  "raciocinio": "Ver se a lei exige uma nova decisão para soltar.",
  "enunciado": "Esgotado o prazo da prisão temporária sem notícia de prorrogação ou de decretação da preventiva, a autoridade responsável pela custódia comunicará o fato ao juiz e aguardará a expedição do alvará de soltura.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A prisão temporária já nasce com data para acabar, e o mandado informa o dia da soltura. Pela Lei 7.960/1989 (art. 2º, § 7º), terminado o prazo, o preso é posto em liberdade imediatamente, sem precisar de nova ordem do juiz. Só continua preso se já houver comunicação de prorrogação ou de preventiva.",
  "pegadinha": "Achar que toda soltura depende de alvará do juiz.",
  "conhecimento": "O dia em que o mandado é cumprido entra na conta do prazo.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-03",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão domiciliar",
  "subassunto": "Hipóteses do art. 318",
  "dificuldade": 5,
  "raciocinio": "Identificar se o item fala de preso cautelar ou de condenado.",
  "enunciado": "O juiz poderá substituir a prisão preventiva pela domiciliar quando o agente for maior de setenta anos ou estiver extremamente debilitado por motivo de doença grave, exigida, em ambos os casos, prova idônea.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A doença grave com extrema debilidade está no art. 318 do CPP, e a prova idônea também. A idade está errada: o art. 318 fala em maior de 80 anos. Os 70 anos aparecem na Lei de Execução Penal, que trata do condenado no regime aberto, uma situação diferente.",
  "pegadinha": "Trocar a idade do CPP (80) pela da Lei de Execução Penal (70).",
  "conhecimento": "A domiciliar do CPP substitui a preventiva. A da execução é para quem já cumpre pena.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-04",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão domiciliar da gestante e da mãe",
  "subassunto": "Cumulação com cautelares",
  "dificuldade": 5,
  "raciocinio": "Conferir as duas condições e depois a possibilidade de somar medidas.",
  "enunciado": "A prisão preventiva imposta à mulher gestante será substituída por domiciliar se ela não tiver cometido crime com violência ou grave ameaça a pessoa nem contra seu filho ou dependente, sem prejuízo da aplicação simultânea de medidas cautelares diversas.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 318-A do CPP traz as duas condições: crime sem violência ou grave ameaça a pessoa e crime que não seja contra o filho ou dependente. O art. 318-B permite somar medidas do art. 319, como a tornozeleira. Note o verbo: a lei diz “será substituída”, e não “poderá ser”.",
  "pegadinha": "Achar que a domiciliar exclui a tornozeleira e as outras cautelares.",
  "conhecimento": "A regra também vale para a mãe ou responsável por crianças ou pessoas com deficiência.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-05",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão preventiva",
  "subassunto": "Revisão a cada noventa dias",
  "dificuldade": 5,
  "raciocinio": "Juntar o texto do art. 316 com a interpretação do STF.",
  "enunciado": "Conforme o STF, a inobservância do prazo de noventa dias para a revisão da necessidade da prisão preventiva não implica a sua revogação automática, devendo o juízo competente ser instado a reavaliar os fundamentos da medida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 316, parágrafo único, do CPP manda o juiz rever a preventiva a cada 90 dias e fala em prisão ilegal se ele não fizer isso. O STF interpretou a regra: passado o prazo, o preso não é solto na hora. O juiz é chamado a decidir se os motivos da prisão continuam.",
  "pegadinha": "Ler só o texto da lei e concluir que a soltura é automática.",
  "conhecimento": "A revisão é feita de ofício, pelo órgão que decretou a prisão.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-06",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão preventiva",
  "subassunto": "Finalidade",
  "dificuldade": 5,
  "raciocinio": "Separar cabimento (art. 313) de necessidade (art. 312).",
  "enunciado": "Recebida a denúncia por crime doloso punido com reclusão superior a quatro anos, a prisão preventiva pode ser decretada como decorrência do próprio recebimento, dispensada a demonstração de perigo gerado pela liberdade do acusado.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A pena acima de quatro anos só mostra que a preventiva é possível (CPP, art. 313, I). Ainda falta provar que há perigo na liberdade da pessoa (art. 312). O art. 313, § 2º, proíbe usar a preventiva como antecipação da pena ou como efeito imediato da investigação, da denúncia ou do seu recebimento.",
  "pegadinha": "Achar que o crime grave, sozinho, já justifica a prisão.",
  "conhecimento": "A preventiva pede prova do crime, indício suficiente de autoria e perigo atual.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-07",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão preventiva",
  "subassunto": "Pena máxima do crime",
  "dificuldade": 5,
  "raciocinio": "Testar o caso-limite: pena de exatamente quatro anos.",
  "enunciado": "Sendo o agente primário e inexistindo violência doméstica ou dúvida sobre sua identidade, admite-se a prisão preventiva nos crimes dolosos punidos com pena privativa de liberdade máxima igual ou superior a quatro anos.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "O art. 313, I, do CPP exige pena máxima superior a quatro anos. Se a pena máxima for de exatamente quatro anos, como no furto simples na sua forma tradicional, a regra não é atendida. O “igual ou superior a quatro” pertence a outro tema: é o que define o procedimento ordinário (art. 394).",
  "pegadinha": "Misturar o limite da preventiva com o do procedimento ordinário.",
  "conhecimento": "Para o reincidente em crime doloso, a preventiva cabe mesmo com pena menor (art. 313, II).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-08",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão preventiva",
  "subassunto": "Revogação e nova decretação",
  "dificuldade": 5,
  "raciocinio": "Perguntar se o ato favorece ou restringe a liberdade.",
  "enunciado": "O juiz pode revogar a prisão preventiva de ofício, se verificar a falta de motivo para que ela subsista, mas sua decretação, ainda que no curso da ação penal, depende de requerimento ou de representação.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "As duas partes tratam de movimentos opostos. Para soltar, o juiz pode agir sozinho (CPP, art. 316). Para prender, não: desde o Pacote Anticrime, o art. 311 exige pedido do MP, do querelante ou do assistente, ou representação da autoridade policial. Isso vale na investigação e também no processo.",
  "pegadinha": "Achar que, com a ação em curso, o juiz ainda pode decretar a preventiva sozinho.",
  "conhecimento": "Segundo o STJ, também não se converte flagrante em preventiva de ofício.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-09",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão preventiva",
  "subassunto": "Causas excludentes de ilicitude",
  "dificuldade": 5,
  "raciocinio": "Lembrar o art. 314 e conferir se a expressão absoluta está na lei.",
  "enunciado": "Se verificar, pelas provas constantes dos autos, que o agente praticou o fato em estrito cumprimento de dever legal, o juiz não poderá decretar a prisão preventiva em nenhum caso, mesmo havendo indício suficiente de autoria.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O art. 314 do CPP proíbe a preventiva quando as provas mostram estado de necessidade, legítima defesa, estrito cumprimento de dever legal ou exercício regular de direito. Faz sentido: se a conduta parece permitida pela lei, não há por que prender antes do julgamento. O “em nenhum caso” é da própria lei.",
  "pegadinha": "Marcar errado só por causa da expressão “em nenhum caso”.",
  "conhecimento": "No flagrante, a mesma situação permite liberdade provisória com termo de comparecimento (art. 310, § 1º).",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-10",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Medidas protetivas do art. 350-A do CPP",
  "subassunto": "Monitoração eletrônica",
  "dificuldade": 5,
  "raciocinio": "Ver se a lei usa “será” (obrigação) ou “poderá” (escolha).",
  "enunciado": "Aplicada medida protetiva de urgência ao autor de crime contra a dignidade sexual, na forma do Código de Processo Penal, a sujeição a monitoração eletrônica dependerá de prévio descumprimento da medida.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A Lei 15.280/2025 criou essas medidas no art. 350-A do CPP. O § 5º diz que a medida protetiva “será cumulada” com a monitoração eletrônica. Ou seja, a tornozeleira vem junto, desde o começo, sem esperar descumprimento. A vítima também recebe um aparelho que avisa quando o autor se aproxima.",
  "pegadinha": "Achar que a tornozeleira é um castigo para quem já descumpriu a ordem.",
  "conhecimento": "As medidas também valem para qualquer crime com vítima vulnerável, como criança, adolescente ou pessoa com deficiência.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-11",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão em flagrante",
  "subassunto": "Comunicações e prazos",
  "dificuldade": 5,
  "raciocinio": "Separar o que é imediato do que tem 24 horas.",
  "enunciado": "A prisão de qualquer pessoa e o local onde se encontre serão comunicados, em até vinte e quatro horas, ao juiz competente, ao Ministério Público e à família do preso, entregando-se no mesmo prazo a nota de culpa.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "São prazos diferentes. A comunicação da prisão é imediata (CPP, art. 306, caput, e CF, art. 5º, LXII). As 24 horas valem para enviar o auto de prisão ao juiz e para entregar a nota de culpa ao preso. O item pôs a comunicação dentro das 24 horas.",
  "pegadinha": "Dar às comunicações o prazo que é do auto e da nota de culpa.",
  "conhecimento": "Se o preso não indicar advogado, a cópia do auto vai para a Defensoria Pública, também em 24 horas.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-03-12",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Prisão temporária",
  "subassunto": "Requisitos fixados pelo STF",
  "dificuldade": 5,
  "raciocinio": "Conferir se cada exigência está na decisão do STF.",
  "enunciado": "Segundo o STF, a decretação da prisão temporária exige, além de fundadas razões de autoria em crime do rol legal, que a medida se justifique em fatos novos ou contemporâneos e que sejam insuficientes as cautelares diversas da prisão.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "O STF decidiu que a temporária precisa cumprir vários requisitos ao mesmo tempo. Ela deve ser imprescindível para a investigação, ter indícios contra a pessoa em crime da lista, apoiar-se em fatos recentes e ser adequada ao caso. Também só cabe se as cautelares mais leves não bastarem.",
  "pegadinha": "Achar que basta o crime estar na lista da Lei 7.960/1989.",
  "conhecimento": "A lista de crimes é taxativa, e o juiz nunca decreta a temporária de ofício.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-04-01",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Medidas cautelares",
  "subassunto": "Prisão preventiva como última opção",
  "dificuldade": 5,
  "raciocinio": "Conferir a ordem: primeiro as cautelares mais leves, depois a prisão.",
  "enunciado": "A prisão preventiva somente será determinada quando não for cabível a sua substituição por outra medida cautelar, devendo o não cabimento ser justificado de forma individualizada, com base em elementos presentes do caso concreto.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 0,
  "ordemFixa": true,
  "explicacao": "A prisão é a medida mais dura, então fica por último. O art. 282, § 6º, do CPP exige que o juiz explique por que as outras medidas não servem naquele caso. Frase genérica, que caberia em qualquer processo, não basta. É a ideia da preventiva como medida subsidiária.",
  "pegadinha": "Achar que o “somente” torna o item errado.",
  "conhecimento": "Subsidiária quer dizer que só entra quando as outras medidas não resolvem.",
  "origem": "inedita"
 },
 {
  "id": "fx-proc-04-02",
  "materia": "proc",
  "aula": "proc-04",
  "topico": "Medidas cautelares",
  "subassunto": "Quem pode pedir",
  "dificuldade": 5,
  "raciocinio": "Testar a regra do pedido em cada fase: investigação e processo.",
  "enunciado": "As medidas cautelares diversas da prisão serão decretadas pelo juiz a requerimento das partes ou de ofício, no curso da ação penal; na investigação, dependem de representação da autoridade policial ou de requerimento do Ministério Público.",
  "alternativas": [
   "Certo",
   "Errado"
  ],
  "correta": 1,
  "ordemFixa": true,
  "explicacao": "A parte da investigação está certa. No processo, o “de ofício” ficou no passado. O Pacote Anticrime mudou o art. 282, § 2º, do CPP, e o juiz passou a depender de pedido em todas as fases. Essa regra vale para as cautelares mais leves, e não só para a prisão.",
  "pegadinha": "Responder com a redação antiga, que deixava o juiz agir sozinho durante o processo.",
  "conhecimento": "Revogar ou substituir a medida sem motivo, isso o juiz pode fazer de ofício (art. 282, § 5º).",
  "origem": "inedita"
 }
];

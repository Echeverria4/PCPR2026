import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "pt-10",
  resumo: {
    ideia:
      "Concordar é fazer o verbo seguir o sujeito e fazer as palavras seguirem o substantivo. Primeiro ache o núcleo. Depois veja se a frase cai em um caso especial. São 18 blocos: regra geral e núcleo do sujeito; tipos de sujeito; coletivos e partitivos; porcentagens, frações e decimais; milhão, numerais e “cada um”; ter, vir e acentos; haver, existir e verbos sem sujeito; locução verbal; “Que” e “quem”; “Um dos que”, tratamento e silepse; sujeito oracional e infinitivo; voz passiva e “tratar-se de”; sujeito composto; núcleos ligados por ou, nem e com; verbo ser e horas; concordância nominal: adjetivos; composto, particípio e advérbio; anexo, quite e “é proibido”.",
    itens: [
      {
        parte: "1. Regra geral e núcleo do sujeito",
        termo: "Regra geral",
        faz: "O verbo concorda com o núcleo do sujeito, mesmo longe dele: o ruído dos caminhões perturba.",
        pista: "Ignore o que vem depois do “de”: o núcleo é “ruído”.",
      },
      {
        termo: "Número e pessoa",
        faz: "O verbo acompanha o sujeito no número (singular ou plural) e na pessoa (eu, tu, ele, nós, vós, eles): “Eu multei”, “Nós multamos”, “Os agentes multaram”.",
      },
      {
        termo: "Passo a passo",
        faz: "1) Marque o verbo. 2) Pergunte “quem?” ou “o quê?” antes dele. 3) Ponha a frase na ordem direta. 4) Ache a palavra principal (o núcleo). 5) Veja se é um caso especial.",
      },
      {
        termo: "Plural no meio engana",
        faz: "Palavras no plural entre o núcleo e o verbo são isca: “A fiscalização dos postos e das rodovias aumentou” (não “aumentaram”). Quem manda é “fiscalização”.",
      },
      {
        termo: "Sujeito comprido",
        faz: "Sujeito enorme, cheio de detalhes e até com oração dentro, continua com um núcleo só: “O patrulhamento que fazíamos nas rodovias do interior, nas noites de feriado, parou.” Núcleo: “patrulhamento”.",
      },
      {
        termo: "Trecho entre vírgulas",
        faz: "Explicação no meio afasta o núcleo do verbo, mas não muda nada: “A violência no trânsito, aquela que envolve vários tipos de crime, manteve a queda.” Leia sem o trecho.",
      },
      {
        termo: "Sujeito depois do verbo",
        faz: "Desvire a frase: “Findaram as longas conversas” = “As longas conversas findaram”; “Fazem muito barulho aqueles meninos” (plural, sujeito “meninos”); “Faltou água” (água faltou).",
      },
      {
        termo: "Complemento não manda",
        faz: "“A integridade dos alimentos contribui” (não “contribuem”). O “de + plural” é só complemento. Escolher entre núcleo e complemento só vale nas expressões de parte (a maioria de, metade de…).",
      },
      {
        termo: "Objeto não manda",
        faz: "O objeto não mexe no verbo: “Os dois diretores convidaram peritos, agentes e professores” concorda com “diretores”, não com a lista de convidados.",
      },
      {
        termo: "Sujeito × termo retomado",
        faz: "Numa sequência, a oração seguinte pode ter sujeito oculto. O nome lá atrás é só a ideia retomada, e o verbo concorda com ela: “A empresa contribui… (ela) investe, promove”.",
      },
      {
        parte: "2. Tipos de sujeito",
        termo: "Simples × composto",
        faz: "Simples: um núcleo (“O barulho das motos e dos caminhões incomoda”: “das motos e dos caminhões” é só detalhe). Composto: dois ou mais núcleos (“O agente e o perito saíram”).",
      },
      {
        termo: "Sujeito oculto",
        faz: "Não aparece, mas o verbo mostra quem é: “Saímos cedo” (nós). Também se chama desinencial ou elíptico.",
      },
      {
        termo: "Indeterminado na 3ª do plural",
        faz: "O verbo vai ao plural sem dizer quem fez: “Falaram bem de você.” Não há sujeito escondido na frase.",
      },
      {
        termo: "Indeterminado com “se”",
        faz: "Verbo sem objeto direto (com preposição, sem complemento ou de ligação) + “se” fica sempre no singular: “Precisa-se de motoristas”; “Obedeceu-se às ordens”; “Procedeu-se aos levantamentos”; “Trabalha-se muito aqui”; “Nunca se é totalmente feliz”.",
      },
      {
        termo: "Oração sem sujeito",
        faz: "Verbo impessoal fica na 3ª do singular: fenômeno da natureza (choveu), “haver” de existir ou ocorrer, tempo passado (há, faz, vai fazer) e “chega de”, “basta de”, “passa de”.",
      },
      {
        termo: "Verbo pronominal",
        faz: "Em “Os dias se passaram”, o “se” faz parte do verbo e o sujeito é “os dias”. Não é sujeito indeterminado.",
      },
      {
        termo: "Infinitivo com artigo",
        faz: "“O correr e o nadar fazem bem”: com artigo, o infinitivo vira substantivo e forma sujeito composto (plural). Não é sujeito oracional.",
      },
      {
        parte: "3. Coletivos e partitivos",
        termo: "Parte de um todo",
        faz: "“A metade dos condutores” aceita singular ou plural. “20% da frota” segue o número ou o termo. “Os 20%” pede plural.",
        pista: "Artigo antes do número: o verbo segue o número.",
      },
      {
        termo: "Expressões de parte",
        faz: "A maioria de, a minoria de, grande parte de, metade de, uma porção de, um grande número de + plural: o verbo segue a expressão ou o plural. “A maioria dos candidatos chegou” ou “chegaram”.",
      },
      {
        termo: "Coletivo com especificação",
        faz: "Coletivo seguido de “de + plural” também aceita os dois: “Um grupo de agentes fez a operação” ou “fizeram”.",
      },
      {
        termo: "Coletivo sozinho",
        faz: "Sem o “de + plural”, só singular: “A tropa avançou”; “O grupo alcançará os objetivos”.",
      },
      {
        termo: "Tudo no singular",
        faz: "Se o termo depois do “de” também é singular, só há uma saída: “A maioria do efetivo votou”; “Grande parte do avanço veio da tecnologia”.",
      },
      {
        termo: "Expressão de parte + “que”",
        faz: "O verbo depois do “que” também pode ir para os dois lados: “A maioria dos alunos que chega cedo” ou “que chegam cedo”.",
      },
      {
        parte: "4. Porcentagens, frações e decimais",
        termo: "Porcentagem",
        faz: "Segue o número ou o termo que vem depois: “80% da população é alfabetizada” (segue “população”) ou “80% da população são alfabetizados” (segue o número).",
      },
      {
        termo: "Decimal com especificação",
        faz: "Segue a parte inteira ou o termo: “1,4% dos motoristas é reincidente” (parte inteira 1) ou “são reincidentes” (motoristas).",
      },
      {
        termo: "Artigo ou pronome antes do número",
        faz: "Aí o verbo segue esse artigo ou pronome, sem escolha: “Os 80% restantes viverão…”; “Esses 10% são…”.",
      },
      {
        termo: "Decimal sozinho",
        faz: "Sem termo depois, o plural só começa no 2: “1,5 milhão foi gasto”; “2,3 milhões foram gastos”; “1,9 m de altura intimida”, mas “os 2,20 m intimidam”.",
      },
      {
        termo: "“1,5 milhões” não existe",
        faz: "Abaixo de 2, a palavra fica no singular: 1,5 milhão, 1,9 bilhão. De 2 em diante, plural: 2,1 milhões. Com termo depois, o verbo pode variar: “1,5 milhão de reais foi gasto” ou “foram gastos”.",
      },
      {
        termo: "Fração",
        faz: "Segue o número de cima (numerador): “Um quinto dos bens cabe ao herdeiro”; “Dois terços dos alunos compareceram”. Com numerador 1 e termo no plural, o plural também é aceito: “Um terço das mortes acontecem à noite”.",
      },
      {
        termo: "Tudo no plural",
        faz: "Se o número e o termo estão no plural, só cabe plural: “Sessenta por cento dos espectadores vaiaram” (nunca “vaiou”).",
      },
      {
        parte: "5. Milhão, numerais e “cada um”",
        termo: "Milhão e bilhão",
        faz: "Com “de + plural”, o verbo segue o número ou o termo: “1 milhão de torcedores assistiu ao jogo” ou “assistiram”.",
      },
      {
        termo: "Milhão e milhar são masculinos",
        faz: "Milhão, bilhão e milhar são palavras masculinas: “os milhares de pessoas” (nunca “as milhares”); “alguns milhões de pessoas”.",
      },
      {
        termo: "Adjetivo depois de milhão",
        faz: "Também pode seguir o número (masculino) ou o termo: “4,5 bilhões de pessoas vivem desprovidos de água” ou “desprovidas”. O sentido não muda, porque o número são as próprias pessoas.",
      },
      {
        termo: "Mais de um, menos de dois",
        faz: "O verbo segue o numeral: mais de um fiscal assinou; menos de dois fiscais assinaram.",
      },
      {
        termo: "Cerca de, perto de",
        faz: "Também seguem o numeral: “Cerca de mil pessoas compareceram”. É regra de forma, não de lógica: “mais de um” já são dois ou mais, mas o verbo fica no singular.",
      },
      {
        termo: "“Há” × “existe” com milhão",
        faz: "“Há 1 milhão de pessoas sem luz”: “1 milhão” é objeto de “há”. Trocando por “existe 1 milhão de pessoas”, “milhão” vira sujeito e o singular continua certo.",
      },
      {
        termo: "Cada um, nenhum",
        faz: "“Cada um de nós” e “nenhum de nós” pedem singular: “Cada um de nós sabe”; “Nenhum de nós faltou”. O plural é erro.",
      },
      {
        termo: "Quais de nós, quantos de nós",
        faz: "Pronome no plural + “de nós” aceita os dois: “Quais de nós teríamos pensado nisso?” ou “teriam”. Já “quem de nós” fica no singular: “Quem de nós acredita?”. E “Quantos agentes não permanecem…” vai ao plural.",
      },
      {
        parte: "6. Ter, vir e acentos",
        termo: "Tem × têm, vem × vêm",
        faz: "Singular sem acento, plural com chapéu: ele tem, eles têm; ele vem, eles vêm.",
      },
      {
        termo: "Derivados de ter e vir",
        faz: "No singular, acento agudo; no plural, chapéu: mantém/mantêm, detém/detêm, contém/contêm, obtém/obtêm, advém/advêm, provém/provêm, intervém/intervêm.",
      },
      {
        termo: "Ver e rever",
        faz: "Singular com chapéu, plural com “ee”: ele vê, eles veem; ele revê, eles reveem.",
      },
      {
        termo: "Acento mostra o número",
        faz: "O acento entrega se o sujeito é plural: “Países como o Brasil têm…” (núcleo “países”); “Suas palavras contêm exageros”.",
      },
      {
        termo: "Com “se” junto",
        faz: "“Muitas empresas mantêm-se por doações” (plural). Trocar por “mantém-se” é erro, porque o sujeito é “empresas”. “Casas que se mantêm frias” concorda com “casas”.",
      },
      {
        parte: "7. Haver, existir e verbos sem sujeito",
        termo: "Haver e fazer sem sujeito",
        faz: "“Haver” no sentido de existir e “fazer” de tempo ficam no singular, e passam isso ao auxiliar: deve haver, deve fazer.",
        pista: "“Existir” tem sujeito: devem existir barreiras.",
      },
      {
        termo: "Haver = existir",
        faz: "Não tem sujeito e fica sempre no singular. O que vem depois é objeto: “Há exceções”; “Havia dúvidas”; “Haverá vagas”.",
      },
      {
        termo: "Haver = ocorrer",
        faz: "Também fica no singular: “Houve três acidentes” = “Ocorreram três acidentes”; “Houve uma mudança” = “Ocorreu uma mudança”.",
      },
      {
        termo: "Haver de tempo",
        faz: "Tempo passado, sempre singular: “Há dez anos”; “a angústia que havia dias me consumia” (nunca “haviam dias”).",
      },
      {
        termo: "Existir, ocorrer e acontecer concordam",
        faz: "Têm sujeito e vão ao plural com ele: “Existem exceções”; “Ocorreram avanços”; “Sucederam fatos novos”. Na troca, o objeto do “haver” vira sujeito: “há um pressuposto” (objeto) × “existe um pressuposto” (sujeito).",
        pista: "“Existe alguns momentos” está errado: “existem”.",
      },
      {
        termo: "Erros clássicos com haver",
        faz: "“Haviam muitas pessoas”, “Houveram problemas”, “Sempre haverão descontentes”, “que hajam dúvidas”: todos errados no sentido de existir ou ocorrer. Certo: havia, houve, haverá, haja.",
      },
      {
        termo: "“Ter” no lugar de “haver”",
        faz: "“Tem muitas vagas” é fala do dia a dia. Na norma culta, “ter” no sentido de existir não serve: use “há” ou “existem”.",
      },
      {
        termo: "Troca mantém tempo e modo",
        faz: "Ao trocar “haver” por outro verbo, mantenha o tempo: “havia” → “existiam”; “há” → “existem”; “que haja” → “que exista” ou “que apareça”.",
      },
      {
        termo: "Fazer de tempo e clima",
        faz: "Singular sempre: “Faz dois anos”; “Faz muito calor”; “Fez 40 graus”. “Fazem cinco anos” é erro.",
      },
      {
        termo: "“Ir” de tempo",
        faz: "“Vai fazer dois anos” (nunca “Vão fazer”). O auxiliar fica no singular junto com o “fazer” impessoal.",
      },
      {
        termo: "Fenômenos da natureza",
        faz: "Chover, ventar, trovejar, amanhecer, anoitecer: singular. “Choveu muito nos últimos dias.”",
      },
      {
        termo: "Sentido figurado concorda",
        faz: "Fora do sentido natural, o verbo ganha sujeito e concorda: “Choveram críticas”; “Amanheci cansado”.",
      },
      {
        termo: "Chega de, basta de, passa de",
        faz: "Sem sujeito, ficam no singular: “Chega de reclamações”; “Basta de desculpas”; “Já passa das dez horas”.",
        pista: "Com sujeito de verdade, concorda: “Bastam duas pessoas para começar a briga”.",
      },
      {
        termo: "Haver como auxiliar",
        faz: "No sentido de “ter” antes de particípio, concorda: “Os agentes haviam saído”. Trocar “o que havia acontecido” por “o que teria acontecido” muda o sentido (fato × dúvida).",
      },
      {
        parte: "8. Locução verbal",
        termo: "Só o auxiliar varia",
        faz: "Na locução, quem muda é o primeiro verbo; o principal fica fixo: “Nós vamos sair”; “Os sistemas passam a decidir” (nunca “decidirem”); “coisas que devem ser feitas” (nunca “serem”).",
      },
      {
        termo: "Haver contamina o auxiliar",
        faz: "Com “haver” impessoal como verbo principal, o auxiliar também fica no singular: “Deve haver vagas”; “Poderá haver novas rebeliões”; “pode não mais haver impressões digitais” (“podem haver” é erro).",
      },
      {
        termo: "Existir na locução",
        faz: "“Existir” tem sujeito, então o auxiliar vai ao plural: “Devem existir vagas”; “Podem existir menos plantas”; “Poderão ocorrer novas rebeliões”.",
      },
      {
        termo: "Haver pessoal",
        faz: "Em alguns sentidos, “haver” concorda: “hei de vencer”, “hão de ser” (= ter de); “houveram por bem encerrar” (= acharam melhor); “os novatos se houveram bem” (= se comportaram); “vai se haver comigo” (= acertar contas).",
      },
      {
        termo: "“Parecer” + infinitivo",
        faz: "Dois jeitos certos: “Os agentes parecem estar cansados” (locução: só “parecem” varia) ou “Os agentes parece estarem cansados” (= parece que estão; formal e raro). Errado: “parecem estarem”.",
      },
      {
        parte: "9. “Que” e “quem”",
        termo: "“Que” e “quem”",
        faz: "Depois de “que”, o verbo segue o termo anterior: fui eu que assinei. Depois de “quem”: fui eu quem assinou, ou quem assinei.",
      },
      {
        termo: "“Que” segue o antecedente",
        faz: "O verbo depois do “que” concorda com a palavra que o “que” retoma: “Todos aqueles que estudaram foram aprovados”; “Fomos nós que pagamos”.",
      },
      {
        termo: "“Quem”: preferência e opção",
        faz: "Preferência: 3ª do singular (“Fomos nós quem pagou”). Também certo: concordar com o termo de antes (“Fomos nós quem pagamos”). Vale para “Somos nós quem paga” ou “pagamos”.",
      },
      {
        termo: "Não misture",
        faz: "“Foi eu que fiz” está errado. O “ser” concorda com “eu”: “Fui eu que fiz”.",
      },
      {
        termo: "Ache o antecedente",
        faz: "Pergunte quem faz a ação do verbo depois do “que”: em “os adultos, que têm mais concentração em casa”, quem tem são os adultos, por isso o plural.",
      },
      {
        termo: "Dois antecedentes possíveis",
        faz: "“Uma rede de normas que atinge” (retoma “rede”) ou “que atingem” (retoma “normas”): os dois estão certos. Trocar o número troca o termo retomado.",
      },
      {
        termo: "Troca que muda o sentido",
        faz: "“A dor daquelas pessoas que não me deixavam” (as pessoas não deixavam) × “que não me deixava” (a dor não deixava). Gramática certa nos dois, sentido diferente.",
      },
      {
        termo: "Só se fizer sentido",
        faz: "A escolha só vale se a frase continuar lógica: “atos de terceiro que sejam considerados crime” (são os atos que viram crime, não o terceiro).",
      },
      {
        termo: "Todo aquele que",
        faz: "“Todo aquele que almeja” (singular). Mudando para “todos que”, o verbo vai junto: “todos que almejam”. “Todos que almeja” é erro.",
      },
      {
        parte: "10. “Um dos que”, tratamento e silepse",
        termo: "Um dos que",
        faz: "Aceita os dois: “Não sou um daqueles que pensa nisso” ou “que pensam”; “Ela é uma das pessoas que precisava de ajuda” ou “precisavam”.",
      },
      {
        termo: "“Fui eu o último que…”",
        faz: "O verbo segue o sujeito ou o predicativo: “Fui eu o último que consegui a vaga” ou “que conseguiu”.",
      },
      {
        termo: "Predicativo do objeto",
        faz: "Concorda com o objeto: “Achei as provas difíceis”; “Considerei fáceis as questões e os simulados”.",
      },
      {
        termo: "Pronome de tratamento",
        faz: "Verbo e possessivo na 3ª pessoa, como “você”: “Vossa Excelência perdeu sua carteira?” (não “vossa carteira”). O adjetivo segue o sexo da pessoa: “Vossa Senhoria está cansado” (falando com um homem).",
      },
      {
        termo: "Vossa × Sua",
        faz: "Falando com a autoridade: “Vossa Excelência”. Falando dela para outra pessoa: “Sua Excelência, o Ministro, ficará hospedado aqui… faremos tudo para tornar sua visita agradável”.",
      },
      {
        termo: "Com “vós”, tudo em “vós”",
        faz: "Se a frase usa “vós”, o resto acompanha no plural: “Vós próprias trouxestes…, minhas caras senhoras”.",
      },
      {
        termo: "Silepse",
        faz: "Concordância com a ideia, não com a palavra escrita. Gênero: “A gente fica cansado” (quem fala é homem). Número: “A turma chegou; estavam animados”. Pessoa: “Os agentes desta equipe desejamos sorte” (quem fala se inclui).",
      },
      {
        termo: "Silepse aceita × erro",
        faz: "Silepse com base no sentido é aceita e não é erro. Já “a gente vamos” é fala popular e conta como erro.",
      },
      {
        termo: "Nome próprio no plural",
        faz: "Lugar ou título com forma de plural segue o artigo: com artigo no plural, verbo no plural; sem artigo, singular. Em título de obra sem artigo, os dois são aceitos: “Rodovias Perigosas mostra” ou “mostram”.",
        pista: "Com “os” na frente, trocar o plural pelo singular é erro.",
      },
      {
        parte: "11. Sujeito oracional e infinitivo",
        termo: "Sujeito em forma de oração",
        faz: "Quando o sujeito é uma oração, o verbo fica no singular. Teste: troque a oração por “isto”: “É preciso revisar os laudos” (isto é preciso); “Coube a elas resolver”; “Convém que você diga a verdade”.",
      },
      {
        termo: "Onde ele aparece",
        faz: "Verbos como convém, basta, falta, importa, parece, cabe; “ser/estar + adjetivo” (é bom, está claro, parece possível); e voz passiva (sabe-se, diz-se, conta-se, estima-se, é sabido que).",
      },
      {
        termo: "Exemplos de prova",
        faz: "“Chegar na hora representa compromisso”; “Acreditar naquilo era difícil”; “Não é possível perdê-la”; “Está claro que as regras mudaram” (nunca “Estão claros”). Todos no singular.",
      },
      {
        termo: "Oração × nome",
        faz: "Item com “(convir)”, “(caber)”, “(bastar)” testa isto: “Convém mudar as regras” (oração: singular) × “Convêm medidas urgentes” (nome no plural: plural). “Basta ler o edital” × “Bastam duas horas”.",
      },
      {
        termo: "Sujeito oracional com plural dentro",
        faz: "O plural dentro da oração não conta: “Guardar fotos em nuvens substituiu os álbuns” (não “substituíram”); “O excesso de alertas que acaba cansando prejudica” (núcleo “excesso”).",
      },
      {
        termo: "“Parece que…”",
        faz: "Com “que” depois, “parecer” fica no singular: “Parece que os agentes estão cansados” (isto parece).",
      },
      {
        termo: "Infinitivo: genérico × com dono",
        faz: "Sem flexão, a ação é geral: “Viver é perigoso”; “Está na hora de fazer a revisão”. Flexionado, mostra quem faz: “Está na hora de fazermos a revisão”; “Comprei o lanche para comermos”. A flexão também desfaz dúvida.",
      },
      {
        termo: "Infinitivo com sujeito claro",
        faz: "Se o infinitivo tem sujeito próprio, concorda com ele: “para ela não me julgar”; “para eles não me julgarem”; “É possível existirem redes sociais” (sujeito “redes”).",
      },
      {
        termo: "Infinitivo fixo",
        faz: "Não flexiona: 1) na locução (“Devo continuar estudando”; “Vocês poderiam ter dito”); 2) com pronome “os/as” + deixar, fazer, mandar, ver, ouvir, sentir: “Mandei-os sair”; “Deixei-os entrar”; “Não os fez desistir”.",
      },
      {
        termo: "Substantivo no lugar do pronome",
        faz: "Com substantivo, a flexão volta a ser livre: “Mandei os agentes sair” ou “saírem”.",
      },
      {
        termo: "Infinitivo livre",
        faz: "Fora dessas regras, quase sempre os dois servem: “É necessário compreender” ou “compreendermos” (foco na ação × foco em quem faz); “É importante estudar” ou “estudarmos”. Item que diz que a flexão gera erro aí está errado.",
      },
      {
        termo: "Complemento de adjetivo",
        faz: "Depois de adjetivo ou substantivo com “de” ou “a”, prefere-se o infinitivo fixo: “soluções fáceis de enxergar”; “propensão a comprar”.",
      },
      {
        parte: "12. Voz passiva e “tratar-se de”",
        termo: "Passiva com “ser”",
        faz: "Na voz passiva, o verbo e o particípio concordam com o sujeito que sofre a ação: “Os dados foram solicitados”; “Novos riscos, locais e globais, são criados”; “Não é observado o cuidado necessário” (sujeito “cuidado”, depois do verbo).",
      },
      {
        termo: "Passiva com “se”",
        faz: "Verbo que pede objeto direto + “se”: o verbo concorda com o termo que vem junto: “Vendem-se casas”; “Alugam-se salas”; “Doam-se cães e gatos”; “Adotaram-se novas regras”.",
      },
      {
        termo: "Teste da troca",
        faz: "Passe para “ser + particípio”: “Vendem-se casas” = “Casas são vendidas”. Se a troca funciona, o verbo concorda: “encontram-se administradores”, “buscam-se soluções”, “compartilham-se fotos” (todas no plural).",
      },
      {
        termo: "Passiva com sujeito singular",
        faz: "Se o termo é singular, o verbo fica no singular: “Analisou-se o comportamento dos jovens” (núcleo “comportamento”; “analisaram-se” é erro).",
      },
      {
        termo: "“Se” indeterminador × apassivador",
        faz: "Com preposição depois do verbo, o “se” indetermina e o verbo fica no singular: “Precisa-se de agentes” (“Precisam-se de” é erro). Sem preposição, é passiva e concorda: “Contratam-se agentes”.",
      },
      {
        termo: "Locução com “se”",
        faz: "Na passiva com “se” e locução, o auxiliar concorda: “Não se podem aceitar estes documentos” (= não podem ser aceitos).",
      },
      {
        termo: "Tratar-se de",
        faz: "Fica sempre no singular: “Trata-se de doenças graves”; “Trata-se de ideias novas”. O que vem depois do “de” é complemento, não sujeito.",
        pista: "Sem o “de”, é passiva: “Tratam-se doenças aqui” (doenças são tratadas).",
      },
      {
        termo: "Sujeito passivo longo",
        faz: "Na passiva, também vale achar o núcleo: “A estrutura administrativa e financeira foi revista” (núcleo “estrutura”, um só).",
      },
      {
        parte: "13. Sujeito composto",
        termo: "Sujeito composto",
        faz: "Antes do verbo, plural. Depois do verbo, plural ou o núcleo mais próximo. Com “eu”, primeira pessoa do plural.",
      },
      {
        termo: "Composto antes do verbo",
        faz: "Plural obrigatório: “A cultura e os costumes representam…”; “Muita atenção e muito cuidado são necessários”; “O perfil e a política das instituições impõem…” (concorda com os dois núcleos, não com “instituições”).",
      },
      {
        termo: "Composto depois do verbo",
        faz: "Plural ou o mais próximo: “Morreu a planta e a flor” ou “Morreram”; “onde exista respeito e igualdade” ou “existam”; “Andava pela casa a mãe e a filha” ou “Andavam”.",
      },
      {
        termo: "Vários núcleos coordenados",
        faz: "Regra geral, plural: “Carro, casa e comida vão subir de preço”; “O olhar, o contraste e a luta obrigam…” (ignore os complementos de cada núcleo).",
      },
      {
        termo: "Pessoas diferentes",
        faz: "Com “eu” no meio, primeira do plural (nós): “O chefe e eu decidimos”; “Eu e ela trabalhamos”. Sem “eu”, com “tu” e “ele”: 2ª ou 3ª do plural: “Tu e ele sereis aprovados” ou “serão aprovados”.",
      },
      {
        termo: "Ação recíproca",
        faz: "Se um faz a ação no outro, plural: “Cumprimentaram-se o perito e o delegado”; “Os estagiários se enfrentavam”.",
      },
      {
        termo: "Sinônimos e gradação",
        faz: "Núcleos com o mesmo sentido ou em escala aceitam singular ou plural: “Carinho e afeto é essencial” ou “são essenciais”; “Um minuto, uma hora, um dia parece pouco” ou “parecem”.",
      },
      {
        termo: "Infinitivos como sujeito",
        faz: "Opostos: plural (“Viver e morrer devem ser aceitos”; “Gastar ou poupar se alternam”). Com artigo: plural (“O andar e o nadar fazem bem”). Sem artigo e sem oposição: singular (“Comer, rezar e amar se tornou meu lema”).",
      },
      {
        termo: "Palavra que resume a lista",
        faz: "Tudo, nada, isso, ninguém, cada um no fim da lista: o verbo concorda com ela, no singular: “Multa, pontos, apreensão, nada assustava o infrator”; “Agentes, peritos, chefes, ninguém reclamou”; “Tudo isso exige cuidado”.",
      },
      {
        parte: "14. Núcleos ligados por ou, nem e com",
        termo: "Núcleos com “ou”",
        faz: "Se os dois podem praticar a ação, ou se são opostos, plural. Se um exclui o outro, corrige o outro ou é sinônimo dele, singular.",
        pista: "O “nem” antes do verbo segue a mesma lógica.",
      },
      {
        termo: "“Ou” que soma ou opõe",
        faz: "“O perito ou o agente saberão resolver” (qualquer um, ou os dois); “O riso ou a lágrima fazem parte da vida” (opostos).",
      },
      {
        termo: "“Ou” que exclui",
        faz: "Só um pode fazer a ação: “Ou um ou outro candidato será eleito”; “Eu ou ele vai assumir o posto”.",
      },
      {
        termo: "“Ou” que corrige ou iguala",
        faz: "Singular: “O condutor, ou motorista, deve parar”; “A norma ou prática é antiga” (norma = prática).",
      },
      {
        termo: "Núcleos com “nem”",
        faz: "“Nem” = “e não”. Antes do verbo, plural: “Nem o agente nem o perito sabiam”. Depois do verbo, os dois servem, com preferência pelo singular: “Não faltava vontade nem disciplina”. Se só um pode fazer a ação, singular: “Nem você nem ele será o representante”.",
      },
      {
        termo: "“Com” sem vírgulas",
        faz: "Soma os núcleos: plural (“O agente com o perito chegaram cedo”; “Eu com meu amigo instalamos o rádio”). O singular só aparece para destacar o primeiro núcleo. Na dúvida, plural.",
      },
      {
        termo: "“Com” entre vírgulas",
        faz: "Vira companhia e pode sair da frase: singular. “O agente, com o perito, chegou cedo”; “O presidente, junto com alguns ministros, compareceu”.",
      },
      {
        termo: "“Assim como”, “bem como”",
        faz: "Preferência pelo primeiro termo: “O agente, assim como o perito, ama o trabalho” (também se aceita “amam”).",
      },
      {
        termo: "“Não só… mas também”, “tanto… quanto”",
        faz: "Plural ou o mais próximo: “Não só o idoso mas também o jovem precisa” ou “precisam”; “Tanto a mãe como a filha choravam” ou “chorava”. O plural é o mais comum.",
      },
      {
        parte: "15. Verbo ser e horas",
        termo: "Verbo “ser”",
        faz: "Hora e distância: segue o número. Quantidade com “pouco”, “muito” ou “suficiente”: singular. “Tudo”, “isso”: de preferência o predicativo.",
        pista: "Em data, os dois: hoje é 10, hoje são 10.",
      },
      {
        termo: "Sujeito pessoa",
        faz: "Se o sujeito é pessoa ou pronome (eu, ele…), o “ser” concorda com ele: “O infrator é só problemas”; “Ele é muitas dores de cabeça”.",
      },
      {
        termo: "Sujeito e predicativo pessoas",
        faz: "Se os dois lados são pessoas, o “ser” pode seguir o predicativo: “O novo chefe é muitos chefes ao mesmo tempo” ou “são”; “A alegria da equipe são os novatos” (preferência pelo plural).",
      },
      {
        termo: "Tudo, isso, aquilo, coisa",
        faz: "Com esses sujeitos, de preferência o predicativo: “Nem tudo são flores” (também “é flores”); “Seu lema eram as regras antigas” ou “era”.",
      },
      {
        termo: "“Que” e “quem” de pergunta",
        faz: "O “ser” segue o predicativo: “Quem foram os responsáveis?”; “Que são bens imóveis?”.",
      },
      {
        termo: "Horas e distância",
        faz: "Segue o número: “É uma hora”; “É meio-dia”; “São nove horas”; “Daqui ao posto são três quilômetros”. Clima também: “Está quente hoje”.",
      },
      {
        termo: "Quantidade com pouco, muito, suficiente",
        faz: "Singular: “Cem dias é suficiente”; “Dois anos é pouco”; “Dez reais é muito”; “é menos do que preciso”.",
      },
      {
        termo: "Datas",
        faz: "Os dois servem: “Hoje é 10 de março” (é o dia 10) ou “Hoje são 10 de março”.",
      },
      {
        termo: "“É que” de realce",
        faz: "Juntos, “é que” não varia: “Os agentes é que decidem”. Separados, o “ser” concorda: “São os agentes que decidem”; “É a velocidade das mudanças que marca a época” (“São a velocidade…” é erro).",
      },
      {
        termo: "Dar, bater e soar",
        faz: "Concordam com as horas ou com “relógio”, o que for sujeito: “O relógio bateu seis horas”; “Deram cinco horas no relógio” (sujeito “cinco horas”); “Soou uma hora”. Também: “Faltam vinte minutos para as dez”.",
      },
      {
        parte: "16. Concordância nominal: adjetivos",
        termo: "Regra da concordância nominal",
        faz: "Artigo, pronome, numeral e adjetivo concordam com o substantivo em gênero e número: “Aquelas duas viaturas novas”.",
      },
      {
        termo: "Ache o substantivo certo",
        faz: "Veja a qual palavra o adjetivo se liga: “uma criança completa de alegria” (nunca “completo”); “ferramentas de pedra primitivas” (as ferramentas) × “primitiva” (a pedra): muda o sentido.",
      },
      {
        termo: "Adjetivo com dois substantivos",
        faz: "Depois deles: concorda com o mais próximo ou com todos. Antes deles: com o mais próximo.",
        pista: "Só com o mais distante, nunca.",
      },
      {
        termo: "Adjetivo depois",
        faz: "“Agentes e inspetoras dedicadas” ou “dedicados”; “à credibilidade e à imagem públicas” ou “pública”. No singular, ele passa a valer só para o último.",
      },
      {
        termo: "Adjetivo antes",
        faz: "Só com o mais próximo: “boa comida, vinhos e livros”; “vermelhos cravos e rosas” (certo); “vermelhos rosas e cravos” (errado: o mais próximo é “rosas”).",
      },
      {
        termo: "Gêneros misturados",
        faz: "No plural, masculino vence: “o perito e a inspetora cansados”; “nem a sociedade justa, nem a justiça, nem o direito são presentes prontos”.",
      },
      {
        termo: "Adjetivo como predicativo",
        faz: "Do sujeito, depois do verbo: plural ou o mais próximo (“Estavam enferrujadas as facas e os garfos” ou “enferrujados”). Com o sujeito antes: plural (“O deputado e a vereadora são dedicados”). Do objeto: com os dois (“Julgou culpados a esposa e o marido”; “Considerou relapsos a vendedora e o gerente”).",
      },
      {
        termo: "Parentesco e nomes próprios",
        faz: "Adjetivo antes deles vai ao plural: “Encontrei as simpáticas irmã e avó do perito”. Com nomes de pessoas, também plural.",
      },
      {
        termo: "Um substantivo, dois adjetivos",
        faz: "Três jeitos: “as polícias federal e estadual”; “a polícia federal e a estadual”; e “a polícia federal e estadual” (raro, evitado).",
      },
      {
        parte: "17. Composto, particípio e advérbio",
        termo: "Adjetivo composto",
        faz: "Só o último elemento varia: técnico-administrativas. Se houver substantivo na composição, não varia: coletes amarelo-limão.",
        pista: "Sempre fixos: azul-marinho, azul-celeste, zero-quilômetro.",
      },
      {
        termo: "Mais compostos",
        faz: "“relações econômico-financeiras”; “aspectos socioculturais”; “cidadãos afro-brasileiros”. Cor com substantivo não varia: “camisas vermelho-sangue”, “ternos cinza-escuro”, “gravatas amarelo-ouro”.",
      },
      {
        termo: "Sempre invariáveis",
        faz: "Azul-marinho, azul-celeste, furta-cor, ultravioleta, sem-sal, sem-terra, verde-musgo, cor-de-rosa, zero-quilômetro: “ternos azul-marinho”.",
      },
      {
        termo: "Substantivo fazendo papel de adjetivo",
        faz: "Não varia: “camisas laranja”; “ataques surpresa”; “operações relâmpago”; “dores monstro”.",
      },
      {
        termo: "Particípio",
        faz: "Funciona como adjetivo e concorda: “Os suspeitos foram presos”; “o que tem sido analisado” (concorda com “o”). Depois de “ter” ou “haver” na locução, fica fixo: “Eu já tinha resolvido as questões”.",
      },
      {
        termo: "Advérbio não varia",
        faz: "Ligado a verbo, adjetivo ou advérbio, não muda: “Paguei caro” × “moto cara”; “Ela está meio cansada” × “meio metro”; “Fica junto ao muro” × “Juntos venceremos”; “Gosto muito” × “muitos amigos”.",
      },
      {
        termo: "Bastante",
        faz: "Como advérbio, fixo: “Estudo bastante”. Antes de substantivo, varia como “muitos”: “Estudo bastantes matérias”.",
      },
      {
        termo: "Meio e meia",
        faz: "Numeral concorda: “meio-dia e meia” (meia hora; “meio-dia e meio” é erro); “meia garrafa”. Advérbio não: “meio cansada”. “Meio-dia” tem hífen; “meio dia” é metade de um dia.",
      },
      {
        termo: "Só × sós",
        faz: "“Sós” = sozinhos, varia: “Vocês ficaram sós”. “Só” = somente, não varia: “Só os agentes entraram” (sem vírgula depois do “só”).",
      },
      {
        termo: "Mesmo e próprio",
        faz: "Como pronomes, variam: “Elas mesmas”; “a mesma hora”; “eles próprios”. “Mesmo” no sentido de “de fato” é advérbio e não varia: “São mesmo três elementos”.",
      },
      {
        termo: "O mais… possível",
        faz: "“Possível” segue o artigo: “as mais rápidas possíveis”; “o mais cedo possível”.",
      },
      {
        termo: "Tal qual",
        faz: "“Tal” concorda com o termo de antes, “qual” com o de depois: “Os filhos são tais qual o pai”; “O filho é tal quais os pais”.",
      },
      {
        parte: "18. Anexo, quite e “é proibido”",
        termo: "Palavras que variam ou não",
        faz: "Anexo, incluso, quite, obrigado, mesmo e próprio variam. “Em anexo” e “menos” não. “Meio” e “bastante” variam só antes de substantivo.",
      },
      {
        termo: "Anexo e apenso",
        faz: "Variam: “Seguem anexas as planilhas”; “Segue anexo o documento”; “Os papéis estão apensos ao processo”. “Em anexo” e “em apenso” ficam fixos.",
      },
      {
        termo: "Quite, incluso, obrigado",
        faz: "Concordam com a pessoa ou coisa: “Estou quite”, “Estamos quites”; “As taxas estão inclusas”; “Obrigada”, disse a inspetora.",
      },
      {
        termo: "Menos e alerta",
        faz: "Não variam: “menos pessoas” (nunca “menas”); “Os agentes ficaram alerta”.",
      },
      {
        termo: "É proibido, é necessário",
        faz: "Sem artigo, ficam fixos: é proibido entrada. Com artigo, concordam: é proibida a entrada.",
      },
      {
        termo: "Mais exemplos",
        faz: "“É necessário paciência”; “É necessária a compreensão” (“É necessário a compreensão” é erro); “Cafeína é bom” × “A cafeína é boa”; “É proibido fumar” (sujeito é oração).",
      },
      {
        termo: "Adjetivo antes do sujeito",
        faz: "Com sujeito depois do verbo, o adjetivo concorda do mesmo jeito: “É urgente a necessidade…”; “Costumava ser constante a insatisfação”.",
        pista: "“A necessidade de a encomenda chegar”: o artigo não se junta ao “de”, porque “a encomenda” é sujeito de “chegar”.",
      },
    ],
    cuidado:
      "“Haviam sido instaladas” está certo: “haver” só fica fixo no sentido de existir ou de tempo passado. Como auxiliar, ele concorda com o sujeito. Na prova, sempre ache o núcleo primeiro e só depois veja se a frase cai em caso de escolha (parte de um todo, sujeito depois do verbo, “quem”, “um dos que”, adjetivo depois de dois nomes).",
  },
  questoes: [
    {
      topico: "Concordância verbal",
      subassunto: "“Haver” impessoal e “haver” auxiliar",
      dificuldade: 5,
      raciocinio:
        "Descobrir o papel do “haver” e do “fazer” em cada frase: se o verbo não tem sujeito, ele e o auxiliar ficam no singular.",
      enunciado: "Assinale a frase correta quanto à concordância verbal.",
      alternativas: [
        "Devem haver novas barreiras na rodovia durante o feriado prolongado.",
        "Deve existir novas barreiras na rodovia durante o feriado prolongado.",
        "Faziam três anos que não havia barreiras na rodovia durante o feriado.",
        "Haviam sido instaladas novas barreiras na rodovia durante o feriado.",
        "Houveram muitas barreiras novas na rodovia durante o feriado prolongado.",
      ],
      correta: 3,
      explicacao:
        "Nessa frase, “haver” é apenas auxiliar de “instalar”. Ele concorda com o sujeito “novas barreiras”, que vem depois do verbo.",
      explicacaoErradas:
        "“Devem haver” e “Houveram” usam “haver” no sentido de existir, que não tem sujeito: o certo é “Deve haver” e “Houve”. “Deve existir” tem sujeito no plural: “Devem existir”. “Faziam” indica tempo passado e fica no singular: “Fazia três anos”.",
      pegadinha:
        "Decorar que “haver” nunca vai ao plural. A regra vale para o sentido de existir, não para o auxiliar de tempo composto.",
      conhecimento:
        "“Haver” de existir e “fazer” de tempo não têm sujeito, e esse singular passa para o auxiliar da locução: deve haver, vai fazer.",
    },
    {
      topico: "Concordância verbal",
      subassunto: "“Mais de um”, partitivos e porcentagem",
      dificuldade: 4,
      raciocinio: "Separar os casos em que há duas formas possíveis do caso em que só existe uma.",
      enunciado: "Assinale a frase com desvio de concordância verbal.",
      alternativas: [
        "Mais de um fiscal assinaram o auto de infração naquela tarde.",
        "Menos de dois fiscais assinaram o auto de infração naquela tarde.",
        "A metade dos condutores autuados recorreram da multa aplicada.",
        "Os 20% da frota apreendida voltaram às ruas depois da vistoria.",
        "Dois terços da carga ficaram retidos no pátio da fiscalização.",
      ],
      correta: 0,
      explicacao:
        "Com “mais de um”, o verbo segue o numeral e fica no singular: “Mais de um fiscal assinou”.",
      explicacaoErradas:
        "“Menos de dois” leva o verbo ao plural. “A metade dos condutores” aceita singular ou plural. “Os 20%” tem artigo antes do número, e o verbo segue o número. “Dois terços” segue o numerador da fração.",
      pegadinha:
        "Achar que “mais de um” indica pluralidade e pede plural. A ideia é de mais de uma pessoa, mas a forma segue o numeral.",
      conhecimento:
        "Verbo com expressão de quantidade: olhe o numeral. Se o numeral é “um”, singular; se é “dois” ou mais, plural.",
    },
    {
      topico: "Concordância verbal",
      subassunto: "Concordância com “que” e com “quem”",
      dificuldade: 4,
      raciocinio: "Identificar o antecedente do “que” e lembrar a regra própria do “quem”.",
      enunciado: "Assinale a frase em que a concordância do verbo está de acordo com a norma-padrão.",
      alternativas: [
        "Foram os agentes da equipe noturna que liberou o trecho da serra.",
        "Fui eu que assinou o termo de apreensão na saída do posto.",
        "Fomos nós que conferiu a carga antes da chegada do fiscal.",
        "És tu que fiscalizou toda a carga do comboio durante a madrugada.",
        "Fui eu quem assinou o termo de apreensão na saída do posto.",
      ],
      correta: 4,
      explicacao:
        "Depois de “quem”, o verbo pode ficar na terceira pessoa do singular: “Fui eu quem assinou”. Também é aceita a forma “quem assinei”.",
      explicacaoErradas:
        "Depois de “que”, o verbo segue o termo anterior: “agentes que liberaram”, “eu que assinei”, “nós que conferimos” e “tu que fiscalizaste”.",
      pegadinha:
        "Tratar “que” e “quem” como iguais. A troca de uma letra muda a regra: “eu que assinou” erra, “eu quem assinou” acerta.",
      conhecimento:
        "O “que” relativo assume a pessoa do antecedente. O “quem” aceita a terceira pessoa do singular, a forma preferida, ou o antecedente.",
    },
    {
      topico: "Concordância verbal",
      subassunto: "Sujeito composto ligado por “ou”",
      dificuldade: 5,
      raciocinio: "Em cada frase, perguntar se os dois núcleos podem praticar a ação ao mesmo tempo.",
      enunciado: "Assinale a frase com desvio de concordância, considerando o sentido do “ou”.",
      alternativas: [
        "A chuva ou a neblina reduzem a visibilidade da pista na serra.",
        "Rogério ou Marcos serão o novo chefe do posto da fronteira.",
        "O chefe, ou melhor, o supervisor assinou a escala da operação.",
        "O calor ou o frio castigam os agentes em qualquer barreira do país.",
        "Nem a chuva nem a neblina impediram a abertura da operação.",
      ],
      correta: 1,
      explicacao:
        "Só um dos dois será o novo chefe: o “ou” exclui, e o verbo fica no singular: “Rogério ou Marcos será”.",
      explicacaoErradas:
        "“A chuva ou a neblina” podem agir juntas, e por isso o plural serve. “ou melhor” corrige o termo anterior e deixa o verbo no singular. “O calor ou o frio” são opostos e pedem plural. “Nem” antes do verbo admite o plural.",
      pegadinha:
        "Olhar só para os dois núcleos e aceitar o plural. O que decide é o sentido: o cargo só tem um ocupante.",
      conhecimento:
        "“Ou” que soma ou une opostos: plural. “Ou” que exclui, corrige ou liga sinônimos: singular.",
    },
    {
      topico: "Concordância verbal",
      subassunto: "Verbo “ser”",
      dificuldade: 4,
      raciocinio: "Classificar cada frase: hora, distância, quantidade, pronome “tudo” ou pergunta.",
      enunciado:
        "Assinale a frase em desacordo com a norma-padrão quanto à concordância do verbo “ser”.",
      alternativas: [
        "Da barreira até o posto são quinze quilômetros de pista simples.",
        "Cem litros de combustível é pouco para concluir a viagem da equipe.",
        "Já é duas horas, e a equipe do plantão ainda não deixou o posto.",
        "Nem tudo são falhas no relatório que a equipe entregou ontem.",
        "Quem foram os agentes escalados para o posto nesta semana?",
      ],
      correta: 2,
      explicacao: "Na indicação de horas, o verbo “ser” segue o número: “Já são duas horas”.",
      explicacaoErradas:
        "Distância também segue o número: “são quinze quilômetros”. Quantidade com “pouco” fica no singular: “é pouco”. Com “tudo”, o verbo prefere o predicativo: “são falhas”. Com “quem” interrogativo, segue o predicativo: “foram os agentes”.",
      pegadinha:
        "Estranhar “Cem litros é pouco” e marcar essa frase. Aqui o número é visto como um total, e “pouco” leva o verbo ao singular.",
      conhecimento:
        "O verbo “ser” é a exceção da regra geral: em vários casos, concorda com o predicativo, e não com o sujeito.",
    },
    {
      topico: "Concordância nominal",
      subassunto: "Palavras que variam e palavras fixas",
      dificuldade: 4,
      raciocinio: "Decidir em cada frase se a palavra acompanha um substantivo ou se modifica adjetivo ou verbo.",
      enunciado: "Assinale a frase correta quanto à concordância nominal.",
      alternativas: [
        "Seguem anexo as cópias dos laudos da perícia feita no local do acidente.",
        "É proibido a entrada de pessoas estranhas no pátio do posto.",
        "A motorista ficou meia preocupada com a fiscalização da carga.",
        "Havia bastante viaturas no pátio quando a operação terminou.",
        "Os condutores estão quites com as multas, e as agentes ficaram sós.",
      ],
      correta: 4,
      explicacao:
        "“Quites” concorda com “condutores”, e “sós”, no sentido de sozinhas, concorda com “agentes”.",
      explicacaoErradas:
        "“anexo” concorda com “cópias”: “anexas”. Com artigo, a forma é “É proibida a entrada”. “meia” modifica um adjetivo e fica fixa: “meio preocupada”. “bastante” acompanha substantivo e varia: “bastantes viaturas”.",
      pegadinha:
        "Achar que “sós” e “quites” são exageros. As duas palavras variam, enquanto “só” no sentido de apenas fica fixo.",
      conhecimento:
        "Uma mesma palavra pode ser advérbio, que não varia, ou adjetivo e pronome, que variam. A classe decide.",
    },
    {
      topico: "Concordância nominal",
      subassunto: "Flexão do adjetivo composto",
      dificuldade: 5,
      raciocinio: "Ver se há substantivo na composição e, se não houver, flexionar só o último elemento.",
      enunciado: "Assinale a frase correta quanto à flexão do adjetivo composto.",
      alternativas: [
        "As viaturas azul-marinho cruzaram as pistas da serra pela manhã.",
        "As equipes técnicas-administrativas reuniram-se no posto pela manhã.",
        "Os uniformes verdes-escuros chegaram à sede do posto pela manhã.",
        "Os coletes amarelos-limão foram entregues à equipe logo pela manhã.",
        "Os veículos zero-quilômetros foram vistoriados no posto pela manhã.",
      ],
      correta: 0,
      explicacao: "“Azul-marinho” é invariável: não muda em gênero nem em número.",
      explicacaoErradas:
        "Em adjetivo composto, só o último elemento varia: “técnico-administrativas” e “verde-escuros”. Com substantivo na composição, nada varia: “amarelo-limão”. “Zero-quilômetro” também é invariável.",
      pegadinha:
        "Estranhar “viaturas azul-marinho” e procurar uma forma no plural. Nesse caso, a forma sem flexão é a correta.",
      conhecimento:
        "Adjetivo + adjetivo: varia só o último. Adjetivo + substantivo: nada varia.",
    },
    {
      topico: "Concordância nominal",
      subassunto: "Adjetivo ligado a dois ou mais substantivos",
      dificuldade: 4,
      raciocinio: "Localizar o adjetivo e conferir se ele concorda com o substantivo mais próximo ou com todos.",
      enunciado: "Assinale a frase com desvio de concordância nominal.",
      alternativas: [
        "A equipe vistoriou o reboque e a carga danificados na colisão.",
        "A equipe vistoriou a carga e o reboque danificada na colisão.",
        "A equipe recebeu novo manual e normas de segurança do órgão.",
        "Estavam apreendidos a carga e o reboque no pátio do posto.",
        "A equipe apreendeu documentos e placas falsas durante a operação.",
      ],
      correta: 1,
      explicacao:
        "O adjetivo depois dos substantivos concorda com o mais próximo ou com todos. Aqui ele concorda só com o mais distante, “carga”: o certo é “danificado” ou “danificados”.",
      explicacaoErradas:
        "“danificados” concorda com os dois substantivos. “novo” vem antes e concorda com o mais próximo. “apreendidos” é predicativo no plural, ligado aos dois. “falsas” concorda com o mais próximo.",
      pegadinha:
        "Marcar “placas falsas” achando que os documentos ficaram de fora. A concordância com o mais próximo é aceita.",
      conhecimento:
        "Adjetivo depois: mais próximo ou todos. Adjetivo antes: mais próximo. Concordar só com o mais distante é erro.",
    },
  ],
};

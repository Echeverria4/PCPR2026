import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "pt-07",
  resumo: {
    ideia:
      "Análise sintática é descobrir a função de cada termo. O caminho é sempre o mesmo: ache o verbo, depois o sujeito, depois o que completa o verbo, e só então o resto. São 24 blocos: ponto de partida; sujeito e núcleo; sujeito determinado; sujeito oculto; sujeito indeterminado; sujeito × referente; oração sem sujeito; predicação do verbo; objeto direto; objeto indireto; objeto direto preposicionado; complemento nominal; adjunto adnominal; complemento × adjunto; predicativo do sujeito; predicativo do objeto; predicativo × adjunto; tipos de predicado; vocativo; aposto explicativo; aposto especificativo; adjunto adverbial; agente da passiva; uma palavra, várias funções.",
    itens: [
      {
        parte: "1. Ponto de partida",
        termo: "Função × classe de palavra",
        faz: "Classe é o que a palavra é (substantivo, adjetivo, verbo). Função é o papel que ela faz na frase (sujeito, objeto, adjunto). O mesmo substantivo pode ser sujeito numa frase e objeto em outra. Leia o enunciado: ele pede a classe (morfologia) ou a função (sintaxe)?",
      },
      {
        termo: "Ordem direta",
        faz: "Sujeito + verbo + complemento + adjuntos. Coloque a frase nessa ordem antes de analisar.",
        pista: "Sujeito depois do verbo continua sendo sujeito: “Ocorreram dois acidentes”.",
      },
      {
        termo: "Ordem inversa",
        faz: "Os termos aparecem deslocados: “Ontem à tarde, os agentes fiscalizaram a rodovia”. A posição muda só o destaque; a função de cada termo continua a mesma.",
      },
      {
        termo: "Passo a passo da análise",
        faz: "1) Ache cada verbo: cada verbo forma uma oração. 2) Ponha na ordem direta. 3) Ache o sujeito de cada verbo: o verbo concorda com ele. 4) Veja o que o verbo pede (complemento). 5) O que sobra são adjuntos, apostos e vocativos.",
      },
      {
        termo: "Funções em forma de oração",
        faz: "Quase toda função pode vir como oração (com verbo): “o agente atento passa” / “o agente que presta atenção passa” (adjunto do nome); “estudo no tempo livre” / “estudo quando tenho tempo” (circunstância); “anunciei a chegada” / “anunciei que a equipe chegaria” (objeto).",
      },
      {
        termo: "Frase, oração e período",
        faz: "Frase tem sentido completo, com ou sem verbo (“Fogo!”, “Que matéria fácil!”, “Cuidado com o cão”). Oração tem verbo e é formada por sujeito e predicado, ou só por predicado (“há dúvidas”). Período tem uma oração (simples) ou mais de uma (composto, por coordenação ou subordinação).",
      },
      {
        parte: "2. Sujeito e núcleo",
        termo: "Sujeito e predicado",
        faz: "Sujeito é o termo sobre o qual se declara algo. Predicado é a declaração: tudo o que não é sujeito. “O motorista do caminhão / vendeu o carro.” O verbo concorda com o núcleo do sujeito.",
      },
      {
        termo: "Núcleo do sujeito",
        faz: "É a palavra principal do sujeito: substantivo, pronome ou palavra que vira substantivo (“duas de suas amigas foram aprovadas”: núcleo “duas”; “o descansar deve ser prioridade”: núcleo “descansar”). Em volta vêm os acompanhantes: artigo, numeral, pronome, adjetivo, locução.",
      },
      {
        termo: "Sujeito posposto",
        faz: "O sujeito pode vir depois do verbo: “mudaram as estações”; “chegaram os reforços”; “no fundo do vale corria um rio”; “através da folhagem passavam os raios de sol”. Pergunte: o que mudou? quem chegou? A resposta é o sujeito.",
      },
      {
        termo: "Sujeito longo",
        faz: "Tire a “gordura” e fique com o núcleo: “aquelas dezenove leis sobre as quais paira dúvida serão votadas” → “leis serão votadas”. Só o núcleo manda na concordância.",
      },
      {
        termo: "Núcleo nas questões",
        faz: "“A expressão ‘inteligência artificial’ é popular”: o núcleo é “expressão”; o nome entre aspas só a especifica. “Inúmeros são os benefícios”: o sujeito é “os benefícios”, e “inúmeros” é predicativo (= os benefícios são inúmeros).",
      },
      {
        parte: "3. Sujeito determinado",
        termo: "Tipos de sujeito",
        faz: "Simples, composto, oculto, oracional e indeterminado. Indeterminado: 3ª do plural sem referência, ou verbo sem objeto direto + “se”.",
        pista: "Há ainda a oração sem sujeito (bloco 7).",
      },
      {
        termo: "Simples e composto",
        faz: "Simples tem um núcleo: “dois cães ferozes brigaram” (núcleo “cães”). Composto tem dois ou mais: “o inspetor e o perito chegaram”.",
      },
      {
        termo: "Sujeito oracional",
        faz: "O sujeito é uma oração, e o verbo principal fica no singular: “estudar todo dia exige dedicação”; “é preciso que você descanse” (isso é preciso); “convém que chegues na hora”; “percebe-se que a equipe mantém a rotina”.",
      },
      {
        termo: "Sujeito paciente",
        faz: "Sujeito que sofre a ação, na voz passiva: “o suspeito foi detido por policiais”. Em “admite-se que o órgão não pode ajudar”, a oração com “que” é sujeito oracional e paciente (= isso é admitido).",
      },
      {
        termo: "Oblíquo como sujeito",
        faz: "Com deixar, mandar, fazer, ver, ouvir e sentir + infinitivo, o pronome átono é sujeito do infinitivo: “mandei-o sair” (= mandei que ele saísse); “deixe-me estudar”; “o cansaço o fez desistir”. “Mandei-lhe sair” e “mandei ele sair” estão errados.",
      },
      {
        termo: "Não é locução verbal",
        faz: "“Fez desistir”, “mandei sair”, “deixe estudar” são duas orações, cada verbo com seu sujeito. “A necessidade de guardar dinheiro fez surgirem os bancos”: “os bancos” é sujeito de “surgirem”, por isso o plural.",
      },
      {
        parte: "4. Sujeito oculto",
        termo: "Sujeito oculto",
        faz: "Também chamado elíptico ou desinencial. Não está escrito, mas dá para saber quem é pela terminação do verbo (“encontramos o veículo” = nós) ou pelo texto. Por isso é um sujeito determinado.",
      },
      {
        termo: "Oculto pelo contexto",
        faz: "“Consultei meus advogados. Disseram que eu tinha razão.” Quem disse? Os advogados: sujeito oculto, não indeterminado. “É preciso cuidar das plantas. Sem cuidado, não crescem” (as plantas). Ordem no imperativo também tem sujeito oculto: “escreva na lousa” (você).",
      },
      {
        termo: "Elipse liga o texto",
        faz: "Não repetir o sujeito já dito evita repetição e amarra as frases: “os dados correspondem à realidade e mostram o avanço” (“os dados” é sujeito dos dois verbos). É um recurso de coesão.",
      },
      {
        termo: "Oculto nas questões",
        faz: "Volte no texto e procure quem pode fazer a ação, concordando com o verbo. “Os cientistas repetiram os estudos. Entraram em contato com os autores”: sujeito oculto (os cientistas). “Anda zangado” pode retomar um termo citado bem antes, e não a palavra mais próxima. “Acusados de crimes que não cometeram”: oculto (os acusados).",
      },
      {
        parte: "5. Sujeito indeterminado",
        termo: "3ª do plural sem referência",
        faz: "O verbo vai para a 3ª do plural e não há a quem se referir: “dizem que a prova sairá”; “roubaram nosso carro”. Compare: “O banco faliu. Roubaram milhões” (não se sabe quem: indeterminado) × “Os ladrões foram presos. Roubaram milhões” (foram os ladrões: oculto).",
        pista: "Indeterminar é um jeito de esconder quem fez. Se o texto deixa saber quem é, o sujeito é oculto.",
      },
      {
        termo: "Verbo + “se” indeterminador",
        faz: "Verbo transitivo indireto, intransitivo ou de ligação + “se”, sempre no singular: “precisa-se de médicos”; “desconfia-se de que…”; “acredita-se em milagres”; “respira-se melhor no campo”; “vive-se bem aqui”; “sempre se fica nervoso num assalto”. Costuma indicar um sujeito universal (todos, em geral).",
      },
      {
        termo: "“Tratar-se de”",
        faz: "No sentido de “ser sobre”, fica no singular e tem sujeito indeterminado: “trata-se de duas moedas” (nunca “tratam-se”). Não aceita sujeito: “o texto se trata de…” está errado; o certo é “o texto trata de…”. O termo depois do “de” nunca é sujeito, porque sujeito não começa por preposição.",
      },
      {
        termo: "Verbo transitivo direto + “se” é passiva",
        faz: "Com verbo que pede objeto direto, o “se” é apassivador e o verbo concorda: “vendem-se casas” (= casas são vendidas); “compra-se muita mercadoria” (sujeito: muita mercadoria). Aqui não há sujeito indeterminado.",
      },
      {
        termo: "Infinitivo impessoal",
        faz: "Infinitivo solto, sem pessoa, deixa a ação vaga: “praticar esportes é importante” (quem pratica? qualquer um: indeterminado; o sujeito de “é” é a oração “praticar esportes”). Também em instruções: “Lavar as mãos”. Infinitivo flexionado tem sujeito: “é necessário passarmos” (nós).",
      },
      {
        parte: "6. Sujeito × referente",
        termo: "Sujeito × referente",
        faz: "Sujeito é função: o termo com que o verbo concorda. Referente é a ideia: quem de fato faz. “Os agentes vigiam a rodovia. Vigiam dia e noite”: na 2ª frase, o sujeito é oculto e o referente é “os agentes”. “Uma dezena de policiais avaliou”: o núcleo do sujeito é “dezena”; o referente são os policiais.",
      },
      {
        termo: "Pronome relativo como sujeito",
        faz: "“Vi os motoristas que dirigiam rápido”: o sujeito de “dirigiam” é o “que”; “os motoristas” é só o referente. Para achar a função do “que”, troque-o pelo termo anterior: “os objetos que nos cercam” → os objetos nos cercam (“que” = sujeito); “os impactos que causam” → causam os impactos (“que” = objeto direto); “os tributos que incidam” → “que” = sujeito.",
      },
      {
        termo: "“Que” conjunção não é sujeito",
        faz: "Em “sabemos que os dados diferem”, o “que” só liga as orações (conjunção integrante). A oração inteira é objeto direto de “sabemos”, e o sujeito de “diferem” é “os dados”.",
      },
      {
        parte: "7. Oração sem sujeito",
        termo: "Oração sem sujeito",
        faz: "Fenômenos da natureza, “haver” no sentido de existir, “haver” e “fazer” de tempo decorrido, “ser” em horas e datas.",
        pista: "“Há vagas” (objeto direto). “Existem vagas” (sujeito).",
      },
      {
        termo: "Verbos impessoais",
        faz: "Ficam na 3ª do singular: “choveu”, “anoiteceu”, “nevou o dia todo”; “faz dois anos”, “faz frio”; “há tempos”; “está quente aqui”; “parecia cedo demais”. Exceção: “ser” concorda com as horas: “são sete horas”, “é uma hora”.",
      },
      {
        termo: "Haver impessoal",
        faz: "Haver = existir, ocorrer ou tempo passado. O termo depois dele é objeto direto, e o verbo não vai ao plural: “há pessoas”, “houve acidentes”, “há dois anos”. “Não há dúvida”: “dúvida” é objeto direto, não sujeito. “Há muita concorrência”: oração sem sujeito.",
      },
      {
        termo: "Auxiliar no singular",
        faz: "O impessoal deixa o auxiliar no singular: “deve haver mil pessoas”, “deve fazer três anos”, “vai fazer dois meses”. Com “existir”, que tem sujeito, o auxiliar varia: “devem existir mil pessoas”.",
      },
      {
        termo: "Outros casos sem sujeito",
        faz: "“Basta de brigas!”, “chega de reclamação!”, “era uma vez…” e “dói muito aqui” (dor sem dizer o que dói) também não têm sujeito.",
      },
      {
        termo: "Sujeito escondido depois do verbo",
        faz: "Não ache que falta sujeito só porque ele veio depois: “é necessário o uso de barcos” (sujeito: o uso); “estabeleceu-se o voto obrigatório” (sujeito: o voto); “vigorava a ideia de que…” (sujeito: a ideia, não objeto); “resultou daí um avanço e a exploração…” (sujeito composto).",
      },
      {
        termo: "Chega × fecha",
        faz: "“Chega o correio”: o correio chega (sujeito posposto). “Fecha a porta”: alguém fecha a porta (objeto direto). “Espera surpresa”: alguém espera (objeto). Pergunte sempre quem faz a ação.",
      },
      {
        parte: "8. Predicação do verbo",
        termo: "Predicação verbal",
        faz: "É o que o verbo pede. Intransitivo: sentido completo (“o motorista saiu”). Transitivo direto: complemento sem preposição (“comprei jornais”). Transitivo indireto: com preposição (“os documentos pertencem ao cliente”). Direto e indireto: os dois (“deu o lugar ao idoso”). De ligação: liga o sujeito a um estado (“estou doente”).",
      },
      {
        termo: "Intransitivo com acompanhantes",
        faz: "O intransitivo pode vir com circunstância ou estado e continua intransitivo: “o tempo passa”; “de repente, você surgiu na minha frente”; “chegamos ofegantes à porta” (ofegantes = predicativo; à porta = lugar).",
      },
      {
        termo: "Teste da predicação",
        faz: "“Visamos a um cargo” (transitivo indireto: visar = ter como meta); “ofereceram o cargo ao servidor” (direto e indireto); “permaneciam abertas as listas” (de ligação); “consideraram absurda a decisão” (transitivo direto + predicativo do objeto); “ela ligou o ferro silenciosa” (transitivo direto + predicativo do sujeito).",
      },
      {
        parte: "9. Objeto direto",
        termo: "Objetos",
        faz: "Direto: sem preposição exigida pelo verbo. Indireto: com preposição exigida pelo verbo. Pleonástico: um pronome repete o objeto para dar ênfase.",
      },
      {
        termo: "Objeto direto",
        faz: "Completa o verbo sem preposição: “comprei bombons” (comprei o quê?); “pedi ajuda”. Pode ser oração: “pedi que me ajudassem” (pedi isso).",
      },
      {
        termo: "Objeto direto pleonástico",
        faz: "O objeto vem antes e um pronome o repete, para dar ênfase: “esta moto, comprei-a na promoção”; “aqueles problemas, já os resolvi”; “que você era capaz, eu já o sabia” (o “o” retoma a oração).",
      },
      {
        termo: "Objeto direto interno",
        faz: "Também chamado cognato: o objeto tem a mesma ideia do verbo e vem com um acompanhante: “viveu uma vida de desafios”; “dormi um sono tranquilo”; “lutar a boa luta”; “choveu uma chuva fina”. Esses verbos costumam ser intransitivos; aqui ganham objeto.",
      },
      {
        termo: "Objeto direto nas questões",
        faz: "“Podemos visualizar as marcas que…”: “as marcas” é objeto de “visualizar”. “As relações forneceram o modelo”: na ordem direta, “o modelo” é objeto direto.",
      },
      {
        parte: "10. Objeto indireto",
        termo: "Objeto indireto",
        faz: "Completa o verbo com a preposição que o próprio verbo exige: “não dependa de ninguém”; “aludi ao episódio”; “concordo com você”. Pode ser oração: “gosto de que me avisem”; “não gosto de dormir tarde”.",
      },
      {
        termo: "Objeto indireto pleonástico",
        faz: "Um pronome repete o objeto indireto: “às plantas, não lhes poupei água”; “aos amigos, dou-lhes tudo”.",
      },
      {
        termo: "Verbo com dois complementos",
        faz: "“Ofereceu aos clientes o jornal” (indireto + direto). “Obrigar alguém a fazer”; “ensinar algo a alguém” ou “ensinar alguém a fazer” (“nos ensinaram a nomear”: “nos” é objeto direto, e “a nomear” é objeto indireto); “privar alguém de algo” (“privadas de dignidade” completa “privar”, mesmo na passiva); “absolver alguém de algo”.",
      },
      {
        termo: "Verbos de preposição fixa",
        faz: "“Decorrer de”: “disso decorrem transtornos e agravamento” (“disso” é objeto indireto; o sujeito é composto; “nisso” estaria errado). “Advir de” e “dispor de” pedem “de”; “impor” não pede. “Vir daí”: “daí” completa “vir”. Com vir, ir e chegar + lugar físico, muitos materiais tratam o lugar como circunstância (verbo intransitivo).",
      },
      {
        termo: "Um complemento para cada verbo",
        faz: "“Que nos atinjam e alcancem o patamar”: “nos” completa só “atinjam”, e “o patamar” completa “alcancem”. Confira o que cada verbo pede.",
      },
      {
        termo: "Funções do “lhe”",
        faz: "Objeto indireto: “enviei-lhe cartas” (a ele). Complemento de nome: “o conselho não lhe foi útil” (útil a ele). Posse: “roubaram-lhe o celular” (o celular dele). Em “pareciam-me luxuosas”, o “me” indica ponto de vista e pode sair sem erro.",
      },
      {
        parte: "11. Objeto direto preposicionado",
        termo: "Objeto direto preposicionado",
        faz: "O verbo não pede preposição, mas ela aparece: com pronome tônico, com “quem”, para evitar ambiguidade ou com sentido de parte (“beber do vinho”).",
        pista: "A preposição vem do complemento, e não do verbo: por isso o objeto continua direto.",
      },
      {
        termo: "Casos mais cobrados",
        faz: "Pronome tônico (obrigatória): “nem ele entende a nós, nem nós a ele”; “vendemos a nós mesmos”. “Quem”: “o servidor a quem demitiram”. Infinitivo com ensinar e aprender: “ensinou-me a dirigir”, “aprendi a nadar”. Para evitar dúvida de quem faz o quê: “a onça ao caçador surpreendeu” (a onça surpreendeu o caçador).",
      },
      {
        termo: "Casos de ênfase",
        faz: "Reciprocidade: “ofenderam-se uns aos outros”. Indefinidos de pessoa: “ama a uns e odeia a outros”; “imobilizou a todos”; “não interrogou a ninguém”; “a todos nos absolveria” (objeto direto, não indireto). “Ambos”: “contratei a ambos”. Nome de pessoa, por ênfase. Sentimento: “temem a lobisomem” (a preposição pode sair). Objeto antecipado: “a você é que não enganam”. Paralelismo: “conheço-os, e aos leais”.",
      },
      {
        termo: "Preposição que muda o sentido",
        faz: "“Comi o pão” (todo) × “comi do pão” (parte); também “beber do vinho”, “comer do bolo”, “dar do leite”. “Cumpri o dever” × “cumpri com o dever” (ênfase). Outros: “fazer com que”, “puxar da faca”, “sacar da arma”, “pedir por socorro”, “pegar pelo braço”.",
      },
      {
        termo: "Prova de que é direto",
        faz: "Na passiva, a preposição some: “o dever foi cumprido”. E o pronome que o substitui é o / a, nunca “lhe”: “amá-lo”, “convencê-lo”.",
      },
      {
        parte: "12. Complemento nominal",
        termo: "Complemento nominal",
        faz: "Completa nome abstrato, adjetivo ou advérbio. Com “de” e nome abstrato, tem sentido de alvo: “a fiscalização da carga” (a carga é fiscalizada).",
      },
      {
        termo: "Nome que pede complemento",
        faz: "Alguns nomes pedem complemento, como os verbos, e ele vem sempre com preposição: “dependência de ninguém”; “dependente de café”; “alheio àquilo”; “acesso aos lugares”; “favoravelmente ao réu” e “diferentemente da desinformação” (completam advérbios).",
      },
      {
        termo: "Complemento nominal em oração",
        faz: "Pode vir como oração: “sentia falta de que brincassem” / “sentia falta de brincar”; “tinha consciência de que precisava passar”.",
      },
      {
        termo: "Ligado ao nome, não ao verbo",
        faz: "“Avaliou a exposição dos empregos à automação”: “à automação” completa “exposição”, e não “avaliou”. “Estabeleceu a necessidade de…, bem como a titulação” (objeto de “estabeleceu”) × “…bem como da titulação” (completa “necessidade”): as duas formas são corretas, mas a função muda.",
      },
      {
        termo: "Complemento nominal nas questões",
        faz: "São complementos: “formação de comunidades” (comunidades são formadas); “relativos a crimes”; “investigações de queixas”; “garantia dos direitos”; “opressão do homem pelo homem” (o homem é oprimido).",
      },
      {
        parte: "13. Adjunto adnominal",
        termo: "Adjunto adnominal",
        faz: "Acompanha o nome e caracteriza. Com “de” e nome abstrato, tem sentido de agente ou posse: “a fiscalização da equipe” (a equipe fiscaliza).",
        pista: "Com nome concreto, é sempre adjunto adnominal.",
      },
      {
        termo: "Formas do adjunto adnominal",
        faz: "Artigo, numeral, pronome, adjetivo e locução que acompanham o nome sem ser exigidos: “os três carros populares do meu pai”; “ouro em pó”; “barco a vela”. Pode vir como oração: “o agente que estuda passa”.",
      },
      {
        termo: "Adjunto adnominal nas questões",
        faz: "São adjuntos: “assunto da época” (assunto não pede complemento); “grão imastigável” (nome concreto); “identidade dos textos” (os textos têm identidade); “professora de psicologia”; “psicóloga renomada”; “justiça de gênero”.",
      },
      {
        parte: "14. Complemento × adjunto",
        termo: "Diferenças rápidas",
        faz: "Termo com preposição ligado a adjetivo ou advérbio = complemento nominal. Sem preposição = adjunto. Ligado a nome concreto = adjunto. Nome abstrato com preposição diferente de “de” costuma ter complemento (“respeito aos idosos”).",
      },
      {
        termo: "Nome abstrato + “de”",
        faz: "É o caso difícil. Se o termo faz a ação ou é dono = adjunto (“a fiscalização da equipe”: a equipe fiscaliza). Se sofre a ação ou é o alvo = complemento (“a fiscalização da carga”: a carga é fiscalizada). Teste: transforme o nome em verbo; se o termo vira complemento do verbo, é complemento nominal.",
      },
      {
        termo: "Teste do adjetivo",
        faz: "Se dá para trocar por um adjetivo, é adjunto: “saúde da mulher” = saúde feminina; “presente dos deuses” = presente divino. “Opressão do homem pelo homem” não vira “opressão humana”: é complemento.",
      },
      {
        termo: "Ordem dos critérios",
        faz: "1º as diferenças rápidas; 2º a troca por adjetivo; 3º quem faz × quem sofre a ação.",
      },
      {
        termo: "Exemplos resolvidos",
        faz: "“As duas meninas de branco sorriram com medo de mim”: “as”, “duas”, “de branco” = adjuntos; “de mim” = complemento de “medo”. “O abuso de remédios é prejudicial à saúde da mulher”: “de remédios” = complemento; “à saúde” = complemento do adjetivo; “da mulher” = adjunto. “As pessoas da família são favoráveis ao trabalho dos filhos”: “da família” = adjunto; “ao trabalho” = complemento; “dos filhos” = adjunto (os filhos trabalham).",
      },
      {
        parte: "15. Predicativo do sujeito",
        termo: "Predicativo",
        faz: "Característica atribuída ao sujeito ou ao objeto por meio do verbo: “O agente saiu cansado”, “Julgaram o réu culpado”.",
        pista: "Troque o substantivo por pronome: o predicativo fica, e o adjunto some com o substantivo.",
      },
      {
        termo: "Verbos de ligação",
        faz: "Ser, estar, permanecer, ficar, continuar, tornar-se, andar, virar, parecer. Não mostram ação: ligam o sujeito a um estado ou qualidade. “Ele andava preocupado”; “estou doente”.",
      },
      {
        termo: "Formas do predicativo do sujeito",
        faz: "Adjetivo (“ficaram nervosas”); locução (“a mesa é de madeira”, “estão sem paciência”, “você é dos meus”); substantivo (“virou o maior rival”); numeral (“somos quatro”); pronome (“ele não é mau, mas ela o é”); com preposição sem função própria (“foi considerado como insolúvel”).",
      },
      {
        termo: "Ligação que vira ação",
        faz: "Com circunstância e sem característica, o verbo deixa de ser de ligação: “permaneceu no bar o tempo todo” (no bar = lugar; verbo intransitivo). E verbo de ação também pode ter predicativo: “saiu atrasada” (como ela estava ao sair).",
      },
      {
        termo: "Predicativo de sujeito oracional",
        faz: "“É difícil dizer se…”: “difícil” é predicativo, e “dizer se…” é o sujeito, não complemento. Também: “seria mais preciso falar de…”; “é essencial que haja…”; “não é possível perdê-la”; “bastaria ficarmos quietos”; “estar com aquela turma me fez refletir”. O sujeito é a oração: não é sujeito indeterminado.",
      },
      {
        termo: "Predicativo nas questões",
        faz: "“O jeitinho virando corrupção”: “corrupção” é predicativo. “Estão preparados” (predicativo) × “encontrar um amigo” (objeto). “Destaca-se como principal diferença o efeito…”: o sujeito é “o efeito” (passiva), e não indeterminado. “Aparelhos são caros”: sujeito simples e predicado nominal.",
      },
      {
        parte: "16. Predicativo do objeto",
        termo: "Predicativo do objeto",
        faz: "Característica dada ao objeto, com verbos como julgar, achar, considerar, eleger, nomear, tornar e ver: “julgaram o réu culpado”; “elegeram-no prefeito”; “nomearam-no procurador”; “achei o filme ótimo”; “a lei torna o trânsito mais seguro”; “vi a menina irritada”.",
      },
      {
        termo: "Com “como”, “por” e “para”",
        faz: "“Tinham o réu como inocente / por inocente”; “dou-me por satisfeito”; “quero-o para padrinho”. Em “declara o órgão como instituição permanente”, o “como” não tem função própria, e o termo é predicativo do objeto. Na passiva (“o órgão foi declarado como…”), vira predicativo do sujeito.",
      },
      {
        termo: "Predicativo do objeto indireto",
        faz: "Raro, com “chamar” e “gostar”: “chamei ao político de ladrão”; “não gosto de você nervoso”.",
      },
      {
        termo: "Predicativo do objeto nas questões",
        faz: "“Tornar a lei mais rigorosa”: “mais rigorosa” é predicativo do objeto. Também em “vê-lo grave, silencioso” e “decidiu considerar esgotadas todas as negociações” (predicado verbo-nominal: objeto + predicativo).",
      },
      {
        parte: "17. Predicativo × adjunto",
        termo: "Estado × característica",
        faz: "Predicativo é estado passageiro ou opinião, dado por meio do verbo. Adjunto é característica própria do nome. “Julguei as perguntas complexas” (minha opinião: predicativo) × “resolveram as perguntas complexas” (as perguntas que eram complexas: adjunto).",
      },
      {
        termo: "Teste do pronome",
        faz: "Troque o substantivo por pronome. O predicativo fica: “julguei-as complexas”. O adjunto some com ele: “resolveram-nas”.",
      },
      {
        termo: "Posição e vírgula",
        faz: "Adjetivo entre vírgulas ou longe do nome costuma ser predicativo: “o menino, desanimado, chegou”; “desanimado, o menino chegou”. Colado ao nome é adjunto: “o menino desanimado chegou” (= ele chegou). “A identidade cultural é estável e movediça”: “cultural” = adjunto; “estável” e “movediça” = predicativos.",
      },
      {
        termo: "Exceção da ênfase",
        faz: "Nem todo adjetivo entre vírgulas é predicativo: em “espanto, e enorme, senti”, o “enorme” só reforça “espanto” (adjunto intercalado para dar ênfase).",
      },
      {
        parte: "18. Tipos de predicado",
        termo: "Tipos de predicado",
        faz: "Verbal: núcleo é o verbo. Nominal: verbo de ligação + predicativo. Verbo-nominal: verbo de ação + predicativo.",
      },
      {
        termo: "Predicado verbal",
        faz: "O núcleo é um verbo de ação, sem predicativo: “comprou um carro”; “gosta de música”; “correu”; “os jovens trabalhavam no laboratório”; “tu pisavas nos astros”.",
      },
      {
        termo: "Predicado nominal",
        faz: "Verbo de ligação + predicativo do sujeito: “parece melancólico”; “tornou-se rancoroso”; “é servidor”; “tu estavas distraída”. O núcleo é o predicativo.",
      },
      {
        termo: "Predicado verbo-nominal",
        faz: "Dois núcleos: um verbo de ação e um predicativo. Intransitivo + predicativo do sujeito (“saiu triste”, “cansado, desistiu”, “o jogador correu para a bola afoito”, “tu pisavas nos astros distraída”). Transitivo + predicativo do sujeito (“o contador preparou o documento ansioso”). Transitivo + predicativo do objeto (“achou a menina melancólica”, “acho sua atitude imperdoável”).",
      },
      {
        termo: "Teste rápido do predicado",
        faz: "Só o predicado verbal não tem predicativo. “Morreu aquecido e seguro” = verbo-nominal (morrer é ação; “aquecido e seguro” mostra como estava). “Era um neurologista” = nominal.",
      },
      {
        parte: "19. Vocativo",
        termo: "Aposto e vocativo",
        faz: "Aposto explica ou nomeia um termo (“O inspetor, chefe da equipe, chegou”). Vocativo chama o ouvinte, isolado por vírgula (“Inspetor, venha”).",
        pista: "“O mês de dezembro” é aposto: dezembro é o mês. “O frio de dezembro” é adjunto: o frio é de dezembro.",
      },
      {
        termo: "Vocativo",
        faz: "Termo de chamamento, fora da estrutura da oração (não é sujeito nem complemento), sempre isolado por vírgula: “Mãe, passei!”; “Pela ordem, Excelência, a prova…”; “Motorista, pare o veículo”.",
      },
      {
        termo: "Vocativo × sujeito",
        faz: "“Posso ajudá-lo, senhor?”: “senhor” chama a pessoa (vocativo). “O senhor vai rir”: “o senhor” faz a ação (sujeito). Numa prece, quem é invocado é vocativo, não sujeito.",
      },
      {
        parte: "20. Aposto explicativo",
        termo: "Aposto explicativo",
        faz: "Explica, desenvolve ou resume outro termo, com o mesmo valor (dá para trocar um pelo outro). Vem entre vírgulas, parênteses, travessões ou depois de dois-pontos: “o pior desafio, o da mudança, ficou para depois”.",
      },
      {
        termo: "Aposto × predicativo",
        faz: "“O rapaz, o malandro, é jovem”: substantivo que identifica (aposto). “O rapaz, malandro, é jovem”: adjetivo que qualifica (predicativo).",
      },
      {
        termo: "Aposto assume a função",
        faz: "O aposto pode tomar o lugar do termo e fazer a mesma função: “a funcionária, a babá, virou empresária” → “a babá virou empresária”. Também acompanha complemento: “gosto de vários animais – cães, gatos”.",
      },
      {
        termo: "Resumitivo e enumerativo",
        faz: "Resumitivo junta tudo numa palavra: “roupas, móveis e eletrodomésticos, tudo foi destruído”. Enumerativo detalha: “tenho dois desejos, trabalhar e ser reconhecido”; “chegaram dois alunos: o primeiro e o segundo colocado”. Também com “como”: “como escritor, ele ficou conhecido”.",
      },
      {
        termo: "Aposto de oração",
        faz: "Retoma uma oração inteira: “ninguém quer estudar, fato que impede a aprovação”; “ninguém quer estudar, o que impede a aprovação”.",
      },
      {
        termo: "Aposto depois de dois-pontos",
        faz: "Depois de dois-pontos costuma vir aposto: “resultado final: o preço justo”. O mesmo título de livro pode ser aposto quando só explica (“lançou a obra: [título]”) e sujeito quando o verbo concorda com ele mais adiante (“[título] teve três edições”).",
      },
      {
        parte: "21. Aposto especificativo",
        termo: "Aposto especificativo",
        faz: "Sem pontuação: um nome especifica outro mais geral, às vezes com preposição: “o número quatro”; “o crime de latrocínio”; “a palavra ‘ética’”; “o mês de maio”.",
      },
      {
        termo: "Especificativo × adjunto",
        faz: "O aposto nomeia: latrocínio é o crime. O adjunto indica posse ou origem: “o clima da cidade” (a cidade tem clima; a cidade não é o clima).",
      },
      {
        termo: "A ordem muda a função",
        faz: "“O iconoclasta Fulano”: o nome especifica (aposto). “O Fulano iconoclasta”: a palavra qualifica (adjunto). Mudar a ordem muda o sentido e a função.",
      },
      {
        parte: "22. Adjunto adverbial",
        termo: "Adjunto adverbial",
        faz: "Indica circunstância: tempo, lugar, modo, causa, meio, instrumento, intensidade, assunto, oposição. “Morreu ontem / de fome / por amor / assim / aqui.” Pode ser oração: “quando tenho tempo”, “se chover”, “uma vez que” (causa).",
      },
      {
        termo: "O que ele modifica",
        faz: "Verbo (“correu muito”), adjetivo (“muito bonita”), advérbio (“muito provavelmente”) ou a frase inteira, com opinião (“Infelizmente, …”).",
      },
      {
        termo: "Advérbio tem uma só função",
        faz: "Todo advérbio é adjunto adverbial: “aproveitar plenamente”; “digitalmente qualificada”. Em “prefere falar em emoções”, “em emoções” é adjunto de assunto.",
      },
      {
        parte: "23. Agente da passiva",
        termo: "Agente da passiva",
        faz: "Quem pratica a ação na voz passiva, com “por” ou “de”: “o carro foi comprado por mim” (na ativa, “eu comprei o carro”: o agente era o sujeito). Pode faltar; na passiva com “se” nunca aparece (“comprou-se um carro”). Com “de”: “cercado de policiais”; “composta de especialistas”.",
      },
      {
        termo: "Agente × objeto indireto",
        faz: "“Vigiada por órgãos” = agente (os órgãos vigiam). “Modificados por uma escritura” = agente (na ativa, uma escritura modificou; seria o sujeito). “Advém dos preceitos” = objeto indireto (advir pede “de”; não há passiva).",
      },
      {
        parte: "24. Uma palavra, várias funções",
        termo: "O mesmo adjetivo, sete funções",
        faz: "“O menino continua rico” (predicativo do sujeito); “fez o pai rico” (predicativo do objeto); “o menino rico tinha carros” (adjunto adnominal); “rico, o menino comprou…” (predicativo do sujeito, com ideia de causa); “o menino, um rico, …” (aposto); “apesar de ser rico, …” (circunstância de concessão); “menino rico, ajude-me” (vocativo).",
      },
      {
        termo: "Reescrita muda a função",
        faz: "Trocar a estrutura pode mudar funções e sentido: “favoreceram essas percepções e a aproximação” (dois objetos de “favoreceram”) ≠ “percepções que aproximaram” (o “que” vira sujeito de “aproximaram”). Antes de aceitar a troca, refaça a análise.",
      },
      {
        termo: "Perguntas que resolvem",
        faz: "Quem faz? (sujeito). O verbo pede algo, com ou sem preposição? (objetos). O termo completa um nome ou só o acompanha? (complemento × adjunto). Dá estado ao sujeito ou ao objeto? (predicativo). Explica ou chama? (aposto × vocativo). Indica circunstância? (adjunto adverbial).",
      },
    ],
    cuidado:
      "Palavra na frente do verbo não é sempre sujeito, e palavra com preposição não é sempre objeto indireto: pergunte a quem o verbo se refere e o que ele exige. Sujeito nunca começa por preposição; “haver” de existir não tem sujeito; e a oração que vem depois de “é preciso” ou “é necessário” é sujeito, não complemento.",
  },
  questoes: [
    {
      topico: "Sujeito",
      subassunto: "Sujeito posposto em oração longa",
      dificuldade: 4,
      raciocinio: "Pôr cada frase na ordem direta e perguntar ao verbo quem pratica ou sofre o processo.",
      enunciado:
        "Assinale a frase em que o termo “os caminhões” exerce a função de sujeito.",
      alternativas: [
        "Na madrugada de domingo, chegaram ao posto os caminhões retidos na serra.",
        "Na madrugada de domingo, a equipe conduziu ao posto os caminhões retidos.",
        "Na madrugada de domingo, havia no posto os caminhões retidos na serra.",
        "Na madrugada de domingo, agentes vistoriaram no posto os caminhões retidos.",
        "Na madrugada de domingo, o fiscal mandou para o posto os caminhões retidos.",
      ],
      correta: 0,
      explicacao:
        "Na ordem direta: “Os caminhões retidos na serra chegaram ao posto”. O verbo concorda com esse termo, que vem depois dele.",
      explicacaoErradas:
        "Em “conduziu”, “vistoriaram” e “mandou”, os sujeitos são “a equipe”, “agentes” e “o fiscal”, e os caminhões são objeto direto. “havia”, com sentido de existir, é impessoal, e o termo é objeto direto.",
      pegadinha:
        "Confiar na posição. Sujeito pode vir depois do verbo, e o teste é a concordância em ordem direta.",
      conhecimento:
        "“Haver” com sentido de existir não tem sujeito, e o termo que o acompanha é objeto direto.",
    },
    {
      topico: "Sujeito",
      subassunto: "Sujeito indeterminado e voz passiva sintética",
      dificuldade: 5,
      raciocinio: "Separar o “se” de verbo transitivo direto, que apassiva, do “se” de verbo com preposição, que indetermina.",
      enunciado: "Assinale a frase em que o sujeito é indeterminado.",
      alternativas: [
        "Apreenderam-se duas cargas sem nota fiscal no pátio do posto.",
        "Choveu muito na região do trevo durante a noite de sábado.",
        "Confia-se nos laudos emitidos pela perícia da corporação.",
        "Há agentes experientes no posto instalado perto do trevo.",
        "Vistoriamos as duas carretas retidas no pátio da balança.",
      ],
      correta: 2,
      explicacao:
        "“Confiar” pede a preposição “em”. Sem objeto direto, o “se” indetermina o sujeito, e o verbo fica na 3ª pessoa do singular.",
      explicacaoErradas:
        "“Apreenderam-se duas cargas” é passiva sintética, com sujeito “duas cargas”. “Choveu” e “Há” formam orações sem sujeito. “Vistoriamos” tem sujeito oculto, “nós”.",
      pegadinha:
        "Dizer que toda frase sem sujeito aparente tem sujeito indeterminado. Sujeito oculto se recupera pela desinência, e oração sem sujeito não tem a quem se atribuir o verbo.",
      conhecimento:
        "Sujeito indeterminado existe, mas não é identificado. Na oração sem sujeito, o verbo é impessoal.",
    },
    {
      topico: "Oração sem sujeito",
      subassunto: "“Haver”, “fazer” e “existir”",
      dificuldade: 4,
      raciocinio: "Verificar quais verbos são impessoais e quais têm sujeito para concordar.",
      enunciado: "Assinale a frase correta quanto à concordância e à impessoalidade do verbo.",
      alternativas: [
        "Fazem três anos que a operação foi instituída na rodovia federal.",
        "Haviam muitos veículos irregulares no pátio da unidade operacional.",
        "Devem haver registros da ocorrência no sistema da unidade da rodovia.",
        "Deve existir registros da ocorrência no sistema da unidade da rodovia federal.",
        "Devem existir registros da ocorrência no sistema da unidade da rodovia.",
      ],
      correta: 4,
      explicacao:
        "“Existir” é pessoal, e “registros” é o sujeito. Na locução, o auxiliar “devem” vai ao plural.",
      explicacaoErradas:
        "“Fazer” de tempo decorrido é impessoal: “Faz três anos”. “Haver” no sentido de existir não vai ao plural: “Havia”. Em locução, o auxiliar herda a impessoalidade: “Deve haver”. “Deve existir” não concorda com o sujeito plural.",
      pegadinha:
        "Pensar que a locução muda a regra. O verbo principal é que manda: “haver” transmite a impessoalidade ao auxiliar, e “existir” transmite a concordância.",
      conhecimento:
        "Haver no sentido de existir e fazer de tempo decorrido ficam no singular, e o auxiliar acompanha.",
    },
    {
      topico: "Complemento nominal e adjunto adnominal",
      subassunto: "Teste do sentido passivo",
      dificuldade: 5,
      raciocinio: "Com nome abstrato e “de”, ver se o termo sofre a ação (complemento) ou a pratica ou possui (adjunto).",
      enunciado:
        "Assinale a frase em que o termo entre aspas é complemento nominal, e não adjunto adnominal.",
      alternativas: [
        "A avaliação “do inspetor” surpreendeu toda a equipe do posto da serra.",
        "O colete “de proteção” foi entregue ao novo agente na sexta-feira.",
        "A recusa “do motorista” foi registrada no boletim logo depois da abordagem.",
        "A fiscalização “da carga” exigiu reforço da equipe durante o feriado.",
        "O relatório “da chefia” foi encaminhado à sede no início do mês.",
      ],
      correta: 3,
      explicacao:
        "“Fiscalização” é nome abstrato de ação, e a carga é o alvo: alguém fiscaliza a carga. O sentido passivo marca o complemento nominal.",
      explicacaoErradas:
        "“do inspetor” e “do motorista” são quem avalia e quem recusa, com sentido de agente. “da chefia” indica autoria, e “de proteção” caracteriza nome concreto. Todos são adjuntos adnominais.",
      pegadinha:
        "Achar que a presença da preposição basta. O mesmo substantivo pode trazer os dois: “a avaliação do inspetor” (ele avalia) e “a avaliação do inspetor pela banca” (ele seria avaliado).",
      conhecimento:
        "Com nome abstrato e preposição “de”, alvo da ação é complemento nominal, e agente ou possuidor é adjunto adnominal.",
    },
    {
      topico: "Predicativo",
      subassunto: "Predicativo e adjunto adnominal",
      dificuldade: 5,
      raciocinio: "Trocar o substantivo por pronome: o predicativo permanece, e o adjunto desaparece com ele.",
      enunciado:
        "Assinale a frase em que “cansado” é predicativo do sujeito.",
      alternativas: [
        "O agente cansado foi substituído na metade do plantão de sexta-feira.",
        "Cansado, o agente foi substituído na metade do plantão de sexta-feira.",
        "O chefe substituiu o agente cansado no meio do plantão de sexta-feira.",
        "O chefe conversou com o agente cansado durante o plantão de sexta-feira.",
        "O chefe entregou ao agente cansado a escala do plantão de sexta-feira.",
      ],
      correta: 1,
      explicacao:
        "Com o sujeito trocado por pronome, o termo continua: “Cansado, ele foi substituído”. Ele mostra o estado do sujeito naquele momento.",
      explicacaoErradas:
        "Nas outras frases, “cansado” vem colado ao nome “agente”, sem pausa, e some com ele na troca por pronome. Em nenhuma delas o termo se refere ao sujeito por meio do verbo.",
      pegadinha:
        "Procurar verbo de ligação. Predicativo do sujeito também aparece com verbo de ação e pode vir separado por vírgula.",
      conhecimento:
        "O predicativo não faz parte do sujeito. O adjunto adnominal faz parte do termo a que se liga.",
    },
    {
      topico: "Objeto direto e indireto",
      subassunto: "Objeto direto preposicionado",
      dificuldade: 5,
      raciocinio: "Ver se o verbo exige preposição; se não exigir, a preposição é um recurso da frase.",
      enunciado: "Assinale a frase em que há objeto direto preposicionado.",
      alternativas: [
        "O agente respondeu ao motorista sobre o prazo da notificação.",
        "O agente confiou ao colega a guarda dos documentos do veículo.",
        "O agente precisou de reforço para concluir toda a vistoria da carga.",
        "O agente encontrou o colega a quem havia substituído no plantão.",
        "O agente obedeceu à ordem de permanecer no posto até as oito.",
      ],
      correta: 3,
      explicacao:
        "Substituir é transitivo direto. Com o pronome “quem”, porém, a preposição “a” é obrigatória: “a quem havia substituído”.",
      explicacaoErradas:
        "“ao motorista”, “ao colega” e “à ordem” são objetos indiretos, com preposição exigida pelos verbos. “de reforço” também é objeto indireto, pedido por “precisar”.",
      pegadinha:
        "Marcar qualquer preposição como objeto indireto. Quem decide é o verbo: se ele não a exige, o objeto é direto, ainda que venha com “a”.",
      conhecimento:
        "Pronome tônico e “quem” fazem surgir preposição em objeto direto, assim como a busca de clareza ou de sentido de parte.",
    },
    {
      topico: "Aposto e vocativo",
      subassunto: "Aposto, adjunto e predicativo",
      dificuldade: 4,
      raciocinio: "Aposto equivale ao termo a que se refere; adjunto só caracteriza; predicativo atribui estado.",
      enunciado:
        "Assinale a frase em que o termo entre aspas é aposto especificativo.",
      alternativas: [
        "O asfalto “de Belém” foi refeito antes do início da estação das chuvas.",
        "O comandante, “irritado”, encerrou a reunião antes do horário previsto.",
        "A cidade “de Belém” recebeu reforço da fiscalização durante o feriado.",
        "“Agentes”, mantenham a calma até a chegada da equipe de resgate à pista.",
        "O trecho, “uma descida íngreme”, exige atenção constante do motorista.",
      ],
      correta: 2,
      explicacao:
        "Belém é a própria cidade: há identidade entre os termos, e o nome individualiza o substantivo comum, sem pausa.",
      explicacaoErradas:
        "“de Belém” junto de “asfalto” é adjunto: o asfalto não é Belém. “irritado” é predicativo. “Agentes” é vocativo. “uma descida íngreme” é aposto explicativo, entre vírgulas.",
      pegadinha:
        "Olhar só a preposição “de”. A mesma expressão muda de função: “cidade de Belém” (aposto) e “asfalto de Belém” (adjunto).",
      conhecimento:
        "Aposto especificativo vem sem pontuação e nomeia o termo. Aposto explicativo vem isolado e detalha o termo.",
    },
  ],
};

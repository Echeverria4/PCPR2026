import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-17",
  resumo: {
    ideia:
      "Esta aula é uma prova comentada de espanhol. As questões passam por quase toda a gramática que cai na prova: sílabas e acentos, palavras enganosas, artigos, pronomes, verbos, orações, numerais e leitura de texto. Cada ponto abaixo resume a regra que estava por trás de um item, sempre dizendo o que ela muda no sentido. São 10 blocos: Sílabas; Acento gráfico; Tilde diacrítica; Palavras enganosas; Artigos e o neutro lo; Pronomes e o se; Verbos; Orações e conectores; Numerais, apócope e plural; Pegadinhas.",
    itens: [
      {
        parte: "1. Sílabas",
        termo: "Contar sílabas",
        faz: "Pelo número de sílabas, a palavra é monosílaba (1), bisílaba (2), trisílaba (3), tetrasílaba ou cuatrisílaba (4), pentasílaba (5) e polisílaba (mais de 5). Ex.: “ventana” (ven-ta-na) é trisílaba.",
        pista: "Conte as vogais que soam separadas, não as letras.",
      },
      {
        termo: "Ditongo",
        faz: "Duas vogais na mesma sílaba: uma fechada (i, u) com uma aberta (a, e, o), ou duas fechadas diferentes. Ex.: “tie-rra”, “cui-da-do”. Por isso “fue”, “dio” e “vio” têm uma sílaba só.",
      },
      {
        termo: "Tritongo",
        faz: "Três vogais na mesma sílaba: fechada + aberta + fechada. Ex.: “buey” (1 sílaba), “a-ve-ri-guáis”. O “y” final soa como vogal e entra no tritongo.",
      },
      {
        termo: "Hiato",
        faz: "Duas vogais seguidas em sílabas diferentes: duas abertas (“le-er”, “ca-er”) ou uma fechada tônica com uma aberta (“dí-a”, “rí-o”). Quando a fechada é a tônica, ela leva tilde para mostrar o hiato.",
      },
      {
        termo: "Separar sílabas",
        faz: "Consoante entre vogais vai com a vogal seguinte (“ca-sa”). “ch”, “ll” e “rr” não se separam (“mu-cho”, “ca-lle”, “pe-rro”). O “cc” se separa (“ac-ción”, “lec-ción”). Ditongo fica junto e hiato se separa.",
        pista: "Como no português “fic-ção”: o par de consoantes se divide.",
      },
      {
        termo: "Diérese (ü)",
        faz: "Os dois pontos sobre o “u” em “güe” e “güi” mandam pronunciar o “u”: “vergüenza”, “pingüino”, “lingüística”. Sem eles, o “u” fica mudo, como em “guerra” e “guitarra”.",
      },
      {
        parte: "2. Acento gráfico",
        termo: "Os quatro tipos de palavra",
        faz: "Pela sílaba tônica: aguda (última: “ca-fé”), llana ou grave (penúltima: “me-sa”), esdrújula (antepenúltima: “rá-pi-do”) e sobresdrújula (antes da antepenúltima: “dí-ga-me-lo”).",
      },
      {
        termo: "Regra das agudas",
        faz: "Levam tilde quando terminam em vogal, “n” ou “s”: “café”, “canción”, “además”. As outras não levam: “papel”, “reloj”, “feliz”.",
      },
      {
        termo: "Regra das llanas",
        faz: "Levam tilde quando NÃO terminam em vogal, “n” ou “s”: “árbol”, “lápiz”, “fácil”. As terminadas em vogal, “n” ou “s” ficam sem tilde: “incendio”, “examen”, “crisis”.",
        pista: "Llana é o contrário da aguda.",
      },
      {
        termo: "Esdrújulas e sobresdrújulas",
        faz: "Sempre levam tilde, sem exceção: “aéreo” (a-é-re-o, 4 sílabas), “teléfono”, “cómpramelo”.",
      },
      {
        termo: "Palavras terminadas em -y",
        faz: "Para o acento, o “y” final conta como consoante. Por isso as agudas em “-y” não levam tilde (“estoy”, “virrey”, “convoy”) e as llanas em “-y” levam (“póney”, “yóquey”).",
      },
      {
        termo: "Advérbios em -mente",
        faz: "Mantêm a tilde do adjetivo de origem, e só ela: “fácil” → “fácilmente”, “rápido” → “rápidamente”. Se o adjetivo não tem tilde, o advérbio também não: “claro” → “claramente”, mesmo soando com duas tônicas.",
      },
      {
        termo: "Monossílabos e hiato",
        faz: "Monossílabos não levam tilde (“fue”, “fui”, “dio”, “vio”, “pie”), exceto a tilde diacrítica. O hiato com fechada tônica leva tilde mesmo contra a regra geral: “secretaría” é llana terminada em vogal e leva tilde só por causa do hiato (se-cre-ta-rí-a).",
        pista: "“secretaría” é o órgão; “secretaria” é a pessoa.",
      },
      {
        parte: "3. Tilde diacrítica",
        termo: "Para que serve",
        faz: "É a tilde que separa palavras escritas iguais, mas com função diferente: uma é tônica (leva tilde) e a outra é átona (sem tilde). Ela muda o sentido da frase.",
      },
      {
        termo: "Os pares de monossílabos",
        faz: "él (ele) × el (o); tú (você) × tu (seu); mí (mim) × mi (meu); sí (sim, si mesmo) × si (se condicional); sé (sei, seja) × se (pronome); dé (dê) × de (preposição); té (chá) × te (pronome); más (mais) × mas (mas, porém).",
      },
      {
        termo: "Interrogativos e exclamativos",
        faz: "qué, cuál, quién, cómo, dónde, cuándo, cuánto levam tilde em perguntas e exclamações, diretas ou indiretas, inclusive em títulos: “¿Dónde vives?”, “No sé dónde vive”, “Cómo estudiar mejor”. Sem tilde, são relativos ou conjunções: “la casa donde vivo”.",
        pista: "Tem ideia de pergunta, mesmo sem ponto de interrogação? Leva tilde.",
      },
      {
        termo: "Aún × aun",
        faz: "“aún” (com tilde) = ainda, igual a “todavía”. “aun” (sem tilde) = até, mesmo, inclusive. Ex.: “Aún no llegó” × “Aun cansado, siguió”.",
      },
      {
        termo: "O que a norma atual tirou",
        faz: "Desde a Ortografia de 2010, “solo” (só, somente) e os demonstrativos (“este”, “ese”, “aquel”) não levam tilde, nem quando são pronomes. O “o” entre números também perdeu a tilde: “3 o 4”.",
      },
      {
        parte: "4. Palavras enganosas",
        termo: "Heterosemánticos (falsos amigos)",
        faz: "Palavras parecidas com o português, mas com outro sentido. Erram a interpretação de quem traduz no automático.",
      },
      {
        termo: "Falsos amigos da aula",
        faz: "“risco” = penhasco, rochedo (o nosso risco é “riesgo”); “zurdo” = canhoto; “pupitre” = carteira escolar; “luego” = depois (não “logo, já”).",
      },
      {
        termo: "Outros falsos amigos frequentes",
        faz: "“rato” = momento; “oficina” = escritório; “exquisito” = delicioso; “embarazada” = grávida; “apellido” = sobrenome; “polvo” = pó; “propina” = gorjeta; “todavía” = ainda; “cachorro” = filhote; “acordarse” = lembrar-se.",
      },
      {
        termo: "Heterogenéricos",
        faz: "Mudam de gênero de uma língua para outra: “el puente” (a ponte), “el árbol”, “el color”, “el dolor”, “el viaje”, “el mensaje”, “el origen” são masculinos; “la leche” (o leite), “la sangre”, “la nariz”, “la sal”, “la miel”, “la señal” são femininos.",
        pista: "Palavras em -aje são masculinas: el paisaje, el garaje.",
      },
      {
        termo: "Heterotónicos",
        faz: "Mesma palavra, sílaba tônica diferente: “micrófono” (mi-cró-fo-no), “teléfono”, “policía” (po-li-cí-a), “democracia” (de-mo-cra-cia), “academia”, “nivel” (ni-vel), “cerebro”, “alcohol” (al-co-hol), “límite”. Mudam o som, não o sentido.",
      },
      {
        termo: "Como não confundir os três",
        faz: "Hetero quer dizer diferente. Muda o sentido = heterosemántico. Muda o gênero = heterogenérico. Muda a sílaba tônica = heterotónico. “micrófono” é heterotónico, e não heterosemántico.",
      },
      {
        parte: "5. Artigos e o neutro lo",
        termo: "Artigo neutro lo",
        faz: "Nunca vem antes de substantivo. Acompanha adjetivo, advérbio, possessivo, “que” ou “de” e transforma a ideia em algo abstrato: “lo bueno” (o que é bom), “lo mío” (o que é meu), “lo que dijo”, “lo de ayer”.",
      },
      {
        termo: "Lo não é artigo masculino",
        faz: "O artigo masculino singular é “el”. “Lo” é artigo neutro ou pronome objeto (“lo vi” = eu o vi). Em “nada de lo humano me es ajeno”, “lo humano” = tudo o que é humano.",
      },
      {
        termo: "Lo + adjetivo + que",
        faz: "Indica intensidade e se traduz por “como, quão”: “No sabes lo difícil que fue” = você não sabe como foi difícil.",
      },
      {
        termo: "El agua: feminino com el",
        faz: "Substantivos femininos no singular que começam com “a” ou “ha” tônicos usam “el” e “un” para evitar o choque de sons: “el agua”, “el hacha”, “un águila”. Continuam femininos: “el agua fría”, “las aguas”, “esta agua”.",
        pista: "Só muda o artigo; o adjetivo continua feminino.",
      },
      {
        termo: "Quando volta o la",
        faz: "No plural (“las águilas”), com adjetivo entre artigo e nome (“la fría agua”), com os nomes das letras (“la a”, “la hache”) e se o “a” inicial não for tônico (“la amiga”).",
      },
      {
        parte: "6. Pronomes e o se",
        termo: "Os valores do se",
        faz: "Reflexivo (“se lava” = lava a si mesmo); recíproco (“se abrazan” = um ao outro); substituto de “le” (“se lo di”); verbo pronominal (“se queja”); passiva reflexa e impessoal. Só é reflexivo quando o sujeito faz a ação em si mesmo.",
      },
      {
        termo: "Passiva reflexa",
        faz: "“se” + verbo que concorda com o substantivo, sem dizer quem faz: “Se necesita un técnico”, “Se venden casas”, “Se incluyeron 50 alumnos”. O sentido é passivo: um técnico é necessário, casas são vendidas.",
      },
      {
        termo: "Se impessoal",
        faz: "“se” + verbo sempre no singular, sem sujeito: “Se vive bien aquí”, “Se busca a los culpables” (pessoa com “a”). Em provas, qualquer “se” sem agente às vezes é chamado de estrutura impessoal.",
        pista: "Concorda com o substantivo? Passiva reflexa. Fica no singular sem sujeito? Impessoal.",
      },
      {
        termo: "Voz passiva com ser",
        faz: "Ativa: “El juez firmó las órdenes”. Passiva: “Las órdenes fueron firmadas por el juez”, com “ser” no mesmo tempo, particípio concordando e agente com “por”. Vale em todos os tempos do indicativo e do subjuntivo.",
      },
      {
        termo: "Le vira se",
        faz: "Antes de “lo, la, los, las”, o “le/les” vira “se”: “Le traigo el libro” → “Se lo traigo”. “Luego se lo traigo” = depois eu o trago para você (ou para o senhor).",
      },
      {
        termo: "Lo pronome: a que se refere",
        faz: "O “lo” objeto retoma um substantivo masculino ou uma ideia inteira (neutro). Em leitura, procure o termo anterior que faça sentido no lugar dele: troque o “lo” pelo candidato e veja se a frase continua lógica.",
      },
      {
        termo: "O pronome uno",
        faz: "Pode ser número (“treinta y uno”), adjetivo (“somos uno”) ou pronome. Como pronome impessoal, generaliza e inclui quem fala: “uno nunca sabe” = a gente nunca sabe. Por isso pode, sim, se referir ao próprio falante.",
      },
      {
        termo: "Cuál: interrogativo × relativo",
        faz: "Com tilde, “cuál” é interrogativo, mesmo em pergunta indireta: “Se preguntó cuál es la respuesta” (introduz oração substantiva). Sem tilde e com artigo, “el cual” é relativo: “la razón por la cual vine”.",
      },
      {
        parte: "7. Verbos",
        termo: "Tempos compostos",
        faz: "Formados por “haber” conjugado + particípio que nunca varia: “he visto”, “las he visto” (e não “vistas”). Não se coloca nada entre “haber” e o particípio.",
      },
      {
        termo: "Compostos do indicativo",
        faz: "Pretérito perfecto compuesto (he cantado); pluscuamperfecto (había cantado); pretérito anterior (hube cantado); futuro compuesto (habré cantado); condicional compuesto (habría cantado).",
      },
      {
        termo: "Compostos do subjuntivo",
        faz: "Pretérito perfecto (haya cantado = tenha cantado); pluscuamperfecto (hubiera ou hubiese cantado = tivesse cantado); futuro compuesto (hubiere cantado, quase só em textos jurídicos). “el hecho de que haya tenido” está no pretérito perfecto do subjuntivo.",
      },
      {
        termo: "Subjuntivo depois de probabilidade",
        faz: "Expressões de dúvida, possibilidade e desejo pedem subjuntivo: “Es probable que llueva”, “Ojalá venga”. Elas mostram que o fato não é certo, o que muda a leitura.",
      },
      {
        termo: "Verbos do tipo gustar",
        faz: "Em “Me interesan las situaciones”, o sujeito é “las situaciones” (é por isso que o verbo está no plural); “me” é o objeto indireto. O mesmo vale para gustar, encantar, doler, importar: “Me duelen los pies”.",
        pista: "O verbo concorda com a coisa, não com a pessoa.",
      },
      {
        termo: "Achar o sujeito pela forma do verbo",
        faz: "A terminação do verbo diz quem age: “Cuando participas, te conviertes en...” = tu participas e tu te tornas; o sujeito é o mesmo. “Convertirse en” = tornar-se.",
      },
      {
        parte: "8. Orações e conectores",
        termo: "Oração simples × composta",
        faz: "Simples tem um verbo só. Composta tem mais de um e pode ser coordenada (orações independentes ligadas por conector) ou subordinada (uma depende da outra).",
      },
      {
        termo: "Coordenadas",
        faz: "Copulativas (y, e, ni), disjuntivas (o, u), adversativas (pero, sino, mas, sin embargo), distributivas (ya... ya, bien... bien) e explicativas (es decir, o sea).",
      },
      {
        termo: "Subordinadas substantivas",
        faz: "Fazem papel de substantivo: sujeito, objeto direto ou indireto, atributo. Ex.: em “Es probable que llueva”, a oração “que llueva” é o sujeito; em “Dijo que vendría”, é o objeto direto.",
      },
      {
        termo: "Subordinadas adjetivas",
        faz: "Funcionam como adjetivo e vêm com relativo (que, quien, el cual, cuyo, donde): “El libro que compré es nuevo”.",
      },
      {
        termo: "Adverbiais próprias e impróprias",
        faz: "Próprias podem ser trocadas por um advérbio (tempo, lugar, modo: cuando, donde, como). Impróprias não podem: causais (porque, ya que), finais (para que), condicionais (si), concessivas (aunque), consecutivas (así que, por lo tanto) e comparativas.",
      },
      {
        termo: "Aunque",
        faz: "Introduz oração concessiva (adverbial imprópria). Com indicativo, é fato: “Aunque llueve, salgo” = embora esteja chovendo. Com subjuntivo, é hipótese: “Aunque llueva, saldré” = mesmo que chova.",
      },
      {
        termo: "Si no × sino",
        faz: "“si no” = se não, introduz condição negativa: “Si no estudias, no apruebas”. “sino” = mas sim, corrige uma negação anterior: “No es azul, sino verde”. Antes de verbo conjugado, usa-se “sino que”: “No lo compró, sino que lo alquiló”.",
        pista: "Sino vem depois de um não e troca uma ideia pela outra.",
      },
      {
        termo: "Y vira e; o vira u",
        faz: "Por eufonia, “y” vira “e” antes de palavra com som de i (“padre e hijo”), mas não antes de “hie” (“agua y hielo”). “o” vira “u” antes de palavra com som de o (“siete u ocho”, “mujer u hombre”).",
      },
      {
        termo: "Estilo direto e indireto",
        faz: "Direto reproduz a fala exata, entre aspas ou com travessão, depois de verbo como “dijo”, “afirmó”, “aseguró”. Indireto conta a fala com outras palavras, com “que”, e ajusta tempos, pessoas e marcas de lugar e tempo: “hoy” vira “aquel día”, “aquí” vira “allí”.",
      },
      {
        termo: "Texto argumentativo",
        faz: "Defende uma opinião com razões. A introdução apresenta o tema e a tese; o desenvolvimento traz argumentos e exemplos; a conclusão retoma a tese. Um parágrafo que abre o assunto e já mostra o ponto de vista funciona como introdução.",
      },
      {
        parte: "9. Numerais, apócope e plural",
        termo: "Números de 21 a 29",
        faz: "Escritos numa palavra só: veintiuno, veintidós, veintitrés, veinticuatro... Levam tilde veintidós, veintitrés, veintiséis e veintiún. Do 31 em diante, com “y”: treinta y uno, cuarenta y dos.",
      },
      {
        termo: "Uno vira un",
        faz: "Antes de substantivo masculino, “uno” e seus compostos perdem o -o: “un día”, “veintiún años”, “treinta y un días”. Antes de feminino: “veintiuna personas”. Depois do substantivo, fica inteiro: “siglo veintiuno”.",
      },
      {
        termo: "Mil millones e billón",
        faz: "“mil millones” = um bilhão (mil milhões). “un billón” em espanhol = um trilhão (um milhão de milhões). Errar isso muda o valor do dado em mil vezes.",
        pista: "billón espanhol = trilhão português.",
      },
      {
        termo: "Apócope",
        faz: "Perda do fim da palavra antes do substantivo: bueno → buen, malo → mal, primero → primer, tercero → tercer, alguno → algún, ninguno → ningún (antes de masculino singular); grande → gran e cualquiera → cualquier (antes de qualquer singular); ciento → cien; santo → san.",
      },
      {
        termo: "Según não é apócope",
        faz: "“según” é preposição: de acordo com, conforme. “Según el informe” = conforme o relatório. Nada tem a ver com “segundo” (numeral), que não sofre apócope. Com pronome, usa a forma de sujeito: “según tú”.",
      },
      {
        termo: "Plural",
        faz: "Termina em vogal: + s (casa → casas). Termina em consoante: + es (papel → papeles). Termina em -z: troca por -ces (nuez → nueces, luz → luces, lápiz → lápices). Termina em -s átono: não muda (el lunes → los lunes, la crisis → las crisis).",
      },
      {
        termo: "Plural e tilde",
        faz: "Como a sílaba tônica não muda, a tilde pode cair ou aparecer: “canción” → “canciones”, “joven” → “jóvenes”, “examen” → “exámenes”. Exceção: “carácter” → “caracteres” (muda a tônica).",
      },
      {
        termo: "Gêmeos e múltiplos",
        faz: "Para nascimento de mais de um bebê no mesmo parto: gemelos ou mellizos (2), trillizos (3), cuatrillizos (4), quintillizos (5). “Dar a luz” = dar à luz.",
      },
      {
        parte: "10. Pegadinhas",
        termo: "fue tem uma sílaba",
        faz: "“fue” é monossílabo (ditongo “ue”) e por isso não leva tilde. O mesmo vale para “fui”, “dio” e “vio”.",
      },
      {
        termo: "Llana com tilde por hiato",
        faz: "“secretaría”, “policía” e “día” são llanas terminadas em vogal; a tilde está lá só para marcar o hiato, e não porque seriam agudas.",
      },
      {
        termo: "el agua continua feminino",
        faz: "Escrever “el agua frío” é erro: o substantivo é feminino, só o artigo mudou. Correto: “el agua fría”.",
      },
      {
        termo: "Se necesita não é reflexivo",
        faz: "Em “se necesita un técnico”, ninguém precisa de si mesmo: é passiva reflexa (um técnico é necessário).",
      },
      {
        termo: "Riscos não são riscos",
        faz: "“Los riscos son peligrosos” = os penhascos são perigosos. Risco, em espanhol, é “riesgo”.",
      },
      {
        termo: "Luego não é logo",
        faz: "“luego” = depois, mais tarde. “Já, imediatamente” é “enseguida” ou “ya”.",
      },
      {
        termo: "Billón é trilhão",
        faz: "“cinco mil millones” = cinco bilhões; “cinco billones” = cinco trilhões.",
      },
      {
        termo: "Sino × si no",
        faz: "“sino” não é condição nem frase negativa: é adversativo de correção. A condição negativa é “si no”, separado.",
      },
    ],
    cuidado:
      "Cuidado com a norma desatualizada: desde 2010, “solo” e os demonstrativos não levam tilde, e qualquer texto que mande acentuá-los está superado. Na leitura, o erro mais caro é traduzir falsos amigos e números no automático (risco, luego, billón).",
  },
  questoes: [
    {
      topico: "Referência",
      subassunto: "Estos",
      dificuldade: 4,
      raciocinio: "Estos aponta para perto.",
      enunciado:
        "Texto: “Los agentes hablaron con los vecinos sobre las nuevas reglas, y estos agradecieron la visita.” A palavra “estos” retoma",
      alternativas: [
        "os vizinhos, termo mais próximo",
        "os agentes, que fizeram a visita",
        "as novas regras, tema da conversa",
        "os agentes e os vizinhos, juntos",
        "quem não recebeu a visita dos agentes",
      ],
      correta: 0,
      explicacao: "Estos retoma o masculino plural mais próximo, los vecinos, que recebem a visita e agradecem.",
      explicacaoErradas:
        "“os agentes” é o termo mais distante, que pediria aquellos. “as novas regras” é feminino. “juntos” soma dois termos. “quem não recebeu” contraria o agradecimento.",
      pegadinha: "Ligar estos ao sujeito da frase.",
      conhecimento: "Vecino é vizinho.",
    },
    {
      topico: "Tradução",
      subassunto: "Listo, pronto e todavía",
      dificuldade: 5,
      raciocinio: "Duas palavras enganam.",
      enunciado: "A tradução correta de “El informe estará listo pronto, pero la obra todavía no empezó.” é",
      alternativas: [
        "O informe estará esperto, mas a obra, no entanto, não começou.",
        "O relatório estará limpo logo, mas a obra, todavia, não começou.",
        "O relatório estará pronto em lista, mas a obra, no entanto, não começou.",
        "O relatório estará pronto logo, mas a obra ainda não começou.",
        "O relatório ficou pronto, e a obra ainda não começou.",
      ],
      correta: 3,
      explicacao: "Estar listo é estar pronto, pronto é logo, e todavía é ainda.",
      explicacaoErradas:
        "“esperto” é o sentido de ser listo. “limpo” é limpio. “em lista” lê listo pela forma. “no entanto” e “todavia” erram todavía. “ficou pronto” muda o futuro para passado.",
      pegadinha: "Ler pronto e todavía como no português.",
      conhecimento: "Informe é relatório.",
    },
    {
      topico: "Conectores",
      subassunto: "No solo… sino",
      dificuldade: 4,
      raciocinio: "A estrutura soma, e não opõe.",
      enunciado: "Texto: “No solo aumentó el tráfico, sino que también subieron los accidentes.” Entende-se que",
      alternativas: [
        "o tráfego subiu, mas os acidentes caíram no mesmo período",
        "o tráfego e os acidentes aumentaram",
        "o tráfego ficou igual, e só os acidentes aumentaram",
        "o tráfego caiu sozinho, sem nenhuma relação com os acidentes",
        "os acidentes subiram porque o tráfego de veículos aumentou",
      ],
      correta: 1,
      explicacao: "No solo… sino que también soma dois fatos: mais tráfego e mais acidentes.",
      explicacaoErradas:
        "“caíram” contraria subieron. “ficou igual” e “caiu” contrariam aumentó. “porque” cria uma causa que o texto não afirma.",
      pegadinha: "Ler uma causa onde só há soma.",
      conhecimento: "Tráfico, em espanhol, também é o movimento de veículos.",
    },
    {
      topico: "Ideia central",
      subassunto: "Texto todo",
      dificuldade: 5,
      raciocinio: "Qual frase resume as outras?",
      enunciado:
        "Texto: “Las campañas de educación vial funcionan mejor cuando empiezan en la escuela. Los niños aprenden las reglas temprano y, además, las llevan a casa. Por eso, varios países ya las incluyen en el currículo.” A ideia central é que",
      alternativas: [
        "as crianças ensinam os pais a dirigir depois das aulas na escola",
        "as campanhas de trânsito só funcionam dentro das salas de aula",
        "vários países já aboliram o ensino de trânsito no currículo",
        "os adultos aprendem as regras de trânsito cedo, na própria casa",
        "a educação para o trânsito rende mais quando começa na escola",
      ],
      correta: 4,
      explicacao: "A primeira frase traz a ideia, e as outras dão o motivo e a consequência.",
      explicacaoErradas:
        "“ensinam os pais a dirigir” exagera las llevan a casa. “só funcionam” troca mejor por só. “aboliram” contraria incluyen. “os adultos” muda de quem se fala.",
      pegadinha: "Trocar funcionan mejor por só funcionam.",
      conhecimento: "Temprano é cedo.",
    },
    {
      topico: "Tradução",
      subassunto: "Hace e equipos",
      dificuldade: 5,
      raciocinio: "O fato segue valendo até hoje.",
      enunciado: "A tradução correta de “Hace dos años que el puesto no recibe equipos nuevos.” é",
      alternativas: [
        "Faz dois anos que o posto recebeu equipes novas de agentes.",
        "O posto fará dois anos sem receber equipamentos novos.",
        "Daqui a dois anos o posto receberá equipamentos novos.",
        "Há dois anos o posto não recebe equipamentos novos.",
        "O posto não recebia equipamentos novos havia dois anos completos.",
      ],
      correta: 3,
      explicacao: "Hace dos años que marca o tempo até agora, e o verbo fica no presente: no recibe.",
      explicacaoErradas:
        "“recebeu” perde a negação. “fará” e “Daqui a dois anos” jogam para o futuro. “não recebia” joga tudo para o passado.",
      pegadinha: "Ler hace como futuro.",
      conhecimento: "Hace também indica tempo meteorológico: hace frío.",
    },
    {
      topico: "Leitura",
      subassunto: "Proporção",
      dificuldade: 5,
      raciocinio: "A pergunta é sobre quem usa o cinto.",
      enunciado:
        "Texto: “Tres de cada diez pasajeros no usan el cinturón en el asiento trasero.” Aplicada a 200 passageiros, a proporção indica que usam o cinto no banco de trás",
      alternativas: ["140", "60", "70", "30", "170"],
      correta: 0,
      explicacao: "Três em dez são 30%. Se 60 não usam, 140 usam.",
      explicacaoErradas:
        "“60” é quem não usa. “70” e “30” são porcentagens, e não pessoas. “170” subtrai 30 de 200.",
      pegadinha: "Responder com o grupo citado no texto.",
      conhecimento: "Trasero é o que fica atrás.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-13",
  resumo: {
    ideia:
      "Em espanhol existe só um acento gráfico, a tilde (´). Ela mostra a sílaba forte, muda o tempo do verbo e separa palavras escritas iguais que têm sentidos diferentes na leitura. Esta aula reúne as regras gerais, a tilde diacrítica, os encontros vocálicos e o papel dos sinônimos e antônimos. São 8 blocos: Base da acentuação; Regras gerais de acentuação; Achar a sílaba tônica e o plural; Monossílabos e tilde diacrítica; Interrogativos, exclamativos e norma de 2010; Ditongo, tritongo e hiato; Sinônimos, antônimos e sentido; Pegadinhas.",
    itens: [
      {
        parte: "1. Base da acentuação",
        termo: "Acento prosódico",
        faz: "É a força da voz na sílaba mais forte da palavra, chamada sílaba tônica. Toda palavra tônica tem esse destaque na fala, mesmo sem sinal escrito: ru-ta, ca-mi-no.",
      },
      {
        termo: "Acento gráfico (tilde)",
        faz: "Em espanhol existe apenas o acento agudo (´), chamado tilde. Ele marca na escrita qual é a sílaba tônica segundo regras fixas.",
        pista: "Não existem circunflexo (^), crase (`) nem til (~) sobre vogal em espanhol.",
      },
      {
        termo: "Palavras tônicas e átonas",
        faz: "Palavras tônicas têm sílaba forte própria e seguem as regras de acentuação. Palavras átonas, como artigos e certas preposições, apoiam-se na palavra vizinha e não levam tilde.",
      },
      {
        termo: "Onde vai a tilde",
        faz: "A tilde pode aparecer sobre qualquer uma das cinco vogais: á, é, í, ó, ú. Cada palavra simples leva no máximo uma tilde.",
      },
      {
        termo: "Contar de trás para frente",
        faz: "Para classificar a palavra, conte as sílabas sempre a partir do fim: última, penúltima, antepenúltima e antes da antepenúltima.",
      },
      {
        termo: "A tilde muda o sentido",
        faz: "Na leitura, um acento muda o tempo do verbo ou a classe da palavra: paso (eu passo) × pasó (ele passou); límite (substantivo) × limite (verbo no presente) × limité (verbo no passado).",
      },
      {
        parte: "2. Regras gerais de acentuação",
        termo: "Agudas",
        faz: "Equivalem às oxítonas do português: a sílaba forte é a última. Levam tilde quando terminam em vogal, n ou s: sofá, camión, autobús, frenó.",
      },
      {
        termo: "Agudas sem tilde",
        faz: "Quando terminam em outra consoante, em duas consoantes ou em y, as agudas ficam sem tilde: motor, señal, pared, robots, convoy.",
        pista: "No fim da palavra, o y conta como consoante para as regras de acentuação.",
      },
      {
        termo: "Llanas ou graves",
        faz: "Equivalem às paroxítonas do português: a sílaba forte é a penúltima. Levam tilde quando não terminam em vogal, n ou s: túnel, cárcel, cáliz, tórax.",
      },
      {
        termo: "Llanas sem tilde",
        faz: "Se terminam em vogal, n ou s simples, as llanas não recebem tilde: multa, orden, examen, luces.",
        pista: "A regra das llanas é exatamente o espelho oposto da regra das agudas.",
      },
      {
        termo: "Llanas em duas consoantes ou y",
        faz: "Llanas terminadas em mais de uma consoante levam tilde mesmo acabando em s ou n: fórceps, cómics, tríceps. As terminadas em y também levam: póney.",
      },
      {
        termo: "Esdrújulas",
        faz: "Equivalem às proparoxítonas do português: a sílaba forte é a antepenúltima. Levam tilde sempre, com qualquer terminação: semáforo, tráfico, número, código.",
      },
      {
        termo: "Sobresdrújulas",
        faz: "Também chamadas de superproparoxítonas, têm a sílaba forte antes da antepenúltima e não têm equivalente em português. Levam tilde sempre e unem um verbo a dois ou mais pronomes no fim: entrégamelo, explícamelo, dígaselo.",
      },
      {
        termo: "Advérbios com -mente",
        faz: "Seguem regra própria: mantêm a tilde só se o adjetivo original já tiver. Assim: lógico → lógicamente, común → comúnmente; mas lento → lentamente, claro → claramente.",
        pista: "São as únicas palavras em espanhol com duas sílabas tônicas: a do adjetivo e a de -men-.",
      },
      {
        parte: "3. Achar a sílaba tônica e o plural",
        termo: "Palavra com tilde",
        faz: "Quando a palavra tem tilde, não há dúvida: a sílaba forte é exatamente a acentuada. Basta contar de trás para frente para saber a classe.",
      },
      {
        termo: "Sem tilde em vogal, n ou s",
        faz: "Palavra sem tilde nunca é esdrújula nem sobresdrújula. Se termina em vogal, n ou s, é llana (forte na penúltima), pois se fosse aguda teria tilde: carretera, margen, rutas.",
      },
      {
        termo: "Sem tilde em outra consoante",
        faz: "Se não tem tilde e termina em consoante diferente de n e s, é aguda (forte na última), pois se fosse llana teria tilde: frenar, señal, velocidad, pared.",
      },
      {
        termo: "Plural que perde a tilde",
        faz: "Agudas terminadas em n ou s ganham uma sílaba no plural e viram llanas terminadas em s, perdendo a tilde: camión → camiones, estación → estaciones, autobús → autobuses.",
      },
      {
        termo: "Plural que ganha a tilde",
        faz: "Llanas terminadas em n ganham uma sílaba no plural e viram esdrújulas, passando a exigir tilde: examen → exámenes, origen → orígenes, volumen → volúmenes, margen → márgenes.",
      },
      {
        termo: "Plural que muda de classe",
        faz: "Llanas como túnel e cárcel mantêm a tilde no plural, mas passam a esdrújulas: túneles, cárceles. Raras palavras mudam a sílaba forte no plural: carácter → caracteres.",
      },
      {
        parte: "4. Monossílabos e tilde diacrítica",
        termo: "Regra geral dos monossílabos",
        faz: "Palavras de uma só sílaba não levam tilde: luz, mes, tren, voz, fue, dio, vio, ti, guion. A única exceção é a tilde diacrítica.",
      },
      {
        termo: "O que é tilde diacrítica",
        faz: "É o acento que diferencia palavras escritas iguais, uma tônica e outra átona, com classes gramaticais e sentidos distintos.",
      },
      {
        termo: "él × el e tú × tu",
        faz: "Él é pronome (ele) e el é artigo (o). Tú é pronome (tu) e tu é possessivo (teu).",
        pista: "Ex.: Él revisó el freno; tú trajiste tu casco.",
      },
      {
        termo: "mí × mi e té × te",
        faz: "Mí é pronome após preposição (mim) e mi é possessivo (meu) ou nota musical. Té é a bebida (chá) e te é pronome átono (te).",
        pista: "Ex.: El paquete es para mí, no para mi vecino; te traje un té.",
      },
      {
        termo: "sí × si",
        faz: "Sí afirma (sim) ou funciona como pronome reflexivo (si mesmo). Si sem tilde indica condição (se) ou a nota musical.",
        pista: "Ex.: Si frenas antes, sí pasas con seguridad.",
      },
      {
        termo: "sé × se e dé × de",
        faz: "Sé vem do verbo saber (eu sei) ou ser (sê); se é pronome átono. Dé vem do verbo dar (dê); de é preposição.",
        pista: "Ex.: Sé que el conductor se detuvo; espero que dé el aviso de alerta.",
      },
      {
        termo: "más × mas",
        faz: "Más com tilde indica quantidade ou intensidade (mais). Mas sem tilde equivale a pero (porém).",
        pista: "Na leitura, trocar más por pero muda o sentido da frase.",
      },
      {
        termo: "aún × aun",
        faz: "Aún com tilde significa “ainda” (equivale a todavía). Aun sem tilde significa “até mesmo”, “inclusive” ou “nem sequer”.",
        pista: "Ex.: Aún llueve; aun así, la conductora siguió con calma.",
      },
      {
        parte: "5. Interrogativos, exclamativos e norma de 2010",
        termo: "Interrogativos e exclamativos",
        faz: "Qué, quién, quiénes, cuál, cuáles, cuánto (e flexões), cuán, dónde, adónde, cuándo e cómo são tônicos e levam tilde quando perguntam ou exclamam.",
      },
      {
        termo: "Relativos e conjunções",
        faz: "As mesmas palavras ficam sem tilde quando apenas ligam orações ou retomam um termo anterior: el policía que habló, la calle donde paró, avisará cuando llegue.",
      },
      {
        termo: "Pergunta direta",
        faz: "Quando há sinais de interrogação ou exclamação, o termo interrogativo ou exclamativo leva tilde: ¿Dónde queda la salida? ¡Cuánto tráfico hay!",
      },
      {
        termo: "Pergunta indireta",
        faz: "Mesmo dentro de uma frase comum, sem ¿ ?, a tilde continua obrigatória porque há sentido de pergunta: No sé cuándo abre el puesto. Dime qué pasó.",
        pista: "Compare: Avisaré cuando llegue (tempo, sem tilde) × No sé cuándo llega (pergunta, com tilde).",
      },
      {
        termo: "Solo e demonstrativos",
        faz: "Pela norma atual (reforma de 2010), solo (advérbio ou adjetivo) e os demonstrativos este, ese, aquel (e seus femininos e plurais) escrevem-se sem tilde.",
        pista: "Em textos mais antigos ainda podem aparecer sólo ou éste, mas hoje a forma recomendada é sem acento.",
      },
      {
        termo: "Conjunção o entre números",
        faz: "A norma de 2010 também retirou a tilde da conjunção o entre algarismos: escreve-se 4 o 5 vehículos, sempre sem tilde.",
      },
      {
        parte: "6. Ditongo, tritongo e hiato",
        termo: "Vogais fortes e fracas",
        faz: "Em espanhol, a, e, o são vogais abertas (fortes); i, u são vogais fechadas (fracas). Essa divisão decide se duas vogais ficam juntas ou se separam em sílabas.",
      },
      {
        termo: "Ditongo (diptongo)",
        faz: "São duas vogais pronunciadas na mesma sílaba: forte + fraca átona, fraca átona + forte, ou duas fracas diferentes (iu, ui). Ex.: rue-da, fue-go, ciu-dad, cui-da-do.",
      },
      {
        termo: "Acento no ditongo",
        faz: "O ditongo segue as regras gerais de acentuação. Quando precisa de tilde, ela vai na vogal forte (es-ta-ción, des-pués, náu-ti-co) ou, entre duas fracas, na segunda (cuí-da-te).",
      },
      {
        termo: "Tritongo (triptongo)",
        faz: "São três vogais juntas na mesma sílaba, na ordem fraca + forte + fraca: lim-piéis, a-ve-ri-guáis, es-tu-diéis. Segue as regras gerais, com a tilde sempre na vogal forte do meio.",
      },
      {
        termo: "Hiato",
        faz: "Acontece quando duas vogais vizinhas se pronunciam em sílabas separadas: pe-a-je, ma-íz, grú-a, co-or-di-nar.",
      },
      {
        termo: "Hiato com vogal fraca tônica",
        faz: "Quando i ou u é a sílaba forte ao lado de a, e ou o (antes ou depois), leva tilde sempre, mesmo contra as regras gerais: po-li-cí-a, grú-a, a-ve-rí-a, ma-íz, fre-ír, o-ír.",
        pista: "Policía é llana terminada em vogal, mas a tilde no í é obrigatória para marcar o hiato.",
      },
      {
        termo: "Hiato de fortes ou iguais",
        faz: "Duas vogais fortes diferentes (pe-a-je, o-cé-a-no, le-ón) ou duas vogais iguais, abertas ou fechadas (po-se-er, co-or-di-nar, fri-í-si-mo), formam hiato e seguem as regras gerais.",
      },
      {
        termo: "Letra h entre vogais",
        faz: "Como o h é mudo em espanhol, ele não atrapalha nem quebra o hiato ou o ditongo. A regra funciona como se o h não estivesse lá: bú-ho, a-hín-co, co-he-te, a-ho-ra.",
      },
      {
        termo: "Fala × regra escrita",
        faz: "Algumas palavras variam na fala entre hiato e ditongo, mas a ortografia usa critério fixo: combinações de duas fracas diferentes (ui, iu) contam sempre como ditongo para acentuação, como em construido e huir.",
      },
      {
        parte: "7. Sinônimos, antônimos e sentido",
        termo: "Sinônimos (sinónimos)",
        faz: "São palavras diferentes com sentido igual ou muito próximo: coche e automóvil, norma e regla, comenzar e empezar. Evitam repetição e ampliam a leitura.",
      },
      {
        termo: "Antônimos (antónimos)",
        faz: "São palavras de sentido oposto: subir e bajar, entrada e salida, seguro e peligroso, permitir e prohibir.",
      },
      {
        termo: "Substituição na prova",
        faz: "Questões de leitura costumam propor a troca de uma palavra do texto por outra. Um sinônimo preserva a ideia; um antônimo inverte o sentido e torna a frase falsa.",
      },
      {
        termo: "Sentido pelo contexto",
        faz: "Muitas palavras mudam de significado conforme a frase: detener pode significar “parar um veículo” ou “prender alguém”. Escolha o sinônimo que combina com o trecho.",
      },
      {
        termo: "Acento que muda tudo",
        faz: "Ler sem olhar a tilde cria falsos sentidos: el (o) vira él (ele), mas (porém) vira más (mais) e paso (eu passo) vira pasó (ele passou).",
      },
      {
        parte: "8. Pegadinhas",
        termo: "Só existe a tilde",
        faz: "Qualquer acento circunflexo, crase ou til em vogal está errado em espanhol. Palavras parecidas com o português perdem esses sinais ou trocam pela tilde: estómago, camión, también.",
      },
      {
        termo: "Fue, dio, vio e ti sem tilde",
        faz: "Esses monossílabos nunca levam tilde. Não confunda com verbos de duas ou mais sílabas, como frenó e salió, que levam tilde por serem agudas terminadas em vogal.",
      },
      {
        termo: "Singular × plural traiçoeiro",
        faz: "O acento pode nascer ou sumir no plural: examen (sem tilde) vira exámenes (com tilde); camión (com tilde) vira camiones (sem tilde). Sempre reconte as sílabas.",
      },
      {
        termo: "Sílaba forte diferente",
        faz: "Várias palavras parecidas com o português mudam a sílaba tônica: policía (po-li-CÍ-a), academia (a-ca-DE-mia, sem tilde), límite (esdrújula) e alguien (llana, sem tilde).",
      },
      {
        termo: "Pergunta sem ponto de interrogação",
        faz: "Achar que qué, cuándo, dónde ou cómo só levam tilde entre ¿ ? é erro clássico. Na pergunta indireta (No sé dónde paró el camión), a tilde segue obrigatória.",
      },
      {
        termo: "Más não equivale a pero",
        faz: "Só mas sem tilde significa “porém”. Más com tilde indica quantidade ou intensidade; trocar um pelo outro altera a classe gramatical e o sentido da frase.",
      },
      {
        termo: "Hiato × ditongo na justificativa",
        faz: "Policía e avería levam tilde por hiato com vogal fraca tônica; estación leva tilde por ser aguda em n com ditongo; océano tem hiato de duas fortes, mas leva tilde por ser esdrújula.",
      },
    ],
    cuidado: "Na norma atual (desde 2010), solo, os demonstrativos (este, ese, aquel) e o entre números não levam tilde, mesmo que textos antigos ainda tragam o acento. Na leitura, o erro mais perigoso é ignorar a tilde diacrítica ou verbal, pois ela muda o sentido da frase (como más e mas, ou paso e pasó).",
  },
  questoes: [
    {
      topico: "Classificação",
      subassunto: "Sílaba forte",
      dificuldade: 4,
      raciocinio: "Conte as sílabas a partir do fim.",
      enunciado: "Pela posição da sílaba forte, “cortés”, “fácil”, “médico” e “cómpramelo” são, nessa ordem,",
      alternativas: [
        "llana, aguda, esdrújula e sobresdrújula",
        "aguda, llana, esdrújula e sobresdrújula",
        "aguda, esdrújula, llana e sobresdrújula",
        "aguda, llana, sobresdrújula e esdrújula",
        "llana, llana, esdrújula e esdrújula, sem outra classe",
      ],
      correta: 1,
      explicacao: "Cor-TÉS é aguda, FÁ-cil é llana, MÉ-di-co é esdrújula e CÓM-pra-me-lo é sobresdrújula.",
      explicacaoErradas:
        "“llana, aguda” inverte as duas primeiras. “esdrújula, llana” inverte as do meio. “sobresdrújula e esdrújula” inverte as últimas. “sem outra classe” erra cortés e cómpramelo.",
      pegadinha: "Contar as sílabas a partir do início.",
      conhecimento: "Esdrújula é ela mesma uma esdrújula.",
    },
    {
      topico: "Agudas e llanas",
      subassunto: "Examen e jóvenes",
      dificuldade: 5,
      raciocinio: "No plural, a sílaba forte fica onde estava, mas a posição muda.",
      enunciado: "Sobre o acento no singular e no plural, segue a norma a frase",
      alternativas: [
        "El exámen de los jóvenes fue difícil.",
        "El examen de los jovenes fue difícil.",
        "El exámen de los jovenes fue difícil.",
        "El examen de los jóvenes fue difícil.",
        "El exámen de los jóvenes fue dificil.",
      ],
      correta: 3,
      explicacao: "Examen é llana terminada em n, sem tilde. Jóvenes é esdrújula e sempre leva. Difícil é llana terminada em l.",
      explicacaoErradas:
        "“exámen” coloca tilde em llana terminada em n. “jovenes” tira a tilde de esdrújula. “dificil” tira a tilde de llana terminada em l.",
      pegadinha: "Levar a tilde de exámenes para o singular.",
      conhecimento: "Joven e origen seguem o mesmo padrão: jóvenes, orígenes.",
    },
    {
      topico: "Tilde diacrítica",
      subassunto: "Él, el e mí",
      dificuldade: 4,
      raciocinio: "Pronome tem tilde. Artigo e possessivo, não.",
      enunciado: "Complete: “___ dijo que ___ coche es para ___.”",
      alternativas: ["Él, el, mí", "El, él, mi", "Él, él, mi", "El, el, mí", "Él, el, mi"],
      correta: 0,
      explicacao: "Él é pronome sujeito. El é artigo antes de coche. Mí é pronome depois de preposição.",
      explicacaoErradas:
        "“El” no início seria artigo sem substantivo. “él coche” põe pronome antes do nome. “para mi” usa o possessivo sem nome depois.",
      pegadinha: "Confundir mí, pronome, com mi, possessivo.",
      conhecimento: "Ti nunca leva tilde: para ti.",
    },
    {
      topico: "Tilde diacrítica",
      subassunto: "Cuándo e cuando",
      dificuldade: 5,
      raciocinio: "Há pergunta, mesmo sem ponto de interrogação?",
      enunciado: "Sobre a tilde em palavras como cuando e donde, segue a norma a frase",
      alternativas: [
        "No sé cuando llega, pero avisaré cuándo llegue al puesto.",
        "No sé cuando llega, pero avisaré cuando llegue.",
        "No sé cuándo llega, pero avisaré cuándo llegue.",
        "¿Cuando llega? No lo sé, pero avisaré cuando llegue.",
        "No sé cuándo llega, pero avisaré cuando llegue.",
      ],
      correta: 4,
      explicacao: "No sé cuándo é pergunta indireta e leva tilde. Cuando llegue indica tempo e não leva.",
      explicacaoErradas:
        "“No sé cuando” tira a tilde da pergunta indireta. “avisaré cuándo llegue” põe tilde onde não há pergunta. “¿Cuando llega?” tira a tilde da pergunta direta.",
      pegadinha: "Achar que a tilde depende do ponto de interrogação.",
      conhecimento: "O mesmo vale para qué, quién, dónde e cómo.",
    },
    {
      topico: "Hiato",
      subassunto: "Policía",
      dificuldade: 5,
      raciocinio: "Pela regra das llanas, não teria tilde.",
      enunciado: "“Policía” é palavra llana terminada em vogal e, mesmo assim, tem tilde porque",
      alternativas: [
        "toda palavra de origem estrangeira recebe tilde no espanhol",
        "a tilde marca o hiato da vogal fraca tônica",
        "as palavras llanas terminadas em vogal sempre têm tilde",
        "a tilde distingue policía de outra palavra igual, como em tú e tu",
        "a sílaba forte é a antepenúltima, como ocorre nas esdrújulas",
      ],
      correta: 1,
      explicacao: "O i é vogal fraca e é a sílaba forte. A tilde separa i e a em duas sílabas: po-li-cí-a.",
      explicacaoErradas:
        "“origem estrangeira” inventa a regra. “sempre têm tilde” inverte a regra das llanas. “distingue” é papel da tilde diacrítica. “antepenúltima” erra a sílaba forte.",
      pegadinha: "Aplicar a regra das llanas sem olhar o hiato.",
      conhecimento: "Día, país e baúl seguem o mesmo motivo.",
    },
    {
      topico: "Monossílabos",
      subassunto: "Fue, vio e dio",
      dificuldade: 4,
      raciocinio: "Palavras de uma sílaba não levam tilde, salvo a diacrítica.",
      enunciado: "Quanto à tilde dos verbos no passado, está correta a frase",
      alternativas: [
        "El agente fue al puesto, vio el camión y dio el aviso.",
        "El agente fué al puesto, vió el camión y dió el aviso.",
        "El agente fue al puesto, vió el camión y dió el aviso.",
        "El agente fué al puesto, vio el camión y dio el aviso.",
        "El agente fué al puesto, vió el camión y dio el aviso.",
      ],
      correta: 0,
      explicacao: "Fue, vio e dio são monossílabos e não têm tilde. Camión é aguda em n e tem.",
      explicacaoErradas:
        "“fué”, “vió” e “dió” aplicam a essas formas a tilde que a norma atual não aceita.",
      pegadinha: "Pensar no acento de formas como habló.",
      conhecimento: "Habló e salió têm duas sílabas ou mais, e por isso têm tilde.",
    },
  ],
};

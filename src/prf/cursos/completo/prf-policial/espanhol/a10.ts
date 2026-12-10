import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-10",
  resumo: {
    ideia:
      "O verbo mostra a ação, quem a pratica, o momento e se o fato é certo ou só uma hipótese. Nesta aula você vê todas as conjugações, formas não pessoais, tempos do indicativo e do subjuntivo, desinências, perífrases, voz passiva e imperativo para ler textos sem errar o tempo nem o sentido. São 12 blocos: Base do verbo e conjugações; Formas não pessoais; Formas pessoais, pessoas e modos; Estrutura e mapa dos tempos; Tempos simples do indicativo; Tempos compostos do indicativo; Tempos do subjuntivo; Desinências e tradução livre; Perífrases verbais; Vozes verbais e voz passiva; Modo imperativo; Pegadinhas.",
    itens: [
      {
        parte: "1. Base do verbo e conjugações",
        termo: "Verbo",
        faz: "Palavra que exprime ação, estado, fato ou fenômeno da natureza. Varia em pessoa, número, tempo, modo e voz, o que define quem age e quando algo acontece.",
      },
      {
        termo: "Conjugação",
        faz: "É o conjunto de todas as flexões de um verbo. Em espanhol, como em português, os verbos se dividem em três conjugações conforme o final do infinitivo.",
      },
      {
        termo: "Três conjugações",
        faz: "1ª conjugação: verbos em -ar (frenar, trabajar). 2ª conjugação: verbos em -er (correr, beber). 3ª conjugação: verbos em -ir (subir, cumplir).",
      },
      {
        termo: "Conjugação pela forma em espanhol",
        faz: "A classificação segue sempre a terminação do verbo em espanhol, e não a tradução em português. Morir termina em -ir e pertence à 3ª conjugação, mesmo significando “morrer”.",
      },
      {
        termo: "Radical e desinência",
        faz: "O radical guarda o sentido básico do verbo (fren- em frenar). A desinência é a parte final que muda para indicar pessoa, número, tempo e modo (-o, -as, -a).",
      },
      {
        termo: "Verbos regulares",
        faz: "Mantêm o radical intacto e seguem sempre as mesmas desinências do seu grupo em todos os tempos e modos. Ex.: frenar (freno, frené, frenaré), correr (corro, corrí, correré) e subir (subo, subí, subiré).",
        pista: "Sabendo as desinências do grupo, você reconhece qualquer verbo regular na leitura.",
      },
      {
        termo: "Verbos irregulares",
        faz: "Mudam o radical, as desinências ou ambos em alguns tempos e pessoas. Ex.: ser (soy, eres, es, era, fui), ir (voy, iba, fui), tener (tengo, tuve), hacer (hago, hice), decir (digo, dije), poner (pongo, puse), venir (vengo, vine) e conducir (conduzco, conduje).",
        pista: "Verbos terminados em -ducir (conducir, traducir, producir) ganham j no passado simples: conduje, traduje.",
      },
      {
        parte: "2. Formas não pessoais",
        termo: "Formas no personales",
        faz: "Equivalem às formas nominais do português: não têm flexão de pessoa nem de número. Mostram a ação de modo geral, sem apontar quem a realiza.",
      },
      {
        termo: "Infinitivo",
        faz: "É o nome básico do verbo, marcado pelo -r final (frenar, correr, subir), sem situar o fato no tempo. Ex.: Respetar las señales evita choques (respeitar os sinais evita colisões).",
      },
      {
        termo: "Infinitivo compuesto",
        faz: "Junta haber + particípio (haber frenado) para marcar uma ação já concluída antes de outra. Ex.: Gracias por haber avisado (obrigado por ter avisado).",
      },
      {
        termo: "Gerundio",
        faz: "Indica ação em andamento ou o modo como algo acontece. Termina em -ando nos verbos em -ar (frenando) e em -iendo nos em -er e -ir (corriendo, subiendo).",
        pista: "Se o radical termina em vogal, entra y: leer vira leyendo, caer vira cayendo e ir vira yendo.",
      },
      {
        termo: "Gerúndios irregulares comuns",
        faz: "Alguns verbos em -ir mudam a vogal do radical no gerúndio: pedir (pidiendo), decir (diciendo), seguir (siguiendo), dormir (durmiendo), morir (muriendo) e venir (viniendo).",
      },
      {
        termo: "Gerundio compuesto",
        faz: "Junta habiendo + particípio (habiendo revisado) para mostrar uma ação encerrada antes da principal. Ex.: Habiendo revisado la carga, el agente liberó el paso.",
      },
      {
        termo: "Participio",
        faz: "Indica ação já concluída e aparece nos tempos compostos, na voz passiva e como adjetivo. Termina em -ado (-ar: frenado) ou -ido (-er/-ir: corrido, subido).",
        pista: "Com o auxiliar haber, o particípio nunca varia (han llegado); com ser ou estar e como adjetivo, concorda em gênero e número (puertas cerradas).",
      },
      {
        termo: "Particípios irregulares",
        faz: "Formas próprias fora de -ado/-ido: abrir (abierto), cubrir (cubierto), decir (dicho), escribir (escrito), hacer (hecho), morir (muerto), poner (puesto), resolver (resuelto), romper (roto), ver (visto) e volver (vuelto).",
        pista: "Imprimir (impreso/imprimido), freír (frito/freído) e proveer (provisto/proveído) aceitam duas formas corretas.",
      },
      {
        parte: "3. Formas pessoais, pessoas e modos",
        termo: "Formas personales",
        faz: "São os verbos flexionados em número, pessoa, tempo, modo e voz. Ao contrário das formas não pessoais, situam o fato com clareza na frase.",
      },
      {
        termo: "Número do verbo",
        faz: "Mostra se a forma verbal se liga a um só sujeito (singular: el policía vigila) ou a dois ou mais sujeitos (plural: los policías vigilan).",
      },
      {
        termo: "Pessoas do discurso",
        faz: "1ª pessoa = quem fala (yo; nosotros/nosotras). 2ª pessoa = com quem se fala (tú, usted; vosotros/vosotras, ustedes). 3ª pessoa = de quem se fala (él/ella; ellos/ellas).",
      },
      {
        termo: "Usted, ustedes e vos",
        faz: "Usted e ustedes falam com o ouvinte, mas conjugam o verbo na 3ª pessoa: usted frena, ustedes frenan. Em algumas regiões de língua espanhola, vos substitui tú no trato informal, com formas próprias como vos corrés.",
        pista: "Na leitura, verbos na 3ª pessoa podem estar falando direto com o leitor ou ouvinte via usted/ustedes.",
      },
      {
        termo: "Modo Indicativo",
        faz: "Apresenta a ação como fato real, certo ou constatado. Ex.: La conductora frenó a tiempo (a motorista freou a tempo).",
      },
      {
        termo: "Modo Subjuntivo",
        faz: "Apresenta a ação como possibilidade, dúvida, desejo ou hipótese. Ex.: Quizás llueva esta noche (talvez chova esta noite).",
        pista: "No texto, o subjuntivo sinaliza que o autor não trata o fato como certeza.",
      },
      {
        termo: "Modo Imperativo",
        faz: "Serve para expressar ordem, pedido, conselho ou proibição. Ex.: Muestre el permiso; no cruce con luz roja.",
      },
      {
        parte: "4. Estrutura e mapa dos tempos",
        termo: "Presente, pretérito e futuro",
        faz: "Os tempos localizam a ação no eixo do tempo: presente (no momento da fala), pretérito ou passado (antes) e futuro (depois).",
      },
      {
        termo: "Tempos simples",
        faz: "São formados por um único verbo conjugado: el camión frena, la patrulla llegó, el mecánico revisará.",
      },
      {
        termo: "Tempos compostos",
        faz: "São formados pelo auxiliar haber conjugado + particípio invariável do verbo principal: ha frenado, habían llegado. O verbo tener não faz esse papel como em português.",
        pista: "Nada se coloca entre haber e o particípio: diz-se “ya ha llegado” ou “ha llegado ya”, nunca “ha ya llegado”.",
      },
      {
        termo: "Tempos perfeitos e imperfeitos",
        faz: "Tempos perfeitos (pretérito perfecto simple e tempos compostos) mostram a ação como concluída. Tempos imperfeitos (como o pretérito imperfecto) mostram a ação em andamento, hábito ou cenário sem limite fechado.",
      },
      {
        termo: "Mapa geral do verbo",
        faz: "O quadro completo reúne 22 formas: 5 não pessoais (infinitivo, infinitivo compuesto, gerundio, gerundio compuesto, participio), 1 imperativo, 10 tempos do indicativo e 6 do subjuntivo.",
      },
      {
        termo: "Pares simples e compostos",
        faz: "No indicativo há 5 tempos simples e 5 compostos com haber; no subjuntivo há 3 simples e 3 compostos. Em todo par, o auxiliar haber carrega o tempo e a pessoa.",
      },
      {
        parte: "5. Tempos simples do indicativo",
        termo: "Presente de indicativo",
        faz: "Indica fato atual, hábito ou verdade geral. Ex.: freno, frenas, frena, frenamos, frenáis, frenan (corro, subo).",
      },
      {
        termo: "Pretérito imperfecto",
        faz: "Expressa ação em curso, costume ou descrição no passado, sem marcar início nem fim. Ex.: frenaba, frenabas, frenaba, frenábamos, frenabais, frenaban; em -er/-ir: corría, subía.",
        pista: "Equivale a “freava / corria / subia” em português e costuma montar o cenário de um relato.",
      },
      {
        termo: "Pretérito perfecto simple (indefinido)",
        faz: "Indica ação iniciada e encerrada num passado fechado (ayer, anoche, la semana pasada). Ex.: frené, frenaste, frenó, frenamos, frenasteis, frenaron; em -er/-ir: corrí, corriste, corrió, corrimos, corristeis, corrieron.",
      },
      {
        termo: "Futuro simple (imperfecto)",
        faz: "Indica ação posterior ao momento da fala (e também suposição no presente). Ex.: frenaré, frenarás, frenará, frenaremos, frenaréis, frenarán (correré, subiré).",
      },
      {
        termo: "Condicional simple",
        faz: "Indica ação futura em relação a um momento passado, hipótese ou pedido polido. Ex.: frenaría, frenarías, frenaría, frenaríamos, frenaríais, frenarían (correría, subiría).",
        pista: "Equivale a “frearia / correria”; em notícias, avisa que o dado é hipótese ou ainda não foi confirmado.",
      },
      {
        termo: "Contraste de sentido nos passados",
        faz: "“El camión frenaba” mostra a ação acontecendo ou um hábito antigo; “el camión frenó” afirma um evento pontual já terminado.",
      },
      {
        parte: "6. Tempos compostos do indicativo",
        termo: "Pretérito perfecto compuesto",
        faz: "Haber no presente (he, has, ha, hemos, habéis, han) + particípio. Indica fato passado ligado ao presente ou num período ainda aberto (hoy, esta semana): Hoy he revisado tres camiones.",
        pista: "A 3ª pessoa do singular é sempre ha (ha revisado), nunca hay; em várias regiões de língua espanhola, o perfecto simple também aparece com hoy.",
      },
      {
        termo: "Perfecto compuesto × perfecto simple",
        faz: "“Hoy he puesto dos señales” situa o fato num tempo que ainda não acabou; “ayer puse cinco señales” marca um tempo já encerrado. Esse contraste organiza a ordem dos fatos no texto.",
      },
      {
        termo: "Pretérito pluscuamperfecto",
        faz: "Haber no imperfecto (había, habías, había, habíamos, habíais, habían) + particípio. Marca ação concluída antes de outra ação também passada: Cuando llegó la grúa, el coche ya había salido.",
      },
      {
        termo: "Pretérito anterior",
        faz: "Haber no perfecto simple (hube, hubiste, hubo, hubimos, hubisteis, hubieron) + particípio. Indica fato imediatamente anterior a outro no passado (apenas hubo llegado, partió) e surge quase só em textos cultos ou literários.",
      },
      {
        termo: "Futuro compuesto (perfecto)",
        faz: "Haber no futuro (habré, habrás, habrá, habremos, habréis, habrán) + particípio. Indica ação futura concluída antes de outro marco futuro: A las ocho ya habré terminado el turno.",
      },
      {
        termo: "Condicional compuesto (perfecto)",
        faz: "Haber no condicional (habría, habrías, habría, habríamos, habríais, habrían) + particípio. Expressa o que teria acontecido no passado sob outra condição: Con más luz, la conductora habría visto la curva.",
      },
      {
        parte: "7. Tempos do subjuntivo",
        termo: "Presente de subjuntivo",
        faz: "Indica ação não realizada, desejo, dúvida ou possibilidade. Troca a vogal do tema: -ar usa -e (frene, frenes, frene, frenemos, frenéis, frenen); -er e -ir usam -a (corra, suba).",
      },
      {
        termo: "Cuando com sentido de futuro",
        faz: "Após cuando, hasta que, mientras e en cuanto com ideia de futuro, o espanhol usa presente do subjuntivo: Cuando termine la lluvia, saldremos (quando terminar a chuva, sairemos).",
        pista: "Não use “cuando terminar” nem “cuando terminará”: o presente do subjuntivo ocupa o lugar do futuro do subjuntivo do português.",
      },
      {
        termo: "Pretérito imperfecto de subjuntivo",
        faz: "Expressa hipótese, dúvida ou desejo improvável em duas formas equivalentes: -ra (frenara, frenaras, frenara, frenáramos, frenarais, frenaran) e -se (frenase, frenases, frenase, frenásemos, frenaseis, frenasen); em -er/-ir: corriera/corriese, subiera/subiese.",
      },
      {
        termo: "Hipótese com si",
        faz: "Para hipótese improvável ou contrária ao presente, combina-se si + imperfecto de subjuntivo com condicional simple: Si tuviera linterna, revisaría el motor. Nunca vai condicional logo após si.",
      },
      {
        termo: "Pretérito perfecto compuesto de subjuntivo",
        faz: "Haber no presente de subjuntivo (haya, hayas, haya, hayamos, hayáis, hayan) + particípio. Mostra fato hipotético que pode já ter ocorrido: Espero que el mecánico haya ajustado el freno.",
      },
      {
        termo: "Pretérito pluscuamperfecto de subjuntivo",
        faz: "Haber no imperfecto de subjuntivo (hubiera/hubiese, hubieras/hubieses, hubiera/hubiese, hubiéramos/hubiésemos, hubierais/hubieseis, hubieran/hubiesen) + particípio. Marca hipótese no passado que não se cumpriu: Si hubiera frenado antes, habría evitado el choque.",
      },
      {
        termo: "Futuro simple e compuesto de subjuntivo",
        faz: "Usam -re (frenare, frenares, frenare, frenáremos, frenareis, frenaren; corriere, subiere) e hubiere + particípio (hubiere frenado). Estão em desuso no dia a dia e aparecem quase só em leis antigas e ditados.",
      },
      {
        parte: "8. Desinências e tradução livre",
        termo: "Desinências nominais e verbais",
        faz: "Desinências são as terminações que mostram flexão. As nominais marcam gênero e número em nomes e adjetivos (vecino, vecina, vecinos, vecinas); as verbais marcam pessoa, número, tempo e modo.",
      },
      {
        termo: "Tradução livre de verbos",
        faz: "Em prova de leitura, o essencial não é nomear o tempo técnico, mas perceber se o fato está no passado, no presente ou no futuro e se é certo ou hipotético.",
      },
      {
        termo: "Tradução dos tempos compostos",
        faz: "Traduza primeiro os dois verbos (habían revisado = haviam revisado; habré cumplido = haverei cumprido) e só simplifique se ficar mais claro. Quem muda o tempo e a pessoa é sempre o auxiliar haber; o particípio segue em -ado/-ido.",
      },
      {
        termo: "Desinências do presente e do imperfecto",
        faz: "Presente indicativo: -ar (-o, -as, -a, -amos, -áis, -an); -er (-o, -es, -e, -emos, -éis, -en); -ir (-o, -es, -e, -imos, -ís, -en). Imperfecto: -ar (-aba, -abas, -aba, -ábamos, -abais, -aban); -er/-ir (-ía, -ías, -ía, -íamos, -íais, -ían).",
      },
      {
        termo: "Desinências do perfecto simple",
        faz: "Em -ar: -é, -aste, -ó, -amos, -asteis, -aron. Em -er e -ir: -í, -iste, -ió, -imos, -isteis, -ieron.",
      },
      {
        termo: "Desinências do futuro e do condicional",
        faz: "Futuro simple: infinitivo + -é, -ás, -á, -emos, -éis, -án (frenaré, frenarás). Condicional simple: infinitivo + -ía, -ías, -ía, -íamos, -íais, -ían (frenaría, frenarías).",
      },
      {
        termo: "Desinências do futuro do subjuntivo",
        faz: "Em -ar: -are, -ares, -are, -áremos, -areis, -aren. Em -er e -ir: -iere, -ieres, -iere, -iéremos, -iereis, -ieren.",
      },
      {
        termo: "Alerta na 3ª pessoa do plural",
        faz: "Finais parecidos trocam o tempo do texto: -aron/-ieron = passado (frenaron = frearam); -arán/-erán/-irán = futuro (frenarán = frearão); -arían/-erían/-irían = condicional (frenarían = freariam); -aren/-ieren = futuro do subjuntivo (frenaren).",
        pista: "Uma vogal ou um acento separa um fato já ocorrido de uma previsão futura.",
      },
      {
        parte: "9. Perífrases verbais",
        termo: "Perífrasis verbales",
        faz: "São locuções com dois ou mais verbos juntos para formar uma única ação (auxiliar + principal, ou dois auxiliares + principal). O verbo principal é sempre o último e fica em infinitivo, gerúndio ou particípio.",
        pista: "Em “el agente tiene que seguir vigilando”, tener e seguir são auxiliares e vigilar é o verbo principal.",
      },
      {
        termo: "Ir a + infinitivo",
        faz: "Expressa futuro próximo ou intenção: La patrulla va a salir en cinco minutos (a viatura vai sair em cinco minutos).",
      },
      {
        termo: "Acabar de + infinitivo",
        faz: "Indica passado muito recente: El tren acaba de partir (o trem acabou de partir).",
        pista: "Na leitura, não significa “encerrar a ação”, mas algo que aconteceu há instantes.",
      },
      {
        termo: "Volver a + infinitivo",
        faz: "Indica repetição (“fazer de novo”), não retorno a um lugar: La agente vuelve a medir la carga (a agente mede a carga de novo).",
      },
      {
        termo: "Dejar de + infinitivo",
        faz: "Marca a interrupção de uma ação ou costume: El motor dejó de vibrar (o motor parou de vibrar).",
      },
      {
        termo: "Obrigação: tener que, haber que e deber",
        faz: "Tener que + infinitivo indica obrigação pessoal (El conductor tiene que parar). Haber que + infinitivo indica obrigação impessoal (Hay que revisar los frenos). Deber + infinitivo indica obrigação; deber de + infinitivo indica suposição.",
      },
      {
        termo: "Continuidade: estar, seguir e llevar + gerúndio",
        faz: "Estar + gerúndio mostra ação em curso (está lloviendo); seguir + gerúndio indica algo que continua (sigue lloviendo). Llevar + gerúndio marca duração desde o passado até agora: Llevo vigilando este tramo dos horas (estou vigiando este trecho há duas horas).",
      },
      {
        parte: "10. Vozes verbais e voz passiva",
        termo: "Voz ativa",
        faz: "Coloca em destaque quem pratica a ação (sujeito agente). Ex.: El mecánico revisa el camión (o mecânico revisa o caminhão).",
      },
      {
        termo: "Voz reflexiva",
        faz: "O sujeito pratica e sofre a ação ao mesmo tempo, com pronome reflexivo (me, te, se, nos, os): Mi hermano se lava las manos antes de conducir.",
      },
      {
        termo: "Voz passiva",
        faz: "Destaca a ação em si ou o resultado, deixando quem agiu em segundo plano ou até fora da frase.",
      },
      {
        termo: "Formação da voz passiva",
        faz: "O objeto direto da ativa vira sujeito paciente; o sujeito da ativa vira agente da passiva com por (podendo ser omitido). O auxiliar (ser ou estar) mantém o tempo e o modo originais, e o principal vai ao particípio concordando em gênero e número.",
      },
      {
        termo: "Passiva de processo × passiva de estado",
        faz: "Com o auxiliar ser, temos voz passiva de processo (ação realizada): Las ruedas son revisadas por el técnico. Com o auxiliar estar, temos voz passiva de estado (resultado pronto): Las ruedas están revisadas.",
        pista: "Ser = processo; estar = estado ou resultado — diferença clássica de prova.",
      },
      {
        termo: "Pasiva refleja (com se)",
        faz: "Muito usada em textos informativos, junta se + verbo na 3ª pessoa concordando com o sujeito paciente: Se revisan los frenos cada mes (os freios são revisados todo mês).",
      },
      {
        parte: "11. Modo imperativo",
        termo: "Função e pessoas do imperativo",
        faz: "Expressa ordem, pedido, conselho ou proibição dirigidos ao ouvinte. Não existe para yo; vale para tú, usted, vosotros, ustedes e admite a 1ª pessoa do plural (nosotros: frenemos).",
      },
      {
        termo: "Imperativo afirmativo de tú",
        faz: "Nos verbos regulares, tem a mesma forma da 3ª pessoa do singular do presente do indicativo: frena (tú), corre (tú), sube (tú).",
      },
      {
        termo: "Imperativo afirmativo de vosotros",
        faz: "Forma-se trocando o -r final do infinitivo por -d: frenar vira frenad, correr vira corred, subir vira subid.",
      },
      {
        termo: "Imperativo de usted, nosotros e ustedes",
        faz: "Usa as formas do presente do subjuntivo no afirmativo e no negativo: frene (usted), frenemos (nosotros), frenen (ustedes). Ex.: Frene aquí y muestre el permiso.",
      },
      {
        termo: "Imperativo negativo",
        faz: "Em todas as pessoas, sem exceção, usa no + presente do subjuntivo: no frenes (tú), no frene (usted), no frenemos (nosotros), no frenéis (vosotros), no frenen (ustedes).",
        pista: "Nunca use a forma afirmativa de tú no negativo: diz-se “no frenes”, nunca “no frena”.",
      },
      {
        termo: "Imperativos irregulares de tú",
        faz: "Oito verbos muito comuns têm forma curta própria no afirmativo de tú: decir (di), hacer (haz), ir (ve), poner (pon), salir (sal), ser (sé), tener (ten) e venir (ven).",
        pista: "No negativo, todos seguem o presente do subjuntivo: no digas, no hagas, no vayas, no pongas, no salgas, no seas, no tengas, no vengas.",
      },
      {
        parte: "12. Pegadinhas",
        termo: "Tener no lugar de haber",
        faz: "Erro direto por influência do português: “haviam revisado” ou “tinham revisado” é habían revisado, nunca “tenían revisado”.",
      },
      {
        termo: "Particípio no plural com haber",
        faz: "Com o auxiliar haber, o particípio nunca flexiona: Los agentes han revisado el equipaje (nunca “han revisados”). Ele só concorda como adjetivo ou na passiva com ser/estar.",
      },
      {
        termo: "Cuando + infinitivo ou futuro",
        faz: "“Quando sair” não vira “cuando salir” nem “cuando saldrás”: com sentido futuro, cuando pede presente do subjuntivo (cuando salgas / cuando salga).",
      },
      {
        termo: "Condicional depois de si",
        faz: "Em frases hipotéticas, não se usa condicional logo após si: o certo é Si hubiera niebla, reduciría la marcha, nunca “Si habría niebla”.",
      },
      {
        termo: "Confundir passado e futuro no plural",
        faz: "Finais -aron/-ieron (frenaron = frearam) são passado; -arán/-erán/-irán (frenarán = frearão) são futuro. Trocar um pelo outro distorce o tempo da frase.",
      },
      {
        termo: "Ler perífrase ao pé da letra",
        faz: "Volver a revisar significa revisar de novo (não voltar a um lugar); acabar de partir significa partir há pouco (não encerrar uma partida).",
      },
      {
        termo: "Misturar tú e usted na ordem",
        faz: "Com tú, o afirmativo vem do indicativo e o negativo do subjuntivo (frena / no frenes); com usted, ambos usam subjuntivo (frene / no frene). Misturar os dois na mesma frase é erro.",
      },
    ],
    cuidado: "Em tempos compostos, o auxiliar é só haber (na 3ª pessoa, sempre ha, nunca hay) com particípio invariável, e nunca tener. Também não confunda o imperativo afirmativo regular de tú (que segue o presente do indicativo, não o subjuntivo) nem use futuro do subjuntivo no lugar de cuando + presente do subjuntivo.",
  },
  questoes: [
    {
      topico: "Subjuntivo",
      subassunto: "Cuando + futuro",
      dificuldade: 5,
      raciocinio: "O “quando chegar” do português não passa para o espanhol.",
      enunciado: "A tradução correta de “Quando chegar ao posto, avise o chefe.” é",
      alternativas: [
        "Cuando llegar al puesto, avisa al jefe.",
        "Cuando llegarás al puesto, avisa al jefe.",
        "Cuando llegues al puesto, avisa al jefe.",
        "Cuando llegas al puesto, avisarás el jefe.",
        "Cuando llegaría al puesto, avisa a lo jefe de la base.",
      ],
      correta: 2,
      explicacao: "Com ideia de futuro, cuando pede presente do subjuntivo: cuando llegues.",
      explicacaoErradas:
        "“llegar” copia o futuro do subjuntivo do português. “llegarás” usa futuro depois de cuando. “llegas” indica hábito, e “el jefe” perde o a de pessoa. “llegaría” usa condicional.",
      pegadinha: "Confundir o infinitivo com o futuro do subjuntivo.",
      conhecimento: "O mesmo vale para mientras e hasta que: hasta que llegues.",
    },
    {
      topico: "Tempos compostos",
      subassunto: "Haber e tener",
      dificuldade: 4,
      raciocinio: "O “tinham” dos tempos compostos vira haber.",
      enunciado: "A tradução correta de “Os agentes tinham visto o caminhão.” é",
      alternativas: [
        "Los agentes tenían visto el camión.",
        "Los agentes habían visto el camión.",
        "Los agentes habían vistos el camión.",
        "Los agentes tenían vistos al camión.",
        "Los agentes han tenido visto el camión.",
      ],
      correta: 1,
      explicacao: "Haber é o auxiliar. O particípio não varia: había, habían visto.",
      explicacaoErradas:
        "“tenían visto” copia o auxiliar do português. “vistos” faz o particípio concordar. “han tenido visto” soma dois auxiliares.",
      pegadinha: "Levar o ter para o espanhol.",
      conhecimento: "Nada separa haber do particípio: ha llegado ya.",
    },
    {
      topico: "Particípios",
      subassunto: "Formas irregulares",
      dificuldade: 4,
      raciocinio: "Três verbos, três formas próprias.",
      enunciado: "Quanto aos particípios, está correta a frase",
      alternativas: [
        "He escribido el informe, he ponido la fecha y he vuelto.",
        "He escrito el informe, he ponido la fecha y he volvido.",
        "He escribido el informe, he puesto la fecha y he volvido.",
        "He escrito el informe, he puesto la fecha y he volvido.",
        "He escrito el informe, he puesto la fecha y he vuelto.",
      ],
      correta: 4,
      explicacao: "Escribir, poner e volver têm particípios irregulares: escrito, puesto, vuelto.",
      explicacaoErradas:
        "“escribido”, “ponido” e “volvido” aplicam a regra dos verbos regulares a verbos que fogem dela.",
      pegadinha: "Olhar só para a primeira forma.",
      conhecimento: "Hacer vira hecho, e decir vira dicho.",
    },
    {
      topico: "Subjuntivo",
      subassunto: "Si + imperfecto",
      dificuldade: 5,
      raciocinio: "Depois de si, nada de condicional.",
      enunciado: "A tradução correta de “Se eu tivesse tempo, revisaria o caminhão.” é",
      alternativas: [
        "Si tuviera tiempo, revisaría el camión.",
        "Si tendría tiempo, revisaría el camión.",
        "Si tenía tiempo, revisaré el camión.",
        "Si tengo tiempo, revisaría el camión.",
        "Si tendría tiempo, revisaré el camión de la empresa.",
      ],
      correta: 0,
      explicacao: "A hipótese usa si + imperfecto de subjuntivo. A consequência usa condicional.",
      explicacaoErradas:
        "“Si tendría” põe condicional depois de si. “tenía” e “revisaré” não formam hipótese. “Si tengo” mistura condição real com condicional.",
      pegadinha: "Usar condicional nas duas partes.",
      conhecimento: "Hubiera e tuviera seguem a mesma forma.",
    },
    {
      topico: "Perífrases",
      subassunto: "Acabar de e volver a",
      dificuldade: 5,
      raciocinio: "Nenhum dos dois verbos está no sentido comum.",
      enunciado: "Em “El camión acaba de salir y el agente vuelve a revisar la lista.”, entende-se que",
      alternativas: [
        "o caminhão terminou a saída, e o agente retornou com a lista",
        "o caminhão vai sair, e o agente volta ao posto para revisar a lista",
        "o caminhão não saiu, e o agente parou de revisar a lista",
        "o caminhão saiu há pouco, e o agente revisa a lista de novo",
        "o caminhão saiu há muito tempo, e o agente revisa a lista pela primeira vez",
      ],
      correta: 3,
      explicacao: "Acabar de + infinitivo é passado recente. Volver a + infinitivo é repetição.",
      explicacaoErradas:
        "“terminou a saída” e “retornou” leem os verbos ao pé da letra. “vai sair” seria ir a. “parou de revisar” seria dejar de. “há muito tempo” contraria acaba de.",
      pegadinha: "Ler volver como voltar a um lugar.",
      conhecimento: "Seguir + gerúndio mostra continuação: sigue lloviendo.",
    },
    {
      topico: "Imperativo",
      subassunto: "Usted",
      dificuldade: 4,
      raciocinio: "Com usted, a forma é a do subjuntivo.",
      enunciado: "Em ordem a motorista tratado por “usted”, segue a norma a frase",
      alternativas: [
        "Para el coche y no bajas.",
        "Pare el coche y no bajes.",
        "Para el coche y no baje de él.",
        "Parás el coche y no baja de él, señor.",
        "Pare el coche y no baje.",
      ],
      correta: 4,
      explicacao: "Para usted, afirmativo e negativo usam a forma do subjuntivo: pare, no baje.",
      explicacaoErradas:
        "“Para” é a forma de tú. “no bajes” e “no bajas” pertencem a tú ou ao indicativo. “Parás” e “baja” não formam ordem para usted.",
      pegadinha: "Misturar tú e usted na mesma frase.",
      conhecimento: "Com tú, fica para el coche, e no negativo, no pares.",
    },
    {
      topico: "Pretéritos",
      subassunto: "Perfecto e indefinido",
      dificuldade: 5,
      raciocinio: "Hoy ainda não acabou. Ayer, sim.",
      enunciado: "No uso da Espanha, complete: “Hoy ___ dos multas, pero ayer ___ cinco.”",
      alternativas: ["he puesto, puse", "puse, he puesto", "pongo, he puesto", "he puesto, he puesto", "puesto, he puse"],
      correta: 0,
      explicacao: "Hoy liga o fato ao presente e pede o perfecto. Ayer é tempo acabado e pede o indefinido.",
      explicacaoErradas:
        "“puse, he puesto” inverte os tempos. “pongo” está no presente. “he puesto, he puesto” ignora ayer. “puesto, he puse” quebra as formas.",
      pegadinha: "Usar o composto com ayer.",
      conhecimento: "Na América, hoy puse também é comum.",
    },
    {
      topico: "Verbos irregulares",
      subassunto: "Conducir",
      dificuldade: 4,
      raciocinio: "Verbos em -ducir têm passado com j.",
      enunciado: "Complete com o pretérito indefinido: “Ayer yo ___ la patrulla.”",
      alternativas: ["conducí", "condují", "conducé", "conduje", "conduzí"],
      correta: 3,
      explicacao: "Conducir é irregular no indefinido: conduje, condujiste, condujo.",
      explicacaoErradas:
        "“conducí” regulariza o verbo. “condují” soma o j com o final regular. “conducé” e “conduzí” não existem.",
      pegadinha: "Regularizar o verbo.",
      conhecimento: "Traducir segue o mesmo modelo: traduje.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-16",
  resumo: {
    ideia:
      "Em prova de leitura, não basta entender palavras soltas: é preciso conferir exatamente o que o texto afirma, sugere ou nega. Esta aula reúne os recursos para checar afirmações, ligar ideias por pronomes e conectores e fugir de trocas sutis de sentido. São 8 blocos: Leitura fiel ao texto; Certeza, dúvida e versões; Quantidade, comparação e exceção; Causa, tempo e concessão; Conectores adversativos e substituição; Pronomes demonstrativos e coesão; Precisão vocabular e sentido figurado; Pegadinhas.",
    itens: [
      {
        parte: "1. Leitura fiel ao texto",
        termo: "Só vale o texto da prova",
        faz: "A resposta deve sair apenas do que está escrito na prova, sem somar conhecimento de fora. Mesmo quando o texto foi recortado de uma matéria maior, só conta o trecho apresentado.",
      },
      {
        termo: "Afirmação categórica",
        faz: "Verbos no modo indicativo afirmam um fato como certeza: La lluvia causó retrasos. Se o texto não garante o fato com firmeza, uma afirmação categórica fica errada.",
        pista: "Confira se o verbo da questão afirma mais do que o texto realmente provou.",
      },
      {
        termo: "Paráfrase fiel",
        faz: "A questão costuma dizer a mesma ideia com outras palavras. Se o sentido final continua igual ao do texto, a afirmação está correta.",
      },
      {
        termo: "Contradição direta",
        faz: "Ocorre quando a frase inverte ou nega o que o texto informa. Se o texto diz que el motor falló varias veces, afirmar que funcionó sin problemas contradiz o sentido.",
      },
      {
        termo: "Inferência válida",
        faz: "Inferir é tirar uma conclusão que decorre de forma segura do texto, sem inventar dados. Se o texto diz que a patrulha fechou todas as saídas do túnel, conclui-se que ninguém passou por ali.",
      },
      {
        termo: "Extrapolação",
        faz: "Extrapolação é ir além do que o texto autoriza, acrescentando causas, culpados ou detalhes não ditos. Na leitura de prova, completar lacunas por conta própria gera erro.",
      },
      {
        termo: "Cadeia de ideias",
        faz: "Nem sempre a resposta está numa frase só: às vezes é preciso juntar duas frases vizinhas. Uma frase mostra o problema, e a seguinte indica o alcance desse problema.",
      },
      {
        parte: "2. Certeza, dúvida e versões",
        termo: "Palavras de certeza",
        faz: "Siempre (sempre), nunca, todos, ninguno (nenhum) e solo (apenas) fecham o sentido sem deixar margem. Qualquer exceção no texto já derruba uma frase com esses termos.",
        pista: "Pela norma atual do espanhol, solo escreve-se sem acento.",
      },
      {
        termo: "Palavras de dúvida",
        faz: "Quizá ou quizás (talvez), tal vez (talvez), posiblemente (possivelmente) e parece (parece) mostram hipótese ou impressão. Elas não confirmam que o fato ocorreu ou vai ocorrer.",
      },
      {
        termo: "Condicional como hipótese",
        faz: "Verbos no condicional (terminados em -ría), como podría, sería e habría, indicam possibilidade ou previsão incerta. Em La lluvia podría retrasar la salida, o atraso é possível, não certo.",
      },
      {
        termo: "Fonte com según",
        faz: "Según significa “segundo” ou “conforme” e atribui a informação a alguém ou a um relatório. Em Según el agente, la vía está libre, o texto relata a fala do agente sem garanti-la por conta própria.",
      },
      {
        termo: "Discurso de terceiros",
        faz: "Verbos como afirmó que, dijo que e señalaron que apresentam a opinião ou relato de terceiros. Dizer que alguém afirmou algo não significa que o fato foi provado.",
      },
      {
        termo: "Versões em disputa",
        faz: "Quando uma parte afirma e outra nega (negó, rechazó), o texto registra apenas o conflito de versões. A única conclusão segura é que há desacordo sobre o fato.",
        pista: "Ex.: El conductor afirmó que frenó; el testigo lo negó.",
      },
      {
        termo: "Não tomar partido",
        faz: "Se o texto deixa uma causa em estudo ou apenas registra opiniões divergentes sem bater o martelo, a resposta certa mantém a cautela. Evite escolher um lado quando o texto não escolheu.",
      },
      {
        parte: "3. Quantidade, comparação e exceção",
        termo: "La mayoría e gran parte",
        faz: "La mayoría (a maioria) e gran parte (grande parte) indicam mais da metade ou parcela grande, mas nunca o total. Sempre resta uma parte fora do grupo citado.",
        pista: "Se la mayoría llegó temprano, conclui-se que alguns chegaram tarde.",
      },
      {
        termo: "Quantificadores parciais",
        faz: "Algunos (alguns), varios (vários), pocos (poucos) e cualquier (qualquer) definem o alcance da frase. Trocar algunos por todos amplia o sentido e distorce o texto.",
      },
      {
        termo: "Casi (quase)",
        faz: "Casi indica aproximação sem chegar ao limite: casi el doble fica um pouco abaixo do dobro, não igual nem acima. Também não equivale a “mais de”.",
      },
      {
        termo: "Comparativos de escala",
        faz: "Más ... que (mais... que), menos ... que (menos... que), tan ... como (tão... como) e el doble que (o dobro de) medem proporção. Se uma rodovia tem quase o dobro de fluxo de outra, os volumes não são equivalentes.",
      },
      {
        termo: "Aumento × total",
        faz: "A preposição en com medida costuma marcar a diferença somada, não o total. Em El desvío alargó el trayecto en veinte minutos, a viagem cresceu vinte minutos, e não durou vinte ao todo.",
      },
      {
        termo: "Exceção com salvo",
        faz: "Salvo, excepto e menos significam “exceto” e tiram um item da regra geral. Em Todos pasaron la revisión, salvo el último vehículo, só o último não passou.",
      },
      {
        termo: "Negação somada com tampoco",
        faz: "Tampoco significa “também não” e soma uma segunda negação ao que foi dito antes. Em No vino el mecánico; tampoco llegó la grúa, nenhum dos dois apareceu.",
      },
      {
        parte: "4. Causa, tempo e concessão",
        termo: "Sequência temporal com tras",
        faz: "Tras significa “depois de” (ou “atrás de”) e marca apenas a ordem no tempo. Em Tras la reunión, bajó la tensión, um fato veio após o outro, sem provar que o primeiro causou o segundo.",
      },
      {
        termo: "Marcadores de causa",
        faz: "Debido a (devido a), porque, ya que (já que) e puesto que (visto que) ligam o efeito ao seu motivo real. Em El cierre ocurrió debido a la nieve, a neve é de fato a causa.",
      },
      {
        termo: "Causa falsa e foco errado",
        faz: "Um texto pode citar um fator comentado apenas para descartá-lo como explicação equivocada. Fique atento para não marcar como motivo principal aquilo que o autor rejeitou.",
      },
      {
        termo: "Concessão com pese a",
        faz: "Pese a e a pesar de significam “apesar de” e introduzem um obstáculo que não impediu o resultado. Em Pese a la lluvia, el agente siguió patrullando, a chuva não parou o trabalho.",
      },
      {
        termo: "Concessão com aunque",
        faz: "Aunque significa “embora” ou “ainda que” e opõe duas ideias reais ou hipotéticas. Em Aunque el clima es frío, el equipo trabaja bien, o frio não impede o bom funcionamento.",
      },
      {
        termo: "Progressão com a medida que",
        faz: "A medida que significa “à medida que” e mostra dois fatos avançando juntos no tempo. Em La fila crece a medida que llega la noche, um evento acompanha o outro.",
      },
      {
        termo: "Contraste com a diferencia de",
        faz: "A diferencia de significa “diferentemente de” ou “ao contrário de” e opõe um elemento aos demais. Em A diferencia de otros puestos, este abre toda la noche, marca-se uma exceção clara.",
      },
      {
        parte: "5. Conectores adversativos e substituição",
        termo: "Ideia adversativa",
        faz: "Conectores adversativos introduzem oposição, ressalva ou quebra de expectativa entre o que foi dito e o que vem a seguir. Eles viram o rumo da frase e mudam o peso da informação.",
      },
      {
        termo: "Sin embargo e no obstante",
        faz: "São locuções adversativas que significam “no entanto”, “entretanto”, “porém” (ou “sem embargo”). Na maioria dos textos, funcionam como sinônimas e podem trocar de lugar sem mudar o sentido.",
        pista: "Ex.: La señal era clara; sin embargo, el conductor siguió. / ...; no obstante, el conductor siguió.",
      },
      {
        termo: "Pontuação e posição",
        faz: "Sin embargo e no obstante costumam ficar isolados por vírgulas e têm mobilidade: podem abrir a frase, entrar no meio ou fechar a oração. Ex.: El técnico, no obstante, pidió calma.",
      },
      {
        termo: "Pero e mas",
        faz: "Pero é o “mas” mais comum e aparece só no início da segunda oração, sem mobilidade. Mas, sem acento, tem o mesmo valor de pero em textos formais; já más, com acento, significa “mais”.",
      },
      {
        termo: "Sino (mas sim)",
        faz: "Sino vem depois de uma negação para corrigir a ideia negada e colocar outra no lugar. Em No fue un problema técnico, sino una falta de aviso, corrige-se a causa.",
      },
      {
        termo: "Outros conectores de contraste",
        faz: "En cambio (por outro lado), ahora bien (ora bem / porém) e con todo (contudo) também marcam contraste ou ressalva. Reconhecê-los evita confundir oposição com adição.",
      },
      {
        termo: "Teste da substituição",
        faz: "Quando a questão pergunta se é possível reemplazar (substituir) um conector por outro sin alterar el significado, cheque duas coisas: se o valor lógico é igual e se o novo conector cabe naquela posição.",
      },
      {
        parte: "6. Pronomes demonstrativos e coesão",
        termo: "Coesão referencial",
        faz: "Pronomes mantêm o texto ligado ao retomar algo já dito antes (anáfora) ou apontar para o que vem logo depois (catáfora). Saber a que eles se referem evita trocar o sujeito ou a ideia da frase.",
      },
      {
        termo: "Série este (perto de quem fala)",
        faz: "Este, esta, estos, estas e o neutro esto apontam para o que está perto de quem fala. No texto, costumam retomar o item mais próximo ou anunciar o que vai ser explicado.",
      },
      {
        termo: "Série ese (distância média)",
        faz: "Ese, esa, esos, esas e o neutro eso indicam algo que não está tão perto nem tão longe de quem fala. No texto, retomam algo que acabou de ser mencionado ou apontam para o que vem a seguir.",
      },
      {
        termo: "Série aquel (longe de ambos)",
        faz: "Aquel, aquella, aquellos, aquellas e o neutro aquello apontam para o que está distante no espaço ou no tempo. Em um par com este, aquel retoma o primeiro termo citado e este retoma o último.",
      },
      {
        termo: "Neutros esto, eso e aquello",
        faz: "Os demonstrativos neutros não têm feminino nem plural e nunca acompanham um substantivo. Eles sempre retomam uma ideia, decisão, frase ou situação inteira.",
        pista: "Ex.: El equipo decidió cerrar el puente. Eso evitó nuevos incidentes.",
      },
      {
        termo: "Como achar o referente de eso",
        faz: "Volte à frase anterior e pergunte “o que significa isso?”. Em geral, eso resume uma ação ou escolha completa descrita antes, e não uma palavra isolada.",
      },
      {
        termo: "Pronome neutro lo",
        faz: "Antes do verbo, o pronome lo também pode retomar uma afirmação inteira já dita. Em La médica advirtió el riesgo, pero el paciente lo ignoró, o lo equivale a “isso”.",
      },
      {
        termo: "Acentuação atual dos demonstrativos",
        faz: "Pela norma atual do espanhol (Ortografía de 2010), este, ese, aquel e suas flexões escrevem-se sem acento, mesmo quando substituem o substantivo. Já os neutros esto, eso e aquello nunca levam acento.",
      },
      {
        parte: "7. Precisão vocabular e sentido figurado",
        termo: "Suministro × distribución",
        faz: "Palavras técnicas parecidas não são sinônimas: suministro (de suministrar) é o fornecimento ou provisão de algo necessário; distribución é a repartição de um produto até os locais de venda. Trocar uma pela outra muda o fato descrito.",
      },
      {
        termo: "Sentido figurado e metáfora",
        faz: "Expressões figuradas como efecto en cadena (repercussão em série), poner freno (conter) ou dar luz verde (autorizar) não se leem ao pé da letra. Busque sempre o efeito prático que elas expressam no texto.",
      },
      {
        termo: "Verbos frequentes em leitura",
        faz: "Plantear é levantar ou propor uma questão; aislar é isolar; diseñar é projetar; manejar é lidar com, operar ou dirigir; involucrar é envolver (e não causar).",
      },
      {
        termo: "Termos de operação e estado",
        faz: "Fuera de servicio significa “fora de serviço”; en línea equivale a “em operação” ou “ativo”; rendimiento é desempenho; acondicionado significa preparado ou adaptado para certa condição.",
      },
      {
        termo: "Termos de falta e frequência",
        faz: "Ausencia é falta; escasez é escassez; inusual é incomum; comúnmente é comumente; cercano é próximo. Em textos técnicos, eles medem a gravidade do cenário.",
      },
      {
        termo: "Verbos de comando de prova",
        faz: "Aludir a significa referir-se a; reemplazar é substituir; repercutir é refletir-se ou gerar efeito; inferir é concluir com base no texto. Entender o comando evita errar mesmo sabendo o texto.",
      },
      {
        termo: "Aún (ainda) × aun (até mesmo)",
        faz: "Aún, com acento, significa “ainda”: El sistema aún funciona / una cifra aún mayor. Aun, sem acento, significa “até mesmo” ou “inclusive”: Aun sin luz, la guardia siguió.",
      },
      {
        termo: "Falsos amigos em leitura",
        faz: "Largo significa comprido, por isso alargar é tornar mais longo em tamanho ou duração (aumentar a largura é ensanchar). Já salvo, como preposição, significa “exceto”, e não “salvou”.",
      },
      {
        parte: "8. Pegadinhas",
        termo: "Trocar possibilidade por certeza",
        faz: "Ler podría, quizá, tal vez ou parece como fato confirmado é o erro mais frequente em leitura. Hipótese no texto nunca vira certeza na resposta.",
      },
      {
        termo: "Confundir suministro com distribución",
        faz: "Se o texto fala apenas em falha no fornecimento de água ou luz, não dá para afirmar que o problema foi na etapa de entrega comercial. Respeite o termo exato usado no texto.",
      },
      {
        termo: "Ler tras como causa",
        faz: "Tras indica sequência no tempo (“depois de”), não motivo. Um evento vir depois de outro não prova que o primeiro provocou o segundo.",
      },
      {
        termo: "Ler alargar e salvo como em português",
        faz: "Alargar o prazo ou o trajeto significa torná-lo mais longo, não aumentar a largura de uma estrada. Salvo abre exceção (“exceto”), e não tem relação com o verbo salvar.",
      },
      {
        termo: "Ler la mayoría como todos",
        faz: "Maioria nunca é totalidade: se a maioria dos motoristas parou na fiscalização, existe uma parte que não parou. Generalizar para “todos” invalida a afirmação.",
      },
      {
        termo: "Trocar involucrar por causar",
        faz: "Dizer que um motorista está involucrado em um incidente significa apenas que ele participou do episódio. O verbo não aponta quem teve culpa nem quem causou o ocorrido.",
      },
      {
        termo: "Trazer fatos de fora do texto",
        faz: "Mesmo que um dado seja verdadeiro na vida real ou exista na versão original da reportagem, ele não vale se não estiver no trecho da prova. Julgue só o que o texto sustenta.",
      },
    ],
    cuidado: "O erro mais perigoso da leitura é ir além do texto, transformando possibilidade, opinião ou sequência no tempo em certeza garantida. Sempre volte ao texto e ache a frase exata que sustenta a afirmação.",
  },
  questoes: [
    {
      topico: "Leitura",
      subassunto: "Possibilidade e certeza",
      dificuldade: 4,
      raciocinio: "Podría não é volverá.",
      enunciado:
        "Texto: “Según el servicio meteorológico, la niebla podría volver esta semana, aunque no hay previsión firme.” Conclui-se que",
      alternativas: [
        "a neblina volta nesta semana, segundo a previsão firme do serviço",
        "a volta da neblina é possível, mas não é certa",
        "a neblina não volta nesta semana, pois falta previsão firme",
        "o serviço meteorológico afasta qualquer risco de neblina",
        "a previsão firme indica que a neblina volta em poucos dias",
      ],
      correta: 1,
      explicacao: "Podría indica possibilidade, e aunque no hay previsión firme confirma a falta de certeza.",
      explicacaoErradas:
        "“volta nesta semana” transforma hipótese em fato. “não volta” também afirma demais. “afasta qualquer risco” contraria podría. “previsão firme indica” contraria o texto.",
      pegadinha: "Trocar possibilidade por certeza.",
      conhecimento: "Niebla é neblina.",
    },
    {
      topico: "Leitura",
      subassunto: "Versões em disputa",
      dificuldade: 5,
      raciocinio: "Afirmar não é provar.",
      enunciado:
        "Texto: “Una empresa de transporte afirmó que los avisos llegaron tarde. El gobierno lo negó.” Com base no texto, é seguro afirmar que",
      alternativas: [
        "os avisos chegaram tarde, como provou a empresa de transporte",
        "o governo admitiu o atraso e pediu desculpas à empresa",
        "os avisos nunca chegaram, segundo as duas partes da disputa",
        "a empresa mentiu, pois o governo apresentou provas do horário",
        "há versões opostas sobre a hora dos avisos",
      ],
      correta: 4,
      explicacao: "O texto traz duas versões e não diz qual é a verdadeira. Só a existência da disputa é certa.",
      explicacaoErradas:
        "“como provou” e “apresentou provas” inventam provas. “admitiu o atraso” contraria negó. “nunca chegaram” contraria as duas versões.",
      pegadinha: "Tomar partido quando o texto não toma.",
      conhecimento: "Em lo negó, o lo retoma a afirmação inteira.",
    },
    {
      topico: "Leitura",
      subassunto: "La mayoría",
      dificuldade: 4,
      raciocinio: "Maioria deixa uma parte de fora.",
      enunciado:
        "Texto: “La mayoría de los accidentes del tramo ocurre de noche, y gran parte de ellos involucra a camiones.” Conclui-se que",
      alternativas: [
        "todos os acidentes do trecho ocorrem à noite, com caminhões",
        "a maior parte dos acidentes ocorre de dia, com motocicletas",
        "os caminhões causam os acidentes noturnos do trecho",
        "há acidentes no trecho fora do período noturno",
        "a maioria dos caminhões do trecho sofre acidentes durante a noite",
      ],
      correta: 3,
      explicacao: "Se a maioria ocorre à noite, uma parte ocorre em outro horário.",
      explicacaoErradas:
        "“todos os acidentes” troca maioria por totalidade. “de dia” inverte o texto. “causam” troca envolver por causar. “a maioria dos caminhões” muda de quem se fala.",
      pegadinha: "Ler involucra como causa.",
      conhecimento: "Involucrar é envolver.",
    },
    {
      topico: "Leitura",
      subassunto: "Sequência e causa",
      dificuldade: 5,
      raciocinio: "Depois não é por causa de.",
      enunciado:
        "Texto: “Tras la instalación de radares, los choques bajaron un 20 %. Los técnicos aún estudian si hubo otra causa.” Segundo o texto,",
      alternativas: [
        "a queda veio depois dos radares, e a causa segue em estudo",
        "os radares provocaram a queda dos choques, como concluíram os técnicos",
        "os técnicos descartaram qualquer ligação entre radares e choques",
        "os choques subiram 20% depois que os radares foram instalados",
        "os radares foram instalados depois da queda de 20% nos choques",
      ],
      correta: 0,
      explicacao: "Tras marca a ordem dos fatos. Aún estudian mostra que a causa não está definida.",
      explicacaoErradas:
        "“provocaram” e “concluíram” afirmam o que segue em estudo. “descartaram” contraria o texto. “subiram” erra bajaron. “depois da queda” inverte a ordem.",
      pegadinha: "Ler tras como “por causa de”.",
      conhecimento: "Tras significa depois de, ou atrás de.",
    },
    {
      topico: "Vocabulário",
      subassunto: "Alargar e casi",
      dificuldade: 5,
      raciocinio: "Largo é comprido.",
      enunciado:
        "Texto: “Los camiones pesados fueron desviados por la ruta del valle, lo que alargó el viaje en casi una hora.” Entende-se que",
      alternativas: [
        "a rodovia do vale foi alargada para receber os caminhões pesados",
        "a viagem ficou quase uma hora mais longa",
        "a viagem pelo vale ficou uma hora mais curta para os caminhões",
        "os caminhões leves foram proibidos de usar a rodovia do vale",
        "a viagem durou quase uma hora ao todo",
      ],
      correta: 1,
      explicacao: "Alargar é tornar mais longo, e en casi una hora indica o aumento, e não o total.",
      explicacaoErradas:
        "“alargada” lê o verbo como aumentar a largura. “mais curta” inverte o sentido. “caminhões leves” não aparecem. “ao todo” troca o aumento pelo total.",
      pegadinha: "Ler alargar como no português.",
      conhecimento: "Ensanchar é o verbo de aumentar a largura.",
    },
    {
      topico: "Vocabulário",
      subassunto: "Salvo",
      dificuldade: 4,
      raciocinio: "Salvo abre uma exceção.",
      enunciado: "Texto: “No hubo heridos. Tampoco se registraron daños en la vía, salvo en la barrera lateral.” Segundo o texto,",
      alternativas: [
        "a barreira lateral salvou os feridos do acidente na via",
        "houve feridos na via, mas nenhum dano na barreira lateral",
        "nada foi danificado, nem mesmo a barreira lateral da via",
        "não houve feridos, e só a barreira lateral sofreu dano",
        "os feridos foram registrados apenas junto à barreira lateral",
      ],
      correta: 3,
      explicacao: "Salvo significa exceto. Ninguém se feriu, e a barreira é a única exceção quanto ao dano.",
      explicacaoErradas:
        "“salvou” lê salvo como verbo. “houve feridos” contraria o texto. “nem mesmo” apaga a exceção. “registrados” inventa feridos.",
      pegadinha: "Ler salvo como salvar.",
      conhecimento: "Excepto e menos têm o mesmo valor.",
    },
  ],
};

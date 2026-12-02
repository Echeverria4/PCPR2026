import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-09",
  resumo: {
    ideia:
      "A CF é rígida: mudar o texto exige um processo mais difícil que o das leis. Hoje, o único caminho formal é a emenda, que obedece aos limites do art. 60. São 11 blocos: reforma e mutação, revisão, iniciativa, votação, promulgação, limites materiais, limites formais, limites circunstanciais e temporais, controle judicial, mutação constitucional e Constituições estaduais.",
    itens: [
      {
        parte: "1. Reforma da Constituição: visão geral",
        termo: "Reforma constitucional",
        faz: "A sociedade muda, e a Constituição precisa acompanhar. Por isso o Poder Constituinte Originário previu dois procedimentos formais de mudança: emenda constitucional e revisão constitucional. Ambos são manifestação do Poder Constituinte Derivado. Para a doutrina majoritária, reforma constitucional é o gênero, e emenda e revisão são as espécies.",
        pista: "Além disso, existe um processo informal de mudança: a mutação constitucional, obra do Poder Constituinte Difuso. Na mutação, o texto não muda; muda a interpretação.",
      },
      {
        termo: "Constituição rígida",
        faz: "Hoje, a única forma de mudar formalmente a CF é a emenda constitucional: a PEC é discutida e votada em cada Casa do Congresso, em dois turnos, e aprovada se obtiver, nos dois, 3/5 dos votos dos membros. Como esse processo é mais difícil que o das leis, a CF é classificada como rígida.",
        pista: "Emendas podem ser feitas a qualquer tempo, bastando respeitar os limites do art. 60. A votação é bicameral (cada Casa vota separadamente), por isso a emenda é promulgada pelas Mesas da Câmara e do Senado.",
      },
      {
        parte: "2. Revisão constitucional",
        termo: "Revisão",
        faz: "Art. 3º do ADCT: uma única vez, após 5 anos, por maioria absoluta, em sessão unicameral. Já foi feita. Texto: a revisão constitucional será realizada após cinco anos, contados da promulgação da Constituição, pelo voto da maioria absoluta dos membros do Congresso Nacional, em sessão unicameral.",
        pista: "Foi feita em 1993/1994 e gerou seis emendas constitucionais de revisão. O prazo já passou e ela foi prevista para ser única: hoje, só a emenda (art. 60) muda formalmente a CF. O prazo de 5 anos estava expresso na CF.",
      },
      {
        termo: "Por que houve revisão",
        faz: "Em 1993 também haveria o plebiscito para escolher a forma de governo (monarquia ou república) e o sistema de governo (presidencialismo ou parlamentarismo). A revisão permitiria adaptar amplamente o texto se o povo escolhesse monarquia ou parlamentarismo.",
        pista: "Por isso a revisão não foi prevista para os Estados-membros. A ela se aplicaram os mesmos limites materiais e circunstanciais da emenda.",
      },
      {
        termo: "Revisão × emenda",
        faz: "Revisão: turno único, maioria absoluta dos membros do Congresso, sessão unicameral (Câmara e Senado discutem e votam juntos, como se fossem uma só Casa) e promulgação pela Mesa do Congresso Nacional. Emenda: dois turnos em cada Casa, 3/5 dos membros de cada Casa, sessão bicameral (cada Casa separada) e promulgação pelas Mesas da Câmara e do Senado.",
        pista: "As formalidades da revisão eram mais simples que as da emenda.",
      },
      {
        parte: "3. Iniciativa da emenda",
        termo: "Quem propõe",
        faz: "1/3 da Câmara ou do Senado, o Presidente, ou mais da metade das Assembleias Legislativas, cada uma pela maioria relativa. Art. 60, I a III: um terço, no mínimo, dos membros da Câmara dos Deputados ou do Senado Federal; o Presidente da República; mais da metade das Assembleias Legislativas das unidades da Federação, manifestando-se, cada uma delas, pela maioria relativa de seus membros.",
        pista: "Não há iniciativa popular nem participação dos Municípios. A iniciativa é o ato que dá início ao processo: a apresentação da PEC (proposta de emenda constitucional) ao Congresso.",
      },
      {
        termo: "Iniciativa: detalhes",
        faz: "O rol do art. 60 é bem menor que o dos projetos de lei (art. 61): um deputado ou senador sozinho pode apresentar projeto de lei, mas não PEC. Para a doutrina majoritária, o cidadão não pode propor emenda à CF (há opiniões em contrário). Não existe iniciativa privativa por matéria: qualquer legitimado propõe PEC sobre qualquer assunto não vedado.",
        pista: "Estados e DF participam duas vezes: propondo, pelas Assembleias Legislativas, e votando, pelo Senado, que os representa. Os Municípios não propõem nem votam, porque não têm representantes no Congresso.",
      },
      {
        termo: "Sem Casa iniciadora nem revisora",
        faz: "A PEC pode começar tanto na Câmara quanto no Senado: não existe Casa iniciadora obrigatória. A segunda Casa não atua como “revisora”: ela aprecia o texto como novo e pode alterá-lo livremente.",
      },
      {
        parte: "4. Votação e mudanças no texto",
        termo: "Votação",
        faz: "Dois turnos em cada Casa, com 3/5 dos votos dos membros. Pode começar em qualquer das Casas. Art. 60, § 2º: a proposta será discutida e votada em cada Casa do Congresso Nacional, em dois turnos, considerando-se aprovada se obtiver, em ambos, três quintos dos votos dos respectivos membros.",
        pista: "A emenda só é aprovada quando as duas Casas concordam com o mesmo texto. São 3/5 dos membros (e não dos presentes).",
      },
      {
        termo: "Emendas parlamentares à PEC",
        faz: "Emendas parlamentares são propostas acessórias que alteram um projeto ou uma PEC. Se a Câmara aprova a PEC e o Senado a emenda, ela volta à Câmara para nova votação em dois turnos; se a Câmara emendar de novo, volta ao Senado (“pingue-pongue”), até que todo o texto tenha 3/5 nas duas Casas, em dois turnos.",
        pista: "A outra Casa revê todo o texto da PEC, e não só as emendas aprovadas.",
      },
      {
        termo: "Mudança na outra Casa",
        faz: "Só volta à Casa anterior se houver alteração substancial. A parte em consenso pode ser promulgada: é a PEC paralela. Meras mudanças de redação, que não alterem o sentido normativo, não exigem retorno, e a PEC pode ser promulgada.",
        pista: "PEC paralela: ex.: a Câmara aprova PEC com 5 artigos e o Senado retira 2. O Senado divide a PEC: a parte com consenso das duas Casas é promulgada, e a parte sem consenso volta à Câmara. O STF aceita: expressão retirada pelo Senado não precisa voltar à Câmara se o texto restante, aprovado pelas duas Casas, não perdeu sentido normativo.",
      },
      {
        parte: "5. Promulgação",
        termo: "Promulgação",
        faz: "Pelas Mesas da Câmara e do Senado, com número de ordem. Não há sanção nem veto. Art. 60, § 3º: a emenda à Constituição será promulgada pelas Mesas da Câmara dos Deputados e do Senado Federal, com o respectivo número de ordem.",
        pista: "Sanção é a concordância do Presidente com o projeto de lei; veto é a discordância. A PEC aprovada vai direto à promulgação, feita pelo Legislativo: o Presidente pode propor PEC, mas não a sanciona, não a veta e não a promulga.",
      },
      {
        termo: "Numeração própria",
        faz: "As emendas têm numeração própria, separada da numeração das leis: EC nº 1, EC nº 2, EC nº 3, e assim por diante.",
      },
      {
        parte: "6. Limitações materiais (cláusulas pétreas)",
        termo: "Cláusulas pétreas",
        faz: "Forma federativa, voto direto, secreto, universal e periódico, separação dos Poderes, direitos e garantias individuais. Art. 60, § 4º: não será objeto de deliberação a proposta de emenda tendente a abolir: I) a forma federativa de Estado; II) o voto direto, secreto, universal e periódico; III) a separação dos Poderes; IV) os direitos e garantias individuais.",
        pista: "Só é barrada a proposta tendente a abolir. Mudar sem atingir o núcleo pode. Limitações materiais restringem o conteúdo da emenda: são o núcleo essencial que o Poder Constituinte Originário protegeu. Podem ser explícitas (as do § 4º) ou implícitas.",
      },
      {
        termo: "“Tendente a abolir”",
        faz: "As matérias pétreas podem ser alteradas por emenda, desde que não sejam esvaziadas. Ex.: emenda que torna o voto facultativo é válida, porque o voto obrigatório não é cláusula pétrea. Emenda que amplia direitos e garantias individuais também é válida.",
        pista: "Os direitos e garantias individuais não estão só no art. 5º. Para o STF, a anterioridade tributária (art. 150, III, b) e a anterioridade eleitoral (art. 16) são garantias individuais e, por isso, cláusulas pétreas.",
      },
      {
        termo: "Emenda não cria cláusula pétrea",
        faz: "Só o Poder Constituinte Originário cria cláusula pétrea. Para a posição cobrada no material, um novo direito ou garantia individual criado por emenda não vira cláusula pétrea.",
        pista: "Direitos sociais (saúde, educação, trabalho): há polêmica. Uma corrente mais restritiva diz que só os direitos e garantias individuais são pétreos; outra, mais ampla, diz que a CF “disse menos do que queria” e que os direitos sociais também são cláusula pétrea.",
      },
      {
        termo: "“Não será objeto de deliberação”",
        faz: "Para o STF, a proposta tendente a abolir cláusula pétrea não pode nem ser votada no Congresso. Se fosse votada, haveria violação do devido processo legislativo constitucional.",
        pista: "É isso que permite o mandado de segurança do parlamentar contra a simples tramitação da PEC (bloco 9).",
      },
      {
        termo: "Limites implícitos",
        faz: "A emenda não pode trocar o titular do poder constituinte nem mexer no processo de reforma ou no próprio § 4º. São limites tácitos que garantem as cláusulas pétreas expressas: 1) titularidade do Poder Constituinte Originário: só o povo decide fazer uma nova Constituição; 2) titularidade do Poder Constituinte Derivado: a emenda não pode passar a outro órgão a competência de reformar a CF, que é do Congresso; 3) procedimentos de reforma (art. 60 e art. 3º do ADCT).",
        pista: "Seria inconstitucional emenda que mudasse o quórum de aprovação das emendas, e também emenda que criasse novas cláusulas pétreas. Ou seja, agravar (ou facilitar) o processo de reforma é vedado.",
      },
      {
        parte: "7. Limitações formais",
        termo: "Limitações formais",
        faz: "Decorrem da rigidez da CF e estão no art. 60, I a III, e §§ 2º, 3º e 5º. São quatro: 1) iniciativa (quem propõe); 2) discussão e votação (dois turnos em cada Casa, 3/5); 3) promulgação (pelas Mesas da Câmara e do Senado, com número de ordem); 4) irrepetibilidade (§ 5º).",
      },
      {
        termo: "Sessão legislativa",
        faz: "PEC rejeitada ou prejudicada não volta na mesma sessão legislativa, e aqui não há exceção. Art. 60, § 5º: a matéria constante de proposta de emenda rejeitada ou havida por prejudicada não pode ser objeto de nova proposta na mesma sessão legislativa. É o princípio da irrepetibilidade.",
        pista: "Para PEC, a irrepetibilidade é absoluta: só na próxima sessão legislativa. Para projeto de lei, é relativa: pode voltar na mesma sessão se a maioria absoluta dos membros de qualquer das Casas propuser (art. 67).",
      },
      {
        parte: "8. Limitações circunstanciais e temporais",
        termo: "Limite circunstancial",
        faz: "Sem emenda durante intervenção federal, estado de defesa ou estado de sítio. Art. 60, § 1º: a Constituição não poderá ser emendada na vigência de intervenção federal, de estado de defesa ou de estado de sítio. São situações de anormalidade, e o objetivo é garantir a independência do poder de reforma.",
        pista: "Para a posição adotada no material, nesses períodos a PEC pode ser apresentada, discutida e votada; o que não pode é ser promulgada. Cuidado: essas três situações são limitações circunstanciais, e não temporais.",
      },
      {
        termo: "Limitações temporais",
        faz: "Seriam um prazo em que a Constituição não pode ser mudada. Para a doutrina majoritária, a CF/88 não tem limitação temporal: desde a promulgação, o Congresso podia aprovar emendas, independentemente da revisão.",
        pista: "Exemplo histórico: a Constituição de 1824 só podia ser reformada depois de 4 anos de vigência.",
      },
      {
        parte: "9. Controle judicial da reforma",
        termo: "Controle da emenda promulgada",
        faz: "Emenda que desrespeita os limites do art. 60 é inconstitucional. A inconstitucionalidade é material quando ofende cláusula pétrea (conteúdo) e formal quando desrespeita o procedimento. Depois de promulgada, a emenda pode ser questionada na via incidental (caso concreto) ou na via abstrata (a norma “em tese”).",
        pista: "Via incidental: qualquer pessoa prejudicada, perante qualquer juiz ou tribunal; a decisão só vale para as partes (inter partes). Via abstrata: só os legitimados do art. 103, perante o STF; a decisão vale para todos (erga omnes) e retira a norma do ordenamento.",
      },
      {
        termo: "Controle da PEC",
        faz: "Parlamentar pode impetrar mandado de segurança no STF contra a tramitação. Terceiros, não. É controle preventivo: busca impedir a tramitação de PEC tendente a abolir cláusula pétrea. O mandado de segurança protege o direito líquido e certo do congressista ao devido processo legislativo.",
        pista: "Vai ao STF porque cabe a ele julgar originariamente atos das Mesas do Congresso e das suas Casas e Comissões. Se a emenda for promulgada antes do julgamento, o mandado de segurança fica prejudicado por perda de objeto.",
      },
      {
        parte: "10. Mutação constitucional",
        termo: "Mutação constitucional",
        faz: "Processo informal de mudança da Constituição: o texto continua igual, mas muda a interpretação, acompanhando a evolução dos costumes e valores da sociedade. É obra do Poder Constituinte Difuso, um poder derivado que se manifesta de forma não escrita (difuso porque não se sabe bem como e quando começa).",
        pista: "Para o STF, três situações legitimam a mutação: a) mudança na percepção do direito; b) mudança na realidade dos fatos; c) consequência prática negativa de certa linha de entendimento (ADI 5540). Errado dizer que a mutação equivale formalmente ao poder de reforma.",
      },
      {
        termo: "Quando a mutação aparece mais",
        faz: "Nas Constituições rígidas, quanto mais difícil a reforma, mais frequentes são as mutações, como forma de adaptar a Constituição. Também favorece a mutação o caráter aberto e abstrato de muitas normas constitucionais, que dá espaço aos intérpretes para ajustar o sentido à realidade de cada época.",
      },
      {
        parte: "11. Constituições estaduais",
        termo: "Poder decorrente",
        faz: "É o poder dos Estados de fazer e reformar as próprias constituições, respeitando os princípios da Constituição Federal (art. 25). É limitado e condicionado, como o poder de emenda.",
        pista: "Município tem lei orgânica; para a maior parte da doutrina, isso não é poder decorrente.",
      },
      {
        termo: "Simetria na reforma estadual",
        faz: "Pelo princípio da simetria, o procedimento de emenda do art. 60 é de reprodução obrigatória nas Constituições Estaduais. Para o STF, a reforma da Constituição Estadual deve ter exatamente a mesma rigidez exigida para mudar a Constituição Federal.",
        pista: "A revisão constitucional (art. 3º do ADCT) não foi prevista para os Estados.",
      },
    ],
    cuidado:
      "O voto obrigatório não é cláusula pétrea, e a CF de 1988 não tem limite temporal para emendas. Outras pegadinhas: intervenção federal, estado de defesa e estado de sítio são limites circunstanciais (não temporais); emenda: 3/5 dos membros, em dois turnos, em cada Casa, e promulgação pelas Mesas da Câmara e do Senado; revisão: maioria absoluta, turno único, sessão unicameral, promulgação pela Mesa do Congresso, e não se repete; mais da metade das Assembleias, cada uma por maioria relativa; 1/3 de uma das Casas, nunca um parlamentar sozinho; não há iniciativa popular de PEC nem participação dos Municípios; o Presidente propõe PEC, mas não sanciona, não veta e não promulga; PEC rejeitada só volta na próxima sessão legislativa, sem exceção (projeto de lei tem exceção); a PEC só volta à outra Casa se a mudança for substancial; emenda pode ampliar direitos, mas não pode criar cláusula pétrea; o mandado de segurança contra PEC é só do parlamentar, no STF, e perde o objeto se a emenda for promulgada; mutação muda a interpretação, não o texto.",
  },
  questoes: [
    {
      topico: "Reforma constitucional",
      subassunto: "Iniciativa da emenda",
      dificuldade: 4,
      raciocinio:
        "Compare os legitimados do art. 60 com os do art. 61.",
      enunciado:
        "Um grupo de cidadãos juntou assinaturas de 2% do eleitorado nacional e levou à Câmara uma proposta de emenda à Constituição. Segundo o art. 60 da CF, essa proposta",
      alternativas: [
        "não tem base, pois a CF não prevê iniciativa popular para emenda",
        "é válida, pois superou o mínimo exigido para os projetos de lei",
        "é válida, desde que tenha apoio de cinco Estados da Federação",
        "depende de autorização prévia do Presidente da República",
        "só é válida se assinada também por 1/3 das Câmaras Municipais",
      ],
      correta: 0,
      explicacao:
        "O art. 60 lista quem pode propor: 1/3 da Câmara ou do Senado, o Presidente, ou mais da metade das Assembleias Legislativas. Os cidadãos não estão na lista.",
      explicacaoErradas:
        "“Mínimo exigido para os projetos de lei” lembra o art. 61, § 2º, que vale só para leis. “Cinco Estados” também vem dessa regra. “Autorização prévia” não existe. “Câmaras Municipais” não participam da reforma.",
      pegadinha:
        "A iniciativa popular existe para leis, e não para emendas à CF.",
      conhecimento:
        "Nas Assembleias, a manifestação é pela maioria relativa de seus membros.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Limites circunstanciais",
      dificuldade: 4,
      raciocinio:
        "Veja se a situação está no § 1º do art. 60.",
      enunciado:
        "Com uma PEC pronta para a promulgação, foi decretada intervenção federal em um Estado. Sobre a promulgação dessa emenda enquanto durar a intervenção, é certo que",
      alternativas: [
        "é possível, pois a intervenção atinge só o Estado que sofreu a medida",
        "é possível, se o Presidente autorizar por meio de decreto específico",
        "é possível, desde que a matéria da emenda não trate daquele Estado",
        "é vedada, pois a CF não pode ser emendada na vigência da intervenção",
        "é vedada só no estado de sítio, e não na intervenção federal",
      ],
      correta: 3,
      explicacao:
        "O art. 60, § 1º, proíbe emendar a CF na vigência de intervenção federal, de estado de defesa ou de estado de sítio. É o limite circunstancial.",
      explicacaoErradas:
        "“Atinge só o Estado” não afasta o § 1º, que protege a reforma de qualquer situação de crise. “Decreto específico” não existe. “Não trate daquele Estado” cria uma exceção sem base. “Só no estado de sítio” esquece as outras duas situações.",
      pegadinha:
        "Isso é limite circunstancial, e não temporal.",
      conhecimento:
        "A intervenção de um Estado em seu Município não está no § 1º, que fala em intervenção federal.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Aprovação e promulgação",
      dificuldade: 5,
      raciocinio:
        "Quem aprova, quem promulga e em quantos turnos.",
      enunciado:
        "A PEC foi aprovada em dois turnos na Câmara e no Senado, por 3/5 dos votos dos membros de cada Casa. O Presidente discorda do texto e quer vetá-lo. Nesse caso,",
      alternativas: [
        "o veto é possível, e o Congresso pode derrubá-lo pela maioria absoluta",
        "a emenda será promulgada pelas Mesas, sem passar por sanção nem veto",
        "o Presidente pode vetar só a parte que trate de iniciativa privativa dele",
        "a emenda será promulgada pelo Presidente do Congresso Nacional sozinho",
        "o Presidente pode devolver o texto para um terceiro turno de votação",
      ],
      correta: 1,
      explicacao:
        "O art. 60, § 3º, manda as Mesas da Câmara e do Senado promulgarem a emenda, com o número de ordem. O processo de reforma não tem sanção nem veto.",
      explicacaoErradas:
        "“Derrubá-lo” pressupõe veto, que não existe aqui. “Iniciativa privativa” não existe na reforma. “Presidente do Congresso Nacional sozinho” contraria o § 3º, que fala nas duas Mesas. “Terceiro turno” não existe.",
      pegadinha:
        "Lei: quem promulga é o Presidente. Emenda: as Mesas das duas Casas.",
      conhecimento:
        "A numeração das emendas tem ordem própria, separada da numeração das leis.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Cláusulas pétreas",
      dificuldade: 5,
      raciocinio:
        "Pergunte se a proposta tende a abolir a proteção.",
      enunciado:
        "A PEC 1 acrescenta ao art. 5º uma nova garantia individual. A PEC 2 retira do art. 5º o habeas corpus. Quanto ao limite do art. 60, § 4º, é certo que",
      alternativas: [
        "as duas são barradas, pois o art. 5º não pode receber nenhuma mudança",
        "as duas podem tramitar, pois a CF aceita qualquer emenda aprovada por 3/5",
        "só a PEC 1 é barrada, pois os direitos só podem ser criados pelo constituinte",
        "só a PEC 2 pode tramitar, pois a retirada apenas reorganiza as garantias",
        "só a PEC 2 é barrada, pois tende a abolir uma garantia individual",
      ],
      correta: 4,
      explicacao:
        "A CF proíbe a deliberação sobre proposta tendente a abolir direitos e garantias individuais (art. 60, § 4º, IV). Ampliar a proteção não tende a abolir nada.",
      explicacaoErradas:
        "“Nenhuma mudança” erra: o texto das cláusulas pétreas pode mudar. “Qualquer emenda” ignora o § 4º. “Só pelo constituinte” não procede. “Apenas reorganiza” disfarça a supressão da garantia.",
      pegadinha:
        "Cláusula pétrea não é texto intocável: o que se veda é tender a abolir.",
      conhecimento:
        "Os limites materiais podem ser controlados pelo STF, até antes da promulgação.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Limites implícitos",
      dificuldade: 5,
      raciocinio:
        "Pense na tática da dupla revisão.",
      enunciado:
        "Uma PEC quer revogar o § 4º do art. 60 para que, em uma segunda etapa, outra emenda possa acabar com a forma federativa. Segundo a doutrina, essa primeira PEC",
      alternativas: [
        "é válida, pois o § 4º não aparece na própria lista das cláusulas pétreas",
        "é válida, pois cada emenda é julgada de forma separada e pela sua matéria",
        "é inválida, pois fere um limite implícito ao poder de reforma",
        "é inválida, pois o tema exige a convocação de uma revisão constitucional",
        "é válida, desde que aprovada por 2/3 dos votos em cada Casa do Congresso",
      ],
      correta: 2,
      explicacao:
        "A doutrina aponta limites implícitos, que dão efetividade às cláusulas expressas: o titular do poder constituinte, o processo de reforma e o próprio art. 60, § 4º. Sem eles, a proteção cairia em duas etapas.",
      explicacaoErradas:
        "“Não aparece na própria lista” ignora o limite implícito. “Julgada de forma separada” aceita a manobra. “Revisão constitucional” já ocorreu e também tinha limites. “2/3 dos votos” não existe no art. 60.",
      pegadinha:
        "O limite pode não estar escrito e, ainda assim, valer.",
      conhecimento:
        "Essa manobra em dois passos é conhecida como dupla revisão.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Sessão legislativa",
      dificuldade: 5,
      raciocinio:
        "Compare o art. 60, § 5º, com o art. 67.",
      enunciado:
        "Em abril, uma PEC foi rejeitada. Em agosto do mesmo ano, a maioria absoluta dos Deputados pediu que o mesmo texto fosse apresentado de novo. Isso",
      alternativas: [
        "não é possível na mesma sessão legislativa, mesmo com esse apoio",
        "é possível, pois a exigência da maioria absoluta foi cumprida",
        "só é possível se o Presidente da República também assinar",
        "é possível, pois a nova PEC começa por outra Casa do Congresso",
        "só é possível se o novo texto mudar a ordem dos artigos da proposta",
      ],
      correta: 0,
      explicacao:
        "O art. 60, § 5º, proíbe nova proposta na mesma sessão legislativa, sem exceção. A ressalva da maioria absoluta está no art. 67 e vale só para projetos de lei.",
      explicacaoErradas:
        "“Exigência da maioria absoluta” traz a regra do art. 67 para a PEC. “Presidente da República também assinar” não muda nada. “Outra Casa” não afasta o § 5º. “Mudar a ordem” não torna a matéria nova.",
      pegadinha:
        "A vedação é para a sessão legislativa, e não para a legislatura.",
      conhecimento:
        "A mesma regra alcança a proposta havida por prejudicada.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Mudança na outra Casa",
      dificuldade: 5,
      raciocinio:
        "Pergunte se o sentido do texto mudou.",
      enunciado:
        "O Senado aprovou a PEC vinda da Câmara, mas retirou uma expressão, sem mudar o sentido do texto, e dividiu um ponto polêmico em outra PEC. Segundo o STF,",
      alternativas: [
        "a PEC inteira precisa voltar à Câmara, por causa da expressão retirada",
        "a retirada da expressão exige uma votação do Congresso em sessão conjunta",
        "a divisão é inválida, pois a Casa que recebe não pode separar uma PEC",
        "a parte com consenso pode ser promulgada, sem voltar à outra Casa",
        "a parte aprovada depende de sanção, por não ter passado de novo na Câmara",
      ],
      correta: 3,
      explicacao:
        "Só é preciso voltar à outra Casa se houver alteração substancial. O STF aceita promulgar a parte em que há consenso e fazer o ponto polêmico tramitar em separado, na chamada PEC paralela.",
      explicacaoErradas:
        "“A PEC inteira” exige retorno sem alteração substancial. “Sessão conjunta” contraria a votação em cada Casa. “Não pode separar” nega a PEC paralela. “Sanção” não existe na reforma.",
      pegadinha:
        "O texto precisa de acordo entre as duas Casas, mas nem toda mudança de redação faz a PEC voltar.",
      conhecimento:
        "Também não existe Casa revisora obrigatória: a PEC pode começar em qualquer das duas.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Controle da PEC",
      dificuldade: 5,
      raciocinio:
        "Quem tem direito a um processo legislativo correto?",
      enunciado:
        "Uma PEC em tramitação tende a abolir a separação dos Poderes. Uma associação de policiais e um Deputado Federal querem impedir a votação no STF. Pode impetrar mandado de segurança",
      alternativas: [
        "a associação, pois representa os direitos dos seus associados",
        "qualquer cidadão, pois a defesa da CF é um direito de todos",
        "o Deputado, pelo direito de não votar proposta inconstitucional",
        "o Deputado, mas só depois de promulgada a emenda pelas duas Mesas",
        "qualquer legitimado para a ADI, em lugar de membros do Congresso",
      ],
      correta: 2,
      explicacao:
        "O STF só admite o controle preventivo da PEC por mandado de segurança impetrado por parlamentar, que tem o direito de participar de um processo legislativo regular. O caso vai direto ao STF.",
      explicacaoErradas:
        "“A associação” e “qualquer cidadão” são terceiros, sem esse direito. “Só depois de promulgada” confunde: nessa fase, o caminho é outro. “Qualquer legitimado para a ADI” descreve o controle da emenda já promulgada.",
      pegadinha:
        "Antes da promulgação: mandado de segurança de parlamentar. Depois: controle comum, por ADI ou em caso concreto.",
      conhecimento:
        "Promulgada, a emenda também pode ser questionada por qualquer prejudicado, em um caso concreto.",
    },
    {
      topico: "Reforma constitucional",
      subassunto: "Revisão constitucional",
      dificuldade: 4,
      raciocinio:
        "Compare os números do ADCT com os do art. 60.",
      enunciado:
        "Parlamentares propõem uma nova revisão constitucional, por maioria absoluta e em sessão unicameral, para facilitar mudanças na CF. Essa proposta",
      alternativas: [
        "é válida, pois o art. 3º do ADCT permite repetir a revisão a cada cinco anos",
        "é inválida, pois a revisão do ADCT se esgotou e já foi realizada",
        "é válida, pois a sessão unicameral dá mais rapidez aos trabalhos",
        "é inválida apenas porque a revisão depende de 3/5 dos votos",
        "é válida, desde que passe antes por um plebiscito nacional",
      ],
      correta: 1,
      explicacao:
        "O art. 3º do ADCT previu uma revisão única, após cinco anos da promulgação, por maioria absoluta e em sessão unicameral. Ela já ocorreu, e hoje o único caminho formal é a emenda do art. 60.",
      explicacaoErradas:
        "“A cada cinco anos” erra: a revisão foi prevista uma só vez. “Mais rapidez” não cria uma base jurídica. “3/5 dos votos” é o quórum da emenda. “Plebiscito nacional” não supre a falta de previsão.",
      pegadinha:
        "Revisão: maioria absoluta, sessão unicameral. Emenda: 3/5, cada Casa, dois turnos.",
      conhecimento:
        "Da revisão de 1993 e 1994 saíram seis Emendas Constitucionais de Revisão.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-06",
  resumo: {
    ideia:
      "Nacionalidade é o vínculo entre a pessoa e o Estado. O art. 12 diz quem nasce brasileiro, quem se torna brasileiro e como esse vínculo acaba. São 8 blocos: conceitos, tipos de nacionalidade, natos, naturalizados, portugueses, diferenças entre natos e naturalizados, perda e o art. 13 (língua e símbolos).",
    itens: [
      {
        parte: "1. Conceitos básicos",
        termo: "Povo e população",
        faz: "O Estado tem três elementos: território, povo e governo soberano. O povo é a dimensão pessoal do Estado: é formado pelos nacionais, morem onde morarem. População é outra coisa: todas as pessoas que vivem no território, nacionais ou não.",
      },
      {
        termo: "O que é nacionalidade",
        faz: "É o vínculo jurídico-político entre o Estado soberano e a pessoa, que a torna membro da comunidade que forma o Estado. Tem dimensão vertical (liga a pessoa ao Estado, com deveres de subordinação) e horizontal (liga a pessoa ao povo, numa relação de igualdade).",
        pista: "Cada Estado define, por suas próprias normas, quem são seus nacionais, como se adquire e como se perde a nacionalidade, respeitados os compromissos internacionais. Fixar esses critérios é manifestação de soberania.",
      },
      {
        termo: "Nacionalidade e cidadania",
        faz: "Nacionalidade separa nacionais de estrangeiros. Cidadania separa quem está no pleno gozo dos direitos políticos de quem não está. Nacionalidade é conceito mais amplo: em regra, todo cidadão brasileiro é nacional, mas nem todo nacional é cidadão.",
        pista: "Ex.: uma criança brasileira de 5 anos tem nacionalidade, mas não tem cidadania, porque ainda não exerce direitos políticos.",
      },
      {
        parte: "2. Nacionalidade originária e derivada",
        termo: "Originária e derivada",
        faz: "Originária (primária): vem de um fato natural, o nascimento; é involuntária. Usa o critério do sangue (jus sanguinis), do solo (jus soli) ou misto. Quem a recebe é brasileiro nato. Derivada (secundária ou adquirida): depende de ato de vontade depois do nascimento, a naturalização. Quem a recebe é brasileiro naturalizado.",
        pista: "Jus sanguinis: é nacional o filho de nacionais, onde quer que nasça. Jus soli: é nacional quem nasce no território, seja qual for a origem dos pais. A CF adotou, em regra, o jus soli, com exceções em que pesa o jus sanguinis.",
      },
      {
        parte: "3. Brasileiros natos (art. 12, I)",
        termo: "Nato pelo solo",
        faz: "Nasceu no Brasil é nato, salvo se os dois pais forem estrangeiros e um deles estiver a serviço do seu país. Alínea a: os nascidos no Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país.",
        pista: "Para afastar o solo, as duas condições são cumulativas: ambos os pais estrangeiros e pelo menos um a serviço do próprio país (ex.: diplomata ou cônsul). Filho de casal estrangeiro em férias no Brasil é nato. Filho de diplomata estrangeiro com brasileira, nascido aqui, é nato. Território inclui o mar territorial e o espaço aéreo.",
      },
      {
        termo: "Nato pelo sangue",
        faz: "Nasceu fora com pai ou mãe brasileira a serviço do Brasil é nato. Alínea b: os nascidos no estrangeiro, de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja a serviço da República Federativa do Brasil.",
        pista: "Requisitos cumulativos: ser filho de pai ou mãe brasileiros e um deles estar a serviço do Brasil no exterior. “A serviço do Brasil” é qualquer serviço a órgão ou entidade da União, dos Estados, do DF ou dos Municípios, não só o diplomático.",
      },
      {
        termo: "Registro ou opção",
        faz: "Nasceu fora sem esse serviço: é nato se for registrado em repartição brasileira, ou se morar no Brasil e optar depois dos 18. Alínea c: os nascidos no estrangeiro de pai brasileiro ou de mãe brasileira, desde que registrados em repartição brasileira competente ou que venham a residir no Brasil e optem, em qualquer tempo, depois da maioridade, pela nacionalidade brasileira.",
        pista: "A opção é feita na Justiça Federal. O registro basta, sozinho. Sem registro, é preciso morar no Brasil e optar: é a chamada nacionalidade potestativa, direito personalíssimo. Ser filho de brasileiros, por si só, não faz ninguém nato.",
      },
      {
        termo: "Como funciona a opção",
        faz: "É processo de jurisdição voluntária na Justiça Federal, encerrado por sentença que homologa a opção. A homologação tem efeito retroativo (ex tunc): a pessoa é nata desde o nascimento.",
        pista: "Quem vem morar no Brasil ainda menor já é considerado nato. Ao chegar à maioridade, essa condição fica suspensa até que faça a opção: a maioridade funciona como condição suspensiva. A hipótese do registro foi restabelecida pela EC 54/2007, e o ADCT (art. 95) a garantiu a quem nasceu no exterior entre 1994 e 2007.",
      },
      {
        parte: "4. Brasileiros naturalizados (art. 12, II)",
        termo: "Naturalização ordinária",
        faz: "Na forma da lei. Para origem de língua portuguesa, a CF pede 1 ano de residência e idoneidade moral. Alínea a: os que, na forma da lei, adquiram a nacionalidade brasileira, exigidas aos originários de países de língua portuguesa apenas residência por 1 ano ininterrupto e idoneidade moral.",
        pista: "Cumprir os requisitos não garante a naturalização: a concessão é ato discricionário do Presidente da República (conveniência e oportunidade). A lei é a Lei de Migração (Lei 13.445/2017), que pede, em regra, capacidade civil, 4 anos de residência, comunicação em português e ausência de condenação penal (ou reabilitação).",
      },
      {
        termo: "Naturalização extraordinária",
        faz: "Mais de 15 anos seguidos no Brasil, sem condenação penal e com pedido do interessado. Alínea b: os estrangeiros de qualquer nacionalidade, residentes no Brasil há mais de 15 anos ininterruptos e sem condenação penal, desde que requeiram a nacionalidade brasileira.",
        pista: "Cumpridos os três requisitos, há direito subjetivo: o Presidente não pode negar (ato vinculado). Idoneidade moral não é requisito da extraordinária. O reconhecimento tem efeito declaratório e retroage à data do pedido: por isso a estrangeira aprovada em concurso, que já tinha pedido a naturalização, pôde tomar posse antes da resposta.",
      },
      {
        termo: "Regras gerais da naturalização",
        faz: "No Brasil, a nacionalidade derivada depende sempre de manifestação expressa do interessado. Não existe naturalização automática pelo casamento com brasileiro (nacionalidade “jure matrimonii”), porque a CF não prevê essa hipótese.",
      },
      {
        parte: "5. Portugueses residentes no Brasil (§ 1º)",
        termo: "Portugueses",
        faz: "Com residência permanente e reciprocidade, recebem direitos de brasileiro, salvo os casos da CF. Texto: aos portugueses com residência permanente no País, se houver reciprocidade em favor de brasileiros, serão atribuídos os direitos inerentes ao brasileiro, salvo os casos previstos na Constituição.",
        pista: "Requisitos: residência permanente no Brasil e reciprocidade (o país de origem dá o mesmo tratamento aos brasileiros que lá vivem). A doutrina chama de “quase-nacionalidade”: o português continua português, não vira brasileiro, mas recebe tratamento igual ao do brasileiro naturalizado, sem precisar se naturalizar.",
      },
      {
        termo: "Portugueses: pegadinhas",
        faz: "A CF fala em direitos inerentes “ao brasileiro”, não “ao brasileiro nato”: está errado dizer que o português equiparado tem direitos de nato. Por isso ele não ocupa cargo privativo de brasileiro nato.",
      },
      {
        parte: "6. Natos e naturalizados: as diferenças (§§ 2º e 3º)",
        termo: "Igualdade entre natos e naturalizados",
        faz: "A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos na Constituição (§ 2º). Lei que discrimine o naturalizado é inconstitucional: só a própria CF pode diferenciar.",
      },
      {
        termo: "Cargos de nato",
        faz: "Presidente e Vice, presidentes da Câmara e do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro da Defesa. É lista taxativa (§ 3º): cargo fora dela pode ser ocupado por naturalizado.",
        pista: "A lógica é a soberania e a defesa: Vice, presidentes da Câmara e do Senado e ministros do STF podem substituir o Presidente; o diplomata representa o Brasil lá fora; o oficial e o Ministro da Defesa comandam a defesa em caso de guerra.",
      },
      {
        termo: "Cargos de nato: pegadinhas",
        faz: "Deputado federal e senador não precisam ser natos: só os presidentes da Câmara e do Senado. O único Ministro de Estado que precisa ser nato é o da Defesa. Ministro de Tribunal Superior (STJ, TST, TSE, STM) não precisa ser nato: só o do STF.",
        pista: "Ser brasileiro nato não é condição de elegibilidade para cargo de parlamentar.",
      },
      {
        termo: "Outras diferenças previstas na CF",
        faz: "1) Conselho da República: 6 vagas para brasileiros natos (art. 89, VII). 2) Extradição: o nato nunca é extraditado; o naturalizado pode ser, por crime comum praticado antes da naturalização ou por comprovado envolvimento com tráfico de drogas, na forma da lei (art. 5º, LI). 3) Empresa jornalística e de rádio e TV: só natos ou naturalizados há mais de 10 anos podem ser donos (art. 222).",
        pista: "Na empresa jornalística que é sociedade, pelo menos 70% do capital total e do capital votante tem de ser de natos ou naturalizados há mais de 10 anos. O naturalizado há menos de 10 anos também não participa da gestão.",
      },
      {
        parte: "7. Perda da nacionalidade (§§ 4º e 5º)",
        termo: "Perda (EC 131/2023)",
        faz: "Cancelamento da naturalização por sentença, por fraude ou atentado à ordem constitucional, ou pedido expresso, sem gerar apátrida. Texto (§ 4º): será declarada a perda da nacionalidade do brasileiro que I) tiver cancelada a naturalização, por sentença judicial, por fraude no processo de naturalização ou por atentado contra a ordem constitucional e o Estado Democrático; II) fizer pedido expresso de perda perante autoridade brasileira competente, ressalvadas situações que gerem apatridia.",
        pista: "Quem renuncia pode readquirir a nacionalidade originária. § 5º: a renúncia do inciso II não impede o interessado de readquirir a nacionalidade brasileira originária, nos termos da lei. A EC 131 é de 3/10/2023. O inciso I só alcança o naturalizado; o inciso II vale para natos e naturalizados.",
      },
      {
        termo: "O que mudou com a EC 131/2023",
        faz: "Antes havia duas hipóteses: 1) cancelamento da naturalização por sentença, por “atividade nociva ao interesse nacional” (só para naturalizado; depois do trânsito em julgado, só uma ação rescisória devolvia a nacionalidade, sem nova naturalização); 2) aquisição voluntária de outra nacionalidade, para natos e naturalizados (a “perda-mudança”).",
        pista: "Na regra antiga, não perdia quem tinha a nacionalidade originária reconhecida pela lei estrangeira (ex.: filho de estrangeiro que também era nato no país do pai) nem quem tinha a naturalização imposta pela lei estrangeira para ficar no país ou exercer direitos civis (ex.: para casar). Hoje, a EC trocou “atividade nociva” por fraude ou atentado à ordem constitucional, e a perda por outra nacionalidade só ocorre com pedido expresso por escrito, vedado deixar alguém sem pátria.",
      },
      {
        termo: "Perda, extradição e reaquisição",
        faz: "O STF negou mandado de segurança a uma brasileira nata que perdeu a nacionalidade, por portaria do Ministério da Justiça, ao se naturalizar em outro país por vontade própria (ela já tinha lá o direito de morar e trabalhar). Como não era mais brasileira, pôde ser extraditada para aquele país (MS 33.864).",
        pista: "Esse caso é da regra antiga. Com a EC 131, a perda depende de pedido expresso e a CF passou a prever a reaquisição da nacionalidade originária, nos termos da lei, o que em tese poderia impedir extradição semelhante. Antes, a reaquisição após perda-mudança era feita por decreto do Presidente, se a pessoa morasse no Brasil.",
      },
      {
        parte: "8. Língua e símbolos (art. 13)",
        termo: "Língua e símbolos oficiais",
        faz: "A língua portuguesa é o idioma oficial do Brasil. São símbolos da República Federativa do Brasil a bandeira, o hino, as armas e o selo nacionais (§ 1º). Os Estados, o DF e os Municípios podem ter símbolos próprios (§ 2º).",
        pista: "Costuma ser cobrado pela letra. Está errado incluir a Constituição ou o STF entre os símbolos.",
      },
    ],
    cuidado:
      "Depois da EC 131/2023, adquirir outra nacionalidade não faz perder a brasileira. O PDF traz essa mudança, mas questões antigas não. Outras pegadinhas: para afastar o solo, os dois pais têm de ser estrangeiros e um deles a serviço do próprio país; a opção é na Justiça Federal e depois da maioridade; a ordinária é discricionária e a extraordinária é direito subjetivo, sem idoneidade moral; casamento não naturaliza; o português equiparado tem direitos de brasileiro naturalizado, não de nato; deputado, senador e ministro de Tribunal Superior podem ser naturalizados; o único ministro de Estado nato obrigatório é o da Defesa; símbolos são bandeira, hino, armas e selo.",
  },
  questoes: [
    {
      topico: "Brasileiros natos",
      subassunto: "Critério do solo",
      dificuldade: 5,
      raciocinio:
        "A exceção pede dois requisitos juntos.",
      enunciado:
        "Um diplomata estrangeiro, a serviço do seu país, casou-se no Brasil com uma brasileira, e o filho do casal nasceu em Brasília. Segundo a CF, esse filho",
      alternativas: [
        "é estrangeiro, pois o pai está a serviço de outro país",
        "é naturalizado, depois de morar 15 anos seguidos no Brasil",
        "só será brasileiro se optar na Justiça Federal depois dos 18 anos",
        "é brasileiro nato, pois a exceção exige pai e mãe estrangeiros",
        "fica sem nacionalidade até que o pai deixe a missão diplomática",
      ],
      correta: 3,
      explicacao:
        "Para afastar o critério do solo, os dois pais devem ser estrangeiros, e um deles deve estar a serviço do seu país. Como a mãe é brasileira, a exceção não se aplica.",
      explicacaoErradas:
        "“É estrangeiro” esquece o primeiro requisito. “Naturalizado” e “15 anos” tratam de nacionalidade adquirida. “Optar na Justiça Federal” vale para quem nasce fora. “Fica sem nacionalidade” não existe nesse caso.",
      pegadinha:
        "Basta um dos pais a serviço, mas os dois precisam ser estrangeiros.",
      conhecimento:
        "O território brasileiro abrange também o mar territorial e o espaço aéreo.",
    },
    {
      topico: "Brasileiros natos",
      subassunto: "Nascidos no exterior",
      dificuldade: 5,
      raciocinio:
        "Veja se os pais estavam a serviço do Brasil. Se não, há duas saídas.",
      enunciado:
        "Uma criança nasceu no exterior, filha de mãe brasileira que trabalhava numa empresa privada estrangeira, e não foi registrada em repartição brasileira. Ela veio morar no Brasil aos 10 anos. Segundo a CF,",
      alternativas: [
        "já é brasileira nata em definitivo, sem nenhum outro ato a praticar",
        "só poderá se naturalizar depois de morar 15 anos seguidos no Brasil",
        "poderá optar pela nacionalidade em qualquer tempo depois da maioridade",
        "tinha até os 4 anos para optar, e agora não pode mais ser brasileira",
        "basta a declaração da mãe ao cartório para que seja brasileira nata",
      ],
      correta: 2,
      explicacao:
        "O art. 12, I, “c”, considera nato quem nasce fora, de pai ou mãe brasileira, se for registrado em repartição competente, ou se vier a residir no Brasil e optar, em qualquer tempo, depois de atingida a maioridade.",
      explicacaoErradas:
        "“Em definitivo” ignora a opção. “15 anos seguidos” é a naturalização extraordinária. “Até os 4 anos” inventa um prazo: a opção é em qualquer tempo. “Declaração da mãe ao cartório” não supre a opção perante a Justiça.",
      pegadinha:
        "Sem o registro, a nacionalidade depende de residência e opção, feita depois da maioridade.",
      conhecimento:
        "A opção é uma ação de jurisdição voluntária, de competência da Justiça Federal (art. 109, X).",
    },
    {
      topico: "Naturalização",
      subassunto: "Ordinária e extraordinária",
      dificuldade: 5,
      raciocinio:
        "Compare o tempo e o local de origem do estrangeiro.",
      enunciado:
        "Um angolano mora no Brasil há 2 anos, sem interrupção, e tem idoneidade moral. Uma francesa mora aqui há 16 anos seguidos e não tem condenação penal. Segundo a CF, é certo que",
      alternativas: [
        "os dois podem requerer a nacionalidade, por vias diferentes do art. 12, II",
        "só a francesa pode requerer, pois ele não cumpriu 15 anos de residência",
        "só o angolano pode requerer, pois ela não fala a língua oficial do Brasil",
        "nenhum dos dois pode requerer sem autorização do Congresso Nacional",
        "os dois se tornam brasileiros natos, com efeitos desde o seu nascimento",
      ],
      correta: 0,
      explicacao:
        "O art. 12, II, “a”, pede 1 ano ininterrupto e idoneidade moral a quem vem de país de língua portuguesa. A alínea “b” alcança estrangeiros de qualquer nacionalidade, com mais de 15 anos ininterruptos e sem condenação penal, desde que requeiram.",
      explicacaoErradas:
        "“Ele não cumpriu 15 anos” esquece a regra de língua portuguesa. “Ela não fala a língua” não é requisito da alínea “b”. “Autorização do Congresso” não existe. “Natos” confunde a nacionalidade adquirida com a originária.",
      pegadinha:
        "A CF fala em “países de língua portuguesa”, e não apenas em Portugal.",
      conhecimento:
        "A doutrina vê na naturalização extraordinária um direito de quem cumpre os requisitos.",
    },
    {
      topico: "Naturalização",
      subassunto: "Casamento e estatuto do português",
      dificuldade: 4,
      raciocinio:
        "Quase nacionalidade não é nacionalidade.",
      enunciado:
        "Um português com residência permanente no Brasil pede os direitos de brasileiro, e há reciprocidade em favor dos brasileiros. Sobre a situação dele, a CF prevê que",
      alternativas: [
        "ele se torna brasileiro nato pela simples residência no território",
        "ele perde a nacionalidade portuguesa ao receber os direitos de brasileiro",
        "ele pode ocupar o cargo de Presidente da República pela reciprocidade",
        "o casamento com brasileira é o único meio de obter esse tratamento",
        "ele recebe direitos inerentes ao brasileiro, salvo os casos previstos na CF",
      ],
      correta: 4,
      explicacao:
        "O art. 12, § 1º, atribui aos portugueses com residência permanente, se houver reciprocidade, os direitos inerentes ao brasileiro, salvo os casos previstos na CF. Ele continua sendo português.",
      explicacaoErradas:
        "“Brasileiro nato” não decorre da regra. “Perde a nacionalidade portuguesa” é falso: ele a mantém. “Presidente da República” é cargo de nato. “O casamento” não dá nacionalidade nem esse tratamento.",
      pegadinha:
        "O casamento com brasileiro não gera nacionalidade no Brasil.",
      conhecimento:
        "O tratamento do português equiparado se aproxima do dado ao naturalizado.",
    },
    {
      topico: "Natos e naturalizados",
      subassunto: "Cargos privativos",
      dificuldade: 5,
      raciocinio:
        "A lista é fechada: não aumente por analogia.",
      enunciado:
        "Um brasileiro naturalizado é eleito deputado federal e tem carreira política bem-sucedida. Segundo a CF, ele poderá",
      alternativas: [
        "ser Presidente da Câmara, se for eleito pelos seus pares",
        "assumir o cargo de Ministro de Estado da Defesa no governo",
        "ser Ministro da Justiça ou de outra pasta, salvo a Defesa",
        "virar Ministro do STF, se tiver notável saber jurídico",
        "seguir a carreira diplomática, desde que faça concurso público",
      ],
      correta: 2,
      explicacao:
        "O art. 12, § 3º, reserva ao nato os cargos de Presidente e Vice-Presidente, Presidente da Câmara e do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro da Defesa. Outros ministérios ficam abertos ao naturalizado.",
      explicacaoErradas:
        "“Presidente da Câmara” é cargo de nato, ainda que ele possa ser deputado. “Ministro de Estado da Defesa”, “Ministro do STF” e “carreira diplomática” também estão na lista.",
      pegadinha:
        "Ele pode ser deputado federal e senador. O limite está na presidência das Casas.",
      conhecimento:
        "No Conselho da República, os seis cidadãos do art. 89, VII, devem ser brasileiros natos.",
    },
    {
      topico: "Natos e naturalizados",
      subassunto: "Outras distinções",
      dificuldade: 5,
      raciocinio:
        "Só a CF pode criar distinção.",
      enunciado:
        "Uma lei ordinária determinou que apenas brasileiros natos podem ser Delegados da Polícia Federal. Sobre essa lei, é certo que",
      alternativas: [
        "é válida, pois a segurança pública justifica qualquer distinção legal",
        "é inconstitucional, pois só a CF distingue natos e naturalizados",
        "é válida, desde que aprovada por maioria absoluta das duas Casas",
        "é inconstitucional só se o naturalizado tiver mais de 10 anos de Brasil",
        "é válida apenas se a PF pedir a medida ao Ministro da Justiça",
      ],
      correta: 1,
      explicacao:
        "O art. 12, § 2º, diz que a lei não poderá estabelecer distinção entre natos e naturalizados, salvo nos casos previstos na CF.",
      explicacaoErradas:
        "“Qualquer distinção legal” contraria o § 2º. “Maioria absoluta” não muda a vedação. “Mais de 10 anos” confunde com a regra das empresas jornalísticas (art. 222). “Pedir ao Ministro” não tem base.",
      pegadinha:
        "A extradição, os cargos, o Conselho da República e a propriedade de empresa jornalística são as distinções da própria CF.",
      conhecimento:
        "Empresa jornalística e de radiodifusão pode ser de naturalizado há mais de 10 anos, conforme o art. 222.",
    },
    {
      topico: "Perda da nacionalidade",
      subassunto: "EC 131/2023",
      dificuldade: 5,
      raciocinio:
        "Depois da emenda, ter outra nacionalidade não leva à perda.",
      enunciado:
        "Uma brasileira nata mora em outro país há anos e adquiriu, por vontade própria, a nacionalidade dele. Ela não fez nenhum pedido às autoridades brasileiras. Segundo a CF atual,",
      alternativas: [
        "perdeu a nacionalidade brasileira, pois aceitou outra de forma voluntária",
        "a perda depende apenas de decisão do Ministro da Justiça",
        "ela mantém a nacionalidade, pois a perda exige pedido expresso",
        "a sua nacionalidade fica suspensa enquanto ela morar fora do Brasil",
        "ela passou à condição de naturalizada, sem perder os seus direitos",
      ],
      correta: 2,
      explicacao:
        "A EC 131/2023 revogou as alíneas que tratavam da aquisição de outra nacionalidade. Hoje, o nato só perde a nacionalidade por pedido expresso perante autoridade brasileira competente, ressalvada a apatridia.",
      explicacaoErradas:
        "“Perdeu a nacionalidade” é a regra antiga. “Ministro da Justiça” não aparece no § 4º. “Fica suspensa” e “passou à condição de naturalizada” não existem na CF.",
      pegadinha:
        "Questões anteriores a 2023 cobram o texto antigo.",
      conhecimento:
        "A CF proíbe atender ao pedido de perda se ele gerar apatridia, ou seja, uma pessoa sem nacionalidade.",
    },
    {
      topico: "Perda da nacionalidade",
      subassunto: "Cancelamento e reaquisição",
      dificuldade: 5,
      raciocinio:
        "Cancelamento exige sentença. Renúncia não impede a volta.",
      enunciado:
        "Sobre o cancelamento da naturalização e a renúncia à nacionalidade, segundo a CF, é correto afirmar que",
      alternativas: [
        "o cancelamento pode ser feito por ato do Presidente da República",
        "o cancelamento ocorre por atividade nociva ao interesse nacional",
        "quem renuncia pode readquirir a condição de nato, nos termos da lei",
        "o nato pode ter a nacionalidade cancelada por sentença judicial",
        "quem renuncia só volta a ser brasileiro como estrangeiro naturalizado",
      ],
      correta: 2,
      explicacao:
        "O art. 12, § 4º, I, trata só da naturalização, cancelada por sentença em caso de fraude no processo ou atentado contra a ordem constitucional e o Estado Democrático. O § 5º diz que a renúncia não impede readquirir a nacionalidade originária, nos termos da lei.",
      explicacaoErradas:
        "“Ato do Presidente” esquece a sentença judicial. “Atividade nociva” é a hipótese antiga. “O nato” não tem naturalização a cancelar. “Como estrangeiro naturalizado” contraria o § 5º.",
      pegadinha:
        "A EC 131/2023 trocou “atividade nociva” por fraude ou atentado à ordem constitucional.",
      conhecimento:
        "O art. 13 define o português como idioma oficial e lista os símbolos: bandeira, hino, armas e selo.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";
import { AULA_NOVAS, IDEIA_NOVAS, PARTES } from "../novas/conteudo";

/** O resumo é o mesmo texto da aba "Novas atribuições" (novas/conteudo.ts). */
export const AULA: AulaEscrita = {
  aula: AULA_NOVAS,
  resumo: {
    ideia: IDEIA_NOVAS,
    itens: PARTES.flatMap((p, n) =>
      p.itens.map((it, i) => (i === 0 ? { ...it, parte: `${n + 1}. ${p.titulo}` } : it)),
    ),
    cuidado: PARTES.map((p) => p.cuidado)
      .filter(Boolean)
      .join(" "),
  },
  questoes: [
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Exclusividade",
      dificuldade: 5,
      raciocinio: "Procure se a Constituição deu exclusividade à PRF.",
      enunciado: "Com a Emenda Constitucional nº 142/2026, a PRF passou a exercer, com exclusividade, o policiamento ostensivo das rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O § 2º do art. 144 dá à PRF o policiamento ostensivo das três vias federais e guarda a ressalva das Forças Armadas. A expressão “com exclusividade” não está nesse parágrafo. Ela aparece no § 1º, quando o texto trata da Polícia Federal como polícia judiciária da União.",
      pegadinha: "Quase tudo é cópia do texto; só “com exclusividade” foi trazido de outro parágrafo.",
      conhecimento: "Exclusividade, no art. 144, é da Polícia Federal, nas funções de polícia judiciária da União."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Emprego em calamidade e desastre",
      dificuldade: 5,
      raciocinio: "Compare as três hipóteses do § 2º-A: só uma fala em Governador.",
      enunciado: "Em caso de desastre, o emprego da PRF em cooperação com os demais órgãos do Sistema Único de Segurança Pública depende de autorização ou determinação da União, mas prescinde de requerimento do Governador do estado atingido.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O § 2º-A exige autorização ou determinação da União nos três casos. O pedido do Governador só aparece no inciso II, que trata do auxílio aos órgãos estaduais e distritais. No inciso III, de calamidade e desastre, o texto não traz essa exigência.",
      pegadinha: "Quem decora “precisa do Governador” estende a exigência para todos os casos.",
      conhecimento: "Pedido do Governador: só no auxílio aos órgãos de segurança estaduais ou distritais."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Auxílio aos estados",
      dificuldade: 5,
      raciocinio: "Veja quem é a autoridade que faz o pedido.",
      enunciado: "Diante de ataques coordenados ao transporte público, o secretário estadual de segurança pública requereu à União o emprego da PRF em auxílio às polícias do estado. Nessa hipótese, o requerimento do secretário atende à exigência constitucional.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 2º-A, II, permite o auxílio aos órgãos estaduais ou distritais “quando requerido por seus Governadores”. O secretário é subordinado ao Governador, mas não é a autoridade que a Constituição indicou.",
      pegadinha: "O secretário parece a autoridade natural da área, e por isso engana.",
      conhecimento: "O requerimento do auxílio cabe ao Governador."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Ressalva da administração militar",
      dificuldade: 5,
      raciocinio: "Olhe quem administra o imóvel, não quem é o dono.",
      enunciado: "Um depósito pertencente à União, mas sob administração militar, não pode ser protegido pela PRF com base na hipótese constitucional de policiamento ostensivo de bens, serviços e instalações federais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O inciso I do § 2º-A autoriza a proteção de bens, serviços e instalações federais, “ressalvados aqueles sob administração militar”. O depósito é federal, mas cai na ressalva, porque quem o administra são os militares.",
      pegadinha: "O bem é da União, e isso leva o candidato a esquecer a ressalva do fim do inciso.",
      conhecimento: "Instalação federal sob administração militar fica fora da proteção feita pela PRF."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Bens de interesse da União",
      dificuldade: 5,
      raciocinio: "Leia o inciso I até o fim: há duas categorias de bens.",
      enunciado: "Autorizado pela União, o policiamento ostensivo da PRF para proteção de bens e serviços limita-se aos de propriedade federal, não alcançando os que, embora de terceiros, sejam de interesse da União.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O inciso I do § 2º-A fala em bens, serviços e instalações federais “e daqueles de interesse da União”. São duas categorias. Então o bem de outro dono também pode ser protegido, se houver interesse da União e ela autorizar ou determinar.",
      pegadinha: "A frase corta a segunda metade do inciso.",
      conhecimento: "A proteção alcança o que é federal e o que é de interesse da União."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Autorização ou determinação da União",
      dificuldade: 5,
      raciocinio: "Veja se o pedido do Governador dispensa a decisão da União.",
      enunciado: "Ainda que o Governador requeira formalmente o auxílio da PRF aos órgãos de segurança do estado, o emprego do efetivo federal nessa hipótese não dispensa autorização ou determinação da União, nos termos da lei.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O caput do § 2º-A vale para os três incisos: o emprego “poderá ser autorizado ou determinado pela União, nos termos da lei”. O requerimento do Governador é uma condição a mais, só do inciso II. Um não substitui o outro.",
      pegadinha: "O pedido do Governador parece bastar, mas ele só abre o caminho.",
      conhecimento: "Auxílio ao estado: pedido do Governador e decisão da União."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Decisão da própria PRF",
      dificuldade: 5,
      raciocinio: "Pergunte quem decide o emprego fora das vias federais.",
      enunciado: "Verificado risco de invasão a edifício de autarquia federal situado em área urbana, a direção da PRF pode empregar o efetivo na proteção do prédio por iniciativa própria, independentemente de autorização ou determinação da União.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "A proteção de instalação federal está no § 2º-A, I. Todo emprego desse parágrafo depende de autorização ou determinação da União, nos termos da lei. A direção da PRF não decide isso sozinha.",
      pegadinha: "O prédio é mesmo federal e a hipótese existe; o erro está em dispensar a decisão da União.",
      conhecimento: "No § 2º-A, quem autoriza ou determina o emprego é a União."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Fim da polícia ferroviária federal",
      dificuldade: 5,
      raciocinio: "Lembre o que a Emenda revogou no art. 144.",
      enunciado: "A polícia ferroviária federal deixou de constar do rol constitucional dos órgãos de segurança pública, e o policiamento ostensivo das ferrovias federais foi incluído na destinação da PRF.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 5º da Emenda revogou o inciso III do caput e o § 3º do art. 144, que tratavam da polícia ferroviária federal. A nova redação do § 2º incluiu as ferrovias federais no policiamento ostensivo da PRF.",
      pegadinha: "A polícia ferroviária federal ficou décadas no texto, e muito material antigo ainda a cita.",
      conhecimento: "A lista atual não tem polícia ferroviária federal; o trabalho passou para a PRF."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Alcance da transferência dos ferroviários",
      dificuldade: 5,
      raciocinio: "Conte quantos grupos de profissionais o art. 3º da Emenda cita.",
      enunciado: "A transferência dos profissionais de segurança pública ferroviária para os quadros da PRF alcança somente os relacionados em portaria ministerial de 2012, ainda que outros comprovem vínculo de mesma natureza existente na data da Emenda.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 3º da Emenda cita dois grupos: os relacionados na portaria de 2012 e “os demais que comprovarem a existência de vínculo de mesma natureza até esta data”. O segundo grupo também é transferido, na forma da lei.",
      pegadinha: "A portaria de 2012 existe e está no texto, mas não é o único caminho.",
      conhecimento: "Entram os da portaria e os que comprovarem vínculo igual até a data da Emenda."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Direito de opção dos ferroviários",
      dificuldade: 5,
      raciocinio: "Veja se a transferência é obrigatória para o profissional.",
      enunciado: "A Emenda Constitucional nº 142/2026 previu a transferência de profissionais de segurança pública ferroviária para os quadros da PRF, na forma da lei, mas lhes assegurou optar pelo cargo ou pela função que já exerciam.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 3º da Emenda manda transferir esses profissionais, na forma da lei, “assegurado o direito de opção pelo cargo ou pela função atual”. Quem preferir pode ficar onde está.",
      pegadinha: "A expressão “serão transferidos” faz pensar que não há escolha.",
      conhecimento: "Há transferência, com direito de optar pelo cargo ou função atual."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Vias estaduais",
      dificuldade: 5,
      raciocinio: "Repare na palavra que acompanha as três vias no § 2º.",
      enunciado: "Por força da nova redação do art. 144 da Constituição, o policiamento ostensivo ordinário da PRF abrange ferrovia explorada por estado-membro, desde que ela se conecte à malha ferroviária federal.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O § 2º limita o trabalho ordinário da PRF às rodovias, ferrovias e hidrovias federais. A ligação com a malha federal não transforma a ferrovia estadual em federal. Fora das vias federais, só nas hipóteses do § 2º-A.",
      pegadinha: "A conexão entre as malhas parece um bom motivo, mas a Constituição não a menciona.",
      conhecimento: "Trabalho ordinário da PRF: só vias federais."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Flagrante em ferrovia",
      dificuldade: 5,
      raciocinio: "Separe prender em flagrante de abrir inquérito.",
      enunciado: "Ao prender em flagrante passageiro que transportava droga em trem de ferrovia federal, a PRF deve conduzi-lo à autoridade de polícia judiciária competente, sem que a nova destinação constitucional lhe permita instaurar o inquérito policial.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "A Emenda deu à PRF o policiamento ostensivo, não a investigação. O art. 144, § 15, II, manda todos os órgãos de segurança conduzirem o preso em flagrante à autoridade de polícia judiciária competente. É ela que apura o crime.",
      pegadinha: "A área é da PRF, e isso leva a pensar que a investigação também seria.",
      conhecimento: "PRF prende e conduz; a polícia judiciária apura."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Condução de preso por mandado",
      dificuldade: 5,
      raciocinio: "Confira para quem valem as tarefas do § 15.",
      enunciado: "A condução à autoridade de polícia judiciária de pessoa presa em cumprimento de mandado foi reservada pela Constituição às polícias federal e civis, cabendo à PRF apenas a condução do preso em flagrante delito.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 15, traz competências comuns “de todos os órgãos de segurança pública”. O inciso II inclui os dois casos: preso em flagrante e preso em razão de mandado de prisão. A PRF pode fazer as duas conduções, na forma da lei.",
      pegadinha: "Mandado de prisão lembra polícia judiciária, e a frase usa essa lembrança.",
      conhecimento: "Conduzir preso, por flagrante ou por mandado, é tarefa comum a todos os órgãos."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Registro de menor potencial ofensivo",
      dificuldade: 5,
      raciocinio: "Lembre o caminho do registro previsto no § 15, I.",
      enunciado: "O registro de infração penal de menor potencial ofensivo feito pela PRF pode ser encaminhado, na forma da lei, diretamente ao Poder Judiciário por sistema eletrônico integrado, sem prejuízo da apuração pela polícia judiciária.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 15, I, prevê essa remessa direta como competência comum de todos os órgãos de segurança pública, o que inclui a PRF. A prisão em flagrante e a apuração pela polícia judiciária continuam possíveis.",
      pegadinha: "Parece estranho o registro não passar antes pela delegacia, mas o texto permite.",
      conhecimento: "Menor potencial ofensivo: registro eletrônico direto ao Judiciário, na forma da lei."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Ministério responsável",
      dificuldade: 5,
      raciocinio: "Lembre o que a Medida Provisória separou em dezembro de 2026.",
      enunciado: "Após a criação do Ministério da Segurança Pública, a execução do policiamento ostensivo das rodovias, ferrovias e hidrovias federais, por meio da PRF, permaneceu na área de competência do Ministério da Justiça.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "A Medida Provisória nº 1.405/2026 incluiu na Lei nº 14.600/2023 o art. 45-A. O inciso IV coloca a atividade do art. 144, § 2º e § 2º-A, feita por meio da PRF, entre as competências do Ministério da Segurança Pública.",
      pegadinha: "Até dezembro de 2026, a PRF ficava no Ministério da Justiça e Segurança Pública, que foi dividido.",
      conhecimento: "Hoje a PRF está na área do Ministério da Segurança Pública."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Competência para legislar",
      dificuldade: 5,
      raciocinio: "Separe legislar sobre a PRF de legislar sobre segurança pública.",
      enunciado: "Embora a segurança pública e a defesa social tenham sido incluídas entre as matérias de legislação concorrente, continua privativa da União a competência para legislar sobre a competência da PRF.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "São duas regras diferentes. O art. 24, XVII, colocou segurança pública e defesa social na legislação concorrente, em que União, estados e ente distrital legislam. Já o art. 22, XXII, mantém privativo da União legislar sobre a competência da Polícia Federal e da PRF.",
      pegadinha: "Quem só leu a novidade do art. 24 pensa que tudo virou concorrente.",
      conhecimento: "Competência da PF e da PRF: só a União legisla (art. 22, XXII)."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Polícia marítima",
      dificuldade: 5,
      raciocinio: "Veja se a Emenda mexeu nas funções da Polícia Federal nas águas.",
      enunciado: "Com a atribuição do policiamento ostensivo das hidrovias federais à PRF, as funções de polícia marítima deixaram de integrar a competência constitucional da Polícia Federal.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "A Polícia Federal continua com as funções de polícia marítima, aeroportuária e de fronteiras, pelo art. 144, § 1º, III. A PRF recebeu outra tarefa: o policiamento ostensivo das hidrovias federais. Uma não apagou a outra.",
      pegadinha: "Hidrovia e polícia marítima envolvem água, mas são funções de órgãos diferentes.",
      conhecimento: "Polícia marítima: PF. Policiamento ostensivo da hidrovia federal: PRF."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Dever contra organizações criminosas",
      dificuldade: 5,
      raciocinio: "Conte os incisos: o dever vai até o VI, e a polícia municipal está no VII.",
      enunciado: "O dever constitucional de prevenir e reprimir as infrações praticadas por organizações criminosas e milícias privadas alcança a PRF, mas o dispositivo que o prevê não incluiu as polícias municipais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144-A, § 5º, dirige esse dever aos órgãos dos incisos I a VI do art. 144. A PRF está no inciso II. As polícias municipais estão no inciso VII e ficaram fora dessa regra.",
      pegadinha: "Como a polícia municipal entrou na lista dos órgãos, parece que entrou em tudo.",
      conhecimento: "O § 5º do art. 144-A vale para os incisos I a VI, sem as polícias municipais."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Crime comum dentro do trem",
      dificuldade: 5,
      raciocinio: "Pergunte quem apura, não quem estava policiando.",
      enunciado: "Cabe à PRF apurar lesão corporal praticada por um passageiro contra outro em trem que circulava por ferrovia federal, uma vez que o fato ocorreu em área submetida ao seu policiamento ostensivo.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "Policiar o local não dá poder de investigar o crime. A PRF pode prender em flagrante e conduzir o autor. A apuração é da polícia judiciária, que em crime comum, sem interesse da União, é a Polícia Civil.",
      pegadinha: "O local do fato é da PRF, mas a apuração segue outra regra.",
      conhecimento: "Policiamento ostensivo não inclui apuração de infração penal."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Forças auxiliares do Exército",
      dificuldade: 5,
      raciocinio: "Lembre quais órgãos são reserva do Exército.",
      enunciado: "Embora também exerça policiamento ostensivo, a PRF não integra o conjunto de forças auxiliares e reserva do Exército, condição que a Constituição atribui às polícias militares e aos corpos de bombeiros militares.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 6º, chama de forças auxiliares e reserva do Exército só as polícias militares e os corpos de bombeiros militares. A PRF é órgão da União e tem natureza civil, embora trabalhe fardada.",
      pegadinha: "A farda e o policiamento ostensivo aproximam a PRF da polícia militar.",
      conhecimento: "Reserva do Exército: polícias militares e bombeiros militares."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Polícias municipais",
      dificuldade: 5,
      raciocinio: "Confira cada tarefa dada às polícias municipais no § 8º-A.",
      enunciado: "As polícias municipais têm natureza civil e são organizadas em carreira, incumbindo-lhes o policiamento ostensivo e comunitário e a apuração das infrações penais de menor potencial ofensivo ocorridas no município.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O § 8º-A do art. 144 confirma a natureza civil, a carreira e o policiamento ostensivo e comunitário. Apurar infração penal não está nesse parágrafo. Essa tarefa é da polícia judiciária, mesmo no crime de menor potencial ofensivo.",
      pegadinha: "As três primeiras informações são verdadeiras; o erro ficou na última tarefa.",
      conhecimento: "Polícia municipal: policiamento ostensivo e comunitário, sem apuração de crimes."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Polícia judiciária da União",
      dificuldade: 5,
      raciocinio: "Procure quem tem exclusividade no § 1º.",
      enunciado: "A descoberta de crime federal durante ação da PRF em hidrovia federal não afasta a exclusividade da Polícia Federal no exercício das funções de polícia judiciária da União.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 1º, IV, dá à Polícia Federal, com exclusividade, as funções de polícia judiciária da União. A PRF encontra o crime, prende em flagrante e conduz. A investigação federal segue com a Polícia Federal.",
      pegadinha: "Quem descobriu o crime não é, por isso, quem o investiga.",
      conhecimento: "Polícia judiciária da União: só a Polícia Federal."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Rodovia estadual",
      dificuldade: 5,
      raciocinio: "Repare de quem é a rodovia.",
      enunciado: "O policiamento ostensivo de rodovia estadual que dá acesso a porto federal integra a destinação ordinária da PRF, restando à polícia militar do estado atuação subsidiária nesse trecho.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "A destinação ordinária da PRF são as vias federais. Rodovia estadual é policiada pela polícia militar do estado, a quem cabe a polícia ostensiva. O porto no fim do caminho não muda o dono da rodovia.",
      pegadinha: "O porto é federal; a rodovia não é.",
      conhecimento: "Na rodovia estadual, a polícia ostensiva é da polícia militar."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Fronteiras e rodovia federal",
      dificuldade: 5,
      raciocinio: "Separe a via da função de polícia de fronteiras.",
      enunciado: "Em rodovia federal situada em faixa de fronteira, o policiamento ostensivo cabe à PRF, sem prejuízo das funções de polícia de fronteiras, que a Constituição mantém com a Polícia Federal.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "As duas regras convivem. A rodovia é federal, então o policiamento ostensivo é da PRF (§ 2º). As funções de polícia de fronteiras são da Polícia Federal (§ 1º, III). Cada uma faz a sua parte no mesmo lugar.",
      pegadinha: "A palavra fronteira faz pensar que a PRF sai de cena.",
      conhecimento: "Dois órgãos podem atuar no mesmo local, com funções diferentes."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Obra emergencial na pista",
      dificuldade: 5,
      raciocinio: "Separe pedir a medida de executar a obra.",
      enunciado: "Constatada erosão que ameace a circulação em rodovia federal, compete à PRF executar diretamente as obras emergenciais de recuperação da pista, como decorrência do dever de assegurar a livre circulação.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O Decreto nº 1.655/1995, art. 1º, VII, manda a PRF assegurar a livre circulação e permite que ela solicite ao órgão rodoviário as medidas emergenciais. Quem faz a obra é o órgão rodoviário.",
      pegadinha: "O dever de garantir a circulação é verdadeiro; a obra é que não é da PRF.",
      conhecimento: "A PRF solicita a medida emergencial; o órgão rodoviário executa."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Multas e remoção",
      dificuldade: 5,
      raciocinio: "Lembre os dois verbos do inciso III.",
      enunciado: "Nas rodovias federais, a competência da PRF não se esgota na aplicação das multas de trânsito, pois alcança também a arrecadação dessas multas e dos valores decorrentes de estadia e remoção de veículos, objetos e animais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O Decreto nº 1.655/1995, art. 1º, III, usa dois verbos: aplicar e arrecadar. Eles valem para as multas e para os valores de estadia, remoção e escolta de cargas excepcionais.",
      pegadinha: "Arrecadar parece tarefa só de órgão fazendário.",
      conhecimento: "A PRF aplica e arrecada as multas e os valores desses serviços."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Fases do concurso",
      dificuldade: 5,
      raciocinio: "Veja o caráter de cada fase na Lei da carreira.",
      enunciado: "O concurso para a carreira de Policial Rodoviário Federal tem duas fases: a primeira, de exame psicotécnico e de provas e títulos, é eliminatória e classificatória, e a segunda, de curso de formação, é somente eliminatória.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 3º da Lei nº 9.654/1998 diz que as duas fases são eliminatórias e classificatórias. Então o curso de formação também conta para a classificação.",
      pegadinha: "Em muitos concursos o curso de formação só elimina, e a frase aproveita isso.",
      conhecimento: "Na PRF, as duas fases eliminam e classificam."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Rodovia federal concedida",
      dificuldade: 5,
      raciocinio: "Veja o que significa administrar a rodovia indiretamente.",
      enunciado: "A concessão de trecho de rodovia federal a empresa privada não o retira do Subsistema Rodoviário Federal, razão por que o policiamento ostensivo do trecho concedido permanece na destinação constitucional da PRF.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 12 da Lei nº 12.379/2011 inclui nesse subsistema as rodovias administradas pela União direta ou indiretamente, e a concessão é uma das formas indiretas (art. 6º). A rodovia com pedágio continua federal, e a PRF continua nela.",
      pegadinha: "A empresa cuida da pista e cobra o pedágio, mas não faz policiamento.",
      conhecimento: "Rodovia federal concedida continua federal."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Identidade funcional",
      dificuldade: 5,
      raciocinio: "Confira em que momento vale a prioridade.",
      enunciado: "A identidade funcional do policial rodoviário federal confere livre porte de arma e franco acesso aos locais sob fiscalização do órgão, além de prioridade nos transportes e nas comunicações, ainda que ele não esteja em serviço.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 2º do Decreto nº 1.655/1995 dá o livre porte de arma e o franco acesso pela identidade funcional. A prioridade nos transportes e comunicações só vale “quando em serviço”.",
      pegadinha: "As vantagens são verdadeiras; o erro está em estender a prioridade para a folga.",
      conhecimento: "Prioridade em transporte e comunicação: só em serviço."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Perícia e investigação",
      dificuldade: 5,
      raciocinio: "Veja para que servem a perícia e a investigação do inciso V.",
      enunciado: "O Decreto nº 1.655/1995 inclui perícias e investigações entre as competências da PRF nas rodovias federais, mas as vincula à elucidação dos acidentes de trânsito, o que não se confunde com a apuração de infrações penais em inquérito.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 1º, V, fala em perícias, levantamentos de locais, boletins, investigações e testes de álcool “imprescindíveis à elucidação dos acidentes de trânsito”. O inquérito policial continua com a polícia judiciária.",
      pegadinha: "A palavra “investigações” no decreto faz pensar em investigação criminal.",
      conhecimento: "Na PRF, essa investigação serve para esclarecer o acidente de trânsito."
    }
  ],
};

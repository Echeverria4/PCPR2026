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
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Distribuição de rotas e concorrência",
      dificuldade: 5,
      raciocinio: "Verifique se a distribuição das rotas confere exclusividade à primeira operadora.",
      enunciado: "O princípio da distribuição de rotas entre operadoras distintas admite que se outorgue a exploração de duas ferrovias com os mesmos pontos de origem e destino.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 4º, VIII, da Lei 14.273/2021 busca evitar a concentração de origens ou destinos. A outorga é o ato que dá o direito de explorar uma ferrovia. Pelo art. 8º, § 4º, conceder esse direito não impede uma nova outorga na mesma rota.",
      pegadinha: "Distribuir rotas não significa reservar cada trajeto a uma operadora.",
      conhecimento: "A coincidência de origens e destinos, por si só, não impede nova outorga ferroviária."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Permissão e concessão no regime público",
      dificuldade: 5,
      raciocinio: "Identifique os títulos que a Lei das Ferrovias admite para a exploração da própria ferrovia.",
      enunciado: "A Lei das Ferrovias admite que a exploração indireta de uma ferrovia em regime público seja delegada por concessão ou por permissão, desde que formalizada em contrato.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "Os arts. 7º, II, e 8º da Lei 14.273/2021 preveem concessão no regime público e autorização no privado. Ambas exigem contrato. A permissão não integra essa lista de formas de explorar a ferrovia.",
      pegadinha: "A exigência de contrato é real, mas a lista ganhou uma modalidade.",
      conhecimento: "Na exploração indireta da ferrovia, a concessão corresponde ao regime público e a autorização ao privado."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Trânsito e tráfego ferroviários",
      dificuldade: 5,
      raciocinio: "Distinga o uso físico da infraestrutura do movimento dos veículos sobre a via.",
      enunciado: "Para fins da Lei das Ferrovias, o embarque de passageiros em composição parada na plataforma constitui trânsito ferroviário, ainda que não haja fluxo de material rodante.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 3º, XIX, da Lei 14.273/2021 inclui o embarque entre os usos da infraestrutura que caracterizam trânsito. Já o tráfego exige fluxo de material rodante, como locomotivas e vagões, conforme os incisos IX e XX. O trem parado permite o embarque.",
      pegadinha: "Trânsito e tráfego têm sentidos diferentes na lei.",
      conhecimento: "O trânsito ferroviário abrange o embarque mesmo sem deslocamento da composição."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Oferta de capacidade ao agente transportador",
      dificuldade: 5,
      raciocinio: "Confira se o registro do transportador define a capacidade que a concessionária deve oferecer.",
      enunciado: "Em ferrovia concedida, a operadora pode fixar livremente a capacidade mínima a oferecer ao agente transportador de cargas que tenha registro válido e não explore a infraestrutura.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 9º da Lei 14.273/2021 exige registro de quem transporta sem explorar a infraestrutura. Na concessão, o contrato rege a oferta mínima de capacidade, ou seja, o espaço para circulação de trens. A oferta é livre no regime privado, conforme os §§ 1º e 2º.",
      pegadinha: "O registro habilita o transportador, mas não muda as regras da concessão.",
      conhecimento: "Em regime público, a oferta de capacidade mínima ao agente transportador segue o contrato de outorga."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Extinção por transferência irregular",
      dificuldade: 5,
      raciocinio: "Compare o efeito da transferência irregular com o da perda de condições por negligência.",
      enunciado: "Se uma operadora transferir irregularmente a autorização para explorar uma ferrovia, a autoridade competente poderá extinguir a outorga por ato de cassação.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 32 da Lei 14.273/2021 prevê a caducidade para a transferência irregular. A cassação do art. 31 cabe quando faltam condições essenciais para continuar a atividade por descuido, falta de habilidade técnica ou abandono. São formas distintas de encerrar a autorização.",
      pegadinha: "A conduta permite extinguir a autorização, mas o nome da medida foi trocado.",
      conhecimento: "A transferência irregular da autorização ferroviária pode levar à caducidade."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Investimento do usuário e teto tarifário",
      dificuldade: 5,
      raciocinio: "Observe o efeito do investimento sobre a tarifa e o momento de pedir a anuência.",
      enunciado: "Se o aporte de um usuário investidor para ampliar a capacidade de ferrovia concedida implicar revisão do teto tarifário, deve-se pedir a anuência do regulador antes da entrada em vigor do contrato de investimento.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 16, § 1º, da Lei 14.273/2021 permite negociar o investimento e prevê o envio de cópia do contrato ao regulador. Se mudar o teto tarifário, que é o valor máximo da tarifa, o § 2º exige que se peça a concordância do regulador antes da vigência do ajuste.",
      pegadinha: "Enviar uma cópia para registro não supre o pedido de anuência.",
      conhecimento: "A revisão do teto tarifário exige pedido de anuência do regulador antes da vigência do contrato de investimento."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Prazo e prorrogação da autorização",
      dificuldade: 5,
      raciocinio: "Distinga o limite de duração do contrato da possibilidade de prorrogá-lo.",
      enunciado: "O contrato de autorização ferroviária celebrado pelo prazo máximo de 99 anos admite prorrogações sucessivas, desde que a autorizatária manifeste prévia e expressamente seu interesse e opere nos padrões mínimos exigidos.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 19, § 1º, da Lei 14.273/2021 fixa prazo de 25 a 99 anos. O § 2º permite prorrogações sucessivas mesmo se o contrato inicial atingir o limite. Além da manifestação expressa e prévia, contam a segurança da operação, a produção de transporte e a qualidade do serviço.",
      pegadinha: "O limite de duração do contrato inicial não impede novas prorrogações.",
      conhecimento: "A autorização ferroviária admite prorrogações sucessivas se atendidos os requisitos de manifestação de interesse e de operação."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Alcance das normas de autorregulação",
      dificuldade: 5,
      raciocinio: "Verifique se a participação na mesma malha equivale à adesão à associação.",
      enunciado: "Se o estatuto da entidade de autorregulação ferroviária atribuir força obrigatória às suas normas técnicas, elas vincularão também as operadoras não associadas que utilizem a mesma malha.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 43, §§ 2º e 3º, da Lei 14.273/2021 permite que o estatuto torne as normas obrigatórias para as associadas. A adesão é voluntária. Compartilhar a malha não sujeita uma operadora às regras da associação da qual não participa.",
      pegadinha: "O uso comum da via não equivale à adesão à entidade.",
      conhecimento: "As normas da entidade de autorregulação não vinculam operadoras que não aderiram a ela."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Faixa de domínio e travessia por rede elétrica",
      dificuldade: 5,
      raciocinio: "Identifique qual dos dois serviços foi implantado por último.",
      enunciado: "Se uma rede de transmissão elétrica for instalada sobre ferrovia já existente, os encargos de conservação e vigilância da travessia na faixa de domínio caberão a quem executar a rede elétrica.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 53, § 1º, da Lei 14.273/2021 atribui os custos de construção, conservação e vigilância a quem executa o serviço mais recente. A ferrovia já existia quando foi implantada a rede elétrica. Por isso, quem executa a rede assume esses encargos.",
      pegadinha: "A ordem de implantação importa mais que o tipo de serviço.",
      conhecimento: "Na travessia por rede elétrica, quem executa o serviço mais recente arca com construção, conservação e vigilância."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Fiscalização e classificação de acidentes",
      dificuldade: 5,
      raciocinio: "Separe o dever de registrar o acidente da competência para fazer a classificação oficial.",
      enunciado: "Em fiscalização de segurança instaurada de ofício pelo regulador ferroviário federal, cabe à operadora classificar oficialmente o acidente quanto à gravidade, à previsibilidade e à inevitabilidade.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 48, II, da Lei 14.273/2021 permite ao regulador fiscalizar por iniciativa própria. Pelo art. 49, parágrafo único, ele também classifica o acidente. À operadora cabe manter o cadastro com as causas prováveis e as medidas tomadas, conforme o art. 56.",
      pegadinha: "Manter o cadastro não transfere à operadora a função de classificar os acidentes.",
      conhecimento: "O regulador classifica os acidentes quanto à gravidade, à possibilidade de previsão e à inevitabilidade."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Isolamento do local de crime no trem",
      dificuldade: 5,
      raciocinio: "Distinga a condição para manter o tráfego da condição para isolar o local.",
      enunciado: "Em caso de crime no interior de um vagão, a equipe de segurança da operadora ferroviária deve isolar o local para perícia mesmo na ausência de policial, mantendo o tráfego se houver segurança para tanto.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 58, § 1º, III, da Lei 14.273/2021 exige o isolamento mesmo antes da chegada da polícia. O vagão é material rodante, isto é, equipamento que circula na via férrea. Pelo § 2º, o tráfego deve continuar quando isso for seguro.",
      pegadinha: "A condição de segurança se refere à continuidade do tráfego.",
      conhecimento: "O isolamento do local de crime em material rodante independe da presença de autoridade ou agente policial."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Definição das condições da passagem de nível",
      dificuldade: 5,
      raciocinio: "Diferencie a escolha do ponto de cruzamento das condições para cruzar no mesmo plano.",
      enunciado: "Segundo o art. 10 do Regulamento dos Transportes Ferroviários, admitida em caráter excepcional uma nova passagem de nível, compete à administração ferroviária fixar unilateralmente as condições da travessia.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 10 do anexo ao Decreto 1.832/1996 atribui à administração ferroviária a escolha dos pontos de cruzamento. Já o § 2º exige acordo entre as partes sobre as condições da travessia no mesmo nível. A administração não pode defini-las sozinha.",
      pegadinha: "A escolha do ponto e o ajuste das condições seguem regras diferentes.",
      conhecimento: "A travessia no mesmo nível é excepcional e depende de condições estabelecidas entre as partes."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Avaria em tráfego mútuo",
      dificuldade: 5,
      raciocinio: "Separe o pagamento ao usuário do acerto posterior entre as transportadoras.",
      enunciado: "No tráfego mútuo, ainda que se ignore em qual trecho a carga sofreu avaria, incumbe à administração ferroviária de destino pagar a indenização devida ao usuário.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "No tráfego mútuo, mais de uma administração ferroviária participa do transporte. Pelo art. 33 do anexo ao Decreto 1.832/1996, a de destino paga a indenização por dano à carga sem esperar a apuração da responsabilidade. As participantes acertam entre si quem suporta o prejuízo.",
      pegadinha: "A dúvida sobre o trecho do dano não suspende o pagamento devido.",
      conhecimento: "No tráfego mútuo, a administração de destino paga a indenização por falta ou avaria independentemente da apuração de responsabilidades."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Prazo para documentar a apuração de acidente",
      dificuldade: 5,
      raciocinio: "Identifique o evento que inicia a contagem do prazo para concluir o relatório.",
      enunciado: "Se a sindicância sobre acidente em oficina ferroviária for instaurada cinco dias após o fato, a administração ferroviária disporá de até trinta dias a partir da instauração para elaborar o relatório sumário.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 15, § 1º, do anexo ao Decreto 1.832/1996 fixa o prazo máximo de trinta dias a partir do acidente. A sindicância é a investigação interna do fato. Os cinco dias até sua abertura já entram na contagem.",
      pegadinha: "O prazo começa com o acidente, mesmo que a investigação seja aberta depois.",
      conhecimento: "O prazo para elaborar o laudo ou relatório sumário é de até trinta dias da ocorrência do acidente."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Segurança na formação de trem misto",
      dificuldade: 5,
      raciocinio: "Confira as características do vagão que separa os passageiros da carga.",
      enunciado: "Em trem misto, a interposição de um único vagão fechado, carregado com mercadoria não perigosa, satisfaz a exigência regulamentar de separação entre os carros de passageiros e os demais vagões.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 48 do anexo ao Decreto 1.832/1996 exige pelo menos um vagão fechado e vazio entre os carros de passageiros e os vagões de carga. Mesmo sem oferecer perigo, a mercadoria ocupa o vagão que deveria estar vazio.",
      pegadinha: "O tipo de carga não substitui a exigência de que o vagão esteja vazio.",
      conhecimento: "Em trem misto, a separação mínima exige um vagão fechado e vazio."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Recusa de abertura da bagagem",
      dificuldade: 5,
      raciocinio: "Observe se há indícios para pedir a abertura e em que momento ocorre a recusa.",
      enunciado: "Havendo indícios que justifiquem a verificação da bagagem, a administração ferroviária poderá desembarcar na próxima estação o passageiro que, durante o percurso, se recusar a abri-la a pedido da equipe.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 53 do anexo ao Decreto 1.832/1996 permite pedir ao passageiro que abra a bagagem quando houver indícios que justifiquem a medida. Pelo parágrafo único, a recusa antes da viagem permite negar o embarque. Durante a viagem, permite o desembarque na próxima estação.",
      pegadinha: "A consequência da recusa depende da fase da viagem.",
      conhecimento: "A recusa de abertura da bagagem durante a viagem pode levar ao desembarque na próxima estação se houver motivo para a verificação."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Descarga durante a estadia gratuita",
      dificuldade: 5,
      raciocinio: "Identifique quem deveria descarregar o vagão, quem tomou a iniciativa e quando.",
      enunciado: "Se, por interesse do serviço, a administração ferroviária descarregar o vagão durante a estadia gratuita, será vedada a cobrança da operação que cabia ao destinatário executar.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "A estadia é o tempo em que o usuário dispõe do vagão para carga ou descarga, conforme o art. 26 do anexo ao Decreto 1.832/1996. O art. 28, parágrafo único, dispensa a cobrança se a administração faz a descarga por interesse do serviço nesse período gratuito. Isso vale mesmo quando a tarefa cabia ao destinatário.",
      pegadinha: "A responsabilidade do destinatário pela tarefa não basta para justificar a cobrança.",
      conhecimento: "A administração não cobra a descarga feita no interesse do serviço durante a estadia gratuita quando a tarefa cabia ao destinatário."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Presunção de perda total da carga",
      dificuldade: 5,
      raciocinio: "Compare a data do recebimento da carga com a data prometida para entrega.",
      enunciado: "Se a entrega da carga foi ajustada para vinte dias após o recebimento pela administração ferroviária, presume-se a perda total, salvo força maior, decorridos trinta dias do recebimento sem entrega.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 32, § 3º, do anexo ao Decreto 1.832/1996 conta os trinta dias a partir do fim do prazo combinado para entrega. Quando se completam trinta dias do recebimento, o atraso é de apenas dez dias. A presunção ainda não se aplica.",
      pegadinha: "O recebimento inicia o transporte, mas o atraso só começa quando vence o prazo de entrega.",
      conhecimento: "Salvo força maior, presume-se a perda total da carga após trinta dias do vencimento do prazo de entrega ajustado."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Aviso falso e consumação do crime",
      dificuldade: 5,
      raciocinio: "Verifique se houve perturbação efetiva do serviço e se o desastre chegou a ocorrer.",
      enunciado: "Quem transmite intencionalmente aviso falso sobre a movimentação de um trem e assim perturba o serviço, criando risco concreto de colisão evitada por frenagem de emergência, consuma o crime de perigo de desastre ferroviário.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 260, III, do Código Penal alcança o aviso falso sobre o movimento dos veículos. A mentira já perturbou o serviço e criou perigo real de colisão. Evitar o desastre afasta a forma mais grave do § 1º, mas o crime básico se completou.",
      pegadinha: "A frenagem evitou a colisão depois de o serviço já ter sido perturbado.",
      conhecimento: "A perturbação intencional do serviço por aviso falso com perigo concreto pode consumar o crime mesmo sem desastre."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Negligência sem desastre",
      dificuldade: 5,
      raciocinio: "Confira se a modalidade culposa exige um resultado além do perigo concreto.",
      enunciado: "Se, por negligência, um empregado deixar obstáculo na linha e interromper o serviço, o risco concreto de descarrilamento bastará para configurar o perigo de desastre ferroviário culposo, mesmo sem desastre.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 260, II, do Código Penal prevê a colocação de obstáculo na linha. Na modalidade culposa, em que o agente age por falta de cuidado, o § 2º exige que ocorra desastre. O risco de descarrilamento não satisfaz essa exigência.",
      pegadinha: "Uma conduta prevista na forma intencional tem requisito adicional quando praticada por descuido.",
      conhecimento: "A punição por perigo de desastre ferroviário culposo exige que o desastre ocorra."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Alcance penal da expressão estrada de ferro",
      dificuldade: 5,
      raciocinio: "Examine o modo de tração e o suporte pelo qual circula o veículo.",
      enunciado: "Para a aplicação do tipo penal de perigo de desastre ferroviário, inclui-se no conceito de estrada de ferro a via em que veículos de tração mecânica circulam apenas por cabo aéreo.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 260, § 3º, do Código Penal dá sentido próprio à expressão estrada de ferro. O veículo de tração mecânica, movido por uma máquina, pode circular sobre trilhos ou por cabo aéreo. Basta uma das duas formas de circulação.",
      pegadinha: "A ausência de trilhos não exclui a via do conceito penal.",
      conhecimento: "Para o art. 260, a via de circulação de veículos de tração mecânica por cabo aéreo também é estrada de ferro."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Sujeito passivo do perigo de desastre ferroviário",
      dificuldade: 5,
      raciocinio: "Diferencie o titular do interesse diretamente protegido das pessoas feridas no acidente.",
      enunciado: "Segundo o STJ, no crime de perigo de desastre ferroviário do qual resultem lesões corporais e morte, a coletividade permanece como sujeito passivo direto, ainda que sejam identificadas todas as vítimas do acidente.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 263 do Código Penal remete ao art. 258 para definir a pena quando o desastre causa lesão ou morte. No RHC 50.054, o STJ explicou que o art. 260 protege diretamente a segurança de todos no transporte. Assim, a coletividade é o sujeito passivo direto, ou seja, a titular do interesse protegido. As pessoas feridas ou mortas são vítimas indiretas desse delito.",
      pegadinha: "O resultado individual não altera o interesse coletivo protegido em primeiro plano.",
      conhecimento: "A coletividade é o sujeito passivo direto do crime de perigo de desastre ferroviário."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Desastre sem vítimas e pena de multa",
      dificuldade: 5,
      raciocinio: "Confira se a multa depende da finalidade econômica do agente.",
      enunciado: "Se o agente danificar dolosamente a linha férrea e causar desastre ferroviário sem vítimas, a multa cumulativa com a reclusão de quatro a doze anos dependerá do intuito de obter vantagem econômica.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 260, § 1º, do Código Penal prevê reclusão de quatro a doze anos e multa quando a ação intencional resulta em desastre. A multa se soma à pena de prisão. A lei não exige que o agente tenha agido para ganhar dinheiro.",
      pegadinha: "A faixa de pena está certa, mas a condição para aplicar a multa foi acrescentada.",
      conhecimento: "No desastre ferroviário previsto no art. 260, § 1º, a multa independe da intenção de obter vantagem econômica."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Natureza da infração por falta de parada",
      dificuldade: 5,
      raciocinio: "Identifique a conduta exigida antes dos trilhos e a gravidade atribuída à omissão.",
      enunciado: "O condutor que, sem trem à vista, reduz a velocidade e transpõe a linha férrea sem imobilizar o veículo antes dos trilhos comete infração de natureza grave, punível com multa.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 212 do CTB exige parada antes de cruzar a linha férrea. Reduzir a velocidade não cumpre essa obrigação, mesmo com a linha livre. A infração é gravíssima e a penalidade é multa.",
      pegadinha: "A multa está prevista, mas a infração foi classificada um grau abaixo do devido.",
      conhecimento: "Transpor a linha férrea sem parar antes é infração gravíssima punida com multa."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Passagem de nível em pista própria de bonde",
      dificuldade: 5,
      raciocinio: "Observe o plano do cruzamento e a existência de pista própria para o bonde.",
      enunciado: "O cruzamento de uma via com trilhos de bonde em pista própria, no mesmo plano, constitui passagem de nível para fins do CTB, ainda que ali não circulem trens.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O Anexo I do CTB inclui na definição o encontro de uma via com uma linha férrea ou com trilhos de bonde em pista própria. Em ambos os casos, as vias se cruzam na mesma altura. A circulação de trens é dispensável na segunda hipótese.",
      pegadinha: "A pista própria do bonde é o detalhe que permite enquadrar o cruzamento.",
      conhecimento: "O cruzamento no mesmo plano com trilho de bonde em pista própria é passagem de nível."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Conselhos de usuários ferroviários",
      dificuldade: 5,
      raciocinio: "Identifique o regime de exploração abrangido pelo dever de estimular conselhos.",
      enunciado: "A Lei 10.233/2001 atribui à ANTT o dever de estimular a formação de conselhos de usuários em cada ferrovia explorada em regime privado para a defesa de interesses ligados aos serviços prestados.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 25, parágrafo único, da Lei 10.233/2001 dirige esse dever da agência de transportes terrestres às ferrovias exploradas em regime público. Os conselhos defendem os interesses de quem usa os serviços. A afirmação estende o dever ao regime privado.",
      pegadinha: "A finalidade do conselho foi mantida, mas o regime de exploração foi trocado.",
      conhecimento: "A ANTT deve estimular a formação de conselhos de usuários em cada ferrovia explorada em regime público."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Fiscalização dos ativos arrendados",
      dificuldade: 5,
      raciocinio: "Verifique se a cooperação também alcança a reposição dos bens usados na ferrovia.",
      enunciado: "A ANTT pode fiscalizar por meio de convênio de cooperação o cumprimento de cláusulas contratuais que obriguem a concessionária ferroviária a repor bens arrendados.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 25, IV, da Lei 10.233/2001 permite à agência de transportes terrestres fiscalizar diretamente ou por convênio, que é um acordo de cooperação. A fiscalização inclui a manutenção e a reposição dos bens arrendados, cedidos para uso mediante pagamento.",
      pegadinha: "A fiscalização por convênio também alcança os bens usados na prestação do serviço.",
      conhecimento: "A ANTT pode fiscalizar por convênio as obrigações de manutenção e reposição dos bens ferroviários arrendados."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Vinculação de contratos ferroviários",
      dificuldade: 5,
      raciocinio: "Confira se a agência tem faculdade ou dever de vincular os contratos.",
      enunciado: "Na exploração indireta de ferrovia, a Lei 10.233/2001 impõe à ANTT a vinculação do contrato de exploração ao de arrendamento de ativos, caso ambos sejam celebrados.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 25, I, da Lei 10.233/2001 permite à agência de transportes terrestres vincular o contrato de exploração ao de arrendamento de bens ou ao de concessão de uso. Mesmo que os dois contratos existam, a agência tem a opção de vinculá-los.",
      pegadinha: "A possibilidade de vincular os contratos foi apresentada como obrigação.",
      conhecimento: "A vinculação do contrato de exploração indireta ao de arrendamento de ativos é facultativa para a ANTT."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Patrimônio histórico ferroviário operacional",
      dificuldade: 5,
      raciocinio: "Confira se a destinação cultural afasta o uso operacional do bem.",
      enunciado: "Se uma estação de valor histórico abrangida pela Lei 11.483/2007 estiver classificada como operacional, o órgão responsável por sua preservação poderá, a seu critério, dispensar o compartilhamento para uso ferroviário.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 9º da Lei 11.483/2007 atribui ao órgão de proteção do patrimônio a guarda e a administração desses bens. Se o bem for operacional, ou seja, destinado à atividade ferroviária, o § 1º obriga o órgão a garantir seu uso compartilhado. Não há liberdade para dispensar o compartilhamento.",
      pegadinha: "A finalidade cultural não elimina o dever ligado à classificação operacional do bem.",
      conhecimento: "O órgão que administra o bem histórico operacional deve garantir seu compartilhamento para uso ferroviário."
    },
    {
      topico: "Ferrovias federais",
      subassunto: "Valor jurídico do boletim da segurança metroviária",
      dificuldade: 5,
      raciocinio: "Distinga o dever de encaminhar o boletim da necessidade de fazer novo registro.",
      enunciado: "Em caso de crime em estação de metrô, o boletim lavrado pelo corpo de segurança metroviária e encaminhado à autoridade policial competente equipara-se ao registro policial de ocorrência para todos os fins de direito.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 5º da Lei 6.149/1974 manda a equipe de segurança documentar o fato e encaminhar o boletim à autoridade policial. O parágrafo único dá ao documento o mesmo valor jurídico do registro policial. A equivalência vale para todos os efeitos legais.",
      pegadinha: "O encaminhamento obrigatório à polícia não reduz o boletim a um relato interno.",
      conhecimento: "O boletim previsto na lei de segurança metroviária equivale ao registro policial de ocorrência para todos os fins legais."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Marítimos e fluviários",
      dificuldade: 5,
      raciocinio: "Compare o enquadramento dos tripulantes que operam em lagos e em lagoas.",
      enunciado: "Para fins de classificação dos aquaviários, os tripulantes que operam embarcações de carga classificadas para navegação interior em lagoas integram, assim como os que as operam em lagos, o grupo dos fluviários.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 1º, I e II, do regulamento aprovado pelo Decreto 2.596/1998 separa os dois casos. Os tripulantes de carga que operam em lagos são fluviários. Os que operam em lagoas são marítimos, mesmo em navegação interior.",
      pegadinha: "A semelhança entre os nomes dos locais esconde a diferença de grupo profissional.",
      conhecimento: "Na navegação interior, o regulamento inclui lagoas no grupo dos marítimos e lagos no dos fluviários."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Inspeção naval e ordem de arribada",
      dificuldade: 5,
      raciocinio: "Verifique se o risco decorrente da falha documental permite impor uma escala.",
      enunciado: "Se a inspeção naval constatar que a documentação irregular de embarcação estrangeira representa ameaça à segurança do tráfego aquaviário, poderá ser ordenada sua arribada em porto nacional.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 5º, IV, da Lei 9.537/1997 permite impor a entrada em porto nacional, chamada de arribada. Se a falha nos documentos já gera a ameaça, dispensa-se a prova de que a embarcação também opera em condições precárias.",
      pegadinha: "A ordem de entrar em porto nacional é uma das medidas possíveis, assim como a de não entrar.",
      conhecimento: "Uma irregularidade documental que gere risco à navegação pode justificar a ordem de arribada de embarcação estrangeira."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Concessão da operação de eclusa",
      dificuldade: 5,
      raciocinio: "Verifique se a competência para contratar depende da execução prévia de obra pública.",
      enunciado: "Em rio de domínio da União, cabe à ANTAQ celebrar o contrato de concessão do serviço de operação de eclusa mesmo quando a concessão não for precedida da execução de obra pública.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "A eclusa permite à embarcação passar de um nível de água para outro. O art. 27, XXVIII, da Lei 10.233/2001 atribui à ANTAQ a contratação da operação em águas da União. A lei abrange a concessão com ou sem obra pública prévia.",
      pegadinha: "A execução de obra não é condição para a agência contratar a operação.",
      conhecimento: "A ANTAQ celebra a concessão da operação de eclusas em águas da União independentemente de obra pública prévia."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Defesa contra auto de infração",
      dificuldade: 5,
      raciocinio: "Compare a contagem do prazo de defesa com a do prazo para pagar a multa.",
      enunciado: "Na apuração de infração à Lei de Segurança do Tráfego Aquaviário, o prazo de defesa do autuado, contado do recebimento da cópia do auto de infração, é de quinze dias corridos.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 23, § 1º, da Lei 9.537/1997 dá quinze dias úteis para a defesa a partir do recebimento do auto. Os quinze dias corridos do art. 32 são para pagar a multa e contam da intimação.",
      pegadinha: "Os dois prazos têm o mesmo número de dias, mas a contagem muda.",
      conhecimento: "O autuado dispõe de quinze dias úteis a partir do recebimento do auto para apresentar defesa."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Cabotagem com trecho fluvial",
      dificuldade: 5,
      raciocinio: "Considere a localização dos pontos extremos e as vias percorridas na mesma viagem.",
      enunciado: "O transporte de mercadorias entre dois pontos do território nacional pode caracterizar navegação de cabotagem ainda que a embarcação percorra, depois do trecho marítimo, um rio até o destino final.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 2º, IX, da Lei 9.432/1997 admite que a cabotagem combine mar e vias interiores. Os dois pontos ficam no País e parte da viagem é marítima. A chegada por rio se enquadra nessa combinação.",
      pegadinha: "A via de chegada, isoladamente, não define a modalidade da viagem.",
      conhecimento: "A cabotagem entre pontos nacionais pode combinar trechos marítimos e interiores."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Apoio à repressão de delitos em hidrovias",
      dificuldade: 5,
      raciocinio: "Confira se os dois âmbitos de repercussão do delito precisam coexistir.",
      enunciado: "O apoio de inteligência da Marinha a órgãos federais na repressão a delito cometido com uso de águas interiores exige, nos termos da LC 97/1999, repercussão simultaneamente nacional e internacional.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 17, V, da LC 97/1999 admite repercussão nacional ou internacional. Basta uma delas para atender a esse requisito. O apoio de inteligência, que envolve análise de informações, é uma das formas de cooperação previstas.",
      pegadinha: "A exigência conjunta excluiria delitos de repercussão exclusivamente nacional.",
      conhecimento: "Quando necessário, a Marinha pode apoiar órgãos federais contra delitos de repercussão nacional ou internacional que envolvam águas interiores."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Aprovação do plano de segurança portuária",
      dificuldade: 5,
      raciocinio: "Distinga o parecer técnico da aprovação que antecede o início das operações.",
      enunciado: "Para o início das operações de nova instalação portuária, o parecer conclusivo favorável da Cesportos sobre o estudo de risco e o plano de segurança portuária dispensa a aprovação prévia da Conportos.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 11, XIX, do Decreto 9.861/2019 atribui à comissão estadual, a Cesportos, a emissão do parecer. Pelo art. 3º, X, iniciar a operação sem aprovação prévia da comissão nacional, a Conportos, é irregularidade a comunicar à ANTAQ. O parecer não substitui essa aprovação.",
      pegadinha: "Um parecer pode encerrar a análise da comissão estadual sem autorizar o início da operação.",
      conhecimento: "A Cesportos emite parecer e a Conportos aprova previamente os estudos de risco e planos de segurança de novas instalações portuárias."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Armador e exploração comercial",
      dificuldade: 5,
      raciocinio: "Identifique quem prepara a embarcação e por conta de quem ela navega.",
      enunciado: "Quem prepara uma embarcação para fins comerciais, em nome próprio e sob sua responsabilidade, pode ser considerado armador ainda que a embarcação navegue por conta de terceiro.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 2º, III, da Lei 9.537/1997 chama de armador quem prepara a embarcação para o comércio em seu nome e sob sua responsabilidade. Mesmo que a viagem corra por conta de outra pessoa, quem fez esse preparo pode ser o armador.",
      pegadinha: "A exploração da viagem por terceiro não afasta a condição de armador.",
      conhecimento: "A condição de armador independe de a embarcação navegar por sua conta."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Reincidência na condução sob efeito de álcool",
      dificuldade: 5,
      raciocinio: "Procure a consequência específica da repetição antes de aplicar a regra geral de cálculo.",
      enunciado: "O aquaviário que reincidir, após oito meses, na condução de embarcação em embriaguez ficará sujeito à suspensão da habilitação pelo dobro do prazo inicial, se nenhum dos fatos constituir crime.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 23, I, do regulamento aprovado pelo Decreto 2.596/1998 prevê suspensão de até 120 dias na primeira infração. Na reincidência, prevê cancelamento do certificado. Essa regra afasta a duplicação prevista no art. 10 para os casos sem disciplina própria.",
      pegadinha: "A segunda infração muda a espécie da pena, em vez de ampliar a duração da suspensão.",
      conhecimento: "Reincidir na condução em embriaguez em até doze meses, sem que o fato seja crime, sujeita o infrator ao cancelamento da habilitação."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Coordenação da fiscalização em águas interiores",
      dificuldade: 5,
      raciocinio: "Identifique quando a lei exige atuação coordenada e com qual esfera do Executivo.",
      enunciado: "A atribuição subsidiária da Marinha de fiscalizar o cumprimento de leis em águas interiores pode exigir coordenação com órgão do Poder Executivo estadual em razão de competência específica desse órgão.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 17, IV, da LC 97/1999 inclui a fiscalização em águas interiores entre as tarefas complementares da Marinha. A coordenação pode envolver o Executivo federal ou estadual. Ela é exigida quando as atribuições próprias de outro órgão a tornam necessária.",
      pegadinha: "O caráter federal da Marinha não restringe a coordenação aos órgãos da União.",
      conhecimento: "A Marinha coordena a fiscalização com órgãos do Executivo federal ou estadual quando competências específicas o exigirem."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Sanção por poluição apurada em inquérito",
      dificuldade: 5,
      raciocinio: "Verifique em que hipótese a sanção pode anteceder a decisão final sobre o acidente.",
      enunciado: "Constatada em inquérito administrativo sobre acidente da navegação uma infração por poluição das águas, a aplicação da sanção da Lei 9.537/1997 pode preceder a decisão final do Tribunal Marítimo.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 33, parágrafo único, da Lei 9.537/1997 manda aguardar a decisão final para punir infrações descobertas nesse inquérito. A poluição das águas é a exceção. Continua necessário assegurar a defesa prevista no art. 22.",
      pegadinha: "A dispensa de espera pela decisão final não elimina o direito de defesa.",
      conhecimento: "A sanção por poluição das águas pode anteceder a decisão final do Tribunal Marítimo sobre o acidente."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Apoio portuário e apoio marítimo",
      dificuldade: 5,
      raciocinio: "Considere onde o serviço ocorre e a atividade da instalação atendida.",
      enunciado: "Uma embarcação que leva suprimentos de um terminal a uma plataforma de pesquisa de hidrocarbonetos na zona econômica exclusiva realiza navegação de apoio portuário.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 2º, VIII, da Lei 9.432/1997 classifica esse abastecimento como apoio marítimo. Trata-se de suporte à pesquisa de recursos como petróleo e gás. Pelo inciso VII, o apoio portuário ocorre exclusivamente em portos e terminais.",
      pegadinha: "O ponto de partida no terminal não transforma o abastecimento da plataforma em apoio portuário.",
      conhecimento: "O suporte logístico à pesquisa de hidrocarbonetos em plataforma na zona econômica exclusiva é apoio marítimo."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Recusa do serviço pelo prático",
      dificuldade: 5,
      raciocinio: "Distinga a recusa do serviço do descumprimento das normas de execução.",
      enunciado: "Em caso de primeira recusa do prático em prestar o serviço de praticagem, a suspensão do certificado de habilitação fica limitada a cento e vinte dias.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 25, I, do regulamento aprovado pelo Decreto 2.596/1998 prevê até doze meses de suspensão pela recusa. O limite de 120 dias aparece no inciso II para o descumprimento das normas de praticagem. A recusa tem regra própria.",
      pegadinha: "O limite de 120 dias pertence à outra infração atribuída ao prático.",
      conhecimento: "A primeira recusa do prático em prestar o serviço sujeita-o a suspensão de até doze meses."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Livro de registro de óleo",
      dificuldade: 5,
      raciocinio: "Confira a arqueação bruta do navio e a finalidade do óleo a bordo.",
      enunciado: "Um navio de arqueação bruta 51 que transporta apenas grãos e utiliza óleo para propulsão deve manter a bordo livro de registro de óleo, que pode ser requisitado pelo órgão regulador da indústria do petróleo.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 10 da Lei 9.966/2000 alcança navios com arqueação bruta superior a 50 que usam óleo para se mover. A arqueação é uma medida do porte do navio. Mesmo sem óleo como carga, o navio deve ter o livro e apresentá-lo se o órgão regulador o requisitar.",
      pegadinha: "O uso de óleo como combustível também gera a obrigação de registro.",
      conhecimento: "Navio com arqueação bruta acima de 50 que usa óleo para propulsão deve ter a bordo o livro de registro de óleo."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Tabelamento dos preços de praticagem",
      dificuldade: 5,
      raciocinio: "Distinga a obrigação de manter o serviço disponível da regra de formação dos preços.",
      enunciado: "Ao examinar o tabelamento da praticagem por decreto, o STJ admitiu a fixação ordinária de preços máximos por zona, desde que as partes pudessem negociar valores inferiores ao teto.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "No REsp 1.662.196, o STJ rejeitou o tabelamento geral de preços máximos. O art. 15-A, §§ 2º e 3º, da Lei 9.537/1997 prevê livre negociação como regra. A fixação pela autoridade marítima é excepcional e temporária.",
      pegadinha: "Permitir descontos abaixo do teto não torna o tabelamento uma medida ordinária.",
      conhecimento: "A obrigação de manter a praticagem disponível não autoriza a fixação rotineira de preços máximos."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Carga perigosa e excesso de carga",
      dificuldade: 5,
      raciocinio: "Compare os limites das suspensões previstas para cada infração de transporte.",
      enunciado: "Sem reincidência, o prazo máximo de suspensão da habilitação pelo transporte irregular de carga perigosa em embarcação corresponde à metade do previsto para o transporte com excesso de carga.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 22, I e III, do regulamento aprovado pelo Decreto 2.596/1998 permite aplicar multa ou suspensão. Se a escolha for suspender, o limite é de trinta dias para carga perigosa em desacordo com as normas. Para excesso de carga, chega a sessenta dias.",
      pegadinha: "A periculosidade da carga não implica o maior prazo de suspensão entre essas duas infrações.",
      conhecimento: "Os limites de suspensão são de trinta dias para carga perigosa irregular e sessenta dias para excesso de carga, sem reincidência."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Dispensa de praticagem para empurrador",
      dificuldade: 5,
      raciocinio: "Cruze a bandeira e a classificação da embarcação com o limite de arqueação.",
      enunciado: "Em zona de praticagem, um empurrador de bandeira nacional com arqueação bruta de 650, classificado para operar exclusivamente na navegação interior, pode prescindir do serviço de prático.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 13, § 6º, II, da Lei 9.537/1997 dispensa o empurrador nas condições descritas. A arqueação bruta mede o porte da embarcação pelo volume interno. Mesmo acima de 500, vale a dispensa da assessoria do prático nas manobras.",
      pegadinha: "O limite geral de 500 admite exceção ligada ao tipo de embarcação, à bandeira e à classificação.",
      conhecimento: "O empurrador de bandeira nacional classificado só para navegação interior é dispensado da praticagem independentemente da arqueação."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Sinistro culposo em transporte fluvial público",
      dificuldade: 5,
      raciocinio: "Identifique se a embarcação de transporte público tem enquadramento penal próprio.",
      enunciado: "Se a conduta culposa de um agente causar o naufrágio de embarcação de transporte público fluvial, sem lesões ou mortes, incidirá a pena de detenção de três meses a um ano prevista para desastre em outro meio de transporte público.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 261, § 3º, do Código Penal prevê detenção de seis meses a dois anos quando alguém causa o naufrágio por descuido. A pena de três meses a um ano está no art. 262, § 2º, para outro meio de transporte público. Sem lesão ou morte, não incide o art. 263.",
      pegadinha: "O uso público do barco não afasta a regra penal específica das embarcações.",
      conhecimento: "O naufrágio culposo sem vítimas em transporte fluvial público segue a pena do art. 261, § 3º, do Código Penal."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Participação da ANTAQ nas normas de segurança",
      dificuldade: 5,
      raciocinio: "Distinga a consulta obrigatória do poder de aprovar a norma.",
      enunciado: "O estabelecimento de normas de segurança da navegação com repercussão econômica e operacional na prestação de serviços de transporte aquaviário depende de anuência prévia da ANTAQ.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 27, § 2º, da Lei 10.233/2001 exige que a ANTAQ seja consultada nessa situação. Anuência significa concordância. Ouvir a agência é obrigatório, mas o dispositivo não exige que ela concorde.",
      pegadinha: "A participação obrigatória da agência não lhe dá poder de veto.",
      conhecimento: "Normas de segurança com impacto econômico e operacional no serviço de transporte aquaviário exigem consulta à ANTAQ."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Reuniões das comissões de segurança portuária",
      dificuldade: 5,
      raciocinio: "Separe a iniciativa do pedido da competência para mudar a frequência das reuniões.",
      enunciado: "Uma Cesportos pode solicitar, mediante justificativa, que a Conportos altere a periodicidade mensal das reuniões ordinárias daquela comissão de segurança portuária.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 13 do Decreto 9.861/2019 prevê reuniões mensais para cada comissão estadual, a Cesportos. O § 1º permite que a comissão nacional, a Conportos, mude a frequência a pedido justificado da interessada. O pedido, por si só, não altera o calendário.",
      pegadinha: "A comissão que pede a mudança não é a que decide sobre ela.",
      conhecimento: "A Conportos pode mudar a frequência das reuniões ordinárias de uma Cesportos a pedido justificado desta."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Substituição do comandante impedido",
      dificuldade: 5,
      raciocinio: "Confira quem define a ordem de substituição entre os tripulantes.",
      enunciado: "Se o comandante de embarcação mercante ficar impedido durante viagem fluvial, assumirá o comando outro tripulante, observada a precedência hierárquica dos cargos e funções fixada pelo armador.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 11 da Lei 9.537/1997 manda seguir a ordem de prioridade dos cargos e funções a bordo. A autoridade marítima estabelece essa ordem. O armador, que prepara a embarcação para o comércio, não faz essa escolha.",
      pegadinha: "A gestão comercial da embarcação não dá poder para definir a ordem de sucessão no comando.",
      conhecimento: "A autoridade marítima fixa a ordem hierárquica que rege a substituição do comandante impedido."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Embriaguez e uso de entorpecente",
      dificuldade: 5,
      raciocinio: "Verifique se a ameaça grave integra a hipótese de agravamento ou tem previsão própria.",
      enunciado: "Para agravar a penalidade por infração às normas de segurança do tráfego aquaviário, tanto a embriaguez alcoólica quanto o uso de outra substância entorpecente dispensam a comprovação de grave ameaça à integridade física de pessoas.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "Pelo art. 30, III, da Lei 9.537/1997, a embriaguez ou o uso de outra substância entorpecente ou tóxica pode aumentar a pena. A ameaça grave consta separadamente no inciso IV. Não é preciso reunir as duas circunstâncias.",
      pegadinha: "A ameaça grave é outra agravante, sem função de requisito para a primeira.",
      conhecimento: "A embriaguez e o uso de entorpecente podem agravar a pena independentemente de grave ameaça física."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Navegação interior de percurso internacional",
      dificuldade: 5,
      raciocinio: "Verifique a via utilizada e os requisitos para participação de embarcação estrangeira.",
      enunciado: "A exploração de rota internacional de carga inteiramente fluvial por embarcação estrangeira, na modalidade de navegação interior, exige reciprocidade e observância dos acordos firmados pela União.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 2º, X, da Lei 9.432/1997 admite navegação interior em percurso internacional. O art. 6º exige acordo da União e reciprocidade, ou seja, tratamento equivalente entre os envolvidos. A rota fluvial internacional se sujeita a ambas as condições.",
      pegadinha: "Cruzar a fronteira não exclui a classificação como navegação interior.",
      conhecimento: "A participação estrangeira na navegação interior internacional deve seguir os acordos da União e respeitar a reciprocidade."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Linha de base do mar territorial",
      dificuldade: 5,
      raciocinio: "Identifique se a configuração da costa altera a referência para medir a faixa marítima.",
      enunciado: "No trecho em que uma franja de ilhas acompanha a costa em sua proximidade imediata, as doze milhas marítimas do mar territorial são medidas seguindo-se o contorno da linha de baixa-mar do litoral continental.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 1º da Lei 8.617/1993 usa como regra a linha de baixa-mar, que marca o recuo da maré. Para essa sequência de ilhas junto à costa, o parágrafo único manda ligar pontos apropriados por linhas retas. A largura continua em doze milhas, mas a referência muda.",
      pegadinha: "A exceção altera o ponto de partida da medição e preserva a largura da faixa.",
      conhecimento: "Uma franja de ilhas imediatamente próxima à costa exige o método das linhas de base retas para medir o mar territorial."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Guarda de embarcação apreendida",
      dificuldade: 5,
      raciocinio: "Diferencie a escolha do responsável pela guarda da ordem de cobrança das despesas.",
      enunciado: "Se a autoridade marítima designar o armador para guardar embarcação apreendida, ele passará a responder pelas despesas de recolhimento e guarda antes do proprietário, caso sejam pessoas distintas.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 17, § 1º, da Lei 9.537/1997 permite que o armador guarde a embarcação. O art. 18 põe o proprietário em primeiro lugar na cobrança, seguido do armador e do preposto, que é o representante. A designação para a guarda não muda essa ordem.",
      pegadinha: "Receber a embarcação em guarda não implica ocupar o primeiro lugar na cobrança.",
      conhecimento: "Pelas despesas de recolhimento e guarda respondem, nessa ordem, proprietário, armador e preposto."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Encalhe e finalidade de lucro",
      dificuldade: 5,
      raciocinio: "Verifique se o encalhe é sinistro e se a multa depende de ganho efetivo.",
      enunciado: "Quem, visando a lucro de terceiro, expõe dolosamente a perigo embarcação própria com passageiros e causa seu encalhe, sem lesões ou mortes, sujeita-se à reclusão de quatro a doze anos e à multa, ainda que o ganho não se concretize.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 261 do Código Penal alcança a própria embarcação. O encalhe, que deixa o barco preso ao fundo, é sinistro previsto no § 1º e eleva a pena para quatro a doze anos. Pelo § 2º, a multa incide já pela intenção de obter ganho próprio ou de terceiro.",
      pegadinha: "A multa depende da finalidade de lucro, sem exigir o recebimento da vantagem.",
      conhecimento: "No crime doloso com encalhe, a intenção de obter vantagem econômica para terceiro basta para somar multa à reclusão."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Cálculo da multa por reincidência",
      dificuldade: 5,
      raciocinio: "Conte as repetições da mesma conduta e confira se há regra especial.",
      enunciado: "Se um condutor cometer a mesma infração de tráfego aquaviário três vezes em dez meses, a multa pela terceira ocorrência corresponderá ao triplo do valor básico, ressalvada regra específica de cálculo.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 10 do regulamento aprovado pelo Decreto 2.596/1998 considera reincidência repetir a mesma infração em até doze meses. Pelo parágrafo único, a primeira repetição dobra a multa e a segunda a triplica, salvo regra própria. A terceira ocorrência é a segunda repetição.",
      pegadinha: "O multiplicador incide sobre a pena básica, sem dobrar de novo a multa já duplicada.",
      conhecimento: "Na segunda repetição da mesma infração em doze meses, a multa é triplicada, salvo previsão específica."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Áreas de polícia marítima no porto organizado",
      dificuldade: 5,
      raciocinio: "Diferencie quem delimita a área de quem coordena o trabalho.",
      enunciado: "Dentro da área do porto organizado, a delimitação dos espaços destinados à inspeção sanitária e à polícia marítima cabe à autoridade marítima, sob coordenação da administração do porto.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 18, I, b, da Lei 12.815/2013 atribui a delimitação à administração do porto. A autoridade marítima coordena o trabalho. A afirmação inverte essas funções.",
      pegadinha: "O nome da área de polícia marítima pode induzir à troca do executor pelo coordenador.",
      conhecimento: "A administração do porto delimita as áreas de inspeção sanitária e de polícia marítima sob coordenação da autoridade marítima."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Autoridade marítima e Marinha Mercante",
      dificuldade: 5,
      raciocinio: "Confira quem exerce a função e qual interesse delimita o controle da atividade mercante.",
      enunciado: "O Comandante da Marinha atua como autoridade marítima também na orientação e no controle das atividades correlatas às da Marinha Mercante, no que interessarem à defesa nacional.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 17, I, da LC 97/1999 inclui nessa tarefa tanto a navegação comercial quanto as atividades ligadas a ela. O limite é o interesse da defesa nacional. O parágrafo único designa o Comandante da Marinha como autoridade marítima para esse fim.",
      pegadinha: "A competência alcança atividades relacionadas à navegação comercial, mesmo que não consistam em transportar carga ou passageiros.",
      conhecimento: "O Comandante da Marinha é a autoridade marítima para os assuntos do art. 17, inclusive o controle da atividade mercante ligado à defesa nacional."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Travessia entre ilha e margem",
      dificuldade: 5,
      raciocinio: "Observe se o limite de distância inclui o valor exato indicado na lei.",
      enunciado: "Uma linha regular de carga entre uma ilha e a margem de uma baía, sem ligação com rodovia ou ferrovia, enquadra-se na hipótese legal de travessia entre ilha e margem se o percurso medir exatamente onze milhas náuticas.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 2º, XIV, c, da Lei 9.432/1997 exige distância inferior a onze milhas náuticas para a ligação entre ilha e margem. Um percurso de exatamente onze milhas fica fora dessa hipótese.",
      pegadinha: "O limite de onze milhas não inclui a distância igual a ele.",
      conhecimento: "Na ligação entre ilha e margem de baía, a hipótese específica de travessia exige percurso inferior a onze milhas náuticas."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Fiscalização delegada em praia fluvial",
      dificuldade: 5,
      raciocinio: "Separe a competência para multar da competência para suspender a habilitação.",
      enunciado: "Delegada ao município a fiscalização de embarcações que ponham banhistas em risco nas proximidades de praia fluvial, caberá ao órgão municipal suspender a habilitação do condutor por infração às normas de tráfego.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 6º da Lei 9.537/1997 permite essa delegação. Para essas infrações, o art. 31 reserva ao órgão municipal a aplicação da multa. A suspensão cabe à autoridade indicada pela autoridade marítima.",
      pegadinha: "A delegação da fiscalização não transfere todas as penas.",
      conhecimento: "Nas áreas próximas às praias, a delegação permite ao órgão municipal aplicar a multa prevista na lei de segurança do tráfego aquaviário."
    },
    {
      topico: "Hidrovias federais",
      subassunto: "Apreensão cautelar do certificado",
      dificuldade: 5,
      raciocinio: "Separe a apreensão do documento da suspensão da habilitação.",
      enunciado: "Para resguardar a vida humana e a segurança da navegação, a autoridade marítima pode apreender liminarmente o certificado de habilitação, ainda que não tenha sido aplicada a pena de suspensão.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 16, I, da Lei 9.537/1997 trata a apreensão como medida administrativa. O art. 21, parágrafo único, permite adotá-la de imediato para afastar o risco. A suspensão é uma pena distinta, prevista no art. 25, II.",
      pegadinha: "A retirada imediata do certificado não equivale à aplicação antecipada da suspensão.",
      conhecimento: "A autoridade marítima pode apreender o certificado de imediato para proteger a vida humana e a segurança da navegação."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Coordenação da escolta de autoridades",
      dificuldade: 5,
      raciocinio: "Distinga quem executa a escolta de quem coordena a operação.",
      enunciado: "Ao executar a escolta de diplomata estrangeiro em rodovia federal, a PRF assume, em razão de sua circunscrição sobre a via, a coordenação das medidas de segurança do deslocamento.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 1º, VIII, do Decreto 1.655/1995 prevê que a PRF planeje e execute a escolta quando necessário. A coordenação cabe ao órgão competente. O simples fato de o trajeto passar por rodovia federal não define quem coordena.",
      pegadinha: "O poder de policiar o trecho parece bastar para assumir o comando da escolta.",
      conhecimento: "A PRF executa a escolta de autoridades sob a coordenação do órgão competente."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Interdição por violação de normas de vizinhança",
      dificuldade: 5,
      raciocinio: "Identifique o fundamento da interdição e verifique se exige bloqueio da pista.",
      enunciado: "A PRF pode promover a interdição de obra não autorizada que viole as normas de vizinhança de rodovia federal, ainda que a obra não impeça a circulação de veículos.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 1º, VII, do Decreto 1.655/1995 manda a PRF fiscalizar também as regras de uso dos imóveis vizinhos à via. A falta de autorização permite interditar a obra nessa hipótese. A pista pode estar livre.",
      pegadinha: "A garantia de circulação e o controle das obras vizinhas aparecem no mesmo inciso.",
      conhecimento: "A interdição por descumprimento das regras de vizinhança independe de obstrução da pista."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Credenciamento e fiscalização da escolta",
      dificuldade: 5,
      raciocinio: "Compare o objeto do credenciamento com o alcance das medidas de segurança.",
      enunciado: "Em rodovia federal, a PRF pode adotar medidas de segurança relativas ao transporte de uma turbina indivisível mesmo que o serviço de escolta já tenha sido credenciado pelo próprio órgão.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 1º, VI, do Decreto 1.655/1995 dá à PRF o poder de credenciar serviços de escolta. Também permite fiscalizar o transporte da carga que não pode ser dividida e adotar medidas de segurança. O credenciamento da escolta preserva esses poderes.",
      pegadinha: "A autorização para prestar a escolta pode parecer suficiente para afastar o controle sobre a carga.",
      conhecimento: "A PRF credencia a escolta e pode adotar medidas de segurança sobre o transporte de cargas indivisíveis."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Convênio e autoridade de trânsito",
      dificuldade: 5,
      raciocinio: "Verifique se o convênio cria a competência ou serve para cooperar.",
      enunciado: "Em trecho urbano de rodovia federal, o exercício dos poderes de autoridade de polícia de trânsito pela PRF pressupõe convênio específico com o órgão municipal de trânsito.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 1º, II, do Decreto 1.655/1995 atribui à PRF poderes de fiscalização nas rodovias federais. O mesmo inciso permite firmar convênios com órgãos semelhantes. Entrar na área urbana não torna o acordo obrigatório.",
      pegadinha: "A previsão de convênio aparece ao lado dos poderes de fiscalização.",
      conhecimento: "O poder de polícia de trânsito da PRF em rodovia federal independe de convênio municipal."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Repressão ao descaminho",
      dificuldade: 5,
      raciocinio: "Compare a competência constitucional da Polícia Federal com a ressalva em favor dos demais órgãos.",
      enunciado: "Em rodovia federal, a PRF pode atuar diretamente na repressão ao descaminho, ainda que a Constituição atribua expressamente à Polícia Federal a repressão a esse delito.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 1º, II, da Constituição preserva a atuação dos demais órgãos em suas áreas. O art. 1º, X, do Decreto 1.655/1995 autoriza a PRF a reprimir o descaminho. Um exemplo é usar fraude para evitar o pagamento do imposto devido na entrada de uma mercadoria.",
      pegadinha: "Uma atribuição expressa da Polícia Federal pode parecer exclusiva.",
      conhecimento: "A competência da Polícia Federal para reprimir o descaminho preserva a atuação da PRF nas rodovias federais."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Titular do direito de acesso",
      dificuldade: 5,
      raciocinio: "Confira a categoria funcional a que o decreto dá a prerrogativa.",
      enunciado: "O servidor administrativo da PRF que acompanhe uma fiscalização rodoviária tem, por força de sua própria identidade funcional, o mesmo direito de franco acesso conferido aos policiais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 2º do Decreto 1.655/1995 trata da identidade funcional dos servidores policiais. É a eles que o documento dá livre acesso aos locais fiscalizados pelo órgão. Acompanhar a equipe não estende essa garantia ao servidor administrativo.",
      pegadinha: "Trabalhar no órgão e ocupar cargo policial são condições distintas.",
      conhecimento: "O direito de acesso previsto no decreto é atribuído ao portador da identidade funcional de servidor policial da PRF."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Intercâmbio policial entre países",
      dificuldade: 5,
      raciocinio: "Compare a extensão territorial das atribuições da Primeira Classe e da Classe Especial.",
      enunciado: "Na carreira de policial rodoviário federal, a articulação com outras organizações policiais integra as atribuições gerais da Primeira Classe tanto em âmbito nacional quanto internacional.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 2º-A, § 1º, I e II, da Lei 9.654/1998 distingue os dois níveis de atuação. A Primeira Classe faz essa articulação em âmbito nacional. A Classe Especial também atua no plano internacional.",
      pegadinha: "A atividade é a mesma, mas o alcance muda de uma classe para outra.",
      conhecimento: "A lei inclui o intercâmbio policial internacional entre as atribuições gerais da Classe Especial."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Permuta antes do terceiro ano",
      dificuldade: 5,
      raciocinio: "Observe o peso da palavra “preferencialmente” na regra de lotação.",
      enunciado: "A permanência de apenas dois anos na primeira lotação de policial rodoviário federal não constitui, por si só, impedimento legal à sua remoção por permuta com outro servidor da carreira.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 3º, § 4º, da Lei 9.654/1998 dá preferência à permanência por pelo menos três anos na primeira unidade. A permuta é a troca de lotação entre servidores. A lei admite essa via sem impor uma espera obrigatória de três anos.",
      pegadinha: "A expressão “período mínimo” pode esconder o caráter preferencial da permanência.",
      conhecimento: "A preferência por três anos na primeira lotação não impede, por si só, a remoção anterior por permuta."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Socorro a vítimas após promoção",
      dificuldade: 5,
      raciocinio: "Verifique se as funções de uma classe se somam às da anterior.",
      enunciado: "O policial rodoviário federal promovido à Segunda Classe pode ser escalado para o salvamento de vítimas de acidente em rodovia federal sem que isso configure, por si só, desvio de função.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 1º, IV, do Decreto 1.655/1995 inclui o salvamento entre as tarefas da PRF. Pelo art. 2º-A, § 1º, III e IV, da Lei 9.654/1998, a Segunda Classe mantém as tarefas da Terceira. O socorro continua dentro das funções do policial promovido.",
      pegadinha: "A promoção acrescenta tarefas de controle e preserva as atividades de socorro.",
      conhecimento: "A Segunda Classe acumula suas atribuições com as da Terceira, inclusive o socorro às vítimas."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Preferência para funções de confiança",
      dificuldade: 5,
      raciocinio: "Confira o alcance da ressalva por interesse da administração.",
      enunciado: "A lei da carreira da PRF admite, por interesse da administração, exceção à preferência por servidores exemplares das classes finais nos cargos em comissão, mas não nas funções de confiança.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 8º da Lei 9.654/1998 dá preferência a policiais das classes finais com conduta exemplar tanto para cargos em comissão quanto para funções de confiança. Nos dois casos, o interesse da administração permite abrir exceção.",
      pegadinha: "A distinção entre os dois postos não muda a exceção prevista na lei da carreira.",
      conhecimento: "A ressalva por interesse da administração vale para cargos em comissão e funções de confiança da PRF."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Exploração de infraestrutura delegada",
      dificuldade: 5,
      raciocinio: "Identifique as formas de exploração disponíveis ao município que recebeu a delegação.",
      enunciado: "O município que receba por delegação a infraestrutura de um trecho rodoviário do Sistema Federal de Viação pode explorá-la por arrendamento à iniciativa privada, observada a legislação federal.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 5º da Lei 12.379/2011 inclui a exploração da via entre as tarefas de administração. O art. 6º, § 2º, permite que o município arrende a estrutura recebida por delegação. Isso significa ceder seu uso mediante pagamento.",
      pegadinha: "A delegação ao município pode parecer exigir que ele próprio opere a via.",
      conhecimento: "O município pode explorar a infraestrutura delegada diretamente ou por concessão, autorização ou arrendamento, respeitada a legislação federal."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Acesso a terminal ferroviário",
      dificuldade: 5,
      raciocinio: "Verifique se o destino da via prevalece sobre seu enquadramento pela direção.",
      enunciado: "Uma rodovia federal de orientação leste-oeste que não passa pela capital federal e dá acesso a um dos principais terminais ferroviários do Sistema Nacional de Viação classifica-se como rodovia de ligação.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 13, III e V, da Lei 12.379/2011 enquadra essa via como transversal pela direção leste-oeste. A categoria de ligação só se aplica quando a via não cabe nas quatro anteriores. O acesso ao terminal não muda a classificação.",
      pegadinha: "O destino é um dos previstos para vias de ligação, mas a orientação já permite classificar a rodovia.",
      conhecimento: "O enquadramento como via de ligação exige que a rodovia não seja radial, longitudinal, transversal ou diagonal."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Posição geográfica na numeração",
      dificuldade: 5,
      raciocinio: "Separe a informação de categoria da informação de localização.",
      enunciado: "Na identificação de uma rodovia federal diagonal, o primeiro algarismo indica a categoria, e os dois últimos exprimem sua posição em relação à capital estadual mais próxima e aos pontos cardeais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 14, I, “d”, e II, da Lei 12.379/2011 reserva o primeiro algarismo à categoria da via. Para os outros dois, a referência é a capital federal, em conjunto com os pontos cardeais. A proximidade de uma capital estadual não entra nesse critério.",
      pegadinha: "A referência geográfica é nacional mesmo quando a via fica longe da capital federal.",
      conhecimento: "Os dois últimos algarismos situam a rodovia em relação à capital federal e aos pontos cardeais."
    },
    {
      topico: "Competências da PRF nas rodovias",
      subassunto: "Ligação da capital federal a ponto periférico",
      dificuldade: 5,
      raciocinio: "Confira os destinos que permitem classificar uma rodovia como radial.",
      enunciado: "Uma rodovia do Subsistema Rodoviário Federal que parte da capital federal para ligá-la a um ponto periférico importante do País recebe o algarismo inicial zero, ainda que não alcance outra capital.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 13, I, da Lei 12.379/2011 admite dois destinos para uma radial. Pode ser uma capital estadual ou um ponto importante na periferia do País. Pelo art. 14, I, “a”, a numeração das radiais começa com zero.",
      pegadinha: "A ligação entre capitais é uma das possibilidades para a categoria radial.",
      conhecimento: "A rodovia radial parte da capital federal em qualquer direção para alcançar um dos destinos legais e tem numeração iniciada por zero."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Dano ambiental a bem de autarquia federal",
      dificuldade: 5,
      raciocinio: "Identifique a quem pertence o bem antes de exigir efeitos em mais de uma unidade da Federação.",
      enunciado: "A Polícia Federal pode apurar crime ambiental que danifique bem de autarquia federal sob administração civil, ainda que os efeitos da conduta atinjam apenas um município.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 1º, I, “a”, da Constituição inclui os crimes contra bens de autarquias federais. A autarquia é uma entidade pública com administração própria. O dano ao bem já fundamenta a atuação federal, mesmo com efeitos locais.",
      pegadinha: "A repercussão interestadual é requisito de outra hipótese de atuação da Polícia Federal.",
      conhecimento: "O crime contra bem de autarquia federal sob administração civil dispensa repercussão interestadual para a apuração federal."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Escolha do delegado-geral",
      dificuldade: 5,
      raciocinio: "Distinga a exigência de carreira da limitação dos nomes disponíveis ao governador.",
      enunciado: "É compatível com a Constituição a norma estadual que obrigue o governador a escolher o chefe da polícia civil entre três delegados de carreira indicados pelo conselho superior da corporação.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, §§ 4º e 6º, da Constituição exige direção por delegado de carreira e subordina a polícia civil ao governador. Na ADI 6.923, o STF invalidou a exigência de lista tríplice. O conselho não pode limitar a escolha do governador aos três nomes que indicar.",
      pegadinha: "Todos os indicados podem ser delegados de carreira e ainda assim a restrição ser inválida.",
      conhecimento: "A escolha do chefe da polícia civil pelo governador não pode ficar vinculada à lista tríplice do conselho superior da corporação."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Segurança de unidades socioeducativas",
      dificuldade: 5,
      raciocinio: "Diferencie o estabelecimento penal da unidade de cumprimento de medida socioeducativa.",
      enunciado: "Em unidade estadual de internação socioeducativa, a gestão cabe ao órgão do sistema socioeducativo, ao passo que a segurança interna compete, por determinação constitucional, à polícia penal estadual.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 5º-B, da Constituição entrega a gestão e a segurança da unidade aos órgãos do sistema socioeducativo. São as unidades onde adolescentes cumprem medidas como a internação. O § 5º-A atribui à polícia penal a segurança dos estabelecimentos penais.",
      pegadinha: "O enunciado divide entre dois órgãos tarefas que a Constituição reuniu no mesmo sistema.",
      conhecimento: "Os órgãos do sistema socioeducativo respondem pela gestão e pela segurança de suas unidades."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Atribuição direta dos bombeiros militares",
      dificuldade: 5,
      raciocinio: "Distinga as tarefas previstas na Constituição das que dependem de previsão em lei.",
      enunciado: "Assim como a preservação da ordem pública pela polícia militar, a execução de atividades de defesa civil pelos bombeiros militares tem previsão constitucional expressa e independe de reprodução na lei local.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 5º, da Constituição atribui a preservação da ordem pública às polícias militares e a execução de atividades de defesa civil aos bombeiros militares. A lei pode acrescentar outras funções aos bombeiros. A omissão local não elimina a tarefa constitucional.",
      pegadinha: "A menção a outras tarefas previstas em lei pode ocultar a atribuição que já consta da Constituição.",
      conhecimento: "O art. 144 atribui diretamente a preservação da ordem pública às polícias militares e a execução da defesa civil aos bombeiros militares."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Acreditação das polícias municipais",
      dificuldade: 5,
      raciocinio: "Separe quem define o padrão de quem verifica periodicamente o cumprimento.",
      enunciado: "A acreditação periódica da polícia municipal deve observar o padrão nacional previsto em lei federal e ser realizada pelo conselho municipal de segurança pública e defesa social.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 8º-A, I, da Constituição exige uma avaliação periódica chamada acreditação. A lei federal fixa o padrão nacional. Quem faz a avaliação é o conselho estadual de segurança pública e defesa social.",
      pegadinha: "A esfera da corporação avaliada é diferente da esfera do conselho avaliador.",
      conhecimento: "O conselho estadual realiza a acreditação periódica da polícia municipal segundo o padrão nacional."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Forças Armadas e órgãos do art. 144",
      dificuldade: 5,
      raciocinio: "Compare a lista de órgãos com a ressalva de competências feita no parágrafo da PRF.",
      enunciado: "Embora o dispositivo constitucional sobre a atuação da PRF em hidrovias federais resguarde as competências das Forças Armadas, estas não integram o rol de órgãos de segurança pública do artigo 144.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 2º, da Constituição preserva as competências das Forças Armadas. Os incisos do início do artigo enumeram os órgãos de segurança pública. A PRF consta dessa lista e as Forças Armadas ficam fora dela.",
      pegadinha: "A menção às Forças Armadas no parágrafo sobre a PRF pode sugerir que elas também constam da lista inicial.",
      conhecimento: "A ressalva das competências das Forças Armadas não as inclui entre os órgãos enumerados no art. 144 da Constituição."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Validade territorial dos atos em força-tarefa",
      dificuldade: 5,
      raciocinio: "Identifique qual território serve de referência para os atos funcionais.",
      enunciado: "Os atos funcionais de policial civil que integre força-tarefa interestadual valem em todo o território de atuação da força, inclusive fora da unidade de origem do policial.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144-A, § 1º, da Constituição toma como referência o território de atuação da força-tarefa. Ali valem os atos praticados por seus integrantes no exercício da função. A divisa da unidade de origem do policial não limita essa validade.",
      pegadinha: "A área da operação pode ser maior que a área de atuação habitual do policial.",
      conhecimento: "Os atos funcionais dos integrantes da força-tarefa valem em todo o território em que ela atua."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Participação do Ministério Público",
      dificuldade: 5,
      raciocinio: "Distinga a admissão de um participante de uma condição para constituir a equipe.",
      enunciado: "No âmbito do Susp, a constituição de força-tarefa interinstitucional entre a Polícia Federal e uma polícia civil depende, por exigência constitucional, da participação do Ministério Público.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144-A, I, da Constituição permite que o Ministério Público participe, na forma da lei. A força-tarefa pode reunir órgãos de instituições diferentes. O texto constitucional não exige a presença do Ministério Público para constituí-la.",
      pegadinha: "A autorização para participar foi convertida em requisito de formação.",
      conhecimento: "A participação do Ministério Público em força-tarefa é admitida pela Constituição, na forma da lei."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Conselhos e secretarias no Susp",
      dificuldade: 5,
      raciocinio: "Compare os dois grupos de integrantes do sistema, levando em conta a função de cada órgão.",
      enunciado: "No Sistema Único de Segurança Pública, a secretaria estadual de segurança pública integra o grupo estratégico ao lado do conselho estadual de segurança pública e defesa social.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 9º, § 1º, II, da Lei 13.675/2018 coloca os conselhos no grupo estratégico. Já o § 2º, XII, põe as secretarias estaduais de segurança pública no grupo operacional. Assim, os dois órgãos pertencem a grupos distintos.",
      pegadinha: "O nome da secretaria sugere função de planejamento e pode induzir à classificação estratégica.",
      conhecimento: "O conselho estadual é integrante estratégico do Susp e a secretaria estadual de segurança pública é integrante operacional."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Planejamento de operação combinada",
      dificuldade: 5,
      raciocinio: "Distinga a coordenação do sistema da coordenação de uma operação específica.",
      enunciado: "Em operação combinada do Susp executada em equipe pela PRF e pela guarda portuária, o planejamento e a coordenação da operação cabem conjuntamente aos dois participantes.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 9º, § 2º, II e XVI, da Lei 13.675/2018 inclui a PRF e a guarda portuária no grupo operacional. Pelo art. 10, §§ 2º e 3º, os participantes planejam e coordenam a ação em conjunto. Nesse caso, a guarda portuária também participa das decisões.",
      pegadinha: "A coordenação geral do sistema pode ser confundida com a de uma ação em equipe.",
      conhecimento: "Os participantes planejam e coordenam conjuntamente as operações combinadas do Susp."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Repercussão interestadual e repressão uniforme",
      dificuldade: 5,
      raciocinio: "Verifique se a atuação da milícia substitui algum requisito da hipótese interestadual.",
      enunciado: "A repercussão interestadual de crime praticado por milícia privada basta para atrair a atribuição investigativa da Polícia Federal, ainda que o caso prescinda de repressão uniforme.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 1º, I, “b”, da Constituição exige dois requisitos nessa hipótese. Além de atingir mais de uma unidade da Federação, o crime deve exigir uma resposta uniforme, com atuação segundo um padrão comum. A milícia aparece como exemplo e não afasta a segunda exigência.",
      pegadinha: "O exemplo expresso de milícia pode parecer uma exceção aos requisitos gerais.",
      conhecimento: "A hipótese interestadual de apuração pela Polícia Federal exige também a necessidade de repressão uniforme."
    },
    {
      topico: "Quem faz o quê na segurança pública",
      subassunto: "Cooperação na fase preventiva",
      dificuldade: 5,
      raciocinio: "Confira se a finalidade preventiva alcança tanto as provas quanto as informações.",
      enunciado: "A cooperação entre órgãos municipais e federais para produzir e trocar provas de interesse da prevenção criminal constitui diretriz do Susp, ainda que inexista investigação em curso.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144-A, IV, da Constituição inclui a produção e a troca de provas e informações entre órgãos de diferentes esferas, nos termos da lei. A prevenção aparece ao lado da investigação e da instrução criminal. Por isso, a diretriz alcança também as provas de interesse preventivo.",
      pegadinha: "A referência a provas pode sugerir que já deva haver investigação ou processo.",
      conhecimento: "O art. 144-A prevê cooperação entre órgãos municipais e federais na produção e na troca de provas de interesse da prevenção criminal."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Poder disciplinar e autonomia da corregedoria",
      dificuldade: 5,
      raciocinio: "Verifique se a autonomia da corregedoria altera o poder disciplinar das chefias.",
      enunciado: "A autonomia conferida à corregedoria da PRF para apurar a responsabilidade funcional de policial em operação ferroviária afasta, quanto aos mesmos fatos, o poder disciplinar decorrente da hierarquia do órgão.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "O art. 144, § 13, da Constituição assegura autonomia à corregedoria para apurar faltas funcionais. São faltas ligadas ao exercício do cargo. A norma preserva o poder disciplinar das chefias dentro das suas atribuições.",
      pegadinha: "A autonomia para apurar a conduta pode ser confundida com exclusividade em matéria disciplinar.",
      conhecimento: "A autonomia da corregedoria da PRF convive com o poder disciplinar hierárquico."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Descumprimento de medida protetiva",
      dificuldade: 5,
      raciocinio: "Identifique a hipótese de condução aplicável a quem descumpre uma medida.",
      enunciado: "Conduzir à autoridade, na forma da lei, quem esteja descumprindo medida protetiva em hidrovia federal é atribuição que a PRF compartilha com os demais órgãos de segurança pública.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144, § 15, III, da Constituição prevê a condução de quem descumpre medida protetiva. Essa medida pode, por exemplo, proibir a aproximação de uma vítima. A atribuição é comum e também cabe à PRF.",
      pegadinha: "A regra de condução alcança situações além do cumprimento de ordens de prisão.",
      conhecimento: "A PRF compartilha com os demais órgãos de segurança pública a competência para conduzir à autoridade quem descumpre medida protetiva, na forma da lei."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Proteção aos familiares de colaboradores",
      dificuldade: 5,
      raciocinio: "Confira o alcance da proteção devida a quem colabora com a operação.",
      enunciado: "O regime especial de proteção que a lei do Susp deve disciplinar alcança os familiares de quem colabore com a PRF no enfrentamento de organização criminosa de alta periculosidade em ferrovia federal.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 0,
      ordemFixa: true,
      explicacao: "O art. 144-A, § 2º, IV, “c”, da Constituição exige proteção para agentes públicos e colaboradores envolvidos nesse enfrentamento. A lei deve incluir os familiares de ambos. Isso vale mesmo quando o colaborador não ocupa cargo público.",
      pegadinha: "A extensão aos familiares pode ser lembrada apenas para os agentes públicos.",
      conhecimento: "O regime especial de proteção abrange também familiares dos colaboradores que enfrentam organizações criminosas de alta periculosidade ou lesividade."
    },
    {
      topico: "PRF depois da EC 142/2026",
      subassunto: "Terminologia da missão constitucional da PRF",
      dificuldade: 5,
      raciocinio: "Compare a expressão usada na redação anterior com a que passou a valer para as três vias.",
      enunciado: "Ao redefinir a missão da PRF, a EC 142/2026 adotou a expressão “policiamento ostensivo” para ferrovias e hidrovias federais e manteve “patrulhamento ostensivo” para as rodovias federais.",
      alternativas: [
        "Certo",
        "Errado"
      ],
      correta: 1,
      ordemFixa: true,
      explicacao: "A redação anterior do art. 144, § 2º, da Constituição usava “patrulhamento ostensivo”. A EC 142/2026 passou a usar “policiamento ostensivo” para as três modalidades de via. A mudança de expressão alcançou também as rodovias.",
      pegadinha: "O termo da redação anterior ainda aparece no decreto sobre a atuação rodoviária da PRF.",
      conhecimento: "O texto constitucional atual emprega “policiamento ostensivo” também para a atuação da PRF nas rodovias federais."
    }
  ],
};

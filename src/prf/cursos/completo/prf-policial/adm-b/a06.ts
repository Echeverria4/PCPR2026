import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-06",
  resumo: {
    ideia:
      "A organização administrativa mostra como o Estado distribui tarefas entre órgãos, que não têm personalidade, e entidades, que têm. Órgão se cria por lei, e entidade da indireta depende de lei específica. Estude também descentralização x desconcentração, as teorias do órgão, a capacidade processual, os contratos de gestão e de desempenho, as autarquias (inclusive agências reguladoras e executivas), as fundações e as estatais.",
    itens: [
      {
        parte: "1. Entidades políticas e entidades administrativas",
        termo: "Entidades políticas",
        faz: "Também chamadas de entes federados ou pessoas políticas: União, estados, Distrito Federal e municípios. São pessoas jurídicas de direito público interno com competências políticas, legislativas e administrativas. A marca delas é a autonomia política: legislam (exemplo: o município legisla sobre interesse local, CF, art. 30, I; a União, sobre direito civil e do trabalho, CF, art. 22, I) e se auto-organizam (constituição estadual, CF, art. 25; lei orgânica do município e do DF, CF, arts. 29 e 32).",
      },
      {
        termo: "Entidades e órgãos administrativos",
        faz: "Não têm autonomia política: não legislam nem se auto-organizam. Têm só competências administrativas, isto é, executam a lei. O ente político pode inovar o ordenamento e, por lei, até criar uma entidade administrativa para executar essa lei; isso é a descentralização.",
      },
      {
        parte: "2. Centralização, descentralização e desconcentração",
        termo: "Centralização x descentralização",
        faz: "Centralização: o próprio ente político executa a tarefa, pelos seus órgãos (administração direta). Descentralização: o Estado transfere a execução a outra pessoa, uma entidade da administração indireta ou um particular que presta serviço público, quando a eficiência o justificar. Na descentralização há sempre duas pessoas jurídicas: o ente político e a pessoa que vai executar.",
      },
      {
        termo: "Descentralização por outorga",
        faz: "Também chamada por serviços, funcional ou técnica: o Estado, por lei, cria uma entidade (ou autoriza a sua criação) e lhe transfere um serviço público. É o caso da administração indireta: autarquias, fundações públicas, empresas públicas e sociedades de economia mista (exemplo: a lei federal que criou a autarquia da previdência social). Em geral, por prazo indeterminado. Para parte da doutrina, transfere a titularidade e a execução do serviço.",
        pista: "Vem do princípio da especialidade: uma entidade criada só para aquela finalidade tende a atuar melhor do que o ente político prestando todos os serviços. O controle da direta sobre a entidade é só o finalístico (tutela), de alcance reduzido.",
      },
      {
        termo: "Descentralização por delegação",
        faz: "Também chamada por colaboração: o Estado, por ato ou contrato (e não por lei), transfere a um particular só a execução de um serviço público, em regra por prazo determinado (exemplo: o município contrata uma empresa de ônibus para o transporte coletivo). Por ato unilateral, é a autorização de serviço público, que pode beneficiar pessoa física ou jurídica e é revogável a qualquer tempo; por contrato, são a concessão e a permissão.",
        pista: "Aqui o controle é amplo: o poder concedente pode alterar unilateralmente as condições, intervir na delegação para apurar irregularidades e até decretar a caducidade (extinção por serviço mal prestado).",
      },
      {
        termo: "Sem hierarquia na descentralização",
        faz: "Em qualquer modalidade de descentralização não há subordinação nem poder hierárquico entre a direta e a indireta, ou entre o ente e o particular delegatário. Entre a direta e a indireta há só vinculação.",
      },
      {
        termo: "Descentralização territorial",
        faz: "Também chamada geográfica: criação de território federal (CF, art. 18, § 2º, por lei complementar). O território é pessoa jurídica de direito público que integra a União, chamado de autarquia territorial, com atribuições administrativas genéricas e variadas (diferente das autarquias comuns, de atribuições específicas). Hoje não há território federal criado.",
      },
      {
        termo: "Desconcentração",
        faz: "Distribuição de competências dentro de uma mesma pessoa jurídica: ela se divide em órgãos para se organizar melhor. Há hierarquia e subordinação entre os órgãos. Exemplos: um ministério e as suas secretarias, todos órgãos da União; os tribunais; as casas legislativas. Ocorre na direta (criação de órgãos) e também dentro das entidades da indireta (departamentos, setores, unidades).",
        pista: "Combinações possíveis: administração centralizada desconcentrada (órgão da direta) e administração descentralizada desconcentrada (entidade da indireta dividida em órgãos). Descentralização = entidade, com personalidade, sem subordinação; desconcentração = órgão, sem personalidade, com subordinação.",
      },
      {
        parte: "3. Órgãos públicos: conceito e teorias",
        termo: "Órgão x entidade",
        faz: "Órgão é unidade sem personalidade, na direta ou na indireta. Entidade tem personalidade jurídica própria. Órgãos são centros de competência criados para as funções do Estado, cuja atuação, pelos agentes, é imputada à pessoa jurídica a que pertencem; são círculos de atribuições dentro da pessoa estatal (Lei 9.784/1999, art. 1º, § 2º, I e II). Exemplos: ministérios, secretarias, Tribunal de Contas da União, Câmara dos Deputados, tribunais, Ministério Público.",
      },
      {
        termo: "Efeitos da falta de personalidade",
        faz: "1) O órgão não celebra contrato administrativo em nome próprio: quando um ministério compra computadores, quem contrata, juridicamente, é a União, por meio dele. Mas pode firmar, em nome próprio, o contrato do art. 37, § 8º, da CF para ampliar a sua autonomia. 2) Não tem patrimônio próprio: os imóveis e veículos que usa são da pessoa jurídica. 3) Em regra, não tem capacidade processual: quem responde na Justiça pelos danos é a pessoa jurídica.",
      },
      {
        termo: "Teorias do mandato e da representação",
        faz: "Mandato: o agente seria mandatário (procurador) da pessoa jurídica, como no contrato do Código Civil (art. 653). Crítica: não explica como o Estado, sem vontade própria, outorgaria o mandato. Representação: o agente seria representante do Estado, como tutor ou curador. Crítica: equipara a pessoa jurídica a um incapaz e supõe que o Estado nomeia representantes para si mesmo.",
      },
      {
        termo: "Teoria do órgão (imputação volitiva)",
        faz: "É a teoria aceita no Brasil, criada na doutrina alemã: a pessoa jurídica manifesta a vontade por meio dos órgãos; como os agentes compõem o órgão, a vontade do agente é imputada ao Estado, como se ele próprio agisse. Explica a responsabilidade do Estado pelos atos dos agentes e justifica a validade dos atos do funcionário de fato (agente com investidura viciada): o ato dele é ato do órgão e, portanto, da Administração.",
      },
      {
        parte: "4. Órgãos: criação, classificações e capacidade processual",
        termo: "Criação de órgão",
        faz: "Depende de lei (CF, art. 48, XI). Decreto só organiza, sem despesa nova e sem criar ou extinguir órgão. A regra vale para órgãos do Executivo, do Judiciário, do Ministério Público e dos tribunais de contas. Exceção: órgãos do Legislativo são criados e extintos por resolução de cada Casa (CF, arts. 51, IV, e 52, XIII).",
      },
      {
        termo: "Iniciativa",
        faz: "No Executivo, a iniciativa da lei é privativa do seu chefe, também nos estados e municípios por simetria. Base: CF, art. 61, § 1º, II; o STF aplica a regra a todos os entes. Nos demais casos, a iniciativa é do presidente do tribunal ou do chefe do Ministério Público.",
      },
      {
        termo: "Estrutura e atuação",
        faz: "Simples não tem outro órgão dentro; composto tem. Singular decide por uma pessoa; colegiado, pelo conjunto. Simples ou unitário: um só centro de competência, sem subdivisões (raro). Composto: vários centros (exemplo: um ministério com várias secretarias). Singular ou unipessoal (exemplo: Presidência da República). Colegiado ou pluripessoal: decisão conjunta dos membros (exemplo: um conselho de recursos fiscais).",
        pista: "Outros nomes: representação unitária e representação plúrima. Outra visão divide em burocráticos (uma pessoa ou várias em hierarquia vertical) e colegiados (várias pessoas no mesmo nível, só com coordenação). Quanto à situação estrutural, há ainda órgãos diretivos (comando e direção) e subordinados (execução de rotina).",
      },
      {
        termo: "Posição do órgão",
        faz: "Independentes, autônomos, superiores e subalternos, do topo da estrutura à base. Independentes (primários): previstos na CF, sem subordinação, chefiados por agentes políticos (Presidência, Câmara dos Deputados, Tribunal de Contas da União, tribunais). Autônomos: logo abaixo, com ampla autonomia administrativa, financeira e técnica, e participam das políticas públicas (ministérios, secretarias estaduais e municipais). Superiores: direção e decisão, mas subordinados e sem autonomia administrativa ou financeira (coordenadorias, procuradorias, gabinetes). Subalternos: mera execução (protocolo, setor de pessoal).",
        pista: "Congresso, Presidência e tribunais são independentes; ministérios, autônomos.",
      },
      {
        termo: "Capacidade processual",
        faz: "Regra: órgão não tem capacidade processual; o particular aciona a pessoa jurídica. Exceções: 1) órgãos independentes e autônomos (não os superiores e subalternos), para defender as suas prerrogativas, sobretudo em mandado de segurança; Súmula 525 do STJ: a Câmara de Vereadores não tem personalidade jurídica, só personalidade judiciária, e só pode ir a juízo para defender os seus direitos institucionais; 2) órgãos de defesa do consumidor, mesmo sem personalidade jurídica (CDC, art. 82, III).",
      },
      {
        termo: "Características dos órgãos",
        faz: "Integram a estrutura de uma pessoa jurídica, política ou administrativa; não têm personalidade jurídica nem patrimônio próprio; são criados e extintos por lei; resultam da desconcentração, com hierarquia; podem firmar contrato de gestão; alguns têm autonomia gerencial, orçamentária e financeira; alguns têm capacidade processual.",
      },
      {
        parte: "5. Contratos de gestão e de desempenho",
        termo: "Contrato do art. 37, § 8º",
        faz: "Amplia a autonomia de órgãos e entidades em troca de metas de desempenho. A lei trata de prazo, controles e remuneração. Texto da CF: a autonomia gerencial, orçamentária e financeira dos órgãos e entidades da direta e da indireta pode ser ampliada por contrato entre os seus administradores e o poder público, que fixe metas de desempenho; a lei dispõe sobre I) o prazo de duração do contrato; II) os controles e critérios de avaliação de desempenho, direitos, obrigações e responsabilidade dos dirigentes; III) a remuneração do pessoal.",
        pista: "A ideia é controlar menos os meios (procedimentos) e mais os resultados (metas cumpridas).",
      },
      {
        termo: "Contrato de gestão",
        faz: "É o nome tradicional desse acordo. Firmado com uma autarquia ou fundação, permite qualificá-la como agência executiva (Lei 9.649/1998, art. 51). O mesmo nome é usado para a parceria entre o poder público e as organizações sociais (OS), entidades privadas do terceiro setor (Lei 9.637/1998): ali não se amplia autonomia de quem é da Administração, mas se fomenta uma entidade privada.",
      },
      {
        termo: "Contrato de desempenho (Lei 13.934/2019)",
        faz: "Regula, na esfera federal, o contrato do art. 37, § 8º, para órgãos da direta e para autarquias e fundações. É firmado entre o órgão ou entidade supervisora e o órgão ou entidade supervisionada, por meio dos administradores. O supervisionado se compromete com metas: nível superior de desempenho, qualidade dos serviços e prazos garantidos de execução. Em troca, ganha flexibilidades e autonomias especiais, como limites e delegações próprios para celebrar contratos, limites específicos para despesas de pequeno vulto e autorização para formar banco de horas.",
        pista: "A lei criou uma verdadeira relação de supervisão entre dois entes públicos: daí os nomes ente supervisor e ente supervisionado.",
      },
      {
        parte: "6. Administração direta, indireta e entidades paraestatais",
        termo: "Administração direta",
        faz: "Conjunto de órgãos públicos que integram as pessoas políticas (União, estados, DF e municípios), com competência para exercer de forma centralizada as atividades administrativas do Estado. Na direta, a Administração é ao mesmo tempo a titular e a executora do serviço público.",
      },
      {
        termo: "Administração indireta",
        faz: "Conjunto de entidades (pessoas administrativas) vinculadas à administração direta, criadas para desempenhar atividades administrativas de forma descentralizada. Pelo Decreto-Lei 200/1967, são quatro: autarquias, fundações públicas, sociedades de economia mista e empresas públicas.",
        pista: "Parte da doutrina acrescenta os consórcios públicos (Lei 11.107/2005), que têm personalidade jurídica própria (art. 6º, § 1º), e outra parte inclui as subsidiárias das estatais.",
      },
      {
        termo: "Entidades paraestatais",
        faz: "“Para” quer dizer “ao lado”: são entidades que ficam ao lado do Estado. Não pertencem à Administração Pública em sentido formal, mas colaboram com ele em atividades de interesse público. Formam o terceiro setor (o Estado é o primeiro setor, e o mercado, o segundo). Para parte da doutrina, paraestatal é a pessoa jurídica de direito privado criada por lei para, sem subordinação à Administração, atender necessidades assistenciais e educacionais de certas atividades ou categorias profissionais, que a mantêm com contribuições obrigatórias.",
      },
      {
        termo: "Quem são as paraestatais",
        faz: "1) Serviços sociais autônomos, o “Sistema S” (entidades de aprendizagem e assistência da indústria, do comércio e do transporte). 2) Entidades de apoio: pessoas jurídicas de direito privado sem fins lucrativos, instituídas por servidores em nome próprio, como fundação, associação ou cooperativa, para prestar serviços sociais não exclusivos do Estado, em geral ligadas à Administração por convênio. 3) Organizações sociais (OS): criadas por particulares, firmam contrato de gestão para prestar serviço social. 4) Oscip: criadas por particulares, firmam termo de parceria. 5) Organizações da sociedade civil (OSC), da Lei 13.019/2014: entidades sem fins lucrativos, cooperativas ou organizações religiosas.",
      },
      {
        parte: "7. Autarquias: conceito, criação e regime",
        termo: "Autarquia: conceito",
        faz: "Pessoa jurídica de direito público, criada por lei, com capacidade de autoadministração, para prestar de forma descentralizada serviço público típico do Estado, sem caráter econômico, sob controle administrativo nos limites da lei. A palavra vem de “autós” (próprio) e “arquia” (comando): autogoverno. Elementos essenciais: criação por lei, personalidade de direito público e autonomia para buscar fins próprios do Estado.",
        pista: "Decreto-Lei 200/1967, art. 5º, I: autarquia é o serviço autônomo, criado por lei, com personalidade jurídica, patrimônio e receita próprios, para executar atividades típicas da Administração Pública que requeiram, para melhor funcionar, gestão administrativa e financeira descentralizada.",
      },
      {
        termo: "Criação e extinção da autarquia",
        faz: "Lei específica cria a autarquia (CF, art. 37, XIX); para as demais entidades da indireta, a lei só autoriza a criação. Por isso, a personalidade da autarquia começa com a vigência da lei, sem registro em cartório nem em junta comercial. A extinção, por simetria, também exige lei. Autarquia do Executivo: a iniciativa da lei é privativa do chefe do Executivo (CF, art. 61, § 1º, II, “e”).",
      },
      {
        termo: "Natureza e regime jurídico",
        faz: "A autarquia é pessoa jurídica diferente do ente que a criou: é sujeito de direitos e obrigações, tem patrimônio próprio e capacidade processual. Segue o regime jurídico público (jurídico-administrativo), marcado pela supremacia e pela indisponibilidade do interesse público, e não pelas regras do direito privado.",
      },
      {
        termo: "Espécies de autarquias",
        faz: "“Autarquia” é gênero. Espécies: administrativas ou comuns (exemplo: a autarquia federal da previdência social); especiais (agências reguladoras e outras com regime especial); fundacionais (fundações públicas de direito público); corporativas (conselhos de fiscalização profissional); territoriais (territórios federais); consorciais ou interfederativas (consórcios públicos de direito público).",
        pista: "Outra classificação, pelo objetivo: assistenciais (ajudam regiões ou categorias sociais, como as de desenvolvimento regional e reforma agrária); previdenciárias; culturais (educação e ensino, como as universidades federais); profissionais ou corporativas (inscrevem e fiscalizam profissionais); de controle (agências reguladoras); associativas (consórcios públicos de direito público, para cooperação entre entes); administrativas (categoria residual, como a de metrologia).",
      },
      {
        termo: "Atividades das autarquias",
        faz: "A finalidade é prestar serviços, e só serviços típicos do Estado (da Administração Pública). Em regra, autarquia não explora atividade econômica, ao contrário do que pode ocorrer com as estatais.",
      },
      {
        termo: "OAB",
        faz: "Em 2023, o STF (RE 1.182.189) firmou que a OAB tem natureza jurídica própria: não é autarquia e não integra a administração indireta. A sua criação não veio da atuação estatal, e as anuidades não têm natureza tributária. Por isso, não presta contas ao Tribunal de Contas da União nem a outra entidade externa e não precisa fazer concurso público.",
        pista: "Os demais conselhos de fiscalização profissional são autarquias e devem fazer concurso (STF, MS 28.469).",
      },
      {
        termo: "Pessoal das autarquias",
        faz: "A redação original do art. 39 da CF exigia regime jurídico único (estatutário ou celetista) na direta, nas autarquias e nas fundações públicas de cada ente. A EC 19/1998 retirou essa exigência, e o STF confirmou a validade da mudança em 2024 (ADI 2.135), com efeitos só para o futuro. Assim, pode haver na mesma autarquia servidores estatutários e empregados celetistas. Em qualquer caso, vale o concurso público para cargo ou emprego (CF, art. 37, II), salvo cargo em comissão de livre nomeação e exoneração.",
      },
      {
        termo: "Atos, contratos e orçamento",
        faz: "Os agentes da autarquia praticam atos administrativos, e os contratos dela são contratos administrativos, com superioridade da Administração sobre o contratado. Licitação é a regra (CF, art. 37, XXI), pela Lei 14.133/2021. O orçamento anual tem três partes (CF, art. 165, § 5º): fiscal, de investimento das estatais e da seguridade social; as receitas e despesas da autarquia, como as da direta, ficam no orçamento fiscal do ente.",
      },
      {
        termo: "Bens da autarquia",
        faz: "A autarquia tem patrimônio próprio, em geral formado por bens transferidos pelo ente que a criou. São bens públicos (Código Civil, art. 98), com as marcas do regime público: imprescritíveis (não se adquirem por usucapião); impenhoráveis (a execução judicial contra a autarquia segue o regime de precatórios); inalienáveis, ou de alienação condicionada (vender é exceção, com restrições; imóvel exige autorização legislativa e, em regra, licitação).",
      },
      {
        termo: "Imunidade tributária",
        faz: "É a imunidade recíproca estendida às autarquias e às fundações instituídas e mantidas pelo poder público (CF, art. 150, VI, “a”, e § 2º): não pagam impostos sobre patrimônio, renda e serviços ligados às suas finalidades essenciais ou delas decorrentes. Alcança só impostos: continuam devidos taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais.",
      },
      {
        termo: "Dirigentes da autarquia",
        faz: "Seguem a lei que criou a entidade, mas, em regra, nomear e exonerar é competência privativa do chefe do Executivo (CF, art. 84, XXV). Na esfera federal, a lei pode exigir aprovação prévia do Senado para a nomeação (CF, art. 52, III, “f”), como ocorre nas agências reguladoras. Nos estados, o STF (ADI 6.775, 2021) decidiu que a constituição estadual não pode submeter a nomeação de dirigentes de autarquias e fundações à aprovação prévia da Assembleia, por ferir a separação de Poderes.",
        pista: "Também não se admite autorização legislativa para exonerar dirigente de autarquia, nem que o Legislativo o destitua sozinho, sem o Executivo (STF, ADI 1.949). E, nas agências reguladoras, a exoneração dos dirigentes também não fica ao critério livre do Executivo, por causa da autonomia da entidade.",
      },
      {
        termo: "Foro da autarquia",
        faz: "Autarquia federal: Justiça Federal (CF, art. 109, I), salvo falência, acidente de trabalho, Justiça Eleitoral e Justiça do Trabalho. Autarquia estadual ou municipal: Justiça Estadual. Ação de servidor estatutário (ou de contratado temporário do art. 37, IX, cujo vínculo é jurídico-administrativo, segundo o STF) contra autarquia federal vai à Justiça Federal; se o vínculo é celetista, vai à Justiça do Trabalho (CF, art. 114, I).",
      },
      {
        termo: "Privilégios processuais",
        faz: "A autarquia tem as prerrogativas da Fazenda Pública em juízo: prazo em dobro para todas as manifestações, salvo prazo próprio (CPC, art. 183); dispensa de preparo e de depósito prévio para recorrer (CPC, art. 1.007, § 1º; Lei 9.494/1997, art. 1º-A); dispensa de procuração para os procuradores do seu quadro (CPC, art. 287, parágrafo único); reexame necessário: a sentença contra ela só produz efeito depois de confirmada pelo tribunal (CPC, art. 496); pagamento por precatório (CF, art. 100), já que os bens são impenhoráveis.",
        pista: "STF (Tema 877): os conselhos de fiscalização profissional não pagam as condenações judiciais por precatório.",
      },
      {
        termo: "Responsabilidade civil da autarquia",
        faz: "É objetiva (CF, art. 37, § 6º): a vítima não precisa provar dolo ou culpa do agente; a autarquia tem direito de regresso contra o agente que agiu com dolo ou culpa. É também primária (direta): a vítima aciona a própria autarquia. O ente político só responde de forma subsidiária, se a autarquia não tiver como pagar. Exemplo: o servidor de uma autarquia federal de infraestrutura, dirigindo o carro da entidade, causa um acidente; a vítima cobra da autarquia e só cobra da União se a autarquia não puder pagar tudo.",
      },
      {
        parte: "8. Autarquias sob regime especial e agências",
        termo: "Autarquia sob regime especial",
        faz: "Tem independência ainda maior que a das autarquias comuns, dada pela lei por mecanismos que isolam a entidade para decidir com imparcialidade; o principal é a nomeação diferenciada dos dirigentes. Exemplos: as agências reguladoras, o Banco Central, a autoridade nacional de proteção de dados e a comissão de valores mobiliários.",
      },
      {
        termo: "Agências reguladoras: dois tipos",
        faz: "1) As que exercem típico poder de polícia, como as de vigilância sanitária, de águas e de saúde suplementar. 2) As que fiscalizam serviços públicos delegados ou a exploração de bem público em concessão, como as de telecomunicações, de energia elétrica e de petróleo. O segundo grupo é a grande novidade: o Estado delega serviços e regula os setores econômicos por entidades próprias, intervindo de modo indireto na economia. Em ambos os casos, a forma de autarquia especial serve para reduzir a interferência política e dar autonomia técnica.",
      },
      {
        termo: "Quatro marcas das agências reguladoras",
        faz: "1) Autonomia dos dirigentes: nomeados pelo chefe do Executivo com aprovação do Legislativo, com mandato fixo e estabilidade durante ele; só perdem o cargo nos casos previstos em lei. 2) Independência normativa: disciplinam tecnicamente o setor regulado, inclusive por regulamentos autorizados, ligados à deslegalização (a lei deixa matérias técnicas para normas infralegais que a completam). 3) Autonomia gerencial, orçamentária e financeira, com receitas vinculadas que evitam depender das disputas políticas por verbas. 4) Autonomia técnico-decisória: predomina a discricionariedade técnica, e os conflitos se resolvem dentro da própria agência, em última instância administrativa.",
      },
      {
        termo: "Recurso hierárquico impróprio",
        faz: "Recurso próprio vai à autoridade superior da mesma estrutura; impróprio vai a autoridade de outra estrutura (por exemplo, da agência para o ministério). O Parecer AGU 51/2006, aprovado pelo Presidente da República e por isso vinculante na Administração federal (LC 73/1993, art. 40, § 1º), admitiu esse recurso contra decisão de agência reguladora quando ela 1) ultrapassar os limites de competência fixados em lei ou 2) violar as políticas públicas do setor. Não cabe se a decisão for de matéria finalística (regulatória) e estiver de acordo com a política pública.",
      },
      {
        termo: "Limites da autonomia das agências",
        faz: "A autonomia maior existe só em relação ao Executivo. A atuação das agências pode ser apreciada pelo Judiciário, pelo Legislativo e pelos Tribunais de Contas. E, mesmo perante o Executivo, a agência continua sob o controle finalístico (tutela) do ministério da sua área.",
      },
      {
        termo: "Lei geral das agências (Lei 13.848/2019)",
        faz: "Pelo art. 3º, a natureza especial das agências é marcada por: ausência de tutela ou de subordinação hierárquica; autonomia funcional, decisória, administrativa e financeira; investidura a termo dos dirigentes e estabilidade durante os mandatos. Outras regras: o processo de decisão regulatória é colegiado (art. 7º); as reuniões deliberativas do conselho diretor ou da diretoria colegiada são públicas e gravadas em meio eletrônico (art. 8º); as decisões indicam os pressupostos de fato e de direito, inclusive sobre editar ou não atos normativos (art. 5º); a agência pode celebrar termo de ajustamento de conduta (TAC) com pessoas físicas ou jurídicas sujeitas à sua competência (art. 32).",
        pista: "Independência administrativa e ausência de subordinação hierárquica valem para toda autarquia. O que marca de verdade o regime especial é a investidura especial dos dirigentes, o mandato a prazo determinado e a quarentena depois do mandato.",
      },
      {
        termo: "Mandato, quarentena e base constitucional",
        faz: "Pela Lei 9.986/2000, os dirigentes das agências reguladoras federais têm mandato de 5 anos, sem recondução, e, ao sair, cumprem quarentena de 6 meses, sem poder atuar no setor regulado. A lei de cada agência completa o regime; a da agência de telecomunicações (Lei 9.472/1997, art. 8º, § 2º) cita independência administrativa, ausência de subordinação hierárquica, mandato fixo, estabilidade dos dirigentes e autonomia financeira. Só duas agências têm previsão na CF: o órgão regulador das telecomunicações (art. 21, XI) e o do petróleo (art. 177, § 2º, III); as demais se baseiam só nas leis que as criaram e no art. 2º da Lei 13.848/2019.",
      },
      {
        termo: "Agência executiva",
        faz: "É título dado a autarquia ou fundação já existente, com plano de reestruturação e contrato de gestão. Não é entidade nova nem espécie própria: a autarquia ou fundação comum que cumpre os requisitos (plano estratégico de reestruturação e de desenvolvimento institucional em andamento e contrato de gestão com o ministério supervisor) é qualificada por ato do Presidente da República (Lei 9.649/1998, art. 51), para ganhar eficiência e reduzir custos. Exemplo: a autarquia federal de metrologia.",
        pista: "Agência reguladora regula e fiscaliza um setor; agência executiva é qualificação de quem firmou contrato de gestão.",
      },
      {
        parte: "9. Fundações públicas",
        termo: "Fundação: conceito",
        faz: "É um patrimônio a que se dá personalidade jurídica para um fim social. Elementos: o instituidor, que transfere os bens; a finalidade social; a ausência de fins lucrativos. O instituidor é o que separa as espécies: fundação privada é instituída por particulares e não integra a Administração; fundação pública é instituída pelo poder público. Fundação pública: patrimônio total ou parcialmente público, personalidade de direito público ou privado, destinada por lei a atividades do Estado na ordem social, com autoadministração e controle da Administração.",
        pista: "Autarquia é a personificação de um serviço público; fundação é a personificação de um patrimônio.",
      },
      {
        termo: "Fundações",
        faz: "Lei específica autoriza a criação, e lei complementar define as áreas de atuação. O Estado pode instituir fundação pública de direito público (exemplo: a fundação federal de saúde pública) ou de direito privado (exemplo: o conselho federal de fomento à pesquisa científica). O Decreto-Lei 200/1967 (art. 5º, IV) só previa a de direito privado: sem fins lucrativos, criada por autorização legislativa, para atividades que não exijam execução por entidades de direito público, com autonomia administrativa e patrimônio próprio.",
      },
      {
        termo: "Criação da fundação pública",
        faz: "Pela letra da CF (art. 37, XIX), lei específica autoriza. Mas a doutrina entende que a de direito público segue o regime das autarquias, inclusive na criação: é espécie de autarquia (autarquia fundacional ou fundação autárquica), criada diretamente pela lei, com personalidade a partir da vigência dela, sem registro em cartório. A de direito privado tem a criação autorizada pela lei, e a personalidade só começa com a inscrição dos atos constitutivos.",
      },
      {
        termo: "Atividades das fundações",
        faz: "Atividades de interesse público de ordem social, não atividades típicas do Estado nem atividades econômicas. Desde a EC 19/1998, lei complementar deve definir as áreas de atuação das fundações públicas, mas ela ainda não foi editada. Para as fundações privadas, os fins possíveis estão no Código Civil (art. 62, parágrafo único): assistência social; cultura e patrimônio histórico e artístico; educação; saúde; segurança alimentar e nutricional; meio ambiente e desenvolvimento sustentável; pesquisa científica e tecnologia; ética, cidadania, democracia e direitos humanos; atividades religiosas.",
      },
      {
        termo: "Fundação pública de direito privado: regime híbrido",
        faz: "A de direito público segue o regime jurídico-administrativo. A de direito privado tem regime híbrido: constituição e registro pelo direito privado, com normas públicas por ser da indireta. Ela se sujeita à fiscalização do Tribunal de Contas e ao controle do Executivo; os empregados se equiparam aos servidores para o art. 37 da CF (inclusive acumulação de cargos e improbidade); segue a Lei 14.133/2021; tem imunidade de impostos (CF, art. 150, § 2º). Mas não exerce poder de império (poder de polícia, atos imperativos ou autoexecutórios), não tem poder normativo, não tem os privilégios processuais da Fazenda Pública e não paga por precatório.",
        pista: "Os bens dela são privados, mas os usados diretamente na prestação de serviço público podem ter regras públicas, como a impenhorabilidade, pelo princípio da continuidade.",
      },
      {
        termo: "Pessoal, atos e contratos das fundações",
        faz: "Pessoal: na de direito privado, regime da CLT (STF, RE 716.378 e ADI 4.247); na de direito público, como nas autarquias, estatutário ou celetista. Em ambas valem a proibição de acumular cargos e empregos (CF, art. 37, XVII) e o concurso público (art. 37, II). Atos: a de direito público pratica atos administrativos e firma contratos administrativos; a de direito privado pratica atos de direito privado, salvo quando exerce função delegada. Contratos: as duas licitam e seguem a Lei 14.133/2021, que alcança as administrações “fundacionais” sem distinção (art. 1º).",
      },
      {
        termo: "Bens, imunidade e foro das fundações",
        faz: "Bens: públicos na de direito público; privados na de direito privado, e a lei autorizadora pode impor restrições à gestão deles. Imunidade de impostos: vale para as duas (CF, art. 150, § 2º). Foro: a federal de direito público vai à Justiça Federal (STF, RE 215.741); a de direito privado, para a maior parte da doutrina, vai à Justiça Estadual, mesmo sendo federal (tema controverso).",
      },
      {
        termo: "Responsabilidade e controle das fundações",
        faz: "Responsabilidade objetiva (CF, art. 37, § 6º) para as duas, porque prestam serviço público de caráter social; é primária, e o ente instituidor só responde de forma subsidiária. Controles: político (os dirigentes são indicados e nomeados pela direta); administrativo (tutela ou supervisão ministerial, que verifica se a fundação segue os fins para os quais foi criada); financeiro, pelo Tribunal de Contas, a quem presta contas (CF, arts. 70 e 71, II); e judicial.",
      },
      {
        termo: "Ministério Público e fundações",
        faz: "O MP vela pelas fundações privadas (Código Civil, art. 66): é o controle fundacional. Para parte da doutrina, esse velamento é desnecessário nas fundações públicas, que já têm vários controles; o MP atua nelas, como em qualquer entidade, se houver indício de irregularidade. O STF (ADI 2.794) declarou inconstitucional o § 1º do art. 66 do Código Civil, sem prejuízo da atribuição do Ministério Público Federal de velar pelas fundações federais de direito público.",
      },
      {
        parte: "10. Empresas estatais: conceito, criação e subsidiárias",
        termo: "Estatais",
        faz: "Empresa pública tem capital todo público e qualquer forma de sociedade. Sociedade de economia mista é sempre S.A., com a maioria das ações com voto nas mãos do poder público. A lei específica só autoriza a criação (CF, art. 37, XIX); o regime é privado, mas com concurso, licitação e controle do Tribunal de Contas (Lei 13.303/2016).",
        pista: "Empresa pública federal é julgada na Justiça Federal; sociedade de economia mista, na Justiça Estadual.",
      },
      {
        termo: "Estado-empresário",
        faz: "As empresas públicas e sociedades de economia mista surgiram da ideia de o Estado intervir diretamente na economia, como produtor de bens e prestador de serviços, para suprir lacunas do setor privado. Integram a administração indireta (Decreto-Lei 200/1967, art. 4º, II). Hoje há estatais que exploram atividade econômica em sentido estrito (como a do petróleo) e estatais que prestam serviço público (como a dos correios ou as de distribuição de energia). Mesmo prestando serviço público, continuam com personalidade de direito privado.",
      },
      {
        termo: "Quando o Estado explora atividade econômica",
        faz: "É exceção. Pela CF (art. 173), ressalvados os casos previstos nela, a exploração direta de atividade econômica pelo Estado só é permitida quando necessária aos imperativos da segurança nacional ou a relevante interesse coletivo, definidos em lei. Os “casos previstos na CF” são sobretudo os monopólios da União (art. 177): pesquisa e lavra de petróleo, gás natural e outros hidrocarbonetos; refino do petróleo; importação e exportação desses produtos; transporte marítimo do petróleo nacional e transporte por conduto; minérios e minerais nucleares (salvo radioisótopos, que podem ser permitidos).",
      },
      {
        termo: "Atividade econômica x serviço público",
        faz: "Atividades não econômicas: as exclusivas do Estado, que vêm do poder de império, não se delegam e não visam lucro (prestação jurisdicional, defesa das fronteiras); e as de interesse social sem fim lucrativo, ligadas aos direitos sociais, prestadas pelo Estado e também por particulares do terceiro setor. Atividades econômicas em sentido amplo (gênero, segundo o STF) têm duas espécies: atividade econômica em sentido estrito (indústria, comércio e serviços privados com lucro; em regra da iniciativa privada, só excepcionalmente do Estado) e serviços públicos exploráveis com lucro, pelo Estado ou por particulares (telefonia, energia elétrica, transporte coletivo).",
        pista: "As estatais podem fazer as duas coisas: explorar atividade econômica em sentido estrito ou prestar serviço público. Isso muda as prerrogativas que elas recebem.",
      },
      {
        termo: "Lei das Estatais (Lei 13.303/2016)",
        faz: "É o estatuto jurídico da empresa pública, da sociedade de economia mista e das suas subsidiárias, previsto no art. 173, § 1º, da CF. Tem alcance nacional (União, estados, DF e municípios) e vale para as estatais que exploram atividade econômica, ainda que em monopólio, e para as que prestam serviço público. Parte da doutrina entende que não se aplica às estatais que prestam serviço público sem finalidade lucrativa (exemplo: a empresa pública federal de serviços hospitalares de apoio às universidades).",
        pista: "O art. 173, § 1º, manda a lei tratar de: I) função social e fiscalização pelo Estado e pela sociedade; II) sujeição ao regime próprio das empresas privadas, inclusive nos direitos e obrigações civis, comerciais, trabalhistas e tributários; III) licitação e contratação, observados os princípios da Administração; IV) conselhos de administração e fiscal, com participação de acionistas minoritários; V) mandatos, avaliação de desempenho e responsabilidade dos administradores.",
      },
      {
        termo: "Empresa pública x sociedade de economia mista: conceitos",
        faz: "Empresa pública (Lei 13.303, art. 3º): personalidade de direito privado, criação autorizada por lei, patrimônio próprio, capital social todo detido pela União, por estado, DF ou município; desde que a maioria do capital votante fique com o ente, admite-se no capital a participação de outras pessoas de direito público e de entidades da indireta. Sociedade de economia mista (art. 4º): personalidade de direito privado, criação autorizada por lei, forma de sociedade anônima, com a maioria das ações com direito a voto pertencendo à União, a estado, DF, município ou a entidade da indireta.",
        pista: "Exemplos de empresa pública: a dos correios, o banco federal de desenvolvimento econômico e social, a companhia federal de abastecimento, a de infraestrutura aeroportuária. Exemplos de sociedade de economia mista: a estatal do petróleo e o banco federal de economia mista.",
      },
      {
        termo: "Subsidiárias",
        faz: "Empresa estatal cuja maioria das ações com direito a voto pertence, direta ou indiretamente, a empresa pública ou a sociedade de economia mista (Decreto 8.945/2016, art. 2º, IV). Têm personalidade jurídica própria, diferente da controladora, e também seguem a Lei das Estatais. Há divergência sobre se integram a administração indireta: uma corrente diz que não, porque o Decreto-Lei 200/1967 não as menciona; outra diz que sim.",
      },
      {
        termo: "Criação e extinção das estatais",
        faz: "Dois passos: 1) lei específica (lei ordinária com conteúdo específico, que pode trazer diretrizes de funcionamento) autoriza a criação; 2) o Executivo toma as providências concretas, e a personalidade só começa com o registro dos atos constitutivos, por exemplo na junta comercial (Código Civil, art. 45). Pela simetria das formas, a extinção também exige autorização em lei mais ato do Executivo. Mas o STF (ADI 6.241, 2021) admitiu que a autorização legislativa para alienar estatais seja genérica, como numa lei que cria um programa de privatizações sem listar as empresas.",
      },
      {
        termo: "Subsidiárias: criação e venda",
        faz: "Criar subsidiária ou participar de empresa privada depende de autorização legislativa, em cada caso (CF, art. 37, XX). Mas o STF (ADI 1.649) decidiu que basta a previsão na própria lei que autorizou a criação da estatal matriz: a autorização pode ser genérica. O Decreto 8.945/2016 adota isso (art. 6º), e, se a autorização for genérica, o conselho de administração autoriza cada subsidiária de forma individual (art. 7º).",
        pista: "STF (ADI 5.624, 2019): vender o controle acionário da empresa pública ou da sociedade de economia mista matriz exige autorização legislativa e licitação; vender o controle de subsidiárias e controladas não exige lei nem licitação, mas exige procedimento que respeite os princípios da Administração e a competitividade.",
      },
      {
        parte: "11. Estatais: regime, controle, pessoal, licitação e bens",
        termo: "Regime jurídico híbrido",
        faz: "O regime é essencialmente privado, mas derrogado em parte por normas expressas de direito público, que mantêm o vínculo com o ente que criou a empresa. Nenhuma entidade da Administração fica totalmente no direito privado. Pela doutrina clássica, a estatal que explora atividade econômica segue sobretudo o direito privado (CF, art. 173, § 1º, II: regime das empresas privadas, inclusive nas obrigações civis, comerciais, trabalhistas e tributárias); a que presta serviço público tem mais normas de direito público.",
        pista: "A Lei das Estatais unificou várias regras para as duas categorias: transparência (art. 8º), gestão de riscos e controle interno (art. 9º), conselho de administração (arts. 16 a 22) e licitações e contratos (arts. 28 a 84).",
      },
      {
        termo: "Controle das estatais",
        faz: "Estão sob supervisão ministerial (tutela), que é controle finalístico: verifica se os resultados atendem à finalidade da criação. Não há subordinação, só vinculação. Lei 13.303, art. 89: a supervisão não pode reduzir nem suprimir a autonomia dada pela lei que autorizou a criação, nem autoriza ingerência do supervisor na administração e no funcionamento da empresa. Também sofrem controle externo, do Legislativo com o auxílio do Tribunal de Contas, e controle do Judiciário.",
      },
      {
        termo: "Pessoal das estatais",
        faz: "São empregados públicos, regidos pela CLT, não servidores estatutários; as ações entre eles e a empresa vão à Justiça do Trabalho. Exceção: alguns dirigentes (diretores, conselheiros) têm vínculo previsto no estatuto da empresa, chamado estatutário, que não se confunde com o estatuto dos servidores. O concurso público é obrigatório, mesmo para estatal que atua em competição com a iniciativa privada (Súmula 231 do TCU).",
        pista: "O empregado concursado não tem a estabilidade do art. 41 da CF (Súmula 390, II, do TST). Mas o STF (Tema 1.022, RE 688.267, 2024) fixou que a demissão do empregado concursado deve ser motivada em ato formal, com fundamento razoável, sem exigir processo administrativo nem justa causa trabalhista.",
      },
      {
        termo: "Teto remuneratório nas estatais",
        faz: "O teto (CF, art. 37, XI) alcança a administração direta, autárquica e fundacional. Empresas públicas, sociedades de economia mista e subsidiárias só se submetem a ele se forem dependentes, isto é, se receberem recursos do ente para pagar despesas de pessoal ou de custeio em geral (art. 37, § 9º). As não dependentes podem pagar acima do subsídio dos ministros do STF.",
      },
      {
        termo: "Licitações e contratos das estatais",
        faz: "Em regra, licitam (CF, art. 37, XXI). A CF (art. 173, § 1º, III) permitiu um regime próprio, e a Lei 13.303/2016 criou regras de licitação para as estatais, parecidas com as dos entes públicos em geral. Mas elas não precisam licitar na atividade-fim: comercialização, prestação ou execução direta de produtos, serviços ou obras ligados ao seu objeto social (art. 28, § 3º, I). Nos contratos, a Lei 13.303 retirou as cláusulas exorbitantes; por isso parte da doutrina os vê como contratos de direito privado da Administração, não como contratos administrativos.",
      },
      {
        termo: "Bens das estatais",
        faz: "São bens privados (Código Civil, art. 98) e, em regra, as dívidas não seguem precatório (STF, RE 851.711). Exceções pela atividade: 1) estatal que presta serviço público: os bens diretamente ligados ao serviço recebem proteção de bem público, como a impenhorabilidade, pelo princípio da continuidade (não pela natureza do bem); 2) estatal que presta serviço público próprio do Estado, essencial e sem concorrência: todos os bens ligados direta ou indiretamente ao serviço são impenhoráveis, e as dívidas seguem precatório (exemplo: o serviço postal, STF, RE 220.906).",
        pista: "Parte da doutrina chama essas exceções de “autarquização” das estatais: estender prerrogativas de direito público a estatais em certas situações.",
      },
      {
        parte: "12. Estatais: imunidade, dirigentes, responsabilidade e falência",
        termo: "Imunidade e privilégios fiscais das estatais",
        faz: "A CF não dá às estatais tratamento diferenciado; ao contrário, proíbe que empresas públicas e sociedades de economia mista tenham privilégios fiscais não extensivos ao setor privado (art. 173, § 2º). Mas o STF entende que as estatais que prestam serviço público têm imunidade tributária recíproca (exemplo: a empresa pública que presta o serviço postal, de prestação obrigatória e exclusiva do Estado, RE 407.099). As que exploram atividade econômica em sentido estrito não têm.",
        pista: "A proibição de privilégio fiscal do art. 173, § 2º, vale só para as exploradoras de atividade econômica em sentido estrito, para não prejudicar a livre concorrência (salvo monopólio ou benefício estendido ao setor privado). As prestadoras de serviço público, que não concorrem com o mercado, podem receber privilégios fiscais.",
      },
      {
        termo: "Dirigentes das estatais",
        faz: "Diferente das autarquias, a nomeação dos dirigentes de empresas públicas e sociedades de economia mista não pode depender de aprovação prévia do Legislativo. O STF (ADI 1.642) decidiu que a aprovação legislativa das indicações de presidentes de entidades da indireta se restringe às autarquias e fundações públicas; a intromissão do Legislativo nas diretorias das estatais fere a harmonia entre os Poderes.",
      },
      {
        termo: "Responsabilidade civil das estatais",
        faz: "Depende da atividade. Estatal que presta serviço público: responsabilidade objetiva (CF, art. 37, § 6º), sem precisar provar dolo ou culpa. Estatal que explora atividade econômica em sentido estrito: responsabilidade subjetiva, pelas regras do direito privado; o particular tem de provar a culpa. Em qualquer caso, o ente que criou a estatal responde de forma subsidiária (não solidária): só se o patrimônio da empresa não bastar para pagar as dívidas.",
      },
      {
        termo: "Falência",
        faz: "Empresas públicas e sociedades de economia mista não se sujeitam à falência, qualquer que seja a atividade: a Lei de Falências as exclui expressamente (Lei 11.101/2005, art. 2º, I).",
      },
      {
        termo: "Estatais: o que é comum e o que muda pela atividade",
        faz: "Comum à empresa pública e à sociedade de economia mista: criação autorizada em lei específica; personalidade de direito privado; concurso público; pessoal regido pela CLT, sem estabilidade; teto remuneratório só se forem dependentes; controle do Tribunal de Contas. Pela atividade: as que exploram atividade econômica em sentido estrito seguem sobretudo o direito privado, não têm imunidade e não recebem privilégio fiscal (salvo monopólio ou se estendido ao setor privado); as que prestam serviço público seguem mais o direito público, têm imunidade recíproca e podem receber privilégio fiscal.",
      },
      {
        parte: "13. As três diferenças entre empresa pública e sociedade de economia mista",
        termo: "1ª diferença: capital",
        faz: "Sociedade de economia mista: capital misto, com parte pública e parte privada; exige-se só que a maioria das ações com direito a voto seja do ente ou de entidade da indireta (Lei 13.303, art. 4º). Empresa pública: capital todo público (art. 3º); admite-se a participação de outras pessoas de direito público e de entidades da indireta, desde que a maioria do capital votante fique com o ente (art. 3º, parágrafo único). Nenhum particular pode ter parte do capital de empresa pública.",
        pista: "Por isso a empresa pública pode ser unipessoal (todo o capital é do ente que a criou) ou pluripessoal (somam-se recursos de outras pessoas administrativas). Exemplo de pluripessoal: a empresa federal de processamento de dados da previdência, com 51% da União e 49% da autarquia previdenciária.",
      },
      {
        termo: "2ª diferença: forma jurídica",
        faz: "Sociedade de economia mista: sempre sociedade anônima (Lei 13.303, art. 5º), sujeita à Lei 6.404/1976 (Lei das S.A.), salvo o que a Lei 13.303 dispuser. Empresa pública: qualquer forma admitida em direito, como sociedade limitada ou sociedade anônima.",
        pista: "Na esfera federal, a empresa pública adota preferencialmente a forma de S.A., que é obrigatória para as suas subsidiárias (Decreto 8.945/2016, art. 11).",
      },
      {
        termo: "3ª diferença: foro",
        faz: "Estatais estaduais e municipais: Justiça Estadual para as duas. Na esfera federal, a empresa pública tem as causas comuns julgadas pela Justiça Federal (CF, art. 109, I), salvo falência, acidente de trabalho, Justiça Eleitoral e Justiça do Trabalho; a sociedade de economia mista federal vai à Justiça Estadual (Súmula 556 do STF). Regra: Justiça Estadual; exceção: empresa pública federal.",
        pista: "Ação sobre o vínculo de emprego entre o empregado e a estatal vai sempre à Justiça do Trabalho (CF, art. 114, I).",
      },
    ],
    cuidado:
      "CNPJ não dá personalidade jurídica ao órgão: é só um registro para fins fiscais. Outras pegadinhas: descentralização cria pessoa nova e não tem hierarquia (só vinculação); desconcentração cria órgão e tem hierarquia; a outorga é feita por lei, a delegação por ato ou contrato; a lei cria a autarquia, mas só autoriza empresa pública, sociedade de economia mista e fundação, que nascem com o registro; só órgãos independentes e autônomos têm capacidade processual para defender prerrogativas; agência executiva é qualificação, não entidade nova; a autonomia das agências reguladoras é só perante o Executivo; a OAB não é autarquia; estatal não vai à falência; sociedade de economia mista federal é julgada na Justiça Estadual; vender subsidiária não exige lei nem licitação, vender a matriz exige as duas.",
  },
  questoes: [
    {
      topico: "Classificação dos órgãos",
      subassunto: "Posição estatal",
      dificuldade: 4,
      raciocinio: "Do topo para a base: vem da Constituição, dirige, decide e executa.",
      enunciado:
        "Na classificação mais usada pela doutrina quanto à posição estatal, a Câmara dos Deputados, um ministério, um departamento ministerial e uma seção de expediente são, respectivamente, órgãos",
      alternativas: [
        "autônomos, independentes, subalternos e superiores",
        "independentes, superiores, autônomos e subalternos",
        "independentes, autônomos, superiores e subalternos",
        "superiores, autônomos, independentes e subalternos",
        "autônomos, superiores, subalternos e independentes",
      ],
      correta: 2,
      explicacao:
        "Independentes vêm da Constituição, sem subordinação. Autônomos ficam logo abaixo, com autonomia, como os ministérios. Superiores dirigem sem autonomia. Subalternos executam.",
      explicacaoErradas:
        "“Autônomos, independentes” troca as duas primeiras posições. “Independentes, superiores, autônomos” inverte o ministério e o departamento. “Superiores, autônomos, independentes” e “autônomos, superiores, subalternos” deslocam o órgão constitucional do topo.",
      pegadinha: "Autônomo fica abaixo do independente, mesmo com nome forte.",
      conhecimento:
        "Parte da doutrina também põe entre os independentes o Ministério Público e os Tribunais de Contas, ponto discutido por outros autores.",
    },
    {
      topico: "Classificação dos órgãos",
      subassunto: "Estrutura e atuação",
      dificuldade: 4,
      raciocinio: "Uma coisa é a estrutura; outra é como a vontade é formada.",
      enunciado:
        "Um conselho federal decide por voto dos seus membros e não possui nenhum outro órgão dentro de si. Uma diretoria, chefiada por uma pessoa que decide sozinha, reúne várias coordenações. Esses órgãos são, respectivamente,",
      alternativas: [
        "singular e simples; colegiado e composto",
        "simples e colegiado; composto e singular",
        "composto e colegiado; simples e singular",
        "colegiado e composto; singular e simples",
        "simples e singular; composto e colegiado",
      ],
      correta: 1,
      explicacao:
        "Sem outros órgãos dentro, é simples; com outros, é composto. Decisão em conjunto caracteriza o colegiado; decisão de uma pessoa, o singular.",
      explicacaoErradas:
        "“Singular e simples; colegiado e composto” erra o modo de decidir do conselho e da diretoria. “Composto e colegiado” diz que o conselho tem órgãos internos. “Colegiado e composto; singular e simples” também inverte a estrutura. “Simples e singular” ignora a votação.",
      pegadinha: "Ter muitos membros não torna o órgão composto: composição se mede em órgãos, não em pessoas.",
      conhecimento:
        "Parte da doutrina fala ainda em órgãos diretivos e subordinados.",
    },
    {
      topico: "Órgãos",
      subassunto: "CNPJ e contrato de desempenho",
      dificuldade: 5,
      raciocinio: "O art. 37, § 8º, é sobre metas, e o CNPJ não muda a natureza do órgão.",
      enunciado:
        "Um órgão da Administração direta tem CNPJ próprio e firma com o poder público contrato que fixa metas de desempenho e amplia sua autonomia gerencial. Sobre o caso, é correto afirmar que",
      alternativas: [
        "o CNPJ transforma o órgão em pessoa jurídica, com patrimônio próprio",
        "o contrato só seria possível se o órgão tivesse sido antes convertido em autarquia por decreto do Presidente",
        "o CNPJ é vedado a qualquer órgão sem personalidade jurídica, por falta de capacidade de ser parte",
        "o contrato é admitido, e cabe à lei tratar de prazo, controles e remuneração",
        "o contrato é vedado, pois a Constituição não prevê metas para a Administração direta, só para a indireta",
      ],
      correta: 3,
      explicacao:
        "O art. 37, § 8º, da Constituição prevê o contrato para órgãos e entidades da direta e da indireta. Cabe à lei dispor sobre prazo, controles e critérios de avaliação e remuneração do pessoal. O CNPJ é registro fiscal, sem dar personalidade.",
      explicacaoErradas:
        "“Transforma o órgão em pessoa jurídica” confunde cadastro com personalidade. “Convertido em autarquia” e “só para a indireta” limitam um texto que fala em órgãos e entidades. “Vedado a qualquer órgão” contraria a prática: órgãos podem ter CNPJ.",
      pegadinha: "A doutrina critica a ideia de contrato entre órgão e a própria pessoa, mas a Constituição a prevê.",
      conhecimento:
        "Esse instrumento veio com a EC 19/1998. A Lei 13.934/2019 o regulamentou com o nome de contrato de desempenho.",
    },
    {
      topico: "Criação de órgãos",
      subassunto: "Lei e decreto",
      dificuldade: 5,
      raciocinio: "Decreto organiza; não cria nem extingue órgão.",
      enunciado:
        "Com a meta de reduzir custos, o Presidente da República pretende, por decreto, extinguir uma secretaria de um ministério, reagrupando suas tarefas. Quanto a essa medida,",
      alternativas: [
        "é válida, pois o Presidente pode extinguir órgãos por decreto se não aumentar a despesa",
        "é válida apenas com autorização do ministro da pasta",
        "é inválida, porque a extinção de órgão exige lei",
        "é inválida, porque só o Congresso pode reorganizar um ministério sem qualquer ato do Presidente",
        "é válida porque, se a lei criou o órgão, o decreto pode extingui-lo por simetria de formas",
      ],
      correta: 2,
      explicacao:
        "Art. 84, VI, “a”: por decreto, o Presidente dispõe sobre organização e funcionamento, quando não houver aumento de despesa nem criação ou extinção de órgãos. Art. 48, XI: a criação e a extinção de ministérios e órgãos cabem à lei.",
      explicacaoErradas:
        "“Se não aumentar a despesa” esquece a segunda condição do art. 84, VI, “a”. “Autorização do ministro” não supre a lei. “Sem qualquer ato do Presidente” erra, pois o Presidente organiza por decreto e tem iniciativa da lei. “Simetria de formas” aponta para a lei, e não para o decreto.",
      pegadinha: "Sem aumento de despesa não é o único requisito: criar ou extinguir órgão continua vedado.",
      conhecimento:
        "O inciso VI, “b”, permite extinguir por decreto função ou cargo vago, o que é diferente de extinguir órgão.",
    },
    {
      topico: "Criação de órgãos",
      subassunto: "Iniciativa e simetria",
      dificuldade: 5,
      raciocinio: "Quem tem a iniciativa é o chefe do Poder que terá o órgão.",
      enunciado:
        "Um deputado apresenta projeto que cria novo órgão na estrutura do Poder Executivo federal. O projeto é aprovado e sancionado. Pela Constituição e pela jurisprudência,",
      alternativas: [
        "não há vício, pois a lei é o instrumento certo e a iniciativa é irrelevante",
        "a sanção supre o vício de iniciativa, por isso a lei é válida",
        "o vício só existiria se o órgão fosse criado em estado ou município, jamais na esfera federal",
        "há vício de iniciativa, reservada ao Presidente",
        "a iniciativa era do Senado, por ser a Casa que representa os estados na Federação brasileira",
      ],
      correta: 3,
      explicacao:
        "O art. 61, § 1º, II, “e”, reserva ao Presidente a iniciativa de leis sobre criação e extinção de ministérios e órgãos da Administração. O vício não é sanado pela sanção, e a regra se aplica por simetria aos estados e municípios.",
      explicacaoErradas:
        "“A iniciativa é irrelevante” contraria o art. 61. “A sanção supre” foi superada: a Súmula 5 do STF, que dizia isso, não é mais aplicada. “Jamais na esfera federal” inverte a regra. “Do Senado” é invenção.",
      pegadinha: "Vício de iniciativa é inconstitucionalidade formal e não se corrige pela sanção.",
      conhecimento:
        "Na ADI 1.275, o STF aplicou a regra por simetria a uma lei estadual.",
    },
    {
      topico: "Órgãos no Legislativo",
      subassunto: "Resolução e lei",
      dificuldade: 5,
      raciocinio: "Cargo da Casa, por resolução; remuneração, por lei.",
      enunciado:
        "A Câmara dos Deputados pretende criar cargos nos seus serviços e fixar a respectiva remuneração. Pela Constituição, os instrumentos são",
      alternativas: [
        "lei de iniciativa do Presidente da República para os dois atos, porque a Casa não dispõe sobre pessoal",
        "decreto legislativo para os dois atos, por tratar-se de matéria interna",
        "resolução para criar os cargos e lei para fixar a remuneração",
        "resolução para os dois atos, inclusive para a remuneração, sem sanção do Presidente",
        "emenda ao regimento interno",
      ],
      correta: 2,
      explicacao:
        "Art. 51, IV: a Câmara dispõe sobre sua organização, funcionamento, polícia e criação, transformação ou extinção de cargos de seus serviços, com iniciativa de lei para fixar a remuneração. O art. 52, XIII, traz regra igual para o Senado.",
      explicacaoErradas:
        "“Iniciativa do Presidente da República” ignora a competência privativa. “Decreto legislativo” não é o ato usado aqui. “Resolução para os dois atos” esquece a lei da remuneração. “Emenda ao regimento” não cria cargos remunerados.",
      pegadinha: "A remuneração sempre exige lei, mesmo dentro do Legislativo.",
      conhecimento:
        "A iniciativa da lei sobre a remuneração é da própria Casa.",
    },
    {
      topico: "Conceitos legais",
      subassunto: "Órgão, entidade e autoridade",
      dificuldade: 4,
      raciocinio: "Lei 9.784: órgão aparece também na indireta.",
      enunciado:
        "Pelos conceitos da Lei 9.784/1999, a diretoria de uma autarquia federal e a própria autarquia são, respectivamente,",
      alternativas: [
        "entidade e órgão, pois a personalidade é da diretoria que decide pela autarquia",
        "órgão e entidade",
        "órgãos, porque toda a Administração indireta é composta só por órgãos sem personalidade",
        "entidades, porque tudo que existe na Administração indireta tem personalidade própria",
        "autoridade e órgão, porque a diretoria é um agente e a autarquia é uma unidade da direta",
      ],
      correta: 1,
      explicacao:
        "O art. 1º, § 2º, define órgão como unidade de atuação da estrutura da direta e da indireta, entidade como unidade com personalidade jurídica e autoridade como agente com poder de decisão.",
      explicacaoErradas:
        "“Entidade e órgão” inverte os conceitos. “Órgãos, porque toda a Administração indireta” nega a personalidade da autarquia. “Entidades, porque tudo” a dá também ao órgão interno. “Autoridade e órgão” erra os dois.",
      pegadinha: "Dentro de uma entidade também há órgãos.",
      conhecimento:
        "A desconcentração ocorre dentro de uma pessoa, inclusive em entidade da indireta.",
    },
    {
      topico: "Fundações",
      subassunto: "Lei específica e lei complementar",
      dificuldade: 5,
      raciocinio: "Art. 37, XIX, exige duas leis, de naturezas diferentes.",
      enunciado:
        "Para instituir uma fundação pública de direito privado, o inciso XIX do art. 37 da Constituição exige",
      alternativas: [
        "só lei complementar, que cria diretamente a fundação e já lhe dá personalidade jurídica",
        "só decreto do chefe do Executivo, depois de aprovação do estatuto pelo Ministério Público",
        "lei específica que crie a entidade, sem necessidade de registro, e lei ordinária sobre suas áreas",
        "lei ordinária qualquer, desde que trate de vários temas do mesmo ministério",
        "lei específica que autorize e lei complementar que defina as áreas de atuação",
      ],
      correta: 4,
      explicacao:
        "Lei específica autoriza a instituição da fundação. Cabe à lei complementar definir as áreas de sua atuação. A de direito privado adquire personalidade com o registro dos atos constitutivos.",
      explicacaoErradas:
        "“Só lei complementar” cria o que depende de lei específica. “Só decreto” dispensa a lei. “Sem necessidade de registro” descreve a fundação de direito público, e “lei ordinária sobre suas áreas” erra a espécie. “Vários temas” contraria a ideia de lei específica.",
      pegadinha: "A fundação de direito público é criada diretamente pela lei, como uma autarquia.",
      conhecimento:
        "A lei complementar do art. 37, XIX, ainda não foi editada.",
    },
    {
      topico: "Agência executiva",
      subassunto: "Qualificação",
      dificuldade: 5,
      raciocinio: "Não é entidade nova: é um título dado a entidade que já existe.",
      enunciado:
        "Uma autarquia federal apresenta plano de reestruturação e desenvolvimento institucional, celebra contrato de gestão com o ministério supervisor e recebe a qualificação de agência executiva. Sobre isso, é correto afirmar que",
      alternativas: [
        "surgiu uma nova pessoa jurídica, que substitui a autarquia e assume suas atribuições",
        "a autarquia passa a ser empresa pública, com regime de direito privado",
        "a qualificação depende de lei específica que crie uma nova entidade reguladora do setor",
        "a qualificação é dada por ato do Executivo e pode alcançar autarquias e fundações",
        "a qualificação só cabe a entidades privadas sem fins lucrativos que recebam verbas federais",
      ],
      correta: 3,
      explicacao:
        "Agência executiva é título conferido por ato do Executivo a autarquia ou fundação que cumpra os requisitos da Lei 9.649/1998. A entidade continua a mesma.",
      explicacaoErradas:
        "“Nova pessoa jurídica” e “passa a ser empresa pública” desconsideram que é só um título. “Nova entidade reguladora” confunde com agência reguladora. “Entidades privadas sem fins lucrativos” descreve OS ou OSCIP.",
      pegadinha: "Agência reguladora nasce da lei; agência executiva é qualificação de entidade já existente.",
      conhecimento:
        "A perda da qualificação também ocorre por ato do Executivo, sem extinguir a entidade.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-04",
  resumo: {
    ideia:
      "O Sistema Nacional de Trânsito reúne órgãos normativos, executivos, de fiscalização e de recursos. A aula mostra o que cabe a cada um e os limites de direção do motorista profissional. São 33 blocos: motorista profissional: limites; motorista profissional: descanso e controle; SNT: conceito e objetivos; SNT: composição e coordenação; Contran: composição; Contran: competências I a VII; Contran: competências VIII a XV; consulta pública e ad referendum; Câmaras Temáticas; Senatran: gestão e correição; Senatran: registros e dados; Senatran: educação, sinalização e exterior; PRF: base e incisos I a VI; PRF: incisos VII a XIII; órgãos rodoviários; Cetran; Detran: competências; Detran: infrações privativas; Municípios: competências; Municípios: infrações privativas; Municípios: integração e convênios; Polícia Militar; JARI; disposições gerais e convênios; pedestres: por onde andar; pedestres: travessia; cidadão; educação: dever e campanhas; educação: escolas, MEC e Saúde; publicidade com mensagem educativa; sanções e programas de prevenção; normas citadas nas questões; leituras de prova.",
    itens: [
      {
        parte: "1. Motorista profissional: limites",
        termo: "Quem é alcançado",
        faz: "As regras dos arts. 67-C a 67-E valem para o motorista profissional do transporte rodoviário coletivo de passageiros e do transporte rodoviário de cargas. Vieram da Lei 13.103/15 (lei do motorista).",
      },
      {
        termo: "Tempo de direção",
        faz: "Máximo de 5h30 seguidas. Carga: 30 min em cada 6 h. Passageiros: 30 min a cada 4 h.",
        pista: "5h30 é o teto contínuo para os dois tipos de transporte.",
      },
      {
        termo: "Carga: 30 min em 6 h",
        faz: "No transporte de carga, o descanso é de 30 minutos dentro de cada 6 horas. Pode ser fracionado, e o tempo de direção também, desde que nunca passe de 5h30 contínuas ao volante.",
      },
      {
        termo: "Passageiros: 30 min a cada 4 h",
        faz: "No transporte de passageiros, o descanso é de 30 minutos a cada 4 horas. Também pode ser fracionado, assim como o tempo de direção.",
        pista: "Questão que troca 30 min por 20 min está errada.",
      },
      {
        termo: "Falta de ponto de parada",
        faz: "O Contran regulamenta as exceções quando não há ponto de parada ou vaga na rota. Nesse caso, o motorista de carga não sofre penalidade por não cumprir o descanso no lugar previsto.",
        pista: "Regra incluída em 2023.",
      },
      {
        termo: "Lista de pontos de parada",
        faz: "A União ou o ente com circunscrição sobre a via publica e revisa a relação dos pontos de parada e de descanso e o número de vagas (art. 10 da Lei 13.103).",
      },
      {
        termo: "Quem controla as 5h30",
        faz: "O próprio motorista profissional é responsável por controlar e registrar o tempo de direção para não passar de 5h30 seguidas.",
      },
      {
        parte: "2. Motorista profissional: descanso e controle",
        termo: "Descanso",
        faz: "11 horas em cada 24 horas. O STF derrubou o trecho que permitia fracionar.",
      },
      {
        termo: "Texto da lei × STF",
        faz: "O texto do CTB ainda fala em fracionar as 11 horas, gozar no veículo e coincidir com as paradas, com o primeiro período de 8 horas seguidas. O STF declarou esse trecho inconstitucional: hoje vale o descanso de 11 horas sem fracionar.",
        pista: "Questão que copia o texto antigo cobra a letra da lei; leia o comando.",
      },
      {
        termo: "Início da viagem",
        faz: "O motorista só começa uma viagem com o descanso diário integral cumprido. Início de viagem é a partida na ida ou no retorno, com ou sem carga. As partidas nos dias seguintes, até o destino, são continuação da mesma viagem.",
      },
      {
        termo: "O que conta como direção",
        faz: "Tempo de direção é só o período em que o motorista está de fato ao volante, entre a origem e o destino. Espera de embarque, carga e descarga não entram na conta.",
      },
      {
        termo: "Ninguém pode mandar viajar",
        faz: "Transportador, embarcador, consignatário, operador de terminal, operador de transporte multimodal e agente de cargas não podem permitir ou ordenar que o motorista viaje sem o descanso. Vale também para o motorista subcontratado.",
      },
      {
        termo: "Meios de controle",
        faz: "O tempo pode ser controlado por registrador instantâneo inalterável de velocidade e tempo, diário de bordo, papeleta ou ficha de trabalho externo, ou meio eletrônico. A lista é só de exemplos.",
        pista: "O equipamento deve funcionar sem interferência do condutor.",
      },
      {
        termo: "Guarda dos dados",
        faz: "A guarda, a preservação e a exatidão das informações do registrador cabem ao condutor.",
      },
      {
        parte: "3. SNT: conceito e objetivos",
        termo: "Conceito do SNT (art. 5º)",
        faz: "Conjunto de órgãos e entidades da União, dos Estados e dos Municípios que exercem planejamento, administração, normatização, pesquisa, registro e licenciamento de veículos, formação, habilitação e reciclagem de condutores, educação, engenharia, operação do sistema viário, policiamento, fiscalização, julgamento de infrações e de recursos e aplicação de penalidades.",
      },
      {
        termo: "Trânsito (art. 1º, § 1º)",
        faz: "Uso das vias por pessoas, veículos e animais, isolados ou em grupos, conduzidos ou não, para circulação, parada, estacionamento e operação de carga ou descarga.",
        pista: "Questão que diz “somente por veículos” está errada.",
      },
      {
        termo: "Trânsito seguro (§ 2º)",
        faz: "Trânsito em condições seguras é direito de todos e dever dos órgãos do SNT, que adotam as medidas para garanti-lo.",
      },
      {
        termo: "Responsabilidade objetiva (§ 3º)",
        faz: "Os órgãos do SNT respondem objetivamente, sem precisar provar culpa, pelos danos causados ao cidadão por ação, omissão ou erro nos programas, projetos e serviços do trânsito seguro.",
        pista: "“Subjetivamente” ou “precisa provar culpa” = errado.",
      },
      {
        termo: "Prioridade à vida (§ 5º)",
        faz: "Os órgãos do SNT dão prioridade em suas ações à defesa da vida, incluída a preservação da saúde e do meio ambiente.",
      },
      {
        termo: "Objetivo 1: diretrizes",
        faz: "Estabelecer diretrizes da Política Nacional de Trânsito, com foco em segurança, fluidez, conforto, defesa ambiental e educação para o trânsito, e fiscalizar seu cumprimento.",
      },
      {
        termo: "Objetivo 2: padronização",
        faz: "Fixar, por normas e procedimentos, a padronização de critérios técnicos, financeiros e administrativos para executar as atividades de trânsito.",
      },
      {
        termo: "Objetivo 3: informação",
        faz: "Estabelecer fluxos permanentes de informação entre os órgãos, para facilitar as decisões e integrar o sistema.",
        pista: "São só 3 objetivos (art. 6º). “Rever toda a legislação” não é objetivo.",
      },
      {
        parte: "4. SNT: composição e coordenação",
        termo: "Composição (art. 7º)",
        faz: "Sete grupos: Contran; conselhos estaduais de trânsito; órgãos executivos de trânsito; órgãos executivos rodoviários; PRF; Polícias Militares; JARI.",
      },
      {
        termo: "Quem não faz parte",
        faz: "Polícia Civil, Polícia Federal, Polícia Ferroviária Federal, bombeiros e Câmaras Temáticas não integram o SNT.",
        pista: "Câmara Temática é vinculada ao Contran, mas não é órgão do sistema.",
      },
      {
        termo: "Normativos × executivos",
        faz: "Normativos e consultivos: Contran (federal) e conselhos estaduais. Executivos de trânsito: Senatran (União), Detran (Estado) e órgão municipal. Executivos rodoviários: DNIT na União e os órgãos rodoviários dos Estados e Municípios.",
      },
      {
        termo: "Portos (art. 7º-A)",
        faz: "A autoridade portuária ou a concessionária de porto organizado pode fazer convênio com os órgãos do SNT, com participação dos Municípios e Estados interessados, só para facilitar a autuação.",
      },
      {
        termo: "Área do porto",
        faz: "O convênio vale para toda a área do porto: terminais alfandegados, estações de transbordo, instalações de pequeno porte, estacionamentos e vias internas.",
      },
      {
        termo: "Coordenação máxima (art. 9º)",
        faz: "O Presidente da República designa o ministério ou órgão da Presidência que coordena o SNT. A ele fica vinculado o Contran e subordinado o órgão máximo executivo de trânsito da União (Senatran).",
        pista: "Contran = vinculado. Senatran = subordinado.",
      },
      {
        termo: "Coordenar × coordenação máxima",
        faz: "O Contran é o coordenador do sistema. A coordenação máxima é do ministério designado pelo Presidente.",
      },
      {
        parte: "5. Contran: composição",
        termo: "Contran",
        faz: "Coordenador do sistema e órgão máximo normativo e consultivo. É presidido por um ministro.",
      },
      {
        termo: "Ministros do Contran",
        faz: "Pela Lei 14.599/23, é formado pelos ministros de 12 áreas: ciência e tecnologia; educação; defesa; meio ambiente; saúde; justiça; relações exteriores; indústria e comércio; agropecuária; transportes terrestres; segurança pública; mobilidade urbana.",
        pista: "Minas e energia e trabalho não aparecem na lista.",
      },
      {
        termo: "Quem preside",
        faz: "O ministro a quem está subordinado o órgão máximo executivo de trânsito da União.",
      },
      {
        termo: "Representantes",
        faz: "Os ministros podem ser representados por servidor de cargo em comissão de nível 17 ou superior, ou por oficial-general.",
      },
      {
        termo: "Secretário-executivo",
        faz: "O dirigente do órgão máximo executivo de trânsito da União atua como secretário-executivo do Contran.",
      },
      {
        termo: "Quórum",
        faz: "O Contran delibera por maioria absoluta.",
      },
      {
        termo: "Convidados (art. 10-A)",
        faz: "Podem ser convidados a participar das reuniões, sem direito a voto, representantes de órgãos e entidades ligados ao tema tratado.",
      },
      {
        parte: "6. Contran: competências I a VII",
        termo: "Normas e PNT (I)",
        faz: "Estabelecer as normas regulamentares do CTB e as diretrizes da Política Nacional de Trânsito.",
      },
      {
        termo: "Coordenar o sistema (II)",
        faz: "Coordenar os órgãos do SNT para integrar as suas atividades.",
      },
      {
        termo: "Câmaras Temáticas (IV)",
        faz: "Criar Câmaras Temáticas para estudar temas específicos.",
      },
      {
        termo: "Regimentos (V)",
        faz: "Aprovar o próprio regimento interno e fixar as diretrizes para o funcionamento dos conselhos estaduais.",
      },
      {
        termo: "Regimento das JARI (VI)",
        faz: "Estabelecer as diretrizes do regimento das JARI.",
        pista: "O regimento é de cada JARI; o Contran só dá as diretrizes.",
      },
      {
        termo: "Uniformidade (VII)",
        faz: "Zelar pela uniformidade e pelo cumprimento das normas do CTB e das resoluções complementares.",
      },
      {
        parte: "7. Contran: competências VIII a XV",
        termo: "Infrações e multas (VIII)",
        faz: "Normatizar o enquadramento das condutas, a fiscalização, a aplicação de penalidades e medidas administrativas, a arrecadação das multas e o repasse dos valores.",
      },
      {
        termo: "Consultas (IX)",
        faz: "Responder às consultas sobre a aplicação da legislação e dos procedimentos normativos de trânsito.",
      },
      {
        termo: "Habilitação e registro (X)",
        faz: "Normatizar aprendizagem, habilitação, expedição de documentos de condutores, registro e licenciamento de veículos.",
        pista: "Contran normatiza; a Senatran estabelece procedimentos.",
      },
      {
        termo: "Sinalização (XI)",
        faz: "Aprovar, complementar ou alterar os dispositivos de sinalização e os equipamentos de trânsito.",
      },
      {
        termo: "Avocar processos (XIII)",
        faz: "Chamar para si processos sobre conflito de competência ou de circunscrição e, quando preciso, unificar decisões administrativas. Só o Contran faz isso.",
      },
      {
        termo: "Conflitos",
        faz: "No âmbito dos municípios, Cetran. Entre União, estados e DF, Contran.",
        pista: "Art. 12, XIV, para o Contran; art. 14, IX, para o conselho estadual.",
      },
      {
        termo: "Formação do candidato (XV)",
        faz: "Normatizar o processo de formação do candidato à CNH: conteúdo, carga horária, avaliações, exames e fiscalização.",
      },
      {
        termo: "Contran não julga multa",
        faz: "Questão antiga dava ao Contran a tarefa de apreciar recursos das instâncias inferiores. Pelas regras atuais, o Contran não julga recurso de multa: a 2ª instância segue o art. 289 (colegiado especial na União; conselho estadual nos demais casos).",
      },
      {
        termo: "Não fiscaliza",
        faz: "O Contran é normativo e consultivo. Não executa fiscalização, não autua e não aplica multa.",
      },
      {
        parte: "8. Consulta pública e ad referendum",
        termo: "Política Nacional de Trânsito",
        faz: "As diretrizes da Política Nacional de Trânsito foram fixadas pelo Contran na Resolução 514/14.",
      },
      {
        termo: "Consulta pública (§ 1º)",
        faz: "As propostas de normas do Contran passam por consulta pública na internet por, no mínimo, 30 dias.",
      },
      {
        termo: "Contribuições (§ 2º)",
        faz: "As contribuições recebidas na consulta ficam disponíveis para consulta por 2 anos.",
      },
      {
        termo: "Ad referendum (§ 3º)",
        faz: "Em caso de urgência, o presidente do Contran pode editar deliberação ad referendum, ou seja, antes da votação do plenário.",
      },
      {
        termo: "Prazo de 120 dias (§ 4º)",
        faz: "A deliberação ad referendum perde a eficácia se não for aprovada pelo plenário em 120 dias. Os efeitos já produzidos ficam mantidos.",
        pista: "Ela dispensa a consulta pública, e é proibido reeditar a mesma deliberação.",
      },
      {
        termo: "Sinalização e comportamento (§ 5º)",
        faz: "Ao normatizar sinalização, o Contran deve considerar estímulos ao comportamento dos usuários da via.",
      },
      {
        parte: "9. Câmaras Temáticas",
        termo: "O que são (art. 13)",
        faz: "Órgãos técnicos vinculados ao Contran. Estudam assuntos específicos e oferecem sugestões e base técnica para as decisões do colegiado.",
        pista: "Vinculadas ao Contran, e não ao conselho estadual.",
      },
      {
        termo: "Fora do sistema",
        faz: "As Câmaras Temáticas não aparecem no art. 7º. Ajudam o Contran, mas não são órgãos do SNT.",
      },
      {
        termo: "Quem cria",
        faz: "O próprio Contran cria as Câmaras Temáticas (art. 12, IV).",
      },
      {
        termo: "Quem integra",
        faz: "Especialistas que representam os órgãos executivos de trânsito da União, dos Estados e dos Municípios, em igual número, e segmentos da sociedade ligados ao trânsito, sempre como pessoa jurídica.",
      },
      {
        termo: "Indicação e designação",
        faz: "Os membros são indicados conforme o regimento do Contran e designados pelo dirigente do órgão coordenador máximo do SNT.",
      },
      {
        termo: "Coordenação da câmara (§ 3º)",
        faz: "Cada Câmara Temática é coordenada por representante do órgão máximo executivo de trânsito da União ou dos ministérios que compõem o Contran.",
      },
      {
        parte: "10. Senatran: gestão e correição",
        termo: "Senatran",
        faz: "Órgão máximo executivo de trânsito da União (antigo Denatran), subordinado ao ministério coordenador do SNT. Suas competências estão no art. 19.",
      },
      {
        termo: "Verbo da Senatran",
        faz: "Na lei, a Senatran “estabelece procedimentos”. Quem “normatiza” é o Contran.",
      },
      {
        termo: "Cumprir a lei (I)",
        faz: "Cumprir e fazer cumprir a legislação e as normas e diretrizes do Contran.",
      },
      {
        termo: "Supervisão e correição (II)",
        faz: "Supervisionar, coordenar e corrigir os órgãos delegados, e controlar e fiscalizar a execução da Política Nacional de Trânsito e do Programa Nacional de Trânsito.",
      },
      {
        termo: "Articulação (III)",
        faz: "Articular-se com os sistemas de trânsito, de transporte e de segurança pública para combater a violência no trânsito.",
      },
      {
        termo: "Improbidade (IV)",
        faz: "Apurar, prevenir e reprimir atos de improbidade contra a fé pública, o patrimônio ou a administração pública ou privada ligados à segurança do trânsito.",
      },
      {
        termo: "Intervenção no Detran (§ 1º)",
        faz: "Se uma sindicância comprovar deficiência técnica ou administrativa, ou improbidade constante, a Senatran, com aprovação do Contran, assume total ou parcialmente as atividades do Detran, direto ou por delegação, até sanar as falhas.",
      },
      {
        termo: "Projetos (V)",
        faz: "Supervisionar projetos e programas de engenharia, educação, administração, policiamento e fiscalização, para uniformizar procedimentos.",
      },
      {
        termo: "Não autua",
        faz: "Fiscalizar e autuar por circulação, estacionamento e parada não é tarefa da Senatran. Cabe aos órgãos executivos locais.",
      },
      {
        parte: "11. Senatran: registros e dados",
        termo: "Procedimentos (VI)",
        faz: "Estabelecer procedimentos de aprendizagem e habilitação, de expedição de documentos de condutores e de registro e licenciamento.",
        pista: "A lei não manda delegar isso ao conselho estadual.",
      },
      {
        termo: "Documentos por delegação (VII)",
        faz: "Expedir PPD, CNH, CRV e CRLV, sempre por delegação aos órgãos executivos dos Estados. A Senatran não expede diretamente.",
      },
      {
        termo: "RENACH e RENAVAM (VIII e IX)",
        faz: "Organizar e manter o registro nacional de habilitações (RENACH) e o de veículos (RENAVAM).",
      },
      {
        termo: "Consulta pela internet (§ 5º)",
        faz: "Desde 2024, o condutor e o proprietário podem consultar os próprios dados do RENACH e do RENAVAM pela internet.",
      },
      {
        termo: "Estatística nacional (X)",
        faz: "Organizar a estatística geral de trânsito do país, definir os dados que os outros órgãos fornecem e divulgá-la.",
        pista: "Executivos de trânsito e rodoviários enviam os dados mês a mês (§ 2º).",
      },
      {
        termo: "Coleta de sinistros (XI)",
        faz: "Estabelecer o modelo padrão de coleta de informações sobre sinistros e estatísticas.",
      },
      {
        termo: "Fundo nacional (XII)",
        faz: "Administrar o fundo nacional de segurança e educação de trânsito (FUNSET), que recebe 5% das multas arrecadadas (art. 320, § 1º).",
      },
      {
        termo: "Pontuação e multas (XIII)",
        faz: "Coordenar o registro das infrações, da pontuação e das penalidades no prontuário do infrator, a arrecadação das multas e o repasse ao fundo.",
      },
      {
        termo: "Outros registros",
        faz: "Manter o registro nacional de infrações (Renainf), o registro nacional positivo de condutores (RNPC) e o registro nacional de sinistros e estatísticas (Renaest).",
      },
      {
        termo: "Informar o sistema (XIV)",
        faz: "Fornecer aos órgãos do SNT os dados de registro de veículos e de condutores, mantendo o fluxo permanente de informação.",
      },
      {
        parte: "12. Senatran: educação, sinalização e exterior",
        termo: "Educação nas escolas (XV e XVI)",
        faz: "Promover, com o Ministério da Educação e conforme as diretrizes do Contran, programas de educação de trânsito nas escolas, e elaborar e distribuir os conteúdos programáticos.",
      },
      {
        termo: "Trabalhos técnicos (XVII)",
        faz: "Divulgar trabalhos técnicos sobre trânsito.",
      },
      {
        termo: "Mudar sinalização (XVIII)",
        faz: "Elaborar, com os demais órgãos, propostas de complementação ou alteração da sinalização e submetê-las à aprovação do Contran.",
      },
      {
        termo: "Manuais (XIX)",
        faz: "Organizar, elaborar, complementar e alterar os manuais e normas de projeto de sinalização aprovados pelo Contran.",
      },
      {
        termo: "PID e alfândega (XX)",
        faz: "Expedir a permissão internacional para dirigir e o certificado de passagem nas alfândegas, por delegação aos órgãos executivos dos Estados ou a entidade habilitada pelo poder público federal.",
      },
      {
        termo: "Eventos e acordos (XXI e XXII)",
        faz: "Promover reuniões regionais e congressos nacionais, propor a representação do país em eventos internacionais e propor acordos de cooperação com organismos internacionais.",
      },
      {
        termo: "Formação de pessoal (XXIII)",
        faz: "Elaborar programas de formação, treinamento e especialização do pessoal de engenharia, educação, policiamento, fiscalização, operação e administração de trânsito.",
      },
      {
        termo: "Trânsito entre Estados (XXIV)",
        faz: "Opinar sobre assuntos de trânsito interestadual e internacional.",
      },
      {
        termo: "Segurança veicular (XXV)",
        faz: "Elaborar as normas e requisitos de segurança veicular para fabricação e montagem e submetê-los à aprovação do Contran.",
      },
      {
        termo: "Marca-modelo (XXVI)",
        faz: "Estabelecer procedimentos para conceder o código marca-modelo usado no registro, emplacamento e licenciamento.",
      },
      {
        termo: "Recurso contra o Contran (XXVII)",
        faz: "Instruir os recursos contra decisões do Contran dirigidos ao ministro coordenador. Não são recursos de multa, que seguem os arts. 288 a 290.",
      },
      {
        termo: "Casos omissos (XXVIII)",
        faz: "Estudar os casos que a lei não resolve e levá-los, com proposta de solução, ao ministério coordenador.",
      },
      {
        termo: "Apoio ao Contran (XXIX)",
        faz: "Dar suporte técnico, jurídico, administrativo e financeiro ao Contran.",
      },
      {
        parte: "13. PRF: base e incisos I a VI",
        termo: "PRF",
        faz: "Patrulha e fiscaliza rodovias e estradas federais. Aplica advertência por escrito, multa e suspensão prevista de forma específica.",
      },
      {
        termo: "Base na Constituição",
        faz: "O art. 144, § 2º, da Constituição dá à PRF o policiamento ostensivo das rodovias, ferrovias e hidrovias federais, ressalvadas as competências das Forças Armadas (redação da EC 142/2026). É órgão permanente, mantido pela União e estruturado em carreira.",
      },
      {
        termo: "Local da infração",
        faz: "A PRF atua nas rodovias e estradas federais. O que define a competência é o lugar onde a infração aconteceu, e não o lugar da abordagem.",
        pista: "Patrulhar rodovia estadual não está no art. 20.",
      },
      {
        termo: "Cumprir a lei (art. 20, I)",
        faz: "Cumprir e fazer cumprir a legislação e as normas de trânsito. A viatura também obedece às regras e só tem prioridade em serviço de urgência, com os sinais ligados.",
      },
      {
        termo: "Patrulhamento ostensivo (II)",
        faz: "Fazer operações de segurança pública para preservar a ordem, a integridade das pessoas, o patrimônio da União e o de terceiros.",
      },
      {
        termo: "Multas e valores (III)",
        faz: "Aplicar e arrecadar as multas, as medidas administrativas e os valores de estada e remoção de veículos, objetos e animais, e de escolta de cargas superdimensionadas ou perigosas.",
      },
      {
        termo: "Local de sinistro (IV)",
        faz: "Fazer o levantamento dos locais de sinistro e dos serviços de atendimento, socorro e salvamento de vítimas.",
      },
      {
        termo: "Escolta e remoção (V)",
        faz: "Credenciar os serviços de escolta e fiscalizar a segurança da remoção de veículos, da escolta e do transporte de carga indivisível.",
      },
      {
        termo: "Livre circulação (VI)",
        faz: "Garantir a livre circulação nas rodovias federais, podendo pedir ao órgão rodoviário medidas de emergência. Zela pelo direito de vizinhança e interdita construções e instalações não autorizadas.",
      },
      {
        parte: "14. PRF: incisos VII a XIII",
        termo: "Estatística de sinistros (VII)",
        faz: "Coletar dados e estudar os sinistros e suas causas, adotar ou indicar medidas preventivas e encaminhar os estudos ao órgão rodoviário federal.",
        pista: "Vai ao órgão rodoviário federal, e não à Polícia Federal.",
      },
      {
        termo: "Política de segurança (VIII)",
        faz: "Implementar as medidas da Política Nacional de Segurança e Educação de Trânsito.",
      },
      {
        termo: "Educação (IX)",
        faz: "Promover e participar de projetos de educação e segurança, conforme as diretrizes do Contran.",
      },
      {
        termo: "Integração (X)",
        faz: "Integrar-se aos outros órgãos para arrecadar e compensar multas, unificar o licenciamento e agilizar a transferência de veículos e de prontuários entre unidades da Federação.",
      },
      {
        termo: "Poluentes e ruído (XI)",
        faz: "Fiscalizar a emissão de poluentes e o ruído dos veículos ou da carga (art. 66) e apoiar, quando pedido, os órgãos ambientais.",
      },
      {
        termo: "Suspensão específica (XII)",
        faz: "Aplicar a suspensão do direito de dirigir quando a infração já prevê essa penalidade, e comunicar à Senatran.",
      },
      {
        termo: "Perícia administrativa (XIII)",
        faz: "Fazer perícia administrativa nos locais de sinistro nas rodovias federais. Inciso incluído em 2021.",
      },
      {
        termo: "Ferrovias",
        faz: "Desde a EC 142/2026, o policiamento ostensivo das ferrovias e hidrovias federais também é da PRF (art. 144, § 2º, da Constituição). O CTB não mudou: as competências do art. 20 continuam valendo no âmbito das rodovias e estradas federais.",
      },
      {
        parte: "15. Órgãos rodoviários",
        termo: "Órgão rodoviário",
        faz: "Fiscaliza excesso de peso, dimensões e lotação em sua circunscrição.",
      },
      {
        termo: "Quem são (art. 21)",
        faz: "Órgãos executivos rodoviários da União, dos Estados e dos Municípios. Na União, é o DNIT. Todos têm as mesmas competências, cada um na sua circunscrição.",
      },
      {
        termo: "Planejar e operar (II)",
        faz: "Planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais, e promover a segurança e as áreas de proteção de ciclistas.",
      },
      {
        termo: "Sinalização (III)",
        faz: "Implantar, manter e operar a sinalização, os dispositivos e os equipamentos de controle viário.",
      },
      {
        termo: "Estudos de sinistros (IV)",
        faz: "Coletar dados e estudar os sinistros e suas causas.",
        pista: "PRF e órgãos rodoviários fazem estatística de sinistros.",
      },
      {
        termo: "Diretrizes do policiamento (V)",
        faz: "Fixar, com a polícia ostensiva de trânsito, as diretrizes do policiamento: com a PRF nas federais e com a PM nas demais.",
      },
      {
        termo: "Fiscalizar e punir (VI e VII)",
        faz: "Fiscalizar, autuar, aplicar advertência por escrito e multa e as medidas administrativas, e arrecadar estada, remoção e escolta.",
      },
      {
        termo: "Peso e dimensões (VIII)",
        faz: "Fiscalizar e multar o excesso de peso, as dimensões e a lotação, que danificam a via.",
      },
      {
        termo: "Obras na via (IX)",
        faz: "Fiscalizar o art. 95 (obra ou evento sem permissão) e aplicar as multas dele.",
      },
      {
        termo: "AET (XIV)",
        faz: "Vistoriar veículos que precisam de autorização especial de trânsito e fixar os requisitos técnicos para eles circularem.",
      },
      {
        termo: "Suspensão desde 2024 (XV)",
        faz: "Aplicar a suspensão do direito de dirigir prevista de forma específica. Vale desde 1º/1/2024 (art. 338-A).",
      },
      {
        parte: "16. Cetran",
        termo: "Cetran e Contrandife",
        faz: "Normativos, consultivos e coordenadores. Julgam recursos contra decisões das Jari.",
      },
      {
        termo: "Limite das normas",
        faz: "O conselho estadual cria normas só dentro do seu Estado e sem contrariar o CTB nem as resoluções do Contran.",
      },
      {
        termo: "Presidente do conselho",
        faz: "Nomeado pelo Governador, entre pessoas de reconhecida experiência em trânsito.",
        pista: "Não é nomeado pelo secretário de segurança.",
      },
      {
        termo: "Membros e mandato",
        faz: "Pessoas de reconhecida experiência em trânsito. Mandato de 2 anos, com recondução permitida.",
      },
      {
        termo: "Normas e consultas (I a IV)",
        faz: "Cumprir e fazer cumprir a lei, elaborar normas na sua competência, responder a consultas e estimular e orientar campanhas educativas.",
      },
      {
        termo: "Recursos ao conselho (V)",
        faz: "Julga recursos contra decisões das JARI e contra o Detran nos casos de inaptidão permanente no exame físico, mental ou psicológico.",
        pista: "Dessas decisões não cabe outro recurso administrativo.",
      },
      {
        termo: "Comissão de deficientes (VI)",
        faz: "Indicar um representante para a comissão que examina candidatos com deficiência física à habilitação.",
      },
      {
        termo: "Coordenar o Estado (VIII)",
        faz: "Acompanhar e coordenar no Estado administração, educação, engenharia, fiscalização, policiamento, formação de condutores, registro e licenciamento, prestando contas ao Contran.",
      },
      {
        termo: "Conflito entre Municípios (IX)",
        faz: "Resolver conflitos de circunscrição e competência entre Municípios.",
      },
      {
        termo: "Junta especial (XI)",
        faz: "Em recurso aceito e reavaliação de exames, designar junta especial de saúde para examinar o candidato à habilitação.",
        pista: "O inciso X (informar o Contran sobre o art. 333) é regra de transição já cumprida.",
      },
      {
        parte: "17. Detran: competências",
        termo: "Detran (art. 22)",
        faz: "Órgão executivo de trânsito dos Estados. Cuida da habilitação, do registro e licenciamento e fiscaliza na sua circunscrição.",
      },
      {
        termo: "Habilitação (II)",
        faz: "Fazer a formação, a reciclagem e a suspensão de condutores, e expedir e cassar LADV, PPD e CNH, por delegação da União.",
      },
      {
        termo: "Suspensão pelo Detran (§ 1º)",
        faz: "O Detran suspende quando o condutor atinge o limite de pontos (art. 261, I) ou quando a infração prevê suspensão específica e foi ele quem autuou.",
      },
      {
        termo: "Veículos (III)",
        faz: "Vistoriar, inspecionar a segurança, registrar, emplacar e licenciar veículos, expedindo CRV e CRLV por delegação.",
      },
      {
        termo: "Policiamento (IV)",
        faz: "Fixar, com a PM, as diretrizes do policiamento ostensivo de trânsito.",
      },
      {
        termo: "Fiscalizar (V e VI)",
        faz: "Fiscalizar, autuar, aplicar penalidades e medidas, notificar e arrecadar, exceto nas infrações privativas dos Municípios (art. 24, § 4º).",
      },
      {
        termo: "Estada e remoção (VII)",
        faz: "Arrecadar os valores de estada e remoção de veículos e objetos.",
      },
      {
        termo: "Avisar a Senatran (VIII)",
        faz: "Comunicar à Senatran a suspensão e a cassação do direito de dirigir e o recolhimento da CNH.",
      },
      {
        termo: "Credenciar (X)",
        faz: "Credenciar órgãos e entidades para os serviços de habilitação, como autoescolas, clínicas médicas e psicológicas.",
      },
      {
        termo: "Dados aos Municípios (XIV)",
        faz: "Fornecer aos órgãos municipais os dados de registro, licenciamento e habilitação de que precisam para fiscalizar.",
      },
      {
        termo: "Articulação (XVI)",
        faz: "Articular-se com os demais órgãos do SNT no Estado, sob coordenação do conselho estadual.",
      },
      {
        termo: "Escolas públicas (XVII)",
        faz: "Criar, implantar e manter escolas públicas de trânsito.",
      },
      {
        parte: "18. Detran: infrações privativas",
        termo: "Privativas do Estado (§ 2º)",
        faz: "Só o Detran fiscaliza e pune as infrações dos arts. 165-D, 233, 240, 241, 242, 243 e 330, § 5º.",
        pista: "São infrações de registro e cadastro, e não de circulação.",
      },
      {
        termo: "Exame toxicológico (165-D)",
        faz: "Deixar de fazer o exame toxicológico periódico. Quem aplica é o órgão de registro da CNH.",
      },
      {
        termo: "Registro no prazo (233)",
        faz: "Deixar de fazer o registro do veículo em 30 dias depois da transferência ou das outras hipóteses do art. 123.",
      },
      {
        termo: "Baixa do registro (240)",
        faz: "Não dar baixa no registro de veículo irrecuperável ou desmontado: grave, com recolhimento do CRV e do CRLV.",
      },
      {
        termo: "Cadastro (241)",
        faz: "Deixar de atualizar o cadastro do veículo ou da habilitação: leve.",
      },
      {
        termo: "Domicílio falso (242)",
        faz: "Fazer falsa declaração de domicílio para registro, licenciamento ou habilitação: gravíssima.",
      },
      {
        termo: "Seguradora (243)",
        faz: "A seguradora que não comunica a perda total do veículo nem devolve placas e documentos comete infração grave, com recolhimento das placas e dos documentos.",
      },
      {
        termo: "Livro de oficinas (330, § 5º)",
        faz: "Oficinas, desmanches e comércio de veículos que descumprem o livro de registro de entrada e saída de veículos cometem infração gravíssima.",
      },
      {
        parte: "19. Municípios: competências",
        termo: "Fiscalização municipal (VI)",
        faz: "Fiscalizar em vias terrestres, edificações de uso público e edificações privadas de uso coletivo, aplicando advertência por escrito, multa e medidas, exceto as privativas do Estado.",
        pista: "Nas edificações privadas de uso coletivo, só vale para vagas reservadas.",
      },
      {
        termo: "Planejar e sinalizar (II e III)",
        faz: "Planejar, projetar, regulamentar e operar o trânsito de veículos, pedestres e animais, com áreas de proteção de ciclistas, e cuidar da sinalização.",
      },
      {
        termo: "Estacionamento rotativo (X)",
        faz: "Implantar, manter e operar o estacionamento rotativo pago nas vias.",
      },
      {
        termo: "Estada, remoção e escolta (XI e XII)",
        faz: "Arrecadar estada, remoção e escolta e credenciar os serviços de escolta.",
        pista: "Questão que diz “promover gratuitamente” a remoção e a escolta está errada.",
      },
      {
        termo: "Rodízio (XVI)",
        faz: "Planejar medidas para reduzir a circulação de veículos e reorientar o tráfego, para diminuir a emissão de poluentes.",
      },
      {
        termo: "Propulsão humana e tração animal (XVII e XVIII)",
        faz: "Registrar e licenciar veículos de propulsão humana e de tração animal, fiscalizar e punir, e conceder autorização para conduzi-los.",
      },
      {
        termo: "Comuns aos outros órgãos",
        faz: "Cumprir a lei, fazer estatística de sinistros, fixar diretrizes de policiamento com a polícia, integrar-se aos outros órgãos, aplicar a política nacional, educar e fiscalizar poluentes e ruído.",
      },
      {
        termo: "Suspensão e escolas (XXII e XXIII)",
        faz: "Aplicar a suspensão prevista de forma específica (desde 1º/1/2024) e criar escolas públicas de trânsito para crianças, jovens e adultos (Lei 14.440/22).",
      },
      {
        termo: "AET municipal (XXI)",
        faz: "Vistoriar veículos que precisam de autorização especial de trânsito e fixar os requisitos técnicos.",
      },
      {
        parte: "20. Municípios: infrações privativas",
        termo: "Privativas do Município (§ 4º)",
        faz: "Só o órgão municipal fiscaliza e pune, na sua circunscrição, os arts. 95, 181, 182, 183, 218, 219, 231 (incisos V e X), 245, 246 e 279-A.",
      },
      {
        termo: "Obra ou evento (art. 95)",
        faz: "Nenhuma obra ou evento que atrapalhe a circulação ou a segurança começa sem permissão prévia do órgão com circunscrição. Sinalizar é obrigação do responsável pela obra ou pelo evento.",
      },
      {
        termo: "Aviso de 48 horas",
        faz: "Salvo emergência, a autoridade avisa a comunidade pelos meios de comunicação, com 48 horas de antecedência, de qualquer interdição da via, indicando caminhos alternativos.",
      },
      {
        termo: "Multa do art. 95",
        faz: "De R$ 81,35 a R$ 488,10, mais multa diária no mesmo valor até regularizar, sem prejuízo das punições civis e penais.",
        pista: "O servidor público responsável paga multa de 50% do dia de vencimento ou remuneração.",
      },
      {
        termo: "Parar e estacionar (181 a 183)",
        faz: "Estacionar e parar em local proibido são privativas municipais. O art. 183 pune parar sobre a faixa de pedestres na mudança de sinal: média.",
      },
      {
        termo: "Velocidade (218)",
        faz: "Acima da máxima em até 20%: média. De 20% a 50%: grave. Mais de 50%: gravíssima, multa 3 vezes e suspensão.",
      },
      {
        termo: "Lento demais (219)",
        faz: "Andar abaixo da metade da velocidade máxima, atrapalhando o trânsito, é média. Não há infração na faixa da direita ou se o tráfego e o tempo não permitem andar mais rápido.",
      },
      {
        termo: "Peso e tração (231, V e X)",
        faz: "Transitar com excesso de peso (média, com tolerância quando aferido por equipamento) e excedendo a capacidade máxima de tração.",
      },
      {
        termo: "Depósito na via (245)",
        faz: "Usar a via para depositar mercadorias, materiais ou equipamentos sem autorização: grave, com remoção do material. Pune a pessoa física ou jurídica responsável.",
      },
      {
        termo: "Obstáculo sem sinal (246)",
        faz: "Não sinalizar obstáculo na via ou na calçada, ou obstruir a via sem motivo: gravíssima, multa agravada até 5 vezes. A autoridade sinaliza às custas do responsável ou desobstrui.",
      },
      {
        termo: "Abandonado ou sinistrado (279-A)",
        faz: "Pode ser removido ao depósito mesmo sem infração, conforme o Contran. O sinistrado só é removido quando não há responsável por ele no local.",
      },
      {
        parte: "21. Municípios: integração e convênios",
        termo: "Integração ao SNT (§ 2º)",
        faz: "O Município entra no SNT ao criar órgão próprio ou pela própria prefeitura, cumprindo os requisitos do art. 333. A integração não é automática.",
      },
      {
        termo: "Zona rural do Município",
        faz: "Nas vias rurais municipais, o órgão rodoviário municipal exerce as competências de planejar e operar, sinalizar, fiscalizar o art. 95, arrecadar estada e escolta, credenciar escolta e vistoriar veículos com AET.",
      },
      {
        termo: "Ente distrital",
        faz: "No ente que não se divide em Municípios, o seu órgão executivo de trânsito exerce também as competências municipais.",
      },
      {
        termo: "Competência concorrente (art. 24-A)",
        faz: "Pela Lei 14.599/23, Estado e Município fiscalizam de forma concorrente na circunscrição municipal, exceto nas infrações privativas de cada um.",
        pista: "Material antigo diz que circulação e estacionamento são “só do Município”; hoje a regra é concorrente, salvo a lista privativa.",
      },
      {
        termo: "Privativa por convênio",
        faz: "A competência privativa pode ser delegada a outro órgão por convênio (art. 25).",
      },
      {
        termo: "Município × Estado no rol",
        faz: "Município: estacionamento rotativo, rodízio, propulsão humana e tração animal, art. 95. Estado: habilitação, registro, licenciamento e infrações de cadastro.",
        pista: "Comunicar suspensão e cassação à Senatran e registrar veículos com CRV são do Detran, não do Município.",
      },
      {
        parte: "22. Polícia Militar",
        termo: "Polícia Militar",
        faz: "Fiscaliza por convênio, como agente do órgão executivo ou rodoviário.",
      },
      {
        termo: "Fiscalização por convênio (art. 23, III)",
        faz: "A PM executa a fiscalização quando e conforme o convênio, como agente do órgão executivo de trânsito ou rodoviário, junto com os demais agentes credenciados.",
      },
      {
        termo: "Quem aplica a penalidade",
        faz: "O policial militar autua, mas a penalidade é aplicada pela autoridade do órgão que firmou o convênio.",
      },
      {
        termo: "Auto de infração (art. 280, § 4º)",
        faz: "O agente da autoridade de trânsito que lavra o auto pode ser servidor civil, estatutário ou celetista, ou policial militar designado pela autoridade.",
      },
      {
        termo: "Policiamento ostensivo de trânsito",
        faz: "É a função própria da PM no trânsito. As diretrizes são fixadas em conjunto com os órgãos executivos e rodoviários.",
      },
      {
        termo: "Dados consolidados (art. 326-A)",
        faz: "Os dados consolidados no Estado reúnem os da PRF, do órgão rodoviário federal, da PM, do rodoviário estadual e dos órgãos municipais.",
      },
      {
        parte: "23. JARI",
        termo: "Jari",
        faz: "Colegiado que funciona junto a cada órgão e julga recursos contra as penalidades dele.",
      },
      {
        termo: "Onde há JARI (art. 16)",
        faz: "Junto ao órgão rodoviário da União, à PRF e aos órgãos executivos de trânsito e rodoviários dos Estados e dos Municípios.",
      },
      {
        termo: "Regimento e apoio",
        faz: "Cada JARI tem regimento próprio, seguindo as diretrizes do Contran, e recebe apoio administrativo e financeiro do órgão junto ao qual funciona.",
      },
      {
        termo: "Julgar (art. 17, I)",
        faz: "Julgar os recursos apresentados pelos infratores. É a 1ª instância do recurso de multa.",
      },
      {
        termo: "Pedir informações (II)",
        faz: "Pedir aos órgãos executivos de trânsito e rodoviários informações complementares sobre os recursos, para analisar melhor.",
      },
      {
        termo: "Avisar falhas (III)",
        faz: "Encaminhar aos órgãos informações sobre problemas que se repetem nas autuações e aparecem nos recursos.",
      },
      {
        termo: "Depois da JARI",
        faz: "Penalidade de órgão da União: colegiado especial. Penalidade de órgão do Estado ou do Município: conselho estadual de trânsito.",
        pista: "JARI não regula segurança veicular; isso é do Contran.",
      },
      {
        parte: "24. Disposições gerais e convênios",
        termo: "Organizar os órgãos (art. 8º)",
        faz: "Estados e Municípios organizam os próprios órgãos executivos de trânsito e rodoviários e fixam os limites circunscricionais de atuação.",
        pista: "Não é o Contran que fixa esses limites.",
      },
      {
        termo: "Convênio de delegação (art. 25)",
        faz: "Os órgãos do SNT podem delegar entre si, por convênio, as atividades do CTB, para dar mais eficiência e segurança aos usuários.",
      },
      {
        termo: "Capacitação e assessoria",
        faz: "Os órgãos podem prestar uns aos outros capacitação técnica e assessoria, com ressarcimento dos custos.",
      },
      {
        termo: "Convênio pela prefeitura",
        faz: "O Município pode firmar o convênio diretamente pela prefeitura, inclusive em consórcio com outros entes.",
      },
      {
        termo: "Polícias do Congresso (art. 25-A)",
        faz: "As polícias da Câmara dos Deputados e do Senado Federal, por convênio, podem lavrar autos de infração nas vias próximas ao Congresso Nacional, depois de treinamento específico.",
      },
      {
        parte: "25. Pedestres: por onde andar",
        termo: "Pedestres (arts. 68 a 71)",
        faz: "O pedestre usa calçadas e passeios. Sem eles, na cidade anda pelo bordo da pista em fila única; na rodovia, pelo acostamento ou, sem ele, pelo bordo da pista em fila única, no sentido contrário ao dos veículos. Para atravessar, usa a faixa ou a passagem que estiver a até 50 metros.",
        pista: "Ciclista desmontado, empurrando a bicicleta, tem os mesmos direitos e deveres do pedestre.",
      },
      {
        termo: "Maior cuida do menor (art. 29, § 2º)",
        faz: "Os veículos maiores respondem pela segurança dos menores, os motorizados pelos não motorizados e todos juntos pela integridade dos pedestres.",
      },
      {
        termo: "Outros usos da calçada",
        faz: "A autoridade pode permitir que parte da calçada tenha outro uso, desde que não prejudique o fluxo de pedestres.",
      },
      {
        termo: "Cidade sem passeio",
        faz: "Bordos da pista, fila única e prioridade sobre os veículos, exceto onde a sinalização proíbe ou a segurança fica comprometida. A lei não fixa o sentido.",
        pista: "Questão que dá prioridade aos veículos está errada.",
      },
      {
        termo: "Rodovia sem acostamento",
        faz: "Bordos da pista, fila única, prioridade sobre os veículos e sentido contrário ao deslocamento deles.",
        pista: "“No mesmo sentido” ou “sem prioridade” = errado.",
      },
      {
        termo: "Trecho urbano de via rural",
        faz: "Nos trechos urbanos de vias rurais e nas obras de arte a construir, deve haver passeio para pedestres. Ali eles não usam o acostamento.",
      },
      {
        termo: "Obras de arte",
        faz: "Pontes, viadutos, passarelas e passagens subterrâneas.",
      },
      {
        termo: "Calçada obstruída",
        faz: "Onde a calçada ou a passagem estiver obstruída, o órgão com circunscrição deve garantir sinalização e proteção para os pedestres.",
      },
      {
        parte: "26. Pedestres: travessia",
        termo: "Antes de atravessar",
        faz: "O pedestre toma precauções, levando em conta a visibilidade, a distância e a velocidade dos veículos.",
      },
      {
        termo: "Faixa a até 50 m",
        faz: "Se houver faixa ou passagem a até 50 metros, o pedestre deve usá-la.",
      },
      {
        termo: "Sem faixa",
        faz: "Atravessa em linha perpendicular ao eixo da via, para percorrer o menor caminho.",
      },
      {
        termo: "Semáforo de pedestre",
        faz: "Com foco de pedestres, obedece às luzes dele. Sem esse foco, espera o semáforo ou o agente interromper o fluxo de veículos.",
      },
      {
        termo: "Cruzamento sem faixa",
        faz: "Atravessa na continuação da calçada, só entra na pista se não atrapalhar os veículos e, depois de começar, não alonga o caminho, não demora e não para sem necessidade.",
      },
      {
        termo: "Prioridade na faixa",
        faz: "Quem atravessa sobre a faixa tem prioridade, exceto onde há semáforo, que deve ser respeitado.",
      },
      {
        termo: "Sinal mudou no meio",
        faz: "Com semáforo, o pedestre que ainda não terminou a travessia tem preferência, mesmo que o sinal já tenha aberto para os veículos.",
      },
      {
        termo: "Manutenção das faixas",
        faz: "O órgão com circunscrição deve manter as faixas e passagens com boa visibilidade, higiene, segurança e sinalização.",
      },
      {
        parte: "27. Cidadão",
        termo: "Cidadão (arts. 72 e 73)",
        faz: "Qualquer cidadão ou entidade pode pedir, por escrito, sinalização, fiscalização e equipamentos de segurança, e sugerir mudanças nas normas. O órgão do Sistema Nacional de Trânsito tem o dever de analisar e responder por escrito, dizendo se vai atender e quando.",
      },
      {
        termo: "Prazo da resposta",
        faz: "A lei manda responder “dentro de prazos mínimos”. Não há número de dias fixado.",
        pista: "“30 dias” ou “15 dias” para responder = errado.",
      },
      {
        termo: "Quem pode pedir",
        faz: "Qualquer cidadão ou entidade civil, por escrito, aos órgãos ou entidades do SNT.",
      },
      {
        termo: "Campanhas de esclarecimento",
        faz: "As campanhas devem explicar ao público as atribuições de cada órgão e como fazer as solicitações.",
      },
      {
        parte: "28. Educação: dever e campanhas",
        termo: "Direito de todos (art. 74)",
        faz: "A educação para o trânsito é direito de todos e dever prioritário dos órgãos do SNT.",
      },
      {
        termo: "Coordenação educacional (§ 1º)",
        faz: "Cada órgão ou entidade do SNT é obrigado a ter uma coordenação educacional.",
      },
      {
        termo: "Escolas Públicas de Trânsito (§ 2º)",
        faz: "Só os órgãos executivos de trânsito podem mantê-las, na própria estrutura ou por convênio, nos moldes e padrões do Contran.",
        pista: "Órgão rodoviário e PRF não estão nesse parágrafo.",
      },
      {
        termo: "Campanhas nacionais (art. 75)",
        faz: "O Contran fixa todo ano os temas e os cronogramas. Todos os órgãos do SNT promovem as campanhas.",
      },
      {
        termo: "Quando intensificar",
        faz: "Em especial nas férias escolares, nos feriados prolongados e na Semana Nacional de Trânsito.",
      },
      {
        termo: "Semana Nacional de Trânsito",
        faz: "De 18 a 25 de setembro, todo ano (art. 326).",
      },
      {
        termo: "Campanhas locais (§ 1º)",
        faz: "Os órgãos podem fazer campanhas próprias sobre problemas da sua região, além das nacionais.",
      },
      {
        termo: "Rádio e TV de graça (§ 2º)",
        faz: "As campanhas são permanentes. Só as emissoras de rádio e TV exploradas pelo poder público são obrigadas a divulgá-las sem custo.",
        pista: "“Todas as emissoras de graça” = errado.",
      },
      {
        parte: "29. Educação: escolas, MEC e Saúde",
        termo: "Em todas as escolas (art. 76)",
        faz: "A educação para o trânsito é promovida na pré-escola e nas escolas de 1º, 2º e 3º graus, com planejamento e ações coordenadas entre o SNT e os órgãos de educação.",
        pista: "No 3º grau também é obrigatória, não facultativa.",
      },
      {
        termo: "Quem propõe ao MEC",
        faz: "O Contran e o conselho de reitores das universidades. O Ministério da Educação age diretamente ou por convênio.",
      },
      {
        termo: "Currículo (I)",
        faz: "Adotar, em todos os níveis de ensino, um currículo interdisciplinar com conteúdo sobre segurança de trânsito.",
      },
      {
        termo: "Professores (II)",
        faz: "Pôr esses conteúdos nas escolas de formação para o magistério e no treinamento de professores e multiplicadores.",
        pista: "A lei fala em professores e multiplicadores, não em “estudantes”.",
      },
      {
        termo: "Equipes técnicas (III)",
        faz: "Criar corpos técnicos interprofissionais para levantar e analisar dados estatísticos sobre o trânsito.",
      },
      {
        termo: "Núcleos nas universidades (IV)",
        faz: "Elaborar planos de redução de sinistros com núcleos interdisciplinares universitários de trânsito, integrando universidade e sociedade.",
        pista: "O texto fala em “redução”, não em “prevenção”.",
      },
      {
        termo: "Primeiros socorros (art. 77)",
        faz: "O Ministério da Saúde, por proposta do Contran, faz campanha nacional sobre primeiros socorros a vítimas de sinistros.",
      },
      {
        termo: "Campanha da Saúde",
        faz: "É permanente, feita pelo SUS, e intensificada nos mesmos períodos das campanhas do art. 75.",
      },
      {
        parte: "30. Publicidade com mensagem educativa",
        termo: "Mecanismo suplementar (77-A)",
        faz: "A mensagem educativa na publicidade é um reforço às campanhas, incluído pela Lei 12.006/09.",
      },
      {
        termo: "Peça publicitária (77-B)",
        faz: "Toda peça publicitária de produto da indústria automobilística ou afim deve trazer uma mensagem educativa de trânsito.",
      },
      {
        termo: "Quais produtos",
        faz: "Veículos automotores de qualquer espécie, seus componentes, peças e acessórios.",
      },
      {
        termo: "Quais meios",
        faz: "Propaganda comercial do fabricante em rádio, televisão, jornal, revista e outdoor.",
        pista: "Internet não está na lista do 77-B.",
      },
      {
        termo: "Equiparados ao fabricante",
        faz: "Montador, encarroçador, importador e revendedor autorizado têm a mesma obrigação.",
      },
      {
        termo: "Outdoor na rodovia (77-C)",
        faz: "Em outdoor à margem de rodovia, dentro ou fora da faixa de domínio, a mensagem vale para qualquer produto ou anunciante, inclusive propaganda institucional e eleitoral.",
      },
      {
        termo: "Regras da mensagem (77-D)",
        faz: "O Contran define o conteúdo, o padrão de apresentação e os procedimentos, seguindo as diretrizes das campanhas do art. 75.",
      },
      {
        parte: "31. Sanções e programas de prevenção",
        termo: "Advertência (77-E, I)",
        faz: "Primeira sanção para quem descumpre a mensagem educativa: advertência por escrito.",
      },
      {
        termo: "Suspensão da propaganda (II)",
        faz: "Suspensão, por até 60 dias, de qualquer outra propaganda do produto, em qualquer meio.",
        pista: "60 dias, não 120.",
      },
      {
        termo: "Multa da publicidade (III)",
        faz: "De R$ 1.627,00 a R$ 8.135,00, cobrada em dobro até o quíntuplo em caso de reincidência.",
      },
      {
        termo: "Como aplicar as sanções",
        faz: "Podem ser isoladas ou cumulativas. A peça irregular é suspensa na hora, até cumprir a regra.",
        pista: "A lei não diz qual órgão aplica essas sanções.",
      },
      {
        termo: "Programas de prevenção (art. 78)",
        faz: "Os Ministérios da Saúde, da Educação, do Trabalho e Emprego, dos Transportes e da Justiça e Segurança Pública, por meio do Contran, fazem programas para prevenir sinistros.",
      },
      {
        termo: "Verba do SPVAT",
        faz: "Todo mês, até 5% dos valores do seguro obrigatório destinados à Seguridade Social vão ao coordenador do SNT, para esses programas e para divulgar o próprio seguro.",
      },
      {
        termo: "Convênio com a educação (art. 79)",
        faz: "Só os órgãos executivos de trânsito podem firmar convênio com os órgãos de educação para cumprir esse capítulo.",
      },
      {
        parte: "32. Normas citadas nas questões",
        termo: "Requisitos do veículo (art. 103)",
        faz: "O veículo só transita se cumprir os requisitos e as condições de segurança do CTB e das normas do Contran.",
      },
      {
        termo: "Certificado de segurança (§ 1º)",
        faz: "Fabricantes, importadores, montadores e encarroçadores emitem o certificado, indispensável ao cadastro no RENAVAM, nas condições do Contran.",
      },
      {
        termo: "Comprovação periódica (§ 2º)",
        faz: "O Contran define procedimentos e periodicidade para comprovar a segurança. Os resultados dos testes ficam sempre à disposição.",
      },
      {
        termo: "Entradas e saídas",
        faz: "Postos de combustível, oficinas, estacionamentos e garagens de uso coletivo devem identificar entradas e saídas como o Contran regulamentar.",
      },
      {
        termo: "Manual de fiscalização (MBFT)",
        faz: "A Senatran atualiza o manual de fiscalização e define os campos mínimos do recibo de recolhimento de documentos (Res. 925, que revogou a 371).",
      },
      {
        termo: "Vistoria pelo Detran",
        faz: "O Detran pode vistoriar diretamente ou por empresas que ele credencia. Hoje vale a Res. 1.032/2026, que revogou a 941/22 e a 977/22 (a 941 já tinha revogado a 466).",
      },
      {
        termo: "Vistoria de identificação (Res. 1.032/26)",
        faz: "Confere se o veículo é mesmo o que está no Renavam e no CRLV-e: chassi, motor e demais sinais de identificação. Também confere os equipamentos obrigatórios.",
        pista: "Não é a inspeção de segurança da ITL, que gera o CSV (art. 2º, § 4º).",
      },
      {
        termo: "Quando a vistoria é obrigatória",
        faz: "Transferência de propriedade (novo CRV), remarcação ou regravação de chassi ou motor, troca de motor, mudança de característica sem CSV e correção de dados de identificação no Renavam (art. 2º, § 1º).",
      },
      {
        termo: "SISV e laudo",
        faz: "Toda vistoria é registrada no SISV, sistema nacional da Senatran, que gera o laudo só em meio eletrônico, em modelo único. O laudo aprovado vale 30 dias; para veículo de seguradora, de banco que o retomou ou destinado a leilão, 180 dias (art. 36).",
      },
      {
        termo: "Vistoria física e eletrônica",
        faz: "A física é feita pelo vistoriador, no local do órgão ou da empresa ou de forma móvel. A eletrônica lê os módulos do veículo pela tomada de diagnóstico e só complementa a física, nunca a substitui (art. 13, § 4º).",
      },
      {
        termo: "Fora da Res. 1.032",
        faz: "Vistoria cautelar ou avaliação feita só no interesse de particulares, sem efeito perante os órgãos de trânsito (art. 1º, §§ 1º e 2º).",
      },
      {
        termo: "Remoção e pátio",
        faz: "Remoção é medida administrativa do agente (art. 271). Recolhimento é levar ao pátio; custódia é guardar e zelar; leilão é vender pelo maior lance, igual ou acima da avaliação.",
        pista: "Tema hoje na Res. Contran 1.025/2026, que revogou a antiga 623.",
      },
      {
        termo: "Dinheiro das multas (art. 320)",
        faz: "Vai só para sinalização, engenharia de tráfego e de campo, policiamento, fiscalização, renovação de frota circulante e educação de trânsito.",
      },
      {
        termo: "Fundo e publicação",
        faz: "5% do valor das multas vai todo mês ao fundo nacional de segurança e educação de trânsito. A arrecadação e o uso são publicados todo ano na internet.",
        pista: "Publicação anual, não semestral.",
      },
      {
        termo: "Pedágio (§ 3º)",
        faz: "O valor pago às concessionárias para recompor o pedágio não passa do arrecadado com a infração do art. 209-A.",
      },
      {
        termo: "Vias terrestres equiparadas",
        faz: "Também são vias terrestres as praias abertas ao público, as vias internas de condomínios e os estacionamentos privados de uso coletivo.",
      },
      {
        parte: "33. Leituras de prova",
        termo: "Câmaras ligadas ao Contran",
        faz: "As Câmaras Temáticas são órgãos técnicos vinculados ao Contran, não ao conselho estadual.",
      },
      {
        termo: "Estudos da PRF",
        faz: "A PRF manda os dados de sinistros ao órgão rodoviário federal, não à Polícia Federal.",
      },
      {
        termo: "Culpa não precisa ser provada",
        faz: "O SNT responde de forma objetiva pelos danos por falha no trânsito seguro.",
      },
      {
        termo: "Pessoas e animais",
        faz: "O conceito de trânsito inclui pessoas, veículos e animais, isolados ou em grupos.",
      },
      {
        termo: "Ministros que não estão",
        faz: "Minas e Energia não compõe o Contran.",
      },
      {
        termo: "Contran normatiza",
        faz: "O Contran faz normas e coordena; não fiscaliza nem autua.",
      },
      {
        termo: "Quem é o máximo",
        faz: "O coordenador máximo do SNT é o órgão máximo executivo da União, não o conselho estadual.",
      },
      {
        termo: "Presidente estadual",
        faz: "O presidente do conselho estadual é nomeado pelo Governador.",
      },
      {
        termo: "Senatran expede?",
        faz: "A Senatran só expede documentos de habilitação e de veículos por delegação.",
      },
      {
        termo: "Rodovia estadual",
        faz: "A PRF não patrulha rodovias estaduais; age nas rodovias e estradas federais.",
      },
      {
        termo: "Polícia Ferroviária",
        faz: "Não integra o SNT.",
      },
      {
        termo: "Remoção paga",
        faz: "O Município cobra estada e remoção; não é serviço gratuito.",
      },
      {
        termo: "Números do motorista",
        faz: "Passageiros: 30 minutos a cada 4 horas, não 20. Descanso diário: 11 horas, não 6.",
      },
    ],
    cuidado:
      "Cassação da CNH não aparece nas competências da PRF no art. 20. A vistoria de identificação segue a Res. 1.032/2026, que revogou a 941/22 e a 977/22.",
  },
  questoes: [
    {
      topico: "Cetran e Contran",
      subassunto: "Conflitos de circunscrição",
      dificuldade: 4,
      raciocinio: "Olhe o nível dos entes em conflito.",
      enunciado:
        "Dois municípios de um mesmo estado disputam a fiscalização de uma avenida que marca a divisa entre eles. Pelo CTB, esse conflito será dirimido pelo",
      alternativas: [
        "Contran, que resolve todo conflito de competência de trânsito no país",
        "órgão executivo de trânsito do estado, por ser o responsável pelo registro",
        "Cetran, competente para os conflitos no âmbito dos municípios",
        "presidente da Jari do município mais populoso, em decisão sem recurso",
        "órgão máximo executivo de trânsito da União, por ato do seu dirigente",
      ],
      correta: 2,
      explicacao: "O art. 14, IX, dá ao Cetran os conflitos no âmbito dos municípios. O art. 12, XIV, dá ao Contran os da União, dos estados e do DF.",
      explicacaoErradas:
        "“todo conflito” amplia o art. 12, XIV. “órgão executivo” não dirime esses conflitos. “presidente da Jari” não tem essa função. “órgão máximo executivo” não aparece nessa regra.",
      pegadinha: "Mandar tudo ao Contran por ser o órgão máximo.",
      conhecimento: "O Contran pode avocar processos sobre conflitos de competência, pelo art. 12, XIII.",
    },
    {
      topico: "Polícia Rodoviária Federal",
      subassunto: "Penalidades",
      dificuldade: 5,
      raciocinio: "O art. 20 lista as penalidades uma a uma.",
      enunciado: "Nas rodovias e estradas federais, pelo art. 20 do CTB, a PRF pode aplicar",
      alternativas: [
        "advertência por escrito, multa e a suspensão prevista de forma específica",
        "apenas multa, pois a advertência é exclusiva do órgão municipal",
        "multa e cassação da CNH, pois esta decorre do patrulhamento ostensivo federal",
        "qualquer penalidade do CTB, inclusive a cassação do documento de habilitação",
        "somente medidas administrativas, pois a multa depende sempre do órgão estadual",
      ],
      correta: 0,
      explicacao:
        "O inciso III traz advertência por escrito e multa, com as medidas cabíveis. O inciso XII traz a suspensão do direito de dirigir, quando prevista de forma específica para a infração.",
      explicacaoErradas:
        "“apenas multa” e “exclusiva do órgão municipal” contrariam o inciso III. “cassação” e “qualquer penalidade” não constam do art. 20. “somente medidas” ignora a multa.",
      pegadinha: "Dar à PRF a cassação.",
      conhecimento: "Depois de aplicar a suspensão, a PRF a comunica ao órgão máximo executivo da União.",
    },
    {
      topico: "Polícia Rodoviária Federal",
      subassunto: "Sinistros",
      dificuldade: 4,
      raciocinio: "Veja o inciso XIII do art. 20.",
      enunciado: "Após um sinistro com vítimas em uma BR, a PRF atua no local. Está entre as competências do art. 20 do CTB",
      alternativas: [
        "julgar o recurso do condutor contra a multa aplicada no local do sinistro",
        "realizar perícia administrativa nos locais de sinistros de trânsito",
        "registrar o veículo sinistrado e expedir novo certificado em regime de urgência",
        "credenciar as clínicas que vão examinar os condutores envolvidos no sinistro",
        "aplicar a cassação ao condutor que causou a morte, depois da perícia oficial",
      ],
      correta: 1,
      explicacao: "O inciso XIII traz a perícia administrativa. O inciso IV traz o levantamento dos locais de sinistros e dos serviços de atendimento, socorro e salvamento.",
      explicacaoErradas:
        "“julgar o recurso” é da Jari. “registrar” é do órgão estadual. “credenciar as clínicas” não é da PRF. “cassação” não está no art. 20.",
      pegadinha: "Confundir fiscalização com registro e julgamento.",
      conhecimento: "A PRF também coleta dados estatísticos sobre sinistros e suas causas.",
    },
    {
      topico: "Polícia Militar",
      subassunto: "Convênio",
      dificuldade: 4,
      raciocinio: "A PM atua como agente de outro órgão.",
      enunciado: "Um policial militar fiscaliza o trânsito em uma via municipal. Pelo art. 23, III, do CTB, essa atividade",
      alternativas: [
        "é competência originária e exclusiva da polícia militar nas vias urbanas",
        "é vedada, pois o CTB reserva a fiscalização às guardas e aos órgãos civis",
        "só vale nas rodovias estaduais, sem atuação em via urbana",
        "exige ordem judicial, salvo se houver sinistro com vítima na mesma via",
        "depende de convênio, com atuação como agente do órgão executivo",
      ],
      correta: 4,
      explicacao:
        "O art. 23, III, permite a fiscalização quando e conforme convênio, como agente do órgão executivo de trânsito ou executivo rodoviário, junto com os demais agentes credenciados.",
      explicacaoErradas:
        "“exclusiva” contraria a atuação conjunta. “é vedada” ignora o convênio. “só vale nas rodovias estaduais” e “ordem judicial” criam limites fora da lei.",
      pegadinha: "Achar que a PM fiscaliza por força própria do CTB.",
      conhecimento: "O art. 25 permite convênios que deleguem atividades entre órgãos do sistema.",
    },
    {
      topico: "Cetran e Jari",
      subassunto: "Recursos",
      dificuldade: 4,
      raciocinio: "Quem revê a Jari é um conselho.",
      enunciado:
        "Um condutor multado por órgão estadual de trânsito tem o recurso negado pela Jari. Pelo art. 14, V, do CTB, o recurso contra essa decisão será julgado pelo",
      alternativas: [
        "Contran, que julga os recursos contra decisões de qualquer Jari do país",
        "próprio órgão estadual, por seu dirigente, em pedido de reconsideração",
        "juízo criminal da comarca, pois a Jari esgotou a via administrativa",
        "Cetran, órgão que julga os recursos contra decisões das Jari",
        "presidente da Jari, que pode rever sozinho a decisão do colegiado",
      ],
      correta: 3,
      explicacao: "O art. 14, V, dá ao Cetran o julgamento dos recursos contra decisões das Jari. No DF, a função é do Contrandife.",
      explicacaoErradas:
        "“qualquer Jari” amplia a função do Contran. “pedido de reconsideração” não é a via prevista. “juízo criminal” não julga multa. “sozinho” contraria o colegiado.",
      pegadinha: "Enviar todo recurso ao Contran.",
      conhecimento: "O Cetran também julga recurso contra inaptidão permanente nos exames de aptidão, pelo art. 14, V.",
    },
    {
      topico: "Contran",
      subassunto: "Deliberação ad referendum",
      dificuldade: 5,
      raciocinio: "Os efeitos passados ficam. A deliberação não volta.",
      enunciado:
        "Em caso de urgência e relevante interesse público, o presidente do Contran edita deliberação ad referendum do Plenário. Se ela não for aprovada em 120 dias,",
      alternativas: [
        "é convertida em resolução, por aprovação tácita do Plenário do Contran",
        "perde a eficácia desde a edição, com a anulação de todos os atos dela decorrentes",
        "segue válida por mais 120 dias, e o presidente pode reeditá-la uma vez",
        "perde a eficácia, mantidos os efeitos dela decorrentes, e não pode ser reeditada",
        "passa por consulta pública de 30 dias antes de qualquer perda de eficácia",
      ],
      correta: 3,
      explicacao: "O art. 12, § 4º, diz que ela perde a eficácia, com manutenção dos efeitos decorrentes, e veda a sua reedição.",
      explicacaoErradas:
        "“aprovação tácita” não existe. “anulação de todos os atos” contraria a manutenção dos efeitos. “reeditá-la” é vedado. “consulta pública” não se aplica à deliberação.",
      pegadinha: "Achar que tudo o que foi feito se desfaz.",
      conhecimento: "As propostas de normas regulamentares passam por consulta pública de no mínimo 30 dias, pelo art. 12, § 1º.",
    },
    {
      topico: "Motorista profissional",
      subassunto: "Tempo de direção",
      dificuldade: 5,
      raciocinio: "O limite do caput vale para carga e para passageiros.",
      enunciado:
        "A fiscalização confere dois motoristas profissionais. O de carga dirigiu 5 horas e 20 minutos sem parar. O de ônibus rodoviário dirigiu 5 horas e 40 minutos sem parar. Pelo art. 67-C,",
      alternativas: [
        "os dois descumprem a lei, pois o limite é de 4 horas para qualquer veículo",
        "só o motorista de ônibus descumpre a lei, pois passou de 5 horas e meia",
        "só o de carga descumpre, pois o limite para ele é de 4 horas de direção",
        "nenhum descumpre, pois o limite de 6 horas vale para os dois transportes",
        "ambos cumprem a lei, pois o tempo de direção só é medido ao fim da viagem",
      ],
      correta: 1,
      explicacao:
        "O caput veda mais de 5 horas e meia ininterruptas nos dois transportes. O de carga ficou abaixo. O de ônibus passou, e já devia ter feito pausa ao chegar às 4 horas.",
      explicacaoErradas:
        "“4 horas para qualquer veículo” e “para ele é de 4 horas” trocam a regra de passageiros. “6 horas” é o período do descanso de carga. “ao fim da viagem” não existe na lei.",
      pegadinha: "Trocar as 6 horas da pausa pelo limite de direção.",
      conhecimento: "Tempo de direção é só o período efetivamente ao volante, entre a origem e o destino.",
    },
    {
      topico: "Motorista profissional",
      subassunto: "Descanso e ADI 5.322",
      dificuldade: 5,
      raciocinio: "O STF manteve as 11 horas e derrubou o que vinha depois.",
      enunciado: "Sobre o descanso do art. 67-C, § 3º, depois da ADI 5.322 do STF, é correto afirmar que",
      alternativas: [
        "continua permitido fracioná-lo, desde que o primeiro período tenha 8 horas seguidas",
        "o mínimo de 11 horas permanece, e caiu a parte que permitia fracionar",
        "o mínimo passou a 8 horas seguidas, pois as outras 3 horas foram invalidadas",
        "ele pode coincidir com os intervalos de 30 minutos do § 1º, como no texto original",
        "ele pode ser gozado dentro do veículo, desde que este esteja em local seguro",
      ],
      correta: 1,
      explicacao:
        "Foi declarada inconstitucional a expressão sobre fracionar, usufruir no veículo, coincidir com os intervalos e observar 8 horas no primeiro período. Ficaram as 11 horas em 24 horas.",
      explicacaoErradas:
        "“fracioná-lo”, “coincidir com os intervalos” e “dentro do veículo” repetem o trecho derrubado. “passou a 8 horas” inverte o efeito da decisão.",
      pegadinha: "Decorar o texto antigo da lei.",
      conhecimento: "A viagem só começa depois de cumprido todo o descanso, pelo § 6º.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Competências da PRF (art. 20, III)",
      dificuldade: 4,
      raciocinio: "Nem todo item tem pegadinha: comparar com o art. 20, III, antes de marcar errado.",
      enunciado:
        "Item no estilo Cebraspe: “Compete à Polícia Rodoviária Federal, no âmbito das rodovias e estradas federais, executar a fiscalização de trânsito, aplicar as penalidades de advertência por escrito e multa e as medidas administrativas cabíveis, com a notificação dos infratores e a arrecadação das multas aplicadas.” Esse item está",
      alternativas: [
        "errado, pois a advertência por escrito só pode ser aplicada pelo DNIT",
        "errado, pois a PRF autua, mas quem arrecada as multas é o Detran",
        "errado, pois a PRF não aplica medida administrativa, só autua",
        "errado, pois a PRF aplica a multa, mas não notifica o infrator",
        "certo, pois tudo o que o item cita consta do art. 20, III, do CTB",
      ],
      correta: 4,
      explicacao:
        "O item segue o art. 20, III: a PRF fiscaliza, aplica advertência por escrito e multa, aplica as medidas administrativas, notifica os infratores e arrecada as multas, nas rodovias e estradas federais.",
      explicacaoErradas:
        "O DNIT tem competência parecida nas rodovias federais, mas isso não tira a da PRF. O Detran não arrecada as multas da PRF. Medida administrativa e notificação estão no próprio inciso III.",
      pegadinha: "Achar que a PRF só autua e que outro órgão pune, notifica ou arrecada. Este item está certo.",
      conhecimento: "Na rodovia federal, a PRF faz o ciclo inteiro: fiscaliza, pune, notifica e arrecada.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Recurso julgado pelo Cetran (art. 14)",
      dificuldade: 5,
      raciocinio: "O começo repete o art. 14, V. Ler o final com o parágrafo único na cabeça.",
      enunciado:
        "Item no estilo Cebraspe: “Compete aos Cetran julgar os recursos interpostos contra decisões das Jari, e, da decisão do conselho nesses casos, ainda cabe recurso ao Contran na esfera administrativa.” Esse item está",
      alternativas: [
        "certo, pois o Contran revê, por último, as decisões dos Cetran",
        "errado, pois o recurso contra a decisão da Jari vai direto ao Contran",
        "errado, pois da decisão do Cetran não cabe recurso administrativo",
        "errado, pois os Cetran não julgam recursos, só respondem a consultas",
        "errado, pois a decisão da Jari não admite nenhum tipo de recurso",
      ],
      correta: 2,
      explicacao:
        "O começo está certo: o Cetran julga recursos contra decisões das Jari (art. 14, V, a). O final está errado: pelo parágrafo único, dos casos do inciso V julgados pelo órgão, não cabe recurso na esfera administrativa. O caso termina ali, na via administrativa.",
      explicacaoErradas:
        "O CTB não dá ao Contran a tarefa de julgar recurso de multa. Contra a decisão da Jari cabe recurso, e ele vai ao Cetran quando a multa é de órgão estadual ou municipal. Responder a consultas também é tarefa do Cetran (inciso III), ao lado de julgar recursos.",
      pegadinha: "Começo certo, final errado: depois do Cetran, não há mais recurso administrativo.",
      conhecimento: "Caminho do recurso da multa estadual ou municipal: órgão que multou → Jari → Cetran, e fim.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Pedestre no semáforo (art. 70, parágrafo único)",
      dificuldade: 5,
      raciocinio: "Imaginar a cena: o sinal abre para os carros com gente ainda no meio da faixa.",
      enunciado:
        "Item no estilo Cebraspe: “Nos locais em que houver sinalização semafórica de controle de passagem, será dada preferência aos pedestres que não tenham iniciado a travessia, mesmo em caso de mudança do semáforo liberando a passagem dos veículos.” Esse item está",
      alternativas: [
        "certo, pois quem ainda vai atravessar tem a preferência no semáforo",
        "errado, pois a preferência é de quem não tenha concluído a travessia",
        "errado, pois, aberto o sinal para os carros, o pedestre perde a vez",
        "errado, pois a preferência no semáforo vale só para idosos e crianças",
        "errado, pois a preferência só vale onde houver uma faixa elevada",
      ],
      correta: 1,
      explicacao:
        "O parágrafo único do art. 70 protege o pedestre que não tenha concluído a travessia, isto é, quem já está atravessando quando o sinal abre para os carros. Quem ainda não começou deve esperar o próximo sinal.",
      explicacaoErradas:
        "“quem ainda vai atravessar” é o erro do item. Mesmo com o sinal aberto para os carros, quem está no meio da travessia passa primeiro. A regra vale para todos os pedestres e não depende de faixa elevada.",
      pegadinha: "Palavra trocada: “não tenham concluído” virou “não tenham iniciado”.",
      conhecimento: "Quem já está na faixa termina a travessia, mesmo que o sinal mude.",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Registrador de tempo (art. 67-E, § 4º)",
      dificuldade: 4,
      raciocinio: "Veja quem a lei põe como responsável pelos dados do registrador: o dono ou quem dirige?",
      enunciado:
        "Pedro é dono de um caminhão equipado com registrador instantâneo inalterável de velocidade e de tempo, o tacógrafo. João, motorista profissional, dirige esse caminhão.\n\nNessa situação hipotética, a guarda, a preservação e a exatidão das informações do registrador são de responsabilidade de Pedro, por ser o proprietário do caminhão.",
      alternativas: ["Certo", "Errado"],
      correta: 1,
      ordemFixa: true,
      explicacao:
        "O art. 67-E, § 4º, diz que a guarda, a preservação e a exatidão das informações contidas no registrador “são de responsabilidade do condutor”. Aqui, de João.",
      pegadinha: "Trocar o condutor pelo proprietário.",
      conhecimento:
        "O tempo de direção pode ser controlado pelo registrador, por diário de bordo, papeleta ou ficha de trabalho externo, ou por meios eletrônicos instalados no veículo, conforme norma do Contran (art. 67-E, § 2º).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Situação excepcional (art. 67-C, §§ 2º e 8º)",
      dificuldade: 5,
      raciocinio: "Lembre o que a lei permite quando não dá para parar por um motivo excepcional, justificado e registrado.",
      enunciado:
        "Rita, motorista profissional de transporte de cargas, completou 5 horas e meia de direção ininterrupta. Os pontos de parada da rota estavam com todas as vagas ocupadas, e essa situação excepcional e justificada foi devidamente registrada.\n\nNessa situação hipotética, o tempo de direção de Rita poderá ser elevado pelo período necessário para que ela, o veículo e a carga cheguem a um lugar que ofereça a segurança e o atendimento de que precisam, desde que não haja comprometimento da segurança rodoviária.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "É o que diz o art. 67-C, § 2º: em situações excepcionais de inobservância justificada, devidamente registradas, o tempo de direção pode ser elevado pelo período necessário para chegar a um lugar que ofereça “a segurança e o atendimento demandados”, desde que não haja comprometimento da segurança rodoviária. O § 8º cita o “exaurimento das vagas de estacionamento” nos pontos de parada, e cabe ao Contran regulamentar esses casos.",
      pegadinha: "Achar que o limite de 5 horas e meia não tem nenhuma exceção.",
      conhecimento:
        "Quando ocorre a situação excepcional do § 8º do art. 67-C, o motorista de cargas não fica sujeito às penalidades do CTB por não observar os períodos de direção e de descanso (art. 67-E, § 1º-A).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Intervalo no transporte de passageiros (art. 67-C, § 1º-A)",
      dificuldade: 4,
      raciocinio: "Separe carga e passageiros: o intervalo de 30 minutos tem um prazo diferente para cada um.",
      enunciado:
        "Marcos é motorista profissional de ônibus de transporte rodoviário coletivo de passageiros.\n\nNessa situação hipotética, Marcos deve observar 30 minutos para descanso dentro de cada 6 horas na condução, a mesma regra dos motoristas de transporte de carga.",
      alternativas: ["Certo", "Errado"],
      correta: 1,
      ordemFixa: true,
      explicacao:
        "Os 30 minutos dentro de cada 6 horas são do transporte de carga (art. 67-C, § 1º). No transporte rodoviário de passageiros, o § 1º-A manda observar 30 minutos para descanso “a cada 4 (quatro) horas” na condução.",
      pegadinha: "Aplicar ao ônibus a regra das 6 horas, que é do caminhão.",
      conhecimento:
        "O limite de 5 horas e meia ininterruptas ao volante vale para os dois: ônibus rodoviário e caminhão (art. 67-C, caput).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "O que é tempo de direção (art. 67-C, § 4º)",
      dificuldade: 4,
      raciocinio: "Tempo de direção é só o tempo ao volante, no caminho entre a origem e o destino.",
      enunciado:
        "João, motorista profissional de transporte de cargas, ficou 3 horas fora do caminhão, no pátio de um armazém, esperando a descarga.\n\nNessa situação hipotética, essas 3 horas contam como tempo de direção.",
      alternativas: ["Certo", "Errado"],
      correta: 1,
      ordemFixa: true,
      explicacao:
        "O art. 67-C, § 4º, diz que tempo de direção ou de condução é “apenas o período em que o condutor estiver efetivamente ao volante, em curso entre a origem e o destino”. Fora do caminhão, esperando a descarga, João não está ao volante.",
      pegadinha: "Confundir tempo de direção com tempo de trabalho.",
      conhecimento: "Quem controla e registra o tempo de condução é o próprio motorista profissional (art. 67-E, caput).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Motorista subcontratado (art. 67-C, §§ 6º e 7º)",
      dificuldade: 5,
      raciocinio: "A proibição de mandar viajar sem o descanso completo vale até para o motorista subcontratado.",
      enunciado:
        "Pedro, dono de uma transportadora, subcontratou João, motorista profissional autônomo, para uma viagem de carga. João acabou de voltar de outra viagem e ainda não cumpriu o descanso obrigatório.\n\nNessa situação hipotética, Pedro não pode ordenar que João comece a nova viagem antes de cumprir integralmente esse descanso, mesmo João sendo subcontratado.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "O art. 67-C, § 6º, diz que o condutor só iniciará uma viagem após cumprir integralmente o descanso do § 3º. E o § 7º proíbe o transportador de ordenar a qualquer motorista a seu serviço, “ainda que subcontratado”, que dirija sem observar o § 6º.",
      pegadinha: "Achar que o motorista subcontratado fica fora da regra.",
      conhecimento:
        "A mesma proibição vale para o embarcador, o consignatário de cargas, o operador de terminais de carga, o operador de transporte multimodal de cargas e o agente de cargas (art. 67-C, § 7º).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Início de viagem (art. 67-C, § 5º)",
      dificuldade: 5,
      raciocinio: "Veja a definição de início de viagem: ela fala em ida e em retorno, com ou sem carga.",
      enunciado:
        "Lúcia, motorista profissional de transporte de cargas, entregou a carga em outra cidade e vai voltar com o caminhão vazio.\n\nNessa situação hipotética, a partida de volta, mesmo sem carga, é considerada início de viagem.",
      alternativas: ["Certo", "Errado"],
      correta: 0,
      ordemFixa: true,
      explicacao:
        "O art. 67-C, § 5º, diz que início de viagem é “a partida do veículo na ida ou no retorno, com ou sem carga”. As partidas nos dias seguintes, até o destino, são continuação da mesma viagem.",
      pegadinha: "Achar que caminhão vazio não está em viagem.",
      conhecimento:
        "O motorista só inicia uma viagem depois de cumprir por inteiro o descanso mínimo de 11 horas dentro de 24 horas (art. 67-C, §§ 3º e 6º).",
    },
    {
      topico: "Certo ou Errado (Cebraspe)",
      subassunto: "Quem tem limite de tempo ao volante (arts. 67-A e 67-C)",
      dificuldade: 4,
      raciocinio: "Veja para quem vale o limite de 5 horas e meia: para todo motorista ou só para alguns?",
      enunciado:
        "Beatriz, de férias, dirigiu o carro da família por 7 horas seguidas, sem parar, numa rodovia federal.\n\nNessa situação hipotética, Beatriz cometeu infração de trânsito por ultrapassar o tempo máximo de 5 horas e meia de direção ininterrupta.",
      alternativas: ["Certo", "Errado"],
      correta: 1,
      ordemFixa: true,
      explicacao:
        "O limite do art. 67-C é para o motorista profissional que dirige veículo de transporte rodoviário coletivo de passageiros ou de transporte rodoviário de cargas. A infração do art. 230, XXIII, também só vale “quando se tratar de veículo de transporte de carga ou coletivo de passageiros”. Beatriz dirigia o carro da família.",
      pegadinha: "Achar que o limite de 5 horas e meia vale para todo motorista.",
      conhecimento:
        "O CTB não fixa limite de horas ao volante para o motorista comum, mas todo condutor deve ter, a todo momento, domínio do veículo (art. 28).",
    },
  ],
};

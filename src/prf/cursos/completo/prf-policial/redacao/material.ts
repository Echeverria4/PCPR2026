/**
 * Redações-modelo do material do aluno (pasta "Redação PRF"), só para leitura na aba Redação.
 * Conferidas em 20/11/2026: fatos checados nas leis (Planalto) e exemplos regionais trocados por nacionais.
 * Os itens com `ajustado` tiveram trechos corrigidos. Conectivos marcados com ** (1ª ocorrência).
 */
export type RedacaoMaterial = {
  id: string;
  fonte: "dossie" | "manual";
  grupo: string;
  titulo: string;
  tituloTexto?: string;
  proposta?: string;
  aspectos?: string[];
  paragrafos: string[];
  repertorio?: string;
  conectivos?: string;
  ajustado?: boolean;
  /** Esqueleto do texto, parágrafo por parágrafo (só no Arsenal). */
  esqueleto?: string[];
};

/**
 * Arsenal: redações prontas que o usuário trouxe (13/12/2026), adaptadas às regras do app.
 * r3 a r8: temas adaptados pelo usuário para a PRF (mesmo dia); tirados nomes de lugares e de programas sem fonte, e
 * a frase de que a PEC deu à PRF papel expresso em calamidades (não confirmado).
 * Conferidas em 13/12/2026: sem nomes de estados; números trocados pelo que a fonte sustenta (o dado de 35,19%
 * vem de uma reportagem só e não é do período de festas; o de 68,2% era de cinco municípios, não da BR-116);
 * meta do Pnatrans pela lei (metade das mortes até 2030; as 86 mil vidas são estimativa do governo).
 */
export const MATERIAL_ARSENAL: RedacaoMaterial[] = [
  {
    id: "r1",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Trânsito, segurança viária e cidadania",
    proposta:
      "Considerando que a preservação da vida no trânsito é dever compartilhado entre o Estado e os cidadãos, redija um texto dissertativo acerca do papel da Polícia Rodoviária Federal (PRF) na redução da letalidade viária, abordando os seguintes aspectos:",
    aspectos: [
      "o panorama atual dos sinistros graves nas rodovias federais;",
      "a importância da repressão às condutas de risco e da integração operacional;",
      "a necessidade de ações educativas contínuas para o cumprimento das metas nacionais de segurança viária.",
    ],
    paragrafos: [
      "A garantia do direito fundamental à vida, assegurado pela Constituição Federal de 1988, encontra na segurança viária um de seus maiores desafios contemporâneos. No País, a violência nas estradas permanece como grave problema de saúde pública e de cidadania, o que exige da Polícia Rodoviária Federal (PRF) uma atuação planejada, que combine inteligência policial, rigor fiscalizatório e conscientização social.",
      "**Sob essa ótica**, dados recentes da própria corporação revelam a urgência de intervenções focalizadas na malha federal. Apenas três unidades da Federação concentram mais de um terço dos sinistros e cerca de 28% das mortes registrados nas rodovias federais. Essa concentração evidencia que trechos de intenso fluxo logístico e turístico demandam monitoramento permanente, **sobretudo** para conter os fatores humanos que agravam as colisões, como o excesso de velocidade, as ultrapassagens proibidas e a embriaguez ao volante.",
      "**Nesse cenário**, a repressão qualificada às condutas de risco torna-se indispensável para interromper a sensação de impunidade. Operações nos períodos de maior movimento, como a Operação Rodovida, mostram o esforço integrado entre a PRF e os demais órgãos do Sistema Nacional de Trânsito para intensificar a fiscalização nos pontos críticos. **Contudo**, a coerção estatal, isoladamente, não basta para transformar a cultura viária: é imprescindível alinhar a aplicação das penalidades do CTB a campanhas educativas contínuas, capazes de sensibilizar condutores e passageiros sobre a responsabilidade individual na proteção coletiva.",
      "**Portanto**, a redução duradoura da mortalidade nas rodovias depende do equilíbrio entre fiscalização rigorosa e educação cidadã. **Somente** por meio dessa atuação dupla o Estado alcançará a meta do Plano Nacional de Redução de Mortes e Lesões no Trânsito (Pnatrans), que é reduzir pelo menos à metade, até 2030, o índice de mortes no trânsito, o que pode poupar cerca de 86 mil vidas e consolidar um trânsito verdadeiramente seguro e democrático.",
    ],
    esqueleto: [
      "Introdução: direito à vida (CF/88) + o problema + tese: fiscalização e educação juntas.",
      "Desenvolvimento 1 (aspecto 1): dado da PRF (três unidades da Federação com mais de um terço dos sinistros) + causas: velocidade, ultrapassagem proibida e álcool.",
      "Desenvolvimento 2 (aspectos 2 e 3): a ação do Estado (Operação Rodovida e integração com o Sistema Nacional de Trânsito) + contraponto: a repressão precisa andar junto com a educação.",
      "Conclusão: retoma a tese + meta do Pnatrans (metade das mortes até 2030, cerca de 86 mil vidas poupadas).",
    ],
    repertorio:
      "Constituição Federal, art. 5º (direito à vida); CTB, art. 326-A (metas do Pnatrans, com prazo até 2030 pela Lei 14.599/2023); Pnatrans; Operação Rodovida; Sistema Nacional de Trânsito",
    conectivos: "Sob essa ótica; sobretudo; Nesse cenário; Contudo; Portanto; Somente",
    ajustado: true,
  },
  {
    id: "r2",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Segurança pública, logística e economia",
    proposta:
      "A segurança dos corredores de transporte é fator decisivo para o desenvolvimento nacional e para o enfrentamento da criminalidade interestadual. Redija um texto dissertativo sobre a modernização institucional da PRF, abordando os seguintes aspectos:",
    aspectos: [
      "o impacto da nova configuração constitucional da PRF nos modais de transporte;",
      "o papel do policiamento orientado por inteligência na proteção da fluidez econômica;",
      "a importância da fiscalização logística para a asfixia financeira do crime organizado.",
    ],
    paragrafos: [
      "A soberania estatal e o dinamismo econômico de um país dependem diretamente da segurança de suas rotas de circulação de pessoas e mercadorias. Com a promulgação da PEC da Segurança Pública, em dezembro de 2026, e a inclusão do Sistema Único de Segurança Pública (SUSP) na Constituição, o Estado redefiniu o papel da Polícia Rodoviária Federal (PRF), consolidando-a como peça central na proteção da infraestrutura logística nacional e no combate à criminalidade complexa.",
      "**Nesse novo cenário institucional**, a PRF deixa de restringir sua atuação às rodovias e prepara-se para atuar, a partir de 2027, também nas ferrovias e hidrovias federais, sem mudar de nome. Essa ampliação de competência corrige antigas lacunas de fiscalização em eixos vitais para o escoamento da produção agrícola e industrial, **pois** permite vigilância integrada sobre os grandes corredores de transporte e as rotas bioceânicas, em cooperação com as demais forças federais e estaduais.",
      "**Ademais**, a proteção desses modais traduz-se em eficiência econômica e em segurança pública. O emprego de inteligência policial e de análise criminal em operações integradas contra quadrilhas de roubo de cargas já produziu quedas expressivas desses crimes nas regiões fiscalizadas. Ao garantir a fluidez do transporte e reduzir os prejuízos com seguros e fretes, a corporação **simultaneamente** asfixia financeiramente as facções, interceptando o tráfico de drogas, o contrabando e os ilícitos ambientais que usam a malha nacional e alimentam a lavagem de capitais.",
      "**Dessa forma**, a modernização da PRF reafirma que segurança viária e desenvolvimento socioeconômico são dimensões indissociáveis. Ao estender seu alcance aos modais rodoviário, ferroviário e hidroviário com base na inteligência e na integração federativa, a instituição fortalece a presença do Estado e protege a economia formal contra o avanço do crime organizado.",
    ],
    esqueleto: [
      "Introdução: segurança das rotas e economia + marco atual (PEC da Segurança promulgada em dezembro de 2026; SUSP na Constituição).",
      "Desenvolvimento 1 (aspecto 1): a mudança (PRF também em ferrovias e hidrovias federais a partir de 2027, com o mesmo nome) + proteção da produção e das rotas.",
      "Desenvolvimento 2 (aspectos 2 e 3): inteligência contra o roubo de cargas + asfixia financeira do crime (tráfico, contrabando, crimes ambientais, lavagem).",
      "Conclusão: segurança viária, integração federativa e economia formal andam juntas.",
    ],
    repertorio:
      "Constituição Federal, art. 144 (ampliado pela Emenda Constitucional 142/2026, a PEC da Segurança Pública, promulgada em 3/12/2026); Lei 13.675/2018 (SUSP); Lei 9.613/1998 (lavagem de dinheiro)",
    conectivos: "Nesse novo cenário institucional; pois; Ademais; simultaneamente; Dessa forma",
    ajustado: true,
  },
  {
    id: "r3",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Asfixia financeira das facções que usam as rodovias",
    proposta:
      "As organizações criminosas atuais funcionam como empresas ilícitas que dependem da infraestrutura viária para movimentar mercadorias e dinheiro. Redija um texto dissertativo sobre o papel da Polícia Rodoviária Federal (PRF) na descapitalização do crime organizado, abordando os seguintes aspectos:",
    aspectos: [
      "o uso da malha rodoviária pelas facções criminosas;",
      "a importância da inteligência policial e da fiscalização orientada para a apreensão de bens e valores;",
      "os impactos da asfixia financeira na capacidade operacional das organizações.",
    ],
    paragrafos: [
      "A evolução da criminalidade organizada no País transformou as facções em complexas redes empresariais ilícitas, cujo funcionamento depende diretamente da fluidez logística da malha viária nacional. **Nesse cenário**, a Polícia Rodoviária Federal (PRF) assume papel central não apenas na repressão ao transporte de ilícitos, mas **sobretudo** na asfixia financeira dessas organizações, atingindo o núcleo econômico que sustenta o crime.",
      "**Sob essa perspectiva**, os corredores rodoviários funcionam como artérias vitais para o escoamento de entorpecentes, armas, mercadorias contrabandeadas e dinheiro em espécie, muitas vezes destinado à lavagem de capitais. As facções de maior porte já atuam em várias unidades da Federação e usam rotas terrestres e fronteiriças para conectar mercados consumidores e financiar suas estruturas armadas.",
      "**Diante dessa dinâmica**, a fiscalização tradicional mostra-se insuficiente, o que exige policiamento orientado por inteligência e integração entre os órgãos. Por meio do cruzamento de dados, da análise de risco e da cooperação com a Receita Federal e a Polícia Federal, a PRF intercepta grandes carregamentos ilícitos e apreende veículos de luxo e dinheiro sem origem comprovada. Ao retirar ativos financeiros e logísticos de circulação, o Estado eleva o custo operacional do crime, impede a reposição de arsenais e enfraquece o poder de cooptação territorial das facções.",
      "**Portanto**, combater o crime organizado nas rodovias significa atacar sua sustentabilidade econômica. Ao consolidar a inteligência policial e a integração institucional no âmbito do Sistema Único de Segurança Pública (SUSP), a PRF reafirma sua relevância na desarticulação financeira das facções e na defesa da ordem pública.",
    ],
    esqueleto: [
      "Introdução: as facções viraram redes logísticas + tese: a PRF ataca o dinheiro do crime (asfixia financeira).",
      "Desenvolvimento 1 (aspecto 1): rodovias como artérias do crime (drogas, armas, dinheiro vivo) + facções presentes em várias unidades da Federação.",
      "Desenvolvimento 2 (aspectos 2 e 3): inteligência e integração (Receita Federal, Polícia Federal) + efeito: crime mais caro, menos armas e menos poder.",
      "Conclusão: retoma a descapitalização + fortalecimento do SUSP.",
    ],
    repertorio:
      "Lei 12.850/2013 (organização criminosa); Lei 9.613/1998 (lavagem de dinheiro); Lei 13.675/2018 (SUSP); Constituição Federal, art. 144",
    conectivos: "Nesse cenário; sobretudo; Sob essa perspectiva; Diante dessa dinâmica; Portanto",
    ajustado: true,
  },
  {
    id: "r4",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Abordagem na rodovia: usuário ou traficante (decisão do STF)",
    proposta:
      "O entendimento do Supremo Tribunal Federal (STF) sobre o porte de drogas para consumo pessoal afeta diretamente a rotina do policiamento ostensivo. Redija um texto dissertativo sobre a atuação da PRF diante da distinção entre usuário e traficante, abordando os seguintes aspectos:",
    aspectos: [
      "os parâmetros fixados pelo STF e pela Lei de Drogas;",
      "os desafios da abordagem policial nas rodovias federais;",
      "a importância do registro técnico da ocorrência para a segurança jurídica.",
    ],
    paragrafos: [
      "A distinção jurídica entre o usuário de drogas e o traficante constitui um dos pontos mais sensíveis da persecução penal no Estado Democrático de Direito. Desde que o Supremo Tribunal Federal (STF) definiu que o porte de maconha para uso pessoal não é crime, com um critério objetivo de quantidade como parâmetro inicial, a atuação da Polícia Rodoviária Federal (PRF) nas abordagens passou a exigir ainda mais rigor técnico e respeito às garantias fundamentais.",
      "**De acordo com** a tese do STF e com a Lei 11.343/2006, presume-se usuário quem porta até 40 gramas de maconha ou seis plantas-fêmeas. A conduta perde a natureza penal, mas continua ilícita no campo administrativo, e a droga deve ser apreendida. **Contudo**, essa presunção é relativa: nas rodovias federais, a quantidade isolada não encerra a análise, e o policial deve observar o contexto da abordagem, como a forma de acondicionamento, a posse de balanças, as anotações de venda, a rota percorrida e os vínculos com organizações criminosas que possam caracterizar o tráfico.",
      "**Nesse sentido**, a qualificação técnica do policial rodoviário federal torna-se decisiva para assegurar, **ao mesmo tempo**, eficiência e legalidade. Ao documentar com minúcia os indícios objetivos encontrados na fiscalização, com recursos como câmeras corporais e relatórios circunstanciados, o agente evita nulidades processuais, previne abordagens discriminatórias e fornece elementos sólidos à autoridade judiciária.",
      "**Dessa forma**, o alinhamento entre a técnica policial e os parâmetros constitucionais fortalece a legitimidade da PRF. Ao diferenciar com precisão o usuário do traficante nas rodovias, a corporação protege direitos individuais sem abrir mão do combate firme ao narcotráfico.",
    ],
    esqueleto: [
      "Introdução: a diferença entre usuário e traficante é delicada + decisão do STF sobre a maconha + tese: a abordagem precisa de técnica.",
      "Desenvolvimento 1 (aspectos 1 e 2): o critério (até 40 g ou seis plantas-fêmeas, presunção relativa, ilícito administrativo) + na estrada, o contexto pesa (embalagem, balança, rota, vínculos).",
      "Desenvolvimento 2 (aspecto 3): registro técnico da ocorrência (indícios objetivos, câmera corporal) evita nulidade e discriminação.",
      "Conclusão: garantias fundamentais e combate ao tráfico andam juntos.",
    ],
    repertorio:
      "STF, RE 635.659 (Tema 506 da repercussão geral, 2024); Lei 11.343/2006, arts. 28 e 33; Constituição Federal, art. 5º. Situação em 13/12/2026: a PEC 45/2023, que criminaliza o porte em qualquer quantidade, ainda não foi aprovada pela Câmara; confira antes da prova",
    conectivos: "De acordo com; Contudo; Nesse sentido; ao mesmo tempo; Dessa forma",
    ajustado: true,
  },
  {
    id: "r5",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Crimes no campo que usam as rodovias",
    proposta:
      "O agronegócio é um dos pilares da economia nacional, mas enfrenta crescentes ameaças criminosas ao longo de suas cadeias de transporte. Redija um texto dissertativo sobre o papel da PRF no enfrentamento aos crimes rurais que usam as rodovias, abordando os seguintes aspectos:",
    aspectos: [
      "a vulnerabilidade do escoamento agropecuário nas rodovias federais;",
      "os impactos econômicos, sanitários e ambientais do contrabando de defensivos e do furto de gado;",
      "a atuação integrada da PRF na proteção do setor produtivo rural.",
    ],
    paragrafos: [
      "A força do agronegócio nacional depende de uma complexa logística rodoviária, que liga áreas produtoras remotas aos centros consumidores e aos portos de exportação. **Entretanto**, a extensão dessa malha expõe o setor rural a modalidades criminosas especializadas, como o roubo de cargas agrícolas, o furto de gado, chamado abigeato, e o contrabando de defensivos, o que exige da Polícia Rodoviária Federal (PRF) uma atuação firme na proteção do campo.",
      "**Com efeito**, esses delitos geram prejuízos que ultrapassam a esfera patrimonial dos produtores. O roubo de insumos e grãos encarece o frete e desestimula investimentos, **enquanto** o transporte clandestino de rebanhos compromete o controle sanitário, elevando o risco de doenças nos rebanhos e de barreiras à exportação. **Paralelamente**, a entrada ilegal de agrotóxicos pelas fronteiras terrestres ameaça o meio ambiente e a saúde pública, pois esses produtos não passam por registro nem por controle técnico e podem contaminar solos, lençóis freáticos e alimentos.",
      "**Frente a esse cenário**, a PRF atua como barreira fundamental. Por meio do policiamento ostensivo em rotas rurais e na faixa de fronteira, aliado à conferência dos documentos de carga e de trânsito de animais, em cooperação com os órgãos de defesa agropecuária e com as polícias judiciárias, a corporação intercepta cargas roubadas e insumos ilegais antes que cheguem ao mercado clandestino.",
      "**Portanto**, a segurança viária no meio rural é fator indispensável para a segurança alimentar e a estabilidade econômica do País. Ao reprimir os crimes que usam as rodovias para lesar o setor agropecuário, a PRF protege o produtor, o meio ambiente e o consumidor.",
    ],
    esqueleto: [
      "Introdução: o agronegócio depende das rodovias + ameaças (roubo de carga, abigeato, defensivos contrabandeados) + papel da PRF.",
      "Desenvolvimento 1 (aspectos 1 e 2): prejuízo econômico + risco sanitário no transporte ilegal de gado + dano ambiental e à saúde dos agrotóxicos contrabandeados.",
      "Desenvolvimento 2 (aspecto 3): policiamento em rotas rurais e na fronteira + cooperação com a defesa agropecuária e as polícias judiciárias.",
      "Conclusão: segurança no campo, segurança alimentar e proteção ao consumidor.",
    ],
    repertorio:
      "Código Penal, art. 155, § 6º (furto de animal de produção, incluído pela Lei 13.330/2016) e art. 334-A (contrabando); Constituição Federal, art. 225 (meio ambiente ecologicamente equilibrado)",
    conectivos: "Entretanto; Com efeito; enquanto; Paralelamente; Frente a esse cenário; Portanto",
    ajustado: true,
  },
  {
    id: "r6",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "A PRF e as comunidades à beira das rodovias",
    proposta:
      "A expansão urbana desordenada ao longo das rodovias federais cria zonas de conflito entre o tráfego pesado de longa distância e a rotina dos moradores. Redija um texto dissertativo sobre a relação da PRF com as comunidades lindeiras, abordando os seguintes aspectos:",
    aspectos: [
      "os riscos viários gerados pela urbanização às margens das rodovias;",
      "a educação para o trânsito como instrumento de prevenção e cidadania;",
      "a importância da aproximação comunitária para a redução de atropelamentos e sinistros locais.",
    ],
    paragrafos: [
      "O crescimento urbano desordenado no País frequentemente incorpora trechos de rodovias federais ao cotidiano das cidades, transformando vias de trânsito rápido em avenidas locais. Essa sobreposição entre o tráfego pesado de longa distância e o deslocamento diário de pedestres, ciclistas e motociclistas cria graves zonas de vulnerabilidade, o que torna indispensável a atuação educativa e comunitária da Polícia Rodoviária Federal (PRF).",
      "**De fato**, nas comunidades situadas às margens das rodovias, chamadas áreas lindeiras, a convivência forçada com veículos em alta velocidade resulta em atropelamentos e colisões transversais frequentes. Os perímetros urbanos cortados por rodovias federais são trechos de alto risco, **sobretudo** para motociclistas e para moradores que atravessam a pista longe das passarelas ou circulam sem os equipamentos obrigatórios de segurança.",
      "**Nesse contexto**, a repressão por meio de multas revela-se insuficiente se não vier acompanhada de educação para o trânsito permanente, que o CTB define como direito de todos e dever prioritário dos órgãos do Sistema Nacional de Trânsito. Ações educativas da PRF, como palestras em escolas próximas às rodovias, promovem a conscientização desde a infância e transformam estudantes em multiplicadores de boas práticas no ambiente familiar. **Além disso**, essa aproximação fortalece o policiamento cidadão, estreita os laços de confiança entre a polícia e a população e estimula o respeito mútuo no espaço viário.",
      "**Dessa maneira**, integrar as comunidades lindeiras às políticas de segurança viária é medida essencial para humanizar as rodovias. Ao unir fiscalização, diálogo social e educação contínua, a PRF consolida seu papel de promotora da cidadania e preserva vidas nas travessias urbanas.",
    ],
    esqueleto: [
      "Introdução: rodovias viraram avenidas nas cidades + conflito entre tráfego pesado e moradores + papel educativo da PRF.",
      "Desenvolvimento 1 (aspecto 1): o problema nas comunidades lindeiras (atropelamentos, motociclistas, travessia longe da passarela).",
      "Desenvolvimento 2 (aspectos 2 e 3): multa sozinha não basta + educação para o trânsito (CTB, art. 74) e palestras nas escolas + confiança entre polícia e comunidade.",
      "Conclusão: rodovias mais humanas e vidas preservadas nas travessias urbanas.",
    ],
    repertorio:
      "CTB, art. 74 (educação para o trânsito como direito de todos e dever prioritário do Sistema Nacional de Trânsito) e art. 76 (educação para o trânsito nas escolas); CTB, art. 20 (competências da PRF)",
    conectivos: "De fato; sobretudo; Nesse contexto; Além disso; Dessa maneira",
    ajustado: true,
  },
  {
    id: "r7",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Eventos climáticos nas rodovias federais",
    proposta:
      "A intensificação de eventos climáticos extremos impõe novos desafios à infraestrutura de transportes e à resposta do Estado em situações de crise. Redija um texto dissertativo sobre a atuação da PRF diante de desastres ambientais nas rodovias federais, abordando os seguintes aspectos:",
    aspectos: [
      "os impactos dos eventos climáticos extremos na mobilidade e na segurança viária;",
      "o papel da PRF na gestão de crises, nos bloqueios preventivos e no apoio humanitário;",
      "a relevância da atuação integrada entre os órgãos para a resposta a calamidades.",
    ],
    paragrafos: [
      "A intensificação das mudanças climáticas tem provocado eventos cada vez mais severos no País, como chuvas torrenciais, deslizamentos de encostas, quedas de pontes e queimadas de grandes proporções. **Diante desses fenômenos**, as rodovias federais tornam-se cenários críticos de risco, o que exige da Polícia Rodoviária Federal (PRF) pronta resposta operacional para proteger vidas e restabelecer a mobilidade.",
      "Quando desastres ambientais atingem a malha viária, os impactos vão além dos danos materiais imediatos. A interdição de corredores essenciais compromete o abastecimento de alimentos, medicamentos e combustíveis, isola municípios inteiros e coloca em risco motoristas surpreendidos por enxurradas ou pela baixa visibilidade causada pela fumaça. **Nesses momentos**, a intervenção rápida da PRF, com bloqueios preventivos, sinalização de emergência e orientação de rotas alternativas, evita tragédias coletivas e garante o acesso seguro das equipes de resgate.",
      "**Além disso**, a corporação desempenha função humanitária decisiva, que vai além do controle de tráfego. A PEC da Segurança Pública, promulgada em dezembro de 2026, levou o Sistema Único de Segurança Pública (SUSP) à Constituição e reforçou a integração entre as forças, o que favorece a cooperação da PRF com a Defesa Civil, o Corpo de Bombeiros e as Forças Armadas. Essa atuação conjunta permite a escolta ágil de comboios de ajuda humanitária, o resgate de vítimas ilhadas e o monitoramento contínuo de áreas vulneráveis.",
      "**Portanto**, a resiliência da infraestrutura viária diante das crises climáticas depende diretamente da capacidade de resposta do Estado. Ao alinhar prevenção, prontidão operacional e cooperação institucional, a PRF reafirma seu compromisso com a proteção da vida em cenários de emergência ambiental.",
    ],
    esqueleto: [
      "Introdução: eventos climáticos mais fortes + rodovias em risco + resposta rápida da PRF.",
      "Desenvolvimento 1 (aspectos 1 e 2): consequências (falta de abastecimento, cidades isoladas, risco aos motoristas) + medidas imediatas (bloqueio preventivo, sinalização, desvios).",
      "Desenvolvimento 2 (aspectos 2 e 3): papel humanitário + integração no SUSP (PEC da Segurança) com Defesa Civil, Bombeiros e Forças Armadas (escolta de doações, resgates).",
      "Conclusão: Estado preparado e proteção da vida nas emergências.",
    ],
    repertorio:
      "Lei 12.608/2012 (Política Nacional de Proteção e Defesa Civil); Constituição Federal, art. 144 (ampliado pela Emenda Constitucional 142/2026); Lei 13.675/2018 (SUSP)",
    conectivos: "Diante desses fenômenos; Nesses momentos; Além disso; Portanto",
    ajustado: true,
  },
  {
    id: "r8",
    fonte: "dossie",
    grupo: "Arsenal: redações prontas (formato Cebraspe, 30 linhas)",
    titulo: "Recaptura de foragidos e cumprimento de mandados nas rodovias",
    proposta:
      "As rodovias federais são os principais eixos de deslocamento entre as unidades da Federação e são frequentemente usadas por pessoas procuradas pela Justiça. Redija um texto dissertativo sobre o papel da PRF na recaptura de foragidos, abordando os seguintes aspectos:",
    aspectos: [
      "a posição privilegiada da PRF no controle dos fluxos interestaduais;",
      "o uso da tecnologia e dos bancos de dados integrados na identificação de procurados;",
      "a contribuição dessa atividade para a efetividade da Justiça e a redução da impunidade.",
    ],
    paragrafos: [
      "A efetividade da Justiça criminal depende não apenas das decisões judiciais, mas também da capacidade do Estado de localizar e prender quem tenta fugir da aplicação da lei. **Como** as rodovias federais conectam todas as unidades da Federação e concentram os principais fluxos interestaduais de transporte, a Polícia Rodoviária Federal (PRF) ocupa posição privilegiada para interceptar foragidos e cumprir mandados de prisão.",
      "Durante décadas, a dimensão continental do território nacional favoreceu a fuga de criminosos entre estados, o que dificultava a atuação isolada das polícias locais. **Hoje, contudo**, a fiscalização rotineira de trânsito e o policiamento ostensivo da PRF transformaram as rodovias em filtros de segurança pública. Ao realizar abordagens baseadas em análise de risco, o policial rodoviário federal frequentemente identifica autores de homicídios, crimes sexuais, tráfico de drogas e delitos financeiros que usam veículos particulares ou o transporte coletivo para escapar da responsabilização penal.",
      "Esse resultado é potencializado pelo uso de ferramentas tecnológicas e pela integração de sistemas. A consulta instantânea ao Banco Nacional de Monitoramento de Prisões (BNMP), somada à leitura automática de placas e ao compartilhamento de dados no âmbito do Sistema Único de Segurança Pública (SUSP), dá agilidade e precisão às equipes em campo, **de modo que** os mandados são cumpridos dentro da lei e sem comprometer a fluidez do trânsito.",
      "**Dessa forma**, a recaptura de foragidos nas estradas reafirma a função essencial da PRF na defesa da ordem jurídica. Ao unir presença em todo o território, inteligência e tecnologia, a instituição reduz a impunidade, fortalece a credibilidade do Poder Judiciário e promove maior sensação de segurança à sociedade.",
    ],
    esqueleto: [
      "Introdução: a Justiça só é efetiva se o procurado for preso + a PRF está bem posicionada nos fluxos entre os estados.",
      "Desenvolvimento 1 (aspecto 1): a fiscalização de trânsito virou filtro de segurança (autores de crimes graves pegos em deslocamento).",
      "Desenvolvimento 2 (aspecto 2): tecnologia e integração (BNMP, leitura de placas, SUSP).",
      "Conclusão (aspecto 3): menos impunidade, Judiciário mais confiável e sociedade mais segura.",
    ],
    repertorio:
      "CPP, art. 289-A, § 1º (mandado registrado no banco de dados do CNJ pode ser cumprido por qualquer agente policial, mesmo fora da competência territorial do juiz que o expediu); Constituição Federal, art. 5º, LXI; Lei 13.675/2018 (SUSP)",
    conectivos: "Como; Hoje, contudo; de modo que; Dessa forma",
    ajustado: true,
  },
];

/**
 * Temas do manual (PMPR e PRF) tirados em 13/12/2026, a pedido do usuário, por não terem ligação com a PRF nem com o
 * edital (ou por já estarem cobertos por outro tema). O texto fica aqui; para voltar, basta tirar o id da lista.
 */
export const FORA_DA_PROVA = new Set([
  "m1", // apostas e saúde mental
  "m2", // apostas e endividamento
  "m3", // publicidade de apostas e jovens
  "m5", // apostas: arrecadação ou proteção
  "m6", // cassinos on-line e golpes
  "m8", // golpes digitais e Pix
  "m12", // deepfakes e desinformação (IA no policiamento já está no tema 18 e no m36)
  "m13", // adultização nas redes (proteção de crianças já está no m17 e no m27)
  "m14", // celulares nas escolas
  "m20", // idosos e crimes cibernéticos
  "m21", // violência sexual em geral (exploração sexual nas rodovias já está no m27 e no tema 4)
  "m22", // superendividamento
  "m25", // polarização política
  "m31", // violência escolar (bloco da PMPR)
  // Trocados pelas versões que o usuário adaptou para a PRF (Arsenal r3 a r6), em 13/12/2026:
  "m4", // apostas, crime organizado e lavagem → r3
  "m16", // porte de drogas para consumo → r4
  "m32", // meio rural (PM) → r5
  "m33", // polícia comunitária (PM) → r6
]);


export const MATERIAL_DOSSIE: RedacaoMaterial[] = [
  {
    id: "d1",
    fonte: "dossie",
    grupo: "Dossiê PRF (formato Cebraspe, 30 linhas)",
    titulo: "PNATRANS e a abordagem de sistemas seguros",
    proposta: "Com base na legislação de trânsito e nos compromissos internacionais assumidos pelo Brasil, redija um texto dissertativo abordando, necessariamente, os seguintes aspectos:",
    aspectos: [
      "A transição da culpabilização do condutor para o modelo de Sistemas Seguros e Visão Zero;",
      "A atuação da PRF na fiscalização ostensiva das condutas de maior letalidade viária;",
      "A integração multissetorial entre trânsito, saúde e engenharia para o cumprimento das metas do PNATRANS.",
    ],
    paragrafos: [
      "A preservação da vida nas rodovias federais consolidou-se como prioridade estatal com a instituição do Plano Nacional de Redução de Mortes e Lesões no Trânsito (PNATRANS), alinhado às diretrizes da Organização das Nações Unidas. Esse cenário impõe a superação de visões simplistas sobre os sinistros viários, demandando uma abordagem sistêmica e integrada de proteção à dignidade humana.",
      "No que tange à evolução conceitual, o modelo tradicional que atribuía a culpa exclusiva dos acidentes à imprudência do condutor deu lugar à doutrina internacional dos Sistemas Seguros e da Visão Zero. Essa concepção parte da premissa científica de que o ser humano é passível de cometer falhas e possui tolerância física limitada a impactos biomecânicos. Desse modo, a responsabilidade pela integridade viária passa a ser compartilhada entre projetistas viários, legisladores e órgãos de segurança pública, os quais devem estruturar um ambiente viário capaz de perdoar o erro humano e impedir que ele culmine em óbito.",
      "Paralelamente, no âmbito operacional, a Polícia Rodoviária Federal atua como executora essencial dessa política ao intensificar o patrulhamento ostensivo focado nos fatores críticos de morbimortalidade. O emprego de etilômetros e radares medidores de velocidade nos pontos críticos mapeados pelo órgão visa conter o excesso de velocidade, a embriaguez ao volante e as ultrapassagens em locais proibidos. Tais condutas, somadas à fiscalização do uso do cinto de segurança e de dispositivos de retenção para crianças, reduzem substancialmente a severidade das colisões na malha federal.",
      "Por fim, quanto ao alcance das metas do PNATRANS de reduzir as fatalidades pela metade até o término de sua vigência decenal, torna-se imperativa a articulação multissetorial. Cabe ao poder público sincronizar os dados do Sinesp e da PRF com os registros de atendimento do Sistema Único de Saúde, direcionando aportes de engenharia do DNIT para correções geométricas de trechos sinuosos e duplicações de pistas. Aliada a campanhas educativas contínuas, essa integração consolidará um trânsito humanizado e seguro.",
    ],
  },
  {
    id: "d2",
    fonte: "dossie",
    grupo: "Dossiê PRF (formato Cebraspe, 30 linhas)",
    titulo: "Saúde do motorista profissional e segurança viária",
    proposta: "Considerando que o modal rodoviário é a espinha dorsal da economia brasileira, redija um texto dissertativo abordando:",
    aspectos: [
      "Os fatores socioeconômicos que levam motoristas profissionais à exaustão e ao consumo de drogas psicoativas;",
      "O papel fiscalizatório da PRF no cumprimento dos tempos de direção e descanso e na checagem do exame toxicológico;",
      "Medidas necessárias para assegurar a dignidade do trabalhador de transporte e a segurança das rodovias.",
    ],
    paragrafos: [
      "O transporte rodoviário de cargas responde pela movimentação da maior parcela dos bens que circulam no território nacional. Nada obstante sua importância estratégica para a balança comercial, a rotina laboral dos caminhoneiros é historicamente permeada por jornadas exaustivas e vulnerabilidades que reverberam diretamente na gravidade dos sinistros registrados nas rodovias federais.",
      "Inicialmente, cumpre destacar que a remuneração condicionada a prazos de entrega implacáveis, os custos elevados de manutenção e as exigências do mercado logístico compõem um cenário de sobrecarga física e psíquica extrema para o motorista profissional. Diante da necessidade de permanecer acordado por longos períodos em viagens interestaduais, constata-se com frequência o recurso clandestino a anfetaminas, popularmente conhecidas como \"rebites\", e a outras substâncias psicoativas. Essa prática artificial de supressão do sono compromete os reflexos motores, a atenção perceptual e a capacidade de frenagem de veículos pesados.",
      "Sob essa perspectiva, a atuação da Polícia Rodoviária Federal é decisiva na aplicação do Código de Trânsito Brasileiro e da Lei nº 13.103/2015, que regula a profissão de motorista. Por intermédio da aferição dos registros contidos nos cronotacógrafos e da conferência da regularidade periódica do exame toxicológico de larga janela de detecção, os agentes públicos coíbem a condução ininterrupta e retiram de circulação motoristas em situação de risco evidente, resguardando tanto a integridade da categoria quanto a dos demais usuários das vias.",
      "Depreende-se, portanto, que a resolução definitiva dessa problemática exige a garantia de infraestrutura de suporte digna ao transportador. Cabe ao Ministério dos Transportes e às concessionárias de rodovias multiplicar os Pontos de Parada e Descanso (PPDs) certificados, providos de monitoramento, iluminação adequada e condições sanitárias salubres. Aliando fiscalização técnica da PRF à valorização das relações contratuais de frete, o Brasil tornará o transporte de cargas uma atividade segura e socialmente justa.",
    ],
    ajustado: true,
  },
  {
    id: "d3",
    fonte: "dossie",
    grupo: "Dossiê PRF (formato Cebraspe, 30 linhas)",
    titulo: "Exploração sexual de crianças e adolescentes nas rodovias federais",
    proposta: "O patrulhamento rodoviário federal desempenha papel singular na defesa dos Direitos Humanos. Com base nesse contexto, discorra sobre:",
    aspectos: [
      "Os fatores que explicam a vulnerabilidade de crianças e adolescentes à exploração sexual nas margens das rodovias federais;",
      "A relevância estratégica do Projeto Mapear para a atuação preventiva e repressiva da PRF;",
      "Ações integradas de Estado e de sociedade para a assistência às vítimas e erradicação desses pontos críticos.",
    ],
    paragrafos: [
      "A Constituição Federal de 1988 preconiza, em seu artigo 227, o princípio da prioridade absoluta na garantia dos direitos fundamentais da criança e do adolescente. No entanto, ao longo dos milhares de quilômetros de malha federal pavimentada, persistem bolsões de pobreza nos quais a dignidade infantojuvenil é violada por redes mercantis de exploração sexual, desafiando a ação protetiva do poder público.",
      "Em primeiro lugar, convém notar que o isolamento geográfico de postos de combustíveis, borracharias e estabelecimentos de hospedagem ribeirinhos ao asfalto favorece a invisibilidade de condutas ilícitas. Crianças e adolescentes em estado de extrema precariedade econômica são seduzidas ou coagidas por aliciadores que se aproveitam do fluxo constante de motoristas de passagem. A carência de redes de proteção social e de oportunidades educacionais nas comunidades lindeiras atua como catalisador da cooptação desses menores pelo tráfico e pela prostituição.",
      "Nesse horizonte de enfrentamento, a Polícia Rodoviária Federal desenvolveu o Projeto Mapear como metodologia inovadora de inteligência humanitária. O levantamento bienal georreferencia e classifica os pontos ao longo das BRs por nível de risco, do baixo ao crítico, permitindo que as rondas táticas da corporação planejem operações pontuais de resgate e prisão de exploradores em flagrante delito. O Mapear transforma dados estatísticos em ações operacionais concretas, desbaratando esconderijos e retirando menores de situações degradantes.",
      "Por fim, a erradicação dessa chaga social demanda respostas multissetoriais robustas. É fundamental que as delegacias da PRF atuem em estreita conexão com os Conselhos Tutelares e o Ministério Público do Trabalho, promovendo o encaminhamento das vítimas resgatadas para acolhimento psicológico e programas de aprendizagem profissional. Do mesmo modo, a cassação da licença de funcionamento dos estabelecimentos envolvidos, prevista no ECA (art. 244-A, § 2º), punirá a cumplicidade econômica, assegurando que o asfalto seja rota de cidadania, e não de violência.",
    ],
    ajustado: true,
  },
  {
    id: "d4",
    fonte: "dossie",
    grupo: "Dossiê PRF (formato Cebraspe, 30 linhas)",
    titulo: "Mobilidade criminosa e asfixia logística das facções",
    proposta: "As facções criminosas brasileiras dependem intrinsecamente da infraestrutura de transportes do país para expandir seu poder econômico. Com base nessa realidade, redija um texto dissertativo abordando:",
    aspectos: [
      "A relação entre a mobilidade logística do crime organizado e a circulação de armas e drogas nas rodovias federais;",
      "O impacto da interceptação do ilícito na rodovia para a desescalada da violência nos centros urbanos;",
      "A aplicação de inteligência operacional, tecnologia de cercamento digital e cooperação policial no âmbito do SUSP.",
    ],
    paragrafos: [
      "O crime organizado moderno atua sob a lógica mercantil de fluxos transnacionais contínuos, demandando cadeias de suprimento estruturadas para movimentar entorpecentes e armamentos pesados. Nesse ecossistema delitivo, as rodovias federais configuram as principais artérias pelas quais as facções escoam insumos ilegais a partir das faixas de fronteira até os grandes conglomerados urbanos do país.",
      "Em primeiro lugar, constata-se que substâncias como cocaína e maconha, bem como fuzis de calibre restrito, não são originadas no interior das periferias ou favelas metropolitanas. A sua distribuição aos pontos de venda requer veículos de carga com compartimentos ocultos, batedores de estrada e documentação fiscal falsificada para cruzar estados da federação. A malha viária federal constitui, portanto, o canal logístico vulnerável no qual o produto ilícito se encontra reunido em grandes volumes indivisos, tornando a etapa de trânsito o momento ideal para a intervenção estatal.",
      "Sob essa ótica, a atuação preventiva e repressiva da Polícia Rodoviária Federal desempenha papel de asfixia primordial. A apreensão de dezenas de toneladas de drogas e carregamentos bélicos no asfalto descapitaliza as facções criminosas e impede que armamentos de alto poder destrutivo ingressem nas disputas territoriais de bairros e favelas. Cada carregamento de armas interceptado na rodovia evita homicídios civis e embates fatais que de outra forma vitimariam operadores das Polícias Militares nas cidades.",
      "Por fim, a eficácia continuada desse enfrentamento reside no aprofundamento tecnológico e na interoperabilidade pelo Sistema Único de Segurança Pública (SUSP). A expansão de sistemas de leitura óptica de caracteres (OCR) e cercamentos digitais inteligentes permite à PRF cruzar dados com a Polícia Federal e agências de inteligência em tempo real. A união de vigilância eletrônica e capacitação em entrevista operacional consolidará as rodovias como barreiras intransponíveis à criminalidade organizada.",
    ],
  },
  {
    id: "d5",
    fonte: "dossie",
    grupo: "Dossiê PRF (formato Cebraspe, 30 linhas)",
    titulo: "A PEC da Segurança Pública e a PRF multimodal",
    proposta: "A PEC 18/2025, a PEC da Segurança Pública, promulgada em 3/12/2026 como Emenda Constitucional 142/2026, altera as competências do artigo 144 da Constituição Federal. Redija um texto dissertativo abordando os seguintes pontos:",
    aspectos: [
      "As limitações do modelo de policiamento restrito ao asfalto diante das rotas multimodais do crime transnacional;",
      "Os reflexos jurídicos e operacionais da expansão da atuação ostensiva da PRF para hidrovias e ferrovias federais;",
      "Os desafios institucionais de efetivo, doutrina tática e preservação do Pacto Federativo decorrentes dessa mudança.",
    ],
    paragrafos: [
      "A PEC 18/2025, a PEC da Segurança Pública, reacendeu a discussão sobre a adequação do artigo 144 da Carta Magna à dinâmica do crime organizado contemporâneo. Diante da capilaridade e complexidade das rotas ilícitas transfronteiriças, debate-se a ampliação da atuação da Polícia Rodoviária Federal, de caráter multimodal, às hidrovias e ferrovias federais.",
      "Inicialmente, cumpre observar que a restrição originária do patrulhamento da PRF às rodovias abriu vazios de fiscalização explorados estrategicamente pelas facções. O narcotráfico e o contrabando migraram parcelas substantivas de suas operações para as bacias fluviais de fronteira — como o rio Paraguai e os rios da Bacia Amazônica — e para a contaminação de composições ferroviárias que transportam grãos rumo aos portos de exportação. Engessar a polícia ostensiva da União no leito asfáltico gera descompasso tático com a realidade do crime em rede.",
      "Nesse contexto, a atribuição formal de policiamento hidroviário e ferroviário à PRF proporcionará amparo de segurança jurídica indispensável para que embarcações blindadas e patrulhas sobre trilhos neutralizem carregamentos de armas e drogas nos pontos iniciais de fratura da rota. Sem prejuízo da atividade investigativa da Polícia Federal e das atribuições navais da Marinha, a presença ostensiva uniformizada fecha corredores logísticos antes subordinados à conveniência dos infratores.",
      "Por outro lado, a viabilização dessa ampla reforma institucional exige a superação de desafios estruturais prementes. O Congresso e o Poder Executivo devem vincular dotações orçamentárias robustas para a contratação continuada de policiais e modernização de cursos na UniPRF em combate embarcado. Ademais, para resguardar o Pacto Federativo inscrito no artigo 18 da Constituição, a atuação supletiva da força federal em perímetros urbanos deverá ser estritamente condicionada à requisição dos governadores, fortalecendo a segurança nacional sob a égide do equilíbrio republicano.",
    ],
    ajustado: true,
  },
];

export const MATERIAL_MANUAL: RedacaoMaterial[] = [
  {
    id: "m1",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "Os impactos das apostas on-line na saúde mental da população brasileira",
    tituloTexto: "A banca sempre ganha",
    paragrafos: [
      "Desde a regulamentação das apostas de quota fixa pela Lei 14.790/2023, as chamadas \"bets\" passaram a ocupar telas, camisas de times e intervalos comerciais. O que é vendido como entretenimento, porém, tem produzido adoecimento psíquico em larga escala, seja pela lógica viciante das plataformas, seja pela ausência de uma rede de cuidado preparada para esse novo problema.",
      "**Em primeiro lugar**, as apostas exploram mecanismos de recompensa semelhantes aos das máquinas caça-níqueis. A Organização Mundial da Saúde reconhece o transtorno do jogo como doença na CID-11, justamente porque a alternância imprevisível entre ganhos e perdas estimula a repetição compulsiva. **Nesse sentido**, o celular transforma cada minuto livre em uma nova aposta, o que torna o vício silencioso e permanente.",
      "**Além disso**, o sofrimento causado pelo jogo raramente é tratado como questão de saúde. Muitos apostadores escondem as perdas por vergonha, acumulam dívidas e desenvolvem ansiedade e depressão antes de buscar ajuda. **Como alertou** o sociólogo Zygmunt Bauman, a sociedade de consumo promete satisfação imediata, mas produz frustração contínua, e as bets levam essa promessa ao extremo.",
      "**Portanto**, cabe ao Ministério da Saúde ampliar o atendimento ao jogo patológico nos Centros de Atenção Psicossocial e ao poder público fiscalizar com rigor as ferramentas de jogo responsável, como limites de depósito e autoexclusão. **Somente assim** o lazer deixará de ser porta de entrada para o adoecimento.",
    ],
    repertorio: "Lei 14.790/2023; OMS/CID-11; Zygmunt Bauman; CAPS (SUS)",
    conectivos: "seja... seja; Em primeiro lugar; Nesse sentido; Além disso; Como alertou; Portanto; Somente assim",
  },
  {
    id: "m2",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "Apostas on-line e o endividamento das famílias brasileiras",
    tituloTexto: "A aposta paga com o prato",
    paragrafos: [
      "A promessa de dinheiro fácil tem levado milhões de brasileiros a comprometer o orçamento doméstico com apostas on-line. Esse cenário revela uma grave inversão de prioridades: recursos destinados à alimentação, ao aluguel e às contas básicas são desviados para plataformas que, por definição, lucram com a perda do apostador. Tal quadro decorre da vulnerabilidade econômica das famílias e da facilidade de acesso ao jogo.",
      "**Em primeiro lugar**, as camadas mais pobres são as mais expostas. Estudo do Banco Central divulgado em 2024 estimou que beneficiários do Bolsa Família transferiram cerca de R$ 3 bilhões às bets em um único mês. **Nesse contexto**, a aposta surge como falsa saída para a escassez, mas aprofunda a pobreza que pretendia resolver, já que o dinheiro do programa social deixa de cumprir sua finalidade.",
      "**Ademais**, a facilidade tecnológica acelera o endividamento. Com o Pix, a aposta é feita em segundos, sem a pausa que faria o consumidor refletir. Quando as perdas se acumulam, recorre-se a empréstimos e ao crédito rotativo, formando um ciclo de dívidas que atinge toda a família e, não raro, desencadeia conflitos domésticos.",
      "**Dessa forma**, é necessário que o Estado reforce os mecanismos que impedem o uso de recursos de programas sociais em apostas e que escolas e meios de comunicação promovam a educação financeira desde cedo. Proteger o orçamento das famílias é, **em última análise**, proteger sua dignidade.",
    ],
    repertorio: "Dados do Banco Central (2024); Bolsa Família; Sistema Pix; Art. 1º, III da CF/88",
    conectivos: "Tal quadro decorre de; Em primeiro lugar; Nesse contexto; Ademais; Dessa forma; em última análise",
  },
  {
    id: "m3",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "A publicidade de apostas on-line e a influência digital sobre os jovens",
    tituloTexto: "O ídolo que vende o prejuízo",
    paragrafos: [
      "Influenciadores exibindo carros, viagens e \"ganhos\" com apostas tornaram-se presença constante nas redes sociais. Essa publicidade, muitas vezes disfarçada de conteúdo espontâneo, atinge principalmente adolescentes e jovens adultos, que ainda estão formando sua relação com o dinheiro. O problema nasce da credibilidade desses ídolos digitais e da fiscalização insuficiente sobre o que eles divulgam.",
      "**Em primeiro lugar**, o influenciador exerce um poder de persuasão maior que o da propaganda tradicional. Seu público o vê como um amigo, não como um anunciante, e tende a imitar seus hábitos. **Assim**, quando um ídolo apresenta a aposta como caminho para o sucesso, transforma um risco financeiro em sonho de consumo, mensagem especialmente perigosa para quem, pela idade, sequer pode apostar legalmente.",
      "**Além disso**, as regras existentes ainda são burladas com facilidade. **Embora** o Ministério da Fazenda tenha restringido a publicidade das bets em 2024, operações policiais no mesmo ano investigaram influenciadores por promover plataformas ilegais. **Isso mostra que** o ambiente digital, veloz e descentralizado, exige um controle mais ágil do que os órgãos públicos conseguem exercer hoje.",
      "**Logo**, cabe ao poder público intensificar a fiscalização da publicidade digital, responsabilizando anunciantes e influenciadores que descumprirem as regras, e às escolas desenvolver o pensamento crítico sobre o consumo de conteúdo. **Afinal**, como prevê o Estatuto da Criança e do Adolescente, a proteção dos jovens é dever de toda a sociedade.",
    ],
    repertorio: "Portarias do Ministério da Fazenda (2024); Operações contra rifas ilegais; ECA (Lei 8.069/1990)",
    conectivos: "Em primeiro lugar; Assim; Além disso; Embora; Isso mostra que; Logo; Afinal",
  },
  {
    id: "m4",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "Apostas on-line, crime organizado e lavagem de dinheiro: desafios para a segurança pública",
    tituloTexto: "Quando o jogo financia o crime",
    paragrafos: [
      "O crescimento acelerado das apostas on-line criou um mercado bilionário que nem sempre opera às claras. Ao lado das empresas autorizadas, multiplicam-se plataformas clandestinas usadas para movimentar recursos ilícitos e até para fraudar resultados esportivos. **Dessa maneira**, as bets tornaram-se também um desafio de segurança pública, alimentado pela dificuldade de rastrear o dinheiro digital e pela entrada de facções em novos negócios.",
      "**Em primeiro lugar**, o volume e a velocidade das transações favorecem a lavagem de dinheiro, crime previsto na Lei 9.613/1998. Sites sem autorização podem simular prêmios e depósitos para dar aparência legal a valores do tráfico e de outros crimes. **Nesse cenário**, o dinheiro sujo circula por contas digitais e retorna \"limpo\", o que dificulta o trabalho da polícia e da Receita Federal.",
      "**Ademais**, a manipulação de resultados mostra que o esporte também foi capturado. A Operação Penalidade Máxima, conduzida pelo Ministério Público de Goiás em 2023, revelou atletas aliciados para cometer lances combinados em troca de pagamentos de apostadores. **Assim**, a fraude ameaça a integridade do esporte e prova que o crime organizado se adapta rapidamente a mercados lucrativos e pouco fiscalizados.",
      "**Portanto**, é fundamental que as forças de segurança ampliem a investigação financeira e a cooperação com o Banco Central e a Receita Federal, bloqueando plataformas ilegais e asfixiando economicamente as organizações criminosas. Combater o dinheiro do crime é, hoje, tão importante quanto combater suas armas.",
    ],
    repertorio: "Lei 9.613/1998 (Lavagem de Capitais); Operação Penalidade Máxima (MP-GO); Doutrina da Asfixia Financeira",
    conectivos: "Dessa maneira; Em primeiro lugar; Nesse cenário; Ademais; Assim; Portanto",
  },
  {
    id: "m5",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "O papel do Estado diante das apostas on-line: arrecadação ou proteção social?",
    tituloTexto: "O preço da arrecadação",
    paragrafos: [
      "Ao regulamentar as apostas de quota fixa por meio da Lei 14.790/2023, o Estado brasileiro passou a autorizar e tributar um mercado que já funcionava sem regras. A medida, **contudo**, abriu um dilema: até que ponto é legítimo arrecadar com uma atividade capaz de produzir vício, endividamento e crimes? A resposta exige reconhecer que a regulação é necessária, mas que a arrecadação não pode prevalecer sobre a proteção do cidadão.",
      "Por um lado, regular é melhor do que fingir que o problema não existe. Com regras, é possível exigir empresas identificadas, proibir apostas de menores e cobrar impostos de um setor que antes operava a partir do exterior. **Nesse sentido**, a legalização permite ao poder público enxergar e controlar um mercado que, na clandestinidade, alimentava fraudes e lavagem de dinheiro.",
      "Por outro lado, o custo social das apostas pode superar o que elas geram em tributos. Os gastos com tratamento de saúde, a perda de consumo no comércio e a ruína financeira de famílias recaem sobre a própria sociedade. A CPI das Bets, instalada no Senado em 2024, evidenciou esse desequilíbrio ao expor a força econômica e publicitária do setor diante de uma fiscalização ainda frágil.",
      "**Desse modo**, o Estado deve garantir que parcela relevante da arrecadação seja efetivamente aplicada em saúde mental e educação financeira, além de endurecer os limites à publicidade e às apostas por impulso. A Constituição atribui ao poder público o dever de proteger a saúde e a dignidade, e nenhum tributo justifica abrir mão disso.",
    ],
    repertorio: "Lei 14.790/2023; CPI das Bets (Senado); Art. 196 da CF/88 (Direito à Saúde)",
    conectivos: "contudo; Por um lado... Por outro lado; Nesse sentido; Desse modo",
  },
  {
    id: "m6",
    fonte: "manual",
    grupo: "Apostas on-line",
    titulo: "Cassinos on-line e golpes digitais: riscos para a população brasileira",
    tituloTexto: "O tigre que devora salários",
    paragrafos: [
      "Jogos de cassino on-line espalharam-se pelas redes com a promessa de lucro rápido e diversão inofensiva. Por trás das cores chamativas, **contudo**, muitas dessas plataformas funcionam sem autorização, manipulam resultados ou simplesmente desaparecem com o dinheiro dos usuários. Esse quadro decorre da desinformação do público e da facilidade com que golpistas se aproveitam do ambiente digital.",
      "**Em primeiro lugar**, grande parte dos usuários não sabe distinguir uma plataforma regular de um golpe. Sites clandestinos exibem ganhos falsos nas primeiras jogadas para conquistar a confiança e, depois, bloqueiam saques ou exigem novos depósitos. **Assim**, o jogador acredita estar apostando, quando, na verdade, está sendo vítima de estelionato.",
      "**Além disso**, os criminosos usam perfis falsos e anúncios patrocinados para atrair vítimas, especialmente jovens e idosos. **Como** o dinheiro é transferido instantaneamente, muitas vezes para contas de terceiros, a recuperação dos valores é difícil e a identificação dos autores exige investigação especializada. A Lei 14.155/2021 agravou as penas da fraude eletrônica, mas a repressão ainda não acompanha a velocidade dos golpes.",
      "Portanto, cabe ao governo ampliar o bloqueio de sites ilegais e divulgar amplamente a lista de plataformas autorizadas, **enquanto** as polícias devem investir em unidades especializadas em crimes cibernéticos. Informação e repressão qualificada são as melhores defesas contra quem transforma diversão em armadilha.",
    ],
    repertorio: "Lei 14.155/2021 (Fraude Eletrônica); Art. 171 do CP (Estelionato); Núcleos de Perícia Cibernética",
    conectivos: "contudo; Em primeiro lugar; Assim; Além disso; Como; enquanto",
  },
  {
    id: "m7",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "Os desafios para o enfrentamento da violência contra a mulher no Brasil",
    tituloTexto: "Quando a casa não é abrigo",
    paragrafos: [
      "A Lei Maria da Penha, de 2006, é reconhecida como uma das legislações mais avançadas do mundo na proteção às mulheres. **Ainda assim**, o Brasil registra mais de mil feminicídios por ano, segundo o Fórum Brasileiro de Segurança Pública. Essa contradição revela que a lei, sozinha, não basta: persistem uma cultura machista enraizada e falhas na rede de proteção às vítimas.",
      "**Em primeiro lugar**, a violência de gênero tem raízes culturais profundas. A ideia de que a mulher pertence ao parceiro, reforçada por séculos de patriarcado, ainda justifica controle, ciúme e agressões. **Nesse sentido**, o feminicídio raramente é um ato isolado: costuma ser o último estágio de um ciclo de violência psicológica, moral e física que se repete, muitas vezes, diante de familiares e vizinhos.",
      "**Além disso**, muitas vítimas não conseguem romper esse ciclo por falta de apoio. A dependência financeira, o medo de represálias e a demora no atendimento afastam as mulheres das delegacias. **Embora** a Lei 14.994/2024 tenha tornado o feminicídio crime autônomo e endurecido as penas, a punição chega depois da tragédia, e a prevenção exige medidas protetivas cumpridas e fiscalizadas.",
      "**Assim**, é preciso que o poder público amplie as patrulhas especializadas no acompanhamento de medidas protetivas e os centros de atendimento às vítimas, enquanto escolas e meios de comunicação promovam a educação para a igualdade de gênero. **Somente com** prevenção e proteção efetiva a casa voltará a ser um lugar de segurança.",
    ],
    repertorio: "Lei Maria da Penha (Lei 11.340/2006); Lei 14.994/2024 (Pacote Antifeminicídio); FBSP; Patrulhas Maria da Penha das polícias militares",
    conectivos: "Ainda assim; Em primeiro lugar; Nesse sentido; Além disso; Embora; Assim; Somente com",
    ajustado: true,
  },
  {
    id: "m8",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "O crescimento dos golpes digitais e dos crimes envolvendo o Pix",
    tituloTexto: "Um clique, um prejuízo",
    paragrafos: [
      "Criado em 2020 pelo Banco Central, o Pix revolucionou os pagamentos no país ao tornar as transferências instantâneas e gratuitas. A mesma agilidade, **entretanto**, foi apropriada por criminosos, que passaram a aplicar golpes em escala industrial. Esse fenômeno é impulsionado pela engenharia social praticada pelos golpistas e pela baixa educação digital de grande parte da população.",
      "**Em primeiro lugar**, a maioria dos golpes não depende de invasão tecnológica, mas de manipulação psicológica. Falsas centrais bancárias, mensagens de supostos parentes pedindo dinheiro e falsos sequestros exploram o medo e a urgência para levar a vítima a transferir valores por conta própria. **Não por acaso**, levantamentos do Fórum Brasileiro de Segurança Pública mostram forte crescimento do estelionato nos últimos anos, impulsionado justamente pelo meio digital.",
      "**Ademais**, a velocidade do Pix dificulta a recuperação do dinheiro. Em minutos, os valores são pulverizados em contas de \"laranjas\", o que exige das polícias investigação financeira especializada. **Embora** a Lei 14.155/2021 tenha aumentado as penas da fraude eletrônica e o Banco Central tenha criado um mecanismo de devolução de valores, muitas vítimas sequer registram ocorrência, por vergonha ou desconhecimento.",
      "**Logo**, cabe aos bancos reforçar os sistemas de detecção de transações suspeitas e às polícias ampliar as delegacias e os núcleos de combate a crimes cibernéticos. **Paralelamente**, campanhas de educação digital, sobretudo voltadas aos idosos, devem ensinar a regra mais simples de todas: desconfiar de toda pressa.",
    ],
    repertorio: "Sistema Pix (BC); Mecanismo Especial de Devolução (MED); Lei 14.155/2021; Engenharia social",
    conectivos: "entretanto; Em primeiro lugar; Não por acaso; Ademais; Embora; Logo; Paralelamente",
  },
  {
    id: "m9",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "A expansão do crime organizado no Brasil e seus impactos na segurança pública",
    tituloTexto: "O Estado paralelo",
    paragrafos: [
      "Antes concentradas em presídios e em periferias de grandes capitais, as facções criminosas brasileiras expandiram-se para o interior, para as fronteiras e até para setores da economia formal. Esse avanço ameaça a autoridade do Estado e a vida de milhões de cidadãos. Tal cenário decorre do poder financeiro dessas organizações e da fragilidade do controle estatal sobre presídios e territórios.",
      "**Em primeiro lugar**, o crime organizado deixou de ser apenas tráfico de drogas e tornou-se um empreendimento diversificado. Em 2025, a Operação Carbono Oculto revelou a infiltração de uma facção no setor de combustíveis e em instituições financeiras digitais para lavar bilhões de reais. **Nesse sentido**, as facções agem como empresas, o que exige do Estado não apenas policiamento, mas também inteligência financeira.",
      "**Além disso**, o sistema prisional funciona, muitas vezes, como centro de recrutamento. Superlotadas e sem controle efetivo, as unidades permitem que lideranças comandem crimes de dentro das celas e cooptem novos integrantes. **Assim**, a prisão de pequenos infratores sem a separação adequada acaba fortalecendo as próprias facções que o Estado pretende combater.",
      "**Portanto**, é necessário integrar as forças de segurança, como prevê o Sistema Único de Segurança Pública, com foco em inteligência e no bloqueio de bens das organizações, além de retomar o controle efetivo dos presídios. Enfrentar o crime organizado exige atingir sua estrutura, e não apenas seus soldados.",
    ],
    repertorio: "Operação Carbono Oculto; Lei 12.850/2013; SUSP (Lei 13.675/2018); Controle territorial pelas facções",
    conectivos: "Tal cenário decorre de; Em primeiro lugar; Nesse sentido; Além disso; Assim; Portanto",
    ajustado: true,
  },
  {
    id: "m10",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "O uso de câmeras corporais e a confiança da população nas forças policiais",
    tituloTexto: "A lente que protege os dois lados",
    paragrafos: [
      "A confiança entre polícia e sociedade é condição essencial para a segurança pública. **Nesse debate**, as câmeras corporais acopladas aos uniformes ganharam destaque, e o Ministério da Justiça publicou, em 2024, diretrizes nacionais para o seu uso. Bem implementadas, elas fortalecem a legitimidade da atuação policial, **desde que** acompanhadas de regras claras e da valorização do profissional.",
      "**Em primeiro lugar**, a gravação das ocorrências protege o cidadão contra abusos e o policial contra acusações falsas. Estudos sobre programas estaduais de câmeras apontaram redução do uso excessivo da força e de agressões contra agentes. **Nesse sentido**, a câmera produz uma prova técnica e imparcial, o que fortalece o trabalho policial também nos tribunais.",
      "**Por outro lado**, a tecnologia não substitui o treinamento e a confiança mútua. Se for percebida apenas como instrumento de vigilância e punição, a câmera pode gerar receio e insegurança na tomada de decisões em situações de risco. **Além disso**, sem regras sobre armazenamento, acesso e privacidade das imagens, o equipamento perde credibilidade perante a população e os próprios agentes.",
      "**Assim**, cabe aos governos estaduais ampliar o uso das câmeras com protocolos transparentes de gravação e guarda das imagens, aliados a treinamento contínuo e a apoio jurídico aos policiais. **Desse modo**, a tecnologia deixará de ser motivo de desconfiança e passará a ser uma aliada de quem cumpre a lei, dos dois lados da lente.",
    ],
    repertorio: "Diretrizes Nacionais do MJSP (2024); Art. 37 da CF/88; Teoria da Legitimidade Policial",
    conectivos: "Nesse debate; desde que; Em primeiro lugar; Nesse sentido; Por outro lado; Além disso; Assim; Desse modo",
  },
  {
    id: "m11",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "A saúde mental dos profissionais de segurança pública em debate",
    tituloTexto: "Quem protege quem protege?",
    paragrafos: [
      "Policiais lidam diariamente com violência, morte e situações extremas de risco. **Apesar disso**, a saúde mental desses profissionais ainda é tratada como tabu, dentro e fora das corporações. Esse silêncio tem um custo alto, com adoecimentos, afastamentos e perdas que poderiam ser evitados, resultado de uma cultura que associa sofrimento à fraqueza e da falta de acompanhamento psicológico contínuo.",
      "**Em primeiro lugar**, a cultura institucional muitas vezes desestimula a busca por ajuda. Admitir ansiedade ou estresse pode ser visto como sinal de despreparo e gerar receio de prejuízos na carreira. **Nesse sentido**, muitos agentes acumulam traumas em silêncio, o que afeta não apenas a vida pessoal e familiar, mas também a qualidade das decisões tomadas durante o serviço.",
      "**Além disso**, as condições de trabalho agravam o desgaste. Jornadas extensas, escalas irregulares, exposição constante ao perigo e cobrança por resultados compõem um cenário de esgotamento. **Como observa** o filósofo Byung-Chul Han, a sociedade do desempenho produz sujeitos exaustos, e, na segurança pública, esse cansaço pode custar vidas, tanto dos profissionais quanto da população.",
      "**Portanto**, as corporações devem oferecer atendimento psicológico preventivo e sigiloso, acompanhamento após ocorrências traumáticas e programas de valorização profissional. Cuidar da mente do policial não é um benefício, mas uma condição para uma segurança pública eficiente e humana.",
    ],
    repertorio: "Byung-Chul Han (Sociedade do Cansaço); Síndrome de Burnout na atividade policial; Pró-Vida (Lei 13.675/2018)",
    conectivos: "Apesar disso; Em primeiro lugar; Nesse sentido; Além disso; Como observa; Portanto",
    ajustado: true,
  },
  {
    id: "m12",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "Inteligência artificial, deepfakes e a desinformação na era digital",
    tituloTexto: "Ver não é mais crer",
    paragrafos: [
      "Durante séculos, imagens e vídeos foram considerados provas quase incontestáveis. Com o avanço da inteligência artificial, **porém**, tornou-se possível criar deepfakes, **isto é**, vídeos e áudios falsos extremamente realistas, em poucos minutos. Esse cenário ameaça a democracia e a segurança das pessoas, **sobretudo porque** a tecnologia avança mais rápido do que a regulação e a capacidade crítica do público.",
      "**Em primeiro lugar**, as deepfakes potencializam a desinformação política. Um vídeo falso de um candidato pode circular por milhões de celulares antes de ser desmentido, influenciando eleitores de forma irreversível. **Por isso**, o Tribunal Superior Eleitoral proibiu, em 2024, o uso de conteúdo fabricado por inteligência artificial para enganar o eleitor, reconhecendo o risco à lisura das eleições.",
      "**Além disso**, a tecnologia também é usada contra cidadãos comuns. Criminosos clonam vozes para aplicar golpes em familiares, e montagens de cunho sexual são produzidas para humilhar e extorquir vítimas, especialmente mulheres e adolescentes. **Nesse contexto**, a facilidade de criação contrasta com a dificuldade de identificar os autores e de retirar o conteúdo do ar.",
      "**Dessa forma**, é necessário aprovar uma regulação da inteligência artificial que responsabilize plataformas e criadores de conteúdo falso, **bem como** capacitar as polícias em perícia digital. **Ao mesmo tempo**, a educação midiática nas escolas deve ensinar a checar fontes, pois, na era da IA, desconfiar também é uma forma de proteção.",
    ],
    repertorio: "Resolução do TSE sobre IA (2024); Marco Civil da Internet (Lei 12.965/2014); Perícia Forense Digital",
    conectivos: "porém; isto é; sobretudo porque; Em primeiro lugar; Por isso; Além disso; Nesse contexto; Dessa forma; bem como; Ao mesmo tempo",
  },
  {
    id: "m13",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "A exposição e a adultização de crianças nas redes sociais",
    tituloTexto: "Infância não é conteúdo",
    paragrafos: [
      "A denúncia recorrente sobre a adultização de crianças nas redes sociais viralizou e mobilizou a sociedade, culminando na edição de legislações protetivas como o marco do ECA Digital (Lei 15.211/2025). O debate expôs um problema grave: menores transformados em produto comercial de engajamento e expostos a riscos que fogem ao seu discernimento. Essa realidade decorre da arquitetura algorítmica voltada ao lucro e da omissão parental.",
      "**Em primeiro lugar**, as plataformas digitais recompensam interações massivas, inclusive quando envolvem menores em danças, linguagens e roupas erotizadas. **Nesse sentido**, pais e produtores de conteúdo exploram a privacidade infantil visando a monetização, expondo os jovens ao assédio e a predadores sexuais que transitam no ambiente virtual sem barreiras efetivas de checagem etária.",
      "**Além disso**, essa superexposição atenta contra os direitos fundamentais insculpidos no artigo 227 da Carta Magna e no ECA. Crianças submetidas à tirania dos algoritmos desenvolvem precocemente transtornos de imagem, ansiedade e depressão decorrentes da busca desenfreada por aprovação pública. O direito ao desenvolvimento lúdico e à privacidade é sacrificado pela espetacularização precoce.",
      "**Portanto**, cabe ao Ministério da Justiça e ao Ministério Público fiscalizar com rigor as redes sociais, aplicando multas e bloqueios às plataformas que descumprirem as diretrizes de proteção infantil, **enquanto** a escola deve capacitar famílias sobre os perigos da exposição virtual. Preservar a infância é dever intransponível de toda a sociedade.",
    ],
    repertorio: "ECA Digital (Lei 15.211/2025); Art. 227 da CF/88; Estatuto da Criança e do Adolescente (Lei 8.069/1990)",
    conectivos: "Essa realidade decorre de; Em primeiro lugar; Nesse sentido; Além disso; Portanto; enquanto",
  },
  {
    id: "m14",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "O uso de celulares nas escolas e a saúde mental dos jovens",
    tituloTexto: "Desconectar para aprender",
    paragrafos: [
      "Em 2025, a Lei 15.100 proibiu, salvo exceções, o uso de celulares pelos alunos nas salas de aula, no recreio e nos intervalos das escolas de educação básica de todo o país. A decisão estatal fundamenta-se nos prejuízos alarmantes causados pela hiperconectividade sobre o processo pedagógico e o bem-estar psicológico infantojuvenil. O debate evidencia que impor barreiras ao uso indiscriminado de telas no espaço escolar é imperativo de saúde pública e de resgate da aprendizagem.",
      "**Em primeiro lugar**, a fragmentação da atenção decorrente do recebimento ininterrupto de notificações compromete o desenvolvimento cognitivo. Relatórios pedagógicos internacionais da OCDE apontam correlação direta entre distração digital e declínio nos níveis de leitura e raciocínio lógico dos discentes. Em sala de aula, o smartphone disputa a autoridade do professor e obstaculiza a formação do pensamento reflexivo.",
      "**Ademais**, o ambiente escolar sem telas resgata a socialização física e protege contra o isolamento gerador de ansiedade. Conforme alertado pelo filósofo Byung-Chul Han, o excesso de estímulos virtuais aliena o indivíduo e intensifica a depressão decorrente da constante comparação social nas redes. A proibição durante os recreios reconstitui os laços de convivência e reduz episódios de intimidação virtual.",
      "**Dessa maneira**, as secretarias de educação e o corpo docente devem garantir a implementação pedagógica da nova norma, conciliando o veto a celulares com oficinas extracurriculares de esportes e artes. **Afinal**, a escola deve ser o bastião do foco, do afeto presencial e da civilidade.",
    ],
    repertorio: "Lei Federal 15.100/2025; Avaliações da OCDE/PISA; Byung-Chul Han; Psicologia Escolar",
    conectivos: "Em primeiro lugar; Ademais; Conforme alertado por; Dessa maneira; Afinal",
    ajustado: true,
  },
  {
    id: "m15",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "Os desastres climáticos e o papel das forças de segurança no Brasil",
    tituloTexto: "Quando a farda vira resgate",
    paragrafos: [
      "As catástrofes hidrológicas e os incêndios florestais extremos que assolaram o Brasil nos últimos anos comprovaram que a crise climática deixou de ser uma abstração futura para se tornar uma emergência cotidiana de defesa civil. Nesses cenários de calamidade, as forças de segurança pública e militar atuam como a espinha dorsal da preservação de vidas e da ordem social. **No entanto**, a crescente intensidade desses desastres exige a superação de ações improvisadas por um planejamento estrutural permanente.",
      "**Em primeiro lugar**, as corporações de segurança atuam muito além da contenção delitiva tradicional. Durante cheias e desmoronamentos, policiais e bombeiros operam o salvamento aeromóvel, resgatam populações ilhadas e realizam o controle de abrigos temporários contra a violência e a exploração de vulneráveis. Essa versatilidade operacional cumpre o dever estatal prioritário de assegurar a integridade física dos cidadãos em situações de caos territorial.",
      "**Por outro lado**, o despreparo material de estados e municípios fragiliza a resposta emergencial. O efetivo policial frequentemente enfrenta falta de embarcações táticas, aeronaves multifuncionais e fardamento técnico resistente a toxinas, submetendo os próprios servidores a riscos extremos de contaminação e afogamento. A Lei da Política Nacional de Proteção e Defesa Civil estabelece que a prevenção deve anteceder o socorro, o que demanda aporte orçamentário prévio.",
      "**Portanto**, os entes federativos devem articular investimentos vinculados aos Fundos de Segurança e de Defesa Civil, priorizando treinamentos conjuntos de salvamento em áreas inundadas e modernização de equipamentos táticos. Proteger a sociedade das intempéries da natureza exige prontidão, técnica e valorização humana das forças da ordem.",
    ],
    repertorio: "Política Nacional de Proteção e Defesa Civil (Lei 12.608/2012); Art. 144, § 5º da CF/88; Tragédia Climática do Rio Grande do Sul (2024)",
    conectivos: "No entanto; Em primeiro lugar; Por outro lado; Portanto",
  },
  {
    id: "m16",
    fonte: "manual",
    grupo: "Segurança, sociedade e tecnologia",
    titulo: "O debate sobre o porte de drogas para consumo pessoal no Brasil",
    tituloTexto: "Entre a saúde e a segurança",
    paragrafos: [
      "A deliberação do Supremo Tribunal Federal que fixou parâmetros objetivos para diferenciar o usuário do traficante de Cannabis reacendeu o debate nacional sobre as fronteiras entre saúde pública e persecução criminal. A fixação do critério de até 40 gramas ou seis plantas fêmeas buscou afastar a discricionariedade desmedida no sistema de justiça. O enfrentamento da questão, **contudo**, requer um equilíbrio sensível entre a descriminalização do consumidor e a repressão inflexível ao tráfico organizado.",
      "**Em primeiro lugar**, a carência histórica de parâmetros quantitativos gerava tratamento descompassado nos termos da Lei 11.343/2006. Indivíduos flagrados com porções diminutas eram enquadrados de maneira discrepante conforme sua classe social ou cor da pele, sobrecarregando o sistema carcerário sem enfraquecer os verdadeiros barões do crime. A previsibilidade de balizas jurídicas resguarda a isonomia e concede maior amparo técnico à atuação dos policiais militares na ponta da linha.",
      "**Em contrapartida**, a flexibilização do porte não pode significar tolerância com a engrenagem violenta do narcotráfico. O fracionamento de cargas por pequenos distribuidores constitui artifício corriqueiro de facções para burlar limites regulatórios e manter o faturamento milionário do varejo de entorpecentes. **Assim**, as forças de segurança devem redirecionar seu foco tático para a interceptação de depósitos e a asfixia financeira dos líderes criminosos.",
      "**Desse modo**, o Estado brasileiro precisa estruturar programas robustos de tratamento ambulatorial aos dependentes químicos na rede do SUS, **ao passo que** as polícias fortalecem suas divisões de inteligência e controle de rotas. A racionalização da política de drogas deve salvar o usuário e estrangular a organização criminosa.",
    ],
    repertorio: "Julgamento do RE 635.659/STF; Lei 11.343/2006 (Lei Antidrogas); Princípio da Isonomia (Art. 5º CF); Sistema Penitenciário Nacional",
    conectivos: "contudo; Em primeiro lugar; Em contrapartida; Assim; Desse modo; ao passo que",
  },
  {
    id: "m17",
    fonte: "manual",
    grupo: "Temas constitucionais",
    titulo: "A efetivação da proteção integral e da prioridade absoluta de crianças e adolescentes no Brasil",
    tituloTexto: "Prioridade só no papel?",
    paragrafos: [
      "O artigo 227 da Constituição Federal estabelece que a infância e a juventude devem receber do Estado, da família e da sociedade proteção integral com absoluta prioridade. **Não obstante** o arcabouço protetivo erguido pelo Estatuto da Criança e do Adolescente em 1990, persistem no Brasil abismos sociais que condenam milhões de jovens à violência, ao trabalho precoce e à evasão escolar. Essa distância entre o texto legal e a realidade decorre da exclusão social estrutural e da fragilidade na coordenação das redes municipais e estaduais de amparo.",
      "**Em primeiro lugar**, a vulnerabilidade econômica extrema atua como propulsor de violações contínuas. Sem acesso à educação básica de qualidade em tempo integral e a um ambiente seguro, crianças de periferias urbanas tornam-se presas fáceis da cooptação por organizações criminosas e do trabalho infantil degradante. O mandamento constitucional da prioridade perde substância quando o orçamento público pretere a infância em favor de despesas corporativas ou de interesses políticos momentâneos.",
      "**Ademais**, a rede intersetorial de defesa de direitos padece de carências materiais crônicas. Conselhos tutelares precarizados, ausência de psicólogos e assistentes sociais nas escolas e carência de leitos pediátricos geram atrasos irreparáveis na cessação de ciclos de maus-tratos e abusos intrafamiliares. O princípio da prioridade absoluta somente adquire materialidade quando a intervenção preventiva do Estado antecede o desfecho trágico da violação.",
      "**Portanto**, os poderes executivos municipais e estaduais devem blindar os orçamentos destinados à infância, garantindo a expansão de creches e o aparelhamento tecnológico e estrutural dos Conselhos Tutelares. Cumprir a Carta Cidadã é assegurar que a proteção aos vulneráveis seja uma garantia viva e irrenunciável.",
    ],
    repertorio: "Art. 227 da CF/88; Estatuto da Criança e do Adolescente (Lei 8.069/1990); Sistema de Garantia de Direitos (SGD); Doutrina da Proteção Integral",
    conectivos: "Não obstante; Essa distância decorre de; Em primeiro lugar; Ademais; Portanto",
  },
  {
    id: "m18",
    fonte: "manual",
    grupo: "Temas constitucionais",
    titulo: "Os desafios para a garantia dos direitos sociais à saúde e à segurança no Brasil",
    tituloTexto: "Direitos no papel, filas na vida",
    paragrafos: [
      "O artigo 6º da Constituição Cidadã consagrou a saúde e a segurança pública como direitos sociais universais, bases indispensáveis para o exercício da cidadania e a concretização da dignidade humana. Na prática cotidiana brasileira, **entretanto**, a população lida com a precariedade dos atendimentos hospitalares e com o temor constante da criminalidade urbana. Esse descompasso alarmante nasce da subalocação crônica de recursos orçamentários e de deficiências graves de governança pública na administração desses setores vitais.",
      "**Em primeiro lugar**, a garantia à saúde pública gratuita e universal, desenhada no artigo 196 da Carta Magna, sofre com a falta de leitos, a obsolescência de maquinários e a carência de médicos em regiões periféricas e interioranas. O Sistema Único de Saúde é um monumento humanitário, **porém** sua eficiência é sabotada por desperdícios, corrupção e repasses financeiros que não acompanham a transição demográfica e epidemiológica da sociedade brasileira.",
      "**Paralelamente**, a ausência de segurança alimenta diretamente a crise da saúde. Hospitais de urgência e emergência absorvem despesas astronômicas com cirurgias e internações prolongadas decorrentes de ferimentos por arma de fogo e sinistros violentos de trânsito. Onde as polícias falham na contenção da violência por falta de efetivo e tecnologia, o sistema hospitalar entra em colapso financeiro e assistencial.",
      "**Assim sendo**, o governo federal e as unidades federativas precisam integrar os planos nacionais de saúde e de segurança, implementando fiscalizações digitais sobre os fundos públicos e modernizando a gestão da atenção primária e do policiamento preventivo. A verdadeira pacificação social demanda hospitais que curem e rondas policiais que previnam a tragédia.",
    ],
    repertorio: "Artigos 6º e 196 da CF/88; Lei Orgânica da Saúde (Lei 8.080/1990); Fundo Nacional de Segurança Pública; Impactos Hospitalares da Violência Armada",
    conectivos: "entretanto; Esse descompasso nasce de; Em primeiro lugar; porém; Paralelamente; Assim sendo",
  },
  {
    id: "m19",
    fonte: "manual",
    grupo: "Temas constitucionais",
    titulo: "Segurança pública: dever do Estado, direito e responsabilidade de todos",
    tituloTexto: "Uma tarefa coletiva",
    paragrafos: [
      "O legislador constituinte de 1988 formulou, no artigo 144, uma das proposições mais profundas do ordenamento nacional ao definir a segurança pública como dever do Estado, direito e responsabilidade de todos. Essa premissa afasta expressamente a ilusão de que a ordem pública se constrói apenas por meio do cano das armas policiais. **Contudo**, prevalece no imaginário coletivo a falsa concepção de que a pacificação social depende unicamente do encarceramento em massa e de ações policiais repressivas.",
      "**Em primeiro lugar**, o dever estatal não se esgota na compra de viaturas e fuzis. Ao poder público incumbe planejar políticas integradas, iluminar vias escuras, reformar presídios e articular dados de inteligência pelo Sistema Único de Segurança Pública (SUSP). **Quando o Estado falha** na oferta de saneamento, emprego e educação para os jovens, constrói os viveiros sociais que alimentam as facções criminosas, tornando inglório o esforço operacional dos policiais de rua.",
      "**Por outro lado**, o envolvimento cidadão é parte indissociável da contenção da criminalidade. A colaboração com conselhos comunitários de segurança (CONSEGs), o cumprimento voluntário das regras de convivência no trânsito e o dever de denunciar esquemas criminosos e abusos intrafamiliares materializam a parcela de responsabilidade civil. **Como sustentava** o jurista Cesare Beccaria, é melhor prevenir os crimes do que ter de puni-los.",
      "**Portanto**, a superação da violência no Brasil requer investimentos estatais em programas sociais de prevenção precoce, aliados à expansão de canais sigilosos e seguros de denúncia e cooperação comunitária. A segurança é patrimônio coletivo e exige união entre farda e sociedade.",
    ],
    repertorio: "Artigo 144 da CF/88; Lei 13.675/2018 (SUSP); Cesare Beccaria (Dos Delitos e das Penas); Conselhos Comunitários de Segurança (CONSEGs)",
    conectivos: "Contudo; Em primeiro lugar; Quando o Estado falha; Por outro lado; Como sustentava; Portanto",
    ajustado: true,
  },
  {
    id: "m20",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "A vulnerabilidade de idosos e de pessoas com pouca familiaridade digital diante dos crimes cibernéticos",
    tituloTexto: "A armadilha na palma da mão",
    paragrafos: [
      "A rápida migração dos serviços bancários e cadastrais para o ambiente virtual facilitou transações, **mas inaugurou** uma era de extrema vulnerabilidade para pessoas com baixa instrução digital e idosos. Quadrilhas especializadas operam no vácuo de letramento tecnológico dessas populações, aplicando fraudes por engenharia social e softwares invasivos. Tal cenário decorre do analfabetismo funcional digital e da tibiez com que corporações privadas e o poder público estruturam a segurança de usuários vulneráveis.",
      "**Em primeiro lugar**, os criminosos exploram artifícios de pressão psicológica e confusão mental para violar patrimônios. Mensagens fraudulentas em nome de bancos, chamadas de falso suporte e links de clonagem induzem idosos a transferir suas economias de vida inteira via canais instantâneos. **Embora** o Estatuto da Pessoa Idosa determine a proteção especial aos mais velhos e a Lei 14.155/2021 aumente penas para fraudes eletrônicas contra hipervulneráveis, a punição posterior à perda do dinheiro não repara o abalo emocional e o desespero financeiro da vítima.",
      "**Além disso**, as instituições bancárias relutam em implementar barreiras algorítmicas rigorosas para movimentações fora do padrão desse público. A facilidade para concessão de crédito consignado eletrônico e transferências vultosas em horários anômalos serve aos lucros das fintechs e bancos, mas atua como porta aberta ao estelionato. **Sem sistemas preventivos** ativos que bloqueiem transações suspeitas instantaneamente, o ônus da segurança digital recai injustamente sobre quem não compreende a linguagem da rede.",
      "**Portanto**, cabe ao Banco Central impor diretrizes coercitivas às instituições financeiras para bloqueio preventivo de operações atípicas feitas por idosos, associadas a campanhas massivas de educação digital na mídia aberta. Proteger os vulneráveis nos meios virtuais é imperativo civilizatório.",
    ],
    repertorio: "Estatuto da Pessoa Idosa (Lei 10.741/2003); Lei 14.155/2021 (Fraude Eletrônica Qualificada); Vulnerabilidade e Letramento Digital",
    conectivos: "mas inaugurou; Tal cenário decorre de; Em primeiro lugar; Embora; Além disso; Sem sistemas preventivos; Portanto",
  },
  {
    id: "m21",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "A violência sexual no Brasil e o desafio de proteger as vítimas e romper o silêncio",
    tituloTexto: "O crime que se esconde em casa",
    paragrafos: [
      "Estatísticas do Fórum Brasileiro de Segurança Pública revelam recordes estarrecedores de estupros e abusos sexuais cometidos anualmente no país, atingindo em sua maioria meninas menores de 14 anos. **Apesar do número** alarmante, pesquisadores apontam que os registros oficiais representam apenas uma fração do quadro real, sufocado pela subnotificação. Esse silêncio sistêmico é alimentado pela intimidade do agressor com o núcleo familiar e pelo medo permanente da estigmatização da vítima pelas próprias instâncias de acolhimento.",
      "**Em primeiro lugar**, a esmagadora maioria das agressões sexuais contra menores ocorre no espaço doméstico, praticada por padrastos, pais, parentes ou cuidadores. Essa dinâmica de poder instala um pacto de terror e dependência financeira e afetiva que silencia a vítima por anos. **Quando a criança** tenta denunciar, não raro encontra a incredulidade de familiares, transformando o local que deveria simbolizar refúgio e carinho em cativeiro psíquico.",
      "**Além disso**, as mulheres e meninas que reúnem forças para buscar a lei enfrentam recorrentemente a violência institucional. O julgamento moral de vestimentas, comportamentos e histórico afetivo da ofendida durante oitivas e audiências levou à edição da Lei Mariana Ferrer (Lei 14.245/2021), mas sua vigência fática ainda exige transformação cultural nos operadores do direito. A escuta especializada prevista na Lei 13.431/2017 deve ser regra inegociável para impedir que o depoimento represente nova agressão psicológica.",
      "**Portanto**, as secretarias de segurança devem expandir as delegacias especializadas da mulher e da criança para todas as comarcas, capacitando policiais em escuta não revitimizante e instalando salas lúdicas de acolhimento. Romper as barreiras do silêncio é a única saída para estancar a barbárie no seio do lar.",
    ],
    repertorio: "Anuário do Fórum Brasileiro de Segurança Pública; Lei Mariana Ferrer (Lei 14.245/2021); Lei da Escuta Protegida (Lei 13.431/2017); Subnotificação Criminal",
    conectivos: "Apesar do número; Esse silêncio sistêmico é alimentado por; Em primeiro lugar; Quando a criança; Além disso; Portanto",
  },
  {
    id: "m22",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "O superendividamento das famílias brasileiras e seus impactos sociais",
    tituloTexto: "Vivendo no vermelho",
    paragrafos: [
      "O endividamento e a inadimplência bateram recordes históricos no Brasil, ultrapassando a marca de dezenas de milhões de cidadãos negativados nos cadastros de crédito. O que outrora era analisado estritamente como inabilidade financeira individual tomou as proporções de uma tragédia social ampla, corroendo a saúde mental, desestruturando famílias e travando o crescimento da economia nacional. Tal dinâmica é fomentada pela oferta abusiva de crédito caro e pela ausência crônica de planejamento financeiro nos bancos escolares.",
      "**Em primeiro lugar**, as facilidades digitais de contratação de crédito sem garantias reais criaram armadilhas predatórias. Instituições de crédito e bancos oferecem rotativo de cartão e cheque especial a juros compostos estratosféricos a cidadãos de baixa escolaridade e renda vulnerável. **Sem entender** a dinâmica das taxas abusivas, o trabalhador compromete seu salário para pagar juros, recorrendo a novos empréstimos para comprar mantimentos e remédios, até afundar no superendividamento perpétuo.",
      "**Ademais**, a Lei 14.181/2021 — marco legal do superendividamento — consagrou a tutela da dignidade da pessoa humana e a preservação do chamado mínimo existencial, impedindo que o pagamento de passivos prive o indivíduo de sua subsistência física. **Entretanto**, o desconhecimento generalizado dessa prerrogativa pelos consumidores e a conduta protelatória de credores impedem que as audiências de conciliação atinjam seu objetivo reconciliador.",
      "**Dessa maneira**, o Ministério da Educação deve introduzir o ensino prático de finanças e economia doméstica no currículo obrigatório do ensino médio, **enquanto** os Procons aplicam sanções enérgicas a propagandas predatórias de crédito. Garantir saúde orçamentária é resgatar a cidadania de quem trabalha.",
    ],
    repertorio: "Lei do Superendividamento (Lei 14.181/2021); Princípio do Mínimo Existencial; Pesquisas CNC/Serasa sobre Inadimplência; Educação Financeira",
    conectivos: "Tal dinâmica é fomentada por; Em primeiro lugar; Sem entender; Ademais; Entretanto; Dessa maneira; enquanto",
  },
  {
    id: "m23",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "A proposta de classificar facções criminosas como organizações terroristas: soberania e eficácia em debate",
    tituloTexto: "Rótulo não desarma",
    paragrafos: [
      "A proposição de tipificar organizações criminosas brasileiras como entidades terroristas, inspirada em iniciativas da política internacional, deflagrou debates inflamados entre juristas e especialistas em segurança. Os defensores argumentam que os métodos violentos empregados por facções — como atentados com bombas, incineração de veículos e execuções sumárias — justificam o rigor extremo dessa classificação. **Contudo**, essa alteração nominativa simplista desconsidera a dogmática jurídica e pouco contribui para a asfixia das engrenagens do crime organizado.",
      "**De um lado**, os proponentes da medida sustentam que o rótulo facilitaria a adesão a tratados multilaterais de repressão ao terrorismo, agilizando o congelamento de contas no exterior e a troca tática de dados sigilosos com agências globais. **Além disso**, argumenta-se que a classificação outorgaria poderes extraordinários de prisão e persecução preventiva às polícias, servindo como mensagem contundente de intolerância do Estado frente à audácia de grupos sediados no sistema carcerário.",
      "**Por outro lado**, o ordenamento jurídico pátrio, por meio da Lei 13.260/2016, define terrorismo como atos praticados por razões de xenofobia, discriminação ou preconceito de raça, cor, etnia e religião, com a finalidade de provocar terror social ou generalizado. As facções brasileiras, **ao contrário**, atuam impulsionadas pela racionalidade mercantil capitalista da acumulação de lucro através do tráfico e de crimes conexos. Tratar delinquentes econômicos como terroristas poderia ensejar a violação de garantias constitucionais basilares, além de legitimar interferências estrangeiras indevidas sobre o território e a soberania do Brasil.",
      "**Portanto**, a resposta estatal não deve passar por mudanças retóricas de nomenclaturas, mas pela aplicação implacável da Lei 12.850/2013, priorizando a interceptação de patrimônios e a desarticulação de lideranças em presídios federais. Enfrentar facções exige competência investigativa e inteligência soberana, e não slogans legislativos inócuos.",
    ],
    repertorio: "Lei Antiterrorismo (Lei 13.260/2016); Lei das Organizações Criminosas (Lei 12.850/2013); Princípio da Soberania Nacional (Art. 1º, I CF)",
    conectivos: "Contudo; De um lado; Além disso; Por outro lado; ao contrário; Portanto",
    ajustado: true,
  },
  {
    id: "m24",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "Os impactos da corrupção na garantia de direitos e na confiança nas instituições",
    tituloTexto: "O desvio que custa direitos",
    paragrafos: [
      "A divulgação dos relatórios anuais da Transparência Internacional tem reiteradamente posicionado o Brasil em colocações desfavoráveis no Índice de Percepção da Corrupção, confirmando o descrédito popular perante os poderes constituídos. **Longe de ser apenas** uma questão moral restrita a gabinetes, o desvio de verbas públicas retira investimentos cruciais de serviços fundamentais e fragiliza o próprio pacto democrático. **Esse panorama deletério é alimentado por** sistemas arcaicos de licitação e por uma cultura endêmica de impunidade perante crimes do colarinho branco.",
      "**Em primeiro lugar**, a corrupção administrativa é uma agressora direta dos direitos humanos mais básicos. Cada repasse desviado da merenda escolar, do maquinário cirúrgico dos hospitais ou do suprimento de viaturas policiais resulta na morte precoce de cidadãos sem atendimento médico e na entrega de comunidades vulneráveis à opressão das armas clandestinas. O enriquecimento ilícito de agentes ímprobos drena o sangue econômico do país e aniquila as chances de equalização das históricas desigualdades brasileiras.",
      "**Além disso**, a ineficiência do Judiciário e as manobras processuais que anulam operações complexas alimentam na população uma sensação de anomia e desencanto com a democracia. Como ensinava o contratualista Thomas Hobbes, a obediência ao soberano dura apenas enquanto ele é capaz de proteger os cidadãos. Quando os cidadãos passam a acreditar que a lei pune apenas quem não possui dinheiro para recorrer, as instituições estatais perdem sua autoridade moral.",
      "**Portanto**, é vital fortalecer a independência de controladorias internas, tribunais de contas e polícias judiciárias, dotando-os de inteligência artificial para fiscalização em tempo real de notas fiscais e licitações. Assegurar que o dinheiro do povo financie seus direitos é salvar a própria República.",
    ],
    repertorio: "Transparência Internacional; Lei de Improbidade Administrativa (Lei 8.429/1992); Thomas Hobbes (Leviatã); Lei de Acesso à Informação",
    conectivos: "Longe de ser apenas; Esse panorama deletério é alimentado por; Em primeiro lugar; Além disso; Como alertava; Portanto",
    ajustado: true,
  },
  {
    id: "m25",
    fonte: "manual",
    grupo: "Crimes contemporâneos e debates nacionais",
    titulo: "Polarização política e os desafios para a convivência democrática",
    tituloTexto: "Adversários, não inimigos",
    paragrafos: [
      "A contemporaneidade brasileira testemunha um tensionamento político exasperado, no qual a discordância saudável de visões de mundo foi suplantada pela desqualificação odiosa e belicosa do semelhante. O pluralismo ideológico é a seiva do Estado Democrático de Direito; **todavia**, a radicalização partidária sectária degrada laços fraternos e suscita confrontos violentos nas ruas e no cotidiano familiar. Esse fenômeno é potencializado pelo modelo de negócio das redes sociais e pelo recurso reiterado à desinformação sistemática.",
      "**Em primeiro lugar**, a monetização do engajamento digital apoia-se deliberadamente na exaltação de sentimentos extremos, como raiva, medo e aversão mútua. Usuários confinados em bolhas algorítmicas recebem unicamente notícias enviesadas que corroboram seus preconceitos, desumanizando opositores políticos como figuras moralmente desprezíveis. O sociólogo Zygmunt Bauman advertia que a modernidade tende a esgarçar os vínculos de tolerância quando a individualidade cega passa a ignorar a complexidade do outro.",
      "**Ademais**, o ódio retórico não fica contido na tela dos computadores, mas deságua em agressões operacionais no espaço público. A ocorrência de violências eleitorais, discussões fatais em eventos públicos e depredações de patrimônio estatal obriga as polícias a despender contingentes expressivos em ações de controle de distúrbios civis motivados por pura intolerância facciosa. Uma nação que transforma o diálogo plural em guerra de aniquilação destrói o próprio solo da convivência cívica.",
      "**Portanto**, é mandatório que o Ministério da Educação e a sociedade civil promovam programas nacionais de educação para os direitos humanos e letramento informativo, exigindo transparência das grandes corporações tecnológicas. O futuro da democracia depende da capacidade de enxergar o contraditório não como um inimigo a destruir, mas como um parceiro no debate público.",
    ],
    repertorio: "Zygmunt Bauman (Modernidade Líquida); Princípio do Pluralismo Político (Art. 1º, V da CF/88); Bolhas Informacionais e Desinformação",
    conectivos: "todavia; Esse fenômeno é potencializado por; Em primeiro lugar; O sociólogo advertia que; Ademais; Portanto",
  },
  {
    id: "m26",
    fonte: "manual",
    grupo: "Trânsito, fronteiras e direitos humanos",
    titulo: "Os desafios para a redução das mortes no trânsito brasileiro e o cumprimento das metas do PNATRANS",
    tituloTexto: "Vidas sobre o asfalto",
    paragrafos: [
      "O Brasil figura entre as nações mais letais do mundo no que tange a sinistros e mortalidade nas estradas, computando dezenas de milhares de vítimas fatais todos os anos. **Visando frear** essa carnificina silenciosa, o Estado aprovou a Lei 13.614/2018, estruturando o Plano Nacional de Redução de Mortes e Lesões no Trânsito (PNATRANS), perfeitamente articulado à Década de Ações pela Segurança no Trânsito preconizada pela ONU. **Nada obstante** a solidez das metas, o cumprimento das diretrizes esbarra na reiterada negligência dos condutores e na precariedade de eixos fundamentais da malha federal.",
      "**Em primeiro lugar**, a imperícia e a desobediência consciente às normas de tráfego despontam como causas principais dos sinistros graves. Condutas como ultrapassagens em locais desprovidos de visibilidade, excesso flagrante de velocidade e digitação de mensagens eletrônicas ao volante transformam automóveis em projéteis mortíferos. O Código de Trânsito Brasileiro coloca a preservação da vida como diretriz matricial de todo o sistema viário, **contudo** a conversão desse preceito legal em hábito exige fiscalização ostensiva incansável, apoiada em radares móveis e bafômetros.",
      "**Além disso**, a engenharia de tráfego brasileira ainda exibe déficits vergonhosos em extensos segmentos federais. Milhares de quilômetros de pistas simples, sem acostamento transitável e com sinalização defasada ou encoberta pela vegetação, ampliam a vulnerabilidade de colisões frontais irreversíveis. A redução consistente da sinistralidade impõe uma visão sistêmica: o condutor infrator deve ser rigorosamente punido, **ao passo que** a via pública deve oferecer um desenho seguro capaz de perdoar erros humanos involuntários.",
      "**Portanto**, o Departamento Nacional de Infraestrutura de Transportes (DNIT) e a Polícia Rodoviária Federal devem intensificar ações coordenadas de engenharia corretiva nos chamados trechos críticos, aliadas a campanhas educativas massivas nas épocas de grandes feriados. Respeitar as metas do PNATRANS é honrar o valor inestimável da vida humana nas rodovias.",
    ],
    repertorio: "Lei 13.614/2018 (PNATRANS); Código de Trânsito Brasileiro (Lei 9.503/1997); Década de Ações pela Segurança no Trânsito (ONU/OMS); Art. 144, § 2º da CF/88",
    conectivos: "Visando frear; Nada obstante; Em primeiro lugar; contudo; Além disso; ao passo que; Portanto",
  },
  {
    id: "m27",
    fonte: "manual",
    grupo: "Trânsito, fronteiras e direitos humanos",
    titulo: "O enfrentamento à exploração sexual de crianças e adolescentes ao longo das rodovias brasileiras",
    tituloTexto: "A rota da vulnerabilidade",
    paragrafos: [
      "As rodovias federais compõem a espinha dorsal da integração e do escoamento de insumos do Brasil, **mas suas margens** também expõem chagas lancinantes de desamparo e marginalização humana. Dentre as violências mais estarrecedoras cometidas nesses espaços, avulta a exploração sexual de crianças e adolescentes em postos de abastecimento, pensões insalubres e bares de beira de estrada. Esse quadro repugnante perpetua-se pela impunidade de estabelecimentos comerciais cúmplices e pela ausência de políticas públicas nas cidades cortadas pelo asfalto.",
      "**Em primeiro lugar**, o caráter itinerante do transporte rodoviário de cargas é instrumentalizado por redes pedófilas. Aproveitando o isolamento geográfico de paradas noturnas e a rotação incessante de caminhoneiros e viajantes, agressores cooptam jovens submetidos à fome e à miséria absoluta em vilarejos adjacentes às BRs. **Nesse contexto tático**, o Projeto Mapear, da PRF, identifica, classifica e monitora os pontos vulneráveis, viabilizando operações cirúrgicas de resgate e prisão de exploradores.",
      "**Ademais**, a punição judicial dos agressores requer medidas administrativas sumárias contra estabelecimentos comerciais coniventes. O artigo 227 da Constituição consagra que os interesses dos menores possuem prioridade sobre qualquer interesse econômico. Postos e restaurantes que toleram ou lucram com a exploração sexual infantil devem ter a licença de funcionamento cassada, como prevê o ECA (art. 244-A, § 2º).",
      "**Dessa maneira**, a PRF deve intensificar as rondas integradas com conselhos tutelares e promotorias de infância, combinando a repressão tática aos aliciadores com o imediato acolhimento psicossocial das crianças resgatadas. Libertar as margens das rodovias do abuso infantil é cumprimento direto dos direitos humanos mais basilares.",
    ],
    repertorio: "Projeto Mapear (PRF); Artigo 227 da Carta Magna; Estatuto da Criança e do Adolescente (Lei 8.069/1990); Plano Nacional de Enfrentamento da Violência Sexual contra Crianças e Adolescentes",
    conectivos: "mas suas margens; Esse quadro repugnante perpetua-se por; Em primeiro lugar; Nesse contexto tático; Ademais; Dessa maneira",
    ajustado: true,
  },
  {
    id: "m28",
    fonte: "manual",
    grupo: "Trânsito, fronteiras e direitos humanos",
    titulo: "A integração das forças de segurança na vigilância das faixas de fronteira e a interceptação de ilícitos nas rodovias",
    tituloTexto: "Blindagem nas fronteiras",
    paragrafos: [
      "Com mais de 16 mil quilômetros de extensão lindeira com nações vizinhas produtoras de narcóticos e armamentos ilegais, o Brasil enfrenta um gigantesco desafio de proteção e soberania em suas faixas de fronteira. As rodovias federais que nascem nessas regiões limítrofes funcionam historicamente como corredores arteriais de transporte para fuzis, pistolas, maconha e cocaína que abastecem os grandes comandos criminosos do Rio de Janeiro e de São Paulo. **A contenção desse volume exige** cooperação interagências e inteligência estratégica, afastando ações desarticuladas.",
      "**Em primeiro lugar**, as facções investem vultosas somas para burlar a vigilância de solo. Caminhões equipados com fundos falsos automatizados, cargas lícitas contaminadas com drogas e batedores armados que transitam pelas BRs demandam dos policiais rodoviários federais técnicas apuradas de entrevista operacional e análise de comportamento. A interceptação do ilícito nas proximidades da fronteira impede que fuzis de assalto cheguem aos morros e periferias urbanas, poupando vidas civis e de policiais militares nos centros metropolitanos.",
      "**Além disso**, a vasta dimensão geográfica brasileira desautoriza posturas autossuficientes entre as corporações. A experiência acumulada pelo Programa VIGIA e pelo Sistema Integrado de Monitoramento de Fronteiras (SISFRON) demonstrou empiricamente que a união entre a PRF, a Polícia Federal, as Forças Armadas e as polícias estaduais amplia apreensões e asfixia a lucratividade do crime organizado. A atuação coordenada pelo Sistema Único de Segurança Pública (SUSP) transforma barreiras físicas em muralhas integradas de inteligência.",
      "**Portanto**, os ministérios da Justiça e da Defesa devem consolidar a dotação de recursos perenes para os Centros Integrados de Operações de Fronteira (CIOF), dotando a PRF de helicópteros blindados, drones térmicos e scanners veiculares modernos. Vigiar com rigor os caminhos de entrada do país é pressuposto inafastável para garantir a paz e a ordem nas cidades.",
    ],
    repertorio: "Programa VIGIA (MJSP); SISFRON (Exército Brasileiro); Lei 13.675/2018 (SUSP); Faixa de Fronteira (Lei 6.634/1979); Centro Integrado de Operações de Fronteira (CIOF)",
    conectivos: "A contenção desse volume exige; Em primeiro lugar; Além disso; Portanto",
    ajustado: true,
  },
  {
    id: "m29",
    fonte: "manual",
    grupo: "Trânsito, fronteiras e direitos humanos",
    titulo: "O papel do patrulhamento rodoviário no combate a crimes ambientais e ao transporte ilegal de recursos naturais",
    tituloTexto: "Asfalto verde",
    paragrafos: [
      "A preservação do patrimônio florestal e da biodiversidade nacional representa uma das maiores responsabilidades do Estado brasileiro frente à crise climática global. **Ocorre que** o crime ambiental não se encerra na derrubada de espécimes arbóreos ou na caça clandestina no interior das matas; **ao contrário**, as mercadorias extraídas ilegalmente necessitam da infraestrutura rodoviária do país para atingir indústrias de beneficiamento e portos exportadores. **Nesse gargalo de escoamento**, a atuação preventiva e repressiva da PRF se revela insubstituível.",
      "**Em primeiro lugar**, o tráfico madeireiro opera mediante fraudes sofisticadas no preenchimento do Documento de Origem Florestal (DOF) e no reaproveitamento indevido de notas fiscais eletrônicas. Policiais rodoviários federais habilitados em perícia de volumetria e identificação botânica constituem barreira técnica fundamental nos postos de fiscalização, apreendendo carregamentos de essências nativas protegidas contra o corte raso. Essa atuação intercepta o lucro dos desmatadores antes que a madeira ingresse nas cadeias comerciais formais.",
      "**Outrossim**, o transporte clandestino de animais silvestres pelas rodovias federais responde por perdas irreparáveis na fauna de biomas como Cerrado, Pantanal e Caatinga. Centenas de espécimes são amontoados em baús escuros e sem ventilação, padecendo de desidratação e estresse severo até a destinação a feiras ilegais urbanas. A aplicação intransigente da Lei de Crimes Ambientais nos flagrantes de patrulhamento resgata vidas e desmonta redes de tráfico de fauna que movimentam bilhões à margem da lei.",
      "**Portanto**, é mandatório aparelhar as delegacias da PRF com equipamentos portáteis de identificação de espécies e formalizar acordos contínuos de operação conjunta com o IBAMA e o Instituto Chico Mendes (ICMBio). Fiscalizar o asfalto é, **em essência**, proteger a floresta e honrar o artigo 225 da Constituição.",
    ],
    repertorio: "Lei de Crimes Ambientais (Lei 9.605/1998); Artigo 225 da CF/88; Documento de Origem Florestal (DOF/IBAMA); Convenção Internacional CITES",
    conectivos: "Ocorre que; ao contrário; Nesse gargalo de escoamento; Em primeiro lugar; Outrossim; Portanto; em essência",
  },
  {
    id: "m30",
    fonte: "manual",
    grupo: "Trânsito, fronteiras e direitos humanos",
    titulo: "A fiscalização nas rodovias federais como instrumento de combate ao tráfico de pessoas e ao trabalho escravo contemporâneo",
    tituloTexto: "Resgate da dignidade humana",
    paragrafos: [
      "A Carta Constitucional de 1988 consagrou, no ápice de seus fundamentos principiológicos, a dignidade da pessoa humana e a proibição absoluta de tratamentos degradantes. **Contudo**, em pleno século XXI, centenas de cidadãos em condições de vulnerabilidade extrema são ludibriados por promessas inverídicas de renda e transferidos forçosamente para o cumprimento de jornadas exaustivas e servidão por dívidas. **Por deter a hegemonia** logística do transporte de passageiros no Brasil, as rodovias federais configuram as artérias por onde circulam os contingentes submetidos ao tráfico de pessoas e ao trabalho análogo à escravidão.",
      "**Em primeiro lugar**, o modus operandi dos aliciadores baseia-se na exploração de carências de populações miseráveis das regiões Norte e Nordeste, embarcadas clandestinamente rumo a frentes de mineração, carvoarias e latifúndios de corte de cana. A abordagem técnica e perspicaz da PRF a ônibus de fretamento irregular e vans clandestinas na malha viária identifica itinerários obscuros e ausência de contratos de trabalho, desbaratando redes de exploração antes que os trabalhadores sejam confinados em alojamentos insalubres.",
      "**Ademais**, a Lei 13.344/2016 modernizou os instrumentos persecutórios ao tipificar de maneira ampla o tráfico interno de pessoas e prever assistência imediata aos resgatados. A ação ostensiva da PRF garante a imediata autuação em flagrante dos condutores e prepostos dos exploradores pelo crime do artigo 149 do Código Penal, restabelecendo a liberdade civil das vítimas e dando ensejo às ações reparatórias de indenização patrimonial.",
      "**Dessa maneira**, as superintendências da PRF devem aprofundar parcerias institucionais com os auditores fiscais do Ministério do Trabalho e Emprego e defensores públicos da União, multiplicando comandos de abordagem em eixos de alta rotação. Erradicar a escravidão nas estradas brasileiras é uma exigência inegociável de justiça e decência humana.",
    ],
    repertorio: "Artigo 149 do Código Penal (Trabalho Escravo Contemporâneo); Lei 13.344/2016 (Marco do Tráfico de Pessoas); Declaração Universal dos Direitos Humanos; Operações Móveis do MTE",
    conectivos: "Contudo; Por deter a hegemonia; Em primeiro lugar; Ademais; Dessa maneira",
  },
  {
    id: "m31",
    fonte: "manual",
    grupo: "Polícia ostensiva e comunidade",
    titulo: "A prevenção da violência no ambiente escolar e o papel das forças de segurança na proteção da comunidade discente",
    tituloTexto: "Educação e paz nas salas de aula",
    paragrafos: [
      "Tragédias recentes envolvendo investidas armadas contra estabelecimentos educacionais geraram ondas de sobressalto na sociedade brasileira e convocaram as autoridades governamentais a remodelar os planos de segurança escolar. A escola é, por antonomásia, o terreno do crescimento crítico, da socialização comunitária e da liberdade criativa, atributos incompatíveis com atmosferas de pânico e intimidação. A solução desse impasse civilizatório não reside na transformação dos colégios em fortalezas carcerárias, mas no aperfeiçoamento de doutrinas de prevenção policial comunitária aliadas ao acompanhamento pedagógico.",
      "**Em primeiro lugar**, o enfrentamento dos riscos escolares exige mapeamento atento dos conflitos que germinam no meio digital. Práticas reiteradas de humilhação e intolerância, enquadradas como crimes de bullying e cyberbullying pela recente Lei 14.811/2024, aparecem com frequência no histórico psicológico daqueles que planejam atentados contra salas de aula. **Sem a atenção** dos docentes e o monitoramento ético dos ambientes virtuais, a violência silenciosa eclode em forma de investidas letais.",
      "**Nesse cenário preventivo**, destaca-se o trabalho das patrulhas escolares das polícias militares. A presença diária e cordial da farda nos portões das escolas, conjugada com a difusão de palestras orientativas do PROERD, estabelece canais de confiança com os alunos, prevenindo o ingresso de armas e o aliciamento para o consumo de entorpecentes. O policial atua como protetor referencial e mediador pedagógico, dissipando hostilidades antes do uso da força.",
      "**Portanto**, as secretarias estaduais de Segurança Pública e de Educação devem ampliar as equipes e viaturas das patrulhas escolares, integrando-as às equipes de psicologia educacional das redes públicas e particulares. Uma escola resguardada pelo afeto e pela proteção ostensiva é a maior garantia do amanhã democrático.",
    ],
    repertorio: "Patrulhas escolares das polícias militares; Lei 14.811/2024 (Combate ao Bullying e Violência Escolar); Programa PROERD; Art. 205 da CF/88",
    conectivos: "A solução desse impasse não reside em... mas em; Em primeiro lugar; Sem a atenção; Nesse cenário preventivo; Portanto",
    ajustado: true,
  },
  {
    id: "m32",
    fonte: "manual",
    grupo: "Polícia ostensiva e comunidade",
    titulo: "Os desafios da segurança pública no meio rural: prevenção ao crime e proteção ao produtor do campo",
    tituloTexto: "Segurança que floresce no campo",
    paragrafos: [
      "O agronegócio brasileiro é responsável por marcas expressivas da produção de grãos, carnes e insumos que abastecem tanto o mercado doméstico quanto as principais rotas de exportação do país. Essa pujança econômica gerou forte circulação de ativos financeiros nas áreas rurais, chamando a atenção de associações criminosas organizadas. O furto e roubo continuados de colheitadeiras milionárias, insumos químicos concentrados e rebanhos de alto padrão genético impõem um obstáculo gigantesco à segurança pública estadual, dadas as imensas distâncias geográficas dos perímetros rurais.",
      "**Em primeiro lugar**, o relevo acidentado e a precariedade dos acessos vicinais prejudicam o atendimento clássico de viaturas de emergência. **Sabedoras do atraso** das guarnições urbanas, quadrilhas articuladas realizam levantamentos táticos das rotas das fazendas, arrombam galpões na calada da noite e transbordam defensivos agrícolas de alto valor para caminhões preparados, sumindo rapidamente na malha vicinal. O crime no campo atenta frontalmente contra a segurança alimentar e sufoca economicamente o pequeno e médio agricultor.",
      "**Para contrapor essa dinâmica** perversa, patrulhas rurais de polícias militares estruturaram metodologia alicerçada em cartografia digital e georreferenciamento de propriedades. Com placas de identificação visual nas porteiras, códigos de rotas catalogados e canais diretos de comunicação com os batalhões locais, essas equipes reduzem o tempo de resposta, elevam a assertividade das rondas ostensivas e fomentam uma rede participativa de autoproteção do produtor.",
      "**Portanto**, é vital que os governos estaduais fortaleçam orçamentariamente a frota com veículos utilitários tracionados, impulsionem conexões satelitais de rádio digital e capacitem continuamente os operadores na legislação agrário-penal. Garantir sossego e ordem no meio rural é salvaguardar as riquezas do solo e o trabalho suado de quem planta.",
    ],
    repertorio: "Patrulhas rurais das polícias militares; Georreferenciamento de imóveis rurais; Furto de semovente domesticável de produção (CP, art. 155, § 6º); Economia do agronegócio brasileiro",
    conectivos: "Essa pujança gerou; Em primeiro lugar; Sabedoras do atraso; Para contrapor essa dinâmica; Portanto",
    ajustado: true,
  },
  {
    id: "m33",
    fonte: "manual",
    grupo: "Polícia ostensiva e comunidade",
    titulo: "A filosofia de polícia comunitária como estratégia para o fortalecimento da segurança cidadã",
    tituloTexto: "Farda e comunidade: uma só aliança",
    paragrafos: [
      "Historicamente erigido sobre fundamentos meramente repressivos e reativos, o modelo tradicional de polícia ostensiva tem enfrentado limites evidentes para frear a expansão da desordem e do medo nos centros urbanos. A contenção qualificada do crime requer mais do que o patrulhamento indiferente e o emprego esporádico do choque tático: ela pressupõe o estreitamento dialógico com os moradores de cada bairro. É nesse horizonte de cooperação cidadã que a filosofia da Polícia Comunitária se afirma como política de segurança indispensável para a consolidação democrática.",
      "**Em primeiro lugar**, a proximidade com o cotidiano dos bairros dissipa a histórica atmosfera de medo e desconfiança que afasta o homem fardado da população. Inspirada na secular doutrina japonesa do Koban, essa concepção operacional fixa o policial em uma circunscrição geográfica determinada, tornando-o conhecedor das lideranças de associações, dos comerciantes e das particularidades de cada esquina. Essa convivência dialógica constrói uma atmosfera mútua de lealdade, na qual os cidadãos transmitem denúncias preventivas espontaneamente, desarmando tensões antes do cometimento dos delitos.",
      "**Além disso**, a integração adquire força institucionalizada por meio da dinamização dos Conselhos Comunitários de Segurança (CONSEGs), presentes em vários estados. Nos encontros mensais de planejamento conjunto entre a comunidade civil e os comandantes das companhias da polícia militar, delibera-se sobre focos de desordem urbana — como iluminação pública defeituosa, praças vandalizadas e terrenos ermos —, aplicando a consagrada Teoria das Janelas Quebradas para impedir que pequenas desordens se convertam em cenários de criminalidade violenta.",
      "**Assim**, é mandatório que os currículos de formação das polícias militares valorizem os ensinamentos de mediação comunitária e resolução não violenta de celeumas. A força mais inabalável de um policial militar não provém de seu armamento de cinta, mas do respeito, legitimidade e cooperação sincera que ele inspira no povo a quem jurou servir.",
    ],
    repertorio: "Doutrina Koban de Polícia Comunitária; Conselhos Comunitários de Segurança (CONSEGs); Teoria das Janelas Quebradas (Kelling e Wilson); Art. 144 da CF/88",
    conectivos: "A contenção qualificada requer mais do que... pressupõe; Em primeiro lugar; Além disso; Assim",
    ajustado: true,
  },
  {
    id: "m34",
    fonte: "manual",
    grupo: "Polícia ostensiva e comunidade",
    titulo: "O uso diferenciado da força policial e a preservação dos direitos humanos na atividade operacional",
    tituloTexto: "A força sob o império da lei",
    paragrafos: [
      "O monopólio do uso legítimo da força física é a prerrogativa constitucional soberana concedida às forças policiais para neutralizar agressões e garantir a paz em sociedade. **Entretanto**, a prerrogativa de empregar coação física e letalidade não autoriza a arbitrariedade ou a vingança institucional; **ao revés**, sua legitimidade social repousa estritamente no respeito irrestrito aos princípios da legalidade, necessidade, razoabilidade e proporcionalidade. Aliar a combatividade tática à preservação dos direitos humanos é o supremo desafio da formação policial moderna.",
      "**Em primeiro lugar**, a doutrina do uso diferenciado da força — normatizada no ordenamento brasileiro pela Lei Federal 13.060/2014 — impõe que o uso de disparos letais seja considerado medida extrema e subsidiária. O policial deve ter proficiência em gradações operacionais prévias, dominando a presença ostensiva desarmada, a verbalização clara e o manuseio técnico de armas de menor potencial ofensivo, a exemplo de pistolas de eletrochoque e espargidores de pimenta. O bom policial é aquele que soluciona o confronto com o mínimo de violência imprescindível.",
      "**Ademais**, agir sob a estrita égide dos Direitos Humanos blinda o próprio operador da lei contra perseguições judiciais, sindicâncias disciplinares e o desgaste emocional de homicídios evitáveis. Métodos consagrados de tiro defensivo na preservação da vida, a exemplo do método Giraldi, adotado por várias polícias militares, condicionam o policial a disparar unicamente para cessar a agressão letal injusta, preservando sua sanidade jurídica e seu bem-estar moral após a intervenção armada. A técnica refinada salva o cidadão e resguarda o policial.",
      "**Portanto**, os comandos das polícias militares devem garantir instrução técnica continuada em estandes de tiro com simulações de alto estresse, acompanhadas da oferta de equipamentos de contenção não letal para toda a tropa. A farda deve se impor pelo profissionalismo ético, jamais pela truculência irracional.",
    ],
    repertorio: "Lei Federal 13.060/2014 (Uso de Instrumentos de Menor Potencial Ofensivo); Decreto 12.341/2024 (uso da força pelos profissionais de segurança pública); Princípios Básicos sobre o Uso da Força e Armas de Fogo da ONU (1990); Tiro Defensivo no Método Giraldi; Art. 5º da CF/88",
    conectivos: "Entretanto; ao revés; Em primeiro lugar; Ademais; Portanto",
    ajustado: true,
  },
  {
    id: "m35",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "A cooperação e a integração entre as forças policiais no âmbito do SUSP como ferramenta de eficiência estatal",
    tituloTexto: "A força da unidade",
    paragrafos: [
      "A trajetória da segurança pública no Brasil foi historicamente maculada por ilhas corporativas, disputas de competência e omissão recíproca no compartilhamento de bases informacionais de inteligência. **Enquanto** as instituições de segurança se engessavam em divisões cartorárias, as grandes organizações criminosas organizavam-se em redes integradas e dinâmicas, operando sem barreiras territoriais. **Para estancar essa desvantagem** estratégica e unificar a resposta pública, editou-se a Lei 13.675/2018, fundando o Sistema Único de Segurança Pública (SUSP), cuja missão capital é integrar os esforços de proteção da nação.",
      "**Em primeiro lugar**, a criminalidade transnacionalizada transita com fluidez instantânea entre os modais de transporte e os níveis municipal, estadual e federal. Uma facção criminosa compra armas contrabandeadas na linha de fronteira, oculta os fuzis em cargas transportadas pelas rodovias federais e os distribui nos morros urbanos das capitais. **Sem a interoperabilidade** em tempo real de bases de dados balísticos, mandados de prisão e relatórios de inteligência entre a Polícia Rodoviária Federal, a Polícia Federal, as Polícias Civis e as Polícias Militares, o aparato estatal restará sempre atrasado em relação aos passos dos infratores.",
      "**Ademais**, o SUSP estabelece a distribuição racional de verbas públicas em consonância com critérios de desempenho e preenchimento estatístico nacional no SINESP. Condicionar repasses financeiros federais à cooperação leal dos estados força a modernização administrativa e extirpa maquiagens de dados. A segurança moderna deixa de ser um reduto de palpites e voluntarismos para se transformar em política de Estado amparada em estatísticas e evidências científicas irrefutáveis.",
      "**Portanto**, o Ministério da Justiça deve fortalecer os gabinetes de gestão integrada e padronizar os canais criptografados de radiocomunicação e tecnologia entre os órgãos federais e estaduais. Superar o isolamento das forças não significa suprimir suas identidades, mas forjar uma aliança pública intransponível contra o banditismo.",
    ],
    repertorio: "Lei Federal 13.675/2018 (Lei do SUSP); Sistema Nacional de Informações de Segurança Pública (SINESP); Fundo Nacional de Segurança Pública; Teoria das Redes na Criminologia",
    conectivos: "Enquanto; Para estancar essa desvantagem; Em primeiro lugar; Sem a interoperabilidade; Ademais; Portanto",
  },
  {
    id: "m36",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "O impacto do monitoramento por inteligência artificial e leitura de placas na efetividade das rondas ostensivas",
    tituloTexto: "Vigilância algorítmica e ordem pública",
    paragrafos: [
      "A revolução das ferramentas digitais e o avanço da computação preditiva inauguraram uma era transformadora no policiamento ostensivo contemporâneo. No passado recente, a abordagem a veículos automotores e infratores dependia quase exclusivamente da sagacidade e da sorte das guarnições de serviço embarcadas. Atualmente, o cruzamento instantâneo de megadados por sistemas inteligentes de Reconhecimento Óptico de Caracteres (OCR) transformou viaturas e postos em postos avançados de interceptação cirúrgica.",
      "**Em primeiro lugar**, o Alerta Brasil, sistema de leitura de placas da PRF, e as redes de câmeras mantidas por forças estaduais processam um grande volume de leituras de placas, emitindo alertas imediatos às patrulhas quando um automóvel furtado, clonado ou conduzido por foragido da justiça cruza os sensores. Essa rapidez tática reduz drasticamente a necessidade de abordagens aleatórias ao cidadão comum, elevando a precisão das diligências de flagrante e encurtando o tempo de resposta em ocorrências de sequestro-relâmpago e roubo de cargas.",
      "**Contudo**, o emprego em massa de tecnologias de vigilância preditiva impõe limites normativos inescusáveis de salvaguarda de direitos fundamentais. A coleta sistemática e a guarda indiscriminada de dados de deslocamento de cidadãos inocentes demandam lei específica que observe os princípios da Lei Geral de Proteção de Dados (LGPD, art. 4º, § 1º), além de mecanismos de controle judicial. O patrulhamento assistido por inteligência artificial deve orientar a ação policial sem derivar para um modelo de panoptismo foucaultiano violador da privacidade.",
      "**Dessa maneira**, os órgãos de cúpula da segurança pública devem desenhar normativas claras e transparentes para a gestão, retenção e expurgo dos bancos de dados viários, promovendo auditorias cibernéticas periódicas em seus sistemas. A tecnologia é servidora leal da paz pública, **desde que** balizada pela bússola da Constituição.",
    ],
    repertorio: "Alerta Brasil e seu módulo SPIA (leitura de placas da PRF); Redes estaduais de câmeras; Lei Geral de Proteção de Dados (Lei 13.709/2018, art. 4º, III e § 1º); Conceito de Panóptico (Michel Foucault)",
    conectivos: "No passado... Atualmente; Em primeiro lugar; Contudo; Dessa maneira; desde que",
    ajustado: true,
  },
  {
    id: "m37",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "A PEC da Segurança Pública e a ampliação das competências da PRF para hidrovias e ferrovias",
    tituloTexto: "A travessia da segurança multimodal",
    paragrafos: [
      "O governo federal enviou ao Congresso Nacional a PEC 18/2025, a PEC da Segurança Pública, que altera o artigo 144 da Carta Magna e foi aprovada pelo Senado em 3/11/2026. Um dos eixos mais relevantes e debatidos da proposta é a ampliação da atuação da Polícia Rodoviária Federal para além do asfalto, estendendo-a às ferrovias e às hidrovias federais. Essa mudança reflete a necessidade urgente de combater a logística multimodal do crime organizado, embora imponha desafios estruturais severos.",
      "**Em primeiro lugar**, o narcotráfico transnacional e o contrabando de armas adaptaram-se com rapidez à intensa fiscalização das rodovias, migrando suas cargas para corredores fluviais e malhas sobre trilhos. Rios de fronteira, como o Paraguai e os da Bacia Amazônica, e as ferrovias de transporte de grãos e minérios tornaram-se rotas atraentes para facções devido à baixa presença ostensiva do Estado nessas vias. Permitir que a PRF exerça seu patrulhamento preventivo e abordagens táticas nesses modais fecha brechas logísticas históricas e fortalece a soberania nas faixas de fronteira.",
      "**Por outro lado**, a viabilização prática dessa reforma constitucional exige planejamento financeiro e sensibilidade federativa. **Atualmente**, a PRF enfrenta carências de efetivo para cobrir os cerca de 75 mil quilômetros de rodovias federais. Assumir o policiamento de rios e trilhos pressupõe aporte volumoso de recursos para compra de embarcações blindadas, treinamento tático especializado e, sobretudo, a realização de concursos públicos frequentes. **Ademais**, é crucial delimitar competências para evitar atritos operacionais com a Polícia Marítima da Polícia Federal, as Capitanias dos Portos e as Polícias Militares estaduais.",
      "**Portanto**, a ampliação das competências da corporação é uma medida acertada de modernização contra o crime moderno, **contanto que** venha lastreada em orçamento vinculado e no fortalecimento do pacto federativo. Expandir a proteção do Estado para as águas e para os trilhos é o caminho indispensável para blindar a infraestrutura logística do Brasil.",
    ],
    repertorio: "PEC 18/2025 (PEC da Segurança Pública); Artigo 144, § 2º, da CF/88 (Polícia Rodoviária Federal); Rotas multimodais do crime organizado; Artigo 18 da CF/88 (Pacto Federativo); Lei 13.675/2018 (SUSP)",
    conectivos: "Em primeiro lugar; Por outro lado; Atualmente; Ademais; Portanto; contanto que",
    ajustado: true,
  },
  {
    id: "m38",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "A atuação da PRF nas hidrovias e o fechamento do corredor fluvial do crime organizado",
    tituloTexto: "Blindagem nas águas da fronteira",
    paragrafos: [
      "A extensão geográfica das bacias hidrográficas transfronteiriças sempre representou um dos pontos de maior vulnerabilidade na defesa interna do território nacional. **A inclusão expressa** das hidrovias de interesse da União sob a alçada de patrulhamento da Polícia Rodoviária Federal, nos termos debatidos pela PEC da Segurança Pública, é uma resposta urgente aos novos métodos logísticos das facções. O fechamento dessas rotas navegáveis tem o condão de neutralizar o desembarque de armas pesadas e drogas que burlam a vigilância do asfalto.",
      "**Em primeiro lugar**, o crime organizado explora a calha de rios estratégicos, como o Rio Paraguai, os rios da Bacia Amazônica e os lagos de fronteira, para realizar travessias noturnas velozes em barcos clandestinos de alta potência. Esses carregamentos aportam em portos improvisados nas matas ciliares para subsequente transbordo em caminhões que transitam nas BRs. Ao levar embarcações táticas da PRF diretamente para os rios federais, o Estado estabelece uma linha de interceptação no ponto exato de fratura da rota, impedindo que o armamento chegue à terra firme.",
      "**Ademais**, a nova atribuição exige que o patrulhamento fluvial opere sob rígida doutrina técnica de navegação e combate tático embarcado. Diferentemente do ambiente asfáltico, rios de fronteira exigem equipamentos com visores termais, radares de superfície e cascos blindados capazes de suportar emboscadas ribeirinhas. A expertise que a corporação construiu nas rodovias deve agora ser transposta para a água, multiplicando forças com a Capitania dos Portos e a Polícia Federal sem que ocorra usurpação de competências.",
      "**Dessa maneira**, a concretização da vigilância hidroviária pela PRF requer a aquisição de frotas náuticas especializadas e a criação de bases operacionais flutuantes em pontos críticos de escoamento. Fechar os rios para o tráfico é estancar a munição que abastece as guerras urbanas no país.",
    ],
    repertorio: "Rios de fronteira (Rio Paraguai e Bacia Amazônica); PEC 18/2025 (PEC da Segurança Pública); Doutrina de Patrulhamento Fluvial Tático; Artigo 144 da CF/88",
    conectivos: "A inclusão expressa; Em primeiro lugar; Ademais; Diferentemente de; Dessa maneira",
    ajustado: true,
  },
  {
    id: "m39",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "O policiamento ostensivo ferroviário pela PRF e o combate à contaminação de cargas",
    tituloTexto: "Vigilância sobre os trilhos",
    paragrafos: [
      "A expansão da malha ferroviária federal é vetor determinante para o escoamento eficiente das safras de grãos e do minério brasileiro até os grandes terminais marítimos de exportação. **No entanto**, os vagões que cruzam estados sem interrupções tornaram-se alvos preferenciais do crime organizado por meio da técnica da \"contaminação de cargas\", além de sofrerem com o furto de cabos e trilhos e com o descaminho em larga escala. A atribuição de competência à PRF para realizar o policiamento ostensivo sobre trilhos é remédio legal indispensável para a salvaguarda dessa infraestrutura estratégica.",
      "**Em primeiro lugar**, o tráfico transnacional especializou-se em violar lacres de composições ferroviárias em pátios ermos ou durante desacelerações em trechos suburbanos. Grandes remessas de cocaína e fuzis são escondidas em meio a montanhas de soja ou açúcar com destino aos portos, **operando na certeza de que** a fiscalização pública sobre os trilhos é fragmentada e terceirizada à segurança patrimonial privada. A presença fardada da PRF ao longo das ferrovias estabelece a autoridade ostensiva da União onde antes reinava a conveniência criminosa.",
      "**Outrossim**, a atuação nos trens de carga protege a integridade e a segurança do transporte multimodal, combatendo o furto reiterado de cabos de sinalização e trilhos que causam descarrilamentos fatais e paralisam a circulação de bens. A articulação entre a fiscalização da PRF e as agências reguladoras, em especial a Agência Nacional de Transportes Terrestres (ANTT), garantirá vistorias sistemáticas em terminais de transbordo e comboios em movimento, fortalecendo a economia e a ordem pública.",
      "**Portanto**, cabe ao governo federal regulamentar protocolos de fiscalização ferroviária para a PRF, equipando a corporação com drones de varredura térmica e postos móveis de inspeção em pátios de carga. Proteger os trilhos da República é garantir a fluidez de nossas riquezas e a soberania da lei.",
    ],
    repertorio: "Contaminação de Cargas (Técnica \"Rip-on/Rip-off\"); Agência Nacional de Transportes Terrestres (ANTT); Artigo 144 da CF/88; Segurança de Infraestruturas Críticas",
    conectivos: "No entanto; Em primeiro lugar; operando na certeza de que; Outrossim; Portanto",
  },
  {
    id: "m40",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "A ampliação da PRF e os limites do Pacto Federativo",
    tituloTexto: "Autonomia federativa e cooperação nacional",
    paragrafos: [
      "O debate legislativo em torno da ampliação da Polícia Rodoviária Federal na PEC 18/2025, a PEC da Segurança Pública, tocou em um ponto fulcral e sensível da República: o Pacto Federativo. Ao estender a atuação da corporação às ferrovias e hidrovias federais, a proposta acendeu o receio entre governadores de que a União venha a intervir ou rivalizar com as tradicionais Polícias Militares estaduais. Essa proposta exige refinamento jurídico para que a modernização não se converta em crise de soberania local.",
      "**De um lado**, a ampliação da força ostensiva federal justifica-se pela complexidade de ameaças que transcendem fronteiras estaduais. Crimes violentos contra o patrimônio na modalidade do \"novo cangaço\", cercos a municípios e operações em faixas de divisas exigem uma polícia de pronta resposta com capilaridade nacional capaz de socorrer estados fragilizados. **Desde que** a atuação em perímetro urbano ocorra unicamente a pedido expresso ou consentimento do chefe do Executivo estadual, respeita-se o artigo 18 da Constituição Federal e preserva-se o princípio da subsidiariedade.",
      "**De outro lado**, juristas e comandos militares advertem sobre os riscos de centralização desmedida de diretrizes sob a tutela do Ministério da Justiça. Se a força federal assumir tarefas de policiamento ordinário sem limites claros, poderá esvaziar a legitimidade e a dotação orçamentária das Polícias Militares, gerando sobreposições operacionais e conflitos na cadeia de comando. A coexistência harmônica impõe que a PRF atue nas vias e bens federais, funcionando como retaguarda emergencial, e nunca como força substitutiva das corporações estaduais.",
      "**Portanto**, a regulamentação da PEC deve estipular com clareza que a atuação da PRF em territórios urbanos depende de expressa requisição do governo estadual, subordinando a ação aos planos integrados do SUSP. A eficiência na segurança não nasce da imposição centralizadora, mas do equilíbrio harmônico do federalismo brasileiro.",
    ],
    repertorio: "Artigo 18 da CF/88 (Pacto Federativo); Artigo 144 da CF/88; PEC 18/2025 (PEC da Segurança Pública); Princípio da Subsidiariedade Federativa",
    conectivos: "Ao prever que; De um lado; Desde que; De outro lado; Portanto",
    ajustado: true,
  },
  {
    id: "m41",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "Desafios logísticos e capacitação tática para a transição multimodal da PRF",
    tituloTexto: "A prontidão para além do asfalto",
    paragrafos: [
      "Atribuir formalmente novas competências a uma corporação policial por meio de emendas à Constituição é tarefa rápida no papel legislativo; torná-la realidade fática no terreno operacional, **porém**, é empreitada complexa que desafia o planejamento orçamentário da União. A transição da Polícia Rodoviária Federal de uma força estritamente rodoviária para uma instituição com missões hidroviárias e ferroviárias esbarra em dois gargalos estruturais imediatos: o déficit crônico de efetivo e a necessidade de reformulação de sua doutrina tática de treinamento.",
      "**Em primeiro lugar**, o efetivo atual da PRF já é considerado insuficiente para fiscalizar com densidade os cerca de 75 mil quilômetros de rodovias federais. Impor a esse mesmo contingente a responsabilidade de policiar milhares de quilômetros de hidrovias navegáveis e malhas sobre trilhos gerará sobrecarga e o enfraquecimento das rondas nas BRs, elevando acidentes e infrações no asfalto. **Sem a realização** regular de novos concursos públicos e a expressa expansão do quadro legal de servidores, a ampliação constitucional redundará em mera promessa de papel.",
      "**Além disso**, a doutrina de patrulhamento e sobrevivência policial em ambientes aquáticos e ferroviários é diametralmente oposta à dinâmica rodoviária convencional. A pilotagem tática de lanchas blindadas, o resgate em correntezas, a abordagem com cordas em comboios sobre trilhos e o combate embarcado exigem novos currículos na Universidade Corporativa da PRF (UniPRF), bem como a compra onerosa de armamentos impermeáveis e fardamento técnico. A transição sem a devida especialização colocará a vida dos policiais em risco inaceitável.",
      "**Desse modo**, o Congresso e o Executivo devem vincular à aprovação da emenda constitucional uma dotação orçamentária impositiva, garantindo plano decenal de contratação de novos agentes e aquisição de maquinário aquaviário. A autoridade ostensiva só se faz respeitar com presença física, capacitação de excelência e estrutura digna de trabalho.",
    ],
    repertorio: "Universidade Corporativa da Polícia Rodoviária Federal (UniPRF); Lei de Responsabilidade Fiscal; Dimensionamento da Força de Trabalho Policial; Doutrinas Táticas Especiais",
    conectivos: "porém; Em primeiro lugar; Sem a realização; Além disso; Desse modo",
    ajustado: true,
  },
  {
    id: "m42",
    fonte: "manual",
    grupo: "Segurança pública integrada e a PRF multimodal",
    titulo: "Interoperabilidade interagências: PRF, Polícia Federal, Marinha e Receita Federal nas rotas logísticas",
    tituloTexto: "Harmonia entre as agências da União",
    paragrafos: [
      "A ampliação das competências ostensivas da PRF para atuar em rios, terminais logísticos e ferrovias não se dá em um vácuo institucional; **ao contrário**, toca diretamente nas esferas de atuação de órgãos com tradição centenária nesses ambientes. A convivência harmônica entre a PRF multimodal, a Polícia Federal, a Marinha do Brasil e a Receita Federal é o requisito vital para que a proposta legislativa aumente a segurança sem desencadear disputas de vaidade corporativa ou desperdício de dinheiro público.",
      "**Em primeiro lugar**, a delimitação legal de competências precisa respeitar a natureza funcional de cada órgão desenhada no texto constitucional. A Polícia Federal permanece com as funções de polícia marítima, aeroportuária e de fronteiras e exerce, com exclusividade, a polícia judiciária da União, apurando crimes em inquéritos policiais. A PRF, **por sua vez**, deve exercer o papel de polícia ostensiva e de ronda preventiva imediata nas águas e nos terminais. De igual forma, a Marinha do Brasil mantém o encargo soberano de defesa nacional e salvaguarda da navegação sob a Lei Complementar 97/1999, **ao passo que** a Receita Federal responde pela repressão ao descaminho tributário nas zonas aduaneiras.",
      "**Ademais**, a eficiência no combate às rotas do narcotráfico e contrabando reside na complementariedade tática. A inteligência da Receita e da PF deve municiar a PRF com alvos prioritários para interceptação física no leito dos rios e nas linhas de trem, canalizando os flagrantes resultantes de volta para a delegacia federal especializada. Quando as corporações operam sob forças-tarefas coordenadas nos moldes preconizados pelo SUSP, o crime perde a capacidade de explorar as brechas entre instituições isoladas.",
      "**Portanto**, a legislação complementar que suceder à PEC da Segurança Pública deverá fixar minudentemente os manuais de operações integradas e a governança compartilhada de postos avançados e embarcações. O poder estatal só se torna invencível quando suas instituições atuam como partes coordenadas de um mesmo organismo em prol do bem comum.",
    ],
    repertorio: "Lei Complementar 97/1999 (Atribuições da Marinha); Código de Processo Penal e Artigo 144 (Divisão entre Polícia Judiciária e Ostensiva); Lei do SUSP (Lei 13.675/2018); Zonas Aduaneiras e Receita Federal",
    conectivos: "ao contrário; Em primeiro lugar; por sua vez; ao passo que; Ademais; Portanto",
    ajustado: true,
  },
];

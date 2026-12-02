import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-02",
  resumo: {
    ideia:
      "O Direito Administrativo nasce da necessidade de limitar o Estado. Para entender a matéria, separe Estado, Governo e Administração e veja que os três Poderes exercem funções típicas e atípicas. Depois, estude as fontes, o sistema de controle adotado no Brasil (jurisdição única), os dois regimes jurídicos da Administração e as escolas que tentaram definir a matéria.",
    itens: [
      {
        parte: "1. Origem e conceito",
        termo: "Direito público x direito privado",
        faz: "Direito privado: relações entre particulares, em pé de igualdade (horizontalidade); o exemplo clássico é o direito civil. Direito público: relações entre o Estado e os particulares, ou entre instituições públicas, com desigualdade entre as partes (verticalidade). O Direito Administrativo e o Direito Constitucional são ramos do direito público.",
      },
      {
        termo: "Origem do Direito Administrativo",
        faz: "Surgiu no fim do século XVIII e início do XIX, com o fim do absolutismo, num movimento para limitar o poder do Estado. Apoia-se em duas ideias: 1) legalidade: os governantes também obedecem às leis, sobretudo à Constituição; 2) separação dos Poderes: fazer as leis, administrar e resolver conflitos ficam com Poderes independentes e harmônicos.",
        pista: "Está ligado ao surgimento do Direito Constitucional e do Estado de Direito.",
      },
      {
        termo: "Conceito e quatro elementos",
        faz: "Juntando as definições da doutrina, o Direito Administrativo: 1) é ramo do direito público interno; 2) rege órgãos, agentes e pessoas jurídicas que exercem a função administrativa, além da atividade e dos bens da Administração; 3) disciplina a função administrativa, atividade concreta, direta e imediata, não contenciosa; 4) busca os fins do Estado, isto é, o interesse público.",
      },
      {
        parte: "2. Estado",
        termo: "Estado",
        faz: "Pessoa jurídica formada por povo, território e governo soberano. No Brasil, a República Federativa é formada pela união indissolúvel dos estados, do DF e dos municípios.",
        pista: "Forma de Estado: federado (descentralizado politicamente) ou unitário (centralizado politicamente). O Brasil é federado: há núcleos de poder na União, nos estados, no DF e nos municípios.",
      },
      {
        termo: "Descentralização política",
        faz: "União, estados, DF e municípios têm autonomia própria e não se subordinam entre si. Por isso cada esfera tem a sua própria administração pública: a administração de um município não se subordina à administração federal.",
        pista: "Não confunda: descentralização política criou os entes federados; descentralização administrativa cria entidades da administração indireta (tema de outra aula).",
      },
      {
        parte: "3. Separação de Poderes e funções do Estado",
        termo: "Separação de Poderes",
        faz: "O poder é uno e indivisível. O que se reparte são as funções, de forma flexível, e cada Poder pode exercer função atípica. A CF adotou o modelo clássico tripartite: Legislativo, Executivo e Judiciário, independentes e harmônicos entre si (art. 2º).",
        pista: "Os estados também seguem o modelo de três Poderes; os municípios não têm Poder Judiciário.",
      },
      {
        termo: "Função administrativa",
        faz: "Atuação concreta, direta e de iniciativa própria, sob a lei. É proativa: executa a lei e cuida dos interesses e bens da coletividade de forma imediata.",
        pista: "Não forma coisa julgada em sentido próprio. Existe nos três Poderes: todos administram seus servidores, compras e bens.",
      },
      {
        termo: "Função legislativa",
        faz: "Inova a ordem jurídica com atos primários, gerais e abstratos, como os do art. 59 da Constituição.",
      },
      {
        termo: "Função jurisdicional",
        faz: "Resolve conflitos com definitividade e, em regra, só atua quando provocada. Aplica a lei ao caso concreto e é inerte (passiva).",
        pista: "É função principal do Judiciário e acessória do Legislativo, nos casos excepcionais previstos na CF.",
      },
      {
        termo: "Exemplo das três funções",
        faz: "Uma lei cria um órgão ambiental (função legislativa). O órgão faz concurso, compra por licitação e multa uma empresa poluidora (função administrativa). A empresa vai à Justiça contra a multa e o juiz decide o caso (função jurisdicional).",
      },
      {
        termo: "Funções típicas e atípicas de cada Poder",
        faz: "Executivo: típica administrativa; atípica legislativa (exemplo: medida provisória). Legislativo: típicas legislativa e fiscalizadora (esta com o auxílio do Tribunal de Contas); atípicas administrativa e julgadora (exemplo: o Senado julga o Presidente por crime de responsabilidade, CF, art. 52, I). Judiciário: típica julgadora; atípicas legislativa (regimentos internos) e administrativa.",
        pista: "A separação não é rígida: cada Poder exerce, em menor grau, funções dos outros.",
      },
      {
        termo: "O Executivo julga?",
        faz: "Para a maioria, o Executivo não tem função jurisdicional em sentido próprio, porque suas decisões não fazem coisa julgada. Conselhos administrativos de recursos fiscais, por exemplo, produzem a chamada coisa julgada administrativa: a decisão é definitiva só dentro da Administração, e o particular ainda pode ir ao Judiciário.",
      },
      {
        parte: "4. Governo",
        termo: "Governo em sentido estrito",
        faz: "É a direção geral e suprema do Estado: o conjunto de funções políticas e de órgãos de governo. Define planos, políticas públicas e diretrizes; dá o comando político, toma a iniciativa, fixa objetivos e mantém a ordem jurídica. Pratica atos de soberania ou de autonomia política.",
        pista: "No Brasil, a função política é repartida entre Executivo e Legislativo, com predomínio do Executivo.",
      },
      {
        termo: "Atos políticos (de governo)",
        faz: "Exemplos: veto a projeto de lei, declaração de guerra e celebração de paz, intervenção federal, fixação de metas e prioridades. Em regra, o Judiciário não interfere no seu conteúdo político.",
      },
      {
        termo: "Sistema de governo",
        faz: "Presidencialismo: independência entre os Poderes; o Presidente é eleito, não depende do Legislativo para governar e acumula a chefia de Estado e a chefia de governo. Parlamentarismo: colaboração entre os Poderes; a chefia de Estado (monarca ou presidente) fica separada da chefia de governo (primeiro-ministro); há dependência mútua: o governo precisa da confiança do Parlamento, e o Parlamento pode ser dissolvido.",
      },
      {
        termo: "Forma de governo",
        faz: "República: governante eleito, mandato temporário, representa o povo e responde pelos seus atos. Monarquia: governante hereditário, vitalício, representa a família real e não responde pelos seus atos.",
      },
      {
        termo: "Sentidos de governo",
        faz: "Formal: conjunto de Poderes e órgãos constitucionais. Material: conjunto das funções estatais básicas. Operacional: condução política dos negócios públicos.",
      },
      {
        parte: "5. Administração Pública: sentidos",
        termo: "Governo x Administração Pública",
        faz: "O governo decide; a Administração executa as políticas públicas. Exemplo: num programa federal de transferência de renda, definir quem recebe e quanto (por leis e decretos do Presidente e do Congresso) é decisão política; cadastrar as famílias e entregar os cartões (por um ministério e por um banco público) é execução administrativa.",
        pista: "A Administração não pratica atos de governo, só atos de execução (atos administrativos). O Direito Administrativo estuda a Administração; o governo é estudado sobretudo pelo Direito Constitucional.",
      },
      {
        termo: "Sentido amplo x sentido estrito",
        faz: "Amplo: abrange os órgãos de governo (função política) e os órgãos administrativos (função administrativa). Estrito: só os órgãos e a função administrativa, sem a função política.",
        pista: "Em prova, “administração pública” sem adjetivo costuma ter o sentido estrito.",
      },
      {
        termo: "Sentido subjetivo x sentido objetivo",
        faz: "Subjetivo (formal ou orgânico): o conjunto de entidades, órgãos e agentes que o ordenamento aponta como Administração; responde a “quem”. Objetivo (material ou funcional): a natureza da atividade, a própria função administrativa; responde a “o que”.",
        pista: "O Brasil adota o critério subjetivo (formal): é Administração quem a lei define como tal, não importa a atividade que exerça. Uma estatal que explora atividade econômica é Administração em sentido subjetivo.",
      },
      {
        termo: "Introversa x extroversa",
        faz: "Introversa: relações internas, entre órgãos e entidades da Administração direta e indireta; é instrumental e cabe a todos os entes e agentes do Estado. Extroversa: relações externas, entre o Poder Público e os administrados; é finalística, cabe a cada ente político conforme a partilha da CF e é marcada pela supremacia e pela indisponibilidade do interesse público.",
        pista: "Exemplo de relação extroversa: o exercício do poder de polícia sobre o particular.",
      },
      {
        termo: "Sentido operacional e sentido global",
        faz: "Operacional: o desempenho contínuo e sistemático, legal e técnico, dos serviços próprios do Estado ou por ele assumidos em benefício da coletividade; é o próprio ato de prestar o serviço. Global: todo o aparelhamento do Estado preparado para realizar serviços e satisfazer as necessidades coletivas.",
      },
      {
        parte: "6. Atividades típicas da Administração (sentido objetivo)",
        termo: "Serviço público",
        faz: "Atividade prestada pelo Estado, diretamente ou por delegação (concessão e permissão), para satisfazer necessidades da coletividade. Exemplos da CF, art. 21: serviço postal e correio aéreo nacional (X); telecomunicações (XI); transporte ferroviário, rodoviário e aéreo e energia elétrica (XII).",
      },
      {
        termo: "Polícia administrativa",
        faz: "Restringe ou condiciona o exercício de direitos individuais em favor do bem coletivo. Instrumentos: ordens, notificações, licenças, autorizações, fiscalização e sanções.",
      },
      {
        termo: "Fomento",
        faz: "Incentivo à iniciativa privada de utilidade pública. Exemplos: financiamento em condições especiais, subvenções (subsídios) e benefícios fiscais.",
      },
      {
        termo: "Intervenção",
        faz: "Indireta: o Estado regula e fiscaliza a atividade econômica privada (exemplo: reduzir o IPI de respiradores hospitalares). Direta: o Estado atua na economia por meio de empresas estatais (exemplo: atuar no setor de petróleo e gás por uma estatal, sob a fiscalização de uma agência reguladora).",
        pista: "Também é intervenção a feita na propriedade privada: tombamento, requisição, desapropriação e servidão.",
      },
      {
        termo: "Regulação",
        faz: "Parte da doutrina a trata como atividade à parte: reúne numa só entidade o poder normativo e as atividades de polícia, fomento e intervenção. Exemplo: as agências reguladoras.",
      },
      {
        parte: "7. Fontes do Direito Administrativo",
        termo: "As quatro fontes",
        faz: "Lei, jurisprudência, doutrina e costume. A classificação mais cobrada divide em fonte primária (lei) e fontes secundárias (jurisprudência, doutrina e costume).",
      },
      {
        termo: "Lei: fonte primária",
        faz: "Pela legalidade (CF, art. 5º, II), a lei é fonte primária, principal ou direta. “Lei” aqui tem sentido amplo: a Constituição (exemplo: concurso público obrigatório, art. 37, II), os atos normativos primários (leis ordinárias e complementares, leis delegadas, medidas provisórias) e os atos normativos infralegais.",
        pista: "Exemplos de leis em sentido estrito: Lei 8.112/1990 (servidores civis da União) e Lei 9.784/1999 (processo administrativo federal).",
      },
      {
        termo: "Atos normativos da própria Administração",
        faz: "Chamados por parte da doutrina de atos de caráter regulamentar: decretos do Chefe do Executivo sobre atividade administrativa, resoluções, portarias, instruções normativas e ordens de serviço. Também entram os pareceres vinculantes (como o da AGU aprovado pelo Presidente, LC 73/1993, art. 40, § 1º) e as súmulas de observância obrigatória pela Administração.",
        pista: "Legislativo e Judiciário também editam esses atos no exercício da função administrativa, com efeitos internos (exemplo: resolução do CNJ que regula o teletrabalho dos servidores do Judiciário).",
      },
      {
        termo: "Corrente restritiva",
        faz: "Para uma corrente mais restritiva, só a Constituição e as leis em sentido estrito são fontes primárias; decretos, regulamentos, regimentos e demais atos normativos seriam fontes secundárias. Há questão de prova baseada nessa visão.",
      },
      {
        termo: "Sem código único",
        faz: "O Direito Administrativo brasileiro não é codificado: está espalhado em muitas leis.",
        pista: "Diferente do Direito Civil, reunido em grande parte no Código Civil. Não existe “código de direito administrativo”.",
      },
      {
        termo: "Jurisprudência",
        faz: "São as decisões judiciais reiteradas no mesmo sentido. Em regra, a decisão de um caso não obriga o gestor a decidir igual em outros casos; por isso, a jurisprudência é, em regra, fonte secundária e indireta.",
        pista: "Exceção: a jurisprudência vinculante tende a ser vista como fonte primária, embora sem consenso. Exemplos: súmula vinculante do STF (CF, art. 103-A: aprovada por 2/3 dos membros, de ofício ou por provocação, após reiteradas decisões, vincula o Judiciário e a administração direta e indireta de todas as esferas); decisão de mérito em ADI e ADC (art. 102, § 2º); decisões com efeito erga omnes, como em ação civil pública, ação popular e mandado de segurança coletivo.",
      },
      {
        termo: "Jurisprudência administrativa",
        faz: "Decisões dos Tribunais de Contas e dos conselhos administrativos de contribuintes (recursos fiscais) também orientam a atuação administrativa.",
      },
      {
        termo: "Doutrina",
        faz: "Ensinamentos e teses dos juristas. Não vincula e não integra o direito aplicável, mas orienta: fundamenta decisões administrativas e judiciais, inspira a jurisprudência e serve de base para novas leis. É fonte secundária ou indireta.",
      },
      {
        termo: "Costume",
        faz: "Costume social: prática reiterada, não escrita, tida como obrigatória por um grupo; em geral não é aceito como fonte. Praxe administrativa (costume administrativo): conduta habitual de servidores, tida por eles como obrigatória; na falta de lei, é fonte secundária, não escrita e inorganizada, e supre deficiências da legislação.",
        pista: "Requisitos da praxe: 1) prática reiterada (elemento objetivo); 2) consciência de obrigatoriedade (elemento subjetivo); 3) não contrariar a lei. Não se admite costume contra a lei (contra legem). Para parte da doutrina, o costume não é fonte autônoma, só inspira o legislador.",
      },
      {
        termo: "Outras classificações das fontes",
        faz: "Quanto à forma: organizadas (normas jurídicas, doutrina e jurisprudência) x inorganizadas (praxe administrativa e costume). Formais x materiais: formais são as que passam a ser direito aplicável (CF, leis, regulamentos, atos normativos e jurisprudência obrigatória); materiais são os fatores que dão origem às formais (doutrina, princípios gerais do direito e a jurisprudência em regra).",
      },
      {
        termo: "Princípios gerais e tratados",
        faz: "Princípios gerais do direito (como a segurança jurídica): há quem os veja como fonte secundária, pela força na interpretação e na integração; a posição mais cobrada em prova, porém, é a de que não são fonte do Direito Administrativo. Tratados internacionais: parte da doutrina os inclui como fonte relevante.",
        pista: "Exemplo de tratado: a Convenção das Nações Unidas contra a Corrupção (2003), promulgada no Brasil pelo Decreto 5.687/2006. Em prova, as principais fontes continuam sendo lei, jurisprudência, doutrina e costume.",
      },
      {
        parte: "8. Sistemas administrativos (controle dos atos)",
        termo: "Sistema inglês x sistema francês",
        faz: "Sistema administrativo é o método que o Estado adota para controlar os atos administrativos. Inglês (jurisdição única ou unicidade de jurisdição): todos os conflitos, inclusive os administrativos, podem ir ao Judiciário, o único que decide em definitivo, com coisa julgada. Francês (dualidade de jurisdição ou contencioso administrativo): o Judiciário não aprecia atos da Administração; há uma jurisdição administrativa para os litígios administrativos e a jurisdição comum para os demais.",
        pista: "Jurisdição única não proíbe solucionar conflitos na via administrativa: a marca do sistema é que a decisão administrativa sempre pode ser revista pelo Judiciário.",
      },
      {
        termo: "Brasil: jurisdição única",
        faz: "O Brasil adota o sistema inglês, por causa da inafastabilidade da jurisdição: a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito (CF, art. 5º, XXXV). Em regra, o particular escolhe entre a via administrativa e a judicial, e pode ir ao Judiciário antes, durante ou depois do processo administrativo.",
        pista: "Exemplos: o órgão previdenciário nega uma aposentadoria; o segurado pode recorrer no próprio órgão e também ir à Justiça. Uma empresa é autuada pelo fisco; pode impugnar na via administrativa e/ou na judicial. Em regra, nem a lei pode impor “instância administrativa de curso forçado”.",
      },
      {
        termo: "Exceções: via administrativa antes da judicial",
        faz: "1) Justiça desportiva: o Judiciário só admite ações sobre disciplina e competições desportivas depois de esgotadas as instâncias da justiça desportiva (CF, art. 217, § 1º); exemplo: um clube que contesta o título dado a outro passa antes pelos tribunais desportivos, que não são do Judiciário (têm natureza administrativa). 2) Habeas data: exige prova da recusa da informação ou da omissão em atender o pedido; sem pretensão resistida, falta interesse de agir. 3) Benefício previdenciário: exige prévio requerimento ao órgão previdenciário, mas não o esgotamento da via administrativa (STF, RE 631.240). 4) Ato ou omissão da Administração contra súmula vinculante: a reclamação ao STF só cabe depois de esgotadas as vias administrativas (Lei 11.417/2006, art. 7º, § 1º).",
        pista: "Resumo: justiça desportiva e súmula vinculante = ESGOTAR a via administrativa; habeas data = prévio INDEFERIMENTO (ou omissão); benefício previdenciário = prévio REQUERIMENTO. No benefício, a omissão também abre a via judicial se o prazo legal de análise for excedido. Há quem aponte ainda o mandado de segurança: não cabe contra ato do qual caiba recurso administrativo com efeito suspensivo, independente de caução (Lei 12.016/2009, art. 5º, I).",
      },
      {
        termo: "Limite da inafastabilidade",
        faz: "A inafastabilidade não autoriza o Judiciário a assumir funções próprias do Executivo. Em respeito à separação de Poderes, ele não pode, por exemplo, mandar contratar servidores em caráter precário nem abrir concurso público para cargos sem vagas a preencher.",
      },
      {
        parte: "9. Regimes jurídicos da Administração",
        termo: "Regime jurídico",
        faz: "O regime da Administração é gênero, público ou privado. O regime jurídico-administrativo é o de direito público, com prerrogativas e sujeições.",
        pista: "“Regime jurídico” é o conjunto de regras e princípios aplicáveis a uma relação jurídica (exemplo: a Lei 8.112/1990 é o regime jurídico dos servidores civis da União). Espécies: 1) regime jurídico-administrativo (direito público); 2) regime essencialmente de direito privado.",
      },
      {
        termo: "Regime de direito privado",
        faz: "A Administração atua principalmente por normas privadas. Exemplos: o cheque emitido por um órgão para pagar um prestador (segue o direito empresarial) e o seguro contratado pelo Poder Público. Mesmo assim, o regime nunca é exclusivamente privado: sempre incidem algumas regras de direito público.",
        pista: "Exemplo: o empregado público celetista tem a relação regida pelo Direito do Trabalho, mas precisa passar em concurso. A Administração mantém ainda prerrogativas como a impenhorabilidade dos bens e prazos maiores em juízo.",
      },
      {
        termo: "Regime jurídico-administrativo",
        faz: "A Administração atua principalmente por normas de direito público, com condições especiais (exemplo: fazer licitação). É marcado por dois princípios que não existem entre particulares: supremacia do interesse público, que dá prerrogativas (poderes) e coloca a Administração acima do particular (verticalidade); e indisponibilidade do interesse público, que impõe limites (sujeições).",
        pista: "A supremacia é meio para cumprir os deveres do Estado (educação, saúde, segurança) e fundamenta a desapropriação, as penalidades administrativas, a requisição, as cláusulas exorbitantes dos contratos e o poder de polícia.",
      },
      {
        termo: "Supremacia não é absoluta",
        faz: "Havendo conflito, o interesse público prevalece sobre o particular, mas sempre respeitando os direitos e garantias fundamentais, nos termos e limites da lei e do direito, com devido processo legal.",
      },
      {
        termo: "Indisponibilidade na prática",
        faz: "Dispor é dar a destinação que se quiser (como o dono que doa o carro). Os interesses públicos são inapropriáveis: cabe à lei defini-los, e órgãos e agentes só os perseguem de forma instrumental. O interesse público não se confunde com o interesse da autoridade.",
        pista: "Exemplos: a autoridade não pode renunciar à competência dada por lei, não pode deixar de punir ilícito administrativo constatado e não pode fazer liberalidade com dinheiro público. A Lei 9.784/1999 veda a renúncia total ou parcial de poderes ou competências, salvo autorização em lei (art. 2º, parágrafo único, II).",
      },
      {
        termo: "Quem escolhe o regime",
        faz: "A escolha entre regime público e privado é feita pela CF ou pela lei. O agente público não tem discricionariedade para optar por um ou outro, nem mesmo por ato administrativo normativo.",
      },
      {
        parte: "10. Objeto e critérios de definição",
        termo: "Objeto do Direito Administrativo",
        faz: "Mesmo sendo ramo do direito público, também estuda a atuação administrativa regida pelo direito privado (exemplo: o vínculo celetista entre a estatal e seu empregado). Abrange: 1) relações internas entre órgãos e entidades; 2) relações entre eles e seus agentes, estatutários ou celetistas; 3) relações com os administrados, regidas pelo direito público ou privado; 4) atividades típicas de administração sob regime jurídico-administrativo.",
        pista: "Entram no objeto: órgãos e entidades públicas, entidades paraestatais, atos, processos e contratos administrativos, controle da Administração, responsabilidade civil do Estado, poder de polícia etc.",
      },
      {
        termo: "Escolas francesas: poder público e serviço público",
        faz: "Escola do poder público (puissance publique, ou potestade pública): separa atos de império (autoridade sobre o particular), que seriam objeto do Direito Administrativo, de atos de gestão (em igualdade com o particular), regidos pelo direito privado. Escola do serviço público: o Direito Administrativo cuida da instituição, organização, funcionamento e prestação dos serviços públicos; toda a atividade estatal se resumiria a prestar serviços públicos.",
        pista: "A escola do serviço público surgiu no fim do século XIX e início do XX, inspirada na jurisprudência do Conselho de Estado francês, e partia da ideia de necessidade: a gestão pública como resposta às necessidades da vida coletiva.",
      },
      {
        termo: "Critério do Poder Executivo",
        faz: "De origem italiana: o Direito Administrativo seria só as normas e atividades do Poder Executivo, inclusive da administração indireta. É visão simplista e não prevalece: Legislativo e Judiciário também administram, e o Executivo também exerce função política.",
      },
      {
        termo: "Critério das relações jurídicas",
        faz: "O Direito Administrativo seria o conjunto de normas que regem as relações entre a Administração e os particulares. Críticas: 1) deixa de fora a organização interna, a atividade e os bens da Administração; 2) confunde-se com outros ramos que também tratam de relações com particulares, como o tributário, o eleitoral e o processual.",
      },
      {
        termo: "Critério teleológico x critério negativo",
        faz: "Teleológico (finalidade): conjunto de princípios que regulam a atividade do Estado para cumprir seus fins; a função administrativa seria a atividade concreta do Estado para fins de utilidade pública. Negativo ou residual (evolução do anterior): tira-se da atividade estatal a função legislativa e a jurisdicional (ou só esta); o que sobra é Direito Administrativo.",
      },
      {
        termo: "Outros critérios",
        faz: "Hierarquia orgânica: o Direito Administrativo rege os órgãos inferiores do Estado, e o Constitucional, os superiores. Da Administração Pública: conjunto de princípios que regem a Administração Pública; é o adotado por grande parte da doutrina brasileira. Legalista ou exegética (francesa, influenciada pelos tribunais administrativos): o Direito Administrativo seria o conjunto das leis administrativas vigentes (direito positivo). Atividade jurídica x social: une o aspecto objetivo (atividade jurídica não contenciosa) e o subjetivo (órgãos que regula).",
      },
    ],
    cuidado:
      "Função atípica não é desvio: é exercício previsto na Constituição, como o Senado julgando o Presidente por crime de responsabilidade. Outras pegadinhas: o Brasil adota jurisdição única (sistema inglês), mas exige a via administrativa antes em 4 casos; “coisa julgada administrativa” não impede a ida ao Judiciário; o Brasil adota o critério subjetivo (formal) de Administração Pública; o agente não escolhe o regime jurídico, quem escolhe é a CF ou a lei.",
  },
  questoes: [
    {
      topico: "Funções atípicas",
      subassunto: "Identificação da função",
      dificuldade: 5,
      raciocinio: "Olhe a natureza da atividade, não o Poder que a pratica.",
      enunciado:
        "Na mesma semana, o Senado Federal julgou o Presidente da República por crime de responsabilidade e reorganizou os serviços administrativos da Casa, enquanto o Presidente editou uma medida provisória. As funções exercidas são, respectivamente,",
      alternativas: [
        "administrativa atípica, legislativa típica e administrativa típica",
        "jurisdicional atípica, administrativa atípica e legislativa atípica",
        "legislativa típica nas duas primeiras e administrativa atípica na terceira, por se tratar de ato do chefe do Executivo",
        "jurisdicional típica, administrativa típica e legislativa típica",
        "política nas três, pois os atos foram praticados por agentes eleitos, sem natureza jurídica definida",
      ],
      correta: 1,
      explicacao:
        "Julgar crime de responsabilidade (CF, art. 52, I) é função jurisdicional atípica do Senado. Organizar seus serviços é administrativa atípica. Editar medida provisória é legislativa atípica do Executivo.",
      explicacaoErradas:
        "“Administrativa atípica, legislativa típica” erra as duas primeiras naturezas. “Legislativa típica nas duas primeiras” ignora que julgar e organizar serviços não são legislar. “Jurisdicional típica” caberia ao Judiciário. “Política nas três” foge da classificação pedida.",
      pegadinha: "Típico ou atípico depende de quem exerce; a natureza depende do que é feito.",
      conhecimento:
        "O Judiciário exerce função legislativa atípica quando elabora seu regimento interno.",
    },
    {
      topico: "Separação de Poderes",
      subassunto: "Poder uno e funções",
      dificuldade: 4,
      raciocinio: "O que se divide é a função, não o poder.",
      enunciado:
        "Sobre a separação de Poderes no Brasil, em leitura compatível com o Direito Administrativo, é correto afirmar que",
      alternativas: [
        "cada Poder exerce só a sua função típica, e qualquer função atípica depende de autorização judicial",
        "o poder estatal é dividido em três partes com soberanias próprias, sem nenhum vínculo entre elas",
        "o poder é uno e o que se reparte são funções, de forma flexível",
        "o Executivo prevalece sobre os demais",
        "a função administrativa pertence apenas ao Executivo, e nos demais Poderes não há ato administrativo",
      ],
      correta: 2,
      explicacao:
        "O poder do Estado é uno e indivisível. A Constituição distribui funções entre órgãos independentes e harmônicos, com interpenetração controlada.",
      explicacaoErradas:
        "“Depende de autorização judicial” inventa requisito: a atipicidade vem da Constituição. “Soberanias próprias” rompe a unidade do Estado. “O Executivo prevalece” contraria o art. 2º da Constituição. “Apenas ao Executivo” ignora os atos administrativos dos demais Poderes, como a nomeação de um servidor pelo tribunal.",
      pegadinha: "Separação rígida não é o modelo brasileiro.",
      conhecimento:
        "Os freios e contrapesos são a face prática dessa harmonia: veto, controle de constitucionalidade e aprovação de autoridades pelo Senado, por exemplo.",
    },
    {
      topico: "Federação",
      subassunto: "Descentralização política",
      dificuldade: 4,
      raciocinio: "Na federação, a repartição é de competências, não de hierarquia.",
      enunciado:
        "Lei federal, sem base em competência constitucional da União, ordena que determinado município reorganize a estrutura interna de suas secretarias, sob pena de sanção imposta por ministro. Essa ordem é",
      alternativas: [
        "válida, porque o município é uma descentralização administrativa da União",
        "válida, porque a União exerce sobre os municípios a mesma tutela que exerce sobre as suas autarquias",
        "válida apenas se o estado-membro concordar",
        "inválida, porque os entes têm autonomia política e não se subordinam",
        "inválida apenas pela falta de um decreto presidencial que regulamente a lei federal",
      ],
      correta: 3,
      explicacao:
        "União, estados, DF e municípios são autônomos, com competências próprias fixadas na Constituição. Isso é descentralização política, que não gera hierarquia nem tutela administrativa.",
      explicacaoErradas:
        "“Descentralização administrativa” e “mesma tutela” confundem ente federativo com entidade da indireta. “Se o estado-membro concordar” não resolve a falta de competência. “Falta de um decreto” aponta um defeito secundário: o vício é de competência, e não de regulamentação.",
      pegadinha: "Município não é autarquia da União.",
      conhecimento:
        "Os municípios têm Executivo e Legislativo próprios, mas não têm Poder Judiciário.",
    },
    {
      topico: "Função administrativa",
      subassunto: "Comparação entre funções",
      dificuldade: 5,
      raciocinio: "Separe três traços: inovar a ordem, agir de ofício e decidir com definitividade.",
      enunciado:
        "Um órgão, por iniciativa própria, interdita um estabelecimento em caso concreto, aplicando lei já existente. A decisão pode ser revista pelo Judiciário. Esses traços apontam para a função",
      alternativas: [
        "jurisdicional, porque há decisão sobre caso concreto e aplicação de lei a uma pessoa determinada",
        "legislativa, porque a decisão cria obrigação nova para o particular atingido por ela",
        "administrativa, concreta e de atuação direta",
        "política",
        "jurisdicional atípica, porque o órgão decide conflito sem que as partes tenham sido ouvidas previamente",
      ],
      correta: 2,
      explicacao:
        "A função administrativa aplica a lei de ofício a casos concretos, sem definitividade própria. A jurisdicional depende de provocação e decide com força de coisa julgada; a legislativa inova com atos gerais e abstratos.",
      explicacaoErradas:
        "“Jurisdicional” não combina com atuar por iniciativa própria nem com a decisão sujeita a revisão judicial. “Cria obrigação nova” confunde aplicar a lei com inovar a ordem jurídica. “Política” trata das grandes decisões de governo. “Jurisdicional atípica” tem o mesmo defeito da primeira, e a falta de oitiva prévia não muda a natureza do ato.",
      pegadinha: "Caso concreto, sozinho, não torna a função jurisdicional.",
      conhecimento:
        "Pelo art. 5º, XXXV, da Constituição, a lei não exclui do Judiciário lesão ou ameaça a direito, e daí vem o sistema de jurisdição una.",
    },
    {
      topico: "Regime jurídico",
      subassunto: "Regime da Administração e regime administrativo",
      dificuldade: 5,
      raciocinio: "Um é gênero, o outro é espécie.",
      enunciado:
        "Uma entidade pública aluga um imóvel como locatária, em contrato regido predominantemente pelo direito privado, e também aplica multa a um particular. Na distinção feita por Maria Sylvia Di Pietro,",
      alternativas: [
        "os dois atos estão sob o regime jurídico da Administração, e só a multa, sob o regime jurídico-administrativo",
        "os dois atos estão sob o regime jurídico-administrativo, porque toda atuação estatal se submete só ao direito público",
        "nenhum dos atos segue o regime jurídico-administrativo, porque ele se aplica apenas aos contratos com cláusula especial",
        "só a locação segue regime jurídico-administrativo, por envolver dinheiro público",
        "as expressões são sinônimas e a distinção é apenas de nomenclatura, sem nenhum efeito prático para a entidade",
      ],
      correta: 0,
      explicacao:
        "“Regime jurídico da Administração” é gênero: abrange regras de direito público e de direito privado. “Regime jurídico-administrativo” designa só o conjunto de direito público, com prerrogativas e sujeições.",
      explicacaoErradas:
        "“Toda atuação estatal” desconsidera o direito privado aplicável. “Apenas aos contratos” limita o regime e esquece a multa. “Só a locação” inverte os casos: o dinheiro público não define o regime. “Sinônimas” nega a distinção da autora.",
      pegadinha: "Atuação regida pelo direito privado nunca é puramente privada: a Administração segue sujeita a controles e a regras públicas.",
      conhecimento:
        "Mesmo em contratos privados, a Administração observa regras de competência, finalidade e forma.",
    },
    {
      topico: "Fontes e formação",
      subassunto: "Sem código e origem francesa",
      dificuldade: 4,
      raciocinio: "No Brasil há leis esparsas, e a origem da disciplina é o Estado de Direito.",
      enunciado:
        "Sobre a formação e as características do Direito Administrativo, assinale a afirmação correta.",
      alternativas: [
        "No Brasil, ele está reunido em um único código federal, aplicável a todos os entes da Federação",
        "Sua origem é anterior ao Estado de Direito, nas regras com que os monarcas absolutos limitavam a si mesmos",
        "No Brasil, ele não é codificado e tem normas em leis esparsas",
        "Só a União legisla sobre a matéria, e os municípios apenas executam",
        "Ele surgiu como ramo do direito privado e só no Brasil passou a ser estudado como ramo do direito público",
      ],
      correta: 2,
      explicacao:
        "Não existe código administrativo brasileiro. A matéria está em muitas leis, como as Leis 8.112, 9.784 e 14.133. Além disso, cada ente legisla sobre sua própria organização e seus servidores.",
      explicacaoErradas:
        "“Único código federal” descreve algo que não existe. “Anterior ao Estado de Direito” contraria a ideia central: a disciplina nasce com a submissão do Estado à lei. “Só a União legisla” ignora a autonomia dos entes. “Ramo do direito privado” também está errado: é ramo do direito público.",
      pegadinha: "Competência privativa da União para normas gerais de licitação não significa competência para toda a matéria administrativa.",
      conhecimento:
        "Na França, a criação do Conselho de Estado e o Caso Blanco, de 1873, são marcos da autonomia da disciplina.",
    },
  ],
};

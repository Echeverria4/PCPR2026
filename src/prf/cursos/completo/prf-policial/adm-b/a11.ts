import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-11",
  resumo: {
    ideia:
      "O Estado responde pelos danos que seus agentes causam, em regra sem discutir culpa. As dúvidas aparecem nas pontas: obra lícita, lei, decisão de juiz, cartório, multidão e prazo para cobrar. Nesta aula entram a evolução das teorias, quem responde pelo art. 37, § 6º, os casos julgados pelos tribunais, a omissão (genérica e específica), as excludentes e atenuantes, a reparação do dano, a ação da vítima, o regresso contra o agente, os prazos e a responsabilidade por atos legislativos e judiciais.",
    itens: [
      {
        parte: "1. Conceito e evolução das teorias",
        termo: "Conceito",
        faz: "Responsabilidade civil do Estado é a obrigação de reparar os danos causados a terceiros por agentes públicos no exercício das funções. Também se chama responsabilidade extracontratual ou aquiliana. A conduta do agente é atribuída (imputada) à pessoa jurídica a que ele está ligado. Há três pessoas envolvidas: o Estado, a vítima e o agente. Base geral: quem causa dano a outra pessoa por ato ilícito fica obrigado a repará-lo (CC, art. 927).",
        pista: "As responsabilidades civil, penal e administrativa são independentes e podem se somar pelo mesmo fato. O dano indenizável pode ser material (patrimonial), moral ou estético. O foco aqui é a função administrativa; atos legislativos e judiciais têm regras próprias (blocos 9 e 10).",
      },
      {
        termo: "Contratual x extracontratual",
        faz: "O art. 37, § 6º, trata do dano fora de contrato. Dano ligado a um contrato segue as regras do próprio contrato.",
        pista: "A responsabilidade contratual do Estado segue a lei de contratos e as cláusulas do ajuste. Toda esta aula trata da extracontratual.",
      },
      {
        termo: "Evolução",
        faz: "Irresponsabilidade, teorias civilistas (atos de gestão, com culpa), culpa administrativa, risco administrativo (regra atual) e risco integral (exceções).",
        pista: "Do “o rei não erra” até a responsabilidade sem culpa.",
      },
      {
        termo: "Irresponsabilidade e culpa civil",
        faz: "1) Irresponsabilidade: própria das monarquias absolutistas; o Estado não respondia por nada (“o rei não erra”). 2) Culpa civil (ou culpa comum), a partir de meados do século XIX: o Estado passou a responder como um particular, e a vítima tinha de provar o dano, a culpa do agente e o nexo. Distinguia atos de império (praticados com supremacia, sem responsabilidade) e atos de gestão (praticados como um particular, com responsabilidade).",
        pista: "No Brasil, a culpa civil foi adotada antes da Constituição de 1946 e inspirou o Código Civil de 1916.",
      },
      {
        termo: "Culpa administrativa (culpa do serviço)",
        faz: "Fase de transição para o direito público. Também se chama culpa anônima, culpa do serviço ou falta do serviço. A vítima prova o dano, a falta do serviço e o nexo, SEM precisar identificar o agente culpado. A falta do serviço aparece de três formas: o serviço não existiu, funcionou mal ou atrasou.",
        pista: "Pegadinha: dizer que a culpa administrativa “depende da culpa do agente” está errado; basta a falha do serviço. Hoje é a regra para os casos de omissão do Estado (bloco 5).",
      },
      {
        termo: "Risco administrativo",
        faz: "Responsabilidade objetiva: a vítima prova só o dano, a atuação estatal e o nexo; não precisa provar culpa de ninguém. Admite excludentes (caso fortuito, força maior, culpa exclusiva da vítima, culpa de terceiro) e atenuante (culpa concorrente da vítima). É a regra atual para a conduta comissiva (ação) do Estado.",
      },
      {
        termo: "Risco integral",
        faz: "Responsabilidade objetiva SEM excludentes: o Estado responde mesmo havendo caso fortuito, força maior ou culpa da vítima. Só vale em casos excepcionais: 1) dano nuclear (CF, art. 21, XXIII, d: a responsabilidade independe de culpa); 2) dano ambiental (Lei 6.938/1981, art. 14, § 1º); 3) danos a bens e pessoas causados por atentados terroristas, atos de guerra ou eventos correlatos contra aeronaves de matrícula brasileira operadas por empresas brasileiras de transporte aéreo público, exceto as de táxi aéreo (Lei 10.744/2003).",
        pista: "No risco integral não há excludentes nem atenuantes; nas demais teorias há.",
      },
      {
        termo: "Risco social",
        faz: "Teoria mais recente: socializa os riscos, com foco na vítima; o Estado assume o dano mesmo sem ter dado causa a ele. O STF a aplicou ao julgar constitucional a regra da lei geral da Copa do Mundo de 2014 em que a União assumiu a responsabilidade civil perante a entidade organizadora por danos de incidentes ou acidentes de segurança ligados aos eventos (Lei 12.663/2012, art. 23; ADI 4976).",
      },
      {
        parte: "2. Art. 37, § 6º e quem responde",
        termo: "Regra da Constituição (art. 37, § 6º)",
        faz: "“As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.” Por ação (conduta comissiva): responsabilidade objetiva, pelo risco administrativo. Por omissão: em regra, subjetiva, pela culpa administrativa. Na ação, a vítima prova dano, conduta estatal e nexo. Exemplo: viatura em perseguição bate num carro particular; o Estado indeniza sem que o dono do carro prove culpa do motorista.",
        pista: "Pelo STF, os elementos da responsabilidade objetiva são: o dano sofrido por outra pessoa (alteridade do dano), o nexo entre o dano e a ação ou omissão do agente, a atuação oficial (o agente agindo nessa condição) e a falta de causa excludente. Não importa se o ato foi lícito ou ilícito.",
      },
      {
        termo: "Quem responde de forma objetiva",
        faz: "1) Pessoas jurídicas de direito público: administração direta, autarquias e fundações de direito público (CC, art. 43). 2) Pessoas jurídicas de direito privado prestadoras de serviço público: fundações públicas de direito privado, empresas públicas e sociedades de economia mista que prestam serviço público, concessionárias, permissionárias e autorizatárias. A empresa estatal que explora atividade econômica fica fora do art. 37, § 6º: responde pelas regras do direito privado, de forma subjetiva.",
        pista: "Pegadinha: dizer que a regra não abrange permissionárias está errado; toda prestadora de serviço público entra.",
      },
      {
        termo: "Concessionária e poder concedente",
        faz: "A concessionária ou permissionária responde de forma primária e objetiva. O poder concedente responde só de forma subsidiária: paga se a prestadora não tiver como pagar (insolvência). Exemplo: ônibus de concessionária de transporte municipal atropela um pedestre; se a empresa quebrar, o município paga.",
      },
      {
        parte: "3. Ato lícito, “nessa qualidade”, vítimas e agente",
        termo: "Ato lícito",
        faz: "Também gera dever de indenizar quando o dano é anormal e atinge pessoa específica.",
        pista: "Prejuízo comum a todos não se indeniza. O Estado só se livra provando uma excludente ou que não existiram o fato, o dano ou o nexo.",
      },
      {
        termo: "Excludente de ilicitude do agente",
        faz: "Pelo STJ, o Estado responde mesmo quando o agente age amparado por excludente de ilicitude penal (CP, art. 23: estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito). Exemplo: na troca de tiros de uma perseguição, o policial fere um pedestre; o policial não comete crime, mas o Estado indeniza o pedestre.",
      },
      {
        termo: "Agente “nessa qualidade”",
        faz: "O Estado responde quando o agente age no exercício da função ou a pretexto de exercê-la. Dano causado na vida privada (de folga, no carro particular, nas férias, sem relação com o cargo) não gera responsabilidade do Estado. Pela interpretação ampliativa, o Estado responde se o agente, mesmo fora das funções, age valendo-se da condição de agente (exemplo: policial de folga, fardado, que atua como policial), por falha na escolha ou na vigilância do agente.",
        pista: "Qualquer espécie de agente público gera a responsabilidade: agente político, servidor, empregado público e particular em colaboração com o Estado.",
      },
      {
        termo: "Funcionário de fato x usurpador de função",
        faz: "Funcionário de fato: tem vínculo com a Administração, mas com algum vício (exemplo: investidura irregular); pela teoria da aparência, seus atos valem perante terceiros de boa-fé, e o Estado responde pelos danos. Usurpador de função: não tem vínculo nenhum; seus atos são inexistentes, e o Estado não responde. Usurpar função pública é crime (CP, art. 328).",
        pista: "O funcionário de fato pode ser necessário (assume numa situação de emergência) ou putativo (parece servidor regular).",
      },
      {
        termo: "Vítima: usuário, não usuário e servidor",
        faz: "A prestadora privada de serviço público responde de forma objetiva tanto ao usuário quanto ao não usuário do serviço; basta o nexo entre o serviço e o dano (STF, RE 591874, repercussão geral). Exemplo: ônibus da concessionária bate num carro; o motorista do carro (não usuário) e o passageiro ferido (usuário) recebem pela regra objetiva. Também não importa se a vítima é servidor público: o Estado indeniza do mesmo modo.",
        pista: "Pegadinha: dizer que a responsabilidade objetiva da prestadora só protege o usuário do serviço está errado.",
      },
      {
        termo: "Agente: responsabilidade subjetiva",
        faz: "O agente responde só de forma subjetiva (precisa ter agido com dolo ou culpa) e só perante o Estado, na ação de regresso. Ele não responde diretamente à vítima (bloco 7).",
      },
      {
        parte: "4. Casos julgados pelos tribunais",
        termo: "Tabeliães",
        faz: "O Estado responde de forma objetiva e deve cobrar do tabelião quando houver dolo ou culpa (Tema 777).",
        pista: "Detalhes (RE 842846, 2019): o Estado responde pelos danos que tabeliães e registradores causam a terceiros no exercício da função (exemplos: autenticação falsa aceita por erro, escritura com falha) e tem o DEVER de cobrar regresso se houver dolo ou culpa, sob pena de improbidade. A responsabilidade pessoal do notário e do registrador é subjetiva (Lei 8.935/1994, art. 22).",
      },
      {
        termo: "Profissional de imprensa ferido (Tema 1055)",
        faz: "É objetiva a responsabilidade do Estado pelo profissional de imprensa ferido por policiais durante a cobertura jornalística de manifestações em que haja tumulto ou conflito entre policiais e manifestantes (RE 1209429, 2021).",
        pista: "Cabe a excludente de culpa exclusiva da vítima quando o profissional descumprir advertência ostensiva e clara para não entrar em áreas delimitadas de grave risco à sua integridade física.",
      },
      {
        termo: "Concurso cancelado",
        faz: "Prova anulada por indício de fraude: a banca privada responde, e o Estado só de forma subsidiária (Tema 512).",
        pista: "Detalhes (RE 662405, 2020): quando o concurso é organizado por pessoa jurídica de direito privado e as provas são canceladas por indícios de fraude, ela responde de forma primária pelos danos materiais dos candidatos (inscrição, passagem, hospedagem); o Estado só paga se ela não puder. Exemplo: candidata que viajou para outra cidade para fazer a prova cancelada.",
      },
      {
        termo: "Prova adiada por causa da covid-19 (Tema 1347)",
        faz: "O adiamento de prova de concurso por motivo de biossegurança ligado à pandemia de covid-19 não gera dever de indenizar: é força maior (RE 1455038).",
      },
      {
        termo: "Tiro durante operação policial (Tema 1237)",
        faz: "Se alguém é atingido por tiro durante operação policial, presume-se o nexo com a ação estatal: cabe ao Estado provar que o disparo não partiu de seus agentes (ARE 1382159). Tese do Tema 1237 (ARE 1385315): 1) o Estado responde, na esfera cível, por morte ou ferimento em operações de segurança pública, pelo risco administrativo; 2) é ônus do ente provar eventuais excludentes; 3) perícia inconclusiva sobre a origem do tiro não basta, sozinha, para afastar a responsabilidade, porque é só um indício.",
        pista: "Pegadinha: não é a vítima que precisa provar que a bala saiu da arma de um policial.",
      },
      {
        termo: "Mudança de tributo",
        faz: "O Estado não indeniza prejuízos de empresas causados por mudança de alíquota ou de política econômico-tributária: isso faz parte do risco do próprio negócio. Exceção: se o poder público tiver se comprometido, formal e previamente, por um planejamento específico (STJ, REsp 1492832, 2018).",
        pista: "A empresa não tem direito à manutenção de uma alíquota (exemplo: do imposto de importação).",
      },
      {
        parte: "5. Omissão do Estado",
        termo: "Omissão genérica: culpa administrativa",
        faz: "Na omissão, em regra a responsabilidade é subjetiva, pela culpa administrativa. A vítima prova: 1) o dano; 2) a falha do serviço (o Estado tinha o dever de agir, e o serviço não existiu, funcionou mal ou atrasou); 3) o nexo entre a falha e o dano. Não precisa apontar qual agente se omitiu (culpa anônima). Exemplo: o município não conserta as ruas depois das chuvas, e um caminhão cai numa cratera; provadas a negligência e o nexo, o município indeniza. Se o município cuidava bem das ruas e o buraco veio de um tremor de terra totalmente atípico na região, há caso fortuito ou força maior, e ele não responde.",
        pista: "Também chamada de omissão imprópria.",
      },
      {
        termo: "Omissão específica: Estado garante",
        faz: "Exceção da jurisprudência do STF: quando o Estado tem dever específico de proteger pessoas ou bens sob sua guarda e falha, responde de forma OBJETIVA, como garante. Exemplo: paciente internado em hospital público é agredido por outro paciente; o Estado indeniza os danos morais e estéticos, sem discutir culpa.",
        pista: "Parte da doutrina chama esse caso de omissão própria (a norma impõe o dever de agir, e a omissão viola esse dever diretamente). Resumo: omissão genérica (imprópria) = subjetiva, culpa administrativa; omissão específica (própria) = objetiva, risco administrativo.",
      },
      {
        termo: "Preso sob custódia",
        faz: "O Estado é garante de quem está preso: deve proteger a vida dos detentos e manter condições dignas. Teses do STF: 1) se descumprir o dever específico de proteção (CF, art. 5º, XLIX), o Estado responde pela morte do detento (RE 841526, Tema 592); 2) deve indenizar os danos, inclusive morais, causados aos detentos pela falta ou insuficiência das condições legais de encarceramento (RE 580252, Tema 365). Falta de orçamento ou reserva do possível não afastam esse dever.",
        pista: "Exceção: se o dano aconteceria de qualquer jeito, mesmo com a pessoa em liberdade (exemplo: problema de saúde que ela já tinha e que se manifesta durante a prisão), rompe-se o nexo. Pegadinha: na morte do detento, a responsabilidade é objetiva tanto por ação quanto por omissão do Estado.",
      },
      {
        termo: "Foragido que causa dano",
        faz: "Em regra, o Estado NÃO responde por atos ilícitos de quem fugiu da prisão. Exceção: quando o dano decorre direta ou imediatamente do ato de fuga (tese do STJ). STF (RE 608880, Tema 362, 2020): não há responsabilidade objetiva do Estado por crime de pessoa foragida quando não demonstrado o nexo causal direto entre o momento da fuga e a conduta praticada.",
        pista: "Exemplo de nexo direto: durante a própria fuga, o preso toma o carro de um morador vizinho do presídio. Crime cometido meses depois, longe dali, não gera responsabilidade do Estado.",
      },
      {
        termo: "Furto no pátio da concessionária de rodovia",
        faz: "A concessionária que conserva a rodovia tem o dever de guardar o veículo que está no seu pátio. O STF considerou que o furto de um caminhão nesse pátio é descumprimento de dever específico, e a responsabilidade é objetiva (RE 598356, 2018).",
      },
      {
        termo: "Fogos de artifício (Tema 366)",
        faz: "Para o Estado responder por danos do comércio de fogos de artifício, é preciso violação de um dever jurídico específico de agir, que ocorre quando: 1) concede licença de funcionamento sem as cautelas legais; ou 2) sabe de irregularidades praticadas pelo particular (RE 136861, 2020). Exemplo: a prefeitura é avisada de um depósito clandestino de fogos, nada faz, e o depósito explode.",
        pista: "Precisa existir lei impondo ao Estado o dever específico de fiscalizar. Havendo esse dever e a omissão, a responsabilidade é objetiva.",
      },
      {
        termo: "Rodovia mal conservada",
        faz: "Pelo STJ, se a rodovia está sob responsabilidade direta do poder público e falta ou falha o serviço de conservação, o Estado responde pelos danos de forma subjetiva, pela culpa administrativa.",
      },
      {
        parte: "6. Excludentes e atenuantes",
        termo: "Excludentes x atenuantes",
        faz: "Excludentes rompem o nexo entre a conduta estatal e o dano; provadas pelo Estado, afastam o dever de indenizar. Atenuantes não afastam, mas reduzem o valor, quando o dano teve mais de uma causa. Excludentes: caso fortuito, força maior, culpa exclusiva da vítima e culpa de terceiro. Atenuante: culpa concorrente da vítima.",
        pista: "Não valem no risco integral. Valem na culpa administrativa e no risco administrativo, que dependem do nexo.",
      },
      {
        termo: "Caso fortuito e força maior",
        faz: "Fato necessário, imprevisível ou irresistível, cujos efeitos não era possível evitar ou impedir (CC, art. 393, parágrafo único). Rompem o nexo. Exemplo: a prefeitura corta uma árvore podre perto de uma casa, com todas as precauções, mas uma rajada de vento violenta derruba a árvore sobre a casa; o dano veio do acaso, não da atuação estatal.",
        pista: "Há divergência na doutrina sobre a diferença (para uma corrente, força maior é fenômeno da natureza, como tempestade e terremoto, e caso fortuito liga-se a ação humana); para a prova, tratam-se juntos. Se o fato imprevisível se soma a uma omissão culposa do Estado (exemplo: rompimento de cabo elétrico ou de adutora por falta de manutenção), há concausas: o Estado responde, com indenização reduzida na proporção da sua participação.",
      },
      {
        termo: "Culpa da vítima: exclusiva ou concorrente",
        faz: "Culpa exclusiva da vítima: excludente; o Estado não responde. Culpa concorrente (Estado e vítima deram causa ao dano): atenuante; a responsabilidade se reparte, e a indenização diminui na proporção da contribuição da vítima.",
        pista: "Pegadinha: dizer que a culpa concorrente da vítima rompe o nexo e afasta a responsabilidade está errado; ela só reduz.",
      },
      {
        termo: "Culpa de terceiro e transporte de passageiros",
        faz: "Se o dano foi causado por ato de outra pessoa, não há nexo com a atuação estatal, e em regra o Estado não responde de forma objetiva. Mas, se a Administração devia agir e sua omissão culposa contribuiu decisivamente para o dano, ela responde pela culpa administrativa, de forma atenuada.",
        pista: "Exceção no transporte de passageiros: culpa de terceiro NÃO exclui a responsabilidade da concessionária perante o passageiro; ela indeniza e depois cobra do terceiro em ação regressiva (CC, arts. 731 e 735).",
      },
      {
        termo: "Multidão",
        faz: "Em regra o Estado não responde. Responde se foi avisado a tempo, podia agir e ficou omisso.",
        pista: "Detalhes: atos de multidão são atos de terceiros. Exemplo: um grupo hostil se forma perto de lojas, os lojistas chamam a polícia a tempo, ninguém aparece e vitrines são apedrejadas; a omissão é culposa, e o Estado indeniza, mas na proporção da sua participação no dano. Pegadinha: a regra não é a responsabilidade objetiva por “dever de vigilância permanente”.",
      },
      {
        parte: "7. Reparação do dano e ação da vítima",
        termo: "O que entra na indenização",
        faz: "Danos materiais, morais e estéticos, que podem ser somados. O dano material recompõe todo o patrimônio: a) danos emergentes (o que a vítima efetivamente perdeu); b) lucros cessantes (o que deixou de ganhar). Exemplo: carro oficial em serviço bate no carro de um cirurgião, que fica 2 meses sem operar; o Estado paga o conserto do carro e o tratamento (danos emergentes) e o que ele deixou de ganhar com cirurgias e plantões (lucros cessantes).",
        pista: "A obrigação de reparar termina com o pagamento da indenização.",
      },
      {
        termo: "Via administrativa ou judicial",
        faz: "A vítima pode pedir a reparação na própria Administração; havendo prova da responsabilidade e acordo sobre o valor, recebe ali. Sem acordo, vai ao Judiciário, que decide a responsabilidade e fixa o valor. Nos dois caminhos, o pedido é contra a Administração, e não contra o agente que causou o dano.",
      },
      {
        termo: "Dupla garantia",
        faz: "A vítima aciona a pessoa jurídica (de direito público ou privada prestadora de serviço público), que tem muito mais condição de pagar; o agente responde só perante a pessoa jurídica a que está vinculado. São duas garantias: uma para o particular e outra para o agente (STF, RE 327904). Nessa ação da vítima, não se discute se o agente agiu com dolo ou culpa.",
        pista: "Tese do Tema 940 (RE 1027633, 2019): a ação por danos causados por agente público deve ser ajuizada contra o Estado ou a pessoa jurídica de direito privado prestadora de serviço público; o autor do ato é parte ilegítima para ser réu, assegurado o direito de regresso contra ele em caso de dolo ou culpa.",
      },
      {
        termo: "Denunciação da lide",
        faz: "É a intervenção em que uma parte chama outra pessoa para entrar no processo. Discutia-se se o Estado, processado pela vítima, poderia chamar desde logo o agente. Pelo STF, NÃO cabe denunciação da lide ao agente na ação da vítima contra o Estado (Tema 940, 2019), o que superou posição anterior do STJ. O Estado responde sozinho e depois move a ação de regresso.",
      },
      {
        termo: "Prazo da vítima contra o Estado",
        faz: "5 anos. Pela doutrina majoritária, com base no Decreto 20.910/1932, art. 1º: as dívidas e todo direito ou ação contra a Fazenda federal, estadual ou municipal prescrevem em 5 anos, contados da data do ato ou fato. Outra parte da doutrina usa a Lei 9.494/1997, art. 1º-C: prescreve em 5 anos o direito de obter indenização por danos causados por agentes de pessoas jurídicas de direito público e de direito privado prestadoras de serviço público.",
        pista: "O STJ aplica os 5 anos do Decreto 20.910 e afasta os 3 anos do Código Civil, pela especialidade (Tema Repetitivo 553). Exceção: são imprescritíveis as ações de indenização por danos morais e materiais de atos de perseguição política com violação de direitos fundamentais durante o regime militar (Súmula 647 do STJ, 2021).",
      },
      {
        parte: "8. Direito de regresso e prazos",
        termo: "Regresso",
        faz: "O Estado paga a vítima e depois cobra do agente, provando dolo ou culpa.",
        pista: "Dolo: o agente quis o resultado. Culpa: não quis, mas agiu com negligência, imprudência ou imperícia. Por isso o Estado pode ter de indenizar (responsabilidade objetiva) e não conseguir cobrar do agente que agiu sem dolo nem culpa. O regresso depende do trânsito em julgado da condenação do Estado e cabe mesmo se o agente já saiu do serviço ou morreu; nesse caso, cobra-se dos herdeiros até o limite do patrimônio herdado (CF, art. 5º, XLV).",
      },
      {
        termo: "Regresso é obrigatório",
        faz: "Pela indisponibilidade do interesse público, a Administração é obrigada a mover a ação de regresso contra o agente que agiu com dolo ou culpa; não é decisão discricionária. No âmbito federal, esse dever está na Lei 4.619/1965.",
        pista: "Pegadinha: dizer que a Administração pode, a seu juízo, decidir se cobra ou não o agente culpado está errado.",
      },
      {
        termo: "Prazos",
        faz: "Vítima contra o Estado: 5 anos. Ilícito civil contra o erário prescreve (Tema 666). Ato doloso de improbidade: ressarcimento imprescritível (Tema 897).",
        pista: "A CF manda a lei fixar prazos de prescrição para ilícitos que causem prejuízo ao erário, “ressalvadas as respectivas ações de ressarcimento” (art. 37, § 5º); por isso essas ações eram vistas como imprescritíveis. Desde 2016 (RE 669069, Tema 666): “é prescritível a ação de reparação de danos à Fazenda Pública decorrente de ilícito civil”. Prazo: 5 anos pelo STJ, por analogia ao Decreto 20.910; parte da doutrina defende 3 anos (CC, art. 206, § 3º, V). Ressarcimento por ato doloso de improbidade: imprescritível (RE 852475, Tema 897, 2018). Ressarcimento por ilícito penal: a doutrina majoritária também o considera imprescritível, sem tese firmada no STF.",
      },
      {
        termo: "Quadro dos prazos",
        faz: "Vítima x Estado: 5 anos (exceção: perseguição política no regime militar, imprescritível). Estado x agente (regresso ou ressarcimento): ilícito civil = 5 anos (regra); improbidade dolosa e ilícito penal = imprescritível.",
      },
      {
        parte: "9. Atos legislativos",
        termo: "Lei",
        faz: "Em regra não gera indenização. Exceções: lei declarada inconstitucional e lei de efeitos concretos.",
        pista: "Motivo da regra: ao legislar, o Estado exerce sua soberania. Conforme a doutrina, há de duas a quatro exceções: 1) lei inconstitucional; 2) lei de efeitos concretos; 3) omissão legislativa; 4) decreto ou outro ato normativo inconstitucional ou ilegal.",
      },
      {
        termo: "Lei inconstitucional",
        faz: "Se o Legislativo descumpre a Constituição ao fazer a lei, o Estado pode indenizar quem sofreu dano, pelo exercício irregular da função legislativa. Pela jurisprudência, depende de o STF declarar a lei inconstitucional. Nem assim a indenização é automática: a vítima precisa de ação própria, provando o dano e o nexo com a lei inconstitucional.",
        pista: "Pegadinha: dizer que, mesmo declarada inconstitucional pelo STF, a lei não gera indenização por causa da soberania do Legislativo está errado.",
      },
      {
        termo: "Lei de efeitos concretos",
        faz: "É lei só na forma: não tem generalidade, impessoalidade nem abstração, e atinge destinatários certos e determinados. Na essência é um ato administrativo, que produz efeitos concretos; por isso pode gerar ação de reparação de danos.",
      },
      {
        termo: "Omissão legislativa",
        faz: "É a exceção mais controvertida. O STF já admitiu indenização pela demora do legislador: em mandado de injunção sobre a lei da reparação econômica prevista no ADCT, art. 8º, § 3º, fixou prazo para a mora acabar e, se a lacuna continuasse, permitiu ao titular obter em juízo indenização por perdas e danos contra a União (MI 283, 1991). Parte da doutrina defende a responsabilidade quando a Constituição fixa prazo para a lei e o Legislativo o descumpre.",
      },
      {
        termo: "Decreto ou ato normativo inválido",
        faz: "Pela doutrina, regulamentos do Executivo e atos normativos de agências reguladoras e de outros entes com competência normativa podem gerar indenização se forem inconstitucionais ou ilegais (quando passam dos limites do poder regulamentar e contrariam norma superior).",
        pista: "Diferença: no ato normativo ilegal, o dano pode ser cobrado desde logo, de forma incidental, sem declaração prévia da ilegalidade em abstrato; na lei inconstitucional, exige-se a declaração do STF.",
      },
      {
        termo: "Imunidade parlamentar (Tema 950)",
        faz: "O Estado não indeniza por opiniões, palavras e votos de vereadores, deputados e senadores cobertos pela imunidade material (CF, art. 53, caput, art. 27, § 1º, e art. 29, VIII): ela é excludente da responsabilidade objetiva do Estado (STF, 2025).",
        pista: "Se o parlamentar passa dos limites da imunidade, quem responde é ele mesmo, de forma pessoal, direta e exclusiva, pela responsabilidade subjetiva.",
      },
      {
        parte: "10. Atos judiciais",
        termo: "Ato de juiz",
        faz: "Em regra não gera indenização. A CF garante o caso de erro judiciário e o de prisão além do tempo da sentença.",
        pista: "Absolvição, sozinha, não torna ilegal a prisão preventiva regular.",
      },
      {
        termo: "Atos judiciais: regra e exceções",
        faz: "Regra: o ato típico do juiz (função jurisdicional) não gera indenização. Mas o ato administrativo praticado pelo Judiciário (função atípica) segue a regra geral: responsabilidade objetiva, pelo risco administrativo. Exceções no ato jurisdicional: 1) erro judiciário na esfera penal; 2) prisão além do tempo fixado na sentença; 3) conduta dolosa ou fraudulenta do juiz que cause dano a alguém.",
      },
      {
        termo: "Erro judiciário e prisão além do tempo (CF, art. 5º, LXXV)",
        faz: "“O Estado indenizará o condenado por erro judiciário, assim como o que ficar preso além do tempo fixado na sentença.” Pela doutrina majoritária, o erro judiciário desse inciso é o da esfera penal. Exemplos: pessoa condenada que depois prova a inocência; pessoa presa por engano porque tem um homônimo com mandado de prisão. Nos dois casos do inciso, a responsabilidade é objetiva, pelo risco administrativo: não é preciso provar culpa de ninguém.",
        pista: "Prisão preventiva ou temporária seguida de absolvição não é, por si só, erro judiciário: é medida cautelar prevista em lei, que não depende de certeza da autoria; sem erro, não há indenização (STF, RE 429518).",
      },
      {
        termo: "Juiz que age com dolo ou fraude (CPC, art. 143)",
        faz: "Se o juiz age com dolo ou fraude no exercício das funções e causa dano, o Estado indeniza a vítima, e o juiz responde civil e regressivamente por perdas e danos (I). Também responde quando recusa, omite ou retarda, sem justo motivo, providência que deva ordenar de ofício ou a pedido da parte (II); nesse caso, só depois que a parte pedir a providência e o pedido não for apreciado em 10 dias (parágrafo único).",
        pista: "Cabe à vítima provar o dolo ou a fraude do juiz. Ato apenas culposo do juiz não gera indenização.",
      },
    ],
    cuidado:
      "A vítima aciona o Estado, não o agente. A culpa do agente só importa depois, no regresso. Outras pegadinhas: a culpa administrativa não exige identificar o agente; no risco integral não há excludentes; permissionárias também respondem de forma objetiva; o não usuário do serviço também é protegido; o Estado responde mesmo se o agente agiu com excludente de ilicitude penal; na omissão genérica a responsabilidade é subjetiva, mas na omissão específica (preso, paciente internado) é objetiva; foragido só gera responsabilidade se o dano vier direto da fuga; perícia inconclusiva sobre tiro em operação policial não afasta a responsabilidade; culpa concorrente só atenua; no transporte de passageiros a culpa de terceiro não exclui; não cabe denunciação da lide ao agente; o regresso é obrigatório e alcança herdeiros até o limite da herança; ressarcimento por improbidade dolosa é imprescritível; lei inconstitucional só gera indenização depois da declaração do STF e com prova do dano; prisão cautelar seguida de absolvição não gera, por si só, indenização.",
  },
  questoes: [
    {
      topico: "Evolução",
      subassunto: "Teorias civilistas",
      dificuldade: 4,
      raciocinio:
        "Procure a etapa que separava atos de império e atos de gestão.",
      enunciado:
        "Em certa etapa da história da responsabilidade estatal, dizia-se que o Estado “responde por atos de gestão quando há culpa do agente, mas não por atos de império”. Essa frase resume",
      alternativas: [
        "a teoria da irresponsabilidade do Estado",
        "as teorias civilistas da responsabilidade",
        "a teoria da culpa do serviço",
        "a teoria do risco administrativo, sem culpa",
        "a teoria do risco integral",
      ],
      correta: 1,
      explicacao:
        "As teorias civilistas aplicaram ao Estado a lógica do direito privado. Nos atos de gestão, em que ele agia como um particular, respondia se houvesse culpa do agente. Nos atos de império, ficava de fora.",
      explicacaoErradas:
        "“Irresponsabilidade” negava o dever em qualquer caso, sem essa divisão. “Culpa do serviço” olha para a falha do serviço, e não para o tipo de ato. “Risco administrativo” dispensa a culpa e aceita excludentes. “Risco integral” nem aceita excludentes.",
      pegadinha:
        "Culpa do serviço e teorias civilistas falam de culpa, mas só a civilista separa gestão e império.",
      conhecimento:
        "A regra atual, o risco administrativo, está no art. 37, § 6º, da CF.",
    },
    {
      topico: "Ato lícito",
      subassunto: "Dano anormal e específico",
      dificuldade: 5,
      raciocinio:
        "Separe o incômodo comum a todos do prejuízo que recaiu sobre um só.",
      enunciado:
        "A duplicação de uma rodovia federal, feita conforme o projeto e sem nenhum erro, elevou o nível da pista. Os comércios do trecho perderam parte do movimento, como é comum em obras assim, mas uma única oficina ficou sem nenhum acesso de veículos e fechou. Sobre o pedido de indenização da oficina à União,",
      alternativas: [
        "não cabe, pois obra lícita feita no interesse público nunca gera dever de indenizar",
        "cabe também a todos os comércios do trecho, pois a obra mudou o movimento",
        "depende de prova de culpa do engenheiro que fez o projeto",
        "só cabe se a oficina provar falha na execução da obra",
        "cabe, pois a licitude não afasta o dever se o dano é anormal e específico",
      ],
      correta: 4,
      explicacao:
        "A responsabilidade objetiva alcança também o ato lícito, por causa da repartição dos encargos públicos. Quando uma só pessoa suporta um peso anormal em favor de todos, a sociedade deve compensá-la. A oficina perdeu todo o acesso, e esse dano é anormal e específico.",
      explicacaoErradas:
        "“Nunca gera dever” ignora a responsabilidade por ato lícito. “Todos os comércios” indeniza um prejuízo comum e normal da obra. “Culpa do engenheiro” e “falha na execução” trazem de volta uma culpa que a responsabilidade objetiva dispensa.",
      pegadinha:
        "Ser lícita não salva a obra. O que decide é a anormalidade e a especificidade do dano.",
      conhecimento:
        "No ato ilícito, basta o dano. No ato lícito, ele precisa ser anormal e específico.",
    },
    {
      topico: "Lei",
      subassunto: "Responsabilidade por ato legislativo",
      dificuldade: 4,
      raciocinio:
        "Lei geral e válida atinge todos por igual. O problema está na lei com vício.",
      enunciado:
        "Duas empresas de transporte pedem indenização à União por prejuízos causados por leis federais. A primeira foi atingida por lei geral e válida, que mudou as regras de todo o setor. A segunda sofreu com lei que o STF depois declarou inconstitucional. Em regra,",
      alternativas: [
        "só a segunda pode ter direito à indenização, pelo vício da lei",
        "as duas têm direito, porque a responsabilidade do Estado é objetiva",
        "nenhuma tem direito, porque a lei é ato soberano do Parlamento",
        "só a primeira pode ter direito, pois a lei válida segue produzindo dano",
        "as duas dependem de prova de dolo de quem votou a lei",
      ],
      correta: 0,
      explicacao:
        "A lei geral e válida não gera indenização, porque atinge todos do mesmo modo. A lei declarada inconstitucional é exceção: o dano vem de um ato que nunca deveria ter valido, e o atingido pode pedir reparação.",
      explicacaoErradas:
        "“Responsabilidade objetiva” não alcança a lei geral e válida. “Ato soberano” negaria também a exceção da lei inconstitucional. “Só a primeira” inverte a regra. “Dolo de quem votou” cria um requisito que não existe.",
      pegadinha:
        "A declaração de inconstitucionalidade é o ponto que abre a porta para indenizar.",
      conhecimento:
        "A lei de efeitos concretos é outra exceção: tem forma de lei, mas atinge pessoas determinadas, como um ato administrativo.",
    },
    {
      topico: "Ato de juiz",
      subassunto: "Prisão e erro judiciário",
      dificuldade: 5,
      raciocinio:
        "A CF cita o erro judiciário e a prisão além do tempo. Prisão regular com absolvição depois é outra coisa.",
      enunciado:
        "Um homem ficou 8 meses em prisão preventiva regularmente decretada e depois foi absolvido por falta de provas. Outro, condenado, cumpriu a pena e seguiu preso por 40 dias além do tempo fixado na sentença. Sobre o dever de indenizar, conforme a CF e a linha do STF,",
      alternativas: [
        "os dois têm direito, porque a liberdade foi retirada sem razão nos dois casos",
        "o primeiro tem direito automático, e o segundo depende de prova de dolo do juiz",
        "nenhum tem direito, porque ato de juiz não gera responsabilidade do Estado",
        "o segundo tem direito, e a simples absolvição do primeiro não gera indenização",
        "só quem for absolvido em revisão criminal tem direito",
      ],
      correta: 3,
      explicacao:
        "O art. 5º, LXXV, garante indenização ao condenado por erro judiciário e a quem fica preso além do tempo fixado na sentença. A prisão preventiva regular, seguida de absolvição, não gera indenização só por isso: é preciso ilegalidade ou erro na prisão.",
      explicacaoErradas:
        "“Os dois têm direito” transforma toda absolvição em erro. “Direito automático” inverte os casos. “Nenhum tem direito” ignora o texto expresso da CF. “Revisão criminal” deixaria de fora quem ficou preso além do tempo.",
      pegadinha:
        "Absolvição por falta de provas não prova que a prisão preventiva foi ilegal.",
      conhecimento:
        "A regra geral é que ato de juiz não gera indenização. O art. 5º, LXXV, é a exceção escrita na CF.",
    },
    {
      topico: "Tabeliães",
      subassunto: "Tema 777",
      dificuldade: 5,
      raciocinio:
        "Lembre quem paga primeiro e quem é cobrado depois.",
      enunciado:
        "Um tabelião reconheceu, por descuido, firma falsa em procuração usada para vender o veículo de um policial, que teve prejuízo. O policial processou o Estado. Segundo a tese do STF,",
      alternativas: [
        "só o tabelião responde, porque exerce a função em caráter privado",
        "o Estado responde só depois de esgotados os bens do tabelião, de forma subsidiária",
        "o Estado responde objetivamente e deve cobrar do tabelião, se houve dolo ou culpa",
        "o Estado só responde se a vítima provar culpa do tabelião",
        "o tabelião e o Estado respondem juntos, de forma solidária",
      ],
      correta: 2,
      explicacao:
        "No Tema 777 (RE 842.846), o STF decidiu que o Estado responde objetivamente pelos atos de tabeliães e registradores que causem dano a terceiros. Ele tem o dever de cobrar do responsável, em caso de dolo ou culpa, sob pena de improbidade.",
      explicacaoErradas:
        "“Só o tabelião” ignora a tese, porque a função é delegada pelo Estado. “De forma subsidiária” é a solução do concurso cancelado, não do cartório. “Provar culpa” torna subjetiva uma responsabilidade objetiva. “Forma solidária” não é o que o STF fixou.",
      pegadinha:
        "A culpa existe nessa história, mas só no regresso contra o tabelião.",
      conhecimento:
        "Pelo art. 22 da Lei 8.935/1994, o tabelião responde de forma pessoal e subjetiva, por dolo ou culpa.",
    },
    {
      topico: "Concurso cancelado",
      subassunto: "Tema 512",
      dificuldade: 5,
      raciocinio:
        "Esse é o caso em que a palavra “subsidiária” aparece na tese.",
      enunciado:
        "A prova de um concurso da PRF, aplicada por uma banca privada contratada, foi cancelada por indícios de fraude, e candidatos perderam os gastos com viagem e hospedagem. Pela tese do STF, quanto a esses danos materiais,",
      alternativas: [
        "só a União responde, porque o concurso é dela",
        "ninguém responde, porque o cancelamento protegeu a lisura do concurso",
        "a banca e a União respondem de forma solidária, à escolha do candidato",
        "a banca só responde com prova de culpa, e a União nunca responde",
        "a banca responde diretamente, e a União responde de forma subsidiária",
      ],
      correta: 4,
      explicacao:
        "No Tema 512 (RE 662.405), o STF fixou que o Estado responde subsidiariamente pelos danos materiais de candidatos em concurso organizado por pessoa jurídica de direito privado, quando a prova é cancelada por indícios de fraude. A banca, que presta o serviço, responde primeiro.",
      explicacaoErradas:
        "“Só a União” apaga a banca. “Ninguém responde” deixa o candidato sem reparação, embora o cancelamento seja legítimo. “Forma solidária” não é o que a tese diz. “União nunca responde” contraria a palavra subsidiária.",
      pegadinha:
        "Compare com o cartório: lá o Estado responde primeiro. Aqui, responde depois da banca.",
      conhecimento:
        "A banca privada que aplica concurso público presta serviço público e também está sob o art. 37, § 6º.",
    },
    {
      topico: "Multidão",
      subassunto: "Omissão do Estado",
      dificuldade: 4,
      raciocinio:
        "Ato de terceiros é a regra. A pergunta é se o Estado sabia e podia agir.",
      enunciado:
        "Um protesto em rodovia federal terminou com caminhões destruídos. Em um trecho, a multidão surgiu de repente, sem nenhum aviso às autoridades. Em outro, a polícia foi avisada horas antes, tinha como agir e nada fez. Sobre a responsabilidade do Estado pelos caminhões,",
      alternativas: [
        "responde nos dois casos, pois a segurança pública é dever do Estado",
        "só o segundo caso pode gerar responsabilidade, por omissão do Estado",
        "só o primeiro caso gera dever, porque o dano foi imprevisível",
        "não responde em nenhum, porque ato de terceiros sempre exclui o dever",
        "responde nos dois, mas só pela teoria do risco integral",
      ],
      correta: 1,
      explicacao:
        "Em regra, o Estado não responde por atos de multidão, pois o dano vem de terceiros. Responde quando foi avisado a tempo, tinha como evitar o dano e ficou omisso.",
      explicacaoErradas:
        "“Nos dois casos” faz do Estado um segurador universal. “Só o primeiro” inverte a lógica. “Sempre exclui” ignora a omissão do Estado avisado. “Risco integral” não se aplica a esse caso.",
      pegadinha:
        "O dever nasce do aviso somado à chance real de agir.",
      conhecimento:
        "Se os próprios agentes do Estado causam o dano ao conter a multidão, a análise é a da ação, não a da omissão.",
    },
    {
      topico: "Prazos",
      subassunto: "Regresso e ressarcimento",
      dificuldade: 5,
      raciocinio:
        "O STF separa o ilícito civil comum do ato doloso de improbidade.",
      enunciado:
        "Em 2014 um servidor causou dano a terceiro por culpa. A União indenizou a vítima em 2015 e só em 2026 entrou com a ação de regresso. Nesse mesmo ano, entrou com outra ação para reaver desvio feito em 2012 por outro servidor, ato doloso de improbidade. Segundo o STF,",
      alternativas: [
        "as duas estão prescritas, porque todo ilícito civil tem prazo",
        "as duas são imprescritíveis, porque o dano é ao erário",
        "a primeira é imprescritível, e a segunda já está prescrita",
        "a primeira está prescrita, e a segunda é imprescritível pelo dolo",
        "as duas seguem o prazo da ação de improbidade, contado do pagamento",
      ],
      correta: 3,
      explicacao:
        "O Tema 666 diz que a reparação à Fazenda por ilícito civil prescreve, e a culpa do primeiro servidor é esse caso. O Tema 897 diz que o ressarcimento por ato doloso de improbidade é imprescritível. Por isso a segunda ação não sofre com o tempo.",
      explicacaoErradas:
        "“As duas estão prescritas” ignora o Tema 897. “As duas são imprescritíveis” ignora o Tema 666. “A primeira é imprescritível” inverte os temas. “Prazo da ação de improbidade” confunde as sanções com o ressarcimento do dano doloso.",
      pegadinha:
        "O art. 37, § 5º, parece dizer que todo dano ao erário é imprescritível, mas o STF restringiu esse efeito.",
      conhecimento:
        "Na ação da vítima contra a Fazenda, o prazo é de 5 anos, pelo Decreto 20.910/1932, e não os 3 anos do Código Civil.",
    },
  ],
};

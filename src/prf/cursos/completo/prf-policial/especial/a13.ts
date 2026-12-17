import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "especial-13",
  resumo: {
    ideia:
      "A Lei 10.826/2003, o Estatuto do Desarmamento, controla quem pode comprar, registrar e andar com arma de fogo e pune quem foge dessas regras. Ela tem duas metades: a parte administrativa (Sinarm, registro, compra, porte) e a parte penal (crimes dos arts. 12 a 18 e aumentos de pena). Na PRF, o tema aparece em toda abordagem com arma no veículo. Lembre a regra de ouro: possuir é ter a arma em casa ou no trabalho; portar é levar a arma para fora desses lugares. São 20 blocos: a lei e o Sinarm; registro da arma; compra de arma; tipos de arma; quem tem porte; regras de cada porte; porte pessoal e caçador; Exército e controle; entrega voluntária e transição; posse irregular; omissão de cautela; porte ilegal; disparo; uso restrito e proibido; comércio ilegal; tráfico internacional; aumentos de pena; hediondos e insignificância; na abordagem da PRF; pegadinhas de prova.",
    itens: [
      {
        parte: "1. A lei e o Sinarm",
        termo: "Sinarm",
        faz: "Sistema Nacional de Armas. Fica no Ministério da Justiça, no âmbito da Polícia Federal, e tem circunscrição em todo o território nacional (art. 1º).",
        pista: "Quem cuida do Sinarm é a PF, não o Exército.",
      },
      {
        termo: "Competências do Sinarm (art. 2º) — parte 1",
        faz: "Identificar as características e a propriedade das armas; cadastrar as armas produzidas, importadas e vendidas no País; cadastrar as autorizações de porte e as renovações expedidas pela PF; cadastrar transferências, extravios, furtos e roubos.",
        pista: "Inclui as armas de empresas de segurança privada e de transporte de valores, mesmo quando a empresa encerra as atividades.",
      },
      {
        termo: "Competências do Sinarm (art. 2º) — parte 2",
        faz: "Identificar modificações que alterem as características ou o funcionamento da arma; integrar no cadastro os acervos policiais já existentes; cadastrar as apreensões de armas, inclusive as ligadas a procedimentos policiais e judiciais.",
      },
      {
        termo: "Competências do Sinarm (art. 2º) — parte 3",
        faz: "Cadastrar os armeiros e conceder licença para a atividade; cadastrar produtores, atacadistas, varejistas, exportadores e importadores de armas, acessórios e munições; cadastrar as características do cano (identificação do raiamento e microestriamento do projétil disparado); informar as Secretarias de Segurança Pública estaduais e distrital sobre os registros e portes da sua área.",
        pista: "Raiamento e microestriamento são as marcas que o cano deixa no projétil. Servem para a perícia ligar a bala à arma.",
      },
      {
        termo: "Armas fora do Sinarm",
        faz: "O Sinarm não alcança as armas das Forças Armadas e Auxiliares, nem as demais que constem dos seus registros próprios (art. 2º, parágrafo único).",
      },
      {
        termo: "Sigma",
        faz: "Sistema de Gerenciamento Militar de Armas, mantido pelo Comando do Exército. Não está no texto da lei: foi criado por regulamento.",
        pista: "No Sigma ficam, em regra, as armas das Forças Armadas, das polícias militares, dos bombeiros militares, da ABIN e do GSI, além das de colecionadores, atiradores e caçadores.",
      },
      {
        termo: "Quem fica no Sinarm",
        faz: "As armas da PF, da PRF, das polícias civis, das polícias legislativas, das polícias penais e agentes prisionais, das guardas portuárias, das guardas municipais e dos cidadãos comuns com registro na PF.",
        pista: "PRF: Sinarm. PM e bombeiro militar: Sigma.",
      },
      {
        termo: "Referendo de 2005",
        faz: "O art. 35 proibia o comércio de armas e munições no País, salvo para as entidades do art. 6º. Esse artigo só valeria se aprovado em referendo popular em outubro de 2005. O referendo não aprovou a proibição.",
        pista: "Resultado: o comércio de armas continua permitido, dentro das condições da lei. O art. 35 está no texto, mas não produz efeito.",
      },
      {
        parte: "2. Registro da arma",
        termo: "Registro obrigatório",
        faz: "Toda arma de fogo precisa ser registrada no órgão competente (art. 3º).",
      },
      {
        termo: "Registro de arma de uso restrito",
        faz: "A arma de uso restrito é registrada no Comando do Exército, na forma do regulamento (art. 3º, parágrafo único).",
        pista: "Uso permitido: registro na PF (Sinarm). Uso restrito: registro no Exército.",
      },
      {
        termo: "CRAF",
        faz: "Certificado de Registro de Arma de Fogo. Tem validade em todo o território nacional e autoriza o dono a manter a arma exclusivamente dentro da sua residência ou domicílio, ou nas dependências dela, ou no seu local de trabalho, desde que seja o titular ou o responsável legal do estabelecimento ou da empresa (art. 5º).",
        pista: "O CRAF autoriza POSSE, não porte. Com ele, a arma fica parada em casa ou no trabalho.",
      },
      {
        termo: "Quem expede o CRAF",
        faz: "A Polícia Federal, depois de autorização do Sinarm (art. 5º, §1º).",
      },
      {
        termo: "Local de trabalho do empregado",
        faz: "O empregado comum não pode guardar a arma no trabalho com base no CRAF. A lei só libera o local de trabalho para quem é titular ou responsável legal do estabelecimento.",
        pista: "Gerente que não é responsável legal, com arma na gaveta da loja: não está coberto pelo CRAF.",
      },
      {
        termo: "Zona rural",
        faz: "Na área rural, considera-se residência ou domicílio toda a extensão do imóvel (art. 5º, §5º, incluído em 2019).",
        pista: "O produtor rural com CRAF pode ter a arma em qualquer ponto da propriedade, não só dentro da casa.",
      },
      {
        termo: "Veículo não é local de trabalho",
        faz: "Para o STJ, o caminhão do caminhoneiro ou o táxi do taxista não é extensão da residência nem local de trabalho para fins de posse. Arma dentro do veículo, sem autorização de porte, é porte ilegal.",
        pista: "Tema clássico na PRF: o CRAF não cobre a cabine do caminhão.",
      },
      {
        termo: "Transporte sem porte",
        faz: "Quem só tem o registro e precisa levar a arma de um lugar a outro (mudança, conserto, venda) depende de guia de trânsito emitida pelo órgão competente.",
        pista: "Sem a guia, transportar a arma é porte ilegal, mesmo com registro em dia.",
      },
      {
        termo: "Renovação do registro",
        faz: "Os requisitos do art. 4º (idoneidade, ocupação lícita, residência certa, capacidade técnica e aptidão psicológica) devem ser comprovados de novo periodicamente, em prazo não inferior a 3 anos, para renovar o CRAF (art. 5º, §2º).",
        pista: "Registro vencido não vira crime de posse (ver o bloco da posse irregular), mas gera problema administrativo.",
      },
      {
        parte: "3. Compra de arma",
        termo: "Requisitos para comprar (art. 4º)",
        faz: "Para comprar arma de uso permitido, o interessado declara a efetiva necessidade e ainda precisa: I) comprovar idoneidade; II) comprovar ocupação lícita e residência certa; III) comprovar capacidade técnica e aptidão psicológica.",
        pista: "Três incisos: idoneidade; ocupação e residência; capacidade técnica e aptidão psicológica.",
      },
      {
        termo: "Idoneidade",
        faz: "Prova-se com certidões negativas de antecedentes criminais da Justiça Federal, Estadual, Militar e Eleitoral, e com a demonstração de não estar respondendo a inquérito policial ou a processo criminal (art. 4º, I).",
        pista: "Responder a inquérito ou processo já impede a compra, mesmo sem condenação.",
      },
      {
        termo: "Capacidade técnica e aptidão psicológica",
        faz: "A capacidade técnica é atestada na forma do regulamento. A aptidão psicológica é atestada em laudo de psicólogo do quadro da PF ou credenciado por ela (art. 4º, III).",
      },
      {
        termo: "Autorização pessoal",
        faz: "O Sinarm expede a autorização de compra em nome do requerente e para a arma indicada. Ela é intransferível (art. 4º, §1º).",
      },
      {
        termo: "Munição",
        faz: "Quem tem arma registrada só pode comprar munição do calibre correspondente a ela, na quantidade do regulamento (art. 4º, §2º).",
      },
      {
        termo: "Comunicação da venda",
        faz: "A empresa que vende arma, acessório ou munição comunica a venda à autoridade competente e mantém banco de dados com as características da arma e a cópia dos documentos do comprador (art. 4º, §3º).",
        pista: "A empresa responde legalmente pelas mercadorias enquanto elas não forem vendidas (art. 4º, §4º).",
      },
      {
        termo: "Venda entre particulares",
        faz: "A venda de arma entre pessoas físicas depende de autorização do Sinarm (art. 4º, §5º).",
      },
      {
        termo: "Idade mínima: 25 anos",
        faz: "É proibido a menor de 25 anos comprar arma de fogo, salvo os integrantes das entidades dos incisos I, II, III, V, VI, VII e X do art. 6º (art. 28).",
        pista: "Um policial federal de 22 anos pode comprar. Um cidadão comum de 22 anos não pode.",
      },
      {
        termo: "Dispensa para agentes do Estado",
        faz: "Os integrantes das Forças Armadas, das polícias federais, estaduais e distritais e os militares dos estados estão dispensados dos requisitos dos incisos I, II e III do art. 4º, na forma do regulamento (art. 6º, §4º).",
      },
      {
        parte: "4. Tipos de arma",
        termo: "Quem classifica",
        faz: "A classificação legal, técnica e geral das armas de fogo e dos produtos controlados (inclusive os de uso proibido, restrito e permitido) é feita por ato do chefe do Poder Executivo federal, mediante proposta do Comando do Exército (art. 23).",
        pista: "A lei não traz a lista de calibres. Ela manda o regulamento definir. Por isso os crimes do Estatuto são normas penais em branco.",
      },
      {
        termo: "Uso permitido",
        faz: "As armas, munições e acessórios que o cidadão comum, cumprindo os requisitos, pode registrar. Os limites de potência ficam no decreto.",
      },
      {
        termo: "Uso restrito",
        faz: "Armas de maior potência ou de emprego típico das forças de segurança, como as automáticas. Só podem ser usadas por pessoas autorizadas pelo Exército.",
      },
      {
        termo: "Uso proibido",
        faz: "Armas cujo uso é vedado por tratados de que o País é parte, e armas dissimuladas, isto é, com aparência de objeto inofensivo (como uma caneta que dispara).",
        pista: "Arma proibida gera o crime mais grave do art. 16 (§2º, reclusão de 4 a 12 anos).",
      },
      {
        termo: "Acessório e munição",
        faz: "Os crimes do Estatuto falam em 'arma de fogo, acessório ou munição'. Ter só a munição, sem a arma, já pode configurar o crime.",
        pista: "O tipo de uso (permitido, restrito, proibido) da munição ou do acessório define o artigo aplicado.",
      },
      {
        parte: "5. Quem tem porte",
        termo: "Regra: porte proibido",
        faz: "É proibido o porte de arma de fogo em todo o território nacional, salvo nos casos de legislação própria e para as categorias da lista do art. 6º.",
        pista: "Legislação própria: magistrados e membros do MP têm porte pelas suas leis orgânicas, não pelo Estatuto.",
      },
      {
        termo: "Inciso I",
        faz: "Integrantes das Forças Armadas.",
      },
      {
        termo: "Inciso II",
        faz: "Integrantes dos órgãos dos incisos I a V do art. 144 da Constituição (PF, PRF, polícias civis, polícias militares e corpos de bombeiros militares; o inciso III, da polícia ferroviária federal, foi revogado pela EC 142/2026) e da Força Nacional de Segurança Pública.",
        pista: "A PRF está no inciso II: porte com validade nacional, mesmo fora de serviço.",
      },
      {
        termo: "Incisos III e IV (guardas municipais)",
        faz: "O texto da lei dava porte às guardas das capitais e dos municípios com mais de 500 mil habitantes (III), e só em serviço às guardas dos municípios entre 50 mil e 500 mil habitantes (IV).",
        pista: "O texto ainda está na lei, mas o critério de população caiu no STF (próximo item).",
      },
      {
        termo: "Guardas municipais no STF",
        faz: "Em 2021 o STF (ADC 38 e ADIs 5538 e 5948) declarou inconstitucional o critério de número de habitantes. Hoje todos os integrantes das guardas municipais têm direito a porte, em serviço e fora dele, qualquer que seja o tamanho do município.",
        pista: "Se a questão disser que guarda de município pequeno não tem porte, está desatualizada.",
      },
      {
        termo: "Inciso V",
        faz: "Agentes operacionais da agência federal de inteligência (ABIN) e agentes do departamento de segurança do Gabinete de Segurança Institucional da Presidência da República (GSI).",
      },
      {
        termo: "Inciso VI",
        faz: "Integrantes das polícias legislativas: a Polícia da Câmara dos Deputados, a Polícia do Senado Federal e, desde 2025, as polícias das Assembleias Legislativas (art. 27, §3º, art. 51, IV, e art. 52, XIII, da Constituição).",
      },
      {
        termo: "Inciso VII",
        faz: "Integrantes do quadro efetivo dos agentes e guardas prisionais, integrantes das escoltas de presos e as guardas portuárias.",
        pista: "A polícia penal foi criada por emenda constitucional, mas o Estatuto não foi adaptado. Por isso ela segue a regra dos agentes prisionais.",
      },
      {
        termo: "Inciso VIII",
        faz: "Empresas de segurança privada e de transporte de valores constituídas na forma da lei.",
      },
      {
        termo: "Inciso IX",
        faz: "Integrantes das entidades de desporto legalmente constituídas cujas atividades esportivas exijam arma de fogo, observada a legislação ambiental no que couber.",
        pista: "É a base dos CACs: colecionadores, atiradores e caçadores.",
      },
      {
        termo: "Inciso X",
        faz: "Integrantes das carreiras de Auditoria da Receita Federal (Auditor-Fiscal e Analista Tributário) e de Auditoria-Fiscal do Trabalho.",
        pista: "Porte só em serviço, mas com validade em todo o País.",
      },
      {
        termo: "Inciso XI",
        faz: "Tribunais do Poder Judiciário do art. 92 da Constituição e Ministérios Públicos da União e dos estados, só para servidores efetivos que estejam em funções de segurança, conforme regulamento do CNJ e do CNMP.",
      },
      {
        parte: "6. Regras de cada porte",
        termo: "Porte fora de serviço (§1º)",
        faz: "Os integrantes dos incisos I, II, III, V e VI podem portar arma particular ou da corporação mesmo fora de serviço.",
        pista: "Validade nacional para I, II, V e VI. A guarda municipal (III) não está na lista da validade nacional.",
      },
      {
        termo: "Agentes prisionais fora de serviço (§1º-B)",
        faz: "Os agentes e guardas prisionais do quadro efetivo podem portar arma fora de serviço se estiverem: I) em regime de dedicação exclusiva; II) sujeitos a formação funcional; III) subordinados a mecanismos de fiscalização e controle interno.",
        pista: "Guarda portuária: só em serviço. Agente prisional: também fora de serviço, com essas três condições.",
      },
      {
        termo: "Quem precisa comprovar aptidão (§2º)",
        faz: "Os integrantes dos incisos V, VI, VII e X dependem de comprovar capacidade técnica e aptidão psicológica (art. 4º, III) para ter o porte.",
        pista: "Lista para decorar: V, VI, VII e X (ABIN/GSI, polícias legislativas, prisionais e portuários, auditores).",
      },
      {
        termo: "Condições das guardas municipais (§3º)",
        faz: "O porte das guardas municipais depende de formação funcional em estabelecimento de ensino de atividade policial e de mecanismos de fiscalização e controle interno, sob supervisão do Ministério da Justiça.",
      },
      {
        termo: "Guardas de regiões metropolitanas (§7º)",
        faz: "Os integrantes das guardas municipais dos municípios que fazem parte de regiões metropolitanas têm porte quando em serviço.",
      },
      {
        termo: "Guarda municipal no decreto atual",
        faz: "O Decreto 11.615/2023 trata o porte da guarda municipal como funcional, com validade de 10 anos, dentro do estado do município, e permite o deslocamento até a residência em estado vizinho. Exige corregedoria e ouvidoria próprias e treinamento mínimo de tiro.",
      },
      {
        termo: "Segurança privada (art. 7º)",
        faz: "As armas dos empregados das empresas de segurança privada e de transporte de valores, e também das empresas e condomínios com serviço orgânico de segurança privada (Lei 14.967/2024), são de propriedade, responsabilidade e guarda da empresa. Só podem ser usadas em serviço. O registro e o porte são expedidos pela PF em nome da empresa.",
        pista: "Terminado o turno, o vigilante não leva a arma da empresa para casa.",
      },
      {
        termo: "Extravio na segurança privada (art. 7º, §1º)",
        faz: "O dono ou diretor responsável que deixa de registrar ocorrência policial e de comunicar à PF a perda, furto, roubo ou extravio de arma, acessório ou munição sob sua guarda, nas primeiras 24 horas, responde pelo crime do art. 13, parágrafo único.",
      },
      {
        termo: "Empregados da segurança privada (art. 7º, §§2º e 3º)",
        faz: "A empresa comprova os requisitos do art. 4º quanto aos empregados que vão portar arma, e atualiza a lista desses empregados no Sinarm a cada semestre.",
      },
      {
        termo: "Tribunais e MP (art. 7º-A)",
        faz: "As armas dos servidores de segurança do inciso XI são da instituição, usadas só em serviço, com registro e porte expedidos pela PF em nome da instituição. O porte não paga taxa. O presidente do tribunal ou o chefe do MP designa os servidores.",
        pista: "O texto limitava o porte a 50% dos servidores de segurança. Em dezembro de 2024 o STF declarou esse limite inconstitucional.",
      },
      {
        termo: "Requisitos e controle no art. 7º-A",
        faz: "Os servidores designados comprovam os requisitos do art. 4º e a formação funcional. A lista é atualizada a cada semestre no Sinarm, e o extravio é comunicado em 24 horas.",
      },
      {
        termo: "Entidades desportivas (art. 8º)",
        faz: "As armas usadas nas entidades desportivas seguem as condições de uso e armazenagem do órgão competente. Quem possui ou porta a arma responde pela guarda dela.",
      },
      {
        parte: "7. Porte pessoal e caçador",
        termo: "Porte de defesa pessoal (art. 10)",
        faz: "É o porte do cidadão comum. Vale para arma de uso permitido, é de competência da PF e só sai depois de autorização do Sinarm.",
      },
      {
        termo: "Requisitos do art. 10, §1º",
        faz: "Pode ter eficácia temporária e territorial limitada. O requerente precisa: I) demonstrar efetiva necessidade por atividade profissional de risco ou por ameaça à sua integridade física; II) cumprir o art. 4º; III) apresentar a documentação de propriedade e o registro da arma.",
      },
      {
        termo: "Perda automática (art. 10, §2º)",
        faz: "A autorização de porte perde a eficácia automaticamente se o portador for detido ou abordado embriagado ou sob efeito de substâncias químicas ou alucinógenas.",
        pista: "Só vale para o porte de defesa pessoal do art. 10. Não alcança os portes funcionais do art. 6º.",
      },
      {
        termo: "Porte do caçador de subsistência (art. 6º, §5º)",
        faz: "A PF concede porte, na categoria caçador para subsistência, ao morador de área rural, maior de 25 anos, que dependa da arma para o sustento alimentar da família.",
      },
      {
        termo: "Arma do caçador de subsistência",
        faz: "Uma arma de uso permitido, de tiro simples, com 1 ou 2 canos, de alma lisa e de calibre igual ou inferior a 16.",
        pista: "Documentos: identificação pessoal, comprovante de residência em área rural e atestado de bons antecedentes.",
      },
      {
        termo: "Desvio de uso pelo caçador (art. 6º, §6º)",
        faz: "O caçador de subsistência que dá outro uso à arma responde, conforme o caso, por porte ilegal ou por disparo de arma de fogo de uso permitido, sem prejuízo de outros crimes.",
      },
      {
        termo: "Segurança de estrangeiros (art. 9º)",
        faz: "Compete ao Ministério da Justiça autorizar o porte dos responsáveis pela segurança de estrangeiros em visita ou sediados no País.",
      },
      {
        termo: "CACs e competições (art. 9º)",
        faz: "Compete ao Comando do Exército o registro e o porte de trânsito de colecionadores, atiradores e caçadores, e de representantes estrangeiros em competição internacional oficial de tiro no País.",
        pista: "CAC transporta a arma com guia de tráfego, desmuniciada, com a munição acondicionada à parte. CAC não tem porte de defesa pessoal só por ser CAC.",
      },
      {
        termo: "Taxas e isenção (art. 11)",
        faz: "Registro, renovação, porte e expedição de segunda via pagam taxa. São isentos os integrantes dos incisos I a VII e X do art. 6º e o caçador de subsistência (§5º).",
      },
      {
        termo: "Credenciamento (art. 11-A)",
        faz: "O Ministério da Justiça disciplina o credenciamento, pela PF, dos instrutores de tiro e dos psicólogos que atestam capacidade técnica e aptidão psicológica.",
      },
      {
        parte: "8. Exército e controle",
        termo: "Convênios (art. 22)",
        faz: "O Ministério da Justiça pode celebrar convênios com os estados e o ente distrital para cumprir a lei.",
      },
      {
        termo: "Marcação da munição (art. 23, §§1º e 2º)",
        faz: "As embalagens de munição levam código de barras gravado na caixa. Para os órgãos do art. 6º, a munição também leva gravado no estojo (culote) o lote e a identificação do comprador.",
        pista: "Serve para rastrear a munição achada em cena de crime.",
      },
      {
        termo: "Dispositivo de segurança (art. 23, §3º)",
        faz: "As armas fabricadas no País precisam ter dispositivo de segurança e de identificação gravado no corpo da arma, conforme o regulamento.",
      },
      {
        termo: "Recarga de munição (art. 23, §4º)",
        faz: "As instituições de ensino policial, as guardas municipais e as empresas de segurança privada podem comprar insumos e máquinas de recarga de munição, só para abastecer as próprias atividades, com autorização (redação da Lei 14.967/2024).",
      },
      {
        termo: "Papel do Exército (art. 24)",
        faz: "O Comando do Exército autoriza e fiscaliza a produção, a exportação, a importação, o desembaraço alfandegário e o comércio de armas e produtos controlados, e cuida do registro e do porte de trânsito dos CACs.",
      },
      {
        termo: "Armas apreendidas (art. 25)",
        faz: "Depois do laudo pericial e quando não interessarem mais ao processo, as armas apreendidas são enviadas pelo juiz ao Comando do Exército em até 48 horas, para destruição ou doação aos órgãos de segurança pública ou às Forças Armadas.",
      },
      {
        termo: "Armas do tráfico (art. 25, §1º-A)",
        faz: "As armas e munições apreendidas por causa do tráfico de drogas, usadas na produção ou venda de drogas ou compradas com dinheiro do tráfico, depois de perdidas em favor da União e de perícia que ateste o bom estado, vão com prioridade para os órgãos de segurança pública e do sistema penitenciário da unidade da federação que fez a apreensão (Lei 13.886/2019).",
      },
      {
        termo: "Doação e armas guardadas em juízo (art. 25, §§1º a 5º)",
        faz: "As armas com parecer favorável à doação entram em relatório reservado trimestral para os órgãos interessados; o juiz decreta o perdimento em favor do órgão beneficiado, que cuida do transporte e do cadastro no Sinarm ou no Sigma. O Judiciário envia a cada semestre a relação das armas guardadas em juízo.",
      },
      {
        termo: "Simulacros e réplicas (art. 26)",
        faz: "São proibidos a fabricação, a venda, a comercialização e a importação de brinquedos, réplicas e simulacros de arma de fogo que com ela se possam confundir. Exceção: os destinados à instrução, ao adestramento ou à coleção de usuário autorizado.",
        pista: "É proibição administrativa, não crime. Andar com simulacro não é porte ilegal.",
      },
      {
        termo: "Arma restrita para civil (art. 27)",
        faz: "O Comando do Exército pode autorizar, excepcionalmente, a compra de arma de uso restrito.",
        pista: "Essa regra não se aplica às compras dos Comandos Militares.",
      },
      {
        termo: "Multas (art. 33)",
        faz: "Multa de R$ 100 mil a R$ 300 mil para a empresa de transporte (aéreo, rodoviário, ferroviário, marítimo, fluvial ou lacustre) que deliberadamente faça, facilite ou permita o transporte de arma ou munição sem autorização ou sem as normas de segurança, e para a empresa de produção ou comércio que faça publicidade que estimule o uso de armas, salvo em publicações especializadas.",
      },
      {
        termo: "Eventos e transporte (art. 34)",
        faz: "Os promotores de eventos em locais fechados com mais de 1.000 pessoas tomam as medidas para impedir a entrada de pessoas armadas, salvo os eventos garantidos pelo art. 5º, VI, da Constituição (cultos). As empresas de transporte internacional e interestadual de passageiros também devem impedir o embarque de pessoas armadas.",
      },
      {
        termo: "Banco de perfis balísticos (art. 34-A)",
        faz: "Incluído pelo Pacote Anticrime (Lei 13.964/2019). Guarda dados das armas, dos projéteis e dos estojos ligados a crimes. É gerido pela unidade oficial de perícia criminal e tem caráter sigiloso. É proibida a comercialização dos dados.",
      },
      {
        parte: "9. Entrega voluntária e transição",
        termo: "Portes antigos (art. 29)",
        faz: "As autorizações de porte que já existiam antes da lei expiraram 90 dias depois da publicação. Quem tinha porte podia renová-lo na PF, cumprindo os arts. 4º, 6º e 10.",
      },
      {
        termo: "Prazo de registro (art. 30)",
        faz: "Quem tinha arma de uso permitido sem registro podia pedir o registro até 31/12/2008, com documento de identificação, comprovante de residência e prova da origem lícita (ou declaração), sem taxa e sem os requisitos I a III do art. 4º.",
      },
      {
        termo: "Entrega a qualquer tempo (art. 31)",
        faz: "Quem comprou a arma regularmente pode entregá-la à PF a qualquer tempo, mediante recibo e indenização.",
      },
      {
        termo: "Entrega espontânea (art. 32)",
        faz: "O possuidor ou proprietário pode entregar a arma espontaneamente, mediante recibo. Presume-se a boa-fé, há indenização e fica extinta a punibilidade de eventual posse irregular daquela arma.",
        pista: "A extinção da punibilidade alcança a POSSE irregular, não o porte.",
      },
      {
        termo: "Abolitio criminis temporária",
        faz: "Os prazos de registro e entrega criaram um período em que a posse irregular não era punida. Para o STJ, a posse de arma de uso permitido ficou sem punição até 31/12/2009; a posse de arma de uso restrito ou com numeração raspada, só até 23/10/2005 (Súmula 513 do STJ).",
        pista: "O porte ilegal nunca entrou nessa abolição temporária.",
      },
      {
        termo: "Lei revogada e vigência (arts. 36 e 37)",
        faz: "O Estatuto revogou a Lei 9.437/1997, a lei de armas anterior, e entrou em vigor na data da publicação.",
      },
      {
        parte: "10. Posse irregular",
        termo: "Art. 12 (posse irregular de uso permitido)",
        faz: "Possuir ou manter sob guarda arma de fogo, acessório ou munição de uso permitido, em desacordo com a lei ou o regulamento, dentro da residência ou dependência dela, ou no local de trabalho, se for o titular ou responsável legal do estabelecimento. Pena: detenção de 1 a 3 anos e multa.",
        pista: "Posse = dentro de casa ou do próprio estabelecimento. Fora disso, é porte (art. 14).",
      },
      {
        termo: "Classificação do art. 12",
        faz: "Crime de perigo abstrato (não precisa provar perigo real), comum (qualquer pessoa comete), vago (a vítima é a coletividade) e norma penal em branco (o regulamento completa o que é 'em desacordo').",
        pista: "O bem protegido é a segurança pública e a paz social, não a integridade física de alguém.",
      },
      {
        termo: "Registro vencido na posse",
        faz: "Para o STJ, quem já registrou a arma de uso permitido e a mantém em casa com o registro vencido não comete o crime do art. 12. É só irregularidade administrativa: cabe apreensão da arma e multa.",
        pista: "Essa tese vale só para a posse de arma de uso permitido. Não vale para o porte (art. 14) nem para arma de uso restrito (art. 16).",
      },
      {
        termo: "Armas de tipos diferentes",
        faz: "Se no mesmo contexto são achadas armas de uso permitido e de uso restrito, o STF e o STJ entendem que há concurso formal de crimes (art. 12 ou 14 com o art. 16).",
        pista: "Várias armas do mesmo tipo, no mesmo contexto, formam um crime só; a quantidade pesa na pena.",
      },
      {
        termo: "Posse de munição",
        faz: "Guardar só a munição, sem a arma, já se encaixa no art. 12, porque o tipo fala em 'arma de fogo, acessório ou munição'.",
      },
      {
        termo: "Benefícios no art. 12",
        faz: "A pena mínima é de 1 ano, então cabe suspensão condicional do processo (Lei 9.099/1995, art. 89). A pena máxima não passa de 4 anos, então o delegado pode arbitrar fiança (CPP, art. 322).",
      },
      {
        parte: "11. Omissão de cautela",
        termo: "Art. 13, caput",
        faz: "Deixar de observar as cautelas necessárias para impedir que menor de 18 anos ou pessoa com deficiência mental se apodere de arma de fogo que esteja sob sua posse ou que seja de sua propriedade. Pena: detenção de 1 a 2 anos e multa.",
      },
      {
        termo: "Natureza do caput",
        faz: "É o único crime culposo do Estatuto: a falha é de cuidado (negligência). É crime próprio: só o dono ou o possuidor da arma comete.",
        pista: "Só se consuma se o menor ou a pessoa com deficiência mental efetivamente se apoderar da arma. A mera possibilidade não basta.",
      },
      {
        termo: "Só arma de fogo",
        faz: "O caput do art. 13 fala apenas em arma de fogo. Deixar munição ou acessório ao alcance da criança não se encaixa nesse crime.",
      },
      {
        termo: "Se houver acidente",
        faz: "Se a criança se fere ou fere alguém com a arma, o dono pode responder também por outros crimes, como lesão corporal ou homicídio culposo.",
      },
      {
        termo: "Art. 13, parágrafo único",
        faz: "Nas mesmas penas incorrem o dono ou o diretor responsável de empresa de segurança e transporte de valores que deixam de registrar ocorrência policial e de comunicar à PF a perda, furto, roubo ou extravio de arma, acessório ou munição sob sua guarda, nas primeiras 24 horas depois do fato.",
      },
      {
        termo: "Natureza do parágrafo único",
        faz: "Crime omissivo e doloso, próprio (só o dono ou diretor da empresa) e 'a prazo': só se consuma quando passam as 24 horas sem a comunicação. Aqui entram arma, acessório e munição.",
        pista: "Parte da doutrina conta as 24 horas a partir de quando o responsável fica sabendo do fato.",
      },
      {
        termo: "Menor potencial ofensivo",
        faz: "Como a pena máxima do art. 13 é de 2 anos, ele é infração de menor potencial ofensivo e segue o JECrim (Lei 9.099/1995).",
      },
      {
        parte: "12. Porte ilegal",
        termo: "Art. 14 (porte ilegal de uso permitido)",
        faz: "Portar, deter, adquirir, fornecer, receber, ter em depósito, transportar, ceder (mesmo de graça), emprestar, remeter, empregar, manter sob guarda ou ocultar arma de fogo, acessório ou munição de uso permitido, sem autorização e em desacordo com a lei ou o regulamento. Pena: reclusão de 2 a 4 anos e multa.",
        pista: "Tipo misto alternativo: praticar vários verbos no mesmo contexto é um crime só.",
      },
      {
        termo: "Posse × porte",
        faz: "Na posse (art. 12), a arma fica parada em casa ou no próprio estabelecimento. No porte (art. 14), a pessoa leva ou mantém a arma em outro lugar: rua, carro, bolsa, local de trabalho de outra pessoa.",
      },
      {
        termo: "Arma desmuniciada",
        faz: "Para o STF e o STJ, o porte se consuma mesmo com a arma descarregada. O crime é de perigo abstrato.",
      },
      {
        termo: "Precisa de perícia?",
        faz: "Não. Para condenar por posse ou porte, não é necessário apreender e periciar a arma (STJ). Os arts. 12, 14 e 16 são crimes de mera conduta.",
      },
      {
        termo: "Arma que não dispara",
        faz: "Se houver laudo pericial mostrando que a arma (e as munições) é totalmente incapaz de disparar, a conduta é atípica: é crime impossível por ineficácia absoluta do meio.",
        pista: "Arma só com defeito parcial, que ainda dispara, continua sendo crime.",
      },
      {
        termo: "Fiança no art. 14 (ADI 3112)",
        faz: "O parágrafo único do art. 14 dizia que o crime era inafiançável, salvo arma registrada em nome do agente. O STF declarou esse parágrafo inconstitucional. O porte ilegal admite fiança.",
        pista: "Pena máxima de 4 anos: o próprio delegado pode arbitrar a fiança.",
      },
      {
        termo: "Policial com arma sem registro",
        faz: "O STJ decidiu que o policial que, mesmo autorizado a portar arma pela função, possui ou porta arma particular sem registro no órgão competente comete crime (arts. 12 ou 14).",
        pista: "Ter porte funcional não dispensa o registro da arma particular.",
      },
      {
        termo: "Conselheiro de tribunal de contas",
        faz: "Para o STJ, o conselheiro de tribunal de contas do estado tem as mesmas prerrogativas da magistratura, inclusive o porte de arma. Por isso não comete o crime ao portar arma.",
      },
      {
        termo: "Registro de cautela vencido no porte",
        faz: "Portar arma com registro ou cautela vencida continua sendo crime. A tese do registro vencido só serve para a posse em casa (art. 12).",
      },
      {
        termo: "Porte de munição",
        faz: "Portar só munição, sem arma, também é crime do art. 14 (ou do art. 16, se for de uso restrito).",
      },
      {
        parte: "13. Disparo",
        termo: "Art. 15 (disparo de arma de fogo)",
        faz: "Disparar arma de fogo ou acionar munição em lugar habitado ou nas suas adjacências, em via pública ou em direção a ela, desde que a conduta não tenha como finalidade a prática de outro crime. Pena: reclusão de 2 a 4 anos e multa.",
      },
      {
        termo: "Crime subsidiário",
        faz: "O art. 15 só se aplica se o disparo não tiver a finalidade de outro crime. Se o tiro era para matar alguém, a pessoa responde por homicídio (tentado ou consumado), não pelo art. 15.",
      },
      {
        termo: "Onde precisa ocorrer",
        faz: "Em lugar habitado ou nas suas adjacências, ou em via pública ou na direção dela. Disparo em local ermo, longe de casas e de vias, não configura o crime.",
      },
      {
        termo: "Perigo abstrato",
        faz: "Para o STJ, o disparo é crime de perigo abstrato: não é preciso provar que alguém correu risco real. Consuma-se com o disparo.",
      },
      {
        termo: "Acionar munição",
        faz: "O crime também alcança quem aciona a munição sem arma (por exemplo, detonando o cartucho de outro jeito) nos locais previstos.",
      },
      {
        termo: "Fiança no art. 15",
        faz: "O parágrafo único do art. 15 (inafiançável) também foi declarado inconstitucional pelo STF na ADI 3112.",
        pista: "Para o STF, esses crimes de mera conduta não podem ser igualados a hediondos, tortura, tráfico e terrorismo.",
      },
      {
        parte: "14. Uso restrito e proibido",
        termo: "Art. 16, caput",
        faz: "Possuir, deter, portar, adquirir, fornecer, receber, ter em depósito, transportar, ceder (mesmo de graça), emprestar, remeter, empregar, manter sob guarda ou ocultar arma de fogo, acessório ou munição de uso restrito, sem autorização e em desacordo com a lei ou o regulamento. Pena: reclusão de 3 a 6 anos e multa.",
        pista: "Para arma de uso restrito, posse e porte estão no MESMO artigo (16). Para arma de uso permitido, estão separados (12 e 14).",
      },
      {
        termo: "§1º, I — suprimir ou alterar marca",
        faz: "Suprimir ou alterar marca, numeração ou qualquer sinal de identificação de arma de fogo ou artefato.",
        pista: "Vale também para quem raspa o emblema do fabricante, não só o número de série.",
      },
      {
        termo: "§1º, II — modificar a arma",
        faz: "Modificar as características da arma para torná-la equivalente a arma de uso proibido ou restrito, ou para dificultar ou induzir a erro a autoridade policial, o perito ou o juiz.",
        pista: "Exemplo: armeiro que transforma uma arma semiautomática em automática.",
      },
      {
        termo: "§1º, III — explosivo ou incendiário",
        faz: "Possuir, deter, fabricar ou empregar artefato explosivo ou incendiário sem autorização ou em desacordo com a lei ou o regulamento.",
        pista: "Precisa ter considerável poder de destruição. Fogos de festa comuns não entram.",
      },
      {
        termo: "Granada de gás",
        faz: "Para o STJ, granada de gás lacrimogêneo ou de pimenta não é artefato explosivo para o art. 16, §1º, III, porque não projeta fragmentos perigosos. Portá-la é atípico nesse inciso.",
      },
      {
        termo: "§1º, IV — numeração raspada",
        faz: "Portar, possuir, adquirir, transportar ou fornecer arma de fogo com numeração, marca ou qualquer sinal de identificação raspado, suprimido ou adulterado.",
        pista: "Vale para qualquer arma, inclusive de uso permitido: um revólver comum com número raspado leva ao art. 16, §1º, IV, e não ao art. 12 ou 14. Se a arma for de uso proibido, aplica-se o §2º.",
      },
      {
        termo: "§1º, V — arma para criança ou adolescente",
        faz: "Vender, entregar ou fornecer, mesmo de graça, arma de fogo, acessório, munição ou explosivo a criança ou adolescente.",
        pista: "Para arma de fogo, munição e explosivo vale o Estatuto (art. 16, §1º, V). O art. 242 do ECA sobra para as demais armas, como faca ou arma branca.",
      },
      {
        termo: "§1º, VI — munição e explosivo",
        faz: "Produzir, recarregar ou reciclar munição ou explosivo sem autorização legal, ou adulterar munição ou explosivo de qualquer forma.",
      },
      {
        termo: "Mesmas penas no §1º",
        faz: "Todas as condutas do §1º (I a VI) têm a mesma pena do caput: reclusão de 3 a 6 anos e multa.",
      },
      {
        termo: "§2º — arma de uso proibido",
        faz: "Se as condutas do caput ou do §1º envolverem arma de fogo de uso proibido, a pena é de reclusão de 4 a 12 anos (Pacote Anticrime, Lei 13.964/2019).",
        pista: "Proibida = vedada por tratados de que o País é parte, ou dissimulada (aparência de objeto inofensivo).",
      },
      {
        parte: "15. Comércio ilegal",
        termo: "Art. 17 (comércio ilegal de arma de fogo)",
        faz: "Adquirir, alugar, receber, transportar, conduzir, ocultar, ter em depósito, desmontar, montar, remontar, adulterar, vender, expor à venda ou de qualquer forma utilizar, em proveito próprio ou alheio, no exercício de atividade comercial ou industrial, arma de fogo, acessório ou munição, sem autorização ou em desacordo com a lei ou o regulamento. Pena: reclusão de 6 a 12 anos e multa.",
        pista: "Antes do Pacote Anticrime, a pena era de 4 a 8 anos.",
      },
      {
        termo: "Crime próprio",
        faz: "Só comete o art. 17 quem age no exercício de atividade comercial ou industrial.",
        pista: "'Conduzir' arma, por si só, é porte. Se a pessoa conduz a arma no exercício de atividade comercial, é comércio ilegal.",
      },
      {
        termo: "Atividade comercial equiparada (§1º)",
        faz: "Equipara-se à atividade comercial ou industrial qualquer forma de prestação de serviço, fabricação ou comércio irregular ou clandestino, inclusive o feito dentro de casa.",
        pista: "O armeiro clandestino que conserta armas em casa comete o art. 17.",
      },
      {
        termo: "Agente policial disfarçado (§2º)",
        faz: "Incorre na mesma pena quem vende ou entrega arma, acessório ou munição, sem autorização, a agente policial disfarçado, quando há elementos probatórios razoáveis de conduta criminal preexistente.",
        pista: "Incluído pelo Pacote Anticrime. Evita a alegação de flagrante preparado e de crime impossível.",
      },
      {
        termo: "Disfarçado × infiltrado",
        faz: "O agente disfarçado só esconde a sua condição de policial para flagrar quem já vinha praticando o crime. Não é o agente infiltrado da Lei 12.850/2013, que entra na organização criminosa com autorização judicial.",
        pista: "O disfarce fica entre a campana (só observar) e a infiltração (entrar no grupo).",
      },
      {
        parte: "16. Tráfico internacional",
        termo: "Art. 18 (tráfico internacional de arma de fogo)",
        faz: "Importar, exportar ou favorecer a entrada ou a saída do território nacional, a qualquer título, de arma de fogo, acessório ou munição, sem autorização da autoridade competente. Pena: reclusão de 8 a 16 anos e multa.",
        pista: "O Pacote Anticrime dobrou a pena, que antes era de 4 a 8 anos.",
      },
      {
        termo: "Agente disfarçado na importação (parágrafo único)",
        faz: "Incorre na mesma pena quem vende ou entrega arma, acessório ou munição, em operação de importação, sem autorização, a agente policial disfarçado, quando há elementos probatórios razoáveis de conduta criminal preexistente.",
      },
      {
        termo: "Não vira contrabando",
        faz: "Qualquer que seja a quantidade de armas, acessórios ou munições, o STJ não admite desclassificar o tráfico internacional (art. 18) para contrabando (Código Penal, art. 334-A). Vale o princípio da especialidade.",
      },
      {
        termo: "Justiça Federal",
        faz: "O tráfico internacional de arma é julgado pela Justiça Federal (Constituição, art. 109, V), porque é crime previsto em tratado internacional de que o País é parte e tem execução que começa ou termina no exterior.",
      },
      {
        termo: "Prova da internacionalidade",
        faz: "Para o STJ, não basta a arma ser de fabricação estrangeira. É preciso provar que a conduta da pessoa envolveu a entrada ou a saída do País.",
        pista: "Sem essa prova, a pessoa flagrada com arma estrangeira responde por posse ou porte (arts. 12, 14 ou 16).",
      },
      {
        termo: "Colete à prova de balas importado",
        faz: "Importar colete à prova de balas sem autorização configura contrabando (Código Penal, art. 334-A), e não o art. 18, porque colete não é arma, acessório nem munição.",
      },
      {
        parte: "17. Aumentos de pena",
        termo: "Art. 19 (arma restrita ou proibida)",
        faz: "Nos crimes dos arts. 17 e 18, a pena aumenta de metade se a arma de fogo, o acessório ou a munição for de uso proibido ou restrito.",
        pista: "O art. 19 vale só para comércio ilegal (17) e tráfico internacional (18).",
      },
      {
        termo: "Art. 20 (agente de segurança ou reincidente)",
        faz: "Nos crimes dos arts. 14, 15, 16, 17 e 18, a pena aumenta de metade se: I) o crime for praticado por integrante dos órgãos e empresas dos arts. 6º, 7º e 8º; ou II) o agente for reincidente específico em crimes dessa natureza.",
        pista: "O art. 20 não se aplica à posse irregular (12) nem à omissão de cautela (13).",
      },
      {
        termo: "Majorante, não qualificadora",
        faz: "A reincidência específica do art. 20, II, incluída pelo Pacote Anticrime, é causa de aumento de pena (metade). Não é qualificadora e não cria crime novo.",
      },
      {
        termo: "Policial que comete porte ilegal",
        faz: "Um policial (órgão do art. 6º) que porta arma de forma ilegal responde pelo art. 14 ou 16 com a pena aumentada de metade (art. 20, I).",
      },
      {
        termo: "Art. 21 (liberdade provisória)",
        faz: "Dizia que os crimes dos arts. 16, 17 e 18 não admitiam liberdade provisória. O STF declarou esse artigo inconstitucional (ADI 3112).",
      },
      {
        termo: "Art. 21-A (arma e drogas)",
        faz: "Nos crimes dos arts. 12, 14 e 16, a pena aumenta de 2/3 se o crime for praticado em concurso com crime da Lei de Drogas (Lei 11.343/2006), se estiver diretamente ligado ao comércio ilícito de drogas, ou se a arma tiver sido usada para garantir o sucesso da venda de drogas.",
        pista: "Incluído pela Lei 15.358/2026, conhecida como Lei Antifacção.",
      },
      {
        termo: "Tráfico não absorve a arma",
        faz: "Com o art. 21-A, o crime de tráfico não absorve a posse ou o porte da arma. As penas se somam (concurso material), e a do crime de arma ainda sobe 2/3.",
      },
      {
        termo: "Resumo dos aumentos",
        faz: "Art. 19: metade, só nos arts. 17 e 18. Art. 20: metade, nos arts. 14 a 18. Art. 21-A: dois terços, nos arts. 12, 14 e 16.",
      },
      {
        parte: "18. Hediondos e insignificância",
        termo: "Crimes hediondos do Estatuto",
        faz: "Desde o Pacote Anticrime (Lei 13.964/2019), são hediondos: a posse ou o porte ilegal de arma de fogo de uso proibido (art. 16, §2º), o comércio ilegal de arma de fogo (art. 17) e o tráfico internacional de arma de fogo, acessório ou munição (art. 18).",
      },
      {
        termo: "Uso restrito não é hediondo",
        faz: "Antes do Pacote Anticrime, a posse ou o porte de arma de uso restrito era hediondo. Hoje, com a separação do §2º, só a arma de uso PROIBIDO torna o art. 16 hediondo.",
      },
      {
        termo: "Efeito de ser hediondo",
        faz: "Os crimes hediondos são inafiançáveis e não admitem anistia, graça nem indulto (Lei 8.072/1990).",
      },
      {
        termo: "Insignificância: regra",
        faz: "Em regra, não se aplica o princípio da insignificância aos crimes de posse e porte de arma ou munição, porque são crimes de perigo abstrato contra a segurança pública.",
      },
      {
        termo: "Insignificância: exceção",
        faz: "O STF e o STJ admitem, excepcionalmente, a insignificância quando a pessoa tem pequena quantidade de munição, desacompanhada de arma apta a dispará-la.",
        pista: "Na prova, só marque atipicidade se a questão deixar claro que a munição é pouca E que não havia arma. Munição com arma: crime.",
      },
      {
        termo: "Crimes de perigo abstrato",
        faz: "Os arts. 12, 14, 15 e 16 são de perigo abstrato: o risco é presumido pela lei. Por isso não é preciso provar que alguém foi colocado em perigo.",
      },
      {
        parte: "19. Na abordagem da PRF",
        termo: "Arma no carro sem porte",
        faz: "Arma no veículo, sem autorização de porte, é porte ilegal (art. 14, ou art. 16 se for de uso restrito), mesmo que a arma esteja registrada e mesmo que esteja descarregada.",
        pista: "O CRAF só autoriza manter a arma em casa ou no próprio estabelecimento.",
      },
      {
        termo: "Caminhoneiro com arma na cabine",
        faz: "O STJ não considera a cabine do caminhão como residência nem local de trabalho. Arma ali, sem porte, é porte ilegal.",
      },
      {
        termo: "Numeração raspada no veículo",
        faz: "Arma com número de série raspado leva ao art. 16, §1º, IV (3 a 6 anos), mesmo que seja um revólver de uso permitido. Se for arma de uso proibido, art. 16, §2º.",
      },
      {
        termo: "Portador do art. 10 embriagado",
        faz: "Quem tem porte de defesa pessoal (art. 10) e é abordado embriagado ou sob efeito de substâncias perde automaticamente a eficácia do porte. A arma passa a estar com a pessoa sem autorização válida.",
        pista: "Além disso, o condutor responde pelas regras do CTB sobre álcool (infração e, conforme o caso, crime).",
      },
      {
        termo: "CAC em trânsito",
        faz: "Colecionador, atirador ou caçador transporta a arma com guia de tráfego, desmuniciada e com a munição acondicionada à parte. Ser CAC não dá porte de defesa pessoal.",
        pista: "Fora do que a guia permite, a situação pode configurar porte ilegal.",
      },
      {
        termo: "Vigilante fora do serviço",
        faz: "A arma da empresa de segurança só pode ser usada em serviço. Fora dele, o vigilante não tem porte daquela arma.",
      },
      {
        termo: "Arma vinda da fronteira",
        faz: "Se houver prova de que a pessoa trouxe a arma ou a munição do exterior, o crime é o tráfico internacional (art. 18), julgado pela Justiça Federal. Sem essa prova, posse ou porte.",
      },
      {
        termo: "Munição solta no veículo",
        faz: "Munição sem a arma também é porte ilegal (art. 14 ou 16). Só em pequena quantidade e sem arma apta o juiz pode reconhecer a insignificância.",
      },
      {
        termo: "Simulacro no veículo",
        faz: "Réplica ou simulacro de arma é proibido pelo art. 26, mas portá-lo não é crime do Estatuto.",
      },
      {
        termo: "Arma junto com droga",
        faz: "Arma encontrada junto com droga destinada à venda: crime de arma com aumento de 2/3 (art. 21-A) somado ao tráfico (concurso material).",
      },
      {
        termo: "Fiança no flagrante",
        faz: "Nos crimes dos arts. 12, 13, 14 e 15, a pena máxima não passa de 4 anos, então o delegado pode arbitrar fiança (CPP, art. 322). No art. 16, a pena máxima passa de 4 anos e a fiança fica com o juiz. Nos crimes hediondos (art. 16, §2º, e arts. 17 e 18), não cabe fiança.",
      },
      {
        parte: "20. Pegadinhas de prova",
        termo: "Detenção ou reclusão?",
        faz: "Só os arts. 12 (posse irregular) e 13 (omissão de cautela) têm pena de detenção. Todos os outros crimes do Estatuto têm reclusão.",
      },
      {
        termo: "Penas em ordem",
        faz: "Art. 13: 1 a 2 anos. Art. 12: 1 a 3. Arts. 14 e 15: 2 a 4. Art. 16: 3 a 6. Art. 16, §2º: 4 a 12. Art. 17: 6 a 12. Art. 18: 8 a 16.",
      },
      {
        termo: "Crime culposo",
        faz: "Só o caput do art. 13 é culposo. O parágrafo único do art. 13 e todos os demais crimes são dolosos.",
      },
      {
        termo: "Dispositivos derrubados pelo STF",
        faz: "Na ADI 3112, o STF declarou inconstitucionais os parágrafos únicos dos arts. 14 e 15 (inafiançabilidade) e o art. 21 (proibição de liberdade provisória).",
      },
      {
        termo: "Registro vencido",
        faz: "Atípico só na posse de arma de uso permitido em casa (art. 12). Porte com registro vencido continua crime.",
      },
      {
        termo: "Quem registra e quem dá porte",
        faz: "Arma de uso permitido: registro e porte pela PF, com autorização do Sinarm. Arma de uso restrito: registro no Comando do Exército.",
      },
      {
        termo: "Idade para comprar",
        faz: "25 anos, salvo integrantes dos incisos I, II, III, V, VI, VII e X do art. 6º.",
      },
      {
        termo: "Guarda municipal",
        faz: "Pelo STF, todas as guardas municipais têm porte, em serviço e fora dele, sem o critério de número de habitantes que ainda aparece no texto da lei.",
      },
      {
        termo: "Perda automática do porte",
        faz: "Embriaguez ou efeito de substâncias na abordagem cassa automaticamente só o porte de defesa pessoal do art. 10.",
      },
      {
        termo: "Arma para criança",
        faz: "Arma de fogo, munição ou explosivo para criança ou adolescente: art. 16, §1º, V, do Estatuto. Outras armas (como faca): art. 242 do ECA.",
      },
      {
        termo: "Referendo",
        faz: "O referendo de 2005 rejeitou a proibição do comércio de armas. O art. 35 não produz efeito, e o comércio segue permitido nas condições da lei.",
      },
    ],
    cuidado:
      "Os erros mais comuns: confundir posse (casa ou próprio estabelecimento, art. 12) com porte (qualquer outro lugar, art. 14); esquecer que arma de uso restrito tem posse e porte no mesmo art. 16; achar que posse ou porte de arma de uso restrito é hediondo (só a de uso proibido, além dos arts. 17 e 18); aplicar o aumento do art. 20 aos arts. 12 e 13; achar que registro vencido afasta o porte ilegal (só afasta a posse); esquecer que numeração raspada leva ao art. 16 mesmo em arma permitida; e cobrar como válidos os parágrafos únicos dos arts. 14 e 15 e o art. 21, derrubados pelo STF. Novidade de 2026: aumento de 2/3 nos arts. 12, 14 e 16 quando a arma está ligada ao tráfico de drogas (art. 21-A).",
  },
  questoes: [],
};

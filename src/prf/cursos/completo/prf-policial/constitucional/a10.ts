import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-10",
  resumo: {
    ideia:
      "No presidencialismo, o Presidente é ao mesmo tempo Chefe de Estado e Chefe de Governo. Ele tem mandato fixo e responde por seus atos, com regras próprias de processo. São 18 blocos: forma e sistema de governo, funções do Executivo, requisitos e eleição, posse e mandato, impedimento e vacância, substituição e sucessão, atribuições (administração, processo legislativo, relações internacionais e segurança, nomeações), delegação, imunidades, autorização da Câmara, crime comum, crime de responsabilidade, réu na linha sucessória, Vice e Ministros, e os Conselhos da República e de Defesa Nacional.",
    itens: [
      {
        parte: "1. Forma e sistema de governo",
        termo: "República",
        faz: "Temporariedade, eletividade e responsabilidade do governante. Monarquia é o oposto. Temporariedade: o chefe cumpre mandato com prazo. Eletividade: há eleição para escolhê-lo. Responsabilidade: ele presta contas. República vem de “coisa pública” e favorece a democracia, pela eleição e pela prestação de contas.",
        pista: "Monarquia: vitaliciedade (governa enquanto viver ou puder), hereditariedade (sucessão pelos herdeiros) e irresponsabilidade (o monarca não responde politicamente). Desde o século XVIII existem monarquias constitucionais, com limites jurídicos ao poder do monarca. O Brasil é república federativa: forma de Estado = federação; forma de governo = república.",
      },
      {
        termo: "Forma × sistema de governo",
        faz: "Forma de governo: república ou monarquia (como se organizam as instituições do poder). Sistema de governo: presidencialismo ou parlamentarismo (como se relacionam os Poderes, sobretudo Executivo e Legislativo). Forma de Estado: unitário ou federal. O Brasil adota o presidencialismo.",
        pista: "Pegadinha: presidencialismo é sistema de governo, e não forma de governo. Desde a República, o Brasil só foi parlamentarista de setembro de 1961 a janeiro de 1963.",
      },
      {
        termo: "Presidencialismo",
        faz: "Surgiu no fim do século XVIII. Características: a) chefia do Executivo unipessoal: o Presidente é Chefe de Estado (relações internacionais) e Chefe de Governo (políticas públicas e administração federal); b) independência entre Legislativo e Executivo: o Presidente pode ser eleito sem maioria no Parlamento e não interfere no mandato dos parlamentares; c) mandato por tempo determinado.",
        pista: "O Legislativo não pode encurtar o mandato à vontade. No Brasil, a única forma de o Legislativo tirar o Presidente do cargo é a condenação por crime de responsabilidade (impeachment). A eleição direta dá grande legitimidade popular ao Presidente, vista como vantagem do sistema.",
      },
      {
        termo: "Parlamentarismo",
        faz: "Tem origem medieval, em monarquia europeia (século XI). Características: a) chefia dual: Chefe de Estado (monarca ou Presidente) e Chefe de Governo (Primeiro-Ministro) são pessoas diferentes; b) interdependência: o Primeiro-Ministro e o Gabinete saem do Parlamento e só ficam enquanto tiverem o apoio dele; c) mandato por prazo indeterminado.",
        pista: "O Parlamento pode destituir o Primeiro-Ministro, e o Primeiro-Ministro pode dissolver o Parlamento e convocar eleições extraordinárias. Vantagens: relação mais harmoniosa entre os Poderes, maior governabilidade e troca simples do Governo em crise política, o que não é possível no presidencialismo.",
      },
      {
        parte: "2. Funções do Poder Executivo",
        termo: "Chefia de Estado e chefia de Governo",
        faz: "A função típica do Executivo é a função executiva: chefia de Governo, chefia de Estado e chefia da Administração Pública. Chefia de Estado: atribuições simbólicas e diplomáticas, representa o Estado no plano internacional. Chefia de Governo: formula e conduz as políticas públicas internas e o funcionamento das instituições.",
        pista: "As duas chefias podem estar com pessoas diferentes (como no parlamentarismo). No Brasil, as duas estão com o Presidente da República. A doutrina divide a função executiva em função de governo (decisão política) e função administrativa (prestação de serviço público).",
      },
      {
        termo: "Funções atípicas do Executivo",
        faz: "Função legislativa: edita medidas provisórias, leis delegadas e decretos autônomos. Função de julgamento: no contencioso administrativo (ex.: decide um processo administrativo disciplinar).",
        pista: "Para a doutrina majoritária, o Executivo não exerce função jurisdicional. Parte da doutrina aponta uma proeminência do Executivo sobre os demais Poderes na realidade política brasileira.",
      },
      {
        parte: "3. Requisitos e eleição do Presidente",
        termo: "Requisitos para ser Presidente",
        faz: "Art. 76: o Poder Executivo é exercido pelo Presidente da República, auxiliado pelos Ministros de Estado. Requisitos: a) brasileiro nato (art. 12, § 3º); b) alistamento eleitoral; c) pleno gozo dos direitos políticos; d) idade mínima de 35 anos, comprovada na data da posse; e) não ter inelegibilidade prevista na CF; f) filiação partidária.",
      },
      {
        termo: "Sistema majoritário",
        faz: "Puro ou simples: eleito quem tem mais votos (maioria simples). Usado para Senadores e para Prefeitos de Municípios com até 200 mil eleitores. De dois turnos: eleito quem tem maioria absoluta dos votos válidos (mais da metade). Usado para Presidente, Governadores e Prefeitos de Municípios com mais de 200 mil eleitores.",
        pista: "Votos válidos não contam os brancos nem os nulos.",
      },
      {
        termo: "Eleição presidencial (art. 77)",
        faz: "Presidente e Vice são eleitos juntos, no primeiro domingo de outubro (1º turno) e no último domingo de outubro (2º turno, se houver), do ano anterior ao fim do mandato. A eleição do Presidente importa a do Vice registrado com ele. É eleito quem, registrado por partido, obtém a maioria absoluta dos votos, sem contar brancos e nulos.",
        pista: "No 2º turno concorrem os dois mais votados; empate no segundo lugar: vai o mais idoso. No 2º turno vence quem tem a maioria dos votos válidos. A CF de 1946 elegia Presidente e Vice separadamente, o que gerou chapas de posições opostas e uma crise que levou ao parlamentarismo em 1961.",
      },
      {
        termo: "Morte ou desistência antes do 2º turno",
        faz: "Se, antes do 2º turno, ocorrer morte, desistência ou impedimento legal de candidato, convoca-se, entre os remanescentes, o de maior votação. Empate entre os remanescentes: o mais idoso.",
        pista: "Cuidado: não se chama o Vice do candidato que saiu; chama-se o terceiro colocado do 1º turno.",
      },
      {
        parte: "4. Posse e mandato",
        termo: "Posse",
        faz: "Se em 10 dias o eleito não assumir, sem força maior, o cargo é declarado vago. Desde a EC 111/2021, Presidente e Vice tomam posse em sessão conjunta do Congresso Nacional, em 5 de janeiro, com o compromisso de manter, defender e cumprir a Constituição, observar as leis, promover o bem geral do povo brasileiro e sustentar a união, a integridade e a independência do Brasil (art. 78).",
      },
      {
        termo: "As seis situações da posse",
        faz: "Sem força maior, depois de 10 dias: a) nenhum dos dois comparece: vacância dos dois cargos e novas eleições; b) só o Presidente falta: o Vice assume e exerce o mandato inteiro sem Vice; c) só o Vice falta: o Presidente governa todo o mandato sem Vice.",
        pista: "Com força maior: d) os dois faltam: a posse é adiada até cessar o motivo; e) só o Presidente falta: o Vice toma posse e assume interinamente até cessar o motivo; f) só o Vice falta: o Presidente toma posse e governa sem Vice até cessar o motivo.",
      },
      {
        termo: "Mandato",
        faz: "Quatro anos, com início em 5 de janeiro do ano seguinte ao da eleição. Uma reeleição seguida é permitida. Art. 82: o mandato do Presidente da República é de 4 anos e terá início em 5 de janeiro do ano seguinte ao de sua eleição. Antes da EC 111/2021, a posse era em 1º de janeiro.",
        pista: "A nova data só vale a partir das eleições de 2026: o eleito em 2022 tomou posse em 1º de janeiro de 2023, e o mandato vai até a posse do sucessor, em 5 de janeiro de 2027. A mesma pessoa pode ter mais de 2 mandatos, desde que não sejam consecutivos; seguidos, no máximo 2.",
      },
      {
        parte: "5. Impedimento e vacância",
        termo: "Impedimento × vacância",
        faz: "Impedimento é afastamento temporário (ex.: viagem ao exterior): o Vice substitui. Vacância é afastamento definitivo (ex.: morte ou condenação por crime de responsabilidade): o Vice sucede.",
      },
      {
        termo: "Hipóteses de vacância",
        faz: "a) não assumir em 10 dias da data da posse, salvo força maior; b) morte, renúncia, perda ou suspensão dos direitos políticos e perda da nacionalidade brasileira; c) condenação por crime de responsabilidade (pelo Senado) ou comum (pelo STF); d) ausência do País por mais de 15 dias sem licença do Congresso Nacional.",
        pista: "Condenado por crime de responsabilidade, o Presidente perde o cargo e fica inabilitado por 8 anos para função pública.",
      },
      {
        termo: "Ausência do País (art. 83)",
        faz: "Presidente e Vice não podem, sem licença do Congresso Nacional, ausentar-se do País por mais de 15 dias, sob pena de perda do cargo. Com licença, podem viajar por mais tempo.",
        pista: "Governador: pela simetria, a Constituição Estadual só pode exigir licença da Assembleia para ausência acima de 15 dias. É inconstitucional exigir licença para sair do País por qualquer prazo, pois a Constituição Estadual não pode criar interferências entre Poderes que não estejam no modelo federal (ADI 738 e ADI 3046).",
      },
      {
        parte: "6. Substituição e sucessão",
        termo: "Substituição",
        faz: "O Vice substitui e sucede. Presidente da Câmara, do Senado e do STF só substituem, nessa ordem. Art. 79: substituirá o Presidente, no caso de impedimento, e suceder-lhe-á, no de vaga, o Vice-Presidente. Art. 80: em impedimento ou vacância dos dois cargos, são chamados sucessivamente o Presidente da Câmara dos Deputados, o do Senado Federal e o do STF.",
        pista: "Quem é réu no STF não entra na linha, mas segue chefiando a sua Casa. Só o Vice assume em definitivo; os demais exercem a Presidência só de forma temporária (interina). O Vice também auxilia o Presidente em missões especiais, quando convocado, e tem outras atribuições previstas em lei complementar (art. 79, parágrafo único).",
      },
      {
        termo: "Dupla vacância",
        faz: "Eleição direta em 90 dias. Nos dois últimos anos do mandato, indireta, em 30 dias, pelo Congresso. Art. 81: vagando os dois cargos, far-se-á eleição 90 dias depois de aberta a última vaga; § 1º: vacância nos dois últimos anos: eleição 30 dias depois da última vaga, pelo Congresso Nacional, na forma da lei.",
        pista: "O eleito só completa o período. É o “mandato-tampão” (§ 2º). Ex.: o Presidente morre no 3º ano, o Vice assume e depois é condenado no 4º ano: o Presidente da Câmara assume temporariamente e há eleição indireta. Se o Presidente morre no início do 3º ano e o Vice renuncia logo depois, a eleição também é indireta.",
      },
      {
        termo: "Dupla vacância nos Estados e Municípios",
        faz: "Para o STF, Estados e Municípios têm autonomia para definir o procedimento em caso de dupla vacância; não se aplica a simetria. A Constituição Estadual pode prever eleição indireta pela Assembleia Legislativa na dupla vacância de Governador e Vice nos últimos 2 anos do mandato; vale o mesmo para Prefeito e Vice-Prefeito (pela Lei Orgânica).",
        pista: "Viola a autonomia municipal a Constituição Estadual que tente regular a sucessão de Prefeito e Vice-Prefeito (ADI 3549).",
      },
      {
        parte: "7. Atribuições: direção da administração federal",
        termo: "Rol do art. 84",
        faz: "O art. 84 lista as competências privativas do Presidente. A lista não é exaustiva: há outras na CF (ex.: editar leis delegadas). Para estudar, divide-se em grupos: administração federal; relação com o Congresso e processo legislativo; relações internacionais; segurança interna e ordem institucional; nomeação de autoridades.",
        pista: "I: nomear e exonerar os Ministros de Estado (cargos de livre nomeação e exoneração). II: exercer, com o auxílio dos Ministros, a direção superior da administração federal.",
      },
      {
        termo: "Decreto executivo (art. 84, IV)",
        faz: "Expedir decretos e regulamentos para a fiel execução das leis: é o poder regulamentar. São atos normativos secundários (infralegais): a lei inova e cria direitos e obrigações; o decreto executivo não inova, só facilita a execução da lei.",
        pista: "O decreto não precisa só copiar a lei: pode explicitar, escolher a forma de executar e suprir lacunas práticas ou técnicas. A edição de decreto executivo é indelegável. Regulamento autorizado: tem a forma de decreto comum, mas complementa a lei por ordem expressa dela, que deve fixar seus contornos.",
      },
      {
        termo: "Decreto autônomo",
        faz: "Art. 84, VI: organização da administração sem aumento de despesa e sem criar ou extinguir órgão, e extinção de cargos vagos. Texto: dispor, mediante decreto, sobre a) organização e funcionamento da administração federal, quando não implicar aumento de despesa nem criação ou extinção de órgãos públicos; b) extinção de funções ou cargos públicos, quando vagos.",
        pista: "Criado pela EC 32/2001. É ato normativo primário, com a mesma hierarquia da lei, porque tira validade direto da CF. Precisa de lei: criar ou extinguir órgão; organização que aumente despesa; extinguir cargo ou função ocupados. O decreto autônomo é delegável a Ministros, ao AGU ou ao PGR.",
      },
      {
        termo: "Indulto e comutação (art. 84, XII)",
        faz: "Conceder indulto e comutar penas, com audiência, se necessário, dos órgãos instituídos em lei. Indulto é o perdão da pena. Comutação é a troca de uma pena mais grave por outra menos grave. É feito por decreto, na prática publicado no fim de cada ano.",
        pista: "É competência privativa, mas delegável.",
      },
      {
        termo: "Prover e extinguir cargos (art. 84, XXV)",
        faz: "Prover e extinguir os cargos públicos federais, na forma da lei. Prover inclui nomear aprovado em concurso e nomear para cargo em comissão. Para o STF, quem pode prover também pode desprover: o Presidente pode exonerar e demitir servidores.",
        pista: "Só a primeira parte (prover e desprover) é delegável a Ministros, AGU ou PGR. O STF aceita que o Presidente delegue por decreto aos Ministros a demissão de servidores federais em suas pastas. Extinguir cargo vago: decreto autônomo (delegável). Extinguir cargo ocupado: só por lei, e não se delega.",
      },
      {
        termo: "TCU e Conselhos (art. 84, XV, XVII e XVIII)",
        faz: "XV: nomear os Ministros do TCU. O TCU tem 9 Ministros: 2/3 escolhidos pelo Congresso e 1/3 pelo Presidente, estes com aprovação prévia do Senado. Mesmo os escolhidos pelo Congresso são nomeados pelo Presidente. XVII: nomear membros do Conselho da República (art. 89, VII). XVIII: convocar e presidir o Conselho da República e o Conselho de Defesa Nacional.",
        pista: "Para a doutrina, ao convocar e presidir o Conselho da República o Presidente atua como Chefe de Governo; no Conselho de Defesa Nacional, como Chefe de Estado.",
      },
      {
        parte: "8. Atribuições: Congresso e processo legislativo",
        termo: "Iniciativa, sanção e veto (art. 84, III a V)",
        faz: "III: iniciar o processo legislativo, nos casos previstos na CF. IV: sancionar, promulgar e fazer publicar as leis. V: vetar projetos de lei, total ou parcialmente. O projeto aprovado vai à sanção ou ao veto em 15 dias úteis.",
        pista: "O Presidente apresenta projetos de iniciativa privativa (art. 61, § 1º; ex.: regime jurídico dos servidores da União) e de iniciativa geral ou comum (ex.: matéria tributária).",
      },
      {
        termo: "Mensagem e contas (art. 84, XI e XXIV)",
        faz: "XI: remeter mensagem e plano de governo ao Congresso na abertura da sessão legislativa (2 de fevereiro), expondo a situação do País e pedindo as providências necessárias. XXIV: prestar contas ao Congresso, todo ano, em até 60 dias após a abertura da sessão legislativa, sobre o exercício anterior.",
        pista: "Quem julga as contas do Presidente é o Congresso Nacional, com parecer prévio do TCU. Se não forem prestadas em 60 dias, a Câmara dos Deputados faz a tomada de contas (art. 51, II).",
      },
      {
        termo: "Orçamento e medidas provisórias (art. 84, XXIII e XXVI)",
        faz: "XXIII: enviar ao Congresso o plano plurianual, o projeto de lei de diretrizes orçamentárias e as propostas de orçamento. A iniciativa das leis orçamentárias (PPA, LDO e LOA) é privativa do Presidente. XXVI: editar medidas provisórias com força de lei (art. 62), função atípica do Executivo.",
      },
      {
        termo: "Calamidade pública nacional (art. 84, XXVIII)",
        faz: "Propor ao Congresso Nacional a decretação do estado de calamidade pública de âmbito nacional (arts. 167-B a 167-G). Incluído pela EC 109/2021 (“PEC Emergencial”), motivada pela piora das contas públicas na pandemia.",
        pista: "Atenção: quem decreta a calamidade é o Congresso; o Presidente só propõe. Decretada, vale um regime extraordinário fiscal, financeiro e de contratações: a “regra de ouro” (art. 167, III) fica dispensada no exercício (art. 167-E) e são permitidos processos simplificados de contratação temporária de pessoal, obras, serviços e compras, só para enfrentar a calamidade e durante ela (art. 167-C).",
      },
      {
        parte: "9. Atribuições: relações internacionais e segurança",
        termo: "Relações internacionais (art. 84, VII, VIII e XIX a XXII)",
        faz: "Como Chefe de Estado: VII: manter relações com Estados estrangeiros e acreditar seus representantes diplomáticos; VIII: celebrar tratados, convenções e atos internacionais, sujeitos a referendo do Congresso; XIX: declarar guerra, no caso de agressão estrangeira, autorizado pelo Congresso ou referendado por ele (se no intervalo das sessões), e decretar a mobilização nacional; XX: celebrar a paz, autorizado ou com referendo do Congresso; XXI: conferir condecorações e distinções honoríficas; XXII: permitir, nos casos de lei complementar, que forças estrangeiras transitem pelo território ou nele permaneçam temporariamente.",
      },
      {
        termo: "Tratados: etapas",
        faz: "O Presidente assina o tratado (consentimento provisório) e o ratifica (consentimento definitivo). A ratificação depende de aprovação do Congresso por decreto legislativo, que funciona como autorização. Depois, o Presidente promulga e publica o tratado por decreto executivo, e ele passa a valer no plano interno.",
        pista: "A aprovação do Congresso não obriga o Presidente a ratificar: a ratificação é ato discricionário.",
      },
      {
        termo: "Segurança e crises (art. 84, IX, X e XIII)",
        faz: "IX: decretar o estado de defesa e o estado de sítio. X: decretar e executar a intervenção federal. São institutos do sistema constitucional de crises. XIII: exercer o comando supremo das Forças Armadas, nomear os Comandantes da Marinha, do Exército e da Aeronáutica, promover seus oficiais-generais e nomeá-los para os cargos que lhes são privativos.",
        pista: "O estado de sítio depende de autorização prévia do Congresso. Suspender estado de defesa, estado de sítio ou intervenção não é do Presidente: é competência exclusiva do Congresso (art. 49, IV). O comando das Forças Armadas não é título honorífico: é comando real.",
      },
      {
        termo: "Inteligência (art. 84, XXIX)",
        faz: "Fixar a Política Nacional de Inteligência. Inciso novo, da EC 142/2026.",
        pista: "Cada um com a sua parte: o Presidente fixa a política; o Congresso fiscaliza e controla a atividade de inteligência (art. 49, X-A, competência exclusiva); e legislar sobre normas gerais de inteligência é privativo da União (art. 22, XXXI). A mesma emenda permite ao Congresso sustar atos normativos do CNJ e do CNMP que exorbitem do poder regulamentar em segurança pública, direito penal, processual penal e penitenciário (art. 49, V-A).",
      },
      {
        parte: "10. Atribuições: nomeação de autoridades",
        termo: "Nomeações com e sem o Senado",
        faz: "XIV: nomear, após aprovação pelo Senado, os Ministros do STF e dos Tribunais Superiores, os Governadores de Territórios, o Procurador-Geral da República, o presidente e os diretores do Banco Central e outros servidores, quando a lei determinar. XVI: nomear os magistrados, nos casos da CF, e o Advogado-Geral da União.",
        pista: "O AGU é nomeado sem aprovação do Senado; o PGR, com aprovação do Senado. Os Ministros do TCU escolhidos pelo Presidente também passam pelo Senado (XV).",
      },
      {
        parte: "11. Competências delegáveis",
        termo: "Delegação",
        faz: "Incisos VI, XII e XXV, primeira parte, a Ministros, ao PGR ou ao AGU. Art. 84, parágrafo único: o Presidente poderá delegar essas atribuições aos Ministros de Estado, ao Procurador-Geral da República ou ao Advogado-Geral da União, que observarão os limites traçados nas delegações.",
        pista: "Delegáveis: a) decreto autônomo (organização sem despesa nova e sem criar ou extinguir órgão; extinção de cargos vagos); b) indulto e comutação de penas; c) prover e desprover cargos públicos. Não se delega: extinguir cargo ocupado, criar ou extinguir órgão (que nem por decreto se faz) e editar decreto executivo.",
      },
      {
        parte: "12. Imunidades do Presidente",
        termo: "Imunidades",
        faz: "Só no mandato: o Presidente não responde por atos estranhos às funções e só é preso com sentença condenatória. A República permite responsabilizar o governante (houve impeachment em 1992 e em 2016), mas o Presidente tem prerrogativas para exercer o cargo com independência.",
        pista: "Isso vale só para crime e não se estende a Governadores. O Presidente só tem imunidades formais (ligadas ao processo). Não tem imunidade material: pode responder civil e penalmente por suas palavras e opiniões.",
      },
      {
        termo: "Irresponsabilidade penal relativa (art. 86, § 4º)",
        faz: "O Presidente, na vigência do mandato, não pode ser responsabilizado por atos estranhos ao exercício de suas funções. Só responde por atos praticados no exercício da função (in officio) ou em razão dela (propter officium). Crimes praticados antes do mandato também contam como atos estranhos à função.",
        pista: "Vale só para infração penal: durante o mandato pode haver apuração de responsabilidade civil, administrativa, fiscal ou tributária. Não há impunidade: depois do mandato, ele responde pelo crime estranho à função; até lá, o processo fica suspenso e a prescrição também (Inq. 672). Ex.: homicídio numa briga de trânsito durante o mandato só é processado depois.",
      },
      {
        termo: "Sem prisão cautelar (art. 86, § 3º)",
        faz: "Enquanto não houver sentença condenatória, nas infrações comuns, o Presidente não está sujeito a prisão. Não cabe prisão em flagrante, temporária nem preventiva; a sentença condenatória vem do STF.",
        pista: "É prerrogativa exclusiva do Presidente: a Constituição Estadual não pode estendê-la ao Governador (ADI 1.634). Pegadinha: errado dizer que o Presidente pode ser preso em flagrante de crime inafiançável.",
      },
      {
        parte: "13. Autorização da Câmara e rito do impeachment",
        termo: "Autorização da Câmara",
        faz: "Art. 86: admitida a acusação por 2/3 da Câmara dos Deputados, o Presidente é julgado pelo STF nas infrações penais comuns ou pelo Senado nos crimes de responsabilidade. É um juízo político de admissibilidade, em votação nominal (aberta), exigido nos dois tipos de crime.",
        pista: "A autorização da Câmara também é exigida contra o Vice-Presidente (em qualquer caso) e contra os Ministros de Estado (nos crimes conexos com os do Presidente). Não vale para outros codenunciados: quem não tem foro é processado logo na 1ª instância, mesmo que a Câmara negue a autorização (desmembramento).",
      },
      {
        termo: "Rito na Câmara",
        faz: "1) O Presidente da Câmara recebe a denúncia ou a arquiva; nessa fase não há direito de defesa prévia (ADPF 378), pois haverá muitas chances de defesa depois. 2) Lidas a denúncia e a criação da comissão especial, os líderes indicam os membros, com representação proporcional de todos os partidos. 3) O Presidente da República é notificado e pode apresentar defesa. 4) O relator dá parecer, aprovado por maioria simples da comissão.",
        pista: "5) No Plenário, votação nominal: são precisos 2/3 dos Deputados para autorizar. Sem esse quórum, o pedido é rejeitado. Aprovado, segue ao Senado (crime de responsabilidade).",
      },
      {
        termo: "Governadores: sem autorização da Assembleia",
        faz: "Antes, a Constituição Estadual podia exigir autorização da Assembleia para processar o Governador. Em 2017, o STF reconheceu mutação constitucional: os Estados não podem condicionar a ação penal contra Governador, por crime comum, à autorização da Assembleia (ADI 4764, 4797 e 4798). O STJ recebe a denúncia sem autorização do Legislativo estadual.",
        pista: "O recebimento da denúncia pelo STJ não afasta automaticamente o Governador: o STJ decide, de forma fundamentada, se aplica medida cautelar de afastamento.",
      },
      {
        parte: "14. Crime comum",
        termo: "Crime comum",
        faz: "Câmara autoriza por 2/3, STF julga. Fica suspenso quando o STF recebe a denúncia. Crimes comuns são as infrações do Código Penal e das leis penais especiais. A denúncia ou queixa é apresentada ao STF, que a remete à Câmara; só depois da autorização o STF pode recebê-la.",
        pista: "Antes da autorização, o STF não analisa nenhuma questão jurídica da denúncia (ex.: validade de colaboração premiada). Mesmo autorizado, o STF pode rejeitar a denúncia: o recebimento é decisão da Corte. Condenado por crime comum funcional, o Presidente tem os direitos políticos suspensos (art. 15, III) e perde o mandato, além da pena.",
      },
      {
        termo: "STF e ações civis",
        faz: "O STF também julga o Presidente em algumas ações, como mandado de segurança e habeas data.",
        pista: "Ação popular contra o Presidente não vai ao STF, por falta de previsão constitucional.",
      },
      {
        parte: "15. Crime de responsabilidade (impeachment)",
        termo: "Crime de responsabilidade",
        faz: "Câmara autoriza por 2/3, Senado julga, sob a presidência do Presidente do STF. Condena por 2/3: perda do cargo e 8 anos de inabilitação. Crimes de responsabilidade são infrações político-administrativas cometidas no exercício do cargo.",
        pista: "Fica suspenso quando o Senado instaura o processo. Os Senadores não se sujeitam às regras de impedimento e suspeição do Código de Processo Penal, porque o Senado é órgão político (MS 21.623).",
      },
      {
        termo: "Art. 85 e lei especial",
        faz: "São crimes de responsabilidade os atos do Presidente que atentem contra a CF e, especialmente, contra: I) a existência da União; II) o livre exercício do Legislativo, do Judiciário, do Ministério Público e dos Poderes constitucionais das unidades da Federação; III) o exercício dos direitos políticos, individuais e sociais; IV) a segurança interna do País; V) a probidade na administração; VI) a lei orçamentária; VII) o cumprimento das leis e das decisões judiciais.",
        pista: "O rol é exemplificativo. Os crimes são definidos em lei especial, com normas de processo e julgamento (hoje a Lei 1.079/1950). Súmula Vinculante 46: definir crimes de responsabilidade e suas normas de processo é competência legislativa privativa da União, inclusive para Governadores e Prefeitos.",
      },
      {
        termo: "Rito no Senado",
        faz: "A denúncia é apresentada à Câmara por qualquer cidadão (denúncia popular), e o Presidente já tem ampla defesa e contraditório nessa fase. Admitida por 2/3 da Câmara, vai ao Senado, que faz novo juízo de admissibilidade por maioria simples (ADPF 378): o Senado não fica vinculado à decisão da Câmara.",
        pista: "Admitida no Senado, o processo é instaurado e o Presidente fica suspenso. O Senado atua como “tribunal político”, presidido pelo Presidente do STF. Se em 180 dias o julgamento não terminar, cessa o afastamento, e o processo continua.",
      },
      {
        termo: "Quando o Presidente é suspenso",
        faz: "Art. 86, § 1º: o Presidente fica suspenso das funções: I) nas infrações penais comuns, se recebida a denúncia ou queixa-crime pelo STF; II) nos crimes de responsabilidade, após a instauração do processo pelo Senado. § 2º: se em 180 dias o julgamento não estiver concluído, cessa o afastamento, sem prejuízo do processo.",
        pista: "Pegadinha clássica: trocar os momentos. Errado dizer que, no crime de responsabilidade, a suspensão começa no recebimento da denúncia, ou que dura 180 dias após a condenação, ou que a maioria do Senado pode mantê-lo no cargo após a instauração.",
      },
      {
        termo: "Condenação no impeachment",
        faz: "A condenação exige voto nominal (aberto) de 2/3 dos Senadores. Não há pena de prisão: as penas são perda do cargo e inabilitação por 8 anos para qualquer função pública (concurso, cargo em comissão ou mandato eletivo), sem prejuízo das demais sanções judiciais (art. 52, parágrafo único).",
        pista: "Não cabe recurso ao Judiciário contra o mérito da decisão do Senado, mas cabe controle dos aspectos formais (devido processo legal, contraditório, ampla defesa, fundamentação). A renúncia apresentada na sessão de julgamento, já iniciado, não paralisa o impeachment (caso de 1992, MS 21.689).",
      },
      {
        parte: "16. Réu na linha sucessória",
        termo: "Réu e linha sucessória (ADPF 402)",
        faz: "Quem é réu em processo criminal não pode, em hipótese alguma, exercer o cargo de Presidente da República como substituto. Mas ser réu não impede de exercer a Presidência da Câmara, do Senado ou do STF.",
        pista: "Ex.: se o Presidente do Senado vira réu, continua presidindo o Senado, mas é pulado na linha de substituição do Presidente da República.",
      },
      {
        parte: "17. Vice-Presidente e Ministros de Estado",
        termo: "Funções do Vice-Presidente",
        faz: "Funções próprias ou típicas: substituição (art. 79), sucessão (art. 80), participação no Conselho da República (art. 89, I) e no Conselho de Defesa Nacional (art. 91, I), e as atribuições previstas em lei complementar (art. 79, parágrafo único). Funções impróprias: auxiliar o Presidente em missões especiais, quando convocado.",
      },
      {
        termo: "Ministros e Conselhos",
        faz: "Ministro: brasileiro, mais de 21 anos, nos direitos políticos. Os Conselhos só opinam. Os Ministros são assessores diretos do Presidente, de livre nomeação e exoneração (demissíveis ad nutum), escolhidos entre brasileiros natos ou naturalizados (art. 87).",
        pista: "Exceção: o Ministro da Defesa tem de ser brasileiro nato. Pegadinha: Ministro exige mais de 21 anos, e não 35.",
      },
      {
        termo: "Atribuições dos Ministros (art. 87, parágrafo único)",
        faz: "Lista exemplificativa: I) orientar, coordenar e supervisionar os órgãos e entidades da sua área e referendar os atos e decretos assinados pelo Presidente; II) expedir instruções para a execução das leis, decretos e regulamentos; III) apresentar ao Presidente relatório anual da gestão; IV) praticar os atos que o Presidente lhes outorgar ou delegar.",
        pista: "Para o STF, o referendo ministerial não é requisito de validade do decreto presidencial; mas o Ministro que se recusa a referendar quase sempre perde o cargo. As “instruções” do inciso II são, na prática, as portarias: Ministro não edita decreto.",
      },
      {
        termo: "Julgamento dos Ministros",
        faz: "Crimes comuns: STF. Crimes de responsabilidade “autônomos”: STF. Crimes de responsabilidade conexos com os do Presidente: Senado Federal.",
        pista: "Nos crimes conexos com os do Presidente, o processo contra Ministro também depende de autorização da Câmara.",
      },
      {
        parte: "18. Conselho da República e Conselho de Defesa Nacional",
        termo: "Conselho da República (arts. 89 e 90)",
        faz: "Órgão superior de consulta do Presidente. Opina sobre intervenção federal, estado de defesa e estado de sítio, e sobre questões relevantes para a estabilidade das instituições democráticas. Membros: Vice-Presidente; Presidente da Câmara; Presidente do Senado; líderes da maioria e da minoria na Câmara e no Senado; Ministro da Justiça; 6 cidadãos brasileiros natos com mais de 35 anos (2 nomeados pelo Presidente, 2 eleitos pelo Senado e 2 eleitos pela Câmara), com mandato de 3 anos, vedada a recondução.",
        pista: "O Presidente pode convocar outro Ministro para a reunião quando a pauta tratar do seu Ministério (art. 90, § 1º). Pegadinha: o Presidente não nomeia todos os 6 cidadãos, só 2.",
      },
      {
        termo: "Conselho de Defesa Nacional (art. 91)",
        faz: "Órgão de consulta do Presidente sobre soberania nacional e defesa do Estado democrático. Compete: a) opinar sobre declaração de guerra e celebração da paz; b) opinar sobre estado de defesa, estado de sítio e intervenção federal; c) propor critérios de uso de áreas indispensáveis à segurança do território, sobretudo a faixa de fronteira e as ligadas aos recursos naturais; d) estudar, propor e acompanhar iniciativas para garantir a independência nacional e a defesa do Estado democrático.",
        pista: "Membros natos: Vice-Presidente; Presidente da Câmara; Presidente do Senado; Ministro da Justiça; Ministro da Defesa; Ministro das Relações Exteriores; Ministro do Planejamento; Comandantes da Marinha, do Exército e da Aeronáutica.",
      },
      {
        termo: "Conselhos: comparação",
        faz: "Os dois são órgãos colegiados consultivos: dão parecer meramente opinativo, sem efeito vinculante. Nos dois estão: Vice-Presidente, Presidente da Câmara, Presidente do Senado e Ministro da Justiça.",
        pista: "Os 6 cidadãos natos e os líderes da maioria e da minoria só estão no Conselho da República. O único Ministro que é membro do Conselho da República é o da Justiça. Os Comandantes militares e os Ministros da Defesa, das Relações Exteriores e do Planejamento só estão no Conselho de Defesa Nacional.",
      },
    ],
    cuidado:
      "Depois de 180 dias sem julgamento, cessa o afastamento do Presidente, mas o processo continua. Outras pegadinhas: presidencialismo é sistema de governo, não forma; idade de 35 anos é comprovada na posse; empate no 2º turno e entre remanescentes: o mais idoso; se um candidato sai antes do 2º turno, entra o terceiro colocado, não o Vice; ausência do País só exige licença acima de 15 dias; só o Vice sucede, os demais só substituem; dupla vacância nos dois últimos anos: indireta, em 30 dias, pelo Congresso; decreto executivo é indelegável, decreto autônomo é delegável; extinguir cargo vago é por decreto, ocupado só por lei; quem decreta a calamidade nacional é o Congresso; quem suspende estado de defesa, sítio ou intervenção é o Congresso; o AGU é nomeado sem o Senado; o Presidente não pode ser preso cautelarmente, e isso não vale para Governador; crime comum: suspenso no recebimento da denúncia pelo STF; crime de responsabilidade: suspenso na instauração pelo Senado; impeachment não tem pena de prisão; renúncia durante o julgamento não paralisa o processo; réu não substitui o Presidente, mas segue presidindo sua Casa; Ministro: mais de 21 anos (da Defesa: nato); o Presidente nomeia só 2 dos 6 cidadãos do Conselho da República.",
  },
  questoes: [
    {
      topico: "Poder Executivo",
      subassunto: "Chefia de Estado e de Governo",
      dificuldade: 4,
      raciocinio:
        "Chefia de Estado olha para fora e representa o país.",
      enunciado:
        "Em uma semana, o Presidente exerceu a direção superior da administração federal, sancionou uma lei e celebrou um tratado com outro país. Nesse caso, o ato típico da Chefia de Estado é",
      alternativas: [
        "a sanção da lei, porque vale para todo o território nacional",
        "a direção superior da administração, pois envolve as polícias federais",
        "a sanção da lei e a direção da administração, porque são atos de poder",
        "os três atos, porque não existe diferença entre as chefias na CF",
        "a celebração do tratado, pois representa o país no plano externo",
      ],
      correta: 4,
      explicacao:
        "A Chefia de Estado representa o país no plano internacional, como ao manter relações e celebrar tratados (art. 84, VII e VIII). A direção da administração e a sanção de leis ligam-se à Chefia de Governo.",
      explicacaoErradas:
        "“Todo o território nacional” não faz da sanção um ato de Estado. “Polícias federais” não muda a natureza de governo. “Atos de poder” é critério vago. “Não existe diferença” erra: a mesma pessoa acumula funções diferentes.",
      pegadinha:
        "No presidencialismo, a mesma pessoa exerce as duas chefias. No parlamentarismo, costumam ser pessoas diferentes.",
      conhecimento:
        "O tratado celebrado pelo Presidente fica sujeito a referendo do Congresso Nacional.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Posse",
      dificuldade: 4,
      raciocinio:
        "Conte os dias a partir da data fixada.",
      enunciado:
        "Doze dias após a data fixada para a posse, o Presidente eleito não assumiu, sem qualquer motivo de força maior. Nesse caso, segundo a CF,",
      alternativas: [
        "o cargo será declarado vago, pois passaram dez dias sem a posse",
        "o Congresso marca nova data, até o limite de trinta dias",
        "o Presidente anterior permanece no cargo até o eleito tomar posse",
        "o cargo só será vago depois de uma decisão do Tribunal Superior Eleitoral",
        "o Presidente eleito deve ser julgado pelo Senado por crime de responsabilidade",
      ],
      correta: 0,
      explicacao:
        "O parágrafo único do art. 78 declara vago o cargo se, decorridos dez dias da data fixada, o Presidente ou o Vice não tiver assumido, salvo motivo de força maior.",
      explicacaoErradas:
        "“Até o limite de trinta dias” não está no art. 78. “O Presidente anterior permanece” não é a solução da CF. “Tribunal Superior Eleitoral” não precisa decidir. “Crime de responsabilidade” não cabe a quem ainda não assumiu.",
      pegadinha:
        "A regra dos dez dias tem uma ressalva: motivo de força maior.",
      conhecimento:
        "A posse ocorre em sessão do Congresso Nacional, com o compromisso de manter, defender e cumprir a Constituição.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Dupla vacância",
      dificuldade: 5,
      raciocinio:
        "Veja em qual metade do mandato a última vaga surgiu.",
      enunciado:
        "No início do terceiro ano do mandato, o Presidente morreu. Dois meses depois, o Vice, que havia assumido, renunciou. Sobre a escolha dos novos governantes, segundo a CF,",
      alternativas: [
        "será eleição direta noventa dias depois da última vaga, por novo mandato de quatro anos",
        "será eleição direta noventa dias depois da última vaga, para completar o período",
        "será eleição indireta trinta dias depois da última vaga, para completar o período",
        "será eleição indireta trinta dias depois da última vaga, por novo mandato de quatro anos",
        "o Presidente da Câmara assume e fica no cargo até o fim do mandato em curso",
      ],
      correta: 2,
      explicacao:
        "Se a vacância ocorre nos dois últimos anos do período, a eleição é feita pelo Congresso, trinta dias depois da última vaga (art. 81, § 1º). Os eleitos só completam o período (§ 2º).",
      explicacaoErradas:
        "“Eleição direta noventa dias depois” vale nos dois primeiros anos. “Novo mandato de quatro anos” contraria o § 2º. “Até o fim do mandato” erra: o Presidente da Câmara só substitui em caráter temporário.",
      pegadinha:
        "Só o Vice sucede. Os demais da linha apenas substituem até a posse dos eleitos.",
      conhecimento:
        "Nos Estados e Municípios, o STF reconhece autonomia para tratar da dupla vacância.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Linha de substituição",
      dificuldade: 5,
      raciocinio:
        "Se quem é réu no STF é afastado da Presidência, o substituto também não pode exercê-la.",
      enunciado:
        "O Presidente da Câmara virou réu em ação penal no STF. Em seguida, Presidente e Vice viajaram ao exterior ao mesmo tempo. Segundo o STF, esse Deputado",
      alternativas: [
        "assume a Presidência, pois a ordem do art. 80 não admite exceção",
        "não pode substituir o Presidente, mas segue presidindo a Câmara",
        "não pode substituir o Presidente e perde a presidência da Câmara",
        "assume a Presidência, se a Câmara autorizar por dois terços dos votos",
        "assume a Presidência, mas não pode assinar leis ou decretos no período",
      ],
      correta: 1,
      explicacao:
        "Na ADPF 402, o STF firmou que quem é réu em ação penal na Corte não pode substituir o Presidente da República, mas não precisa deixar a chefia da sua Casa. A vez passa ao seguinte da linha.",
      explicacaoErradas:
        "“Não admite exceção” ignora a decisão do STF. “Perde a presidência da Câmara” vai além da decisão. “Dois terços dos votos” é regra de outro momento. “Não pode assinar” é limite sem base.",
      pegadinha:
        "O efeito é só sair da linha de substituição.",
      conhecimento:
        "Nesse caso, o chamado será o Presidente do Senado e, depois dele, o Presidente do STF.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Decreto autônomo",
      dificuldade: 5,
      raciocinio:
        "Separe cargo vago de cargo ocupado e órgão de cargo.",
      enunciado:
        "Um decreto presidencial reorganizou a estrutura interna de um Ministério sem aumento de despesa, extinguiu cargos vagos e extinguiu uma secretaria. Esse decreto é",
      alternativas: [
        "válido em tudo, pois o decreto autônomo tem a mesma força das leis",
        "inválido em tudo, pois toda essa matéria exige lei formal",
        "válido em tudo, pois a extinção não aumentou nenhuma despesa",
        "inválido só na extinção da secretaria, pois órgão depende de lei",
        "inválido só quanto aos cargos vagos, pois cargos dependem de lei",
      ],
      correta: 3,
      explicacao:
        "O art. 84, VI, permite decreto para organizar a administração, sem aumento de despesa nem criação ou extinção de órgãos, e para extinguir funções ou cargos vagos. A secretaria é órgão, e extinguir órgão exige lei.",
      explicacaoErradas:
        "“Válido em tudo” esquece a vedação quanto a órgãos, mesmo sem despesa. “Inválido em tudo” ignora o inciso VI. “Só quanto aos cargos vagos” inverte a regra: é a alínea “b” que os permite.",
      pegadinha:
        "Cargo vago se extingue por decreto. Cargo ocupado depende de lei.",
      conhecimento:
        "O decreto autônomo é ato primário: retira o fundamento da própria CF, e não de uma lei.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Delegação de atribuições",
      dificuldade: 5,
      raciocinio:
        "Só três incisos, e um deles só em parte.",
      enunciado:
        "O Presidente quer delegar a um Ministro de Estado certas atribuições do art. 84. Pode ser delegado, segundo o parágrafo único desse artigo,",
      alternativas: [
        "o veto parcial a projetos de lei aprovados pelo Congresso",
        "a edição de medidas provisórias em caso de urgência",
        "a decretação do estado de defesa por tempo determinado",
        "a extinção de cargos públicos ocupados, na forma da lei",
        "a concessão de indulto e a comutação de penas",
      ],
      correta: 4,
      explicacao:
        "O parágrafo único permite delegar os incisos VI, XII e XXV, primeira parte, a Ministros, ao PGR ou ao AGU. O inciso XII trata do indulto e da comutação de penas.",
      explicacaoErradas:
        "“Veto parcial”, “medidas provisórias” e “estado de defesa” estão fora dos incisos delegáveis. “Cargos públicos ocupados” exige lei, e só a primeira parte do inciso XXV, o provimento, é delegável.",
      pegadinha:
        "O inciso XXV é delegável só em parte: prover, e não extinguir.",
      conhecimento:
        "O STF admite delegar também a demissão de servidor, como o outro lado do poder de prover.",
    },
    {
      topico: "Responsabilidade do Presidente",
      subassunto: "Irresponsabilidade temporária",
      dificuldade: 5,
      raciocinio:
        "A proteção é só penal, e só durante o mandato.",
      enunciado:
        "Antes de se eleger Presidente, uma pessoa cometeu crime comum e causou dano a terceiro. Já no mandato, a vítima ajuizou ação de indenização. Sobre esse caso,",
      alternativas: [
        "a ação civil pode correr, e o processo penal espera o fim do mandato",
        "as duas responsabilidades ficam suspensas até o fim do mandato",
        "a ação civil espera, e o processo penal segue depois de autorização",
        "o crime fica extinto, pois a CF dá imunidade material ao Presidente",
        "o processo penal corre logo, pois o crime é anterior ao mandato",
      ],
      correta: 0,
      explicacao:
        "O art. 86, § 4º, impede responsabilizar o Presidente, no mandato, por atos estranhos às funções. O STF limita isso à esfera penal. As ações civis podem correr, e o crime será apurado depois do mandato.",
      explicacaoErradas:
        "“As duas responsabilidades” estende a regra à esfera civil. “A ação civil espera” inverte a regra. “Imunidade material” não existe para o Presidente. “Corre logo” esquece que o ato é estranho às funções.",
      pegadinha:
        "A proteção é temporária: o Presidente não fica impune.",
      conhecimento:
        "Se o crime tiver relação com o exercício das funções, cabe o processo do art. 86, com autorização da Câmara.",
    },
    {
      topico: "Responsabilidade do Presidente",
      subassunto: "Prisão e Governadores",
      dificuldade: 5,
      raciocinio:
        "Essas regras protegem o Chefe de Estado.",
      enunciado:
        "Uma Constituição Estadual diz que o Governador só será preso após sentença condenatória e que só será processado com autorização da Assembleia. Segundo o STF, essas regras são",
      alternativas: [
        "válidas, por simetria com as prerrogativas do Presidente da República",
        "válidas apenas no ponto que exige autorização prévia da Assembleia",
        "inválidas, pois não se estendem ao Governador nem podem ser criadas",
        "válidas, se aprovadas por três quintos da Assembleia Legislativa",
        "inválidas somente quanto à exigência de uma sentença condenatória",
      ],
      correta: 2,
      explicacao:
        "A regra da prisão é exclusiva do Presidente, pois está ligada à Chefia de Estado. O STF também entende que os Estados não podem condicionar a ação penal contra o Governador à autorização da Assembleia.",
      explicacaoErradas:
        "“Por simetria” é o erro: essas prerrogativas não se repetem nos Estados. “Apenas no ponto” e “somente quanto” salvam uma regra inválida. “Três quintos” não muda a conclusão.",
      pegadinha:
        "Nem tudo que vale para o Presidente vale para o Governador.",
      conhecimento:
        "Governadores são julgados pelo STJ nos crimes comuns (art. 105, I, “a”).",
    },
    {
      topico: "Responsabilidade do Presidente",
      subassunto: "Afastamento",
      dificuldade: 5,
      raciocinio:
        "O afastamento depende de quem julga.",
      enunciado:
        "A Câmara autorizou o processo contra o Presidente por crime comum. Sobre as etapas seguintes, é certo que o Presidente",
      alternativas: [
        "fica suspenso de suas funções logo depois da autorização da Câmara",
        "fica suspenso quando o Senado Federal instaurar o processo",
        "fica preso até o fim do julgamento se houver flagrante em crime afiançável",
        "fica suspenso se o STF receber a denúncia, até o limite de 180 dias",
        "perde o cargo se o julgamento não terminar em 180 dias a partir do recebimento",
      ],
      correta: 3,
      explicacao:
        "Nas infrações comuns, o Presidente fica suspenso se o STF receber a denúncia ou queixa (art. 86, § 1º, I). Depois de 180 dias sem julgamento, cessa o afastamento, e o processo continua (§ 2º).",
      explicacaoErradas:
        "“Logo depois da autorização” erra: o STF pode não receber a denúncia. “Senado Federal” é o caminho do crime de responsabilidade. “Fica preso” contraria o § 3º. “Perde o cargo” contraria o § 2º.",
      pegadinha:
        "Crime comum: recebimento pelo STF. Crime de responsabilidade: instauração pelo Senado.",
      conhecimento:
        "Condenado por crime comum, o Presidente tem os direitos políticos suspensos e perde o mandato.",
    },
    {
      topico: "Responsabilidade do Presidente",
      subassunto: "Impeachment",
      dificuldade: 5,
      raciocinio:
        "Câmara autoriza, e o Senado decide se abre o processo.",
      enunciado:
        "A Câmara autorizou, por 2/3, o processo de impeachment contra o Presidente. Segundo a CF e o STF, a etapa no Senado",
      alternativas: [
        "é automática, pois o Senado fica vinculado ao que a Câmara decidiu",
        "pode terminar sem processo, pois o Senado decide se ele será instaurado",
        "é presidida pelo Presidente do Senado, que vota apenas se houver empate",
        "exige a maioria absoluta para a condenação à perda do cargo",
        "é encerrada se o Presidente renunciar na própria sessão de julgamento",
      ],
      correta: 1,
      explicacao:
        "Na ADPF 378, o STF decidiu que a Câmara só autoriza, e o Senado pode não instaurar o processo. Instaurado, o julgamento é presidido pelo Presidente do STF, e a condenação exige 2/3 dos votos (art. 52, parágrafo único).",
      explicacaoErradas:
        "“Automática” contraria a ADPF 378. “Presidente do Senado” erra quem preside. “Maioria absoluta” erra o quórum. “Renunciar” na sessão de julgamento não paralisa o processo, como o STF decidiu.",
      pegadinha:
        "A pena é a perda do cargo, com inabilitação por oito anos, sem prejuízo das demais sanções.",
      conhecimento:
        "A denúncia por crime de responsabilidade pode ser feita por qualquer cidadão.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Ministros de Estado",
      dificuldade: 4,
      raciocinio:
        "Lembre as idades e o cargo que exige brasileiro nato.",
      enunciado:
        "O Presidente quer nomear uma brasileira naturalizada de 22 anos, no gozo dos direitos políticos. Em relação ao cargo de Ministro de Estado, ela",
      alternativas: [
        "não pode ser Ministra, pois a idade mínima do cargo é de 35 anos",
        "não pode ser Ministra, pois todos os cargos exigem brasileiro nato",
        "pode ser Ministra, se o Senado aprovar a indicação feita pelo Presidente",
        "pode ser Ministra de qualquer pasta, sem nenhuma exceção prevista",
        "pode ser Ministra, exceto da pasta da Defesa, que é só de nato",
      ],
      correta: 4,
      explicacao:
        "O art. 87 pede brasileiros maiores de 21 anos, no exercício dos direitos políticos. Não exige que sejam natos, salvo o Ministro de Estado da Defesa (art. 12, § 3º, VII).",
      explicacaoErradas:
        "“35 anos” é a idade do Presidente. “Todos os cargos” erra: há só uma exceção. “Se o Senado aprovar” não se aplica: Ministro é de livre nomeação. “Sem nenhuma exceção” esquece a Defesa.",
      pegadinha:
        "A idade mínima de Ministro é maior que 21, e não 18 nem 35.",
      conhecimento:
        "Para o STF, a falta de referendo do Ministro não invalida o decreto do Presidente.",
    },
    {
      topico: "Poder Executivo",
      subassunto: "Conselhos",
      dificuldade: 5,
      raciocinio:
        "Os dois Conselhos têm só função de consulta.",
      enunciado:
        "O Presidente vai decretar estado de defesa e ouviu o Conselho da República, que opinou contra. Sobre esse Conselho, segundo a CF,",
      alternativas: [
        "a opinião não obriga o Presidente, pois o órgão é de consulta",
        "a opinião obriga o Presidente, pois o tema trata da ordem pública",
        "seis cidadãos natos integram o órgão, com mandato de quatro anos",
        "é presidido pelo Presidente do Senado Federal, com voto de qualidade",
        "o Ministro da Defesa integra o órgão como um membro permanente",
      ],
      correta: 0,
      explicacao:
        "O art. 89 chama o Conselho da República de órgão superior de consulta do Presidente. Ele se pronuncia sobre intervenção federal, estado de defesa e estado de sítio (art. 90, I), sem obrigar quem o ouviu.",
      explicacaoErradas:
        "“Obriga o Presidente” contraria a natureza consultiva. “Mandato de quatro anos” erra: são três anos, vedada a recondução. “Presidente do Senado” erra: quem convoca e preside é o da República. “Ministro da Defesa” é membro do outro Conselho.",
      pegadinha:
        "No Conselho da República está o Ministro da Justiça. No de Defesa Nacional, estão o da Justiça e o da Defesa, entre outros.",
      conhecimento:
        "Os seis cidadãos têm mais de 35 anos: dois nomeados pelo Presidente, dois eleitos pelo Senado e dois pela Câmara.",
    },
  ],
};

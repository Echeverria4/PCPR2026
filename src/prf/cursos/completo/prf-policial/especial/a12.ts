import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "especial-12",
  resumo: {
    ideia:
      "A Lei 13.869/2019 define os crimes de abuso de autoridade. São condutas de agente público que usa o poder do cargo para prejudicar alguém, para se beneficiar ou beneficiar outra pessoa, ou por capricho. Todos os crimes são dolosos, com pena de detenção e multa, e a ação penal é pública incondicionada. Na PRF, a lei toca o dia a dia: abordagem, prisão em flagrante, entrada em casa, condução do preso e acesso do advogado. São 20 blocos: a lei e o seu alcance; finalidade especial e divergência; quem pode cometer; ação penal; efeitos da condenação; penas restritivas de direitos; esferas civil e administrativa; prisão, soltura e condução; tratamento do preso e da vítima; juiz, advogado e cela; entrada em casa; fraude e prova ilícita; investigação sem motivo; exigência sem lei e carteirada; juízes e tribunais; culpa antes da hora; processo e JECrim; artigos vetados; mudanças em outras leis; pegadinhas de prova.",
    itens: [
      {
        parte: "1. A lei e o seu alcance",
        termo: "O que a lei faz",
        faz: "Define os crimes de abuso de autoridade cometidos por agente público, servidor ou não, que, no exercício das funções ou a pretexto de exercê-las, abusa do poder que recebeu (art. 1º).",
        pista: "'A pretexto de exercê-las' alcança quem age como se estivesse em serviço, mesmo fora do horário ou da função.",
      },
      {
        termo: "Lei antiga revogada",
        faz: "A Lei 13.869/2019 revogou a antiga lei de abuso de autoridade, a Lei 4.898/1965 (art. 44).",
        pista: "Na lei antiga, a ação dependia de representação da vítima. Na lei nova, a ação é pública incondicionada.",
      },
      {
        termo: "Entrada em vigor",
        faz: "A lei entrou em vigor 120 dias depois de publicada (art. 45). Foi publicada em setembro de 2019 e passou a valer em janeiro de 2020.",
      },
      {
        termo: "Crime próprio",
        faz: "Só agente público pode ser autor dos crimes desta lei. Por isso eles são chamados de crimes próprios.",
        pista: "Um particular só responde junto com o agente público, como coautor ou partícipe, se souber dessa condição do agente. A condição de agente público é elementar do crime e se comunica (Código Penal, art. 30).",
      },
      {
        termo: "Só existe forma dolosa",
        faz: "Não há crime de abuso de autoridade culposo. O agente precisa querer a conduta e ainda ter a finalidade especial que a lei exige.",
        pista: "Erro, descuido ou falta de atenção do agente não bastam para este crime.",
      },
      {
        parte: "2. Finalidade especial e divergência",
        termo: "Finalidade específica",
        faz: "As condutas só viram crime se o agente agir com a finalidade de prejudicar outra pessoa, de beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal (art. 1º, § 1º).",
        pista: "É o chamado dolo específico ou especial fim de agir. Sem essa intenção, não há crime, mesmo que o ato seja ilegal.",
      },
      {
        termo: "Três intenções que bastam",
        faz: "Qualquer uma delas basta: 1) prejudicar outrem; 2) beneficiar a si ou a terceiro; 3) mero capricho ou satisfação pessoal.",
        pista: "O 'dolo geral' (só querer a conduta) não é suficiente. Questão que diz 'basta o dolo genérico' está errada.",
      },
      {
        termo: "Divergência de interpretação",
        faz: "Não é abuso de autoridade a divergência na interpretação de lei ou na avaliação de fatos e provas (art. 1º, § 2º).",
        pista: "É a proibição do chamado 'crime de hermenêutica'. O juiz, o promotor ou o delegado que entende a lei de outro jeito não comete crime por isso.",
      },
      {
        termo: "Exemplo de divergência",
        faz: "O promotor denuncia por um crime e o juiz rejeita a denúncia por achar que o fato não é crime. Nenhum dos dois comete abuso: apenas interpretaram de modo diferente.",
      },
      {
        parte: "3. Quem pode cometer",
        termo: "Sujeito ativo",
        faz: "Qualquer agente público, servidor ou não, da administração direta, indireta ou fundacional de qualquer dos Poderes da União, dos estados, dos municípios, do ente distrital e de território (art. 2º).",
      },
      {
        termo: "Lista do art. 2º",
        faz: "Entram, mas não só eles: I) servidores públicos e militares ou pessoas a eles equiparadas; II) membros do Legislativo; III) membros do Executivo; IV) membros do Judiciário; V) membros do Ministério Público; VI) membros dos tribunais ou conselhos de contas.",
        pista: "A lista é exemplificativa: a lei diz 'compreendendo, mas não se limitando a'.",
      },
      {
        termo: "Conceito amplo de agente público",
        faz: "É agente público todo aquele que exerce mandato, cargo, emprego ou função nos órgãos e entidades do art. 2º, ainda que de forma transitória ou sem remuneração, por eleição, nomeação, designação, contratação ou qualquer outro vínculo (art. 2º, parágrafo único).",
        pista: "Vale para todos os Poderes e para a administração indireta, não só para a administração direta.",
      },
      {
        termo: "Parlamentar também responde",
        faz: "Membro do Poder Legislativo pode cometer abuso de autoridade. A lei o coloca expressamente no rol do art. 2º.",
        pista: "Questão que diz que a imunidade parlamentar afasta esta lei está errada.",
      },
      {
        termo: "Vítima do crime",
        faz: "A vítima principal é a pessoa atingida pelo abuso (o preso, o investigado, o morador da casa). O Estado também é atingido, porque o agente usou mal o poder público.",
      },
      {
        parte: "4. Ação penal",
        termo: "Ação pública incondicionada",
        faz: "Todos os crimes desta lei são de ação penal pública incondicionada (art. 3º). O Ministério Público denuncia sem precisar de pedido da vítima.",
        pista: "Esse artigo foi vetado e depois restaurado pelo Congresso (veto derrubado).",
      },
      {
        termo: "Ação privada subsidiária",
        faz: "Se o Ministério Público não oferecer a denúncia no prazo legal, a vítima pode entrar com queixa, numa ação privada subsidiária da pública (art. 3º, § 1º).",
        pista: "Ela só cabe quando o MP fica parado. Se o MP pediu arquivamento, não houve inércia.",
      },
      {
        termo: "Poderes do MP na ação subsidiária",
        faz: "Mesmo com a queixa da vítima, o MP pode aditar a queixa, repudiá-la e oferecer denúncia substitutiva, intervir em todos os atos, fornecer provas, recorrer e, se o querelante for negligente, retomar a ação como parte principal (art. 3º, § 1º).",
      },
      {
        termo: "Prazo da queixa subsidiária",
        faz: "A vítima tem 6 meses para a queixa, contados do dia em que acabou o prazo do MP para denunciar (art. 3º, § 2º).",
        pista: "É um prazo 'impróprio': depois dele a vítima perde a chance, mas o MP ainda pode denunciar. A punibilidade não se extingue.",
      },
      {
        parte: "5. Efeitos da condenação",
        termo: "Obrigação de indenizar",
        faz: "A condenação torna certa a obrigação de indenizar o dano. A pedido da vítima, o juiz fixa na sentença o valor mínimo da reparação, levando em conta os prejuízos sofridos (art. 4º, I).",
        pista: "O valor mínimo depende de requerimento do ofendido.",
      },
      {
        termo: "Inabilitação",
        faz: "Proibição de exercer cargo, mandato ou função pública por 1 a 5 anos (art. 4º, II).",
      },
      {
        termo: "Perda do cargo",
        faz: "Perda do cargo, do mandato ou da função pública (art. 4º, III).",
      },
      {
        termo: "Condição da inabilitação e da perda",
        faz: "A inabilitação e a perda do cargo só cabem se o condenado for reincidente em crime de abuso de autoridade. E não são automáticas: o juiz precisa declará-las na sentença, com motivação (art. 4º, parágrafo único).",
        pista: "Réu primário não perde o cargo por esta lei. Já a indenização (inciso I) não exige reincidência.",
      },
      {
        termo: "Reincidência específica",
        faz: "A reincidência exigida é em crime de abuso de autoridade. Ter condenação anterior por outro tipo de crime não basta para esses efeitos.",
      },
      {
        parte: "6. Penas restritivas de direitos",
        termo: "Penas que substituem a prisão",
        faz: "As penas restritivas de direitos desta lei são: I) prestação de serviços à comunidade ou a entidades públicas; II) suspensão do exercício do cargo, da função ou do mandato por 1 a 6 meses, com perda dos vencimentos e vantagens (art. 5º).",
        pista: "São só duas. O inciso III foi vetado. Limitação de fim de semana não está na lista.",
      },
      {
        termo: "Autônomas ou cumuladas",
        faz: "As penas restritivas podem ser aplicadas sozinhas ou juntas (art. 5º, parágrafo único).",
      },
      {
        termo: "Prazos que confundem",
        faz: "Suspensão do cargo: 1 a 6 meses (pena restritiva). Inabilitação: 1 a 5 anos (efeito da condenação). Prazo da queixa subsidiária: 6 meses.",
        pista: "Meses na suspensão; anos na inabilitação.",
      },
      {
        termo: "Inciso vetado do art. 5º",
        faz: "O inciso III previa proibir o condenado de exercer função policial ou militar no município do crime e onde morasse ou trabalhasse a vítima. Foi vetado e não vale.",
      },
      {
        parte: "7. Esferas civil e administrativa",
        termo: "Penas independentes",
        faz: "As penas desta lei são aplicadas sem prejuízo das sanções civis e administrativas cabíveis (art. 6º). O mesmo fato pode gerar processo penal, ação de indenização e processo disciplinar.",
      },
      {
        termo: "Aviso de falta funcional",
        faz: "Se a notícia de crime desta lei também descrever falta funcional, ela deve ser informada à autoridade competente para apuração (art. 6º, parágrafo único).",
      },
      {
        termo: "Fato e autoria decididos no crime",
        faz: "As esferas civil e administrativa são independentes da criminal. Mas, se o juízo criminal já decidiu que o fato não existiu ou quem foi o autor, isso não pode mais ser discutido nas outras esferas (art. 7º).",
        pista: "Absolvição porque o fato não existiu ou porque o réu não foi o autor vincula a esfera civil e a administrativa.",
      },
      {
        termo: "Excludentes fazem coisa julgada",
        faz: "A sentença penal que reconhece estado de necessidade, legítima defesa, estrito cumprimento de dever legal ou exercício regular de direito faz coisa julgada no cível e no administrativo-disciplinar (art. 8º).",
        pista: "Pegadinha comum: dizer que o estado de necessidade 'não faz coisa julgada no cível'. Errado: faz.",
      },
      {
        termo: "Absolvição por falta de provas",
        faz: "Se o réu for absolvido só por falta de provas, isso não impede a punição administrativa nem a ação de indenização. Só vinculam as hipóteses dos arts. 7º e 8º.",
      },
      {
        parte: "8. Prisão, soltura e condução",
        termo: "Prisão contra a lei (art. 9º)",
        faz: "Decretar medida de privação da liberdade em manifesta desconformidade com as hipóteses legais. Pena: detenção de 1 a 4 anos e multa.",
        pista: "'Manifesta' quer dizer evidente, grosseira. Decisão discutível não é crime (lembre a regra da divergência de interpretação).",
      },
      {
        termo: "Juiz que não solta (art. 9º, parágrafo único)",
        faz: "Mesma pena para o juiz que, em prazo razoável, deixa de: I) relaxar prisão manifestamente ilegal; II) trocar a preventiva por outra medida cautelar ou dar liberdade provisória, quando for claramente cabível; III) deferir liminar ou ordem de habeas corpus, quando for claramente cabível.",
        pista: "Liga com o art. 310 do CPP: recebido o auto de flagrante, o juiz relaxa a prisão ilegal, converte em preventiva ou concede liberdade provisória.",
      },
      {
        termo: "Crime formal",
        faz: "No art. 9º o crime se consuma com a decretação da medida ilegal, mesmo que a pessoa não chegue a ser presa.",
      },
      {
        termo: "Condução coercitiva (art. 10)",
        faz: "Decretar condução coercitiva de testemunha ou investigado manifestamente descabida ou sem prévia intimação para comparecer em juízo. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Duas formas: condução sem cabimento ou condução sem intimação anterior.",
      },
      {
        termo: "Condução para interrogatório",
        faz: "Em 2018 o STF decidiu que não é válida a condução coercitiva de investigado ou réu para ser interrogado (ADPFs 395 e 444). A pessoa tem direito ao silêncio, então não pode ser levada à força só para isso.",
        pista: "A testemunha intimada que falta sem motivo pode ser conduzida. O que caiu foi a condução do investigado ou réu para interrogatório.",
      },
      {
        termo: "Flagrante não comunicado (art. 12)",
        faz: "Deixar, sem justificativa, de comunicar prisão em flagrante ao juiz no prazo legal. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "O prazo do CPP para enviar o auto de flagrante ao juiz é de 24 horas.",
      },
      {
        termo: "Outras omissões do art. 12",
        faz: "Mesma pena para quem: I) não comunica logo ao juiz que decretou a execução de prisão temporária ou preventiva; II) não comunica logo a prisão e o local onde a pessoa está à família ou à pessoa indicada por ela; III) não entrega ao preso a nota de culpa em 24 horas; IV) prolonga a prisão sem motivo, sem cumprir o alvará de soltura logo que o recebe ou sem soltar o preso quando acaba o prazo.",
      },
      {
        termo: "Nota de culpa",
        faz: "Documento entregue ao preso em até 24 horas, assinado pela autoridade, com o motivo da prisão e os nomes do condutor e das testemunhas.",
      },
      {
        termo: "Prisão que passa do prazo",
        faz: "O inciso IV do art. 12 vale para pena, prisão temporária, preventiva, medida de segurança e internação. Só não é crime se houver motivo justo e excepcionalíssimo.",
      },
      {
        parte: "9. Tratamento do preso e da vítima",
        termo: "Constranger o preso (art. 13)",
        faz: "Constranger preso ou detento, com violência, grave ameaça ou depois de reduzir sua capacidade de resistência, a: I) exibir-se ou ter o corpo exibido à curiosidade pública; II) passar por situação vexatória ou constrangimento não autorizado em lei; III) produzir prova contra si mesmo ou contra terceiro. Pena: detenção de 1 a 4 anos e multa, mais a pena da violência.",
        pista: "O inciso III foi vetado e depois restaurado pelo Congresso. Está valendo.",
      },
      {
        termo: "Exposição do preso",
        faz: "Mostrar o preso à imprensa ou ao público, à força ou depois de dominado, para humilhá-lo, cai no art. 13.",
        pista: "Algemas: a Súmula Vinculante 11 só as permite em caso de resistência, risco de fuga ou perigo, com justificativa por escrito.",
      },
      {
        termo: "Segredo profissional (art. 15)",
        faz: "Constranger a depor, sob ameaça de prisão, pessoa que deve guardar segredo por causa da função, ministério, ofício ou profissão. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Exemplos: padre sobre a confissão, médico sobre o paciente, advogado sobre o cliente.",
      },
      {
        termo: "Silêncio e advogado (art. 15, parágrafo único)",
        faz: "Mesma pena para quem continua o interrogatório: I) de pessoa que decidiu ficar em silêncio; II) de pessoa que pediu para ser assistida por advogado ou defensor público, sem a presença dele.",
      },
      {
        termo: "Violência institucional (art. 15-A)",
        faz: "Submeter a vítima de infração penal ou a testemunha de crime violento a procedimentos desnecessários, repetitivos ou invasivos, que a façam reviver, sem estrita necessidade, a violência ou outras situações de sofrimento ou estigma. Pena: detenção de 3 meses a 1 ano e multa.",
        pista: "Incluído pela Lei 14.321/2022. Protege contra a 'revitimização' ou vitimização secundária: o sofrimento causado pelo próprio Estado ao atender a vítima.",
      },
      {
        termo: "Aumentos do art. 15-A",
        faz: "§ 1º: se o agente permite que terceiro intimide a vítima, gerando revitimização, a pena aumenta de 2/3. § 2º: se o próprio agente intimida a vítima, a pena é aplicada em dobro.",
        pista: "Terceiro intimida = mais 2/3. O próprio agente intimida = dobro.",
      },
      {
        termo: "Pena mais baixa da lei",
        faz: "O art. 15-A tem a menor pena da lei: 3 meses a 1 ano. É infração de menor potencial ofensivo.",
      },
      {
        termo: "Identificação ao preso (art. 16)",
        faz: "Deixar de se identificar ou se identificar falsamente ao preso no momento da captura ou quando deve fazê-lo durante a detenção ou prisão. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "O art. 16 foi vetado e o veto foi derrubado. O preso tem direito de saber quem o prendeu e quem o interroga (Constituição, art. 5º, LXIV).",
      },
      {
        termo: "Identificação no interrogatório",
        faz: "Mesma pena para o responsável pelo interrogatório na investigação que não se identifica ao preso ou se apresenta com identidade, cargo ou função falsa (art. 16, parágrafo único).",
      },
      {
        termo: "Interrogatório à noite (art. 18)",
        faz: "Submeter o preso a interrogatório policial durante o repouso noturno. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "Duas exceções: preso capturado em flagrante, ou preso que, assistido, aceita falar.",
      },
      {
        parte: "10. Juiz, advogado e cela",
        termo: "Pedido do preso ao juiz (art. 19)",
        faz: "Impedir ou retardar, sem justificativa, o envio do pedido do preso ao juiz para que ele analise a legalidade da prisão ou as condições da custódia. Pena: detenção de 1 a 4 anos e multa.",
      },
      {
        termo: "Juiz que não age (art. 19, parágrafo único)",
        faz: "Mesma pena para o magistrado que, sabendo do impedimento ou da demora, não toma providências para resolver, ou que, não sendo competente, não envia o pedido ao juiz competente.",
      },
      {
        termo: "Conversa com o advogado (art. 20)",
        faz: "Impedir, sem justa causa, a entrevista pessoal e reservada do preso com seu advogado. Pena: detenção de 6 meses a 2 anos e multa.",
      },
      {
        termo: "Antes e durante a audiência",
        faz: "Mesma pena para quem impede o preso, o réu solto ou o investigado de conversar a sós com o advogado ou defensor, por prazo razoável, antes da audiência, e de sentar ao lado dele e com ele se comunicar durante a audiência (art. 20, parágrafo único).",
        pista: "Exceções: durante o interrogatório e na audiência por videoconferência.",
      },
      {
        termo: "Homens e mulheres na mesma cela (art. 21)",
        faz: "Manter presos de ambos os sexos na mesma cela ou espaço de confinamento. Pena: detenção de 1 a 4 anos e multa.",
      },
      {
        termo: "Criança ou adolescente com adulto",
        faz: "Mesma pena para quem mantém, na mesma cela, criança ou adolescente junto com maior de idade ou em ambiente inadequado, observado o ECA (art. 21, parágrafo único).",
      },
      {
        parte: "11. Entrada em casa",
        termo: "Invasão de imóvel (art. 22)",
        faz: "Invadir ou entrar, às escondidas, com astúcia ou contra a vontade do ocupante, em imóvel alheio ou suas dependências, ou ali permanecer nessas condições, sem ordem judicial ou fora das condições da lei. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Três modos: clandestino (às escondidas), astucioso (com engano) ou contra a vontade do ocupante.",
      },
      {
        termo: "Forçar a abrir (art. 22, § 1º, I)",
        faz: "Mesma pena para quem obriga alguém, com violência ou grave ameaça, a liberar o acesso ao imóvel ou às suas dependências.",
      },
      {
        termo: "Busca fora do horário (art. 22, § 1º, III)",
        faz: "Mesma pena para quem cumpre mandado de busca e apreensão domiciliar depois das 21h ou antes das 5h.",
        pista: "Guarde os números da lei: de 5h às 21h a busca com mandado é permitida. O inciso II do § 1º foi vetado.",
      },
      {
        termo: "Quando não há crime (art. 22, § 2º)",
        faz: "Não há crime se a entrada for para prestar socorro, ou se houver fundados indícios de que é preciso entrar por causa de flagrante delito ou de desastre.",
        pista: "Liga com a Constituição (art. 5º, XI): a casa pode ser invadida sem ordem em flagrante, desastre ou para socorro, a qualquer hora; com ordem judicial, só durante o dia.",
      },
      {
        termo: "Fundadas razões",
        faz: "A entrada sem mandado por suspeita de flagrante precisa de fundadas razões, que possam ser justificadas depois. Denúncia anônima sozinha ou o simples nervosismo da pessoa não bastam, segundo os tribunais superiores.",
      },
      {
        parte: "12. Fraude e prova ilícita",
        termo: "Alterar a cena (art. 23)",
        faz: "Inovar artificiosamente, durante diligência, investigação ou processo, o estado de lugar, coisa ou pessoa, para se livrar de responsabilidade, para incriminar alguém ou para agravar a responsabilidade de alguém. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Exemplo: plantar uma arma ao lado de quem foi baleado pelo agente para simular confronto.",
      },
      {
        termo: "Outras fraudes (art. 23, parágrafo único)",
        faz: "Mesma pena para quem age com o fim de: I) fugir da responsabilidade civil ou administrativa por excesso cometido na diligência; II) omitir dados ou divulgar dados incompletos para desviar o rumo da investigação, da diligência ou do processo.",
      },
      {
        termo: "Morto levado ao hospital (art. 24)",
        faz: "Constranger, com violência ou grave ameaça, funcionário ou empregado de hospital público ou privado a internar para tratamento pessoa que já morreu, para alterar o local ou o momento do crime e atrapalhar a apuração. Pena: detenção de 1 a 4 anos e multa, mais a pena da violência.",
      },
      {
        termo: "Prova ilícita (art. 25)",
        faz: "Obter prova, em investigação ou fiscalização, por meio manifestamente ilícito. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Liga com a Constituição (art. 5º, LVI): são inadmissíveis no processo as provas obtidas por meios ilícitos.",
      },
      {
        termo: "Usar prova ilícita (art. 25, parágrafo único)",
        faz: "Mesma pena para quem usa a prova contra o investigado ou fiscalizado sabendo, antes, que ela é ilícita.",
      },
      {
        parte: "13. Investigação sem motivo",
        termo: "Investigar sem indício (art. 27)",
        faz: "Requisitar ou instaurar procedimento de investigação de infração penal ou administrativa contra alguém sem qualquer indício de crime, de ilícito funcional ou de infração administrativa. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "'Qualquer indício': se houver algum indício, não há este crime.",
      },
      {
        termo: "Sindicância não é crime (art. 27, parágrafo único)",
        faz: "Não há crime quando se trata de sindicância ou de investigação preliminar sumária, devidamente justificada.",
      },
      {
        termo: "Divulgar gravação (art. 28)",
        faz: "Divulgar gravação, ou trecho dela, sem relação com a prova que se quer produzir, expondo a intimidade ou a vida privada ou ferindo a honra ou a imagem do investigado ou acusado. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Exemplo: vazar uma escuta com conversa íntima que nada tem a ver com o crime investigado.",
      },
      {
        termo: "Informação falsa (art. 29)",
        faz: "Prestar informação falsa sobre procedimento judicial, policial, fiscal ou administrativo para prejudicar interesse do investigado. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "O parágrafo único, que punia quem omitia informação, foi vetado.",
      },
      {
        termo: "Processo sem justa causa (art. 30)",
        faz: "Iniciar ou levar adiante persecução penal, civil ou administrativa sem justa causa fundamentada ou contra quem sabe ser inocente. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Artigo vetado e depois restaurado pelo Congresso.",
      },
      {
        termo: "Investigação que não acaba (art. 31)",
        faz: "Estender, sem justificativa, a investigação, atrasando-a em prejuízo do investigado ou fiscalizado. Pena: detenção de 6 meses a 2 anos e multa.",
      },
      {
        termo: "Sem prazo fixado (art. 31, parágrafo único)",
        faz: "Mesma pena para quem, quando não existe prazo para executar ou concluir o procedimento, o estende sem motivo, atrasando-o em prejuízo do investigado ou fiscalizado.",
      },
      {
        termo: "Negar acesso aos autos (art. 32)",
        faz: "Negar ao interessado, ao defensor ou ao advogado acesso aos autos de investigação preliminar, termo circunstanciado, inquérito ou outro procedimento de investigação, ou impedir que tirem cópias. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "Ressalva: pode ser negado o acesso a diligências em andamento ou que indiquem diligências futuras, quando o sigilo for imprescindível. Liga com a Súmula Vinculante 14.",
      },
      {
        termo: "Súmula Vinculante 14",
        faz: "O defensor tem direito de acesso amplo às provas já documentadas no procedimento de investigação, no interesse do representado.",
        pista: "Provas já documentadas: sim. Diligências ainda em curso e sigilosas: não.",
      },
      {
        parte: "14. Exigência sem lei e carteirada",
        termo: "Exigir sem base legal (art. 33)",
        faz: "Exigir informação ou cumprimento de obrigação, inclusive dever de fazer ou de não fazer, sem expresso amparo legal. Pena: detenção de 6 meses a 2 anos e multa.",
      },
      {
        termo: "Carteirada (art. 33, parágrafo único)",
        faz: "Mesma pena para quem usa o cargo ou a função pública, ou invoca a condição de agente público, para fugir de obrigação legal ou para obter vantagem ou privilégio indevido.",
        pista: "Exemplo: agente que, parado numa blitz, mostra a carteira funcional para não receber a multa ou para não ter o veículo removido.",
      },
      {
        termo: "Carteirada e trânsito",
        faz: "O agente público fiscalizado no trânsito deve se submeter à fiscalização como qualquer pessoa. Usar o cargo para escapar da autuação pode configurar o art. 33, parágrafo único.",
      },
      {
        parte: "15. Juízes e tribunais",
        termo: "Bloqueio exagerado de contas (art. 36)",
        faz: "Decretar, em processo judicial, a indisponibilidade de ativos financeiros em valor que passe exageradamente do necessário para pagar a dívida e, depois que a parte demonstra o excesso, não corrigir. Pena: detenção de 1 a 4 anos e multa.",
        pista: "Duas condutas juntas: bloquear demais e, avisado, não corrigir.",
      },
      {
        termo: "Pedido de vista para atrasar (art. 37)",
        faz: "Demorar demais e sem justificativa no exame de processo em que pediu vista em órgão colegiado, para atrasar o andamento ou o julgamento. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "Órgão colegiado: tribunal ou turma em que vários julgadores decidem juntos.",
      },
      {
        parte: "16. Culpa antes da hora",
        termo: "Antecipar culpa (art. 38)",
        faz: "O responsável pela investigação, por meio de comunicação, inclusive rede social, atribuir culpa a alguém antes de concluída a apuração e formalizada a acusação. Pena: detenção de 6 meses a 2 anos e multa.",
        pista: "Artigo vetado e depois restaurado. Protege a presunção de inocência.",
      },
      {
        termo: "Quem comete o art. 38",
        faz: "Só o responsável pela investigação. Um agente que não participa da apuração não comete este crime específico.",
      },
      {
        termo: "Informar não é crime",
        faz: "Divulgar que houve uma operação ou uma prisão, de forma objetiva, não é crime. O crime é dizer que a pessoa é culpada antes de a apuração terminar e a acusação ser formalizada.",
      },
      {
        parte: "17. Processo e JECrim",
        termo: "Regras do processo (art. 39)",
        faz: "Ao processo e ao julgamento destes crimes aplicam-se, no que couber, o CPP e a Lei 9.099/1995 (Juizados Especiais Criminais).",
      },
      {
        termo: "Pena máxima de até 2 anos",
        faz: "Os crimes com pena de 6 meses a 2 anos e o art. 15-A (3 meses a 1 ano) são infrações de menor potencial ofensivo. Cabem termo circunstanciado, transação penal e o rito do JECrim.",
        pista: "Menor potencial ofensivo: pena máxima não superior a 2 anos.",
      },
      {
        termo: "Pena de 1 a 4 anos",
        faz: "Os crimes com pena de 1 a 4 anos não são de menor potencial ofensivo. Mas, como a pena mínima é de 1 ano, cabe a suspensão condicional do processo (Lei 9.099, art. 89).",
        pista: "Suspensão condicional do processo: pena mínima igual ou inferior a 1 ano.",
      },
      {
        termo: "Só duas faixas de pena",
        faz: "Quase todos os crimes da lei têm pena de 6 meses a 2 anos ou de 1 a 4 anos, sempre detenção e multa. A exceção é o art. 15-A (3 meses a 1 ano).",
      },
      {
        termo: "Penas de 1 a 4 anos",
        faz: "Arts. 9º, 10, 13, 15, 19, 21, 22, 23, 24, 25, 28, 30 e 36.",
        pista: "Em geral, as condutas mais graves: prisão ilegal, constranger preso, invadir casa, fraude, prova ilícita.",
      },
      {
        termo: "Penas de 6 meses a 2 anos",
        faz: "Arts. 12, 16, 18, 20, 27, 29, 31, 32, 33, 37 e 38.",
        pista: "Em geral, omissões e falhas de procedimento: não comunicar, não se identificar, atrasar, negar acesso.",
      },
      {
        termo: "Acordo de não persecução",
        faz: "Como as penas mínimas são inferiores a 4 anos, pode caber o acordo de não persecução penal do CPP (art. 28-A), se o crime não tiver violência ou grave ameaça e as outras condições estiverem presentes.",
        pista: "Crimes cometidos com violência ou grave ameaça (como o art. 13) não admitem esse acordo.",
      },
      {
        parte: "18. Artigos vetados",
        termo: "Artigos que não valem",
        faz: "Foram vetados, e por isso não são crimes desta lei, os arts. 11, 14, 17, 26, 34 e 35. Também foram vetados o inciso III do art. 5º, o inciso II do § 1º do art. 22 e o parágrafo único do art. 29.",
        pista: "Questão que cita um desses artigos como crime em vigor está errada.",
      },
      {
        termo: "Fotografar ou filmar o preso",
        faz: "O art. 14, que tratava de fotografar ou filmar o preso para expô-lo, foi vetado. Mas obrigar o preso, com violência ou grave ameaça, a se exibir à curiosidade pública continua crime pelo art. 13.",
      },
      {
        termo: "Algemas",
        faz: "O art. 17, que tratava do uso indevido de algemas, foi vetado. O uso de algemas segue regulado pela Súmula Vinculante 11, e o abuso pode gerar punição disciplinar, civil e nulidade do ato. Se houver exposição do preso com violência ou ameaça, pode cair no art. 13.",
      },
      {
        termo: "Flagrante preparado",
        faz: "O art. 26, que punia induzir alguém a cometer crime para prendê-lo em flagrante, foi vetado. Continua valendo a Súmula 145 do STF: não há crime quando a preparação do flagrante pela polícia torna impossível a consumação.",
      },
      {
        termo: "Reunião pacífica",
        faz: "O art. 35, que punia impedir reunião pacífica, foi vetado. O direito de reunião continua protegido pela Constituição (art. 5º, XVI).",
      },
      {
        termo: "Vetos derrubados",
        faz: "O Congresso derrubou parte dos vetos. Por isso valem, entre outros, o art. 3º (ação pública incondicionada), o inciso III do art. 13, o art. 16, o art. 30, o art. 32 e o art. 38.",
        pista: "Quando o texto da lei traz '(Promulgação partes vetadas)', é sinal de que o veto foi derrubado e o artigo vale.",
      },
      {
        parte: "19. Mudanças em outras leis",
        termo: "Prisão temporária (art. 40)",
        faz: "A lei mudou a Lei 7.960/1989: o mandado de prisão temporária deve trazer o tempo da prisão e o dia em que o preso será solto; acabado o prazo, quem cuida do preso deve soltá-lo sem precisar de nova ordem do juiz, salvo se já foi avisado da prorrogação ou da preventiva; e o dia em que o mandado é cumprido conta no prazo.",
        pista: "Prisão temporária: 5 dias, prorrogáveis por mais 5; em crime hediondo, 30 + 30.",
      },
      {
        termo: "Interceptação ilegal (art. 41)",
        faz: "A lei deu nova redação ao art. 10 da Lei 9.296/1996: é crime fazer interceptação telefônica, de informática ou telemática, promover escuta ambiental ou quebrar segredo da Justiça sem autorização judicial ou com objetivo não autorizado em lei. Pena: reclusão de 2 a 4 anos e multa.",
        pista: "É a única pena de reclusão ligada a esta lei, e está em outra lei. O juiz que manda fazer a interceptação com objetivo não autorizado responde pela mesma pena.",
      },
      {
        termo: "ECA (art. 42)",
        faz: "A lei incluiu o art. 227-A no ECA: nos crimes do ECA cometidos por servidor com abuso de autoridade, a perda do cargo (CP, art. 92, I) depende de reincidência. Havendo reincidência, a perda não depende da pena aplicada.",
      },
      {
        termo: "Prerrogativas do advogado (art. 43)",
        faz: "A lei criou o art. 7º-B no Estatuto da Advocacia: é crime violar os direitos do advogado dos incisos II, III, IV e V do art. 7º. São eles: inviolabilidade do escritório, conversa reservada com o cliente preso, presença de representante da OAB na prisão em flagrante ligada à advocacia e prisão em local especial antes do trânsito em julgado.",
        pista: "A pena era de 3 meses a 1 ano. A Lei 14.365/2022 aumentou para detenção de 2 a 4 anos e multa.",
      },
      {
        termo: "O que foi revogado (art. 44)",
        faz: "Foram revogados: a Lei 4.898/1965 inteira; o § 2º do art. 150 do Código Penal (aumento de pena da violação de domicílio cometida por funcionário público); e o art. 350 do Código Penal (exercício arbitrário ou abuso de poder).",
      },
      {
        parte: "20. Pegadinhas de prova",
        termo: "Existe forma culposa?",
        faz: "Não. Todos os crimes desta lei são dolosos e exigem a finalidade especial do art. 1º, § 1º.",
      },
      {
        termo: "Depende de representação?",
        faz: "Não. A ação é pública incondicionada. A vítima só age por queixa subsidiária se o MP ficar inerte.",
      },
      {
        termo: "Perda do cargo é automática?",
        faz: "Não. Exige reincidência em abuso de autoridade e decisão motivada na sentença. Vale também para a inabilitação de 1 a 5 anos.",
      },
      {
        termo: "Particular pode responder?",
        faz: "Sim, como coautor ou partícipe, se souber que age junto com agente público. Sozinho, o particular não comete esses crimes.",
      },
      {
        termo: "Busca às 20h ou às 5h30?",
        faz: "Permitida. O crime é cumprir mandado de busca domiciliar depois das 21h ou antes das 5h.",
      },
      {
        termo: "Interrogar à noite?",
        faz: "É crime interrogar o preso no repouso noturno, salvo se ele foi preso em flagrante ou se, assistido, concordar em falar.",
      },
      {
        termo: "Juiz que interpreta diferente?",
        faz: "Não comete crime. A divergência na interpretação da lei ou na avaliação de fatos e provas não é abuso.",
      },
      {
        termo: "Quantas penas restritivas?",
        faz: "Duas: prestação de serviços à comunidade ou a entidades públicas e suspensão do cargo por 1 a 6 meses, com perda dos vencimentos.",
      },
      {
        termo: "Lista de agentes fechada?",
        faz: "Não. O rol do art. 2º é exemplificativo ('mas não se limitando a') e alcança quem atua de forma transitória ou sem remuneração.",
      },
      {
        termo: "Terminou o prazo da queixa subsidiária",
        faz: "A vítima perde o direito à queixa, mas o MP ainda pode denunciar enquanto o crime não prescrever.",
      },
    ],
    cuidado:
      "Os erros mais comuns: achar que existe abuso culposo (não existe); achar que a ação depende de representação (é pública incondicionada); achar que a perda do cargo é automática (exige reincidência em abuso e motivação); trocar 1 a 6 meses (suspensão) por 1 a 5 anos (inabilitação); e cobrar como crime artigo vetado (11, 14, 17, 26, 34 e 35). Busca domiciliar com mandado: só entre 5h e 21h.",
  },
  questoes: [],
};

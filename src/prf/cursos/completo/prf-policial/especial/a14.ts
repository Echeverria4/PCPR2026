import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "especial-14",
  resumo: {
    ideia:
      "A Lei 12.850/2013 define organização criminosa (orgcrim), cria o crime de participar dela e dá à polícia e ao Ministério Público ferramentas especiais de investigação: colaboração premiada, ação controlada, infiltração de agentes, acesso a dados e outras. Também pune quem atrapalha essas investigações. Ela recebeu mudanças em 2019 (Pacote Anticrime), em 2025 (obstrução e conspiração, arts. 21-A e 21-B) e em 2026 (novo aumento de pena ligado ao ECA). Na PRF, o tema aparece no tráfico, no contrabando, no roubo de carga e no transporte de armas pelas rodovias. São 24 blocos: a lei e o conceito; orgcrim × outros grupos; o crime do art. 2º; obstrução da investigação; aumentos e agravante; funcionário público e policial; liderança e execução da pena; meios de obtenção de prova; colaboração: natureza e confidencialidade; tratativas e defensor; benefícios e resultados; suspensão e não oferecimento da denúncia; homologação do acordo; depois do acordo; sigilo e direitos do colaborador; ação controlada; infiltração presencial; infiltração virtual; dados, registros e captação; crimes dos arts. 18 a 21; obstrução e conspiração (2025); procedimento e regras finais; na abordagem da PRF; pegadinhas de prova.",
    itens: [
      {
        parte: "1. A lei e o conceito",
        termo: "Do que trata a lei (art. 1º)",
        faz: "Define organização criminosa e trata da investigação criminal, dos meios de obtenção da prova, das infrações penais correlatas e do procedimento criminal a ser aplicado.",
      },
      {
        termo: "Conceito de organização criminosa (art. 1º, §1º)",
        faz: "Associação de 4 ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, ainda que informalmente, com objetivo de obter, direta ou indiretamente, vantagem de qualquer natureza, mediante a prática de infrações penais cujas penas máximas sejam superiores a 4 anos, ou que sejam de caráter transnacional.",
        pista: "Cinco peças: 4 ou mais pessoas + estrutura ordenada + divisão de tarefas + busca de vantagem + infrações graves (pena máxima acima de 4 anos) ou transnacionais.",
      },
      {
        termo: "Pena máxima superior a 4 anos",
        faz: "A lei exige pena máxima MAIOR que 4 anos. Um grupo voltado só a infrações com pena máxima de exatamente 4 anos não forma orgcrim, a menos que elas tenham caráter transnacional.",
        pista: "Basta que alguma das infrações visadas pelo grupo tenha pena máxima acima de 4 anos (ex.: corrupção ativa, de 2 a 12 anos).",
      },
      {
        termo: "Caráter transnacional",
        faz: "Quando as infrações têm caráter transnacional (atravessam fronteiras), o grupo pode ser orgcrim mesmo que a pena máxima não passe de 4 anos.",
        pista: "Pena alta OU transnacionalidade: um dos dois basta.",
      },
      {
        termo: "Vantagem de qualquer natureza",
        faz: "A vantagem buscada pode ser econômica ou não (poder, prestígio, favores, controle). Também pode ser direta ou indireta.",
      },
      {
        termo: "Divisão de tarefas ainda que informal",
        faz: "Não precisa de estatuto, contrato ou cargos escritos. Basta que, na prática, cada integrante tenha uma função (quem financia, quem transporta, quem vigia, quem lava o dinheiro).",
      },
      {
        termo: "Infrações penais, e não só crimes",
        faz: "O §1º usa a expressão ampla infrações penais. A lei anterior de 2012 (Lei 12.694) falava apenas em crimes.",
      },
      {
        termo: "Outras situações em que a lei se aplica (art. 1º, §2º)",
        faz: "I – infrações previstas em tratado ou convenção internacional quando, iniciada a execução no País, o resultado tenha ou devesse ter ocorrido no estrangeiro, ou o contrário; II – organizações terroristas, entendidas como as voltadas para atos de terrorismo legalmente definidos (redação da Lei 13.260/2016, a Lei Antiterrorismo).",
      },
      {
        termo: "Por que a lei foi necessária",
        faz: "A Lei 9.034/1995 falava em organização criminosa, mas não a definia. Por um tempo, usou-se o conceito da convenção internacional contra o crime organizado transnacional (Decreto 5.015/2004). O STF entendeu que tratado não pode criar crime nem definir elemento de crime: só lei aprovada pelo Congresso pode.",
        pista: "Crime só nasce de lei em sentido estrito (princípio da legalidade).",
      },
      {
        termo: "Lei 12.694/2012 × Lei 12.850/2013",
        faz: "A Lei 12.694/2012 trouxe o primeiro conceito legal: 3 ou mais pessoas e crimes com pena máxima igual ou superior a 4 anos. A Lei 12.850/2013 trouxe o conceito atual: 4 ou mais pessoas e infrações com pena máxima superior a 4 anos. Prevalece o conceito de 2013; o resto da lei de 2012 continua valendo.",
        pista: "2012: 3 pessoas e pena igual ou maior que 4. 2013: 4 pessoas e pena maior que 4.",
      },
      {
        termo: "Revogação da lei antiga (art. 26)",
        faz: "A Lei 12.850/2013 revogou expressamente a Lei 9.034/1995.",
      },
      {
        parte: "2. Orgcrim × outros grupos",
        termo: "Associação criminosa (art. 288 do CP)",
        faz: "Associarem-se 3 ou mais pessoas para o fim específico de cometer crimes. Pena: reclusão de 1 a 3 anos. Aumenta até a metade se a associação é armada ou se houver participação de criança ou adolescente.",
        pista: "Não exige estrutura ordenada nem divisão de tarefas, só a união estável para cometer crimes.",
      },
      {
        termo: "Quem mudou o art. 288 (art. 24 da Lei 12.850)",
        faz: "Foi a própria Lei 12.850 que trocou o antigo crime de quadrilha ou bando (mais de 3 pessoas) pela associação criminosa (3 ou mais pessoas).",
      },
      {
        termo: "Associação para o tráfico (art. 35 da Lei 11.343/2006)",
        faz: "Associarem-se 2 ou mais pessoas para praticar, reiteradamente ou não, os crimes de tráfico dos arts. 33, caput e §1º, e 34 da Lei de Drogas. Pena: reclusão de 3 a 10 anos e multa.",
      },
      {
        termo: "Milícia privada (art. 288-A do CP)",
        faz: "Constituir, organizar, integrar, manter ou custear organização paramilitar, milícia particular, grupo ou esquadrão com a finalidade de praticar crimes previstos no CP. Pena: reclusão de 4 a 8 anos.",
      },
      {
        termo: "Facção criminosa (Lei 15.358/2026, pacote antifacção)",
        faz: "Lei de 2026 criou a figura da organização criminosa ultraviolenta, chamada facção criminosa: agrupamento de 3 ou mais pessoas que emprega violência, grave ameaça ou coação para impor controle territorial ou social, para atacar serviços, infraestrutura ou equipamentos essenciais, ou que pratica atos destinados à execução dos crimes previstos naquela lei.",
        pista: "É lei separada. O conceito de orgcrim da Lei 12.850 continua com 4 ou mais pessoas.",
      },
      {
        termo: "Quadro dos números",
        faz: "Associação para o tráfico: 2 ou mais. Associação criminosa: 3 ou mais. Facção criminosa (lei de 2026): 3 ou mais. Organização criminosa: 4 ou mais.",
        pista: "As provas trocam esses números. Decore a escada 2, 3, 3 e 4.",
      },
      {
        termo: "Se faltar algum requisito da orgcrim",
        faz: "Se o grupo é estável e quer cometer crimes, mas não tem 4 pessoas, estrutura ou divisão de tarefas, o caso pode cair na associação criminosa do art. 288 do CP (se tiver 3 ou mais pessoas).",
      },
      {
        parte: "3. O crime do art. 2º",
        termo: "Condutas (art. 2º, caput)",
        faz: "Promover, constituir, financiar ou integrar, pessoalmente ou por interposta pessoa, organização criminosa. Pena: reclusão de 3 a 8 anos e multa, sem prejuízo das penas das demais infrações penais praticadas.",
      },
      {
        termo: "O sentido de cada verbo",
        faz: "Promover = trabalhar a favor, divulgar, fazer crescer. Constituir = formar, criar. Financiar = pagar as despesas. Integrar = fazer parte.",
        pista: "Quem só financia ou promove também comete o crime, mesmo sem ser membro.",
      },
      {
        termo: "Por interposta pessoa",
        faz: "O crime pode ser cometido por meio de outra pessoa (um laranja, por exemplo), e não só pessoalmente.",
      },
      {
        termo: "Crime autônomo",
        faz: "O crime de orgcrim existe por si só, mesmo que o grupo ainda não tenha cometido nenhum dos crimes planejados. Se cometer, o agente responde pela orgcrim e por esses crimes, em concurso.",
        pista: "Sem prejuízo das penas das demais infrações = as penas se somam.",
      },
      {
        termo: "Bem jurídico e sujeitos",
        faz: "Protege a paz pública. Qualquer pessoa pode cometer (crime comum), mas são precisas pelo menos 4 (crime de concurso necessário). A vítima é a coletividade.",
      },
      {
        termo: "Contam no número mínimo",
        faz: "Pela doutrina majoritária, adolescentes e pessoas inimputáveis contam para chegar às 4 pessoas, mesmo que não respondam pelo crime.",
      },
      {
        termo: "Dolo",
        faz: "Só existe na forma dolosa: vontade de fazer parte de um grupo estável com o fim de obter vantagem por meio de infrações graves. Não há forma culposa.",
      },
      {
        termo: "Consumação e tentativa",
        faz: "Consuma-se quando a pessoa promove, constitui, financia ou integra o grupo, sem precisar que outro crime aconteça (crime formal). A tentativa, em regra, não é admitida.",
      },
      {
        termo: "Crime permanente",
        faz: "A consumação se prolonga enquanto o grupo existir e a pessoa continuar nele. Por isso, o flagrante é possível a qualquer momento durante esse tempo.",
      },
      {
        termo: "Orgcrim × simples concurso de pessoas",
        faz: "A união precisa ser estável e anterior aos crimes. Quatro pessoas que se juntam uma vez, para um crime só, formam concurso de pessoas, e não orgcrim.",
      },
      {
        parte: "4. Obstrução da investigação",
        termo: "Impedir ou embaraçar a investigação (art. 2º, §1º)",
        faz: "Nas mesmas penas (reclusão de 3 a 8 anos e multa) incorre quem impede ou, de qualquer forma, embaraça a investigação de infração penal que envolva organização criminosa, se o fato não constituir crime mais grave.",
      },
      {
        termo: "Mudança de 2025 no §1º",
        faz: "A Lei 15.245/2025 deu nova redação ao §1º e acrescentou a ressalva se o fato não constituir crime mais grave. Assim, se a conduta já for crime mais grave, responde-se por ele.",
        pista: "Crime subsidiário: só se aplica quando não há crime mais grave.",
      },
      {
        termo: "Quem pode cometer a obstrução",
        faz: "Qualquer pessoa, inclusive quem não faz parte da organização.",
      },
      {
        termo: "§1º × arts. 21-A e 21-B",
        faz: "O §1º pune qualquer forma de atrapalhar a investigação (pena de 3 a 8 anos). Os arts. 21-A e 21-B, de 2025, punem quem pede, manda ou combina violência ou grave ameaça contra quem atua no caso (pena de 4 a 12 anos).",
      },
      {
        parte: "5. Aumentos e agravante",
        termo: "Arma de fogo (art. 2º, §2º)",
        faz: "As penas aumentam-se até a metade se, na atuação da organização criminosa, houver emprego de arma de fogo.",
      },
      {
        termo: "Comando do grupo (art. 2º, §3º)",
        faz: "A pena é agravada para quem exerce o comando, individual ou coletivo, da organização criminosa, ainda que não pratique pessoalmente atos de execução.",
        pista: "É agravante, sem fração fixa na lei. O chefe responde mais, mesmo sem pôr a mão na massa.",
      },
      {
        termo: "Aumento de 1/6 a 2/3 (art. 2º, §4º)",
        faz: "Cinco hipóteses: I – criança ou adolescente, ou orgcrim voltada a crimes do ECA; II – concurso de funcionário público; III – produto ou proveito destinado ao exterior; IV – conexão com outras orgcrims independentes; V – transnacionalidade.",
      },
      {
        termo: "Inciso I com a mudança de 2026",
        faz: "Pela Lei 15.487/2026, a pena aumenta se há participação de criança ou adolescente OU se a organização criminosa é destinada ao cometimento dos crimes previstos no Estatuto da Criança e do Adolescente (Lei 8.069/1990).",
        pista: "Antes de 2026, o inciso I falava só na participação de criança ou adolescente.",
      },
      {
        termo: "Inciso II – funcionário público",
        faz: "Aumenta se há concurso de funcionário público, valendo-se a organização criminosa dessa condição para a prática de infração penal.",
        pista: "Não basta ter um servidor no grupo: o grupo precisa usar o cargo dele para cometer o crime.",
      },
      {
        termo: "Incisos III, IV e V",
        faz: "III – se o produto ou proveito da infração destinar-se, no todo ou em parte, ao exterior; IV – se a orgcrim mantém conexão com outras organizações criminosas independentes; V – se as circunstâncias do fato evidenciarem a transnacionalidade da organização.",
      },
      {
        termo: "Frações para não confundir",
        faz: "Arma de fogo: até a metade (§2º). Hipóteses do §4º: de 1/6 a 2/3. Comando: agravante sem fração (§3º).",
      },
      {
        parte: "6. Funcionário público e policial",
        termo: "Afastamento cautelar (art. 2º, §5º)",
        faz: "Se houver indícios suficientes de que o funcionário público integra a orgcrim, o juiz pode afastá-lo do cargo, emprego ou função, sem prejuízo da remuneração, quando a medida for necessária à investigação ou à instrução processual.",
        pista: "Afastado, mas recebendo: ainda não houve condenação.",
      },
      {
        termo: "Efeitos da condenação (art. 2º, §6º)",
        faz: "A condenação com trânsito em julgado acarreta ao funcionário público a perda do cargo, função, emprego ou mandato eletivo e a interdição para exercer função ou cargo público por 8 anos subsequentes ao cumprimento da pena.",
        pista: "A lei usa acarretará: o efeito decorre da própria condenação.",
      },
      {
        termo: "Interdição: compare com outras leis",
        faz: "Orgcrim: 8 anos depois de cumprida a pena. Tortura e lavagem de dinheiro: interdição pelo dobro do prazo da pena aplicada.",
      },
      {
        termo: "Qual cargo se perde",
        faz: "Para o STJ, a perda da função pública atinge o cargo ocupado quando o crime foi cometido.",
      },
      {
        termo: "Policial envolvido (art. 2º, §7º)",
        faz: "Se houver indícios de participação de policial nos crimes da lei, a Corregedoria de Polícia instaura inquérito policial e comunica ao Ministério Público, que designa membro para acompanhar o caso até a conclusão.",
        pista: "Quem instaura é a Corregedoria; o MP acompanha.",
      },
      {
        parte: "7. Liderança e execução da pena",
        termo: "Líderes armados (art. 2º, §8º)",
        faz: "As lideranças de organizações criminosas armadas ou que tenham armas à disposição devem iniciar o cumprimento da pena em estabelecimentos penais de segurança máxima (Pacote Anticrime, 2019).",
        pista: "A lei fala do tipo de estabelecimento, e não do regime inicial.",
      },
      {
        termo: "Vínculo mantido (art. 2º, §9º)",
        faz: "O condenado expressamente em sentença por integrar orgcrim ou por crime praticado por meio dela não pode progredir de regime nem obter livramento condicional ou outros benefícios prisionais se houver elementos de prova de que mantém o vínculo associativo.",
      },
      {
        termo: "Quando a orgcrim é hedionda",
        faz: "O crime de organização criminosa é hediondo quando direcionado à prática de crime hediondo ou equiparado (Lei 8.072/1990, art. 1º, parágrafo único, incluído pelo Pacote Anticrime).",
        pista: "Orgcrim comum não é hedionda. Só a voltada a hediondos ou equiparados (tráfico, tortura, terrorismo).",
      },
      {
        termo: "Progressão de quem comanda",
        faz: "Pela Lei de Execução Penal (art. 112, VI, b), quem é condenado por exercer o comando, individual ou coletivo, de orgcrim estruturada para a prática de crime hediondo ou equiparado só progride depois de cumprir 50% da pena.",
      },
      {
        termo: "Regime disciplinar diferenciado (RDD)",
        faz: "A LEP (art. 52, §1º, II) permite o RDD para o preso, provisório ou condenado, sobre o qual recaiam fundadas suspeitas de envolvimento em organização criminosa, associação criminosa ou milícia privada, mesmo sem falta grave.",
      },
      {
        parte: "8. Meios de obtenção de prova",
        termo: "Lista do art. 3º",
        faz: "Em qualquer fase da persecução penal, sem prejuízo de outros previstos em lei: I – colaboração premiada; II – captação ambiental de sinais eletromagnéticos, ópticos ou acústicos; III – ação controlada; IV – acesso a registros de ligações telefônicas e telemáticas, a dados cadastrais e a informações eleitorais ou comerciais; V – interceptação de comunicações telefônicas e telemáticas; VI – afastamento dos sigilos financeiro, bancário e fiscal; VII – infiltração, por policiais, em atividade de investigação; VIII – cooperação entre instituições e órgãos federais, distritais, estaduais e municipais.",
        pista: "São 8 meios. A lista não é fechada: outros previstos em lei também valem.",
      },
      {
        termo: "Em qualquer fase",
        faz: "Os meios podem ser usados no inquérito e também durante o processo.",
      },
      {
        termo: "Meio de prova × meio de obtenção de prova",
        faz: "Meio de prova é o que o juiz usa para decidir (testemunho, perícia, documento). Meio de obtenção de prova é o caminho para chegar a essas provas. Colaboração, infiltração e ação controlada são meios de obtenção.",
      },
      {
        termo: "Interceptação e quebra de sigilos",
        faz: "A interceptação (inciso V) e o afastamento dos sigilos financeiro, bancário e fiscal (inciso VI) seguem a legislação específica e dependem de ordem judicial (Lei 9.296/1996 e Lei Complementar 105/2001).",
      },
      {
        termo: "Dispensa de licitação (art. 3º, §§1º e 2º)",
        faz: "Se for preciso manter em sigilo a capacidade de investigação, pode-se dispensar licitação para contratar serviços técnicos especializados e comprar ou alugar equipamentos de rastreamento e obtenção de provas de captação ambiental e interceptação. Nesse caso, a contratação é comunicada ao órgão de controle interno.",
      },
      {
        parte: "9. Colaboração: natureza e confidencialidade",
        termo: "O que é colaboração premiada",
        faz: "Técnica especial de investigação em que um investigado ou acusado confessa sua participação e entrega informações úteis às autoridades, recebendo em troca um benefício previsto em lei.",
      },
      {
        termo: "Colaboração × delação",
        faz: "Colaboração é o gênero: o colaborador pode, por exemplo, só ajudar a achar a vítima ou recuperar dinheiro. Delação é uma espécie: o colaborador aponta outros envolvidos.",
        pista: "Toda delação é colaboração; nem toda colaboração é delação.",
      },
      {
        termo: "Natureza jurídica (art. 3º-A)",
        faz: "O acordo de colaboração premiada é negócio jurídico processual e meio de obtenção de prova, que pressupõe utilidade e interesse públicos.",
        pista: "Não é meio de prova. É negócio jurídico processual e meio de obtenção de prova.",
      },
      {
        termo: "Marco de confidencialidade (art. 3º-B)",
        faz: "O recebimento da proposta marca o início das negociações e o começo da confidencialidade. Divulgar as tratativas ou documentos delas é violação de sigilo e quebra da confiança e da boa-fé, até que o sigilo seja levantado por decisão judicial.",
      },
      {
        termo: "Indeferimento sumário (art. 3º-B, §1º)",
        faz: "A proposta pode ser negada logo de início, com justificativa, dando-se ciência ao interessado.",
      },
      {
        termo: "Termo de Confidencialidade (art. 3º-B, §2º)",
        faz: "Se não houver indeferimento sumário, as partes firmam Termo de Confidencialidade para seguir com as tratativas. Ele vincula os órgãos envolvidos e impede o indeferimento posterior sem justa causa.",
      },
      {
        termo: "Investigação continua (art. 3º-B, §3º)",
        faz: "Receber a proposta ou assinar o Termo de Confidencialidade não suspende, por si só, a investigação, salvo acordo em contrário sobre medidas cautelares, assecuratórias e cíveis.",
      },
      {
        termo: "Instrução prévia (art. 3º-B, §4º)",
        faz: "O acordo pode ser precedido de instrução quando for preciso identificar ou completar o objeto, os fatos narrados, sua definição jurídica, relevância, utilidade e interesse público.",
      },
      {
        termo: "Quem assina os termos (art. 3º-B, §5º)",
        faz: "Os termos de recebimento da proposta e de confidencialidade são feitos pelo celebrante e assinados por ele, pelo colaborador e pelo advogado ou defensor público com poderes específicos.",
      },
      {
        termo: "Acordo que não sai (art. 3º-B, §6º)",
        faz: "Se o acordo não for celebrado por iniciativa do celebrante, ele não pode usar as informações ou provas apresentadas pelo colaborador de boa-fé para nenhuma outra finalidade.",
      },
      {
        parte: "10. Tratativas e defensor",
        termo: "Como a proposta chega (art. 3º-C)",
        faz: "A proposta vem com procuração do interessado com poderes específicos para iniciar a colaboração, ou é assinada pessoalmente pela parte e por seu advogado ou defensor público.",
      },
      {
        termo: "Sempre com defensor (art. 3º-C, §1º)",
        faz: "Nenhuma tratativa sobre colaboração premiada pode ser feita sem a presença de advogado constituído ou defensor público.",
      },
      {
        termo: "Conflito de interesses ou pessoa pobre (art. 3º-C, §2º)",
        faz: "Se houver conflito de interesses ou se o colaborador for hipossuficiente, o celebrante deve pedir a presença de outro advogado ou a participação de defensor público.",
      },
      {
        termo: "O que o colaborador deve contar (art. 3º-C, §3º)",
        faz: "Deve narrar todos os fatos ilícitos de que participou e que tenham relação direta com os fatos investigados.",
        pista: "O limite é a relação DIRETA com os fatos investigados.",
      },
      {
        termo: "Papel da defesa (art. 3º-C, §4º)",
        faz: "Cabe à defesa instruir a proposta e os anexos com os fatos bem descritos, com todas as circunstâncias, indicando as provas e os elementos de corroboração.",
      },
      {
        termo: "Defensor em todos os atos (art. 4º, §15)",
        faz: "Em todos os atos de negociação, confirmação e execução da colaboração, o colaborador deve estar assistido por defensor.",
      },
      {
        termo: "Quem pode celebrar o acordo",
        faz: "O Ministério Público ou o delegado de polícia. O STF (ADI 5508) confirmou que o delegado pode celebrar acordo na fase do inquérito, com manifestação do MP.",
        pista: "O juiz nunca celebra nem negocia: só homologa.",
      },
      {
        parte: "11. Benefícios e resultados",
        termo: "Os três prêmios (art. 4º, caput)",
        faz: "O juiz pode, a requerimento das partes: conceder perdão judicial; reduzir em até 2/3 a pena privativa de liberdade; ou substituí-la por restritiva de direitos.",
      },
      {
        termo: "Colaboração efetiva e voluntária",
        faz: "O colaborador precisa ajudar de forma efetiva (com resultado) e voluntária (sem coação) a investigação e o processo.",
        pista: "Voluntária não é o mesmo que espontânea: a ideia pode ter vindo da polícia, do MP ou do advogado.",
      },
      {
        termo: "Resultados exigidos (art. 4º, I a V)",
        faz: "Pelo menos um destes: I – identificar os demais coautores e partícipes e as infrações que praticaram; II – revelar a estrutura hierárquica e a divisão de tarefas; III – prevenir infrações decorrentes das atividades do grupo; IV – recuperar, total ou parcialmente, o produto ou proveito das infrações; V – localizar eventual vítima com a integridade física preservada.",
        pista: "Um ou mais resultados. Não precisa alcançar todos.",
      },
      {
        termo: "Critérios para o benefício (art. 4º, §1º)",
        faz: "Em qualquer caso, o benefício leva em conta a personalidade do colaborador, a natureza, as circunstâncias, a gravidade e a repercussão social do fato e a eficácia da colaboração.",
      },
      {
        termo: "Perdão judicial a qualquer tempo (art. 4º, §2º)",
        faz: "Pela relevância da colaboração, o MP, a qualquer tempo, e o delegado, nos autos do inquérito e com manifestação do MP, podem requerer ou representar ao juiz pelo perdão judicial, ainda que ele não estivesse previsto na proposta inicial. Aplica-se, no que couber, o art. 28 do CPP.",
      },
      {
        termo: "Colaboração depois da sentença (art. 4º, §5º)",
        faz: "A pena pode ser reduzida até a metade, ou admite-se a progressão de regime ainda que ausentes os requisitos objetivos.",
        pista: "Antes da sentença: até 2/3. Depois da sentença: até a metade ou progressão.",
      },
      {
        termo: "Em que momento cabe o acordo",
        faz: "Na fase de investigação, durante o processo e até na execução da pena.",
      },
      {
        parte: "12. Suspensão e não oferecimento da denúncia",
        termo: "Suspensão do prazo (art. 4º, §3º)",
        faz: "O prazo para oferecer a denúncia, ou o próprio processo, relativos ao colaborador, pode ser suspenso por até 6 meses, prorrogáveis por igual período, até que se cumpram as medidas de colaboração. A prescrição fica suspensa junto.",
      },
      {
        termo: "Não oferecimento da denúncia (art. 4º, §4º)",
        faz: "O MP pode deixar de oferecer denúncia se a proposta se referir a infração de cuja existência não tinha prévio conhecimento e o colaborador: I – não for o líder da organização criminosa; II – for o primeiro a prestar efetiva colaboração.",
        pista: "Três requisitos juntos: infração desconhecida + não ser o líder + ser o primeiro.",
      },
      {
        termo: "O que é conhecimento prévio (art. 4º, §4º-A)",
        faz: "Existe conhecimento prévio quando o MP ou a autoridade policial competente já instaurou inquérito ou procedimento investigatório para apurar os fatos que o colaborador apresenta.",
      },
      {
        termo: "Benefício exclusivo do MP",
        faz: "Só o Ministério Público, titular da ação penal, pode deixar de oferecer a denúncia. O delegado não pode prometer esse prêmio.",
      },
      {
        parte: "13. Homologação do acordo",
        termo: "Juiz fora da negociação (art. 4º, §6º)",
        faz: "O juiz não participa das negociações. Elas acontecem entre o delegado, o investigado e o defensor, com manifestação do MP, ou entre o MP, o investigado ou acusado e o defensor.",
        pista: "Garante a imparcialidade do juiz, que depois vai julgar.",
      },
      {
        termo: "O que o termo de acordo contém (art. 6º)",
        faz: "Por escrito: I – relato da colaboração e possíveis resultados; II – condições da proposta do MP ou do delegado; III – declaração de aceitação do colaborador e do defensor; IV – assinaturas do MP ou do delegado, do colaborador e do defensor; V – medidas de proteção ao colaborador e à família, quando necessário.",
      },
      {
        termo: "Distribuição sigilosa (art. 7º)",
        faz: "O pedido de homologação é distribuído em sigilo, com apenas informações que não permitam identificar o colaborador nem o objeto. As informações detalhadas vão direto ao juiz, que decide em 48 horas (§1º).",
      },
      {
        termo: "O que vai ao juiz (art. 4º, §7º)",
        faz: "O termo, as declarações do colaborador e cópia da investigação. O juiz ouve o colaborador em sigilo, acompanhado do defensor.",
      },
      {
        termo: "O que o juiz confere (art. 4º, §7º, I a IV)",
        faz: "I – regularidade e legalidade; II – se os benefícios combinados são os previstos em lei; III – se os resultados combinados atingem os mínimos da lei; IV – se a vontade foi livre, sobretudo quando o colaborador está ou esteve sob medida cautelar (presos, por exemplo).",
      },
      {
        termo: "Cláusulas nulas sobre a pena (art. 4º, §7º, II)",
        faz: "São nulas as cláusulas que violem o critério do regime inicial do art. 33 do CP, as regras de cada regime do CP e da LEP e os requisitos de progressão não abrangidos pelo §5º.",
        pista: "O acordo não pode inventar regime de pena fora da lei.",
      },
      {
        termo: "Renúncia ao recurso é nula (art. 4º, §7º-B)",
        faz: "São nulas de pleno direito as cláusulas em que o colaborador renuncia ao direito de impugnar a decisão de homologação.",
      },
      {
        termo: "Recusa da homologação (art. 4º, §8º)",
        faz: "O juiz pode recusar a homologação da proposta que não cumpre os requisitos legais, devolvendo-a às partes para os ajustes necessários.",
      },
      {
        termo: "Análise antes dos benefícios (art. 4º, §7º-A)",
        faz: "Antes de conceder os benefícios, o juiz ou tribunal analisa de forma fundamentada o mérito da denúncia, o perdão judicial e as primeiras etapas de aplicação da pena, salvo quando o acordo prevê o não oferecimento da denúncia ou quando a sentença já foi dada.",
      },
      {
        termo: "Homologar não é condenar",
        faz: "Na homologação, o juiz confere legalidade, regularidade e voluntariedade. Ele não decide ali se o que o colaborador contou é verdade: isso fica para a sentença.",
      },
      {
        termo: "Juízo aparente (STJ)",
        faz: "A homologação por juiz de primeiro grau de acordo que cita autoridade com foro no STJ não usurpa a competência do tribunal: vale a teoria do juízo aparente, e os autos devem ser enviados logo ao foro competente.",
      },
      {
        parte: "14. Depois do acordo",
        termo: "Novas oitivas (art. 4º, §9º)",
        faz: "Depois de homologado o acordo, o colaborador pode ser ouvido pelo MP ou pelo delegado responsável, sempre acompanhado do defensor.",
      },
      {
        termo: "Retratação (art. 4º, §10)",
        faz: "As partes podem se retratar da proposta. Nesse caso, as provas autoincriminatórias produzidas pelo colaborador não podem ser usadas exclusivamente contra ele.",
      },
      {
        termo: "Delatado fala por último (art. 4º, §10-A)",
        faz: "Em todas as fases do processo, o réu delatado tem o direito de se manifestar depois de terminado o prazo do réu que o delatou.",
        pista: "Quem é acusado responde depois de ouvir a acusação, como já decidia o STF.",
      },
      {
        termo: "Sentença (art. 4º, §11)",
        faz: "A sentença aprecia os termos do acordo homologado e a eficácia da colaboração.",
      },
      {
        termo: "Colaborador ainda pode depor (art. 4º, §12)",
        faz: "Mesmo com perdão judicial ou sem ter sido denunciado, o colaborador pode ser ouvido em juízo a pedido das partes ou por iniciativa do juiz.",
      },
      {
        termo: "Gravação das tratativas (art. 4º, §13)",
        faz: "O registro das tratativas e dos atos de colaboração deve ser feito por gravação magnética, estenotipia, meio digital ou técnica parecida, inclusive audiovisual, com cópia para o colaborador.",
        pista: "Depois de 2019, gravar passou a ser obrigatório.",
      },
      {
        termo: "Sem direito ao silêncio (art. 4º, §14)",
        faz: "Nos depoimentos, o colaborador renuncia, na presença do defensor, ao direito ao silêncio e fica sujeito ao compromisso legal de dizer a verdade.",
      },
      {
        termo: "Palavra do colaborador sozinha não basta (art. 4º, §16)",
        faz: "Nenhuma destas medidas pode se basear apenas nas declarações do colaborador: I – medidas cautelares reais ou pessoais; II – recebimento de denúncia ou queixa-crime; III – sentença condenatória.",
        pista: "Precisa de outras provas que confirmem (corroboração).",
      },
      {
        termo: "Rescisão por omissão (art. 4º, §17)",
        faz: "O acordo homologado pode ser rescindido se houver omissão dolosa sobre os fatos objeto da colaboração.",
      },
      {
        termo: "Rescisão por continuar no crime (art. 4º, §18)",
        faz: "O acordo pressupõe que o colaborador pare de se envolver em conduta ilícita ligada ao objeto da colaboração, sob pena de rescisão.",
      },
      {
        termo: "Retratação × rescisão",
        faz: "Retratação: as partes desistem da proposta antes de concluída (§10). Rescisão: o acordo já homologado é desfeito porque o colaborador escondeu fatos de propósito ou continuou no crime (§§17 e 18).",
      },
      {
        parte: "15. Sigilo e direitos do colaborador",
        termo: "Quem vê os autos (art. 7º, §2º)",
        faz: "O acesso aos autos é restrito ao juiz, ao MP e ao delegado. O defensor tem amplo acesso aos elementos de prova ligados ao direito de defesa, com autorização judicial, salvo os referentes a diligências em andamento.",
      },
      {
        termo: "Até quando dura o sigilo (art. 7º, §3º)",
        faz: "O acordo e os depoimentos do colaborador ficam em sigilo até o recebimento da denúncia ou da queixa-crime, e o juiz não pode decidir pela publicidade antes disso em nenhuma hipótese.",
        pista: "O STF já dizia: o sigilo vai, no máximo, até o recebimento da denúncia.",
      },
      {
        termo: "Compartilhamento entre juízos (STF)",
        faz: "O STF admite compartilhar a colaboração premiada com outros juízos, desde que os fatos sejam delimitados.",
      },
      {
        termo: "Direitos do colaborador (art. 5º) — parte 1",
        faz: "I – usufruir das medidas de proteção previstas na legislação específica (Lei 9.807/1999); II – ter nome, qualificação, imagem e demais informações pessoais preservados; III – ser conduzido, em juízo, separadamente dos demais coautores e partícipes.",
      },
      {
        termo: "Direitos do colaborador (art. 5º) — parte 2",
        faz: "IV – participar das audiências sem contato visual com os outros acusados; V – não ter a identidade revelada pelos meios de comunicação, nem ser fotografado ou filmado, sem prévia autorização por escrito; VI – cumprir pena ou prisão cautelar em estabelecimento penal diferente do dos corréus ou condenados.",
        pista: "Quase todos os direitos servem para proteger a vida do colaborador.",
      },
      {
        parte: "16. Ação controlada",
        termo: "Conceito (art. 8º)",
        faz: "Retardar a intervenção policial ou administrativa sobre ação praticada por orgcrim ou ligada a ela, mantendo-a sob observação e acompanhamento, para que a medida aconteça no momento mais eficaz para formar provas e obter informações.",
        pista: "Também chamada de flagrante retardado, diferido ou prorrogado.",
      },
      {
        termo: "Policial ou administrativa",
        faz: "O retardamento pode ser da intervenção policial (adiar a prisão em flagrante) ou da administrativa (adiar uma fiscalização, uma apreensão administrativa).",
      },
      {
        termo: "Para que serve",
        faz: "Esperar o melhor momento permite alcançar mais integrantes, chefes e bens do grupo, em vez de prender só quem está à vista.",
      },
      {
        termo: "Comunicação prévia ao juiz (art. 8º, §1º)",
        faz: "O retardamento é comunicado antes ao juiz competente, que, se for o caso, estabelece os limites e comunica ao Ministério Público.",
        pista: "Na Lei 12.850 basta COMUNICAR; não precisa de autorização judicial.",
      },
      {
        termo: "Sigilo da comunicação (art. 8º, §§2º e 3º)",
        faz: "A comunicação é distribuída em sigilo, sem informações que revelem a operação. Até o fim da diligência, só o juiz, o MP e o delegado têm acesso aos autos.",
      },
      {
        termo: "Auto circunstanciado (art. 8º, §4º)",
        faz: "Ao terminar a diligência, lavra-se auto circunstanciado sobre a ação controlada.",
      },
      {
        termo: "Cruzando fronteiras (art. 9º)",
        faz: "Se a ação controlada envolver transposição de fronteiras, o retardamento só pode ocorrer com a cooperação das autoridades dos países que sejam provável itinerário ou destino do investigado, para reduzir os riscos de fuga e de extravio do produto, objeto, instrumento ou proveito do crime.",
      },
      {
        termo: "Ação controlada em outras leis",
        faz: "Na Lei de Drogas (art. 53, II), a não atuação policial depende de autorização judicial, ouvido o MP. Na Lei de Lavagem (art. 4º-B), o juiz, ouvido o MP, pode suspender ordem de prisão ou medidas sobre bens quando a execução imediata atrapalhar a investigação.",
        pista: "Orgcrim: comunicação. Drogas: autorização judicial.",
      },
      {
        termo: "Ação controlada × flagrante preparado",
        faz: "Na ação controlada, o crime acontece por vontade do grupo e a polícia só adia a intervenção: é legal. No flagrante preparado, a polícia provoca o crime e impede que ele se consume: é crime impossível (Súmula 145 do STF).",
      },
      {
        termo: "Limite do bom senso",
        faz: "A doutrina pede proporcionalidade: a polícia deve avaliar se esperar não vai expor pessoas a perigo grave.",
      },
      {
        parte: "17. Infiltração presencial",
        termo: "Conceito",
        faz: "Policial entra de forma disfarçada e estável na orgcrim, age como se fosse integrante e esconde a identidade real, com o fim de identificar fontes de prova e obter informações para desmontar o grupo.",
      },
      {
        termo: "Quem pode ser infiltrado (art. 10)",
        faz: "Apenas agentes de polícia, em tarefas de investigação. Para a doutrina, particulares não podem ser infiltrados com base nesta lei.",
      },
      {
        termo: "Como começa (art. 10, caput)",
        faz: "Por representação do delegado ou requerimento do MP (este, com manifestação técnica do delegado quando pedido no curso do inquérito). Depende de autorização judicial circunstanciada, motivada e sigilosa, que fixa os limites.",
        pista: "Infiltração SEMPRE exige autorização judicial.",
      },
      {
        termo: "MP ouvido (art. 10, §1º)",
        faz: "Quando o pedido vem do delegado, o juiz ouve o MP antes de decidir.",
      },
      {
        termo: "Requisitos (art. 10, §2º)",
        faz: "Indícios de infração penal do art. 1º e prova que não possa ser produzida por outros meios disponíveis.",
        pista: "É a última opção: só quando os outros meios não bastam.",
      },
      {
        termo: "Prazo (art. 10, §3º)",
        faz: "Até 6 meses, com possibilidade de renovações, desde que comprovada a necessidade.",
        pista: "Na infiltração presencial a lei não fixa um limite total; na virtual, o total é de 720 dias.",
      },
      {
        termo: "Relatórios (art. 10, §§4º e 5º)",
        faz: "Ao fim do prazo, o relatório circunstanciado vai ao juiz, que cientifica o MP logo em seguida. Durante o inquérito, o delegado pode exigir de seus agentes, e o MP pode requisitar, a qualquer tempo, relatório da infiltração.",
      },
      {
        termo: "O que o pedido informa (art. 11)",
        faz: "A necessidade da medida, o alcance das tarefas dos agentes e, quando possível, os nomes ou apelidos dos investigados e o local da infiltração.",
      },
      {
        termo: "Identidade fictícia (art. 11, parágrafo único)",
        faz: "Os órgãos de registro e cadastro público podem incluir em seus bancos de dados, por procedimento sigiloso e requisição do juiz, as informações necessárias para a identidade fictícia do agente.",
      },
      {
        termo: "Pedido sigiloso e decisão em 24 horas (art. 12)",
        faz: "O pedido é distribuído em sigilo, sem informações que revelem a operação ou o agente. As informações sobre a necessidade vão direto ao juiz, que decide em 24 horas, depois da manifestação do MP ou do delegado.",
        pista: "Colaboração: 48 horas. Infiltração: 24 horas.",
      },
      {
        termo: "Autos com a denúncia (art. 12, §2º)",
        faz: "Os autos da infiltração acompanham a denúncia e ficam disponíveis para a defesa, preservando-se a identidade do agente.",
      },
      {
        termo: "Risco iminente (art. 12, §3º)",
        faz: "Se houver indícios seguros de que o agente corre risco iminente, a operação é sustada por requisição do MP ou pelo delegado, com ciência imediata ao MP e ao juiz.",
      },
      {
        termo: "Excessos do agente (art. 13)",
        faz: "O agente que não guardar proporcionalidade com a finalidade da investigação responde pelos excessos.",
      },
      {
        termo: "Crime do infiltrado (art. 13, parágrafo único)",
        faz: "Não é punível o crime praticado pelo agente infiltrado durante a investigação quando inexigível conduta diversa.",
        pista: "Inexigibilidade de conduta diversa afasta a culpabilidade.",
      },
      {
        termo: "Direitos do agente infiltrado (art. 14)",
        faz: "I – recusar ou fazer cessar a infiltração; II – ter a identidade alterada e usar as medidas de proteção a testemunhas; III – ter nome, qualificação, imagem, voz e demais dados preservados, salvo decisão judicial em contrário; IV – não ter a identidade revelada nem ser fotografado ou filmado pelos meios de comunicação sem autorização por escrito.",
        pista: "O agente pode recusar: a infiltração depende do consentimento dele.",
      },
      {
        termo: "Infiltrado × agente disfarçado",
        faz: "O infiltrado entra no grupo de forma estável e com autorização judicial. O agente disfarçado (criado em 2019 na Lei de Drogas e no Estatuto do Desarmamento) atua de forma pontual, por exemplo se passando por comprador, quando há elementos razoáveis de conduta criminosa que já existia antes.",
      },
      {
        parte: "18. Infiltração virtual",
        termo: "Infiltração na internet (art. 10-A)",
        faz: "Agentes de polícia podem se infiltrar na internet para investigar os crimes desta lei e os conexos praticados por orgcrims, cumprindo os requisitos do art. 10 e demonstrando a necessidade, o alcance das tarefas, os nomes ou apelidos dos investigados e, quando possível, os dados de conexão ou cadastrais que permitam identificá-los.",
      },
      {
        termo: "Dados de conexão (art. 10-A, §1º, I)",
        faz: "Hora, data, início, término, duração, endereço IP usado e terminal de origem da conexão.",
      },
      {
        termo: "Dados cadastrais (art. 10-A, §1º, II)",
        faz: "Nome e endereço do assinante ou usuário a quem o endereço IP, a identificação de usuário ou o código de acesso foi atribuído no momento da conexão.",
      },
      {
        termo: "MP ouvido e requisitos (art. 10-A, §§2º e 3º)",
        faz: "Se o pedido vem do delegado, o juiz ouve o MP antes de decidir. A infiltração virtual exige indícios de infração do art. 1º e prova que não possa ser produzida por outros meios.",
      },
      {
        termo: "Prazo (art. 10-A, §4º)",
        faz: "Até 6 meses, com renovações por ordem judicial fundamentada, desde que o total não passe de 720 dias e a necessidade seja comprovada.",
        pista: "Compare: no ECA (art. 190-A), a infiltração virtual é de até 90 dias por vez, também com total de 720 dias.",
      },
      {
        termo: "Fim do prazo (art. 10-A, §5º)",
        faz: "O relatório circunstanciado e todos os atos eletrônicos da operação são registrados, gravados, armazenados e apresentados ao juiz, que cientifica o MP logo em seguida.",
      },
      {
        termo: "Relatório a qualquer tempo (art. 10-A, §6º)",
        faz: "Durante o inquérito, o delegado pode exigir de seus agentes, e o MP e o juiz podem requisitar, a qualquer tempo, relatório da infiltração.",
      },
      {
        termo: "Prova nula (art. 10-A, §7º)",
        faz: "É nula a prova obtida sem cumprir as regras do art. 10-A.",
      },
      {
        termo: "Sigilo da operação (art. 10-B)",
        faz: "As informações da infiltração vão direto ao juiz que autorizou a medida, que cuida do sigilo. Antes do fim da operação, só o juiz, o MP e o delegado responsável acessam os autos.",
      },
      {
        termo: "Ocultar a identidade não é crime (art. 10-C)",
        faz: "Não comete crime o policial que esconde a identidade para, pela internet, colher indícios de autoria e materialidade dos crimes do art. 1º. Se fugir da estrita finalidade da investigação, responde pelos excessos.",
      },
      {
        termo: "Registro final (art. 10-D)",
        faz: "Concluída a investigação, todos os atos eletrônicos são registrados, gravados, armazenados e enviados ao juiz e ao MP com relatório circunstanciado. Eles formam autos apartados, juntados ao processo com o inquérito, preservando a identidade do agente e a intimidade dos envolvidos.",
      },
      {
        parte: "19. Dados, registros e captação",
        termo: "Dados cadastrais sem ordem judicial (art. 15)",
        faz: "O delegado e o MP têm acesso, independentemente de autorização judicial, apenas aos dados cadastrais do investigado que informem exclusivamente qualificação pessoal, filiação e endereço, mantidos pela Justiça Eleitoral, empresas telefônicas, instituições financeiras, provedores de internet e administradoras de cartão de crédito.",
        pista: "Só três dados: qualificação, filiação e endereço. Extrato, conversa e conteúdo precisam de ordem judicial.",
      },
      {
        termo: "Empresas de transporte (art. 16)",
        faz: "Devem permitir, por 5 anos, acesso direto e permanente do juiz, do MP ou do delegado aos bancos de dados de reservas e registro de viagens.",
      },
      {
        termo: "Empresas de telefonia (art. 17)",
        faz: "As concessionárias de telefonia fixa ou móvel guardam, por 5 anos, os registros dos números de origem e de destino das ligações internacionais, interurbanas e locais, à disposição do delegado e do MP.",
        pista: "Transporte e telefonia: 5 anos.",
      },
      {
        termo: "Registros × conteúdo",
        faz: "Registro de ligação mostra quem ligou para quem, quando e por quanto tempo. O conteúdo da conversa só se obtém por interceptação, com ordem judicial (Lei 9.296/1996).",
      },
      {
        termo: "Captação ambiental",
        faz: "Registro de sinais eletromagnéticos, ópticos ou acústicos (som e imagem) de conversas e fatos no ambiente onde as pessoas estão. É diferente da interceptação, que capta comunicação telefônica ou telemática à distância.",
      },
      {
        termo: "Requisitos da captação ambiental (Lei 9.296/1996, art. 8º-A)",
        faz: "Autorização do juiz, a requerimento da autoridade policial ou do MP, quando a prova não puder ser feita por outros meios igualmente eficazes e houver elementos razoáveis de autoria e participação em infrações com pena máxima superior a 4 anos ou conexas.",
      },
      {
        termo: "Prazo da captação ambiental",
        faz: "Até 15 dias, renovável por decisão judicial por iguais períodos, se comprovada a indispensabilidade e houver atividade criminal permanente, habitual ou continuada.",
      },
      {
        termo: "Gravação feita por um dos interlocutores",
        faz: "A captação ambiental feita por um dos participantes da conversa, sem conhecimento prévio da polícia ou do MP, pode ser usada em favor da defesa, se demonstrada a integridade da gravação (Lei 9.296/1996, art. 8º-A, §4º).",
      },
      {
        parte: "20. Crimes dos arts. 18 a 21",
        termo: "Expor o colaborador (art. 18)",
        faz: "Revelar a identidade, fotografar ou filmar o colaborador sem sua prévia autorização por escrito. Pena: reclusão de 1 a 3 anos e multa.",
      },
      {
        termo: "Colaboração mentirosa (art. 19)",
        faz: "Imputar falsamente, a pretexto de colaborar com a Justiça, infração penal a pessoa que sabe ser inocente, ou revelar informações sobre a estrutura da orgcrim que sabe serem falsas. Pena: reclusão de 1 a 4 anos e multa.",
      },
      {
        termo: "Quebrar o sigilo da ação controlada ou da infiltração (art. 20)",
        faz: "Descumprir determinação de sigilo das investigações que envolvam ação controlada e infiltração de agentes. Pena: reclusão de 1 a 4 anos e multa.",
        pista: "O art. 20 cita só ação controlada e infiltração. Expor o colaborador é o art. 18.",
      },
      {
        termo: "Negar dados requisitados (art. 21)",
        faz: "Recusar ou omitir dados cadastrais, registros, documentos e informações requisitados pelo juiz, MP ou delegado, durante a investigação ou o processo. Pena: reclusão de 6 meses a 2 anos e multa.",
      },
      {
        termo: "Uso indevido dos dados (art. 21, parágrafo único)",
        faz: "Na mesma pena incorre quem, de forma indevida, se apossa, propala, divulga ou faz uso dos dados cadastrais de que trata a lei.",
        pista: "Pena máxima de 2 anos: é infração de menor potencial ofensivo.",
      },
      {
        termo: "Falso testemunho mais grave (art. 25)",
        faz: "A Lei 12.850 aumentou a pena do falso testemunho ou falsa perícia (art. 342 do CP) para reclusão de 2 a 4 anos e multa.",
      },
      {
        termo: "Penas dos arts. 18 a 21",
        faz: "Art. 18: 1 a 3 anos. Arts. 19 e 20: 1 a 4 anos. Art. 21: 6 meses a 2 anos. Todos com reclusão e multa.",
      },
      {
        parte: "21. Obstrução e conspiração (2025)",
        termo: "Obstrução de ações contra o crime organizado (art. 21-A)",
        faz: "Solicitar, mediante promessa ou concessão de vantagem de qualquer natureza, ou ordenar a alguém a prática de violência ou de grave ameaça contra agente público, advogado, defensor dativo, jurado, testemunha, colaborador ou perito, para impedir, embaraçar ou retaliar o andamento de processo ou investigação de crimes de orgcrim ou a aprovação de qualquer medida contra o crime organizado. Pena: reclusão de 4 a 12 anos e multa.",
      },
      {
        termo: "Quem pede ou manda",
        faz: "O art. 21-A pune quem solicita ou ordena a violência ou a grave ameaça. O crime se completa com o pedido ou a ordem, mesmo que a violência não chegue a acontecer.",
      },
      {
        termo: "Alvos protegidos",
        faz: "Agente público (inclusive policiais), advogado, defensor dativo, jurado, testemunha, colaborador e perito.",
      },
      {
        termo: "Três finalidades",
        faz: "Impedir, embaraçar ou retaliar. Retaliar alcança a vingança depois do fato, por exemplo contra quem já depôs.",
      },
      {
        termo: "Familiares também protegidos (§1º)",
        faz: "Incorre nas mesmas penas quem pratica as condutas contra cônjuge, companheiro, filho ou parente consanguíneo até o terceiro grau, ou por afinidade, das pessoas do caput.",
      },
      {
        termo: "Violência tentada ou consumada (§2º)",
        faz: "Se a violência ou a grave ameaça for tentada ou consumada, aplica-se também a pena do crime correspondente.",
        pista: "As penas se somam: obstrução + lesão, homicídio ou ameaça.",
      },
      {
        termo: "Presídio federal (§§3º e 4º)",
        faz: "O condenado inicia a pena em estabelecimento penal federal de segurança máxima. O preso provisório investigado ou processado por esse crime também é recolhido a estabelecimento penal federal de segurança máxima.",
      },
      {
        termo: "Conspiração para obstrução (art. 21-B)",
        faz: "Ajustarem-se duas ou mais pessoas para praticar violência ou grave ameaça contra os mesmos alvos e com as mesmas finalidades do art. 21-A. Pena: reclusão de 4 a 12 anos e multa. Os §§1º a 4º repetem as regras do art. 21-A.",
      },
      {
        termo: "21-A × 21-B",
        faz: "No 21-A, alguém pede ou manda outra pessoa agir. No 21-B, duas ou mais pessoas combinam entre si a violência ou a ameaça.",
        pista: "21-B pune o simples ajuste (o acordo), antes de qualquer agressão.",
      },
      {
        termo: "Segurança máxima: art. 2º, §8º × art. 21-A",
        faz: "No art. 2º, §8º, o líder armado começa a pena em estabelecimento de segurança máxima (sem dizer se é federal). Nos arts. 21-A e 21-B, a lei exige estabelecimento penal FEDERAL de segurança máxima, inclusive para o preso provisório.",
      },
      {
        parte: "22. Procedimento e regras finais",
        termo: "Rito (art. 22)",
        faz: "Os crimes da lei e as infrações conexas seguem o procedimento ordinário do CPP.",
      },
      {
        termo: "Prazo da instrução com réu preso (art. 22, parágrafo único)",
        faz: "A instrução deve terminar em prazo razoável, que não pode passar de 120 dias quando o réu estiver preso, prorrogáveis por até igual período, por decisão fundamentada, motivada pela complexidade da causa ou por demora causada pelo próprio réu.",
      },
      {
        termo: "Sigilo da investigação (art. 23)",
        faz: "O juiz pode decretar o sigilo da investigação para garantir rapidez e eficácia às diligências. O defensor tem amplo acesso aos elementos ligados ao direito de defesa, com autorização judicial, salvo os de diligências em andamento.",
      },
      {
        termo: "Vista antes do depoimento (art. 23, parágrafo único)",
        faz: "Marcado o depoimento do investigado, o defensor tem direito de ver os autos, mesmo sigilosos, com antecedência mínima de 3 dias, prazo que pode ser ampliado a critério da autoridade responsável pela investigação.",
      },
      {
        termo: "Súmula Vinculante 14",
        faz: "O defensor tem direito de acesso amplo aos elementos de prova já documentados no procedimento investigatório que digam respeito ao direito de defesa.",
        pista: "Já documentados: diligência em andamento pode ficar em sigilo.",
      },
      {
        termo: "Juízo colegiado (Lei 12.694/2012)",
        faz: "Em processos sobre crimes praticados por organizações criminosas, o juiz pode formar um colegiado de juízes de primeiro grau para praticar atos do processo, o que protege o magistrado de ameaças.",
      },
      {
        termo: "Alterações no CP (arts. 24 e 25)",
        faz: "A lei criou a associação criminosa no art. 288 do CP (no lugar de quadrilha ou bando) e aumentou a pena do falso testemunho (art. 342 do CP).",
      },
      {
        termo: "Vigência (art. 27)",
        faz: "A Lei 12.850 entrou em vigor 45 dias depois de publicada, em 2013.",
      },
      {
        termo: "Linha do tempo das mudanças",
        faz: "2016: organizações terroristas no art. 1º, §2º, II. 2019 (Pacote Anticrime): arts. 3º-A a 3º-C, mudanças no art. 4º, art. 2º, §§8º e 9º, e infiltração virtual (arts. 10-A a 10-D). 2025 (Lei 15.245): nova redação do art. 2º, §1º, e arts. 21-A e 21-B. 2026 (Lei 15.487): art. 2º, §4º, I, com orgcrim voltada a crimes do ECA.",
      },
      {
        parte: "23. Na abordagem da PRF",
        termo: "Onde a orgcrim aparece na rodovia",
        faz: "Tráfico de drogas e de armas, contrabando, descaminho, roubo de carga e de veículos, transporte de dinheiro do crime. Sinais de estrutura: carro batedor na frente, motorista contratado, olheiros, rotas e horários combinados, comunicação por rádio ou aplicativo.",
      },
      {
        termo: "Flagrante é dever",
        faz: "As autoridades policiais e seus agentes devem prender quem esteja em flagrante delito (art. 301 do CPP). Só se retarda a intervenção quando há ação controlada comunicada ao juiz, conduzida pela investigação.",
      },
      {
        termo: "Crime permanente na prática",
        faz: "Como integrar orgcrim é crime permanente, quem é surpreendido em atividade do grupo pode ser preso em flagrante também por esse crime, além do crime que está cometendo (tráfico, por exemplo).",
      },
      {
        termo: "Ameaça a policiais",
        faz: "Mandar ou combinar violência ou grave ameaça contra o policial (ou a família dele) para atrapalhar ou vingar a ação contra o crime organizado é o crime dos arts. 21-A ou 21-B, com pena de 4 a 12 anos.",
      },
      {
        termo: "Policial envolvido",
        faz: "Se houver indício de que um policial participa da orgcrim, a Corregedoria instaura inquérito e comunica ao MP (art. 2º, §7º).",
      },
      {
        termo: "Sigilo das operações",
        faz: "O policial que descumpre o sigilo de ação controlada ou de infiltração comete o crime do art. 20 (reclusão de 1 a 4 anos).",
      },
      {
        termo: "Quem acessa dados sem ordem judicial",
        faz: "O acesso direto aos dados cadastrais do art. 15 é do delegado e do MP. Na rodovia, o policial registra as informações e as encaminha à autoridade que conduz a investigação.",
      },
      {
        parte: "24. Pegadinhas de prova",
        termo: "Números de pessoas",
        faz: "Orgcrim: 4 ou mais. Associação criminosa e facção criminosa: 3 ou mais. Associação para o tráfico: 2 ou mais.",
      },
      {
        termo: "Pena máxima",
        faz: "Orgcrim exige pena máxima SUPERIOR a 4 anos (ou caráter transnacional). Igual a 4 anos não basta.",
      },
      {
        termo: "O juiz não negocia",
        faz: "O acordo é feito por MP ou delegado com o colaborador e o defensor. O juiz só homologa (ou recusa e devolve).",
      },
      {
        termo: "Comunicar × autorizar",
        faz: "Ação controlada na Lei 12.850: comunicação prévia ao juiz. Infiltração: autorização judicial. Ação controlada na Lei de Drogas: autorização judicial.",
      },
      {
        termo: "Prazos que caem",
        faz: "Homologação: 48 horas. Pedido de infiltração: 24 horas. Infiltração: 6 meses por vez (virtual: total de 720 dias). Suspensão para colaboração: 6 meses + 6. Vista antes do depoimento: 3 dias. Instrução com réu preso: 120 dias + 120. Registros de transporte e telefonia: 5 anos. Interdição do servidor: 8 anos.",
      },
      {
        termo: "Benefícios por momento",
        faz: "Até a sentença: perdão judicial, redução de até 2/3 ou substituição por restritiva de direitos. Depois da sentença: redução até a metade ou progressão sem os requisitos objetivos.",
      },
      {
        termo: "Palavra do colaborador",
        faz: "Sozinha, não basta para medida cautelar, recebimento de denúncia nem condenação. Precisa de corroboração.",
      },
      {
        termo: "Sigilo do acordo",
        faz: "Vai até o recebimento da denúncia ou queixa. Antes disso, o juiz não pode decidir pela publicidade.",
      },
      {
        termo: "Segurança máxima: estabelecimento, não regime",
        faz: "O art. 2º, §8º trata do estabelecimento onde o líder armado inicia a pena, e não do regime. Nos arts. 21-A e 21-B, o estabelecimento é federal.",
      },
      {
        termo: "Funcionário público",
        faz: "Afastamento cautelar: com remuneração. Condenação definitiva: perde o cargo e fica 8 anos (depois de cumprir a pena) sem poder exercer cargo público.",
      },
    ],
    cuidado:
      "Erros mais comuns: trocar os números de pessoas (orgcrim 4, associação criminosa 3, tráfico 2); aceitar pena máxima igual a 4 anos (precisa ser maior); dizer que o juiz participa da negociação do acordo; exigir autorização judicial para a ação controlada da Lei 12.850 (basta comunicar) ou dispensá-la na infiltração (sempre exige); achar que o delegado pode prometer o não oferecimento da denúncia (só o MP pode); aceitar condenação, denúncia recebida ou cautelar baseada só na palavra do colaborador; confundir retratação (antes) com rescisão (acordo homologado desfeito); e ignorar as novidades: art. 2º, §1º com a ressalva do crime mais grave e arts. 21-A e 21-B (2025), e o aumento do §4º, I para orgcrim voltada a crimes do ECA (2026).",
  },
  questoes: [],
};

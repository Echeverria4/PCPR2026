import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "eca-03",
  resumo: {
    ideia:
      "A última parte do ECA trata do acesso à Justiça, da Justiça da Infância e da Juventude, dos procedimentos (com destaque para a apuração do ato infracional, que começa muitas vezes numa abordagem policial), da infiltração de agentes e da ronda virtual, dos recursos e ações coletivas, e fecha com os crimes e as infrações administrativas. São 28 blocos: acesso à Justiça e sigilo; Justiça da Infância: juiz e competência; portarias, alvarás e equipe técnica; regras gerais dos procedimentos; perda e suspensão do poder familiar; tutela e família substituta; ato infracional: fase policial; Ministério Público: oitiva e decisões; fase judicial; sentença e garantias; infiltração de agentes e ronda virtual; irregularidades em entidade de atendimento; infração administrativa: procedimento; habilitação para adoção; recursos; Ministério Público: atribuições; MP como fiscal e advogado; ações coletivas: direitos e legitimados; ações coletivas: instrumentos e multas; crimes: regras gerais e competência; crimes contra a liberdade e a família; violência sexual: produção, venda e divulgação; posse, montagem, aliciamento e conceito; arma, bebida, fogos, exploração, corrupção e desaparecimento; infrações administrativas I; infrações administrativas II; disposições finais; comparações e prazos.",
    itens: [
      {
        parte: "1. Acesso à Justiça e sigilo",
        termo: "Acesso à Justiça",
        faz: "Toda criança e adolescente tem acesso à Defensoria Pública, ao Ministério Público e ao Judiciário. As ações da Justiça da Infância são isentas de custas, salvo má-fé. Menores de 16 anos são representados; pela lei civil atual, de 16 a 18 são assistidos. O juiz dá curador especial quando os interesses colidem com os dos pais ou faltam representantes.",
        pista: "A assistência judiciária gratuita vem por defensor público ou advogado nomeado (dativo). A isenção alcança custas e emolumentos; a única exceção é a litigância de má-fé. O art. 142 ainda fala em “menores de 21”, mas desde o Código Civil de 2002 a assistência vai só até os 18. A curadoria especial é exercida pela Defensoria Pública.",
      },
      {
        termo: "Sigilo",
        faz: "É vedada a divulgação de atos judiciais, policiais e administrativos sobre adolescente a quem se atribua ato infracional. A notícia não pode identificá-lo: nada de fotografia, nome, apelido, filiação, parentesco, residência nem iniciais (art. 143). Cópia ou certidão só com ordem do juiz. Divulgar é infração administrativa (art. 247).",
        pista: "O juiz só defere cópia ou certidão se demonstrado o interesse e justificada a finalidade (art. 144). Para o STJ, identificar a criança ou o adolescente em reportagem gera dano moral.",
      },
      {
        parte: "2. Justiça da Infância: juiz e competência",
        termo: "Competência",
        faz: "Na proteção, vale o domicílio dos pais ou, na falta deles, o lugar onde está a criança. No ato infracional, o lugar da ação ou omissão; a execução pode ser delegada ao juiz da residência dos pais. O juiz disciplina por portaria ou autoriza por alvará a entrada de desacompanhados em estádios, bailes e boates, sempre caso a caso, sem determinação geral; cabe apelação (arts. 149 e 199).",
        pista: "Embora territorial, essa competência é absoluta. Súmula 383 do STJ: ações conexas de interesse de menor correm, em princípio, no foro do domicílio de quem tem a guarda. Pelo princípio do juízo imediato, vale o lugar onde a criança exerce, com regularidade, a convivência familiar e comunitária.",
      },
      {
        termo: "Varas e juiz (arts. 145 e 146)",
        faz: "Estados e DF podem criar varas especializadas e exclusivas da infância e da juventude; o Judiciário define a proporção por número de habitantes, a infraestrutura e o atendimento, inclusive em plantões. A “autoridade” do ECA é o Juiz da Infância e da Juventude, ou o juiz que exerce essa função pela lei de organização judiciária local.",
        pista: "É ramo especializado da Justiça comum estadual.",
      },
      {
        termo: "Ato infracional, execução e transmissão (art. 147, §§ 1º a 3º)",
        faz: "No ato infracional, não importa onde o adolescente foi apreendido nem onde mora: vale o lugar do ato, com as regras de conexão, continência e prevenção. A execução da medida pode ser delegada ao juiz da residência dos pais ou responsável ou da sede da entidade que acolhe a criança, para manter a convivência familiar. Infração por transmissão simultânea de rádio ou TV que atinja mais de uma comarca: juiz da sede estadual da emissora ou rede, com sentença eficaz para todas as transmissoras e retransmissoras do estado.",
        pista: "Crime do ECA em que a criança é vítima segue as regras de competência do Código de Processo Penal: a Vara da Infância não julga esses crimes.",
      },
      {
        termo: "Competência material (art. 148)",
        faz: "A Justiça da Infância é competente para: I – representações do Ministério Público para apurar ato infracional, aplicando as medidas cabíveis; II – conceder remissão como suspensão ou extinção do processo; III – pedidos de adoção e seus incidentes; IV – ações civis fundadas em interesses individuais, difusos ou coletivos afetos à criança e ao adolescente; V – ações por irregularidades em entidades de atendimento; VI – aplicar penalidades administrativas por infrações contra norma de proteção; VII – casos encaminhados pelo Conselho Tutelar.",
        pista: "O rol é exemplificativo: há outras competências no ECA, como a autorização de viagem. As penalidades do inciso VI são administrativas (não judiciais), e as ações do inciso IV são civis (não penais).",
      },
      {
        termo: "Competência em situação de risco (art. 148, parágrafo único)",
        faz: "Quando a criança ou o adolescente está numa das situações do art. 98, a Justiça da Infância também cuida de: a) guarda e tutela; b) destituição do poder familiar, perda ou modificação da tutela ou guarda; c) suprir a capacidade ou o consentimento para o casamento; d) discordância entre pai e mãe sobre o poder familiar; e) emancipação, quando faltarem os pais; f) curador especial em queixa, representação ou outros procedimentos de interesse da criança; g) ações de alimentos; h) cancelamento, retificação e suprimento de registros de nascimento e óbito.",
        pista: "Em regra, esses temas são da Vara de Família; só vão à Vara da Infância se houver situação de risco (competência subsidiária). Emancipação: quando faltarem os pais, não os avós.",
      },
      {
        parte: "3. Portarias, alvarás e equipe técnica",
        termo: "Portaria e alvará (art. 149)",
        faz: "O juiz disciplina por portaria ou autoriza por alvará: I – a entrada e permanência de criança ou adolescente desacompanhado dos pais ou responsável em estádio, ginásio e campo desportivo; bailes ou promoções dançantes; boate ou congêneres; casa que explore comercialmente diversões eletrônicas; estúdios de cinema, teatro, rádio e televisão; II – a participação de criança e adolescente em espetáculos públicos e seus ensaios e em certames de beleza. Ele pesa os princípios do ECA, as peculiaridades locais, as instalações, o tipo de frequência habitual ao local, a adequação do ambiente e a natureza do espetáculo. Cada medida é fundamentada caso a caso; determinações de caráter geral são vedadas.",
        pista: "Entrada e permanência: alvará só para quem está desacompanhado. Participação em espetáculo ou concurso de beleza: alvará sempre, mesmo com os pais junto.",
      },
      {
        termo: "Equipe interprofissional (arts. 150 e 151)",
        faz: "O Judiciário prevê no orçamento recursos para a equipe que assessora a Justiça da Infância. Ela fornece subsídios por escrito (laudos) ou verbalmente na audiência e faz aconselhamento, orientação, encaminhamento e prevenção, subordinada ao juiz, com livre manifestação do ponto de vista técnico. Na falta ou insuficiência de servidores para os estudos psicossociais, o juiz pode nomear perito (Lei 13.509/2017).",
      },
      {
        parte: "4. Regras gerais dos procedimentos",
        termo: "Regras gerais dos procedimentos",
        faz: "Prioridade absoluta na tramitação. Prazos em dias corridos, sem prazo em dobro para o Ministério Público e a Fazenda Pública. O juiz pode agir de ofício, ouvido o MP, salvo para afastar a criança da família e nos procedimentos contenciosos.",
        pista: "A Defensoria Pública não aparece no § 2º do art. 152; para a doutrina majoritária, ela mantém o prazo em dobro, que vem de lei complementar. Dias corridos: exclui-se o dia do começo, inclui-se o do vencimento, e não se descontam sábados, domingos e feriados. As normas processuais gerais se aplicam de forma subsidiária, e as multas seguem o art. 214.",
      },
      {
        parte: "5. Perda e suspensão do poder familiar",
        termo: "Quem pede e petição inicial (arts. 155 e 156)",
        faz: "Começa por provocação do Ministério Público ou de quem tenha legítimo interesse (para o STJ, não precisa ser parente consanguíneo). A petição indica: o juiz a que se dirige; nome, estado civil, profissão e residência do requerente e do requerido (dispensada a qualificação se quem pede é o MP); a exposição sumária do fato e o pedido; as provas, com rol de testemunhas e documentos.",
      },
      {
        termo: "Suspensão liminar e estudo (art. 157)",
        faz: "Havendo motivo grave, o juiz, ouvido o MP, pode suspender o poder familiar liminar ou incidentalmente até o julgamento, confiando a criança a pessoa idônea mediante termo de responsabilidade. Junto com o despacho de citação, e sem depender de pedido, manda fazer estudo social ou perícia por equipe interprofissional ou multidisciplinar. Se os pais vêm de comunidade indígena, é obrigatória a participação de representantes do órgão federal indigenista.",
      },
      {
        termo: "Citação e defesa (arts. 158 e 159)",
        faz: "Resposta escrita em 10 dias, com provas e rol de testemunhas. A citação é pessoal, salvo se esgotados todos os meios; quem está privado de liberdade é sempre citado pessoalmente, e o oficial pergunta se quer defensor. Cabe citação por hora certa (duas procuras sem achar, com suspeita de ocultação) e, com os pais em local incerto ou não sabido, por edital de 10 dias, em publicação única, sem ofícios para localizá-los. Quem não pode pagar advogado pede dativo em cartório, e o prazo corre da intimação da nomeação.",
      },
      {
        termo: "Sem contestação (arts. 160 e 161)",
        faz: "O juiz pode requisitar documentos de qualquer órgão público. Sem contestação e com o estudo concluído, vista ao MP por 5 dias (salvo se ele for o autor) e decisão em igual prazo. O juiz manda ouvir testemunhas sobre as causas de suspensão ou destituição (Código Civil, arts. 1.637 e 1.638, ou art. 24 do ECA). Se o pedido muda a guarda, a criança é ouvida, se possível e razoável. Ouvir os pais identificados e em local conhecido é obrigatório, salvo se, citados, não comparecerem; se estiverem presos, o juiz requisita a apresentação.",
      },
      {
        termo: "Com contestação e audiência (art. 162)",
        faz: "Vista ao MP por 5 dias (salvo se ele for o autor) e audiência de instrução e julgamento marcada desde logo. Na audiência: testemunhas, parecer técnico oral (se não veio por escrito) e falas do requerente, do requerido e do MP, 20 minutos cada, prorrogáveis por mais 10. A decisão sai na audiência ou, excepcionalmente, em até 5 dias. Se o MP iniciou a destituição, não se nomeia curador especial para a criança.",
      },
      {
        termo: "Prazo e averbação (art. 163)",
        faz: "O procedimento termina em no máximo 120 dias; diante da notória inviabilidade de manter o poder familiar, o juiz já prepara a criança para a família substituta. A sentença de perda ou suspensão é averbada à margem do registro de nascimento.",
        pista: "Passar dos 120 dias não anula a decisão.",
      },
      {
        parte: "6. Tutela e família substituta",
        termo: "Destituição da tutela (art. 164)",
        faz: "Segue o procedimento de remoção de tutor da lei processual civil e, no que couber, o da perda do poder familiar.",
      },
      {
        termo: "Requisitos do pedido (art. 165)",
        faz: "I – qualificação completa do requerente e do eventual cônjuge ou companheiro, com expressa anuência deste; II – eventual parentesco deles com a criança, dizendo se ela tem parente vivo; III – qualificação completa da criança e dos pais, se conhecidos; IV – cartório do registro de nascimento, com cópia da certidão se possível; V – declaração sobre bens, direitos ou rendimentos da criança. Na adoção, valem também os requisitos próprios.",
      },
      {
        termo: "Pedido em cartório (art. 166)",
        faz: "Se os pais morreram, foram destituídos ou suspensos do poder familiar ou aderiram expressamente ao pedido, a colocação em família substituta pode ser pedida direto em cartório, em petição assinada pelos próprios requerentes, sem advogado.",
      },
      {
        termo: "Consentimento dos pais (art. 166, §§ 1º a 7º)",
        faz: "Com a concordância dos pais, o juiz, na presença do MP, ouve as partes, assistidas por advogado ou defensor público, em até 10 dias do protocolo ou da entrega da criança em juízo, e declara a extinção do poder familiar. Antes, a equipe técnica orienta os pais (na adoção, sobre a irrevogabilidade); há livre manifestação de vontade e sigilo. O consentimento escrito só vale se ratificado na audiência e só vale se dado após o nascimento. Família natural e substituta recebem orientação da equipe técnica.",
        pista: "Retratação: até a audiência. Arrependimento: até 10 dias da sentença de extinção do poder familiar.",
      },
      {
        termo: "Estudo e guarda provisória (arts. 167 e 168)",
        faz: "O juiz, de ofício ou a pedido, manda fazer estudo social ou perícia e decide sobre a guarda provisória e, na adoção, sobre o estágio de convivência; deferidos, a criança é entregue mediante termo de responsabilidade. Com o relatório e ouvida a criança sempre que possível, vista ao MP por 5 dias e decisão em igual prazo.",
      },
      {
        termo: "Pressupostos e guarda (arts. 169 e 170)",
        faz: "Se a destituição da tutela ou a perda ou suspensão do poder familiar for pressuposto da família substituta, segue-se o procedimento contraditório. A perda ou modificação da guarda pode ser decretada nos mesmos autos. Guarda dada a pessoa inscrita em programa de acolhimento familiar: o juiz comunica a entidade em até 5 dias.",
        pista: "A guarda pode ser revogada a qualquer tempo, por decisão judicial fundamentada, ouvido o MP (art. 35).",
      },
      {
        parte: "7. Ato infracional: fase policial",
        termo: "Flagrante e delegacia",
        faz: "Apreendido por ordem judicial, o adolescente vai ao juiz; em flagrante, à autoridade policial. Em coautoria com adulto, prevalece a delegacia especializada, que depois encaminha o adulto. Com violência ou grave ameaça, lavra-se auto de apreensão; nos demais casos, pode ser boletim de ocorrência circunstanciada.",
        pista: "No auto de apreensão, a autoridade policial ouve as testemunhas e o adolescente, apreende o produto e os instrumentos da infração e requisita os exames e perícias necessários (art. 173). Para o STJ, a ação socioeducativa é sempre pública incondicionada, mesmo em ato equiparado a crime de menor potencial ofensivo.",
      },
      {
        termo: "Liberação ou apresentação",
        faz: "Comparecendo pai, mãe ou responsável, o adolescente é liberado sob termo de apresentá-lo ao MP no mesmo dia ou no primeiro dia útil, salvo ato grave com repercussão social. Não liberado, vai ao MP; se impossível, a entidade o apresenta em 24 horas; sem entidade, a própria polícia, mantendo-o separado dos maiores, por no máximo 24 horas.",
        pista: "Ato grave com repercussão social: o adolescente fica internado para garantir sua segurança pessoal ou manter a ordem pública (art. 174). Se ele não for apresentado, o MP notifica os pais ou o responsável e pode requisitar o apoio das polícias civil e militar (art. 179, parágrafo único).",
      },
      {
        termo: "Encaminhamentos da polícia (arts. 176 e 177)",
        faz: "Liberado o adolescente, a autoridade policial manda logo ao MP cópia do auto de apreensão ou do boletim de ocorrência. Sem flagrante, mas com indícios de participação do adolescente em ato infracional, envia ao MP o relatório das investigações e os demais documentos.",
      },
      {
        termo: "Transporte e local",
        faz: "Proibido conduzir adolescente em compartimento fechado de veículo policial ou em condições que ofendam sua dignidade ou ponham em risco sua integridade (art. 178). A internação nunca é cumprida em estabelecimento prisional; sem entidade, transfere-se para a localidade mais próxima ou ele aguarda em seção isolada da delegacia por até 5 dias.",
        pista: "A seção da repartição policial fica separada dos adultos e com instalações adequadas; passar dos 5 dias gera responsabilidade (art. 185, § 2º).",
      },
      {
        parte: "8. Ministério Público: oitiva e decisões",
        termo: "Oitiva informal (art. 179)",
        faz: "Apresentado o adolescente, o promotor, no mesmo dia e à vista do auto de apreensão, do boletim de ocorrência ou do relatório policial, com a certidão de antecedentes, faz a oitiva informal dele e, se possível, dos pais ou responsável, da vítima e das testemunhas.",
        pista: "Na oitiva informal, o defensor não é indispensável, não pode interferir e sua ausência não gera nulidade.",
      },
      {
        termo: "Ministério Público e juiz",
        faz: "O promotor ouve o adolescente informalmente e pode arquivar, conceder remissão ou representar. Arquivamento e remissão vão à homologação; se o juiz discordar, manda ao Procurador-Geral de Justiça, cuja posição o vincula. A representação dispensa prova pré-constituída e pode ser oral. Internado provisoriamente, o procedimento termina em 45 dias. Nenhum adolescente é processado sem defensor.",
        pista: "Arquivamento e remissão vão ao juiz por termo fundamentado, com o resumo dos fatos (art. 181). Homologados, o juiz manda cumprir a medida, se houver; na remissão com medida, extraem-se cópias para os autos de execução.",
      },
      {
        termo: "Se o juiz discorda (art. 181, § 2º)",
        faz: "Discordando do arquivamento ou da remissão, o juiz remete os autos ao Procurador-Geral de Justiça, em despacho fundamentado. Ele pode: oferecer a representação; designar outro membro do MP para apresentá-la; ou ratificar o arquivamento ou a remissão, e aí o juiz fica obrigado a homologar.",
      },
      {
        termo: "Representação (art. 182)",
        faz: "Se não arquivar nem conceder remissão, o MP oferece representação para aplicar a medida socioeducativa mais adequada. Ela traz breve resumo dos fatos, a classificação do ato infracional e, se preciso, o rol de testemunhas. Pode ser oral, em sessão diária instalada pelo juiz, e independe de prova pré-constituída de autoria e materialidade.",
        pista: "Doutrina e jurisprudência admitem pequena dilação probatória antes da representação.",
      },
      {
        parte: "9. Fase judicial",
        termo: "Audiência de apresentação (art. 184)",
        faz: "Recebida a representação, o juiz marca a audiência de apresentação e decide logo sobre decretar ou manter a internação. Adolescente e pais são cientificados do teor da representação e notificados a comparecer com advogado. Pais não localizados: o juiz nomeia curador especial. Adolescente não localizado: expede mandado de busca e apreensão e sobresta o feito até a apresentação. Adolescente internado: o juiz requisita sua apresentação.",
        pista: "A audiência de apresentação tem natureza de defesa: o adolescente pode ficar calado e falar reservadamente com o advogado. Para o STJ, ouvir o adolescente no início do procedimento não gera nulidade.",
      },
      {
        termo: "Audiência e defesa prévia (art. 186)",
        faz: "O juiz ouve o adolescente e os pais ou responsável, podendo pedir a opinião de profissional qualificado. Se cabível a remissão, ouve o MP e decide. Fato grave, que admite internação ou semiliberdade, sem advogado constituído: o juiz nomeia defensor e marca audiência em continuação. O defensor tem 3 dias, contados da audiência de apresentação, para a defesa prévia e o rol de testemunhas.",
        pista: "O prazo de 3 dias é preclusivo. Para o STJ, a falta de defesa prévia, por si só, não gera nulidade.",
      },
      {
        termo: "Audiência em continuação (art. 186, § 4º)",
        faz: "Ouvem-se as testemunhas da representação e da defesa prévia, cumprem-se as diligências e junta-se o relatório da equipe interprofissional. Depois, MP e defensor falam por 20 minutos cada, prorrogáveis por mais 10, a critério do juiz, que em seguida decide.",
        pista: "Para o STF, a falta do relatório da equipe interprofissional não gera nulidade. Súmula 342 do STJ: é nula a desistência de outras provas diante da confissão do adolescente.",
      },
      {
        termo: "Condução coercitiva e remissão (arts. 187 e 188)",
        faz: "Se o adolescente, devidamente notificado, falta sem justificativa à audiência de apresentação, o juiz marca nova data e determina sua condução coercitiva. A remissão, como extinção ou suspensão do processo, pode ser aplicada em qualquer fase do procedimento, antes da sentença.",
        pista: "Para o STJ, a condução coercitiva só cabe na audiência de apresentação.",
      },
      {
        termo: "Internação provisória (arts. 183 e 185)",
        faz: "Com o adolescente internado provisoriamente, o procedimento termina em no máximo 45 dias, prazo improrrogável contado da apreensão. A internação, decretada ou mantida pelo juiz, nunca é cumprida em estabelecimento prisional: só em entidade própria para adolescentes.",
        pista: "Passados os 45 dias, há constrangimento ilegal e o adolescente deve ser solto.",
      },
      {
        parte: "10. Sentença e garantias",
        termo: "Sentença",
        faz: "O juiz não aplica medida se provada a inexistência do fato, se faltar prova dele, se o fato não for ato infracional ou se não houver prova da participação; se internado, o adolescente é solto de imediato. Sentença de internação ou semiliberdade é intimada ao adolescente e ao defensor; nas demais medidas, só ao defensor.",
        pista: "Também não se aplica medida se houver prescrição (Súmula 338 do STJ: a prescrição penal vale para as medidas socioeducativas). Adolescente não encontrado: intimam-se os pais ou o responsável, sem prejuízo do defensor. Intimado pessoalmente, o adolescente diz se quer ou não recorrer (art. 190).",
      },
      {
        termo: "Garantias no procedimento",
        faz: "No processo por ato infracional valem: nenhum adolescente perde a liberdade sem o devido processo legal; conhecimento pleno e formal da acusação, por citação ou meio equivalente; igualdade na relação processual, podendo confrontar vítimas e testemunhas e produzir provas; defesa técnica por advogado; assistência judiciária gratuita e integral aos necessitados; ser ouvido pessoalmente pela autoridade; pedir a presença dos pais ou responsável em qualquer fase (arts. 110 e 111).",
      },
      {
        parte: "11. Infiltração de agentes e ronda virtual",
        termo: "Infiltração e ronda virtual",
        faz: "A infiltração de policiais na internet para crimes sexuais contra crianças exige autorização judicial, ouvido o MP, a pedido do MP ou do delegado; até 90 dias por vez e 720 no total; só se a prova não puder vir por outro meio. A ronda virtual (art. 190-F, de 2026) com software em ambientes digitais públicos é lícita e dispensa autorização judicial; em flagrante ou risco à vida, pede-se direto ao provedor, comunicando o juiz em 48 horas.",
        pista: "Os 90 dias podem ser renovados, desde que a necessidade seja demonstrada e o total não passe de 720 dias. A autorização judicial é fundamentada e fixa os limites da infiltração.",
      },
      {
        termo: "Crimes que admitem infiltração (art. 190-A)",
        faz: "A infiltração serve para investigar os crimes dos arts. 240, 241, 241-A, 241-B, 241-C, 241-D e 244-A (exploração sexual) do ECA e dos arts. 154-A (invasão de dispositivo informático), 217-A (estupro de vulnerável), 218 (induzir menor de 14 anos a satisfazer a lascívia de outro), 218-A (satisfação de lascívia na presença de criança ou adolescente) e 218-B (favorecimento da prostituição ou da exploração sexual de vulnerável) e 218-C (divulgação de cena de estupro, de sexo ou de pornografia) do Código Penal.",
        pista: "A Lei 15.487/2026 incluiu o art. 244-A do ECA e o art. 218-C do CP. Não confunda o art. 218 do CP com a corrupção de menores do art. 244-B do ECA (praticar infração penal com menor de 18 anos ou induzi-lo a praticá-la).",
      },
      {
        termo: "Pedido e dados (art. 190-A)",
        faz: "O pedido demonstra a necessidade da medida, o alcance das tarefas dos policiais, os nomes ou apelidos dos investigados e, quando possível, os dados de conexão ou cadastrais que permitam identificá-los. O juiz e o MP podem requisitar relatórios parciais antes do fim do prazo.",
        pista: "Dados de conexão: horário, data, início, término, duração, IP e terminal da conexão. Dados cadastrais: nome e endereço do assinante ou usuário a quem o IP foi atribuído.",
      },
      {
        termo: "Sigilo e registro (arts. 190-B, 190-D e 190-E)",
        faz: "As informações da operação vão direto ao juiz, que zela pelo sigilo; antes do fim, só o juiz, o MP e o delegado responsável têm acesso aos autos. Órgãos de registro e cadastro público podem incluir a identidade fictícia do policial, por requisição judicial, em procedimento sigiloso, numerado e registrado em livro próprio. Concluída a investigação, todos os atos eletrônicos são registrados, gravados, armazenados e enviados ao juiz e ao MP com relatório circunstanciado, em autos apartados apensados ao processo.",
        pista: "Preservam-se a identidade do policial infiltrado e a intimidade das crianças e adolescentes envolvidos.",
      },
      {
        termo: "Policial infiltrado (art. 190-C)",
        faz: "Não comete crime o policial que oculta sua identidade para colher indícios de autoria e materialidade dos crimes do art. 190-A. Quem deixa de observar a estrita finalidade da investigação responde pelos excessos.",
      },
      {
        parte: "12. Irregularidades em entidade de atendimento",
        termo: "Início e afastamento (arts. 191 e 192)",
        faz: "O procedimento começa por portaria do juiz ou por representação do MP ou do Conselho Tutelar, com resumo dos fatos. Havendo motivo grave, o juiz pode afastar provisoriamente o dirigente, em decisão fundamentada, ouvido o MP. O dirigente é citado para responder por escrito em 10 dias, podendo juntar documentos e indicar provas.",
        pista: "Parte da doutrina vê na portaria do juiz uma ofensa à inércia da jurisdição.",
      },
      {
        termo: "Instrução e decisão (art. 193)",
        faz: "Se necessário, o juiz marca audiência de instrução e julgamento. Partes e MP têm 5 dias para alegações finais, e o juiz decide em igual prazo. Afastado o dirigente de entidade governamental, de forma provisória ou definitiva, o juiz oficia a autoridade imediatamente superior, marcando prazo para a substituição.",
      },
      {
        termo: "Prazo para sanar e punições (arts. 193 e 97)",
        faz: "Antes de punir, o juiz pode dar prazo para remover as irregularidades; satisfeitas as exigências, o processo é extinto sem julgamento de mérito. Multa e advertência recaem sobre o dirigente da entidade ou do programa.",
        pista: "Entidade governamental: advertência, afastamento provisório ou definitivo do dirigente, fechamento de unidade ou interdição do programa. Não governamental: advertência, suspensão de repasse de verbas, interdição de unidades ou suspensão do programa e cassação do registro (art. 97).",
      },
      {
        parte: "13. Infração administrativa: procedimento",
        termo: "Início (art. 194)",
        faz: "Começa por representação do MP ou do Conselho Tutelar, ou por auto de infração lavrado por servidor efetivo ou voluntário credenciado, assinado por duas testemunhas, se possível. O auto pode usar fórmulas impressas, com a natureza e as circunstâncias da infração, e é lavrado logo após a constatação, sempre que possível; se não, certificam-se os motivos do atraso.",
        pista: "As infrações administrativas estão nos arts. 245 a 258-C do ECA.",
      },
      {
        termo: "Defesa e intimação (art. 195)",
        faz: "O requerido tem 10 dias, contados da intimação, para a defesa. A intimação é feita: pelo autuante, no próprio auto, se lavrado na presença do requerido; por oficial de justiça ou servidor habilitado, que entrega cópia do auto ou da representação; por via postal, com aviso de recebimento, se o requerido não for encontrado; por edital, com prazo de 30 dias, se o paradeiro for incerto ou não sabido.",
      },
      {
        termo: "Julgamento (arts. 196 e 197)",
        faz: "Sem defesa no prazo, o juiz dá vista ao MP por 5 dias e decide em igual prazo. Com defesa, segue o mesmo caminho ou, se preciso, marca audiência de instrução e julgamento; colhida a prova oral, MP e procurador do requerido falam por 20 minutos cada, prorrogáveis por mais 10, e a sentença sai em seguida.",
      },
      {
        parte: "14. Habilitação para adoção",
        termo: "Petição de habilitação (art. 197-A)",
        faz: "Quem mora no Brasil e quer adotar apresenta petição com: qualificação completa; dados familiares; cópias das certidões de nascimento ou casamento, ou declaração de união estável; cópias da identidade e do CPF; comprovante de renda e de domicílio; atestados de sanidade física e mental; certidão de antecedentes criminais; certidão negativa de distribuição cível.",
      },
      {
        termo: "MP e equipe (arts. 197-B e 197-C)",
        faz: "O juiz dá vista ao MP em 48 horas; em 5 dias, o MP pode apresentar quesitos à equipe interprofissional, pedir audiência para ouvir os postulantes e testemunhas, ou pedir documentos e diligências. A intervenção da equipe interprofissional é obrigatória e produz estudo psicossocial sobre a capacidade e o preparo para a paternidade ou maternidade responsável.",
      },
      {
        termo: "Programa de preparação (art. 197-C, §§ 1º e 2º)",
        faz: "É obrigatória a participação em programa da Justiça da Infância, que inclui preparação psicológica, orientação e estímulo à adoção inter-racial, de crianças ou adolescentes com deficiência, com doenças crônicas ou com necessidades específicas de saúde, e de grupos de irmãos. Sempre que possível, há contato com crianças e adolescentes acolhidos, com orientação e supervisão da equipe técnica.",
      },
      {
        termo: "Decisão e cadastro (arts. 197-D e 197-E)",
        faz: "Concluído o programa, o juiz, em 48 horas, decide sobre as diligências pedidas pelo MP e junta o estudo psicossocial, marcando audiência se preciso; sem diligências, vista ao MP por 5 dias e decisão em igual prazo. Deferida a habilitação, o postulante entra no cadastro, e a convocação segue a ordem cronológica de habilitação e a disponibilidade de crianças ou adolescentes adotáveis.",
        pista: "A regra é a adoção pelo cadastro. A ordem cronológica só deixa de valer nas exceções do art. 50, § 13, quando for a melhor solução para o adotando.",
      },
      {
        termo: "Fora da ordem do cadastro (art. 50, §§ 5º e 13)",
        faz: "A adoção pode ser deferida sem seguir o cadastro quando: for adoção unilateral; o pedido vier de parente com quem a criança tenha vínculos de afinidade e afetividade; o pedido vier de quem tem a tutela ou a guarda legal de criança maior de 3 anos ou de adolescente, com convivência suficiente e sem má-fé; ou se tratar de criança ou adolescente indígena ou de comunidade remanescente de quilombo.",
        pista: "A exceção de indígenas e quilombolas veio da Lei 14.979/2024, no § 5º do art. 50: prefere-se a colocação na própria comunidade ou com membros da mesma etnia (art. 28, § 6º, II).",
      },
      {
        termo: "Renovação, recusas e desistência (arts. 197-E e 197-F)",
        faz: "A habilitação é renovada no mínimo a cada 3 anos, com avaliação da equipe interprofissional; quem se candidata a nova adoção não precisa renovar, basta a avaliação. Depois de 3 recusas injustificadas de crianças dentro do perfil escolhido, a habilitação é reavaliada. Desistir da guarda para adoção ou devolver a criança depois do trânsito em julgado da adoção leva à exclusão do cadastro e veda a renovação, salvo decisão judicial fundamentada.",
        pista: "O processo de habilitação dura até 120 dias, prorrogáveis por igual período, por decisão fundamentada (art. 197-F).",
      },
      {
        parte: "15. Recursos",
        termo: "Recursos e ações coletivas",
        faz: "Recursos sem preparo, com prazo de 10 dias para o MP e a defesa (salvo embargos), e o juiz pode se retratar em 5 dias. A sentença de adoção produz efeito desde logo, salvo adoção internacional ou risco de dano. Nas ações coletivas, são legitimados o MP, os entes federativos e associações com pelo menos um ano. Multas vão para o fundo do Conselho municipal.",
        pista: "Os embargos de declaração ficam fora dos 10 dias: seguem o prazo do CPC (5 dias). Recursos de adoção e destituição do poder familiar são distribuídos na hora.",
      },
      {
        termo: "Sistema recursal (art. 198)",
        faz: "Nos procedimentos da Justiça da Infância, inclusive na execução das medidas socioeducativas, vale o sistema de recursos do CPC, com adaptações: I – recurso sem preparo (sem pagar custas); II – em todos os recursos, salvo embargos de declaração, o prazo do MP e da defesa é sempre de 10 dias; III – os recursos têm preferência de julgamento e dispensam revisor. Antes de mandar a apelação ou o agravo ao tribunal, o juiz mantém ou reforma a decisão, em despacho fundamentado, em 5 dias (juízo de retratação). Mantida a decisão, o cartório remete os autos em 24 horas, sem novo pedido. Reformada, a remessa depende de pedido expresso da parte interessada ou do MP, em 5 dias da intimação.",
        pista: "Prazos do art. 198: 10 dias para recorrer; 5 dias para o juiz se retratar; 24 horas para remeter; 5 dias para pedir a remessa depois da reforma.",
      },
      {
        termo: "Apelação contra portaria e alvará (art. 199)",
        faz: "Contra as decisões do art. 149 cabe apelação. São as portarias e os alvarás do juiz sobre entrada e permanência em estádio, ginásio, bailes, promoções dançantes, boate, casas de diversões eletrônicas, estúdios de cinema, teatro, rádio e TV, e sobre participação em espetáculos públicos, ensaios e certames de beleza.",
        pista: "Portaria e alvará são atos do juiz, e o recurso cabível é a apelação, não o agravo.",
      },
      {
        termo: "Efeitos dos recursos (arts. 199-A, 199-B e 215)",
        faz: "Sentença de adoção: produz efeito desde logo; a apelação tem só efeito devolutivo, salvo adoção internacional ou perigo de dano irreparável ou de difícil reparação ao adotando (art. 199-A). Sentença que destitui um ou os dois pais do poder familiar: apelação só no efeito devolutivo (art. 199-B). Sentença socioeducativa: em regra, a apelação também tem só efeito devolutivo, e a medida pode começar logo. O juiz pode dar efeito suspensivo para evitar dano irreparável à parte (art. 215).",
        pista: "Efeito devolutivo = o tribunal reexamina, mas a decisão já vale. Efeito suspensivo = a decisão fica parada até o julgamento.",
      },
      {
        termo: "Adoção e destituição no tribunal (arts. 199-C a 199-E)",
        faz: "Recursos de adoção e de destituição do poder familiar têm prioridade absoluta: são distribuídos imediatamente (nunca aguardam distribuição), vão a julgamento sem revisão e com parecer urgente do MP. O relator põe o processo em mesa em no máximo 60 dias da conclusão. O MP é intimado da data do julgamento e pode dar parecer oral na sessão. Se os prazos não forem cumpridos, o MP pode pedir procedimento para apurar responsabilidades.",
      },
      {
        parte: "16. Ministério Público: atribuições",
        termo: "Atribuições do MP (art. 201, I a V)",
        faz: "I – conceder remissão como forma de exclusão do processo; II – promover e acompanhar os procedimentos de ato infracional; III – promover e acompanhar ações de alimentos, suspensão e destituição do poder familiar, nomeação e remoção de tutores, curadores e guardiães, e oficiar em todos os demais procedimentos da Justiça da Infância; IV – promover a especialização e a inscrição de hipoteca legal e a prestação de contas de tutores, curadores e administradores de bens de crianças e adolescentes, nas situações de risco do art. 98; V – promover o inquérito civil e a ação civil pública para proteger interesses individuais, difusos ou coletivos da infância e da adolescência.",
        pista: "A remissão do MP (antes do processo) exclui o processo; a do juiz (depois de iniciado) suspende ou extingue o processo.",
      },
      {
        termo: "Atribuições do MP (art. 201, VI a XIII)",
        faz: "VI – instaurar procedimentos administrativos e, para instruí-los: notificar para depoimentos e, se a pessoa faltar sem justificativa, requisitar condução coercitiva, inclusive pela polícia civil ou militar; requisitar informações, exames, perícias e documentos de autoridades municipais, estaduais e federais, e promover inspeções e diligências; requisitar informações e documentos de particulares; VII – instaurar sindicâncias, requisitar diligências e determinar a instauração de inquérito policial; VIII – zelar pelos direitos e garantias de crianças e adolescentes; IX – impetrar mandado de segurança, de injunção e habeas corpus em qualquer juízo, instância ou tribunal; X – representar ao juiz para aplicar penalidade por infração às normas de proteção; XI – inspecionar entidades públicas e particulares de atendimento e programas; XII – requisitar força policial e a colaboração de serviços médicos, hospitalares, educacionais e de assistência social; XIII – intervir, quando não for parte, nas causas cíveis e criminais de violência doméstica e familiar contra criança e adolescente (Lei 14.344/2022).",
        pista: "O rol é exemplificativo: outras atribuições valem se forem compatíveis com a finalidade do MP (§ 2º).",
      },
      {
        termo: "Poderes e limites (art. 201, §§ 1º a 5º)",
        faz: "§ 1º A legitimação do MP para as ações cíveis não impede a de terceiros. § 2º As atribuições não excluem outras compatíveis. § 3º O promotor tem livre acesso a todo local onde esteja criança ou adolescente. § 4º Responde pelo uso indevido de informações e documentos sigilosos que requisitar. § 5º Para zelar pelos direitos (inciso VIII), pode: reduzir a termo as declarações do reclamante e abrir procedimento sob sua presidência; entender-se diretamente com a pessoa ou autoridade reclamada, em dia, local e horário notificados ou combinados; fazer recomendações para melhorar serviços públicos, com prazo razoável para adequação.",
      },
      {
        termo: "Ação de alimentos (Súmula 594 do STJ)",
        faz: "O MP pode propor ação de alimentos para criança ou adolescente independentemente do exercício do poder familiar dos pais, de a criança estar ou não em situação de risco (art. 98) e de haver ou não Defensoria Pública eficiente na comarca.",
      },
      {
        parte: "17. MP como fiscal e advogado",
        termo: "MP como fiscal (arts. 200 a 205)",
        faz: "O MP exerce essas funções conforme sua lei orgânica. Nos processos em que não é parte, atua obrigatoriamente como fiscal: tem vista dos autos depois das partes, pode juntar documentos, pedir diligências e recorrer. A intimação do MP é sempre pessoal. A falta de intervenção do MP gera nulidade do processo, declarada de ofício pelo juiz ou a pedido de qualquer interessado. As manifestações do MP devem ser fundamentadas.",
        pista: "Fiscal fala por último: vista depois das partes.",
      },
      {
        termo: "Advogado (art. 206)",
        faz: "A criança ou o adolescente, os pais ou responsável e qualquer pessoa com legítimo interesse podem intervir nos procedimentos por meio de advogado, intimado de todos os atos, pessoalmente ou por publicação oficial, respeitado o segredo de justiça. Quem precisar recebe assistência judiciária integral e gratuita.",
      },
      {
        termo: "Defensor do adolescente (art. 207)",
        faz: "Nenhum adolescente acusado de ato infracional é processado sem defensor, ainda que ausente ou foragido. Sem defensor, o juiz nomeia um, e o adolescente pode trocar por outro de sua escolha a qualquer tempo. A ausência do defensor não adia nenhum ato: o juiz nomeia substituto, ainda que provisório ou só para aquele ato. A procuração é dispensada para o defensor nomeado ou para o constituído indicado em ato formal diante do juiz.",
        pista: "Processar adolescente sem defesa técnica gera nulidade absoluta.",
      },
      {
        parte: "18. Ações coletivas: direitos e legitimados",
        termo: "Direitos protegidos (art. 208)",
        faz: "O ECA rege as ações de responsabilidade pela falta ou oferta irregular de: I – ensino obrigatório; II – atendimento educacional especializado às pessoas com deficiência; III – creche e pré-escola de 0 a 5 anos; IV – ensino noturno regular adequado ao aluno; V – programas suplementares de material didático, transporte e assistência à saúde do aluno do ensino fundamental; VI – assistência social de proteção à família, à maternidade, à infância e à adolescência; VII – acesso às ações e serviços de saúde; VIII – escolarização e profissionalização dos adolescentes privados de liberdade; IX – ações e programas de apoio às famílias e à convivência familiar; X – programas de execução das medidas socioeducativas e de aplicação das medidas de proteção; XI – políticas e programas integrados de atendimento à criança e ao adolescente vítima ou testemunha de violência (Lei 13.431/2017). § 1º Essa lista não exclui da proteção judicial outros interesses individuais, difusos ou coletivos da infância.",
        pista: "Material antigo para no inciso X; o inciso XI está em vigor desde 2017.",
      },
      {
        termo: "Criança desaparecida (art. 208, §§ 2º e 3º)",
        faz: "A investigação do desaparecimento começa imediatamente após a notificação aos órgãos competentes, que comunicam o fato a portos, aeroportos, Polícia Rodoviária e empresas de transporte interestaduais e internacionais, com todos os dados para identificar o desaparecido. A notificação também é comunicada na hora ao Cadastro Nacional de Pessoas Desaparecidas e ao Cadastro Nacional de Crianças e Adolescentes Desaparecidos, atualizados a cada nova informação (§ 3º, Lei 14.548/2023).",
        pista: "Não existe prazo de espera (como “24 horas”) para começar a procurar. A Polícia Rodoviária é citada na lei.",
      },
      {
        termo: "Competência (art. 209)",
        faz: "As ações coletivas são propostas no foro do local onde ocorreu ou deva ocorrer a ação ou omissão, com competência absoluta, ressalvadas a competência da Justiça Federal e a competência originária dos tribunais superiores.",
      },
      {
        termo: "Legitimados (art. 210)",
        faz: "Para ações cíveis de interesses coletivos ou difusos, são legitimados de forma concorrente: I – o MP; II – União, estados, municípios, DF e territórios; III – associações constituídas há pelo menos 1 ano, com a defesa desses direitos entre seus fins, dispensada a autorização da assembleia se o estatuto já autorizar. Cabe litisconsórcio facultativo entre o MP da União e o dos estados. Se a associação desistir ou abandonar a ação, o MP ou outro legitimado pode assumir.",
      },
      {
        parte: "19. Ações coletivas: instrumentos e multas",
        termo: "TAC e ações cabíveis (arts. 211 e 212)",
        faz: "Os órgãos públicos legitimados podem firmar compromisso de ajustamento de conduta (TAC), que vale como título executivo extrajudicial. Cabem todas as espécies de ações, com as normas do CPC. Contra ato ilegal ou abusivo de autoridade pública ou de agente no exercício de função pública que fira direito líquido e certo, cabe ação mandamental, pela lei do mandado de segurança.",
        pista: "Só órgãos públicos firmam TAC; associação não.",
      },
      {
        termo: "Obrigação de fazer e multa diária (art. 213)",
        faz: "Na ação de obrigação de fazer ou não fazer, o juiz concede a tutela específica ou o resultado prático equivalente. Com fundamento relevante e risco de ineficácia, pode conceder liminar, antes ou depois de justificação prévia. Na liminar ou na sentença, pode impor multa diária ao réu, mesmo sem pedido do autor, com prazo razoável para cumprir. A multa só é exigível depois do trânsito em julgado da sentença favorável, mas é devida desde o dia do descumprimento.",
        pista: "Exigível depois do trânsito; devida desde o descumprimento.",
      },
      {
        termo: "Destino das multas (art. 214)",
        faz: "As multas vão para o fundo gerido pelo Conselho dos Direitos da Criança e do Adolescente do município. Se não forem pagas até 30 dias depois do trânsito em julgado, o MP as executa nos mesmos autos (os outros legitimados também podem). Enquanto o fundo não for regulamentado, o dinheiro fica em banco oficial, em conta com correção monetária.",
      },
      {
        termo: "Execução, custas e responsabilidade (arts. 215 a 219)",
        faz: "O juiz pode dar efeito suspensivo ao recurso para evitar dano irreparável. Transitada em julgado a condenação do poder público, o juiz remete peças à autoridade competente para apurar a responsabilidade civil e administrativa do agente. Passados 60 dias do trânsito sem que a associação autora execute a sentença, o MP deve executá-la. Se a pretensão for manifestamente infundada, a associação paga honorários ao réu; na litigância de má-fé, ela e os diretores responsáveis pagam, juntos, o décuplo das custas, além de perdas e danos. Nessas ações não há adiantamento de custas, emolumentos, honorários periciais nem outras despesas.",
      },
      {
        termo: "Provocação do MP e inquérito civil (arts. 220 a 224)",
        faz: "Qualquer pessoa pode, e o servidor público deve, levar ao MP fatos que justifiquem ação civil. Juízes e tribunais que souberem desses fatos remetem peças ao MP. O interessado pode pedir certidões e informações, fornecidas em 15 dias. O MP pode instaurar inquérito civil ou requisitar certidões, informações, exames e perícias em prazo não inferior a 10 dias úteis. Se não houver fundamento, arquiva de forma fundamentada e remete os autos ao Conselho Superior do MP em 3 dias, sob pena de falta grave. Até a decisão, associações legitimadas podem juntar razões escritas ou documentos. Se o Conselho Superior não homologar o arquivamento, designa outro membro do MP para propor a ação. A Lei da Ação Civil Pública (Lei 7.347/1985) se aplica no que couber.",
        pista: "Prazos: 15 dias (certidões); no mínimo 10 dias úteis (requisição do MP); 3 dias (remessa ao Conselho Superior).",
      },
      {
        parte: "20. Crimes: regras gerais e competência",
        termo: "Regras gerais dos crimes (arts. 225 a 227)",
        faz: "O capítulo trata de crimes contra criança e adolescente, por ação ou omissão, sem prejuízo da legislação penal. Aplicam-se a Parte Geral do Código Penal e o Código de Processo Penal. Aos crimes cometidos contra criança e adolescente não se aplica a Lei 9.099/1995, qualquer que seja a pena (art. 226, § 1º). Na violência doméstica e familiar contra criança e adolescente, é proibida pena de cesta básica ou outra prestação pecuniária e a substituição que leve ao pagamento isolado de multa (§ 2º). Todos os crimes do ECA são de ação pública incondicionada (art. 227).",
        pista: "Os §§ 1º e 2º vieram da Lei 14.344/2022. Há discussão doutrinária sobre o alcance do § 1º: vale para qualquer crime contra criança ou adolescente (como diz o texto), só para os de violência doméstica e familiar ou só para os crimes do ECA? O § 2º do art. 230 repete a regra, o que mostra a intenção de afastar a Lei 9.099.",
      },
      {
        termo: "Quem julga os crimes",
        faz: "Os crimes do ECA contra criança e adolescente são julgados pela vara criminal comum, não pela Vara da Infância e da Juventude, e a ação é do promotor com atribuição criminal. A Lei 13.431/2017 (art. 23) permite criar juizados ou varas especializadas em crimes contra criança e adolescente; até isso acontecer, esses casos ficam preferencialmente com as varas de violência doméstica.",
        pista: "Vara da Infância cuida do ato infracional e da proteção; crime de adulto contra criança vai para a vara criminal.",
      },
      {
        termo: "Perda do cargo (art. 227-A)",
        faz: "Nos crimes do ECA praticados por servidor público com abuso de autoridade, a perda do cargo, do mandato ou da função (art. 92, I, do CP) depende de reincidência. Havendo reincidência, a perda independe da pena aplicada.",
      },
      {
        termo: "Ocultar IP e apoio à vítima (arts. 226-A, 227-B e 227-C)",
        faz: "Aumenta-se a pena de 1/3 a 2/3 se o agente comete crime do capítulo usando proxy ou técnica de mascaramento, ocultação ou anonimização do IP ou de outro identificador digital, para impedir ou dificultar sua identificação (art. 226-A); o aumento não alcança o uso legítimo de tecnologias de privacidade. A criança ou o adolescente vítima ou testemunha de violência sexual tem direito a atendimento psicológico contínuo e integral (art. 227-B). O agressor é obrigado a cobrir os custos do tratamento e ressarcir o SUS (art. 227-C).",
        pista: "Os três artigos vieram da Lei 15.487/2026 e não estão no material antigo.",
      },
      {
        parte: "21. Crimes contra a liberdade e a família",
        termo: "Saúde da gestante e do bebê (arts. 228 e 229)",
        faz: "Art. 228: o encarregado de serviço ou o dirigente de estabelecimento de saúde de gestante que deixa de manter registro das atividades (art. 10) ou de entregar, na alta, a declaração de nascimento com as intercorrências do parto e do bebê. Art. 229: o médico, enfermeiro ou dirigente que deixa de identificar corretamente o bebê e a parturiente no parto ou de fazer os exames do art. 10. Pena: detenção de 6 meses a 2 anos; se culposo, detenção de 2 a 6 meses ou multa.",
        pista: "São crimes próprios e omissivos puros, sem tentativa. São os únicos crimes do ECA que admitem forma culposa.",
      },
      {
        termo: "Apreensão ilegal e comunicação (arts. 230, 231 e 234)",
        faz: "Art. 230: privar criança ou adolescente da liberdade, apreendendo-o sem flagrante de ato infracional ou sem ordem escrita do juiz: detenção de 6 meses a 2 anos; a mesma pena vale para quem apreende sem cumprir as formalidades legais (§ 1º), e a Lei 9.099/1995 não se aplica (§ 2º), ambos da Lei 15.163/2025. Art. 231: a autoridade policial que deixa de comunicar na hora a apreensão ao juiz e à família ou à pessoa indicada: detenção de 6 meses a 2 anos. Art. 234: a autoridade que, sem justa causa, deixa de liberar na hora a criança ou o adolescente ao saber da ilegalidade da apreensão: detenção de 6 meses a 2 anos.",
        pista: "O art. 230 é crime comum e admite tentativa; os arts. 231 e 234 são omissivos (sem tentativa). No art. 231, basta faltar uma das comunicações (juiz ou família). Pelo princípio da especialidade, o ECA prevalece sobre a Lei de Abuso de Autoridade quando a vítima é criança ou adolescente.",
      },
      {
        termo: "Vexame, prazos e embaraço (arts. 232, 235 e 236)",
        faz: "Art. 232: submeter criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou constrangimento: detenção de 6 meses a 2 anos. Art. 235: descumprir, sem justificativa, prazo fixado no ECA em benefício de adolescente privado de liberdade: detenção de 6 meses a 2 anos. Art. 236: impedir ou embaraçar a ação do juiz, de membro do Conselho Tutelar ou do MP no exercício de função prevista no ECA: detenção de 6 meses a 2 anos.",
        pista: "Maus-tratos do art. 136 do CP exigem abuso para fim de educação, ensino, tratamento ou custódia; o art. 232 não. Prazos protegidos pelo art. 235: 45 dias (internação provisória), 6 meses (reavaliação), 3 anos (máximo da internação), 21 anos (liberação compulsória), 3 meses (internação por descumprimento), 24 horas e 5 dias (apresentação e permanência em repartição policial). No art. 236, “impedir” é crime material e “embaraçar” é formal. O antigo art. 233 (tortura) foi revogado pela Lei 9.455/1997.",
      },
      {
        termo: "Subtração e venda de filho (arts. 237 e 238)",
        faz: "Art. 237: subtrair criança ou adolescente de quem tem a guarda por lei ou ordem judicial, para colocá-lo em lar substituto: reclusão de 2 a 6 anos e multa. Art. 238: prometer ou entregar filho ou pupilo a terceiro mediante pagamento ou recompensa: reclusão de 1 a 4 anos e multa; a mesma pena vale para quem oferece ou paga.",
        pista: "O art. 237 é formal e se distingue da subtração de incapazes (art. 249 do CP) pela finalidade de colocação em lar substituto. No art. 238, a promessa pode envolver o nascituro; “prometer” é formal e “entregar” ou “pagar” é material.",
      },
      {
        termo: "Envio ao exterior (art. 239)",
        faz: "Promover ou auxiliar ato para enviar criança ou adolescente ao exterior sem as formalidades legais ou para obter lucro: reclusão de 4 a 6 anos e multa. Com violência, grave ameaça ou fraude: reclusão de 6 a 8 anos, mais a pena da violência.",
        pista: "Crime formal, julgado pela Justiça Federal (art. 109, V, da CF: crime previsto em tratado, com execução iniciada no Brasil e resultado no exterior). Desde a Lei 14.811/2024, o tráfico de pessoas (art. 149-A do CP) contra criança ou adolescente é hediondo.",
      },
      {
        parte: "22. Violência sexual: produção, venda e divulgação",
        termo: "Crimes de violência sexual (Lei 15.487/2026)",
        faz: "Produzir conteúdo de violência sexual contra criança ou adolescente: 4 a 10 anos (inclui quem financia). Vender: 4 a 10. Divulgar: 4 a 10, inclusive quem cria ou modera fórum para esse fim. Possuir, adquirir ou solicitar: 3 a 6, e também quem acessa para satisfazer lascívia. Simular com montagem ou inteligência artificial: 3 a 5. Aliciar menor de 14 anos: 3 a 5. Mascarar o IP para não ser identificado aumenta a pena de 1/3 a 2/3.",
        pista: "O conceito do art. 241-E abrange criança real ou fictícia e imagem gerada por IA.",
      },
      {
        termo: "Produção e quem participa (art. 240)",
        faz: "Produzir, reproduzir, dirigir, fotografar, filmar ou registrar, por qualquer meio, conteúdo de violência sexual contra criança ou adolescente: reclusão de 4 a 10 anos e multa. Na mesma pena incorre quem financia, agencia, facilita, recruta, coage ou intermedeia a participação da criança ou do adolescente, e quem exibe ou transmite o conteúdo em tempo real (§ 1º). A pena aumenta de 1/3 a 2/3 se o agente comete o crime no exercício de cargo ou função pública, prevalecendo-se de relações domésticas, de coabitação ou de hospitalidade, ou de parentesco, tutela ou autoridade sobre a vítima (§ 2º).",
      },
      {
        termo: "Detalhes do art. 240",
        faz: "Não exige contato físico com a vítima. O consentimento da criança ou do adolescente não importa. Praticar vários verbos no mesmo contexto é crime único. Admite tentativa. Se houver ato libidinoso com menor de 14 anos, soma-se o estupro de vulnerável (art. 217-A do CP), em concurso material. Se o adulto tem relação consentida com adolescente de 14 a 17 anos e filma, a relação não é crime, mas a filmagem é o crime do art. 240.",
      },
      {
        termo: "Venda e divulgação (arts. 241 e 241-A)",
        faz: "Art. 241: vender ou expor à venda o registro: reclusão de 4 a 10 anos e multa, com perda dos bens usados no crime em favor do fundo dos direitos da criança, ressalvado o terceiro de boa-fé; aumenta de 1/3 se a venda for feita por tecnologias de informação e comunicação. Art. 241-A: oferecer, trocar, disponibilizar, transmitir, distribuir, publicar ou divulgar o registro: reclusão de 4 a 10 anos e multa. Na mesma pena incorre quem garante os meios de armazenamento ou o acesso pela rede, e quem cria, administra, hospeda, modera ou responde por site, chat, fórum ou ambiente parecido feito para armazenar, compartilhar ou produzir esse material (§ 1º). Quem garante o armazenamento ou o acesso só responde se, notificado oficialmente, não desabilitar o acesso (§ 2º). Aumenta de 1/3 se publicado em mais de uma plataforma (§ 3º).",
        pista: "A notificação do § 2º funciona como condição objetiva de punibilidade para o provedor. Na venda, o crime se consuma com o acordo de vontades; no “expor à venda”, com a simples exposição.",
      },
      {
        termo: "Justiça Federal ou estadual",
        faz: "Divulgar esse material pela internet, de forma acessível a partir do exterior (sites, redes abertas), é crime da Justiça Federal (STF, RE 628.624). Troca em conversa privada entre pessoas no Brasil, sem alcance internacional, fica com a Justiça estadual (STJ, CC 150.564).",
        pista: "O que leva à Justiça Federal é a transnacionalidade, não o simples uso da internet.",
      },
      {
        parte: "23. Posse, montagem, aliciamento e conceito",
        termo: "Posse e acesso (art. 241-B)",
        faz: "Adquirir, possuir, armazenar ou solicitar registro de violência sexual contra criança ou adolescente: reclusão de 3 a 6 anos e multa. Na mesma pena incorre quem acessa ou visualiza esse conteúdo em aplicações de internet ou streaming (§ 4º). Se o material for de pequena quantidade, a pena é reduzida de 1/6 a 1/3 (§ 1º). Não há crime se a posse for para comunicar às autoridades, quando a comunicação é feita por agente público no exercício da função, por membro de entidade legalmente constituída que receba e encaminhe essas notícias ou por representante de provedor, até o recebimento pela polícia, pelo MP ou pelo Judiciário (§ 2º); essas pessoas mantêm o material em sigilo (§ 3º).",
        pista: "Possuir e armazenar são condutas permanentes: o flagrante é possível enquanto o material estiver guardado. Material antigo fala em redução de 1 a 2/3; vale a redação atual (1/6 a 1/3).",
      },
      {
        termo: "Concurso entre divulgar e possuir",
        faz: "Os crimes dos arts. 241-A (divulgar) e 241-B (possuir ou armazenar) são autônomos, com verbos e condutas distintas: a posse não é fase normal nem meio de execução da divulgação, e cabe concurso material (STJ, Tema 1168).",
      },
      {
        termo: "Montagem e aliciamento (arts. 241-C e 241-D)",
        faz: "Art. 241-C: simular a participação de criança ou adolescente em conteúdo de violência sexual por adulteração, montagem ou modificação de imagem, inclusive com inteligência artificial: reclusão de 3 a 5 anos e multa; a mesma pena vale para quem vende, divulga, adquire ou armazena o material simulado. Art. 241-D: aliciar, assediar, convidar, instigar ou constranger, por qualquer meio, menor de 14 anos para praticar com ele ato libidinoso: reclusão de 3 a 5 anos e multa, se não for crime mais grave; o § 1º traz figuras equiparadas, como facilitar o acesso da vítima a esse conteúdo para praticar ato libidinoso. A pena aumenta de 1/3 a 2/3 se o agente usa inteligência artificial, deepfake ou filtros para se passar por criança ou adolescente, perfil falso ou oculta a idade, ou usa aplicativos, salas de bate-papo e jogos online (§ 2º).",
        pista: "O art. 241-D protege o menor de 14 anos, não só a criança até 12 anos incompletos.",
      },
      {
        termo: "Conceito e hediondez (art. 241-E)",
        faz: "O art. 241-E define conteúdo de violência sexual: inclui a representação de criança ou adolescente, real ou fictícia, inclusive gerada por tecnologia digital, e a pose ou o contexto de conotação sexual, ainda que sem exposição de órgãos genitais. Desde a Lei 15.487/2026, são hediondos: produzir (art. 240), vender (241), divulgar (241-A), adquirir, possuir ou armazenar (241-B, caput), aliciar menor de 14 anos (241-D) e submeter à exploração sexual (244-A).",
        pista: "Antes, pela Lei 14.811/2024, já eram hediondos o § 1º do art. 240 e o art. 241-B.",
      },
      {
        parte: "24. Arma, bebida, fogos, exploração, corrupção e desaparecimento",
        termo: "Arma, bebida e fogos (arts. 242 a 244)",
        faz: "Art. 242: vender, fornecer, ainda que de graça, ou entregar a criança ou adolescente arma, munição ou explosivo: reclusão de 3 a 6 anos. Art. 243: vender, fornecer, servir, ministrar ou entregar, ainda que de graça, bebida alcoólica ou, sem justa causa, outros produtos que possam causar dependência física ou psíquica: detenção de 2 a 4 anos e multa, se não for crime mais grave; a pena aumenta de 1/3 até a metade se a vítima usa ou consome o produto (Lei 15.234/2025). Art. 244: vender, fornecer ou entregar fogos de estampido ou de artifício: detenção de 6 meses a 2 anos e multa, salvo os de potencial tão reduzido que não causem dano físico.",
        pista: "Súmula 669 do STJ: desde a Lei 13.106/2015, fornecer bebida alcoólica a criança ou adolescente é o crime do art. 243. O crime é formal e de perigo abstrato. Droga ilícita é tráfico (Lei 11.343/2006), com aumento do art. 40, VI. O crime do art. 243 e a infração administrativa do art. 258-C se somam. Arma de fogo vai para o Estatuto do Desarmamento (art. 16, § 1º, V); o art. 242 fica com as demais armas, como a arma branca.",
      },
      {
        termo: "Exploração sexual (art. 244-A)",
        faz: "Submeter criança ou adolescente à prostituição ou à exploração sexual: reclusão de 4 a 10 anos e multa, além da perda dos bens e valores usados no crime em favor do fundo dos direitos da criança, ressalvado o terceiro de boa-fé. O proprietário, o gerente ou o responsável pelo local onde ocorre a submissão respondem pelas mesmas penas (§ 1º). A cassação da licença de localização e funcionamento do estabelecimento é efeito obrigatório da condenação (§ 2º).",
        pista: "Compare com o art. 218-B do CP (favorecimento da prostituição ou exploração sexual de vulnerável), que também alcança quem pratica o ato sexual com a vítima de 14 a 17 anos.",
      },
      {
        termo: "Corrupção de menores (art. 244-B)",
        faz: "Corromper ou facilitar a corrupção de menor de 18 anos, praticando com ele infração penal ou induzindo-o a praticá-la: reclusão de 1 a 4 anos. Vale também por meios eletrônicos, inclusive salas de bate-papo (§ 1º). A pena aumenta de 1/3 se a infração for hedionda, do rol do art. 1º da Lei 8.072/1990 (§ 2º).",
        pista: "Súmula 500 do STJ: é crime formal; não precisa provar que o menor foi de fato corrompido. Envolver dois adolescentes gera dois crimes. O aumento não alcança os crimes só equiparados a hediondos (art. 2º da Lei 8.072, como o tráfico). A antiga Lei 2.252/1954 foi revogada pela Lei 12.015/2009, mas a conduta continuou crime no ECA (continuidade normativo-típica). Não confunda com o art. 218 do CP (induzir menor de 14 anos a satisfazer a lascívia de outrem).",
      },
      {
        termo: "Desaparecimento (art. 244-C)",
        faz: "O pai, a mãe ou o responsável legal que deixa, de forma dolosa, de comunicar à autoridade pública o desaparecimento de criança ou adolescente: reclusão de 2 a 4 anos e multa (Lei 14.811/2024).",
        pista: "Crime próprio e omissivo puro: não admite tentativa.",
      },
      {
        parte: "25. Infrações administrativas I",
        termo: "Infrações administrativas",
        faz: "Em geral, multa de 3 a 20 salários de referência, em dobro na reincidência: não comunicar maus-tratos (médico, professor), divulgar ato infracional, descumprir deveres do poder familiar, transportar sem a autorização de viagem. Hotel que hospeda criança sozinha: reincidência em menos de 30 dias leva ao fechamento definitivo. Vender bebida alcoólica: multa de R$ 3.000 a R$ 10.000 e interdição até o pagamento.",
        pista: "O art. 248 (deixar de apresentar adolescente trazido de outra comarca para serviço doméstico) foi revogado pela Lei 13.431/2017.",
      },
      {
        termo: "Comunicação e direitos (arts. 245 e 246)",
        faz: "Art. 245: o médico, o professor ou o responsável por estabelecimento de saúde, de ensino fundamental, pré-escola ou creche que deixa de comunicar à autoridade competente suspeita ou confirmação de maus-tratos: multa de 3 a 20 salários de referência, em dobro na reincidência. Art. 246: o responsável ou funcionário de entidade de atendimento que impede o adolescente privado de liberdade de exercer direitos do art. 124 (incisos II, III, VII, VIII e XI: peticionar a qualquer autoridade, falar em reservado com o defensor, receber visitas, corresponder-se com familiares e amigos, receber escolarização e profissionalização): multa de 3 a 20 salários de referência, em dobro na reincidência.",
      },
      {
        termo: "Divulgar ato infracional (art. 247)",
        faz: "Divulgar, total ou parcialmente, sem autorização, por qualquer meio de comunicação, nome, ato ou documento de procedimento policial, administrativo ou judicial sobre criança ou adolescente a quem se atribua ato infracional: multa de 3 a 20 salários de referência, em dobro na reincidência. Na mesma pena incorre quem exibe fotografia, imagem, vídeo ou transmissão de criança ou adolescente envolvido em ato infracional, ou ilustração, de forma que permita identificá-lo, direta ou indiretamente (§ 1º, Lei 14.811/2024).",
        pista: "Se o fato for praticado pela imprensa, o juiz pode, além da multa, determinar a apreensão da publicação. A suspensão da programação da emissora e da publicação do periódico, prevista no § 2º, foi declarada inconstitucional (ADI 869).",
      },
      {
        termo: "Poder familiar e hospedagem (arts. 249 e 250)",
        faz: "Art. 249: descumprir, com dolo ou culpa, os deveres do poder familiar, da tutela ou da guarda, ou ordem do juiz ou do Conselho Tutelar: multa de 3 a 20 salários de referência, em dobro na reincidência. Art. 250: hospedar criança ou adolescente sem os pais ou responsável, ou sem autorização escrita deles ou do juiz, em hotel, pensão, motel ou similar: multa; na reincidência, o juiz pode fechar o estabelecimento por até 15 dias; se a reincidência ocorrer em menos de 30 dias, o estabelecimento é fechado de vez e tem a licença cassada.",
        pista: "STJ: o art. 249 é amplo e alcança pessoa física e jurídica que tenha o dever de cuidado.",
      },
      {
        parte: "26. Infrações administrativas II",
        termo: "Viagem e espetáculos (arts. 251 a 253)",
        faz: "Art. 251: transportar criança ou adolescente, por qualquer meio, sem observar as regras de viagem (arts. 83 a 85): multa de 3 a 20 salários de referência, em dobro na reincidência. Art. 252: o responsável por diversão ou espetáculo que não afixa, na entrada, em lugar visível, a natureza do espetáculo e a faixa etária da classificação: multa de 3 a 20, em dobro na reincidência. Art. 253: anunciar peças, filmes ou espetáculos sem indicar a faixa etária não recomendada: multa de 3 a 20, em dobro na reincidência, aplicada separadamente à casa de espetáculo e aos órgãos de divulgação.",
        pista: "O art. 251 interessa à fiscalização nas rodovias: empresa ou motorista que transporta criança sem a autorização exigida comete infração administrativa.",
      },
      {
        termo: "Rádio, TV, filmes e vídeos (arts. 254 a 256)",
        faz: "Art. 254: transmitir por rádio ou televisão espetáculo sem aviso de sua classificação: multa de 20 a 100 salários de referência; na reincidência, o juiz pode suspender a programação da emissora por até 2 dias. Art. 255: exibir filme, trailer, peça ou similar classificado como inadequado para as crianças ou adolescentes presentes: multa de 20 a 100; na reincidência, o juiz pode suspender o espetáculo ou fechar o estabelecimento por até 15 dias. Art. 256: vender ou alugar a criança ou adolescente vídeo em desacordo com a classificação: multa de 3 a 20; na reincidência, o juiz pode fechar o estabelecimento por até 15 dias.",
        pista: "No art. 254, a expressão “em horário diverso do autorizado” foi declarada inconstitucional (ADI 2.404): a classificação é indicativa. As multas maiores (20 a 100) ficam com rádio, TV e exibição de filme.",
      },
      {
        termo: "Revistas, jogos e diversões (arts. 257 e 258)",
        faz: "Art. 257: descumprir as regras de revistas e publicações (arts. 78 e 79): multa de 3 a 20 salários de referência, em dobro na reincidência, além da apreensão da revista ou publicação. Art. 258: o responsável pelo estabelecimento ou o empresário que descumpre as regras de acesso de criança ou adolescente a locais de diversão ou de participação em espetáculo: multa de 3 a 20; na reincidência, o juiz pode fechar o estabelecimento por até 15 dias.",
      },
      {
        termo: "Cadastros e entrega para adoção (arts. 258-A e 258-B)",
        faz: "Art. 258-A: a autoridade que não instala nem opera os cadastros de adoção e de acolhidos, ou não cadastra crianças aptas à adoção, pretendentes habilitados e acolhidos: multa de R$ 1.000 a R$ 3.000. Art. 258-B: o médico, enfermeiro ou dirigente de estabelecimento de saúde de gestante que não encaminha logo ao juiz o caso de mãe ou gestante que quer entregar o filho para adoção: multa de R$ 1.000 a R$ 3.000; a mesma pena vale para o funcionário de programa de convivência familiar que não faz essa comunicação.",
      },
      {
        termo: "Bebida alcoólica (art. 258-C)",
        faz: "Descumprir a proibição de vender bebida alcoólica a criança ou adolescente (art. 81, II): multa de R$ 3.000 a R$ 10.000 e, como medida administrativa, interdição do estabelecimento comercial até o pagamento da multa.",
        pista: "Infrações com valor em reais: arts. 258-A, 258-B e 258-C. As demais usam salários de referência.",
      },
      {
        parte: "27. Disposições finais",
        termo: "Doações aos fundos (arts. 260 a 260-L)",
        faz: "Doações comprovadas aos fundos dos direitos da criança (nacional, distrital, estaduais ou municipais) são deduzidas do imposto de renda: pessoa jurídica tributada pelo lucro real, até 1% do imposto devido; pessoa física, até 6% do imposto apurado na declaração anual. A pessoa física pode doar direto na própria declaração até 3% do imposto, dentro do limite de 6%, mas não se usar o desconto simplificado, entregar em formulário ou fora do prazo; essa opção vale só para doação em dinheiro, paga até o vencimento da primeira quota ou quota única. As doações podem ser em dinheiro (depositado em conta específica de banco público) ou em bens. O fundo emite recibo ao doador, e o contribuinte guarda os documentos por 5 anos. Os conselhos divulgam reuniões, prioridades, projetos aprovados, recursos recebidos e resultados. O MP define em cada comarca como fiscalizar esses incentivos e pode agir contra quem descumpre.",
        pista: "Na pessoa física: 6% no total, até 3% direto na declaração. Na pessoa jurídica: 1%, só no lucro real. Os percentuais incidem sobre o imposto, não sobre a renda.",
      },
      {
        termo: "Disposições transitórias (arts. 259 e 261 a 267)",
        faz: "Estados e municípios adaptam seus órgãos e programas ao ECA. Sem conselho municipal dos direitos (CMDCA), os registros e inscrições de entidades e programas são feitos perante o juiz da comarca. Enquanto não instalados os Conselhos Tutelares, o juiz exerce as atribuições deles. O poder público divulga periodicamente os direitos da criança e do adolescente, em linguagem clara, adequada inclusive a crianças menores de 6 anos, e promove edição popular do ECA para escolas e entidades. O ECA entrou em vigor 90 dias depois de publicado e revogou o antigo Código de Menores (Lei 6.697/1979).",
      },
      {
        parte: "28. Comparações e prazos",
        termo: "Prazos da aula",
        faz: "Infiltração: 90 dias por vez, até 720 no total; ronda virtual em urgência: comunicar o juiz em 48 horas. Adolescente: apresentação pela entidade em 24 horas; repartição policial por no máximo 5 dias; internação provisória e procedimento em até 45 dias; defesa prévia em 3 dias; debates de 20 minutos, mais 10. Poder familiar: resposta em 10 dias, edital de 10 dias, fim em 120 dias. Irregularidade em entidade e infração administrativa: resposta em 10 dias; edital de 30 dias na infração administrativa. Habilitação para adoção: 120 dias, prorrogáveis por mais 120; renovação a cada 3 anos. Recursos: 10 dias (embargos fora), retratação em 5 dias, remessa em 24 horas, relator em 60 dias. Ações coletivas: multa executada após 30 dias, associação tem 60 dias para executar, certidões em 15 dias, requisição do MP em no mínimo 10 dias úteis, arquivamento ao Conselho Superior em 3 dias.",
        pista: "Vista ao MP costuma ser de 5 dias, com decisão em igual prazo.",
      },
      {
        termo: "Não confunda",
        faz: "Vara da Infância (ato infracional e proteção) × vara criminal (crimes contra criança). Art. 244-B do ECA (infração penal com menor de 18) × art. 218 do CP (lascívia de outrem com menor de 14). Art. 237 do ECA (fim de lar substituto) × art. 249 do CP (subtração de incapaz). Arma branca (art. 242 do ECA) × arma de fogo (Estatuto do Desarmamento). Art. 243 (crime) e art. 258-C (infração administrativa) se aplicam juntos à venda de bebida. Infiltração (com ordem judicial, prazo e sigilo) × ronda virtual (em ambiente público, sem ordem judicial). Arts. 228 e 229 (únicos culposos) × demais crimes (só dolosos).",
      },
    ],
    cuidado:
      "O material de estudo é de dezembro de 2025. As penas e os termos dos arts. 240 a 241-D, o conceito do art. 241-E, a ronda virtual do art. 190-F e o aumento do art. 226-A vêm da Lei 15.487, de 6/8/2026: vale o texto atual. Outras pegadinhas: os prazos do ECA correm em dias corridos, sem prazo em dobro para a Fazenda Pública e o MP, mas a Defensoria Pública mantém o prazo em dobro (art. 152, § 2º); a falta de defesa prévia no prazo de 3 dias não anula o processo (o prazo é preclusivo); a sentença de adoção produz efeito desde logo, salvo adoção internacional ou perigo de dano; a pequena quantidade reduz a pena do art. 241-B de 1/6 a 1/3, sem tornar o fato atípico; o art. 241-B no caput é hediondo; os crimes do ECA são de ação pública incondicionada, e a Lei 9.099/1995 não se aplica aos crimes contra criança e adolescente.",
  },
  questoes: [
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Sigilo",
      dificuldade: 4,
      raciocinio: "O sigilo do art. 143 vai até as iniciais do nome.",
      enunciado:
        "Após a apreensão em flagrante de um adolescente que dirigia um carro roubado, a assessoria de comunicação de uma unidade policial quer divulgar a ocorrência. Pelo ECA, a notícia:",
      alternativas: [
        "pode trazer as iniciais do nome e a cidade onde ele mora, desde que o rosto apareça com tarja",
        "não pode identificá-lo, sendo vedadas fotografia, nome, apelido, filiação, residência e até as iniciais",
        "pode trazer o nome completo se ele tiver mais de 16 anos e o ato for praticado com violência",
        "pode trazer fotografia sem tarja se houver autorização escrita dos pais, que suprem o consentimento",
        "só depende de autorização do delegado responsável, que avalia o interesse público da divulgação no caso concreto",
      ],
      correta: 1,
      explicacao:
        "Qualquer notícia sobre o fato não pode identificar a criança ou o adolescente, vedando-se fotografia, referência a nome, apelido, filiação, parentesco, residência e, inclusive, iniciais do nome e sobrenome (art. 143, parágrafo único).",
      explicacaoErradas:
        "As iniciais também são proibidas, ao contrário de “pode trazer as iniciais do nome”. Não há exceção para quem tem “mais de 16 anos”. A “autorização escrita dos pais” não afasta o sigilo. Nem a “autorização do delegado responsável” permite identificar o adolescente; cópias de atos só saem com ordem do juiz (art. 144).",
      pegadinha: "Achar que as iniciais preservam a identidade.",
      conhecimento: "Divulgar nome, ato ou documento de procedimento sobre adolescente a quem se atribua ato infracional é infração administrativa (art. 247).",
    },
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Competência",
      dificuldade: 5,
      raciocinio: "No ato infracional, vale o lugar da ação ou omissão; a execução pode ir para a residência dos pais.",
      enunciado:
        "Um adolescente que mora com os pais na capital de um estado pratica ato infracional numa rodovia federal no interior de outro estado, onde é apreendido pela PRF. Pelo ECA, a competência para apurar o ato infracional é:",
      alternativas: [
        "do juiz do domicílio dos pais, regra que vale para todos os procedimentos da Justiça da Infância e da Juventude",
        "da Justiça Federal, porque o ato ocorreu em rodovia federal e foi atendido pela PRF",
        "do juiz do lugar onde o adolescente estiver internado, que pode ser escolhido pelo Ministério Público",
        "do juiz do lugar da ação ou omissão, podendo a execução ser delegada ao da residência dos pais",
        "de qualquer juiz da infância, à escolha da defesa, por se tratar de competência territorial relativa",
      ],
      correta: 3,
      explicacao:
        "Nos casos de ato infracional, é competente a autoridade do lugar da ação ou omissão, observadas as regras de conexão, continência e prevenção (art. 147, § 1º). A execução das medidas pode ser delegada à autoridade da residência dos pais ou responsável (§ 2º).",
      explicacaoErradas:
        "O domicílio dos pais é a regra dos procedimentos de proteção, e não “para todos os procedimentos”. A Justiça da Infância integra a Justiça estadual, e o local ser rodovia federal não leva o caso à “Justiça Federal”. O local da internação não é escolhido “pelo Ministério Público”. A competência não fica “à escolha da defesa”.",
      pegadinha: "Aplicar ao ato infracional a regra do domicílio dos pais.",
      conhecimento: "Em infração por transmissão de rádio ou TV que atinja várias comarcas, é competente o juiz da sede estadual da emissora (art. 147, § 3º).",
    },
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Portaria e alvará",
      dificuldade: 5,
      raciocinio: "Portaria ou alvará, fundamentados caso a caso; recurso de apelação.",
      enunciado:
        "O juiz da infância de uma comarca quer disciplinar a entrada de adolescentes desacompanhados dos pais em um estádio, para um grande jogo. Segundo o ECA:",
      alternativas: [
        "pode fazê-lo por portaria ou alvará, com decisão fundamentada caso a caso, vedadas as determinações de caráter geral",
        "pode editar portaria geral, válida para todos os eventos da comarca, que dispensa fundamentação específica de cada caso",
        "a competência é do Conselho Tutelar, que expede o alvará e comunica a decisão ao juiz em até 48 horas",
        "contra a portaria cabe apenas mandado de segurança, porque o ECA não prevê recurso contra esse tipo de decisão",
        "a entrada de adolescente desacompanhado em estádio é proibida por lei, não cabendo ao juiz autorizá-la",
      ],
      correta: 0,
      explicacao:
        "Compete ao juiz disciplinar, por portaria, ou autorizar, por alvará, a entrada e permanência de criança ou adolescente desacompanhado em estádio, ginásio e campo desportivo (art. 149, I, a). As medidas devem ser fundamentadas, caso a caso, vedadas as determinações de caráter geral (§ 2º).",
      explicacaoErradas:
        "A “portaria geral, válida para todos os eventos” é vedada. A competência é do juiz, e não do “Conselho Tutelar”. Contra essas decisões cabe apelação (art. 199), o que afasta “apenas mandado de segurança”. A lei não proíbe a entrada, ao contrário de “é proibida por lei”: cabe ao juiz discipliná-la.",
      pegadinha: "Achar que a portaria pode ter alcance geral.",
      conhecimento: "O juiz considera, entre outros fatores, as peculiaridades locais, as instalações e a natureza do espetáculo (art. 149, § 1º).",
    },
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Regras gerais dos procedimentos",
      dificuldade: 4,
      raciocinio: "Prazos do ECA: dias corridos e nada de prazo em dobro.",
      enunciado:
        "Sobre as disposições gerais dos procedimentos do ECA, é correto afirmar que:",
      alternativas: [
        "os prazos são contados em dias úteis, e o Ministério Público e a Fazenda Pública têm prazo em dobro",
        "o juiz pode afastar a criança da família de origem de ofício, sem procedimento contencioso, se houver urgência",
        "a prioridade na tramitação vale só para os processos de adoção, por força da Constituição",
        "as ações da Justiça da Infância pagam custas normalmente, salvo se a parte comprovar pobreza",
        "os prazos correm em dias corridos, vedado o prazo em dobro ao Ministério Público e à Fazenda Pública",
      ],
      correta: 4,
      explicacao:
        "Os prazos do ECA são contados em dias corridos, excluído o dia do começo e incluído o do vencimento, vedado o prazo em dobro para a Fazenda Pública e o Ministério Público (art. 152, § 2º).",
      explicacaoErradas:
        "Não são “dias úteis”. O juiz pode agir de ofício, mas não para afastar a criança da família nem nos procedimentos contenciosos (art. 153, parágrafo único), o que afasta “de ofício, sem procedimento contencioso”. A prioridade vale para todos os processos do ECA, e não “só para os processos de adoção”. As ações são isentas de custas, salvo má-fé, ao contrário de “pagam custas normalmente”.",
      pegadinha: "Levar para o ECA o prazo em dobro do processo civil.",
      conhecimento: "A prioridade absoluta na tramitação é assegurada sob pena de responsabilidade (art. 152, § 1º).",
    },
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Recursos",
      dificuldade: 4,
      raciocinio: "Sem preparo, 10 dias e juízo de retratação.",
      enunciado:
        "Sobre os recursos nos procedimentos da Justiça da Infância e da Juventude, o ECA prevê que:",
      alternativas: [
        "dependem de preparo, salvo se a parte for beneficiária da gratuidade da justiça",
        "o prazo é de 10 dias para o MP e a defesa, salvo nos embargos de declaração, e não há preparo",
        "a apelação contra sentença de adoção tem sempre efeito suspensivo, inclusive na adoção nacional",
        "o juiz não pode reformar a própria decisão depois de interposta a apelação, que sobe direto ao tribunal",
        "contra a portaria que disciplina a entrada em estádios cabe agravo de instrumento, no prazo de 15 dias",
      ],
      correta: 1,
      explicacao:
        "Os recursos são interpostos independentemente de preparo, e, salvo nos embargos de declaração, o prazo para o Ministério Público e para a defesa é sempre de 10 dias (art. 198, I e II).",
      explicacaoErradas:
        "Não há preparo, ao contrário de “dependem de preparo”. A sentença de adoção produz efeito desde logo, e a apelação tem só efeito devolutivo, salvo adoção internacional ou risco de dano (art. 199-A), o que afasta “tem sempre efeito suspensivo”. O juiz pode manter ou reformar a decisão em 5 dias (art. 198, VII), ao contrário de “não pode reformar a própria decisão”. Contra decisões do art. 149 cabe apelação, e não “agravo de instrumento”.",
      pegadinha: "Achar que o recurso no ECA exige preparo.",
      conhecimento: "A apelação contra a sentença que destitui o poder familiar é recebida só no efeito devolutivo (art. 199-B).",
    },
    {
      topico: "Acesso à Justiça e Justiça da Infância",
      subassunto: "Ações coletivas",
      dificuldade: 4,
      raciocinio: "Legitimação concorrente: MP, entes federativos e associações com pelo menos um ano.",
      enunciado:
        "Para uma ação civil pública contra um município que não oferece vagas em creche, o ECA prevê que:",
      alternativas: [
        "só o Ministério Público tem legitimidade, porque se trata de direito indisponível de criança",
        "associações podem propor a ação desde que constituídas há pelo menos 3 anos e autorizadas pela assembleia geral",
        "o compromisso de ajustamento de conduta firmado com o município só vale depois de homologado pelo juiz",
        "são legitimados concorrentes o MP, os entes federativos e associações constituídas há pelo menos um ano",
        "as multas aplicadas vão para o fundo nacional, gerido pelo Conselho Nacional dos Direitos da Criança",
      ],
      correta: 3,
      explicacao:
        "A oferta irregular de creche e pré-escola de 0 a 5 anos é objeto dessas ações (art. 208, III). São legitimados concorrentemente o Ministério Público, a União, os estados, os municípios, o DF e os territórios, e as associações constituídas há pelo menos um ano com esse fim institucional (art. 210).",
      explicacaoErradas:
        "A legitimidade não é “só o Ministério Público”. Basta um ano de constituição, e a autorização da assembleia é dispensada se houver previsão no estatuto, o que afasta “há pelo menos 3 anos e autorizadas pela assembleia geral”. O compromisso de ajustamento tem eficácia de título executivo extrajudicial (art. 211), sem precisar ser “homologado pelo juiz”. As multas vão para o fundo do Conselho dos Direitos do município (art. 214), e não “para o fundo nacional”.",
      pegadinha: "Exigir das associações mais de um ano de constituição.",
      conhecimento: "Contra ato ilegal de autoridade que lese direito líquido e certo previsto no ECA cabe mandado de segurança (art. 212, § 2º).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Coautoria com adulto",
      dificuldade: 4,
      raciocinio: "Em flagrante, vai à autoridade policial; havendo delegacia especializada, ela prevalece.",
      enunciado:
        "A PRF prende em flagrante um adulto e apreende um adolescente que o ajudava a transportar carga roubada. Na cidade há delegacia especializada no atendimento de adolescentes. Pelo ECA:",
      alternativas: [
        "ambos vão à delegacia comum, que lavra um único auto e depois encaminha o adolescente ao Conselho Tutelar",
        "o adolescente é levado direto ao juiz, porque a apreensão em flagrante dispensa a autoridade policial",
        "prevalece a repartição especializada, que, após as providências, encaminha o adulto à repartição própria",
        "o adolescente deve ser liberado no local aos pais, pois a coautoria com o maior afasta o procedimento do ECA",
        "a PRF escolhe a delegacia, conforme a gravidade do crime do adulto, sem prejuízo de comunicar o juiz",
      ],
      correta: 2,
      explicacao:
        "O adolescente apreendido em flagrante é encaminhado à autoridade policial competente. Havendo repartição especializada e sendo o ato praticado em coautoria com maior, prevalece a atribuição da especializada, que, após as providências, encaminha o adulto à repartição própria (art. 172, parágrafo único).",
      explicacaoErradas:
        "A lei manda prevalecer a especializada, e não “ambos vão à delegacia comum”. Vai direto ao juiz só quem é apreendido por ordem judicial (art. 171), por isso erra “a apreensão em flagrante dispensa a autoridade policial”. A coautoria não “afasta o procedimento do ECA”. A escolha não é da PRF “conforme a gravidade do crime do adulto”.",
      pegadinha: "Confundir o destino do apreendido em flagrante com o do apreendido por ordem judicial.",
      conhecimento: "A apreensão e o local de recolhimento devem ser comunicados de imediato ao juiz e à família (art. 107).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Auto de apreensão",
      dificuldade: 5,
      raciocinio: "Violência ou grave ameaça: auto de apreensão obrigatório; demais casos: pode ser boletim circunstanciado.",
      enunciado:
        "Sobre o registro do flagrante de ato infracional pela autoridade policial, o ECA prevê que:",
      alternativas: [
        "com violência ou grave ameaça, lavra-se auto de apreensão; nos demais, pode-se usar boletim circunstanciado",
        "o boletim de ocorrência circunstanciada substitui o auto em qualquer caso, inclusive nos atos com violência à pessoa",
        "o auto de apreensão é dispensado quando o adolescente confessa o ato e os pais comparecem à delegacia de imediato",
        "o adolescente não é ouvido pela autoridade policial, já que só o Ministério Público pode fazer a sua oitiva",
        "os exames periciais só podem ser requisitados pelo juiz, depois de recebida a representação do Ministério Público",
      ],
      correta: 0,
      explicacao:
        "No flagrante de ato com violência ou grave ameaça a pessoa, a autoridade policial lavra auto de apreensão, ouvindo testemunhas e o adolescente, apreende produto e instrumentos e requisita exames e perícias (art. 173). Nas demais hipóteses, o auto pode ser substituído por boletim de ocorrência circunstanciada (parágrafo único).",
      explicacaoErradas:
        "A substituição não vale “inclusive nos atos com violência à pessoa”. Confissão e presença dos pais não tornam o auto “dispensado”. O adolescente é ouvido no auto, ao contrário de “não é ouvido pela autoridade policial”. A própria autoridade policial requisita exames, e não “só o juiz”.",
      pegadinha: "Achar que o boletim circunstanciado serve para qualquer flagrante.",
      conhecimento: "Sem flagrante, havendo indícios, a autoridade policial manda ao MP relatório das investigações (art. 177).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Liberação aos pais",
      dificuldade: 4,
      raciocinio: "Regra: liberação aos pais sob termo; exceção: ato grave com repercussão social.",
      enunciado:
        "Um adolescente apreendido por ato infracional sem violência é levado à delegacia, e a mãe comparece. Em regra, ele:",
      alternativas: [
        "fica internado até a audiência de apresentação, na qual o juiz decide sobre a liberação no prazo de 45 dias",
        "é liberado só se a mãe pagar fiança arbitrada pelo delegado, conforme a gravidade e a repercussão do ato",
        "é liberado pela própria PRF no local da abordagem, sem precisar passar pela autoridade policial",
        "é liberado à mãe, que assina termo de apresentá-lo ao Ministério Público no mesmo dia ou no dia útil seguinte",
        "é encaminhado ao Conselho Tutelar, que o entrega à mãe depois de aplicar a ele a medida de advertência",
      ],
      correta: 3,
      explicacao:
        "Comparecendo qualquer dos pais ou responsável, o adolescente é prontamente liberado pela autoridade policial, sob termo de compromisso de apresentá-lo ao Ministério Público no mesmo dia ou, se impossível, no primeiro dia útil imediato (art. 174).",
      explicacaoErradas:
        "A regra é a liberação, e não “fica internado até a audiência”. Não existe “fiança” no ECA. A liberação é feita pela autoridade policial, e não “no local da abordagem”. Advertência é medida socioeducativa aplicada pelo juiz, e não pelo “Conselho Tutelar”.",
      pegadinha: "Achar que o adolescente fica retido até falar com o juiz.",
      conhecimento: "Não há liberação quando, pela gravidade do ato e sua repercussão social, ele deva ficar internado para sua segurança ou para manter a ordem pública (art. 174, parte final).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Apresentação ao Ministério Público",
      dificuldade: 5,
      raciocinio: "Sem entidade, a polícia apresenta; espera em dependência separada, até 24 horas.",
      enunciado:
        "Não liberado o adolescente, e sendo impossível apresentá-lo de imediato ao Ministério Público, numa cidade sem entidade de atendimento e sem delegacia especializada, o ECA determina que:",
      alternativas: [
        "ele fique na cela comum da delegacia até a audiência, separado dos presos adultos apenas no período noturno",
        "a própria autoridade policial o apresente, e ele aguarde em dependência separada dos maiores, por no máximo 24 horas",
        "ele seja levado ao presídio regional, em ala separada dos adultos, até que o juiz decida sobre a internação provisória",
        "a apresentação ao Ministério Público aguarde o primeiro dia útil, sem prazo máximo de permanência na delegacia",
        "ele seja entregue ao Conselho Tutelar, que passa a responder pela guarda até a audiência de apresentação",
      ],
      correta: 1,
      explicacao:
        "Onde não houver entidade de atendimento, a apresentação é feita pela autoridade policial. Na falta de repartição especializada, o adolescente aguarda em dependência separada da destinada a maiores, sem exceder, em qualquer hipótese, o prazo de 24 horas (art. 175, §§ 1º e 2º).",
      explicacaoErradas:
        "A separação é integral, e não “apenas no período noturno”. Ele não vai ao “presídio regional”. Há prazo máximo de 24 horas, ao contrário de “sem prazo máximo de permanência”. A lei não transfere a guarda ao “Conselho Tutelar”.",
      pegadinha: "Confundir as 24 horas da apresentação com os 5 dias de espera por transferência do internado.",
      conhecimento: "Havendo entidade de atendimento, é ela que apresenta o adolescente ao MP em 24 horas (art. 175, § 1º).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Condução em viatura",
      dificuldade: 4,
      raciocinio: "Art. 178: nada de compartimento fechado nem condições indignas.",
      enunciado:
        "Na condução de um adolescente apreendido em ocorrência na rodovia, a equipe da PRF deve observar que o ECA:",
      alternativas: [
        "permite o transporte no compartimento fechado da viatura se ele resistir à apreensão, sem outras restrições",
        "exige que o transporte seja feito sempre por viatura do Conselho Tutelar, nunca por veículo policial",
        "exige algemas em todo transporte de adolescente, por segurança da equipe e do próprio apreendido",
        "proíbe o uso de veículo policial, devendo o adolescente ser levado em táxi ou transporte da família",
        "proíbe conduzi-lo em compartimento fechado de veículo policial ou em condições que ofendam sua dignidade",
      ],
      correta: 4,
      explicacao:
        "O adolescente a quem se atribua ato infracional não pode ser conduzido ou transportado em compartimento fechado de veículo policial, em condições atentatórias à sua dignidade ou que impliquem risco à sua integridade física ou mental, sob pena de responsabilidade (art. 178).",
      explicacaoErradas:
        "A resistência não autoriza o “compartimento fechado da viatura”. Não se exige “viatura do Conselho Tutelar”. A lei não manda usar “algemas em todo transporte”: algema é exceção justificada (Súmula Vinculante 11). O ECA não “proíbe o uso de veículo policial”, só o modo indigno.",
      pegadinha: "Achar que o ECA proíbe qualquer viatura policial.",
      conhecimento: "A violação pode configurar o crime de submeter criança ou adolescente a vexame ou constrangimento (art. 232).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Remissão e Procurador-Geral",
      dificuldade: 5,
      raciocinio: "O juiz que discorda não decide sozinho: remete ao Procurador-Geral de Justiça.",
      enunciado:
        "Apresentado o adolescente ao Ministério Público, o promotor faz a oitiva informal e concede a remissão. O juiz discorda. Pelo ECA:",
      alternativas: [
        "o juiz rejeita a remissão e recebe, de ofício, a representação para aplicar a medida que entender adequada",
        "o juiz designa outro promotor para oferecer a representação, sem precisar ouvir o Procurador-Geral de Justiça",
        "o juiz remete os autos ao Procurador-Geral de Justiça; se este ratificar a remissão, o juiz deve homologá-la",
        "a remissão produz efeitos sem homologação, porque é ato privativo do Ministério Público antes do processo",
        "o adolescente pode recorrer ao Conselho Tutelar, que decide em definitivo sobre a remissão concedida",
      ],
      correta: 2,
      explicacao:
        "Concedida a remissão pelo promotor, os autos vão ao juiz para homologação. Discordando, o juiz remete os autos ao Procurador-Geral de Justiça, que oferece representação, designa outro membro para apresentá-la ou ratifica a remissão, que só então o juiz está obrigado a homologar (art. 181, § 2º).",
      explicacaoErradas:
        "O juiz não pode receber representação “de ofício”. Quem designa outro membro é o Procurador-Geral, e não o juiz “sem precisar ouvir o Procurador-Geral”. A remissão do MP precisa de homologação, ao contrário de “produz efeitos sem homologação”. O “Conselho Tutelar” não tem papel nesse controle.",
      pegadinha: "Dar ao juiz o poder de substituir a decisão do promotor.",
      conhecimento: "A oitiva informal pelo MP ocorre no mesmo dia da apresentação, com o adolescente e, se possível, os pais, a vítima e testemunhas (art. 179).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Representação",
      dificuldade: 4,
      raciocinio: "A representação dispensa prova pré-constituída e pode ser oral.",
      enunciado:
        "Sobre a representação do Ministério Público para aplicar medida socioeducativa, é correto afirmar que:",
      alternativas: [
        "exige prova pré-constituída da autoria e da materialidade, sob pena de rejeição liminar pelo juiz da infância",
        "independe de prova pré-constituída e pode ser deduzida oralmente, em sessão diária instalada pelo juiz",
        "só pode ser oferecida depois de concluído o inquérito policial, com relatório final do delegado",
        "deve conter rol de no mínimo cinco testemunhas, sob pena de nulidade de todo o procedimento",
        "pode ser oferecida também pela vítima, se o Ministério Público ficar inerte por mais de 15 dias",
      ],
      correta: 1,
      explicacao:
        "A representação é oferecida por petição com breve resumo dos fatos, classificação do ato infracional e, quando necessário, rol de testemunhas, e pode ser deduzida oralmente em sessão diária instalada pelo juiz (art. 182, § 1º). Ela independe de prova pré-constituída da autoria e da materialidade (§ 2º).",
      explicacaoErradas:
        "Não se exige “prova pré-constituída”. O ECA não condiciona a representação a “inquérito policial” concluído. O rol de testemunhas é apresentado quando necessário, sem “no mínimo cinco testemunhas”. A legitimidade é do MP, e não “também pela vítima”.",
      pegadinha: "Exigir prova pronta para a representação, como se fosse sentença.",
      conhecimento: "Estando o adolescente internado provisoriamente, o procedimento deve terminar em no máximo 45 dias (art. 183).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Local da internação",
      dificuldade: 5,
      raciocinio: "Nunca em estabelecimento prisional; sem vaga, transferência ou seção isolada por até 5 dias.",
      enunciado:
        "Decretada a internação provisória de um adolescente numa comarca sem entidade adequada, o ECA prevê que:",
      alternativas: [
        "ele seja transferido para a localidade mais próxima ou aguarde em seção isolada da delegacia por até 5 dias",
        "ele cumpra a internação em cadeia pública, em cela separada dos adultos, até haver vaga em entidade",
        "ele aguarde na delegacia, em seção isolada, pelo tempo que for preciso até surgir vaga na região",
        "a internação seja convertida em liberdade assistida, porque o ECA proíbe qualquer permanência em delegacia",
        "ele fique em estabelecimento prisional por até 45 dias, prazo máximo da internação provisória",
      ],
      correta: 0,
      explicacao:
        "A internação não pode ser cumprida em estabelecimento prisional. Sem entidade adequada na comarca, o adolescente é transferido para a localidade mais próxima; se impossível a pronta transferência, aguarda em repartição policial, em seção isolada dos adultos e com instalações apropriadas, por no máximo 5 dias (art. 185).",
      explicacaoErradas:
        "Não se cumpre internação “em cadeia pública”. A espera na delegacia tem limite de 5 dias, e não “pelo tempo que for preciso”. Não há conversão automática em liberdade assistida, e o ECA admite a espera em seção isolada, o que afasta “proíbe qualquer permanência em delegacia”. A internação nunca é em “estabelecimento prisional”.",
      pegadinha: "Confundir os 5 dias de espera com os 45 dias da internação provisória.",
      conhecimento: "Descumprir sem justificativa prazo fixado em benefício de adolescente privado de liberdade é crime (art. 235).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Sentença e intimação",
      dificuldade: 5,
      raciocinio: "Internação ou semiliberdade: intima-se o adolescente e o defensor; outras medidas, só o defensor.",
      enunciado:
        "Sobre a sentença no procedimento de apuração de ato infracional, o ECA estabelece que:",
      alternativas: [
        "a intimação da sentença que aplica liberdade assistida deve ser feita pessoalmente ao adolescente e a seus pais",
        "se o juiz reconhecer que não há prova da existência do fato, aplica só a advertência, de forma pedagógica",
        "a sentença de internação é intimada só ao defensor, que decide sozinho se vai recorrer em nome do adolescente",
        "a sentença de internação é intimada ao adolescente e ao defensor, e o adolescente diz se deseja recorrer",
        "absolvido o adolescente internado, ele só é solto depois do trânsito em julgado da sentença",
      ],
      correta: 3,
      explicacao:
        "A sentença que aplica internação ou semiliberdade é intimada ao adolescente e ao defensor; não encontrado o adolescente, a seus pais ou responsável, sem prejuízo do defensor (art. 190). Intimado, o adolescente deve dizer se deseja ou não recorrer (§ 2º).",
      explicacaoErradas:
        "Nas demais medidas, como a liberdade assistida, a intimação é só do defensor, ao contrário de “pessoalmente ao adolescente e a seus pais”. Sem prova da existência do fato, o juiz não aplica medida alguma (art. 189, II), o que afasta “aplica só a advertência”. Na internação, o adolescente também é intimado, e não “só ao defensor”. Absolvido, o internado é solto de imediato, ao contrário de “depois do trânsito em julgado”.",
      pegadinha: "Inverter a regra de intimação das medidas privativas e das demais.",
      conhecimento: "O juiz também não aplica medida se o fato não for ato infracional ou não houver prova da participação do adolescente (art. 189).",
    },
    {
      topico: "Apuração de ato infracional",
      subassunto: "Defensor",
      dificuldade: 4,
      raciocinio: "Defesa técnica sempre, mesmo para o foragido.",
      enunciado:
        "Um adolescente acusado de ato infracional foge e não é encontrado. Sobre a defesa técnica, o ECA prevê que:",
      alternativas: [
        "o processo segue sem defensor, porque o adolescente foragido renuncia tacitamente à defesa técnica",
        "a ausência do defensor a qualquer audiência obriga o adiamento do ato, sob pena de nulidade absoluta",
        "o defensor nomeado pelo juiz não pode ser substituído por outro, ainda que o adolescente o constitua depois",
        "o defensor constituído precisa sempre de procuração escrita, mesmo quando indicado na presença do juiz",
        "nenhum adolescente é processado sem defensor, ainda que ausente ou foragido, e o juiz nomeia um se preciso",
      ],
      correta: 4,
      explicacao:
        "Nenhum adolescente a quem se atribua ato infracional, ainda que ausente ou foragido, será processado sem defensor; se não tiver, o juiz nomeia um, ressalvado o direito de constituir outro a todo tempo (art. 207, § 1º).",
      explicacaoErradas:
        "O foragido não “renuncia tacitamente à defesa técnica”. A ausência do defensor não adia o ato: o juiz nomeia substituto (§ 2º), o que afasta “obriga o adiamento do ato”. O adolescente pode constituir outro a todo tempo, ao contrário de “não pode ser substituído”. Dispensa-se o mandato do defensor indicado em ato formal perante o juiz (§ 3º), ao contrário de “precisa sempre de procuração escrita”.",
      pegadinha: "Achar que a fuga dispensa a defesa técnica.",
      conhecimento: "Se o adolescente notificado faltar sem justificativa à audiência de apresentação, o juiz marca nova data com condução coercitiva (art. 187).",
    },
    {
      topico: "Infiltração e ronda virtual",
      subassunto: "Infiltração de agentes",
      dificuldade: 5,
      raciocinio: "Autorização judicial, 90 dias por vez, 720 no total, e só se não houver outro meio.",
      enunciado:
        "Uma investigação sobre um grupo que troca material de violência sexual infantil pela internet pede a infiltração de agentes de polícia. Pelo ECA:",
      alternativas: [
        "a infiltração pode ser determinada pelo delegado, que comunica o juiz em 48 horas, por se tratar de meio urgente",
        "a infiltração dura até 90 dias, prorrogáveis só uma vez, por igual período, se houver prova da necessidade",
        "depende de autorização judicial, ouvido o MP, e não pode passar de 90 dias por vez nem de 720 no total",
        "é admitida mesmo que a prova possa ser obtida por outros meios, se o delegado entender que ela é mais eficaz",
        "o policial infiltrado não responde por nenhum excesso, porque age sob a proteção da autorização judicial",
      ],
      correta: 2,
      explicacao:
        "A infiltração é precedida de autorização judicial circunstanciada e fundamentada, ouvido o MP, a requerimento do MP ou por representação do delegado, e não pode exceder 90 dias, admitidas renovações até o total de 720 dias, demonstrada a necessidade (art. 190-A, I a III).",
      explicacaoErradas:
        "O delegado só representa; quem autoriza é o juiz, por isso erra “pode ser determinada pelo delegado, que comunica o juiz em 48 horas”. As renovações vão até 720 dias, e não “prorrogáveis só uma vez”. Ela não é admitida se a prova puder ser obtida por outros meios (§ 3º), ao contrário de “é admitida mesmo que a prova possa ser obtida por outros meios”. O infiltrado responde pelos excessos (art. 190-C, parágrafo único), ao contrário de “não responde por nenhum excesso”.",
      pegadinha: "Confundir os 90 dias de cada período com o limite total de 720.",
      conhecimento: "Antes do fim da operação, só o juiz, o MP e o delegado responsável têm acesso aos autos (art. 190-B, parágrafo único).",
    },
    {
      topico: "Infiltração e ronda virtual",
      subassunto: "Ronda virtual",
      dificuldade: 5,
      raciocinio: "Ronda virtual em ambiente público: lícita e sem autorização judicial prévia.",
      enunciado:
        "Uma equipe policial usa software que identifica e coleta, em redes P2P abertas ao público, arquivos de violência sexual contra crianças. Desde a Lei 15.487/2026, o ECA prevê que essa ronda virtual:",
      alternativas: [
        "é lícita e dispensa autorização judicial prévia, por não ser interceptação nem infiltração",
        "depende de autorização judicial prévia, por ser forma de infiltração de agentes na internet",
        "só é lícita em ambientes que exigem convite ou permissão prévia, onde o crime costuma ocorrer",
        "é interceptação telemática e segue a Lei 9.296/1996, com prazo de 15 dias renovável",
        "dispensa cadeia de custódia, porque os arquivos já estavam públicos quando foram coletados",
      ],
      correta: 0,
      explicacao:
        "É lícita a ronda virtual feita com software destinado a identificar e coletar arquivos em ambientes digitais públicos (art. 190-F). Ela não configura interceptação de comunicações nem infiltração policial e dispensa autorização judicial prévia (§ 4º).",
      explicacaoErradas:
        "Não é “forma de infiltração de agentes”, por isso não depende de autorização judicial prévia. Ambientes públicos são os acessíveis sem mecanismos especiais de ingresso, como permissão prévia (§ 1º), o que afasta “ambientes que exigem convite ou permissão prévia”. Não é “interceptação telemática”. A coleta deve observar a cadeia de custódia do CPP (§ 5º), ao contrário de “dispensa cadeia de custódia”.",
      pegadinha: "Confundir a ronda virtual com a infiltração do art. 190-A.",
      conhecimento: "Em flagrante ou risco à vida ou à integridade da vítima, a polícia ou o MP podem requisitar dados direto ao provedor, sem ordem judicial, comunicando o juiz em 48 horas (art. 190-F, §§ 2º e 3º).",
    },
    {
      topico: "Crimes",
      subassunto: "Produção e divulgação",
      dificuldade: 5,
      raciocinio: "A Lei 15.487/2026 elevou as penas e incluiu quem administra ou modera ambiente para compartilhar o material.",
      enunciado:
        "Depois da Lei 15.487/2026, sobre os crimes de produção e de divulgação de conteúdo de violência sexual contra criança ou adolescente, é correto afirmar que:",
      alternativas: [
        "a produção é punida com reclusão de 4 a 8 anos, e o aumento por exercer função pública é fixo de 1/3",
        "quem só financia a produção não responde pelo art. 240, por não participar diretamente da cena",
        "quem cria ou modera fórum destinado a compartilhar esse material incorre nas penas da divulgação",
        "o provedor que armazena o material responde sempre, ainda que não tenha sido notificado para bloquear o acesso",
        "a divulgação em mais de uma plataforma é absorvida pela pena básica, sem qualquer aumento",
      ],
      correta: 2,
      explicacao:
        "Incorre nas penas do art. 241-A (4 a 10 anos) quem cria, administra, hospeda, modera ou é responsável por site, chat, fórum ou ambiente similar com o fim de armazenar, disponibilizar, compartilhar ou produzir esse material (§ 1º, III).",
      explicacaoErradas:
        "A produção hoje tem pena de 4 a 10 anos e aumento de 1/3 a 2/3, e não “de 4 a 8 anos” com aumento “fixo de 1/3”. Quem financia responde pelo art. 240, § 1º, I, ao contrário de “quem só financia a produção não responde”. O provedor que armazena só é punido se, notificado, não desabilitar o acesso (§ 2º), o que afasta “ainda que não tenha sido notificado”. A divulgação em mais de uma plataforma aumenta a pena em 1/3 (§ 3º), ao contrário de “sem qualquer aumento”.",
      pegadinha: "Usar as penas antigas, anteriores à Lei 15.487/2026.",
      conhecimento: "A venda do material (art. 241) também tem pena de 4 a 10 anos, com aumento de 1/3 se feita pela internet ou redes sociais.",
    },
    {
      topico: "Crimes",
      subassunto: "Posse de material",
      dificuldade: 5,
      raciocinio: "Agente público que guarda o material para comunicar às autoridades não comete crime.",
      enunciado:
        "Um policial rodoviário federal, em fiscalização, apreende um celular com fotos de violência sexual infantil e guarda cópia do material para comunicar o fato à autoridade competente. Sobre o art. 241-B do ECA, é correto afirmar que:",
      alternativas: [
        "o policial comete o crime de posse, porque a lei não admite exceção para quem armazena o material",
        "a pena da posse é de 1 a 4 anos, reduzida de 1/3 a 2/3 se for pequena a quantidade de material",
        "só comete o crime quem baixa o material; quem apenas assiste em streaming não pratica conduta típica",
        "a posse em pequena quantidade é fato atípico, por insignificância, desde que não haja divulgação",
        "não há crime na posse para comunicar às autoridades por agente público, que deve manter sigilo",
      ],
      correta: 4,
      explicacao:
        "Não há crime se a posse ou o armazenamento tem a finalidade de comunicar às autoridades a ocorrência das condutas, quando a comunicação for feita por agente público no exercício de suas funções (art. 241-B, § 2º, I). Essas pessoas devem manter o material sob sigilo (§ 3º).",
      explicacaoErradas:
        "Há exceção expressa, ao contrário de “a lei não admite exceção”. A pena hoje é de 3 a 6 anos, com redução de 1/6 a 1/3 para pequena quantidade, e não “de 1 a 4 anos, reduzida de 1/3 a 2/3”. Quem acessa ou visualiza o material em streaming para satisfazer a lascívia também responde (§ 4º), ao contrário de “quem apenas assiste em streaming não pratica conduta típica”. A pequena quantidade só reduz a pena, e não torna o fato “atípico, por insignificância”.",
      pegadinha: "Transformar a causa de diminuição da pequena quantidade em atipicidade.",
      conhecimento: "Desde 2026, o art. 241-B também pune quem solicita o material.",
    },
    {
      topico: "Crimes",
      subassunto: "Simulação com inteligência artificial",
      dificuldade: 5,
      raciocinio: "Montagem ou IA: art. 241-C; o conceito do art. 241-E abrange material gerado por tecnologia.",
      enunciado:
        "Um homem usa inteligência artificial para montar vídeos sexuais com o rosto de uma adolescente real, a partir de fotos dela nas redes sociais. Pelo ECA atual:",
      alternativas: [
        "comete o crime de simulação do art. 241-C, e esse material entra no conceito de conteúdo de violência sexual",
        "não há crime, porque a adolescente não participou de fato das cenas, que foram geradas só por computador a partir de fotos comuns",
        "só há crime se ele vender o vídeo, pois a simples montagem com IA é ato preparatório impunível",
        "comete apenas crime contra a honra, porque o ECA não alcança imagens manipuladas por tecnologia",
        "o material só é considerado de violência sexual se houver exposição de órgãos genitais da vítima",
      ],
      correta: 0,
      explicacao:
        "O art. 241-C pune com 3 a 5 anos quem simula a participação de criança ou adolescente em conteúdo de violência sexual por adulteração, montagem ou modificação de imagem, inclusive com inteligência artificial. O art. 241-E inclui no conceito a representação gerada por tecnologia digital, de criança real ou fictícia.",
      explicacaoErradas:
        "A simulação é crime próprio, ao contrário de “não há crime, porque a adolescente não participou de fato”. A montagem já é o crime, e não “ato preparatório impunível”. O ECA alcança expressamente imagem manipulada, ao contrário de “apenas crime contra a honra”. A pose ou contexto de conotação sexual basta, ainda que não haja exposição de genitais (art. 241-E, III), o que afasta “só é considerado de violência sexual se houver exposição de órgãos genitais”.",
      pegadinha: "Achar que imagem falsa não tem vítima.",
      conhecimento: "Quem vende, divulga, adquire ou armazena o material simulado incorre nas mesmas penas (art. 241-C, parágrafo único).",
    },
    {
      topico: "Crimes",
      subassunto: "Aliciamento",
      dificuldade: 5,
      raciocinio: "Art. 241-D: menor de 14 anos; perfil falso e meio digital aumentam a pena.",
      enunciado:
        "Um adulto, usando perfil falso em jogo online, faz-se passar por adolescente para aliciar uma menina de 12 anos a fim de praticar com ela ato libidinoso. Pelo ECA:",
      alternativas: [
        "o crime do art. 241-D só protege crianças até 12 anos incompletos, por isso a conduta é atípica",
        "pratica o aliciamento do art. 241-D, com pena aumentada de 1/3 a 2/3 pelo perfil falso e pelo meio digital",
        "pratica estupro de vulnerável consumado, mesmo sem contato físico nem ato libidinoso com a vítima",
        "só há crime se ele chegar a encontrar a vítima pessoalmente, pois o aliciamento virtual é impunível",
        "pratica o crime do art. 241-D, mas o uso de jogo online não altera a pena, que segue sendo de 1 a 3 anos",
      ],
      correta: 1,
      explicacao:
        "O art. 241-D pune com 3 a 5 anos quem alicia, assedia, convida, instiga ou constrange menor de 14 anos com o fim de praticar ato libidinoso. A pena aumenta de 1/3 a 2/3 se o agente usa perfil falso ou oculta a idade, ou se usa jogos online e outros meios digitais (§ 2º, II e III).",
      explicacaoErradas:
        "A proteção vai até os 14 anos, e não “só protege crianças até 12 anos incompletos”. Sem ato libidinoso não há “estupro de vulnerável consumado”: o aliciamento é crime autônomo. O crime não exige encontro, ao contrário de “o aliciamento virtual é impunível”. O meio digital aumenta a pena, que hoje é de 3 a 5 anos, e não “não altera a pena, que segue sendo de 1 a 3 anos”.",
      pegadinha: "Usar a pena antiga e esquecer as causas de aumento de 2026.",
      conhecimento: "Também aumenta a pena usar IA, deepfake ou filtros para se passar por criança ou adolescente (art. 241-D, § 2º, I).",
    },
    {
      topico: "Crimes",
      subassunto: "Anonimização",
      dificuldade: 4,
      raciocinio: "Art. 226-A: mascarar o IP para impedir a identificação aumenta a pena de 1/3 a 2/3.",
      enunciado:
        "Um investigado usa VPN e navegador de anonimização para baixar e compartilhar material de violência sexual infantil sem ser identificado. Sobre as regras gerais dos crimes do ECA, após a Lei 15.487/2026, é correto afirmar que:",
      alternativas: [
        "o uso de VPN é sempre causa de aumento, mesmo quando empregado só para proteger dados pessoais de forma lícita",
        "o aumento por anonimização é fixo de metade e só se aplica ao crime de produção do art. 240",
        "quem pratica violência contra criança só ressarce o SUS se a vítima ou a família propuser ação de cobrança",
        "a pena aumenta de 1/3 a 2/3 se ele mascara o IP para impedir ou dificultar sua identificação",
        "os crimes do ECA dependem de representação da vítima quando praticados por meio da internet",
      ],
      correta: 3,
      explicacao:
        "Aumenta-se a pena de 1/3 a 2/3 se o agente comete crime do capítulo usando proxy ou técnica de mascaramento, ocultação ou anonimização do IP ou de outro identificador digital, com o objetivo de impedir ou dificultar sua identificação (art. 226-A).",
      explicacaoErradas:
        "O aumento não alcança o uso legítimo de tecnologias de privacidade (parágrafo único), ao contrário de “mesmo quando empregado só para proteger dados pessoais de forma lícita”. O aumento é de 1/3 a 2/3 e vale para os crimes do capítulo, e não “fixo de metade” nem “só ao crime de produção”. O agressor é obrigado por lei a cobrir os custos do tratamento e ressarcir o SUS (art. 227-C), sem depender de “ação de cobrança” da família. Os crimes do ECA são de ação pública incondicionada (art. 227), e não dependem de “representação da vítima”.",
      pegadinha: "Achar que qualquer uso de VPN agrava a pena.",
      conhecimento: "A criança ou o adolescente vítima ou testemunha de violência sexual tem direito a atendimento psicológico contínuo e integral (art. 227-B).",
    },
    {
      topico: "Infrações administrativas",
      subassunto: "Transporte e hospedagem",
      dificuldade: 4,
      raciocinio: "Transportar sem a autorização de viagem é infração administrativa, com multa.",
      enunciado:
        "Em fiscalização de ônibus interestadual, a PRF encontra uma criança de 9 anos viajando sem os pais e sem a autorização exigida pelo ECA. Sobre as infrações administrativas, é correto afirmar que:",
      alternativas: [
        "o transporte irregular é crime do ECA, punido com detenção, e não mera infração administrativa",
        "o hotel que hospeda criança sozinha e reincide em menos de 30 dias pode ser fechado por até 15 dias, e nada mais",
        "quem transporta a criança sem cumprir as regras de viagem sofre multa de 3 a 20 salários de referência",
        "vender bebida alcoólica a adolescente gera só multa administrativa, sem interdição do estabelecimento",
        "o procedimento por infração administrativa só pode começar por representação do Ministério Público",
      ],
      correta: 2,
      explicacao:
        "Transportar criança ou adolescente, por qualquer meio, sem observar os arts. 83, 84 e 85 é infração administrativa punida com multa de 3 a 20 salários de referência, em dobro na reincidência (art. 251).",
      explicacaoErradas:
        "Não é “crime do ECA, punido com detenção”. Na reincidência em menos de 30 dias, o hotel é fechado em definitivo e tem a licença cassada (art. 250, § 2º), o que afasta “por até 15 dias, e nada mais”. A venda de bebida gera multa de R$ 3.000 a R$ 10.000 e interdição até o pagamento (art. 258-C), além do crime do art. 243, ao contrário de “sem interdição do estabelecimento”. O procedimento também começa por representação do Conselho Tutelar ou auto de infração (art. 194), e não “só” pelo MP.",
      pegadinha: "Achar que toda violação do ECA é crime.",
      conhecimento: "Médico ou professor que não comunica suspeita de maus-tratos também comete infração administrativa (art. 245).",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-01",
  resumo: {
    ideia:
      "Toda norma da Constituição produz algum efeito: o que muda é quanto ela depende de lei. A aula também mostra quem cria a Constituição, quem pode mudá-la e onde cada norma fica na pirâmide.",
    itens: [
      {
        parte: "1. Aplicabilidade: conceitos e eficácia plena",
        termo: "Juridicidade e graus de eficácia",
        faz: "Toda norma da Constituição tem juridicidade e é imperativa: nenhuma é mero conselho. O que muda de uma para outra é o grau de eficácia.",
        pista: "Eficácia jurídica: aptidão para produzir efeitos. Eficácia social (efetividade): aplicação real da norma no dia a dia.",
      },
      {
        termo: "Classificação clássica (americana)",
        faz: "Autoexecutáveis: completas, aplicam-se sozinhas. Não autoexecutáveis: dependem de lei; incluem as incompletas, as programáticas e as de estruturação.",
      },
      {
        termo: "Eficácia plena",
        faz: "Funciona sozinha desde a promulgação, e a lei não pode reduzir o alcance dela. É autoaplicável e não restringível: aplicabilidade direta, imediata e integral.",
        pista: "Art. 2º: os três Poderes. Pode até existir lei sobre o tema, mas a norma não depende dela para produzir todos os efeitos.",
      },
      {
        parte: "2. Eficácia contida",
        termo: "Eficácia contida",
        faz: "Também funciona sozinha, mas a lei, outra norma da CF ou um conceito aberto podem restringi-la. Aplicabilidade direta, imediata e possivelmente não integral. Também chamada de norma de eficácia prospectiva.",
        pista: "Art. 5º, XIII: profissão, atendidas as qualificações da lei. Exemplo: o exame da Ordem restringe o exercício da advocacia.",
      },
      {
        termo: "Três formas de conter",
        faz: "Por lei: greve no setor privado (art. 9º, § 1º, a lei define os serviços essenciais). Por outra norma da CF: o estado de sítio restringe direitos (art. 139). Por conceito aberto: requisição da propriedade particular em caso de “iminente perigo público” (art. 5º, XXV).",
        pista: "Na contida, o legislador age com discricionariedade: decide se e quando restringir.",
      },
      {
        termo: "Contida antes da lei",
        faz: "Enquanto a lei restritiva não vier, a norma contida funciona como plena, com alcance total.",
        pista: "Expressões como “salvo disposição em lei” costumam indicar norma de eficácia contida (ex.: art. 26, I).",
      },
      {
        parte: "3. Eficácia limitada",
        termo: "Eficácia limitada",
        faz: "Precisa de lei para produzir todos os efeitos. Divide-se em institutiva e programática. Aplicabilidade indireta, mediata e reduzida.",
        pista: "Já revoga o que a contraria e vincula o legislador. Exemplo: greve do servidor público (art. 37, VII), que depende de lei específica.",
      },
      {
        termo: "Institutivas (organizativas)",
        faz: "Criam órgãos, entidades ou institutos que a lei vai estruturar. Impositivas: obrigam o legislador (ex.: art. 88, lei sobre criação e extinção de Ministérios). Facultativas: só permitem a lei (ex.: art. 125, § 3º, a lei estadual pode criar a Justiça Militar estadual).",
      },
      {
        termo: "Programáticas",
        faz: "Fixam programas e metas para o Estado cumprir aos poucos (ex.: art. 196, a saúde é direito de todos e dever do Estado).",
        pista: "Por trazer muitas normas programáticas, a CF de 1988 é chamada de constituição dirigente.",
      },
      {
        termo: "Efeitos mínimos da limitada",
        faz: "Efeito negativo: revoga as normas anteriores contrárias, impede lei futura contrária e serve de parâmetro para o controle de constitucionalidade. Efeito vinculativo: obriga o legislador a editar a lei e obriga o Estado a concretizar os programas.",
        pista: "Se o legislador se omite, cabem mandado de injunção ou ação direta de inconstitucionalidade por omissão (ADO).",
      },
      {
        parte: "4. Outras classificações",
        termo: "Classificação em quatro graus",
        faz: "Absoluta (cláusulas pétreas), plena, relativa restringível (contida) e relativa complementável (limitada).",
        pista: "Absoluta: não pode ser abolida nem por emenda (art. 60, § 4º). Plena: pode ser emendada. Relativa restringível: tem cláusula de redutibilidade e pode ainda ser suspensa pela própria CF (estado de defesa e de sítio).",
      },
      {
        termo: "Eficácia exaurida",
        faz: "Normas do ADCT que já cumpriram seu papel têm eficácia exaurida (aplicabilidade esgotada). Não podem ser objeto de controle de constitucionalidade.",
        pista: "Exemplo: art. 3º do ADCT, a revisão constitucional, feita uma só vez, em 1993.",
      },
      {
        termo: "Densidade normativa",
        faz: "É o grau de precisão da norma. Alta densidade: dispensa complemento (ex.: proibição da pena de morte em tempo de paz). Baixa densidade: termos abertos, como “na forma da lei”, “promover o bem de todos” e “devido processo legal”.",
      },
      {
        parte: "5. Hierarquia: a Constituição e os tratados",
        termo: "Pirâmide das normas",
        faz: "As normas inferiores tiram sua validade das superiores. No topo ficam a CF e as emendas.",
      },
      {
        termo: "Topo da pirâmide",
        faz: "CF, emendas e tratados de direitos humanos aprovados como emenda.",
        pista: "Art. 5º, § 3º: 2 turnos, 3/5, nas duas Casas. Regra criada pela EC 45/2004.",
      },
      {
        termo: "Normas originárias e emendas",
        faz: "Não há hierarquia entre normas originárias (nem entre elas e o ADCT), nem entre normas originárias e emendas. Mas só as emendas sofrem controle de constitucionalidade; as originárias, não.",
        pista: "A tese das “normas constitucionais inconstitucionais” (cláusula pétrea acima de outra norma originária) NÃO é aceita no Brasil.",
      },
      {
        termo: "Tratados equivalentes a emendas",
        faz: "Integram o bloco de constitucionalidade, são cláusulas pétreas e não podem ser denunciados (denúncia é a saída unilateral do país do tratado).",
        pista: "A primeira foi a Convenção sobre os Direitos das Pessoas com Deficiência e seu Protocolo Facultativo (Convenção de Nova Iorque). Depois vieram o Tratado de Marraqueche (acesso a obras publicadas para pessoas cegas ou com deficiência visual) e a Convenção Interamericana contra o Racismo.",
      },
      {
        parte: "6. Abaixo da Constituição",
        termo: "Abaixo da CF",
        faz: "Tratados de direitos humanos pelo rito comum são supralegais. Depois vêm leis, MPs e decretos autônomos.",
        pista: "Supralegal: abaixo da CF e acima das leis. A lei precisa ser compatível com a CF e com esses tratados (controle de convencionalidade, a chamada dupla compatibilidade vertical).",
      },
      {
        termo: "Normas primárias",
        faz: "Tiram validade direto da CF e podem criar direitos e obrigações: leis complementares, ordinárias e delegadas, medidas provisórias, decretos legislativos, resoluções, tratados em geral e decretos autônomos (art. 84, VI, a e b). Não há hierarquia entre elas.",
        pista: "Regimentos dos tribunais, resoluções do CNJ e do CNMP e regimentos das Casas legislativas também são primários, equiparados à lei ordinária.",
      },
      {
        termo: "Leis dos entes federados",
        faz: "Leis federais, estaduais, distritais e municipais ficam no mesmo nível. O conflito se resolve pela competência: a lei municipal pode prevalecer sobre a federal se o assunto for do Município.",
        pista: "Na organização dos entes: CF acima da Constituição Estadual, que fica acima da Lei Orgânica.",
      },
      {
        termo: "Lei complementar x lei ordinária",
        faz: "Ficam no mesmo nível; o que as separa é a matéria (a LC só cabe onde a CF exige). LC que trata de matéria de lei ordinária é materialmente ordinária e pode ser revogada por lei ordinária.",
        pista: "Lei ordinária sobre matéria reservada à LC tem vício formal (inconstitucionalidade nomodinâmica).",
      },
      {
        termo: "Normas infralegais",
        faz: "São secundárias: não inovam nem criam direitos e obrigações. Exemplos: decretos regulamentares, portarias e instruções normativas.",
        pista: "Decreto autônomo é norma primária; decreto regulamentar é norma secundária.",
      },
      {
        parte: "7. Poder constituinte: conceito, titular e exercício",
        termo: "Poder constituinte e poderes constituídos",
        faz: "Poder constituinte é o que cria ou atualiza a Constituição; quem o exerce é o legislador constituinte. Poderes constituídos são os criados por ela.",
        pista: "A teoria nasceu com um abade francês, no século XVIII, às vésperas da Revolução Francesa, e rompeu com a ideia de poder dinástico ou divino. Só se aplica a Estados com Constituição escrita e rígida.",
      },
      {
        termo: "Teoria de legitimidade",
        faz: "A teoria do poder constituinte é, no fundo, uma teoria de legitimidade do poder, e o poder constituinte é essencialmente soberano. Pelo aspecto formal (instrumento para criar a Constituição), ele sempre existiu; pelo aspecto material (uma filosofia do poder), é ideia nova, ligada a ideologias.",
      },
      {
        termo: "Titular e formas de exercício",
        faz: "Na teoria original, o titular era a nação; hoje, o povo. O exercício pode ser democrático (por convenção, pelo povo) ou autocrático (por outorga, por usurpadores do poder). Nas duas formas, o titular continua sendo o povo; só muda o modo de exercício.",
        pista: "Uma corrente minoritária chama o texto outorgado de “Carta Constitucional”. Prevalece que ele também se chama Constituição.",
      },
      {
        termo: "Exercício democrático: direto e indireto",
        faz: "Direto: o povo participa por plebiscito, referendo ou proposta de dispositivos. Indireto (o mais comum): assembleia constituinte formada por representantes eleitos.",
        pista: "Assembleia soberana: elabora e promulga sem consulta ou ratificação popular. Assembleia exclusiva: formada por pessoas sem partido político, só para essa tarefa. A de 1988 foi soberana, mas NÃO exclusiva.",
      },
      {
        parte: "8. Poder constituinte originário",
        termo: "Poder originário",
        faz: "Cria a Constituição: inicial, ilimitado, autônomo, incondicionado, permanente e político.",
        pista: "O titular é o povo. Também chamado de poder de primeiro grau ou genuíno. Não é poder jurídico: não está previsto em norma jurídica.",
      },
      {
        termo: "Político e inicial",
        faz: "Político (extrajurídico): é poder de fato, anterior ao Direito; categoria pré-constitucional que dá fundamento de validade à nova ordem. Inicial: inaugura a ordem jurídica e rompe com a anterior, criando um novo Estado.",
        pista: "Para os positivistas (corrente dominante), é poder de fato. Para os jusnaturalistas, é poder jurídico, limitado pelo direito natural.",
      },
      {
        termo: "Incondicionado e permanente",
        faz: "Incondicionado (insubordinado): não segue forma nem procedimento prévio; por isso, norma originária não sofre controle de constitucionalidade. Permanente: não se esgota com a nova Constituição; fica em “estado de latência”, à espera de um novo momento constituinte.",
        pista: "O que se dissolve depois da promulgação é a Assembleia Constituinte, não o poder constituinte originário.",
      },
      {
        termo: "Ilimitado e autônomo",
        faz: "Ilimitado juridicamente: não se prende ao direito anterior; por isso, não se invoca direito adquirido contra norma constitucional originária. Autônomo: escolhe livremente o conteúdo da nova Constituição (muitos autores tratam como sinônimo de ilimitado).",
        pista: "Jusnaturalistas: a ilimitação é relativa, com limites do direito natural e limites heterônomos (normas internacionais de direitos humanos, como a Declaração Universal). No Brasil, prevalece a corrente positivista: ilimitado.",
      },
      {
        termo: "Limites de fato e vedação do retrocesso",
        faz: "Mesmo ilimitado, o originário deve respeitar os valores éticos, religiosos, culturais e sociais da comunidade: um texto que os hostilize não será aceito pelo povo nem reconhecido como poder constituinte. Destaca-se a vedação ao retrocesso em direitos fundamentais (efeito cliquet).",
        pista: "A vedação ao retrocesso se apoia na dignidade da pessoa humana, na segurança jurídica, na confiança e no objetivo de uma sociedade mais justa.",
      },
      {
        termo: "Classificações do originário",
        faz: "Quanto ao momento: histórico (fundacional, faz a primeira Constituição do Estado) ou pós-fundacional (revolucionário, faz uma nova Constituição, por revolução ou transição). Quanto à deliberação: concentrado (órgão específico, como a Assembleia Nacional Constituinte de 1988) ou difuso (constituições não escritas, costumeiras, em textos esparsos).",
        pista: "Quanto às dimensões: material (escolhe os valores a proteger; vem primeiro) e formal (dá juridicidade ao texto; vem depois).",
      },
      {
        parte: "9. Poder derivado reformador",
        termo: "Poder derivado",
        faz: "Reformador (emendas), decorrente (constituições estaduais) e revisor (art. 3º do ADCT, uma vez só).",
        pista: "Também chamado de poder de segundo grau, instituído ou constituído. Características: jurídico, secundário, derivado, limitado (subordinado) e condicionado. É permanente enquanto houver previsão no texto originário.",
      },
      {
        termo: "Características do derivado",
        faz: "Jurídico: previsto na Constituição. Derivado: nasce do originário. Limitado: não pode desrespeitar a CF, sob pena de inconstitucionalidade. Condicionado: segue a forma fixada na CF (para emendas, o art. 60).",
        pista: "Normas do derivado podem ser declaradas inconstitucionais. Exemplos: EC 123/2022 (ampliou benefícios sociais em ano eleitoral; o STF viu ofensa ao voto direto, secreto, universal e periódico) e trechos das ECs 113 e 114/2021.",
      },
      {
        termo: "Iniciativa da emenda (art. 60)",
        faz: "Só propõem: 1/3, no mínimo, dos membros da Câmara (171 deputados) ou do Senado (27 senadores); o Presidente da República (único que propõe sozinho); mais da metade das Assembleias Legislativas (14 ou mais), cada uma pela maioria relativa de seus membros.",
        pista: "Rol taxativo. NÃO há iniciativa popular de emenda à CF; a Constituição Estadual, porém, pode prever iniciativa popular para as suas emendas.",
      },
      {
        termo: "Votação e promulgação",
        faz: "Dois turnos em cada Casa (primeiro na iniciadora, depois na revisora), com 3/5 dos membros em ambos: no mínimo 308 deputados e 49 senadores. Promulgação pelas Mesas da Câmara e do Senado, com o número de ordem.",
      },
      {
        termo: "Limites circunstanciais e irrepetibilidade",
        faz: "A CF não pode ser emendada durante intervenção federal, estado de defesa ou estado de sítio. Matéria de proposta rejeitada ou prejudicada não volta em nova proposta na mesma sessão legislativa (irrepetibilidade absoluta).",
        pista: "Sessão legislativa é o ano de trabalho do Legislativo.",
      },
      {
        termo: "Cláusulas pétreas (art. 60, § 4º)",
        faz: "Não se delibera proposta tendente a abolir: forma federativa de Estado; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais.",
        pista: "Só o originário cria cláusula pétrea. O derivado pode mudar a redação, ampliar ou até reduzir, mas não pode criar nem abolir.",
      },
      {
        parte: "10. Decorrente, revisor, difuso e supranacional",
        termo: "Poder decorrente",
        faz: "Dado aos Estados para elaborar suas Constituições, respeitando a CF, em especial os princípios sensíveis (forma republicana, sistema representativo, direitos fundamentais e separação de Poderes). É a forma de exercício da autonomia federativa dos Estados.",
        pista: "ADCT, art. 11: cada Assembleia Legislativa faria a Constituição do Estado em 1 ano da CF; depois, a Câmara Municipal votaria a Lei Orgânica em 6 meses, em dois turnos.",
      },
      {
        termo: "Emendas estaduais, Municípios e DF",
        faz: "Emenda à Constituição Estadual: quórum de 3/5 dos deputados estaduais, pois ela deve ser tão rígida quanto a CF. Município NÃO tem poder constituinte: a Lei Orgânica municipal não é manifestação do decorrente.",
        pista: "DF: entende-se (sem unanimidade) que a Lei Orgânica do DF tem status de Constituição; logo, há poder constituinte no DF.",
      },
      {
        termo: "Poder revisor",
        faz: "Art. 3º do ADCT: revisão após 5 anos da promulgação, por maioria absoluta do Congresso, em sessão unicameral. Agiu uma só vez, em 1993, com 6 Emendas Constitucionais de Revisão; hoje a norma tem eficácia exaurida.",
        pista: "Sessão unicameral: os 594 parlamentares (513 deputados e 81 senadores) votam juntos, sem distinção. Sessão conjunta: mesmo lugar e momento, mas votos contados por Casa. Não se admite dupla revisão: emenda não pode criar nova revisão simplificada.",
      },
      {
        termo: "Poder difuso",
        faz: "Muda o sentido da norma sem mudar o texto. É a mutação constitucional.",
        pista: "Também chamada de interpretação constitucional evolutiva. Processo informal, gradual e difuso, feito pelo Judiciário, pela prática política e pela sociedade.",
      },
      {
        termo: "Exemplos de mutação",
        faz: "Depositário infiel: o art. 5º, LXVII, ainda prevê a prisão, mas a Súmula Vinculante 25 diz que é ilícita, por contrariar a Convenção Americana sobre Direitos Humanos (supralegal). A prisão é ilícita, não inconstitucional. União homoafetiva: o STF estendeu a ela a proteção da família do art. 226, § 3º (ADI 4277).",
      },
      {
        termo: "Poder supranacional",
        faz: "Ideia ligada à União Europeia: Estados abrem mão de parte da soberania em favor de um direito comunitário, superior aos direitos internos.",
        pista: "Não existe Constituição Europeia: há tratados entre os países, e cada um mantém a sua Constituição.",
      },
    ],
    cuidado:
      "Não troque os motivos: o poder originário é inicial porque inaugura a ordem, e ilimitado porque não se prende ao direito anterior. Outras pegadinhas: o titular é o povo mesmo quando a Constituição é outorgada; a Assembleia de 1988 foi soberana, mas não exclusiva; norma originária não sofre controle, emenda sofre; não há direito adquirido contra norma originária; o revisor agiu uma só vez (1993), por maioria absoluta em sessão unicameral; Município não tem poder decorrente; mutação muda o sentido, não o texto; tratado de direitos humanos pelo rito comum é supralegal, e só o aprovado em 2 turnos, por 3/5, nas duas Casas equivale a emenda; contida funciona como plena até sair a lei.",
  },
  questoes: [
    {
      topico: "Aplicabilidade das normas",
      subassunto: "Eficácia contida",
      dificuldade: 4,
      raciocinio:
        "Pergunte o que acontece antes da lei: se o direito já existe por inteiro, a lei só pode cortar.",
      enunciado:
        "A CF assegura o livre exercício de qualquer trabalho, atendidas as qualificações que a lei estabelecer. Antes da lei de uma profissão, qualquer pessoa pode exercê-la. Depois dela, só quem cumpre os requisitos. Esse dispositivo é norma de eficácia",
      alternativas: [
        "limitada, pois só produz efeitos depois da lei regulamentadora",
        "plena, pois a lei nunca pode reduzir aquilo que a própria CF já assegurou",
        "contida, pois nasce com efeitos completos, e a lei pode restringi-los",
        "exaurida, pois o seu comando já se cumpriu de uma vez",
        "limitada programática, por traçar uma meta para o Estado",
      ],
      correta: 2,
      explicacao:
        "A norma de eficácia contida é autoaplicável e produz todos os efeitos desde a promulgação, mas admite restrição. É o caso do art. 5º, XIII: sem lei, a profissão é livre. Com a lei, passa a depender das qualificações.",
      explicacaoErradas:
        "“Só produz efeitos depois da lei” descreve a limitada e nega a liberdade anterior à lei. “Nunca pode reduzir” descreve a plena. “Exaurida” serve a normas que já cumpriram sua função, como as do ADCT. “Meta para o Estado” é a norma programática.",
      pegadinha:
        "Na contida, a lei restringe. Na limitada, a lei completa.",
      conhecimento:
        "A restrição também pode vir de outra norma da CF, como no estado de sítio, ou de conceito aberto, como “iminente perigo público”.",
    },
    {
      topico: "Aplicabilidade das normas",
      subassunto: "Efeitos da norma limitada",
      dificuldade: 5,
      raciocinio:
        "Aplicabilidade reduzida não é ausência de eficácia jurídica.",
      enunciado:
        "Uma norma de eficácia limitada da CF ainda não foi regulamentada. Um deputado afirma que, enquanto a lei não vier, ela não produz efeito nenhum. A afirmação está errada, porque desde a promulgação essa norma",
      alternativas: [
        "revoga o que a contraria e serve de parâmetro no controle de leis",
        "produz todos os seus efeitos, e a futura lei só detalha a aplicação",
        "pode ser aplicada pelo juiz a qualquer caso, como se fosse norma plena",
        "obriga o Congresso a votar a lei no prazo geral de um ano da promulgação",
        "autoriza o Presidente a suprir a falta da lei por decreto autônomo",
      ],
      correta: 0,
      explicacao:
        "A norma limitada produz de imediato o efeito negativo, que revoga disposições contrárias e impede leis opostas, servindo de parâmetro de constitucionalidade. Produz também o efeito vinculativo: o legislador deve regulamentá-la, sob pena de omissão inconstitucional.",
      explicacaoErradas:
        "“Todos os seus efeitos” descreve a plena. “Como se fosse norma plena” apaga a dependência da lei. “Prazo geral de um ano” não existe na CF. “Decreto autônomo” só cabe nas hipóteses do art. 84, VI, e não supre a lei.",
      pegadinha:
        "Quem diz que a norma limitada não tem eficácia jurídica erra: ela tem eficácia mínima.",
      conhecimento:
        "A omissão pode ser atacada por mandado de injunção ou por ação direta de inconstitucionalidade por omissão.",
    },
    {
      topico: "Aplicabilidade das normas",
      subassunto: "Institutivas: impositivas e facultativas",
      dificuldade: 5,
      raciocinio:
        "“Disporá” é ordem. “Poderá” é faculdade.",
      enunciado:
        "Compare dois dispositivos: “a lei disporá sobre a criação e extinção de Ministérios” e “a lei estadual poderá criar a Justiça Militar estadual”. Na classificação clássica (plena, contida e limitada), as duas normas são de eficácia limitada",
      alternativas: [
        "programáticas, pois as duas traçam metas sociais para o Estado",
        "institutivas, e as duas impõem ao legislador o dever de editar a lei",
        "institutivas, sendo a primeira facultativa e a segunda impositiva",
        "programáticas, e as duas deixam a matéria à escolha do legislador",
        "institutivas, sendo a primeira impositiva e a segunda facultativa",
      ],
      correta: 4,
      explicacao:
        "As duas preveem a criação de órgãos, então são institutivas ou organizativas. A primeira impõe a lei (“disporá”), e a segunda só abre uma faculdade ao legislador estadual (“poderá”).",
      explicacaoErradas:
        "“Metas sociais” é a marca das programáticas, e aqui se criam órgãos. “Impõem ao legislador” ignora o “poderá” do segundo dispositivo. “Primeira facultativa e a segunda impositiva” inverte as duas. “À escolha do legislador” erra o grupo e ignora o “disporá”.",
      pegadinha:
        "As duas opções mais parecidas diferem só na ordem: leia a palavra que está ligada a cada dispositivo.",
      conhecimento:
        "O art. 125, § 3º, exige proposta do Tribunal de Justiça para a lei estadual que crie a Justiça Militar estadual.",
    },
    {
      topico: "Aplicabilidade das normas",
      subassunto: "Classificação em quatro graus",
      dificuldade: 5,
      raciocinio:
        "A palavra “absoluta” pertence às normas que nem a emenda pode abolir.",
      enunciado:
        "Na classificação em quatro graus, as normas que não podem ser suprimidas por emenda à Constituição, como as do art. 60, § 4º, têm eficácia",
      alternativas: [
        "plena, por dispensarem lei e terem aplicação imediata",
        "absoluta, e nem a emenda tem força para aboli-las",
        "relativa restringível, por admitirem o corte por lei",
        "relativa complementável, por dependerem de uma lei",
        "exaurida, pois se esgotaram com a promulgação da CF",
      ],
      correta: 1,
      explicacao:
        "A autora separa as normas de eficácia absoluta, que resistem até à emenda, das plenas, que têm aplicação imediata mas podem ser emendadas. As relativas são a restringível, equivalente à contida, e a complementável, equivalente à limitada.",
      explicacaoErradas:
        "“Plena” aplica-se de imediato, mas pode ser alterada por emenda. “Restringível” corresponde à contida. “Complementável” corresponde à limitada. “Exaurida” é categoria das normas transitórias, não da autora neste ponto.",
      pegadinha:
        "Plena e absoluta têm em comum a aplicação imediata. Só a absoluta resiste à emenda.",
      conhecimento:
        "“Tendente a abolir” proíbe atingir o núcleo da cláusula pétrea, não qualquer mudança de redação.",
    },
    {
      topico: "Hierarquia das normas",
      subassunto: "Tratados de direitos humanos",
      dificuldade: 5,
      raciocinio:
        "O rito de aprovação decide o lugar do tratado.",
      enunciado:
        "Dois tratados de direitos humanos vigoram no Brasil. O primeiro passou pelo rito comum antes de 2004. O segundo foi aprovado, em cada Casa do Congresso, em dois turnos, por três quintos dos votos. Segundo a CF e o STF, eles têm, nessa ordem, status",
      alternativas: [
        "de lei ordinária e de lei complementar",
        "supraconstitucional, nos dois casos, por protegerem a pessoa",
        "de lei ordinária e de norma supralegal, abaixo da emenda",
        "supralegal e de emenda constitucional",
        "supralegal, nos dois casos, pois nenhum tratado iguala a emenda",
      ],
      correta: 3,
      explicacao:
        "O art. 5º, § 3º, incluído pela EC 45/2004, dá equivalência de emenda ao tratado de direitos humanos aprovado por esse rito. Os demais tratados de direitos humanos ficam abaixo da CF e acima das leis, com status supralegal, segundo o STF.",
      explicacaoErradas:
        "“Lei ordinária” é o nível dos tratados comuns, sem relação com direitos humanos. “Lei complementar” não é o nível de nenhum tratado de direitos humanos. “Supraconstitucional” não é aceito pelo STF. “Nenhum tratado iguala a emenda” contraria o art. 5º, § 3º.",
      pegadinha:
        "O tratado não vira emenda por tratar de direitos humanos: precisa do rito do § 3º.",
      conhecimento:
        "Pelo status supralegal do Convenção Americana sobre Direitos Humanos, a lei que regulava a prisão do depositário infiel perdeu aplicação (SV 25).",
    },
    {
      topico: "Hierarquia das normas",
      subassunto: "Lei complementar e lei ordinária",
      dificuldade: 5,
      raciocinio:
        "Quórum diferente não cria hierarquia: o que separa as duas é a matéria.",
      enunciado:
        "Uma lei complementar tratou de assunto que a CF não reserva a esse tipo de lei. Anos depois, uma lei ordinária revogou esse trecho. Segundo o STF, a revogação é",
      alternativas: [
        "válida, pois o trecho tratava de matéria própria de lei ordinária",
        "inválida, pois a lei complementar está acima da ordinária na hierarquia",
        "inválida, pois só o quórum de maioria absoluta desfaz o que ele aprovou",
        "válida, mas apenas se o Presidente tiver sancionado a nova lei",
        "válida, pois a lei mais nova vence qualquer outra norma da pirâmide",
      ],
      correta: 0,
      explicacao:
        "Não há hierarquia entre lei complementar e lei ordinária: cada uma tem o seu campo. Se a lei complementar invade assunto não reservado, aquele trecho é materialmente ordinário e pode ser revogado por lei ordinária (RE 377.457).",
      explicacaoErradas:
        "“Está acima da ordinária” repete a ideia que o STF recusa. “Só o quórum de maioria absoluta” olha a forma e esquece a matéria. “Se o Presidente tiver sancionado” cria um requisito sem relação com o caso. “Vence qualquer outra norma” ignora a superioridade da CF.",
      pegadinha:
        "A pirâmide coloca as duas leis no mesmo degrau, mesmo com quóruns diferentes.",
      conhecimento:
        "Leis federais, estaduais e municipais também não têm hierarquia entre si: o conflito se resolve pela repartição de competências.",
    },
    {
      topico: "Poder constituinte",
      subassunto: "Características do poder originário",
      dificuldade: 5,
      raciocinio:
        "Cada característica tem o seu motivo. Decore o par, não só a palavra.",
      enunciado:
        "Uma afirmação sobre o poder constituinte originário só está certa se ligar cada característica ao seu motivo. Esse poder é",
      alternativas: [
        "inicial por não sofrer limites do direito anterior, e ilimitado por inaugurar a ordem jurídica",
        "incondicionado por ter de seguir as regras da Constituição que substitui",
        "inicial por inaugurar a ordem jurídica, e ilimitado por não se prender ao direito anterior",
        "autônomo por depender do Congresso, e permanente por agir só uma vez",
        "permanente por se esgotar quando a nova Constituição entra em vigor",
      ],
      correta: 2,
      explicacao:
        "É inicial porque inaugura a ordem jurídica. É ilimitado porque não se sujeita às regras do direito positivo anterior. Também é autônomo, incondicionado, permanente e político.",
      explicacaoErradas:
        "“Inicial por não sofrer limites” troca os dois motivos. “Ter de seguir as regras” nega o incondicionado, que não segue forma prefixada. “Depender do Congresso” descreve o poder derivado. “Se esgotar” contraria o permanente, que continua latente depois da nova CF.",
      pegadinha:
        "As palavras estão certas, mas os motivos estão trocados: é assim que a banca confunde.",
      conhecimento:
        "Para os jusnaturalistas, esse poder encontra limite no direito natural. Para os positivistas, é um poder de fato, ilimitado juridicamente.",
    },
    {
      topico: "Poder constituinte",
      subassunto: "Titular e exercício",
      dificuldade: 4,
      raciocinio:
        "Titular é uma coisa. Quem exerce é outra.",
      enunciado:
        "Um grupo toma o poder e impõe nova Constituição sem consulta popular. Sobre o poder constituinte, nesse caso,",
      alternativas: [
        "o titular passa a ser o grupo, e a forma é a convenção",
        "a Constituição não existe para o direito, por faltar o voto popular",
        "o titular é a nação, e a forma de exercício é a democrática",
        "o titular passa a ser o Estado, e a forma de exercício é a outorga",
        "o titular segue sendo o povo, e a forma de exercício é a outorga",
      ],
      correta: 4,
      explicacao:
        "A leitura moderna da teoria clássica do poder constituinte põe o povo como titular do poder constituinte. O exercício pode ser democrático, por convenção, ou autocrático, por outorga, quando usurpadores impõem o texto.",
      explicacaoErradas:
        "“O titular passa a ser o grupo” confunde titular com quem exerce, e “convenção” é a forma democrática. “Não existe para o direito” nega as Constituições outorgadas. “A nação” é a visão original da teoria, e o exercício aqui não foi democrático. “Passa a ser o Estado” acerta a forma, mas erra o titular, que segue sendo o povo.",
      pegadinha:
        "Constituição outorgada não muda o titular do poder.",
      conhecimento:
        "Convenção pode ser direta, com participação do povo, ou indireta, por assembleia eleita.",
    },
    {
      topico: "Poder constituinte",
      subassunto: "Decorrente e revisor",
      dificuldade: 5,
      raciocinio:
        "Só quem tem Constituição própria exerce o poder decorrente.",
      enunciado:
        "Um estado reforma a sua Constituição, o DF altera a Lei Orgânica, e um município aprova a própria Lei Orgânica. Para a doutrina majoritária, há poder constituinte decorrente",
      alternativas: [
        "nos três casos, pois todos são entes da Federação brasileira",
        "no estado e no DF, mas não no município",
        "só no estado, pois o DF tem apenas a sua lei distrital comum",
        "no estado e no município, mas não no DF",
        "apenas no município, por estar mais perto do povo que o elege",
      ],
      correta: 1,
      explicacao:
        "O poder decorrente é o dos estados, ao elaborar e reformar suas Constituições. A Lei Orgânica do DF é tratada como equivalente a Constituição. A autonomia municipal, para a doutrina majoritária, não é manifestação desse poder.",
      explicacaoErradas:
        "“Nos três casos” e “no estado e no município” incluem o município, que não tem esse poder. “Lei distrital comum” rebaixa a Lei Orgânica do DF. “Mais perto do povo” inverte a regra.",
      pegadinha:
        "Lei Orgânica existe no DF e no município, mas o peso dela não é o mesmo.",
      conhecimento:
        "A revisão do art. 3º do ADCT exigiu maioria absoluta em sessão unicameral, e não se admite criar uma segunda revisão por emenda.",
    },
    {
      topico: "Poder constituinte",
      subassunto: "Poder difuso e mutação",
      dificuldade: 5,
      raciocinio:
        "Texto igual e sentido novo: é mutação.",
      enunciado:
        "O art. 5º, LXVII, ainda menciona a prisão do depositário infiel, mas a SV 25 considera essa prisão ilícita. O texto ficou igual, e o sentido mudou. Esse fenômeno é chamado de",
      alternativas: [
        "reforma, por emenda aprovada em dois turnos no Congresso Nacional",
        "revisão, feita na sessão unicameral do art. 3º do ADCT",
        "poder decorrente, ligado à autonomia dos estados",
        "mutação constitucional, ligada ao poder constituinte difuso",
        "poder supranacional, que retira a soberania do Brasil",
      ],
      correta: 3,
      explicacao:
        "A mutação é um processo informal e gradual: a interpretação muda sem que o texto seja alterado. A doutrina a liga ao poder constituinte difuso. A prisão do depositário infiel é ilícita porque contraria tratado de direitos humanos de status supralegal.",
      explicacaoErradas:
        "“Reforma” exige emenda, e o texto não mudou. “Revisão” aconteceu uma vez e também altera o texto. “Autonomia dos estados” é o poder decorrente. “Supranacional” é a ideia de uma ordem acima dos Estados, como a da União Europeia.",
      pegadinha:
        "A prisão não virou inconstitucional: ela é ilícita, pois o texto da CF continua lá.",
      conhecimento:
        "Outro exemplo é o reconhecimento da união homoafetiva como entidade familiar na ADI 4.277.",
    },
  ],
};

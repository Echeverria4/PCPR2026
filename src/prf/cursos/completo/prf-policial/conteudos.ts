// Conteúdos de cada matéria (mínimo de 20 questões por conteúdo, 17/12/26).
// O mesmo assunto aparecia com dezenas de nomes; aqui cada conteúdo tem um nome só e a regra que o reconhece.
// Cada linha: "Nome do conteúdo @aulas = regra". "@" é opcional (final do id da aula). Vale a primeira regra que bater.
// A regra é testada em "tópico | assunto", sem acento e em minúsculas. "*" pega o que sobrou daquelas aulas.

const TRANSITO = `
Exame toxicológico = toxicolog
Tempo de direção e descanso = tempo de direcao|descanso|motorista profissional|525
Transporte de crianças @02,09 = crianca|cadeirinha|assento de elevacao
Capacete e motocicletas @02,09 = capacete|motociclet|ciclomotor|garupa|passageiro de moto
Sistema de livre passagem (free flow) = free flow|livre passagem
Fiscalização de velocidade = medidor|fiscalizacao de velocidade|radar|infracoes de velocidade|erro maximo
Velocidades máximas e mínimas @01 = velocidade
Classificação das vias @01 = classificacao das vias|via (de transito|arterial|coletora|local)|vias (urbanas|rurais)|rodovia|estrada
Disposições preliminares e vias terrestres @01 = *
Veículos de emergência e prioridade @02 = emergencia|prioridade|escolta|batedor|socorro|utilidade publica
Parada, estacionamento e desembarque @02,09 = parada|estacion|desembarque
Luzes e buzina @02 = luz|luzes|buzina|farol|lanterna|pisca
Preferência de passagem e cruzamentos @02 = preferencia|cruzamento
Conceitos do Anexo I @02,03 = conceito|definic
Normas gerais de circulação e ultrapassagem @02 = *
Contran: composição e competências @03,04,23 = contran
Jari e Cetran: recursos e competências @04 = jari|cetran
Competências da PRF no CTB @04 = prf|policia rodoviaria
Pedestres e ciclistas @04,09 = pedestre|cicl|cidadao|educacao
Órgãos do Sistema Nacional de Trânsito @03,04 = *
Sinalização vertical @05 = vertical|placa|regulamentacao|advertencia
Sinalização horizontal e semafórica @05 = horizontal|semafor|marca|linha|faixa
Ordem de prevalência, gestos e sons @05 = prevalencia|gesto|som|apito|agente
Implantação da sinalização e sinalização experimental @05 = *
Obras, eventos e engenharia de tráfego @06 = obra|evento|engenharia
Segurança e classificação dos veículos @06 = *
Escolares, motofrete e mototáxi @07 = escolar|moto-?frete|mototax|motofret|carga em moto
Registro e transferência de veículos @07,19,23 = registro|transferencia|baixa|crv|renave|zero|veiculo novo
Licenciamento anual @07,12,19 = licenc|calendario|crlv|tabela|fiscalizacao
Processo de habilitação e exames @07 = processo de habilitacao|exame|aprendiz|instrutor|aula|candidato|permissao
Habilitação: categorias e requisitos @07,23 = habilitac|categoria
Curso de reciclagem e advertência por escrito @08,18 = advertencia|reciclagem|preventivo
Cassação da habilitação @08,18 = cassac
Suspensão do direito de dirigir @08,18 = suspens|pontos|pontuacao
Processo de suspensão e novos exames @18 = *
Responsabilidade pelas infrações @08 = responsab|proprietario|condutor infrator|embarcador|transportador
Medidas administrativas @03,08 = medida|remocao|retencao|recolhimento|transbordo|deposito|leilao
Autuação e notificação @08,23 = autuac|notific|auto |abordagem|prova da infracao|comprovacao
Penalidade, pagamento e recursos de multa @08,03 = *
Álcool ao volante: fiscalização @09,11 = alcool|etilometro|recusa|embriag|bafometro|substancia
Álcool ao volante: fiscalização @11 = *
Infrações: natureza, pontuação e multas @09 = natureza|pontua|multa|agravad
Infrações de circulação e direção @09 = circulacao|direcao|ultrapass
Infrações de veículo, equipamentos e fiscalização @09 = equipamento|luz|fiscalizacao|placa|veiculo
Infrações de habilitação e de condutor @09 = *
Homicídio e lesão culposos no trânsito @10 = homicidio|lesao
Embriaguez ao volante (crime) @10 = embriag|alcool
Outros crimes de trânsito em espécie @10 = omissao de socorro|sem habilitacao|fraude|corrida|entrega|fuga|especie|velocidade|violar
Crimes de trânsito: disposições gerais e penas @10 = *
Equipamentos obrigatórios e proibidos @13,23 = equipamento|obrigatori|proibid|modificac|biciclet
Veículos sinistrados e danos @14 = *
Autorização Especial de Trânsito (AET) @15,24 = aet|\\bae\\b|autorizacao|horario|escolta
Transporte de veículos (CTV e CTVP) @15 = ctv|transporte de veiculo|cegonh
Peso bruto, eixos e tolerâncias @15,24 = pbt|peso|eixo|tandem|tolerancia|tara|lotac|capacidade|pneu|cmt|combustivel
Dimensões dos veículos @15,24 = *
Passageiros em veículo de carga @16 = passageiro|508
Iluminação e sinalização do veículo @17 = *
Vidros e películas @20 = *
Placas e identificação do veículo @21 = *
Carga a granel e amarração de carga @22 = *
Contran: composição e competências @23 = *`;

const PT = `
Hífen e maiúsculas @01 = hifen|maiuscul|compost
Acentuação gráfica @01 = acent|proparox|oxiton|paroxit|hiato|ditongo|monossilab|crase
Ortografia e emprego das letras @01 = *
Funções do “que”, do “se” e do “como” @02,03,04,07,08 = funcoes do|palavra .se|palavras especiais
Advérbio e interjeição @02 = adverb|interjei
Substantivo, adjetivo e artigo @02 = substantiv|adjetiv|artigo
Classes de palavras: visão geral @02 = *
Preposições @03 = preposic
Conjunções coordenativas @03 = coordenativ|adversativ|aditiv|conclusiv|alternativ|explicativ|adicao|oposicao|\\b(mas|porem|contudo|entretanto|todavia|logo|portanto|pois|e nao|nem)\\b
Conjunções subordinativas @03 = *
Colocação pronominal @04 = colocac|proclise|enclise|mesoclise
Pronomes relativos @04 = relativ|cujo|\\bonde\\b
Pronomes pessoais e de tratamento @04 = pessoa|tratamento|obliquo|reto|\\blhe|vocativo
Pronomes demonstrativos, indefinidos e possessivos @04 = *
Tempos do subjuntivo e modo imperativo @05 = subjuntivo|imperativ
Verbos irregulares e formas nominais @05 = irregular|nomina|traicoeir|gerundio|participio|infinitivo|deriva|conjuga
Tempos do indicativo @05 = *
Correlação verbal @06 = correlac
Vozes verbais @06 = voz|passiva
Período composto e orações @07,08 = periodo composto|orac|subordinad|coordena
Frase, oração e período @07,08 = *
Vírgula @09 = virgula(?! e)|adjunto|aposto|intercalad|deslocad
Dois-pontos, aspas, travessão e outros sinais @09 = dois-pontos|aspas|ponto e virgula|travess|parentes|reticenc|exclama|interroga
Vírgula @09 = *
Concordância nominal @10 = nominal|adjetivo|anexo|\\bmeio\\b|bastante|proibid
Concordância verbal @10 = *
Crase @11 = crase|acento grave|indicativo
Regência nominal @11 = nominal|preposicao
Regência verbal @11 = *
Coesão sequencial @12 = sequencial|conect|conjunc|operador
Reescrita de frases @12,13,16,06 = reescri|reescrit|substituic|parafras
Vozes verbais @06 = *
Coerência e textualidade @12 = coeren|textualidade|atributos|ambigu
Coesão referencial @12 = *
Formação de palavras @13 = formac|deriva|composic|justapos|aglutin|morfem|morfolog|hibrid|sigla|abreviat|vogal|radical|sufix|prefix|familia de
Homônimos e parônimos @13 = homon|paron|mal e mau
Ambiguidade, polissemia e sentido figurado @13 = ambigu|polissem|figurad|denota|conota|metafor|paronom|ironia|perifras|comparac
Sinônimos, antônimos e campo de sentido @13 = sinon|anton|hiper|hipon
Compreensão e interpretação de texto @13,14 = compreens|interpretac(?!ao e tipolog)|inferen
Significação contextual de palavras @13 = *
Redação oficial @14,15 = redacao oficial|padrao oficio|fecho|expedient|exposicao de motivos|correio|signatari|oficio|atributos d[ae] redacao|tratamento
Redação oficial @15 = *
Discurso direto, indireto e indireto livre @14 = discurso
Gêneros textuais @14 = genero|cronica|noticia|charge|artigo|conto|poema|editorial|carta|manual
Tipos textuais @14 = *
Inferência e intenção do autor @16 = inferen|posicao|tese|ponto de vista|intencao|ironia|humor|critica|conclus|autor|sentido|argument
Compreensão e interpretação de texto @16 = *`;

const ADM = `
Princípios expressos (LIMPE) @01 = expresso|limpe|legalid|impessoal|moralid|publicid|eficien|nepotis
Regime jurídico-administrativo @01 = regime|suprema|indisponib|interesse publico
Princípios implícitos @01 = *
Governo, Administração e fontes do Direito Administrativo @02 = *
Empresas estatais @03,a-04 = estata|empresa publica|economia mista|estatal|13\\.303
Agências reguladoras e executivas @03,06 = agencia|desempenho
Consórcios públicos e terceiro setor @03,14,a-04 = consorci|terceiro setor|paraestata|organizac(ao|oes) (social|da sociedade)|oscip|\\bos\\b|servico social
Órgãos públicos e desconcentração @a-03,b-06,b-14 = orgao|desconcentr
Autarquias e fundações @a-03,b-06,a-04 = autarqu|fundac
Administração direta, indireta e descentralização @a-03,a-04,b-06,b-14 = *
Poder de polícia @05,b-03 = policia
Abuso de poder e deveres do administrador @a-05,b-03 = abuso|excesso|desvio|dever|autotutela
Poderes hierárquico, disciplinar e regulamentar @a-05,b-03 = *
Extinção: anulação, revogação e convalidação @06,b-04,b-05 = extinc|revoga|anula|convalid|cassac|decaden|caduc|contraposic
Atributos do ato administrativo @06,b-04 = atribut|imperativ|autoexec|presunc|tipicid
Elementos e vícios do ato administrativo @06,b-04,b-05 = element|vicio|competenc|finalid|forma|motiv|objeto|requisit
Espécies e classificação dos atos @06,b-04,b-05 = *
Contratação direta: dispensa e inexigibilidade @07,08 = direta|dispens|inexig
Contratos administrativos @a-08,b-09,b-10 = contrat(?!acao direta)|execuc|alterac|garantia|extincao|sancao|sancoes|matriz|duracao
Licitação: princípios, objetivos e agentes @a-07,b-09 = principio|objetiv|agente|ambito|publicid|licitacoes publicas|sigil
Licitação: modalidades e critérios de julgamento @a-07,b-09,b-10 = modalid|criterio|pregao|julgamento|modos de disputa|desempate
Licitação: fases e procedimentos auxiliares @a-08,b-09,b-10,a-07 = *
Controle legislativo e Tribunal de Contas @a-09,b-12 = legislativ|tribunal de contas|tcu|cpi|parlament|externo
Controle judicial e remédios @a-09,b-12 = judicia|mandado|habeas|inafasta|acao popular|acao civil
Processo administrativo (Lei 9.784/1999) @a-09 = processo|9\\.784|impediment|suspeic|recurso|motivac|decaden|intimac|prazo|delegac|avocac
Controle administrativo @a-09,b-12 = *
Responsabilidade civil por omissão e custódia @a-10,b-11 = omiss|custod|preso|detent
Excludentes, prescrição e ação de regresso @a-10,b-11 = regress|prescri|exclu|culpa (exclus|concorr|da vit)|forca maior|caso fortuito|terceiro|prazo
Responsabilidade civil objetiva do Estado @a-10,b-11 = *
Concurso público e acesso aos cargos @a-11,b-07,a-12 = concurso|reserva|acesso|ingresso|nomeac|etapa|aptidao|validade
Cargos em comissão, funções e temporários @a-11,b-07 = comissao|temporari|confianca|cargo, emprego
Remuneração, teto, acumulação e estabilidade @a-11,b-07 = teto|remunera|subsidio|acumula|estabil|revisao|vincula|previd|aposent
Agentes públicos: conceito e classificação @a-11,b-07 = *
Provimento, posse e vacância (Lei 8.112) @a-12,b-08 = provimento|posse|vacanc|readapt|remocao|redistrib|substitui|estagio|reintegr|reconduc|revers|promoc|exercicio|preliminar
Licenças, afastamentos e férias (Lei 8.112) @a-13,b-08 = licenc|afasta|ferias|concess|tempo de servico|pos-gradu
Vencimento, indenizações e adicionais (Lei 8.112) @a-13,b-08 = *
Processo administrativo disciplinar e sindicância @a-14 = processo|sindic|rito|prescri|inquerit|pad|revisao|afastamento prevent
Seguridade social do servidor (Lei 8.112) @a-14 = seguridade|pensao|aposent(adoria (comp|por))|auxilio|licenca
Deveres, proibições e penalidades (Lei 8.112) @a-14 = *
Conflito de interesses e nepotismo @a-15,a-16 = conflito|nepot
Lei de Acesso à Informação e transparência @a-15,b-13 = *
Proteção de dados e governo digital @a-17,a-18 = *`;

const CON = `
Princípios fundamentais da República @01,08 = principios fundamentais|fundamentos|objetivos|relacoes internac
Aplicabilidade das normas constitucionais @01 = aplicab|eficacia
Poder constituinte @01,09 = poder (constit|orig|deriv|difus|decorr|reform)|constituinte
Hierarquia das normas e teoria da Constituição @01 = *
Teoria e gerações dos direitos fundamentais @02 = *
Inviolabilidade do domicílio @03 = casa|domicil
Sigilo, intimidade e informação @03 = sigilo|intimid|privacid|informac|comunicac|honra|imagem
Liberdades: expressão, crença, reunião e associação @03 = liberdade|crenca|reuni|associa|express|manifest|profiss|religi|locomoc
Propriedade, herança e propriedade intelectual @03 = propried|heranca|desapropr|requisic|autor
Igualdade, vida e legalidade @03 = *
Habeas corpus e mandado de segurança @04,03 = habeas corpus|mandado de seguranca
Habeas data, mandado de injunção e ação popular @04 = habeas data|injunc|acao popular|peticao|certid
Remédios constitucionais: visão geral @04 = remedio
Garantias do preso e da prisão @04 = preso|prisao|uso de algema|silencio
Garantias penais: crimes, penas e extradição @04 = penal na cf|direito penal|pena|extradic|racismo|hediond|tortura|inafianc|imprescrit|irretroat|juri
Garantias processuais constitucionais @04 = *
Direitos dos trabalhadores @05 = trabalhador|emprego|salari|jornada|trabalho|familia|resultados|avulso|art\\. 7
Associação sindical, greve e direitos coletivos @05 = sindic|greve|coletiv|representac|colegiad
Direitos sociais (art. 6º) @05 = *
Nacionalidade originária @06 = originaria|nato|nascid|solo|sangue|jus
Naturalização e perda da nacionalidade @06 = *
Inelegibilidades @07 = inelegib|reelei|reflexa|desincompat
Perda e suspensão dos direitos políticos @07 = perda|suspens|cassac
Soberania popular, elegibilidade e partidos @07 = *
Intervenção e Municípios @08 = intervenc|munic|territorio
Repartição de competências @08 = compet|bens|servico
Organização do Estado e Federação @08 = *
Reforma da Constituição (emendas) @09 = reforma|revisao|emenda|limite|quorum|reapresent|iniciativa
Reforma da Constituição (emendas) @09 = *
Responsabilidade do Presidente @10 = responsab|crime|impeach|imunidade
Poder Executivo: atribuições e sucessão @10 = *
Carreira e leis da PRF @11 = lei n|decreto n
Forças Armadas e regime militar @11 = forcas armadas|militar(?!es estad)|servico militar
Estado de defesa e estado de sítio @11 = estado de (defesa|sitio)|excecao|crise|defesa do estado
Segurança pública (art. 144) @11 = *
Seguridade social: saúde, previdência e assistência @12 = seguridade|saude|previd|assistenc
Ordem social: educação, meio ambiente e família @12 = *`;

const PENAL = `
Princípios e características do Direito Penal @01 = *
Conflito aparente e classificação das normas penais @02 = conflito|classificac|pessoas|consunc|especialid
Lei penal no espaço @02 = espaco|lugar|territorial
Lei penal no tempo e tempo do crime @02 = *
Concurso de pessoas @03 = concurso de pessoas|participac|coautor|autoria
Excludentes de ilicitude @03 = legitima|estado de necess|estrito|exercicio regular|ilicitude|excesso|ofendic|supraleg|consentimento
Dolo, culpa e crime preterdoloso @03 = dolo|culpa|preterdol|resultado agravador
Tentativa, desistência e crime impossível @03 = tentativ|desist|arrepend|impossivel|iter|consuma
Classificação e sujeitos do crime @03 = classific|sujeito|objeto|crimes? (de|omiss|quant|qualif|pluris|perman|forma)|contravenc|infracao
Nexo causal, conduta e tipicidade @03 = *
Erro de tipo, de proibição e acidental @04 = erro|descriminant|putativ
Imputabilidade e culpabilidade @04 = *
Extinção da punibilidade @05 = *
Homicídio e feminicídio @06 = homicid|feminicid|vicaricid
Suicídio, infanticídio e aborto @06 = suicid|infanticid|aborto|automutila
Lesão corporal @06 = lesao
Crimes de perigo, omissão de socorro, maus-tratos e rixa @06 = perigo|abandono|omissao|maus|rixa|condicionamento|contagio
Crimes contra a honra @06 = honra|calunia|difama|injuria|retrata|exclusao do crime|causas de aumento|verdade|judiciaria
Invasão de dispositivo e violação de segredo @06 = dispositivo|segredo|correspond|concession|programa
Crimes contra a liberdade individual @06 = liberdade|ameaca|constrang|sequestro|carcere|perseguic|stalk|domicilio|trafico de pessoas|escrav|psicolog|intimidac
Crimes contra a liberdade individual @06 = *
Furto @07 = furto
Roubo, latrocínio e extorsão @07 = roubo|latroc|extors
Estelionato, receptação e outros crimes patrimoniais @07 = *
Crimes contra a dignidade sexual @08 = sexua|estupro|lasciv|prostitu|menores|dignidade|pornog|intimidade
Crimes de perigo comum e contra a saúde pública @08 = *
Crimes contra a paz pública @09 = paz|associac|milicia|incitac|apologia
Crimes contra a fé pública @09 = *
Conceito de funcionário público @10 = conceito de func|funcionario publico$|^funcionario publico|equiparad
Peculato e emprego irregular de verbas @10 = peculat|verbas|bem publico|sistema
Concussão, excesso de exação e corrupção passiva @10 = concuss|exac|corrupc
Prevaricação, condescendência e advocacia administrativa @10 = prevaric|condescend|advocac
Outros crimes funcionais @10 = *
Crimes de particular contra a Administração @11 = *
Lei Anticorrupção e crimes contra a administração estrangeira @12 = anticorrup|internacional|estrangeir
Crimes contra a administração da Justiça e as finanças públicas @12 = *
Crimes em licitações e contratos @13 = *`;

const PROC = `
Acordo de não persecução penal e juizado @01 = persecuc|anpp|juizado|transac|composic|menor potencial|negocial
Ação penal privada @01 = privad|perdao|renuncia|queixa|ofendido|peremp
Princípios do processo penal @01 = principio|sistema|motivac
Ação penal pública e arquivamento @01 = acao|arquiv|represent|requisic|indispon|denuncia
Atos, prazos e decisões judiciais @01 = *
Busca e apreensão @02,03 = busca|apreens
Provas ilícitas @02 = ilicit|ilega|derivac
Interrogatório, confissão e acareação @02,03 = interrog|confiss|acarea|silencio|reconhec
Prova testemunhal @02,03 = testemun
Teoria geral da prova @02 = *
Cadeia de custódia @03 = custodia|vestigio
Exame de corpo de delito e perícias @03 = *
Prisão em flagrante @04 = flagrante
Prisão preventiva, temporária e domiciliar @04 = preventiva|temporaria|domiciliar(?! noturno)
Audiência de custódia e cumprimento da prisão @04 = custodia|mandado|prisao|imunidade
Identificação criminal e bancos de dados @04 = identificac|perfi|multibiom|genetic
Cautelares diversas, fiança e liberdade provisória @04 = cautelar|fianca|liberdade|proibic|recolhimento|suspensao de func|internac|protetiva|afastamento
Termo circunstanciado @04 = termo circ|9\\.099|consumo pessoal|acidente
Arquivamento, prazo e relatório do inquérito @04 = arquiv|prazo|relatorio|juiz das garant|controle
Inquérito policial: conceito e características @04 = caracter|sigilo|valor|finalid|natureza|conceito|inquisit|dispensab
Inquérito policial: instauração e diligências @04 = *`;

const DH = `
Teoria geral e características dos direitos humanos @01 = *
Direitos humanos na Constituição @02,06 = constitui|\\bcf\\b|republica|soberania|separac|caput|fundament|neoconst|federaliz|objetivos|relacoes
História e dimensões dos direitos humanos @02,06 = *
Tratados internacionais de direitos humanos @03 = *
Declaração Universal dos Direitos Humanos @04 = *
Comissão e Corte Interamericanas @05 = comissao|corte|sentenca
Convenção Americana sobre Direitos Humanos @05 = *
Direitos humanos e segurança pública @07 = *
Pactos internacionais @08 = *
Controle de convencionalidade @09 = *`;

const ESPECIAL = `
Crimes contra a fauna @01 = fauna|anim|pesca|caca
Crimes contra a flora, poluição e outros ambientais @01 = flora|polui|madeira|florest|minera|picha
Crimes ambientais: regras gerais e penas @01 = *
Uso pessoal e tratamento na Lei de Drogas @02 = uso pessoal|tratamento|consumo|usuario
Lei de Drogas: procedimento e perícia @02 = procedim|laudo|destru|exprop|inquerit|prazo|infiltr|apreens|bens
Tráfico de drogas e crimes ligados @02 = *
Abuso de autoridade @03,12 = abuso
Tortura @03 = *
Registro, posse e porte de arma @04,13 = porte|posse|registro|numerac|restrito|proibido
Outros crimes do Estatuto do Desarmamento @04,13 = omissao|disparo|comercio|trafico|aumento|desarmamento|fianca
Documentos de identificação pessoal @04 = *
Crimes do ECA na legislação especial @05 = *
Identificação criminal e perfil genético @06 = identific|genetic
Colaboração premiada @06,14 = colabora
Ação controlada e infiltração @06,14 = controlada|infiltr
Facções criminosas @06,14 = facc|milicia
Organização criminosa: conceito e crimes @06,14 = *
Crimes hediondos: vedações e execução da pena @07 = vedac|progress|fianca|regime|livramento|anistia|indulto|prisao|prazo|equipar
Crimes hediondos: rol legal @07 = *
Susp e Política Nacional de Segurança @08 = *
Plano Nacional, Sinesp e valorização profissional @09 = *
Competências e normas da PRF @10 = *
Juizados criminais: transação, suspensão e recursos @11 = transac|suspens|composic|recurs|represent|apela
Juizados criminais: competência e fase preliminar @11 = *`;

const ETICA = `
Ética, moral e valores @01 = moral(?!id)|valor|etica e cidad|juizo|conceito|ethos|fundament
Doutrinas éticas @01 = doutrin|utilit|convic|formal|axiolog|universal|metaet|filosof
Ética no serviço público e moralidade @01,06 = *
Vedações e deveres do servidor (Decreto 1.171) @02 = vedac|dever|atendim
Comissões de Ética (Decreto 1.171) @02 = comiss|censura
Regras deontológicas e alcance (Decreto 1.171) @02 = *
Sistema de Gestão da Ética (Decreto 6.029) @03 = *
Código de Conduta da Alta Administração @04 = *
Governança pública (Decreto 9.203) @05 = *`;

const GEO = `
Formação territorial e fronteiras @01 = *
Urbanização e rede urbana @02 = rede|hierarq|metropol|conurb|urbanizac|conceito|dinamic
Problemas urbanos e mobilidade @02 = *
Globalização e economia internacional @03 = globaliz|internacional|neolib|capital|divisao int|flexivel|organizacao do trab|reestrut
Industrialização e regiões do País @03,04 = industr|region|revoluc|arranjo|dispar|desconc
Globalização e economia internacional @03 = *
Agropecuária e transportes @04 = *
População, migrações e demografia @05 = *
Biomas e meio ambiente @06 = *`;

const ECA = `
Família natural, guarda, tutela e adoção @01,03 = famil|adoc|guarda|tutela|poder famil
Direitos fundamentais da criança e do adolescente @01 = *
Medidas socioeducativas @02 = socioeduc|internac
Ato infracional e sua apuração @02,03 = infracional|apurac
Prevenção, viagem e autorizações @02 = prevenc|viage|espetac
Medidas aos pais, Conselho Tutelar e atendimento @02 = *
Crimes e infrações administrativas do ECA @03 = crime|infrac|infiltr|ronda|irregular
Justiça da Infância e acesso à Justiça @03 = *`;

const CARREIRA = `
História, atribuições e identidade funcional da PRF @01 = histor|constit|atribuic|identi|compet|seguranca
Lei da carreira (Lei 9.654/1998) @01 = 9\\.654|carreira
Indenização de fronteira (Lei 12.855/2013) @01 = *
Progressão e promoção (Decreto 8.282/2014) @02 = 8\\.282|desempenho|desenvolv|promoc|compet|financ
Trabalho voluntário em folga (Lei 13.712/2018) @02 = *`;

const ESPANHOL = `
Compreensão de textos em espanhol @12,16,17,04 = leitura|text|interpret|ideia|genero|coes|coeren|traduc|vocab|poema|cronic|conto|romance|letra|public|referenc|conect|estilo|frase
Compreensão de textos em espanhol @12,16,17 = *
Ortografia, acentuação e pontuação @01,13 = *
Artigos, contrações e preposições @02,03,04 = *
Conectores: conjunções e advérbios @05,06 = *
Substantivos e adjetivos @07,08 = *
Pronomes e numerais @09,11 = *
Verbos e sintaxe @10,15 = *
Falsos cognatos e vocabulário @14 = *`;

const FISICA = `
Grandezas, unidades e vetores @01,09 = unidade|grandeza|vetor(?!ial)|internacional|conversao|dimension|decompos|analise
Velocidade média e movimento uniforme @01,02 = *
Movimento uniformemente variado @03 = *
Queda livre e lançamentos @04 = *
Movimento circular @05,06 = circular|centripet|transmiss|curva|period|linear|angular
Movimento circular @05 = *
Leis de Newton e atrito @06 = *
Trabalho, potência e rendimento @07 = trabalho|potencia(?!l)|rendiment
Energia cinética, potencial e conservação @07 = *
Impulso, quantidade de movimento e colisões @08 = *`;

const RLM = `
Equivalências e negação de proposições @01 = equival|negac
Proposições, conectivos e tabela-verdade @01 = proposic|tabela|sentenc|conectiv|valorac|argumentac
Conjuntos: pertinência, inclusão e partes @01 = pertin|inclusao(?!-excl)|partes|subconj|igualdade|representac|disjunt
Operações com conjuntos e problemas de Venn @01 = *
Conjuntos numéricos, MMC e MDC @02 = *
Potenciação, radiciação e expressões @03 = *
Unidades de medida e notação científica @04 = *
Frações @05 = frac(?!.*divis)
Escalas @05 = escala
Divisão proporcional @05 = divis
Trabalho conjunto e torneiras @05 = trabalho|torneira
Razão e proporção @05 = *
Regra de três composta @06 = composta
Regra de três simples e grandezas proporcionais @06 = *
Aumentos, descontos e variação percentual @07 = aument|descont|variac|fator|lucro|capitaliz|sucessiv
Porcentagem: cálculo direto @07 = *
Equação do 2º grau @08 = 2.? grau|discrimin|raiz|raizes
Sistemas lineares @08 = sistema
Equações e problemas do 1º grau @08 = *
Funções: domínio, imagem, composta e inversa @09 = *
Função do 1º grau @10 = *
Função do 2º grau @11 = *
Função e equação exponencial @12 = *
Logaritmos @13 = *
Progressão aritmética @14 = aritmet|\\bpa\\b
Progressão geométrica @14,17 = geometric
Trigonometria e triângulo retângulo @15 = trigon|pitagor|notave|retangulo (isos|30)|razoes|tangente|seno
Áreas, polígonos e círculo @15 = *
Geometria espacial @16 = *
Sequências e padrões @17 = *
Orientação espacial e vistas @18 = *
População, variáveis, tabelas e gráficos @19 = *
Média @20 = *
Mediana @21 = *
Moda @22 = *
Medidas de dispersão @23 = *
Permutações @24 = permut|fatorial|anagram
Princípio multiplicativo, arranjo e combinação @24 = *
Probabilidade condicional e eventos independentes @25 = condicional|independ|sem reposic|bayes|sucessiv
Probabilidade: conceito e união de eventos @25 = *`;

const INFO = `
Internet das Coisas (IoT) e transformação digital @01 = iot|internet das coisas|transformac
Redes: tipos, topologias e equipamentos @01,02 = classific|topolog|lan|equipament|meios|redes locais|abrang|sem fio|sentido|arquitetura de rede|redes de comput
Protocolos da Internet e portas @02 = protocol|porta|web|transferenc|e-mail|http|dns|dhcp|ftp|aplicacao
Modelos OSI e TCP/IP: camadas @01,02 = osi|camada|modelo|tcp
Internet: endereços, domínios e serviços @02 = *
Intranet, extranet e VPN @03 = *
Nuvem: modelos de serviço e de implantação @04 = modelo|iaas|paas|saas|public|privad|hibrid|implantac
Nuvem: conceito, características e armazenamento @04 = *
Busca na Internet e operadores @05 = *
Redes sociais, mensageiros e grupos @06,07,08 = *
Navegadores: privacidade e segurança @09 = privacid|seguranc|anonim|inprivate|cookie|cache|histor|senha
Navegadores: recursos e atalhos @09 = *
Correio eletrônico: protocolos e mensagens @10 = protocol|smtp|imap|pop|campo|cco|\\bcc\\b|acoes|acesso|webmail|correio
Outlook e Thunderbird @10 = *
Criptografia, assinatura e certificado digital @11 = cript|certific|assinat|ssl|tls|hash|chave
Pilares da segurança, autenticação e controle de acesso @11 = *
Golpes e ataques @12 = golpe|ataque|phishing|spoof|hacker|cracker|forca bruta|engenharia social|pharming|ddos|boato
Vírus, worms e outros malwares @12 = *
Backup @13,14 = backup|copia
Firewall e redes seguras @13 = firewall|rede
Antivírus e proteção do computador @13 = *
Arquivos, pastas e Explorador (Windows) @14 = arquiv|pasta|lixeira|bibliotec|explorador|nomencl|extens
Windows 10: recursos, atalhos e contas @14 = *
Windows 11 @15 = *
Big Data e análise de dados @17 = *
Inteligência artificial e aprendizado de máquina @18 = *`;

const REGRAS: Record<string, string> = {
  transito: TRANSITO, pt: PT, "adm-a": ADM, "adm-b": ADM, con: CON, penal: PENAL, proc: PROC, dh: DH, especial: ESPECIAL,
  etica: ETICA, geopolitica: GEO, eca: ECA, carreira: CARREIRA, espanhol: ESPANHOL, fisica: FISICA, rlm: RLM, info: INFO,
};

type Regra = { conteudo: string; aulas: string[]; tudo: boolean; regra: RegExp | null };

const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const lidas = new Map<string, Regra[]>();

function regrasDe(materia: string): Regra[] {
  let r = lidas.get(materia);
  if (!r) {
    r = (REGRAS[materia] ?? "").trim().split("\n").filter(Boolean).map((linha) => {
      const i = linha.indexOf(" = ");
      const [conteudo, aulas] = linha.slice(0, i).split(" @");
      const texto = linha.slice(i + 3);
      const tudo = texto === "*";
      return { conteudo, aulas: aulas ? aulas.split(",").map((a) => `-${a}`) : [], tudo, regra: tudo ? null : new RegExp(texto) };
    });
    lidas.set(materia, r);
  }
  return r;
}

/** Nome único do conteúdo, ou null quando nenhuma regra bate (fica o tópico original). */
export function conteudoDe(materia: string, aula: string, topico: string, assunto: string): string | null {
  const texto = semAcento(`${topico} | ${assunto}`);
  for (const r of regrasDe(materia)) {
    if (r.aulas.length > 0 && !r.aulas.some((a) => aula.endsWith(a))) continue;
    if (r.tudo || r.regra?.test(texto)) return r.conteudo;
  }
  return null;
}

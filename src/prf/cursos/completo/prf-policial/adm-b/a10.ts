import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-10",
  resumo: {
    ideia:
      "A licitação segue fases: preparatória, edital, propostas e lances, julgamento, habilitação, recursos e homologação. A regra é julgar antes de habilitar, e a forma eletrônica é a preferida. Nesta aula entram cada fase em detalhe (planejamento, edital, prazos, modos de disputa, garantia de proposta, julgamento, desempate, preferências, habilitação, recursos, adjudicação e homologação) e depois a contratação direta, por dispensa e inexigibilidade, a licitação dispensada na alienação de bens, o consórcio de empresas, a convocação para assinar o contrato e os crimes em licitações.",
    itens: [
      {
        parte: "1. Visão geral das fases",
        termo: "Ordem das fases (art. 17)",
        faz: "1) Preparatória; 2) divulgação do edital; 3) apresentação de propostas e lances; 4) julgamento; 5) habilitação; 6) recursos; 7) homologação. Vale para o rito comum, usado na concorrência e no pregão (art. 29); as outras modalidades têm peculiaridades, como o diálogo competitivo. A fase preparatória é interna: a licitação já corre dentro da Administração, mas ainda não é pública. A fase externa começa com a divulgação do edital.",
      },
      {
        termo: "Inversão como regra",
        faz: "O julgamento vem antes da habilitação. Só por ato motivado a habilitação vem antes. Comparado com a lei antiga, é a “inversão de fases” que já existia no pregão: primeiro se escolhe a melhor proposta, e só a documentação de quem venceu é examinada. A habilitação antes das propostas (“desinversão”) depende de previsão no edital e de ato motivado que explique os benefícios (art. 17, § 1º).",
        pista: "Outras mudanças: a licitação é, em regra, eletrônica (art. 17, § 2º); a presencial precisa de motivação, registro em ata e gravação em áudio e vídeo, e a gravação vai para os autos depois de encerrado o processo (§ 5º). Há fase recursal única (art. 165, § 1º, II), como já acontecia no pregão.",
      },
      {
        parte: "2. Fase preparatória",
        termo: "Fase preparatória: planejamento (art. 18)",
        faz: "É a fase do planejamento intenso. Deve se compatibilizar com o plano de contratações anual (se houver) e com as leis orçamentárias. Etapas: estudo técnico preliminar (ETP) → projetos básico e executivo, termo de referência ou anteprojeto → orçamento estimado → análise de riscos → edital → análise jurídica. Também se escolhem a modalidade, o critério de julgamento e o modo de disputa.",
      },
      {
        termo: "Estudo técnico preliminar (art. 6º, XX)",
        faz: "Primeira etapa do planejamento: mostra o interesse público envolvido e a melhor solução, e dá base ao anteprojeto, ao termo de referência ou ao projeto básico, se a contratação for viável. Começa pela descrição da necessidade (o problema a resolver); depois vêm os requisitos, a estimativa das quantidades e o levantamento de mercado, para achar as soluções existentes. Exemplo: um órgão precisa de transporte para fiscalizações; compara comprar carros e contratar motoristas, alugar carros com motoristas ou usar transporte por aplicativo, e escolhe a melhor solução para licitar.",
      },
      {
        termo: "Orçamento estimado e análise de riscos",
        faz: "Na fase preparatória a Administração faz o orçamento estimado (art. 18, IV) e decide se ele será sigiloso (art. 18, XI; art. 24); o sigilo depende de ato justificado. Também analisa os riscos que podem comprometer a licitação e a boa execução do contrato e indica medidas para reduzi-los (art. 18, X).",
      },
      {
        termo: "Conteúdo do edital (art. 25)",
        faz: "A lei não traz lista detalhada de conteúdo mínimo. Diz só que o edital traz o objeto e as regras sobre convocação, julgamento, habilitação, recursos e penalidades, fiscalização e gestão do contrato, entrega do objeto e condições de pagamento. Sempre que possível, usam-se minutas padronizadas de edital e de contrato, com cláusulas uniformes (§ 1º).",
        pista: "Todos os elementos do edital e os anexos (minuta do contrato, termo de referência, anteprojeto, projetos básico e executivo e outros) são divulgados no sítio eletrônico oficial na mesma data do edital, sem exigir registro ou identificação para acesso (§ 3º).",
      },
      {
        termo: "Análise jurídica (art. 53)",
        faz: "No fim da fase preparatória, o processo vai ao órgão de assessoramento jurídico, que faz o controle prévio de legalidade, antes da divulgação do edital. Se o jurídico pedir mudanças, a minuta volta ao setor de licitações para ajustes. A análise é importante porque, depois de publicado, o edital vincula a Administração.",
        pista: "Exceção: a análise jurídica pode ser dispensada nos casos definidos em ato da autoridade jurídica máxima competente, considerando o baixo valor, a baixa complexidade, a entrega imediata do bem ou o uso de minutas padronizadas (§ 5º). Quem segue o parecer jurídico pode ser defendido pela advocacia pública, sem custo (art. 10).",
      },
      {
        termo: "Edital no grande vulto",
        faz: "Contratação de grande vulto (acima de cerca de R$ 200 milhões, valor atualizado todo ano): o edital deve prever 1) a obrigação de o vencedor implantar programa de integridade em até 6 meses da assinatura do contrato (art. 25, § 4º); 2) em obras e serviços, a matriz de alocação de riscos entre contratante e contratado (art. 22, § 3º), que diz quais riscos são do poder público, quais da empresa e quais compartilhados (art. 103).",
        pista: "Fora do grande vulto, a matriz de riscos é facultativa, e o valor estimado da contratação pode considerar taxa de risco compatível com o objeto (art. 22).",
      },
      {
        termo: "Forma eletrônica e condução (art. 17, § 2º; art. 8º)",
        faz: "A licitação é preferencialmente eletrônica. A presencial é exceção: precisa de motivação, a sessão pública é registrada em ata e gravada em áudio e vídeo. Quem conduz, em regra, é o agente de contratação com a equipe de apoio: recebe propostas e documentos, analisa conforme o edital e define a ordem de classificação. Em bens e serviços especiais, pode ser substituído por comissão de contratação; no pregão, chama-se pregoeiro.",
        pista: "Municípios com até 20.000 habitantes têm 6 anos para adotar a forma eletrônica (art. 176, II).",
      },
      {
        parte: "3. Divulgação do edital, prazos e impugnação",
        termo: "Publicidade do edital (art. 54)",
        faz: "Encerrada a instrução técnica e jurídica, a autoridade manda divulgar o edital no PNCP (art. 53, § 3º); começa a fase externa. Com a derrubada do veto ao § 1º do art. 54, também é obrigatório publicar o extrato do edital no Diário Oficial do ente e em jornal diário de grande circulação. São, portanto, 3 formas obrigatórias: PNCP, Diário Oficial e jornal.",
        pista: "Facultativo (§ 2º): divulgar o inteiro teor no sítio oficial do ente federativo (no consórcio público, do ente de maior nível) e enviar diretamente aos interessados cadastrados. Depois da homologação, vão para o PNCP os documentos da fase preparatória que não integraram o edital, como o ETP e o orçamento sigiloso (§ 3º), e podem ir também para o sítio oficial do ente.",
      },
      {
        termo: "Prazos do edital",
        faz: "Bens por menor preço ou maior desconto: 8 dias úteis. Serviços e obras comuns: 10. Especiais: 25. Maior lance: 15. Técnica e preço: 35. Quadro completo do art. 55, contado da divulgação do edital até a apresentação das propostas: I) aquisição de bens: 8 dias úteis no menor preço ou maior desconto; 15 nos demais casos. II) serviços e obras: 10 dias úteis no menor preço ou maior desconto para serviços comuns e obras e serviços comuns de engenharia; 25 para serviços especiais e obras e serviços especiais de engenharia; 60 na contratação integrada; 35 na semi-integrada e nos demais casos. III) maior lance (alienação): 15. IV) técnica e preço ou melhor técnica ou conteúdo artístico: 35.",
        pista: "São prazos mínimos, em dias úteis (antes eram dias corridos); nada impede prazo maior. Servem para garantir igualdade: prazo curto favoreceria quem já sabia da licitação. Na área da saúde, as licitações do ministério da área, no âmbito do SUS, podem ter prazos reduzidos até a metade, por decisão fundamentada (§ 2º). Mudança no edital exige divulgação pela mesma forma do texto original e nova contagem dos prazos, salvo se a alteração não afetar a formulação das propostas (§ 1º).",
      },
      {
        termo: "Impugnação",
        faz: "Qualquer pessoa, até 3 dias úteis antes da abertura. A resposta sai em até 3 dias úteis. É o controle social do edital: qualquer pessoa (a lei antiga dizia “qualquer cidadão”) pode impugnar por irregularidade ou pedir esclarecimento. A resposta é limitada ao último dia útil antes da abertura do certame (art. 164).",
        pista: "Além do controle social, os órgãos de controle também fiscalizam licitações e contratos.",
      },
      {
        parte: "4. Propostas, lances e garantia de proposta",
        termo: "Modos de disputa",
        faz: "Aberto, fechado ou combinados. Fechado isolado é vedado em menor preço e maior desconto; aberto é vedado em técnica e preço. O edital define o modo (art. 56). Aberto: lances públicos e sucessivos, crescentes ou decrescentes; um licitante vê o lance do outro, como no pregão. Fechado: as propostas ficam em sigilo até a data marcada para a divulgação. Combinado: dois momentos, um aberto e outro fechado.",
        pista: "Por que o fechado isolado é proibido no menor preço e no maior desconto (§ 1º)? Porque ali a disputa depende de cada um ver os lances dos outros; sem lances públicos, a competição cairia. O aberto é proibido na técnica e preço (§ 2º).",
      },
      {
        termo: "Lances intermediários, reinício e intervalo mínimo",
        faz: "Lance intermediário: melhor que o lance anterior do próprio licitante, mas pior que o melhor lance da disputa; serve para melhorar a colocação e dificulta combinações entre licitantes. São intermediários os lances (art. 56, § 3º): I) iguais ou inferiores ao maior já ofertado, no critério maior lance; II) iguais ou superiores ao menor já ofertado, nos demais critérios. Reinício: na disputa aberta, definida a melhor proposta, se a diferença para a segunda colocada for de pelo menos 5%, a Administração pode reiniciar a disputa, nos termos do edital, para definir as demais colocações (§ 4º).",
        pista: "O edital pode fixar intervalo mínimo de diferença de valores entre os lances (art. 57), para estimular a redução de preços e evitar o uso de “robôs”.",
      },
      {
        termo: "Garantia de proposta (art. 58)",
        faz: "Faculdade da Administração, prevista no edital: comprovação do recolhimento de garantia junto com a proposta, como requisito de pré-habilitação. Se exigida, vale para todos os licitantes e não passa de 1% do valor estimado da contratação. Formas: caução em dinheiro ou em títulos da dívida pública; seguro-garantia; fiança bancária de banco autorizado pelo Banco Central.",
        pista: "É devolvida em até 10 dias úteis da assinatura do contrato ou da declaração de licitação fracassada. É executada integralmente se o vencedor se recusar a assinar o contrato ou não apresentar os documentos para contratar (art. 58, § 3º; art. 90, § 5º). Não confundir com a garantia de execução do contrato (art. 96), exigida só de quem é convocado para assinar.",
      },
      {
        termo: "Planilha de custos e formação de preços",
        faz: "Instrumento de precificação: detalha a proposta (quantidade de funcionários, salários e encargos, custos de produtos e insumos). É a partir dela que, mais tarde, a Administração calcula o reajuste ou a repactuação a favor do contratado.",
      },
      {
        parte: "5. Julgamento e desclassificação",
        termo: "Julgamento das propostas",
        faz: "Aplica-se o critério de julgamento do edital (menor preço, maior lance, melhor técnica etc.) para achar a melhor proposta, com força total do julgamento objetivo. Aqui não se avaliam as qualidades da empresa, só a proposta. Duas subfases: 1) classificação, em ordem (1º, 2º, 3º lugar); 2) conferência da conformidade da primeira colocada com o edital (especificações técnicas, preço compatível com o mercado). A proposta desconforme é desclassificada. Exemplo: o edital pede monitor de 30 polegadas e a melhor proposta oferece de 25: é desclassificada.",
        pista: "A conferência da conformidade pode ser feita só na proposta mais bem classificada (art. 59, § 2º).",
      },
      {
        termo: "Desclassificação",
        faz: "Vícios insanáveis, desacordo com o edital, preço inexequível ou acima do orçamento estimado. Lista do art. 59: I) vícios insanáveis; II) não obedecer às especificações técnicas do edital; III) preços inexequíveis ou que continuem acima do orçamento estimado; IV) não demonstrar a exequibilidade, quando a Administração exigir; V) desconformidade com exigências do edital, desde que insanável.",
        pista: "Na fase de julgamento, se o edital previr, pode haver análise e avaliação da conformidade das propostas, inclusive com amostras, prova de conceito e outros testes, para conferir a aderência às especificações do termo de referência ou do projeto básico (art. 17, § 3º).",
      },
      {
        termo: "Obras de engenharia",
        faz: "Abaixo de 75% do orçado: inexequível. Abaixo de 85%: garantia adicional igual à diferença. Ou seja, em obras e serviços de engenharia: proposta abaixo de 75% do valor orçado pela Administração é inexequível (art. 59, § 4º); entre 75% e 85%, é aceita, mas o vencedor presta garantia adicional igual à diferença entre o orçado e a proposta, além das demais garantias (art. 59, § 5º).",
        pista: "Para compras e demais serviços, a lei não fixa critério objetivo de inexequibilidade. Em obras e serviços de engenharia, a análise de exequibilidade e de sobrepreço considera o preço global, os quantitativos e os preços unitários relevantes (art. 59, § 3º).",
      },
      {
        parte: "6. Empate, preferências e negociação",
        termo: "Desempate",
        faz: "Disputa final, desempenho contratual prévio, equidade entre homens e mulheres e programa de integridade. O sorteio saiu da lei. Ordem do art. 60: I) disputa final, em que os empatados apresentam nova proposta logo após a classificação (o principal critério); II) avaliação do desempenho contratual prévio, de preferência pelos registros cadastrais; III) ações de equidade entre homens e mulheres no ambiente de trabalho; IV) programa de integridade. Os 4 primeiros são critérios de desempate; depois vêm os critérios de preferência.",
        pista: "Se persistir o empate, preferência sucessiva (art. 60, § 1º) para bens e serviços de: 1) empresas estabelecidas no estado ou DF do órgão licitante estadual ou distrital, ou, se o órgão for municipal, no estado onde fica o município; 2) empresas brasileiras; 3) empresas que investem em pesquisa e desenvolvimento de tecnologia no País; 4) empresas que comprovem a prática de mitigação de mudança do clima (Lei 12.187/2009). Essas regras não afastam a preferência da LC 123 (§ 2º).",
      },
      {
        termo: "Margem de preferência na fase de julgamento (arts. 26 e 27)",
        faz: "É exceção legal à igualdade, para estimular setores da economia e o desenvolvimento nacional sustentável: o Estado aceita pagar um pouco mais caro. Cabe para: I) bens manufaturados e serviços nacionais que atendam a normas técnicas brasileiras; II) bens reciclados, recicláveis ou biodegradáveis, conforme regulamento. Limite: em regra até 10% (art. 26, § 1º, II); até 20% para bens e serviços com desenvolvimento e inovação tecnológica no País (§ 2º). Pode ser estendida ao Mercosul, com reciprocidade.",
        pista: "Não se aplica se a capacidade de produção ou de prestação no País for inferior à demanda (§ 5º). Em tecnologia da informação e comunicação, o Executivo federal pode restringir a licitação a bens e serviços com tecnologia desenvolvida no País, feitos pelo processo produtivo básico da Lei da Informática (§ 7º). Todo ano, o sítio oficial divulga as empresas favorecidas e o volume de recursos de cada uma (art. 27). Mudanças: a preferência por quem cumpria a reserva de cargos para pessoa com deficiência e reabilitado virou requisito de habilitação (art. 63, IV); o teto, que era 25%, passou a 20%.",
      },
      {
        termo: "ME e EPP",
        faz: "Empate ficto até 10% acima da melhor oferta, ou 5% no pregão. A pequena empresa pode cobrir a proposta vencedora. Vem da LC 123/2006 (art. 44) e continua valendo com a Lei 14.133 (art. 60, § 2º); concretiza o tratamento favorecido às empresas de pequeno porte (CF, art. 170, IX). Se a proposta da micro ou pequena empresa for igual ou até 10% maior que a melhor (até 5% no pregão), considera-se empate, e ela pode oferecer novo preço, menor que o da melhor proposta.",
        pista: "A vantagem não encarece a contratação: a ME ou EPP só fica com o objeto se oferecer preço menor que o da melhor classificada. Se a mais bem colocada não exercer a preferência, chamam-se as demais empatadas, na ordem. Se a melhor proposta já for de ME ou EPP, não há preferência a exercer.",
      },
      {
        termo: "Negociação",
        faz: "Com o primeiro colocado e, se ele for desclassificado por ficar acima do preço máximo, com os demais, na ordem. Acontece ao fim do julgamento, definido o resultado: o agente de contratação ou a comissão busca condições mais vantajosas (art. 61).",
      },
      {
        parte: "7. Habilitação",
        termo: "Habilitação: finalidade (art. 62)",
        faz: "Conjunto de informações e documentos necessários e suficientes para demonstrar a capacidade do licitante de realizar o objeto. Em regra, vem depois do julgamento e examina só a documentação de quem ficou em 1º lugar. Exemplos: exigir qualificação técnica impede que uma padaria vença licitação de computadores; exigir regularidade fiscal evita contratar empresa com dívidas com o poder público. A Administração não pode exigir documento que não esteja previsto na Lei 14.133.",
        pista: "Divide-se em: jurídica; técnica; fiscal, social e trabalhista; econômico-financeira.",
      },
      {
        termo: "Regras de celeridade da habilitação (art. 63)",
        faz: "1) Pode ser exigida de todos os licitantes uma simples declaração de que cumprem os requisitos de habilitação; quem declara responde pela veracidade. 2) Os documentos de habilitação, em regra, são exigidos só do licitante vencedor. 3) Se o edital puser a habilitação antes do julgamento (desinversão), os documentos são exigidos de todos. 4) A regularidade fiscal só é exigida depois do julgamento e só do mais bem classificado (III). 5) Exige-se declaração de que cumpre a reserva de cargos para pessoa com deficiência e reabilitado da Previdência Social (IV); na lei antiga isso era critério de preferência.",
      },
      {
        termo: "Habilitação jurídica (art. 66)",
        faz: "Confirma que o licitante pode exercer direitos e assumir obrigações. Limita-se a comprovar a existência jurídica da pessoa (exemplos: documento de identidade, ato constitutivo, estatuto ou contrato social, registro comercial) e, quando cabível, a autorização para exercer a atividade a ser contratada.",
      },
      {
        termo: "Habilitação fiscal, social e trabalhista (art. 68)",
        faz: "Verifica a inscrição regular nos cadastros dos fiscos (federal, estadual e municipal), a regularidade fiscal, a inexistência de dívidas na Justiça do Trabalho (certidão negativa) e o cumprimento das idades mínimas para o trabalho (CF, art. 7º, XXXIII). Como a regularidade fiscal é exigida só depois do julgamento, o licitante tem tempo de regularizar os tributos: ela passa a ser condição para assinar o contrato.",
      },
      {
        termo: "Qualificação técnica (art. 67)",
        faz: "Verifica se o licitante é daquele ramo e já fez algo parecido, para reduzir o risco de contratar quem não sabe executar. Novidade: divide-se em técnico-profissional (a empresa tem profissionais qualificados no quadro, I) e técnico-operacional (a própria empresa já executou objeto semelhante, II). Pode ser exigido registro na entidade profissional competente (exemplo: conselho de engenharia). São comuns os atestados de capacidade técnica, em que uma pessoa jurídica, pública ou privada, declara que a empresa já fez atividade compatível; eles se limitam às parcelas de maior relevância ou valor significativo do objeto.",
      },
      {
        termo: "Qualificação econômico-financeira (art. 69)",
        faz: "Avalia a saúde financeira da empresa (endividamento, índices contábeis), para saber se terá fôlego para cumprir o contrato. Podem ser exigidos balanço patrimonial e demonstrações contábeis dos últimos 2 exercícios (I) e certidão negativa de falência. Empresa com menos de 2 anos: só o último exercício (§ 6º). Nas compras para entrega futura e em obras e serviços, o edital pode exigir capital mínimo ou patrimônio líquido mínimo de até 10% do valor estimado da contratação (§ 4º).",
        pista: "Proibido exigir valores mínimos de faturamento anterior e índices de rentabilidade ou lucratividade (§ 2º). Proibido exigir índices e valores que não são usuais para avaliar a situação econômico-financeira (§ 5º). Na lei antiga, só se exigia o balanço do último exercício.",
      },
      {
        termo: "Documentos de habilitação: forma e dispensa (art. 70)",
        faz: "Podem ser apresentados em original, por cópia ou por qualquer outro meio admitido em lei (I). Podem ser substituídos por registro cadastral, se o edital previr e o registro tiver sido feito na forma da lei (II). Podem ser dispensados, total ou parcialmente (III): nas contratações para entrega imediata; nas contratações de valor inferior a 1/4 do limite de dispensa para compras em geral; e nas contratações de produto para pesquisa e desenvolvimento até R$ 300 mil (valor atualizado todo ano).",
      },
      {
        parte: "8. Recursos",
        termo: "Recursos",
        faz: "Intenção imediata, razões em 3 dias úteis e apreciação em fase única. Cabe recurso, entre outros atos, do julgamento das propostas e da habilitação ou inabilitação (art. 165, I). Intenção imediata: logo depois da divulgação do ato; quem não se manifesta na hora perde o direito de recorrer (preclusão; § 1º, I). Na hora, basta manifestar a intenção; as razões de fato e de direito vêm em 3 dias úteis, contados da intimação ou da lavratura da ata de habilitação ou inabilitação ou, com a inversão de fases, da ata de julgamento.",
        pista: "Contrarrazões: em igual prazo de 3 dias úteis, contados da intimação pessoal ou da divulgação do recurso (§ 4º). Fase recursal única: todos os recursos (do julgamento e da habilitação) são analisados juntos, mesmo se houver desinversão de fases; na lei antiga eram duas fases recursais.",
      },
      {
        termo: "Trâmite e efeito do recurso (art. 165, §§ 2º e 3º)",
        faz: "O recurso é dirigido a quem proferiu a decisão. Se essa autoridade não reconsiderar em 3 dias úteis, encaminha o recurso, com a motivação, à autoridade superior, que decide em até 10 dias úteis do recebimento dos autos. O acolhimento do recurso invalida só o ato que não pode ser aproveitado, e não todo o processo.",
      },
      {
        termo: "Recursos: quadro completo (arts. 165 a 168)",
        faz: "Recurso, em 3 dias úteis (art. 165, I), contra: a) ato que defere ou indefere pedido de pré-qualificação ou de inscrição em registro cadastral, sua alteração ou cancelamento; b) julgamento das propostas; c) ato de habilitação ou inabilitação; d) anulação ou revogação da licitação; e) extinção do contrato por ato unilateral e escrito da Administração. Pedido de reconsideração, em 3 dias úteis (art. 165, II), contra ato do qual não cabe recurso hierárquico.",
        pista: "Sanções: contra advertência, multa e impedimento de licitar e contratar cabe recurso em 15 dias úteis (art. 166); contra a declaração de inidoneidade cabe pedido de reconsideração em 15 dias úteis (art. 167). Novidade: o recurso e o pedido de reconsideração têm efeito suspensivo até a decisão final (art. 168).",
      },
      {
        parte: "9. Adjudicação e homologação",
        termo: "Encerramento",
        faz: "A autoridade superior devolve para sanear, revoga, anula, ou adjudica e homologa. Encerrados o julgamento e a habilitação e esgotados os recursos, o processo vai à autoridade superior, que pode (art. 71): I) devolver os autos para sanear irregularidades (vício sanável); II) revogar a licitação por conveniência e oportunidade; III) anular, de ofício ou por provocação de terceiros, se houver ilegalidade insanável; IV) adjudicar o objeto e homologar a licitação.",
        pista: "Revogar exige fato superveniente comprovado e ouvir antes os interessados. Revogação = conveniência e oportunidade; anulação = ilegalidade. Na anulação e na revogação, os interessados se manifestam antes (§ 3º); o motivo da revogação tem de ser fato superveniente devidamente comprovado (§ 2º).",
      },
      {
        termo: "Adjudicação e homologação: quem faz",
        faz: "Habilitado o vencedor, o contrato ainda não é assinado. Adjudicação: ato que atribui ao vencedor o objeto da licitação. Homologação: controle de legalidade de todo o procedimento antes de concluí-lo. As duas são feitas pela autoridade superior (art. 71, IV), e não pelo agente de contratação, por segregação de funções: quem conduziu não é quem confere.",
      },
      {
        parte: "10. Contratação direta: visão geral",
        termo: "Contratação direta: exceção ao dever de licitar",
        faz: "A regra é licitar, mas a Constituição ressalva os casos previstos na legislação (CF, art. 37, XXI). Contratação direta é contratar sem licitação prévia, por inexigibilidade ou por dispensa. Inexigibilidade: a competição é inviável, por características do mercado ou do objeto (exemplo: monopólio, um só fornecedor); como decorre da realidade, e não da lei, o rol do art. 74 é exemplificativo. Dispensa: a competição seria viável, mas o legislador decidiu dispensar a licitação, por celeridade, porque o custo não compensa ou para fomentar setores; por isso o rol é taxativo e não se cria dispensa sem lei.",
        pista: "Dispensável (art. 75): o administrador pode licitar ou não (discricionário). Dispensada (art. 76): a lei manda não licitar (vinculado). Pegadinha clássica: “é dispensável a licitação quando houver inviabilidade de competição” está ERRADO; inviabilidade de competição é inexigibilidade. O resultado das duas é o mesmo: contrato sem licitação prévia.",
      },
      {
        termo: "Processo de contratação direta (art. 72)",
        faz: "Exigido em todas as contratações diretas, sem exceção. Deve ter: I) documento de formalização de demanda e, se for o caso, ETP, análise de riscos, termo de referência, projeto básico ou projeto executivo; II) estimativa de despesa; III) parecer jurídico e pareceres técnicos, se for o caso, que demonstrem o atendimento dos requisitos; IV) demonstração de que os recursos orçamentários são compatíveis com o compromisso; V) comprovação de que o contratado cumpre os requisitos de habilitação e qualificação mínima necessários; VI) razão da escolha do contratado; VII) justificativa do preço; VIII) autorização da autoridade competente.",
        pista: "O ato que autoriza a contratação direta, ou o extrato do contrato, é divulgado e mantido à disposição do público no sítio eletrônico oficial (parágrafo único). Esses elementos são a motivação exigida pela Lei 9.784/1999 (art. 50, IV) para os atos que dispensam ou declaram a inexigibilidade. A lei antiga exigia ratificação da contratação direta; isso deixou de existir.",
      },
      {
        termo: "Contratação direta indevida (art. 73)",
        faz: "Se a contratação direta indevida ocorrer com dolo, fraude ou erro grosseiro, o contratado e o agente público responsável respondem solidariamente pelo dano ao erário, sem prejuízo de outras sanções. Na lei antiga, bastava o superfaturamento.",
        pista: "Admitir, possibilitar ou dar causa à contratação direta fora das hipóteses legais é crime: reclusão de 4 a 8 anos e multa (Código Penal, art. 337-E).",
      },
      {
        parte: "11. Inexigibilidade (art. 74)",
        termo: "Inexigibilidade: conceito e hipóteses",
        faz: "É inexigível a licitação quando inviável a competição: só um objeto ou uma pessoa atende à necessidade, e a licitação é inviável (exemplo: sistema de computador vendido por uma única empresa, sem similar). Rol EXEMPLIFICATIVO, “em especial” nos casos de: I) fornecedor exclusivo; II) profissional do setor artístico consagrado; III) serviços técnicos especializados de natureza predominantemente intelectual com notória especialização; IV) objetos que devam ou possam ser contratados por credenciamento; V) aquisição ou locação de imóvel cujas instalações e localização tornem necessária sua escolha.",
        pista: "Se o caso não estiver nos incisos, mas houver inviabilidade de competição, a inexigibilidade vale do mesmo jeito. Novidades em relação à lei antiga: imóvel (que era dispensa) e credenciamento.",
      },
      {
        termo: "Fornecedor exclusivo (art. 74, I)",
        faz: "Materiais, equipamentos, gêneros ou serviços que só um produtor, empresa ou representante comercial exclusivo pode fornecer. A exclusividade é comprovada por atestado de exclusividade, contrato de exclusividade, declaração do fabricante ou documento equivalente (§ 1º).",
        pista: "É proibida a preferência por marca (§ 1º, parte final): restringir o objeto a uma marca criaria artificialmente a inviabilidade de competição.",
      },
      {
        termo: "Artista consagrado (art. 74, II)",
        faz: "Profissional de qualquer setor artístico, contratado diretamente ou por empresário exclusivo, desde que consagrado pela crítica especializada OU pela opinião pública. A contratação é personalíssima e não dá para comparar por critérios objetivos. Empresário exclusivo (§ 2º): tem documento que comprova representação exclusiva permanente e contínua, no País ou em um estado específico; não vale representação restrita a evento ou local específico.",
        pista: "Exemplo: uma cantora famosa pode ser contratada por meio do empresário que a representa com exclusividade em todo o País ou em um estado; não pode por meio de alguém com exclusividade só para uma data ou para um festival. A Administração divulga no PNCP os custos do cachê do artista, dos músicos ou da banda, do transporte, da hospedagem, da infraestrutura, da logística e as demais despesas do evento (art. 94, § 2º).",
      },
      {
        termo: "Serviços técnicos especializados (art. 74, III)",
        faz: "Requisitos somados: natureza predominantemente intelectual + notória especialização + serviço da lista do inciso: a) estudos técnicos, planejamentos e projetos básicos ou executivos; b) pareceres, perícias e avaliações em geral; c) assessorias ou consultorias técnicas e auditorias financeiras ou tributárias; d) fiscalização, supervisão ou gerenciamento de obras ou serviços; e) patrocínio ou defesa de causas judiciais ou administrativas; f) treinamento e aperfeiçoamento de pessoal; g) restauração de obras de arte e bens de valor histórico; h) controles de qualidade, análises, testes, ensaios, instrumentação e monitoramento de parâmetros de obras e do meio ambiente e demais serviços de engenharia desse tipo (alínea nova).",
        pista: "Proibida a inexigibilidade para publicidade e divulgação. Proibida a subcontratação e a atuação de profissionais diferentes dos que justificaram a inexigibilidade (§ 4º). A lei antiga falava em “natureza singular”; a nova fala em natureza predominantemente intelectual.",
      },
      {
        termo: "Notória especialização e serviços de advogados e contadores",
        faz: "Notória especialização (art. 74, § 3º; art. 6º, XIX): o conceito do profissional ou da empresa na sua especialidade, vindo de desempenho anterior, estudos, experiência, publicações, organização, aparelhamento, equipe técnica ou outros requisitos, permite concluir que o trabalho é essencial e reconhecidamente adequado ao objeto. É o reconhecimento pela própria comunidade profissional. A Lei 14.039/2020 passou a considerar técnicos e singulares os serviços de advogados e de profissionais de contabilidade.",
        pista: "Para o STF (Tema 309), a contratação direta de serviços advocatícios exige ainda: I) inadequação da prestação do serviço pelos integrantes do Poder Público; II) preço compatível com a responsabilidade profissional exigida, observado o valor médio cobrado pelo escritório em casos semelhantes.",
      },
      {
        termo: "Credenciamento e imóvel (art. 74, IV e V)",
        faz: "Credenciamento (IV): procedimento não competitivo em que todos os interessados que cumprem os requisitos são contratados; um não exclui o outro (exemplo: credenciar médicos). Imóvel (V): compra ou locação de imóvel cujas instalações e localização tornem necessária sua escolha (exemplo: repartição que precisa mudar de prédio na mesma cidade, com critérios de localização, tamanho e destinação). Na lei antiga, o imóvel era caso de dispensa; agora é inexigibilidade.",
        pista: "No imóvel, é preciso demonstrar (§ 5º): I) avaliação prévia do bem, do estado de conservação, dos custos de adaptação, quando imprescindíveis, e do prazo de amortização dos investimentos; II) certificação de que não há imóveis públicos vagos e disponíveis que atendam ao objeto; III) justificativas da singularidade do imóvel e da vantagem para a Administração.",
      },
      {
        parte: "12. Dispensa por baixo valor (art. 75, I e II)",
        termo: "Licitação dispensável: rol taxativo e grupos",
        faz: "Na dispensa, a competição é viável, mas a lei permite não licitar. Só a lei em sentido estrito cria hipótese de dispensa, e o rol do art. 75 é taxativo. Pela doutrina, os casos se agrupam por motivo: 1) custo maior que o benefício (baixo valor, I e II); 2) celeridade (guerra, emergência, calamidade, VII e VIII); 3) falta de benefício de nova licitação (licitação deserta ou fracassada, III); 4) fins não econômicos ou de fomento (associação de pessoas com deficiência, XIV).",
      },
      {
        termo: "Baixo valor (art. 75, I e II)",
        faz: "I) obras, serviços de engenharia e serviços de manutenção de veículos automotores: valor inferior a R$ 100 mil. II) compras e demais serviços: valor inferior a R$ 50 mil. A lei presume que o custo de licitar (divulgação, servidores envolvidos) passaria do benefício. Os valores são atualizados todo dia 1º de janeiro pelo Executivo federal, pelo IPCA-E, e divulgados no PNCP (art. 182); para 2026 passaram a R$ 130.984,20 e R$ 65.492,11.",
        pista: "Limites duplicados (§ 2º) para compras, obras e serviços contratados por consórcio público ou por autarquia ou fundação qualificada como agência executiva (a que celebrou contrato de gestão).",
      },
      {
        termo: "Aviso, cartão e fracionamento (art. 75, §§ 1º, 3º, 4º e 7º)",
        faz: "Aviso (§ 3º): de preferência, a contratação por baixo valor é precedida de aviso no sítio oficial, por pelo menos 3 dias úteis, pedindo propostas adicionais; escolhe-se a mais vantajosa. Assim, mesmo na dispensa pode haver disputa. Cartão (§ 4º): de preferência, o pagamento é feito por cartão de pagamento, com o extrato divulgado e mantido no PNCP. Fracionamento (§ 1º): para impedir que uma compra grande seja partida em compras pequenas, o limite considera: I) o somatório do que a unidade gestora gastar no exercício financeiro; II) o somatório das despesas com objetos de mesma natureza (mesmo ramo de atividade).",
        pista: "O somatório do § 1º não se aplica às contratações de até R$ 8 mil (R$ 10.478,74 em 2026) de serviços de manutenção de veículos do próprio órgão, incluídas as peças (§ 7º).",
      },
      {
        parte: "13. Deserta, fracassada e as alíneas do inciso IV",
        termo: "Licitação deserta ou fracassada (art. 75, III)",
        faz: "Dispensável a licitação para contratação que mantenha todas as condições do edital de licitação feita há menos de 1 ano, quando naquela licitação: a) não surgiram licitantes interessados (deserta) ou não houve propostas válidas (fracassada); b) as propostas tinham preços manifestamente superiores aos de mercado ou incompatíveis com os fixados pelos órgãos oficiais (fracassada). Deserta: ninguém aparece. Fracassada: há participantes, mas todos são inabilitados ou desclassificados.",
        pista: "Duas condições: manter todas as condições do edital anterior e licitação anterior há menos de 1 ano. Mudanças: entrou o prazo de 1 ano e saiu a exigência de que nova licitação traria prejuízo à Administração.",
      },
      {
        termo: "Inciso IV, alíneas a a f",
        faz: "Dispensável para: a) peças necessárias à manutenção de equipamentos, compradas do fornecedor original durante a garantia técnica, quando essa exclusividade for indispensável para manter a garantia (exemplo: supercomputador cujo fabricante só mantém a garantia com peças originais); b) bens, serviços, alienações ou obras nos termos de acordo internacional aprovado pelo Congresso Nacional, se as condições forem manifestamente vantajosas; c) produtos para pesquisa e desenvolvimento (bens, insumos, serviços e obras de projeto de pesquisa, art. 6º, LV), limitada a R$ 300 mil em obras e serviços de engenharia (R$ 392.952,63 em 2026), com procedimento especial em regulamento (§ 5º); d) transferência de tecnologia ou licenciamento de criação protegida, contratados por instituição científica, tecnológica e de inovação (ICT) pública ou agência de fomento, demonstrada a vantagem; e) hortifrutigranjeiros, pães e outros perecíveis, só no período necessário para fazer a licitação, pelo preço do dia; f) bens ou serviços produzidos ou prestados no País que envolvam, ao mesmo tempo, alta complexidade tecnológica e defesa nacional.",
        pista: "Na alínea c, também se podem dispensar documentos de habilitação (art. 70, III). Na alínea e, a dispensa não é permanente: a Administração deve planejar uma licitação (por exemplo, registro de preços) para o fornecimento contínuo. A alínea f é específica (defesa nacional + alta complexidade); o inciso VI é genérico (segurança nacional).",
      },
      {
        termo: "Inciso IV, alíneas g a m",
        faz: "Dispensável para: g) materiais de uso das Forças Armadas, exceto os de uso pessoal e administrativo, para manter a padronização do apoio logístico, com autorização do comandante da força; h) bens e serviços para contingentes militares em operações de paz no exterior, com justificativa de preço e de escolha do fornecedor e ratificação pelo comandante da força; i) abastecimento de efetivos militares em estada eventual de curta duração em portos, aeroportos ou localidades fora de suas sedes, por movimentação operacional ou adestramento; j) coleta, processamento e venda de resíduos sólidos recicláveis, em áreas com coleta seletiva, por associações ou cooperativas formadas só por pessoas de baixa renda reconhecidas como catadores; k) compra ou restauração de obras de arte e objetos históricos de autenticidade certificada, ligados às finalidades do órgão; l) serviços especializados e compra ou locação de equipamentos para rastreamento e obtenção de provas de interceptação telefônica e telemática e de captação ambiental (Lei 12.850/2013, art. 3º, II e V), quando houver necessidade justificada de sigilo; m) medicamentos só para tratamento de doenças raras definidas pelo ministério da área da saúde.",
        pista: "Novidades da Lei 14.133: alíneas l (equipamentos de investigação sigilosa) e m (doenças raras). Restaurar obra de arte também aparece como serviço técnico especializado (art. 74, III, g): com notória especialização e natureza predominantemente intelectual, pode ser inexigibilidade.",
      },
      {
        termo: "Inovação e segurança nacional (art. 75, V e VI)",
        faz: "V) contratação para cumprir dispositivos da Lei de Inovação (Lei 10.973/2004, arts. 3º, 3º-A, 4º, 5º e 20), como as encomendas tecnológicas (exemplo: pedir a uma instituição de pesquisa uma vacina nova ou um algoritmo inovador). VI) contratação que possa comprometer a segurança nacional, nos casos fixados pelo ministro de Estado da Defesa, a pedido dos comandos das Forças Armadas ou dos demais ministérios (exemplo: compra de navios de guerra).",
        pista: "Na lei antiga, os casos de segurança nacional dependiam de decreto do Presidente da República; agora basta ato do ministro da Defesa. Aqui a segurança nacional prevalece sobre o dever de licitar, porque a publicidade e os prazos da licitação poderiam trazer riscos.",
      },
      {
        parte: "14. Guerra, emergência e demais casos de dispensa",
        termo: "Guerra e grave perturbação (art. 75, VII)",
        faz: "Dispensável nos casos de guerra, estado de defesa (CF, art. 136), estado de sítio (CF, art. 137), intervenção federal (CF, arts. 34 a 36) ou grave perturbação da ordem: não haveria tempo para licitar.",
      },
      {
        termo: "Emergência ou calamidade pública (art. 75, VIII)",
        faz: "Dispensável quando houver urgência de atender situação que possa causar prejuízo ou comprometer a continuidade dos serviços públicos ou a segurança de pessoas, obras, serviços, equipamentos e outros bens, públicos ou particulares (exemplo: instalar linhas de comunicação em área atingida por enchente). Limites: só os bens necessários para atender a situação e só as parcelas de obras e serviços que possam ser concluídas em até 1 ano, contado da ocorrência da emergência ou da calamidade; proibidas a prorrogação do contrato e a recontratação da mesma empresa com base nesse inciso.",
        pista: "Na lei antiga, o prazo máximo era de 180 dias; agora é 1 ano. O STF (ADI 6890, 2024) declarou constitucional a proibição de recontratar, mas ela só alcança a recontratação pela MESMA emergência ou calamidade que ultrapasse 1 ano. A empresa pode participar da licitação que substituir a dispensa e pode ser contratada diretamente por outro fundamento legal, inclusive uma nova emergência ou calamidade.",
      },
      {
        termo: "Emergência fabricada (art. 75, § 6º)",
        faz: "É a emergência criada pela desídia do administrador, e não por causa natural (exemplo: deixar o contrato de limpeza vencer sem fazer licitação). A lei considera emergencial a contratação por dispensa feita para manter a continuidade do serviço público: o contrato pode ser feito, com preços de mercado (art. 23), mas é obrigatório concluir a licitação e apurar a responsabilidade dos agentes que deram causa à emergência.",
      },
      {
        termo: "Contratações entre entes públicos (art. 75, IX a XI)",
        faz: "IX) compra, por pessoa jurídica de direito público interno, de bens ou serviços de órgão ou entidade da Administração criado para esse fim específico, desde que o preço seja compatível com o de mercado (exemplo: órgão federal contrata a empresa pública federal de processamento de dados para desenvolver os sistemas do imposto de renda). X) quando a União tiver de intervir no domínio econômico para regular preços ou normalizar o abastecimento (exemplo: alimentos ou combustíveis). XI) contrato de programa com ente federativo ou entidade de sua administração indireta, para prestação associada de serviços públicos autorizada em contrato de consórcio público ou em convênio de cooperação.",
        pista: "No inciso IX, o requisito mais importante é o preço compatível com o mercado; acabou a exigência da lei antiga de que a entidade tivesse sido criada antes da lei. Pela doutrina, o inciso X é só da União, porque os demais entes não têm competência para intervir no domínio econômico (CF, art. 174). O consórcio público também pode ser contratado com dispensa pelos entes consorciados (Lei 11.107/2005, art. 2º, § 1º, III).",
      },
      {
        termo: "Saúde, comissão técnica e fomento (art. 75, XII a XVIII)",
        faz: "XII) transferência de tecnologia de produtos estratégicos para o SUS, inclusive na compra desses produtos durante a absorção tecnológica, com valores compatíveis com o acordo de transferência. XIII) contratação de profissionais de notória especialização para a comissão que avalia critérios de técnica (novidade). XIV) associação de pessoas com deficiência, sem fins lucrativos e de comprovada idoneidade, para prestar serviços, com preço de mercado e serviços prestados só por pessoas com deficiência (exemplo: jardinagem de uma repartição). XV) contratação de instituição brasileira sem fins lucrativos dedicada a ensino, pesquisa, extensão, desenvolvimento institucional, científico e tecnológico e estímulo à inovação, ou de instituição dedicada à recuperação social da pessoa presa, com inquestionável reputação ética e profissional. XVI) compra, por pessoa jurídica de direito público interno, de insumos estratégicos para a saúde produzidos por fundação de apoio criada para esse fim antes da Lei 14.133, com preço de mercado. XVII) entidades privadas sem fins lucrativos para implantar cisternas ou outras tecnologias sociais de acesso à água para famílias rurais de baixa renda atingidas pela seca. XVIII) entidades privadas sem fins lucrativos para o Programa Cozinha Solidária, que fornece alimentação gratuita, de preferência a pessoas em vulnerabilidade, inclusive em situação de rua.",
        pista: "No inciso XV, as novidades foram o estímulo à inovação e os projetos de extensão. Os incisos XVII e XVIII foram incluídos pela Lei 14.628/2023.",
      },
      {
        termo: "Dispensas da lei antiga que saíram",
        faz: "1) Compra ou locação de imóvel para as finalidades da Administração: virou inexigibilidade (art. 74, V). 2) Remanescente de obra, serviço ou fornecimento após rescisão: agora basta convocar os próximos classificados (art. 90, § 7º). 3) Fornecimento de energia elétrica e gás natural: parte da doutrina já via aqui inexigibilidade. 4) Organizações sociais, para atividades do contrato de gestão. 5) Construção de estabelecimentos penais.",
      },
      {
        parte: "15. Licitação dispensada (art. 76)",
        termo: "Alienação de bens: requisitos gerais (art. 76)",
        faz: "Na licitação dispensada, a lei manda não licitar (ato vinculado). Todos os casos tratam de alienação de bens públicos dominicais (os que não têm destinação pública definida). Mesmo com dispensa, a alienação exige: imóveis = interesse público justificado + avaliação prévia + autorização legislativa (inclusive para imóveis de autarquias e fundações) + licitação na modalidade leilão, fora os casos dispensados; móveis = interesse público justificado + avaliação prévia + leilão, fora os casos dispensados (sem autorização legislativa).",
        pista: "Na lei antiga, imóvel se alienava por concorrência; agora é leilão. Imóvel recebido pela Administração por dação em pagamento ou em procedimento judicial dispensa a autorização legislativa, mas continua exigindo leilão (§ 1º).",
      },
      {
        termo: "Imóveis: licitação dispensada (art. 76, I)",
        faz: "a) dação em pagamento; b) doação, só para outro órgão ou entidade da Administração, de qualquer esfera, salvo as alíneas f, g e h; c) permuta por outro imóvel que atenda às finalidades da Administração, se a diferença não passar da metade do valor do imóvel oferecido, com torna (pagamento da diferença) quando for o caso; d) investidura; e) venda a outro órgão ou entidade da Administração, de qualquer esfera; f) alienação gratuita ou onerosa, aforamento, concessão de direito real de uso, locação e permissão de uso de imóveis residenciais de programas de habitação ou de regularização fundiária de interesse social; g) o mesmo para imóveis comerciais de âmbito local com até 250 m², em programas de regularização fundiária de interesse social; h) alienação e concessão de direito real de uso de terras públicas rurais da União e da autarquia federal de reforma agrária, para regularização fundiária; i) legitimação de posse da Lei 6.383/1976 (terras devolutas da União); j) legitimação fundiária e legitimação de posse da Lei 13.465/2017.",
        pista: "Imóvel residencial (f): sem limite de área. Imóvel comercial (g): até 250 m².",
      },
      {
        termo: "Investidura e concessão de título (art. 76, §§ 3º e 5º)",
        faz: "Investidura (§ 5º): I) alienação, ao dono do imóvel vizinho (lindeiro), de área remanescente ou resultante de obra pública que ficou inaproveitável sozinha, por preço não inferior ao da avaliação nem superior a 50% do valor máximo de dispensa para bens e serviços; II) alienação, ao legítimo possuidor direto ou, na falta dele, ao poder público, de imóvel residencial construído em núcleo urbano anexo a usina hidrelétrica, se dispensável na fase de operação e se não for bem reversível ao fim da concessão. Concessão de título de propriedade ou de direito real de uso sem licitação (§ 3º), quando o uso se destinar a: I) outro órgão ou entidade da Administração, onde quer que fique o imóvel; II) pessoa natural que cumpriu os requisitos mínimos de cultura, ocupação mansa e pacífica e exploração direta de área rural, até o limite da Lei 11.952/2009.",
      },
      {
        termo: "Dação em pagamento e doação de imóvel (art. 76, §§ 1º, 2º e 6º)",
        faz: "Atenção à direção da dação: se a Administração DÁ o imóvel em pagamento, a licitação é dispensada; se a Administração RECEBE o imóvel de um particular em pagamento, a venda futura desse imóvel exige leilão, mas não autorização legislativa (§ 1º). Doação (§ 2º): se acabarem as razões da doação, o imóvel volta ao patrimônio de quem doou, e quem recebeu não pode vendê-lo. Doação com encargo (com contrapartida, como doar terreno para que se construa uma escola) deve ser licitada, salvo interesse público justificado (§ 6º).",
      },
      {
        termo: "Móveis: licitação dispensada (art. 76, II)",
        faz: "a) doação, só para fins e uso de interesse social, após avaliar a conveniência socioeconômica em relação a outra forma de alienação; b) permuta, só entre órgãos ou entidades da Administração; c) venda de ações, que podem ser negociadas em bolsa; d) venda de títulos, conforme a legislação; e) venda de bens produzidos ou comercializados por entidades da Administração, em razão de suas finalidades; f) venda de materiais e equipamentos sem uso previsível para outros órgãos ou entidades da Administração.",
        pista: "STF (ADI 5624, 2019): a venda de subsidiárias de estatais não exige licitação nem autorização legislativa; a venda da empresa-matriz continua exigindo licitação e autorização legislativa.",
      },
      {
        parte: "16. Consórcio, assinatura do contrato e crimes",
        termo: "Consórcio de empresas na licitação (art. 15)",
        faz: "Consórcio: associação temporária de empresas, sem personalidade jurídica própria, para executar um empreendimento (exemplo: três empresas médias se unem para construir uma grande ponte que nenhuma faria sozinha). Regra: a pessoa jurídica pode participar em consórcio, salvo vedação justificada no processo; no silêncio do edital, pode. Regras: I) compromisso público ou particular de constituição do consórcio, assinado pelos consorciados; II) indicação da empresa líder, que representa o consórcio; III) na habilitação, admite-se somar os quantitativos técnicos e os valores econômico-financeiros de cada consorciada; IV) a empresa consorciada não pode participar, na mesma licitação, de mais de um consórcio nem sozinha; V) responsabilidade solidária das consorciadas na licitação e na execução do contrato.",
        pista: "Pegadinha: participar em consórcio NÃO depende de autorização expressa no edital; a própria lei já permite. Na habilitação econômico-financeira, o edital exige do consórcio acréscimo de 10% a 30% sobre o valor exigido do licitante individual, salvo justificativa (§ 1º), o que não se aplica a consórcio formado só por microempresas e empresas de pequeno porte (§ 2º).",
      },
      {
        termo: "Convocação para assinar o contrato (art. 90)",
        faz: "Definido o vencedor, a Administração o convoca para assinar o contrato no prazo do edital. Esse prazo pode ser prorrogado 1 vez, por igual período, a pedido justificado da parte durante o prazo e com motivo aceito pela Administração (§ 1º). Se passar o prazo de validade da proposta sem convocação, os licitantes ficam liberados dos compromissos (§ 3º). Se o vencedor convocado não assinar: perde o direito à contratação, sujeita-se às sanções (a recusa injustificada é descumprimento total da obrigação) e perde a garantia de proposta (§ 5º).",
        pista: "Caminho para contratar outro (§§ 2º e 4º): 1º) convocar os demais, na ordem de classificação, para contratar nas condições do vencedor (podem recusar); 2º) se ninguém aceitar, negociar com eles, na ordem, um preço melhor, ainda que acima do preço do vencedor; 3º) frustrada a negociação, contratar nas condições oferecidas pelos remanescentes, na ordem de classificação. A Lei 8.666 previa também revogar a licitação, o que não está mais expresso.",
      },
      {
        termo: "Remanescente de obra, serviço ou fornecimento (art. 90, §§ 7º a 9º)",
        faz: "Se o contrato for rescindido antes de concluído, a Administração pode convocar os demais classificados da licitação, na ordem, para executar o remanescente, com as mesmas regras dos §§ 2º e 4º (§ 7º). Na lei antiga, isso era hipótese de dispensa.",
        pista: "O saldo empenhado ou inscrito em restos a pagar não processados pode ser aproveitado em favor da nova contratada (§ 8º). Se não der para aproveitar a licitação anterior, esse saldo conta como disponibilidade para nova licitação, desde que haja vantagem e se mantenha o objeto programado (§ 9º).",
      },
      {
        termo: "Crimes em licitações e contratos (CP, arts. 337-E a 337-I)",
        faz: "Ficam no Código Penal, no título dos crimes contra a Administração Pública. 337-E, contratação direta ilegal (admitir, possibilitar ou dar causa à contratação direta fora das hipóteses legais): reclusão de 4 a 8 anos e multa. 337-F, frustração do caráter competitivo (frustrar ou fraudar a competição para obter vantagem da adjudicação): reclusão de 4 a 8 anos e multa. 337-G, patrocínio de contratação indevida (patrocinar interesse privado perante a Administração, dando causa a licitação ou contrato depois invalidado pelo Judiciário): reclusão de 6 meses a 3 anos e multa. 337-H, modificação ou pagamento irregular (dar vantagem ao contratado, inclusive prorrogação, sem previsão em lei, edital ou contrato, ou pagar fatura fora da ordem cronológica): reclusão de 4 a 8 anos e multa. 337-I, perturbação de processo licitatório (impedir, perturbar ou fraudar ato da licitação): detenção de 6 meses a 3 anos e multa.",
      },
      {
        termo: "Crimes em licitações e contratos (CP, arts. 337-J a 337-P)",
        faz: "337-J, violação de sigilo (devassar o sigilo de proposta ou deixar terceiro devassá-lo): detenção de 2 a 3 anos e multa. 337-K, afastamento de licitante (afastar ou tentar afastar por violência, grave ameaça, fraude ou oferta de vantagem): reclusão de 3 a 5 anos e multa, além da pena da violência. 337-L, fraude em licitação ou contrato (entregar mercadoria ou serviço com qualidade ou quantidade diferentes; mercadoria falsificada, deteriorada ou vencida como se fosse perfeita; uma mercadoria por outra; alterar substância, qualidade ou quantidade; qualquer meio fraudulento que encareça a proposta ou a execução): reclusão de 4 a 8 anos e multa. 337-M, contratação inidônea: admitir à licitação empresa ou profissional declarado inidôneo, reclusão de 1 a 3 anos e multa; celebrar contrato com eles, reclusão de 3 a 6 anos e multa. 337-N, impedimento indevido (dificultar injustamente inscrição em registro cadastral ou alterar, suspender ou cancelar o registro indevidamente): reclusão de 6 meses a 2 anos e multa. 337-O, omissão grave de dado por projetista (entregar levantamento em grande desacordo com a realidade, frustrando a competição): reclusão de 6 meses a 3 anos e multa.",
        pista: "A multa desses crimes não pode ser inferior a 2% do valor do contrato licitado ou celebrado por contratação direta (337-P). As penas de 4 a 8 anos são as dos arts. 337-E, F, H e L.",
      },
    ],
    cuidado:
      "A negociação não é sigilosa: depois de concluída, o resultado é divulgado a todos os licitantes e vai aos autos. Outras pegadinhas: os prazos do edital são mínimos e em dias úteis; o modo fechado isolado é proibido no menor preço e no maior desconto, e o aberto é proibido na técnica e preço; a garantia de proposta vai até 1% do valor estimado; em obras de engenharia, abaixo de 75% do orçado é inexequível e abaixo de 85% exige garantia adicional; o sorteio saiu dos critérios de desempate; empate ficto de ME e EPP é até 10% acima, ou 5% no pregão; a regularidade fiscal só é exigida do mais bem classificado e depois do julgamento; o balanço exigido é o dos últimos 2 exercícios, e o capital mínimo vai até 10%; a intenção de recorrer é imediata, as razões vêm em 3 dias úteis e a autoridade superior decide em 10 dias úteis; recurso e pedido de reconsideração têm efeito suspensivo; revogar exige fato superveniente comprovado; quem adjudica e homologa é a autoridade superior; o rol de inexigibilidade é exemplificativo e o de dispensa é taxativo; inviabilidade de competição é inexigibilidade, nunca dispensa; é proibida a preferência de marca; a representação exclusiva só para um evento não vale; não há inexigibilidade para publicidade; imóvel passou a ser inexigibilidade; limites de baixo valor dobram para consórcio público e agência executiva; a contratação emergencial vai até 1 ano, sem prorrogação; licitação deserta ou fracassada só permite dispensa se a anterior tiver menos de 1 ano; consórcio de empresas é permitido no silêncio do edital.",
  },
  questoes: [
    {
      topico: "Prazos do edital",
      subassunto: "Art. 55",
      dificuldade: 4,
      raciocinio: "Bem por preço, 8. Serviço comum por preço, 10. Técnica e preço, 35.",
      enunciado:
        "Um órgão publica três editais: compra de bens por menor preço, serviço comum por maior desconto e contratação por técnica e preço. Pelo art. 55 da Lei 14.133, os prazos mínimos para apresentação de propostas são, respectivamente, de",
      alternativas: [
        "8, 8 e 15 dias úteis",
        "10, 10 e 35 dias úteis",
        "8, 15 e 25 dias úteis",
        "8, 10 e 35 dias úteis",
        "15, 10 e 8 dias úteis",
      ],
      correta: 3,
      explicacao:
        "Para bens por menor preço ou maior desconto, são 8 dias úteis (art. 55, I, “a”). Para serviços comuns pelos mesmos critérios, são 10 (II, “a”). Com técnica e preço, o inciso IV fixa 35 dias úteis.",
      explicacaoErradas:
        "“8, 8 e 15” trata o serviço comum como bem e usa o prazo do maior lance. “10, 10 e 35” trata o bem por menor preço como serviço. “8, 15 e 25” usa prazos de hipóteses diferentes. “15, 10 e 8” embaralha os prazos.",
      pegadinha: "Todos os prazos são em dias úteis, contados da divulgação do edital.",
      conhecimento:
        "Serviços e obras especiais por menor preço ou maior desconto têm 25 dias úteis, a contratação integrada tem 60, e o maior lance tem 15.",
    },
    {
      topico: "Modos de disputa",
      subassunto: "Vedações do art. 56",
      dificuldade: 5,
      raciocinio: "Preço pede lance; técnica e preço não combina com lance aberto.",
      enunciado:
        "O edital de uma licitação por menor preço prevê só o modo de disputa fechado, e o de outra, por técnica e preço, prevê só o modo aberto. Pelo art. 56 da Lei 14.133,",
      alternativas: [
        "as duas escolhas são vedadas, cada uma por uma regra própria do artigo",
        "as duas escolhas são válidas, pois o modo de disputa fica a critério do edital",
        "só a primeira é vedada, pois técnica e preço admite qualquer modo de disputa",
        "só a segunda é vedada, pois o modo fechado combina com qualquer critério",
        "só vale o modo aberto nos dois casos, que é o único permitido em lei",
      ],
      correta: 0,
      explicacao:
        "O § 1º do art. 56 veda o modo fechado isolado nos critérios de menor preço ou maior desconto. O § 2º veda o modo aberto no critério de técnica e preço.",
      explicacaoErradas:
        "“As duas escolhas são válidas” ignora os §§ 1º e 2º. “Só a primeira” esquece o § 2º. “Só a segunda” esquece o § 1º. “Só vale o modo aberto” contraria o § 2º e a existência do modo fechado.",
      pegadinha: "No menor preço, o fechado só cabe combinado com o aberto.",
      conhecimento:
        "Em disputa aberta, a lei admite lances intermediários e, com diferença de pelo menos 5% entre a melhor e a segunda proposta, o reinício da disputa para definir as demais colocações.",
    },
    {
      topico: "Inexequibilidade",
      subassunto: "Obras: 75% e 85%",
      dificuldade: 5,
      raciocinio: "Faça a conta das duas propostas sobre o valor orçado.",
      enunciado:
        "Em licitação de obra orçada pela Administração em R$ 10 milhões, a proposta A é de R$ 7,2 milhões e a proposta B, de R$ 8 milhões. Pelo texto do art. 59, §§ 4º e 5º, da Lei 14.133,",
      alternativas: [
        "as duas propostas são inexequíveis, pois ficam abaixo de 85% do orçado",
        "as duas são aceitas, e só a proposta A exige garantia adicional de R$ 2,8 milhões",
        "a proposta A exige garantia adicional, e a B é aceita sem nenhuma exigência a mais",
        "a proposta B é inexequível, pois ficou mais de 15% abaixo do valor orçado",
        "A é inexequível, e B, se vencer, presta garantia adicional de R$ 2 milhões",
      ],
      correta: 4,
      explicacao:
        "A proposta A corresponde a 72% do orçado, abaixo dos 75% do § 4º. A proposta B corresponde a 80%: não é inexequível, mas fica abaixo dos 85% do § 5º, e a garantia adicional é a diferença entre o orçado e a proposta, ou seja, R$ 2 milhões.",
      explicacaoErradas:
        "“Abaixo de 85%” confunde o gatilho da garantia com o da inexequibilidade. “As duas são aceitas” ignora os 75%. “A exige garantia adicional” troca as propostas. “A proposta B é inexequível” aplica à B a regra dos 85%, que só gera garantia.",
      pegadinha: "75% derruba a proposta; 85% só pede garantia.",
      conhecimento:
        "O TCU tem tratado os 75% como presunção relativa: o licitante pode demonstrar que sua proposta é viável.",
    },
    {
      topico: "Desempate",
      subassunto: "Ordem do art. 60",
      dificuldade: 4,
      raciocinio: "Primeiro nova proposta, depois histórico, depois equidade e integridade.",
      enunciado:
        "Duas propostas empatam em uma licitação federal. Segundo o art. 60 da Lei 14.133, a ordem dos critérios de desempate é",
      alternativas: [
        "sorteio, desempenho contratual, programa de integridade e disputa final",
        "disputa final, programa de integridade, desempenho contratual e equidade entre homens e mulheres",
        "disputa final, desempenho contratual, equidade entre homens e mulheres e programa de integridade",
        "desempenho contratual, disputa final, programa de integridade e sorteio",
        "equidade entre homens e mulheres, disputa final, sorteio e desempenho contratual",
      ],
      correta: 2,
      explicacao:
        "O art. 60 lista, nesta ordem: disputa final, avaliação do desempenho contratual prévio, ações de equidade entre homens e mulheres no ambiente de trabalho e programa de integridade.",
      explicacaoErradas:
        "As opções com “sorteio” usam um critério que saiu da lei. “Disputa final, programa de integridade” embaralha a ordem do art. 60, pois a integridade é o último critério.",
      pegadinha: "Sorteio existia na Lei 8.666, mas não aparece na Lei 14.133.",
      conhecimento:
        "Persistindo o empate, o § 1º prevê preferências sucessivas, como localização e empresas que invistam em pesquisa e tecnologia no País.",
    },
    {
      topico: "Microempresas",
      subassunto: "Empate ficto",
      dificuldade: 5,
      raciocinio: "No pregão, o limite é 5%: calcule cada oferta sobre a melhor.",
      enunciado:
        "Em um pregão, a melhor proposta, de empresa de grande porte, é de R$ 100.000,00. Uma microempresa ofertou R$ 104.000,00 e outra, R$ 108.000,00. Pela Lei Complementar 123/2006, aplicável às licitações,",
      alternativas: [
        "as duas estão em empate ficto, pois o limite é de 10% em qualquer modalidade",
        "só a de R$ 104.000,00 está em empate ficto e pode cobrir a melhor oferta",
        "nenhuma está em empate ficto, porque o benefício exige valores iguais",
        "só a de R$ 104.000,00 está em empate e vence de imediato, sem nova proposta",
        "as duas estão em empate ficto, e a vencedora sai de sorteio entre elas",
      ],
      correta: 1,
      explicacao:
        "No pregão, o empate ficto vai até 5% acima do melhor preço (art. 44, § 2º). R$ 104.000,00 está dentro, e R$ 108.000,00 está fora. A microempresa pode apresentar proposta inferior à vencedora para ficar com o objeto (art. 45, I).",
      explicacaoErradas:
        "“Limite é de 10% em qualquer modalidade” esquece a regra do pregão. “Exige valores iguais” ignora que o empate é ficto. “Vence de imediato” esquece que ela precisa cobrir a melhor oferta. “Sorteio” não se aplica, pois só uma está na faixa.",
      pegadinha: "Estar no empate ficto não basta: é preciso oferecer preço menor.",
      conhecimento:
        "O art. 60, § 2º, da Lei 14.133 mantém a aplicação do art. 44 da Lei Complementar 123/2006.",
    },
    {
      topico: "Negociação",
      subassunto: "Art. 61",
      dificuldade: 4,
      raciocinio: "A ordem da classificação continua mandando.",
      enunciado:
        "Definido o resultado do julgamento, o primeiro colocado continua acima do preço máximo mesmo depois de negociar e acaba desclassificado. Pelo art. 61 da Lei 14.133, a Administração",
      alternativas: [
        "pode negociar com os demais licitantes, na ordem da classificação inicial",
        "deve revogar a licitação, pois a negociação só cabe com o primeiro colocado",
        "pode escolher o licitante com quem prefere negociar, desde que justifique",
        "deve abrir nova fase de lances, agora só entre os três melhores colocados",
        "pode negociar em sigilo com qualquer licitante, divulgando só o preço final",
      ],
      correta: 0,
      explicacao:
        "O art. 61, § 1º, permite negociar com os demais licitantes, segundo a ordem de classificação inicial, quando o primeiro colocado é desclassificado por sua proposta permanecer acima do preço máximo.",
      explicacaoErradas:
        "“Só cabe com o primeiro colocado” ignora o § 1º. “Pode escolher” rompe a ordem de classificação. “Nova fase de lances” não está no artigo. “Em sigilo” contraria o § 2º, que manda divulgar o resultado a todos.",
      pegadinha: "A negociação é conduzida pelo agente ou pela comissão de contratação, com resultado público.",
      conhecimento:
        "Depois de concluída, a negociação tem seu resultado divulgado a todos os licitantes e anexado aos autos do processo.",
    },
    {
      topico: "Impugnação do edital",
      subassunto: "Art. 164",
      dificuldade: 4,
      raciocinio: "Qualquer pessoa, até 3 dias úteis antes.",
      enunciado:
        "Um cidadão sem nenhuma relação com o objeto quer impugnar um edital por irregularidade na aplicação da Lei 14.133. Pelo art. 164 dessa lei,",
      alternativas: [
        "só licitante interessado pode impugnar, até a abertura da sessão pública",
        "ele pode impugnar até 5 dias úteis antes, pois não participará da disputa",
        "só pode impugnar quem demonstrar prejuízo direto, até 8 dias úteis antes",
        "ele pode impugnar a qualquer tempo, porque a ilegalidade nunca preclui",
        "ele é parte legítima e deve protocolar até 3 dias úteis antes da abertura",
      ],
      correta: 4,
      explicacao:
        "Qualquer pessoa é parte legítima para impugnar o edital ou pedir esclarecimento, com protocolo até 3 dias úteis antes da data de abertura do certame.",
      explicacaoErradas:
        "“Só licitante interessado” e “quem demonstrar prejuízo direto” contrariam o “qualquer pessoa”. “5 dias úteis” e “8 dias úteis” trocam o prazo. “A qualquer tempo” ignora o limite do artigo.",
      pegadinha: "Na lei antiga falava-se em “cidadão”; na nova, em “qualquer pessoa”.",
      conhecimento:
        "A resposta sai em sítio eletrônico oficial em até 3 dias úteis, limitada ao último dia útil antes da abertura do certame.",
    },
    {
      topico: "Recursos",
      subassunto: "Art. 165",
      dificuldade: 5,
      raciocinio: "Duas etapas: avisar logo, fundamentar depois.",
      enunciado:
        "Um licitante quer recorrer da decisão que o inabilitou. Pelo art. 165 da Lei 14.133, ele",
      alternativas: [
        "tem 5 dias úteis para recorrer, sem precisar avisar antes a comissão",
        "deve apresentar na hora todas as razões, sob pena de preclusão do recurso",
        "tem 3 dias úteis para manifestar a intenção e mais 8 para apresentar as razões",
        "deve manifestar a intenção de imediato e tem 3 dias úteis para as razões",
        "pode recorrer em separado de cada fase, em duas etapas recursais distintas",
      ],
      correta: 3,
      explicacao:
        "O § 1º, I, exige a intenção de recorrer de imediato, sob pena de preclusão, e o prazo de 3 dias úteis para as razões começa na intimação ou na lavratura da ata. A apreciação ocorre em fase única (§ 1º, II).",
      explicacaoErradas:
        "“5 dias úteis” e “sem precisar avisar” contrariam o § 1º, I. “Na hora todas as razões” mistura a intenção com as razões. “Mais 8” inventa um prazo. “Duas etapas recursais” era a sistemática da Lei 8.666.",
      pegadinha: "Só a intenção é imediata; as razões vêm depois.",
      conhecimento:
        "Os demais licitantes têm igual prazo para contrarrazões, e o acolhimento do recurso só invalida o ato que não puder ser aproveitado.",
    },
    {
      topico: "Encerramento da licitação",
      subassunto: "Revogação",
      dificuldade: 5,
      raciocinio: "Revogar é conveniência; exige fato novo comprovado e oitiva.",
      enunciado:
        "Exauridos os recursos, a autoridade superior conclui que a licitação deixou de convir à Administração, por fato novo e comprovado. Pelo art. 71 da Lei 14.133, ela",
      alternativas: [
        "deve anular a licitação de ofício, sem ouvir os interessados",
        "pode revogar, assegurada a prévia manifestação dos interessados",
        "só pode revogar por ordem judicial, pois a adjudicação já é direito do vencedor",
        "deve adjudicar e homologar, pois fato novo não interfere no procedimento encerrado",
        "pode revogar sem motivar, porque a revogação é ato discricionário livre",
      ],
      correta: 1,
      explicacao:
        "O art. 71, II, permite revogar por conveniência e oportunidade. O § 2º exige fato superveniente devidamente comprovado, e o § 3º assegura a prévia manifestação dos interessados.",
      explicacaoErradas:
        "“Anular” é resposta a ilegalidade insanável, que não é o caso, e o § 3º também exige ouvir antes. “Ordem judicial” e “já é direito do vencedor” não têm base no artigo. “Deve adjudicar” ignora o inciso II. “Sem motivar” contraria o § 2º.",
      pegadinha: "Revogação depende de fato novo, e anulação depende de ilegalidade.",
      conhecimento:
        "Ao anular, a autoridade indica os atos com vícios insanáveis, torna sem efeito os que deles dependem e dá início à apuração de responsabilidades.",
    },
  ],
};

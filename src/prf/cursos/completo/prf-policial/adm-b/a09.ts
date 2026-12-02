import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-09",
  resumo: {
    ideia:
      "A Lei 14.133 organiza a licitação em torno de planejamento, transparência e gestão de riscos. Nesta parte entram os objetivos, as vedações, a publicidade, os critérios de julgamento e os procedimentos auxiliares. Estude também o alcance da lei, os 22 princípios, as definições, os agentes da licitação, as 5 modalidades (com o diálogo competitivo em detalhe) e cada procedimento auxiliar.",
    itens: [
      {
        parte: "1. Noções gerais e alcance da lei",
        termo: "Licitação na Constituição (art. 37, XXI)",
        faz: "Obras, serviços, compras e alienações são contratados por licitação que assegure igualdade de condições a todos os concorrentes. A lei só pode exigir a qualificação técnica e econômica indispensável à garantia do cumprimento das obrigações. A licitação é a regra; a contratação direta (sem licitação) é exceção, nos casos da lei. Licitar não é escolha do gestor: decorre da indisponibilidade do interesse público e da impessoalidade, para evitar favoritismo ou perseguição na escolha de fornecedores.",
      },
      {
        termo: "Lei 14.133/2021: norma geral",
        faz: "Editada com base na competência privativa da União para normas gerais de licitação (CF, art. 22, XXVII): vale para União, estados, DF e municípios. Os entes podem fazer leis sobre questões específicas, sem autorização da União, desde que não contrariem as normas gerais. Revogou a Lei 8.666/1993 (antiga lei geral), a Lei 10.520/2002 (pregão) e as regras de licitação da Lei 12.462/2011 (RDC). Organização: arts. 1º a 88, licitações; arts. 89 a 154, contratos; arts. 155 a 194, responsabilização, controle e disposições finais.",
      },
      {
        termo: "Quem segue a lei (art. 1º)",
        faz: "Administração direta de todos os Poderes (Legislativo e Judiciário quando exercem função administrativa), autarquias, fundações públicas, fundos especiais e demais entidades controladas direta ou indiretamente pela Administração. Não alcança as empresas públicas, as sociedades de economia mista e suas subsidiárias, que seguem a Lei das Estatais (Lei 13.303/2016); a exceção são os crimes de licitação trazidos pela Lei 14.133, que valem também para as estatais.",
        pista: "Como a Lei das Estatais fazia remissão às leis revogadas, a Lei 14.133 também alcança as estatais nos critérios de desempate e nas regras do pregão. Fundo especial (exemplo: fundo da educação básica): quem aplica os recursos dele segue a lei.",
      },
      {
        termo: "Casos especiais (art. 1º, §§ 2º a 5º)",
        faz: "1) Repartição pública no exterior (exemplo: embaixada): segue as peculiaridades locais e só os princípios básicos da lei, com regulamento de Ministro de Estado. 2) Recursos de empréstimo ou doação de agência oficial de cooperação estrangeira ou de organismo financeiro de que o Brasil seja parte: podem valer as condições do acordo internacional aprovado pelo Congresso e ratificado pelo Presidente, ou as normas do próprio financiador, se exigidas por ele e sem conflito com os princípios constitucionais. A documentação enviada ao Senado para autorizar o empréstimo cita essas condições. 3) Gestão das reservas internacionais do país: segue ato normativo do Banco Central, respeitados os princípios do art. 37 da CF.",
      },
      {
        termo: "Terceiro setor",
        faz: "Em regra, a Lei 14.133 não se aplica. Serviços sociais autônomos (Sistema S), Organizações Sociais (Lei 9.637/1998, art. 17) e Oscip (Lei 9.790/1999, art. 14) editam regulamentos próprios de compras, respeitando os princípios das contratações públicas. As Organizações da Sociedade Civil (Lei 13.019/2014) não precisam licitar para suas compras.",
      },
      {
        termo: "Objetos: onde a lei se aplica e onde não (arts. 2º, 3º e 186)",
        faz: "Aplica-se a: 1) compra, inclusive por encomenda; 2) prestação de serviços, inclusive técnico-profissionais especializados; 3) obras e serviços de arquitetura e engenharia; 4) contratações de tecnologia da informação e comunicação; 5) alienação de bens; 6) locação; 7) concessão e permissão de uso de bens públicos; 8) concessão de direito real de uso. Não se aplica a: 1) operações de crédito (interno ou externo) e gestão da dívida pública, incluindo contratação de agente financeiro e concessão de garantias; 2) contratações sujeitas a legislação própria.",
        pista: "Aplicação subsidiária: licitações de publicidade (Lei 12.232/2010), de concessão e permissão de serviço público (Lei 8.987/1995) e de PPP (Lei 11.079/2004) têm regras próprias, mas a Lei 14.133 completa o que faltar (art. 186). As leis que citavam a Lei 8.666, a lei do pregão ou o RDC passam a remeter à Lei 14.133 (art. 189).",
      },
      {
        parte: "2. Conceito e objetivos",
        termo: "Conceito de licitação",
        faz: "Pela doutrina: processo administrativo em que um ente público, no exercício da função administrativa, abre a todos os interessados que aceitem as condições do edital a chance de apresentar propostas, para escolher a mais conveniente e celebrar o contrato.",
      },
      {
        termo: "Objetivos (art. 11)",
        faz: "Proposta mais vantajosa, isonomia, evitar sobrepreço e preço inexequível, inovação e desenvolvimento sustentável. São 4 incisos, que se desdobram em 6 objetivos: 1) selecionar a proposta apta a gerar o resultado mais vantajoso, considerando o ciclo de vida do objeto; 2) tratamento isonômico; 3) justa competição; 4) evitar sobrepreço, preço inexequível e superfaturamento; 5) incentivar a inovação; 6) incentivar o desenvolvimento nacional sustentável.",
        pista: "Ciclo de vida: a vantagem não é só o preço inicial; contam também os custos de uso, manutenção e descarte ao longo do tempo (exemplo: um carro mais barato na compra, mas que gasta muito mais ao longo de 4 anos, pode não ser o mais vantajoso).",
      },
      {
        termo: "Isonomia, justa competição e desenvolvimento sustentável",
        faz: "Isonomia: proíbe condições que favoreçam alguns licitantes; só se admitem as exigências técnicas e econômicas indispensáveis e as diferenças previstas em lei. Justa competição: todos competem com as mesmas informações (exemplo: dono de empresa amigo do servidor que recebe dados antes dos outros fere a justa competição). Desenvolvimento nacional sustentável (também é princípio, art. 5º): a licitação vira instrumento de política pública, a chamada função regulatória. Exemplos: exigir percentual de mão de obra de egressos do sistema prisional ou de mulheres vítimas de violência doméstica (art. 25, § 9º); reserva de vagas para pessoa com deficiência (art. 116); regras ambientais em obras (art. 45); preferência para produtos nacionais (art. 26).",
      },
      {
        termo: "Sobrepreço x superfaturamento",
        faz: "Sobrepreço é preço acima do mercado no orçamento ou contrato. Superfaturamento é dano ao patrimônio, por exemplo por medição a maior. Sobrepreço (art. 6º, LVI): preço orçado ou contratado expressivamente acima do preço de referência do mercado; é uma “gordura” no orçamento (exemplo: pagar 100 num saco de cimento que custa 20). Superfaturamento (art. 6º, LVII): dano já concretizado ao patrimônio público, em geral após o pagamento: medição de quantidade maior que a executada, qualidade inferior à paga, pagamento antecipado sem garantia, alteração que desequilibra o contrato a favor do contratado.",
        pista: "Inexequibilidade é o contrário: preço baixo demais para ser cumprido; a proposta pode ser desclassificada (art. 59, III). Em obras e serviços de engenharia, é inexequível a proposta abaixo de 75% do valor orçado pela Administração (art. 59, § 4º).",
      },
      {
        termo: "Inovação e governança (art. 11, parágrafo único)",
        faz: "A lei busca incentivar a inovação, por exemplo com a modalidade diálogo competitivo, feita para objetos inovadores e complexos. A alta administração do órgão (ministros, diretores-gerais etc.) é responsável pela governança das contratações: implementa processos e estruturas, inclusive gestão de riscos e controles internos, para alcançar os objetivos da licitação e promover um ambiente íntegro e confiável, alinhado ao planejamento estratégico e às leis orçamentárias.",
      },
      {
        parte: "3. Princípios da licitação (art. 5º)",
        termo: "Os 22 princípios do art. 5º",
        faz: "Legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade administrativa, igualdade, planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável. Também se aplicam as regras da LINDB (Decreto-Lei 4.657/1942).",
        pista: "Os 5 princípios do art. 37 da CF aparecem na licitação assim: legalidade (seguir os ritos da lei); impessoalidade (sem favorecimento nem perseguição); moralidade (honestidade e boa-fé); publicidade (atos públicos, em regra); eficiência (a lei chega a criar o contrato de eficiência, art. 6º, LIII).",
      },
      {
        termo: "Publicidade e transparência (art. 13)",
        faz: "Os atos da licitação são públicos. A exceção é o sigilo imprescindível à segurança da sociedade e do Estado, na forma da lei. A divulgação central é feita no Portal Nacional de Contratações Públicas (PNCP). Até a contratação direta (sem licitação) tem o ato que a autoriza, ou o extrato do contrato, divulgado e mantido em sítio eletrônico oficial (art. 72, parágrafo único).",
      },
      {
        termo: "Publicidade diferida",
        faz: "O conteúdo das propostas fica fechado até a abertura. O orçamento pode ser sigiloso, se justificado. Diferida quer dizer adiada: a informação será pública, mas só depois. O orçamento sigiloso (art. 24) depende de ato justificado e, mesmo assim, a Administração divulga os quantitativos e as demais informações necessárias para os licitantes montarem as propostas. Quando divulgar o orçamento é decisão do gestor, registrada no planejamento (art. 18, XI).",
        pista: "O sigilo não vale para os órgãos de controle nem no critério de maior desconto. Controle interno e externo sempre têm acesso ao orçamento. No maior desconto, o preço estimado ou o máximo aceitável consta do edital, porque o desconto é calculado sobre ele.",
      },
      {
        termo: "Celeridade",
        faz: "A lei busca um processo rápido, sem burocracia inútil. Exemplos: pré-qualificação e registro cadastral (o licitante já chega com documentos conferidos); inversão de fases (primeiro se julgam as propostas e só depois se confere a habilitação, e só do 1º colocado); modelos padronizados de editais e minutas (art. 19, IV; art. 25, § 1º).",
      },
      {
        termo: "Probidade administrativa",
        faz: "É uma espécie de moralidade: atuar com honestidade e sem desvio. Frustrar a licitude do processo licitatório, de forma dolosa, é ato de improbidade que causa prejuízo ao erário (Lei 8.429/1992, art. 10, VIII).",
      },
      {
        parte: "4. Igualdade, vedações e impedidos",
        termo: "Igualdade (isonomia)",
        faz: "Todos os interessados disputam nas mesmas condições. É proibido inventar exigência sem relação com o objeto só para afastar concorrentes (exemplo: exigir que o caderno tenha capa de uma cor que só um fabricante produz). A igualdade também alcança os agentes: quem trabalha na licitação não pode favorecer ninguém.",
      },
      {
        termo: "Vedações (art. 9º)",
        faz: "Sem preferência por naturalidade, sede ou domicílio, salvo os casos da lei. Ao agente que atua em licitações e contratos é proibido: I) admitir, prever, incluir ou tolerar situações que: a) comprometam, restrinjam ou frustrem o caráter competitivo, inclusive quando participam cooperativas; b) criem preferência ou distinção pela naturalidade, sede ou domicílio dos licitantes; c) sejam impertinentes ou irrelevantes para o objeto do contrato; II) dar tratamento diferente (comercial, legal, trabalhista, previdenciário ou outro) a empresas brasileiras e estrangeiras, inclusive quanto a moeda, modalidade e local de pagamento, mesmo com financiamento de agência internacional; III) resistir sem justificativa ao andamento do processo, ou retardar, deixar de praticar ou praticar contra a lei ato de ofício.",
        pista: "§ 1º: o agente público do órgão que licita ou contrata não pode participar, direta ou indiretamente, da licitação nem do contrato, observadas as regras de conflito de interesses durante e depois do cargo. § 2º: as vedações se estendem a quem ajuda na contratação como equipe de apoio, profissional especializado ou funcionário de empresa de assessoria técnica.",
      },
      {
        termo: "Quem não pode disputar nem executar o contrato (art. 14)",
        faz: "Direta ou indiretamente: I) o autor do anteprojeto, do projeto básico ou do projeto executivo, pessoa física ou jurídica, quando a licitação for da obra, serviço ou fornecimento ligado a ele; II) a empresa (sozinha ou em consórcio) que fez o projeto básico ou executivo, ou a empresa em que o autor do projeto seja dirigente, gerente, controlador, acionista ou dono de mais de 5% do capital com voto, responsável técnico ou subcontratado; III) quem está, na época da licitação, impedido de licitar por sanção; IV) quem tem vínculo técnico, comercial, econômico, financeiro, trabalhista ou civil com dirigente do órgão ou com agente que atua na licitação, na fiscalização ou na gestão do contrato, ou é cônjuge, companheiro ou parente dele (linha reta, colateral ou por afinidade) até o 3º grau, proibição que deve constar do edital; V) controladoras, controladas ou coligadas concorrendo entre si; VI) quem foi condenado nos 5 anos antes da divulgação do edital, com trânsito em julgado, por trabalho infantil, trabalho análogo ao de escravo ou contratação de adolescente em caso proibido.",
        pista: "§ 1º: o impedimento por sanção alcança quem age no lugar do punido para burlar a pena, inclusive controladora, controlada ou coligada, se provada a fraude. § 2º: o autor do projeto pode apoiar a Administração no planejamento, na licitação ou na gestão do contrato, só a serviço dela e sob supervisão exclusiva de agentes públicos. § 3º: empresas do mesmo grupo econômico se equiparam ao autor do projeto. § 4º: a regra não impede contratar obra ou serviço que inclua a elaboração do projeto (na contratação integrada, básico e executivo; nos demais regimes, o executivo). § 5º: em projetos financiados por agência de cooperação estrangeira ou organismo internacional, não participa quem foi sancionado por essas entidades ou declarado inidôneo.",
      },
      {
        termo: "Exceções à igualdade (previstas em lei)",
        faz: "1) Exigir qualificação técnica e econômica indispensável ao cumprimento do contrato (exemplo: experiência anterior na construção de pontes, para licitar uma ponte); exigir sede no local, ao contrário, é proibido. 2) Desempate em favor de empresa estabelecida no estado (ou DF) do órgão licitante; se o órgão for municipal, no estado onde fica o município (art. 60, § 1º, I). 3) Margem de preferência (art. 26). 4) Tratamento favorecido para microempresa e empresa de pequeno porte (LC 123/2006, art. 44; Lei 14.133, art. 4º).",
        pista: "Brasileiras x estrangeiras: a regra é tratamento igual (art. 9º, II). Exceções: o desempate em favor de empresas brasileiras (art. 60, § 1º, II) e a margem de preferência para bens e serviços nacionais (art. 26, I; art. 52, § 6º). Ordem do desempate do art. 60, § 1º, depois dos critérios do caput: 1) empresa estabelecida no estado; 2) empresa brasileira; 3) empresa que investe em pesquisa e tecnologia no País; 4) empresa que comprova mitigação de mudança do clima (Lei 12.187/2009).",
      },
      {
        parte: "5. Demais princípios e princípios implícitos",
        termo: "Competitividade",
        faz: "A licitação deve atrair o maior número possível de interessados, porque mais disputa gera proposta melhor. Por isso são proibidas exigências impertinentes ou irrelevantes, e a lei combate os cartéis (empresas que combinam preços). Nas compras, a regra é o parcelamento do objeto quando for tecnicamente viável e economicamente vantajoso (art. 40, V, b), para que empresas menores também possam disputar.",
      },
      {
        termo: "Vinculação ao edital e julgamento objetivo",
        faz: "Vinculação: o edital é a “lei interna” da licitação; obriga a Administração e os licitantes, e descumpri-lo leva à nulidade do ato. Protege as duas partes: o licitante sabe as regras desde o início, e a Administração não pode mudá-las no meio do jogo. Julgamento objetivo: a proposta é julgada só pelo critério previsto no edital (menor preço, maior desconto etc.), sem preferências pessoais do julgador.",
      },
      {
        termo: "Interesse público, eficiência, eficácia e economicidade",
        faz: "Interesse público: a contratação atende à coletividade, e ele prevalece sobre o interesse privado (exemplo: comprar viaturas para o policiamento ou equipar um hospital). Eficiência: melhor relação custo-benefício, fazer mais com menos. Eficácia: atingir as metas, com a entrega no prazo e na qualidade pretendidos. Economicidade: menor custo financeiro dos insumos usados para alcançar a meta, já que a licitação é paga com dinheiro público.",
      },
      {
        termo: "Planejamento",
        faz: "Planejar é obrigação legal, não escolha. A fase preparatória (interna) da licitação é a fase do planejamento, com destaque para o estudo técnico preliminar (ETP), que mostra o problema a resolver e a melhor solução. Os órgãos podem fazer o plano de contratações anual (art. 12, VII), a partir dos documentos de formalização de demandas: é facultativo, na forma de regulamento, serve para racionalizar as compras e se alinha ao planejamento estratégico e às leis orçamentárias; é divulgado em sítio eletrônico oficial. Nas compras, o planejamento considera a expectativa anual de consumo (art. 40), para evitar compras repetidas e fracionadas (exemplo: comprar o toner do ano todo de uma vez, com entregas parceladas).",
      },
      {
        termo: "Razoabilidade, proporcionalidade e segurança jurídica",
        faz: "Razoabilidade e proporcionalidade: a decisão deve ser adequada e na medida certa; não se desclassifica um licitante por um defeito irrelevante (exemplo: um documento entregue em duplicidade). Segurança jurídica: estabilidade das regras e respeito às situações já consolidadas; a mudança de interpretação não retroage para prejudicar quem agiu de boa-fé.",
      },
      {
        termo: "Segregação de funções e motivação",
        faz: "Segregação de funções (art. 7º, § 1º): é proibido designar o mesmo agente público para atuar ao mesmo tempo em funções mais suscetíveis a riscos, para reduzir a chance de ocultar erros e de haver fraude (exemplo: quem planeja a compra não deve ser o mesmo que fiscaliza o contrato). Motivação: as decisões da licitação devem trazer os fatos e os fundamentos jurídicos que as justificam.",
      },
      {
        termo: "Adjudicação compulsória (princípio implícito)",
        faz: "Concluída a licitação, se a Administração for contratar, deve contratar o vencedor: não pode chamar outro licitante enquanto a adjudicação for válida. Não é contratação compulsória: o adjudicatário tem só expectativa de direito ao contrato, e a licitação ainda pode ser revogada (por interesse público, com fato superveniente) ou anulada (por ilegalidade).",
      },
      {
        termo: "Virtualização (princípio implícito)",
        faz: "Os atos são preferencialmente digitais, para serem produzidos, comunicados, armazenados e validados por meio eletrônico (art. 12, VI), com assinatura digital por certificado da ICP-Brasil (art. 12, § 2º). A licitação é preferencialmente eletrônica; a forma presencial é admitida se motivada, com a sessão pública registrada em ata e gravada em áudio e vídeo (art. 17, § 2º).",
        pista: "Municípios com até 20.000 habitantes têm 6 anos, contados da publicação da lei, para cumprir, entre outras regras, a licitação eletrônica (art. 176, II).",
      },
      {
        termo: "Sigilo das propostas e formalismo moderado (princípios implícitos)",
        faz: "Sigilo das propostas: o conteúdo de cada proposta fica em segredo até a abertura; devassar esse sigilo, ou dar a outra pessoa a chance de devassá-lo, é crime (Código Penal, art. 337-J). Formalismo moderado (informalismo): no silêncio da lei, não se exige rigor excessivo, como num processo judicial. Pelo art. 12, III, desatender exigência meramente formal que não comprometa a aferição da qualificação do licitante nem a compreensão da proposta não afasta o licitante nem invalida o processo.",
        pista: "Só causa desclassificação, inabilitação ou anulação o defeito formal que impede conferir a qualificação ou entender a proposta.",
      },
      {
        parte: "6. Definições: objetos da licitação (art. 6º)",
        termo: "Compras: comuns x especiais",
        faz: "Compra é a aquisição remunerada de bens para entrega de uma só vez ou parcelada; compra imediata é a que tem prazo de entrega de até 30 dias da ordem de fornecimento (art. 6º, X). Bem comum: padrões de desempenho e qualidade podem ser definidos de forma objetiva no edital, com especificações usuais de mercado (art. 6º, XIII). Mesmo um bem complexo pode ser comum (exemplo: computador descrito por memória, processador e portas). Bem especial: alta heterogeneidade ou complexidade, não pode ser descrito assim; o conceito é residual (o que não é comum é especial).",
        pista: "Bem comum: pregão obrigatório, em qualquer ente federativo. Bem especial: concorrência.",
      },
      {
        termo: "Obras",
        faz: "Obra é a atividade que, por lei, é privativa de arquiteto e engenheiro e que intervém no meio ambiente com um conjunto de ações que inova o espaço físico da natureza ou altera de forma substancial as características originais de um imóvel (art. 6º, XII). Abrange construção, reforma, fabricação, recuperação e ampliação (exemplos: duplicar uma rodovia, ampliar a UTI de um hospital). Execução direta: a própria Administração faz, com pessoal e máquinas próprios. Execução indireta: contrata um terceiro, e aí há contrato de obra pública e licitação.",
      },
      {
        termo: "Serviços: conceito e classificações",
        faz: "Serviço é a atividade destinada a obter uma utilidade, intelectual ou material, de interesse da Administração (art. 6º, XI). Aqui não se trata de serviço público prestado à população, mas de serviço prestado à Administração (terceirização; exemplos: limpeza, transporte de servidores, sistema informatizado). Classificações: 1) natureza: comuns x especiais; 2) continuidade: contínuos x não contínuos (por escopo); os contínuos podem ser com ou sem dedicação exclusiva de mão de obra; 3) objeto: de engenharia x outros serviços.",
        pista: "Serviço comum: padrões objetivos no edital, mesmo sendo atividade intelectual (exemplo: desenvolver aplicativos com linguagem e metodologia definidas); regra: pregão obrigatório. Serviço especial: alta heterogeneidade ou complexidade (exemplo: criar algoritmo que preveja onde haverá mais roubos em cada hora do dia); regra: concorrência.",
      },
      {
        termo: "Serviços contínuos, por escopo e com dedicação exclusiva",
        faz: "Contínuos: mantêm a atividade administrativa e atendem necessidades permanentes ou prolongadas (art. 6º, XV; exemplos: vigilância, limpeza, manutenção de sistemas). Por escopo (não contínuos): o contratado presta um serviço específico em período predeterminado, que pode ser prorrogado, com justificativa, pelo tempo necessário para concluir o objeto (art. 6º, XVII; exemplos: consultoria, nova campanha publicitária). As compras também podem ser contínuas ou não. Dedicação exclusiva de mão de obra (art. 6º, XVI): os terceirizados ficam alocados só naquele contrato, nas dependências do órgão, sem serem compartilhados com outros contratos.",
        pista: "Na dedicação exclusiva, a Administração pode exigir do contratado comprovantes das obrigações trabalhistas (folha de ponto, recibos de salário, férias, 13º, vale-transporte e vale-alimentação, depósito do FGTS etc.); se não apresentar, o contratado leva multa (art. 50).",
      },
      {
        termo: "Serviços de engenharia: comuns x especiais",
        faz: "Serviço de engenharia é a atividade que não se enquadra como obra e que, por lei, é privativa de arquiteto, engenheiro ou técnico especializado (art. 6º, XXI). O que não é de engenharia entra em “outros serviços”. Serviço comum de engenharia: ações objetivamente padronizáveis em desempenho e qualidade, de manutenção, adequação e adaptação de bens móveis e imóveis, preservando as características originais dos bens. Serviço especial de engenharia: alta heterogeneidade ou complexidade.",
        pista: "Serviço comum de engenharia: pregão OU concorrência (o pregão é facultativo). Outros serviços comuns: pregão obrigatório. Serviço especial de engenharia: só concorrência, pregão proibido.",
      },
      {
        termo: "Serviços técnicos especializados de natureza predominantemente intelectual",
        faz: "A lei dá exemplos no art. 6º, XVIII: estudos técnicos, planejamentos e projetos; pareceres, perícias e avaliações; assessorias, consultorias e auditorias financeiras ou tributárias; fiscalização, supervisão e gerenciamento de obras; patrocínio ou defesa de causas judiciais ou administrativas; treinamento e aperfeiçoamento de pessoal; restauração de obras de arte e bens de valor histórico. Atendidos certos requisitos (como a notória especialização), podem ser contratados por inexigibilidade de licitação (art. 74, III).",
      },
      {
        termo: "Locações",
        faz: "Contrato em que uma parte cede à outra o uso e gozo de um bem, mediante retribuição (Código Civil, art. 565). Novidade da Lei 14.133: a locação de imóvel cujas instalações e localização tornem necessária a escolha passou a ser caso de inexigibilidade (art. 74, V), e não mais de dispensa. Fora desse caso, a locação de imóvel exige licitação e avaliação prévia do bem, do estado de conservação, dos custos de adaptação e do prazo de amortização dos investimentos (art. 51).",
      },
      {
        termo: "Alienações (art. 76)",
        faz: "Alienar é vender (ou transferir) bem público. Imóveis (inclusive de autarquias e fundações): interesse público justificado, avaliação prévia, autorização legislativa e licitação na modalidade leilão, dispensada a licitação nos casos do art. 76. Móveis: interesse público justificado, avaliação prévia e leilão, dispensada a licitação nos casos do art. 76; não precisam de autorização legislativa.",
        pista: "Imóvel que veio de dação em pagamento (o devedor entrega o imóvel para quitar dívida) ou de procedimento judicial (exemplo: bem tomado em execução de dívida com o Estado) dispensa autorização legislativa: exige só avaliação prévia e leilão (art. 76, § 1º).",
      },
      {
        parte: "7. Anteprojeto, projeto básico, projeto executivo e termo de referência",
        termo: "Sequência dos projetos",
        faz: "A partir do estudo técnico preliminar (ETP), feito na fase preparatória, a Administração define o que quer contratar. Ordem: anteprojeto (esboço, nem sempre necessário) → projeto básico (define e dimensiona a obra ou o serviço) → projeto executivo (detalha tudo para a execução completa) → execução da obra ou do serviço.",
      },
      {
        termo: "Projeto básico (art. 6º, XXV)",
        faz: "Conjunto de elementos necessários e suficientes, com precisão adequada, para definir e dimensionar a obra ou o serviço objeto da licitação. Baseado nos estudos técnicos preliminares, assegura a viabilidade técnica e o tratamento do impacto ambiental e permite avaliar o custo, os métodos e o prazo. Contém: levantamentos, sondagens, ensaios e estudos; soluções técnicas detalhadas, para evitar reformulações; tipos de serviços, materiais e equipamentos; informações sobre métodos construtivos; subsídios para o plano de licitação e gestão da obra; orçamento detalhado, fundamentado em quantitativos.",
        pista: "O orçamento detalhado é obrigatório na empreitada por preço unitário, por preço global, na empreitada integral, na contratação por tarefa e no fornecimento e prestação de serviço associado. Não é obrigatório na contratação integrada nem na semi-integrada. Em regra, a Administração elabora o projeto básico e ele vai como anexo do edital; na contratação integrada, quem elabora é o contratado.",
      },
      {
        termo: "Projeto executivo (art. 6º, XXVI)",
        faz: "Conjunto de elementos necessários e suficientes à execução completa da obra, detalhando as soluções do projeto básico. É exigido, em regra, em obras e serviços de engenharia (art. 46, § 1º). Nas contratações integrada e semi-integrada, quem o elabora é o contratado.",
        pista: "Obras e serviços comuns de engenharia: se não houver prejuízo para aferir desempenho e qualidade, a especificação pode ser feita só no termo de referência ou no projeto básico, dispensados os demais projetos (art. 18, § 3º).",
      },
      {
        termo: "Anteprojeto (art. 6º, XXIV)",
        faz: "Peça técnica com os subsídios necessários para elaborar o projeto básico, feita a partir dos estudos técnicos preliminares (exemplos de conteúdo: prazo de entrega, estética do projeto arquitetônico, levantamento topográfico e cadastral). É usado na contratação integrada, em que a Administração faz o anteprojeto e o contratado faz o projeto básico (art. 46, § 2º).",
        pista: "Quem faz o quê: regra geral, a Administração faz o básico e o executivo (anteprojeto não exigido); semi-integrada, a Administração faz o básico e o contratado faz o executivo; integrada, a Administração faz o anteprojeto e o contratado faz o básico e o executivo.",
      },
      {
        termo: "Termo de referência (art. 6º, XXIII)",
        faz: "Documento necessário para contratar bens e serviços. É o “irmão” do projeto básico: o termo de referência acompanha o edital de compras; o projeto básico acompanha o edital de obras; nos serviços, pode ser um ou outro.",
      },
      {
        parte: "8. Agentes públicos da licitação",
        termo: "Regras gerais de designação (art. 7º)",
        faz: "A autoridade máxima do órgão (ou quem as normas indicarem) designa os agentes pela gestão por competências. Requisitos: 1) de preferência, servidores efetivos ou empregados públicos dos quadros permanentes; 2) atribuições ligadas a licitações e contratos, formação compatível ou qualificação atestada por certificação de escola de governo; 3) não ser cônjuge ou companheiro de licitantes ou contratados habituais, nem ter com eles parentesco (colateral ou por afinidade) até o 3º grau, nem vínculo técnico, comercial, econômico, financeiro, trabalhista ou civil. Vale a segregação de funções (§ 1º).",
        pista: "Esses requisitos valem também para os órgãos de assessoramento jurídico e de controle interno (art. 7º, § 2º). Municípios com até 20.000 habitantes têm regra de transição de 6 anos (art. 176, I).",
      },
      {
        termo: "Agente de contratação (art. 8º)",
        faz: "É quem, em regra, conduz a licitação: toma decisões, acompanha o trâmite, dá impulso ao procedimento e faz o que for preciso até a homologação. É designado pela autoridade competente OBRIGATORIAMENTE entre servidores efetivos ou empregados públicos dos quadros permanentes (concursados); aqui não vale o “preferencialmente” do art. 7º. É auxiliado por uma equipe de apoio. Responde individualmente pelos seus atos, salvo quando induzido a erro pela equipe de apoio (§ 1º).",
      },
      {
        termo: "Comissão de contratação",
        faz: "Conjunto de agentes públicos indicados pela Administração, em caráter permanente ou especial, para receber, examinar e julgar documentos das licitações e dos procedimentos auxiliares (art. 6º, L). Obrigatória no diálogo competitivo: pelo menos 3 servidores efetivos ou empregados públicos dos quadros permanentes, admitida a contratação de profissionais para assessoramento técnico (art. 32, § 1º, XI). Facultativa na contratação de bens ou serviços especiais (concorrência): substitui o agente de contratação, com no mínimo 3 membros, preferencialmente dos quadros permanentes (art. 8º, § 2º).",
        pista: "Os membros da comissão respondem solidariamente por todos os atos dela, salvo o membro que registrar em ata, na reunião da decisão, posição individual divergente e fundamentada. Em bens ou serviços especiais que o órgão não contrata com frequência, pode ser contratada, por prazo determinado, empresa ou profissional especializado para assessorar quem conduz a licitação (art. 8º, § 4º).",
      },
      {
        termo: "Pregoeiro e leiloeiro",
        faz: "Pregão: o agente de contratação é chamado de pregoeiro (art. 8º, § 5º). Leilão: conduzido por leiloeiro oficial ou por servidor designado pela autoridade competente (art. 31). Se a Administração optar por leiloeiro oficial, ele é escolhido por credenciamento ou por pregão com critério de maior desconto sobre as comissões que vai cobrar (art. 31, § 1º).",
      },
      {
        termo: "Autoridades (art. 6º, VI)",
        faz: "Autoridade é o agente público com poder de decisão. Ela não conduz a licitação: designa quem conduz e decide o desfecho. Autoridade superior: adjudica e homologa, decide recursos, revoga ou anula a licitação, devolve os autos para corrigir irregularidades (arts. 71 e 165, § 2º). Autoridade competente: designa os agentes de contratação (art. 8º), autoriza a contratação direta por dispensa ou inexigibilidade (art. 72, VIII), exige garantia de proposta (art. 96), entre outras. Autoridade máxima: faz a gestão por competências e respeita a segregação de funções na designação (art. 7º), determina a extinção do contrato por interesse público (art. 137, VIII) e aplica a declaração de inidoneidade (art. 156, § 6º, I).",
      },
      {
        termo: "Banca de avaliação técnica (art. 37)",
        faz: "Nos critérios “melhor técnica ou conteúdo artístico” e “técnica e preço”, uma banca dá nota às propostas técnicas (art. 37, II). Tem no mínimo 3 membros. Não se confunde com a comissão nem com o agente de contratação: a banca só pontua a parte técnica; o agente ou a comissão conduz o resto da licitação. Pode ter não servidores: profissionais contratados pelo conhecimento técnico, experiência ou renome, supervisionados por agentes designados na forma do art. 7º (art. 37, § 1º). Esses profissionais podem ser contratados por dispensa de licitação (art. 75, XIII).",
      },
      {
        termo: "Defesa do agente pela advocacia pública (art. 10)",
        faz: "Se a autoridade ou o servidor que atuou na licitação ou no contrato precisar se defender (na esfera administrativa, de controle ou judicial) por ato praticado seguindo estritamente parecer jurídico, a advocacia pública faz a defesa, judicial ou extrajudicial, a critério do agente, sem custo para ele. Vale mesmo que o agente já tenha deixado o cargo (§ 2º).",
        pista: "Não vale se houver nos autos prova de ato ilícito doloso (§ 1º, II) nem se o ato foi praticado sem seguir o parecer jurídico.",
      },
      {
        parte: "9. PNCP, grande vulto, matriz de riscos e participação social",
        termo: "Portal Nacional de Contratações Públicas (art. 174)",
        faz: "Grande repositório nacional de dados de licitações e contratos na internet. Serve para a divulgação centralizada e obrigatória dos atos exigidos pela lei e, de forma facultativa, para a realização das próprias contratações por órgãos de todos os Poderes e esferas. Contém, entre outros: editais e anexos; contratos e termos aditivos; avisos de contratação direta; planos de contratações anuais; catálogos eletrônicos de padronização; editais de credenciamento e de pré-qualificação; atas de registro de preços; notas fiscais eletrônicas, quando for o caso (§ 2º). Funcionalidades: sistema eletrônico para as sessões públicas, cadastro unificado de licitantes, painel de consulta de preços, entre outras (§ 3º).",
        pista: "Gestão: comitê de 7 membros, presidido por representante indicado pelo Presidente da República: 3 da União (indicados pelo Presidente), 2 dos estados e DF (indicados pelo conselho nacional dos secretários estaduais de administração) e 2 dos municípios (indicados pela confederação nacional de municípios) (§ 1º). Além do PNCP, os entes podem ter sítio eletrônico oficial próprio, para divulgação complementar e realização das contratações (art. 175). Municípios com até 20.000 habitantes têm 6 anos para a divulgação em sítio oficial (art. 176, III).",
      },
      {
        termo: "Grande vulto (art. 6º, XXII)",
        faz: "Obras, serviços e fornecimentos com valor estimado acima de R$ 200 milhões; o valor é atualizado todo ano por decreto (em 2026, R$ 261.968.421,04, pelo Decreto 12.807/2025). Consequências: 1) obrigatório o contratado implantar programa de integridade (compliance, prevenção de corrupção) em até 6 meses da assinatura do contrato (art. 25, § 4º); 2) matriz de riscos obrigatória em obras e serviços (art. 22, § 3º); 3) possível exigir seguro-garantia de até 30% do valor do contrato em obras e serviços de engenharia (art. 99).",
      },
      {
        termo: "Matriz de riscos",
        faz: "Em regra é facultativa. É obrigatória no grande vulto e nas contratações integrada e semi-integrada. É cláusula contratual que define riscos e responsabilidades entre as partes e caracteriza o equilíbrio econômico-financeiro inicial do contrato, quanto ao ônus de eventos posteriores à contratação (art. 6º, XXVII; art. 103). Exemplo: se aparecer um erro no projeto durante a obra, a matriz já diz quem paga. Conteúdo mínimo: 1) lista dos eventos que podem afetar o equilíbrio do contrato e a previsão de termo aditivo se ocorrerem; 2) nas obrigações de resultado, as partes do objeto em que o contratado tem liberdade para inovar (mudar a solução do anteprojeto ou do projeto básico); 3) nas obrigações de meio, as partes em que NÃO há essa liberdade, e a execução deve seguir fielmente o projeto.",
        pista: "Obrigação de resultado: o credor pode exigir o resultado; por isso o contratado tem liberdade para inovar. Obrigação de meio: o devedor só se obriga a agir com prudência e diligência, sem garantir o resultado; por isso não pode inovar.",
      },
      {
        termo: "Audiência e consulta públicas",
        faz: "São faculdades. A audiência é convocada com pelo menos 8 dias úteis e pode ser presencial ou a distância. As duas são formas de participação social na fase preparatória (art. 21). Audiência: um evento em que os interessados debatem a contratação, com informações divulgadas antes (inclusive o estudo técnico preliminar e elementos do edital) e chance de manifestação de todos. Consulta: a Administração divulga os elementos da licitação e abre prazo para todos enviarem sugestões por escrito (art. 21, parágrafo único).",
      },
      {
        parte: "10. Modalidades: pregão e concorrência",
        termo: "As 5 modalidades (art. 28)",
        faz: "Pregão, concorrência, concurso, leilão e diálogo competitivo. Não existem mais convite nem tomada de preços. A Administração não pode criar outras modalidades nem combinar as existentes (art. 28, § 2º). A modalidade é definida pela natureza do objeto, nunca pelo valor.",
        pista: "O marco legal das startups (LC 182/2021) criou uma modalidade especial para soluções inovadoras: a Administração indica o problema a resolver, o edital não precisa sair no PNCP e a condução é de comissão especial de no mínimo 3 pessoas.",
      },
      {
        termo: "Pregão (art. 6º, XLI; art. 29)",
        faz: "Modalidade obrigatória para bens e serviços comuns, com critério menor preço ou maior desconto. O valor do contrato é irrelevante. Única exceção à obrigatoriedade: serviços comuns de engenharia, em que o gestor escolhe entre pregão e concorrência (art. 29, parágrafo único). Não cabe pregão para: serviços técnicos especializados de natureza predominantemente intelectual; obras; serviços de engenharia que não sejam comuns; bens e serviços especiais; alienações (que vão para o leilão). Conduzido pelo pregoeiro. Segue o rito comum e pode ser usado para registro de preços.",
      },
      {
        termo: "Concorrência (art. 6º, XXXVIII)",
        faz: "Regra para: 1) bens e serviços especiais; 2) obras; 3) serviços de engenharia, comuns ou especiais (obrigatória nos especiais; facultativa nos comuns, que também podem ir a pregão). Admite todos os critérios de julgamento, menos o maior lance (exclusivo do leilão): menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço e maior retorno econômico. Conduzida pelo agente de contratação com equipe de apoio; em bens e serviços especiais, pode ser substituído por comissão de no mínimo 3 membros. Segue o rito comum e pode ser usada para registro de preços.",
        pista: "Concorrência x pregão: objetos especiais, obras e engenharia x objetos comuns; 5 critérios x só menor preço ou maior desconto; agente de contratação ou comissão x pregoeiro.",
      },
      {
        parte: "11. Diálogo competitivo (art. 32)",
        termo: "Diálogo competitivo: ideia e conceito",
        faz: "A grande novidade da lei, inspirada no direito europeu. Serve para objetos muito complexos e inovadores, em que a Administração conhece bem o problema, mas não sabe a melhor solução. Conceito (art. 6º, XLII): modalidade para obras, serviços e compras em que a Administração dialoga com licitantes pré-selecionados por critérios objetivos, para desenvolver uma ou mais alternativas que atendam às suas necessidades; encerrados os diálogos, os licitantes apresentam proposta final. Duas fases: 1ª) diálogos com os fornecedores, para definir a solução; 2ª) competição, para escolher o vencedor.",
      },
      {
        termo: "Quando cabe o diálogo competitivo (art. 32, I e II)",
        faz: "É restrito a dois grupos de casos. I) Objeto que reúna as condições: a) inovação tecnológica ou técnica; b) impossibilidade de o órgão ter a necessidade atendida sem adaptar soluções disponíveis no mercado; c) impossibilidade de a Administração definir as especificações técnicas com precisão suficiente. II) Necessidade de definir e identificar os meios e alternativas que atendam às necessidades, com destaque para: a) a solução técnica mais adequada; b) os requisitos técnicos para concretizar a solução já definida; c) a estrutura jurídica ou financeira do contrato.",
        pista: "Com a Lei 14.133, o diálogo competitivo também passou a poder ser usado para contratar concessionárias de serviço público e parcerias público-privadas. Foi vetado o dispositivo que dava aos órgãos de controle externo papel específico de monitorar os diálogos (art. 32, § 1º, XII).",
      },
      {
        termo: "Fase de diálogo: edital de pré-seleção",
        faz: "Começa com a criação da comissão de contratação e o edital de pré-seleção, que apresenta as necessidades e exigências já definidas e os critérios objetivos de pré-seleção, com prazo mínimo de 25 dias úteis para manifestar interesse (art. 32, § 1º, I). São admitidos todos os interessados que cumprirem os requisitos objetivos do edital (II). O diálogo é individual com cada empresa: é proibido divulgar informação de forma discriminatória (III), e a Administração não pode revelar a outros licitantes as soluções ou informações sigilosas de um deles sem consentimento (IV). O edital pode prever fases sucessivas, cada uma restringindo as soluções discutidas (VII). O diálogo dura até a Administração, em decisão fundamentada, identificar a solução ou as soluções (V).",
        pista: "Controles: as reuniões, embora reservadas, são registradas em ata e gravadas em áudio e vídeo (VI), e os registros vão obrigatoriamente para os autos no início da fase competitiva (VIII). Comissão de pelo menos 3 servidores efetivos ou empregados públicos dos quadros permanentes, podendo contratar profissionais para assessoramento técnico (XI); esses profissionais assinam termo de confidencialidade e evitam conflito de interesses (§ 2º).",
      },
      {
        termo: "Fase competitiva",
        faz: "Concluído o diálogo, a Administração junta os registros e gravações e divulga novo edital, com a especificação da solução escolhida e os critérios objetivos para escolher a proposta mais vantajosa, com prazo mínimo de 60 dias úteis para as propostas (art. 32, § 1º, VIII). Só participam os licitantes pré-selecionados. A Administração pode pedir esclarecimentos ou ajustes às propostas, sem discriminar nem distorcer a concorrência (IX), e define a vencedora pelos critérios divulgados no início dessa fase (X). O contrato é assinado com o vencedor da fase competitiva.",
        pista: "São 2 editais: pré-seleção (25 dias úteis) e fase competitiva (60 dias úteis). A lei não diz qual critério de julgamento usar, o que indica que qualquer critério do art. 33 é possível.",
      },
      {
        parte: "12. Concurso, leilão e escolha da modalidade",
        termo: "Concurso (art. 6º, XXXIX; art. 30)",
        faz: "Não é concurso público para cargo: é modalidade de licitação para escolher trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor (exemplo: criar o novo logotipo de um órgão). Critério: melhor técnica ou conteúdo artístico. Prazo mínimo do edital: 35 dias úteis. O edital indica: I) a qualificação exigida dos participantes; II) as diretrizes e formas de apresentação do trabalho; III) as condições de realização e o prêmio ou remuneração.",
        pista: "No concurso para elaborar projeto, o vencedor cede à Administração todos os direitos patrimoniais do projeto e autoriza sua execução quando ela julgar conveniente. O uso futuro do projeto é livre e não depende de nova autorização do autor (art. 93); ele não recebe royalties pelo uso.",
      },
      {
        termo: "Leilão (art. 6º, XL; art. 31)",
        faz: "Modalidade para alienar bens imóveis ou móveis a quem der o maior lance. A definição do art. 6º, XL fala em imóveis ou móveis “inservíveis ou legalmente apreendidos”, mas o art. 76 manda usar leilão em todas as alienações de móveis e imóveis; em prova, atenção à literalidade cobrada. Conduzido por leiloeiro oficial ou servidor designado. Particularidades (§ 4º): não exige registro cadastral prévio, não tem fase de habilitação e é homologado assim que concluída a fase de lances, superada a fase recursal e feito o pagamento pelo vencedor, na forma do edital. Prazo mínimo do edital: 15 dias úteis (art. 55, III).",
        pista: "O edital do leilão traz a descrição do bem, o valor da avaliação e o preço mínimo (a avaliação prévia é obrigatória), as condições de pagamento, a comissão do leiloeiro, o local dos bens, o sítio e o período do leilão e os ônus, gravames ou pendências do bem (§ 2º). Além do sítio oficial, o edital é afixado em local de ampla circulação na sede da Administração e pode ser divulgado por outros meios (§ 3º).",
      },
      {
        termo: "Escolha da modalidade: objeto, e não valor",
        faz: "Obras: concorrência. Serviços de engenharia: especiais, concorrência; comuns, pregão ou concorrência. Serviços em geral: especiais, concorrência; comuns, pregão. Compras: bens especiais, concorrência; bens comuns, pregão. Alienações: leilão. Trabalho técnico, científico ou artístico: concurso. Inovação, atendidos os requisitos: diálogo competitivo.",
        pista: "Em regra, escolher a modalidade é ato vinculado: a característica do objeto já define a modalidade. A exceção é o serviço comum de engenharia, em que a escolha entre pregão e concorrência é discricionária.",
      },
      {
        parte: "13. Critérios de julgamento (arts. 33 a 39)",
        termo: "Os 6 critérios (art. 33)",
        faz: "Rol taxativo: menor preço; maior desconto; melhor técnica ou conteúdo artístico; técnica e preço; maior lance (leilão); maior retorno econômico. É o critério que define quem vence. Antes era chamado de “tipo de licitação”.",
        pista: "Modalidade x critério: pregão = menor preço ou maior desconto; concorrência = todos, menos maior lance; concurso = melhor técnica ou conteúdo artístico; leilão = maior lance; diálogo competitivo = a lei não fixa. As estatais (Lei 13.303) têm ainda o critério melhor destinação de bens alienados.",
      },
      {
        termo: "Menor preço e maior desconto (art. 34)",
        faz: "São formas de buscar o menor dispêndio para a Administração; são os únicos critérios do pregão. Vence quem atende aos parâmetros de qualidade do edital e oferece o menor preço ou o maior desconto: é o menor gasto entre os produtos que servem, não o mais barato do mercado. Os custos indiretos ligados ao ciclo de vida (manutenção, depreciação, impacto ambiental) podem entrar no cálculo, se for possível medi-los objetivamente (§ 1º). Maior desconto: há um preço de referência e vence quem der o maior desconto sobre ele (exemplo: desconto sobre a tabela oficial de preços de medicamentos).",
        pista: "No maior desconto: o desconto incide sobre o preço global fixado no edital e se estende aos termos aditivos (§ 2º); o orçamento não pode ser sigiloso, porque o preço estimado ou máximo consta do edital (art. 24, parágrafo único). Menor preço e maior desconto não podem usar sozinho o modo de disputa fechado, em que as propostas ficam em sigilo até a abertura (art. 56, § 1º).",
      },
      {
        termo: "Melhor técnica ou conteúdo artístico (art. 35)",
        faz: "O edital já fixa o prêmio ou a remuneração; por isso as propostas trazem só conteúdo técnico ou artístico, sem preço. Serve para projetos e trabalhos de natureza técnica, científica ou artística, em concurso ou concorrência. Uma banca de no mínimo 3 membros (que pode ter não servidores) dá a nota, o “índice técnico”, e a classificação depende só dele.",
      },
      {
        termo: "Técnica e preço (art. 36)",
        faz: "Só na concorrência. Calculam-se um índice técnico e um índice de preço, e vence a melhor média ponderada. A proposta técnica vale no máximo 70% (§ 2º). Cabe em: I) serviços técnicos especializados de natureza predominantemente intelectual (aqui, de preferência); II) serviços que dependem de tecnologia sofisticada e de domínio restrito, atestada por autoridades técnicas; III) bens e serviços especiais de tecnologia da informação e comunicação; IV) obras e serviços especiais de engenharia; V) objetos que admitem soluções alternativas e variações de execução com reflexo mensurável na qualidade, produtividade, rendimento e durabilidade, à livre escolha dos licitantes, com critérios objetivos no edital (§ 1º).",
        pista: "Técnica e preço não pode usar o modo de disputa aberto, em que as propostas são públicas (art. 56, § 2º). Quando couber, também considera o menor dispêndio (art. 34).",
      },
      {
        termo: "Pontuação técnica e serviços intelectuais acima de R$ 300 mil (art. 37)",
        faz: "Na melhor técnica e na técnica e preço, a pontuação considera: I) capacitação e experiência, comprovadas por atestados de trabalhos anteriores; II) notas da banca a quesitos qualitativos (conhecimento do objeto, metodologia, programa de trabalho, qualificação da equipe, produtos a entregar); III) desempenho do licitante em contratos anteriores com a Administração, conforme atestados e o registro cadastral do PNCP (também art. 36, § 3º).",
        pista: "§ 2º (veto derrubado pelo Congresso): fora da inexigibilidade, a contratação de estudos técnicos, planejamentos e projetos; de fiscalização, supervisão e gerenciamento de obras e serviços; e de controles de qualidade, análises, testes, ensaios e monitoramento de obras e do meio ambiente, com valor estimado ACIMA de R$ 300 mil (em 2026, R$ 392.952,63), é julgada por melhor técnica ou por técnica e preço com 70% de peso técnico.",
      },
      {
        termo: "Maior lance",
        faz: "Exclusivo do leilão, nas alienações de bens: vence quem oferecer o maior valor pelo bem público.",
      },
      {
        termo: "Maior retorno econômico",
        faz: "Critério exclusivo do contrato de eficiência: o contratado ganha um percentual da economia gerada. Contrato de eficiência (art. 6º, LIII) é a contratação de serviços para reduzir despesas correntes do órgão (exemplo: energia solar; se a conta mensal cai de 300 mil para 200 mil e o contratado tem 10% da economia, recebe 10 mil por mês). Escolhe-se a proposta que dará a maior economia (art. 39). O licitante entrega: 1) proposta de trabalho (obras, serviços ou bens, com prazos, e a economia estimada, em unidade de medida e em dinheiro); 2) proposta de preço (percentual sobre a economia estimada em certo período). Retorno econômico = economia estimada menos a proposta de preço (economia líquida). O edital traz parâmetros objetivos para medir a economia.",
        pista: "Se a economia prevista não acontecer: 1) a diferença entre a economia contratada e a obtida é descontada da remuneração do contratado; 2) se a diferença passar do limite máximo do contrato, o contratado ainda fica sujeito a outras sanções (art. 39, § 4º).",
      },
      {
        termo: "Margem de preferência",
        faz: "Até 10% para nacionais que atendam a normas brasileiras e para bens reciclados, recicláveis ou biodegradáveis. Até 20% quando há inovação feita no País. É uma exceção legal à igualdade (art. 26): bens manufaturados e serviços nacionais que atendem a normas técnicas brasileiras podem vencer mesmo custando até 10% a mais que os demais; a margem desses bens nacionais é definida em decisão fundamentada do Poder Executivo federal. Para bens e serviços nacionais resultantes de desenvolvimento e inovação tecnológica no País, até 20% (§ 2º).",
        pista: "A margem pode ser estendida a bens e serviços de países do Mercosul, se houver reciprocidade prevista em acordo internacional aprovado pelo Congresso e ratificado pelo Presidente da República.",
      },
      {
        parte: "14. Procedimentos auxiliares (arts. 78 a 88)",
        termo: "Procedimentos auxiliares",
        faz: "Credenciamento, pré-qualificação, manifestação de interesse, registro de preços e registro cadastral. São os 5 do art. 78 e seguem critérios claros e objetivos definidos em regulamento (§ 1º). Dois grupos: os que já levam a uma contratação (credenciamento e registro de preços) e os preparatórios, que ajudam uma licitação futura (pré-qualificação, manifestação de interesse e registro cadastral). Quase todos começam por edital; o registro cadastral não exige edital, porque fica permanentemente aberto.",
        pista: "Não são modalidades de licitação. A Administração pode usar os procedimentos auxiliares além das 5 modalidades (art. 28, § 1º).",
      },
      {
        termo: "Credenciamento: conceito (art. 6º, XLIII; art. 79)",
        faz: "Chamamento público em que a Administração convoca interessados em prestar serviços ou fornecer bens para que, preenchidos os requisitos, se credenciem e executem o objeto quando convocados. Todos os que cumprem os requisitos são credenciados: não há disputa entre eles. Como não há competição possível, a contratação é por inexigibilidade de licitação (art. 74, IV). Exemplos: médicos, intérpretes, companhias aéreas, clínicas de exame psicotécnico para a carteira de habilitação.",
        pista: "Preço: na contratação paralela e na seleção a critério de terceiros, o edital já fixa o valor da contratação; nos mercados fluidos, a Administração registra as cotações de mercado vigentes no momento da contratação.",
      },
      {
        termo: "As 4 hipóteses de credenciamento (art. 79)",
        faz: "1) Contratação paralela e não excludente: vários credenciados atendem ao mesmo tempo (exemplo: vários escritórios de advocacia para a mesma demanda). 2) Seleção a critério de terceiros: quem escolhe o credenciado é o beneficiário do serviço, e não a Administração (exemplo: a pessoa escolhe em qual clínica credenciada fará o exame). 3) Mercados fluidos: o preço oscila muito e a licitação atrapalharia a melhor compra (exemplo: passagens aéreas). 4) Comércio eletrônico: bens e serviços comuns padronizados contratados no Sistema de Compras Expressas (Sicx), hipótese incluída pela Lei 15.266/2025.",
        pista: "O Sicx fica no PNCP (art. 174, § 3º) e pode ser oferecido também às estatais e a entidades privadas sem fins lucrativos (art. 79, § 2º).",
      },
      {
        termo: "Regras do edital de credenciamento (art. 79, § 1º)",
        faz: "1) Edital de chamamento divulgado e mantido à disposição no sítio oficial, permitindo o cadastramento permanente de novos interessados. 2) Na contratação paralela, se o objeto não permitir contratar todos os credenciados ao mesmo tempo, usam-se critérios objetivos para distribuir a demanda. 3) O edital traz condições padronizadas de contratação. 4) É proibido passar o objeto a terceiros sem autorização expressa da Administração. 5) Qualquer das partes pode denunciar (sair do) credenciamento, nos prazos do edital. 6) No comércio eletrônico, regulamento federal trata da admissão e permanência dos fornecedores, da inclusão de bens e preços, dos prazos de entrega, do uso da plataforma, do pagamento em até 30 dias do recebimento e das sanções.",
      },
      {
        termo: "Pré-qualificação (art. 6º, XLIV; art. 80)",
        faz: "Procedimento seletivo prévio à licitação, convocado por edital, para analisar as condições de habilitação, total ou parcial, dos interessados ou do objeto. Seleciona antes: I) licitantes que reúnam condições de habilitação para participar de futura licitação ou de programa de obras ou de serviços com objetivos definidos; II) bens que atendam às exigências técnicas ou de qualidade da Administração. Quando aberta a licitantes, podem ser dispensados os documentos que já constam do registro cadastral; quando aberta a bens, pode ser exigida comprovação de qualidade (§ 1º).",
        pista: "Fica permanentemente aberta a novos interessados (§ 2º). Os documentos são examinados em até 10 dias úteis, e a Administração pode mandar corrigir ou reapresentar documentos (§ 4º). Os bens pré-qualificados entram no catálogo de bens e serviços (§ 5º). Validade de no máximo 1 ano, atualizável a qualquer tempo, e nunca maior que a validade dos documentos apresentados (§ 8º). A lista dos pré-qualificados é pública (§ 9º). A licitação seguinte pode ser restrita aos pré-qualificados (§ 10).",
      },
      {
        termo: "Pré-qualificação x habilitação",
        faz: "Pré-qualificação: procedimento auxiliar, fora da licitação e antes dela; fica permanentemente aberta; serve para licitantes e para bens. Habilitação: fase da própria licitação; acontece só durante ela; serve só para licitantes.",
      },
      {
        termo: "Registro cadastral (arts. 87 e 88)",
        faz: "Os órgãos e entidades devem usar o sistema de registro cadastral unificado do PNCP, como cadastro único de licitantes. É público, amplamente divulgado e permanentemente aberto a novos interessados. A Administração faz chamamento público pela internet, no mínimo anualmente, para atualizar os registros e trazer novos interessados (art. 87, § 1º). É proibido exigir registro cadastral complementar para dar acesso ao edital e aos anexos (§ 2º). A licitação pode ser restrita a fornecedores cadastrados (§ 3º); nesse caso, quem ainda não tem cadastro pode se cadastrar dentro do prazo das propostas (§ 4º).",
        pista: "Não pode ser exigido no leilão (art. 31, § 4º). O registro substitui os documentos de habilitação que nele constarem (art. 70, II).",
      },
      {
        termo: "Registro cadastral: categorias, certificado e desempenho (art. 88)",
        faz: "O inscrito é classificado por categorias, conforme a área de atuação e a especialização, e subdividido em grupos, conforme a qualificação técnica e econômico-financeira, por regras objetivas divulgadas no sítio oficial (§ 1º). Recebe certificado, renovável sempre que atualizar o registro (§ 2º). O cadastro anota o desempenho do contratado no cumprimento de contratos anteriores (§ 3º), e esse desempenho conta na pontuação técnica (art. 36, § 3º). O registro pode ser alterado, suspenso ou cancelado a qualquer tempo, se o inscrito deixar de cumprir as exigências da lei ou do regulamento (§ 5º).",
        pista: "Quem ainda não tem registro cadastral pode participar da licitação até a decisão da Administração, mas a assinatura do contrato depende da emissão do certificado de registro (§ 6º).",
      },
      {
        parte: "15. Manifestação de interesse e registro de preços",
        termo: "Procedimento de manifestação de interesse (art. 81)",
        faz: "A Administração faz um chamamento público, por edital, pedindo à iniciativa privada estudos, investigações, levantamentos e projetos de soluções inovadoras que ajudem em questões de relevância pública. É o primeiro passo de uma futura contratação: o particular contribui com a sua experiência na busca de soluções (exemplo: estudos de viabilidade para uma futura concessão de serviços dentro de um parque ambiental). Não há garantia de que os estudos serão usados: o particular pode gastar recursos próprios e ver os estudos descartados.",
        pista: "Os estudos: I) não dão ao autor direito de preferência na licitação futura; II) não obrigam o poder público a licitar a execução do projeto; III) não geram, por si sós, direito a ressarcimento dos gastos; IV) são remunerados somente pelo vencedor da licitação, sendo proibido, em qualquer hipótese, cobrar valores do poder público. Por isso, o vencedor já inclui na proposta o valor que vai pagar ao autor dos estudos. Startups: o chamamento pode ser exclusivo para microempreendedores individuais, microempresas e empresas de pequeno porte de natureza emergente e grande potencial, que pesquisem, desenvolvam e implantem novos produtos (§ 4º).",
      },
      {
        termo: "Sistema de registro de preços: conceito (art. 6º, XLV)",
        faz: "Conjunto de procedimentos para registrar formalmente preços de serviços, obras e aquisição e locação de bens, para contratações futuras. Na prática, é um cadastro de produtos e fornecedores selecionados antes, para compras frequentes ou com entregas parceladas. Exemplos: uma prefeitura registra preços de medicamentos e, durante a validade, compra do fornecedor registrado sem nova licitação; uma única licitação registra preços de computadores para todas as universidades federais. Vantagens: padronização, ganho de escala (mais quantidade, mais desconto) e menos custo administrativo, com uma licitação no lugar de várias. Nas compras, quando pertinente, usa-se o registro de preços (art. 40, II).",
        pista: "Seleção do fornecedor: licitação nas modalidades pregão ou concorrência, ou contratação direta (dispensa ou inexigibilidade), esta a grande novidade da Lei 14.133. A lei também passou a admitir o registro de preços para locação de bens e para obras e serviços de engenharia.",
      },
      {
        termo: "Registro de preços: critério de julgamento (art. 82)",
        faz: "Sempre menor preço ou maior desconto sobre tabela de preços praticada no mercado (art. 82, V); não cabe técnica e preço. Regra: julgar pelo menor preço de cada item. Julgar pelo menor preço por grupo de itens é exceção, só quando demonstrada a inviabilidade de adjudicar por item e evidenciada a vantagem técnica e econômica (§ 1º). Exemplo: num grupo com 3 medicamentos, em regra vence cada item quem der o menor preço naquele item, e não quem der o menor total do grupo.",
      },
      {
        termo: "Ata de registro de preços: validade e efeitos (arts. 83 e 84)",
        faz: "Documento vinculativo e obrigacional, com característica de compromisso para futura contratação, que registra o objeto, os preços, os fornecedores, os órgãos participantes e as condições (art. 6º, XLVI). Validade: 1 ano, prorrogável por igual período se comprovado o preço vantajoso (art. 84). A validade da ata não se confunde com a duração do contrato dela decorrente, que segue as regras da ata (art. 84, parágrafo único). Durante a validade, os preços podem ser alterados nas condições do edital (art. 82, VI) e atualizados periodicamente (art. 82, § 5º, IV).",
        pista: "A ata não obriga a Administração a contratar; ela pode até fazer licitação específica para o mesmo objeto, desde que motivada (art. 83). Já o fornecedor registrado é obrigado a fornecer se for convocado durante a validade, sob pena de sanções. Essa obrigação alcança só as quantidades e os órgãos registrados na ata, e não os caronas.",
      },
      {
        termo: "Intenção de registro de preços (art. 86)",
        faz: "Quem vai fazer licitação para registro de preços divulga a intenção, para que outros órgãos e entidades se juntem e façam uma licitação única, somando as quantidades (ganho de escala). A intenção é obrigatória, salvo quando o órgão gerenciador for o único contratante. É divulgada na fase preparatória, com prazo mínimo de 8 dias úteis para os interessados se manifestarem, em regra pelo PNCP.",
      },
      {
        termo: "Gerenciador, participante e não participante (carona)",
        faz: "Órgão gerenciador: conduz os procedimentos do registro de preços, gerencia a ata, divulga a intenção e responde pela licitação (art. 6º, XLVII). Órgão participante: participa dos procedimentos iniciais, informa a quantidade de que precisa e integra a ata (XLVIII). Órgão não participante (carona): não participou dos procedimentos iniciais e adere depois à ata (XLIX).",
        pista: "Requisitos da adesão do carona (art. 86, § 2º): I) justificativa da vantagem da adesão, inclusive em caso de provável desabastecimento ou descontinuidade de serviço público; II) demonstração de que os valores registrados são compatíveis com os de mercado; III) consulta e aceitação prévias do órgão gerenciador e do fornecedor.",
      },
      {
        termo: "Limites da adesão (art. 86, §§ 4º a 7º)",
        faz: "Limite individual: cada carona pode contratar no máximo 50% dos quantitativos de cada item registrados na ata para o gerenciador e os participantes (§ 4º). Limite global: somadas todas as adesões, no máximo o dobro (200%) do quantitativo de cada item, não importa quantos caronas aderirem (§ 5º). Exemplo: ata de 200 computadores; cada carona pode contratar até 100; todas as adesões juntas, até 400.",
        pista: "Exceções ao limite global do dobro (§§ 6º e 7º): adesão a ata federal para execução descentralizada de programa ou projeto federal (transferências voluntárias, como num convênio), comprovada a compatibilidade dos preços com o mercado; aquisição emergencial de medicamentos e material médico-hospitalar, em ata gerenciada pelo ministério da área da saúde.",
      },
      {
        termo: "Adesão a atas de outras esferas (art. 86, §§ 3º e 8º)",
        faz: "Órgãos e entidades federais NÃO podem aderir a ata gerenciada por órgão estadual, distrital ou municipal (§ 8º). Estados, DF e municípios podem aderir a atas federais, estaduais e distritais (§ 3º, I). Município pode aderir a ata de outro município só se o registro de preços tiver sido feito por licitação, e não por contratação direta (§ 3º, II, incluído pela Lei 14.770/2023).",
      },
      {
        termo: "Registro de preços para obras e serviços de engenharia (art. 85)",
        faz: "Antes só se usava para bens e serviços; agora vale também para locação de bens e para obras e serviços de engenharia. Para obras e serviços de engenharia, exige: I) projeto padronizado, sem complexidade técnica e operacional; II) necessidade permanente ou frequente da obra ou do serviço.",
      },
      {
        termo: "Outras regras do edital de registro de preços (art. 82)",
        faz: "1) Podem ser registrados preços diferentes para o mesmo item (exemplo: entrega em locais diferentes). 2) O edital define a quantidade máxima de cada item que pode ser adquirida e a quantidade mínima a ser cotada. 3) O licitante pode se comprometer a fornecer menos que o quantitativo máximo do edital. 4) Pode haver mais de um fornecedor registrado para o mesmo item, se aceitarem cotar o preço igual ao do vencedor, respeitada a ordem de classificação para contratar. 5) Os preços registrados podem ser alterados, nos termos do edital. 6) O mesmo órgão não pode participar de mais de uma ata com o mesmo objeto durante a validade da ata de que já participa, salvo se ela registrou quantitativo menor que o máximo previsto no edital.",
      },
    ],
    cuidado:
      "Quem faz estudos em manifestação de interesse não ganha preferência, e a remuneração só vem do vencedor da licitação. Outras pegadinhas: a modalidade é definida pelo objeto, e não pelo valor; o pregão é obrigatório para bens e serviços comuns, mas no serviço comum de engenharia é escolha entre pregão e concorrência; diálogo competitivo tem 25 dias úteis na pré-seleção, 60 dias úteis na fase competitiva e comissão de pelo menos 3 efetivos; concurso tem prazo de 35 dias úteis e leilão de 15; leilão não tem habilitação nem exige cadastro prévio; na técnica e preço, a técnica vale no máximo 70%; a matriz de riscos é obrigatória no grande vulto e nas contratações integrada e semi-integrada; audiência pública exige 8 dias úteis de antecedência; o agente de contratação é obrigatoriamente servidor efetivo ou empregado permanente; no maior desconto, o orçamento não pode ser sigiloso; credenciamento é inexigibilidade; pré-qualificação vale por até 1 ano; ata de registro de preços vale 1 ano, prorrogável por igual período, e não obriga a Administração a contratar; carona até 50% por órgão e até o dobro no total; órgão federal não adere a ata estadual, distrital ou municipal.",
  },
  questoes: [
    {
      topico: "Vedações ao agente",
      subassunto: "Sede e preferência",
      dificuldade: 5,
      raciocinio: "Pontuar pela sede é vedado. Preferência depois do desempate é regra da própria lei.",
      enunciado:
        "Edital de um departamento estadual de trânsito dá pontos extras às empresas com sede no próprio estado e, em regra separada, dá preferência às estabelecidas nesse estado quando os critérios de desempate não resolverem o empate. Pela Lei 14.133,",
      alternativas: [
        "a pontuação é vedada, e a preferência é admitida como passo final do empate",
        "as duas regras são válidas, pois incentivam a economia do próprio estado",
        "as duas regras são vedadas, pois a sede nunca pode influenciar o resultado",
        "a pontuação é válida, e a preferência depende de lei estadual específica sobre o tema",
        "a pontuação é válida quando o objeto tiver execução local, e a preferência é vedada",
      ],
      correta: 0,
      explicacao:
        "O art. 9º, I, “b”, veda preferências ou distinções em razão da naturalidade, da sede ou do domicílio dos licitantes, ressalvados os casos da lei. O art. 60, § 1º, I, é um desses casos: dá preferência às empresas estabelecidas no estado do órgão licitante quando o empate continua.",
      explicacaoErradas:
        "“As duas regras são válidas” ignora o art. 9º. “As duas regras são vedadas” ignora a exceção do art. 60, § 1º. “Depende de lei estadual” cria uma exigência que o art. 60 não traz. “Quando o objeto tiver execução local” inventa uma exceção à vedação.",
      pegadinha: "A preferência do art. 60, § 1º, só entra depois dos quatro critérios de desempate.",
      conhecimento:
        "Essa preferência não serve à licitação federal: o texto cita órgão estadual, distrital e municipal.",
    },
    {
      topico: "Orçamento sigiloso",
      subassunto: "Maior desconto e controle",
      dificuldade: 5,
      raciocinio: "Dois limites do sigilo: órgãos de controle e critério de maior desconto.",
      enunciado:
        "Uma licitação adota o critério de maior desconto, e o gestor, com justificativa, pretende manter o orçamento estimado sigiloso, inclusive perante a controladoria. Pelo art. 24 da Lei 14.133, esse plano",
      alternativas: [
        "é válido, pois o sigilo justificado vale para todos até o fim da licitação",
        "é válido quanto ao órgão de controle, mas o edital deve trazer os quantitativos",
        "só falha por falta de lei específica, que o art. 24 exige para todo sigilo",
        "falha duas vezes: no maior desconto, o preço vai ao edital, e o controle tem acesso",
        "falha só no critério de julgamento, porque o sigilo alcança os órgãos de controle interno",
      ],
      correta: 3,
      explicacao:
        "O sigilo do orçamento, desde que justificado, não prevalece para os órgãos de controle interno e externo (art. 24, I). E, no critério de maior desconto, o preço estimado ou o máximo aceitável consta do edital (parágrafo único).",
      explicacaoErradas:
        "“Vale para todos” e “válido quanto ao órgão de controle” contrariam o inciso I. “Lei específica” não é requisito: basta a justificativa. “Falha só no critério” acerta metade, mas erra ao dizer que o sigilo alcança o controle interno.",
      pegadinha: "Mesmo com orçamento sigiloso, os quantitativos e dados para as propostas são divulgados.",
      conhecimento:
        "O art. 13, parágrafo único, chama isso de publicidade diferida, assim como o conteúdo das propostas antes da abertura.",
    },
    {
      topico: "Matriz de riscos",
      subassunto: "Quando é obrigatória",
      dificuldade: 4,
      raciocinio: "Grande vulto ou regimes integrada e semi-integrada: basta um deles.",
      enunciado:
        "Órgão federal licita uma obra de R$ 60 milhões, abaixo do valor de grande vulto, pelo regime de contratação integrada. Quanto à matriz de alocação de riscos, o edital",
      alternativas: [
        "pode dispensá-la, pois ela só é obrigatória nas contratações de grande vulto",
        "deve contemplá-la pelo regime adotado, mesmo abaixo do grande vulto",
        "pode dispensá-la, pois ela é sempre facultativa, qualquer que seja o objeto",
        "deve contemplá-la, porque toda obra pública exige matriz, seja qual for o regime",
        "não pode contemplá-la, por ser regra só de concessões",
      ],
      correta: 1,
      explicacao:
        "O art. 22, § 3º, torna a matriz obrigatória nas obras e serviços de grande vulto ou quando adotados os regimes de contratação integrada e semi-integrada. Fora disso, ela é facultativa.",
      explicacaoErradas:
        "“Só é obrigatória nas contratações de grande vulto” esquece os regimes. “Sempre facultativa” ignora o § 3º. “Toda obra pública” amplia a regra. “Regra só de concessões” não corresponde à lei, que trata do edital em geral.",
      pegadinha: "O valor não é o único gatilho: o regime de execução também obriga.",
      conhecimento:
        "A matriz é cláusula que divide riscos e responsabilidades entre as partes e fixa o equilíbrio econômico-financeiro do contrato.",
    },
    {
      topico: "Audiência pública",
      subassunto: "Art. 21",
      dificuldade: 4,
      raciocinio: "Na lei nova, “poderá” vale para qualquer valor.",
      enunciado:
        "Para licitar a duplicação de uma rodovia, de valor bilionário, a Administração quer ouvir a sociedade antes do edital. Pelo art. 21 da Lei 14.133, a audiência pública",
      alternativas: [
        "é obrigatória, porque a licitação tem valor superior ao limite de grande vulto",
        "é obrigatória e deve ser presencial, com aviso no mínimo 15 dias úteis antes",
        "não é admitida, pois a consulta pública é a única forma de ouvir interessados",
        "pode ser feita só na forma presencial, e depende de autorização do órgão de controle",
        "é faculdade, presencial ou a distância, convocada ao menos 8 dias úteis antes",
      ],
      correta: 4,
      explicacao:
        "O art. 21 diz que a Administração “poderá” convocar audiência pública, presencial ou a distância, na forma eletrônica, com antecedência mínima de 8 dias úteis e informações disponibilizadas antes.",
      explicacaoErradas:
        "“É obrigatória” repete a lógica da lei antiga. “15 dias úteis” troca o prazo. “Única forma” ignora a audiência, pois a consulta do parágrafo único é um meio a mais. “Só na forma presencial” contraria o texto, e a autorização do controle não existe.",
      pegadinha: "Valor alto não torna a audiência obrigatória na Lei 14.133.",
      conhecimento:
        "A consulta pública do parágrafo único também é facultativa: os interessados mandam sugestões no prazo fixado.",
    },
    {
      topico: "Margem de preferência",
      subassunto: "Percentuais",
      dificuldade: 5,
      raciocinio: "Regra de 10%, que sobe para 20% com inovação feita no País.",
      enunciado:
        "Em licitação de equipamentos, concorrem um produto importado, um nacional comum que atende às normas técnicas brasileiras e um nacional resultante de inovação tecnológica feita no País. Pelo art. 26 da Lei 14.133, a margem de preferência",
      alternativas: [
        "pode chegar a 10% para os dois nacionais, sem nenhuma exceção para a inovação",
        "pode chegar a 25% para os dois nacionais, por decisão do próprio agente de contratação",
        "pode ser de até 10% para o nacional comum e de até 20% para o resultante de inovação",
        "pode chegar a 20% para os dois nacionais, desde que o edital o preveja",
        "é obrigatória para os nacionais, sempre no percentual fixo de 20%",
      ],
      correta: 2,
      explicacao:
        "O art. 26, § 1º, II, admite margem de até 10% sobre o preço dos bens e serviços que não se enquadrem na preferência. O § 2º eleva para até 20% no caso de bens e serviços nacionais resultantes de desenvolvimento e inovação tecnológica no País.",
      explicacaoErradas:
        "“Sem nenhuma exceção” ignora o § 2º. “25%” e “decisão do próprio agente” não têm base: a margem do inciso I depende de decisão fundamentada do Executivo federal. “20% para os dois nacionais” aplica ao produto comum o limite maior. “É obrigatória” contraria o “poderá”.",
      pegadinha: "A margem é possibilidade, nunca obrigação do edital.",
      conhecimento:
        "A margem pode alcançar bens e serviços do Mercosul, se houver reciprocidade em acordo internacional aprovado pelo Congresso e ratificado pelo Presidente.",
    },
    {
      topico: "Pré-qualificação",
      subassunto: "Art. 80",
      dificuldade: 4,
      raciocinio: "É procedimento auxiliar: seleciona antes e deixa a porta aberta.",
      enunciado:
        "Um órgão inicia pré-qualificação de fornecedores e de bens para futuras licitações de equipamentos de sinalização. Pelo art. 80 da Lei 14.133, esse procedimento",
      alternativas: [
        "fica sempre aberto, e a licitação seguinte pode se restringir aos aprovados",
        "fica aberto só por 30 dias, e quem não se inscreve perde o direito de licitar com o órgão",
        "tem validade mínima de 5 anos, sem atualização durante esse período",
        "é modalidade de licitação, e por isso termina com a adjudicação do objeto",
        "vale para licitantes, mas nunca pode ser usado para selecionar bens",
      ],
      correta: 0,
      explicacao:
        "O procedimento fica permanentemente aberto para inscrição (art. 80, § 2º), e a licitação que se segue pode ser restrita a licitantes ou bens pré-qualificados (§ 10).",
      explicacaoErradas:
        "“Só por 30 dias” contraria o § 2º. “Validade mínima de 5 anos” erra, pois a validade é de até 1 ano, atualizável a qualquer tempo. “Modalidade de licitação” confunde com o procedimento auxiliar. “Nunca pode ser usado para selecionar bens” contraria o inciso II.",
      pegadinha: "A validade máxima é de 1 ano e não pode passar a dos documentos apresentados.",
      conhecimento:
        "Na pré-qualificação de licitantes, podem ser dispensados os documentos que já constem do registro cadastral.",
    },
    {
      topico: "Manifestação de interesse",
      subassunto: "Efeitos para o autor dos estudos",
      dificuldade: 5,
      raciocinio: "O § 2º é uma lista de “não”: sem preferência, sem dever de licitar, sem ressarcimento certo.",
      enunciado:
        "Empresa faz, em procedimento de manifestação de interesse aberto por edital de chamamento público, estudos para um novo sistema de pesagem em rodovias. Pelo art. 81, § 2º, da Lei 14.133, ela",
      alternativas: [
        "tem direito de preferência na licitação que vier a ser aberta sobre o mesmo objeto",
        "obriga o poder público a licitar, pois os estudos foram feitos a seu convite",
        "será paga pela Administração, que deve ressarcir os estudos aprovados",
        "recebe a garantia de assinar o contrato, se o preço ficar dentro do orçado",
        "não tem preferência, e eventual remuneração virá só do vencedor da licitação",
      ],
      correta: 4,
      explicacao:
        "Os estudos não dão direito de preferência, não obrigam o poder público a licitar, não geram por si sós ressarcimento e só são remunerados pelo vencedor da licitação, vedada em qualquer hipótese a cobrança do poder público (art. 81, § 2º).",
      explicacaoErradas:
        "“Direito de preferência” contraria o inciso I. “Obriga o poder público” contraria o inciso II. “Será paga pela Administração” contraria o inciso IV. “Garantia de assinar o contrato” não existe em nenhuma regra do artigo.",
      pegadinha: "Quem paga é o vencedor da licitação, nunca o poder público.",
      conhecimento:
        "O procedimento pode ser restrito a startups, conforme o § 4º do art. 81, voltado a soluções inovadoras.",
    },
    {
      topico: "Critérios de julgamento",
      subassunto: "Maior retorno econômico",
      dificuldade: 5,
      raciocinio: "Contrato de eficiência: o contratado responde pela economia prometida.",
      enunciado:
        "A PRF contrata, por maior retorno econômico, empresa que promete reduzir certo valor no gasto de energia de seus postos. A economia obtida fica abaixo da contratada, mas dentro do limite previsto no contrato. Pelo art. 39 da Lei 14.133, a diferença",
      alternativas: [
        "gera a extinção automática do contrato e multa de 30%",
        "é descontada da remuneração, e outras sanções só viriam acima do limite",
        "fica por conta da Administração, que assumiu todo o risco da estimativa",
        "só pode ser cobrada depois de ação judicial de ressarcimento",
        "gera o pagamento em dobro da diferença a título de indenização",
      ],
      correta: 1,
      explicacao:
        "O art. 39, § 4º, manda descontar da remuneração a diferença entre a economia contratada e a efetiva. Se a diferença passar do limite máximo do contrato, o contratado ainda se sujeita a outras sanções cabíveis.",
      explicacaoErradas:
        "“Extinção automática” e “multa de 30%” não têm base no artigo. “Fica por conta da Administração” inverte a lógica do contrato de eficiência. “Ação judicial” não é exigida, pois o desconto é feito na remuneração. “Em dobro” é invenção.",
      pegadinha: "Esse critério é exclusivo do contrato de eficiência.",
      conhecimento:
        "A proposta de preço, nesse critério, é um percentual sobre a economia que se estima gerar em determinado período.",
    },
    {
      topico: "Sobrepreço e superfaturamento",
      subassunto: "Definições do art. 6º",
      dificuldade: 4,
      raciocinio: "Sobrepreço está no preço; superfaturamento está no dano.",
      enunciado:
        "Na planilha de uma licitação, um item foi orçado bem acima dos preços de mercado. Em outro contrato, já em execução, a fiscalização mediu quantidades maiores que as executadas e pagou por elas. Pelas definições da Lei 14.133, há, respectivamente,",
      alternativas: [
        "superfaturamento e sobrepreço",
        "preço inexequível e sobrepreço",
        "sobrepreço e superfaturamento",
        "sobrepreço e preço inexequível",
        "superfaturamento nos dois casos",
      ],
      correta: 2,
      explicacao:
        "Sobrepreço é o preço orçado ou contratado em valor expressivamente superior aos referenciais de mercado (art. 6º, LVI). Superfaturamento é o dano ao patrimônio da Administração, por exemplo pela medição de quantidades superiores às executadas (art. 6º, LVII).",
      explicacaoErradas:
        "“Superfaturamento e sobrepreço” inverte as definições. “Preço inexequível” é o preço baixo demais, o oposto do primeiro caso, e não descreve o segundo. “Superfaturamento nos dois casos” ignora que o primeiro fato ainda é só preço, sem dano consumado.",
      pegadinha: "O sobrepreço aparece no orçamento ou no contrato; o superfaturamento aparece no dano.",
      conhecimento:
        "Evitar sobrepreço, preços manifestamente inexequíveis e superfaturamento é um dos objetivos da licitação (art. 11, III).",
    },
  ],
};

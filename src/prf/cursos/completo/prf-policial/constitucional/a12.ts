import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "con-12",
  resumo: {
    ideia:
      "A ordem social tem como base o primado do trabalho e busca o bem-estar e a justiça sociais. A seguridade reúne saúde, previdência e assistência, com regras de acesso diferentes. São 18 blocos: ordem social, princípios da seguridade, financiamento da seguridade, saúde e SUS, financiamento e competências do SUS, saúde privada e medicamentos, agentes de saúde e pisos da enfermagem, regimes e riscos da previdência, regras dos benefícios, aposentadoria e contagem de tempo, previdência complementar, assistência social, meio ambiente e deveres do Poder Público, animais e responsabilidade ambiental, família, criança, adolescente, jovem e idoso, direitos e terras dos índios, e marco temporal, recursos e remoção dos índios.",
    itens: [
      {
        parte: "1. Ordem social: disposição geral",
        termo: "Ordem social",
        faz: "É o conjunto de normas que busca concretizar os direitos sociais do art. 6º (educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, proteção à maternidade e à infância, assistência aos desamparados). São direitos de segunda geração: exigem prestações positivas do Estado (liberdades positivas).",
        pista: "A CF de 1934 foi a primeira a tratar da ordem social; a de 1988 dedica a ela todo o Título VIII: seguridade social; educação, cultura e desporto; ciência e tecnologia; comunicação social; meio ambiente; família, criança, adolescente, jovem e idoso; e índios. Ciência e tecnologia e meio ambiente estão nesse título, embora não sejam propriamente ordem social.",
      },
      {
        termo: "Art. 193",
        faz: "A ordem social tem como base o primado do trabalho e como objetivo o bem-estar e a justiça sociais. O trabalho também funda a ordem econômica (art. 170: valorização do trabalho).",
        pista: "Parágrafo único (EC 108/2020): o Estado planeja as políticas sociais, assegurada, na forma da lei, a participação da sociedade na formulação, no monitoramento, no controle e na avaliação dessas políticas. É norma de eficácia limitada (depende de lei).",
      },
      {
        parte: "2. Seguridade social e seus princípios",
        termo: "Seguridade",
        faz: "Saúde é para todos. Assistência é para quem precisa. Previdência é para quem contribui. Art. 194: a seguridade social é um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, para assegurar os direitos relativos à saúde, à previdência e à assistência social.",
        pista: "Pegadinha clássica: trocar seguridade por previdência. A seguridade é o gênero com as 3 áreas; a previdência é só uma delas. As ações não são só do Estado: também da sociedade.",
      },
      {
        termo: "Universalidade da cobertura e do atendimento",
        faz: "Os princípios do art. 194, parágrafo único, valem para as 3 áreas da seguridade (não só para a previdência). Universalidade da cobertura (objetiva): proteger o maior número de situações de risco (doença, velhice, maternidade, acidente, reclusão). Universalidade do atendimento (subjetiva): proteger todas as pessoas que precisarem.",
        pista: "Pegadinha: o princípio é “universalidade” da cobertura e do atendimento, e não “uniformidade”.",
      },
      {
        termo: "Uniformidade e equivalência urbano-rural",
        faz: "Benefícios (aposentadoria, pensão) e serviços (atendimento no SUS) devem ser iguais para as populações urbanas e rurais.",
      },
      {
        termo: "Seletividade e distributividade",
        faz: "Seletividade: como os recursos são escassos, a lei fixa critérios para escolher quem recebe cada benefício ou serviço. Distributividade: a prioridade é de quem mais precisa, redistribuindo renda aos mais pobres.",
        pista: "Ex.: o salário-família só é devido ao trabalhador de baixa renda (art. 7º, XII).",
      },
      {
        termo: "Irredutibilidade do valor dos benefícios",
        faz: "Benefícios previdenciários (aposentadoria, pensão): preservação do valor real, protegido contra a inflação (art. 201, § 4º). Outros benefícios da seguridade (como o assistencial): preservação do valor nominal, sem proteção contra a inflação; só não pode haver redução do valor.",
      },
      {
        termo: "Equidade no custeio",
        faz: "Decorre da capacidade contributiva: quem ganha mais contribui mais. Na seguridade, vale para a previdência, a única área que depende de contribuição do segurado.",
        pista: "Pegadinha: o princípio é “equidade” na forma de participação no custeio, e não “uniformidade”.",
      },
      {
        termo: "Diversidade da base de financiamento",
        faz: "A seguridade tem múltiplas fontes, vindas de toda a sociedade, e não de um setor só: dá estabilidade ao sistema em crises econômicas. A EC 103/2019 exige rubricas contábeis específicas para receitas e despesas de saúde, previdência e assistência, preservado o caráter contributivo da previdência.",
        pista: "A lei pode instituir outras fontes para manter ou expandir a seguridade (art. 195, § 4º).",
      },
      {
        termo: "Gestão quadripartite",
        faz: "Caráter democrático e descentralizado da administração, com gestão quadripartite: participação dos trabalhadores, dos empregadores, dos aposentados e do Governo nos órgãos colegiados.",
      },
      {
        parte: "3. Financiamento da seguridade",
        termo: "Custeio",
        faz: "Toda a sociedade financia. Criar ou aumentar benefício exige fonte de custeio total. Art. 195: financiamento direto e indireto, com recursos dos orçamentos da União, dos Estados, do DF e dos Municípios, e com contribuições sociais.",
        pista: "Contribuição social espera 90 dias, sem esperar o ano seguinte. Art. 195, § 6º: só pode ser exigida 90 dias depois da publicação da lei que a criou ou modificou (noventena), sem aplicar a anterioridade do exercício (art. 150, III, b). § 5º: nenhum benefício ou serviço pode ser criado, majorado ou estendido sem a correspondente fonte de custeio total (preexistência do custeio).",
      },
      {
        termo: "Contribuições sociais do art. 195",
        faz: "I) do empregador, da empresa e da entidade equiparada, sobre: a) folha de salários e rendimentos pagos a pessoa física, mesmo sem vínculo; b) receita ou faturamento (PIS/PASEP e COFINS); c) lucro (CSLL). II) do trabalhador e demais segurados, com alíquotas progressivas conforme o salário de contribuição (EC 103/2019), sem incidir sobre aposentadoria e pensão do regime geral. III) sobre a receita de concursos de prognósticos (loterias). IV) do importador de bens ou serviços (PIS/PASEP-Importação e COFINS-Importação). V) sobre bens e serviços, nos termos de lei complementar (EC 132/2023).",
        pista: "A CF não cria contribuição: só autoriza. As do art. 195 são instituídas por lei ordinária. Nova contribuição, fora das previstas, exige lei complementar (competência residual, art. 154, I).",
      },
      {
        termo: "Contribuição sobre bens e serviços",
        faz: "Novidade da Reforma Tributária (EC 132/2023), implantada aos poucos. É instituída por lei complementar, mas a alíquota pode ser fixada por lei ordinária (§ 15).",
        pista: "A lei prevê hipóteses de devolução a pessoas físicas, para reduzir a desigualdade de renda (§ 18). Não integra a própria base de cálculo (§ 17).",
      },
      {
        termo: "Orçamento e restrições",
        faz: "§ 1º: as receitas de Estados, DF e Municípios para a seguridade ficam nos seus próprios orçamentos, não no da União. § 2º: a proposta de orçamento da seguridade é feita de forma integrada pelos órgãos de saúde, previdência e assistência, segundo a LDO, com gestão própria de recursos para cada área. § 3º: pessoa jurídica em débito com a seguridade não pode contratar com o Poder Público nem receber benefícios ou incentivos fiscais ou creditícios.",
        pista: "§ 7º: entidades beneficentes de assistência social que atendam à lei não pagam contribuição. O texto diz “isentas”, mas tecnicamente é imunidade.",
      },
      {
        termo: "Segurado especial e outras regras",
        faz: "§ 8º: produtor, parceiro, meeiro e arrendatário rurais e pescador artesanal, e cônjuges, em regime de economia familiar sem empregados permanentes, contribuem com alíquota sobre o resultado da comercialização da produção. Segurados do regime geral: empregado, doméstico, contribuinte individual, avulso, facultativo e especial.",
        pista: "§ 9º: as contribuições do empregador podem ter alíquotas diferentes conforme atividade econômica, uso intensivo de mão de obra, porte da empresa ou condição do mercado de trabalho; bases de cálculo diferentes só sobre receita/faturamento e lucro. § 11: vedados moratória e parcelamento acima de 60 meses e, na forma de lei complementar, remissão e anistia das contribuições sobre folha e do trabalhador. § 14: só conta como tempo de contribuição a competência com contribuição igual ou maior que a mínima, permitido agrupar contribuições.",
      },
      {
        parte: "4. Saúde: direito de todos e o SUS",
        termo: "Saúde (art. 196)",
        faz: "A saúde é direito de todos e dever do Estado, garantido por políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação. Princípios: universalidade e igualdade de acesso. Não depende de contribuição.",
        pista: "Para o STF, o caráter programático do art. 196 não pode virar promessa constitucional inconsequente: o Poder Público não pode fugir do seu dever. Também é constitucional a regra que proíbe, no SUS, pagar diferença para ter acomodação superior ou atendimento diferenciado por médico do SUS ou conveniado (RE 581.488): isso feriria o acesso igualitário.",
      },
      {
        termo: "Relevância pública (art. 197)",
        faz: "As ações e serviços de saúde são de relevância pública. Regulamentar, fiscalizar e controlar cabe ao Poder Público, nos termos da lei. Executar cabe ao Poder Público, diretamente ou por terceiros, e também a pessoa física ou jurídica de direito privado.",
      },
      {
        termo: "SUS",
        faz: "Rede regionalizada e hierarquizada: descentralização, atendimento integral e participação da comunidade. Art. 198: as ações e serviços públicos de saúde formam um sistema único, com as diretrizes: I) descentralização, com direção única em cada esfera de governo; II) atendimento integral, com prioridade para as atividades preventivas, sem prejuízo dos serviços assistenciais; III) participação da comunidade.",
        pista: "Regionalização: adaptar as ações às necessidades locais. Hierarquização: dividir tarefas entre os entes por níveis crescentes de complexidade. Direção única em cada esfera: no plano federal, o Ministério da Saúde; nos Estados e Municípios, as Secretarias de Saúde. Pegadinha: “direção única no Ministério da Saúde” para todo o sistema está errado.",
      },
      {
        parte: "5. Financiamento e competências do SUS",
        termo: "Financiamento do SUS",
        faz: "§ 1º: o SUS é financiado com recursos do orçamento da seguridade social da União, dos Estados, do DF e dos Municípios, além de outras fontes. § 2º: mínimos anuais em saúde: União, no mínimo 15% da receita corrente líquida do exercício; Estados e DF, percentual sobre os seus impostos e transferências recebidas, deduzido o que repassam aos Municípios; Municípios e DF, percentual sobre os seus impostos e transferências recebidas.",
        pista: "§ 3º: lei complementar, reavaliada pelo menos a cada 5 anos, fixa os percentuais de Estados, DF e Municípios, os critérios de rateio dos recursos (para reduzir as disparidades regionais) e as normas de fiscalização das despesas com saúde. Hoje é a LC 141/2012. Pegadinha: o mínimo de 15% da receita corrente líquida é o da União.",
      },
      {
        termo: "Competências do SUS (art. 200)",
        faz: "Rol exemplificativo (a lei pode criar outras): I) controlar e fiscalizar procedimentos, produtos e substâncias de interesse para a saúde e participar da produção de medicamentos, equipamentos, imunobiológicos, hemoderivados e outros insumos; II) executar a vigilância sanitária e epidemiológica e a saúde do trabalhador; III) ordenar a formação de recursos humanos na saúde; IV) participar da política e da execução do saneamento básico; V) incrementar o desenvolvimento científico e tecnológico e a inovação; VI) fiscalizar e inspecionar alimentos (inclusive teor nutricional), bebidas e águas para consumo humano; VII) participar do controle da produção, transporte, guarda e uso de substâncias psicoativas, tóxicas e radioativas; VIII) colaborar na proteção do meio ambiente, incluído o do trabalho.",
      },
      {
        parte: "6. Saúde privada e medicamentos",
        termo: "Saúde privada",
        faz: "Livre à iniciativa privada e complementar ao SUS. Sem auxílio público a quem tem fim lucrativo. Art. 199: instituições privadas podem participar do SUS de forma complementar, segundo as diretrizes dele, por contrato de direito público ou convênio, com preferência para as entidades filantrópicas e sem fins lucrativos.",
        pista: "Vedações: destinar recursos públicos para auxílios ou subvenções a instituições privadas com fins lucrativos; participação direta ou indireta de empresas ou capitais estrangeiros na assistência à saúde no País, salvo nos casos previstos em lei. Pegadinha: entidade com fim lucrativo pode participar do SUS por contrato, mas não pode receber auxílio ou subvenção.",
      },
      {
        termo: "Órgãos, tecidos e sangue",
        faz: "A lei dispõe sobre as condições que facilitem a remoção de órgãos, tecidos e substâncias humanas para transplante, pesquisa e tratamento, e sobre a coleta, o processamento e a transfusão de sangue e derivados. É vedado todo tipo de comercialização.",
      },
      {
        termo: "Medicamento sem registro",
        faz: "Para o STF (Tema 500), o Estado não pode ser obrigado a fornecer medicamento experimental. A falta de registro na agência de vigilância sanitária impede, em regra, o fornecimento por decisão judicial.",
        pista: "Exceção: cabe a concessão judicial de remédio sem registro se houver demora irrazoável da agência em analisar o pedido e, ao mesmo tempo: i) houver pedido de registro no Brasil (salvo remédios órfãos para doenças raras e ultrarraras); ii) houver registro em renomadas agências do exterior; iii) não houver substituto terapêutico registrado no Brasil. Essas ações são propostas contra a União.",
      },
      {
        parte: "7. Agentes de saúde e pisos da enfermagem",
        termo: "Agentes de saúde (EC 140/2026)",
        faz: "Atuação obrigatória e permanente. Contrato temporário ou terceirizado só em emergência em saúde pública. Agentes comunitários de saúde e agentes de combate às endemias são admitidos pelos gestores locais do SUS por processo seletivo público, conforme a natureza e a complexidade das atribuições (art. 198, § 4º). Não precisa de concurso público.",
        pista: "Têm regime próprio, previsto em lei federal (Lei 11.350/2006): nem o estatuto dos servidores federais nem a CLT. A lei federal trata do regime jurídico, do piso salarial nacional, das diretrizes dos planos de carreira e da regulamentação da atividade (§ 5º). Além dos casos dos arts. 41, § 1º, e 169, § 4º, o servidor nessas funções pode perder o cargo se descumprir os requisitos específicos fixados em lei.",
      },
      {
        termo: "Remuneração dos agentes",
        faz: "O vencimento dos agentes fica a cargo da União, com recursos no orçamento geral da União em dotação própria e exclusiva, repassados a Estados, DF e Municípios. O vencimento não pode ser menor que 2 salários mínimos. Esses repasses não entram no cálculo do limite de despesa com pessoal.",
        pista: "Estados, DF e Municípios podem criar, além disso, vantagens, incentivos, auxílios, gratificações e indenizações. Os agentes têm direito a aposentadoria especial e a adicional de insalubridade, pelos riscos da função.",
      },
      {
        termo: "Piso da enfermagem",
        faz: "EC 124/2022 (§ 12): lei federal institui pisos salariais nacionais para enfermeiro, técnico de enfermagem, auxiliar de enfermagem e parteira, que valem para pessoas jurídicas de direito público e de direito privado. § 13: os entes adequam a remuneração até o fim do exercício em que a lei for publicada. A lei é a 14.434/2022.",
        pista: "STF (ADI 7222): para os celetistas em geral, o piso se implanta de forma regionalizada, por negociação coletiva; o piso é a remuneração global, e não o vencimento-base, para a jornada completa, e pode ser proporcional se a carga for menor que 8 horas por dia ou 44 por semana. EC 127/2022 (§§ 14 e 15): a União presta assistência financeira complementar a Estados, DF, Municípios, entidades filantrópicas e prestadores contratualizados que atendam no mínimo 60% dos pacientes pelo SUS, com dotação própria e exclusiva no orçamento da União.",
      },
      {
        parte: "8. Previdência: regimes e riscos cobertos",
        termo: "Previdência",
        faz: "Regime geral contributivo e de filiação obrigatória. Idade: 65 anos, homem; 62, mulher. Rural: 60 e 55. São 3 regimes: o Regime Geral (RGPS, arts. 201 e 202), dos trabalhadores celetistas; o regime próprio dos servidores (RPPS, arts. 39 e 40); e o regime dos militares. O RGPS deve preservar o equilíbrio financeiro e atuarial.",
        pista: "Agente de saúde: 60 e 57, com 25 anos de contribuição e de exercício. Diferente da saúde e da assistência, a previdência só protege quem contribui. No RPPS, há contribuição sobre aposentadorias e pensões na parte que passa do teto do RGPS (art. 40, § 18); no RGPS, não incide contribuição sobre aposentadoria e pensão.",
      },
      {
        termo: "Riscos cobertos (art. 201)",
        faz: "I) incapacidade temporária ou permanente para o trabalho e idade avançada; II) proteção à maternidade, especialmente à gestante (salário-maternidade); III) proteção ao trabalhador em desemprego involuntário; IV) salário-família e auxílio-reclusão para os dependentes dos segurados de baixa renda; V) pensão por morte do segurado, homem ou mulher, ao cônjuge ou companheiro e dependentes.",
        pista: "Desemprego involuntário: o trabalhador mantém a qualidade de segurado por 12 meses sem contribuir (período de graça), além do seguro-desemprego. Salário-família e auxílio-reclusão só existem para segurado de baixa renda; o auxílio-reclusão vai aos dependentes do segurado preso. A pensão por morte não pode ser menor que um salário mínimo.",
      },
      {
        termo: "Previdência no STF",
        faz: "O núcleo essencial do direito à previdência é imprescritível, irrenunciável e indisponível. Por isso, não existe prazo de decadência para o direito ao benefício (indeferimento, cancelamento ou cessação). Mas cabe prazo de decadência para revisar o ato de concessão (forma de cálculo ou valor).",
        pista: "Internação pós-parto por mais de 2 semanas: a licença-maternidade e o salário-maternidade começam na alta hospitalar da mãe ou do recém-nascido, a que vier por último, e são prorrogados pelo mesmo tempo da internação.",
      },
      {
        parte: "9. Regras dos benefícios do regime geral",
        termo: "Critérios diferenciados (§ 1º)",
        faz: "É vedado adotar requisitos ou critérios diferenciados para conceder benefícios. Exceção, por lei complementar: idade e tempo de contribuição diferentes da regra geral só para segurados: I) com deficiência, avaliados antes por equipe multiprofissional e interdisciplinar (avaliação biopsicossocial); II) expostos de forma efetiva a agentes químicos, físicos e biológicos prejudiciais à saúde, vedada a caracterização por categoria profissional ou ocupação.",
        pista: "O inciso II é a base da aposentadoria especial. Pegadinha: não basta pertencer a certa profissão; tem de haver exposição efetiva aos agentes nocivos.",
      },
      {
        termo: "Valor dos benefícios",
        faz: "§ 2º: nenhum benefício que substitua o salário de contribuição ou o rendimento do trabalho (aposentadoria, pensão por morte) terá valor mensal menor que o salário mínimo. § 3º: os salários de contribuição usados no cálculo são atualizados, na forma da lei. § 4º: reajuste para preservar, em caráter permanente, o valor real dos benefícios.",
        pista: "Salário de contribuição é a base de cálculo da contribuição do segurado. Salário-família e auxílio-acidente podem ser menores que o salário mínimo, porque não substituem o rendimento do trabalho. O reajuste preserva o valor real, mas não fica preso aos índices do salário mínimo.",
      },
      {
        termo: "Facultativo e 13º",
        faz: "§ 5º: é vedada a filiação ao RGPS, como segurado facultativo, de quem participa de regime próprio. O servidor até pode estar no RGPS (por exemplo, por outro emprego), mas não como facultativo. § 6º: a gratificação natalina de aposentados e pensionistas tem por base o valor dos proventos de dezembro de cada ano.",
      },
      {
        parte: "10. Aposentadoria e contagem de tempo",
        termo: "Aposentadoria no RGPS (§ 7º)",
        faz: "Requisitos cumulativos: I) 65 anos de idade, se homem, e 62, se mulher, com o tempo mínimo de contribuição da lei; II) 60 anos, se homem, e 55, se mulher, para trabalhadores rurais e quem trabalha em regime de economia familiar (inclusive produtor rural, garimpeiro e pescador artesanal). Nesse caso, a CF não fixa tempo mínimo de contribuição.",
        pista: "§ 8º: o professor que comprove tempo de efetivo exercício do magistério na educação infantil e no ensino fundamental e médio tem a idade reduzida em 5 anos. Pegadinha: a redução é só na idade, não no tempo de contribuição, e não vale para o ensino superior.",
      },
      {
        termo: "Contagem recíproca",
        faz: "§ 9º: para aposentadoria, conta-se reciprocamente o tempo de contribuição entre o RGPS e os regimes próprios, e destes entre si, com compensação financeira. Não importa se o trabalho foi público ou privado, urbano ou rural. § 9º-A: o tempo de serviço militar e o tempo de contribuição ao RGPS ou ao regime próprio também se contam reciprocamente, para inativação militar ou aposentadoria.",
        pista: "§ 14: é vedado contar tempo de contribuição fictício, tanto para conceder benefícios quanto para a contagem recíproca.",
      },
      {
        termo: "Outras regras do art. 201",
        faz: "§ 10: lei complementar pode disciplinar a cobertura de benefícios não programados, inclusive os de acidente do trabalho, atendida ao mesmo tempo pelo RGPS e pelo setor privado. § 11: os ganhos habituais do empregado, a qualquer título, entram no salário para fins de contribuição e de benefício. § 15: lei complementar fixa as regras para acumular benefícios.",
        pista: "§ 16: empregados de consórcios públicos, empresas públicas, sociedades de economia mista e subsidiárias são aposentados compulsoriamente ao atingir a idade máxima do art. 40, § 1º, II (75 anos), desde que cumprido o tempo mínimo de contribuição. Eles são celetistas.",
      },
      {
        termo: "Inclusão previdenciária",
        faz: "§ 12: lei cria sistema especial de inclusão previdenciária, com alíquotas diferenciadas, para trabalhadores de baixa renda, inclusive os informais, e para quem não tem renda própria e se dedica só ao trabalho doméstico na própria casa, se for de família de baixa renda. § 13: a aposentadoria desses segurados é de 1 salário mínimo.",
      },
      {
        parte: "11. Previdência complementar",
        termo: "Previdência privada (art. 202)",
        faz: "Regime de caráter complementar, organizado de forma autônoma em relação ao RGPS, facultativo, baseado em reservas que garantam o benefício contratado e regulado por lei complementar. A pessoa pode ser segurada do RGPS e, além disso, contratar um plano privado.",
        pista: "Entidades abertas: oferecem planos ao público em geral (os planos vendidos em bancos). Entidades fechadas: atendem a um grupo específico, como os empregados de uma empresa, que funciona como patrocinadora; os entes federativos também podem patrocinar planos para os seus servidores.",
      },
      {
        termo: "Regras da previdência privada",
        faz: "§ 2º: contribuições do empregador, benefícios e condições dos planos não integram o contrato de trabalho e, salvo os benefícios concedidos, não integram a remuneração. § 3º: União, Estados, DF, Municípios e suas entidades não podem aportar recursos a entidade de previdência privada, salvo como patrocinador; e, nesse caso, a contribuição normal deles nunca pode passar a do segurado.",
        pista: "§ 4º: lei complementar disciplina a relação entre os entes públicos (e suas autarquias, fundações e empresas) como patrocinadores e as entidades fechadas de previdência.",
      },
      {
        parte: "12. Assistência social",
        termo: "Assistência",
        faz: "Independe de contribuição. Garante um salário mínimo mensal à pessoa com deficiência e ao idoso sem meios de se manter. Art. 203: é prestada a quem dela necessitar. A CF de 1988 foi a primeira a tratar da assistência social, ligada ao objetivo de erradicar a pobreza e a marginalização.",
        pista: "Pegadinhas: a assistência não é “direito de todos” (isso é a saúde), não tem caráter contributivo nem filiação obrigatória, e não garante salário mínimo “ao trabalhador que contribuiu”.",
      },
      {
        termo: "Objetivos da assistência",
        faz: "Art. 203: I) proteção à família, à maternidade, à infância, à adolescência e à velhice; II) amparo às crianças e adolescentes carentes; III) promoção da integração ao mercado de trabalho; IV) habilitação e reabilitação das pessoas com deficiência e sua integração à vida comunitária; V) garantia de um salário mínimo de benefício mensal à pessoa com deficiência e ao idoso que comprovem não ter meios de prover a própria manutenção nem de tê-la provida pela família; VI) redução da vulnerabilidade socioeconômica de famílias em pobreza ou extrema pobreza.",
      },
      {
        termo: "Benefício de prestação continuada",
        faz: "É o benefício do art. 203, V. Não basta ser idoso ou ter deficiência: é preciso provar que nem a pessoa nem a família podem mantê-la. A Lei 8.742/1993 considera incapaz a família com renda mensal por pessoa inferior a 1/4 do salário mínimo.",
        pista: "Para o STF (RE 587.970), o estrangeiro residente no País que cumpra os requisitos também tem direito, pela igualdade do art. 5º. É benefício da assistência, e não da previdência. A habilitação e reabilitação da pessoa com deficiência também é serviço da assistência.",
      },
      {
        termo: "Organização da assistência (art. 204)",
        faz: "Recursos do orçamento da seguridade social, além de outras fontes. Diretrizes: I) descentralização político-administrativa: coordenação e normas gerais na esfera federal; coordenação e execução dos programas nas esferas estadual e municipal e em entidades beneficentes e de assistência social; II) participação da população, por organizações representativas, na formulação das políticas e no controle das ações em todos os níveis.",
        pista: "Parágrafo único: é facultado aos Estados e ao DF (Municípios não) vincular a programa de apoio à inclusão e promoção social até 0,5% da receita tributária líquida. Esse dinheiro não pode pagar: pessoal e encargos sociais; serviço da dívida; qualquer outra despesa corrente não ligada diretamente aos investimentos ou ações apoiados.",
      },
      {
        parte: "13. Meio ambiente e deveres do Poder Público",
        termo: "Meio ambiente",
        faz: "Bem de uso comum do povo. Quem polui responde nas esferas penal e administrativa e ainda repara o dano. Art. 225: todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à sadia qualidade de vida; o Poder Público e a coletividade têm o dever de defendê-lo e preservá-lo para as presentes e futuras gerações.",
        pista: "Alterar ou suprimir espaço protegido só por lei. A CF de 1988 foi a primeira a tratar do meio ambiente. É direito de terceira geração, de titularidade coletiva (STF). Pegadinha: o meio ambiente não é bem de uso especial nem fica sob domínio do Estado.",
      },
      {
        termo: "Aspectos do meio ambiente",
        faz: "Natural (ou físico): solo, água, ar, flora e a interação dos seres vivos com o seu meio. Artificial: o espaço urbano construído. Cultural: patrimônio histórico, artístico, arqueológico, paisagístico e turístico, que tem valor especial. Para a doutrina, o art. 225 protege o meio ambiente natural.",
      },
      {
        termo: "Incumbências do Poder Público (§ 1º)",
        faz: "I) preservar e restaurar os processos ecológicos essenciais e prover o manejo ecológico das espécies e ecossistemas; II) preservar a diversidade e a integridade do patrimônio genético do País e fiscalizar as entidades de pesquisa e manipulação de material genético; III) definir espaços territoriais especialmente protegidos; IV) exigir, na forma da lei, estudo prévio de impacto ambiental, com publicidade, para obra ou atividade potencialmente causadora de significativa degradação; V) controlar a produção, a comercialização e o uso de técnicas, métodos e substâncias que tragam risco à vida e ao meio ambiente; VI) promover a educação ambiental em todos os níveis de ensino e a conscientização pública; VII) proteger a fauna e a flora, vedadas as práticas que ameacem a função ecológica, provoquem extinção de espécies ou submetam animais a crueldade; VIII) manter regime fiscal favorecido para biocombustíveis e hidrogênio de baixa emissão de carbono, por lei complementar, com tributação menor que a dos combustíveis fósseis.",
      },
      {
        termo: "Espaços territoriais protegidos",
        faz: "Devem ser definidos em todas as unidades da Federação. Alteração e supressão só por lei, vedado qualquer uso que comprometa os atributos que justificam a proteção. A criação não exige lei: pode ser feita por outros atos do Poder Público, como decreto (STF, ADI 3.646).",
        pista: "Medida provisória não pode alterar espaço territorial especialmente protegido (STF, ADI 4.717). Pegadinha: “criação, alteração e supressão exigem lei” está errado; só alteração e supressão.",
      },
      {
        termo: "Competência ambiental",
        faz: "Proteger o meio ambiente é competência administrativa comum de todos os entes (art. 23, VI) e competência legislativa concorrente da União, Estados e DF (art. 24, VI). Em assunto de interesse local, o Município pode legislar de forma suplementar (art. 30, I e II).",
        pista: "STF (Tema 970): é constitucional lei municipal que obriga a trocar sacolas plásticas por sacolas biodegradáveis.",
      },
      {
        parte: "14. Animais, responsabilidade e patrimônio nacional",
        termo: "Vaquejada e EC 96/2017",
        faz: "O STF declarou inconstitucional lei estadual que regulava a vaquejada como esporte e cultura (ADI 4983): no conflito entre proteção à fauna e manifestação cultural, prevaleceu o meio ambiente, porque a prática é maus-tratos aos animais. Em reação, a EC 96/2017 diz que não são cruéis as práticas desportivas com animais que sejam manifestações culturais registradas como bem imaterial do patrimônio cultural brasileiro, reguladas por lei específica que garanta o bem-estar dos animais.",
        pista: "A decisão do STF em controle concentrado vincula a Administração e o Judiciário, mas não o Legislativo, que pode legislar em sentido contrário (reação legislativa). O STF só pode derrubar a EC 96/2017 se entender que ela fere cláusula pétrea.",
      },
      {
        termo: "Animais no STF",
        faz: "O STF proibiu o abate de animais apreendidos em situação de maus-tratos (ADPF 640). E, sem norma federal sobre o tema, é constitucional lei estadual que proíbe usar animais em testes de cosméticos, higiene pessoal, perfumes e produtos de limpeza.",
      },
      {
        termo: "Responsabilidade ambiental",
        faz: "§ 3º: condutas lesivas ao meio ambiente sujeitam os infratores, pessoas físicas ou jurídicas, a sanções penais e administrativas, independentemente da obrigação de reparar o dano. É a base da responsabilidade penal da pessoa jurídica por crime ambiental.",
        pista: "STF: a pessoa jurídica pode ser condenada por crime ambiental mesmo que as pessoas físicas da direção sejam absolvidas. É imprescritível a pretensão de reparação civil do dano ambiental (Tema 999). § 2º: quem explora recursos minerais tem de recuperar o meio ambiente degradado, conforme a solução técnica exigida pelo órgão público competente, na forma da lei.",
      },
      {
        termo: "Patrimônio nacional (§ 4º)",
        faz: "A Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal Mato-Grossense e a Zona Costeira são patrimônio nacional. O uso se faz na forma da lei, em condições que assegurem a preservação do meio ambiente, inclusive quanto ao uso dos recursos naturais.",
        pista: "Pegadinhas: essas áreas não são bens da União nem dos Estados, e não são intocáveis (podem ser exploradas, com preservação). O Cerrado e a Caatinga não estão na lista. § 6º: usina com reator nuclear só pode ser instalada em local definido em lei federal.",
      },
      {
        parte: "15. Família",
        termo: "Família",
        faz: "Casamento civil, união estável, família de um só dos pais e união homoafetiva recebem proteção. A família é a base da sociedade e tem especial proteção do Estado (art. 226). A CF adota vários modelos: a família do casamento, a da união estável e a monoparental (qualquer dos pais e seus descendentes).",
        pista: "Filhos têm os mesmos direitos, qualquer que seja a origem. STF: é inconstitucional diferenciar o regime de herança de cônjuge e de companheiro. A união homoafetiva é entidade familiar, pelos princípios da igualdade, liberdade, dignidade e busca da felicidade.",
      },
      {
        termo: "Filiação e adoção",
        faz: "O vínculo de filiação pode ser biológico ou afetivo, sem que um prevaleça sobre o outro. STF: a paternidade socioafetiva, registrada ou não, não impede o reconhecimento do vínculo biológico ao mesmo tempo, com todos os efeitos jurídicos.",
        pista: "Art. 227, § 5º: a adoção é assistida pelo Poder Público, e a lei fixa os casos e condições de adoção por estrangeiros. § 6º: os filhos, havidos ou não do casamento, ou por adoção, têm os mesmos direitos e qualificações, proibidas designações discriminatórias.",
      },
      {
        termo: "Casamento e divórcio",
        faz: "O casamento é civil e a celebração é gratuita; o casamento religioso tem efeito civil, nos termos da lei. Os direitos e deveres da sociedade conjugal são exercidos igualmente pelo homem e pela mulher.",
        pista: "EC 66/2010: o casamento civil pode ser dissolvido pelo divórcio, sem prazo prévio. Antes, exigia-se separação judicial por mais de 1 ano ou separação de fato por mais de 2 anos.",
      },
      {
        termo: "Planejamento familiar e violência",
        faz: "Fundado na dignidade da pessoa humana e na paternidade responsável, o planejamento familiar é livre decisão do casal. O Estado oferece recursos educacionais e científicos, e é vedada qualquer forma coercitiva por instituições oficiais ou privadas (não há controle de natalidade obrigatório).",
        pista: "§ 8º: o Estado assegura a assistência à família na pessoa de cada um dos seus membros, criando mecanismos para coibir a violência nas suas relações. Art. 229: os pais devem assistir, criar e educar os filhos menores; os filhos maiores devem ajudar e amparar os pais na velhice, carência ou enfermidade (reciprocidade).",
      },
      {
        parte: "16. Criança, adolescente, jovem e idoso",
        termo: "Criança, adolescente e jovem",
        faz: "Família, sociedade e Estado devem garantir com prioridade absoluta os direitos da criança, do adolescente e do jovem (art. 227); o jovem entrou pela EC 65/2010. Direitos: vida, saúde, alimentação, educação, lazer, profissionalização, cultura, dignidade, respeito, liberdade e convivência familiar e comunitária, a salvo de negligência, discriminação, exploração, violência, crueldade e opressão.",
        pista: "Menores de 18 anos são penalmente inimputáveis e seguem a lei especial, o ECA (art. 228). Eles não cometem crime, e sim ato infracional, e recebem medidas socioeducativas, e não penas.",
      },
      {
        termo: "Proteção especial (§ 3º)",
        faz: "a) idade mínima de 14 anos para trabalhar, observado o art. 7º, XXXIII (trabalho proibido antes dos 16, salvo como aprendiz a partir dos 14); b) direitos previdenciários e trabalhistas; c) acesso do trabalhador adolescente e jovem à escola; d) pleno e formal conhecimento da atribuição de ato infracional, igualdade na relação processual e defesa técnica por profissional habilitado; e) brevidade, excepcionalidade e respeito à condição de pessoa em desenvolvimento nas medidas privativas de liberdade; f) estímulo do Poder Público (assistência jurídica, incentivos fiscais e subsídios) ao acolhimento, sob guarda, de criança ou adolescente órfão ou abandonado; g) programas de prevenção e atendimento a dependentes de entorpecentes e drogas afins.",
        pista: "§ 4º: a lei punirá severamente o abuso, a violência e a exploração sexual da criança e do adolescente.",
      },
      {
        termo: "Saúde da criança e juventude",
        faz: "O Estado promove programas de assistência integral à saúde da criança, do adolescente e do jovem, admitida a participação de entidades não governamentais, com: aplicação de percentual dos recursos da saúde na assistência materno-infantil; programas de prevenção e atendimento para pessoas com deficiência física, sensorial ou mental e de integração social do adolescente e do jovem com deficiência, eliminando obstáculos arquitetônicos e discriminação.",
        pista: "A lei regula a construção de logradouros e edifícios de uso público e a fabricação de veículos de transporte coletivo, para garantir acesso à pessoa com deficiência. A CF também manda a lei criar o Estatuto da Juventude e o Plano Nacional de Juventude, de duração decenal.",
      },
      {
        termo: "Idoso (art. 230)",
        faz: "Família, sociedade e Estado têm o dever de amparar as pessoas idosas, assegurando sua participação na comunidade, defendendo sua dignidade e bem-estar e garantindo-lhes o direito à vida. Os programas de amparo são executados preferencialmente nos seus lares. Idoso é quem tem 60 anos ou mais (Estatuto da Pessoa Idosa, Lei 10.741/2003).",
        pista: "Aos maiores de 65 anos é garantida a gratuidade dos transportes coletivos urbanos (art. 230, § 2º). Pegadinha: 60 anos para o transporte gratuito está errado.",
      },
      {
        parte: "17. Índios: direitos e terras",
        termo: "Proteção aos índios",
        faz: "A CF de 1934 foi a primeira a proteger os índios (chamados então de “silvícolas”); a de 1988 ampliou a proteção (arts. 231 e 232). A CF não define quem é índio: o Estatuto do Índio (Lei 6.001/1973) fala em pessoa de origem e ascendência pré-colombiana, de grupo étnico com cultura própria, isolada, em vias de integração ou integrada.",
        pista: "Legislar sobre populações indígenas é competência privativa da União (art. 22, XIV). STF: a União e o órgão federal indigenista devem fazer a proteção territorial das terras indígenas mesmo antes da homologação.",
      },
      {
        termo: "Direitos dos índios (art. 231)",
        faz: "São reconhecidos aos índios a organização social, os costumes, as línguas, as crenças e as tradições, e os direitos originários sobre as terras que tradicionalmente ocupam. Cabe à União demarcar essas terras, protegê-las e fazer respeitar todos os seus bens.",
        pista: "Os índios têm a posse das terras; a propriedade é da União (art. 20, XI). São bens públicos de uso especial.",
      },
      {
        termo: "Terras tradicionalmente ocupadas",
        faz: "§ 1º: são as habitadas pelos índios em caráter permanente, as usadas para suas atividades produtivas, as imprescindíveis à preservação dos recursos ambientais necessários ao seu bem-estar e as necessárias à sua reprodução física e cultural, segundo seus usos, costumes e tradições. § 2º: destinam-se à posse permanente dos índios, com usufruto exclusivo das riquezas do solo, dos rios e dos lagos.",
        pista: "§ 4º: são inalienáveis e indisponíveis, e os direitos sobre elas são imprescritíveis. Súmula 650 do STF: terras de aldeamentos extintos não são terras tradicionalmente ocupadas, mesmo que ocupadas por índios em passado remoto.",
      },
      {
        termo: "Quilombolas",
        faz: "Diferente das terras indígenas, as terras dos quilombos não são da União. Art. 68 do ADCT: aos remanescentes das comunidades dos quilombos que estejam ocupando suas terras é reconhecida a propriedade definitiva, e o Estado deve emitir os títulos.",
      },
      {
        parte: "18. Índios: marco temporal, recursos e remoção",
        termo: "Marco temporal (Tema 1.031)",
        faz: "O STF afastou o marco temporal: a demarcação não depende de a comunidade estar ocupando ou disputando a área em 5 de outubro de 1988, nem de conflito persistente na época (renitente esbulho). A demarcação é declaratória do direito originário; a posse indígena é diferente da posse civil. Prevalece a teoria do indigenato: a posse é direito próprio dos povos originários.",
        pista: "Outros pontos da tese: é dever da União demarcar, e áreas reservadas só cabem se a demarcação for absolutamente impossível, ouvida a comunidade; a revisão de demarcação cabe até 5 anos da anterior, provando erro grave e insanável; o laudo antropológico é elemento fundamental; a ocupação indígena é compatível com a proteção ambiental; os povos indígenas têm capacidade civil e postulatória. O particular de boa-fé pode ser indenizado pela União pelas benfeitorias úteis e necessárias e, se o reassentamento for inviável, pela terra nua.",
      },
      {
        termo: "Recursos em terras indígenas",
        faz: "§ 3º: o aproveitamento dos recursos hídricos, incluídos os potenciais energéticos, e a pesquisa e lavra de riquezas minerais em terras indígenas só podem ocorrer com autorização do Congresso Nacional, ouvidas as comunidades afetadas, que têm participação nos resultados da lavra, na forma da lei.",
        pista: "Pegadinha: a autorização é do Congresso Nacional, e não só do Senado. Ouvir as comunidades é obrigatório.",
      },
      {
        termo: "Irremovibilidade (§ 5º)",
        faz: "É vedado remover grupos indígenas de suas terras, salvo: a) ad referendum do Congresso, em catástrofe ou epidemia que ponha em risco a população (remove primeiro e o Congresso referenda depois); b) no interesse da soberania do País, após deliberação do Congresso. Em qualquer caso, o retorno é imediato quando o risco acabar.",
      },
      {
        termo: "Atos nulos e defesa em juízo",
        faz: "§ 6º: são nulos e extintos, sem efeitos jurídicos, os atos de ocupação, domínio e posse das terras indígenas, ou de exploração das riquezas naturais, salvo relevante interesse público da União, segundo lei complementar. A nulidade não gera indenização nem ações contra a União, salvo, na forma da lei, pelas benfeitorias da ocupação de boa-fé.",
        pista: "Art. 232: os índios, suas comunidades e organizações são partes legítimas para ir a juízo defender seus direitos e interesses, e o Ministério Público intervém em todos os atos do processo. Pegadinha: quem intervém é o Ministério Público, e não o Poder Executivo.",
      },
    ],
    cuidado:
      "O benefício de um salário mínimo do art. 203, V, é assistência, e não previdência. Outras pegadinhas: a seguridade é o gênero (saúde, previdência e assistência), e só a previdência é contributiva; contribuição social segue a noventena, e não a anterioridade do exercício; a direção do SUS é única em cada esfera, e não só no Ministério da Saúde; criar espaço protegido não exige lei, mas alterar ou suprimir exige; os biomas do § 4º são patrimônio nacional, e não bens da União; o transporte coletivo urbano gratuito é para maiores de 65 anos; recursos em terra indígena dependem do Congresso Nacional.",
  },
  questoes: [
    {
      topico: "Seguridade social",
      subassunto: "Acesso aos direitos",
      dificuldade: 4,
      raciocinio:
        "Cada área da seguridade tem o seu critério de acesso.",
      enunciado:
        "Uma pessoa desempregada, que nunca contribuiu, foi atendida em hospital público depois de um acidente numa rodovia e não tem meios de se manter. Sobre a seguridade social,",
      alternativas: [
        "todas as áreas exigem contribuição anterior, com exceção do pronto atendimento",
        "a previdência protege todos os que necessitarem, sem exigir contribuição",
        "a saúde é de todos, e somente a previdência exige contribuição",
        "a assistência exige contribuição mínima, e a saúde é paga conforme a renda",
        "a saúde é só de quem contribui",
      ],
      correta: 2,
      explicacao:
        "A saúde é direito de todos (art. 196). A assistência é prestada a quem dela necessitar, independentemente de contribuição (art. 203). A previdência tem caráter contributivo (art. 201).",
      explicacaoErradas:
        "“Todas as áreas exigem contribuição” vale só para a previdência. “Sem exigir contribuição” descreve a assistência. “Contribuição mínima” e “paga conforme a renda” não existem. “Só de quem contribui” nega a saúde universal.",
      pegadinha:
        "Universalidade não quer dizer a mesma regra para as três áreas.",
      conhecimento:
        "A gestão da seguridade é quadripartite: trabalhadores, empregadores, aposentados e Governo (art. 194, VII).",
    },
    {
      topico: "Seguridade social",
      subassunto: "Noventena",
      dificuldade: 5,
      raciocinio:
        "Contribuição social tem uma só espera.",
      enunciado:
        "Uma lei publicada em 1º de dezembro modificou uma contribuição social para a seguridade. Sobre o início da exigência, segundo o art. 195, § 6º,",
      alternativas: [
        "a cobrança só começa em 1º de janeiro do ano seguinte, sem outra espera",
        "a cobrança começa na data da publicação, por ser verba da seguridade",
        "a cobrança respeita as duas regras: o ano seguinte e mais noventa dias",
        "a cobrança começa após trinta dias, salvo se a lei fixar prazo menor",
        "a cobrança espera noventa dias, sem precisar aguardar o ano seguinte",
      ],
      correta: 4,
      explicacao:
        "As contribuições sociais do art. 195 só podem ser exigidas depois de noventa dias da publicação da lei que as instituiu ou modificou. A elas não se aplica a anterioridade do art. 150, III, “b”.",
      explicacaoErradas:
        "“1º de janeiro” aplica a anterioridade anual, afastada pelo § 6º. “Na data da publicação” ignora a noventena. “As duas regras” soma o que a CF separou. “Trinta dias” não existe.",
      pegadinha:
        "Modificar a contribuição também faz contar os noventa dias.",
      conhecimento:
        "Nenhum benefício ou serviço da seguridade pode ser criado, majorado ou estendido sem fonte de custeio total (art. 195, § 5º).",
    },
    {
      topico: "Seguridade social",
      subassunto: "Fontes de custeio",
      dificuldade: 5,
      raciocinio:
        "Procure quem o inciso II deixa de fora.",
      enunciado:
        "Para reforçar o caixa da seguridade, uma lei criou contribuição de 2% sobre as aposentadorias pagas pelo Regime Geral. Essa regra é",
      alternativas: [
        "inválida, pois a CF afasta a contribuição sobre esses benefícios",
        "válida, se a lei respeitar o prazo de noventa dias da publicação",
        "válida, porque o aposentado também integra a sociedade que financia",
        "inválida apenas porque precisava ser criada por uma emenda à CF",
        "válida, se a alíquota for progressiva conforme o valor do benefício",
      ],
      correta: 0,
      explicacao:
        "O art. 195, II, prevê a contribuição do trabalhador e dos demais segurados, sem incidência sobre aposentadoria e pensão do Regime Geral.",
      explicacaoErradas:
        "“Noventa dias” e “alíquota progressiva” não salvam uma base que a CF exclui. “Sociedade que financia” não supera a regra expressa. “Apenas porque precisava” de emenda erra o motivo, que é a vedação do inciso II.",
      pegadinha:
        "A vedação do art. 195, II, fala do Regime Geral. O regime próprio dos servidores tem regra diferente.",
      conhecimento:
        "Outras fontes podem ser criadas por lei, observado o art. 154, I (art. 195, § 4º).",
    },
    {
      topico: "Saúde",
      subassunto: "Agentes de saúde",
      dificuldade: 5,
      raciocinio:
        "Leia a ressalva que a EC 140/2026 trouxe.",
      enunciado:
        "Para cortar gastos, um Município decidiu terceirizar seus agentes de combate às endemias, sem nenhuma emergência em saúde pública. Segundo a CF, após a EC 140/2026, essa decisão é",
      alternativas: [
        "válida, pois cada Município gere o SUS com direção única local",
        "válida, se a empresa contratada tiver fins filantrópicos",
        "inválida, pois esses agentes só podem ser servidores da União",
        "inválida, pois só a emergência em saúde pública permite isso",
        "válida, se o conselho de saúde do Município concordar com ela",
      ],
      correta: 3,
      explicacao:
        "O art. 198, § 4º-A, veda a contratação temporária ou terceirizada desses agentes, salvo emergência em saúde pública, na forma da lei. O inciso IV define a atividade como essencial ao SUS e exclusiva de Estado.",
      explicacaoErradas:
        "“Direção única local” não afasta a vedação. “Fins filantrópicos” é preferência do art. 199, para outro assunto. “Servidores da União” erra: gestores locais admitem por processo seletivo público. “Conselho de saúde” não supre a regra.",
      pegadinha:
        "A admissão desses agentes é por processo seletivo público (art. 198, § 4º).",
      conhecimento:
        "A mesma Emenda trouxe regra própria de aposentadoria para esses agentes.",
    },
    {
      topico: "Saúde",
      subassunto: "Iniciativa privada",
      dificuldade: 5,
      raciocinio:
        "Separe contratar um serviço de dar dinheiro público.",
      enunciado:
        "Um hospital privado com fins lucrativos pediu a um Município uma subvenção para reformar a sede e um contrato para atender pelo SUS. Segundo a CF,",
      alternativas: [
        "os dois pedidos são possíveis, se houver dotação no orçamento",
        "a subvenção é vedada, e o contrato é possível de forma complementar",
        "o contrato é vedado, pois só entidade sem fins lucrativos atua no SUS",
        "os dois pedidos são vedados, pois a saúde é exclusiva do Poder Público",
        "a subvenção é possível, e o contrato depende de autorização do Senado",
      ],
      correta: 1,
      explicacao:
        "O art. 199, § 2º, veda recursos públicos para auxílios ou subvenções a instituições privadas com fins lucrativos. O § 1º permite a participação complementar no SUS, por contrato de direito público ou convênio.",
      explicacaoErradas:
        "“Dotação no orçamento” não afasta a vedação. “Só entidade sem fins lucrativos” transforma preferência em exclusividade. “Exclusiva do Poder Público” contraria o art. 199, caput. “Autorização do Senado” não existe aqui.",
      pegadinha:
        "Entidades filantrópicas e sem fins lucrativos têm preferência, e não exclusividade.",
      conhecimento:
        "É vedado todo tipo de comercialização de órgãos, tecidos, substâncias humanas e sangue (art. 199, § 4º).",
    },
    {
      topico: "Previdência social",
      subassunto: "Filiação",
      dificuldade: 5,
      raciocinio:
        "Separe segurado facultativo de segurado obrigatório.",
      enunciado:
        "Uma servidora efetiva, com regime próprio de previdência, quer pagar o Regime Geral por segurança. À noite, ela também dá aulas em uma escola particular. Sobre esse caso,",
      alternativas: [
        "ela pode ser segurada facultativa do Regime Geral, a seu critério",
        "ela fica fora do Regime Geral, mesmo com o trabalho na escola",
        "ela só entra como segurada obrigatória, pelo trabalho na escola",
        "ela deve deixar o regime próprio para entrar no Regime Geral",
        "ela só entra no Regime Geral se o ente público concordar",
      ],
      correta: 2,
      explicacao:
        "O art. 201, § 5º, veda a filiação como segurado facultativo de quem participa de regime próprio. A atividade privada, porém, gera filiação obrigatória ao Regime Geral em relação a ela.",
      explicacaoErradas:
        "“Segurada facultativa” é justo o que o § 5º veda. “Fica fora” esquece a filiação obrigatória pela atividade privada. “Deixar o regime próprio” e “se o ente público concordar” não são exigidos.",
      pegadinha:
        "A vedação fala do segurado facultativo, e não de quem trabalha também no setor privado.",
      conhecimento:
        "O Regime Geral tem caráter contributivo e filiação obrigatória (art. 201, caput).",
    },
    {
      topico: "Previdência social",
      subassunto: "Idades de aposentadoria",
      dificuldade: 5,
      raciocinio:
        "A EC 140/2026 criou idade própria para uma categoria.",
      enunciado:
        "Uma agente comunitária de saúde tem 58 anos de idade e 25 anos de contribuição e de efetivo exercício na atividade. Quanto ao requisito de idade do Regime Geral, segundo a CF,",
      alternativas: [
        "não o cumpre, pois a idade da mulher é sempre de 62 anos",
        "não o cumpre, pois a regra exige 60 anos para homens e mulheres",
        "não o cumpre, pois a regra própria da categoria exige 30 anos de exercício",
        "cumpre a regra, pois a idade da trabalhadora rural é aplicada a ela",
        "cumpre a regra, pois a idade exigida para ela é de 57 anos",
      ],
      correta: 4,
      explicacao:
        "O art. 201, § 8º-A, incluído pela EC 140/2026, fixa 57 anos para mulher e 60 para homem, com pelo menos 25 anos de contribuição e de efetivo exercício na atividade.",
      explicacaoErradas:
        "“Sempre de 62 anos” esquece a regra própria. “60 anos para homens e mulheres” erra a idade da mulher. “30 anos de exercício” erra o tempo. “Trabalhadora rural” é outra regra, de 55 anos.",
      pegadinha:
        "A regra geral é 65 e 62 anos. A rural é 60 e 55. A do agente é 60 e 57.",
      conhecimento:
        "Nenhum benefício que substitua o rendimento do trabalho do segurado fica abaixo do salário mínimo (art. 201, § 2º).",
    },
    {
      topico: "Assistência social",
      subassunto: "Benefício do art. 203, V",
      dificuldade: 4,
      raciocinio:
        "Veja em qual área da seguridade o benefício está.",
      enunciado:
        "Uma pessoa com deficiência, sem meios de se manter e sem família que possa ajudá-la, nunca contribuiu e pediu ajuda ao Estado. Segundo a CF, ela",
      alternativas: [
        "pode receber um salário mínimo mensal pela assistência social",
        "pode receber meio salário mínimo pela assistência social",
        "só recebe depois de contribuir por quinze anos",
        "pode receber aposentadoria por incapacidade da previdência social",
        "não recebe, pois o benefício se limita às pessoas idosas sem renda",
      ],
      correta: 0,
      explicacao:
        "O art. 203, V, garante um salário mínimo de benefício mensal à pessoa com deficiência e ao idoso que comprovem não ter meios de se manter nem de ser mantidos pela família, conforme a lei.",
      explicacaoErradas:
        "“Meio salário” erra o valor. “Contribuir por quinze anos” contraria o caput do art. 203. “Aposentadoria” é benefício da previdência, que exige contribuição. “Às pessoas idosas” esquece a pessoa com deficiência.",
      pegadinha:
        "Não basta a deficiência ou a idade: é preciso provar a falta de meios.",
      conhecimento:
        "A EC 114/2021 incluiu no art. 203 a redução da vulnerabilidade de famílias em pobreza ou extrema pobreza.",
    },
    {
      topico: "Meio ambiente",
      subassunto: "Espaços protegidos",
      dificuldade: 5,
      raciocinio:
        "Criar e reduzir não têm o mesmo caminho.",
      enunciado:
        "Um decreto criou uma área de proteção ambiental. Anos depois, outro decreto reduziu essa área para liberar uma obra rodoviária. Sobre os dois decretos, segundo o art. 225, § 1º, III,",
      alternativas: [
        "os dois são válidos, porque quem cria pode reduzir pelo mesmo ato",
        "os dois são inválidos, porque criar e reduzir a área exigem lei",
        "o que criou é inválido, e o que reduziu é válido, pois o ato é discricionário",
        "o que criou é válido, e o que reduziu é inválido, pois a redução exige lei",
        "o que reduziu é válido, se a obra for de interesse público federal",
      ],
      correta: 3,
      explicacao:
        "O art. 225, § 1º, III, exige lei para alterar ou suprimir espaços especialmente protegidos. A CF não faz essa exigência para a criação, que pode vir por decreto.",
      explicacaoErradas:
        "“Quem cria pode reduzir” ignora a exigência de lei. “Criar e reduzir exigem lei” vai além do texto. “O que criou é inválido” inverte a regra. “Interesse público federal” não dispensa a lei.",
      pegadinha:
        "A CF fala em alteração e supressão, e não em criação.",
      conhecimento:
        "O estudo prévio de impacto ambiental é exigido para obra potencialmente causadora de significativa degradação, com publicidade (art. 225, § 1º, IV).",
    },
    {
      topico: "Meio ambiente",
      subassunto: "Responsabilidade ambiental",
      dificuldade: 5,
      raciocinio:
        "As esferas se somam, e a pessoa jurídica também responde.",
      enunciado:
        "Na fiscalização em uma rodovia federal, a PRF flagrou o caminhão de uma empresa levando madeira ilegal da Floresta Amazônica. Sobre a responsabilidade pelo dano,",
      alternativas: [
        "só o motorista responde, pois pessoa jurídica não sofre sanção penal",
        "a empresa só responde se pagar a multa e recusar a reparação do dano",
        "a empresa responde penal e administrativamente e repara o dano",
        "a reparação do dano afasta as sanções penais e as administrativas",
        "a empresa só repara o dano civil",
      ],
      correta: 2,
      explicacao:
        "O art. 225, § 3º, sujeita pessoas físicas ou jurídicas a sanções penais e administrativas, independentemente da obrigação de reparar o dano. A Floresta Amazônica é patrimônio nacional (§ 4º).",
      explicacaoErradas:
        "“Só o motorista” e “só repara o dano civil” contrariam a responsabilidade da pessoa jurídica. “Pagar a multa e recusar a reparação” cria condição sem base. “Afasta as sanções” ignora a independência das esferas.",
      pegadinha:
        "O Cerrado e a Caatinga não estão na lista do art. 225, § 4º.",
      conhecimento:
        "Quem explora recursos minerais fica obrigado a recuperar o ambiente degradado, conforme solução técnica exigida pelo órgão público (art. 225, § 2º).",
    },
    {
      topico: "Família",
      subassunto: "Filiação",
      dificuldade: 5,
      raciocinio:
        "O STF não fez um vínculo prevalecer sobre o outro.",
      enunciado:
        "Uma criança foi registrada e criada pelo pai afetivo. Tempos depois, ela descobriu quem é o pai biológico e pediu o reconhecimento do vínculo. Segundo o STF,",
      alternativas: [
        "o vínculo afetivo impede o reconhecimento do biológico",
        "os dois vínculos podem coexistir, com os efeitos próprios de cada um",
        "o vínculo biológico sempre prevalece e apaga o registro do pai afetivo",
        "o vínculo biológico tem só efeitos morais, sem qualquer efeito patrimonial",
        "o pedido depende da concordância do pai que está no registro civil",
      ],
      correta: 1,
      explicacao:
        "No Tema 622, o STF fixou que a paternidade socioafetiva, registrada ou não, não impede o vínculo concomitante baseado na origem biológica, com os efeitos jurídicos próprios.",
      explicacaoErradas:
        "“Impede o reconhecimento” contraria a tese. “Sempre prevalece” também: não há hierarquia entre os vínculos. “Só efeitos morais” retira os efeitos jurídicos. “Concordância do pai” não é requisito.",
      pegadinha:
        "A CF proíbe designações discriminatórias relativas à filiação (art. 227, § 6º).",
      conhecimento:
        "Pais devem assistir, criar e educar os filhos menores. Filhos maiores devem amparar os pais na velhice, carência ou enfermidade (art. 229).",
    },
  ],
};

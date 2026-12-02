import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-b-08",
  resumo: {
    ideia:
      "A Lei 8.112 é o estatuto dos servidores federais. Aqui valem as formas de entrar e sair do cargo, as vantagens, as licenças e o direito de petição, com muitos prazos. Estude também o regime disciplinar (deveres, proibições e penalidades), o processo disciplinar (sindicância e PAD) e a seguridade social do servidor.",
    itens: [
      {
        parte: "1. Noções: a quem se aplica a Lei 8.112",
        termo: "Servidor, cargo, emprego e função",
        faz: "Servidor público é espécie de agente administrativo (ao lado do empregado público e do temporário). Cargo público é o conjunto de atribuições e responsabilidades previstas na estrutura organizacional que devem ser cometidas a um servidor (Lei 8.112, art. 3º); existe só nas pessoas de direito público, com vínculo estatutário (legal, não contratual), e pode ser efetivo (com concurso) ou em comissão (livre nomeação e exoneração). Emprego público: vínculo contratual pela CLT, mas com regras públicas, como o concurso. Função pública: conjunto de atribuições sem cargo ou emprego: função de confiança (só para efetivos, criada por lei) ou contratação temporária (regime especial; na União, Lei 8.745/1993).",
      },
      {
        termo: "Alcance da Lei 8.112",
        faz: "Regula os servidores públicos civis da União, das autarquias e das fundações públicas federais, efetivos ou comissionados. Não vale para estados, DF e municípios (cada ente tem seu estatuto), nem para militares, nem para empregados públicos de empresas públicas e sociedades de economia mista (CLT). Suas regras vêm da lei e podem ser alteradas por lei, sem direito adquirido a regime jurídico.",
      },
      {
        parte: "2. Provimento: nomeação e promoção",
        termo: "Provimento e vacância",
        faz: "Promoção e readaptação são as duas hipóteses que aparecem nas duas listas. Provimento é o ato que designa a pessoa para ocupar o cargo. As 7 formas (art. 8º): nomeação (a única originária) e as derivadas: promoção, readaptação, reversão, aproveitamento, reintegração e recondução. Ascensão e transferência foram revogadas por serem inconstitucionais (passavam o servidor para outra carreira sem concurso; Súmula Vinculante 43).",
        pista: "A posse em outro cargo inacumulável também é, ao mesmo tempo, vacância de um cargo e provimento de outro.",
      },
      {
        termo: "Nomeação",
        faz: "Única forma de provimento originário: não depende de vínculo anterior com o cargo. Mesmo quem já é servidor e passa em concurso para outro cargo (exemplo: analista que vira auditor no mesmo órgão) tem provimento originário, porque a causa é o novo concurso. Pode ser para cargo efetivo (com concurso) ou em comissão (sem concurso). É ato unilateral e dá ao nomeado direito à posse; o vínculo só se aperfeiçoa com a posse. Servidor efetivo que assume função de confiança é “designado”, não nomeado.",
      },
      {
        termo: "Concurso na Lei 8.112 (arts. 11 e 12)",
        faz: "Concurso de provas ou de provas e títulos, podendo ser em duas etapas conforme a lei e o regulamento do cargo; validade de até 2 anos, prorrogável uma única vez por igual período. Na esfera federal, não se abre novo concurso enquanto houver candidato aprovado em concurso anterior com prazo de validade não expirado (art. 12, § 2º).",
      },
      {
        termo: "Promoção",
        faz: "Provimento derivado vertical: o servidor passa a cargo mais elevado dentro da mesma carreira (exemplo: do nível A para o nível B, por antiguidade ou merecimento). É a única forma vertical aceita, porque fica na carreira do concurso. A promoção não interrompe o tempo de exercício, que é contado no novo posicionamento a partir da publicação do ato (art. 17). É ao mesmo tempo provimento (cargo novo) e vacância (cargo anterior).",
      },
      {
        parte: "3. Readaptação e as 4 formas de reingresso",
        termo: "Readaptação (art. 24)",
        faz: "O servidor sofreu limitação física ou mental, verificada em inspeção médica, e passa a cargo com atribuições e responsabilidades compatíveis com a limitação. É provimento derivado horizontal (sem subir nem descer): cargo de atribuições afins, respeitados a habilitação exigida, o nível de escolaridade e a equivalência de vencimentos. Sem cargo vago, o servidor exerce as atribuições como excedente, até surgir vaga. Se for julgado incapaz para o serviço público, é aposentado.",
      },
      {
        termo: "Reversão (art. 25)",
        faz: "Retorno à atividade do servidor aposentado. Ele deixa de receber os proventos e passa a receber a remuneração do cargo, com as vantagens pessoais que tinha antes de se aposentar. De ofício: quando junta médica oficial declarar insubsistentes os motivos da aposentadoria por invalidez; é ato vinculado, vale mesmo para quem não era estável, e, se o cargo estiver ocupado, o servidor atua como excedente.",
        pista: "Não pode reverter o aposentado que já completou 70 anos (art. 27).",
      },
      {
        termo: "Reversão a pedido",
        faz: "É discricionária (no interesse da Administração) e exige 5 requisitos: 1) pedido do servidor; 2) aposentadoria voluntária; 3) servidor estável quando na atividade; 4) aposentadoria nos 5 anos anteriores ao pedido; 5) cargo vago (aqui não há excedente). Mesmo cumprindo tudo, o pedido pode ser negado. O servidor que volta só terá a aposentadoria recalculada com base nas novas regras se ficar pelo menos 5 anos no cargo.",
      },
      {
        termo: "Aproveitamento (arts. 30 a 32)",
        faz: "Retorno do servidor estável que estava em disponibilidade (cargo extinto ou declarado desnecessário, com remuneração proporcional ao tempo de serviço; CF, art. 41, § 3º), em cargo de atribuições e vencimentos compatíveis com o anterior. É obrigatório: se o servidor não entrar em exercício no prazo legal, o aproveitamento fica sem efeito e a disponibilidade é cassada, salvo doença comprovada por junta médica oficial.",
      },
      {
        termo: "Reintegração (art. 28)",
        faz: "Reinvestidura do servidor estável no cargo anterior (ou no cargo resultante da sua transformação), quando a demissão é invalidada por decisão administrativa ou judicial, com ressarcimento de todas as vantagens. Os efeitos são retroativos: ele recebe inclusive o que deixou de ganhar no período em que ficou fora. Se o cargo foi extinto, fica em disponibilidade.",
      },
      {
        termo: "Recondução (art. 29)",
        faz: "Retorno do servidor estável ao cargo anteriormente ocupado. Hipóteses: 1) reintegração do antigo ocupante do cargo (quem estava no lugar volta ao cargo de origem, sem indenização; se não for estável, é exonerado); 2) inabilitação em estágio probatório de outro cargo; 3) pela jurisprudência do STF, também a pedido do servidor, durante o estágio probatório no novo cargo (desistência). Se o cargo de origem estiver ocupado, o servidor é aproveitado em outro.",
        pista: "Só o estável é reconduzido. Diferença: a reintegração traz indenização; a recondução, não.",
      },
      {
        parte: "4. Posse: requisitos e prazos",
        termo: "Posse e exercício",
        faz: "A posse ocorre em até 30 dias da publicação da nomeação e pode ser por procuração específica; sem posse no prazo, a nomeação fica sem efeito. Depois da posse, o servidor tem 15 dias para entrar em exercício; se não entrar, é exonerado (arts. 13 e 15). Sem posse, o vínculo nem se formou: não há exoneração, demissão nem anulação, só a perda de efeito do ato. Se o nomeado estiver de licença ou afastado, os 30 dias contam do fim do impedimento.",
        pista: "Só há posse no provimento por nomeação.",
      },
      {
        termo: "Natureza da posse",
        faz: "A nomeação (provimento) é ato unilateral e diz respeito ao cargo; a posse (investidura) é ato bilateral, depende da aceitação do nomeado e aperfeiçoa o vínculo: só então a pessoa é servidor público. A posse se dá com a assinatura do termo, onde constam atribuições, deveres, responsabilidades e direitos do cargo, que não podem ser alterados por nenhuma das partes, salvo atos de ofício previstos em lei (art. 13).",
      },
      {
        termo: "Requisitos básicos para a investidura (art. 5º)",
        faz: "1) nacionalidade brasileira; 2) gozo dos direitos políticos; 3) quitação com as obrigações militares e eleitorais; 4) nível de escolaridade exigido para o cargo; 5) idade mínima de 18 anos; 6) aptidão física e mental. A lei pode fixar outros requisitos, conforme as atribuições do cargo. Universidades e instituições de pesquisa científica e tecnológica federais podem prover cargos com professores, técnicos e cientistas estrangeiros. Às pessoas com deficiência se reservam até 20% das vagas, em cargo compatível com a deficiência.",
      },
      {
        termo: "Documentos e exame médico da posse",
        faz: "Na posse, o nomeado apresenta declaração de bens e valores que constituem seu patrimônio e declaração sobre o exercício ou não de outro cargo, emprego ou função pública (art. 13, § 5º). A aptidão física e mental é verificada em inspeção médica oficial: só é empossado quem for julgado apto (art. 14). O diploma é exigido na posse, não na inscrição do concurso.",
      },
      {
        parte: "5. Exercício, tempo de serviço e jornada",
        termo: "Exercício (art. 15)",
        faz: "É o efetivo desempenho das atribuições do cargo ou da função de confiança. Sequência de quem ingressa: nomeação, posse e exercício. Só com o exercício começa a contar o tempo de serviço, base da remuneração, das férias e da estabilidade. Cargo: 15 dias da posse para entrar em exercício, sob pena de exoneração. Função de confiança: o exercício começa na data da publicação da designação (salvo licença ou afastamento, quando conta do fim do impedimento); se não entrar em exercício, a designação fica sem efeito (não há exoneração).",
      },
      {
        termo: "Exercício em outro município (art. 18)",
        faz: "Quem for removido, redistribuído, requisitado, cedido ou posto em exercício provisório em outro município tem no mínimo 10 e no máximo 30 dias, contados da publicação do ato, para retomar as atribuições, já incluído o tempo de deslocamento. Se estiver de licença ou afastado, o prazo conta do fim do impedimento. O servidor pode abrir mão desses prazos.",
      },
      {
        termo: "Tempo de serviço",
        faz: "Conta a partir do exercício. Serve, por exemplo, para calcular a remuneração na disponibilidade; para aposentadoria e pensão, conta o tempo de contribuição. Na esfera federal, não há mais adicional por tempo de serviço (anuênio ou quinquênio): o art. 67 foi revogado, e só quem já tinha o direito antes de 8/3/1999 continua recebendo, sem novas aquisições. Estados, DF e municípios podem prever esse adicional nas suas leis.",
      },
      {
        termo: "Jornada (art. 19)",
        faz: "Máximo de 8 horas diárias e 40 horas semanais (para os trabalhadores em geral, a CF fala em 44 horas). Leis especiais podem fixar jornadas diferentes (exemplo: plantões de médicos). Quem ocupa cargo em comissão ou função de confiança fica em regime de dedicação integral e pode ser convocado sempre que houver interesse da Administração.",
      },
      {
        termo: "Horário especial (art. 98)",
        faz: "1) Servidor estudante: quando o horário escolar for incompatível com o da repartição, sem prejuízo do cargo, com compensação de horário. 2) Servidor com deficiência, comprovada a necessidade por junta médica oficial: sem compensação. 3) Servidor com cônjuge, filho ou dependente com deficiência: também sem compensação. 4) Servidor que atua como instrutor de curso ou em banca examinadora de concurso: com compensação em até 1 ano.",
      },
      {
        parte: "6. Estágio probatório",
        termo: "Estágio probatório",
        faz: "Avalia assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade (Lei 8.112, art. 20). O servidor nomeado para cargo efetivo é avaliado, desde a entrada em exercício, quanto à aptidão e à capacidade para aquele cargo. 4 meses antes do fim do estágio, a avaliação de desempenho, feita por comissão criada para isso, é submetida à homologação da autoridade competente.",
        pista: "A lei ainda fala em 24 meses, mas vale o prazo de 3 anos da estabilidade (CF, art. 41). O STF entende que a EC 19/1998, ao elevar o prazo da estabilidade para 3 anos, elevou também o do estágio probatório.",
      },
      {
        termo: "Estágio probatório x estabilidade",
        faz: "O estágio é do cargo: a cada novo cargo efetivo, novo estágio. A estabilidade é do serviço público: é adquirida uma vez no ente. Por isso, o servidor federal já estável que toma posse em outro cargo federal faz novo estágio, mas continua estável. Reprovado no estágio: se já era estável, é reconduzido ao cargo anterior; se não era, é exonerado. A exoneração por reprovação não é penalidade; já a falta grave no estágio pode levar à demissão.",
      },
      {
        termo: "Licenças e afastamentos no estágio (art. 20, §§ 4º e 5º)",
        faz: "Podem ser concedidos: licença por doença em pessoa da família, por afastamento do cônjuge, para o serviço militar e para atividade política; afastamento para mandato eletivo, para estudo ou missão no exterior, para servir em organismo internacional e para curso de formação; além das licenças da seguridade (gestante, adotante, paternidade, saúde, acidente em serviço). Não podem: licença para capacitação, para tratar de interesses particulares, para mandato classista, e afastamento para pós-graduação no país.",
        pista: "O estágio fica suspenso (e é retomado depois) na licença por doença em pessoa da família, na licença para acompanhar o cônjuge (sem remuneração), na licença para atividade política, no afastamento para organismo internacional e no curso de formação.",
      },
      {
        termo: "Cargos e funções no estágio (art. 20, § 3º)",
        faz: "O servidor em estágio probatório pode exercer cargo em comissão ou função de direção, chefia ou assessoramento no seu órgão. Só pode ser cedido a outro órgão para ocupar cargos de natureza especial ou cargos em comissão de nível mais alto (na lei, os níveis 6, 5 e 4 do antigo grupo DAS, ou equivalentes).",
      },
      {
        termo: "Estágio probatório: jurisprudência",
        faz: "1) A exoneração por reprovação não é sanção, mas exige processo com contraditório e ampla defesa. Súmula 21 do STF: funcionário em estágio probatório não pode ser exonerado nem demitido sem inquérito ou sem as formalidades legais de apuração de sua capacidade. 2) Participar de greve não é inassiduidade para reprovar no estágio probatório (STF, RE 226.966). 3) Extinto o cargo durante o estágio, o servidor é exonerado; se não for estável por outro cargo, nem vai para a disponibilidade.",
      },
      {
        parte: "7. Vacância: exoneração e demissão",
        termo: "Hipóteses de vacância (art. 33)",
        faz: "Exoneração (não é pena; a pedido ou de ofício); demissão (pena por falta grave); promoção (vaga o cargo inferior); readaptação (vaga o cargo anterior); aposentadoria (pode haver reversão depois); posse em outro cargo inacumulável (o servidor pede a vacância); falecimento. A vacância pode vir de ato (exoneração) ou de fato (falecimento). Promoção, readaptação e posse em cargo inacumulável são, ao mesmo tempo, provimento de outro cargo. Remoção e redistribuição não são vacância: são deslocamentos.",
      },
      {
        termo: "Exoneração (arts. 34 e 35)",
        faz: "Cargo efetivo: a pedido ou de ofício. De ofício quando: 1) não satisfeitas as condições do estágio probatório; 2) tendo tomado posse, o servidor não entra em exercício no prazo. Cargo em comissão e função de confiança: a juízo da autoridade competente (ato discricionário, que dispensa motivação) ou a pedido. A exoneração por reprovação no estágio exige processo com contraditório.",
      },
      {
        termo: "Outras exonerações (pela CF)",
        faz: "Duas alcançam o servidor estável: 1) insuficiência de desempenho, na forma de lei complementar (art. 41, § 1º, III); 2) excesso de despesa com pessoal (art. 169, § 4º). E duas alcançam o não estável: 3) extinção do cargo que ocupa; 4) reintegração do antigo ocupante do cargo (art. 41, § 2º).",
      },
      {
        termo: "Exoneração x demissão",
        faz: "Exoneração: não é sanção e alcança efetivos e comissionados. Demissão: é sanção por infração funcional prevista na Lei 8.112 e alcança só efetivos (o comissionado que comete falta grave sofre destituição do cargo em comissão). Em qualquer caso, quem for demitido, exonerado ou tiver aposentadoria ou disponibilidade cassada e estiver em débito com o erário tem 60 dias para quitar; se não quitar, o débito vai para a dívida ativa (art. 47).",
      },
      {
        parte: "8. Deslocamento: remoção, redistribuição e substituição",
        termo: "Remoção e redistribuição",
        faz: "Remoção desloca o servidor dentro do mesmo quadro, de ofício ou a pedido. Independe do interesse da Administração quando é para acompanhar cônjuge servidor deslocado de ofício, por saúde (com junta médica) ou por processo seletivo (art. 36). Redistribuição desloca o cargo efetivo para outro órgão do mesmo Poder (art. 37). Nenhuma das duas é provimento ou vacância: o servidor continua no mesmo cargo.",
        pista: "Remoção move o servidor; redistribuição move o cargo.",
      },
      {
        termo: "Modalidades de remoção (art. 36)",
        faz: "Remoção é o deslocamento para outra unidade do mesmo quadro, com ou sem mudança de sede. 1) De ofício, no interesse da Administração. 2) A pedido, a critério da Administração. 3) A pedido, para outra localidade, independentemente do interesse da Administração (ato vinculado, sempre com mudança de sede): a) para acompanhar cônjuge ou companheiro, também servidor civil ou militar de qualquer Poder e de qualquer ente, deslocado no interesse da Administração; b) por saúde do servidor, do cônjuge, do companheiro ou de dependente que viva às suas expensas e conste do assentamento funcional, comprovada por junta médica oficial; c) por processo seletivo, quando houver mais interessados que vagas.",
      },
      {
        termo: "Remoção: detalhes",
        faz: "1) Só o removido de ofício recebe ajuda de custo; o removido a pedido, não (art. 53, § 3º). 2) Remoção não é transferência: a transferência (passar a cargo de outra carreira) foi julgada inconstitucional e revogada pela Lei 9.527/1997. 3) A Lei Maria da Penha (Lei 11.340/2006, art. 9º, § 2º, I) garante à servidora em situação de violência doméstica e familiar prioridade na remoção, quando o juiz determinar. 4) STF: a posse do cônjuge em cargo público em outra cidade não dá direito à remoção para acompanhá-lo, porque ele não foi deslocado no interesse da Administração.",
      },
      {
        termo: "Redistribuição (art. 37)",
        faz: "Deslocamento de cargo efetivo, ocupado ou vago, no quadro geral de pessoal, para outro órgão ou entidade do mesmo Poder, com prévia apreciação do órgão central do SIPEC. Sempre de ofício, nunca a pedido, e nunca de cargo em comissão. Requisitos: interesse da Administração; equivalência de vencimentos; manutenção da essência das atribuições; vinculação entre os graus de responsabilidade e complexidade; mesmo nível de escolaridade, especialidade ou habilitação; compatibilidade entre as atribuições do cargo e as finalidades do órgão.",
        pista: "Serve para ajustar lotação e força de trabalho, inclusive na reorganização, extinção ou criação de órgão. Extinto o cargo ou declarado desnecessário, o servidor estável que não for redistribuído fica em disponibilidade até o aproveitamento.",
      },
      {
        termo: "Substituição",
        faz: "É automática e cumulativa. A retribuição só vem em afastamento acima de 30 dias, pelos dias que excederem. Têm substitutos (indicados no regimento interno ou designados pelo dirigente máximo) os ocupantes de cargo ou função de direção ou chefia e de cargo de natureza especial (art. 38); vale também para titulares de unidades de assessoria (art. 39). O substituto assume sem prejuízo do próprio cargo, nos afastamentos, impedimentos legais ou regulamentares do titular e na vacância, e deve optar pela remuneração de um deles no período.",
      },
      {
        parte: "9. Vencimento, remuneração e descontos",
        termo: "Vencimento e remuneração (arts. 40 e 41)",
        faz: "Vencimento é a retribuição em dinheiro pelo exercício do cargo, com valor fixado em lei. Remuneração é o vencimento mais as vantagens permanentes previstas em lei. Vantagens transitórias (como as diárias) não entram na remuneração. Provento é o que recebe o aposentado; pensão é o que recebem os dependentes do servidor falecido. É proibido prestar serviço gratuito, salvo nos casos previstos em lei (art. 4º).",
      },
      {
        termo: "Garantias da remuneração (art. 41, §§ 3º a 5º)",
        faz: "1) O vencimento do cargo efetivo, somado às vantagens permanentes, é irredutível. 2) Cargos de atribuições iguais ou parecidas têm isonomia de vencimentos, ressalvadas as vantagens individuais e as ligadas à natureza ou ao local do trabalho. 3) Nenhum servidor recebe remuneração menor que o salário mínimo; o vencimento básico pode ser menor, porque a garantia vale para o total (Súmula Vinculante 16).",
      },
      {
        termo: "Descontos e consignação (art. 45)",
        faz: "Nenhum desconto incide sobre a remuneração ou o provento sem imposição legal ou mandado judicial. Com autorização do servidor, pode haver consignação em folha a favor de terceiros (exemplo: empréstimo consignado), a critério da Administração e nos limites do regulamento.",
      },
      {
        termo: "Reposição ao erário (art. 46)",
        faz: "O servidor ativo, aposentado ou pensionista é avisado antes e paga em até 30 dias; a pedido, pode parcelar, e cada parcela é de no mínimo 10% da remuneração, provento ou pensão. Se o pagamento indevido aconteceu no mês anterior ao do processamento da folha, a reposição é imediata e em parcela única. Valores recebidos por liminar, tutela antecipada ou sentença depois revogada ou rescindida são devolvidos com atualização até a data da reposição.",
      },
      {
        termo: "Boa-fé e impenhorabilidade (art. 48)",
        faz: "1) Súmula 249 do TCU: não se devolve o que foi recebido de boa-fé por erro escusável de interpretação de lei pelo órgão, pela presunção de legalidade do ato e pelo caráter alimentar da verba (o STF decidiu no mesmo sentido). 2) STJ: se o erro foi operacional ou de cálculo (e não de interpretação da lei), devolve-se, salvo se o servidor provar boa-fé objetiva, ou seja, que não tinha como perceber o erro. 3) Vencimento, remuneração e provento não sofrem arresto, sequestro nem penhora, salvo para pagar pensão alimentícia fixada por decisão judicial.",
      },
      {
        termo: "Vantagens (arts. 49 e 50)",
        faz: "Além do vencimento, o servidor pode receber: 1) indenizações, que nunca se incorporam ao vencimento nem ao provento; 2) gratificações e 3) adicionais, que se incorporam nos casos e condições da lei. Uma vantagem não entra no cálculo de outro acréscimo com o mesmo título ou fundamento (proibido o efeito cascata). Lista do art. 61: retribuição por função de direção, chefia e assessoramento; gratificação natalina; adicional de insalubridade, periculosidade ou penosidade; adicional de serviço extraordinário; adicional noturno; adicional de férias; gratificação por encargo de curso ou concurso; outros ligados ao local ou à natureza do trabalho.",
      },
      {
        parte: "10. Indenizações",
        termo: "Indenizações",
        faz: "Ajuda de custo, diárias, transporte e auxílio-moradia (art. 51). Não se incorporam ao vencimento nem ao provento. Valores e condições ficam no regulamento (art. 52). Como são eventuais, não refletem em outras parcelas da remuneração nem na previdência.",
      },
      {
        termo: "Ajuda de custo (art. 53)",
        faz: "Cobre as despesas de instalação do servidor que, no interesse do serviço, passa a ter exercício em nova sede, com mudança permanente de domicílio. A Administração também paga o transporte do servidor e da família (passagem, bagagem e bens pessoais). Se o servidor morrer na nova sede, a família recebe ajuda de custo e transporte para a localidade de origem, dentro de 1 ano do óbito. Também recebe quem, sem ser servidor da União, é nomeado para cargo em comissão com mudança de domicílio (art. 56).",
      },
      {
        termo: "Ajuda de custo: limites e vedações",
        faz: "1) Valor: até 3 remunerações do servidor (art. 54). 2) Não cabe na remoção a pedido, nem na remoção a pedido para acompanhar cônjuge, por saúde ou por processo seletivo (art. 53, § 3º). 3) Não cabe a quem se afasta do cargo ou volta a ele por causa de mandato eletivo (art. 55). 4) Se o cônjuge ou companheiro também é servidor e vai ter exercício na mesma sede, é proibido o pagamento em dobro. 5) Quem não se apresentar na nova sede em 30 dias, sem justificativa, devolve o valor (art. 57).",
      },
      {
        termo: "Diárias (arts. 58 e 59)",
        faz: "Para o servidor que se afasta da sede a serviço, de forma eventual ou transitória, no país ou no exterior: cobrem pousada, alimentação e locomoção urbana. Meia diária: quando o deslocamento não exige pernoite ou quando a União custeia as despesas por outro meio. Não há diária: 1) se o deslocamento é exigência permanente do cargo; 2) dentro da mesma região metropolitana, aglomeração urbana ou microrregião (inclusive de países vizinhos), salvo se houver pernoite. Quem recebe diária e não se afasta devolve tudo em 5 dias; se voltar antes, devolve o que sobrou no mesmo prazo.",
      },
      {
        termo: "Indenização de transporte (art. 60)",
        faz: "Para o servidor que, por opção e no interesse da Administração, usa meio de locomoção próprio em serviços externos inerentes ao cargo. O valor é diário (Decreto 3.184/1999) e não é pago nos dias de ausência ou afastamento.",
      },
      {
        termo: "Auxílio-moradia (art. 60-A)",
        faz: "Ressarcimento das despesas com aluguel de moradia ou hospedagem em hotel, pago em até 1 mês depois da comprovação. Continua sendo pago por 1 mês depois de falecimento, exoneração, oferta de imóvel funcional ou compra de imóvel (art. 60-E).",
      },
      {
        termo: "Auxílio-moradia: requisitos e valor (arts. 60-B e 60-D)",
        faz: "Requisitos, entre outros: 1) não haver imóvel funcional disponível; 2) o cônjuge ou companheiro não ocupar imóvel funcional; 3) o servidor ou o cônjuge não ser nem ter sido dono de imóvel no município do novo cargo nos 12 meses anteriores à nomeação; 4) ninguém que more com o servidor receber o auxílio; 5) a mudança ser para ocupar cargo em comissão ou função de confiança de nível mais alto (na lei, DAS 4, 5 e 6), de Natureza Especial, de Ministro de Estado ou equivalente; 6) o deslocamento não ter sido por mudança de lotação nem por nomeação para cargo efetivo. Valor: até 25% do valor do cargo ocupado, sem passar de 25% da remuneração de Ministro de Estado.",
      },
      {
        parte: "11. Gratificações e adicionais",
        termo: "Retribuição por função de confiança (arts. 62 e 62-A)",
        faz: "Paga ao servidor efetivo que exerce função de direção, chefia ou assessoramento, cargo em comissão ou de Natureza Especial. Hoje não se incorpora: só é recebida enquanto durar o exercício. Quem incorporou antes da mudança da lei mantém a parcela como VPNI (vantagem pessoal nominalmente identificada), corrigida só pela revisão geral.",
      },
      {
        termo: "Gratificação natalina",
        faz: "1/12 da remuneração de dezembro por mês de exercício. Fração de 15 dias ou mais conta como mês inteiro. Exemplo: quem entrou em exercício em 1º de julho recebe 6/12 da remuneração de dezembro. É o 13º do servidor, pago até o dia 20 de dezembro (art. 64). O exonerado recebe proporcional aos meses de exercício, calculada sobre a remuneração do mês da exoneração (art. 65). Não entra no cálculo de nenhuma outra vantagem (art. 66).",
      },
      {
        termo: "Insalubridade e periculosidade",
        faz: "Não se somam: o servidor opta por um. O direito acaba quando o risco é eliminado. Insalubridade: trabalho habitual em local que põe a saúde em risco (exemplo: hospital); 5%, 10% ou 20% do vencimento do cargo efetivo, conforme o grau mínimo, médio ou máximo. Periculosidade: contato permanente com substâncias ou elementos que põem a vida em risco (exemplo: eletricidade); 10% do vencimento (Lei 8.270/1991, art. 12). A servidora gestante ou lactante é afastada dessas atividades e trabalha em local salubre enquanto durar a gestação e a lactação (art. 69). Quem opera com raios X ou substâncias radioativas faz exames médicos a cada 6 meses (art. 72).",
      },
      {
        termo: "Adicional de penosidade (art. 71)",
        faz: "Previsto para quem trabalha em zonas de fronteira ou em localidades cujas condições de vida o justifiquem, conforme regulamento. Parte da doutrina entende que hoje ele só é pago quando lei específica prevê. Exemplo: a Lei 12.855/2013 criou indenização para carreiras que atuam em localidades estratégicas de fronteira, entre elas a de policial rodoviário federal.",
      },
      {
        termo: "Hora extra e noturno",
        faz: "Extra: 50%, até 2 horas por jornada. Noturno: 22h às 5h, 25%, hora de 52 minutos e 30 segundos. O serviço extraordinário só é permitido em situações excepcionais e temporárias (art. 74). Exemplo com hora normal de R$ 20: a hora extra vale R$ 30; se for noturna, somam-se mais 25% sobre R$ 30 (R$ 7,50), total de R$ 37,50.",
        pista: "Na hora extra noturna, os 25% incidem sobre o valor já aumentado em 50%.",
      },
      {
        termo: "Adicional de férias (art. 76)",
        faz: "1/3 da remuneração do período de férias, pago sem precisar pedir. Se o servidor exerce função de confiança ou ocupa cargo em comissão, essa vantagem entra no cálculo. Se as férias forem parceladas, o adicional é pago inteiro no primeiro período.",
      },
      {
        termo: "Gratificação por encargo de curso ou concurso (art. 76-A)",
        faz: "Paga ao servidor que, de forma eventual: 1) é instrutor em curso de formação, desenvolvimento ou treinamento da administração federal; 2) participa de banca examinadora ou comissão (prova oral, análise de currículo, correção de discursiva, elaboração de questões, julgamento de recursos); 3) participa da logística de concurso, quando isso não for atribuição permanente do cargo; 4) aplica, fiscaliza ou avalia provas de vestibular ou concurso, ou supervisiona essas atividades.",
        pista: "Só é paga se a atividade for feita sem prejuízo do cargo: se ocorrer no expediente, as horas são compensadas (art. 98, § 4º). Valor por hora; limite de 120 horas por ano, que a autoridade máxima pode ampliar em caso excepcional justificado. Não se incorpora e não serve de base para outras vantagens, nem para aposentadoria e pensão.",
      },
      {
        parte: "12. Férias",
        termo: "Férias: regras (arts. 77 e 78)",
        faz: "30 dias por ano. Podem acumular até 2 períodos, só em caso de necessidade do serviço. O 1º período exige 12 meses de exercício. Podem ser parceladas em até 3 etapas, a pedido do servidor e no interesse da Administração (ato discricionário). O pagamento sai até 2 dias antes do início. É proibido descontar faltas do período de férias. Quem opera direta e permanentemente com raios X ou substâncias radioativas tem 20 dias seguidos de férias por semestre, sem acumular (art. 79).",
      },
      {
        termo: "Férias",
        faz: "Só se interrompem por calamidade, comoção interna, júri, serviço militar ou eleitoral, ou necessidade declarada pela autoridade máxima. O restante do período interrompido é gozado de uma só vez (art. 80).",
      },
      {
        termo: "Férias na exoneração e jurisprudência",
        faz: "O servidor exonerado (efetivo ou comissionado) com férias pendentes ou no meio do período aquisitivo recebe indenização de 1/12 por mês de exercício ou fração acima de 14 dias, calculada sobre a remuneração do mês em que sair o ato de exoneração (art. 78, §§ 3º e 4º). STJ: acumular mais de 2 períodos não faz o servidor perder as férias. STF (repercussão geral): quem se aposenta recebe em dinheiro as férias não gozadas, mesmo sem previsão expressa na lei.",
      },
      {
        parte: "13. Licenças ligadas à saúde e à família",
        termo: "Lista das licenças (art. 81)",
        faz: "Na Lei 8.112, art. 81: 1) doença em pessoa da família; 2) afastamento do cônjuge ou companheiro; 3) serviço militar; 4) atividade política; 5) capacitação; 6) tratar de interesses particulares; 7) mandato classista. Na parte da seguridade: tratamento de saúde, gestante, adotante, paternidade e acidente em serviço. Licença da mesma espécie concedida até 60 dias depois do fim da anterior conta como prorrogação (art. 82).",
      },
      {
        termo: "Licença à gestante (arts. 207 e 209)",
        faz: "120 dias seguidos, sem prejuízo da remuneração, prorrogáveis por 60 dias (Lei 11.770/2008 e Decreto 6.690/2008; pedido até o fim do 1º mês após o parto), total de 180 dias. É ato vinculado. Começa no 1º dia do 9º mês de gestação, salvo antecipação por prescrição médica; no parto prematuro, começa no parto. Natimorto: 30 dias depois, exame médico; se apta, a servidora volta ao trabalho. Aborto atestado por médico oficial: 30 dias de repouso remunerado. A lactante tem 1 hora de descanso por dia para amamentar (pode dividir em 2 de meia hora) até o filho fazer 6 meses.",
      },
      {
        termo: "Licença à adotante e ao pai sozinho",
        faz: "O texto da lei fala em 90 dias (criança de até 1 ano) e 30 dias (mais de 1 ano), mas o STF decidiu (Tema 782) que a licença da adotante não pode ser menor que a da gestante, nem variar pela idade da criança: valem 120 dias mais a prorrogação de 60. O STF também estendeu a licença-maternidade de 180 dias ao pai que cria o filho sozinho (genitor monoparental; Tema 1.182).",
      },
      {
        termo: "Licença-paternidade (art. 208)",
        faz: "5 dias seguidos pelo nascimento ou adoção de filho, prorrogáveis por mais 15 (Decreto 8.737/2016; pedido em até 2 dias úteis após o nascimento ou a adoção), total de 20 dias. Durante a prorrogação, o servidor não pode exercer atividade remunerada. Gestante, adotante e paternidade contam como efetivo exercício (art. 102, VIII, a).",
      },
      {
        termo: "Tratamento de saúde (arts. 202 a 206)",
        faz: "A pedido ou de ofício, com base em perícia médica oficial, sem prejuízo da remuneração. Perícia pode ser dispensada nas licenças menores que 15 dias dentro de 1 ano, conforme regulamento. Até 120 dias em 12 meses: perícia por um médico. Acima de 120 dias em 12 meses (a contar do 1º dia de afastamento): junta médica oficial. Se não houver médico do órgão no local, aceita-se atestado particular, que só vale depois de recebido pela área de pessoal. A inspeção pode ser feita em casa ou no hospital. O atestado não diz o nome da doença, salvo acidente em serviço, doença profissional ou doença grave prevista em lei.",
      },
      {
        termo: "Tratamento de saúde: prazo e contagem",
        faz: "Máximo de 24 meses (art. 188, § 1º); depois disso, se não puder voltar, o servidor é aposentado por incapacidade permanente. Conta como efetivo exercício até 24 meses somados ao longo da carreira (art. 102, VIII, b); o que passar disso conta só para aposentadoria e disponibilidade (art. 103, VII). O servidor licenciado ou aposentado por incapacidade pode ser chamado a qualquer momento para reavaliação. Há exames periódicos de saúde (art. 206-A).",
      },
      {
        termo: "Acidente em serviço (arts. 211 a 214)",
        faz: "Dano físico ou mental ligado, direta ou indiretamente, às atribuições do cargo. Equiparam-se: 1) agressão sofrida e não provocada pelo servidor no exercício do cargo; 2) dano no percurso de casa para o trabalho e vice-versa. A prova do acidente é feita em 10 dias, prorrogáveis. Se a junta médica recomendar tratamento especializado que a rede pública não oferece, ele pode ser feito em instituição privada à conta de recursos públicos. Conta como efetivo exercício para todos os efeitos.",
      },
      {
        termo: "Doença em família",
        faz: "A cada 12 meses: até 60 dias com remuneração e até 90 dias sem remuneração. Vale para cônjuge ou companheiro, pais, filhos, padrasto, madrasta, enteado ou dependente que viva às custas do servidor e conste do assentamento funcional, com perícia médica oficial (art. 83). Requisitos: a assistência direta do servidor tem de ser indispensável e não pode ser prestada junto com o trabalho ou com compensação de horário.",
        pista: "Contagem: até 30 dias remunerados contam como efetivo exercício; de 31 a 60, só para aposentadoria e disponibilidade (art. 103, II); os dias sem remuneração não contam para nada. Os 12 meses começam no deferimento da 1ª licença, e os limites somam todas as licenças, para o mesmo ou para outros familiares. É proibido exercer atividade remunerada durante a licença (art. 81, § 3º).",
      },
      {
        parte: "14. Outras licenças: cônjuge, militar, política, capacitação, interesses e classista",
        termo: "Afastamento do cônjuge (art. 84)",
        faz: "Para acompanhar cônjuge ou companheiro deslocado para outro ponto do país, para o exterior ou para exercer mandato eletivo no Executivo ou no Legislativo. Prazo indeterminado, sem remuneração, e não conta para nenhum efeito. Apesar de a lei dizer “poderá”, o STJ entende que é ato vinculado: cumpridos os requisitos, a Administração tem de conceder. Exercício provisório (§ 2º): se o cônjuge também for servidor (civil ou militar, de qualquer Poder ou ente) e for deslocado, o servidor pode ter exercício provisório em órgão federal (direto, autarquia ou fundação), em atividade compatível com o seu cargo.",
      },
      {
        termo: "Serviço militar (art. 85)",
        faz: "Concedida ao servidor convocado, na forma da lei específica. Terminado o serviço, ele tem até 30 dias, sem remuneração, para reassumir o cargo. Conta como efetivo exercício (art. 102, VIII, f).",
      },
      {
        termo: "Atividade política (art. 86)",
        faz: "1) Sem remuneração: entre a escolha em convenção partidária e a véspera do registro da candidatura na Justiça Eleitoral; esse período não conta para nada. 2) Com remuneração: do registro da candidatura até o 10º dia depois da eleição, só por 3 meses; conta apenas para aposentadoria e disponibilidade (art. 103, III). O candidato que ocupa cargo de direção, chefia, assessoramento, arrecadação ou fiscalização na localidade onde concorre é afastado desse cargo do dia seguinte ao registro até o 10º dia depois da eleição. Se eleito, passa ao afastamento para mandato eletivo.",
      },
      {
        termo: "Capacitação (art. 87)",
        faz: "Depois de cada 5 anos de efetivo exercício, no interesse da Administração (ato discricionário), o servidor pode se afastar com remuneração por até 3 meses para curso de capacitação profissional. Os períodos não se acumulam (quem ficou 20 anos sem usar não tira 12 meses). Proibida no estágio probatório. Conta como efetivo exercício (art. 102, VIII, e).",
      },
      {
        termo: "Interesses particulares",
        faz: "Até 3 anos, sem remuneração, a critério da Administração, interrompível a qualquer tempo. Só para ocupante de cargo efetivo fora do estágio probatório (art. 91); o comissionado puro não tem. Pode ser negada por conveniência da Administração (ato discricionário). Pode ser interrompida a pedido do servidor ou no interesse do serviço. Não conta como tempo de serviço. TCU: durante essa licença, o servidor não pode ocupar cargo em comissão ou função de confiança em outro órgão.",
      },
      {
        termo: "Mandato classista",
        faz: "Sem remuneração, dura o mandato e pode ser renovada na reeleição. Só para eleito em direção ou representação. Entidades: confederação, federação, associação de classe de âmbito nacional, sindicato da categoria, entidade fiscalizadora da profissão, ou gerência de cooperativa formada por servidores; a entidade tem de estar cadastrada no órgão competente (art. 92). Número de licenciados por entidade: até 5.000 associados, 2; de 5.001 a 30.000, 4; acima de 30.000, 8. Proibida no estágio probatório. Conta como efetivo exercício, exceto para promoção por merecimento (art. 102, VIII, c).",
      },
      {
        parte: "15. Afastamentos: cessão, mandato, exterior e pós-graduação",
        termo: "Cessão (art. 93)",
        faz: "O servidor federal pode ser cedido a outro órgão ou entidade da União, dos estados, do DF ou dos municípios: 1) para cargo em comissão ou função de confiança; 2) nos casos de lei específica. A cessão é feita por portaria publicada no Diário Oficial da União. Quem paga: na cessão para cargo em comissão ou função em estado, DF ou município, o órgão que recebe (cessionário); nos demais casos, o órgão de origem (cedente). Cessão para empresa pública ou sociedade de economia mista: o servidor escolhe entre a remuneração do cargo efetivo ou ela mais um percentual do cargo em comissão, e a estatal reembolsa o órgão de origem.",
      },
      {
        termo: "Mandato eletivo (art. 94; CF, art. 38)",
        faz: "1) Mandato federal, estadual ou distrital: afastado do cargo, recebe a remuneração do mandato. 2) Prefeito: afastado, mas pode optar pela remuneração do cargo. 3) Vereador: com compatibilidade de horário, acumula o cargo e o mandato e recebe as duas remunerações; sem compatibilidade, é afastado e pode optar pela remuneração (como o prefeito). Afastado, continua contribuindo para a previdência como se estivesse em exercício. O tempo de afastamento conta como efetivo exercício, exceto para promoção por merecimento (art. 102, V).",
        pista: "O servidor com mandato eletivo ou classista não pode ser removido nem redistribuído de ofício para fora da localidade onde exerce o mandato (art. 94, § 2º).",
      },
      {
        termo: "Estudo ou missão no exterior (arts. 95 e 96)",
        faz: "Exige autorização do Presidente da República, do Presidente de órgão do Legislativo ou do Presidente do STF. Dura até 4 anos; depois, só pode haver nova ausência após igual período. Quem foi beneficiado não pode pedir exoneração nem licença para interesses particulares antes de passar período igual ao do afastamento, salvo se ressarcir as despesas. Não se aplica à carreira diplomática. A remuneração fica no regulamento. Para servir em organismo internacional de que o Brasil participe ou com o qual coopere: perda total da remuneração (art. 96), mas conta como efetivo exercício.",
      },
      {
        termo: "Pós-graduação stricto sensu (art. 96-A)",
        faz: "Mestrado, doutorado ou pós-doutorado, no país ou no exterior: no interesse da Administração, com remuneração, só quando o curso não puder ser feito junto com o trabalho nem com compensação de horário. A lei não fixa duração. Exige tempo no cargo efetivo no órgão, contando o estágio probatório: 3 anos para mestrado; 4 para doutorado e pós-doutorado. Não pode ter tirado licença para interesses particulares, licença para capacitação ou outro afastamento desse tipo nos 2 anos anteriores (mestrado e doutorado) ou nos 4 anos anteriores (pós-doutorado; aqui a lei cita interesses particulares e o próprio afastamento).",
        pista: "Na volta, o servidor tem de ficar no cargo por período igual ao do afastamento. Se pedir exoneração ou aposentadoria antes, ou se não obtiver o título (salvo força maior ou caso fortuito), ressarce os gastos (art. 47).",
      },
      {
        parte: "16. Concessões",
        termo: "Ausências sem prejuízo (art. 97)",
        faz: "O servidor pode faltar sem perder nada: 1) 1 dia para doar sangue; 2) o tempo comprovadamente necessário para alistamento ou recadastramento eleitoral, no máximo 2 dias; 3) 8 dias seguidos por casamento; 4) 8 dias seguidos por falecimento de cônjuge, companheiro, pais, madrasta, padrasto, filhos, enteados, menor sob guarda ou tutela e irmãos.",
        pista: "As concessões são 3 grupos: essas ausências, o horário especial (art. 98, visto no bloco 5) e a matrícula do estudante removido (art. 99).",
      },
      {
        termo: "Matrícula do servidor estudante (art. 99)",
        faz: "O servidor estudante que muda de sede no interesse da Administração tem direito a matrícula em instituição de ensino congênere (da mesma natureza: pública com pública, privada com privada), na nova localidade ou na mais próxima, em qualquer época e independentemente de vaga. O direito se estende ao cônjuge ou companheiro, filhos e enteados que morem com ele e aos menores sob sua guarda, com autorização judicial. Não vale para quem se muda para assumir cargo por concurso, cargo em comissão ou função de confiança (Lei 9.536/1997).",
        pista: "STF (Tema 57): se não houver instituição congênere no destino, o servidor pode ser matriculado em instituição de outra natureza (exemplo: vinha de faculdade privada e no destino só há pública).",
      },
      {
        parte: "17. Regime disciplinar: deveres",
        termo: "Deveres do servidor (art. 116)",
        faz: "1) exercer com zelo e dedicação as atribuições do cargo; 2) ser leal às instituições; 3) observar as normas legais e regulamentares; 4) cumprir as ordens superiores, exceto as manifestamente ilegais; 5) atender com presteza o público (prestando informações, salvo as sigilosas), a expedição de certidões para defesa de direito ou esclarecimento de interesse pessoal e as requisições para defesa da Fazenda Pública; 6) levar as irregularidades que souber em razão do cargo à autoridade superior ou, se ela for suspeita, a outra autoridade competente; 7) zelar pela economia do material e pela conservação do patrimônio público; 8) guardar sigilo sobre assunto da repartição; 9) manter conduta compatível com a moralidade administrativa; 10) ser assíduo e pontual; 11) tratar as pessoas com urbanidade; 12) representar contra ilegalidade, omissão ou abuso de poder.",
      },
      {
        termo: "Obediência e representação",
        faz: "O servidor deve obedecer às ordens do superior (poder hierárquico), salvo a ordem manifestamente ilegal: essa ele não cumpre e ainda deve representar contra ela. A representação segue a via hierárquica e é apreciada pela autoridade superior àquela contra quem é feita, com ampla defesa ao representado (art. 116, parágrafo único). Se o próprio chefe for suspeito, a comunicação vai a outra autoridade competente.",
        pista: "Nenhum servidor pode ser responsabilizado civil, penal ou administrativamente por comunicar à autoridade crime ou improbidade de que tenha conhecimento, mesmo que soube pelo cargo (art. 126-A).",
      },
      {
        termo: "Descumprir um dever",
        faz: "A lei não fixa pena própria para cada dever: descumprir dever funcional previsto em lei, regulamento ou norma interna leva a advertência, se não justificar pena mais grave (art. 129). Se a mesma conduta violar uma proibição, a pena pode ser maior (suspensão ou demissão). Reincidir em falta punida com advertência leva a suspensão (art. 130). Crença religiosa ou convicção filosófica ou política não tiram direitos do servidor, nem o livram dos deveres (art. 239).",
      },
      {
        parte: "18. Proibições (art. 117)",
        termo: "Proibições punidas com advertência (incisos I a VIII e XIX)",
        faz: "1) ausentar-se no expediente sem autorização prévia do chefe imediato; 2) retirar documento ou objeto da repartição sem anuência prévia da autoridade; 3) recusar fé a documentos públicos; 4) opor resistência injustificada ao andamento de documento, processo ou serviço; 5) promover manifestação de apreço ou desapreço no recinto da repartição; 6) cometer a pessoa estranha à repartição, fora dos casos da lei, atribuição sua ou de subordinado; 7) coagir ou aliciar subordinados a se filiarem a associação profissional ou sindical, ou a partido político; 8) manter sob sua chefia imediata, em cargo ou função de confiança, cônjuge, companheiro ou parente até o 2º grau civil; 9) recusar-se a atualizar seus dados cadastrais quando solicitado.",
      },
      {
        termo: "Proibições punidas com suspensão (incisos XVII e XVIII)",
        faz: "1) cometer a outro servidor atribuições estranhas ao cargo que ele ocupa, salvo em situação de emergência e transitória (desvio de função); 2) exercer atividades incompatíveis com o cargo ou com o horário de trabalho. Como a lei não fixa pena específica para elas, cabe suspensão, que é a pena residual.",
        pista: "Compare: passar tarefa sua a pessoa de fora da repartição = advertência; mandar outro servidor fazer tarefa estranha ao cargo dele = suspensão.",
      },
      {
        termo: "Proibições punidas com demissão (incisos IX a XVI)",
        faz: "1) valer-se do cargo para obter proveito pessoal ou de outra pessoa, contra a dignidade da função; 2) participar de gerência ou administração de sociedade privada (personificada ou não) ou exercer o comércio, salvo como acionista, cotista ou comanditário; 3) atuar como procurador ou intermediário junto a repartições públicas, salvo em benefício previdenciário ou assistencial de parente até o 2º grau, cônjuge ou companheiro; 4) receber propina, comissão, presente ou vantagem de qualquer espécie em razão das atribuições; 5) aceitar comissão, emprego ou pensão de estado estrangeiro; 6) praticar usura em qualquer forma; 7) proceder de forma desidiosa; 8) usar pessoal ou recursos materiais da repartição em serviços ou atividades particulares.",
        pista: "Exceções à proibição de gerir empresa: participar de conselho de administração ou fiscal de empresa em que a União tenha participação, ou de cooperativa que presta serviços aos seus membros; e estar em licença para interesses particulares, respeitada a lei de conflito de interesses.",
      },
      {
        parte: "19. Penalidades: advertência e suspensão",
        termo: "Penalidades e dosimetria (arts. 127 e 128)",
        faz: "As penas são: advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada (esta última sem regras na lei). Toda pena exige contraditório e ampla defesa e vem do poder disciplinar. Na escolha e na dose da pena, consideram-se: natureza e gravidade da infração, danos ao serviço público, agravantes e atenuantes e antecedentes funcionais. O ato que aplica a pena sempre menciona o fundamento legal e a causa.",
        pista: "Punir não é escolha: sabendo da irregularidade, a autoridade é obrigada a apurar (art. 143, ato vinculado). A margem de escolha (discricionária) está só na dose da pena, por exemplo 15 ou 25 dias de suspensão, ou convertê-la em multa.",
      },
      {
        termo: "Advertência (art. 129)",
        faz: "Aplicada por escrito, nos casos das proibições dos incisos I a VIII e XIX do art. 117 e na inobservância de dever funcional previsto em lei, regulamento ou norma interna, quando não couber pena mais grave. O registro é cancelado depois de 3 anos sem nova infração (art. 131).",
      },
      {
        termo: "Suspensão (art. 130)",
        faz: "Pena residual: cabe na reincidência de faltas punidas com advertência e na violação das demais proibições que não levem a demissão (desvio de função de outro servidor e atividade incompatível com o cargo ou o horário). Máximo de 90 dias. Recusar-se, sem justificativa, a fazer inspeção médica determinada pela autoridade: suspensão de até 15 dias, que acaba quando o servidor faz a inspeção (compare: recusar atualizar dados cadastrais = advertência). O registro é cancelado depois de 5 anos sem nova infração.",
        pista: "A suspensão pode ser convertida em multa de 50% por dia de remuneração, e o servidor continua trabalhando. A multa não é pena autônoma: só existe pela conversão da suspensão. O cancelamento dos registros (advertência e suspensão) não tem efeito retroativo.",
      },
      {
        parte: "20. Demissão",
        termo: "Hipóteses de demissão (art. 132)",
        faz: "1) crime contra a administração pública; 2) abandono de cargo; 3) inassiduidade habitual; 4) improbidade administrativa; 5) incontinência pública e conduta escandalosa na repartição; 6) insubordinação grave em serviço; 7) ofensa física em serviço a servidor ou particular, salvo legítima defesa própria ou de outra pessoa; 8) aplicação irregular de dinheiro público; 9) revelação de segredo obtido em razão do cargo; 10) lesão aos cofres públicos e dilapidação do patrimônio nacional; 11) corrupção; 12) acumulação ilegal de cargos, empregos ou funções; 13) as proibições dos incisos IX a XVI do art. 117.",
        pista: "STJ, Súmula 650: presente uma hipótese do art. 132, a autoridade não pode aplicar pena diferente da demissão.",
      },
      {
        termo: "Abandono x inassiduidade",
        faz: "Abandono de cargo: ausência intencional por mais de 30 dias seguidos (art. 138). Inassiduidade habitual: faltas sem causa justificada por 60 dias, intercalados, em 12 meses (art. 139). Os dois levam a demissão, apuradas pelo rito sumário (art. 140).",
      },
      {
        termo: "Demissão por improbidade",
        faz: "As sanções da Lei de Improbidade (Lei 8.429/1992) só são aplicadas por juiz. Mas a demissão por improbidade da Lei 8.112 é aplicada pela própria Administração, após PAD, e as duas apurações são independentes. STJ, Súmula 651: a autoridade administrativa aplica a demissão por improbidade sem precisar de condenação judicial prévia à perda da função. Parecer da AGU: assédio sexual no trabalho leva a demissão (incontinência de conduta e uso do cargo para proveito pessoal).",
      },
      {
        termo: "Demissão com efeitos extras (arts. 136 e 137)",
        faz: "1) Demissão ou destituição de cargo em comissão por improbidade, aplicação irregular de dinheiro público, lesão aos cofres e dilapidação do patrimônio, ou corrupção: indisponibilidade dos bens e ressarcimento ao erário, sem prejuízo da ação penal. 2) Por valer-se do cargo para proveito pessoal ou atuar como procurador ou intermediário junto a repartições: o ex-servidor fica proibido de voltar a cargo público federal por 5 anos. 3) Por crime contra a administração, improbidade, aplicação irregular de dinheiro público, lesão aos cofres ou corrupção: a lei proibia o retorno para sempre, mas o STF julgou inconstitucional a perpetuidade (ADI 2.975), porque a CF proíbe pena de caráter perpétuo; hoje esse impedimento não tem eficácia.",
      },
      {
        parte: "21. Cassação, destituição, competência e prescrição",
        termo: "Cassação e destituição (arts. 134 e 135)",
        faz: "Cassação de aposentadoria ou disponibilidade: para o inativo que, quando em atividade, cometeu falta punível com demissão (exemplo: recebia propina e isso só foi descoberto depois de aposentado). O STF considera essa pena compatível com a Constituição. Destituição de cargo em comissão: para quem não tem cargo efetivo e comete falta punível com suspensão ou demissão. Se o comissionado já tinha sido exonerado, a exoneração é convertida em destituição.",
        pista: "Destituição é pena; exoneração do cargo em comissão é só vacância, sem caráter punitivo.",
      },
      {
        termo: "Quem aplica a pena (art. 141)",
        faz: "1) Demissão e cassação: Presidente da República, Presidentes da Câmara, do Senado e dos Tribunais Federais e Procurador-Geral da República (no Executivo, delegada aos Ministros de Estado pelo Decreto 3.035/1999). 2) Suspensão acima de 30 dias: autoridade logo abaixo (exemplo: Ministro, diretor-geral do tribunal). 3) Advertência e suspensão de até 30 dias: chefe da repartição ou outra autoridade prevista no regimento. 4) Destituição de cargo em comissão: a autoridade que fez a nomeação.",
      },
      {
        termo: "Prescrição da ação disciplinar (art. 142)",
        faz: "Conta da data em que o fato se tornou conhecido: 180 dias para advertência; 2 anos para suspensão; 5 anos para demissão, cassação e destituição de cargo em comissão. Se a falta também é crime, valem os prazos da lei penal (STJ: mesmo que não haja ação penal). A abertura de sindicância ou PAD interrompe a prescrição, que volta a correr do zero.",
        pista: "STJ, Súmula 635: o prazo começa quando a autoridade competente para abrir o processo sabe do fato; é interrompido pelo 1º ato válido de instauração (sindicância punitiva ou PAD) e volta a correr por inteiro 140 dias depois (60 + 60 dias para concluir o PAD + 20 para julgar). O STF julgou inconstitucional o art. 170 (registrar nos assentamentos um fato já prescrito), por ferir a presunção de inocência.",
      },
      {
        parte: "22. Responsabilidades civil, penal e administrativa",
        termo: "Três esferas (arts. 121 a 125)",
        faz: "O servidor responde nas esferas civil, penal e administrativa pelo exercício irregular das atribuições. Civil: ato ou omissão, com dolo ou culpa, que cause prejuízo ao erário ou a terceiros (responsabilidade subjetiva). Penal: crimes e contravenções imputados ao servidor nessa qualidade. Administrativa: ato ou omissão no desempenho do cargo ou função. As sanções podem se somar e são independentes entre si: isso não é bis in idem, e os processos podem correr ao mesmo tempo, sem um esperar o outro.",
      },
      {
        termo: "Dano a terceiro e ação regressiva",
        faz: "Se o servidor causa dano a um particular, quem responde perante a vítima é o Estado (responsabilidade objetiva); depois, o Estado cobra do servidor em ação regressiva, provando dolo ou culpa (art. 122, § 2º). STF (Tema 940): a vítima não pode processar diretamente o servidor; a ação é contra o Estado ou a prestadora de serviço público. A obrigação de reparar passa aos sucessores, até o limite da herança (§ 3º).",
        pista: "Dano doloso ao erário só é cobrado pelo desconto em folha do art. 46 se faltarem outros bens para a execução judicial (art. 122, § 1º). Pela doutrina, o desconto em folha da indenização depende da concordância do servidor, pois o salário não pode ser penhorado de ofício.",
      },
      {
        termo: "Quando a esfera penal decide pelas outras",
        faz: "1) Absolvição criminal que nega a existência do fato ou a autoria: afasta a responsabilidade administrativa (art. 126); se a pena já foi aplicada, é anulada. Outras absolvições (falta de provas, fato não é crime, falta de culpabilidade) não interferem. 2) Inimputabilidade reconhecida pelo juiz (absolvição imprópria, com medida de segurança): STJ entende que não cabe pena administrativa; a Administração avalia licença para tratamento de saúde ou aposentadoria por incapacidade. 3) Condenação criminal definitiva por crime funcional: fato e autoria não podem mais ser discutidos nas outras esferas (Código Civil, art. 935); pode levar até à perda do cargo (Código Penal, art. 92, I).",
      },
      {
        termo: "Falta residual (Súmula 18 do STF)",
        faz: "Pela falta residual, não compreendida na absolvição pelo juízo criminal, é admissível a punição administrativa do servidor. Exemplo: absolvido do crime, mas a conduta ainda é infração disciplinar. O simples fato de existir ação penal contra o servidor não produz efeito de condenação no PAD.",
        pista: "Reflexo civil: condenado por crime doloso de dano ao patrimônio público, o servidor tem de reparar. Se for absolvido porque não houve dolo, ainda pode responder no cível por culpa; se for absolvido porque não houve dano, não há o que indenizar.",
      },
      {
        parte: "23. Sindicância e PAD: instauração e inquérito",
        termo: "Dever de apurar e denúncia (arts. 143 e 144)",
        faz: "A autoridade que souber de irregularidade no serviço público é obrigada a apurá-la logo, por sindicância ou PAD, com ampla defesa (art. 143). A apuração pode ser feita por autoridade de outro órgão, com competência delegada para isso, mantida a competência para julgar. A denúncia deve ser por escrito, com identificação e endereço do denunciante, confirmada a autenticidade. Se o fato narrado não for infração disciplinar nem crime, a denúncia é arquivada por falta de objeto (art. 144).",
      },
      {
        termo: "Sindicância (art. 145)",
        faz: "Não é etapa do PAD: é um procedimento à parte. Pode terminar em: 1) arquivamento; 2) advertência ou suspensão de até 30 dias; 3) abertura de PAD. Prazo de 30 dias, prorrogável por igual período a critério da autoridade superior. Se virar PAD, os autos da sindicância entram no PAD como peça informativa da instrução (art. 154). Se o relatório da sindicância apontar crime, a autoridade manda cópia ao Ministério Público, sem esperar o PAD.",
        pista: "A lei não fixa o rito da sindicância; ela pode ser feita por um servidor ou por comissão. Sindicância só investigativa (sem acusado, para descobrir o que houve) dispensa contraditório. Sindicância que pode punir exige contraditório e ampla defesa.",
      },
      {
        termo: "PAD: quando é obrigatório e fases (arts. 146, 148 e 151)",
        faz: "O PAD apura infração cometida no exercício das atribuições ou ligada ao cargo (art. 148). É obrigatório quando a falta pode levar a suspensão acima de 30 dias, demissão, cassação de aposentadoria ou disponibilidade, ou destituição de cargo em comissão (art. 146). Dois ritos: sumário (acumulação ilegal, abandono de cargo e inassiduidade habitual) e ordinário (todos os outros casos). Fases do rito ordinário: 1) instauração; 2) inquérito administrativo (instrução, defesa e relatório); 3) julgamento.",
      },
      {
        termo: "Instauração e comissão (arts. 149 a 152)",
        faz: "O PAD começa com a publicação do ato (por exemplo, uma portaria) que cria a comissão. A comissão tem 3 servidores estáveis, designados pela autoridade competente. O presidente ocupa cargo efetivo superior ou de mesmo nível, ou tem escolaridade igual ou superior à do indiciado. Um servidor pode ser secretário da comissão (pode ser um dos membros). Não podem participar: cônjuge, companheiro ou parente do acusado, consanguíneo ou afim, em linha reta ou colateral, até o 3º grau. A comissão age com independência e imparcialidade, com o sigilo necessário; as reuniões e audiências são reservadas (art. 150). Prazo para concluir: 60 dias, prorrogáveis por mais 60 (art. 152).",
        pista: "Respondendo a PAD, o servidor não pode ser exonerado a pedido nem aposentado voluntariamente até o fim do processo e o cumprimento da pena, se houver (art. 172). Se o servidor em estágio probatório for exonerado de ofício nesse meio-tempo, a exoneração é convertida em demissão, se for o caso.",
      },
      {
        termo: "Instauração: súmulas e jurisprudência",
        faz: "1) STJ, Súmula 592: o excesso de prazo para concluir o PAD só causa nulidade se houver prejuízo à defesa. 2) STJ, Súmula 611: pode haver PAD a partir de denúncia anônima, desde que motivado e apoiado em investigação ou sindicância prévia (poder-dever de autotutela). 3) STJ, Súmula 641: a portaria de instauração não precisa expor os fatos em detalhe. 4) STF e STJ: o membro da comissão pode ser estável no serviço público e estar em estágio probatório em outro cargo. 5) STJ, Súmula 672: mudar a capitulação legal da conduta, por si só, não anula o PAD, porque o acusado se defende dos fatos. 6) STJ, Súmula 674: a autoridade pode usar fundamentação per relationem (adotar como razão de decidir um parecer ou o relatório).",
      },
      {
        termo: "Instrução: provas e direitos do acusado (arts. 155 a 158)",
        faz: "A comissão toma depoimentos, faz acareações, investigações e diligências e pode chamar técnicos e peritos (art. 155). O acusado pode acompanhar o processo pessoalmente ou por procurador, arrolar e reinquirir testemunhas, produzir provas e contraprovas e formular quesitos se houver perícia (art. 156). O presidente pode negar pedidos impertinentes, meramente protelatórios ou sem utilidade; a perícia é negada quando o fato não depende de conhecimento especial de perito. A testemunha é intimada por mandado do presidente; se for servidor, o chefe é avisado (art. 157). O depoimento é oral e reduzido a termo, sem poder ser trazido por escrito; as testemunhas são ouvidas separadamente e, se houver contradição, faz-se acareação (art. 158).",
        pista: "STF, Súmula Vinculante 5: a falta de defesa técnica por advogado no PAD não ofende a Constituição. STJ, Súmula 591: é permitida a prova emprestada do processo penal, com autorização do juiz e respeitados o contraditório e a ampla defesa.",
      },
      {
        termo: "Interrogatório e indiciação (arts. 159 a 161)",
        faz: "Depois das testemunhas, a comissão interroga o acusado. Se houver mais de um acusado, cada um é ouvido separadamente e, se divergirem, faz-se acareação. O procurador do acusado assiste ao interrogatório e aos depoimentos, mas não pode interferir nas perguntas; pode reinquirir por meio do presidente. Se houver dúvida sobre a sanidade mental do acusado, a comissão propõe exame por junta médica oficial com pelo menos um psiquiatra (art. 160). Se a falta ficar caracterizada, o servidor é indiciado, com a especificação dos fatos e das provas (art. 161). Depois da indiciação vem a citação, que encerra a instrução.",
      },
      {
        termo: "Defesa e revelia (arts. 161 a 164)",
        faz: "O indiciado é citado por mandado do presidente para a defesa escrita: 10 dias com um indiciado; 20 dias, prazo comum, com dois ou mais, com vista do processo na repartição. O prazo pode ser prorrogado pelo dobro para diligências indispensáveis. Se o indiciado se recusar a assinar a citação, o prazo conta da data declarada em termo pelo membro da comissão, com 2 testemunhas. Quem muda de endereço deve avisar a comissão. Em lugar incerto e não sabido: citação por edital no Diário Oficial da União e em jornal de grande circulação no último domicílio, com 15 dias de prazo a partir da última publicação.",
        pista: "Revelia (indiciado que não se defende no prazo) não é confissão: o PAD busca a verdade material. A autoridade nomeia defensor dativo, que ocupa cargo efetivo superior ou de mesmo nível ou tem escolaridade igual ou superior à do indiciado (art. 164).",
      },
      {
        termo: "Relatório (arts. 165 e 166)",
        faz: "Encerrada a defesa, a comissão faz relatório minucioso, que resume as peças principais e cita as provas. É sempre conclusivo: pela inocência ou pela responsabilidade do servidor. Se reconhecer a responsabilidade, indica o dispositivo legal violado e as circunstâncias agravantes ou atenuantes. O processo, com o relatório, vai para a autoridade que instaurou o PAD, para julgamento (art. 166).",
      },
      {
        parte: "24. PAD: julgamento, afastamento preventivo, rito sumário e revisão",
        termo: "Julgamento (arts. 167 a 169)",
        faz: "A autoridade julga em 20 dias do recebimento do processo. É prazo impróprio: julgar fora dele não anula o processo (art. 169, § 1º). Somando 60 + 60 dias do inquérito com os 20 do julgamento, o PAD dura idealmente 140 dias. Se a pena passar da alçada da autoridade que instaurou, o processo vai à autoridade competente, que decide em igual prazo. Com vários indiciados e penas diferentes, julga quem pode aplicar a pena mais grave. Demissão e cassação: julgam as autoridades do art. 141, I. A autoridade que der causa à prescrição é responsabilizada (art. 169, § 2º).",
      },
      {
        termo: "O julgador segue o relatório? (art. 168)",
        faz: "Em regra, sim: o julgamento acata o relatório da comissão, salvo quando ele contraria as provas dos autos. Nesse caso, de forma motivada, a autoridade pode agravar a pena proposta, abrandá-la ou isentar o servidor. Se a comissão concluir pela inocência, a autoridade arquiva o processo, salvo se a conclusão for flagrantemente contrária à prova dos autos (art. 167, § 4º). Julga quem tem competência para aplicar a pena (art. 141); o STF admite delegar essa competência, como no Decreto 3.035/1999.",
        pista: "Vício insanável: a autoridade que instaurou (ou uma superior) declara a nulidade total ou parcial e, no mesmo ato, cria nova comissão para novo processo (art. 169). Depois do julgamento, não cabe novo julgamento para agravar a pena (STJ); só a revisão, que nunca agrava. Se a infração também for crime, o processo vai ao Ministério Público e uma cópia fica na repartição (art. 171). Servidor chamado para depor fora da sede e membros da comissão em diligência recebem transporte e diárias (art. 173).",
      },
      {
        termo: "Afastamento preventivo (art. 147)",
        faz: "Medida cautelar para o servidor não atrapalhar a apuração. A autoridade que instaurou o PAD pode afastá-lo do exercício do cargo por até 60 dias, sem perder a remuneração (ele ainda não foi condenado). Pode ser prorrogado por igual prazo; acabada a prorrogação, o afastamento cessa, mesmo que o processo não tenha terminado. Não é pena: é medida temporária.",
      },
      {
        termo: "Rito sumário: acumulação ilegal (art. 133)",
        faz: "Descoberta a acumulação ilegal, o servidor é notificado pela chefia imediata para escolher um dos cargos em 10 dias improrrogáveis, contados da ciência. Se ficar omisso, abre-se o rito sumário. Fases: 1) instauração, com a publicação do ato que cria a comissão de 2 servidores estáveis e já indica autoria (nome e matrícula) e materialidade (cargos, órgãos, datas de ingresso, horários e regime); 2) instrução sumária: indiciação, defesa e relatório; 3) julgamento. Prazo: 30 dias da publicação do ato, prorrogáveis por até 15. As regras do rito ordinário valem de forma subsidiária.",
        pista: "O servidor tem 2 chances de optar: na notificação (10 dias) e até o último dia do prazo de defesa. Optou até o fim da defesa: há boa-fé, e a opção vira automaticamente pedido de exoneração do outro cargo (não é pena). Provada a má-fé: demissão, destituição ou cassação em relação aos cargos acumulados ilegalmente, com aviso aos órgãos de vínculo.",
      },
      {
        termo: "Rito sumário: passos e prazos",
        faz: "1) A comissão lavra o termo de indiciação em até 3 dias após a publicação do ato que a criou. 2) Citação pessoal do indiciado ou pela chefia imediata. 3) Defesa escrita em 5 dias, com vista do processo na repartição. 4) Relatório conclusivo (inocência ou responsabilidade), que resume as peças, opina sobre a licitude da acumulação e indica o dispositivo legal. 5) Julgamento em 5 dias do recebimento do processo. No abandono de cargo e na inassiduidade habitual também se usa o rito sumário (art. 140): a materialidade é o período de ausência intencional acima de 30 dias (abandono) ou os dias de falta sem justificativa, 60 ou mais intercalados em 12 meses (inassiduidade); no abandono, o relatório opina sobre a intenção de faltar.",
        pista: "Comparação: sindicância (um servidor ou comissão; 30 + 30 dias); PAD sumário (2 estáveis; 30 + 15 dias; defesa em 5 dias; julgamento em 5); PAD ordinário (3 estáveis; 60 + 60 dias; defesa em 10 ou 20; julgamento em 20).",
      },
      {
        termo: "Revisão do PAD (arts. 174 a 182)",
        faz: "É um processo novo, com nova comissão e novo julgamento; não é recurso. Cabe a qualquer tempo, a pedido ou de ofício, quando surgirem fatos novos ou circunstâncias que mostrem a inocência do punido ou a inadequação da pena. Morte, ausência ou desaparecimento do servidor: qualquer pessoa da família pode pedir; incapacidade mental: pede o curador. O ônus da prova é de quem pede (art. 175). Só alegar que a pena foi injusta não basta: exige elementos novos, não examinados antes (art. 176). O pedido vai ao Ministro de Estado ou autoridade equivalente; se autorizar, o dirigente do órgão de origem cria a comissão (art. 177). Corre em apenso (junto) ao processo original (art. 178).",
        pista: "A comissão revisora tem 60 dias para concluir (art. 179). Julga a autoridade que aplicou a pena, em 20 dias, podendo mandar fazer diligências (art. 181). Se a revisão for procedente, a pena fica sem efeito e o servidor recupera todos os direitos; a destituição de cargo em comissão vira exoneração (art. 182). A revisão nunca pode agravar a pena.",
      },
      {
        termo: "PAD na Justiça (STJ, Súmula 665)",
        faz: "O controle judicial do PAD se limita à regularidade do procedimento e à legalidade do ato, à luz do contraditório, da ampla defesa e do devido processo legal. O juiz não entra no mérito administrativo, salvo em flagrante ilegalidade, decisão absurda (teratologia) ou pena claramente desproporcional.",
      },
      {
        parte: "25. Direito de petição (arts. 104 a 115)",
        termo: "Direito de petição",
        faz: "Reconsideração à mesma autoridade, uma só vez. Recurso à superior, pelo chefe imediato. Prazo de 30 dias para os dois. O servidor pode requerer aos Poderes Públicos em defesa de direito ou interesse legítimo (art. 104; CF, art. 5º, XXXIV, a). Três formas: 1) requerimento: dirigido à autoridade competente para decidir, mas entregue por meio do chefe imediato (via hierárquica, art. 105); 2) pedido de reconsideração: à autoridade que expediu o ato ou deu a 1ª decisão, sem poder ser renovado (art. 106); 3) recurso: do indeferimento da reconsideração e das decisões sobre recursos seguintes, à autoridade imediatamente superior e, depois, em escala ascendente, sempre encaminhado pelo chefe imediato (art. 107).",
        pista: "Requerimento e reconsideração: despacho em 5 dias e decisão em 30 dias. O prazo de 30 dias para pedir reconsideração ou recorrer conta da publicação ou da ciência da decisão (art. 108). O recurso pode ter efeito suspensivo, a juízo da autoridade (art. 109). Se a reconsideração ou o recurso for provido, os efeitos voltam à data do ato impugnado (retroagem). Petição é direito do servidor (defender direitos e pedir providências); representação é dever (comunicar ilegalidade de que soube pelo cargo).",
      },
      {
        termo: "Prescrição de requerer",
        faz: "5 anos para demissão, cassação e interesse patrimonial. 120 dias nos demais casos. O prazo de 5 anos vale para demissão, cassação de aposentadoria ou disponibilidade e atos que afetem interesse patrimonial e créditos das relações de trabalho; os 120 dias valem salvo outro prazo fixado em lei (art. 110). Conta da publicação do ato impugnado ou, se não for publicado, da ciência do interessado.",
        pista: "Reconsideração e recurso, quando cabíveis, interrompem a prescrição (art. 111). A prescrição é de ordem pública: a Administração não pode relevá-la (art. 112). O servidor ou seu procurador tem vista do processo na repartição (art. 113). A Administração deve rever seus atos ilegais a qualquer tempo (art. 114). Os prazos do direito de petição são fatais e improrrogáveis, salvo força maior (art. 115).",
      },
      {
        parte: "26. Seguridade social do servidor e auxílios",
        termo: "Plano de Seguridade Social (arts. 183 a 185)",
        faz: "A União mantém um Plano de Seguridade Social para o servidor e sua família. Ele cobre os riscos de doença, invalidez, velhice, acidente em serviço, inatividade, falecimento e reclusão, protege a maternidade, a adoção e a paternidade e dá assistência à saúde. Benefícios ao servidor: aposentadoria, auxílio-natalidade, salário-família, licença para tratamento de saúde, licença à gestante, à adotante e paternidade, licença por acidente em serviço, assistência à saúde e garantia de condições de trabalho satisfatórias. Benefícios ao dependente: pensão vitalícia e temporária, auxílio-funeral, auxílio-reclusão e assistência à saúde.",
      },
      {
        termo: "Auxílio-natalidade (art. 196)",
        faz: "Devido à servidora pelo nascimento de filho, inclusive natimorto. Valor: o menor vencimento do serviço público. Parto múltiplo: mais 50% por nascituro (gêmeos = 150%). Se a mãe não for servidora, o auxílio é pago ao cônjuge ou companheiro servidor.",
      },
      {
        termo: "Salário-família (arts. 197 a 201)",
        faz: "Devido ao servidor ativo ou inativo de baixa renda, por dependente econômico. Dependentes: 1) cônjuge ou companheiro; 2) filhos e enteados até 21 anos, até 24 se estudantes, ou de qualquer idade se inválidos; 3) menor de 21 anos que, com autorização judicial, viva com o servidor e às custas dele; 4) mãe e pai sem renda própria. Não há dependência se o dependente recebe renda igual ou maior que o salário mínimo. Pai e mãe servidores vivendo juntos: paga-se a um deles; separados, a cada um conforme os dependentes que tiver.",
        pista: "O salário-família não sofre tributo nem serve de base para contribuição (art. 200). O afastamento do cargo sem remuneração não suspende o salário-família (art. 201).",
      },
      {
        termo: "Auxílio-funeral (arts. 226 a 228)",
        faz: "Devido à família do servidor falecido, ativo ou aposentado: 1 mês da remuneração ou do provento. Em acumulação legal de cargos, paga-se só pelo cargo de maior remuneração. É pago em 48 horas, por procedimento sumaríssimo, a quem da família custeou o funeral; se foi um terceiro, ele é indenizado. Morte em serviço fora do local de trabalho, inclusive no exterior: o transporte do corpo é pago pela União, autarquia ou fundação.",
      },
      {
        termo: "Auxílio-reclusão (art. 229)",
        faz: "Devido à família do servidor ativo preso: 1) 2/3 da remuneração na prisão em flagrante ou preventiva, enquanto durar a prisão; se o servidor for absolvido, recebe a diferença (remuneração integral); 2) metade da remuneração durante o afastamento por condenação definitiva a pena que não leve à perda do cargo. O pagamento para no dia seguinte à soltura, ainda que condicional.",
      },
      {
        parte: "27. Aposentadoria e pensão no regime próprio",
        termo: "Regime geral x regime próprio (CF, art. 40)",
        faz: "Regime geral: trabalhadores da iniciativa privada, empregados públicos, ocupantes só de cargo em comissão, temporários e (após a EC 103/2019) ocupantes só de mandato eletivo (CF, art. 40, § 13). Regime próprio: só para os titulares de cargo efetivo. Ele é contributivo e solidário: pagam o ente público, os servidores ativos, os aposentados e os pensionistas, preservando o equilíbrio financeiro e atuarial. Por ser contributivo, é proibida a contagem de tempo de contribuição fictício; por ser solidário, funciona por repartição (as contribuições vão para um fundo comum, não para uma conta individual).",
        pista: "STF: é inconstitucional estender o regime próprio a ocupantes de cargo em comissão ou a quem não é remunerado pelos cofres públicos. Os estáveis pela regra excepcional do art. 19 do ADCT (sem concurso) não entram no regime próprio. No que couber, aplicam-se ao regime próprio as regras do regime geral (§ 12). Cada ente tem um só regime próprio e um só gestor (§ 20), e é proibido criar novos regimes próprios (§ 22).",
      },
      {
        termo: "Previdência complementar (CF, art. 40, §§ 14 a 16)",
        faz: "Os entes instituem previdência complementar para seus servidores. Quem entrou no serviço público depois de criada a previdência complementar tem aposentadoria e pensão do regime próprio limitadas ao teto do regime geral; para receber mais, contribui para a previdência complementar (na União, a Funpresp, Lei 12.618/2012). Quem entrou antes só fica nessa regra se optar expressamente.",
      },
      {
        termo: "Aposentadoria voluntária (CF, art. 40, § 1º, III)",
        faz: "Na União, após a EC 103/2019: 62 anos de idade (mulher) e 65 (homem), com 25 anos de contribuição, 10 anos de efetivo exercício no serviço público e 5 no cargo em que se aposentar (EC 103, art. 10). Estados, DF e municípios fixam a idade mínima nas próprias Constituições e Leis Orgânicas. Professor da educação infantil, do ensino fundamental e do médio tem redução de 5 anos na idade; o STF só admite a redução para quem tem todo o tempo exclusivamente no magistério (não se mistura tempo de professor com tempo em outro cargo).",
        pista: "Policial federal (inclusive o PRF), policial civil do DF e agente penitenciário ou socioeducativo federal: 55 anos de idade, 30 de contribuição e 25 de efetivo exercício em cargo dessas carreiras, para homens e mulheres (EC 103, art. 10, § 2º, I).",
      },
      {
        termo: "Aposentadoria por incapacidade permanente (CF, art. 40, § 1º, I)",
        faz: "Para o servidor que fica permanentemente incapaz para o trabalho no cargo e não pode ser readaptado. A incapacidade é confirmada por perícia médica, e as avaliações periódicas são obrigatórias para ver se a incapacidade continua, na forma da lei de cada ente.",
      },
      {
        termo: "Aposentadoria compulsória (CF, art. 40, § 1º, II)",
        faz: "Com proventos proporcionais ao tempo de contribuição, aos 70 anos ou aos 75 anos, na forma de lei complementar. A EC 88/2015 abriu a porta para os 75 anos; de imediato, valeu só para os ministros do STF, dos tribunais superiores e do TCU (ADCT, art. 100). A LC 152/2015 levou os 75 anos aos servidores efetivos de todos os entes (com autarquias e fundações), aos membros do Judiciário, do Ministério Público, das Defensorias e dos Tribunais e Conselhos de Contas; no Serviço Exterior, o limite sobe aos poucos (1 ano a cada 2) até 75. Após a EC 103, a compulsória vale também para empregados públicos (CF, art. 201, § 16).",
        pista: "STF: era inconstitucional exigir nova sabatina para o ministro continuar no cargo após os 70. STF (repercussão geral): a compulsória não atinge quem ocupa só cargo em comissão; um aposentado, até pela compulsória, pode ser nomeado para cargo em comissão. Também não alcança titulares de cartórios extrajudiciais nem de serventias judiciais não estatizadas que não sejam servidores efetivos pagos pelos cofres públicos.",
      },
      {
        termo: "Pensão por morte (CF, art. 40, § 7º)",
        faz: "Benefício aos dependentes do servidor falecido, concedido nos termos da lei de cada ente. Quando a pensão for a única renda formal do dependente, não pode ser menor que o salário mínimo (CF, art. 201, § 2º). A lei deve dar tratamento diferenciado à morte de policial, agente penitenciário ou agente socioeducativo causada por agressão sofrida no exercício ou em razão da função.",
      },
      {
        termo: "Beneficiários da pensão (arts. 217 e 221)",
        faz: "1) cônjuge; 2) cônjuge divorciado ou separado que recebia pensão alimentícia fixada pelo juiz; 3) companheiro em união estável; 4) filho menor de 21 anos, inválido ou com deficiência intelectual, mental ou grave; 5) mãe e pai que dependiam economicamente do servidor; 6) irmão nas mesmas condições do filho e que dependia economicamente do servidor. Enteado e menor tutelado se equiparam a filho, com declaração do servidor e prova de dependência. Havendo beneficiários dos itens 1 a 4, ficam excluídos pais e irmãos; havendo pais, ficam excluídos os irmãos.",
        pista: "Pensão provisória por morte presumida (art. 221): 1) ausência declarada pelo juiz; 2) desaparecimento em desabamento, inundação, incêndio ou acidente que não seja em serviço; 3) desaparecimento no desempenho do cargo ou em missão de segurança. Depois de 5 anos, vira vitalícia ou temporária; se o servidor reaparecer, o benefício é cancelado automaticamente.",
      },
    ],
    cuidado:
      "Nenhum desconto incide sobre a remuneração sem lei ou mandado judicial, e a reposição do mês anterior à folha é imediata e em parcela única. Outras pegadinhas: posse em 30 dias da publicação do provimento e exercício em 15 dias da posse; a revelia no PAD não é confissão e gera defensor dativo; o afastamento preventivo é com remuneração (60 + 60 dias) e não é pena; sindicância dura 30 + 30 dias, PAD ordinário 60 + 60 e PAD sumário 30 + 15, com comissão de 2 servidores estáveis; julgar fora do prazo não anula o PAD; a revisão do PAD é processo novo, exige fato novo e nunca agrava a pena; prescrição disciplinar: 180 dias (advertência), 2 anos (suspensão) e 5 anos (demissão, cassação e destituição); prescrição de requerer: 5 anos ou 120 dias; a aposentadoria compulsória não alcança quem ocupa só cargo em comissão.",
  },
  questoes: [
    {
      topico: "Substituição",
      subassunto: "Retribuição do substituto",
      dificuldade: 5,
      raciocinio: "O substituto assume na hora, mas só recebe pelo que passar de 30 dias.",
      enunciado:
        "O chefe de uma delegacia da PRF se afasta legalmente por 40 dias consecutivos, e o substituto previsto no regimento passa a responder pela chefia. Pela Lei 8.112, o substituto",
      alternativas: [
        "recebe a retribuição da chefia só pelos 10 dias que passaram de 30",
        "recebe a retribuição da chefia pelos 40 dias, desde o primeiro dia",
        "só assume depois de novo ato de designação, a cada afastamento do titular",
        "passa a exercer só a chefia, deixando o próprio cargo durante o período",
        "não recebe nada pela chefia, pois a substituição é encargo gratuito do cargo",
      ],
      correta: 0,
      explicacao:
        "O art. 38, § 2º, dá retribuição nos afastamentos superiores a 30 dias consecutivos, paga na proporção dos dias de efetiva substituição que excederem esse período. Em 40 dias, são 10 dias pagos.",
      explicacaoErradas:
        "“Pelos 40 dias” esquece o trecho “que excederem”. “Novo ato de designação” contraria o § 1º, em que o substituto assume de forma automática. “Só a chefia” contraria o “cumulativamente, sem prejuízo do cargo que ocupa”. “Encargo gratuito” ignora o § 2º.",
      pegadinha: "Automática é a assunção; o pagamento só vem depois de 30 dias.",
      conhecimento:
        "No período pago, o substituto deve optar pela remuneração de um dos dois cargos, sem somá-las (art. 38, § 1º).",
    },
    {
      topico: "Gratificação natalina",
      subassunto: "Fração de 15 dias",
      dificuldade: 5,
      raciocinio: "Conte os dias do primeiro mês e veja se chegam a 15.",
      enunciado:
        "Servidor entra em exercício em 18 de setembro e permanece no cargo até o fim do ano. Sua remuneração em dezembro é de R$ 6.000,00. A gratificação natalina desse ano será de",
      alternativas: ["R$ 2.000,00", "R$ 1.000,00", "R$ 6.000,00", "R$ 1.750,00", "R$ 1.500,00"],
      correta: 4,
      explicacao:
        "De 18 a 30 de setembro são 13 dias, menos que 15, e esse mês não conta. Restam outubro, novembro e dezembro: 3/12 de R$ 6.000,00 dão R$ 1.500,00 (art. 63 e parágrafo único).",
      explicacaoErradas:
        "“R$ 2.000,00” conta setembro como mês inteiro. “R$ 1.000,00” conta só 2 meses. “R$ 6.000,00” paga o valor cheio, que exige o ano todo. “R$ 1.750,00” conta meio mês, e a lei não trabalha com frações: ou o mês conta, ou não.",
      pegadinha: "Só fração igual ou superior a 15 dias vira mês integral.",
      conhecimento:
        "A gratificação é paga até o dia 20 de dezembro e não entra no cálculo de nenhuma outra vantagem (arts. 64 e 66).",
    },
    {
      topico: "Adicionais",
      subassunto: "Insalubridade e periculosidade",
      dificuldade: 4,
      raciocinio: "Duas regras: não se acumulam, e gestante ou lactante sai do local.",
      enunciado:
        "Laudo reconhece que uma servidora federal faz jus tanto ao adicional de insalubridade quanto ao de periculosidade. Depois, ela engravida. Pela Lei 8.112, ela",
      alternativas: [
        "deve optar por um adicional e, na gestação, passa a local salubre",
        "recebe os dois adicionais, e a gestação não muda o local de trabalho",
        "recebe os dois adicionais até o parto, quando ambos ficam suspensos",
        "deve optar por um adicional, que fica mantido para sempre, mesmo sem o risco",
        "recebe só o maior adicional e fica em licença paga até o fim da lactação",
      ],
      correta: 0,
      explicacao:
        "O art. 68, § 1º, manda optar por um dos adicionais. O art. 69, parágrafo único, afasta a gestante ou lactante desses locais, enquanto durar a gestação e a lactação, para atividades em local salubre e em serviço não penoso e não perigoso.",
      explicacaoErradas:
        "“Recebe os dois adicionais” contraria a opção do § 1º. “Mantido para sempre” contraria o § 2º, que encerra o direito com a eliminação do risco. “Só o maior” tira a escolha da servidora, e “licença paga” não está na regra, que muda o local de trabalho.",
      pegadinha: "A lei manda mudar o local de trabalho, não dar licença.",
      conhecimento:
        "Na mesma linha do art. 68, § 2º, o direito ao adicional cessa com a eliminação das condições ou dos riscos que o justificaram.",
    },
    {
      topico: "Serviço extraordinário",
      subassunto: "Hora extra noturna",
      dificuldade: 5,
      raciocinio: "Primeiro os 50%; depois os 25% sobre o valor já aumentado.",
      enunciado:
        "O valor da hora normal de um servidor é R$ 40,00. Em situação excepcional, ele presta uma hora de serviço extraordinário às 23h. Pelos arts. 73 e 75 da Lei 8.112, essa hora vale",
      alternativas: ["R$ 60,00", "R$ 70,00", "R$ 50,00", "R$ 80,00", "R$ 75,00"],
      correta: 4,
      explicacao:
        "O serviço extraordinário tem acréscimo de 50%: R$ 60,00. O art. 75, parágrafo único, faz os 25% do noturno incidirem sobre esse valor: R$ 60,00 × 1,25 = R$ 75,00.",
      explicacaoErradas:
        "“R$ 60,00” só aplica o extra. “R$ 50,00” só aplica o noturno. “R$ 70,00” soma 50% e 25% sobre a hora normal, sem aplicar um sobre o outro. “R$ 80,00” dobra a hora, sem base na lei.",
      pegadinha: "Os percentuais se multiplicam, não se somam.",
      conhecimento:
        "O serviço extraordinário só atende situação excepcional e temporária, no limite de 2 horas por jornada (art. 74).",
    },
    {
      topico: "Férias",
      subassunto: "Interrupção",
      dificuldade: 4,
      raciocinio: "Necessidade do serviço interrompe férias, mas quem declara é a autoridade máxima.",
      enunciado:
        "Policial federal em férias é chamado de volta pelo chefe imediato por causa de operações comuns no fim de semana. Pela Lei 8.112, a interrupção",
      alternativas: [
        "é válida, pois o chefe imediato pode interromper férias por necessidade do serviço",
        "é inválida, porque férias iniciadas nunca são interrompidas",
        "só vale com necessidade do serviço declarada pela autoridade máxima do órgão",
        "só vale em calamidade pública, e o saldo de férias se perde por falta de previsão",
        "é válida, e o saldo será gozado em até três etapas, a critério do chefe imediato",
      ],
      correta: 2,
      explicacao:
        "O art. 80 limita a interrupção a calamidade pública, comoção interna, convocação para júri, serviço militar ou eleitoral, ou necessidade do serviço declarada pela autoridade máxima do órgão ou entidade.",
      explicacaoErradas:
        "“Chefe imediato” troca a autoridade da lei. “Nunca são interrompidas” ignora a lista do art. 80. “Só em calamidade” corta as demais causas, e o saldo não se perde. “Em até três etapas” contraria o parágrafo único: o restante é gozado de uma só vez.",
      pegadinha: "O saldo das férias interrompidas é gozado de uma só vez.",
      conhecimento:
        "O parcelamento em até três etapas é regra da marcação das férias, a pedido do servidor e no interesse da Administração (art. 77, § 3º).",
    },
    {
      topico: "Licenças",
      subassunto: "Doença em pessoa da família",
      dificuldade: 5,
      raciocinio: "60 com remuneração, 90 sem, a cada 12 meses.",
      enunciado:
        "Servidor precisa cuidar do enteado doente. Perícia oficial confirma que a assistência direta é indispensável e não pode ser conciliada com o trabalho. Pelo art. 83 da Lei 8.112, em cada período de 12 meses, ele",
      alternativas: [
        "pode ter até 60 dias com remuneração e até 90 dias sem remuneração",
        "não tem direito, pois enteado não está no rol da licença por doença em família",
        "pode ter até 30 dias com remuneração e até 60 dias sem remuneração",
        "pode ter até 90 dias com remuneração e até 60 dias sem remuneração",
        "pode ter licença remunerada pelo prazo que a perícia fixar, sem limite de dias",
      ],
      correta: 0,
      explicacao:
        "O art. 83, § 2º, limita a licença, incluídas as prorrogações, a até 60 dias com remuneração e até 90 dias sem remuneração, consecutivos ou não, a cada 12 meses. O enteado está no rol do caput.",
      explicacaoErradas:
        "“Enteado não está no rol” contraria o caput, que cita padrasto, madrasta e enteado. “Até 30 dias” e “até 90 dias com remuneração” trocam os números. “Sem limite de dias” ignora o § 2º.",
      pegadinha: "Inverter os números é a armadilha clássica: 60 pagos e 90 sem pagamento.",
      conhecimento:
        "O rol também inclui cônjuge ou companheiro, pais, filhos e dependente que viva às custas do servidor e conste do assentamento funcional.",
    },
    {
      topico: "Direito de petição",
      subassunto: "Reconsideração e recurso",
      dificuldade: 5,
      raciocinio: "Reconsideração não se repete, e o recurso sobe por meio do chefe imediato.",
      enunciado:
        "Servidor teve negado um pedido de reconsideração dirigido à autoridade que proferiu a primeira decisão. Pela Lei 8.112, o próximo passo é que",
      alternativas: [
        "cabe novo pedido de reconsideração, que pode ser renovado até a decisão final",
        "cabe recurso em 10 dias, dirigido à autoridade que negou a reconsideração",
        "não cabe mais nada, pois a reconsideração esgota a via administrativa",
        "cabe recurso em 30 dias, dirigido direto à autoridade máxima, com efeito suspensivo automático",
        "cabe recurso à autoridade superior, em 30 dias, enviado por meio do chefe imediato",
      ],
      correta: 4,
      explicacao:
        "O art. 107, I, admite recurso contra o indeferimento da reconsideração. Ele vai à autoridade imediatamente superior (§ 1º), por intermédio da autoridade a que o requerente está subordinado (§ 2º), no prazo de 30 dias (art. 108).",
      explicacaoErradas:
        "“Pode ser renovado” contraria o art. 106, que proíbe a renovação. “Em 10 dias” é prazo da Lei 9.784, e a autoridade superior é que recebe o recurso. “Esgota a via” ignora o art. 107. “Autoridade máxima” pula a escala, e o efeito suspensivo fica a juízo da autoridade (art. 109).",
      pegadinha: "Efeito suspensivo não é automático: depende da autoridade competente.",
      conhecimento:
        "Se o pedido ou o recurso for provido, os efeitos retroagem à data do ato impugnado (art. 109, parágrafo único).",
    },
    {
      topico: "Direito de petição",
      subassunto: "Prescrição",
      dificuldade: 4,
      raciocinio: "Demissão, cassação e dinheiro têm 5 anos. O resto, 120 dias.",
      enunciado:
        "Um servidor foi demitido, e outro teve negada, em ato publicado, uma remoção a pedido, sem efeito patrimonial. Pelo art. 110 da Lei 8.112, o direito de requerer prescreve em",
      alternativas: [
        "5 anos para o demitido e 120 dias para quem teve a remoção negada",
        "120 dias para o demitido e 5 anos para quem teve a remoção negada",
        "5 anos para os dois, porque o prazo geral da Administração é quinquenal",
        "120 dias para os dois, contados só da ciência pessoal do interessado",
        "30 dias para os dois, que é o prazo comum do recurso na Lei 8.112",
      ],
      correta: 0,
      explicacao:
        "O art. 110 dá 5 anos para atos de demissão, de cassação de aposentadoria ou disponibilidade e para os que afetem interesse patrimonial ou créditos do trabalho. Nos demais casos, salvo outro prazo em lei, são 120 dias.",
      explicacaoErradas:
        "“120 dias para o demitido” inverte os prazos. “5 anos para os dois” ignora o inciso II. “Ciência pessoal” esquece que, com ato publicado, conta-se da publicação. “30 dias” é o prazo do recurso, não a prescrição do direito.",
      pegadinha: "Prazo para recorrer é uma coisa; prescrição do direito de requerer é outra.",
      conhecimento:
        "A prescrição é de ordem pública, a Administração não pode relevá-la, e o pedido de reconsideração e o recurso cabíveis a interrompem (arts. 111 e 112).",
    },
    {
      topico: "Provimento e vacância",
      subassunto: "Formas nas duas listas",
      dificuldade: 4,
      raciocinio: "Quem muda de cargo ocupa um e deixa outro vago.",
      enunciado:
        "Na Lei 8.112, duas hipóteses aparecem tanto na lista de formas de provimento (art. 8º) quanto na de causas de vacância (art. 33). São elas",
      alternativas: [
        "nomeação e reversão",
        "demissão e exoneração",
        "aproveitamento e recondução",
        "promoção e readaptação",
        "promoção e aposentadoria",
      ],
      correta: 3,
      explicacao:
        "A promoção e a readaptação preenchem um cargo e, ao mesmo tempo, deixam vago aquele que o servidor ocupava. Por isso constam dos dois artigos.",
      explicacaoErradas:
        "“Nomeação e reversão” e “aproveitamento e recondução” são só provimento. “Demissão e exoneração” são só vacância. “Promoção e aposentadoria” acerta a primeira, mas aposentadoria é só vacância.",
      pegadinha: "A posse em outro cargo inacumulável é vacância, não provimento.",
      conhecimento:
        "O art. 33 lista exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.",
    },
    {
      topico: "Reposição ao erário",
      subassunto: "Mês anterior à folha",
      dificuldade: 5,
      raciocinio: "Mês anterior à folha é a exceção: nada de parcelar.",
      enunciado:
        "Valor indevido foi pago a um servidor em maio, e ficou comprovado o dever de devolver. A folha de junho está em processamento. Pelo art. 46 da Lei 8.112, a reposição",
      alternativas: [
        "será parcelada a pedido do servidor, com parcelas de pelo menos 10% da remuneração",
        "será feita de imediato, em uma só parcela, por se tratar do mês anterior à folha",
        "depende de ordem judicial, pois todo desconto em folha exige decisão do Judiciário",
        "será feita em até 30 parcelas, pois a remuneração é verba protegida",
        "só pode ser feita em dezembro, junto com a gratificação natalina",
      ],
      correta: 1,
      explicacao:
        "O art. 46, § 2º, manda fazer a reposição imediatamente, em uma única parcela, quando o pagamento indevido ocorreu no mês anterior ao do processamento da folha.",
      explicacaoErradas:
        "“Será parcelada” é a regra geral do caput e do § 1º, afastada pelo § 2º. “Ordem judicial” ignora que o art. 45 também admite desconto por imposição legal. “Até 30 parcelas” confunde parcelas com os 30 dias para pagamento. “Em dezembro” não tem base.",
      pegadinha: "O piso de 10% vale para o parcelamento, que aqui não cabe.",
      conhecimento:
        "Fora dessa hipótese, a reposição é comunicada ao servidor para pagamento em até 30 dias, com parcelamento a pedido do interessado.",
    },
    {
      topico: "Licenças",
      subassunto: "Particulares x classista",
      dificuldade: 5,
      raciocinio: "Uma depende da Administração; a outra acompanha o mandato.",
      enunciado:
        "Comparando a licença para tratar de interesses particulares (art. 91) com a licença para mandato classista (art. 92) da Lei 8.112, é correto afirmar que",
      alternativas: [
        "as duas são vedadas em estágio probatório, mas só a primeira é remunerada",
        "a primeira é direito do servidor, e a segunda depende de critério da Administração",
        "a primeira dura até 5 anos, e a segunda é concedida a qualquer filiado da entidade",
        "a primeira não pode ser interrompida, e a segunda conta para promoção por merecimento",
        "a primeira é discricionária e a segunda dura o tempo do mandato, ambas sem remuneração",
      ],
      correta: 4,
      explicacao:
        "A licença do art. 91 é concedida “a critério da Administração”, por até três anos e sem remuneração. A do art. 92 é sem remuneração, tem a duração do mandato e pode ser renovada na reeleição.",
      explicacaoErradas:
        "“Só a primeira é remunerada” erra, pois nenhuma é. “Direito do servidor” inverte a natureza da primeira. “Até 5 anos” troca o prazo de 3 anos, e a segunda é só para eleito em direção ou representação. “Não pode ser interrompida” contraria o parágrafo único do art. 91, e o mandato classista não conta para merecimento.",
      pegadinha: "As duas são sem remuneração, e nenhuma cabe em estágio probatório.",
      conhecimento:
        "A entidade precisa estar cadastrada no órgão competente para que seu dirigente eleito tenha a licença do art. 92 (§ 1º).",
    },
  ],
};

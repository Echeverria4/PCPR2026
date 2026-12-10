import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "carreira-02",
  resumo: {
    ideia:
      "Esta aula reúne duas normas essenciais sobre o dia a dia e o crescimento na carreira PRF. A Lei 13.712/2018 cria a indenização paga ao policial que aceita trabalhar durante parte do seu repouso em operações especiais. Já o Decreto 8.282/2014 define como o servidor sobe nos padrões e nas classes por meio de progressão, promoção, avaliação de desempenho e capacitação. São 9 blocos: Indenização de repouso (Lei 13.712/2018); Quem regulamenta e delegação (Lei 13.712/2018); Cumulação, tributos e reflexos (Lei 13.712/2018); Base da carreira e conceitos (Decreto 8.282/2014); Requisitos e metas (Decreto 8.282/2014); Avaliação de desempenho (Decreto 8.282/2014); Direitos, reconsideração e recurso (Decreto 8.282/2014); Capacitação e regras finais (Decreto 8.282/2014); Pegadinhas.",
    itens: [
      {
        parte: "1. Indenização de repouso (Lei 13.712/2018)",
        termo: "O que é a indenização (art. 1º)",
        faz: "Verba de caráter temporário e emergencial paga ao PRF que, voluntariamente, deixa de usufruir por inteiro do repouso remunerado de seu regime de turno ou escala.",
      },
      {
        termo: "Quando ela é devida (art. 1º, parágrafo único)",
        faz: "É paga por turno ou escala ao PRF que aceita trabalhar em parte da folga e participar de ações relevantes, complexas ou emergenciais que exijam grande mobilização da PRF.",
        pista: "Não é hora extra comum: depende de operação especial e de adesão voluntária.",
      },
      {
        termo: "Adesão sempre voluntária",
        faz: "O policial escolhe participar; a chefia não pode obrigá-lo a abrir mão do repouso por essa lei. Trabalho involuntário não se enquadra nessa regra.",
      },
      {
        termo: "Valores no Anexo",
        faz: "Turno de 6 horas: R$ 420,00. Turno de 12 horas: R$ 900,00. Esses dois valores continuam válidos e sem mudança até 2026.",
        pista: "12 horas pagam mais que o dobro de 6 horas (R$ 900,00, e não R$ 840,00).",
      },
      {
        termo: "Limites de turnos e atualização",
        faz: "A lei não fixa limite numérico de turnos ou horas por mês: isso fica nos atos que a regulamentam. O parágrafo único do art. 4º, que previa reajuste por decreto, foi vetado.",
      },
      {
        termo: "De onde sai o dinheiro (art. 5º)",
        faz: "O pagamento vem do remanejamento das dotações orçamentárias do próprio Departamento de Polícia Rodoviária Federal previstas na lei orçamentária anual.",
      },
      {
        termo: "Origem e vigência (art. 6º)",
        faz: "A Lei 13.712/2018 nasceu da conversão da Medida Provisória 837/2018 e entrou em vigor na data da sua publicação, sem prazo de espera.",
      },
      {
        parte: "2. Quem regulamenta e delegação (Lei 13.712/2018)",
        termo: "Ato do Ministro (art. 2º)",
        faz: "A lei atribui a regulamentação a ato do Ministro de Estado da Segurança Pública (hoje, Ministro da Justiça e Segurança Pública), e não a decreto do Presidente.",
      },
      {
        termo: "Condições e critérios (art. 2º, I)",
        faz: "O Ministro define as condições e os critérios para o policial receber a indenização, sempre guiado pelos seis princípios listados na lei.",
      },
      {
        termo: "Seis princípios obrigatórios (art. 2º, I)",
        faz: "Voluntariedade, excepcionalidade, impessoalidade, transitoriedade, eficiência e supremacia do interesse público.",
        pista: "Guarde a dupla inicial: voluntária (ninguém é obrigado) e transitória/excepcional (não é permanente).",
      },
      {
        termo: "Necessidade de efetivo (art. 2º, II)",
        faz: "O ato ministerial também fixa a necessidade quantitativa e qualitativa de servidores para policiamento e fiscalização, alinhada aos calendários nacional e regional de operações e às demandas emergenciais e excepcionais.",
      },
      {
        termo: "O que pode ser delegado (art. 2º, parágrafo único)",
        faz: "Somente a competência do inciso II (definir quantos e quais servidores mobilizar) pode ser delegada ao Diretor-Geral do DPRF.",
      },
      {
        termo: "O que não se delega",
        faz: "As condições e os critérios de recebimento (inciso I) ficam exclusivos do Ministro e não podem ser delegados ao Diretor-Geral por essa regra.",
        pista: "Ministro faz as regras (I); Diretor-Geral pode receber a gestão do efetivo (II).",
      },
      {
        parte: "3. Cumulação, tributos e reflexos (Lei 13.712/2018)",
        termo: "Proibição de acumular (art. 3º)",
        faz: "A indenização de repouso não pode ser paga junto com diárias nem com indenização de campo pelo mesmo período.",
      },
      {
        termo: "Regra do maior valor (art. 3º, parágrafo único)",
        faz: "Se o servidor tiver direito às duas verbas no mesmo período, ele recebe apenas a verba indenizatória de maior valor.",
        pista: "Não soma, não divide pela metade e a diária não vence automaticamente: vence a maior.",
      },
      {
        termo: "Comparação com fronteira (Lei 12.855/2013)",
        faz: "A indenização de localidades estratégicas (Lei 12.855/2013, art. 3º) adota a mesma lógica: veda acumular com diárias e outras parcelas indenizatórias e manda pagar a de maior valor.",
      },
      {
        termo: "Isenção tributária e previdenciária (art. 4º, I)",
        faz: "Sobre a indenização não incide imposto de renda pessoa física (IRPF) nem contribuição previdenciária.",
      },
      {
        termo: "Sem incorporação ao subsídio (art. 4º, II)",
        faz: "Mesmo que o policial participe de muitas operações por anos seguidos, a verba nunca se incorpora ao subsídio.",
      },
      {
        termo: "Sem reflexo em outros direitos (art. 4º, III)",
        faz: "A indenização não serve de base de cálculo para outras vantagens, nem para aposentadoria ou pensão por morte.",
        pista: "Art. 4º = três nãos: não tributa, não incorpora e não entra em base de cálculo alguma.",
      },
      {
        parte: "4. Base da carreira e conceitos (Decreto 8.282/2014)",
        termo: "Objeto do decreto (art. 1º)",
        faz: "Aprova os critérios e procedimentos para o desenvolvimento na carreira PRF (Lei 9.654/1998) por meio de progressão e promoção.",
      },
      {
        termo: "Classes e padrões da carreira",
        faz: "Pela Lei 9.654/1998 (art. 2º-A e Anexo I-A), a carreira tem 4 classes e 18 padrões: Terceira Classe (I a III), Segunda Classe (I a VI), Primeira Classe (I a VI) e Classe Especial (I a III).",
        pista: "Sequência de padrões por classe, de baixo para cima: 3, 6, 6 e 3.",
      },
      {
        termo: "Progressão (art. 2º, I)",
        faz: "Passagem do servidor de um padrão para o padrão de vencimento logo acima, dentro da mesma classe.",
        pista: "Exemplo: sair do Padrão I para o Padrão II da Terceira Classe.",
      },
      {
        termo: "Promoção (art. 2º, II)",
        faz: "Passagem do servidor do último padrão de uma classe para o padrão inicial da classe imediatamente superior.",
        pista: "Exemplo: sair do Padrão III da Terceira Classe para o Padrão I da Segunda Classe.",
      },
      {
        termo: "Regulamentação específica (art. 3º)",
        faz: "Ato do Ministro de Estado da Justiça (hoje Justiça e Segurança Pública) estabelece os procedimentos específicos para aplicar a progressão e a promoção.",
      },
      {
        termo: "Publicação oficial (art. 12)",
        faz: "Os atos que concedem progressão e promoção devem ser publicados no Boletim Interno do Departamento de Polícia Rodoviária Federal.",
      },
      {
        parte: "5. Requisitos e metas (Decreto 8.282/2014)",
        termo: "Requisitos da progressão (art. 4º, I)",
        faz: "Exige dois pontos: cumprir interstício de 12 meses de efetivo exercício em cada padrão e alcançar resultado satisfatório na avaliação de desempenho do período.",
      },
      {
        termo: "Requisitos da promoção (art. 4º, II)",
        faz: "Exige três pontos: 12 meses de efetivo exercício no último padrão da classe, resultado satisfatório na avaliação de desempenho e capacitação com a carga horária mínima do Anexo.",
        pista: "Progressão = tempo + avaliação. Promoção = tempo + avaliação + capacitação.",
      },
      {
        termo: "Percentual de metas (art. 4º, § 3º)",
        faz: "Resultado satisfatório significa atingir pelo menos 70% das metas na progressão e 80% das metas na promoção, conforme metas definidas em ato do dirigente máximo do órgão.",
        pista: "Quem faz 75% pode progredir, mas ainda não pode ser promovido.",
      },
      {
        termo: "Exigência extra para Segunda Classe (art. 4º, § 2º)",
        faz: "Para ser promovido da Terceira para a Segunda Classe, além dos requisitos normais da promoção, o servidor precisa ter o estágio probatório homologado pelo DPRF.",
      },
      {
        termo: "Exigência extra para Classe Especial (art. 4º, § 1º)",
        faz: "Para chegar à Classe Especial, o policial precisa concluir cursos voltados especificamente a essa promoção, com conteúdos estritamente ligados às atividades do órgão, segundo o plano de capacitação do DPRF.",
      },
      {
        termo: "Contagem do interstício (art. 5º)",
        faz: "O tempo mínimo de 12 meses é contado em dias, desde a entrada em exercício no cargo, descontando ausências e afastamentos que a Lei 8.112/1990 não considera de efetivo exercício.",
      },
      {
        termo: "Suspensão do interstício (art. 5º, parágrafo único)",
        faz: "Quando o servidor se afasta sem remuneração, a contagem fica suspensa e volta a correr do ponto onde parou no dia em que ele retorna à atividade.",
        pista: "Suspensão congela e guarda o tempo anterior; não apaga o que já foi cumprido.",
      },
      {
        parte: "6. Avaliação de desempenho (Decreto 8.282/2014)",
        termo: "Finalidade da avaliação (art. 6º)",
        faz: "Serve para medir o desempenho do policial nas tarefas do cargo e a sua contribuição para alcançar as metas e os objetivos da instituição.",
      },
      {
        termo: "Três fatores mínimos (art. 6º, § 1º)",
        faz: "O ato ministerial deve avaliar ao menos: I - produtividade por parâmetros e metas prévias; II - conhecimento de métodos e técnicas do cargo; III - cumprimento de normas de procedimentos e conduta.",
      },
      {
        termo: "Gestão e calendário no ato ministerial (art. 6º, § 2º, I a III)",
        faz: "O ato do Ministro define os mecanismos de avaliação e controle, as unidades técnicas responsáveis, as datas de início e fim do ciclo, o prazo de processamento e a data dos efeitos financeiros.",
      },
      {
        termo: "Fatores extras, pesos e recursos (art. 6º, § 2º, IV a VI)",
        faz: "O mesmo ato ministerial define fatores complementares, o peso de cada fator na nota final e os procedimentos para o servidor apresentar recurso (respeitando os arts. 8º e 9º).",
      },
      {
        termo: "Mínimo de 2/3 em exercício (art. 7º)",
        faz: "A avaliação só produz efeitos se o policial tiver exercido atividades próprias do cargo durante pelo menos 2/3 de um período completo de avaliação.",
      },
      {
        termo: "Afastado em efetivo exercício (art. 7º, § 1º)",
        faz: "No afastamento considerado de efetivo exercício sem prejuízo da remuneração (Lei 8.112/1990), o servidor mantém a pontuação anterior até sair a primeira avaliação depois do retorno.",
      },
      {
        termo: "Requisitados e cedidos (art. 7º, §§ 2º e 3º)",
        faz: "Requisitado pela Presidência ou Vice-Presidência, cedido ao Ministério da Justiça ou em requisição legal: avaliado como se estivesse no DPRF. Cedido a outro órgão da União em cargo de Natureza Especial ou DAS: usa a avaliação institucional do órgão de lotação.",
      },
      {
        termo: "Proibição sem avaliação anterior (art. 7º, § 4º)",
        faz: "Não existe progressão nem promoção se o servidor não tiver uma avaliação anterior, mesmo que o motivo tenha sido afastamento considerado de efetivo exercício.",
        pista: "Sem avaliação prévia, a subida trava — sem exceção para efetivo exercício.",
      },
      {
        parte: "7. Direitos, reconsideração e recurso (Decreto 8.282/2014)",
        termo: "Garantias do servidor (art. 8º, I e II)",
        faz: "O policial tem direito de participar da avaliação conhecendo antes critérios e instrumentos, e de acompanhar o processo, com ampla divulgação e orientação pelo órgão de lotação.",
      },
      {
        termo: "Pedido de reconsideração (art. 9º)",
        faz: "Se discordar da nota, o avaliado tem 10 dias, contados do recebimento da cópia do resultado, para apresentar pedido de reconsideração justificado.",
      },
      {
        termo: "Caminho do pedido (art. 9º, § 1º)",
        faz: "O pedido é entregue à unidade de recursos humanos (RH) do DPRF, e o RH encaminha o documento à chefia imediata do servidor para análise.",
      },
      {
        termo: "Decisão da chefia imediata (art. 9º, § 2º)",
        faz: "A chefia imediata tem no máximo 5 dias para decidir, podendo aceitar tudo (deferimento total), aceitar em parte (deferimento parcial) ou negar (indeferimento).",
      },
      {
        termo: "Prazos de comunicação (art. 9º, § 3º)",
        faz: "A chefia comunica a decisão ao RH em 5 dias contados do fim do prazo de análise. Em seguida, o RH tem outros 5 dias para dar ciência ao servidor.",
        pista: "Linha do tempo: 10 (pedir) -> 5 (chefia decidir) -> 5 (avisar RH) -> 5 (RH avisar servidor).",
      },
      {
        termo: "Quando cabe recurso (art. 9º, § 4º)",
        faz: "Se o pedido de reconsideração for indeferido ou deferido só parcialmente, o servidor tem 10 dias para interpor recurso.",
      },
      {
        termo: "Quem julga o recurso (art. 9º, § 4º)",
        faz: "O recurso vai à autoridade hierarquicamente superior à chefia imediata, que decide em última instância administrativa.",
      },
      {
        termo: "Publicação e intimação (art. 9º, § 5º)",
        faz: "O resultado final do recurso é publicado no Boletim Interno do DPRF, e o servidor é intimado recebendo cópia da íntegra da decisão.",
      },
      {
        parte: "8. Capacitação e regras finais (Decreto 8.282/2014)",
        termo: "Carga horária no Anexo",
        faz: "Da Terceira para a Segunda Classe: 120 horas. Da Segunda para a Primeira: 150 horas. Da Primeira para a Especial: 360 horas em cursos específicos.",
        pista: "As horas só sobem rumo ao topo: 120, 150 e 360.",
      },
      {
        termo: "Regras do ato ministerial sobre cursos (art. 10)",
        faz: "O ato do Ministro da Justiça define: I - modalidades de cursos aceitas; II - possibilidade de somar cargas horárias; III - critérios para comprovar e validar os cursos no DPRF.",
      },
      {
        termo: "Cursos compatíveis (art. 10, § 1º)",
        faz: "Só são aceitos cursos compatíveis com as atividades do cargo de PRF e com as atribuições do Departamento de Polícia Rodoviária Federal.",
      },
      {
        termo: "Pós-graduação, mestrado e doutorado (art. 10, § 2º)",
        faz: "Certificados de pós-graduação lato sensu e diplomas de mestrado e doutorado obtidos em instituições nacionais precisam de reconhecimento do MEC; os de instituições estrangeiras precisam ser revalidados.",
      },
      {
        termo: "Uso único de cada evento (art. 10, § 3º)",
        faz: "Cada evento de capacitação só pode ser contado uma única vez. Um curso usado numa promoção não pode ser reaproveitado em outra.",
      },
      {
        termo: "Programa permanente de capacitação (art. 11)",
        faz: "Cabe ao DPRF manter programa permanente de capacitação, treinamento e desenvolvimento para profissionalizar a carreira. O parágrafo único cita o Plano Anual do Decreto 5.707/2006 (hoje substituído pelo Decreto 9.991/2019).",
      },
      {
        termo: "Regras transitórias e vigência (arts. 13 a 15)",
        faz: "Os interstícios em andamento em 2014 seguiram excepcionalmente o Decreto 84.669/1980 (sem seus arts. 3º e 6º) e não foram prejudicados. O decreto entrou em vigor na publicação e não adota datas fixas semestrais.",
      },
      {
        parte: "9. Pegadinhas",
        termo: "Trabalho involuntário na Lei 13.712",
        faz: "A banca escreve 'ainda que involuntariamente' ou 'convocação obrigatória'. Errado: a indenização exige adesão voluntária do PRF.",
      },
      {
        termo: "Cálculo proporcional dos valores",
        faz: "A banca multiplica R$ 420,00 por 2 para dizer R$ 840,00, ou divide R$ 900,00 por 2 para dizer R$ 450,00. Errado: o Anexo fixa R$ 420,00 (6h) e R$ 900,00 (12h).",
      },
      {
        termo: "Presidente ou delegação total na Lei 13.712",
        faz: "A banca troca Ministro por Presidente da República, ou diz que o Ministro delega condições e critérios ao Diretor-Geral. Errado: só o inciso II (efetivo) é delegável.",
      },
      {
        termo: "Cumulação e isenção pela metade",
        faz: "A banca diz que a diária sempre vence ou que a verba sofre contribuição previdenciária mas não IRPF. Errado: paga-se a maior e não incide nenhum dos dois.",
      },
      {
        termo: "Progressão trocada por promoção",
        faz: "A banca chama mudança de padrão na mesma classe de promoção, ou diz que promoção exige 12 meses 'em cada padrão'. Errado: na promoção são 12 meses no último padrão da classe.",
      },
      {
        termo: "Metas invertidas ou iguais",
        faz: "A banca coloca 80% para progressão e 80% para promoção, ou inverte os percentuais. Errado: 70% na progressão e 80% na promoção.",
      },
      {
        termo: "Horas e estágio probatório trocados",
        faz: "A banca inverte 120h/150h/360h, dispensa curso na Classe Especial, exige estágio probatório homologado na Primeira Classe ou permite repetir curso. Tudo errado: estágio homologado é para a Segunda Classe e cada curso vale uma vez.",
      },
      {
        termo: "Suspensão confundida com interrupção",
        faz: "A banca afirma que o afastamento sem remuneração zera o interstício. Errado: ele apenas suspende a contagem, que continua de onde parou no retorno.",
      },
      {
        termo: "Fração de 1/3 e exceção sem avaliação",
        faz: "A banca troca 2/3 por 1/3 ou diz que sem avaliação anterior há progressão quando o afastamento é de efetivo exercício. Errado: exige 2/3 e sem avaliação anterior nunca há progressão nem promoção.",
      },
      {
        termo: "Prazos invertidos e recurso ao Ministro",
        faz: "A banca troca 10 dias por 5 dias (ou 30 dias) e manda o recurso direto ao Ministro ou ao Diretor-Geral. Errado: pedir e recorrer = 10 dias; decidir, avisar RH e dar ciência = 5 dias; recurso vai à autoridade acima da chefia imediata.",
      },
    ],
    cuidado:
      "A Lei 13.712/2018 fala em 'Ministro de Estado da Segurança Pública' e o Decreto 8.282/2014 fala em 'Ministro de Estado da Justiça'; hoje as duas pastas estão reunidas no Ministério da Justiça e Segurança Pública. A Lei 13.712/2018 não teve alterações até 2026 (os valores seguem R$ 420,00 e R$ 900,00, e o parágrafo único do art. 4º foi vetado). O Decreto 8.282/2014 segue vigente, mas o Decreto 5.707/2006 citado no seu art. 11 foi revogado pelo Decreto 9.991/2019 (Política Nacional de Desenvolvimento de Pessoas); na prova, siga o texto do próprio Decreto 8.282/2014. Na comparação com a Lei 12.855/2013 (localidades estratégicas), o valor diário continua R$ 91,00 mesmo após as leis de 2026 (Leis 15.367/2026 e 15.563/2026, que ampliaram carreiras beneficiadas mas tiveram o reajuste vetado), e a Lei 14.875/2024 reajustou os subsídios da carreira PRF entre 2024 e 2026 sem mudar as 4 classes e 18 padrões da Lei 9.654/1998.",
  },
  questoes: [
    {
      topico: "Lei 13.712/2018",
      subassunto: "Natureza da indenização",
      dificuldade: 4,
      raciocinio: "Voluntária, temporária e emergencial, paga por turno ou escala.",
      enunciado:
        "Na véspera de um feriado prolongado, um PRF aceita trabalhar parte do seu repouso remunerado em uma grande operação nas rodovias federais. A verba da Lei 13.712/2018 que ele receberá tem natureza de:",
      alternativas: [
        "hora extra comum, devida sempre que o servidor passa da jornada semanal de quarenta horas, mesmo sem operação especial em curso na rodovia",
        "indenização de caráter temporário e emergencial, paga por turno ou escala a quem voluntariamente deixa de gozar parte do repouso",
        "gratificação permanente de operação, incorporada ao subsídio depois de doze participações em ações de significativa mobilização",
        "adicional noturno, devido só quando o turno trabalhado no repouso termina após as 22 horas do dia da operação",
        "indenização obrigatória, que o servidor não pode recusar quando for convocado pela chefia para atuar no período de repouso",
      ],
      correta: 1,
      explicacao:
        "O art. 1º da Lei 13.712/2018 institui indenização de caráter temporário e emergencial para o PRF que, voluntariamente, deixar de gozar integralmente do repouso remunerado. O parágrafo único diz que ela é paga por turno ou escala, para participar de ações relevantes, complexas ou emergenciais que exijam significativa mobilização.",
      explicacaoErradas:
        "Não é “hora extra comum”: depende de operação e de adesão voluntária. Não é “gratificação permanente” nem se incorpora ao subsídio. Não é “adicional noturno”. A adesão é voluntária, por isso é falso que o servidor “não pode recusar”.",
      pegadinha: "Esquecer que a participação é voluntária.",
      conhecimento: "Voluntariedade é o primeiro princípio citado no art. 2º.",
    },
    {
      topico: "Lei 13.712/2018",
      subassunto: "Valores",
      dificuldade: 5,
      raciocinio: "Anexo: 6 horas, R$ 420,00; 12 horas, R$ 900,00.",
      enunciado:
        "Na mesma operação, a PRF Lia trabalha um turno de 12 horas no seu repouso e o PRF Rui trabalha um turno de 6 horas. Pelo Anexo da Lei 13.712/2018, eles recebem, respectivamente:",
      alternativas: [
        "R$ 840,00 e R$ 420,00, porque o turno de 12 horas vale exatamente o dobro do turno de 6 horas",
        "R$ 900,00 e R$ 450,00, porque a lei fixa um valor por hora trabalhada, igual nos dois turnos",
        "R$ 420,00 e R$ 900,00, porque o valor do Anexo diminui à medida que o turno fica mais longo",
        "R$ 91,00 por dia para os dois, já que a lei repete o valor diário da indenização de fronteira",
        "R$ 900,00 e R$ 420,00, conforme os valores fixados no Anexo da lei para cada turno",
      ],
      correta: 4,
      explicacao:
        "O Anexo da Lei 13.712/2018 fixa R$ 420,00 para o turno de 6 horas e R$ 900,00 para o turno de 12 horas. Lia recebe R$ 900,00 e Rui, R$ 420,00. O turno de 12 horas vale mais que o dobro do de 6.",
      explicacaoErradas:
        "O turno de 12 horas não vale “exatamente o dobro”: são R$ 900,00, e não R$ 840,00. Não há valor “por hora trabalhada”, e Rui não recebe “R$ 450,00”. Os valores não estão invertidos: o valor não “diminui” com o turno mais longo. Os R$ 91,00 são da Lei 12.855, e a lei não “repete o valor diário da indenização de fronteira”.",
      pegadinha: "Calcular por proporção, quando a lei fixa dois valores.",
      conhecimento: "6 horas: R$ 420,00. 12 horas: R$ 900,00.",
    },
    {
      topico: "Lei 13.712/2018",
      subassunto: "Ato do Ministro",
      dificuldade: 5,
      raciocinio: "O inciso I (condições e critérios) fica com o Ministro; só o II pode ser delegado.",
      enunciado:
        "Sobre o ato que regulamenta a indenização da Lei 13.712/2018, previsto no seu art. 2º, é correto afirmar que:",
      alternativas: [
        "o Ministro pode delegar ao Diretor-Geral só a definição da necessidade quantitativa e qualitativa de servidores, e não as condições e critérios",
        "o Ministro pode delegar ao Diretor-Geral todo o conteúdo do ato, inclusive as condições, os critérios e os valores do Anexo da lei",
        "o próprio Diretor-Geral define as condições e os critérios, e o Ministro só homologa a escala de cada superintendência regional",
        "as condições são fixadas por decreto do Presidente da República, e a lei não prevê delegação alguma ao Diretor-Geral do Departamento de Polícia Rodoviária Federal",
        "o ato segue os princípios da obrigatoriedade, permanência e antiguidade, sem margem para os critérios de impessoalidade",
      ],
      correta: 0,
      explicacao:
        "O art. 2º manda o Ministro definir em ato: I, as condições e os critérios, pelos princípios da voluntariedade, excepcionalidade, impessoalidade, transitoriedade, eficiência e supremacia do interesse público; II, a necessidade quantitativa e qualitativa de servidores, conforme os calendários de operações e as atividades emergenciais. Só o inciso II pode ser delegado ao Diretor-Geral (parágrafo único).",
      explicacaoErradas:
        "Não se delega “todo o conteúdo do ato”, e os valores estão fixados na própria lei. As condições e critérios não são definidos pelo “próprio Diretor-Geral”. A lei não fala em “decreto do Presidente da República” e prevê, sim, delegação. Os princípios são voluntariedade e transitoriedade, e não “obrigatoriedade, permanência e antiguidade”.",
      pegadinha: "Achar que tudo pode ser delegado ao Diretor-Geral.",
      conhecimento: "Delegável: só a necessidade de servidores (inciso II).",
    },
    {
      topico: "Lei 13.712/2018",
      subassunto: "Cumulação",
      dificuldade: 5,
      raciocinio: "As duas leis usam a mesma regra: não acumula e paga a maior.",
      enunciado:
        "Um PRF é deslocado com diárias para uma operação de feriado e, durante ela, aceita trabalhar parte do repouso. Quanto à indenização da Lei 13.712/2018 nesses dias:",
      alternativas: [
        "ele recebe as diárias e a indenização juntas, porque a Lei 13.712 só proíbe cumular com a indenização de fronteira da Lei 12.855",
        "ele recebe só as diárias, porque a indenização da Lei 13.712 é sempre afastada quando há deslocamento",
        "ele recebe a indenização, e as diárias são descontadas do subsídio do mês seguinte, por compensação",
        "ele não pode acumular a indenização com as diárias, e recebe a verba de maior valor, regra que a Lei 12.855 também adota",
        "ele recebe metade de cada verba, para evitar o pagamento em dobro pelo mesmo período de trabalho na operação",
      ],
      correta: 3,
      explicacao:
        "O art. 3º da Lei 13.712/2018 proíbe pagar a indenização cumulativamente com diárias ou indenização de campo e manda pagar a de maior valor. A Lei 12.855/2013 tem regra parecida no seu art. 3º: veda a cumulação com diárias e outras parcelas indenizatórias e paga a de maior valor.",
      explicacaoErradas:
        "A Lei 13.712 veda a cumulação com diárias, e não “só proíbe cumular com a indenização de fronteira”. A indenização não é “sempre afastada”: paga-se a de maior valor. Diárias não são “descontadas do subsídio”. Não existe divisão em “metade de cada verba”.",
      pegadinha: "Achar que as diárias sempre vencem.",
      conhecimento: "Nas duas leis, cumulação vedada e verba de maior valor.",
    },
    {
      topico: "Lei 13.712/2018",
      subassunto: "Tributos e incorporação",
      dificuldade: 5,
      raciocinio: "Art. 4º: três efeitos negativos.",
      enunciado:
        "Um PRF que participou de muitas operações pela Lei 13.712/2018 pergunta como essa verba entra nos seus direitos futuros. Pelo art. 4º da lei, a indenização:",
      alternativas: [
        "integra o cálculo dos proventos de aposentadoria se o servidor a receber por mais de cinco anos seguidos",
        "sofre contribuição previdenciária, mas não imposto de renda, e por isso entra na base da pensão por morte",
        "não sofre imposto de renda nem contribuição previdenciária, não se incorpora ao subsídio e não é base para aposentadoria ou pensão",
        "incorpora-se ao subsídio pela média dos últimos doze meses, mas não serve de base para outras vantagens",
        "sofre imposto de renda na fonte, mas não contribuição previdenciária, e não integra a aposentadoria do servidor nem a pensão por morte",
      ],
      correta: 2,
      explicacao:
        "O art. 4º diz que a indenização: I, não sofre imposto de renda nem contribuição previdenciária; II, não se incorpora ao subsídio; III, não serve de base de cálculo para benefícios ou vantagens, nem para proventos de aposentadoria ou pensão por morte.",
      explicacaoErradas:
        "Ela não “integra o cálculo dos proventos de aposentadoria” em hipótese alguma. Não “sofre contribuição previdenciária” nem entra na pensão. Não se “incorpora ao subsídio pela média”. Não “sofre imposto de renda na fonte”.",
      pegadinha: "Achar que só um dos tributos é afastado.",
      conhecimento: "Sem imposto de renda, sem contribuição e sem reflexo na aposentadoria.",
    },
    {
      topico: "Lei 13.712/2018",
      subassunto: "Custeio e vigência",
      dificuldade: 4,
      raciocinio: "Art. 5º: dotações do próprio Departamento.",
      enunciado: "Sobre o custeio e a vigência da Lei 13.712/2018, é correto afirmar que:",
      alternativas: [
        "a despesa é custeada pelos Estados onde ocorrem as operações, por meio de convênio celebrado com a União",
        "a despesa corre por remanejamento das dotações do próprio Departamento de Polícia Rodoviária Federal, e a lei vigora desde a publicação",
        "a despesa sai de um fundo especial criado pela lei, abastecido pelas multas aplicadas durante cada operação",
        "a lei só entrou em vigor noventa dias depois de publicada, para que o ministério pudesse editar o regulamento",
        "a despesa é paga pelo Fundo Nacional de Segurança Pública, e a lei vale só para operações em rodovias de fronteira definidas pelo ministério",
      ],
      correta: 1,
      explicacao:
        "O art. 5º prevê que as despesas sejam atendidas por remanejamento das dotações do Departamento de Polícia Rodoviária Federal na lei orçamentária anual, e o art. 6º diz que a lei entra em vigor na data da publicação. A lei veio da conversão da MP 837/2018.",
      explicacaoErradas:
        "A despesa não é “custeada pelos Estados”. A lei não criou “um fundo especial”, nem usa as multas. Não houve prazo de “noventa dias”: a vigência foi imediata. A verba não sai do “Fundo Nacional de Segurança Pública” e não se limita a “rodovias de fronteira”.",
      pegadinha: "Confundir a indenização de repouso com a de fronteira.",
      conhecimento: "Vigência na data da publicação.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Progressão e promoção",
      dificuldade: 4,
      raciocinio: "Progressão: padrão a padrão. Promoção: classe a classe.",
      enunciado:
        "Um PRF da Terceira Classe, Padrão III, passa para o Padrão I da Segunda Classe. Pelo Decreto 8.282/2014, esse movimento se chama:",
      alternativas: [
        "progressão, porque toda mudança de padrão, dentro ou fora da classe, recebe esse nome no decreto",
        "remoção, porque o servidor muda de posição na carreira por ato do Ministro da Justiça",
        "enquadramento, porque a passagem de classe só ocorre na reestruturação de carreira feita por lei",
        "progressão funcional, desde que o servidor tenha cumprido 12 meses no padrão e avaliação satisfatória",
        "promoção, que é a passagem do último padrão de uma classe para o padrão inicial da classe seguinte",
      ],
      correta: 4,
      explicacao:
        "O art. 2º do Decreto 8.282/2014 define progressão como a passagem para o padrão seguinte dentro da mesma classe, e promoção como a passagem do último padrão de uma classe para o padrão inicial da classe imediatamente superior. Do Padrão III da Terceira para o Padrão I da Segunda há promoção.",
      explicacaoErradas:
        "Não é toda mudança “dentro ou fora da classe” que é progressão: fora da classe é promoção. “Remoção” é mudança de lotação, e não de posição na carreira. “Enquadramento” foi a reestruturação de 2013. A “progressão funcional” fica dentro da mesma classe.",
      pegadinha: "Chamar de progressão qualquer subida na carreira.",
      conhecimento: "Dentro da classe: progressão. Mudança de classe: promoção.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Requisitos da promoção",
      dificuldade: 5,
      raciocinio: "Promoção: 12 meses, avaliação e capacitação; 150 horas da Segunda para a Primeira.",
      enunciado:
        "Uma PRF está há 14 meses no Padrão VI da Segunda Classe, foi bem avaliada e quer ser promovida à Primeira Classe. Pelo Decreto 8.282/2014, ela precisa ainda comprovar:",
      alternativas: [
        "a capacitação exigida no Anexo, de 150 horas em cursos compatíveis com as atribuições do cargo",
        "a capacitação exigida no Anexo, de 360 horas em cursos específicos oferecidos pela própria PRF",
        "o estágio probatório homologado, requisito que só se exige para a promoção à Primeira Classe",
        "nada mais, porque a promoção depende só do tempo de 12 meses e da avaliação de desempenho",
        "24 meses no Padrão VI, porque o interstício da promoção é o dobro do exigido na progressão",
      ],
      correta: 0,
      explicacao:
        "O art. 4º, II, exige para a promoção 12 meses de efetivo exercício no último padrão, avaliação satisfatória e a capacitação do Anexo. Da Segunda para a Primeira Classe são 150 horas em cursos compatíveis com as atribuições do cargo.",
      explicacaoErradas:
        "As 360 horas em cursos específicos valem para a Classe Especial, e não para a Primeira, por isso “360 horas” não serve aqui. O estágio probatório homologado é exigido para a promoção à Segunda Classe, e não “à Primeira Classe”. A capacitação também é requisito, e é falso que não falte “nada mais”. O interstício é de 12 meses, e não “24 meses”.",
      pegadinha: "Esquecer a capacitação, que só a promoção exige.",
      conhecimento: "Progressão: tempo e avaliação. Promoção: tempo, avaliação e capacitação.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Metas",
      dificuldade: 5,
      raciocinio: "70% para progressão; 80% para promoção.",
      enunciado:
        "No ciclo de avaliação, um PRF atingiu 75% das metas de desempenho. Considerando o art. 4º, § 3º, do Decreto 8.282/2014:",
      alternativas: [
        "ele não pode progredir nem ser promovido, porque o mínimo para qualquer movimento é 80% das metas",
        "ele pode ser promovido, mas não progredir, já que a progressão exige o percentual mais alto",
        "ele pode progredir e ser promovido, porque o decreto exige só 50% das metas para ambos",
        "o resultado basta para a progressão, que exige 70% das metas, mas não para a promoção, que exige 80%",
        "o percentual de metas não conta, porque o decreto avalia só a assiduidade e a pontualidade do servidor",
      ],
      correta: 3,
      explicacao:
        "O § 3º do art. 4º considera satisfatória a avaliação de quem atinge pelo menos 70% das metas, para a progressão, e 80%, para a promoção, conforme ato do dirigente máximo do órgão. Com 75%, o servidor cumpre o requisito da progressão, mas não o da promoção.",
      explicacaoErradas:
        "O mínimo não é “80% das metas” para qualquer movimento: a progressão pede 70%. A ordem está invertida: a promoção exige o percentual maior, e não que “a progressão exige o percentual mais alto”. Não há regra de “50% das metas”. As metas contam, e o decreto não avalia “só a assiduidade e a pontualidade”.",
      pegadinha: "Inverter os percentuais da progressão e da promoção.",
      conhecimento: "Promoção é o passo maior, por isso exige mais metas.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Capacitação",
      dificuldade: 5,
      raciocinio: "120, 150 e 360 horas, de baixo para cima.",
      enunciado: "Pelo Anexo do Decreto 8.282/2014, a carga de capacitação para cada promoção é:",
      alternativas: [
        "360 horas para chegar à Segunda Classe, 150 horas para a Primeira e 120 horas para a Especial, em ordem decrescente",
        "150 horas para cada promoção, sem diferença entre as classes, desde que os cursos sejam compatíveis com o cargo",
        "120 horas para a Segunda Classe e 150 horas para a Primeira, em cursos compatíveis, e 360 horas para a Especial, em cursos específicos",
        "120 horas para a Segunda Classe e 360 horas para a Primeira, e a Classe Especial dispensa capacitação por ser cargo de direção superior na carreira",
        "a carga é definida a cada ano pelo Diretor-Geral, conforme a oferta de cursos da academia nacional da PRF",
      ],
      correta: 2,
      explicacao:
        "O Anexo do Decreto 8.282/2014 exige: da Terceira para a Segunda Classe, 120 horas; da Segunda para a Primeira, 150 horas, ambas em cursos compatíveis com as atribuições do cargo; da Primeira para a Especial, 360 horas, em cursos específicos (art. 4º, § 1º).",
      explicacaoErradas:
        "A ordem não é “decrescente”: a carga cresce rumo ao topo. Não são “150 horas para cada promoção”. A Primeira pede 150, e não 360, e a Especial não “dispensa capacitação”. A carga está no Anexo, e não “definida a cada ano pelo Diretor-Geral”.",
      pegadinha: "Trocar as cargas ou achar que a Especial dispensa cursos.",
      conhecimento: "Especial: 360 horas em cursos específicos.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Interstício",
      dificuldade: 5,
      raciocinio: "Afastamento sem remuneração suspende; no retorno, volta a correr.",
      enunciado:
        "Um PRF com 7 meses no padrão tira licença para tratar de interesses particulares, sem remuneração, por 1 ano. Quando ele voltar, pelo art. 5º do Decreto 8.282/2014:",
      alternativas: [
        "a contagem recomeça do zero, porque o afastamento sem remuneração apaga o tempo anterior no padrão",
        "a contagem retoma de onde parou, porque o interstício fica suspenso no afastamento sem remuneração",
        "ele progride logo, porque o tempo de licença conta como efetivo exercício para todos os fins",
        "a contagem continua normalmente durante a licença, e ele volta já com 19 meses no padrão",
        "ele perde o direito à progressão naquele padrão e só pode ser promovido depois de nova avaliação",
      ],
      correta: 1,
      explicacao:
        "O art. 5º conta o interstício em dias, a partir da entrada em exercício, descontadas as ausências que não são efetivo exercício. O parágrafo único diz que, no afastamento sem remuneração, a contagem fica suspensa e é retomada no retorno. O PRF volta com os 7 meses que já tinha.",
      explicacaoErradas:
        "A contagem não “recomeça do zero”: ela é suspensa. A licença sem remuneração não conta “como efetivo exercício”. A contagem não “continua normalmente durante a licença”, e ele não volta com “19 meses”. Ele não “perde o direito à progressão”.",
      pegadinha: "Confundir suspensão com interrupção.",
      conhecimento: "Suspensão: o tempo anterior fica guardado.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Avaliação de desempenho",
      dificuldade: 5,
      raciocinio: "Exercício em 2/3 do período; afastamento em efetivo exercício mantém a última nota.",
      enunciado: "Sobre a avaliação de desempenho para progressão e promoção, pelo Decreto 8.282/2014, é correto afirmar que:",
      alternativas: [
        "basta que o servidor esteja em exercício em um terço do período para que a avaliação produza efeitos",
        "o servidor afastado em efetivo exercício recebe nota zero no período, mesmo que tenha sido bem avaliado antes do afastamento",
        "a progressão pode ocorrer sem avaliação anterior quando o servidor completa o tempo exigido no padrão",
        "os fatores avaliados são só a assiduidade e a disciplina, e a produtividade fica de fora da avaliação",
        "a avaliação só produz efeitos se o servidor esteve em exercício em 2/3 do período, e sem avaliação não há progressão",
      ],
      correta: 4,
      explicacao:
        "O art. 7º diz que a avaliação só produz efeito se o servidor esteve em exercício durante pelo menos 2/3 do período. O § 1º manda usar a última pontuação de quem se afastou em efetivo exercício, e o § 4º impede progressão ou promoção sem avaliação anterior. Os fatores são produtividade, conhecimento de métodos e técnicas e cumprimento de normas (art. 6º).",
      explicacaoErradas:
        "Não basta “um terço do período”: são 2/3. O afastado em efetivo exercício mantém a última pontuação, e não recebe “nota zero”. Não há progressão “sem avaliação anterior”. A produtividade é fator, e é falso que ela “fica de fora”.",
      pegadinha: "Trocar 2/3 por 1/3 ou esquecer que a avaliação é indispensável.",
      conhecimento: "Fatores: produtividade, métodos e técnicas, cumprimento de normas.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Reconsideração e recurso",
      dificuldade: 5,
      raciocinio: "10 dias para pedir, 5 para decidir, 5 para dar ciência, 10 para recorrer.",
      enunciado: "Um PRF discorda da sua avaliação de desempenho. Pelo art. 9º do Decreto 8.282/2014:",
      alternativas: [
        "ele pode pedir reconsideração em 10 dias à unidade de RH, que a envia à chefia imediata, com decisão em 5 dias, e depois recorrer em 10 dias",
        "ele pode recorrer direto ao Ministro da Justiça em 30 dias, sem passar pela chefia imediata nem pela unidade de RH",
        "ele pode pedir reconsideração em 5 dias à própria chefia, que decide em 10 dias, cabendo recurso ao Diretor-Geral em 30 dias, em última instância administrativa",
        "a avaliação é irrecorrível, e o servidor só pode discutir o resultado na avaliação do ciclo seguinte",
        "ele pode recorrer ao Judiciário em 10 dias, que é a única via prevista no decreto para rever a avaliação",
      ],
      correta: 0,
      explicacao:
        "O art. 9º permite pedido de reconsideração em 10 dias, entregue à unidade de recursos humanos, que o encaminha à chefia imediata. A decisão sai em 5 dias e o servidor é comunicado em 5 dias. Da decisão cabe recurso em 10 dias à autoridade imediatamente superior à chefia, em última instância. O resultado sai no Boletim Interno.",
      explicacaoErradas:
        "O recurso não vai “direto ao Ministro da Justiça em 30 dias”. Os prazos não são “em 5 dias” para pedir e “em 10 dias” para decidir. A avaliação não é “irrecorrível”. O decreto prevê a via administrativa, e não fala em “recorrer ao Judiciário”.",
      pegadinha: "Inverter os prazos de 10 e 5 dias.",
      conhecimento: "Pedir e recorrer: 10 dias. Decidir e comunicar: 5 dias.",
    },
    {
      topico: "Decreto 8.282/2014",
      subassunto: "Cursos válidos",
      dificuldade: 4,
      raciocinio: "Cursos compatíveis; pós-graduação reconhecida; cada evento conta uma vez.",
      enunciado:
        "Para a promoção, um PRF apresenta um mestrado feito no exterior, sem revalidação, e um curso de tiro já usado na promoção anterior. Pelo art. 10 do Decreto 8.282/2014:",
      alternativas: [
        "os dois cursos valem, porque todo curso concluído na carreira pode ser reaproveitado em cada nova promoção",
        "só o mestrado vale, porque cursos de pós-graduação estrangeiros dispensam revalidação para fins de carreira policial",
        "só o curso de tiro vale, porque cursos práticos podem ser usados de novo sempre que forem refeitos",
        "nenhum dos dois vale: o curso estrangeiro precisa de revalidação, e cada evento de capacitação conta uma vez",
        "os dois valem pela metade da carga horária, regra aplicada a cursos repetidos ou sem reconhecimento",
      ],
      correta: 3,
      explicacao:
        "O art. 10 aceita só cursos compatíveis com as atribuições do cargo. Pós-graduação lato sensu, mestrado e doutorado precisam de reconhecimento do MEC, se nacionais, ou de revalidação, se estrangeiros. E cada evento de capacitação só pode ser computado uma vez.",
      explicacaoErradas:
        "Não se pode reaproveitar “em cada nova promoção”: cada evento conta uma vez. O mestrado estrangeiro não dispensa revalidação, e é falso que cursos estrangeiros “dispensam revalidação”. O curso de tiro já usado não pode ser usado “de novo”. Não existe regra de “metade da carga horária”.",
      pegadinha: "Reaproveitar o mesmo curso em duas promoções.",
      conhecimento: "Estrangeiro: revalidação. Nacional: reconhecimento do MEC.",
    },
  ],
};

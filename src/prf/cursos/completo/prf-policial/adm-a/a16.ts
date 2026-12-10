import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "adm-a-16",
  resumo: {
    ideia:
      "Nepotismo é usar o cargo para dar emprego público a parente. Esta aula estuda o Decreto 7.203/2010, que proíbe o nepotismo no Executivo federal, e o liga à Súmula Vinculante 13, à Lei 8.112, à Lei de Improbidade e à Lei de Licitações. São 12 blocos: O que é nepotismo e por que é proibido; Alcance do decreto: órgão e entidade; Quem é familiar; De quem não se pode nomear o parente; O que é vedado (art. 3º); O que não é nepotismo (art. 4º); Providências e apuração (arts. 5º a 8º); Nepotismo nas licitações e contratos; Comparação: súmula, decreto e Lei 8.112; Entendimentos dos tribunais; Nepotismo como improbidade; Casos para treinar.",
    itens: [
      {
        parte: "1. O que é nepotismo e por que é proibido",
        termo: "Nepotismo",
        faz: "Favorecer parentes na ocupação de cargos, funções ou contratos públicos por causa do laço familiar, e não por mérito.",
      },
      {
        termo: "Princípios violados",
        faz: "Impessoalidade (o critério vira o parentesco), moralidade (uso do cargo em proveito da família), eficiência (o escolhido pode não ser o mais capaz) e igualdade de acesso aos cargos públicos.",
      },
      {
        termo: "Não depende de lei",
        faz: "A proibição decorre direto dos princípios do art. 37 da CF. Por isso vale em todos os Poderes e entes, mesmo onde não existe lei local sobre o assunto.",
        pista: "ERRADO dizer que o nepotismo só é proibido onde há lei específica.",
      },
      {
        termo: "Súmula Vinculante 13",
        faz: "Proíbe nomear cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o 3º grau, da autoridade nomeante ou de servidor da mesma pessoa jurídica em cargo de direção, chefia ou assessoramento, para cargo em comissão, de confiança ou função gratificada, em qualquer Poder e em todos os entes, incluído o ajuste por designações recíprocas.",
      },
      {
        termo: "Onde entra o Decreto 7.203",
        faz: "Detalha a vedação no âmbito da administração pública federal direta e indireta (art. 1º) e vai além da súmula: alcança também temporários, estagiários e contratação direta de empresas.",
      },
      {
        parte: "2. Alcance do decreto: órgão e entidade",
        termo: "Órgão (art. 2º, I)",
        faz: "1) A Presidência da República, compreendendo a Vice-Presidência, a Casa Civil, o Gabinete Pessoal e a Assessoria Especial; 2) os órgãos da Presidência comandados por Ministro de Estado ou autoridade equiparada; 3) os Ministérios.",
      },
      {
        termo: "Entidade (art. 2º, II)",
        faz: "Autarquia, fundação, empresa pública e sociedade de economia mista.",
        pista: "As estatais (empresa pública e sociedade de economia mista) também estão dentro.",
      },
      {
        termo: "Vinculadas contam como o órgão",
        faz: "Para as vedações, as autarquias e fundações vinculadas a um órgão são consideradas parte do âmbito desse órgão (art. 2º, parágrafo único).",
      },
      {
        termo: "Regra do mesmo órgão",
        faz: "A vedação do art. 3º vale no âmbito de cada órgão e de cada entidade. A exceção é a família do Presidente e do Vice-Presidente, para quem a vedação alcança todo o Executivo federal.",
      },
      {
        parte: "3. Quem é familiar",
        termo: "Familiar (art. 2º, III)",
        faz: "Cônjuge, companheiro ou parente em linha reta ou colateral, por consanguinidade ou afinidade, até o 3º grau.",
      },
      {
        termo: "Como contar graus",
        faz: "Na linha reta, cada geração é um grau. Na colateral, sobe-se até o parente em comum e desce-se até a outra pessoa, contando cada passo.",
      },
      {
        termo: "1º grau",
        faz: "Pais e filhos. Por afinidade: sogro, sogra, genro, nora, padrasto, madrasta e enteados.",
      },
      {
        termo: "2º grau",
        faz: "Avós, netos e irmãos. Por afinidade: avós e netos do cônjuge e os cunhados.",
      },
      {
        termo: "3º grau",
        faz: "Bisavós, bisnetos, tios e sobrinhos.",
        pista: "Primo é parente de 4º grau: fica fora da vedação.",
      },
      {
        termo: "Limite da afinidade",
        faz: "O parentesco por afinidade só alcança ascendentes, descendentes e irmãos do cônjuge ou companheiro (Código Civil, art. 1.595, § 1º). Na linha reta, ele não acaba com o fim do casamento ou da união estável (§ 2º).",
        pista: "Ex-sogro continua sogro para fins de parentesco; ex-cunhado deixa de ser.",
      },
      {
        termo: "Companheiro",
        faz: "Quem vive em união estável entra na vedação como o cônjuge, inclusive em união entre pessoas do mesmo sexo.",
      },
      {
        parte: "4. De quem não se pode nomear o parente",
        termo: "Agentes de referência (art. 3º)",
        faz: "Ministro de Estado; a autoridade administrativa máxima do órgão ou entidade; e o ocupante de cargo em comissão ou função de confiança de direção, chefia ou assessoramento.",
      },
      {
        termo: "Presidente e Vice-Presidente",
        faz: "As vedações se estendem aos familiares do Presidente e do Vice-Presidente da República e, nesse caso, abrangem todo o Poder Executivo federal (art. 3º, § 2º).",
      },
      {
        termo: "Servidor sem chefia",
        faz: "O parentesco com servidor que não ocupa cargo de direção, chefia ou assessoramento (nem é a autoridade que nomeia) não gera, por si só, a vedação.",
      },
      {
        parte: "5. O que é vedado (art. 3º)",
        termo: "Cargo em comissão ou função de confiança",
        faz: "É vedado nomear ou designar familiar dos agentes de referência para cargo em comissão ou função de confiança no mesmo órgão ou entidade.",
      },
      {
        termo: "Contratação temporária",
        faz: "É vedado contratar familiar para atender necessidade temporária de excepcional interesse público, salvo se a contratação foi precedida de processo seletivo regular.",
      },
      {
        termo: "Estágio",
        faz: "É vedado contratar familiar como estagiário, salvo se houve processo seletivo que garanta a igualdade entre os concorrentes.",
        pista: "Temporário e estágio: a seleção regular e isonômica afasta a vedação.",
      },
      {
        termo: "Nepotismo cruzado (art. 3º, § 1º)",
        faz: "Também é vedado o ajuste para burlar a regra, principalmente por nomeações ou designações recíprocas: 'eu nomeio o seu parente e você nomeia o meu'.",
      },
      {
        termo: "Contratação direta de empresa (art. 3º, § 3º)",
        faz: "É vedada a contratação direta, sem licitação, de pessoa jurídica que tenha administrador ou sócio com poder de direção que seja familiar de ocupante de cargo em comissão ou função de confiança da área responsável pela demanda ou pela contratação, ou de autoridade hierarquicamente superior a ele.",
        pista: "Três condições juntas: sem licitação + familiar com poder de direção na empresa + agente da área ou superior dele.",
      },
      {
        parte: "6. O que não é nepotismo (art. 4º)",
        termo: "Servidor efetivo ou empregado permanente",
        faz: "Não é vedada a nomeação ou designação de servidor federal de cargo efetivo ou de empregado federal permanente, inclusive aposentado, desde que haja compatibilidade de escolaridade ou da atividade com a complexidade do cargo em comissão ou função, além da qualificação profissional.",
        pista: "A exceção exige compatibilidade: efetivo sem qualificação para a função não está protegido.",
      },
      {
        termo: "Cargo mais alto que o do parente",
        faz: "Não é vedada a nomeação de pessoa, mesmo sem vínculo com a Administração, para cargo em comissão de nível hierárquico mais alto que o do agente público parente.",
        pista: "A lógica: quem está abaixo não tem poder para nomear quem fica acima.",
      },
      {
        termo: "Nomeação anterior ao laço familiar",
        faz: "Não é nepotismo a nomeação feita antes de surgir o vínculo familiar (por exemplo, casamento posterior), desde que não haja ajuste prévio para burlar a vedação.",
      },
      {
        termo: "Quem já trabalhava antes",
        faz: "Não é vedado manter ou mover pessoa que já estava em exercício no órgão antes do vínculo familiar, para cargo, função ou emprego de nível igual ou mais baixo que o anterior.",
      },
      {
        termo: "Limite de todas as exceções",
        faz: "Em qualquer caso, é vedado manter familiar em cargo em comissão ou função de confiança sob subordinação direta do agente público (art. 4º, parágrafo único).",
        pista: "Mesmo na exceção, parente nunca fica como subordinado direto em cargo de confiança.",
      },
      {
        termo: "Concurso público",
        faz: "Ingressar por concurso não é nepotismo: o aprovado pode trabalhar no mesmo órgão que o parente. O problema está nos cargos e funções de livre escolha.",
      },
      {
        parte: "7. Providências e apuração (arts. 5º a 8º)",
        termo: "Exoneração ou dispensa (art. 5º)",
        faz: "Verificado o nepotismo, cabe ao titular do órgão ou entidade exonerar ou dispensar o agente. Se não for da sua alçada, deve pedir a providência à autoridade que nomeou, designou ou contratou, sob pena de responsabilidade.",
      },
      {
        termo: "Papel da CGU (art. 5º, parágrafo único)",
        faz: "A Controladoria-Geral da União notifica às autoridades competentes os casos de nepotismo de que souber, sem tirar delas o dever permanente de zelar pelo cumprimento do decreto e de apurar situações irregulares.",
      },
      {
        termo: "Apuração específica (art. 6º)",
        faz: "São apurados os indícios de influência dos agentes na nomeação, designação ou contratação de familiares em hipóteses não previstas no decreto e na contratação de familiares por empresa terceirizada ou por entidade que desenvolva projeto no órgão.",
        pista: "Pressionar a terceirizada para contratar o parente também é investigado.",
      },
      {
        termo: "Cláusula em editais e convênios (art. 7º)",
        faz: "Editais de licitação de serviço terceirizado e convênios com entidades que desenvolvam projetos devem proibir que familiar do agente público preste serviço no órgão em que ele tem cargo em comissão ou função de confiança.",
      },
      {
        termo: "Casos omissos (art. 8º)",
        faz: "Os casos omissos e as dúvidas sobre o decreto são resolvidos pela Controladoria-Geral da União.",
      },
      {
        parte: "8. Nepotismo nas licitações e contratos",
        termo: "Impedido de licitar",
        faz: "Na Lei 14.133/2021 (art. 14, IV), não pode disputar licitação quem tem vínculo técnico, comercial, econômico, financeiro, trabalhista ou civil com dirigente do órgão ou com agente que atua na licitação, na fiscalização ou na gestão do contrato, nem quem é cônjuge, companheiro ou parente dele até o 3º grau.",
      },
      {
        termo: "Nepotismo pela terceirizada",
        faz: "Durante o contrato, a empresa contratada não pode empregar cônjuge, companheiro ou parente até o 3º grau de dirigente do órgão ou de agente que atue na licitação, fiscalização ou gestão do contrato; a proibição deve constar do edital (Lei 14.133, art. 48, parágrafo único).",
      },
      {
        parte: "9. Comparação: súmula, decreto e Lei 8.112",
        termo: "Súmula 13 na comparação",
        faz: "Vale para todos os Poderes e entes; foca cargo em comissão, de confiança e função gratificada; parentesco até o 3º grau; inclui o nepotismo cruzado.",
      },
      {
        termo: "Decreto 7.203",
        faz: "Vale só para o Executivo federal; além dos cargos de confiança, alcança temporários e estagiários sem seleção, contratação direta de empresas e terceirização; traz exceções expressas.",
      },
      {
        termo: "Lei 8.112, art. 117, VIII",
        faz: "Proíbe ao servidor manter sob sua chefia imediata, em cargo ou função de confiança, cônjuge, companheiro ou parente até o 2º grau civil. A pena é advertência (art. 129).",
        pista: "Atenção ao grau: na Lei 8.112 é até o 2º grau; na súmula e no decreto, até o 3º.",
      },
      {
        parte: "10. Entendimentos dos tribunais",
        termo: "Cargos de natureza política",
        faz: "Em regra, o STF não aplica a Súmula 13 à nomeação para cargos políticos (como Ministro de Estado ou Secretário). A exceção é quando há fraude, troca de favores ou falta evidente de qualificação técnica ou de idoneidade moral do nomeado.",
      },
      {
        termo: "Iniciativa da lei",
        faz: "Lei que proíbe o nepotismo não é de iniciativa exclusiva do chefe do Executivo: o Legislativo pode propor.",
      },
      {
        parte: "11. Nepotismo como improbidade",
        termo: "Lei 8.429, art. 11, XI",
        faz: "Nomear cônjuge, companheiro ou parente até o 3º grau da autoridade nomeante ou de servidor da mesma pessoa jurídica com cargo de direção, chefia ou assessoramento para cargo em comissão, de confiança ou função gratificada, inclusive por designações recíprocas, é improbidade que atenta contra os princípios.",
      },
      {
        termo: "Exige dolo",
        faz: "A improbidade exige dolo. A mera nomeação ou indicação política feita por quem tem mandato eletivo não basta: é preciso provar o dolo com finalidade ilícita (art. 11, § 5º).",
      },
      {
        termo: "Sanções (art. 12, III)",
        faz: "Multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios fiscais ou de crédito por até 4 anos.",
        pista: "Nessa modalidade não há perda da função nem suspensão dos direitos políticos.",
      },
      {
        parte: "12. Casos para treinar",
        termo: "Sobrinho do diretor",
        faz: "Diretor de autarquia federal nomeia o sobrinho para cargo em comissão na mesma autarquia: vedado (colateral de 3º grau).",
      },
      {
        termo: "Primo do diretor",
        faz: "O mesmo diretor nomeia o primo: o decreto não alcança, porque primo é 4º grau.",
        pista: "Mesmo fora do decreto, a nomeação ainda precisa respeitar impessoalidade e moralidade.",
      },
      {
        termo: "Cunhado do chefe",
        faz: "Chefe de divisão nomeia o cunhado para função de confiança: vedado (afinidade de 2º grau).",
      },
      {
        termo: "Irmão servidor efetivo",
        faz: "Servidor efetivo qualificado, irmão de um coordenador, é designado para função de confiança em outro setor do mesmo órgão: permitido pela exceção do art. 4º, I. Se ficar subordinado direto ao irmão: vedado.",
      },
      {
        termo: "Filho no estágio",
        faz: "Filho do superintendente aprovado em seleção isonômica de estágio: permitido. Filho contratado como estagiário sem seleção: vedado.",
      },
      {
        termo: "Empresa do genro",
        faz: "Setor chefiado pelo sogro contrata sem licitação empresa dirigida pelo genro dele: vedado (afinidade de 1º grau, art. 3º, § 3º).",
      },
      {
        termo: "Troca entre colegas",
        faz: "Dois diretores combinam: um nomeia a filha do outro, e o outro nomeia o filho do primeiro: nepotismo cruzado, vedado.",
      },
      {
        termo: "Casamento depois",
        faz: "Servidora ocupa função de confiança e depois se casa com o diretor do setor: a nomeação anterior não vira nepotismo, salvo ajuste para burlar a regra. Mas ela não pode continuar em cargo de confiança sob subordinação direta dele.",
      },
    ],
    cuidado:
      "Cuidado: 1) familiar vai até o 3º grau (primo, 4º grau, fica fora); 2) na Lei 8.112 a proibição de chefia imediata vai só até o 2º grau; 3) temporário e estágio são permitidos com seleção regular e isonômica; 4) as exceções do art. 4º nunca permitem subordinação direta em cargo de confiança; 5) a vedação vale dentro de cada órgão ou entidade, mas a família do Presidente e do Vice fica vedada em todo o Executivo federal.",
  },
  questoes: [],
};

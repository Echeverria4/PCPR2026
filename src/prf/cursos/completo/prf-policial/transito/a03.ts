import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-03",
  resumo: {
    ideia:
      "A Lei 14.599/2023 mexeu nas definições do Anexo I, na composição do Contran e no exame toxicológico das categorias C, D e E. Vale decorar prazos e penalidades. São 51 blocos: operação e policiamento; novos termos do Anexo I; Contran depois de 2023; sinistros e estatística; quem autua o quê; troca de acidente por sinistro; veículos, registro e inspeção; habilitação e formação; exame toxicológico; infrações ligadas a sinistro; medidas e processo; crimes ligados a sinistro; prazos e metas da lei; sinalização de emergência; capacete: uso e certificação; capacete: viseira e óculos; capacete: fiscalização e infrações; medidor de velocidade: tipos; medidor: estudos e locais; medidor portátil; placa R-19, auto e prazos; crianças: regra geral; crianças: exceções e airbag; campanhas educativas; modificação de veículos: rito; suspensão, GNV e cor; modificações proibidas e eixos; pesos e dimensões: medidas; pesos por eixo e PBT; AET e combinações longas; ônibus articulados e sinalização; pesagem, tolerância e multa; carga externa; bicicleta e infrações da carga; cronotacógrafo; placa PIV: modelo; fabricante e estampador; placas especiais; clonagem e troca obrigatória; baixa do registro; mototáxi e motofrete; motofrete: carga e proibições; condutor estrangeiro; videomonitoramento; auto e notificação da autuação; condutor infrator e proprietário; defesa, advertência e penalidade; pagamento, juros e parcelamento; edital, prazos e regras finais; PNATRANS; leituras de prova.",
    itens: [
      {
        parte: "1. Operação e policiamento",
        termo: "Operação de trânsito",
        faz: "Monitoramento técnico, com base em engenharia de tráfego, da fluidez, do estacionamento e da parada na via. Reduz interferências (veículo quebrado, sinistrado ou mal estacionado) e inclui socorro imediato e informação a pedestres e condutores.",
        pista: "Redação dada pela Lei 14.599/23, que trocou “acidentados” por “sinistrados”.",
      },
      {
        termo: "Patrulhamento ostensivo",
        faz: "Função da PRF: prevenir e reprimir infrações penais na sua competência e garantir as normas de segurança de trânsito, para assegurar a livre circulação e prevenir sinistros.",
        pista: "Patrulhamento ostensivo = PRF.",
      },
      {
        termo: "Policiamento ostensivo de trânsito",
        faz: "Função das Polícias Militares: prevenir e reprimir atos ligados à segurança pública e garantir as normas de segurança de trânsito, assegurando a livre circulação e evitando sinistros.",
        pista: "Policiamento ostensivo de trânsito = PM.",
      },
      {
        termo: "Patrulhamento (verbete simples)",
        faz: "O verbete “patrulhamento”, sem complemento, foi revogado pela Lei 14.599/23. Hoje o Anexo I traz patrulhamento ostensivo e patrulhamento viário.",
      },
      {
        termo: "Patrulhamento viário",
        faz: "Função dos agentes de trânsito dos órgãos executivos de trânsito e rodoviários, para garantir a segurança viária (art. 144, § 10, da Constituição).",
        pista: "Veio da Lei 14.229/21, e não da 14.599/23.",
      },
      {
        termo: "Ostensivo em prova",
        faz: "Item que diz que a PM faz “patrulhamento ostensivo” está errado. A PM faz policiamento ostensivo de trânsito; a PRF faz patrulhamento ostensivo.",
      },
      {
        parte: "2. Novos termos do Anexo I",
        termo: "Sinistro de trânsito",
        faz: "Evento que causa dano ao veículo ou à carga e/ou lesão a pessoas ou animais, podendo trazer prejuízo ao trânsito, à via ou ao meio ambiente. Pelo menos uma das partes está em movimento, em via terrestre ou área aberta ao público.",
        pista: "Basta uma das partes estar em movimento.",
      },
      {
        termo: "Quadriciclo",
        faz: "4 rodas, até 450 kg para passageiros e até 600 kg para carga.",
        pista: "Veículo automotor, com ou sem cabine. O peso é a massa em ordem de marcha.",
      },
      {
        termo: "Triciclo",
        faz: "Veículo automotor de 3 rodas, com ou sem cabine, com condutor sentado ou montado, que não tem as características de ciclomotor.",
      },
      {
        termo: "Veículo automotor",
        faz: "Abrange combustão, elétrico e híbrido, além do ônibus ligado a linha elétrica sem trilhos.",
        pista: "Circula por meios próprios e leva pessoas e coisas ou puxa outros veículos.",
      },
      {
        termo: "Veículo especial",
        faz: "Veículo de passageiro, de carga, de tração, de coleção ou misto com características diferentes para uma função especial, que exige arranjos próprios da carroceria ou do equipamento.",
      },
      {
        parte: "3. Contran depois de 2023",
        termo: "Composição do Contran",
        faz: "Formado por ministros de Estado de várias áreas, como ciência e tecnologia, educação, defesa, meio ambiente, saúde, justiça, relações exteriores, agropecuária, transportes terrestres, segurança pública e mobilidade urbana (art. 10).",
      },
      {
        termo: "Contran",
        faz: "Presidido pelo ministro ao qual se subordina o órgão máximo executivo. Decide por maioria absoluta.",
        pista: "Art. 10, § 3º-A, incluído pela Lei 14.599/23.",
      },
      {
        termo: "Representante do ministro",
        faz: "O ministro pode se fazer representar por servidor de nível igual ou superior a CCE 17 ou, se for militar, por oficial-general (art. 10, § 4º).",
      },
      {
        termo: "Deliberação ad referendum",
        faz: "Em caso de urgência e relevante interesse público, o presidente do Contran pode editar deliberação ad referendum do Plenário (art. 12, § 3º).",
      },
      {
        termo: "Prazo de 120 dias",
        faz: "Se o Plenário não aprovar a deliberação em 120 dias, ela perde a eficácia, mas os efeitos já produzidos ficam mantidos. É vedada a reedição (art. 12, § 4º).",
      },
      {
        termo: "Estímulos comportamentais",
        faz: "Norma do Contran pode prever sinalização horizontal ou vertical com técnicas de estímulos comportamentais para reduzir sinistros (art. 12, § 5º).",
      },
      {
        parte: "4. Sinistros e estatística",
        termo: "Renaest",
        faz: "Registro Nacional de Sinistros e Estatísticas de Trânsito. Quem organiza e mantém é o órgão máximo executivo de trânsito da União (art. 19, XXXII).",
      },
      {
        termo: "Modelo de coleta",
        faz: "O órgão máximo executivo da União fixa o modelo padrão de coleta de informações sobre sinistros e estatísticas de trânsito (art. 19, XI).",
      },
      {
        termo: "Educação nas escolas",
        faz: "O órgão máximo executivo da União promove, com o Ministério da Educação e seguindo as diretrizes do Contran, programas de educação de trânsito nas escolas (art. 19, XV).",
      },
      {
        termo: "PRF e locais de sinistro",
        faz: "Nas rodovias e estradas federais, a PRF faz o levantamento dos locais de sinistro e dos serviços de socorro (art. 20, IV) e coleta dados e estuda os sinistros e suas causas (art. 20, VII).",
      },
      {
        termo: "Perícia administrativa",
        faz: "A PRF realiza perícia administrativa nos locais de sinistros de trânsito (art. 20, XIII).",
        pista: "Competência nova, trazida pela Lei 14.599/23.",
      },
      {
        termo: "Estudos dos demais órgãos",
        faz: "Órgãos rodoviários (art. 21, IV), órgãos estaduais de trânsito (art. 22, IX) e municipais (art. 24, IV) também coletam dados e estudam os sinistros e suas causas.",
      },
      {
        parte: "5. Quem autua o quê",
        termo: "Regra do órgão estadual",
        faz: "O órgão estadual de trânsito fiscaliza, autua e aplica medidas e penalidades das infrações do CTB, menos as privativas do município (art. 22, V e VI).",
      },
      {
        termo: "Suspensão pelo órgão estadual",
        faz: "O processo de suspensão é do órgão estadual quando o condutor atinge o limite de pontos ou quando a infração prevê suspensão específica e a autuação foi do próprio órgão estadual (art. 22, § 1º).",
      },
      {
        termo: "Privativas do Estado",
        faz: "Arts. 165-D, 233, 240, 241, 242, 243 e 330, § 5º (art. 22, § 2º).",
        pista: "Temas de cadastro: toxicológico periódico, registro, baixa, atualização de dados, falsa declaração de domicílio, aviso da seguradora e livros de oficina.",
      },
      {
        termo: "Regra do órgão municipal",
        faz: "O município fiscaliza nas vias, nas edificações de uso público e nas privadas de uso coletivo. Aplica advertência por escrito, multa e medidas, menos as privativas do Estado (art. 24, VI).",
      },
      {
        termo: "Edificação privada de uso coletivo",
        faz: "Ali o município só fiscaliza o uso de vagas reservadas em estacionamentos (art. 24, § 3º).",
      },
      {
        termo: "Privativas do Município",
        faz: "Arts. 95, 181, 182, 183, 218, 219, 231 (V e X), 245, 246 e 279-A (art. 24, § 4º).",
        pista: "Obra na via, estacionar, parar, velocidade, excesso de peso e de CMT, mercadoria na via, obstáculo sem sinal e veículo abandonado.",
      },
      {
        termo: "Competência concorrente",
        faz: "Fora das listas privativas, Estados e municípios fiscalizam, autuam e aplicam penalidades de forma concorrente (art. 24-A).",
      },
      {
        termo: "Delegação por convênio",
        faz: "As competências privativas do Estado e do município podem ser delegadas por convênio (art. 24-A, parágrafo único, ligado ao art. 25).",
      },
      {
        parte: "6. Troca de acidente por sinistro",
        termo: "Buzina e sinistro",
        faz: "A buzina, em toque breve, serve para fazer advertências e evitar sinistros (art. 41, I).",
      },
      {
        termo: "Seguro em competição",
        faz: "Competição na via aberta exige, entre outros, contrato de seguro contra riscos e sinistros em favor de terceiros (art. 67, III).",
      },
      {
        termo: "Sem ponto de parada",
        faz: "Regra do Contran define quando o motorista profissional de carga pode descumprir, com justificativa, o tempo de direção e descanso: falta de pontos de parada na rota ou vagas esgotadas (art. 67-C, § 8º).",
      },
      {
        termo: "Educação e prevenção",
        faz: "A Educação promove planos de redução de sinistros com núcleos universitários (art. 76). A Saúde faz campanha de primeiros socorros (art. 77). Vários ministérios, via Contran, fazem programas de prevenção (art. 78).",
      },
      {
        termo: "Sinalização experimental",
        faz: "O órgão máximo executivo da União pode autorizar, em caráter experimental e por prazo prefixado, sinalização e equipamentos não previstos no CTB (art. 80, § 2º).",
      },
      {
        termo: "Circulação experimental",
        faz: "O Contran pode autorizar, em caráter experimental e por prazo prefixado, a circulação de veículos ou combinações fora das condições normais (art. 103, § 3º).",
      },
      {
        parte: "7. Veículos, registro e inspeção",
        termo: "Espécie especial",
        faz: "Pelo art. 96, a espécie “especial” lista 12 tipos: motocicleta, triciclo, automóvel, micro-ônibus, ônibus, reboque ou semirreboque, camioneta, caminhão, caminhão-trator, caminhonete, utilitário e motor-casa.",
      },
      {
        termo: "Quem regula a inspeção",
        faz: "A inspeção é obrigatória. O Contran cuida dos itens de segurança; o Conama, dos gases poluentes e do ruído (art. 104).",
      },
      {
        termo: "Isenção de 3 anos",
        faz: "Veículo novo particular, para até 7 passageiros, fica 3 anos sem inspeção a partir do 1º licenciamento, se mantiver as características de fábrica e não tiver sinistro com dano de média ou grande monta (art. 104, § 6º).",
      },
      {
        termo: "Isenção de 2 anos",
        faz: "Os demais veículos novos ficam 2 anos sem inspeção, nas mesmas condições (art. 104, § 7º).",
      },
      {
        termo: "Tratores agrícolas",
        faz: "Tratores e máquinas agrícolas que podem andar na via têm registro único, sem ônus, em cadastro do Ministério da Agricultura e Pecuária (arts. 115, § 4º-A, e 129-A). O registro é feito por empresas credenciadas pelos órgãos estaduais.",
      },
      {
        termo: "Placa particular policial",
        faz: "Veículos da União e dos Estados, ou sob posse de órgãos de segurança pública, só usam placa particular em serviço reservado de caráter policial. A placa é pedida ao órgão estadual e fica vinculada ao órgão solicitante (art. 116).",
      },
      {
        termo: "Registro e licenciamento",
        faz: "Registro no órgão estadual, no município de domicílio ou residência do dono (art. 120). Licenciamento anual no órgão estadual onde o veículo está registrado (art. 130).",
      },
      {
        termo: "CLA físico ou digital",
        faz: "O Certificado de Licenciamento Anual sai em meio físico e/ou digital, à escolha do proprietário (art. 131).",
      },
      {
        termo: "Recall e licenciamento",
        faz: "O Contran pode, em caráter excepcional, prorrogar a exigência ligada ao recall se faltarem peças ou se for preciso escalonar o atendimento aos consumidores (art. 131, § 7º).",
      },
      {
        parte: "8. Habilitação e formação",
        termo: "Onde se fazem os exames",
        faz: "No órgão estadual do domicílio ou residência do candidato, ou na sede estadual do próprio órgão (art. 140).",
      },
      {
        termo: "Processo de habilitação",
        faz: "O Contran regulamenta o processo de habilitação, a aprendizagem e a autorização para conduzir ciclomotores (art. 141).",
      },
      {
        termo: "Instrutor autorizado",
        faz: "A formação é feita por instrutor autorizado pelo órgão estadual, ligado ou não a entidade credenciada (art. 155).",
      },
      {
        termo: "Novos exames após crime",
        faz: "Condenado por delito de trânsito faz novos exames para voltar a dirigir, mesmo que reconhecida a prescrição (art. 160).",
      },
      {
        termo: "Sinistro grave",
        faz: "O envolvido em sinistro grave pode ter de refazer os exames, a juízo da autoridade estadual, com ampla defesa (art. 160, § 1º).",
      },
      {
        parte: "9. Exame toxicológico",
        termo: "Exame toxicológico",
        faz: "C, D e E comprovam resultado negativo para obter e renovar a CNH. Janela mínima de detecção: 90 dias.",
      },
      {
        termo: "Exame periódico",
        faz: "Menores de 70 anos repetem a cada 2 anos e 6 meses, mesmo com a CNH válida.",
      },
      {
        termo: "Sem exame na obtenção",
        faz: "Quem não faz o exame fica impedido de obter ou renovar a CNH até ter resultado negativo, além das sanções do art. 165-B (art. 148-A, § 8º, I).",
      },
      {
        termo: "Resultado positivo",
        faz: "No periódico, suspensão por 3 meses, até novo exame negativo. Há contraprova e recurso, sem efeito suspensivo.",
        pista: "É vedado aplicar outras penalidades, mesmo acessórias (art. 148-A, § 5º, II).",
      },
      {
        termo: "Aviso de 30 dias",
        faz: "O órgão máximo executivo da União avisa o condutor, pelo sistema de notificação eletrônica, 30 dias antes do vencimento do exame e das penalidades por não fazê-lo (art. 148-A, § 9º).",
      },
      {
        termo: "Art. 165-B",
        faz: "Dirigir sem o exame: gravíssima, multa de 5 vezes. Reincidência em 12 meses: multa de 10 vezes e suspensão.",
      },
      {
        termo: "Trinta dias",
        faz: "No exame periódico, a infração só se configura após o 30º dia do vencimento.",
      },
      {
        termo: "Art. 165-C",
        faz: "Dirigir com resultado positivo no exame: gravíssima, multa de 5 vezes. Reincidência em 12 meses: multa de 10 vezes e suspensão.",
      },
      {
        termo: "Art. 165-D",
        faz: "Deixar de fazer o exame periódico depois de 30 dias do vencimento: gravíssima, multa de 5 vezes, mesmo sem dirigir. Quem aplica é o órgão de registro da CNH do infrator.",
        pista: "165-B pune dirigir sem o exame; 165-D pune só deixar de fazer.",
      },
      {
        parte: "10. Infrações ligadas a sinistro",
        termo: "Art. 176",
        faz: "Condutor envolvido em sinistro com vítima que deixa de socorrer (podendo), de evitar perigo no local, de preservar o local para a polícia e a perícia, de remover o veículo quando o agente mandar ou de se identificar ao policial: gravíssima, multa de 5 vezes e suspensão.",
        pista: "Medida administrativa: recolhimento do documento de habilitação.",
      },
      {
        termo: "Art. 177",
        faz: "Deixar de prestar socorro à vítima de sinistro quando a autoridade ou o agente pedir: grave, multa.",
        pista: "Aqui o condutor não precisa estar envolvido no sinistro.",
      },
      {
        termo: "Art. 178",
        faz: "Condutor envolvido em sinistro sem vítima que não remove o veículo do local, quando isso é preciso para a segurança e a fluidez: média, multa.",
      },
      {
        termo: "Art. 231, II",
        faz: "Transitar derramando, lançando ou arrastando sobre a via a carga, combustível ou lubrificante, ou qualquer objeto que possa trazer risco de sinistro: gravíssima, multa e retenção para regularização.",
      },
      {
        termo: "Com vítima × sem vítima",
        faz: "Sinistro com vítima e omissão do envolvido = art. 176 (gravíssima). Sinistro sem vítima e veículo não removido = art. 178 (média). Não envolvido que nega socorro pedido pelo agente = art. 177 (grave).",
      },
      {
        parte: "11. Medidas e processo",
        termo: "Reciclagem por sinistro grave",
        faz: "O condutor que se envolve em sinistro grave para o qual tenha contribuído faz curso de reciclagem, independentemente de processo judicial (art. 268, III).",
      },
      {
        termo: "Documentos de habilitação",
        faz: "Para o CTB, documento de habilitação é a CNH, a Permissão para Dirigir e a Autorização para Conduzir Ciclomotor (art. 269, § 3º).",
      },
      {
        termo: "Teste no envolvido",
        faz: "O condutor envolvido em sinistro ou alvo de fiscalização pode ser submetido a teste, exame clínico, perícia ou outro procedimento que verifique álcool ou outra substância psicoativa (art. 277).",
      },
      {
        termo: "Registrador de velocidade",
        faz: "Em sinistro com vítima, envolvendo veículo com registrador instantâneo de velocidade e tempo, só o perito oficial encarregado do levantamento pode retirar o disco ou a unidade de armazenamento (art. 279).",
      },
      {
        termo: "Art. 279-A",
        faz: "Veículo abandonado ou sinistrado pode ser removido para o depósito mesmo sem infração. O sinistrado só é removido quando não há responsável por ele no local. Depois, aplica-se o art. 328 (destinação e leilão).",
      },
      {
        termo: "Viaturas sem infração",
        faz: "Não há infração de circulação, parada ou estacionamento para veículos de socorro de incêndio e salvamento, de polícia, de fiscalização e operação de trânsito e ambulâncias, mesmo sem identificação ostensiva (art. 280, § 6º).",
      },
      {
        termo: "Desconto de 20%",
        faz: "A multa pode ser paga até o vencimento por 80% do valor (art. 284).",
      },
      {
        termo: "Desconto de 40%",
        faz: "Quem adere ao sistema de notificação eletrônica e abre mão de defesa e recurso, reconhecendo a infração, paga 60% do valor até o vencimento (art. 284, § 1º).",
        pista: "O desconto vale mesmo que o órgão autuador não tenha aderido ao sistema (art. 284, § 6º).",
      },
      {
        parte: "12. Crimes ligados a sinistro",
        termo: "Socorro sem flagrante",
        faz: "Ao condutor que presta pronto e integral socorro à vítima não se impõe prisão em flagrante nem se exige fiança (art. 301).",
      },
      {
        termo: "Homicídio culposo e socorro",
        faz: "Homicídio culposo na direção: detenção de 2 a 4 anos e suspensão ou proibição de obter a habilitação. A pena aumenta de 1/3 à metade se o condutor deixa de socorrer a vítima quando podia fazê-lo sem risco pessoal (art. 302, § 1º, III).",
      },
      {
        termo: "Omissão de socorro (art. 304)",
        faz: "Deixar o condutor, no sinistro, de prestar socorro imediato à vítima ou, se não puder por justa causa, de pedir auxílio da autoridade: detenção de 6 meses a 1 ano, ou multa, se o fato não for crime mais grave.",
        pista: "Vale mesmo que terceiros socorram, que a morte seja instantânea ou que os ferimentos sejam leves.",
      },
      {
        termo: "Fuga do local (art. 305)",
        faz: "Afastar-se do local do sinistro para fugir da responsabilidade penal ou civil: detenção de 6 meses a 1 ano, ou multa.",
      },
      {
        termo: "Inovação artificiosa (art. 312)",
        faz: "Mudar de forma ardilosa o estado de lugar, coisa ou pessoa, em sinistro com vítima, para enganar policial, perito ou juiz: detenção de 6 meses a 1 ano, ou multa.",
        pista: "Há crime mesmo que o inquérito ou o processo ainda não tenham começado.",
      },
      {
        termo: "Pena alternativa (art. 312-A)",
        faz: "Nos crimes dos arts. 302 a 312, se o juiz trocar a prisão por pena restritiva de direitos, ela será prestação de serviço em resgate de bombeiros, pronto-socorro público, clínicas de recuperação de vítimas ou outra atividade ligada a vítimas de trânsito.",
      },
      {
        termo: "Art. 312-B",
        faz: "No homicídio culposo e na lesão grave ou gravíssima cometidos sob efeito de álcool ou outra substância (arts. 302, § 3º, e 303, § 2º), não se aplica a regra do art. 44, I, do Código Penal que permite a pena alternativa.",
        pista: "Com álcool, não há troca automática da prisão por pena alternativa.",
      },
      {
        parte: "13. Prazos e metas da lei",
        termo: "Prazo do Contran (art. 314)",
        faz: "O Contran tem 240 dias, a contar da publicação do CTB, para editar as resoluções necessárias à sua execução.",
      },
      {
        termo: "Currículo de trânsito (art. 315)",
        faz: "O Ministério da Educação, por proposta do Contran, tem 240 dias para fixar o currículo com conteúdo de segurança e educação de trânsito.",
      },
      {
        termo: "Metas anuais (art. 326-A)",
        faz: "O SNT deve priorizar metas anuais de redução do índice de mortos por grupo de veículos e por grupo de habitantes, apurados por Estado e por ano.",
      },
      {
        termo: "Meta de 2030",
        faz: "Reduzir à metade, até o fim de 2030, os índices de mortos apurados em 2020.",
      },
      {
        termo: "Quem propõe as metas",
        faz: "Os conselhos estaduais de trânsito e a PRF enviam as propostas até 1º de agosto, depois de consulta ou audiência pública.",
      },
      {
        termo: "Cálculo dos índices",
        faz: "O Contran define as fórmulas, os órgãos estaduais consolidam os dados, o órgão máximo executivo da União calcula, e os índices são divulgados até 30 de abril.",
      },
      {
        termo: "Semana do motociclista",
        faz: "Semana Nacional de Prevenção a Acidentes com Motociclistas, todo ano, na semana que inclui 27 de julho, Dia Nacional do Motociclista (art. 326-B).",
      },
      {
        termo: "Semana Nacional de Trânsito",
        faz: "Comemorada de 18 a 25 de setembro de cada ano (art. 326).",
      },
      {
        parte: "14. Sinalização de emergência",
        termo: "Imobilização de emergência",
        faz: "Sempre que o veículo precisar parar no leito da via por emergência, o condutor sinaliza de imediato, na forma fixada pelo Contran (art. 46).",
      },
      {
        termo: "Pisca-alerta",
        faz: "O condutor aciona na hora as luzes de advertência (pisca-alerta) (Res. 36/98).",
      },
      {
        termo: "Triângulo de segurança",
        faz: "Triângulo ou equipamento parecido a no mínimo 30 m da traseira do veículo, colocado perpendicular ao eixo da via e com boa visibilidade (Res. 36/98).",
        pista: "30 m é o mínimo. Item com “no máximo 30 m” está errado.",
      },
      {
        termo: "Art. 225",
        faz: "Deixar de sinalizar a via (e, à noite, não manter as luzes acesas) ao remover o veículo da pista, ao ficar no acostamento ou quando a carga derramar e não puder ser retirada: grave, multa.",
      },
      {
        parte: "15. Capacete: uso e certificação",
        termo: "Quem usa capacete",
        faz: "Condutor e passageiro de motocicleta, motoneta, ciclomotor, triciclo motorizado e quadriciclo motorizado (Res. 940/22).",
        pista: "Não vale para os veículos de cabine fechada.",
      },
      {
        termo: "Fixação do capacete",
        faz: "Preso à cabeça pela cinta jugular e pelo engate, por baixo do maxilar inferior.",
      },
      {
        termo: "Certificação",
        faz: "O capacete precisa de certificação por organismo acreditado pelo INMETRO.",
      },
      {
        termo: "Capacete acima de 64",
        faz: "Capacete com numeração acima de 64, comprado no exterior por pessoa física, fica dispensado da certificação compulsória.",
      },
      {
        termo: "Capacetes desde 2007",
        faz: "Os itens retrorrefletivo e selo do INMETRO só são exigidos de capacetes fabricados a partir de 1º de agosto de 2007.",
      },
      {
        parte: "16. Capacete: viseira e óculos",
        termo: "Viseira ou óculos",
        faz: "Condutor e passageiro usam capacete com viseira ou, na falta dela, óculos de proteção, em boas condições.",
      },
      {
        termo: "Óculos de proteção",
        faz: "É o que permite usar ao mesmo tempo, por baixo, óculos de grau ou de sol.",
      },
      {
        termo: "Óculos proibidos",
        faz: "É proibido usar sozinhos, no lugar dos óculos de proteção, óculos de sol, de grau ou de segurança do trabalho (EPI).",
      },
      {
        termo: "Viseira levantada",
        faz: "Com o veículo imobilizado, por qualquer motivo, a viseira pode subir toda. Ao voltar a andar, deve descer na hora.",
      },
      {
        termo: "Viseira em movimento",
        faz: "Abaixada, protegendo os olhos de frente. No capacete com queixeira, admite-se pequena abertura para circular ar.",
      },
      {
        termo: "Capacete modular",
        faz: "Além da viseira abaixada, a queixeira fica totalmente abaixada e travada.",
      },
      {
        termo: "Modular escamoteável",
        faz: "Queixeira que gira para trás pode ficar travada na posição da frente ou na de trás, com a viseira abaixada.",
      },
      {
        termo: "Viseira à noite",
        faz: "No período noturno, é obrigatória viseira no padrão cristal (transparente).",
      },
      {
        termo: "Película na viseira",
        faz: "É proibido colar película na viseira e nos óculos de proteção.",
      },
      {
        parte: "17. Capacete: fiscalização e infrações",
        termo: "Itens fiscalizados",
        faz: "O agente observa 5 pontos: certificação do INMETRO; capacete bem preso; retrorrefletivo nas laterais e atrás; selo ou etiqueta do INMETRO; estado geral, sem avarias que o tornem inadequado.",
      },
      {
        termo: "Capacete e art. 169",
        faz: "Capacete mal preso pela cinta e engate, de tamanho inadequado ou com queixeira não abaixada ou não travada: art. 169 (dirigir sem atenção), leve.",
      },
      {
        termo: "Capacete e art. 230, X",
        faz: "Capacete fora das especificações da resolução: art. 230, X (equipamento obrigatório em desacordo com o Contran), grave.",
      },
      {
        termo: "Capacete e art. 244, I e II",
        faz: "Sem capacete, com capacete não encaixado na cabeça ou com capacete indevido (condutor ou passageiro): art. 244, I ou II, gravíssima, multa e suspensão.",
      },
      {
        termo: "Capacete e art. 244, X e XI",
        faz: "Capacete sem viseira ou óculos de proteção, ou com eles em desacordo: art. 244, X ou XI.",
      },
      {
        termo: "Outras infrações",
        faz: "Esses enquadramentos não impedem outras infrações, penalidades e medidas do CTB.",
      },
      {
        parte: "18. Medidor de velocidade: tipos",
        termo: "Medidor de velocidade",
        faz: "Instrumento que mede a velocidade e registra a imagem do veículo. Para autuar excesso de velocidade, a medição pelo medidor é indispensável (Res. 798/20).",
      },
      {
        termo: "Fixo controlador",
        faz: "Medidor fixo que fiscaliza o limite máximo da via ou de um ponto dela, sinalizado por placa R-19.",
      },
      {
        termo: "Fixo redutor",
        faz: "Medidor fixo, obrigatoriamente com display, que fiscaliza a redução pontual de velocidade em trechos críticos ou de vulnerabilidade dos usuários, com placa R-19.",
        pista: "Redutor = display obrigatório.",
      },
      {
        termo: "Medidor portátil",
        faz: "Pode ficar em viatura caracterizada estacionada, em tripé, em suporte fixo ou na mão. É usado de forma ostensiva, como controlador, em via com limite igual ou acima de 60 km/h.",
      },
      {
        termo: "Display",
        faz: "Painel eletrônico que mostra ao condutor a velocidade registrada pelo medidor fixo.",
      },
      {
        termo: "Display por faixa",
        faz: "Em via com 2 ou mais faixas no mesmo sentido, há um display para cada faixa, nos dois lados da via ou em pórtico.",
      },
      {
        termo: "Requisitos metrológicos",
        faz: "Modelo aprovado pelo Inmetro, aprovação na verificação metrológica e verificação pelo Inmetro ou entidade delegada com “periodicidade mínima de doze meses” (texto da resolução).",
      },
      {
        termo: "Requisitos técnicos",
        faz: "Registrar a velocidade em km/h, a contagem volumétrica do tráfego, a latitude e a longitude do local e ler a placa de forma automática (OCR).",
      },
      {
        parte: "19. Medidor: estudos e locais",
        termo: "Quem decide o local",
        faz: "O órgão ou entidade com circunscrição sobre a via decide localização, sinalização, instalação e operação dos medidores.",
      },
      {
        termo: "Levantamento Técnico",
        faz: "Exigido para o fixo controlador, a cada 2 anos (bienal), para conferir ou ajustar a sinalização ao longo da via.",
      },
      {
        termo: "Estudo Técnico",
        faz: "Exigido para o fixo redutor, todo ano (anual), em trechos críticos ou de vulnerabilidade, para provar a necessidade de reduzir a velocidade naquele ponto.",
        pista: "Controlador = levantamento bienal. Redutor = estudo anual.",
      },
      {
        termo: "Novo estudo",
        faz: "Levantamento e estudo são refeitos se mudar o limite de velocidade, a estrutura da via, o sentido do fluxo, a circunscrição sobre a via ou o local do medidor.",
      },
      {
        termo: "Trecho crítico",
        faz: "Segmento dentro de um círculo que concentra número significativo de sinistros com mortes e lesões. Raio de 2.500 m em via rural e de 500 m em via urbana ou rural com características urbanas.",
      },
      {
        termo: "Publicidade dos estudos",
        faz: "Levantamentos e estudos ficam disponíveis ao público na sede do órgão ou no site, e são enviados aos órgãos recursais quando pedidos.",
      },
      {
        termo: "Fixo sempre ostensivo",
        faz: "O medidor fixo não pode ficar em árvores, marquises, passarelas, postes ou outra obra de forma velada ou não ostensiva.",
      },
      {
        termo: "Fixo sem agente",
        faz: "No medidor fixo, é dispensada a presença da autoridade ou do agente no local.",
      },
      {
        parte: "20. Medidor portátil",
        termo: "Limites para o portátil",
        faz: "Via urbana com limite de 60 km/h ou mais. Na via rural: rodovia com 80 km/h ou mais e estrada com 60 km/h ou mais.",
      },
      {
        termo: "Planejamento do portátil",
        faz: "O uso é planejado antes, com base no potencial de sinistros, no histórico de mortes e lesões e no desrespeito frequente ao limite. A lista dos locais é publicada no site do órgão.",
      },
      {
        termo: "Distância do fixo",
        faz: "Onde há medidor fixo, o portátil só opera a no mínimo 500 m (via urbana ou rural com características urbanas) ou 2.000 m (demais trechos rurais).",
      },
      {
        termo: "Operador do portátil",
        faz: "Só a autoridade ou o agente, no exercício da função, uniformizado, sem placas, árvores, postes, pontes ou viadutos escondendo o equipamento ou o operador.",
      },
      {
        termo: "Velocidade considerada",
        faz: "É a velocidade medida menos o erro máximo admitido (tabela da resolução). É ela que define o enquadramento da infração.",
      },
      {
        parte: "21. Placa R-19, auto e prazos",
        termo: "R-19 antes do medidor",
        faz: "A placa R-19 fica antes do medidor fixo e junto dele. A redução de velocidade deve ser gradual.",
      },
      {
        termo: "R-19 nos dois lados",
        faz: "Em via com 2 ou mais faixas no mesmo sentido, a R-19 vai nos dois lados. Após acesso de veículos, a placa é repetida.",
      },
      {
        termo: "R-19 móvel",
        faz: "É vedado usar placa R-19 que não seja fixa (móvel ou improvisada).",
      },
      {
        termo: "Leve × pesado",
        faz: "Com limite por tipo de veículo: leve tem PBT até 3.500 kg. Pesado tem PBT acima disso, e também entra o veículo leve puxando outro.",
      },
      {
        termo: "Dados do auto",
        faz: "AIT e notificação trazem 9 dados: imagem da placa; velocidade regulamentada; medida; considerada; local; data e hora; identificação do medidor; data da última verificação; registro no Inmetro e número de série.",
      },
      {
        termo: "Lista de medidores",
        faz: "O órgão publica a relação dos medidores em uso antes de começar a operação.",
      },
      {
        termo: "Prazos da Res. 798",
        faz: "Medidores novos ou reinstalados em outro local: na vigência. Em operação: 12 meses. Imagem da placa na notificação eletrônica: 18 meses. Coordenadas e OCR não se exigem dos portáteis já em uso.",
        pista: "A 798/20 revogou a Res. 396/11.",
      },
      {
        parte: "22. Crianças: regra geral",
        termo: "Crianças no banco traseiro",
        faz: "Menores de 10 anos que não chegaram a 1,45 m vão no banco traseiro, com dispositivo de retenção adequado à idade, ao peso e à altura (art. 64 e Res. 819/21).",
      },
      {
        termo: "DRC",
        faz: "Dispositivo de retenção para crianças: conjunto que limita o deslocamento do corpo da criança de até 7 anos e meio em colisão ou freada brusca.",
      },
      {
        termo: "Isentos do DRC",
        faz: "Coletivo de passageiros, veículo de aluguel (art. 96, III, d), transporte remunerado individual, escolar e qualquer veículo com PBT acima de 3,5 t.",
        pista: "O transporte remunerado individual só fica isento durante a prestação do serviço.",
      },
      {
        termo: "Infração das crianças",
        faz: "Transportar criança sem observar as regras: art. 168, gravíssima, multa e retenção. Outras infrações podem se somar (art. 266).",
      },
      {
        termo: "Manual do veículo",
        faz: "O manual traz os cuidados no transporte de crianças (art. 338).",
      },
      {
        parte: "23. Crianças: exceções e airbag",
        termo: "Banco dianteiro permitido",
        faz: "Menor de 10 anos vai na frente, com DRC adequado, quando: só há esse banco; as crianças excedem a lotação do traseiro; o traseiro tem de fábrica só cinto de dois pontos; ou a criança já tem 1,45 m.",
      },
      {
        termo: "Sem assento de elevação",
        faz: "Criança com mais de 4 e menos de 7 anos e meio pode usar, no banco traseiro, só o cinto de dois pontos, sem assento de elevação, quando o veículo veio de fábrica com esse cinto.",
      },
      {
        termo: "Airbag e DRC invertido",
        faz: "No banco da frente com airbag, é vedado levar criança de até 7 anos e meio em DRC voltado contra o sentido da marcha.",
      },
      {
        termo: "Airbag e DRC no sentido da marcha",
        faz: "Permitido, para criança de até 7 anos e meio, se o dispositivo não tiver bandeja ou acessório parecido.",
      },
      {
        termo: "Banco recuado",
        faz: "Salvo instrução do fabricante, o banco do passageiro com airbag fica na última posição de recuo quando levar criança.",
      },
      {
        termo: "Restrições do fabricante",
        faz: "O fabricante ou importador pode impor restrições extras no transporte de crianças, informadas no manual e no pedido de código de marca/modelo/versão.",
      },
      {
        parte: "24. Campanhas educativas",
        termo: "Campanhas do art. 75",
        faz: "O Contran fixa temas e cronogramas de campanhas nacionais permanentes, reforçadas em férias escolares, feriados prolongados e na Semana Nacional de Trânsito.",
      },
      {
        termo: "Res. 1.014/24",
        faz: "Aprova a Deliberação 275/2024 e define o tema das campanhas educativas de 2025.",
      },
      {
        termo: "Tema de 2025",
        faz: "“Desacelere. Seu bem maior é a vida.”",
      },
      {
        termo: "Anexos das campanhas",
        faz: "Trazem os temas mensais, o calendário e as diretrizes para as peças.",
      },
      {
        termo: "Mensagem na publicidade",
        faz: "Toda peça publicitária de produto da indústria automobilística inclui, obrigatoriamente, mensagem educativa de trânsito.",
      },
      {
        parte: "25. Modificação de veículos: rito",
        termo: "Código de marca/modelo/versão",
        faz: "Fabricante e importador obtêm o código do veículo junto com o CAT (Certificado de Adequação à Legislação de Trânsito) (Res. 916/22).",
      },
      {
        termo: "Autorização prévia",
        faz: "Mudar característica do veículo exige autorização prévia do órgão estadual de trânsito (art. 98).",
      },
      {
        termo: "CSV",
        faz: "Certificado de Segurança Veicular, emitido por Instituição Técnica Licenciada (ITL) depois da modificação.",
      },
      {
        termo: "Documentos da modificação",
        faz: "Depois da obra, o dono apresenta ao órgão estadual o CAT da empresa que fez a modificação, a nota fiscal e o CSV.",
      },
      {
        termo: "Registro da modificação",
        faz: "O órgão junta os papéis ao prontuário, altera o cadastro nacional (BIN) e emite CRLV-e com o número do CSV.",
      },
      {
        termo: "Motor diesel",
        faz: "Só veículos autorizados pela norma federal de combustíveis (Portaria 23/1994) podem usar diesel.",
      },
      {
        parte: "26. Suspensão, GNV e cor",
        termo: "Suspensão até 3.500 kg",
        faz: "Pode ser fixa ou regulável. Altura mínima de 100 mm do solo, e roda e pneu não podem tocar na carroceria ao esterçar.",
      },
      {
        termo: "Suspensão acima de 3.500 kg",
        faz: "Longarina com inclinação de até 2° (norma ISO 1.726). É vedado alterar a suspensão dianteira, salvo para tração ou eixo auxiliar direcional ou autodirecional.",
      },
      {
        termo: "Altura no documento",
        faz: "A altura livre do solo fica registrada no CRLV-e.",
        pista: "As regras de suspensão não valem para veículos de 2 ou 3 rodas nem para quadriciclo.",
      },
      {
        termo: "GNV permitido",
        faz: "A conversão para gás natural é permitida, exceto em ciclomotor, motoneta, motocicleta e triciclo.",
      },
      {
        termo: "Kit GNV",
        faz: "Componentes certificados pelo INMETRO. No registro, CSV com dados do instalador e certificado ambiental (CAGN) do IBAMA. A cada licenciamento, novo CSV.",
      },
      {
        termo: "Mudança de cor",
        faz: "Vale a cor que cobre mais de 50% do veículo. Sem cor predominante, registra-se “fantasia”.",
      },
      {
        termo: "Equipamento antigo",
        faz: "Equipamento instalado antes de 7/5/2002 prova a procedência por nota fiscal ou declaração.",
      },
      {
        termo: "Infrações da modificação",
        faz: "Veículo com cor ou característica alterada sem autorização: art. 230, VII. Com equipamento ou acessório proibido: art. 230, XII.",
      },
      {
        parte: "27. Modificações proibidas e eixos",
        termo: "Rodas e pneus proibidos",
        faz: "Roda ou pneu que ultrapasse o para-lama ou toque nele, e conjunto com diâmetro diferente do original em mais de 3% para cima ou para baixo (exceto utilitário tipo jipe).",
      },
      {
        termo: "Chassi e monobloco",
        faz: "É proibido trocar o chassi ou o monobloco por outro, salvo sinistro em motocicletas e assemelhados.",
      },
      {
        termo: "Quarto eixo em caminhão",
        faz: "Proibido incluir quarto eixo em caminhão, salvo eixo direcional ou autodirecional.",
      },
      {
        termo: "Faróis de xenônio",
        faz: "Proibida a conversão para faróis de descarga de gás (xenônio), salvo os originais de fábrica. Quem já tinha CSV até 7/6/2011 circula até o sucateamento.",
      },
      {
        termo: "Outras proibições",
        faz: "Eixo auxiliar em semirreboque de até 10,50 m; aumentar a carga para poder usar diesel; transformar chassi de ônibus em veículo de carga; usar GLP como combustível (salvo empilhadeiras).",
        pista: "São 9 proibições ao todo (art. 10 da Res. 916).",
      },
      {
        termo: "Alargador de para-lama",
        faz: "É permitido (Res. 888).",
      },
      {
        termo: "Quarto eixo em semirreboque",
        faz: "Exige freio ABS, laudo estrutural com ART para 58,5 t, laudo dos freios e combinação prevista na portaria.",
      },
      {
        termo: "Inclusão de eixo",
        faz: "Exige CSV, nota fiscal do eixo, certificado do INMETRO, ART (se direcional) e notas da direção. Os eixos têm de ser novos, sem uso.",
      },
      {
        parte: "28. Pesos e dimensões: medidas",
        termo: "Largura e altura",
        faz: "Sem AET ou AE, a largura máxima é 2,60 m e a altura máxima é 4,40 m (Res. 882/21).",
      },
      {
        termo: "Não articulado",
        faz: "Comprimento máximo de 14 m. Ônibus urbano com 3º eixo de apoio direcional e ônibus rodoviário com chassi 8x2: até 15 m.",
      },
      {
        termo: "Articulados",
        faz: "Ônibus articulado: 19,80 m. Caminhão-trator com semirreboque: 19,30 m (Deliberação 270/2023; antes eram 18,60 m). Caminhão ou ônibus com reboque: 19,80 m. Mais de duas unidades: 19,80 m.",
        pista: "19,30 m só para cavalo + semirreboque; os outros articulados vão a 19,80 m. Material antigo ainda traz 18,60 m.",
      },
      {
        termo: "Comprimento total",
        faz: "Medido do ponto mais à frente ao ponto mais atrás do veículo, com os acessórios sem exceção prevista. No guindaste, mede-se da ponta da lança ao suporte dos contrapesos.",
      },
      {
        termo: "Balanço traseiro de carga",
        faz: "Não articulado de carga: até 60% da distância entre eixos, sem passar de 3,50 m. Reboque e semirreboque: até 3,50 m.",
      },
      {
        termo: "Balanço traseiro de passageiros",
        faz: "Motor traseiro: até 62% da distância entre eixos. Motor central: até 66%. Motor dianteiro: até 71%.",
        pista: "Quanto mais à frente o motor, maior o balanço permitido.",
      },
      {
        termo: "Protusão",
        faz: "Os equipamentos do Anexo I não contam na largura, no comprimento nem no balanço, mas sua saliência total pode passar no máximo 100 mm da largura.",
      },
      {
        termo: "Registro acima do limite",
        faz: "Não se registra nem licencia veículo com dimensões ou pesos acima dos limites, salvo nova configuração regulamentada pelo Contran.",
      },
      {
        parte: "29. Pesos por eixo e PBT",
        termo: "PBT do não articulado",
        faz: "29 t. Veículo com reboque ou semirreboque, exceto caminhões: 39,5 t.",
      },
      {
        termo: "Cavalo + semirreboque",
        faz: "Menos de 16 m: 45 t. Com tandem triplo e mais de 16 m, ou com eixos distanciados e 16 m ou mais: 54,5 t. Com quatro eixos (tandem triplo + um distanciado) e 17,5 m ou mais: 58,5 t.",
      },
      {
        termo: "Caminhão + reboque",
        faz: "Menos de 17,5 m: 45 t. Com 17,5 m ou mais: 57 t.",
      },
      {
        termo: "Mais de duas unidades",
        faz: "Menos de 17,5 m: 45 t. A CVC chega a 57 t com: no máximo 7 eixos; entre 17,5 m e 19,8 m; caminhão-trator; freios conjugados; engate automático reforçado por correntes ou cabos de aço.",
      },
      {
        termo: "Redução para 48,5 t",
        faz: "A combinação de 58,5 t cai para 48,5 t se não foi fabricada para essa configuração (sem CAT) ou, se modificada, não passou na inspeção. Cai só para 54,5 t se for puxada por veículo com dois eixos direcionais.",
      },
      {
        termo: "Peso por eixo",
        faz: "Eixo isolado com 2 pneus: 6 t. Com 4 pneus: 10 t. Dois eixos direcionais (mínimo 1,20 m): 12 t. Dois em tandem: 17 t. Dois não em tandem: 15 t. Três em tandem (só semirreboque): 25,5 t.",
      },
      {
        termo: "Eixo misto",
        faz: "Um eixo de 4 pneus e outro de 2 com suspensão especial: 9 t até 1,20 m de distância, e 13,5 t de 1,20 m a 2,40 m.",
      },
      {
        termo: "Ônibus rodoviário",
        faz: "Eixo simples de 2 pneus: 7 t. De 4 pneus: 11 t. Duplo de 6 pneus: 14,5 t. Duplo de 8 pneus: 18 t. Dois direcionais: 13 t. O PBT é a soma dos eixos.",
        pista: "Essa tabela não vale para ônibus urbano.",
      },
      {
        termo: "Pneus do conjunto",
        faz: "Os limites por eixo só valem se todos os pneus do conjunto forem da mesma rodagem e no mesmo diâmetro de roda. A capacidade de carga somada dos pneus prevalece sobre o limite do eixo.",
      },
      {
        termo: "Eixos em tandem",
        faz: "Dois ou mais eixos num conjunto integral de suspensão, dividindo o peso. Acima de 2,40 m entre eles, cada eixo conta como distanciado. Nos conjuntos de 17 t e 25,5 t, a diferença entre eixos próximos não passa de 1,7 t.",
      },
      {
        parte: "30. AET e combinações longas",
        termo: "AET",
        faz: "Autorização Especial de Trânsito dada pelo órgão rodoviário (OEER), com prazo certo, por viagem ou por período, ao veículo ou à carga que não cabe nos limites de peso e dimensões.",
        pista: "A AET não exime o beneficiário dos danos que causar à via ou a terceiros (art. 101).",
      },
      {
        termo: "Quando a AET é exigida",
        faz: "CVC com mais de duas unidades e PBTC acima de 57 t ou comprimento acima de 19,80 m só circula com AET. Veículos de uso bélico estão dispensados.",
      },
      {
        termo: "Limites da AET",
        faz: "PBTC até 74 t. Até 57 t, comprimento de mais de 19,80 m até 30 m. Acima de 57 t, de 25 m a 30 m.",
      },
      {
        termo: "Requisitos da CVC longa",
        faz: "Freios conjugados, engate pino-rei e quinta roda, sinalização especial traseira e lanternas laterais a no máximo 3 m umas das outras.",
      },
      {
        termo: "Unidade tratora 6x4",
        faz: "Tração dupla (6x4), capaz de vencer subida de 6% carregada. Pode suspender um eixo trator só quando a CVC estiver vazia.",
      },
      {
        termo: "Horário da CVC com AET",
        faz: "Do amanhecer ao pôr do sol, a no máximo 80 km/h. Diuturno em pista dupla com separador físico. Noturno em pista simples só em casos especiais, com tráfego até o nível de serviço “C”.",
      },
      {
        termo: "CVC de 74 t antiga",
        faz: "Excepcionalmente, AET para CVC de até 74 t e menos de 25 m, se as unidades puxadas foram registradas até 3/2/2006, com laudo de engenheiro e ART.",
      },
      {
        termo: "Boiadeiro articulado",
        faz: "Caminhão com reboque para animais vivos, até 25 m, pode ter AET sem a exigência da data de registro e com trânsito diuturno.",
      },
      {
        termo: "Veículos antigos (AE)",
        faz: "Com dimensões acima do limite e registrados até 13/11/1996 circulam até o sucateamento com Autorização Específica (AE). Até 20 m x 2,86 m x 4,40 m, a AE é definitiva e vale 24 horas.",
      },
      {
        termo: "AE de balanço traseiro",
        faz: "Registrados até 13/11/1996 com balanço traseiro de 3,5 m a 4,2 m (respeitados 60% da distância entre eixos): AE de até 1 ano, renovável até o sucateamento.",
      },
      {
        termo: "AE de tanque",
        faz: "Tanques de carga líquida ou gasosa licenciados de 2000 a 2007 com excesso de até 5% no PBT ou PBTC recebem AE até o sucateamento.",
      },
      {
        termo: "Semirreboque com eixo distanciado",
        faz: "Só é homologado com suspensão pneumática e eixo autodirecional em pelo menos um eixo, anotados no CRV e no CRLV-e.",
      },
      {
        parte: "31. Ônibus articulados e sinalização",
        termo: "Ônibus acima de 19,80 m",
        faz: "Articulado (19,80 m a 25 m) e biarticulado (25 m a 30 m) só circulam com AE, que traz o percurso aprovado.",
      },
      {
        termo: "Horário dos articulados",
        faz: "Do amanhecer ao pôr do sol, a no máximo 60 km/h. O articulado de até 19,80 m não tem restrição de horário. Há casos de trânsito noturno admitido.",
      },
      {
        termo: "Viagem internacional",
        faz: "Veículos de países do acordo regional de transporte internacional seguem os limites desse acordo (PBT de 45 t). Os demais seguem os limites da resolução.",
      },
      {
        termo: "Sinalização especial traseira",
        faz: "Exigida das combinações longas, conforme o Anexo II.",
      },
      {
        termo: "Sinalização bipartida",
        faz: "Caminhões, reboques e semirreboques com rampa de acesso podem usar a sinalização traseira dividida ao meio, sem prejudicar a leitura na posição normal.",
      },
      {
        termo: "Inscrição de tara e lotação",
        faz: "Veículos registrados até 31/12/2008 sem as inscrições podem pintá-las em amarelo sobre fundo preto, com letras de no mínimo 30 mm, em local visível.",
      },
      {
        parte: "32. Pesagem, tolerância e multa",
        termo: "Limite regulamentar",
        faz: "Se o limite do fabricante, o legal e a CMT forem diferentes, vale o menor deles.",
      },
      {
        termo: "Tolerâncias da balança",
        faz: "5% sobre o PBT ou PBTC e 12,5% sobre o peso por eixo.",
      },
      {
        termo: "Até 50 t",
        faz: "Veículo com PBT ou PBTC regulamentar de até 50 t é fiscalizado só no peso total, com 5%. Se passar da tolerância total, também é fiscalizado por eixo.",
      },
      {
        termo: "Peso pela nota fiscal",
        faz: "A fiscalização pode usar o peso do documento fiscal, sem tolerância. Se faltar o dado, o veículo pode ir à balança.",
      },
      {
        termo: "Multa sobre o excedente",
        faz: "Excesso no eixo com peso total dentro da tolerância, ou excesso no total: a multa incide só sobre o que passar da tolerância.",
      },
      {
        termo: "Remanejar ou transbordar",
        faz: "O excesso é eliminado por remanejamento ou transbordo, e o veículo só segue depois de regularizado.",
      },
      {
        termo: "Dispensa de transbordo",
        faz: "A critério do agente, pode ser dispensado para produtos perigosos, perecíveis, cargas vivas e passageiros. Se não for dispensado e não houver regularização, o veículo vai ao depósito.",
      },
      {
        termo: "Embarcador",
        faz: "É o remetente ou expedidor da carga, mesmo com frete a pagar (art. 257 do CTB).",
      },
      {
        termo: "Multa por excesso de peso",
        faz: "Art. 231, V: média, com acréscimo a cada 200 kg ou fração. Até 600 kg: R$ 5,32; 601 a 800 kg: R$ 10,64; 801 a 1.000 kg: R$ 21,28; até 3.000 kg: R$ 31,92; até 5.000 kg: R$ 42,56; acima: R$ 53,20.",
      },
      {
        termo: "Excesso de CMT",
        faz: "Até 600 kg: média. De 601 kg a 1.000 kg: grave. Acima de 1.000 kg: gravíssima, a cada 500 kg ou fração.",
      },
      {
        termo: "Infrações da 882",
        faz: "Peso ou dimensão acima do limite sem autorização: art. 187, I, entre outras listadas no art. 60. O órgão rodoviário pode sinalizar limites mais restritivos na via.",
      },
      {
        parte: "33. Carga externa",
        termo: "Carga externa",
        faz: "A carga fora da carroceria segue as regras do fabricante e condições de segurança. O condutor confere a amarração antes de sair (Res. 955/22).",
      },
      {
        termo: "Carga na caçamba",
        faz: "Em caminhonete e utilitário, a carga na caçamba pode ter altura de até 2 vezes a largura do veículo, medida a partir do chão. Esse transporte não precisa de AET.",
        pista: "É vedada AET para carga ou bicicleta externa em automóvel, caminhonete, camioneta e utilitário.",
      },
      {
        termo: "Régua de sinalização",
        faz: "Peça parecida com um para-choque, com largura de no mínimo 1 m e no máximo a do veículo (sem os retrovisores), com faixas inclinadas a 45° de 50 mm. Dispensada se o veículo tiver extensor de caçamba.",
      },
      {
        termo: "Extensor de caçamba",
        faz: "Acessório que permite andar com a tampa da caçamba aberta sem deixar a carga cair e sem esconder a sinalização traseira.",
      },
      {
        termo: "Carga no teto",
        faz: "Em automóvel, caminhonete, camioneta e utilitário, a carga vai em bagageiro ou suporte fixado no teto, com no máximo 50 cm de altura (contando o bagageiro), sem passar do comprimento e da largura de cima da carroceria.",
      },
      {
        termo: "Carga indivisível",
        faz: "Em caminhonete e utilitário, pode passar da caçamba: sobre o teto, até 50 cm; atrás, bem sinalizada (à noite, luz vermelha e refletor vermelho); balanço de até 60% da distância entre eixos.",
        pista: "Só nesse caso a caçamba pode circular aberta.",
      },
      {
        parte: "34. Bicicleta e infrações da carga",
        termo: "Bicicleta externa",
        faz: "Pode ir na traseira, no teto ou no engate, em suporte próprio para bicicleta. No teto não vale o limite de 50 cm.",
        pista: "Para a resolução, bicicleta é carga indivisível.",
      },
      {
        termo: "Placa encoberta",
        faz: "Se a carga ou a bicicleta encobrir a sinalização ou a placa traseira, a régua e a segunda placa passam a ser obrigatórias (art. 5º).",
      },
      {
        termo: "Infrações da carga externa",
        faz: "Arts. 169, 230, IV, 231, II, a, 231, IV, e 235, conforme o caso.",
        pista: "Art. 235: conduzir pessoas, animais ou carga nas partes externas, salvo casos autorizados.",
      },
      {
        parte: "35. Cronotacógrafo",
        termo: "Cronotacógrafo",
        faz: "Registrador instantâneo e inalterável de velocidade e tempo. Mostra 7 dados das últimas 24 horas (Res. 938/22).",
      },
      {
        termo: "Jornada no registro",
        faz: "Os dados de tempo de direção, paradas e velocidade permitem conferir a jornada e o descanso do motorista.",
      },
      {
        termo: "Homologação",
        faz: "Feita em até 60 dias, com equipamento aprovado pelo INMETRO e 11 requisitos técnicos.",
      },
      {
        termo: "Quem fiscaliza o cronotacógrafo",
        faz: "O órgão com circunscrição sobre a via por onde o veículo passa. O agente faz 5 verificações, assina o verso do disco e recebe treinamento.",
      },
      {
        termo: "Guarda dos dados",
        faz: "Ao fim de cada 24 horas, os dados ficam à disposição da autoridade policial ou de trânsito por 90 dias. Em sinistro, os dados das últimas 24 horas ficam guardados por 1 ano. Apreender o equipamento exige justificativa fundamentada.",
      },
      {
        termo: "Infrações do cronotacógrafo",
        faz: "Descumprir a resolução leva às infrações do art. 238 e do art. 230, IX, X e XIV, sem excluir outras. Adulterar o registro é crime.",
        pista: "Vigência da Res. 938: 1º de abril de 2022.",
      },
      {
        parte: "36. Placa PIV: modelo",
        termo: "PIV",
        faz: "Placa de Identificação Veicular, padrão comum do acordo regional, regulada pela Res. 969/22. O veículo usa PIV dianteira e traseira.",
      },
      {
        termo: "Só placa traseira",
        faz: "Reboques, semirreboques, motocicletas, motonetas, ciclomotores, cicloelétricos, triciclos, quadriciclos e guindastes usam só a PIV traseira.",
        pista: "São 9 tipos.",
      },
      {
        termo: "Placa antiga (PNU)",
        faz: "A placa cinza “AAA-1111” não precisa ser trocada, salvo nos casos do art. 56. Quem quiser trocar por vontade própria tem o segundo número substituído de forma automática por letra.",
      },
      {
        termo: "Placa de coleção",
        faz: "Veículo de coleção classificado como original pode usar placa específica, válida só dentro do país.",
      },
      {
        termo: "QR Code da placa",
        faz: "Código de barras bidimensional que funciona como lacre eletrônico, no lugar do lacre do art. 115. É lido por aplicativo do órgão máximo executivo da União.",
      },
      {
        termo: "Segunda placa traseira",
        faz: "Exigida quando engate, suporte ou carga encobre a placa traseira original.",
      },
      {
        parte: "37. Fabricante e estampador",
        termo: "Fabricante de placas",
        faz: "Empresa credenciada pelo órgão máximo executivo da União. Fabrica e distribui as placas semiacabadas.",
      },
      {
        termo: "Estampador",
        faz: "Empresa credenciada pelo órgão estadual de trânsito. Faz o acabamento final e vende a placa ao consumidor.",
        pista: "Fabricante = órgão federal. Estampador = órgão estadual.",
      },
      {
        termo: "Credenciamento",
        faz: "Sem exclusividade e sem intermediários. Vale 5 anos, pode ser renovado e pode ser cassado se a empresa deixar de cumprir os requisitos.",
      },
      {
        termo: "Sanções ao credenciado",
        faz: "Advertência (sanar a falha); se não sanar em 30 dias, suspensão do credenciamento por 30 dias; em falta grave ou persistência, cassação.",
      },
      {
        termo: "Depois da cassação",
        faz: "A empresa só pode pedir novo credenciamento 2 anos depois, além de ressarcir os prejuízos.",
      },
      {
        termo: "Deveres do credenciado",
        faz: "Informar ao consumidor, pela internet, as etapas, os materiais e o preço final. Responde de forma solidária por vícios por no mínimo 5 anos. Lança no sistema o QR Code usado e o arquivo da nota fiscal.",
      },
      {
        termo: "Placa furtada ou perdida",
        faz: "Em extravio, furto ou roubo, a troca pode ser pedida em qualquer Estado onde o veículo estiver, não importa onde foi registrado.",
      },
      {
        parte: "38. Placas especiais",
        termo: "Placa de representação",
        faz: "Para Presidente e Vice-Presidente da República; Presidentes do Senado, da Câmara e do STF; ministros do STF; Ministros de Estado; Advogado-Geral da União; Procurador-Geral da República; Presidentes de Tribunais; Governadores; Prefeitos; Secretários; Presidentes de Assembleias e Câmaras; chefe do MP; oficiais-generais.",
      },
      {
        termo: "Placa diplomática",
        faz: "Registro e combinação da placa de veículo de missão diplomática dependem de autorização do Cerimonial do Ministério das Relações Exteriores, que faz o pré-cadastro no RENAVAM (art. 96, III, b).",
      },
      {
        termo: "PIV-Fab",
        faz: "Placa do fabricante, usada em testes. O condutor apresenta a autorização do fabricante (ou da empresa com contrato de comodato). Teste fora das condições normais exige autorização da autoridade da via.",
      },
      {
        termo: "PIV-Exp",
        faz: "Placa de experiência, usada pelos estabelecimentos do art. 330 para testar veículos. Cada saída é anotada em livro antes de o veículo sair.",
      },
      {
        termo: "Livro da PIV-Exp",
        faz: "Autenticado pelo órgão estadual até o dia 10 do mês seguinte. A falta de escrituração é gravíssima (art. 330).",
        pista: "Se o condutor não for identificado, o dono do estabelecimento responde administrativamente.",
      },
      {
        parte: "39. Clonagem e troca obrigatória",
        termo: "Clonado × clone",
        faz: "Clonado é o veículo original, cuja combinação de placa foi copiada. Dublê ou clone é o veículo que usa a combinação copiada.",
      },
      {
        termo: "Processo de clonagem",
        faz: "O dono do original pede ao órgão estadual, com provas (fotos, autuações indevidas, laudos de vistoria e pericial). Enquanto isso, o cadastro recebe a restrição “suspeita de clonagem”.",
      },
      {
        termo: "Clonagem comprovada",
        faz: "O órgão põe “CL” no fim do VIN e do número do motor no registro do original, cria novo registro no RENAVAM e baixa o antigo por clonagem. Pontos do clone são excluídos.",
      },
      {
        termo: "Quando a PIV é obrigatória",
        faz: "No primeiro emplacamento e, para veículos em circulação, em 4 casos: mudança de categoria; furto, extravio, roubo ou dano da placa; mudança de município ou de Estado; necessidade de segunda placa traseira (art. 56).",
      },
      {
        termo: "Placa de outro Estado",
        faz: "A nova placa pode ser comprada em outro Estado.",
      },
      {
        termo: "PNU até o sucateamento",
        faz: "Fora dos casos do art. 56, a placa antiga circula até o sucateamento. É vedado exigir a troca (art. 57).",
      },
      {
        termo: "Infrações da placa",
        faz: "QR Code violado ou adulterado, lacre da PNU violado ou combinação diferente: art. 230, I. Também os arts. 221, 230, III, IV e VI, 238 e 250, III, conforme o caso.",
        pista: "Também é infração: placa fora da especificação, QR Code ilegível, PIV-Fab ou PIV-Exp usada de forma indevida, PNU sem tarjeta.",
      },
      {
        parte: "40. Baixa do registro",
        termo: "Baixa obrigatória",
        faz: "O veículo retirado de circulação tem o registro baixado (Res. 967/22).",
      },
      {
        termo: "Casos de baixa",
        faz: "Veículo irrecuperável; definitivamente desmontado; sinistrado com laudo de perda total ou dano de grande monta; vendido ou leiloado como sucata (por órgão do SNT ou em outras situações).",
      },
      {
        termo: "Art. 127",
        faz: "O órgão de trânsito consulta antes o RENAVAM e comunica na hora a baixa do registro.",
      },
      {
        termo: "Art. 128",
        faz: "Não se expede novo Certificado de Registro de Veículo enquanto houver débitos fiscais e de multas ligados ao veículo.",
      },
      {
        termo: "Art. 240",
        faz: "Deixar o responsável de promover a baixa do registro de veículo irrecuperável ou definitivamente desmontado: grave, multa e recolhimento do CRV e do CRLV.",
        pista: "Infração privativa do órgão estadual.",
      },
      {
        parte: "41. Mototáxi e motofrete",
        termo: "Registro na categoria aluguel",
        faz: "Moto de mototáxi ou motofrete é registrada na categoria aluguel (art. 135) (Res. 943/22).",
      },
      {
        termo: "Equipamentos da moto",
        faz: "Protetor de pernas e do motor; aparador de linha (antena corta-pipa) no guidão; para carga, baú, grelha, alforjes ou bolsas; para passageiro, alças metálicas traseira e laterais.",
      },
      {
        termo: "Passageiro e carga",
        faz: "A moto pode alternar entre passageiro e carga, com o dispositivo certo para cada um. É vedado levar os dois ao mesmo tempo.",
      },
      {
        termo: "Capacidade de tração",
        faz: "O fabricante informa os pontos de fixação e a capacidade no CAT. A capacidade de tração vai no CRLV-e. Inspeção a cada 6 meses.",
      },
      {
        termo: "Condutor profissional",
        faz: "Idade mínima de 21 anos, categoria A há pelo menos 2 anos, curso especializado aprovado e colete retrorrefletivo.",
      },
      {
        termo: "Capacete do serviço",
        faz: "Condutor e passageiro usam capacete com viseira ou óculos de proteção e retrorrefletivo.",
      },
      {
        termo: "Certidões do mototaxista",
        faz: "Pelo art. 329, certidão negativa de homicídio, roubo, estupro e corrupção de menores, renovada a cada 5 anos.",
      },
      {
        termo: "Autorização do motofrete",
        faz: "O serviço de motofrete exige autorização do órgão estadual de trânsito. Os municípios regulamentam o serviço (art. 107).",
      },
      {
        parte: "42. Motofrete: carga e proibições",
        termo: "Alforjes",
        faz: "Largura até a do guidão ou das alavancas, sem passar da traseira, e altura até o assento.",
      },
      {
        termo: "Baú",
        faz: "Largura de até 60 cm (dentro dos retrovisores), sem passar da traseira, e altura de até 70 cm acima do assento. Leva faixas retrorrefletivas.",
      },
      {
        termo: "Grelha",
        faz: "Largura de até 60 cm, carga de até 40 cm de altura, sem passar dos limites da grelha.",
      },
      {
        termo: "Equipamentos combinados",
        faz: "Usados juntos, ficam até 70 cm de altura, sem atrapalhar a visão dos retrovisores.",
      },
      {
        termo: "Caixa de capacete",
        faz: "Pode passar até 15 cm da traseira da moto.",
      },
      {
        termo: "Cargas proibidas",
        faz: "Combustíveis inflamáveis ou tóxicos e galões. Exceção: botijão de gás de até 13 kg e galão de água de até 20 L, com sidecar ou semirreboque.",
        pista: "Puxar semirreboque não fere a proibição.",
      },
      {
        termo: "Sidecar ou semirreboque",
        faz: "Carga de até 40 cm acima do assento. É vedado usar sidecar e semirreboque ao mesmo tempo.",
      },
      {
        termo: "Carga sem remuneração",
        faz: "Quem leva carga sem cobrar segue as mesmas regras, menos a autorização do serviço.",
      },
      {
        termo: "Infrações do motofrete",
        faz: "Arts. 230, XII; 231, V, VIII e X; 232 (sem curso); 244, I (sem colete ou com ele coberto), VIII e IX.",
      },
      {
        parte: "43. Condutor estrangeiro",
        termo: "Prazo de 180 dias",
        faz: "Habilitado no exterior e penalmente imputável pode dirigir no país por até 180 dias, contados da entrada, se houver convenção ou reciprocidade e a habilitação estiver válida. Hoje a regra está na Res. 1.020/2025 (art. 102), que revogou a 933/22.",
      },
      {
        termo: "Lista de países",
        faz: "O órgão máximo executivo da União informa os países com convenção ou reciprocidade.",
      },
      {
        termo: "Documentos do estrangeiro",
        faz: "Habilitação estrangeira válida; Permissão Internacional para Dirigir (PID) junto com ela, quando o país aderiu à convenção internacional de trânsito viário de 1968; documento de identidade; comprovante de entrada.",
      },
      {
        termo: "Após 180 dias",
        faz: "Para continuar dirigindo, faz exames físico-mental e psicológico e obtém a CNH. Mudança de categoria segue o art. 146. Diplomatas e cônsules são dispensados.",
      },
      {
        termo: "Habilitação não reconhecida",
        faz: "Sem convenção nem reciprocidade, a troca é feita no órgão estadual com exames físico-mental, psicológico e de direção.",
      },
      {
        termo: "Habilitado no exterior do país",
        faz: "O cidadão habilitado lá fora que comprovar residência de 6 meses ou mais (documento consular) troca a habilitação. Não vale com suspensão, cassação ou proibição judicial pendentes (art. 294).",
      },
      {
        termo: "Estrangeiro sem habilitação",
        faz: "Cumpre todas as exigências do processo comum de habilitação.",
      },
      {
        termo: "Suspensão do estrangeiro",
        faz: "Infração com suspensão: o documento é recolhido e retido até o fim do prazo ou a saída do país, com aviso a quem o expediu e anotação de não validade no documento internacional. Missão diplomática: aviso pelo Ministério das Relações Exteriores.",
      },
      {
        termo: "PID emitida no país",
        faz: "É recolhida junto com a CNH e não substitui a CNH.",
      },
      {
        parte: "44. Videomonitoramento",
        termo: "Autuação por vídeo",
        faz: "O agente pode autuar de forma remota, por videomonitoramento, infrações de circulação e de conduta vistas na hora (Res. 909/22).",
      },
      {
        termo: "Campo observação",
        faz: "No auto, o campo “observação” informa que a infração foi constatada por videomonitoramento.",
      },
      {
        termo: "Via sinalizada",
        faz: "Só vale em via sinalizada informando que há fiscalização por vídeo.",
      },
      {
        termo: "Art. 280, § 3º",
        faz: "Sem abordagem no flagrante, o agente relata o fato no próprio auto de infração.",
      },
      {
        termo: "Art. 280, § 4º",
        faz: "O agente de trânsito pode ser servidor civil, estatutário ou celetista, ou policial militar designado pela autoridade.",
      },
      {
        parte: "45. Auto e notificação da autuação",
        termo: "AIT",
        faz: "Auto de Infração de Trânsito. Dá início ao processo administrativo da multa (Res. 918/22).",
      },
      {
        termo: "NA",
        faz: "Notificação da Autuação: dá ciência ao proprietário de que houve a autuação e abre prazo de defesa.",
      },
      {
        termo: "NP",
        faz: "Notificação da Penalidade: dá ciência da penalidade aplicada e do valor da multa.",
        pista: "NA = autuação (defesa). NP = penalidade (recurso).",
      },
      {
        termo: "Autuador × arrecadador",
        faz: "O órgão autuador lavra o auto e aplica a penalidade. O órgão arrecadador recebe a multa e repassa 5% ao FUNSET.",
      },
      {
        termo: "Formas do AIT",
        faz: "Em formulário próprio, talão eletrônico ou sistema que registra imagem, sempre referendado pelo agente. A impressão pode sair sem assinatura. O condutor é identificado quando possível.",
      },
      {
        termo: "AIT que vale como NA",
        faz: "Se o condutor que assina o auto é o proprietário ou o principal condutor, o auto já vale como NA, desde que traga o prazo de defesa.",
      },
      {
        termo: "Prazo de 30 dias da NA",
        faz: "A NA deve ser expedida em até 30 dias da infração. Passado o prazo, o auto é arquivado.",
      },
      {
        termo: "Prazo da defesa",
        faz: "No mínimo 30 dias para apresentar defesa da autuação (era 15 dias para infrações antes de 12/4/2021).",
      },
      {
        parte: "46. Condutor infrator e proprietário",
        termo: "Indicação do condutor",
        faz: "O proprietário indica o condutor no formulário próprio, que traz 10 itens a preencher, com cópia dos documentos e assinatura dos dois.",
      },
      {
        termo: "Sem assinatura do condutor",
        faz: "Órgão público indica por ofício. Pessoa jurídica pode juntar contrato com cláusula de responsabilidade do condutor.",
      },
      {
        termo: "Indicado sem habilitação",
        faz: "O proprietário é autuado pelo art. 163 (entregar a direção a inabilitado), salvo se ele próprio for o condutor, e o indicado responde pelo art. 162.",
        pista: "O prazo da nova NA conta do protocolo da indicação ou do fim do prazo para indicar.",
      },
      {
        termo: "Registro da indicação",
        faz: "As indicações ficam no RENACH. Suspeita de fraude é comunicada à autoridade. Sem indicação, o principal condutor é o proprietário.",
      },
      {
        termo: "Quando o dono responde",
        faz: "Se não indica o condutor, indica de forma errada ou não comunica a venda do veículo. Pessoa jurídica que não indica paga a multa do art. 257, § 8º.",
      },
      {
        termo: "Possuidor do veículo",
        faz: "Quem tem o veículo por arrendamento, comodato ou aluguel é tratado como proprietário, com contrato de 180 dias ou mais.",
      },
      {
        parte: "47. Defesa, advertência e penalidade",
        termo: "Defesa acolhida",
        faz: "Se a defesa da autuação for aceita, o auto é cancelado e o registro some.",
      },
      {
        termo: "Prazo para a NP",
        faz: "180 dias para expedir a NP; se houver defesa, 360 dias.",
      },
      {
        termo: "Advertência por escrito",
        faz: "Pelo art. 267, em infração leve ou média, sem pontos. É registrada só depois de encerrada a instância. A multa é nula quando cabia advertência.",
      },
      {
        termo: "Advertência antiga",
        faz: "Para infrações antes de 12/4/2021, só a pedido e sem reincidência em 12 meses. Não cabe recurso à JARI, salvo se pedida junto com a defesa.",
      },
      {
        termo: "Conteúdo da NP",
        faz: "Traz os dados da infração, o valor com desconto e o prazo de recurso, que coincide com o vencimento.",
      },
      {
        termo: "Sem restrição no prazo",
        faz: "A multa não gera restrição no cadastro até o vencimento nem enquanto houver recurso com efeito suspensivo.",
      },
      {
        parte: "48. Pagamento, juros e parcelamento",
        termo: "Pagamento com desconto",
        faz: "Até o vencimento, paga-se 80% do valor. Quem aderiu ao SNE (sistema de notificação eletrônica) e abriu mão de defesa e recurso paga 60%.",
      },
      {
        termo: "Atraso no mês seguinte",
        faz: "Pago até o fim do mês seguinte ao vencimento: valor original acrescido de 1%.",
      },
      {
        termo: "Atraso maior",
        faz: "Depois disso: juros pela SELIC acumulada mais 1% no mês do pagamento, com 2 casas decimais e sem arredondar.",
      },
      {
        termo: "Juros e recurso",
        faz: "Recurso no prazo: juros contam do fim da instância. Recurso fora do prazo: juros contam do vencimento.",
        pista: "O § 4º do art. 284 só vale para autos a partir de 1º/11/2016.",
      },
      {
        termo: "Forma de pagamento",
        faz: "Guia padrão (a União usa GRU), na rede bancária, à vista e pelo valor integral. O FUNSET é informado até o dia 20.",
      },
      {
        termo: "Cartão parcelado",
        faz: "Permitido com autorização do órgão máximo executivo da União e empresas credenciadas. Os encargos ficam com o titular do cartão.",
      },
      {
        termo: "Parcelamento e CRLV-e",
        faz: "Parcelamento aprovado libera o licenciamento (CRLV-e).",
      },
      {
        termo: "Fora do parcelamento",
        faz: "Multa em dívida ativa, em cobrança administrativa, de veículo licenciado em outro Estado ou de órgão que não autoriza o parcelamento.",
      },
      {
        termo: "Empresa de parcelamento",
        faz: "O órgão autuador autoriza (pode delegar). A empresa prova habilitação jurídica, regularidade fiscal e trabalhista, qualificação econômico-financeira e técnica.",
      },
      {
        parte: "49. Edital, prazos e regras finais",
        termo: "Notificação por edital",
        faz: "Só depois de esgotadas as tentativas de entrega. Extrato no Diário Oficial e íntegra no site do órgão. O envio eletrônico dispensa o edital.",
        pista: "A prescrição segue a Lei 9.873/99.",
      },
      {
        termo: "Instâncias de recurso",
        faz: "JARI na 1ª instância; 2ª instância pelos arts. 288 e 289. Pontos no RENACH só depois de encerrados os recursos.",
      },
      {
        termo: "Contagem dos prazos",
        faz: "Em dias consecutivos, sem contar o dia da notificação e contando o do vencimento. Se cair em dia sem expediente, passa para o 1º dia útil.",
      },
      {
        termo: "Data da expedição",
        faz: "É a entrega aos Correios ou o envio eletrônico. Se falhar, a expedição pode ser refeita.",
      },
      {
        termo: "Quem recebe NA e NP",
        faz: "O proprietário na data da infração. O comprador pode ser avisado pelo extrato do IPVA.",
      },
      {
        termo: "Pagamento antecipado",
        faz: "A multa pode ser paga antes da NP; nesse caso, a NP é expedida como “paga”.",
      },
      {
        termo: "Diplomatas e multas",
        faz: "A infração de veículo diplomático é comunicada ao Ministério das Relações Exteriores.",
      },
      {
        parte: "50. PNATRANS",
        termo: "PNATRANS",
        faz: "Plano Nacional de Redução de Mortes e Lesões no Trânsito, criado pela Lei 13.614/18 e regulado pela Res. 870/21. Executado de 2021 a 2030.",
      },
      {
        termo: "Os 6 pilares",
        faz: "Gestão da Segurança no Trânsito; Vias Seguras; Segurança Veicular; Educação para o Trânsito; Atendimento às Vítimas; Normatização e Fiscalização.",
      },
      {
        termo: "Sistema Seguro",
        faz: "Base do plano, com a Visão Zero: o erro humano é inevitável, mas a morte e o ferimento grave não são aceitáveis.",
      },
      {
        termo: "Princípios do Sistema Seguro",
        faz: "Nenhuma morte é aceitável; humanos erram; humanos são vulneráveis; a responsabilidade é compartilhada; a gestão é integrada e proativa.",
        pista: "São 5 princípios.",
      },
      {
        termo: "Interfaces do plano",
        faz: "Liga-se à saúde, à educação, à equidade, ao meio ambiente e à sustentabilidade, aos Objetivos de Desenvolvimento Sustentável e ao Programa Nacional de Trânsito.",
      },
      {
        termo: "Meta do PNATRANS",
        faz: "Reduzir à metade, em 10 anos, o índice de mortos por 10 mil veículos e por 100 mil habitantes.",
      },
      {
        termo: "Frota e população",
        faz: "Frota ativa = veículos licenciados ou com infração nos últimos 10 anos. População pelos dados do IBGE.",
      },
      {
        termo: "Metas por Estado",
        faz: "Fixadas por ano, com tolerância de 0,5%, e podem ser revistas. Os dados vêm do RENAEST (Res. 808/20).",
      },
      {
        termo: "Gestão do plano",
        faz: "Coordenado por Câmara Temática. A meta é avaliada em 2028. O plano é revisto a cada 2 anos, desde 2023.",
      },
      {
        termo: "Art. 327",
        faz: "Só podem ser fabricados e licenciados veículos dentro dos limites de peso e dimensões fixados pelo CTB.",
      },
      {
        termo: "Leilão de 60 dias (art. 328)",
        faz: "Veículo apreendido ou removido e não reclamado em 60 dias do recolhimento é avaliado e levado a leilão, de preferência eletrônico, como conservado ou sucata.",
      },
      {
        termo: "Segundo leilão",
        faz: "Sem lance igual ou maior que a avaliação, o lote vai ao leilão seguinte e é vendido pelo maior lance, não inferior a 50% do avaliado. Conservado não vendido em 2 leilões vai como sucata.",
        pista: "Sucata nunca volta a circular.",
      },
      {
        termo: "Estada limitada",
        faz: "A cobrança da estada no depósito é limitada a 6 meses.",
      },
      {
        termo: "Destino do dinheiro do leilão",
        faz: "Primeiro o custo do leilão. Depois, nesta ordem: remoção e estada; tributos do veículo; credores trabalhistas, tributários e com garantia real; multas do órgão do leilão; demais multas do SNT; outros créditos.",
      },
      {
        termo: "Saldo do leilão",
        faz: "Fica em conta à disposição do antigo dono, avisado em até 30 dias, que tem 5 anos para sacar. Depois, vai para o fundo do art. 320.",
      },
      {
        termo: "Reciclagem do depósito",
        faz: "Veículo ou sucata há mais de 1 ano no depósito pode ir para reciclagem, mesmo com restrições. Queimado, adulterado, estrangeiro ou sem regularização pode ir antes.",
      },
      {
        termo: "Restrição no veículo",
        faz: "Com restrição policial ou judicial, a autoridade é avisada para retirar o bem ou autorizar o leilão. Sem resposta em 60 dias, o leilão é liberado.",
      },
      {
        termo: "Art. 329",
        faz: "Condutores de transporte escolar e de passageiros (arts. 135 e 136) apresentam certidão negativa criminal (homicídio, roubo, estupro e corrupção de menores), renovada a cada 5 anos.",
      },
      {
        termo: "Art. 330",
        faz: "Oficinas, lojas e desmanches têm livros de entrada e saída de veículos e de uso da placa de experiência. Falta, atraso, fraude ou recusa de exibir: multa gravíssima. Podem ser trocados por sistema eletrônico.",
        pista: "Agentes podem ver os livros, mas não levá-los do local.",
      },
      {
        termo: "Art. 332",
        faz: "Os órgãos do SNT dão aos membros do Contran e dos conselhos estaduais todas as facilidades e informações que pedirem.",
      },
      {
        termo: "Art. 334",
        faz: "Lombadas existentes deviam ser homologadas em 1 ano da publicação do CTB; se não, retiradas.",
      },
      {
        termo: "Art. 337",
        faz: "Os conselhos estaduais de trânsito têm suporte técnico e financeiro dos Estados e Municípios que os compõem.",
      },
      {
        termo: "Art. 338",
        faz: "Montadoras, encarroçadoras, importadores e fabricantes entregam, na venda, manual com normas de circulação, infrações, penalidades, direção defensiva, primeiros socorros e os Anexos do CTB.",
      },
      {
        termo: "Art. 338-A",
        faz: "As competências do art. 21, XV, e do art. 24, XXII, passaram aos órgãos rodoviários e municipais em 1º/1/2024. Até 31/12/2023 eram dos órgãos estaduais.",
      },
      {
        parte: "51. Leituras de prova",
        termo: "Sinistro, não acidente",
        faz: "A Lei 14.599/23 trocou “acidente” por “sinistro” em todo o CTB. Em prova, os dois nomes falam da mesma coisa.",
      },
      {
        termo: "Patrulhamento × policiamento",
        faz: "Patrulhamento ostensivo é da PRF nas rodovias federais. Policiamento ostensivo de trânsito é das Polícias Militares.",
      },
      {
        termo: "Toxicológico em 90 dias",
        faz: "Janela mínima de detecção de 90 dias; periódico a cada 2 anos e 6 meses para menores de 70 anos, só nas categorias C, D e E.",
      },
      {
        termo: "Margem do medidor",
        faz: "A multa usa a velocidade medida menos o erro máximo admitido, e não a velocidade lida no aparelho.",
      },
      {
        termo: "Criança até 10 anos",
        faz: "Menores de 10 anos que não chegaram a 1,45 m vão no banco traseiro, com dispositivo de retenção. Banco dianteiro só nas exceções da resolução.",
      },
      {
        termo: "Placa velha continua",
        faz: "Ninguém é obrigado a trocar a placa cinza fora dos casos do art. 56. Exigir a troca é vedado.",
      },
      {
        termo: "Mototáxi: 21 e 2",
        faz: "21 anos de idade e 2 anos de categoria A, mais curso especializado e colete.",
      },
      {
        termo: "Estrangeiro: 180 dias",
        faz: "Contados da entrada no país, e não da emissão da habilitação.",
      },
      {
        termo: "Descontos da multa",
        faz: "20% de desconto no prazo; 40% pelo SNE, abrindo mão de defesa e recurso. Não confundir com o valor pago (80% e 60%).",
      },
    ],
    cuidado:
      "O dirigente do órgão máximo executivo é o secretário-executivo do Contran, e não o seu presidente.",
  },
  questoes: [
    {
      topico: "Exame toxicológico",
      subassunto: "Prazo do exame periódico",
      dificuldade: 4,
      raciocinio: "O prazo é próprio e não segue a validade da CNH.",
      enunciado:
        "Um condutor da categoria D, de 45 anos, tem CNH válida por mais dois anos. Pelo art. 148-A, § 2º, o novo exame toxicológico",
      alternativas: [
        "só é devido na renovação da CNH, pois acompanha a validade dos outros exames",
        "é exigido a cada 3 anos e 6 meses, para todos os condutores profissionais",
        "vale só para quem exerce atividade remunerada, o que deve ser comprovado",
        "é devido a cada 2 anos e 6 meses, mesmo com a CNH válida",
        "deixa de ser exigido após os 40 anos, por causa da validade maior da CNH",
      ],
      correta: 3,
      explicacao:
        "Condutores das categorias C, D e E com menos de 70 anos fazem novo exame a cada 2 anos e 6 meses, independentemente da validade dos demais exames.",
      explicacaoErradas:
        "“só é devido na renovação” ignora o exame periódico. “3 anos e 6 meses” erra o prazo. “atividade remunerada” não é critério. “após os 40 anos” troca o limite de 70 anos.",
      pegadinha: "Ligar o prazo à validade da CNH.",
      conhecimento: "O exame tem janela de detecção mínima de 90 dias.",
    },
    {
      topico: "Exame toxicológico",
      subassunto: "Art. 165-B",
      dificuldade: 5,
      raciocinio: "O exame periódico tem uma folga de 30 dias.",
      enunciado:
        "O prazo do exame periódico de um condutor da categoria E venceu há 20 dias, e ele é parado dirigindo um caminhão. Pelo parágrafo único do art. 165-B, a infração",
      alternativas: [
        "se configura no dia seguinte ao vencimento do prazo do exame",
        "ainda não se configura, pois exige direção após o 30º dia do vencimento",
        "se configura de imediato, com multa de dez vezes e suspensão do direito de dirigir",
        "exige antes a notificação pessoal do condutor, feita pelo órgão de registro da CNH",
        "depende de resultado positivo em exame feito durante a fiscalização na rodovia",
      ],
      correta: 1,
      explicacao:
        "O parágrafo único diz que, no exame do § 2º, a infração se configura quando o condutor dirige após o trigésimo dia do vencimento do prazo.",
      explicacaoErradas:
        "“dia seguinte” e “de imediato” ignoram os 30 dias. “notificação pessoal” não é condição da infração. “resultado positivo” é a hipótese do art. 165-C.",
      pegadinha: "Esquecer os 30 dias.",
      conhecimento: "O órgão máximo comunica o vencimento com 30 dias de antecedência pelo sistema de notificação eletrônica.",
    },
    {
      topico: "Exame toxicológico",
      subassunto: "Reincidência",
      dificuldade: 4,
      raciocinio: "Doze meses é a janela da reincidência.",
      enunciado:
        "Um condutor é autuado pelo art. 165-B e, oito meses depois, comete a mesma infração. A penalidade da segunda autuação é",
      alternativas: [
        "multa de cinco vezes, pois a reincidência só conta após 24 meses",
        "suspensão do direito de dirigir, sem multa, por ser reincidência",
        "cassação da CNH, efeito certo de toda reincidência gravíssima",
        "multa de duas vezes e apreensão do veículo, pela regra geral do CTB",
        "multa de dez vezes e suspensão do direito de dirigir",
      ],
      correta: 4,
      explicacao: "Reincidência em até 12 meses no art. 165-B gera multa de dez vezes e suspensão do direito de dirigir.",
      explicacaoErradas:
        "“após 24 meses” erra o prazo. “sem multa” apaga a multa. “cassação” não está no artigo. “apreensão do veículo” não existe nesse dispositivo.",
      pegadinha: "Trocar suspensão por cassação.",
      conhecimento: "O art. 165-C prevê a mesma punição para quem dirige com resultado positivo no exame do caput do art. 148-A.",
    },
    {
      topico: "Exame toxicológico",
      subassunto: "Resultado positivo",
      dificuldade: 5,
      raciocinio: "O levantamento da suspensão depende de novo exame.",
      enunciado:
        "O exame toxicológico periódico de um condutor da categoria C dá resultado positivo. Pelo art. 148-A, § 5º, a consequência é a",
      alternativas: [
        "suspensão do direito de dirigir por 3 meses, até novo exame negativo",
        "multa de cinco vezes e cassação imediata da CNH, sem direito a recurso",
        "suspensão por 12 meses, com outras penalidades acessórias cumuladas",
        "advertência por escrito e repetição do exame em 30 dias, sem suspensão",
        "suspensão por 3 meses, que termina sozinha ao fim do prazo, sem novo exame",
      ],
      correta: 0,
      explicacao:
        "O inciso II do § 5º prevê suspensão por 3 meses, com levantamento condicionado a novo exame negativo no Renach e vedação de outras penalidades.",
      explicacaoErradas:
        "“sem direito a recurso” contraria o § 4º, e “cassação” não consta. “12 meses” e “acessórias” contrariam o texto. “advertência” não existe aqui. “termina sozinha” ignora a condição.",
      pegadinha: "Esquecer que o fim da suspensão depende de novo exame.",
      conhecimento: "O § 4º garante contraprova e recurso, sem efeito suspensivo.",
    },
    {
      topico: "Novas definições",
      subassunto: "Quadriciclo",
      dificuldade: 5,
      raciocinio: "O limite muda conforme o uso: passageiros ou carga.",
      enunciado:
        "Um veículo automotor de 4 rodas, com cabine, tem massa em ordem de marcha de 550 kg e serve ao transporte de carga. Pelo Anexo I, ele",
      alternativas: [
        "não é quadriciclo, pois o limite de massa é 450 kg em qualquer uso",
        "é triciclo, porque o limite de massa não varia com o número de rodas",
        "é quadriciclo, pois o limite para carga é de 600 kg",
        "não é quadriciclo, pois esse veículo nunca tem cabine, segundo o Anexo I",
        "é ciclomotor, porque a definição depende só da potência do motor",
      ],
      correta: 2,
      explicacao: "Quadriciclo tem 4 rodas, com ou sem cabine, e massa de até 450 kg para passageiros ou 600 kg para cargas.",
      explicacaoErradas:
        "“450 kg em qualquer uso” esquece o limite de carga. “triciclo” tem 3 rodas. “nunca tem cabine” contraria o Anexo I. “ciclomotor” tem 2 ou 3 rodas.",
      pegadinha: "Decorar só o limite de 450 kg.",
      conhecimento: "Triciclo tem 3 rodas, com ou sem cabine, e não possui as características de ciclomotor.",
    },
    {
      topico: "Novas definições",
      subassunto: "Veículo automotor",
      dificuldade: 5,
      raciocinio: "O art. 96 perdeu a classe “elétrico”.",
      enunciado:
        "Depois da Lei 14.599/2023, quanto à tração, um carro elétrico e um ônibus elétrico ligado a rede aérea, sem trilhos, são classificados como",
      alternativas: [
        "veículos elétricos, classe própria que substituiu a tração automotora",
        "veículos de tração especial, sem registro como automotores no Renavam",
        "automotor o carro e de tração mista o ônibus, por causa da linha elétrica",
        "automotores, conceito que abrange propulsão elétrica e híbrida",
        "reboques, no caso do ônibus, porque a energia vem de fora do veículo",
      ],
      correta: 3,
      explicacao:
        "O Anexo I define veículo automotor com propulsão a combustão, elétrica ou híbrida, incluídos os ligados a linha elétrica sem trilhos. A alínea do art. 96 sobre tração elétrica foi revogada.",
      explicacaoErradas:
        "“classe própria” foi justamente o que saiu do art. 96. “tração especial” e “tração mista” não existem. “reboques” são veículos engatados a outro.",
      pegadinha: "Achar que elétrico ainda é classe separada.",
      conhecimento: "Ônibus elétrico ligado a rede aérea é o caso citado no próprio Anexo I.",
    },
    {
      topico: "Contran",
      subassunto: "Composição e presidência",
      dificuldade: 4,
      raciocinio: "Presidente é ministro. Dirigente do órgão é secretário.",
      enunciado: "Pelo art. 10 do CTB, na redação atual, o Contran",
      alternativas: [
        "é presidido pelo dirigente do órgão máximo executivo de trânsito da União, que vota",
        "é presidido pelo ministro a que se subordina o órgão máximo executivo federal",
        "decide por maioria simples dos ministros presentes à reunião do conselho",
        "tem sede em cada capital, com representação nos Estados e no Distrito Federal",
        "só aceita a presença pessoal dos ministros, sem nenhum tipo de representação",
      ],
      correta: 1,
      explicacao:
        "O § 3º-A dá a presidência ao ministro ao qual se subordina o órgão máximo executivo de trânsito da União. O dirigente desse órgão atua como secretário-executivo.",
      explicacaoErradas:
        "“dirigente” é o secretário-executivo, pelo § 5º. “maioria simples” contraria o § 6º, que exige maioria absoluta. “sede em cada capital” erra: a sede é no Distrito Federal. “presença pessoal” contraria o § 4º.",
      pegadinha: "Trocar presidente por secretário-executivo.",
      conhecimento: "Os ministros podem ser representados por servidores de nível igual ou superior ao CCE 17, ou por oficial-general.",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-07",
  resumo: {
    ideia:
      "Registro identifica o veículo, licenciamento autoriza a circulação anual e habilitação autoriza a pessoa. A aula também traz escolares e moto-frete, com requisitos próprios. São 27 blocos: registro e quem registra; CRV; novo CRV; transferência digital; documentos do novo CRV; baixa; registros especiais; licenciamento; CLA e débitos; recall; veículo novo e porte; venda; escolares: veículo; escolares: condutor; moto-frete; requisitos da habilitação; exames; validade do exame; categorias; categoria na fiscalização; mudança e adição; transportes especiais e tratores; toxicológico; PPD e renovação; exame de direção e aprendizagem; CNH e reexames; leituras de prova.",
    itens: [
      {
        parte: "1. Registro: o que é e quem registra (arts. 120 e 125)",
        termo: "Registro × licenciamento",
        faz: "Registro mostra quem é o dono do veículo perante o trânsito. Licenciamento é a licença anual que deixa o veículo rodar.",
        pista: "Registro = dono. Licenciamento = permissão do ano.",
      },
      {
        termo: "Quem precisa de registro (art. 120)",
        faz: "Todo veículo automotor, articulado, reboque ou semirreboque. O registro é feito no órgão executivo de trânsito do estado ou do ente distrital, no município de domicílio ou residência do dono.",
        pista: "Questões antigas trazem “automotor, elétrico…”. A palavra saiu do texto, mas o veículo elétrico continua sendo automotor e precisa de registro.",
      },
      {
        termo: "Uso bélico",
        faz: "Livre de placa (art. 115, § 5º), de registro (art. 120, § 2º) e de licenciamento (art. 130, § 1º).",
        pista: "É a única isenção total. Veículo do Judiciário, de ministério ou de polícia é registrado e licenciado normalmente.",
      },
      {
        termo: "Propulsão humana e tração animal",
        faz: "Registro e licenciamento seguem a lei do município de domicílio ou residência do dono. Quem faz é o município, não o Detran.",
      },
      {
        termo: "Ciclomotor no registro",
        faz: "Até 2015 ficava junto com bicicleta e carroça, na lei municipal. Hoje é registrado e licenciado no órgão estadual, como os outros automotores.",
      },
      {
        termo: "Renavam (art. 125)",
        faz: "Cadastro nacional dos veículos. Recebe os dados de chassi, monobloco, agregados e características originais antes do registro.",
      },
      {
        termo: "Quem informa ao Renavam",
        faz: "Veículo nacional: o fabricante ou a montadora, antes da venda. Importado por pessoa física: o órgão alfandegário. Importado por pessoa jurídica: o importador.",
        pista: "Pegadinha comum: trocar física por jurídica. Pessoa física → alfândega; empresa → importador.",
      },
      {
        parte: "2. CRV: documento e expedição (arts. 121–122)",
        termo: "CRV",
        faz: "Certificado de Registro de Veículo. Traz o nome do dono, o município, a categoria e as principais características do veículo.",
      },
      {
        termo: "Formato do CRV (art. 121)",
        faz: "Físico e/ou digital, à escolha do dono, no modelo do Contran, com proteção contra falsificação e adulteração.",
      },
      {
        termo: "Consulta antes do CRV (art. 122)",
        faz: "Para expedir o CRV, o órgão consulta o Renavam e exige o documento de origem do veículo.",
      },
      {
        termo: "Nota fiscal de origem",
        faz: "Nota fiscal do fabricante ou do revendedor, ou documento equivalente dado pela autoridade (ex.: a alfândega, no importado por pessoa física).",
      },
      {
        termo: "Importado por missão diplomática",
        faz: "Missão diplomática, repartição consular, organismo internacional e seus integrantes: o documento vem do Ministério das Relações Exteriores.",
        pista: "Pegadinhas: “Ministério das Relações Internacionais” não existe; “Certificado de Regularidade” não é o documento pedido.",
      },
      {
        termo: "CRV digital (Resolução 1.027/2026)",
        faz: "Hoje o novo CRV sai só em meio digital, pelo CRLV-e, e a transferência também é digital. A Res. 1.027/2026 revogou a 809/20.",
        pista: "Material antigo ainda cita a Res. 809/20: ela foi revogada.",
      },
      {
        parte: "3. Novo CRV: quando e em quanto tempo (art. 123)",
        termo: "Novo CRV",
        faz: "Obrigatório na transferência, em mudança de município, de característica ou de categoria. Na transferência, 30 dias.",
        pista: "Os 4 casos: novo dono, novo município, nova característica, nova categoria.",
      },
      {
        termo: "Mudança de característica",
        faz: "Qualquer alteração de característica exige novo CRV: cor, combustível, carroçaria e outras.",
      },
      {
        termo: "Prazo imediato",
        faz: "Fora a transferência (30 dias), os outros casos pedem providências imediatas (art. 123, § 1º).",
      },
      {
        termo: "Mudou no mesmo município (§ 2º)",
        faz: "Não há novo CRV. O dono comunica o novo endereço em 30 dias e espera o próximo licenciamento para atualizar o CLA.",
      },
      {
        termo: "Quem atualiza o registro",
        faz: "A obrigação é do proprietário. Não é faculdade: mudar de município, por exemplo, obriga a novo CRV.",
      },
      {
        termo: "Casos sem novo CRV",
        faz: "Transferir só a posse ou a detenção, ou ter o veículo apreendido, não gera novo CRV.",
      },
      {
        termo: "CRV não acompanha o veículo",
        faz: "Na venda, o comprador não fica com o CRV antigo: sai um CRV novo, no nome dele.",
      },
      {
        termo: "Atraso no registro (art. 233)",
        faz: "Deixar de registrar em 30 dias nos casos do art. 123 é infração média, com multa e retenção do veículo para regularização. Vale para todas as hipóteses.",
      },
      {
        termo: "Comprador que transfere",
        faz: "Se o comprador faz a transferência no prazo, isso supre a falta de comunicação do vendedor.",
      },
      {
        parte: "4. Transferência digital (art. 123, § 4º)",
        termo: "Transferência 100% eletrônica",
        faz: "Pode ser feita toda por meio eletrônico, pelo órgão máximo executivo de trânsito da União ou pelos órgãos dos estados e do ente distrital.",
      },
      {
        termo: "Assinatura do contrato",
        faz: "Assinatura eletrônica qualificada ou avançada, conforme a Lei 14.063/20 e o Contran.",
      },
      {
        termo: "Contrato no órgão da União",
        faz: "Contrato digital assinado pelas duas partes perante o órgão máximo da União vale em todo o país; todos os órgãos de trânsito são obrigados a aceitar.",
      },
      {
        termo: "Vistoria eletrônica",
        faz: "A vistoria da transferência pode ser feita em formato eletrônico, a critério do órgão de trânsito.",
      },
      {
        parte: "5. Documentos do novo CRV (art. 124)",
        termo: "Documentos de base",
        faz: "Em mudança de categoria ou de município: CRV anterior, CLA, certidão negativa de roubo ou furto (pode ser trocada por informação do Renavam) e quitação de tributos, encargos e multas de trânsito do veículo.",
      },
      {
        termo: "Documentos da transferência",
        faz: "Tudo da base + comprovante de transferência de propriedade (o verso do CRV preenchido com os dados do comprador).",
      },
      {
        termo: "Documentos da alteração",
        faz: "Tudo da base + Certificado de Segurança Veicular e de emissão de poluentes e ruído; comprovante de procedência dos componentes; autorização prévia do art. 98; aprovação na inspeção (Contran e Conama).",
      },
      {
        termo: "Débito de outra pessoa",
        faz: "A quitação é exigida mesmo que as infrações tenham sido cometidas por outra pessoa.",
      },
      {
        termo: "Leilão, apreensão e doação",
        faz: "Transferência por apreensão ou confisco judicial, leilão de veículo em depósito ou doação a órgão público dispensa a quitação; a dívida é cobrada do dono anterior (Lei 14.440/22).",
      },
      {
        termo: "Missão diplomática no novo CRV",
        faz: "Veículo de missão diplomática, repartição consular ou organismo internacional precisa também de autorização do Ministério das Relações Exteriores.",
      },
      {
        parte: "6. Baixa e débitos (arts. 126–128)",
        termo: "Baixa",
        faz: "Débitos não impedem a baixa do registro, mas impedem novo CRV.",
        pista: "Débito trava novo CRV e licenciamento, mas não trava a baixa.",
      },
      {
        termo: "Irrecuperável ou desmontagem (art. 126)",
        faz: "O dono pede a baixa do registro no prazo e na forma do Contran.",
      },
      {
        termo: "Remontagem proibida",
        faz: "É proibido remontar o veículo sobre o mesmo chassi para manter o registro anterior, mesmo com peças de outro veículo.",
        pista: "A regra evita fraude com chassi de veículo destruído.",
      },
      {
        termo: "Seguradora ou desmanche",
        faz: "Se a seguradora ou o comprador para desmontagem sucedeu o dono, a obrigação de pedir a baixa passa para eles.",
      },
      {
        termo: "Rito da baixa",
        faz: "Só depois de consulta ao Renavam; feita a baixa, o Renavam é avisado de imediato.",
      },
      {
        termo: "Débito trava novo CRV (art. 128)",
        faz: "Não se expede novo CRV com débitos fiscais e multas de trânsito e ambientais, não importa quem cometeu a infração.",
      },
      {
        parte: "7. Registros especiais",
        termo: "Veículo oficial",
        faz: "Só é registrado com nome, sigla ou logotipo do órgão pintado nas portas. Exceções: veículos de representação e de serviço reservado policial.",
      },
      {
        termo: "Alcance da regra do oficial",
        faz: "Vale para a administração direta da União, dos estados, do ente distrital e dos municípios, de qualquer poder.",
      },
      {
        termo: "Veículo de aluguel",
        faz: "Precisa de autorização do poder concedente para registro, licenciamento e placa comercial.",
      },
      {
        termo: "Máquinas de obra",
        faz: "Aparelhos que puxam maquinaria ou fazem construção e pavimentação são registrados se usam a via pública, sem licenciamento nem placa.",
      },
      {
        termo: "Tratores agrícolas no registro",
        faz: "Registro sem ônus no Ministério da Agricultura e Pecuária, direto ou por convênio.",
      },
      {
        termo: "Só em via particular",
        faz: "Veículo que só roda dentro de propriedade particular (uma fazenda, por exemplo) não precisa de registro. Se cruzar a via pública, precisa.",
      },
      {
        termo: "Garantias no Detran (art. 129-B)",
        faz: "Contratos de alienação fiduciária, consórcio, arrendamento mercantil, reserva de domínio ou penhor são registrados nos órgãos executivos de trânsito dos estados e do ente distrital (Código Civil, art. 1.361, § 1º, e LGPD).",
      },
      {
        termo: "Bicicleta motorizada (art. 134-A)",
        faz: "O Contran define quais bicicletas motorizadas e equiparados ficam livres de registro, licenciamento e placa. A norma atual é a Resolução 996/24 (antes, a 465/13).",
      },
      {
        parte: "8. Licenciamento: onde e quando (art. 130)",
        termo: "Licenciamento",
        faz: "Anual. Exige débitos quitados e, depois da anotação, atendimento ao recall.",
      },
      {
        termo: "Onde se licencia",
        faz: "No órgão executivo de trânsito do estado ou do ente distrital onde o veículo está registrado.",
      },
      {
        termo: "Reboque também licencia",
        faz: "Automotor, articulado, reboque e semirreboque: todos licenciados todo ano para transitar.",
      },
      {
        termo: "Sem isenção além do bélico",
        faz: "Veículo do Judiciário, oficial ou de polícia também licencia. Só o de uso bélico fica de fora.",
      },
      {
        termo: "Mudança no meio do ano",
        faz: "Se o dono muda de domicílio, o licenciamento de origem continua valendo durante o exercício.",
      },
      {
        termo: "CRLV = CLA",
        faz: "Certificado de Registro e Licenciamento de Veículo (CRLV) é o nome usado para o CLA. Em prova, são a mesma coisa.",
      },
      {
        parte: "9. CLA e débitos (art. 131)",
        termo: "CLA (art. 131)",
        faz: "Vinculado ao CRV, em meio físico e/ou digital, à escolha do dono.",
      },
      {
        termo: "Primeiro licenciamento",
        faz: "É feito junto com o registro, não no ano seguinte nem em 15 dias (§ 1º).",
        pista: "O registro não substitui o licenciamento.",
      },
      {
        termo: "Débitos no licenciamento",
        faz: "Só licencia com tributos (como o IPVA), encargos e multas de trânsito e ambientais quitados, não importa quem cometeu (§ 2º).",
      },
      {
        termo: "IPVA do dono anterior",
        faz: "Quem compra veículo com IPVA atrasado precisa quitar esse débito para licenciar, mesmo sendo de quando o carro era de outra pessoa.",
      },
      {
        termo: "Inspeção no licenciamento",
        faz: "Também é preciso comprovar aprovação nas inspeções de segurança e de emissões do art. 104 (§ 3º).",
      },
      {
        termo: "Reprovado na inspeção",
        faz: "Recebe a medida administrativa de retenção (art. 104, § 5º).",
      },
      {
        parte: "10. Recall (art. 131, §§ 4º–6º)",
        termo: "Recall no CLA",
        faz: "Recall feito a partir de 1º/10/2019 e NÃO atendido em 1 ano da comunicação passa a constar do CLA (§ 4º).",
        pista: "Pegadinha comum: tirar o “não”. O que vai para o documento é o recall pendente.",
      },
      {
        termo: "Recall pendente trava",
        faz: "Depois da anotação, o veículo só é licenciado com o recall atendido (§ 5º).",
      },
      {
        termo: "Recall antigo",
        faz: "Para recall anterior a outubro de 2019, quem regula é o Contran (§ 6º).",
      },
      {
        termo: "Prorrogação do recall",
        faz: "O Contran pode adiar, em caráter excepcional, a exigência do recall por falta de peças ou escalonamento do atendimento, avaliada a segurança (Lei 14.599/23).",
      },
      {
        parte: "11. Veículo novo e porte (arts. 132–133)",
        termo: "Veículo novo (art. 132)",
        faz: "Não é licenciado no trajeto da fábrica até o município de destino. O Contran regula essa circulação.",
      },
      {
        termo: "Importado até o destino",
        faz: "O mesmo vale para o importado, entre a alfândega ou o entreposto alfandegário e o município de destino (§ 1º).",
      },
      {
        termo: "Porte do CLA (art. 133)",
        faz: "É obrigatório levar o CLA ao dirigir. Fica dispensado se, na fiscalização, der para consultar o sistema e ver que o veículo está licenciado.",
      },
      {
        termo: "Porte do CRV",
        faz: "Não é obrigatório. O CRV prova a propriedade e deve ficar guardado em local seguro.",
      },
      {
        parte: "12. Venda: comunicação do vendedor (art. 134)",
        termo: "Venda",
        faz: "Vencidos os 30 dias do comprador, o vendedor comunica em 60 dias. Se não comunicar, responde solidariamente.",
      },
      {
        termo: "O que o vendedor envia",
        faz: "Cópia autenticada do comprovante de transferência, assinado e datado, ao órgão executivo de trânsito do estado ou do ente distrital.",
      },
      {
        termo: "Alcance da solidariedade",
        faz: "Sem a comunicação, o vendedor responde junto pelas penalidades e reincidências até a data da comunicação. Não responde por IPVA nem outros impostos.",
      },
      {
        termo: "Comunicação eletrônica",
        faz: "O comprovante pode ser documento eletrônico com assinatura válida, na forma do Contran. Não exige firma reconhecida.",
      },
      {
        termo: "Prazos da venda",
        faz: "Comprador: 30 dias para transferir. Vendedor: 60 dias depois desses 30.",
        pista: "Pegadinhas: 15, 45 ou 90 dias; e dizer que quem comunica é o comprador.",
      },
      {
        parte: "13. Escolares: o veículo (arts. 136–137)",
        termo: "Escolares",
        faz: "Inspeção semestral. Condutor com mais de 21 anos, categoria D, curso e no máximo uma gravíssima em 12 meses.",
      },
      {
        termo: "Autorização do escolar",
        faz: "Só circula com autorização do órgão executivo de trânsito do estado ou do ente distrital. Não é o órgão público que contrata o serviço.",
      },
      {
        termo: "Registro do escolar",
        faz: "Registrado como veículo de passageiros.",
      },
      {
        termo: "Faixa do escolar",
        faz: "Faixa amarela de 40 cm, à meia altura, em toda a lateral e na traseira, com “ESCOLAR” em preto. Carroçaria amarela: cores invertidas.",
        pista: "Pegadinhas: 20, 30 ou 50 cm.",
      },
      {
        termo: "Registrador do escolar",
        faz: "Equipamento registrador instantâneo inalterável de velocidade e tempo (tacógrafo).",
        pista: "“Personalizável” é pegadinha: tem de ser inalterável.",
      },
      {
        termo: "Lanternas do escolar",
        faz: "Frente, no alto: luz branca, fosca ou amarela. Traseira, no alto: luz vermelha.",
      },
      {
        termo: "Cintos do escolar",
        faz: "Em número igual à lotação.",
        pista: "Pegadinhas: 50% ou 80% da lotação.",
      },
      {
        termo: "Inspeção do escolar",
        faz: "Semestral, para conferir os equipamentos obrigatórios e de segurança.",
        pista: "Pegadinhas: mensal ou anual.",
      },
      {
        termo: "Autorização afixada (art. 137)",
        faz: "Fica na parte interna, em local visível, com a lotação. É proibido levar mais alunos que a capacidade do fabricante.",
      },
      {
        termo: "Outros itens do escolar",
        faz: "Além da lista do art. 136, o Contran pode exigir outros requisitos e equipamentos.",
      },
      {
        parte: "14. Escolares: o condutor (arts. 138–139)",
        termo: "Condutor de escolares (art. 138)",
        faz: "Mais de 21 anos, categoria D, no máximo uma gravíssima nos últimos 12 meses e curso especializado do Contran.",
        pista: "Pegadinhas: 18, 23 ou 25 anos; categoria C; “nenhuma infração grave”.",
      },
      {
        termo: "Gravíssima antiga",
        faz: "Gravíssima de mais de 12 meses atrás não conta. Uma gravíssima nos 12 meses também não impede; duas impedem.",
      },
      {
        termo: "Candidato de 20 anos",
        faz: "Mesmo com A e B, só pode conduzir escolares depois dos 21, com a D e o curso especializado.",
      },
      {
        termo: "Inciso vetado",
        faz: "O inciso III do art. 138 foi vetado.",
      },
      {
        termo: "Escolar e município (art. 139)",
        faz: "As regras do CTB não tiram do município o poder de fazer exigências próprias para o transporte escolar.",
      },
      {
        parte: "15. Moto-frete (arts. 139-A e 139-B)",
        termo: "Moto-frete",
        faz: "Proibido levar combustível ou tóxico. Gás de cozinha e galões de água mineral só com side-car.",
      },
      {
        termo: "Autorização do moto-frete",
        faz: "Moto e motoneta de transporte remunerado de mercadorias só circulam com autorização do órgão executivo de trânsito do estado ou do ente distrital.",
      },
      {
        termo: "Quatro exigências do moto-frete",
        faz: "Registro na categoria aluguel; protetor de motor (mata-cachorro) fixado no chassi; aparador de linha (antena corta-pipas); inspeção semestral.",
      },
      {
        termo: "Protetor de motor",
        faz: "Protege o motor e a perna do condutor em caso de tombamento.",
      },
      {
        termo: "Baú e carga",
        faz: "A instalação de dispositivos para levar carga segue norma do Contran.",
      },
      {
        termo: "Proibidos no moto-frete",
        faz: "Combustíveis, produtos inflamáveis ou tóxicos e galões.",
      },
      {
        termo: "Condutor do moto-frete",
        faz: "Pela própria Lei 12.009/09: 21 anos completos, 2 anos de habilitação na categoria, curso especializado e colete com dispositivos retrorrefletivos.",
      },
      {
        termo: "Moto-frete e entes locais (art. 139-B)",
        faz: "As regras não excluem exigências próprias de municípios e estados.",
      },
      {
        parte: "16. Requisitos da habilitação (arts. 140–142)",
        termo: "Quem regula a habilitação (art. 141)",
        faz: "O Contran regula o processo, a aprendizagem e a autorização para conduzir ciclomotor (norma atual: Resolução 789/20).",
      },
      {
        termo: "Onde fazer os exames",
        faz: "No órgão executivo de trânsito do domicílio ou residência do candidato, ou na sede estadual ou distrital do órgão.",
      },
      {
        termo: "Bicicleta e carroça (art. 141, § 1º)",
        faz: "Autorizar a condução de veículos de propulsão humana e de tração animal cabe aos municípios.",
        pista: "Pegadinha: dizer que cabe ao Detran.",
      },
      {
        termo: "Três requisitos (art. 140)",
        faz: "Ser penalmente imputável, saber ler e escrever e ter carteira de identidade ou equivalente.",
        pista: "Pegadinhas: “maior de 18” (a lei fala em imputável) e “ensino fundamental”.",
      },
      {
        termo: "Documento equivalente",
        faz: "Outro documento oficial de identidade, como o passaporte. O CPF entra pela norma do Contran e pelo art. 159.",
      },
      {
        termo: "Renach",
        faz: "Registro nacional de condutores. Guarda os dados do candidato, os resultados dos exames e quem examinou.",
        pista: "Pegadinha: “Ciretran”.",
      },
      {
        termo: "Documentos de habilitação",
        faz: "CNH, Permissão para Dirigir (PPD) e Autorização para Conduzir Ciclomotor (ACC). O CRV é documento do veículo, não de habilitação.",
      },
      {
        parte: "17. Exames e examinadores (arts. 147–148)",
        termo: "Ordem dos exames (art. 147)",
        faz: "1) aptidão física e mental e avaliação psicológica; 2) escrito de legislação; 3) noções de primeiros socorros; 4) direção veicular na via, em veículo da categoria pretendida.",
        pista: "Pegadinha: “legislação sobre transportes” não está na lista.",
      },
      {
        termo: "Quem aplica (art. 148)",
        faz: "Entidades públicas ou privadas credenciadas pelo órgão de trânsito podem aplicar os exames, menos o de direção veicular.",
      },
      {
        termo: "Peritos examinadores",
        faz: "Regra nova: aptidão física e mental e avaliação psicológica feitas por médicos e psicólogos peritos, autorizados pelo órgão máximo executivo de trânsito da União, com título em medicina de tráfego ou psicologia do trânsito.",
      },
      {
        termo: "Preço dos exames médicos",
        faz: "O preço público desses exames é fixado pelo órgão máximo executivo da União. Os demais exames ficam com o órgão executivo de trânsito.",
      },
      {
        termo: "Avaliação psicológica",
        faz: "Feita na primeira habilitação. Quem exerce atividade remunerada repete em todo exame de aptidão.",
      },
      {
        termo: "Atividade remunerada na CNH",
        faz: "Fica anotada no campo de observações da CNH.",
      },
      {
        termo: "Acessibilidade auditiva",
        faz: "Candidato com deficiência auditiva tem tecnologias assistivas, material audiovisual com legenda oculta e tradução em Libras e pode pedir, na inscrição, intérprete de Libras nas aulas.",
      },
      {
        termo: "Formação obrigatória (art. 148, § 1º)",
        faz: "Inclui curso de direção defensiva e de proteção ao meio ambiente ligada ao trânsito.",
      },
      {
        parte: "18. Validade do exame de aptidão (art. 147, § 2º)",
        termo: "Exame de aptidão",
        faz: "A cada 10 anos abaixo de 50. A cada 5 de 50 a 69. A cada 3 a partir de 70.",
      },
      {
        termo: "Validade da CNH e da ACC",
        faz: "Segue o exame de aptidão: 10 anos abaixo de 50; 5 anos de 50 até menos de 70; 3 anos a partir de 70.",
      },
      {
        termo: "Contagem da renovação",
        faz: "Quem tem 49 anos renova aos 59. Quem tem 65 renova aos 70.",
      },
      {
        termo: "Prazo encurtado",
        faz: "Pode ser reduzido por proposta do perito quando há indício de deficiência ou de doença progressiva.",
      },
      {
        termo: "Tripulantes de aeronave",
        faz: "O Contran pode dispensar do exame de aptidão quem tem cartão de saúde das Forças Armadas ou da autoridade de aviação civil.",
      },
      {
        termo: "Idades antigas",
        faz: "Questões antigas trazem 60 ou 65 anos para o prazo de 3 anos. Siga a regra atual: os cortes são 50 e 70.",
      },
      {
        parte: "19. Categorias (art. 143)",
        termo: "Categoria A",
        faz: "Veículo motorizado de 2 ou 3 rodas, com ou sem carro lateral.",
      },
      {
        termo: "Categoria B",
        faz: "Até 3.500 kg e 8 lugares. Elétrico ou híbrido com tração predominantemente elétrica: até 4.250 kg.",
        pista: "Veículo não abrangido pela A. Os 8 lugares não contam o motorista. Pegadinha: “6 lugares”.",
      },
      {
        termo: "Motor-casa na B",
        faz: "A B também dirige motor-casa de até 6.000 kg ou até 8 lugares, sem contar o motorista.",
        pista: "Motor-casa de 5.500 kg com 7 lugares: basta a B.",
      },
      {
        termo: "Categoria C",
        faz: "Tudo da B + veículo de carga com peso bruto total acima de 3.500 kg.",
        pista: "Pegadinha: “abrangido pelas categorias A e B”. A C não inclui a A.",
      },
      {
        termo: "Categoria D",
        faz: "Tudo da B e da C + veículo de passageiros com mais de 8 lugares, sem contar o motorista.",
      },
      {
        termo: "Categoria E",
        faz: "Combinação em que a tratora é B, C ou D e a unidade acoplada (reboque, semirreboque, trailer ou articulada) tem 6.000 kg ou mais de peso bruto total, ou lotação acima de 8 lugares.",
        pista: "Pegadinhas: 4.000 ou 7.000 kg; 10 lugares.",
      },
      {
        termo: "Mais de uma unidade tracionada",
        faz: "Combinação com mais de uma unidade puxada exige a E, qualquer que seja o peso ou a capacidade de tração.",
      },
      {
        termo: "Reboque leve (§ 4º)",
        faz: "B, C e D podem puxar acoplado com menos de 6.000 kg e até 8 lugares, respeitada a capacidade máxima de tração.",
      },
      {
        termo: "ACC",
        faz: "Só para ciclomotor. Quase não se usa, porque o processo é quase o mesmo da A, que também permite dirigir ciclomotor.",
      },
      {
        termo: "Ciclomotor e categorias B a E",
        faz: "Ter B, C, D ou E não autoriza dirigir ciclomotor: é preciso ACC ou A.",
      },
      {
        parte: "20. Categoria na fiscalização",
        termo: "Roteiro da categoria",
        faz: "1) 2 ou 3 rodas? A. 2) Carga acima de 3.500 kg? C. 3) Passageiros acima de 8 lugares? D. 4) Combinação com acoplado pesado? E. 5) O resto é B.",
      },
      {
        termo: "Até 9 pessoas",
        faz: "Veículo com até 9 pessoas no total (8 + motorista) e até 3.500 kg: B. Vale para automóvel e caminhonete.",
      },
      {
        termo: "Combinação leve",
        faz: "Se a soma do conjunto fica em até 3.500 kg e até 8 lugares: B.",
      },
      {
        termo: "Combinação média",
        faz: "Acoplado abaixo de 6.000 kg, mas soma do conjunto acima de 3.500 kg: C.",
      },
      {
        termo: "Caminhão de 5.500 kg",
        faz: "Exige a C. Quem tem C dirige B e C, mas não A, D nem E.",
      },
      {
        termo: "Ônibus rodoviário",
        faz: "Passageiros acima de 8 lugares: D.",
      },
      {
        parte: "21. Mudança e adição de categoria (art. 145)",
        termo: "Mudança × adição",
        faz: "Mudança é subir na escala B → C → D → E. Adição é somar A e B (A vira AB ou B vira AB), sem exigência de tempo.",
      },
      {
        termo: "ACC para A",
        faz: "É evolução entre veículos de 2 e 3 rodas, sem exigência de tempo.",
      },
      {
        termo: "Requisitos possíveis",
        faz: "Tempo de categoria, prontuário (gravíssimas em 12 meses) e exames (aptidão física e mental e direção, sempre).",
      },
      {
        termo: "B para C",
        faz: "1 ano na B e no máximo uma gravíssima nos últimos 12 meses (art. 143, § 1º). Não exige 21 anos.",
        pista: "Pegadinhas: 2 ou 3 anos na B; 24 meses; categoria A como base.",
      },
      {
        termo: "B para D",
        faz: "Mais de 21 anos, 2 anos na B e no máximo uma gravíssima em 12 meses.",
      },
      {
        termo: "C para D",
        faz: "Mais de 21 anos e 1 ano na C.",
      },
      {
        termo: "C para E",
        faz: "Mais de 21 anos e 1 ano na C. Não precisa passar pela D.",
      },
      {
        termo: "D para E",
        faz: "Mais de 21 anos. Quem passou pela C já cumpriu o tempo; quem foi da B direto para a D precisa de 1 ano na D.",
      },
      {
        termo: "B para E",
        faz: "Não é permitido pular direto da B para a E.",
      },
      {
        termo: "Categorias D e E",
        faz: "Mais de 21 anos. Para D, 2 anos na B ou 1 ano na C. Para E, 1 ano na C.",
        pista: "Em todas as mudanças: no máximo uma gravíssima nos últimos 12 meses (Lei 14.071/20).",
      },
      {
        termo: "Permissão conta como tempo",
        faz: "O ano de Permissão para Dirigir na B conta como tempo de categoria.",
      },
      {
        termo: "O que a D não exige",
        faz: "Não exige trabalhar com transporte de passageiros nem ausência de condenação criminal. Também não exige zero infração: uma gravíssima é tolerada.",
      },
      {
        parte: "22. Transportes especiais e tratores (arts. 144–145-A)",
        termo: "Transportes especiais (art. 145)",
        faz: "Coletivo de passageiros, escolares, emergência e produto perigoso: mais de 21 anos, no máximo uma gravíssima em 12 meses, curso especializado e curso de prática veicular em situação de risco.",
      },
      {
        termo: "Curso mesmo sem infração",
        faz: "O curso especializado é exigido ainda que o condutor não tenha nenhuma gravíssima.",
      },
      {
        termo: "Ambulância (art. 145-A)",
        faz: "Além do art. 145: treinamento especializado e reciclagem em cursos específicos a cada 5 anos.",
        pista: "Pegadinhas: 3 ou 4 anos; “qualquer categoria basta”.",
      },
      {
        termo: "Tratores e máquinas (art. 144)",
        faz: "Trator de roda, de esteira e misto, e equipamento de carga, agrícola, de terraplenagem, construção ou pavimentação: categorias C, D ou E.",
      },
      {
        termo: "Exceção agrícola",
        faz: "Trator de roda e equipamento agrícola também podem ser dirigidos com a B.",
      },
      {
        parte: "23. Toxicológico (art. 148-A)",
        termo: "Quem faz o toxicológico",
        faz: "Condutores das categorias C, D e E, para obter e para renovar a CNH.",
      },
      {
        termo: "Janela de detecção",
        faz: "Mínima de 90 dias. Procura substâncias psicoativas que comprometem a direção.",
        pista: "Pegadinhas: 30, 60 ou 120 dias.",
      },
      {
        termo: "Exame periódico",
        faz: "Abaixo de 70 anos: novo exame a cada 2 anos e 6 meses, contados da obtenção ou renovação, independentemente dos outros exames.",
        pista: "Não existe exame anual da E nem “validade acima de 3 anos” (Resolução 923/22).",
      },
      {
        termo: "Resultado positivo",
        faz: "Garante contraprova e recurso sem efeito suspensivo. Consequência: suspensão do direito de dirigir por 3 meses.",
      },
      {
        termo: "Fim da suspensão",
        faz: "Só termina com resultado negativo em novo exame lançado no Renach. É proibido aplicar outras penalidades, mesmo acessórias (Lei 14.599/23).",
      },
      {
        termo: "Sigilo do resultado",
        faz: "Só o interessado recebe. Não pode ter outro uso além do exame do motorista profissional na admissão e no desligamento (CLT, art. 168, § 6º).",
      },
      {
        termo: "Laboratórios",
        faz: "Credenciados pelo órgão máximo executivo da União, em livre concorrência. Ente público não fixa preço, não limita empresas nem locais e não cria exclusividade por região.",
      },
      {
        termo: "Sem o exame",
        faz: "Não obtém nem renova a CNH, além das infrações dos arts. 165-B e 165-D.",
      },
      {
        termo: "Aviso de vencimento",
        faz: "O órgão máximo da União avisa com 30 dias de antecedência, pela notificação eletrônica (art. 282-A).",
      },
      {
        termo: "Periódico vencido",
        faz: "Deixar de fazer o exame periódico por mais de 30 dias após o vencimento é gravíssima. Quem aplica a penalidade é o órgão executivo de trânsito de registro da CNH.",
      },
      {
        parte: "24. PPD e renovação (arts. 148 e 150)",
        termo: "Permissão para Dirigir",
        faz: "Vale 1 ano. Grave, gravíssima ou reincidência em média obrigam a recomeçar o processo.",
      },
      {
        termo: "PPD vira CNH",
        faz: "Ao fim de 1 ano recebe a CNH quem não tiver grave, gravíssima nem reincidência em média. Leve não impede.",
        pista: "Pegadinhas: “média ou leve”, “reincidente em leve”, “qualquer infração”.",
      },
      {
        termo: "Cursos na renovação (art. 150)",
        faz: "Ao renovar, quem não fez direção defensiva e primeiros socorros faz esses cursos.",
      },
      {
        termo: "Empresa com frota",
        faz: "Deve dar aos condutores contratados os cursos de direção defensiva, primeiros socorros e outros do Contran.",
      },
      {
        termo: "Débito no prontuário",
        faz: "Renovação e segunda via da CNH só com os débitos do prontuário quitados.",
      },
      {
        parte: "25. Exame de direção e aprendizagem (arts. 152–158)",
        termo: "Comissão do exame de direção (art. 152)",
        faz: "3 membros designados pelo dirigente do órgão executivo local, por 1 ano, com uma recondução.",
      },
      {
        termo: "Categoria do examinador",
        faz: "Pelo menos um membro habilitado em categoria igual ou superior à pretendida pelo candidato.",
      },
      {
        termo: "Falta eliminatória",
        faz: "Passar da velocidade da via reprova na hora. Espelho mal ajustado, partida com marcha engatada, tentar sair em ponto morto ou marcha errada são faltas menores, que somam pontos (Resolução 789/20).",
      },
      {
        termo: "Militares e policiais",
        faz: "Militares das Forças Armadas e Auxiliares, e policiais e bombeiros com curso de formação de condutor na corporação, ficam dispensados dos exames em que já foram aprovados.",
      },
      {
        termo: "Pedido do militar",
        faz: "Requerimento com ofício do comandante, chefe ou diretor: identificação, naturalidade, nome, filiação, idade, categoria e cópia das atas dos exames.",
      },
      {
        termo: "Instrutores no prontuário (art. 153)",
        faz: "Instrutores e examinadores ficam registrados no prontuário do condutor. Penalidades: advertência, suspensão e cancelamento da autorização.",
      },
      {
        termo: "Instrutor (art. 155)",
        faz: "Autorizado pelo órgão de trânsito do estado ou do ente distrital, ligado ou não a autoescola. O Contran regula o credenciamento.",
      },
      {
        termo: "Autorização para aprendizagem",
        faz: "Sai depois da aprovação em aptidão, primeiros socorros e legislação. O aprendiz leva a autorização nas aulas.",
      },
      {
        termo: "Regras da aula prática (art. 158)",
        faz: "Só nos horários e locais do órgão de trânsito, com instrutor autorizado.",
      },
      {
        termo: "Lotação na aula",
        faz: "Além do aprendiz e do instrutor, só mais 1 acompanhante.",
      },
      {
        termo: "Carro de autoescola (art. 154)",
        faz: "Faixa amarela de 20 cm, à meia altura, com “AUTO-ESCOLA” em preto. Carro usado só de vez em quando: faixa branca removível de 20 cm.",
      },
      {
        termo: "Idade do carro de autoescola",
        faz: "Sem contar o ano de fabricação: 8 anos (A), 12 anos (B), 20 anos (C, D e E).",
        pista: "Questões baseadas em norma antiga dão 8 anos para a B. A lei atual diz 12.",
      },
      {
        parte: "26. CNH e reexames (arts. 142, 159 e 160)",
        termo: "CNH (art. 159)",
        faz: "Física e/ou digital, modelo único, com foto, identificação e CPF.",
      },
      {
        termo: "CNH como identidade",
        faz: "Tem fé pública e vale como documento de identidade em todo o país.",
      },
      {
        termo: "Porte da habilitação",
        faz: "Obrigatório levar PPD ou CNH ao dirigir, em original. Dispensado se a fiscalização conseguir consultar o sistema.",
      },
      {
        termo: "Um registro por condutor",
        faz: "Cada condutor tem um único registro no Renach. A segunda via segue norma do Contran.",
      },
      {
        termo: "Validade presa ao exame",
        faz: "A validade da CNH acompanha o prazo do exame de aptidão física e mental.",
      },
      {
        termo: "Habilitação estrangeira (art. 142)",
        faz: "É reconhecida conforme convenções e acordos internacionais e normas do Contran.",
      },
      {
        termo: "Condutor de outro país",
        faz: "Dirige portando a Permissão Internacional para Dirigir junto com a habilitação do país de origem, as duas válidas.",
      },
      {
        termo: "Condenado por crime de trânsito (art. 160)",
        faz: "Faz novos exames para voltar a dirigir, mesmo que o crime tenha prescrito.",
      },
      {
        termo: "Sinistro grave",
        faz: "O condutor pode ser mandado a novos exames, a juízo da autoridade estadual, com ampla defesa. A autoridade pode recolher o documento até a aprovação.",
      },
      {
        termo: "Motorista de aplicativo",
        faz: "Lei 12.587/12: CNH B ou superior com anotação de atividade remunerada, veículo com idade máxima e características exigidas, CRLV em dia e certidão negativa de antecedentes criminais.",
      },
      {
        parte: "27. Leituras de prova",
        termo: "Prazos da aula",
        faz: "30 dias (transferência e novo endereço); 60 dias (vendedor); 1 ano (PPD; recall não atendido); 3 meses (suspensão por toxicológico); 2 anos e 6 meses (toxicológico); 5 anos (reciclagem da ambulância).",
      },
      {
        termo: "Números da aula",
        faz: "3.500 kg (B × C); 4.250 kg (B elétrica); 6.000 kg (motor-casa e acoplado da E); 8 lugares; 21 anos; 40 cm (escolar); 20 cm (autoescola); 90 dias (janela).",
      },
      {
        termo: "Semestral × anual",
        faz: "Semestral: inspeção do escolar e do moto-frete. Anual: licenciamento.",
      },
      {
        termo: "Município × órgão estadual",
        faz: "Município: bicicleta e carroça (registro e autorização para conduzir). Órgão estadual ou distrital: o resto, inclusive escolares e moto-frete.",
      },
    ],
    cuidado: "A regra dos 4.250 kg veio da Lei 15.503/2026 e é mais nova que o material do curso.",
  },
  questoes: [
    {
      topico: "Registro",
      subassunto: "Comunicação de venda",
      dificuldade: 5,
      raciocinio: "O prazo do vendedor começa depois do prazo do comprador.",
      enunciado:
        "Um condutor vende o carro, e o comprador não faz a transferência em 30 dias. Depois disso, o vendedor também não comunica a venda ao órgão em 60 dias. Pelo art. 134 do CTB, o vendedor",
      alternativas: [
        "não responde por nada, pois a multa fica só com o comprador",
        "perde a propriedade registrada, por decisão automática do órgão estadual",
        "responde sozinho pelas multas, até a conclusão da transferência do veículo",
        "paga multa própria de venda, sem relação com as infrações do comprador",
        "responde solidariamente pelas penalidades, até a data da comunicação",
      ],
      correta: 4,
      explicacao:
        "Sem a comunicação no prazo, o antigo proprietário se responsabiliza solidariamente pelas penalidades impostas e suas reincidências até a data da comunicação.",
      explicacaoErradas:
        "“não responde por nada” ignora o art. 134. “perde a propriedade” não é o efeito. “responde sozinho” apaga a solidariedade. “multa própria de venda” não existe.",
      pegadinha: "Trocar solidariamente por sozinho.",
      conhecimento: "O comprovante pode ser substituído por documento eletrônico com assinatura eletrônica válida.",
    },
    {
      topico: "Registro",
      subassunto: "Baixa e débitos",
      dificuldade: 5,
      raciocinio: "Baixa e novo certificado têm regras opostas.",
      enunciado: "Um veículo irrecuperável tem multas e tributos em aberto. Pelos arts. 126 e 128 do CTB, esses débitos",
      alternativas: [
        "não impedem a baixa do registro, mas impediriam a expedição de novo CRV",
        "impedem a baixa do registro e também a expedição de novo CRV do veículo",
        "impedem a baixa, mas não a expedição de novo CRV, pois são coisas distintas",
        "não impedem nenhum ato, pois débito e registro correm em processos separados",
        "só impedem a baixa quando a companhia seguradora sucede o proprietário",
      ],
      correta: 0,
      explicacao:
        "O art. 126, § 2º, diz que débitos fiscais e multas não impedem a baixa. O art. 128 veda novo CRV enquanto houver débitos vinculados ao veículo.",
      explicacaoErradas:
        "“impedem a baixa” contraria o art. 126, § 2º. “não impedem nenhum ato” ignora o art. 128. “seguradora” sucede na obrigação, sem mudar a regra dos débitos.",
      pegadinha: "Achar que débito trava tudo.",
      conhecimento: "É vedada a remontagem sobre o mesmo chassi de forma a manter o registro anterior.",
    },
    {
      topico: "Licenciamento",
      subassunto: "Recall",
      dificuldade: 5,
      raciocinio: "Depois da anotação, recall vira condição do licenciamento.",
      enunciado:
        "Um proprietário quitou todos os débitos, mas o certificado de licenciamento do carro traz anotação de recall não atendido. Pelo art. 131 do CTB, o veículo",
      alternativas: [
        "é licenciado, pois a quitação dos débitos é a única condição do licenciamento",
        "é licenciado, mas o proprietário paga uma multa administrativa ao fabricante",
        "fica retido no pátio até o fabricante pagar uma taxa ao órgão estadual",
        "só será licenciado com a prova do atendimento ao chamamento",
        "tem o licenciamento suspenso por 1 ano, até a próxima inspeção veicular",
      ],
      correta: 3,
      explicacao: "O § 5º diz que, depois da inclusão da informação, o veículo só é licenciado com a comprovação do atendimento à campanha de chamamento.",
      explicacaoErradas:
        "“única condição” ignora o § 5º. “multa administrativa ao fabricante”, “taxa” e “suspenso por 1 ano” não constam do artigo.",
      pegadinha: "Olhar só para os débitos.",
      conhecimento: "O Contran pode prorrogar a exigência por falta de peças ou para escalonar o atendimento, pelo § 7º.",
    },
    {
      topico: "Condução de escolares",
      subassunto: "Requisitos do condutor",
      dificuldade: 4,
      raciocinio: "Confira um a um os requisitos do art. 138.",
      enunciado:
        "Uma empresa quer contratar para transporte de escolares um condutor de 24 anos, da categoria D, com curso especializado, que cometeu duas infrações gravíssimas nos últimos 12 meses. Pelo art. 138 do CTB, ele",
      alternativas: [
        "pode conduzir, pois cumpre idade, categoria e curso, os únicos requisitos",
        "pode conduzir, desde que o órgão municipal autorize e a empresa assuma o risco",
        "não pode conduzir, pois cometeu mais de uma gravíssima em 12 meses",
        "não pode conduzir, pois a idade mínima para escolares é de 25 anos completos",
        "não pode conduzir, pois a categoria exigida para escolares é a E, e não a D",
      ],
      correta: 2,
      explicacao: "O art. 138 exige mais de 21 anos, categoria D, curso especializado e, no inciso IV, não ter cometido mais de uma gravíssima nos últimos 12 meses.",
      explicacaoErradas:
        "“os únicos requisitos” esquece o inciso IV. “a empresa assuma o risco” não supre a lei. “25 anos” e “categoria exigida” erram os requisitos.",
      pegadinha: "Ler “nenhuma gravíssima” no lugar de “mais de uma”.",
      conhecimento: "O veículo escolar passa por inspeção semestral, pelo art. 136, II.",
    },
    {
      topico: "Moto-frete",
      subassunto: "Carga proibida",
      dificuldade: 5,
      raciocinio: "A exceção tem uma condição.",
      enunciado:
        "Dois motofretistas são abordados. O primeiro leva galões de água mineral sem side-car. O segundo leva gás de cozinha em side-car. Pelo art. 139-A, § 2º, do CTB,",
      alternativas: [
        "os dois estão irregulares, pois toda carga em galão é proibida nesse serviço",
        "os dois estão regulares, pois essas duas cargas são exceções sem condições",
        "só o segundo está irregular, pois gás de cozinha é um produto inflamável",
        "só o primeiro está regular, pois água mineral não tem nenhuma restrição",
        "só o primeiro está irregular, pois a exceção exige o auxílio de side-car",
      ],
      correta: 4,
      explicacao:
        "O § 2º proíbe combustíveis, inflamáveis, tóxicos e galões, com exceção do gás de cozinha e de galões de água mineral, desde que com side-car.",
      explicacaoErradas:
        "“toda carga em galão” ignora a exceção. “sem condições” esquece o side-car. “gás de cozinha” é justamente a exceção. “nenhuma restrição” contraria o texto.",
      pegadinha: "Lembrar a exceção e esquecer o side-car.",
      conhecimento: "O moto-frete circula com autorização do órgão executivo do estado ou do DF.",
    },
    {
      topico: "Habilitação",
      subassunto: "Categoria B e elétricos",
      dificuldade: 5,
      raciocinio: "Lei nova: há um limite próprio para elétricos.",
      enunciado:
        "Um condutor da categoria B dirige um furgão de propulsão elétrica com peso bruto total de 4.100 kg. Pelo art. 143 do CTB, com a redação da Lei 15.503/2026, ele",
      alternativas: [
        "precisa da categoria C, pois o veículo passa de 3.500 kg de peso bruto total",
        "precisa da categoria D, por ser veículo de propulsão elétrica",
        "pode conduzir, observados eventuais critérios adicionais do Contran",
        "pode conduzir até 6.000 kg, pois a regra do motor-casa vale para elétricos",
        "pode conduzir só se o veículo for híbrido com motor a combustão dominante",
      ],
      correta: 2,
      explicacao:
        "O § 2º-A autoriza a categoria B a conduzir veículo elétrico, ou híbrido com tração predominantemente elétrica, com peso bruto total de até 4.250 kg, observados eventuais critérios do Contran.",
      explicacaoErradas:
        "“precisa da categoria C” ignora o § 2º-A. “categoria D” trata de passageiros. “regra do motor-casa” é do § 2º. “combustão dominante” inverte a tração exigida.",
      pegadinha: "Aplicar os 3.500 kg sem olhar a regra nova.",
      conhecimento: "O limite de 3.500 kg segue valendo para os demais veículos da categoria B.",
    },
    {
      topico: "Habilitação",
      subassunto: "Categoria D",
      dificuldade: 5,
      raciocinio: "O tempo exigido muda conforme a categoria de origem.",
      enunciado:
        "Dois candidatos à categoria D têm 25 anos e nenhuma infração. Um está habilitado há 18 meses na categoria B. O outro, há 18 meses na categoria C. Pelo art. 145 do CTB,",
      alternativas: [
        "os dois atendem ao tempo exigido, pois basta 1 ano em qualquer categoria",
        "só o da categoria B atende, pois a categoria C não conta para a categoria D",
        "nenhum atende, pois são exigidos 2 anos em qualquer categoria anterior",
        "só o da categoria C atende, pois a B exigiria 2 anos",
        "os dois atendem, pois o tempo de habilitação deixou de ser exigido em lei",
      ],
      correta: 3,
      explicacao: "Para a categoria D, o art. 145, II, a, pede no mínimo 2 anos na B ou 1 ano na C.",
      explicacaoErradas:
        "“basta 1 ano em qualquer categoria” ignora os 2 anos da B. “não conta” e “2 anos em qualquer categoria” esquecem o ano na C. “deixou de ser exigido” é falso.",
      pegadinha: "Usar o mesmo prazo para as duas origens.",
      conhecimento: "Para a categoria E, são exigidos no mínimo 1 ano na C e os demais requisitos do artigo.",
    },
    {
      topico: "Habilitação",
      subassunto: "Exame de aptidão",
      dificuldade: 4,
      raciocinio: "As faixas viram em 50 e em 70 anos.",
      enunciado:
        "Três condutores fazem hoje o exame de aptidão física e mental, com 49, 52 e 71 anos. Pelo art. 147, § 2º, do CTB, os prazos de renovação são, nessa ordem, de",
      alternativas: ["10, 10 e 5 anos", "10, 5 e 3 anos", "5, 5 e 3 anos", "10, 5 e 5 anos", "5, 3 e 3 anos"],
      correta: 1,
      explicacao: "São 10 anos abaixo de 50, 5 anos de 50 até menos de 70, e 3 anos a partir de 70.",
      explicacaoErradas:
        "“10, 10 e 5” atrasa as faixas. “5, 5 e 3” encurta o primeiro prazo. “10, 5 e 5” esquece os 3 anos. “5, 3 e 3” erra as duas primeiras faixas.",
      pegadinha: "Decorar as faixas antigas da lei.",
      conhecimento: "A validade da CNH depende do prazo do exame de aptidão, pelo art. 159, § 10.",
    },
    {
      topico: "Habilitação",
      subassunto: "Permissão para Dirigir",
      dificuldade: 4,
      raciocinio: "Duas médias são reincidência em média.",
      enunciado:
        "Ao fim do ano da Permissão para Dirigir, um condutor registra uma infração média e uma leve. Outro registra duas infrações médias. Pelo art. 148, § 3º, do CTB,",
      alternativas: [
        "só o primeiro recebe a CNH, pois o segundo é reincidente em média",
        "os dois recebem a CNH, pois nenhum cometeu infração grave ou gravíssima",
        "nenhum recebe a CNH, pois qualquer infração impede a expedição",
        "só o segundo recebe a CNH, pois a infração leve impede a sua expedição",
        "os dois recebem a CNH, mas com nova Permissão válida por mais um ano",
      ],
      correta: 0,
      explicacao:
        "A CNH é conferida a quem não cometeu infração grave ou gravíssima e não é reincidente em média. O segundo condutor reincidiu, e o primeiro não.",
      explicacaoErradas:
        "“nenhum cometeu infração grave” esquece a reincidência. “qualquer infração” amplia a regra. “a infração leve” não impede. “nova Permissão” não existe: o processo recomeça.",
      pegadinha: "Olhar só para grave e gravíssima.",
      conhecimento: "Quem não obtém a CNH reinicia todo o processo de habilitação, pelo § 4º.",
    },
    {
      topico: "Habilitação",
      subassunto: "Porte da CNH",
      dificuldade: 4,
      raciocinio: "A dispensa depende do acesso ao sistema.",
      enunciado:
        "Na abordagem, o condutor diz que esqueceu a CNH em casa, e a equipe acessa o sistema e confirma que ele está habilitado. Pelo art. 159 do CTB,",
      alternativas: [
        "cabe autuação por falta de porte, pois o acesso ao sistema não supre o documento",
        "o porte é dispensado, pois o sistema permite verificar a habilitação",
        "o condutor deve ser levado à delegacia, para provar a identidade por fotografia",
        "o veículo fica retido até alguém trazer o documento físico original ao local",
        "o porte só é dispensado para quem tem a CNH digital instalada no próprio celular",
      ],
      correta: 1,
      explicacao: "O § 1º-A dispensa o porte quando, na fiscalização, é possível acessar o sistema informatizado para verificar se o condutor está habilitado.",
      explicacaoErradas:
        "“cabe autuação” contraria o § 1º-A. “delegacia” e “veículo fica retido” não têm base nesse caso. “só é dispensado” para CNH digital cria uma condição que não existe.",
      pegadinha: "Exigir documento quando o sistema já responde.",
      conhecimento: "Pelo inciso III, a CNH tem fé pública e equivale a documento de identidade em todo o país.",
    },
    {
      topico: "Habilitação",
      subassunto: "Nota do exame de direção",
      dificuldade: 5,
      raciocinio: "Some os pesos das infrações e compare com o limite de dez pontos.",
      enunciado:
        "No exame de direção veicular, um candidato comete uma infração gravíssima e uma grave, e nenhuma outra. Pelos arts. 45 e 47 da Resolução Contran 1.020/2025, ele",
      alternativas: [
        "é reprovado de imediato, pois a infração gravíssima elimina o candidato sem contar a nota",
        "é aprovado, pois soma dez pontos, e a aprovação exige nota não superior a dez pontos",
        "é reprovado, pois soma onze pontos, já que a infração gravíssima tem peso sete no exame",
        "é aprovado, pois o exame só soma as infrações leves e médias, e as outras ficam com a comissão",
        "é reprovado, pois soma dez pontos, e a aprovação exige nota inferior a dez pontos",
      ],
      correta: 1,
      explicacao:
        "O candidato começa com zero, e cada infração vale um ponto multiplicado pelo peso: seis na gravíssima e quatro na grave (art. 45, § 1º). A soma dá dez, e o art. 47 aprova quem tem nota não superior a dez pontos.",
      explicacaoErradas:
        "“elimina o candidato” não existe na resolução: a gravíssima só pesa seis. “peso sete” troca o peso da gravíssima. “só soma as infrações leves e médias” ignora os pesos quatro e seis. “nota inferior a dez” troca a regra do art. 47, que pede nota não superior a dez: dez pontos ainda aprovam.",
      pegadinha: "Achar que uma gravíssima reprova sozinha ou que dez pontos já reprovam.",
      conhecimento:
        "Os pesos são um (leve), dois (média), quatro (grave) e seis (gravíssima). A decisão final sobre o resultado, inclusive a interrupção do exame, é só da comissão de exame (art. 45, § 2º).",
    },
    {
      topico: "Habilitação",
      subassunto: "Nova tentativa",
      dificuldade: 4,
      raciocinio: "O prazo de espera do CTB foi revogado; a resolução fala em tentativas sem limite.",
      enunciado:
        "Reprovado no exame de direção veicular pela manhã, um candidato quer tentar de novo. Pelo art. 47 da Resolução Contran 1.020/2025, ele",
      alternativas: [
        "só pode repetir depois de quinze dias da divulgação do resultado, pagando nova taxa",
        "pode repetir até três vezes e, se for reprovado em todas, tem de reiniciar todo o processo de habilitação",
        "pode repetir sem limite de tentativas, mas nunca no mesmo dia, e cada tentativa paga nova taxa",
        "pode tentar no mesmo dia, se houver disponibilidade, e a segunda tentativa sai sem taxa adicional",
        "pode repetir uma vez sem taxa, mas a terceira tentativa exige refazer o curso teórico",
      ],
      correta: 3,
      explicacao:
        "O § 2º do art. 47 permite novas avaliações sem limite de tentativas, com a segunda agendada sem cobrança de taxas adicionais, e o § 3º dá direito a nova tentativa no mesmo dia, se houver disponibilidade operacional.",
      explicacaoErradas:
        "“quinze dias” era a regra do art. 151 do CTB, revogado pela Lei 14.071/2020. “até três vezes” e “reiniciar todo o processo” criam um limite que não existe. “nunca no mesmo dia” contraria o § 3º. “refazer o curso teórico” não tem base na resolução.",
      pegadinha: "Aplicar o prazo de quinze dias do antigo art. 151 do CTB.",
      conhecimento:
        "No exame teórico vale o mesmo: tentativas sem limite, e a segunda sem taxas adicionais (art. 34, § 1º).",
    },
    {
      topico: "Habilitação",
      subassunto: "Etapas do processo",
      dificuldade: 5,
      raciocinio: "Lembre a ordem: requerimento, curso teórico e só então o Renach.",
      enunciado:
        "Na lista de etapas do art. 12 da Resolução Contran 1.020/2025, a abertura do formulário Renach, com a coleta dos dados biométricos, vem",
      alternativas: [
        "depois do curso teórico e antes da avaliação psicológica",
        "logo depois do requerimento e antes do curso teórico",
        "depois dos exames de aptidão física e mental e antes do exame teórico",
        "depois do exame teórico, junto com a expedição da Licença de Aprendizagem",
        "depois do exame de direção e antes da expedição da Permissão para Dirigir",
      ],
      correta: 0,
      explicacao:
        "A ordem do art. 12 é: requerimento, curso teórico, abertura do Renach com biometria, avaliação psicológica, exames de aptidão física e mental, exame teórico, aulas práticas, exame de direção, Permissão para Dirigir e, por fim, CNH ou ACC.",
      explicacaoErradas:
        "“antes do curso teórico” inverte as etapas II e III. “depois dos exames de aptidão” põe o Renach depois das etapas IV e V. “depois do exame teórico” e “depois do exame de direção” levam a abertura do Renach para o fim do processo.",
      pegadinha: "Pôr a abertura do Renach antes do curso teórico.",
      conhecimento:
        "É na abertura do Renach que o Detran confere os requisitos do art. 17: ser penalmente imputável, saber ler e escrever, ter documento de identificação e estar inscrito no CPF.",
    },
    {
      topico: "Habilitação",
      subassunto: "Carga horária",
      dificuldade: 4,
      raciocinio: "Um dos cursos ficou sem mínimo; o outro tem um mínimo pequeno.",
      enunciado:
        "Sobre a carga horária da formação do condutor, os arts. 21 e 38 da Resolução Contran 1.020/2025 preveem que",
      alternativas: [
        "o curso teórico tem 45 horas-aula, e as aulas práticas, no mínimo 20 horas-aula",
        "o curso teórico não tem carga mínima, e as aulas práticas também não têm mínimo algum",
        "o curso teórico tem no mínimo duas horas, e as aulas práticas não têm carga mínima definida",
        "as aulas práticas têm no mínimo duas horas, mas só podem ser cumpridas de forma contínua",
        "o curso teórico não tem carga mínima definida, e as aulas práticas têm no mínimo duas horas",
      ],
      correta: 4,
      explicacao:
        "O art. 21 diz que os cursos teóricos não estão sujeitos a carga horária mínima pré-definida, e o art. 38 exige no mínimo duas horas de aulas práticas, contínuas ou fracionadas.",
      explicacaoErradas:
        "“45 horas-aula” e “20 horas-aula” não estão na Resolução 1.020/2025. “também não têm mínimo” ignora as duas horas do art. 38. “o curso teórico tem no mínimo duas horas” inverte os artigos. “só podem ser cumpridas de forma contínua” contraria o art. 38, que aceita aulas fracionadas.",
      pegadinha: "Inverter qual dos dois cursos tem o mínimo de duas horas.",
      conhecimento:
        "Cumprida a carga mínima de aulas práticas e registrada no Renach, o candidato às categorias A ou B pode fazer o exame de direção (arts. 40 e 41, I).",
    },
    {
      topico: "Habilitação",
      subassunto: "Requisitos do candidato",
      dificuldade: 5,
      raciocinio: "Há um requisito que o CTB não lista e uma etapa certa para conferir tudo.",
      enunciado:
        "Pelo art. 17 da Resolução Contran 1.020/2025, além de ser penalmente imputável e saber ler e escrever, o candidato deve ter documento de identificação reconhecido por lei e",
      alternativas: [
        "ter concluído o ensino fundamental, requisitos conferidos no próprio exame teórico",
        "comprovar residência no estado, requisitos conferidos pelo instrutor na primeira aula prática",
        "estar inscrito no CPF, requisitos conferidos na abertura do Renach, com a coleta biométrica",
        "estar inscrito no CPF, requisitos conferidos só na expedição da Permissão para Dirigir",
        "apresentar certidão criminal negativa, requisitos conferidos na avaliação psicológica",
      ],
      correta: 2,
      explicacao:
        "O art. 17 exige ser penalmente imputável, saber ler e escrever, ter documento de identificação reconhecido por lei e estar inscrito no CPF, e o parágrafo único manda o Detran conferir tudo na abertura do Renach, com a coleta dos dados biométricos.",
      explicacaoErradas:
        "“ensino fundamental”, “residência no estado” e “certidão criminal negativa” não estão entre os requisitos. “só na expedição da Permissão” erra a etapa: a conferência é feita na abertura do Renach.",
      pegadinha: "Acertar o CPF e errar a etapa em que os requisitos são conferidos.",
      conhecimento:
        "O CTB, no art. 140, traz três requisitos: ser penalmente imputável, saber ler e escrever e ter carteira de identidade ou equivalente. O CPF entra pela resolução.",
    },
    {
      topico: "Habilitação",
      subassunto: "Exame teórico",
      dificuldade: 5,
      raciocinio: "Confira três números: questões, alternativas e acertos mínimos.",
      enunciado:
        "Pelos arts. 31, 33 e 34 da Resolução Contran 1.020/2025, o exame teórico tem",
      alternativas: [
        "trinta questões de cinco alternativas, e aprova quem acerta pelo menos vinte e uma",
        "trinta questões de quatro alternativas, e aprova quem acerta pelo menos vinte",
        "trinta questões de quatro alternativas, e aprova quem acerta pelo menos vinte e uma",
        "quarenta questões de quatro alternativas, e aprova quem acerta pelo menos vinte e oito",
        "trinta questões de certo ou errado, e aprova quem acerta pelo menos vinte",
      ],
      correta: 1,
      explicacao:
        "O art. 31 prevê múltipla escolha com quatro alternativas e só uma correta, o art. 33, § 1º, fixa trinta questões, e o art. 34 aprova com no mínimo vinte acertos.",
      explicacaoErradas:
        "“cinco alternativas” e “certo ou errado” contrariam o art. 31. “vinte e uma” não é o mínimo do art. 34, que pede vinte acertos. “quarenta questões” contraria o art. 33, § 1º.",
      pegadinha: "Exigir vinte e um acertos, como se a nota mínima fosse 70%.",
      conhecimento:
        "A prova dura no mínimo uma hora, tempo obrigatoriamente dobrado para candidatos com dislexia, TDAH ou TEA (art. 33, § 2º), e é individual, sem consulta (art. 31, § 2º).",
    },
    {
      topico: "Habilitação",
      subassunto: "Aulas práticas",
      dificuldade: 4,
      raciocinio: "Veja quem pode dar a aula e de quem pode ser o carro.",
      enunciado:
        "Aprovado no exame teórico, um candidato quer fazer as aulas práticas no próprio carro, com um instrutor de trânsito autônomo. Pelos arts. 36 e 39 da Resolução Contran 1.020/2025, isso",
      alternativas: [
        "é possível, pois o instrutor pode ser autônomo e o veículo pode ser do próprio candidato",
        "é vedado, pois as aulas práticas só podem ser dadas por instrutor vinculado a autoescola",
        "é possível com o instrutor autônomo, mas o carro tem de ser do instrutor ou de autoescola",
        "é possível no próprio carro, mas só com instrutor de Escola Pública de Trânsito ou do SNT",
        "é vedado, pois a Licença de Aprendizagem só vale em veículo registrado em nome do instrutor",
      ],
      correta: 0,
      explicacao:
        "O art. 36 admite instrutores autônomos, de autoescolas, de Escolas Públicas de Trânsito ou de órgãos do SNT, e o art. 39 permite que o veículo seja do instrutor ou do próprio candidato, observados os requisitos da resolução.",
      explicacaoErradas:
        "“só podem ser dadas por instrutor vinculado a autoescola” ignora o instrutor autônomo do art. 36, I. “tem de ser do instrutor ou de autoescola” e “registrado em nome do instrutor” contrariam o art. 39. “só com instrutor de Escola Pública de Trânsito ou do SNT” deixa de fora o autônomo e o de autoescola.",
      pegadinha: "Achar que a aula prática ainda depende de autoescola.",
      conhecimento:
        "No exame de direção, o veículo pode ser do órgão de trânsito ou do candidato, e até de terceiros (art. 44).",
    },
    {
      topico: "Habilitação",
      subassunto: "Interrupção do exame",
      dificuldade: 4,
      raciocinio: "Exame interrompido não recebe nota.",
      enunciado:
        "No exame de direção, o candidato mostra imperícia reiterada, que impede os comandos básicos de direção, e a comissão interrompe o exame. Pelo art. 46 da Resolução Contran 1.020/2025, o exame",
      alternativas: [
        "conta como reprovação, com a nota das infrações cometidas até a hora da interrupção",
        "conta como reprovação com nota máxima, e a nova tentativa só pode ser feita no dia seguinte",
        "não pode ser interrompido pela comissão, que só avalia o trajeto completo, depois do fim",
        "é considerado não concluído, sem nota, e o motivo da interrupção é registrado pela comissão",
        "é anulado, e o candidato tem de refazer as duas horas de aulas práticas antes de outro exame",
      ],
      correta: 3,
      explicacao:
        "O art. 46 permite à comissão interromper o exame por incapacidade técnica, com imperícia reiterada, ou por instabilidade emocional ou comportamento incompatível. O parágrafo único manda considerar o exame não concluído, sem nota, e registrar o motivo.",
      explicacaoErradas:
        "“conta como reprovação” e “nota máxima” dão nota a um exame que o parágrafo único deixa sem nota. “não pode ser interrompido” contraria o caput do art. 46 e o art. 45, § 2º. “refazer as duas horas” não está na resolução.",
      pegadinha: "Tratar a interrupção como reprovação com nota.",
      conhecimento:
        "A avaliação cabe só à comissão de exame, formada por três membros, um deles pelo menos com habilitação igual ou superior à pretendida (art. 43, § 1º).",
    },
    {
      topico: "Habilitação",
      subassunto: "Licença de Aprendizagem",
      dificuldade: 4,
      raciocinio: "Quem expede, em que meio e até quando vale.",
      enunciado: "Pelo art. 35 da Resolução Contran 1.020/2025, a Licença de Aprendizagem",
      alternativas: [
        "é expedida pelo Detran em papel, antes do exame teórico, para o candidato treinar",
        "é expedida depois do exame teórico e vale por um ano, prorrogável por mais um ano",
        "é expedida pelo órgão máximo da União, só em meio digital, e vale até o fim da formação",
        "permite treinar sozinho, sem instrutor, desde que em via de pouco movimento",
        "é expedida depois do exame de direção e substitui a Permissão para Dirigir nos primeiros meses",
      ],
      correta: 2,
      explicacao:
        "O registro da aprovação no exame teórico gera a Licença de Aprendizagem, expedida pelo órgão máximo executivo de trânsito da União, só em meio digital (§ 2º), com validade até o término do processo de formação, podendo ser cassada (§ 3º). Ela permite aulas práticas com supervisão direta do instrutor.",
      explicacaoErradas:
        "“pelo Detran em papel, antes do exame teórico” erra o órgão, o meio e o momento. “vale por um ano” confunde com a Permissão para Dirigir. “sem instrutor” contraria a supervisão direta exigida no caput. “depois do exame de direção” põe a licença no lugar da Permissão.",
      pegadinha: "Confundir a validade da Licença com a da Permissão para Dirigir.",
      conhecimento:
        "A Licença de Aprendizagem não é documento de habilitação: pelo art. 4º, os documentos de habilitação são a Permissão para Dirigir, a ACC e a CNH.",
    },
    {
      topico: "Habilitação",
      subassunto: "Expedição da Permissão",
      dificuldade: 5,
      raciocinio: "A Permissão sai sozinha, depois do registro da aprovação.",
      enunciado:
        "Um candidato acaba de ser aprovado no exame de direção para a categoria B. Pelos arts. 4º e 48 da Resolução Contran 1.020/2025,",
      alternativas: [
        "ele recebe a Permissão para Dirigir só depois de pedir ao Detran, pois a expedição depende de requerimento",
        "a Licença de Aprendizagem vale como documento de habilitação até ele pedir a Permissão para Dirigir",
        "a Permissão para Dirigir só existe em versão física, produzida e impressa pelo Detran do estado",
        "ele recebe direto a CNH, pois a Permissão para Dirigir deixou de ser documento de habilitação",
        "a Permissão para Dirigir é expedida sem pedido, a partir do registro da aprovação no Renach",
      ],
      correta: 4,
      explicacao:
        "O art. 48 manda expedir a Permissão para Dirigir a partir do registro da aprovação no exame de direção no Renach, sem necessidade de pedido, com versão digital pela União e física pelo Detran. Pelo art. 4º, os documentos de habilitação são a Permissão, a ACC e a CNH.",
      explicacaoErradas:
        "“depende de requerimento” contraria o art. 48. “Licença de Aprendizagem vale como documento de habilitação” contraria o art. 4º, que não a inclui. “só existe em versão física” ignora a versão digital do § 1º. “recebe direto a CNH” ignora a Permissão, documento provisório do art. 4º, § 1º.",
      pegadinha: "Pôr a Licença de Aprendizagem entre os documentos de habilitação.",
      conhecimento:
        "A Permissão vale um ano, e nesse período o condutor não pode cometer infração grave ou gravíssima nem ser reincidente em média (art. 49).",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Condutor de escolares (art. 138)",
      dificuldade: 5,
      raciocinio: "O item usa a redação antiga do inciso IV. Lembrar o texto dado pela Lei 14.071/2020.",
      enunciado:
        "Item no estilo Cebraspe: “O condutor de veículo destinado à condução de escolares deve ter idade superior a vinte e um anos, ser habilitado na categoria D, não ter cometido nenhuma infração grave ou gravíssima nos doze últimos meses e ser aprovado em curso especializado.” Esse item está",
      alternativas: [
        "certo, pois o art. 138 exige 21 anos, categoria D e ficha sem grave",
        "errado, pois a lei barra quem tem mais de uma gravíssima em 12 meses",
        "errado, pois o condutor de escolares deve ter mais de vinte e cinco anos",
        "errado, pois basta a categoria B para dirigir o veículo de escolares",
        "errado, pois a lei barra quem tem qualquer infração média no ano",
      ],
      correta: 1,
      explicacao:
        "Idade, categoria e curso estão certos. O erro está no inciso IV: desde a Lei 14.071/2020, o requisito é não ter cometido mais de uma infração gravíssima nos 12 últimos meses. Infração grave não barra mais o condutor de escolares.",
      explicacaoErradas:
        "“ficha sem grave” é a redação antiga, que a Lei 14.071/2020 trocou. A idade é superior a 21 anos, e não a 25. A categoria exigida é a D. Infração média não aparece no inciso IV atual.",
      pegadinha: "Redação antiga: a banca troca o texto atual pelo texto de antes da Lei 14.071/2020.",
      conhecimento: "Escolar hoje: mais de 21 anos, categoria D, no máximo uma gravíssima em 12 meses e curso especializado.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Da Permissão para a CNH (art. 148, § 3º)",
      dificuldade: 5,
      raciocinio: "Não misturar a regra da Permissão para Dirigir com a regra do condutor de escolares.",
      enunciado:
        "Item no estilo Cebraspe: “A Carteira Nacional de Habilitação será conferida ao condutor no término de um ano, desde que ele não tenha cometido nenhuma infração de natureza grave ou gravíssima ou seja reincidente em infração média.” Esse item está",
      alternativas: [
        "errado, pois só fica sem a CNH quem tem mais de uma gravíssima",
        "errado, pois a Permissão para Dirigir tem validade de dois anos",
        "errado, pois a infração grave só gera multa, sem afetar a CNH",
        "errado, pois quem não obtém a CNH refaz só o exame prático",
        "certo, pois reproduz o § 3º do art. 148, sem nenhuma troca",
      ],
      correta: 4,
      explicacao:
        "O item segue o § 3º do art. 148: a CNH sai no fim de um ano, se o permissionário não cometeu infração grave ou gravíssima nem foi reincidente em infração média.",
      explicacaoErradas:
        "“mais de uma gravíssima” é a regra do condutor de escolares (art. 138, IV), e não a da Permissão. A Permissão vale um ano (§ 2º). Quem não obtém a CNH reinicia todo o processo de habilitação (§ 4º).",
      pegadinha: "Confundir com o art. 138: lá a Lei 14.071/2020 afrouxou a regra; aqui, não.",
      conhecimento: "Na Permissão, uma única infração grave já impede a CNH definitiva.",
    },
    {
      topico: "Pegadinha Cebraspe",
      subassunto: "Venda do veículo (arts. 123 e 134)",
      dificuldade: 5,
      raciocinio: "Conferir os dois prazos e, por último, o tipo de responsabilidade do vendedor.",
      enunciado:
        "Item no estilo Cebraspe: “Na transferência de propriedade, o novo proprietário tem trinta dias para adotar as providências para a expedição do novo Certificado de Registro de Veículo, e, expirado esse prazo sem essas providências, o antigo proprietário deverá encaminhar ao órgão executivo de trânsito, em sessenta dias, o comprovante de transferência, sob pena de responder subsidiariamente pelas penalidades impostas até a data da comunicação.” Esse item está",
      alternativas: [
        "certo, pois os prazos e a responsabilidade são os dos arts. 123 e 134",
        "errado, pois o novo dono tem sessenta dias para pedir o novo CRV",
        "errado, pois o antigo dono responde só até a data da venda",
        "errado, pois a lei diz que o antigo dono responde solidariamente",
        "errado, pois o antigo dono deve comunicar a venda em dez dias",
      ],
      correta: 3,
      explicacao:
        "Os prazos estão certos: trinta dias para o novo proprietário (art. 123, § 1º) e sessenta dias para o antigo enviar o comprovante (art. 134). A troca está no fim: o art. 134 diz que o antigo proprietário responde solidariamente pelas penalidades até a data da comunicação.",
      explicacaoErradas:
        "“certo” ignora a troca de “solidariamente” por “subsidiariamente”. Os trinta dias são do novo dono, e os sessenta, do antigo. A responsabilidade vai até a data da comunicação, e não até a data da venda. Dez dias não é prazo do art. 134.",
      pegadinha: "Palavra trocada: “solidariamente” virou “subsidiariamente”, no fim de um item longo.",
      conhecimento: "Solidário: cobram dos dois ao mesmo tempo. Subsidiário: só cobram de um se o outro não pagar.",
    },
  ],
};

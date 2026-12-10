import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-14",
  resumo: {
    ideia:
      "A Resolução 810/2020 define como o agente classifica o dano do veículo acidentado e o que acontece depois: restrição, reparo, baixa ou recurso. São 14 blocos: a resolução; monobloco: a conta; motos e afins; veículos com chassi; ônibus e micro-ônibus; relatório de avarias e BAT; o que se avalia; ofício e restrição; média monta: desbloqueio; grande monta e baixa; recurso; transferência; casos especiais; pegadinhas.",
    itens: [
      {
        parte: "1. A resolução",
        termo: "Res. 810/2020",
        faz: "Trata da classificação de danos e da regularização, da transferência e da baixa de veículos envolvidos em sinistros de trânsito.",
      },
      {
        termo: "Veículo sinistrado",
        faz: "Todo veículo envolvido em sinistro de trânsito, dano ou outro evento que cause avaria em uma ou mais partes dele.",
      },
      {
        termo: "Registro pelo cidadão",
        faz: "O órgão com circunscrição sobre a via pode oferecer formulário eletrônico para o próprio cidadão declarar o sinistro. Validado pela autoridade ou pelo agente, ele pode substituir o BAT.",
        pista: "Só vale para sinistro sem vítimas.",
      },
      {
        termo: "Quem avalia",
        faz: "A autoridade de trânsito ou o seu agente, dentro das competências do CTB.",
        pista: "Em prova, “só a autoridade” está errado.",
      },
      {
        termo: "Três categorias",
        faz: "Pequena monta (DPM) ou sem dano, média monta (DMM) e grande monta (DGM).",
      },
      {
        termo: "Colunas que contam",
        faz: "No relatório de avarias, entram na conta os itens marcados em SIM (danificado) e em NA (não avaliado).",
      },
      {
        termo: "Presunção do NA",
        faz: "Para a segurança do trânsito, até prova em contrário, o item NA vale como danificado e entra na avaliação geral.",
      },
      {
        termo: "Quatro grupos de veículos",
        faz: "Monobloco (automóveis e afins), motos e afins, veículos com chassi (reboques, caminhões e afins) e ônibus. Cada grupo tem a sua regra.",
        pista: "Monobloco e motos somam itens. Chassi e ônibus olham o pior item.",
      },
      {
        parte: "2. Monobloco: a conta",
        termo: "Quem entra no monobloco",
        faz: "Automóveis e também camionetas, caminhonetes e utilitários com estrutura em monobloco.",
      },
      {
        termo: "Conta do monobloco",
        faz: "Some SIM + NA. Até 1 item: pequena. De 2 a 6: média. Acima de 6: grande.",
        pista: "NA é item não avaliado e conta como danificado.",
      },
      {
        termo: "Monobloco: pequena monta",
        faz: "Total de SIM + NA de no máximo 1 item.",
      },
      {
        termo: "Monobloco: média monta",
        faz: "Total acima de 1 e até 6 itens.",
      },
      {
        termo: "Monobloco: grande monta",
        faz: "Total acima de 6 itens. O veículo também passa a ser irrecuperável.",
      },
      {
        termo: "Exemplo do monobloco",
        faz: "3 itens SIM e 2 NA somam 5: média monta. 5 SIM e 2 NA somam 7: grande monta.",
      },
      {
        termo: "Monobloco ou chassi?",
        faz: "Camioneta, caminhonete e utilitário mudam de regra conforme a estrutura: com monobloco, soma itens; com chassi, olha o pior item.",
      },
      {
        parte: "3. Motos e afins",
        termo: "Quem entra nas motos",
        faz: "Motocicletas, motonetas, ciclomotores, triciclos e quadriciclos.",
      },
      {
        termo: "Motos: pequena monta",
        faz: "Nenhum item em SIM ou NA: o total é zero.",
      },
      {
        termo: "Motos: média monta",
        faz: "Total de 1 a 4 itens.",
      },
      {
        termo: "Motos: grande monta",
        faz: "Total acima de 4 itens. O veículo também passa a ser irrecuperável.",
      },
      {
        termo: "Motos × monobloco",
        faz: "No automóvel, 1 item ainda é pequena monta. Na moto, 1 item já é média monta.",
        pista: "Moto: 0 / 1 a 4 / mais de 4. Automóvel: até 1 / 2 a 6 / mais de 6.",
      },
      {
        termo: "Exemplo das motos",
        faz: "2 itens SIM e 1 NA somam 3: média monta. 4 SIM e 1 NA somam 5: grande monta.",
      },
      {
        parte: "4. Veículos com chassi",
        termo: "Quem entra no chassi",
        faz: "Reboques e semirreboques; camionetas, caminhonetes e utilitários com chassi; caminhões e caminhões-trator.",
      },
      {
        termo: "Itens com peso",
        faz: "Cada item da planilha tem uma gravidade: M (média monta) ou G (grande monta).",
      },
      {
        termo: "Regra do pior item",
        faz: "Aqui não se soma. Vale o item de maior gravidade marcado em SIM ou NA.",
      },
      {
        termo: "Chassi: pequena monta",
        faz: "Nenhum item marcado em SIM ou NA.",
      },
      {
        termo: "Chassi: média monta",
        faz: "O pior item marcado é de categoria M.",
      },
      {
        termo: "Chassi: grande monta",
        faz: "O pior item marcado é de categoria G.",
      },
      {
        termo: "Exemplo do chassi",
        faz: "Cinco itens M e um item G marcados: grande monta, porque o pior item é G.",
      },
      {
        termo: "Cabine e chassi separados",
        faz: "As avarias da cabine e/ou da carroçaria são avaliadas à parte das avarias do chassi.",
      },
      {
        termo: "Grande monta na cabine",
        faz: "Não existe: a cabine e a carroçaria não recebem a classificação de grande monta.",
      },
      {
        termo: "Grande monta no chassi",
        faz: "Obriga o sucateamento do veículo inteiro.",
      },
      {
        parte: "5. Ônibus e micro-ônibus",
        termo: "Quem entra no ônibus",
        faz: "Ônibus e micro-ônibus seguem a mesma lógica do pior item (M ou G).",
      },
      {
        termo: "Ônibus: as três categorias",
        faz: "Nada marcado: pequena monta. Pior item M: média monta. Pior item G: grande monta.",
      },
      {
        termo: "Exemplo do ônibus",
        faz: "Dez itens M e nenhum item G: média monta. A quantidade de itens não muda a categoria.",
      },
      {
        termo: "Carroçaria e chassi do ônibus",
        faz: "São avaliados à parte. A carroçaria não recebe grande monta.",
      },
      {
        termo: "Grande monta no chassi do ônibus",
        faz: "Obriga o sucateamento do veículo inteiro, incluindo a carroçaria.",
      },
      {
        parte: "6. Relatório de avarias e BAT",
        termo: "Quando avaliar",
        faz: "Junto com a lavratura do BAT, a autoridade ou o agente avalia o dano e marca a categoria no relatório de avarias.",
      },
      {
        termo: "BAT",
        faz: "Boletim da ocorrência de trânsito. Os passos da resolução não dispensam o registro completo da ocorrência nele.",
      },
      {
        termo: "Imagens no BAT",
        faz: "Fotos das laterais direita e esquerda, da frente e da traseira do veículo.",
        pista: "Se não der para juntar as fotos, é preciso justificar.",
      },
      {
        termo: "Quando usar NA",
        faz: "Quando, por circunstância excepcional, não dá para ver se a peça foi danificada. O motivo vai no campo observações.",
      },
      {
        termo: "Combinação de veículos",
        faz: "A análise de danos é individual, para cada veículo registrado.",
      },
      {
        termo: "Indenizado sem relatório",
        faz: "Veículo com indenização integral que não teve relatório de avarias é classificado na hora da transferência à seguradora, conforme regra do órgão executivo de trânsito estadual ou distrital.",
      },
      {
        parte: "7. O que se avalia",
        termo: "O que se avalia",
        faz: "Danos do acidente, danos do atendimento (resgate, remoção) e danos preexistentes.",
        pista: "Os preexistentes vão também no campo observações.",
      },
      {
        termo: "Dano da dinâmica",
        faz: "O que o próprio sinistro causou, como impacto ou capotamento.",
      },
      {
        termo: "Dano do atendimento",
        faz: "O que o socorro causou: resgate, remoção, desobstrução da via e outros.",
      },
      {
        termo: "Dano preexistente",
        faz: "Dano antigo, sem relação direta com o sinistro. Também é anotado no campo observações.",
      },
      {
        termo: "Melhor momento",
        faz: "De preferência com o veículo em condições de análise: depois do destombamento, do socorro e do desencarceramento das vítimas.",
      },
      {
        parte: "8. Ofício e restrição",
        termo: "Prazos",
        faz: "Ofício em até 60 dias do acidente. Restrição em até 10 dias úteis do recebimento.",
      },
      {
        termo: "Quem envia o ofício",
        faz: "O órgão ou a entidade fiscalizadora responsável pelo BAT, só nos danos de média ou grande monta. O destino é o órgão executivo de trânsito do registro do veículo.",
      },
      {
        termo: "Prazo do ofício",
        faz: "Até 60 dias contados da data do sinistro, com os registros que permitiram classificar o dano.",
        pista: "A norma não fala em dias úteis aqui.",
      },
      {
        termo: "Como enviar",
        faz: "Por meio eletrônico combinado entre os órgãos. O correio só é aceito como exceção.",
      },
      {
        termo: "Dados do ofício",
        faz: "Nome e matrícula visíveis de quem emitiu: autoridade, agente ou superior hierárquico. A assinatura é dispensável se o sistema garante a autenticidade.",
      },
      {
        termo: "Prazo da restrição",
        faz: "O órgão do registro inclui a restrição administrativa em até 10 dias úteis contados do recebimento da documentação.",
      },
      {
        termo: "Onde fica a restrição",
        faz: "Na BIN (Base de Índice Nacional), do sistema RENAVAM.",
      },
      {
        termo: "Dados da restrição",
        faz: "Data do sinistro, tipo de dano, órgão que incluiu e, se houver, número do BAT e órgão fiscalizador da ocorrência.",
      },
      {
        termo: "Restrição",
        faz: "Enquanto durar, o veículo não circula, sob pena do art. 230, VIII, do CTB.",
      },
      {
        termo: "Art. 230, VIII",
        faz: "Conduzir o veículo sem a inspeção de segurança veicular, quando obrigatória: grave, multa e retenção do veículo para regularização.",
      },
      {
        termo: "Acordo de cooperação",
        faz: "Órgãos do SNT podem fazer acordos para que o próprio responsável pelo atendimento registre a monta direto no sistema.",
      },
      {
        termo: "Notificação do dono",
        faz: "Logo depois de lançar a restrição, o órgão do registro avisa o proprietário sobre como regularizar ou baixar o veículo.",
      },
      {
        parte: "9. Média monta: desbloqueio",
        termo: "Quem desbloqueia",
        faz: "Só o órgão executivo de trânsito em que o veículo está registrado, com emissão de novos CRV e CLA.",
      },
      {
        termo: "Desbloqueio",
        faz: "É a retirada da restrição administrativa do cadastro do veículo.",
      },
      {
        termo: "Documento 1: papéis do dono",
        faz: "CRV e CLA originais, RG, CPF ou CNPJ e comprovante de residência ou domicílio. Documento digital também vale.",
      },
      {
        termo: "Documento 2: prova do reparo",
        faz: "Nota fiscal do serviço da oficina, ou declaração do dono, junto com as notas fiscais das peças usadas.",
      },
      {
        termo: "Documento 3: CSV",
        faz: "Certificado de Segurança Veicular emitido por Instituição Técnica Licenciada (ITL), licenciada pelo órgão máximo executivo de trânsito da União e acreditada pelo Inmetro.",
      },
      {
        termo: "Documento 4: vistoria",
        faz: "Prova de que a identificação do veículo é autêntica, por vistoria do órgão executivo estadual ou distrital, ou de entidade autorizada por ele.",
      },
      {
        termo: "Média monta",
        faz: "Volta a circular com comprovação do reparo, CSV da ITL e vistoria de identificação.",
        pista: "“Sinistrado” ou “DMM” fica até a baixa definitiva.",
      },
      {
        termo: "Anotação no documento",
        faz: "No campo observações do CRV/CLA entram o número do CSV e a palavra “Sinistrado” ou a sigla “DMM”.",
      },
      {
        termo: "Até quando fica a anotação",
        faz: "No documento e no cadastro da BIN, mesmo depois de mudança de dono, de município ou de UF, até a baixa definitiva.",
      },
      {
        termo: "Novo CRV",
        faz: "O desbloqueio depende de um novo CRV já com os dados do sinistro. Os documentos entregues vão para o prontuário do veículo.",
      },
      {
        termo: "Sem conserto",
        faz: "Se o veículo não for recuperado, o dono pede a baixa do registro no órgão do registro (art. 126 do CTB).",
      },
      {
        termo: "Sinistro em outra UF",
        faz: "O dono pode obter a prova do reparo e o CSV no próprio lugar onde o veículo está.",
      },
      {
        termo: "Vistoria em outra UF",
        faz: "O órgão que fez a vistoria comunica formalmente ao órgão da UF onde o veículo está registrado.",
      },
      {
        parte: "10. Grande monta e baixa",
        termo: "Grande monta",
        faz: "Veículo irrecuperável: o registro é baixado.",
      },
      {
        termo: "Quem declara irrecuperável",
        faz: "O órgão executivo de trânsito que detém o registro, que também faz a baixa do cadastro.",
      },
      {
        termo: "Art. 126 do CTB",
        faz: "O dono de veículo irrecuperável ou destinado à desmontagem pede a baixa do registro, no prazo e na forma do Contran.",
      },
      {
        termo: "Remontagem proibida",
        faz: "É proibido remontar o veículo sobre o mesmo chassi para manter o registro antigo.",
      },
      {
        termo: "Art. 126, § 1º",
        faz: "Quando a seguradora, ou quem comprou o veículo para desmontar, sucede o dono, a obrigação da baixa passa a ser dela.",
        pista: "Textos antigos chamam este parágrafo de “parágrafo único”.",
      },
      {
        termo: "Art. 126, § 2º",
        faz: "Débitos de tributos ou multas de trânsito e ambientais ligados ao veículo não impedem a baixa do registro.",
      },
      {
        termo: "Prazo da baixa",
        faz: "A regra do Contran citada na aula (Res. 11/1998) dá 15 dias depois do laudo. Vencido o prazo, cabe a multa e começa outro prazo igual.",
      },
      {
        termo: "Art. 240 do CTB",
        faz: "Deixar de promover a baixa de veículo irrecuperável ou definitivamente desmontado: grave, multa e recolhimento do CRV e do CLA.",
      },
      {
        termo: "Baixa em outra UF",
        faz: "O dono entrega a prova de inutilização do chassi e das placas onde o veículo está. Esse órgão manda a Certidão de Entrega ao órgão do registro, que faz a baixa definitiva.",
      },
      {
        parte: "11. Recurso",
        termo: "Recurso",
        faz: "Reenquadra na categoria imediatamente inferior, com laudo de engenheiro e ART, em até 90 dias do BAT.",
        pista: "O veículo deve estar como ficou após o acidente.",
      },
      {
        termo: "Quem recorre",
        faz: "O proprietário ou o seu representante legal, contra a classificação de média ou de grande monta.",
      },
      {
        termo: "Só um degrau",
        faz: "Grande monta vira média; média monta vira pequena. Não se pula categoria.",
      },
      {
        termo: "Exigência: laudo",
        faz: "Nova avaliação técnica por engenheiro legalmente habilitado, com o laudo dela.",
      },
      {
        termo: "Exigência: critérios",
        faz: "A nova avaliação segue os critérios de classificação e os anexos da própria resolução.",
      },
      {
        termo: "Exigência: imagens",
        faz: "Fotos das partes danificadas e oito vistas: frente, traseira, lateral direita, lateral esquerda e quatro diagonais a 45°.",
      },
      {
        termo: "As quatro diagonais",
        faz: "Dianteira com a lateral esquerda, dianteira com a direita, traseira com a esquerda e traseira com a direita, sempre a 45°.",
      },
      {
        termo: "Exigência: ART",
        faz: "Anotação de Responsabilidade Técnica preenchida e assinada pelo engenheiro e pelo dono (ou representante legal).",
      },
      {
        termo: "Prazo para recorrer",
        faz: "Até 90 dias da lavratura do BAT, salvo caso fortuito ou força maior comprovados. Entrega no órgão que detém o registro.",
        pista: "Conta do BAT, não da data do sinistro.",
      },
      {
        termo: "Prazo para decidir",
        faz: "O órgão do registro aprecia o recurso em 15 dias úteis.",
      },
      {
        termo: "Pedir o veículo",
        faz: "O órgão pode requisitar o veículo para avaliação própria ou de entidade que ele reconhece. O dono atende em 10 dias úteis.",
      },
      {
        termo: "Requisição interrompe",
        faz: "A requisição do veículo interrompe o prazo de apreciação do recurso.",
      },
      {
        termo: "Veículo não apresentado",
        faz: "Se o dono não apresenta o veículo, o recurso é indeferido.",
      },
      {
        termo: "Deferido para média",
        faz: "Com o reenquadramento para média monta, o desbloqueio segue as regras e os documentos da média monta.",
      },
      {
        termo: "Silêncio do órgão",
        faz: "Passados 60 dias sem análise do recurso, o silêncio vale como aprovação tácita.",
      },
      {
        termo: "Exceção do NA",
        faz: "Com laudo e as mesmas exigências, cada item NA pode ser reavaliado e a soma refeita, até chegar à pequena monta.",
      },
      {
        parte: "12. Transferência",
        termo: "Transferência",
        faz: "Média ou grande monta: só à seguradora, por sub-rogação. Média monta também pode ir a empresa de compra e venda de sinistrados.",
      },
      {
        termo: "Sub-rogação",
        faz: "Quando a seguradora paga a indenização, ela assume os direitos de propriedade do veículo.",
      },
      {
        termo: "Empresas de sinistrados",
        faz: "Empresas ou entidades privadas cuja atividade principal é comprar e vender veículos sinistrados. Só recebem veículos de média monta.",
      },
      {
        termo: "Quem vende à empresa",
        faz: "A seguradora ou o dono de veículo sem seguro, só com o CRV e a ATPV preenchida.",
      },
      {
        termo: "ATPV",
        faz: "Autorização para Transferência de Propriedade de Veículo.",
      },
      {
        termo: "Circulação depois da venda",
        faz: "Continua proibida. Só volta depois do desbloqueio da média monta (art. 7º).",
      },
      {
        termo: "Revenda pela empresa",
        faz: "A empresa não pode vender nem comunicar venda a terceiros antes de cumprir o desbloqueio.",
      },
      {
        termo: "Papéis da transferência",
        faz: "Relatório de avarias, imagens do veículo, CRV, documentos da indenização (se havia seguro) e BAT, se houver.",
      },
      {
        termo: "Prazo do registro",
        faz: "O do art. 123, I, do CTB: 30 dias para providenciar o novo CRV.",
      },
      {
        termo: "Vistoria da transferência",
        faz: "Verifica só os itens de identificação do veículo.",
      },
      {
        termo: "Vigência da transferência",
        faz: "As regras de transferência (art. 14) passaram a valer em 1º/06/2021.",
      },
      {
        parte: "13. Casos especiais",
        termo: "Antes do cadastro",
        faz: "Veículo sinistrado antes de ser cadastrado também segue a resolução. O ofício vai ao órgão máximo executivo de trânsito da União, que bloqueia o pré-cadastro na BIN.",
      },
      {
        termo: "Veículo transportado",
        faz: "Veículo que sofre sinistro enquanto é levado por outro ganha relatório de avarias próprio, separado do relatório do veículo transportador.",
      },
      {
        termo: "Prazo de adaptação",
        faz: "Relatórios de avarias em estoque e sistemas de registro do BAT tiveram até 1 ano da publicação para se adequar.",
      },
      {
        parte: "14. Pegadinhas",
        termo: "“Só a autoridade avalia”",
        faz: "Errado: avaliam a autoridade de trânsito ou o seu agente.",
      },
      {
        termo: "“Pequena monta até 2 itens”",
        faz: "Errado: no monobloco, a pequena monta vai até 1 item.",
      },
      {
        termo: "“Moto com 1 item é pequena”",
        faz: "Errado: na moto, 1 item já é média monta.",
      },
      {
        termo: "“Chassi soma itens”",
        faz: "Errado: chassi e ônibus olham o pior item, não a soma.",
      },
      {
        termo: "“Grande monta na carroçaria”",
        faz: "Errado: a carroçaria e a cabine não recebem grande monta; só o chassi.",
      },
      {
        termo: "“Restrição em 15 dias úteis”",
        faz: "Errado: são 10 dias úteis do recebimento da documentação.",
      },
      {
        termo: "“Recurso decidido em 10 dias úteis”",
        faz: "Errado: são 15 dias úteis. Os 10 dias úteis são do dono para apresentar o veículo.",
      },
      {
        termo: "“90 dias do sinistro”",
        faz: "Errado: os 90 dias do recurso contam da lavratura do BAT.",
      },
      {
        termo: "“Recurso pula duas categorias”",
        faz: "Errado: só vai à categoria imediatamente inferior. A exceção é a revisão dos itens NA.",
      },
      {
        termo: "“Grande monta para empresa”",
        faz: "Errado: grande monta só pode ser transferida à seguradora.",
      },
      {
        termo: "“Circular com restrição é gravíssima”",
        faz: "Errado: o art. 230, VIII, é infração grave.",
      },
    ],
    cuidado: "Item NA não some da conta: até prova em contrário, ele vale como dano.",
  },
  questoes: [
    {
      topico: "Classificação",
      subassunto: "Itens NA",
      dificuldade: 5,
      raciocinio: "Some SIM e NA.",
      enunciado:
        "No relatório de avarias de um automóvel com estrutura em monobloco, o policial marca SIM em 4 itens e NA em 3, pois não conseguiu verificar parte da estrutura. Pelo Anexo I da Resolução Contran 810/2020, o dano é",
      alternativas: [
        "de média monta, pois só os 4 itens vistos entram na conta final",
        "de média monta, pois os itens NA só contam depois de nova vistoria",
        "de grande monta, com classificação do veículo como irrecuperável",
        "de pequena monta, até que se prove o dano de cada item marcado com NA",
        "sem classificação, pois todo item NA obriga a refazer o relatório de avarias",
      ],
      correta: 2,
      explicacao: "SIM e NA somam 7 itens, acima de 6. Isso é grande monta, o que também classifica o veículo como irrecuperável.",
      explicacaoErradas:
        "“só os 4 itens vistos” e “depois de nova vistoria” tiram o NA da conta. “até que se prove” inverte a presunção. “refazer o relatório” não está na norma.",
      pegadinha: "Ignorar o NA.",
      conhecimento: "O art. 3º, § 4º, liga essa presunção ao § 2º do art. 1º do CTB, que trata do trânsito seguro.",
    },
    {
      topico: "Procedimento",
      subassunto: "Prazos",
      dificuldade: 4,
      raciocinio: "Sessenta dias conta do acidente. Dez dias úteis conta do recebimento.",
      enunciado:
        "Após um acidente com dano de média monta, os prazos dos arts. 4º e 5º da Resolução Contran 810/2020 para o ofício ao órgão de registro e para a inclusão da restrição são, respectivamente:",
      alternativas: [
        "até 60 dias do acidente e até 10 dias úteis do recebimento",
        "até 10 dias úteis do acidente e até 60 dias do recebimento",
        "até 30 dias do acidente e até 15 dias úteis do recebimento",
        "até 60 dias do acidente e até 15 dias corridos do recebimento",
        "até 90 dias do BAT e até 30 dias úteis contados da notificação do dono",
      ],
      correta: 0,
      explicacao: "O art. 4º dá até 60 dias da data do acidente para o ofício. O art. 5º dá até 10 dias úteis do recebimento para incluir a restrição.",
      explicacaoErradas:
        "“10 dias úteis do acidente” inverte os prazos. “30 dias” e “15 dias” não são desses artigos. “90 dias do BAT” é o prazo do recurso.",
      pegadinha: "Trocar os dois prazos.",
      conhecimento: "Depois da restrição, o proprietário é notificado imediatamente, pelo art. 6º.",
    },
    {
      topico: "Procedimento",
      subassunto: "Restrição",
      dificuldade: 4,
      raciocinio: "Com restrição, não circula.",
      enunciado:
        "A PRF aborda em rodovia um veículo com restrição administrativa ativa por dano de média monta. Pelo art. 5º, § 2º, da Resolução Contran 810/2020, o condutor",
      alternativas: [
        "está regular, pois a restrição só impede a transferência",
        "está regular, se levar o veículo à oficina com aviso escrito do dono",
        "comete crime de trânsito, e o veículo vai a leilão depois de 60 dias",
        "infringe o art. 230, VIII, do CTB, pois a circulação é proibida",
        "está regular, pois a sigla DMM no documento substitui a inspeção exigida",
      ],
      correta: 3,
      explicacao: "Enquanto durar a restrição, a circulação em vias públicas é proibida, sob pena do art. 230, VIII, do CTB.",
      explicacaoErradas:
        "“só impede a transferência” e “aviso escrito” criam exceções. “crime de trânsito” não está no parágrafo. “sigla DMM” só aparece depois do desbloqueio.",
      pegadinha: "Achar que a restrição é só de cadastro.",
      conhecimento: "O art. 230, VIII, trata do veículo sem inspeção de segurança veicular, quando obrigatória.",
    },
    {
      topico: "Média monta",
      subassunto: "Anotação",
      dificuldade: 5,
      raciocinio: "A anotação acompanha o veículo.",
      enunciado:
        "Um veículo com dano de média monta foi reparado e desbloqueado. Três anos depois, é vendido para outra UF. Pelo art. 7º, § 3º, da Resolução Contran 810/2020, a anotação “Sinistrado” ou “DMM”",
      alternativas: [
        "sai do cadastro com a aprovação na vistoria feita para a transferência",
        "sai do cadastro depois de cinco anos sem novo acidente registrado na BIN",
        "fica no documento, mas sai do cadastro quando a UF muda",
        "fica só no cadastro, pois o novo documento sai sem nenhuma observação",
        "permanece no documento e no cadastro até a baixa definitiva",
      ],
      correta: 4,
      explicacao: "O § 3º manda a anotação permanecer no documento e no cadastro da BIN, mesmo após transferências de propriedade, município ou UF, até a baixa definitiva.",
      explicacaoErradas:
        "“sai do cadastro” e “sai do cadastro” não têm base. “cinco anos” é invenção. “fica só no cadastro” contraria o § 4º, que vincula o desbloqueio a novo documento com a informação.",
      pegadinha: "Achar que venda ou reparo apagam o histórico.",
      conhecimento: "O CSV é expedido por Instituição Técnica Licenciada.",
    },
    {
      topico: "Recurso",
      subassunto: "Reenquadramento",
      dificuldade: 5,
      raciocinio: "Só um degrau abaixo, e sem mexer no veículo.",
      enunciado:
        "O dono de um veículo classificado com dano de grande monta, sem nenhum item marcado como NA, quer o reenquadramento direto para pequena monta. Pelo art. 9º da Resolução Contran 810/2020,",
      alternativas: [
        "é possível, desde que o laudo de engenheiro aponte a pequena monta em 90 dias",
        "só cabe pedir a categoria imediatamente inferior, com laudo de engenheiro e ART, em até 90 dias",
        "é possível, e o recurso vai à Jari, que o julga em 30 dias sem exigir nova avaliação técnica do veículo",
        "não cabe recurso, pois o dano de grande monta é irrecuperável por definição",
        "cabe pedir qualquer categoria, desde que o veículo já tenha sido reparado antes",
      ],
      correta: 1,
      explicacao: "O art. 9º só permite o reenquadramento na categoria imediatamente inferior, com laudo de engenheiro, ART, imagens e prazo de 90 dias da lavratura do BAT.",
      explicacaoErradas:
        "“aponte a pequena monta” pula uma categoria. “Jari” não é o órgão do recurso, que vai ao órgão de registro. “não cabe recurso” contraria o caput. “já tenha sido reparado” viola o inciso II: o veículo deve estar como ficou após o acidente.",
      pegadinha: "Reparar antes de recorrer.",
      conhecimento: "O § 6º abre uma exceção para itens NA: com eles, o reenquadramento pode chegar à pequena monta.",
    },
    {
      topico: "Transferência",
      subassunto: "Art. 14",
      dificuldade: 5,
      raciocinio: "Empresa de sinistrados só recebe média monta.",
      enunciado:
        "O dono de um veículo sem seguro, com dano de grande monta, quer vendê-lo a uma empresa cuja atividade principal é a compra e venda de veículos sinistrados. Pelo art. 14 da Resolução Contran 810/2020, ele",
      alternativas: [
        "pode vender, desde que essa seja a atividade principal da empresa",
        "pode vender, desde que o comprador não circule com o veículo na via",
        "não pode, pois essa transferência só alcança o dano de média monta",
        "não pode, salvo depois do desbloqueio e da emissão do CSV pela ITL",
        "pode vender a qualquer pessoa, pois a restrição só impede a circulação",
      ],
      correta: 2,
      explicacao: "O caput só permite a transferência à seguradora, por sub-rogação. O § 1º abre a venda à empresa de sinistrados apenas para a média monta.",
      explicacaoErradas:
        "“atividade principal” e “não circule” são requisitos do caso de média monta. “desbloqueio” e “CSV” também são dessa categoria. “qualquer pessoa” contraria o caput.",
      pegadinha: "Aplicar o § 1º à grande monta.",
      conhecimento: "Pelo art. 14, § 3º, a empresa não pode revender antes de cumprir o art. 7º.",
    },
    {
      topico: "Classificação",
      subassunto: "Veículo transportado",
      dificuldade: 4,
      raciocinio: "Cada veículo registrado é analisado por si.",
      enunciado:
        "Um caminhão-cegonha se acidenta, e os automóveis transportados sofrem avarias. Pelo art. 13 da Resolução Contran 810/2020,",
      alternativas: [
        "um só relatório cobre o conjunto, pois a ocorrência foi única no mesmo BAT",
        "só o caminhão recebe relatório, pois os automóveis não estavam circulando",
        "só os automóveis recebem relatório, pois o caminhão segue a regra própria da carga transportada",
        "o relatório cabe à seguradora, que o envia ao órgão de registro em até 60 dias",
        "cada veículo transportado tem relatório próprio, separado do relatório do transportador",
      ],
      correta: 4,
      explicacao: "O art. 13 exige relatório de avarias individual para cada veículo transportado, independente do relatório do veículo transportador.",
      explicacaoErradas:
        "“um só relatório” e “só o caminhão” contrariam o artigo. “regra própria” não existe. “cabe à seguradora” tira a tarefa da autoridade de trânsito ou de seu agente.",
      pegadinha: "Tratar a carga como um bloco só.",
      conhecimento: "Em combinações de veículos, o art. 2º, § 7º, também manda analisar cada veículo registrado.",
    },
    {
      topico: "Classificação",
      subassunto: "Danos do atendimento",
      dificuldade: 5,
      raciocinio: "O resgate também conta.",
      enunciado:
        "Para retirar uma vítima, a equipe de resgate corta duas colunas de um automóvel. Pelo art. 3º, § 5º, da Resolução Contran 810/2020, esses danos",
      alternativas: [
        "ficam fora da avaliação, pois não vieram da dinâmica do acidente",
        "ficam fora da avaliação e só constam do campo observações",
        "entram na avaliação só com a concordância escrita do proprietário",
        "entram na avaliação, pois os danos do atendimento são considerados",
        "entram pela metade, pois o resgate não é causa direta do sinistro",
      ],
      correta: 3,
      explicacao: "O § 5º, II, manda considerar os danos advindos do atendimento ao acidente, como resgate, remoção e desobstrução da via.",
      explicacaoErradas:
        "“fora da avaliação” contraria o inciso II. “campo observações” é regra adicional dos danos preexistentes. “concordância escrita” e “pela metade” não existem.",
      pegadinha: "Olhar só a batida.",
      conhecimento: "A avaliação deve ser feita, de preferência, depois do socorro e do destombamento, pelo § 7º.",
    },
  ],
};

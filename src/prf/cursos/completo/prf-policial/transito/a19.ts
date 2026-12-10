import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-19",
  resumo: {
    ideia:
      "O PDF da aula ensina a Resolução 809/2020, que foi revogada. A regra atual é a Resolução 1.027/2026: registro, licenciamento e transferência de veículos em meio digital. São 22 blocos: A Res. 1.027; O CRLV-e; fiscalização; registro e CRV digital; novo CRV; desmaterialização; correção e mudança de UF; licenciamento; modalidades de transferência; quem executa; etapas da transferência; intenção de venda; comunicação de venda; ATPV do verso; ATPV-e; efetivação; plataformas; assinaturas eletrônicas; despachante documentalista; sanções às plataformas; disposições finais; pegadinhas.",
    itens: [
      {
        parte: "1. A Res. 1.027",
        termo: "O que a 1.027 regula",
        faz: "Padroniza o registro, o licenciamento e a transferência de propriedade de veículos, com documentos em meio digital.",
      },
      {
        termo: "Assinaturas aceitas",
        faz: "Só eletrônicas avançadas ou qualificadas.",
        pista: "A assinatura eletrônica simples não serve.",
      },
      {
        termo: "Quem dita os padrões",
        faz: "O órgão máximo executivo de trânsito da União, que administra o Renavam, por portarias e manuais.",
      },
      {
        termo: "Órgãos estaduais e distritais",
        faz: "Seguem estritamente os padrões nacionais fixados pelo órgão federal.",
      },
      {
        termo: "Regras à parte",
        faz: "Lojas e oficinas do art. 330 do CTB, placas de experiência, contratos com garantia real e execução extrajudicial de alienação fiduciária têm regulamentação específica.",
      },
      {
        termo: "Linha do tempo",
        faz: "A 788/2020 substituiu a 720/2017. A 809/2020 revogou a 788 e a 793. Agora a 1.027/2026 revogou a 809.",
        pista: "Por isso o PDF da aula está desatualizado.",
      },
      {
        termo: "Datas da 1.027",
        faz: "Aprovada em 17/08/2026, publicada em 18/08/2026 e em vigor na data da publicação.",
      },
      {
        parte: "2. O CRLV-e",
        termo: "CRLV-e",
        faz: "Reúne em um só documento digital o CRV e o Certificado de Licenciamento Anual.",
      },
      {
        termo: "Base legal do CRLV-e",
        faz: "Art. 121 (CRV) e art. 131 (CLA) do CTB. O modelo está no Anexo III da resolução.",
      },
      {
        termo: "Conteúdo e leiaute",
        faz: "O documento traz informações mínimas. O órgão federal pode acrescentar outras e define o leiaute.",
      },
      {
        termo: "Onde o CRLV-e fica",
        faz: "Em aplicativos do órgão federal ou do órgão estadual ou distrital de registro. A emissão em papel fica dispensada.",
      },
      {
        termo: "QRCode dinâmico",
        faz: "Serve para validar o documento. É gerado por algoritmo do órgão federal, com dados do Renavam.",
      },
      {
        parte: "3. Fiscalização",
        termo: "Na fiscalização",
        faz: "O CRLV-e só é exigido se o agente não conseguir acessar os dados pelos sistemas.",
        pista: "Nesse caso, vale digital ou impresso legível e validável pelo QRCode.",
      },
      {
        termo: "Porte no CTB",
        faz: "O art. 133 exige o porte do CLA, mas dispensa quando o agente consegue ver no sistema que o veículo está licenciado.",
      },
      {
        termo: "Sistema no ar",
        faz: "Se o sistema mostra o veículo regular, não cabe autuar, reter nem remover por falta do documento.",
      },
      {
        termo: "Impressão do CRLV-e",
        faz: "Vale se der para ler e validar pelo QRCode. Não pede firma reconhecida nem cópia autenticada.",
      },
      {
        termo: "Sem documento de porte",
        faz: "Art. 232 do CTB: infração leve, multa e retenção até apresentar o documento.",
        pista: "Só se aplica quando o porte é exigível, ou seja, sem acesso ao sistema.",
      },
      {
        termo: "Veículo não licenciado",
        faz: "Art. 230, V, do CTB: conduzir veículo sem registro ou sem licenciamento é infração gravíssima, com remoção do veículo.",
      },
      {
        parte: "4. Registro e CRV digital",
        termo: "Quem precisa de registro",
        faz: "Todo veículo automotor, articulado, reboque ou semirreboque é registrado no Renavam.",
      },
      {
        termo: "Onde registrar",
        faz: "No órgão estadual ou distrital do domicílio ou da residência do proprietário (art. 120 do CTB).",
      },
      {
        termo: "Exceções ao registro",
        faz: "Só as previstas em lei e nas normas do Contran.",
        pista: "Ex.: o veículo de uso bélico (art. 120, § 2º, do CTB).",
      },
      {
        termo: "Pré-cadastro na BIN",
        faz: "Antes do primeiro registro, o veículo novo recebe um pré-cadastro na BIN.",
      },
      {
        termo: "Renave",
        faz: "Registro Nacional de Veículos em Estoque: controla os veículos que entram e saem das revendas.",
      },
      {
        termo: "Etapas do 1º registro",
        faz: "1) saída do estoque no Renave; 2) validação do pré-cadastro; 3) registro no Renavam; 4) emplacamento; 5) expedição do CRLV-e.",
      },
      {
        termo: "Registro sem pendência",
        faz: "O primeiro registro só sai sem inconsistências, restrições ou divergências.",
      },
      {
        termo: "Só digital",
        faz: "O novo CRV sai apenas por meio do CRLV-e. A emissão de CRV físico é vedada.",
        pista: "Papel regularmente expedido antes continua válido.",
      },
      {
        termo: "CRV digital em três casos",
        faz: "Primeiro registro, novo CRV ou segunda via: sempre por meio do CRLV-e.",
      },
      {
        parte: "5. Novo CRV",
        termo: "Novo CRV",
        faz: "Transferência, mudança de Município, alteração de característica, remarcação de chassi ou motor e mudança de categoria.",
      },
      {
        termo: "CTB × resolução",
        faz: "O art. 123 do CTB lista quatro casos. A 1.027 acrescenta a remarcação de chassi ou motor.",
      },
      {
        termo: "Mudança no mesmo Município",
        faz: "Não gera novo CRV. O proprietário comunica o novo endereço em 30 dias e espera o próximo licenciamento (art. 123, § 2º).",
      },
      {
        termo: "Prazo para o novo CRV",
        faz: "Na transferência, 30 dias. Nos outros casos, as providências são imediatas (art. 123, § 1º).",
      },
      {
        termo: "Art. 233 do CTB",
        faz: "Deixar de registrar o veículo em 30 dias nos casos do art. 123: infração média, multa e remoção do veículo.",
      },
      {
        termo: "Requisitos do novo CRV",
        faz: "CLA válido; nenhuma restrição administrativa, judicial ou cadastral; tributos, encargos e multas quitados.",
      },
      {
        termo: "Multa de outra pessoa",
        faz: "Os débitos precisam estar pagos mesmo que a infração tenha sido cometida por outra pessoa.",
      },
      {
        termo: "Extra na transferência",
        faz: "Vistoria de identificação veicular e comprovante de transferência assinado pelos dois.",
      },
      {
        termo: "Extra na alteração de característica",
        faz: "Certificado de Segurança Veicular (CSV), quando exigido.",
      },
      {
        parte: "6. Desmaterialização",
        termo: "Desmaterialização",
        faz: "Inutilização definitiva do CRV físico, por pedido ou automática com a expedição de novo CRV.",
      },
      {
        termo: "Efeito da desmaterialização",
        faz: "O CRV em papel perde a validade de vez.",
      },
      {
        termo: "Quatro hipóteses",
        faz: "1) pedido do proprietário; 2) expedição de novo CRV; 3) cancelamento da comunicação de venda; 4) pedido de segunda via do CRV.",
      },
      {
        termo: "Onde pedir",
        faz: "No Tabelionato de Notas ou no órgão estadual ou distrital de registro.",
      },
      {
        termo: "O que não muda",
        faz: "Dados, direitos, gravames e restrições do veículo continuam iguais.",
      },
      {
        termo: "Registro e aviso",
        faz: "A desmaterialização fica registrada no Renavam e na base do órgão de registro, e o proprietário é avisado.",
      },
      {
        termo: "Rastro da desmaterialização",
        faz: "Guarda a identificação de quem fez, a data, a hora e a trilha de auditoria.",
      },
      {
        termo: "Cartório confere antes",
        faz: "Antes de reconhecer firma na ATPV do verso, o Tabelionato verifica se o CRV é válido e não foi desmaterializado.",
      },
      {
        termo: "Firma sem efeito",
        faz: "Firma reconhecida em ATPV de CRV já desmaterializado não produz efeitos.",
      },
      {
        parte: "7. Correção e mudança de UF",
        termo: "Correção de dados",
        faz: "Erros no cadastro seguem o procedimento definido pelo órgão federal.",
      },
      {
        termo: "Mudança de UF",
        faz: "A transferência de jurisdição entre UFs acontece por integração entre os sistemas.",
      },
      {
        termo: "Gravames acompanham",
        faz: "Na mudança de UF, gravames e restrições continuam valendo.",
      },
      {
        termo: "Licenciamento de origem",
        faz: "Quem muda de domicílio mantém válido, durante o exercício, o licenciamento de origem (art. 130, § 2º, do CTB).",
      },
      {
        parte: "8. Licenciamento",
        termo: "Para que serve",
        faz: "Autoriza o veículo a circular.",
      },
      {
        termo: "Frequência",
        faz: "Obrigatório e anual, salvo exceções.",
      },
      {
        termo: "Quem licencia",
        faz: "O órgão estadual ou distrital onde o veículo está registrado.",
      },
      {
        termo: "Informações ao órgão federal",
        faz: "Os órgãos de registro informam metodologia, cronograma, taxas, formas de pagamento e dados, sempre atualizados.",
      },
      {
        termo: "Licenciamento digital",
        faz: "É exclusivamente digital e termina com a expedição do CRLV-e.",
      },
      {
        termo: "Licenciamento",
        faz: "Exige registro regular, ausência de restrições, débitos quitados e recall atendido.",
      },
      {
        termo: "Recall no CLA",
        faz: "Campanhas de chamamento não atendidas em 1 ano entram no CLA. Depois disso, só licencia com o reparo comprovado (art. 131, §§ 4º e 5º, do CTB).",
      },
      {
        termo: "Recall no Renavam",
        faz: "A data e a hora do atendimento ficam registradas no Renavam.",
      },
      {
        termo: "Adiamento do recall",
        faz: "O Contran pode adiar a exigência por falta de peças ou para escalonar o atendimento (art. 131, § 7º).",
      },
      {
        termo: "1º licenciamento",
        faz: "É feito junto com o registro (art. 131, § 1º, do CTB).",
      },
      {
        termo: "Inspeções",
        faz: "O CTB manda comprovar, ao licenciar, a aprovação nas inspeções de segurança e de emissões (art. 131, § 3º).",
      },
      {
        termo: "Quando sai CRLV-e",
        faz: "Registro, licenciamento anual, transferência, mudança de Município, alteração de característica, mudança de categoria, remarcação de chassi ou motor e casos de normas complementares.",
      },
      {
        parte: "9. Modalidades de transferência",
        termo: "Transferência",
        faz: "Convencional, eletrônica ou eletrônica custodiada.",
        pista: "A vistoria presencial não tira a transferência do modo eletrônico.",
      },
      {
        termo: "Convencional",
        faz: "Tem alguma etapa presencial, física, manual ou com firma em papel.",
      },
      {
        termo: "Eletrônica",
        faz: "Tudo em meio digital, com assinaturas eletrônicas avançadas ou qualificadas.",
      },
      {
        termo: "Eletrônica custodiada",
        faz: "Eletrônica com guarda do dinheiro e liquidação ao mesmo tempo, por contrato inteligente.",
      },
      {
        termo: "O que a custódia abrange",
        faz: "Pagamento do veículo, quitação de débitos, taxas e troca simultânea de veículo dado como parte do pagamento.",
      },
      {
        termo: "Tudo ao mesmo tempo",
        faz: "Na custodiada, as etapas são coordenadas e simultâneas. Se algo falha, há bloqueio, reversão e devolução dos valores.",
      },
      {
        termo: "Quem guarda o dinheiro",
        faz: "Instituição autorizada, seguindo as regras do Banco Central.",
      },
      {
        termo: "Ainda não cabe",
        faz: "Eletrônica e custodiada ainda não valem para consolidação de propriedade fiduciária nem para sub-rogação à seguradora por indenização integral.",
      },
      {
        termo: "Custodiada sem crédito",
        faz: "Não inclui oferta, contratação ou concessão de crédito, financiamento ou consórcio.",
      },
      {
        parte: "10. Quem executa",
        termo: "Órgão federal",
        faz: "Faz só a eletrônica e a custodiada.",
      },
      {
        termo: "Órgãos de registro",
        faz: "Os estaduais e distritais fazem só a convencional e a eletrônica.",
      },
      {
        termo: "Custodiada exclusiva",
        faz: "Processada exclusivamente pelo órgão federal, direto ou por plataformas homologadas.",
      },
      {
        termo: "Convênios",
        faz: "Os órgãos estaduais podem firmar convênio com o federal. Na custodiada, só para integração e acompanhamento.",
      },
      {
        termo: "Escolha do proprietário",
        faz: "Quem inicia escolhe a modalidade e a plataforma. A escolha vale perante o órgão federal e o de registro.",
      },
      {
        termo: "Proibido barrar",
        faz: "Os órgãos estaduais e distritais não podem impedir a eletrônica nem a custodiada.",
      },
      {
        termo: "Ciência do comprador",
        faz: "Guardar dinheiro do adquirente exige a ciência e a adesão dele. Gravames não são afastados.",
      },
      {
        termo: "Taxas continuam",
        faz: "As taxas estaduais são devidas também na eletrônica e na custodiada.",
      },
      {
        termo: "Eletrônica pelo órgão federal",
        faz: "Ele mesmo expede o CRLV-e, com validação integrada do órgão de registro.",
      },
      {
        parte: "11. Etapas da transferência",
        termo: "Três etapas",
        faz: "1) registro da intenção de venda; 2) comunicação de venda; 3) transferência, com novo CRLV-e.",
      },
      {
        termo: "Etapas juntas",
        faz: "Podem ser integradas ou acontecer ao mesmo tempo.",
      },
      {
        termo: "Sem pagamento também",
        faz: "As etapas valem em doação, sucessão, integralização em sociedade, adjudicação e decisão judicial.",
      },
      {
        termo: "Vistoria obrigatória",
        faz: "A vistoria de identificação veicular é necessária para efetivar a transferência.",
      },
      {
        termo: "Atalho do CRV físico",
        faz: "Com CRV físico válido, não há registro prévio da intenção: a vontade está na ATPV do verso, e o processo começa pela comunicação de venda.",
      },
      {
        parte: "12. Intenção de venda",
        termo: "Intenção de venda",
        faz: "Registro prévio e obrigatório no Renavam. É o que abre o processo de transferência.",
      },
      {
        termo: "Onde registrar a intenção",
        faz: "Nos processos estaduais, no órgão de registro do veículo. É vedado fazer em outra UF.",
      },
      {
        termo: "Como manifestar",
        faz: "1) ATPV do verso do CRV físico; 2) pedido de ATPV-e nos sistemas do órgão federal ou estadual; 3) plataformas homologadas pelo órgão federal.",
      },
      {
        termo: "Intenção não transfere",
        faz: "Sozinha, não muda a propriedade nem as responsabilidades.",
      },
      {
        termo: "Dispensa da intenção",
        faz: "Decisão judicial, adjudicação, leilão, consolidação fiduciária e perda da propriedade prevista em lei.",
      },
      {
        termo: "Intenção eletrônica",
        faz: "Feita pelo próprio proprietário, com identificação inequívoca. Só produz efeitos depois de registrada no Renavam.",
      },
      {
        termo: "Dados da intenção",
        faz: "Veículo, proprietário e, se houver, o potencial comprador.",
      },
      {
        termo: "Cancelar a intenção",
        faz: "A qualquer tempo, antes da comunicação de venda. O cancelamento só vale depois de registrado no Renavam.",
      },
      {
        termo: "Cancelar intenção feita no papel",
        faz: "Gera segunda via do CRV, desmaterialização do papel e novo CRLV-e. O pedido vai ao órgão de registro.",
      },
      {
        termo: "Cancelar intenção eletrônica",
        faz: "Na mesma plataforma em que foi feita.",
      },
      {
        parte: "13. Comunicação de venda",
        termo: "Comunicação de venda",
        faz: "Registro formal do comprovante de transferência (art. 124, III, do CTB) no Renavam e no órgão de registro.",
      },
      {
        termo: "Finalidades",
        faz: "Registrar a venda e a entrega do veículo, dar publicidade e rastreio, atualizar o cadastro e gerar efeitos de responsabilidade.",
      },
      {
        termo: "Ligada à intenção",
        faz: "A comunicação fica vinculada à intenção registrada, salvo no caso do CRV físico.",
      },
      {
        termo: "Restrição impeditiva",
        faz: "Com restrição que impede a venda, a comunicação não é registrada.",
      },
      {
        termo: "Exceções à restrição",
        faz: "Apreensão, confisco por decisão judicial, leilão de veículo recolhido a depósito e doação à administração pública.",
      },
      {
        termo: "Efeito do art. 134",
        faz: "A comunicação produz os efeitos do art. 134 do CTB: depois dela, o vendedor não responde mais junto pelas penalidades.",
      },
      {
        termo: "Limite do efeito",
        faz: "Sozinha, não muda a responsabilidade por tributos, encargos, gravames e multas regidos por lei própria.",
      },
      {
        termo: "Súmula 585 do STJ",
        faz: "A responsabilidade solidária do ex-proprietário (art. 134 do CTB) não alcança o IPVA de períodos posteriores à venda.",
      },
      {
        parte: "14. ATPV do verso",
        termo: "Três comprovantes",
        faz: "ATPV do verso do CRV físico, ATPV-e e outro instrumento eletrônico definido pelo Contran para casos específicos.",
      },
      {
        termo: "Declaração das partes",
        faz: "Vendedor e comprador declaram o acordo e respondem pela veracidade do que informam.",
      },
      {
        termo: "Forma da ATPV do verso",
        faz: "Assinaturas manuscritas dos dois e firma reconhecida por autenticidade em Tabelionato de Notas.",
      },
      {
        termo: "Validade da ATPV do verso",
        faz: "Exige CRV não desmaterializado e formulário todo preenchido.",
      },
      {
        termo: "Comprador: 30 dias",
        faz: "Leva a ATPV ao órgão de trânsito em até 30 dias.",
      },
      {
        termo: "Vendedor: 60 dias",
        faz: "Se o comprador não agir, o vendedor envia cópia autenticada da ATPV em até 60 dias.",
      },
      {
        termo: "Vendedor omisso",
        faz: "Responde solidariamente pelas penalidades e reincidências até o registro da comunicação.",
      },
      {
        termo: "Cartório comunica",
        faz: "O Tabelionato pode registrar a comunicação eletronicamente, por plataforma homologada, na mesma data do reconhecimento de firma.",
      },
      {
        termo: "Falha de sistema",
        faz: "Se o sistema falhar, o cartório tem até 30 dias para registrar a comunicação.",
      },
      {
        termo: "Quem responde pelo registro",
        faz: "O Tabelionato e a plataforma usada.",
      },
      {
        termo: "Dispensa dos 30 e 60 dias",
        faz: "Se o cartório registrou a comunicação, comprador e vendedor não precisam levar o papel ao órgão.",
      },
      {
        termo: "Guarda do papel",
        faz: "Definida pelo órgão estadual ou distrital.",
      },
      {
        termo: "Trocar o papel pelo digital",
        faz: "Quem tem CRV físico pode desmaterializar antes e seguir pela via eletrônica.",
      },
      {
        parte: "15. ATPV-e",
        termo: "ATPV-e",
        faz: "Gerada só pelo órgão máximo federal. Uma ativa por veículo, sem assinatura manuscrita.",
      },
      {
        termo: "Como pedir a ATPV-e",
        faz: "Depois da intenção, nos sistemas do órgão federal ou estadual, ou em plataforma homologada.",
      },
      {
        termo: "Efeito da ATPV-e",
        faz: "Só vale como comunicação de venda depois do registro das assinaturas dos dois no Renavam.",
      },
      {
        termo: "ATPV-e sem assinaturas",
        faz: "Não serve como comunicação de venda nem transfere o veículo.",
      },
      {
        termo: "Avisos às partes",
        faz: "Geração, assinatura, comunicação e cancelamento da ATPV-e são avisados aos dois.",
      },
      {
        termo: "Assinar em horas diferentes",
        faz: "Cada parte pode assinar em um momento. Cada assinatura é registrada na hora.",
      },
      {
        termo: "Comunicação automática",
        faz: "Registradas e validadas as duas assinaturas, a comunicação de venda é gerada sozinha e enviada às partes.",
      },
      {
        termo: "Revendas no Renave",
        faz: "Para os estabelecimentos do art. 330 do CTB, a comunicação é automática via Renave.",
      },
      {
        termo: "Pessoa jurídica",
        faz: "Precisa provar eletronicamente os poderes de quem assina por ela.",
      },
      {
        termo: "Cancelar a ATPV-e",
        faz: "O proprietário pede, antes da comunicação de venda, na mesma plataforma.",
      },
      {
        termo: "Depois da comunicação",
        faz: "Só cancela por decisão judicial, fraude ou erro material provado em processo administrativo, ou distrato dos dois com assinatura eletrônica, antes de efetivar.",
      },
      {
        termo: "Cancelamento confirmado",
        faz: "Só produz efeito depois da confirmação no sistema, com aviso às partes.",
      },
      {
        parte: "16. Efetivação",
        termo: "Quando a transferência acontece",
        faz: "Com o novo CRLV-e no nome do comprador, cumpridos os requisitos do novo CRV.",
      },
      {
        termo: "Convencional com papel",
        faz: "O órgão estadual ou distrital expede o novo CRLV-e depois de pagas as taxas.",
      },
      {
        termo: "Depois do cartório",
        faz: "Se o Tabelionato registrou a comunicação, o órgão efetiva sem pedir a ATPV de novo.",
      },
      {
        termo: "Quem processa a eletrônica",
        faz: "O órgão estadual ou distrital, ou o federal, direto ou por plataformas homologadas.",
      },
      {
        termo: "Pacote da custodiada",
        faz: "Comunicação, pagamentos, quitação de débitos, vistoria quando exigível e novo CRLV-e.",
      },
      {
        termo: "Preferência pela eletrônica",
        faz: "Veículo apreendido ou removido, decisão judicial, leilão, doação à administração, consolidação de garantia e venda com revenda do Renave.",
      },
      {
        termo: "Custodiada nesses casos",
        faz: "Pode ser usada quando combinar com a operação.",
      },
      {
        termo: "Título no lugar da vontade",
        faz: "Nesses casos, a manifestação do proprietário anterior é dispensada quando um título ou ato a substitui.",
      },
      {
        termo: "Papel antes da via eletrônica",
        faz: "Nesses casos, o CRV físico precisa ser desmaterializado antes.",
      },
      {
        parte: "17. Plataformas",
        termo: "Homologação prévia",
        faz: "Plataformas de transferência e de assinatura só operam depois de homologadas.",
      },
      {
        termo: "Quem homologa transferência",
        faz: "Só o órgão federal.",
      },
      {
        termo: "Quem homologa assinatura",
        faz: "O órgão federal ou os órgãos estaduais e distritais.",
      },
      {
        termo: "Quem pode ter plataforma",
        faz: "Só pessoa jurídica estabelecida no território nacional.",
      },
      {
        termo: "Estrutura no exterior",
        faz: "Permitida para a plataforma de assinatura, com empresa no país, sujeita à lei e à jurisdição nacionais e com acesso às evidências.",
      },
      {
        termo: "As duas na mesma empresa",
        faz: "Pode, desde que haja separação entre elas.",
      },
      {
        termo: "Prazo de análise",
        faz: "90 dias, prorrogável uma vez.",
      },
      {
        termo: "Validade da homologação",
        faz: "5 anos, renovável.",
      },
      {
        termo: "Diligências",
        faz: "Se a requerente não atende no prazo, o pedido é indeferido.",
      },
      {
        termo: "Fusão e mudanças na empresa",
        faz: "Exigem comunicação prévia e anuência do órgão.",
      },
      {
        termo: "Controle das plataformas",
        faz: "O órgão pode auditar, pedir dados, mandar corrigir, suspender ou cancelar, sempre com processo. As plataformas respondem por fraudes.",
      },
      {
        termo: "Sem delegação",
        faz: "A plataforma é só provedora de tecnologia. Não recebe competência pública.",
      },
      {
        termo: "Trabalho da plataforma de transferência",
        faz: "Registra a intenção e a comunicação, gera a ATPV-e e pede o novo CRLV-e.",
      },
      {
        termo: "Sem exigência extra",
        faz: "Os órgãos estaduais e distritais não criam requisitos além dos Anexos I e II. Podem fazer testes de integração.",
      },
      {
        termo: "Acesso por e-CNPJ",
        faz: "As empresas homologadas acessam os sistemas federais com certificado digital e-CNPJ válido.",
      },
      {
        parte: "18. Assinaturas eletrônicas",
        termo: "Lei das assinaturas",
        faz: "Lei 14.063/2020. Na transferência, só valem a avançada e a qualificada.",
      },
      {
        termo: "Qualificada",
        faz: "Usa certificado digital da infraestrutura de chaves públicas oficial.",
      },
      {
        termo: "Avançada",
        faz: "Segue o Anexo II da resolução e o Decreto 10.543/2020.",
      },
      {
        termo: "Garantias da assinatura",
        faz: "Identificação inequívoca, integridade, rastreabilidade, guarda das evidências e auditoria.",
      },
      {
        termo: "Onde a assinatura vale",
        faz: "A plataforma de assinatura opera nos processos do órgão que a homologou.",
      },
      {
        termo: "Contrato perante o órgão federal",
        faz: "Assinado pelos dois, vale em todo o território nacional (art. 123, § 4º, II, do CTB).",
      },
      {
        termo: "Dispensam homologação",
        faz: "Soluções do Governo Federal, assinaturas qualificadas oficiais, serviços notariais e de registro e soluções dos órgãos estaduais e distritais.",
      },
      {
        termo: "Cartórios e ATPV-e",
        faz: "Podem pedir autorização para disponibilizar e assinar a ATPV-e.",
      },
      {
        parte: "19. Despachante documentalista",
        termo: "Lei do despachante",
        faz: "Lei 14.282/2021.",
      },
      {
        termo: "Quem contrata o despachante",
        faz: "Proprietário, comprador ou outro interessado.",
      },
      {
        termo: "Onde o despachante atua",
        faz: "Registro, licenciamento, todas as etapas da transferência, CRLV-e e regularização, em nome e por conta do interessado.",
      },
      {
        termo: "Despachante na via eletrônica",
        faz: "Só por plataformas homologadas ou soluções estaduais, como operador autorizado.",
      },
      {
        termo: "Credencial pessoal",
        faz: "Própria e intransferível. Tudo o que o despachante faz fica rastreável.",
      },
      {
        termo: "Validação ativa",
        faz: "Automática no sistema federal, com os conselhos federal e regionais da categoria.",
      },
      {
        termo: "Bloqueio do despachante",
        faz: "Por perda de regularidade ou fraude.",
      },
      {
        termo: "Mandato presumido",
        faz: "O vínculo vale por contrato eletrônico, consentimento eletrônico ou instrumento particular em papel.",
      },
      {
        termo: "Conteúdo mínimo do mandato",
        faz: "Interessado, despachante, serviços, vontade expressa e registros.",
      },
      {
        termo: "Guarda dos documentos",
        faz: "Cópia digital na plataforma. Sem ela, o despachante não pode fazer novos atos.",
      },
      {
        termo: "Quem responde pelo despachante",
        faz: "O próprio despachante e a plataforma.",
      },
      {
        parte: "20. Sanções às plataformas",
        termo: "Três sanções",
        faz: "Advertência, suspensão temporária e cancelamento da homologação.",
      },
      {
        termo: "Quem aplica as sanções",
        faz: "O órgão federal. Os estaduais e distritais, quanto às plataformas de assinatura que homologaram.",
      },
      {
        termo: "Suspensão temporária",
        faz: "Por descumprimento das regras.",
      },
      {
        termo: "Cancelamento da homologação",
        faz: "Em infração grave ou reincidência.",
      },
      {
        termo: "Espera de 180 dias",
        faz: "Cancelada a homologação, uma nova só depois de 180 dias.",
      },
      {
        termo: "Saída voluntária",
        faz: "A plataforma pode pedir o cancelamento a qualquer tempo, sem escapar da apuração.",
      },
      {
        termo: "Defesa da plataforma",
        faz: "Contraditório, ampla defesa e recurso. A sanção só vale depois da decisão definitiva.",
      },
      {
        termo: "Bloqueio cautelar",
        faz: "O órgão pode bloquear o acesso de forma cautelar.",
      },
      {
        termo: "Inadimplência",
        faz: "Conta como descumprimento.",
      },
      {
        parte: "21. Disposições finais",
        termo: "Dados pessoais",
        faz: "Usados só para as finalidades da norma. O órgão federal é o controlador.",
      },
      {
        termo: "Prazo de adequação",
        faz: "90 dias da publicação, prorrogável. Credenciamentos anteriores valem nesse período.",
      },
      {
        termo: "Processos em curso",
        faz: "Os que já passaram por etapa irreversível terminam pelo rito antigo.",
      },
      {
        termo: "Documentos antigos",
        faz: "Continuam válidos. CRV físico e ATPV do verso valem até a troca, o cancelamento ou a desmaterialização.",
      },
      {
        parte: "22. Pegadinhas",
        termo: "“Papel A4 branco”",
        faz: "Era regra da 809. Hoje basta o impresso legível e validável pelo QRCode.",
      },
      {
        termo: "“Firma reconhecida na ATPV-e”",
        faz: "Errado hoje: na ATPV-e a assinatura manuscrita é vedada. Firma reconhecida é só na ATPV do verso.",
      },
      {
        termo: "“Motorista principal gera CRLV-e”",
        faz: "Errado: indicar o principal condutor não está na lista de casos de expedição.",
      },
      {
        termo: "“Órgão federal faz convencional”",
        faz: "Errado: ele faz só a eletrônica e a custodiada.",
      },
      {
        termo: "“Órgão estadual faz custodiada”",
        faz: "Errado: a custodiada é exclusiva do órgão federal.",
      },
      {
        termo: "“A intenção já transfere”",
        faz: "Errado: ela só registra a vontade. A transferência vem com o novo CRLV-e.",
      },
      {
        termo: "“ATPV-e com logotipo estadual”",
        faz: "Errado: a ATPV-e é gerada só pelo órgão federal.",
      },
      {
        termo: "“Mudou de rua, novo CRV”",
        faz: "Errado: no mesmo Município, basta comunicar o endereço em 30 dias.",
      },
      {
        termo: "“Assinatura simples basta”",
        faz: "Errado: só a avançada ou a qualificada.",
      },
      {
        termo: "“A plataforma vira órgão”",
        faz: "Errado: não há delegação de competência pública.",
      },
    ],
    cuidado: "As Resoluções 809/2020, 817/2021 e 999/2023 foram revogadas pela 1.027/2026, de 17/08/2026.",
  },
  questoes: [
    {
      topico: "CRLV-e",
      subassunto: "Fiscalização",
      dificuldade: 4,
      raciocinio: "Primeiro o sistema. O documento só entra se ele falhar.",
      enunciado:
        "Na abordagem, o sistema da PRF funciona e mostra o veículo regular, mas o condutor não consegue abrir o CRLV-e no celular. Pelo art. 2º, § 6º, da Resolução Contran 1.027/2026,",
      alternativas: [
        "a apresentação do CRLV-e não será exigida",
        "cabe autuação por falta de documento de porte obrigatório",
        "o veículo fica retido até que o documento seja apresentado",
        "o condutor deve apresentar cópia impressa em até 30 dias",
        "cabe remoção do veículo, pois o documento é exclusivamente digital",
      ],
      correta: 0,
      explicacao: "O § 6º só exige o CRLV-e quando não for possível acessar as informações do veículo pelos sistemas disponíveis aos agentes.",
      explicacaoErradas:
        "“autuação”, “retido” e “remoção” supõem um dever que o § 6º afasta quando o sistema funciona. “cópia impressa em até 30 dias” não consta da norma.",
      pegadinha: "Exigir o documento com o sistema no ar.",
      conhecimento: "O art. 133, parágrafo único, do CTB traz a mesma lógica de dispensa do porte com acesso ao sistema.",
    },
    {
      topico: "CRLV-e",
      subassunto: "Versão impressa",
      dificuldade: 5,
      raciocinio: "Expedido só em digital não quer dizer que a impressão seja proibida.",
      enunciado:
        "O sistema da viatura está fora do ar, e o condutor entrega uma impressão legível do CRLV-e, com QRCode que pode ser validado. Pelo art. 2º, §§ 3º e 7º, da Resolução Contran 1.027/2026, a impressão",
      alternativas: [
        "é recusada, pois o documento é exclusivamente digital",
        "só vale com firma reconhecida do proprietário do veículo",
        "só vale se o órgão de registro tiver autenticado a cópia",
        "é aceita, pois preserva a legibilidade e a validação pelo QRCode",
        "é aceita por 24 horas, e depois disso o veículo deve ser retido",
      ],
      correta: 3,
      explicacao: "O § 3º trata da expedição exclusivamente digital, sem prejuízo da versão impressa. O § 7º, II, aceita a impressão com legibilidade e validação pelo QRCode.",
      explicacaoErradas:
        "“recusada” confunde expedição com apresentação. “firma reconhecida” e “autenticado” não constam da norma. “24 horas” inventa prazo.",
      pegadinha: "Ler “exclusivamente digital” como proibição de imprimir.",
      conhecimento: "O QRCode é dinâmico e gerado por algoritmo do órgão máximo executivo de trânsito da União.",
    },
    {
      topico: "CRV",
      subassunto: "Documento físico",
      dificuldade: 4,
      raciocinio: "A vedação olha para o futuro. O que foi regularmente expedido fica válido.",
      enunciado:
        "Em 2026, um proprietário tem um CRV em papel, regularmente expedido em 2019, sem desmaterialização. Pelos arts. 4º e 59 da Resolução Contran 1.027/2026, esse documento",
      alternativas: [
        "perdeu a validade em 18/08/2026, data da publicação da norma",
        "permanece válido, mas novos CRV só saem em meio digital",
        "permanece válido, e pode ser reemitido em papel se houver perda",
        "deve ser trocado pelo CRLV-e em até 90 dias",
        "só permanece válido se o veículo tiver sido licenciado em papel",
      ],
      correta: 1,
      explicacao: "O art. 4º veda a emissão física, sem prejuízo dos documentos regularmente expedidos antes. O art. 59 mantém a validade deles.",
      explicacaoErradas:
        "“perdeu a validade” contraria o art. 59. “reemitido em papel” contraria o art. 4º, que alcança a segunda via. “90 dias” é o prazo dos órgãos, no art. 58. “licenciado em papel” não é condição.",
      pegadinha: "Achar que a nova norma invalidou o papel.",
      conhecimento: "O art. 25, I, mantém como comprovante a autorização do verso do CRV físico.",
    },
    {
      topico: "ATPV-e",
      subassunto: "Comunicação de venda",
      dificuldade: 5,
      raciocinio: "Gerar não é formalizar.",
      enunciado:
        "O vendedor gerou a ATPV-e e assinou eletronicamente, mas o comprador ainda não assinou. Dias depois, o veículo é flagrado em infração. Pelo art. 27, § 3º, da Resolução Contran 1.027/2026, a ATPV-e",
      alternativas: [
        "já vale como comunicação de venda, pois o vendedor a assinou",
        "vale como comunicação de venda desde a data em que foi gerada",
        "vale como transferência, mas não como comunicação de venda",
        "só produz efeitos depois da assinatura manuscrita do comprador",
        "ainda não vale como comunicação de venda nem como transferência",
      ],
      correta: 4,
      explicacao: "A ATPV-e só é formalizada depois do registro, no Renavam, das assinaturas eletrônicas do antigo e do novo proprietário. Antes disso, não produz esses efeitos.",
      explicacaoErradas:
        "“o vendedor a assinou” e “data em que foi gerada” ignoram as duas assinaturas. “vale como transferência” também é afastado pelo § 3º. “manuscrita” é vedada pelo art. 28, § 1º.",
      pegadinha: "Considerar suficiente a assinatura do vendedor.",
      conhecimento: "Sem comunicação de venda válida, o art. 134 do CTB mantém a responsabilidade do antigo proprietário.",
    },
    {
      topico: "ATPV-e",
      subassunto: "Regras",
      dificuldade: 4,
      raciocinio: "Uma ATPV-e, assinatura eletrônica e geração federal.",
      enunciado:
        "Dois interessados negociam o mesmo veículo. Sobre a ATPV-e, a Resolução Contran 1.027/2026 estabelece que",
      alternativas: [
        "pode haver uma ativa por comprador, gerada pelo Detran do Estado",
        "vale a assinatura manuscrita, desde que haja firma reconhecida",
        "só pode haver uma ativa por veículo, gerada pelo órgão máximo federal",
        "pode ser gerada pelo tabelião, com assinatura manuscrita das partes",
        "pode haver uma ativa por Estado, se o veículo circular em mais de um",
      ],
      correta: 2,
      explicacao: "O art. 27, § 1º, atribui a geração exclusivamente ao órgão máximo executivo federal. O § 5º admite uma ATPV-e ativa por veículo, e o art. 28, § 1º, veda a assinatura manuscrita.",
      explicacaoErradas:
        "“por comprador” e “por Estado” contrariam o § 5º. “Detran” e “tabelião” erram quem gera. “manuscrita” contraria o art. 28, § 1º.",
      pegadinha: "Levar para a ATPV-e as regras do papel.",
      conhecimento: "Antes da comunicação de venda, o proprietário pode pedir o cancelamento da ATPV-e, pelo art. 29.",
    },
    {
      topico: "Transferência",
      subassunto: "Modalidades",
      dificuldade: 5,
      raciocinio: "A vistoria é ressalvada nas definições.",
      enunciado:
        "Em uma venda, todas as etapas foram digitais, com assinaturas eletrônicas avançadas, exceto a vistoria de identificação veicular, feita presencialmente. Não houve custódia de pagamento. Pelo art. 14 da Resolução Contran 1.027/2026, a modalidade é",
      alternativas: [
        "transferência eletrônica, pois a vistoria é ressalvada na definição",
        "transferência convencional, pois houve etapa presencial no processo",
        "transferência eletrônica custodiada, pois a assinatura foi avançada",
        "transferência convencional, pois a vistoria exclui o meio digital",
        "transferência mista, categoria própria para vistoria presencial",
      ],
      correta: 0,
      explicacao: "Os §§ 1º e 2º ressalvam a vistoria de identificação veicular. Com o resto digital e sem custódia, a modalidade é a eletrônica.",
      explicacaoErradas:
        "“convencional” esquece a ressalva. “custodiada” exige custódia, liquidação financeira e execução simultânea. “mista” não existe: o art. 14 traz três modalidades.",
      pegadinha: "Achar que a vistoria presencial torna a transferência convencional.",
      conhecimento: "Na custodiada, o pagamento do veículo e a quitação dos débitos entram na execução automatizada da operação.",
    },
    {
      topico: "CRV",
      subassunto: "Novo CRV",
      dificuldade: 4,
      raciocinio: "A norma fala em Município, não em endereço.",
      enunciado:
        "Pelo art. 6º da Resolução Contran 1.027/2026, a expedição de novo CRV NÃO é obrigatória quando",
      alternativas: [
        "o proprietário muda de um Município para outro no mesmo Estado",
        "o veículo sofre alteração de qualquer de suas características",
        "o motor do veículo tem a numeração remarcada",
        "o proprietário muda de endereço no mesmo Município",
        "o veículo muda de categoria, de particular para aluguel",
      ],
      correta: 3,
      explicacao: "O art. 6º traz transferência, mudança de Município, alteração de característica, remarcação de chassi ou motor e mudança de categoria. A mudança de rua no mesmo Município fica fora.",
      explicacaoErradas:
        "“outro no mesmo Estado”, “alteração”, “remarcada” e “muda de categoria” são hipóteses dos incisos II a V.",
      pegadinha: "Exigir novo CRV em qualquer mudança de endereço.",
      conhecimento: "O art. 7º pede CLA, ausência de restrições e débitos quitados para a expedição do novo CRV.",
    },
    {
      topico: "CRV",
      subassunto: "Desmaterialização",
      dificuldade: 5,
      raciocinio: "Desmaterializar é inutilizar de vez.",
      enunciado:
        "Pelo art. 8º da Resolução Contran 1.027/2026, a desmaterialização do CRV físico",
      alternativas: [
        "é a guarda do papel em cartório, mantida a validade para transferência",
        "só ocorre por pedido do proprietário, nunca de forma automática",
        "só pode ser pedida ao Detran, vedado o pedido em Tabelionato de Notas",
        "é a digitalização do papel, que segue valendo ao lado do CRLV-e",
        "é a inutilização definitiva do papel, e ocorre ao expedir novo CRV",
      ],
      correta: 4,
      explicacao: "O caput define a desmaterialização como inutilização definitiva, com perda de validade. O § 1º, II, a torna automática com a expedição de novo CRV.",
      explicacaoErradas:
        "“guarda do papel” e “segue valendo” contrariam a perda de validade. “nunca de forma automática” contraria o inciso II. “vedado” contraria o inciso I, que admite Tabelionato de Notas.",
      pegadinha: "Confundir com simples digitalização.",
      conhecimento: "O pedido pode ser feito ao Tabelionato de Notas ou ao órgão executivo do Estado ou do DF do domicílio.",
    },
  ],
};
